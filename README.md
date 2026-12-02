# junglecode.jp

The JungleCode website: Japan market entry for AI companies, with a healthcare page, notes and a full Japanese mirror at `/ja/`.

It's a static [Astro](https://astro.build) site. Pages ship as plain HTML and CSS with a little JavaScript for the navigation, the stage chooser, the counting figures, the reveals and the contact form. Everything still reads with JavaScript off.

## Run it

```bash
npm install
npm run dev                         # http://localhost:4321, draft notes visible
SHOW_DRAFTS=1 npm run build && npm run preview   # production build with drafts, for review
npm run build                       # what GitHub Actions ships, drafts left out
npm run check:copy                  # house writing rules (no em or en dashes, no semicolons)
```

Add `?theme=light` or `?theme=dark` to any URL to pin the palette for review. Otherwise the site follows the visitor's system setting.

## Where things live

| What | Where |
| --- | --- |
| English copy, every page | `src/data/en.ts` |
| Japanese copy, same shape (type-checked against English) | `src/data/ja.ts` |
| Email, booking link, form endpoint, LinkedIn links | `src/data/config.ts` |
| Notes | `src/content/notes/*.md` |
| Design tokens (colour, type scale, spacing, motion) | `src/styles/global.css` |
| Sections | `src/components/*.astro` |
| Photographs and portraits | `src/assets/` |
| Favicons and share images | `public/` |

## Notes

Notes are switched off for now: `NOTES_ENABLED` in `src/data/features.ts` is `false`, which hides the home page section, the nav and footer links and every note page (`/notes/` sends visitors home), and drops the notes-only photo credit. Set it to `true` to bring them back.

Each note is a Markdown file with `draft: true` until it's approved. Drafts appear in development and in `SHOW_DRAFTS=1` builds with a yellow "Draft for review" marker and `noindex`, and they're left out of production builds entirely. When there are no published notes, the Notes section and its nav link disappear and the notes page says the first ones are on their way.

Places where a founder's own example belongs are marked in the drafts as yellow editor prompts (`<p class="editor-prompt">`). Replace each one with the real story, or delete it, then set `draft: false`.

Front matter: `title`, `description`, `date`, `authors`, `summary_ja` (shown on Japanese pages and beside the note), `draft`, `order` (ties on the same date), `plate` (the photograph at the top) and `aside` (the photograph beside the body), both keys from `src/data/photoKeys.ts`.

## Type, colour and the tiles

- Latin type is Hedvig Letters Serif (display, with optical sizes) and Schibsted Grotesk (text), self-hosted through Fontsource. The site makes no third-party requests.
- Japanese pages also load Noto Serif JP and IBM Plex Sans JP from `src/styles/ja-fonts.css`. English pages don't load them, and the few Japanese characters they show fall back to the system's Japanese fonts.
- The one accent is the yellow of tenji blocks, the tactile paving that guides people through every station in Japan. Guidance tiles (four raised bars) lead through the page: the route of the four stages fills as you scroll and stops at the stage a visitor picks. Warning tiles (dots) mark the places where entries stall. They are drawn as SVG masks in `src/styles/global.css` (`.tile`, `.guide`, `.dotfield`). The footer says what they are in one line.
- The deep green field carries healthcare. The contact section is the yellow field.
- `public/favicon.svg` and the PNG icons are one lit guidance tile, made by `node scripts/brand-assets.mjs`. The share images (`og.jpg`, `og-ja.jpg`) are drawn by `scripts/og/card.html` (open it at 1200 × 630, add `?lang=ja` for Japanese, and save a JPEG screenshot).

## Motion

Headlines rise in on load, text rises and photographs unmask as they arrive, figures count up once, the yellow rules under them draw in, the stall tiles light, the route of guidance tiles fills with the scroll, a thin yellow line under the bar shows how far down the page you are, and pages cross-fade into each other. All of it is switched off for visitors who ask for reduced motion, and every word is in the HTML from the first paint.

## Images

Four photographs are real, openly licensed work from Wikimedia Commons: the home page hero's day and night views of Roppongi with Tokyo Tower behind, by David Kernan (the day one is cropped so the towers lead, with a light contrast and clarity grade to cut the haze), Tokyo Station's Marunouchi side by 掬茶, and a Shinkansen at Tokyo by David Kernan. Their licences (CC BY 4.0 and CC BY-SA 4.0) need a visible credit, so the credits page at `/credits/` lists each one, and a small "Photo credits" link at the foot of every page leads there. The list lives in `src/data/credits.ts`. Add any new real photo there.

The hero shows its night photo from 6pm to 6am on the visitor's own clock. Add `?daypart=day` or `?daypart=night` to pin it for review.

The other photographs of Tokyo, its hospitals and a care home (`src/assets/photos/`) are AI-generated editorial photographs (final set, Nov 2026), made to set the art direction. Replace them with licensed or commissioned photography before launch, keeping the same file names and roughly the same framing. `src/components/Photos.ts` holds each one's focal point.

Founder portraits start from colour masters in `assets-source/portraits/`. Each was made by editing that founder's own photo into one consistent studio session (the same grey backdrop, soft light and framing) while keeping the face unchanged. They were checked against the source photos side by side and with Apple Vision face geometry, landing within about 2% of the source on average. Both share one pose, light, backdrop and lens, and were cropped so the eyes sit level at the same height with the same head size. A final retouch, which never redraws a face, removed white specks from the hair and put back natural skin texture. `scripts/portraits.mjs` scales both to 640 × 800 in colour, since the site shows them small. Each founder should approve their portrait before launch, and real studio photos can replace the masters at any time.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`. Before the first merge, switch **Settings > Pages > Build and deployment > Source** to **GitHub Actions**. The custom domain (`junglecode.jp`) stays as configured.

## Launch checklist

- [ ] Choose a public contact address and set `EMAIL` in `src/data/config.ts` (it is `null`, so no address is shown and visitors use the form)
- [ ] When there is a real booking link, paste it into `BOOKING_URL` and set `BOOKING_ENABLED` to `true` in `src/data/features.ts` (the "Book an intro call" buttons are hidden until then)
- [x] Japanese copy reviewed by three models in Nov 2026 (still worth a native speaker's final read)
- [ ] Jet and Aditya review their bios, their portraits, the origin story and the sample Readiness Sprint agenda
- [x] Photographs regenerated at final quality (optional: swap in licensed or commissioned ones for everything in `src/assets/photos/` except `tokyo-day`, `tokyo-night`, `marunouchi` and `shinkansen`) with licensed or commissioned ones
- [ ] When the notes are ready: edit the three drafts, replace the editor prompts with real examples, set `draft: false`, and set `NOTES_ENABLED` to `true`
- [x] Anonymized engagement line removed
- [x] Healthcare framing confirmed
- [x] Test submission accepted by Formspree (Nov 30, 2026). Confirm it reached the configured inbox
- [ ] Switch GitHub Pages to deploy from GitHub Actions, then merge
