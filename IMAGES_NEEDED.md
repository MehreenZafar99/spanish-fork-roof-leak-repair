# IMAGES_NEEDED - Roof Leak Pros (Spanish Fork, UT)

No stock or third-party images were copied or hotlinked. Every image slot on the site points at a real path under `assets/images/`.
Until a file exists, the page shows a striped purple/ivory CSS placeholder (no broken-image icons) and hovering it shows the expected path.
Drop a correctly named file in and it appears automatically - no HTML edits needed.

**Total images to create: 22**

**Status: all 22 images installed**

## Specs

- Format: **WebP** (quality ~80). Keep the exact file names and folders below.
- Hero images (1920 x 1080): the left ~55% sits under a dark gradient with the headline, so keep the main subject right of centre.
- Portrait detail images (1000 x 1250, 4:5): shown in the 'about' split block beside the copy. On desktop the frame now matches the height of the text beside it (cropped with object-fit: cover, roughly 4:5 to 1:1), and on phones/tablets it is shown 4:3 - keep the main subject centred.
- Use real Spanish Fork / Utah County-style homes (snow, Wasatch mountains, canyon wind) where possible. No Southern California scenery, no palm trees, no stucco-and-tile desert look except on the tile-roof image.
- Avoid text/logos baked into images.

## Reuse map (aliases — no extra files)

**Page heroes folded onto `pages/home-hero.webp`:** `/about/`, `/services/`, `/contact/`, `/privacy-policy/`, `/terms/` (plus home).

**Cost guide:** hero + about portrait both use `shared/roof-assessment-photos.webp`.

**Neighborhoods:** every `/service-areas/<slug>/` hero + photo-CTA uses `pages/service-areas-hero.webp`; about portraits use `pages/service-areas-detail.webp`.

**Service hero/card aliases (no unique file):**
- `roof-valley-leak-repair` → `services/shingle-roof-leak-repair.webp`
- `roof-vent-pipe-boot-leak-repair` → `services/shingle-roof-leak-repair.webp`
- `roof-flashing-leak-repair` → `services/chimney-leak-repair.webp`

**Service about portraits (no `*-detail.webp`):** point at `pages/about-detail.webp`, `pages/home-detail.webp`, `pages/home-repair-or-replace.webp`, or `shared/snow-ice-dam-roof.webp` depending on the service.

## Page heroes & page-specific images (6)

| Path | Approx size | What to show | Used on |
|---|---|---|---|
| `assets/images/pages/about-detail.webp` | 1000 x 1250 (4:5 portrait) | About portrait: technician in an attic following a water trail along decking/rafters with a flashlight | 6 pages (e.g. `/about/`, `/service-areas/river-point/`, `/services/chimney-leak-repair/`) |
| `assets/images/pages/home-detail.webp` | 1000 x 1250 (4:5 portrait) | Home 'Signs your roof is leaking' portrait: yellow/brown ceiling stain near a light fixture, or damp flattened attic insulation | `/`, `/services/emergency-roof-leak-repair/`, `/services/emergency-roof-tarping/`, `/services/storm-hail-damage-roof-leak-repair/` |
| `assets/images/pages/home-hero.webp` | 1920 x 1080 | Home hero: roofer repairing a leak on a shingle roof of a Spanish Fork home, Wasatch mountains / Spanish Fork Canyon in the background (left 55% darkened by overlay - keep subject right of centre) | 6 pages (e.g. `/`, `/about/`, `/contact/`) |
| `assets/images/pages/home-repair-or-replace.webp` | 1000 x 1250 (4:5 portrait) | Home 'Repair or Replace?' portrait: roofer kneeling on a shingle roof pointing at one failed spot (single pipe boot / few shingles) | 7 pages (e.g. `/`, `/services/flat-roof-leak-repair/`, `/services/metal-roof-leak-repair/`) |
| `assets/images/pages/service-areas-detail.webp` | 1000 x 1250 (4:5 portrait) | Service areas portrait: residential Spanish Fork street with a mix of older and newer roofs | 7 pages (e.g. `/service-areas/`, `/service-areas/canyon-ridge/`, `/service-areas/canyon-view-meadows/`) |
| `assets/images/pages/service-areas-hero.webp` | 1920 x 1080 | Service areas hero: elevated view over Spanish Fork rooftops toward Spanish Fork Canyon / Maple Mountain | 15 pages (e.g. `/service-areas/`, `/service-areas/canyon-creek/`, `/service-areas/canyon-ridge/`) |

## Service images — hero + card (11)

