# chrischien.dev — Brand Identity System

How to use the chrischien.dev logo and favicon assets. Brand direction, copy and positioning live in [`BRAND_BRIEF.md`](BRAND_BRIEF.md); this file covers the visual assets only.

The assets in `public/brand/` were designed and approved outside this repository. They are the source of truth: use them as they are, and do not redraw, recolour or regenerate them. New sizes or formats are produced by converting an approved file, never by drawing a new one.

## 1. Identity and design intent

**Same builder. Different stack.** The mark is a construction coder: a friendly face under a white safety helmet, with code brackets `</>` for eyes. The helmet stands for the built environment; the brackets stand for software. Together they say that the same person builds in both worlds.

- **Full mascot logo:** the face, helmet and code brackets. Used wherever the brand appears at a readable size, such as the navbar.
- **Helmet-only favicon:** the helmet alone. The face and brackets are not legible at 16–32 px, so browser tabs and home-screen icons use this simplified form.

The style is minimalist and approachable: flat fills, rounded strokes, one dark outline colour, a neutral grey accent, and a soft blush for warmth. It sits alongside the inherited Craftzdog site theme without replacing it.

## 2. Colour palette

Colours used in the approved SVGs:

| Name         | HEX       | Used for                                                               |
| ------------ | --------- | ---------------------------------------------------------------------- |
| Blueprint    | `#1C293F` | Outlines and code brackets in the logo; outline of the light favicon   |
| Helmet white | `#F4F5F7` | Helmet fill in the light logo and light favicon                        |
| White        | `#FFFFFF` | Face fill in both logos; helmet fill in the dark logo and dark favicon |
| Steel        | `#B4BBC6` | Helmet ridge in all assets; outline of the dark favicon                |
| Smile        | `#FFB5A5` | Mouth                                                                  |
| Blush        | `#FFC3B5` | Cheeks                                                                 |

Site theme colours (from `lib/theme.js`, inherited from Craftzdog, not part of the mark) that the assets are designed to sit on:

| Name          | HEX       | Used for                                                |
| ------------- | --------- | ------------------------------------------------------- |
| Light page bg | `#F0E7DB` | Page background in light mode; Apple touch icon backing |
| Dark page bg  | `#202023` | Page background in dark mode                            |

## 3. Official variations

| Variation      | File                                            | Background it is made for |
| -------------- | ----------------------------------------------- | ------------------------- |
| Logo, light    | `public/brand/logo/helmet-logo.svg`             | Light (site light mode)   |
| Logo, dark     | `public/brand/logo/helmet-logo-dark.svg`        | Dark (site dark mode)     |
| Favicon, light | `public/brand/favicon/favicon-helmet-light.svg` | Light browser UI          |
| Favicon, dark  | `public/brand/favicon/favicon-helmet-dark.svg`  | Dark browser UI           |

The two logos differ only in the helmet fill: `#F4F5F7` on light, pure `#FFFFFF` on dark so the helmet stays bright against `#202023`. On dark backgrounds the `#1C293F` outline blends into the page and the white fills carry the silhouette; the code brackets stay visible because they sit on the white face.

The two favicons differ in outline: `#1C293F` on light, `#B4BBC6` on dark, so the helmet stays visible on either browser tab colour.

## 4. Asset directory and inventory

```
public/
├── favicon.ico                  # served copy of brand/favicon/favicon-helmet-light.ico
├── apple-touch-icon.png         # served copy of brand/favicon/apple-touch-icon.png
└── brand/
    ├── logo/
    │   ├── helmet-logo.svg
    │   └── helmet-logo-dark.svg
    └── favicon/
        ├── favicon-helmet-light.svg
        ├── favicon-helmet-dark.svg
        ├── favicon-helmet-light.ico
        ├── favicon-helmet-dark.ico
        └── apple-touch-icon.png
```

| File                                     | Format    | Size                                     | Transparency | Use                                                                                   |
| ---------------------------------------- | --------- | ---------------------------------------- | ------------ | ------------------------------------------------------------------------------------- |
| `brand/logo/helmet-logo.svg`             | SVG       | viewBox 144×144, 916 B                   | Transparent  | Navbar logo in light mode                                                             |
| `brand/logo/helmet-logo-dark.svg`        | SVG       | viewBox 144×144, 916 B                   | Transparent  | Navbar logo in dark mode                                                              |
| `brand/favicon/favicon-helmet-light.svg` | SVG       | viewBox 144×144, 491 B                   | Transparent  | Favicon when the browser prefers light                                                |
| `brand/favicon/favicon-helmet-dark.svg`  | SVG       | viewBox 144×144, 491 B                   | Transparent  | Favicon when the browser prefers dark                                                 |
| `brand/favicon/favicon-helmet-light.ico` | ICO       | 16, 32, 48, 64, 128, 256 px (32-bit PNG) | Transparent  | Source of `/favicon.ico`                                                              |
| `brand/favicon/favicon-helmet-dark.ico`  | ICO       | 16, 32, 48, 64, 128, 256 px (32-bit PNG) | Transparent  | Kept for contexts that need a dark ICO; not linked by the site                        |
| `brand/favicon/apple-touch-icon.png`     | PNG (RGB) | 180×180                                  | Opaque       | Source of `/apple-touch-icon.png`                                                     |
| `favicon.ico`                            | ICO       | as light ICO                             | Transparent  | Fallback for browsers without SVG favicons, and for automatic `/favicon.ico` requests |
| `apple-touch-icon.png`                   | PNG (RGB) | 180×180                                  | Opaque       | iOS/iPadOS home-screen icon                                                           |

