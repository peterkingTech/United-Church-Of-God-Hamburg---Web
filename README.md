# United Church of God · Grace Arena Hamburg: website

The new website of United Church of God International, Grace Arena Hamburg. It replaces the 2019 WordPress site at unitedchurchhamburg.com.

Stack: Next.js 16.5.3 (App Router, fully static), React 19, TypeScript and CSS Modules. No animation or UI libraries.

## Run it

```bash
npm install
npm run dev        # http://localhost:3300
npm run build      # production build (all pages prerendered)
npm run start      # serve the production build on :3300
npm run lint && npm run typecheck
```

## Where things live

| Path | What |
|---|---|
| `src/content/church.ts` | **Every church fact shown on the site.** Values still awaited are `null`; fill them in and the "to follow" notes disappear. |
| `src/content/photos.ts`, `cutouts.ts` | The Christmas photos, and the group cut-outs with alt text, captions and colour tones. |
| `src/app/` | Pages: `/`, `/about`, `/good-news`, `/community`, `/visit`, `/impressum`, `/datenschutz`, plus 404, sitemap, robots, manifest, share image and icons. |
| `src/app/globals.css` | Design system: tokens, type, buttons, frames and the motion layer. |
| `src/components/motion/` | `MotionRuntime` (reveals and header surface tracking) and `Words` (word-by-word headlines). |
| `src/components/sections/` | Page hero, scripture block, pinned values sequence, visit panel, legal-page layout. |
| `src/components/media/` | Hamburg hero film, cut-out stage, pinned church-family sequence, Christmas film, photo slides, generated light field. |
| `brand-source/website-2019/` | Untouched originals downloaded from the church's website. |
| `scripts/prepare_images.py` | Builds the Christmas photos and the icons from `brand-source/` (`npm run images`, needs Pillow). |
| `scripts/cutouts.py` | Removes the backgrounds from the group portraits (WebP cut-outs and their colour tones). |
| `scripts/og_image.py` | Builds the link-preview image `src/app/opengraph-image.jpg` in the brand fonts (`scripts/fonts/`, OFL). |
| `scripts/build-static.mjs` | `npm run build:static`: a fully static copy of the site in `dist/`, for drag-and-drop hosting. |
| `docs/` | Discovery report, creative direction, questions for the church, final report. |

## Adding content

- **Service times:** set `church.serviceTimes` to `[{ label: "Sunday service", day: "Sunday", time: "11:00" }]`.
- **Contact:** set `church.email` and `church.phone`.
- **Legal (Impressum, Datenschutz):** set `church.legal` (name, representative, register, person responsible) and `church.address.postcode`. The pages show "[wird ergänzt]" until then.
- **Site address:** `NEXT_PUBLIC_SITE_URL` (see `.env.example`). It defaults to the Netlify address.
- **Photos:** add originals to `brand-source/`, register them in `scripts/prepare_images.py`, run `npm run images`, then import them in `src/content/photos.ts`.

## Motion principles

- Hidden start states apply only under `html[data-motion]`, which is set by JS when reduced motion is **not** requested. Without JS, or with reduced motion, all content shows immediately.
- Parallax and the hero fade-out use CSS scroll-driven animations (compositor thread). Browsers without support show static images.
- Elements observed by `IntersectionObserver` must not clip themselves, or the observer sees zero area and never fires.
- The navigation bar switches light or dark instantly, with no colour fade, so its text is never unreadable halfway through.
