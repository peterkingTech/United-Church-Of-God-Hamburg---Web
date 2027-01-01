# Final report: United Church Hamburg rebrand and website

> **Revision 2 (1 January 2027), after the owner's review.** It supersedes sections 2 and 3 where they differ.
>
> - **Logo in the navigation bar only.** The church name beside it types itself out and back, as on P2P Global. The emblem is removed from the hero, footer, About page and share image.
> - **No brand colours.** The site is now ink, ivory and warm greys, with one restrained accent: sandstone, `#C2A878` on dark (8.6:1) and `#7A6444` on light (5.1:1), used only for dots, references and progress lines.
> - **New type pairing:** Plus Jakarta Sans (bold headlines), Instrument Serif italic (accent words and scripture) and Inter (body). One section-head pattern aligns every page.
> - **No framed photos.** The group portraits have their backgrounds removed (`scripts/cutouts.py`: two open segmentation models, silhouette hole-filling so no face is lost, an edge-only wall rule, and per-photo clean-up zones). Each group stands on a soft wash in the colours of its own clothing (`src/content/cutout-tones.json`).
> - **The sanctuary photo (projector screen) is removed from the whole site.** The Visit hero shows the welcoming couple instead.
> - **No text over faces.** The heroes place the words beside the people, never on them.
> - **Cinematics:**
>   - A generated light film (canvas) behind the heroes.
>   - Hero slides of the groups, with the hero's colour shifting to each group.
>   - A scrolling marquee of the values.
>   - Pinned values, a pinned mission timeline, and a pinned horizontal "church family" sequence that also changes colour per group.
>   - A film made from the Christmas 2019 photos (`public/media/film/`).
>   - Edge-to-edge photo slides.
> - **Recommendations for content to add** are in `docs/RECOMMENDATIONS.md`.

1 January 2027 · Local preview: **http://localhost:3300** · Project: `VS Editor/united-church-hamburg-web`

## 1. What was delivered

| Phase | Output |
|---|---|
| 1. Discovery | `docs/01-DISCOVERY.md`: audit of the old site, the local computer search (nothing found), the social and web search, asset inventory, and a study of the reference projects |
| 2. Creative strategy | `docs/02-CREATIVE-DIRECTION.md`: the "Shepherd's Arena" brand idea, colour system (with measured contrast), typography, graphic language, architecture, homepage concept, motion strategy, mobile |
| 3. Visual design | Homepage built first and reviewed on desktop and mobile; issues fixed before the other pages were built |
| 4. Development | Five pages, a 404 page, sitemap, robots, manifest, icons, social preview image, redirects from the old WordPress addresses |
| 5. QA | Desktop and mobile review of every page, interaction tests, no-JS and reduced-motion tests, accessibility checks, production build, performance measurements |
| 6. This report | Plus `docs/QUESTIONS.md` (22 questions for the church) and `README.md` |

## 2. What changed

**Before:** one WordPress page of text (the salvation message), an "About US" page, a gallery, and a map. There were no service times or contact details, a theme placeholder was visible, and the vision and values were hidden.

**After:** a story-led site, built in the church's own words and photographs.

| Page | Content |
|---|---|
| **Home** | Cinematic choir hero with the vision verse, welcome and mission, the pinned vision and values sequence, the mission in four movements, a community filmstrip, a Christmas 2019 photo wall, a Good News teaser, visit details and a closing invitation |
| **About** | Mission, vision and values, statement of faith, the Good Shepherd emblem, pastoral leadership. A sticky chapter bar aids navigation. |
| **The Good News** | Pastor Enofe's complete message as a long-form article: reading-progress line, drop cap, the three reasons, the prayer in a feature card, and his sign-off |
| **Community** | Group portraits with captions, and the Christmas 2019 gallery with a full-screen viewer (keyboard and swipe) |
| **Visit** | Address, links to Google Maps and OpenStreetMap, bus lines, a four-step route, service times and contact (both awaiting details) |

**Old links still work:** `?page_id=54` redirects to `/about`, `?page_id=39` to `/visit`, and `?page_id=928` to `/community`.

## 3. Improvements

- **Identity:** a coherent brand taken from the church's own colours (the royal blue of the logo, the purple of the sanctuary drapes, the burgundy of the choir robes, the gold of the embroidery), paired with Fraunces and Manrope, and an arch motif taken from the oval emblem.
- **Motion:**
  - Word-by-word headline reveals, clip-reveal photos and scroll-driven parallax.
  - A pinned values sequence with a progress rail.
  - The hero settles in on load and lifts away on scroll.
  - The header adapts its colours to the light or dark section beneath it.
  - Everything is switched off under reduced motion and degrades gracefully without JS (both tested).
