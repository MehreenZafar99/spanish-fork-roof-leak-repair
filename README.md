# Roof Leak Pros - Spanish Fork, UT (static site)

A plain HTML/CSS/JS site: no build step, no frameworks, no external requests (fonts are self-hosted).

## Open it locally

```bash
cd spanish-fork-site
python3 -m http.server 8000      # Windows: py -m http.server 8000
```

Then open <http://localhost:8000/>.

Use a local server rather than double-clicking the HTML files: internal links use clean folder URLs
(`services/roof-leak-detection/`), which a server resolves to `index.html`.

## Structure

```
index.html                     Home
about/  services/  service-areas/  contact/  roof-leak-repair-cost/  privacy-policy/  terms/
services/<slug>/index.html     14 service pages
service-areas/<slug>/index.html  14 neighborhood pages
assets/css/site.css            Stylesheet (hand-written, plain CSS, commented by section)
assets/js/site.js              Mobile menu, FAQ accordion, process steps, image placeholders (no libraries)
assets/fonts/                  DM Sans + Manrope variable fonts (woff2) + their OFL licence files
assets/images/                 Empty - add photos listed in IMAGES_NEEDED.md
```

All asset and page links are relative, so the folder works at a domain root or in a subfolder on any static host
(Netlify, Cloudflare Pages, S3, Apache/Nginx).

## Before going live

1. Add the photos listed in `IMAGES_NEEDED.md` (same paths, WebP).
2. Replace the placeholder hours text (see `SITE_NOTES.md`).
3. Add `<link rel="canonical">` / `og:url` once the production domain is known.

See `SITE_NOTES.md` for business details, the page list and content decisions.

## Fonts and licences

The two typefaces are self-hosted from `assets/fonts/`, so the site makes no requests to Google or any other CDN.

| Font | Files | Source | Licence |
|---|---|---|---|
| DM Sans (variable, 100-1000) | `dm-sans-latin-wght-normal.woff2`, `dm-sans-latin-ext-wght-normal.woff2` | Fontsource package `@fontsource-variable/dm-sans` 5.3.0 (same files Google Fonts serves) | SIL Open Font License 1.1 - `assets/fonts/OFL-DM-Sans.txt` |
| Manrope (variable, 200-800) | `manrope-latin-wght-normal.woff2`, `manrope-latin-ext-wght-normal.woff2` | Fontsource package `@fontsource-variable/manrope` 5.3.0 | SIL Open Font License 1.1 - `assets/fonts/OFL-Manrope.txt` |

The `.woff2` files are unmodified copies from those npm releases (registry.npmjs.org, `@fontsource-variable/dm-sans@5.3.0`,
`@fontsource-variable/manrope@5.3.0`); only the Latin and Latin Extended subsets are shipped.

The OFL allows the fonts to be used, bundled and redistributed with the site (commercial use included) as long as
the licence text stays with the font files and the fonts are not sold on their own. Keep the two `OFL-*.txt` files
next to the `.woff2` files.

To load them from Google Fonts instead, delete the four `@font-face` blocks at the top of `assets/css/site.css`,
remove the two `<link rel="preload">` tags from each page, and add to each `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,100..1000&family=Manrope:wght@200..800&display=swap">
```

## Code

`site.css` and `site.js` were written from scratch for this site. Class names follow a simple
`block__part--variant` pattern (for example `.page-hero__grid`, `.btn--violet`). Colours live as custom properties at
the top of `site.css` (`--violet`, `--violet-deep`, `--grey`, `--night`, ...).
