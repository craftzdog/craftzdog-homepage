// Home page: identity, sections, and the mascot hero image at each size and theme.
const RATIO = 1122 / 1402 // construction-hero.png natural width / height

async function checkHero({ page, assert, note }, expectedWidth) {
  const img = page.getByRole('img', {
    name: 'Construction builder mascot holding a laptop'
  })
  await img.waitFor()
  await page.waitForFunction(
    () => document.querySelector('.mascot-hero img')?.complete
  )
  const info = await img.evaluate(el => {
    const r = el.getBoundingClientRect()
    return {
      width: r.width,
      height: r.height,
      naturalWidth: el.naturalWidth,
      naturalHeight: el.naturalHeight,
      src: el.currentSrc
    }
  })
  note('hero', info)
  assert(info.naturalWidth > 0, 'hero image loaded')
  assert(
    Math.abs(info.width - expectedWidth) <= 1,
    `hero is ${expectedWidth}px wide (got ${info.width})`
  )
  assert(
    Math.abs(info.width / info.height - RATIO) < 0.01,
    `hero keeps the 1122:1402 ratio (got ${info.width}x${info.height})`
  )
  const greeting = await page
    .getByText("Hello! I'm a builder exploring a different kind of building.")
    .boundingBox()
  note('greetingTop', greeting && greeting.y)
}

export default async function (ctx) {
  const { page, base, step, shot, aria, assert, note } = ctx
  const requests = []
  page.on('request', req => requests.push(req.url()))

  await step('open home', async () => {
    await page.goto(base + '/')
    await page.getByRole('heading', { level: 2, name: 'Chris Chien' }).waitFor()
  })
  await step('identity and copy', async () => {
    for (const text of [
      "Hello! I'm a builder exploring a different kind of building.",
      'Built Environment / Technology / AI',
      'Same builder. Different stack.',
      "I'm a built environment professional based in Singapore",
      'I used to think I knew what developers, architects and engineers did. Then I discovered software engineering.',
      'Building things, artificial intelligence, robotics, reading, smart home automation'
    ]) {
      await page.getByText(text).first().waitFor()
    }
    // The page body (article) only; the navbar logo is replaced in task 008.
    const body = await page.locator('article').innerText()
    for (const gone of [
      'Takuya',
      'Japan',
      'Osaka',
      'Inkdrop',
      'Dev as Life',
      'Newsletter',
      'Bio'
    ]) {
      assert(!body.includes(gone), `no "${gone}" in home content`)
    }
    assert(
      (await page.locator('article img').count()) === 0,
      'no profile photo or thumbnails in home content'
    )
  })
  await step('sections render in order', async () => {
    const want = ['Work', 'A little about me', 'Interests', 'On the web']
    for (const name of want) {
      await page.getByRole('heading', { level: 3, name }).first().waitFor()
    }
    const h3 = await page.getByRole('heading', { level: 3 }).allInnerTexts()
    note('h3', h3)
    assert(
      JSON.stringify(h3) === JSON.stringify(want),
      `h3 headings are ${want.join(', ')} (got ${h3.join(', ')})`
    )
    await aria('home')
  })
  await step('links and footer', async () => {
    const builds = page.getByRole('link', { name: 'My builds' })
    assert(
      (await builds.getAttribute('href')) === '/works',
      'My builds goes to /works'
    )
    const gh = page.getByRole('link', { name: '@kryss88' })
    assert(
      (await gh.getAttribute('href')) === 'https://github.com/kryss88',
      'GitHub link points to github.com/kryss88'
    )
    assert(
      (await page.getByRole('link', { name: /linkedin/i }).count()) === 0,
      'no LinkedIn link yet'
    )
    await page
      .getByText('© 2026 Chris Chien. Always a work in progress.')
      .waitFor()
    const credit = page.getByRole('link', { name: "Craftzdog's homepage" })
    assert(
      (await credit.getAttribute('href')) === 'https://www.craftz.dog/',
      'credit links to craftz.dog'
    )
    note('creditTarget', await credit.getAttribute('target'))
    await credit.scrollIntoViewIfNeeded()
    await shot('footer')
    await page.evaluate(() => window.scrollTo(0, 0))
  })
  await step('My builds button reaches Works', async () => {
    await page.getByRole('link', { name: 'My builds' }).click()
    await page.waitForURL('**/works')
    note('url', page.url())
    await page.goBack()
    await page.getByRole('heading', { level: 2, name: 'Chris Chien' }).waitFor()
  })
  await step('hero image, desktop, dark', async () => {
    await checkHero(ctx, 256)
    assert((await page.locator('canvas').count()) === 0, 'no 3D canvas')
    await shot('hero-desktop-dark')
  })
  await step('hero image, desktop, light', async () => {
    await page.getByRole('button', { name: 'Toggle theme' }).click()
    await page.waitForFunction(
      () => document.documentElement.dataset.theme === 'light'
    )
    await page.waitForTimeout(400) // colour transition
    await checkHero(ctx, 256)
    await shot('hero-desktop-light')
  })
  for (const [label, width, expected] of [
    ['tablet', 600, 224],
    ['phone', 390, 176]
  ]) {
    await step(`hero image, ${label}`, async () => {
      await page.setViewportSize({ width, height: 844 })
      await checkHero(ctx, expected)
      await shot(`hero-${label}`)
    })
  }
  await step('no voxel dog model requested', async () => {
    const bad = requests.filter(u => /dog\.glb|fastly|craftzdog/i.test(u))
    note('modelRequests', bad)
    assert(bad.length === 0, 'no request for dog.glb or the craftzdog CDN')
  })
}
