# Brand assets

Every page shows the construction-coder mascot logo and the name "Chris Chien" at the left of the navbar, in the variant that matches the site theme. The browser tab shows the helmet favicon that matches the visitor's light or dark preference, with an ICO fallback and an Apple touch icon for iOS home screens. Asset rules live in `doc/BRAND.md`.

## Sub-features

- `brand-logo` shows exactly one 28x28 mark in the navbar link named `Chris Chien`: `/brand/logo/helmet-logo.svg` in light mode, `/brand/logo/helmet-logo-dark.svg` in dark mode, at desktop (1280) and phone (390) widths. The mark is vertically centred in the logo box.
- `brand-layout` keeps the pre-008 geometry: navbar 56 px high, logo box top at 14 px (desktop) and 11.5 px (phone), homepage mascot at 512,56 256x320 (desktop) and 107,56 176x220 (phone).
- `brand-favicon` declares exactly four icon links in this order: `/favicon.ico` (`sizes="any"`), the light SVG favicon with `media="(prefers-color-scheme: light)"`, the dark SVG favicon with `media="(prefers-color-scheme: dark)"`, and `/apple-touch-icon.png`. No `shortcut icon`, mask icon or manifest.
- `brand-preference` matches only the light SVG under a light preference and only the dark SVG under a dark preference.
- `brand-assets` serves both logos, both SVG favicons, both ICOs, `/favicon.ico` and `/apple-touch-icon.png` with status 200; SVGs as `image/svg+xml`, ICOs with the ICO header, and the Apple icon as an opaque (RGB) 180x180 PNG. Icon links also resolve from `/works/inkdrop`, and no request on the journey fails.

## How to get to it (user POV)

- Open any page and look at the navbar and the browser tab.
- Toggle the theme with the navbar button to switch the logo variant.
- Change the operating system's light/dark setting to switch the favicon.
- Add the site to an iOS home screen to see the Apple touch icon.

## Driving it with verify.mjs

Preconditions:

- Doctor is healthy.

- **Logo.** Run `verify.mjs drive brand`. It opens `/` in dark mode and checks the visible mark, its size and centring, the navbar height, the logo box position and the homepage mascot box, noting `nav`. It saves `logo-desktop-dark.png`, toggles the theme and saves `logo-desktop-light.png`, resizes to 390 px and saves `logo-phone-light.png`, then toggles back and saves `logo-phone-dark.png`.
- **Links.** It reads the head icon links, notes them as `links`, and compares them with the expected list.
- **Preference.** It emulates `prefers-color-scheme: light` and `dark` and notes which SVG favicon's `media` matches (`activeSvg`).
- **Assets.** It fetches every brand asset, notes status, type, first bytes and PNG header as `assets`, and asserts the formats.
- **Nested route.** It opens `/works/inkdrop` and fetches each icon link's resolved URL.
- **No broken requests.** It records every response of 400 or more and every failed request across the journey and asserts there are none.

## Gotchas

- The favicon follows the browser/OS preference, not the site's theme toggle. The journey checks `media` matching rather than the rendered tab icon, which headless Chrome does not expose.
- `/favicon.ico` and `/apple-touch-icon.png` are root copies of files in `public/brand/favicon/`. If one changes, update both.
- The geometry baselines were measured on the pre-008 navbar. If the navbar is redesigned on purpose, re-measure and update them in the journey and here in the same change.
- The mark touches the name because an unbalanced quote in the logo text's `fontFamily` drops its `ml={3}` margin. This is inherited; see `doc/BRAND.md` §11.
