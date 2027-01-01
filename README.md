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
| `src/content/photos.ts` | Photo catalogue: imports, alt text, captions and crop focus. |
| `src/app/` | Pages: `/`, `/about`, `/good-news`, `/community`, `/visit`, plus 404, sitemap, robots, manifest, OG image and icons. |
| `src/app/globals.css` | Design system: tokens, type, buttons, frames and the motion layer. |
| `src/components/motion/` | `MotionRuntime` (reveals and header surface tracking) and `Words` (word-by-word headlines). |
| `src/components/sections/` | Page hero, scripture block, pinned values sequence, visit panel. |
| `src/components/media/` | Filmstrip and the gallery with its lightbox. |
| `brand-source/website-2019/` | Untouched originals downloaded from the church's website. |
| `scripts/prepare_images.py` | Builds `src/assets/` from `brand-source/` (`npm run images`, needs Pillow). |
| `docs/` | Discovery report, creative direction, questions for the church, final report. |

## Adding content

- **Service times:** set `church.serviceTimes` to `[{ label: "Sunday service", day: "Sunday", time: "11:00" }]`.
- **Contact:** set `church.email` and `church.phone`.
- **Photos:** add originals to `brand-source/`, register them in `scripts/prepare_images.py`, run `npm run images`, then import them in `src/content/photos.ts`.

## Motion principles

- Hidden start states apply only under `html[data-motion]`, which is set by JS when reduced motion is **not** requested. Without JS, or with reduced motion, all content shows immediately.
- Parallax and the hero fade-out use CSS scroll-driven animations (compositor thread). Browsers without support show static images.
- Elements observed by `IntersectionObserver` must not clip themselves (`[data-unveil]` clips its children, not itself).
