// Brand assets: navbar logo variants per theme and viewport, favicon and
// Apple touch icon configuration, and no broken asset references.
// Geometry baselines were measured on the pre-008 navbar (footprint icon).
const LOGO = '/brand/logo/helmet-logo.svg'
const LOGO_DARK = '/brand/logo/helmet-logo-dark.svg'
const ICONS = [
  { rel: 'icon', href: '/favicon.ico', sizes: 'any', type: null, media: null },
  {
    rel: 'icon',
    href: '/brand/favicon/favicon-helmet-light.svg',
    sizes: null,
    type: 'image/svg+xml',
    media: '(prefers-color-scheme: light)'
  },
  {
    rel: 'icon',
    href: '/brand/favicon/favicon-helmet-dark.svg',
    sizes: null,
    type: 'image/svg+xml',
    media: '(prefers-color-scheme: dark)'
  },
  {
    rel: 'apple-touch-icon',
    href: '/apple-touch-icon.png',
    sizes: null,
    type: null,
    media: null
  }
]
const HERO = { desktop: [512, 56, 256, 320], phone: [107, 56, 176, 220] }
const LOGO_TOP = { desktop: 14, phone: 11.5 }

async function navState(page) {
  return page.evaluate(() => {
    const r = el => {
      const b = el.getBoundingClientRect()
      return [b.x, b.y, b.width, b.height].map(n => Math.round(n * 10) / 10)
    }
    const nav = document.querySelector('nav')
    const span = nav.querySelector('a > span')
    const marks = [...span.querySelectorAll('.logo-mark img')].map(img => ({
      src: new URL(img.src).pathname,
      visible: img.getBoundingClientRect().width > 0,
      naturalWidth: img.naturalWidth,
      box: r(img)
    }))
    return {
      nav: r(nav),
      logo: r(span),
      marks,
      hero: r(document.querySelector('.mascot-hero img'))
    }
  })
}

async function checkLogo({ page, assert, note, shot }, label, layout, wantSrc) {
  await page.waitForFunction(() =>
    [...document.querySelectorAll('nav .logo-mark img')].every(i => i.complete)
  )
  const s = await navState(page)
  note('nav', s)
  const shown = s.marks.filter(m => m.visible)
  assert(
    shown.length === 1,
    `exactly one logo mark visible (got ${shown.length})`
  )
  assert(
    shown[0].src === wantSrc,
    `visible mark is ${wantSrc} (got ${shown[0].src})`
  )
  assert(shown[0].naturalWidth > 0, 'logo mark loaded')
  assert(
    shown[0].box[2] === 28 && shown[0].box[3] === 28,
    `mark is 28x28 (got ${shown[0].box})`
  )
  const markMid = shown[0].box[1] + shown[0].box[3] / 2
  const logoMid = s.logo[1] + s.logo[3] / 2
  assert(Math.abs(markMid - logoMid) <= 0.5, 'mark is vertically centred')
  assert(s.nav[3] === 56, `navbar is 56px high (got ${s.nav[3]})`)
  assert(
    Math.abs(s.logo[1] - LOGO_TOP[layout]) <= 0.5,
    `logo box top unchanged at ${LOGO_TOP[layout]} (got ${s.logo[1]})`
  )
  assert(
    JSON.stringify(s.hero) === JSON.stringify(HERO[layout]),
    `homepage mascot unchanged at ${HERO[layout]} (got ${s.hero})`
  )
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Chris Chien', exact: true })
    .waitFor()
  await shot(label)
}

