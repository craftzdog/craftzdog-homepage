# Home page

The home page introduces Chris Chien with the construction mascot image, a greeting, a name heading with subtitle and tagline, and sections for Work, A little about me, Interests and On the web. There is no profile photograph, Bio or LinkedIn link until those are supplied. The site footer reads `© 2026 Chris Chien. Always a work in progress.` with a credit link to Craftzdog's homepage.

## Sub-features

- `home-identity` shows the greeting `Hello! I'm a builder exploring a different kind of building.`, the `Chris Chien` h2, the subtitle `Built Environment / Technology / AI` and the tagline `Same builder. Different stack.`
- `home-sections` renders exactly the Work, A little about me, Interests and On the web h3 headings, in that order, with the copy from `doc/BRAND_BRIEF.md` §4.
- `home-clean` has none of the original site's content (Takuya, Japan, Osaka, Inkdrop, Dev as Life, Newsletter, Bio) and no images inside the page article (no profile photo or link thumbnails).
- `home-hero` shows `public/images/construction-hero.png` in `.mascot-hero` above the greeting, with alt text `Construction builder mascot holding a laptop`. It is 256x320 at md and up, 224x280 at sm, and 176x220 below sm, which keeps the image's 1122:1402 ratio. It looks the same in light and dark mode. No 3D canvas mounts, and nothing requests `dog.glb` or the craftzdog CDN.
- `home-builds` has a `My builds` button that goes to `/works`.
- `home-social` has a `@kryss88` GitHub link to `https://github.com/kryss88` and no LinkedIn link.
- `footer` shows the copyright line and a `Craftzdog's homepage` link to `https://www.craftz.dog/` (on every page).

## How to get to it (user POV)

- Open `/`.
- Click the `Chris Chien` logo in the navbar from any page.
- Choose `About` in the mobile menu.

## Driving it with verify.mjs

Preconditions:

- Doctor is healthy.

- **Open home.** Run `verify.mjs drive home`. The `Chris Chien` h2 appears.
- **Copy.** It waits for the greeting, subtitle, tagline, Work, A little about me and Interests text, asserts the removed original content is absent from the `article`, and that the `article` has no images.
- **Sections.** It asserts the h3 headings are exactly Work, A little about me, Interests, On the web, notes them as `h3`, and saves `home.aria.yml`.
- **Links and footer.** It asserts the `My builds`, `@kryss88` and `Craftzdog's homepage` `href`s, that no LinkedIn link exists, waits for the copyright line, and saves `footer.png`.
- **My builds.** It clicks `My builds`, waits for `/works`, then goes back to the `Chris Chien` h2.
- **Hero.** It finds the hero by its alt text and waits for it to load. At 1280, 600 and 390 px wide it asserts the expected width and the 1122:1402 ratio, noting `hero` and `greetingTop`. It asserts no `canvas` exists. It saves `hero-desktop-dark.png`, then toggles the theme and saves `hero-desktop-light.png`, then `hero-tablet.png` and `hero-phone.png`.
- **No dog model.** It records every request and asserts none goes to `dog.glb`, `fastly` or `craftzdog`.

## Gotchas

- The hero and footer live in `components/layouts/main.js`, so they show on every page, not only Home.
- The tab titles (`<Page> - Takuya Matsuyama`) are inherited and are replaced in task 015. The removed-content check reads only the page `article` for that reason.
- The craftz.dog credit `href` contains `craftz`, but the no-dog-model check only matches requests, and the link is never followed.
- `components/mascot-scene.js` is the 3D scene kept for a future mascot. It is not mounted, so no journey checks it.
- The `brand` journey checks how the logo looks. Clicking the logo and the `About` entry are not driven yet; add them to a journey before claiming them.
