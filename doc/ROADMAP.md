# chrischien.dev — Development Roadmap

This file tracks development priorities and progress for chrischien.dev.

- Branding, content and design requirements: [`BRAND_BRIEF.md`](BRAND_BRIEF.md) (original approved version: `Chris_Chien_Branding_Brief_V4.pdf`).
- Logo and favicon assets and usage rules: [`BRAND.md`](BRAND.md).
- Development rules and procedures: [`../CLAUDE.md`](../CLAUDE.md).

**Status key:** Not started / In progress / In review / Done

Each task uses its own branch and pull request. Do not start a task before the previous one has been reviewed, unless the plan changes.

## Summary

| Task | Deliverable                               | Status      |
| ---- | ----------------------------------------- | ----------- |
| 006  | Establish branding documentation          | In review   |
| 007  | Personalise homepage content              | In review   |
| 008  | Implement helmet logo and favicon         | In review   |
| 009  | Rename navigation to Builds and Notes     | Not started |
| 010  | Remove remaining Craftzdog sample content | Not started |
| 011  | Builds page and reusable project template | Not started |
| 012  | Notes page and article template           | Not started |
| 013  | First portfolio case study                | Not started |
| 014  | First learning journal article            | Not started |
| 015  | SEO and social sharing metadata           | Not started |
| 016  | Vercel deployment and custom domain       | Not started |
| 017  | Production website verification           | Not started |
| 018  | Profile photograph                        | Not started |
| 019  | Interactive technical demonstrations      | Not started |

## Standard acceptance criteria

These apply to every task that changes `pages/`, `components/`, `lib/` or `public/`, on top of each task's own criteria:

- [ ] `lint` and `build` pass.
- [ ] The `verify-site` journeys pass, and any journey or feature file affected by a content change is updated in the same change.
- [ ] Light and dark modes, responsive layout and animations still work.
- [ ] No dependency upgrades, unapproved features or unrelated changes.
- [ ] No invented qualifications, milestones, links or achievements, and no placeholders for missing information.
- [ ] Changed files, verification results and issues are reported for review.

## Tasks

### 006 — Establish branding documentation

Make the approved V4 branding brief and this roadmap the references for development.

- [x] `BRAND_BRIEF.md` reviewed against `Chris_Chien_Branding_Brief_V4.pdf`, with discrepancies reported.
- [x] `ROADMAP.md` created with a description, acceptance criteria and status for each task.
- [x] `CLAUDE.md` references the brief and the roadmap and defines what each document is for.
- [x] Original branding documents unchanged; no website code changed.

**Status:** In review

### 007 — Personalise homepage content

Replace the homepage content with the approved V4 copy, keeping the current theme and mascot.

- [x] Section order follows brief §3: navigation, mascot, greeting, name and subtitle, tagline, Work, My builds link, A little about me, Bio (only once confirmed), Interests, social links, footer.
- [x] Copy matches brief §4 exactly.
- [x] No profile photograph. LinkedIn and Bio are left out until they are supplied and verified.
- [x] Footer reads "© 2026 Chris Chien. Always a work in progress." and keeps a visible credit link to https://www.craftz.dog/.
- [x] Industry and role are mentioned, but not the employer (brief §9).

**Status:** In review

### 008 — Implement helmet logo and favicon

Replace the inherited logo and favicon with the approved construction helmet and code brackets mark.

- [x] Minimalist SVG that is recognisable at small sizes (brief §5). The full mascot has blush accents, so it is not strictly monochromatic; the owner approved it as supplied, and the helmet favicon is monochromatic.
- [x] Works in both light and dark modes.
- [x] Replaces the navbar logo and the favicon set, including the ICO fallback and Apple touch icon.
- [x] Artwork approved by the site owner before merging (supplied as approved assets).
- [x] Asset rules documented in `BRAND.md`.

**Status:** In review

### 009 — Rename navigation to Builds and Notes

Change the navigation to Home / Builds / Notes (brief §6, §11).