export default async function (ctx) {
  const { page, base, step, assert, note } = ctx
  const bad = []
  page.on('response', res => {
    if (res.status() >= 400) bad.push(`${res.status()} ${res.url()}`)
  })
  page.on('requestfailed', req => bad.push(`failed ${req.url()}`))
  const toggle = async want => {
    await page.getByRole('button', { name: 'Toggle theme' }).click()
    await page.waitForFunction(
      w => document.documentElement.dataset.theme === w,
      want
    )
    await page.waitForTimeout(400) // colour transition
  }

  await step('open home', async () => {
    await page.goto(base + '/')
    await page.getByRole('heading', { level: 2, name: 'Chris Chien' }).waitFor()
    await page.waitForTimeout(600) // page enter animation
  })
  await step('navbar logo, desktop, dark', () =>
    checkLogo(ctx, 'logo-desktop-dark', 'desktop', LOGO_DARK)
  )
  await step('navbar logo, desktop, light', async () => {
    await toggle('light')
    await checkLogo(ctx, 'logo-desktop-light', 'desktop', LOGO)
  })
  await step('navbar logo, phone, light', async () => {
    await page.setViewportSize({ width: 390, height: 844 })
    await checkLogo(ctx, 'logo-phone-light', 'phone', LOGO)
  })
  await step('navbar logo, phone, dark', async () => {
    await toggle('dark')
    await checkLogo(ctx, 'logo-phone-dark', 'phone', LOGO_DARK)
  })
  await step('head icon links', async () => {
    const links = await page.evaluate(() =>
      [
        ...document.head.querySelectorAll(
          'link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"], link[rel="manifest"]'
        )
      ].map(l => ({
        rel: l.getAttribute('rel'),
        href: l.getAttribute('href'),
        sizes: l.getAttribute('sizes'),
        type: l.getAttribute('type'),
        media: l.getAttribute('media')
      }))
    )
    note('links', links)
    assert(
      JSON.stringify(links) === JSON.stringify(ICONS),
      'icon links are exactly the ICO fallback, light/dark SVGs and Apple icon'
    )
  })
  for (const scheme of ['light', 'dark']) {
    await step(`favicon follows prefers-color-scheme: ${scheme}`, async () => {
      await page.emulateMedia({ colorScheme: scheme })
      const active = await page.evaluate(() =>
        [...document.head.querySelectorAll('link[rel="icon"][media]')]
          .filter(l => matchMedia(l.media).matches)
          .map(l => l.getAttribute('href'))
      )
      note('activeSvg', active)
      assert(
        active.length === 1 &&
          active[0].endsWith(`favicon-helmet-${scheme}.svg`),
        `only the ${scheme} SVG favicon matches (got ${active})`
      )
    })
  }
  await step('assets resolve', async () => {
    const results = await page.evaluate(
      async paths =>
        Promise.all(
          paths.map(async p => {
            const res = await fetch(p)
            const buf = new Uint8Array(await res.arrayBuffer())
            const u32 = o =>
              ((buf[o] << 24) |
                (buf[o + 1] << 16) |
                (buf[o + 2] << 8) |
                buf[o + 3]) >>>
              0
            return {
              p,
              status: res.status,
              type: res.headers.get('content-type'),
              head: [...buf.slice(0, 4)],
              png:
                buf[0] === 0x89
                  ? { w: u32(16), h: u32(20), colorType: buf[25] }
                  : null
            }
          })
        ),
      [
        LOGO,
        LOGO_DARK,
        ...[
          '/favicon.ico',
          '/brand/favicon/favicon-helmet-light.svg',
          '/brand/favicon/favicon-helmet-dark.svg',
          '/brand/favicon/favicon-helmet-light.ico',
          '/brand/favicon/favicon-helmet-dark.ico',
          '/apple-touch-icon.png'
        ]
      ]
    )
    note('assets', results)
    for (const r of results) assert(r.status === 200, `${r.p} returns 200`)
    for (const r of results.filter(r => r.p.endsWith('.svg')))
      assert(/image\/svg\+xml/.test(r.type), `${r.p} is served as SVG`)
    for (const r of results.filter(r => r.p.endsWith('.ico')))
      assert(r.head.join() === '0,0,1,0', `${r.p} is an ICO file`)
    const apple = results.find(r => r.p === '/apple-touch-icon.png').png
    assert(
      apple && apple.w === 180 && apple.h === 180 && apple.colorType === 2,
      `Apple touch icon is an opaque 180x180 PNG (got ${JSON.stringify(apple)})`
    )
  })
  await step('icon links resolve on a nested route', async () => {
    await page.goto(base + '/works/inkdrop')
    await page.getByRole('navigation').waitFor()
    const statuses = await page.evaluate(async () =>
      Promise.all(
        [
          ...document.head.querySelectorAll(
            'link[rel~="icon"], link[rel="apple-touch-icon"]'
          )
        ].map(async l => [l.href, (await fetch(l.href)).status])
      )
    )
    note('statuses', statuses)
    assert(statuses.length === ICONS.length, 'all icon links present')
    for (const [href, status] of statuses)
      assert(status === 200, `${href} returns 200 from /works/inkdrop`)
  })
  await step('no broken requests', async () => {
    note('bad', bad)
    assert(bad.length === 0, `no 4xx/5xx or failed requests (got ${bad})`)
  })
}
