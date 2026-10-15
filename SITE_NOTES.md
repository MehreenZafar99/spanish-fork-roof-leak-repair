# SITE_NOTES - Roof Leak Pros

| Item | Value |
|---|---|
| Business name | **Roof Leak Pros** |
| Phone (display) | **(385) 337-3183** |
| Phone (links) | `tel:+13853373183` (every call button, nav, sticky button, footer) |
| Service area | Spanish Fork, UT only (14 neighborhoods) |
| Pages | 36 (one per markdown file in `spanish-fork-content/`) |
| Design | Own stylesheet `assets/css/site.css` (DM Sans + Manrope; cream #fffdf8, sand #f3efe5, night #17150f) with a **violet** accent: main #6d28d9, deep #5b21b6, glow/on-dark #a78bfa, wash #ede9fe, soft #c4b5fd (rgb 109, 40, 217). |

## Placeholder decisions (please confirm)

- `{{PHONE}}` -> (385) 337-3183 everywhere (170 occurrences in the source markdown).
- `{{DATE}}` (Privacy Policy, Terms) -> **October 6, 2026** (build date). Update if a different effective date is wanted.
- `{{HOURS}}` (Contact page) had no value supplied. Used neutral copy: *"Call any day for current availability. Active leaks are handled first."* (also shown in the footer and contact blocks). **Replace with real hours when known.**
- No street address, email, license number, reviews, star ratings, years in business, or response-time promises were invented. Typical contractor-site extras ("24/7", "licensed & insured", arrival-time promises, partner-brand logos, social links, newsletter form, Google Map embed) were left out because the customer content does not support them (and the Privacy Policy says the site has no forms).
- Section eyebrows / button labels (e.g. "Good questions", "Ask a pro") are short UI microcopy; all body copy, headings, FAQs and lists come from the markdown.
- Trust strip items are condensed from about.md ("Leaks are all we do", "We look before we talk price", "We show you the problem", "Spanish Fork only").
- No canonical/og:url tags because no production domain was given. Add them once the domain is known.

## Page list

| URL | File | `<title>` |
|---|---|---|
| `/` | `index.html` | Roof Leak Repair Spanish Fork UT | Fast Local Leak Fixes |
| `/about/` | `about/index.html` | About Us | Spanish Fork Roof Leak Repair |
| `/contact/` | `contact/index.html` | Contact Us | Roof Leak Repair Spanish Fork UT |
| `/privacy-policy/` | `privacy-policy/index.html` | Privacy Policy | Spanish Fork Roof Leak Repair |
| `/roof-leak-repair-cost/` | `roof-leak-repair-cost/index.html` | Roof Leak Repair Cost in Spanish Fork, UT | 2026 Guide |
| `/service-areas/` | `service-areas/index.html` | Roof Leak Repair Service Areas in Spanish Fork, UT |
| `/services/` | `services/index.html` | Roof Leak Repair Services in Spanish Fork, UT |
| `/terms/` | `terms/index.html` | Terms of Use | Spanish Fork Roof Leak Repair |
| `/service-areas/canyon-creek/` | `service-areas/canyon-creek/index.html` | Roof Leak Repair Canyon Creek Spanish Fork UT |
| `/service-areas/canyon-ridge/` | `service-areas/canyon-ridge/index.html` | Roof Leak Repair Canyon Ridge Spanish Fork UT |
| `/service-areas/canyon-view-meadows/` | `service-areas/canyon-view-meadows/index.html` | Roof Leak Repair Canyon View Meadows Spanish Fork UT |
| `/service-areas/downtown-spanish-fork/` | `service-areas/downtown-spanish-fork/index.html` | Roof Leak Repair Downtown Spanish Fork UT | Older Homes |
| `/service-areas/legacy-farms/` | `service-areas/legacy-farms/index.html` | Roof Leak Repair Legacy Farms Spanish Fork UT |
| `/service-areas/maple-mountain/` | `service-areas/maple-mountain/index.html` | Roof Leak Repair Maple Mountain Spanish Fork UT | Snow Leaks |
| `/service-areas/oakridge-cove/` | `service-areas/oakridge-cove/index.html` | Roof Leak Repair Oakridge Cove Spanish Fork UT |
| `/service-areas/quiet-valley/` | `service-areas/quiet-valley/index.html` | Roof Leak Repair Quiet Valley Spanish Fork UT |
| `/service-areas/river-point/` | `service-areas/river-point/index.html` | Roof Leak Repair River Point Spanish Fork UT |
| `/service-areas/river-run/` | `service-areas/river-run/index.html` | Roof Leak Repair River Run Spanish Fork UT |
| `/service-areas/skye-meadows/` | `service-areas/skye-meadows/index.html` | Roof Leak Repair Skye Meadows Spanish Fork UT |
| `/service-areas/spanish-fields/` | `service-areas/spanish-fields/index.html` | Roof Leak Repair Spanish Fields Spanish Fork UT |
| `/service-areas/the-oaks/` | `service-areas/the-oaks/index.html` | Roof Leak Repair The Oaks Spanish Fork UT | Tree Debris Leaks |
| `/service-areas/the-ridge/` | `service-areas/the-ridge/index.html` | Roof Leak Repair The Ridge Spanish Fork UT | Bench Homes |
| `/services/chimney-leak-repair/` | `services/chimney-leak-repair/index.html` | Chimney Leak Repair Spanish Fork UT | Flashing and Crowns |
| `/services/emergency-roof-leak-repair/` | `services/emergency-roof-leak-repair/index.html` | Emergency Roof Leak Repair Spanish Fork UT | Call Now |
| `/services/emergency-roof-tarping/` | `services/emergency-roof-tarping/index.html` | Emergency Roof Tarping Spanish Fork UT | Stop Water Fast |
| `/services/flat-roof-leak-repair/` | `services/flat-roof-leak-repair/index.html` | Flat Roof Leak Repair Spanish Fork UT | TPO, EPDM, BUR |
| `/services/ice-dam-roof-leak-repair/` | `services/ice-dam-roof-leak-repair/index.html` | Ice Dam Roof Leak Repair Spanish Fork UT | Winter Leaks |
| `/services/metal-roof-leak-repair/` | `services/metal-roof-leak-repair/index.html` | Metal Roof Leak Repair Spanish Fork UT | Seams and Screws |
| `/services/roof-flashing-leak-repair/` | `services/roof-flashing-leak-repair/index.html` | Roof Flashing Leak Repair Spanish Fork UT | Walls and Edges |
| `/services/roof-leak-detection/` | `services/roof-leak-detection/index.html` | Roof Leak Detection Spanish Fork UT | Find the Real Source |
| `/services/roof-valley-leak-repair/` | `services/roof-valley-leak-repair/index.html` | Roof Valley Leak Repair Spanish Fork UT | Open and Closed |
| `/services/roof-vent-pipe-boot-leak-repair/` | `services/roof-vent-pipe-boot-leak-repair/index.html` | Roof Vent and Pipe Boot Leak Repair Spanish Fork UT |
| `/services/shingle-roof-leak-repair/` | `services/shingle-roof-leak-repair/index.html` | Shingle Roof Leak Repair Spanish Fork UT | Asphalt Shingles |
| `/services/skylight-leak-repair/` | `services/skylight-leak-repair/index.html` | Skylight Leak Repair Spanish Fork UT | Reflash and Reseal |
| `/services/storm-hail-damage-roof-leak-repair/` | `services/storm-hail-damage-roof-leak-repair/index.html` | Storm and Hail Damage Roof Leak Repair Spanish Fork UT |
| `/services/tile-roof-leak-repair/` | `services/tile-roof-leak-repair/index.html` | Tile Roof Leak Repair Spanish Fork UT | Concrete and Clay |

## Page layouts

- **Home**: hero + call card -> promise bar -> feature (Signs) -> service spotlight cards + numbered link grid -> reasons grid (Spanish Fork weather) -> dark list (What to do while you wait) -> feature (Repair or replace) -> process steps -> photo callout -> neighbourhood map -> FAQ -> call banner -> contact.
- **Service pages**: page hero with breadcrumbs -> markdown sections mapped by shape (bold-lead lists -> reasons grid / dark list; numbered steps or 'How we repair/find' -> process steps; 'Signs' lists -> warning photo band; prose -> feature split / photo rows; link lists -> dark list) -> FAQ -> related services -> call banner -> contact.
- **Neighborhood pages**: hero with area card -> first section -> dark 14-service tile index -> remaining sections (drop-cap story, rows, signs) -> coverage map -> other neighborhoods -> local FAQ -> photo CTA -> area contact.
- **Services / Service areas / About / Contact / Cost / Privacy / Terms**: page hero + the same section components (the cost guide adds the price table; legal pages use a short hero and a single text column).

## v2 revision (October 6, 2026)

- **Purple accent** replaces the orange everywhere: main `#6d28d9`, dark `#5b21b6`, bright / on-dark `#a78bfa`, tint `#ede9fe`, light `#c4b5fd`, rgb `109, 40, 217`. Image placeholders (purple stripes), map pins/roads, favicon and shadows were re-coloured too.
- **Contrast (WCAG AA)**: muted grey darkened to `#5f5b52`; greys and accents on dark bands lightened (`#bdb6a9`, `#a78bfa`, `#c4b5fd`); purple bands use white / `#ede9fe` text only; map water label darkened. Checked automatically on all 36 pages at 1440 / 1024 / 768 / 390 / 360 px (0 failures).
- **Phone number**: every visible `(385) 337-3183` is wrapped in `<span class="no-wrap">` by the generator; buttons never wrap and shrink their padding on very small screens. The mobile menu now ends with a call block and the sticky mobile button shows the number.
- **Body text** 16px -> 17.5px (line-height 1.7); card / list / FAQ / footer text raised to roughly 15-17px; headings unchanged except long hero headlines on phones, which are scaled down so words like "Neighborhoods" fit.
- **Layout**: card grids are balanced (incomplete last rows stretch across the row; odd-count link lists end with a "Not sure which repair you need?" call cell or an "All Spanish Fork service areas" cell); 4-item roof-type grid is 4 columns; 5-item grids are 3 + 2; equal-height cells with "View details" pinned to the bottom; double padding between two same-colour sections removed; stray divider lines in image rows removed; about-block images match the copy height; FAQ answers no longer clipped; price table stacks on phones; legal hero shortened; contact page no longer repeats the phone number as a paragraph and gets its own call button.

## v3 code rewrite (October 6, 2026)

- The stylesheet and script are now written from scratch for this site: `assets/css/site.css` (one commented file, own class names and tokens) and `assets/js/site.js` (menu, FAQ, process steps, image placeholders). No CSS, JS, font or image file from any other site is included.
- Fonts are the Fontsource builds of DM Sans and Manrope (SIL OFL 1.1, licence files in `assets/fonts/`).
- The scroll-reveal animation was dropped; content is visible immediately. Visual result is otherwise unchanged from v2 (checked page by page with computed-style and screenshot comparisons).
- Images use a `data-img` attribute (path relative to `assets/images/`); a missing file shows the striped placeholder with that path as a tooltip.

## Regenerating

The generator lives outside the zip at `/workspace/spanish-fork-build/` (`python3 run.py`). It re-reads `/workspace/spanish-fork-content/` and rebuilds this folder from scratch.

## v4 content cleanup (October 7, 2026)

- Removed invented brand sign-off tagline (leaks-only claim) from microcopy; sign-off now reads "Spanish Fork, UT".
- Removed home-hero **stat-row** (big dual "14" counts for services / neighborhoods) and neighborhood-page **figures** stats strip (big 14 / 14 / 1). No empty layout holes left.
- Kept cream **roof types** strip (asphalt / metal / tile / flat / TPO) on the home page.
- Trust strip ("Leaks are all we do", etc.) kept — condensed from customer about.md, not invented fluff.

## Images

Status: all 22 images installed (WebP q80, Spanish Fork UT GPS metadata). See IMAGES_NEEDED.md and /workspace/spanish-fork-IMAGES-src/MAPPING.md.