| Path | Approx size | What to show | Used on |
|---|---|---|---|
| `assets/images/services/chimney-leak-repair.webp` | 1920 x 1080 | Chimney Leak Repair hero + card image: new flashing and counterflashing around a brick chimney | `/services/chimney-leak-repair/`, `/services/emergency-roof-leak-repair/`, `/services/roof-flashing-leak-repair/`, `/services/skylight-leak-repair/` |
| `assets/images/services/emergency-roof-leak-repair.webp` | 1920 x 1080 | Emergency Roof Leak Repair hero + card image: roofer working on a wet roof during/after rain, water stain on ceiling inset | `/`, `/services/`, `/services/emergency-roof-leak-repair/` |
| `assets/images/services/emergency-roof-tarping.webp` | 1920 x 1080 | Emergency Roof Tarping hero + card image: blue tarp being secured with battens over a damaged section of a pitched roof | `/`, `/services/`, `/services/emergency-roof-tarping/` |
| `assets/images/services/flat-roof-leak-repair.webp` | 1920 x 1080 | Flat Roof Leak Repair hero + card image: repairing a TPO/EPDM seam on a low-slope porch or garage roof | `/service-areas/river-run/`, `/services/flat-roof-leak-repair/` |
| `assets/images/services/ice-dam-roof-leak-repair.webp` | 1920 x 1080 | Ice Dam Roof Leak Repair hero + card image: ice dam and icicles along a snowy eave, safe removal | `/services/ice-dam-roof-leak-repair/` |
| `assets/images/services/metal-roof-leak-repair.webp` | 1920 x 1080 | Metal Roof Leak Repair hero + card image: tightening/replacing screws and washers on a standing-seam or exposed-fastener metal roof | `/services/metal-roof-leak-repair/` |
| `assets/images/services/roof-leak-detection.webp` | 1920 x 1080 | Roof Leak Detection hero + card image: technician tracing water stains on attic decking with a moisture meter / flashlight | `/services/`, `/services/roof-leak-detection/` |
| `assets/images/services/shingle-roof-leak-repair.webp` | 1920 x 1080 | Shingle Roof Leak Repair hero + card image: replacing missing/cracked asphalt shingles on a pitched roof | `/services/roof-valley-leak-repair/`, `/services/roof-vent-pipe-boot-leak-repair/`, `/services/shingle-roof-leak-repair/` |
| `assets/images/services/skylight-leak-repair.webp` | 1920 x 1080 | Skylight Leak Repair hero + card image: re-flashing a skylight on a shingle roof | `/services/skylight-leak-repair/` |
| `assets/images/services/storm-hail-damage-roof-leak-repair.webp` | 1920 x 1080 | Storm and Hail Damage Roof Leak Repair hero + card image: hail-bruised and wind-lifted shingles, storm clouds over Spanish Fork | 5 pages (e.g. `/`, `/service-areas/quiet-valley/`, `/services/`) |
| `assets/images/services/tile-roof-leak-repair.webp` | 1920 x 1080 | Tile Roof Leak Repair hero + card image: lifting concrete/clay roof tiles to repair underlayment | `/services/tile-roof-leak-repair/` |

## Shared images (reused across many pages) (5)

| Path | Approx size | What to show | Used on |
|---|---|---|---|
| `assets/images/shared/ceiling-water-stain.webp` | 1920 x 1000 | Brown water stain on a ceiling / bubbling drywall near a light fixture (wide; dark overlay sits behind the warning-signs card) | 10 pages (e.g. `/service-areas/downtown-spanish-fork/`, `/service-areas/maple-mountain/`, `/service-areas/skye-meadows/`) |
| `assets/images/shared/emergency-banner.webp` | 1920 x 900 | Roofer working on a roof at dusk or in light rain; wide banner, text card sits on the left | `/`, `/services/` |
| `assets/images/shared/process-roof-inspection.webp` | 1000 x 1060 | Roofer on a ladder/roof inspecting a Spanish Fork home; used beside every step-by-step process block | 20 pages (e.g. `/`, `/contact/`, `/service-areas/canyon-view-meadows/`) |
| `assets/images/shared/roof-assessment-photos.webp` | 1920 x 1080 | Roofer showing a homeowner photos of their roof on a tablet in the driveway | `/roof-leak-repair-cost/`, `/service-areas/canyon-ridge/`, `/service-areas/legacy-farms/`, `/services/tile-roof-leak-repair/` |
| `assets/images/shared/snow-ice-dam-roof.webp` | 1200 x 900 | Snow-covered Spanish Fork roof with icicles / ice ridge along the eaves | 8 pages (e.g. `/about/`, `/roof-leak-repair-cost/`, `/service-areas/canyon-view-meadows/`) |