`favicon.ico` and `apple-touch-icon.png` sit at the site root because browsers and iOS request those paths automatically. They are byte-identical copies of the files in `brand/favicon/`; update both together.

`apple-touch-icon.png` was converted from the approved `favicon-helmet-light.svg` without changes to the artwork: the SVG is rendered at 144 px, centred on a 180×180 `#F0E7DB` square (18 px margin). iOS fills transparent pixels with black, so the icon must be opaque. To reproduce it, render the SVG the same way in a headless browser and screenshot it at 180×180.

## 5. Minimum display sizes

| Asset            | Minimum        | Notes                                                                      |
| ---------------- | -------------- | -------------------------------------------------------------------------- |
| Full mascot logo | 24 px wide     | Below this the code brackets merge. The navbar uses 28 px.                 |
| Helmet favicon   | 16 px wide     | Designed for tab sizes; prefer it over the full logo anywhere below 24 px. |
| Apple touch icon | 180×180 source | iOS scales it down for the home screen.                                    |

## 6. Clear space

Keep clear space around the full mascot logo equal to at least one-eighth of its rendered width (about 4 px at the navbar's 28 px) on every side, free of other graphics and text.

Exception: the navbar shows the mark next to the "Chris Chien" wordmark with no gap. This spacing is inherited from the original site (see [Known issues](#11-known-issues)); treat the mark and name together as one lock-up there.

## 7. Usage restrictions

- Do not redraw, recolour, restyle, add effects (shadows, gradients, outlines) or animate the artwork itself. The navbar hover rotation is applied to the container, not the SVG.
- Do not stretch or change the aspect ratio; always render at equal width and height.
- Do not use the light logo on dark backgrounds or the dark logo on light backgrounds.
- Do not use the full mascot below 24 px; use the helmet favicon instead.
- Do not place the logo on busy photos or patterns that hide its outline.
- Do not combine the mark with another logo, or use it to imply endorsement by an employer or organisation (brief §9).
- Do not load the assets from another domain; serve them from `public/brand/`.

## 8. Light and dark mode behaviour

**Site theme (navbar logo).** `components/logo.js` renders both logo variants, and Chakra's `_dark` style shows exactly one: `helmet-logo.svg` in light mode, `helmet-logo-dark.svg` in dark mode. Because the switch is CSS, the correct mark is in the server-rendered HTML and changes instantly when the theme toggle is used, with no image swap after hydration.

**Browser preference (favicon).** `components/layouts/main.js` declares:

```html
<link rel="icon" href="/favicon.ico" sizes="any" />
<link
  rel="icon"
  href="/brand/favicon/favicon-helmet-light.svg"
  type="image/svg+xml"
  media="(prefers-color-scheme: light)"
/>
<link
  rel="icon"
  href="/brand/favicon/favicon-helmet-dark.svg"
  type="image/svg+xml"
  media="(prefers-color-scheme: dark)"
/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```

Browsers that support SVG favicons pick the SVG whose `media` matches the operating system or browser colour preference, not the site's own theme toggle. Browsers without SVG favicon support fall back to the light ICO. Safari's tab-icon support for `media` varies; it may show the ICO or the light SVG in both modes. iOS home-screen icons always use the Apple touch icon.

## 9. Reusing the assets

- **Reference by root-relative path**, for example `/brand/logo/helmet-logo.svg`. Relative paths break on nested routes such as `/works/inkdrop`.
- **In React components**, use `next/image` with `unoptimized` for SVGs and equal `width` and `height`, as `components/logo.js` does. Give the image `alt=""` when the name "Chris Chien" is already next to it, otherwise `alt="Chris Chien"`.
- **For theme-aware placement**, copy the `LogoMark` pattern in `components/logo.js`: render both variants and toggle them with `display` and `_dark`, instead of choosing a `src` with `useColorModeValue`.
- **New raster sizes** (for example a web manifest's 192 and 512 px icons, or the social image in task 015) must be converted from the approved SVGs without editing the artwork. Add the result to `public/brand/` and list it in §4.
- **Changing an asset** means replacing the approved file with a newly approved version and updating this document, the root copies and the `brand` verification journey in the same change.

## 10. Verification

The `brand` journey in `.claude/skills/verify-site/` checks the navbar logo variant in both themes at desktop and phone widths, that the navbar and homepage mascot geometry is unchanged, the exact favicon and Apple icon `<link>` tags, which SVG favicon matches each colour preference, that every asset returns 200 with the right format (Apple icon 180×180 and opaque), that icon links resolve from a nested route, and that no request fails. See `features/brand.md`.

## 11. Known issues

- The logo wordmark in `components/logo.js` has an unbalanced quote in its `fontFamily` value, inherited from the original site. It makes the browser drop that rule's font family, weight and `ml={3}` margin, which is why the mark touches the name. Fixing it would change the navbar typography, so it is left for a separate decision.
- The full mascot is not strictly monochromatic (it has blush accents), whereas brief §5 asks for a monochromatic logo. The site owner approved the artwork as supplied; the helmet favicon is monochromatic.
- There is no web app manifest or 192/512 px PNG icons yet.