- [ ] Navbar labels, page titles and headings use Builds and Notes.
- [ ] Decide whether to rename the routes as well (`/works` → `/builds`, `/posts` → `/notes`, with redirects). The brief lists this as a proposal, so get approval before changing any route.
- [ ] No Lab, Now, About or Bookshelf pages are added.

**Status:** Not started

### 010 — Remove remaining Craftzdog sample content

Remove the remaining photos, screenshots, posts and text from the original site, since MIT does not cover them.

- [ ] Sample works, posts, thumbnails and their images are removed or replaced.
- [ ] Unused inherited assets, such as `doc/thumb.png`, are reviewed.
- [ ] `LICENSE` and the visible craftz.dog credit link are kept, and `dog.glb` is not reintroduced.

**Status:** Not started

### 011 — Builds page and reusable project template

Build the Builds portfolio page and a reusable template for project case studies.

- [ ] Page introduction copy from brief §7.
- [ ] Template follows the §7 case-study structure: overview, motivation, problem, approach, architecture, tech stack, demonstration, my contribution, challenges, lessons learned, next steps.
- [ ] Maturity labels (Shipped, Building, Experiment, Archived) are supported.
- [ ] The page handles having few or no projects without placeholder content.

**Status:** Not started

### 012 — Notes page and article template

Build the Notes learning journal page and a reusable article template.

- [ ] Page introduction copy from brief §8.
- [ ] Article template supports the §8 categories.
- [ ] No named article series.

**Status:** Not started

### 013 — First portfolio case study

Publish the first project case study with the Builds template.

- [ ] Uses the 011 template and an accurate maturity label (Shipped only if released or in use).
- [ ] Personal contributions are kept separate from managed programmes.
- [ ] Client, business and employer information is sanitised (brief §9).
- [ ] Content approved by the site owner before merging.

**Status:** Not started

### 014 — First learning journal article

Publish the first Notes article with the article template.

- [ ] Uses the 012 template and a §8 category.
- [ ] Content approved by the site owner before merging.

**Status:** Not started

### 015 — SEO and social sharing metadata

Add site metadata following brief §10.

- [ ] Title "Chris Chien — Same Builder. Different Stack.", meta description from §10, and author.
- [ ] Canonical URL https://chrischien.dev.
- [ ] Open Graph and Twitter tags with the §10 social title and subtitle.
- [ ] Social image at 1200 × 630 px, using the existing mascot, name and tagline.

**Status:** Not started

### 016 — Vercel deployment and custom domain

Deploy the site to Vercel and connect the chrischien.dev domain.

- [ ] Explicit approval from the site owner before any deployment.
- [ ] Production build deployed from `master`.
- [ ] chrischien.dev resolves over HTTPS, and redirects for any `www` or alternative hostnames are configured.
- [ ] Licence, attribution and professional disclosure checked before launch (brief §12).

**Status:** Not started

### 017 — Production website verification

Check the live site end to end.

- [ ] Every route loads on the production domain with no 404s or console errors.
- [ ] Metadata, social previews and favicon render correctly.
- [ ] Light and dark modes and mobile layout are checked.
- [ ] Results and any issues are recorded.

**Status:** Not started

### 018 — Profile photograph

Add a profile photograph once one is supplied (brief §5, §12).

- [ ] Only added once the site owner supplies a photograph, with no generic avatar used in the meantime.
- [ ] Placed without changing the theme layout, and optimised with `next/image`.
- [ ] Social image updated if appropriate.

**Status:** Not started

### 019 — Interactive technical demonstrations

Add lightweight interactive demonstrations of technical work.

- [ ] This task is not in the V4 brief. The site owner approves its scope and the brief is updated before work starts.
- [ ] Demonstrations are lightweight and add no unapproved dependencies.
- [ ] Performance, accessibility and both colour modes are preserved.

**Status:** Not started

## Note on V4 task numbering

Brief §13 shows the original V4 sequence (006–013), which uses different numbering. It is kept for historical reference only. This file is the current task sequence.