- **Performance** (production build, measured locally):

  | Page | LCP, mobile | LCP, desktop |
  |---|---|---|
  | Home | 1.4 s | 1.7 s |
  | About | 1.7 s | 3.1 s |
  | Community | 2.5 s | 4.1 s |

  CLS is 0.000 to 0.003. Inner-page desktop figures were measured on a cold image cache. All pages are static HTML. Images are served as AVIF or WebP at the size each layout needs. No animation library is used.
- **Accessibility:**
  - Skip link, semantic landmarks and heading order.
  - Alt text on every content photo.
  - A lightbox based on the native `<dialog>` (focus trap, Escape to close).
  - A mobile menu with Escape to close and locked background scrolling.
  - Touch targets of at least 44 px.
  - Measured WCAG contrast. A deeper "gold ink" was introduced after QA found bright gold on parchment at only 2.2:1.
- **Privacy and security:**
  - Fonts are self-hosted.
  - The map is a link, not an embed, so no consent banner is needed.
  - No trackers or third-party requests.
  - A strict CSP, HSTS and frame protection are in place.
- **SEO:** per-page titles and descriptions, canonical URLs, Church JSON-LD with the address, sitemap, robots, and a 1200×630 share image.

## 4. Content still missing (see `docs/QUESTIONS.md`)

Critical before launch:
- **Service times**
- **Phone and email**
- **Postcode**
- **Impressum and Datenschutz** (legally required in Germany)
- **Photo consent**, especially for the children

Also open: the pastor's full name and portrait, the leadership team, church history, ministry details, events, sermons or streams, social accounts, a high-resolution logo, and photos newer than 2020.

The site shows neutral notes such as "Service times will be published here shortly" in place of invented details.

## 5. Needs church approval

1. **Citation:** Colossians 1:18 (the old site said 1:8).
2. **Spelling corrections** in Pastor Enofe's message (wording unchanged).
3. **The brand system:** colours, fonts, the arch motif, and the wordmark set beside the unchanged emblem.
4. **Editorial lines written for the new site** (not church statements; easy to change):
   - "You are welcome here."
   - "Worship, song and celebration together."
   - "Celebrating together."
   - "Together in fellowship."
   - "There is a place for you."
   - "Come and worship with us."
   - "We look forward to welcoming you."
   - "Finding Grace Arena."
   - "Your way to church."
   - "Questions before your visit?"
   - "Pastoral leadership."
   - "A prayer you may sincerely pray"
   - "What salvation is, why we need it, and how to receive it."
   - "Making disciples of all nations." (About heading, taken from the mission statement)
   - The description of the emblem.
   - Photo captions: "The choir", "Children and young people", "The women", "The men", "Church family".
5. **Use of the photographs:** all 20 photos come from the church's own website. The welcome-banner photo (a couple under the "Welcome" banner) is shown without names.
6. **The emblem:** used unchanged. For the web copy only, the white background outside the oval was made transparent. **No logo redesign is proposed.** A high-resolution master is recommended.

## 6. Technical notes and limitations

- **Nothing was committed, pushed or deployed.** The project folder is not yet a git repository, and no production configuration, secrets or environment variables were touched.
- **Deployment:** the old site is WordPress on shared hosting. This site needs a Node host (for example Vercel or Netlify) or a static export. Moving the domain means changing DNS, which is for the church's domain owner to approve.
- **Logo resolution:** the emblem is 138×175 px. It is sharp at the header size, but soft on high-density screens at the 4.5 rem hero size.
- **Old photos:** several are phone pictures from 2019, and some show the projector and cabling in the hall. The hero uses the strongest professional portrait (the choir).
- **Scroll-driven parallax:** runs in Chrome, Edge and Safari 26+. Firefox shows the static version, which is fully usable.
- **Sermons and Events:** these pages are deliberately not built, because no content exists yet. The design system has everything needed to add them quickly.
- **Social image font:** it uses the renderer's default sans-serif. Fraunces in the share image would need a TTF copy of the font.
- **Dev indicator:** the small "N" badge in the corner of the local preview is the Next.js development indicator. It does not appear in production.
- **Originals:** the original downloaded media sit untouched in `brand-source/`. Nothing on this computer outside the new project folder was modified.
