# Phase 2: Creative direction

## Brand idea: "The Shepherd's Arena"

The church's emblem shows **Jesus as the Good Shepherd carrying a lamb**, and its name says **Grace Arena**. The photos show a congregation full of colour: royal-blue lettering, purple drapes, burgundy choir robes and gold embroidery. Its vision is **"that He might have the pre-eminence in all things"**.

The brand direction draws all of this together: **reverent, warm, international and celebratory.** The result is editorial calm, in serif type and generous space, carrying vivid, joyful photography of real people. Christ is at the centre, and the congregation is the visual proof.

**Tone of voice:** scripture first, in the church's own words. Keep added copy minimal, invitational and plain (see the list of editorial lines in the final report).

## Logo

**Kept as is.** The Good Shepherd medallion is the church's recognisable identity. It is shown at its published size, beside a typographic wordmark set in the new brand face:

```
[medallion]  United Church of God
             GRACE ARENA · HAMBURG
```

This pairs the logo with a wordmark. The logo itself is unchanged. **A redesign is not proposed.** The only recommendation is to find or commission a **high-resolution or vector master** of the same emblem (the current file is 138×175 px).

## Colour system

Taken from the church's own materials:

| Token | Hex | Source | Role |
|---|---|---|---|
| Night | `#0E1330` | Deepest tone of the logo lettering | Dark sections, text on light |
| Royal | `#24398C` | Logo lettering, the banner's blue | Primary brand colour, links |
| Sky | `#CFE0F2` | The logo's oval ring | Soft highlights, on-dark accents |
| Grace | `#5E2A84` | Purple drapes and banner of the sanctuary | Accent, the "good news" section |
| Wine | `#7A1F2E` | Choir robes, sanctuary carpet | Sparing accent |
| Gold | `#C9A05A` | Gold embroidery, the Shepherd's halo | Fine rules, italics and scripture references on dark |
| Gold ink | `#86601F` | Deeper gold | Italics and scripture references on light sections |
| Parchment | `#F7F2EA` | Warm light | Light sections |
| Ink | `#171A2B` | | Body text on light |

**Contrast (measured, WCAG 2.x):**

| Pairing | Ratio |
|---|---|
| Ink on Parchment | 15.5:1 |
| White on Night | 18.2:1 |
| Sky on Night | 13.5:1 |
| Gold on Night | 7.5:1 |
| Royal on Parchment | 9.2:1 |
| White on Royal (buttons) | 10.3:1 |
| White on Grace | 9.8:1 |
| Stone on Parchment (secondary text) | 6.1:1 |
| Gold ink on Parchment | 5.1:1 |
| Gold ink on Linen | 4.6:1 |

Bright gold on parchment is only 2.2:1, so it is used there only for decorative rules, never for text.

Focus rings are Royal on light sections and Gold on dark ones.

## Typography

- **Fraunces** (display serif with optical sizes) for headlines, in large sizes with tight tracking. *Italic* is used for scripture and emphasis.
- **Manrope** (humanist sans) for body text, navigation and UI.
- Eyebrows are Manrope uppercase with 0.18em tracking, preceded by a short gold rule.
- Both fonts are self-hosted through `next/font`, so visitors never contact Google (GDPR).

## Graphic language

- **The arch.** Image frames with a round top, echoing the oval medallion and church windows. Used for key portraits and cards.
- **Gold hairlines** separate scripture from text.
- **Scripture blocks:** large Fraunces italic, with the reference set small in uppercase.
- **Buttons:** pill shapes, solid Royal (primary) or outline (secondary), each with an arrow that moves on hover.
- **Icons:** minimal 1.5px stroke line icons, drawn in-house (no icon library).

## Website architecture (based on the content that exists)

| Page | Purpose | Content source |
|---|---|---|
| **Home** | First impression, identity, a journey through the church | All verified content, condensed |
| **About** | Mission, vision and values, statement of faith, the emblem, leadership | About page (verbatim) |
| **The Good News** | "Man's Greatest Need", the pastor's message and prayer | Home page article (spelling corrected) |
| **Community** | The church family: groups, choir, the Christmas celebration; gallery with lightbox | Gallery |
| **Visit** | Address, buses, map link, service times (pending), contact (pending) | Location page |

**Deliberately not built yet:** Sermons and Events (no content exists), Ministries as separate pages (no descriptions exist). The Community page shows the groups visible in the photos. See the questions list.

## Homepage concept: a journey in seven movements

1. **Hero (dark, cinematic).** The choir portrait fills the screen with a slow settle-in zoom, under a deep night gradient. Medallion, eyebrow and headline: *"That He might have the pre-eminence in all things."* Words rise one by one. Scripture reference, a single "Plan a visit" link, and an animated scroll line.
2. **Welcome (light).** "Welcome to United Church of God, Grace Arena Hamburg." revealed word by word, beside the mission paragraph. A wide photo of the welcome banner opens with a clip-path reveal and gentle parallax.
3. **Vision (dark, pinned).** While the visitor scrolls, the four values A to D take the stage one after another (a sticky sequence with a progress rail).
4. **Mission (light).** Matthew 28:18-19 as a large scripture statement. The Great Commission in four steps, taken from the church's own sentence.
5. **Community (dark).** A horizontal filmstrip of the real group portraits in arch frames: choir, children and young people, men, women.
6. **Celebration (light).** Christmas 2019 in a parallax photo wall (columns drift at different speeds).
7. **Good News (Grace purple).** An excerpt of the pastor's message, leading to the full message.
8. **Visit (light) and closing invitation (dark).** Address, buses and a map link, then the closing invitation.

## Animation and scrolling strategy

- **One motion runtime, no animation library** (the same approach as Amen Tech). It adds under 2 kB of JS.
- **Reveals:** a shared IntersectionObserver adds `.is-in`; CSS handles the transitions. Content is never hidden without JS.
- **Word reveal:** headlines are split into words on the server; each word rises with a staggered delay.
- **Image reveal:** a clip-path inset animation with a slight scale settle.
- **Parallax:** CSS scroll-driven animations (`animation-timeline: view()`), which run off the main thread. Browsers without support show static images.
- **Sticky sequence:** one rAF-throttled scroll listener sets a `--progress` variable and the active step.
- **Light and dark:** each section declares `data-surface`, and the header adapts its colours to the section beneath it.
- **Smooth scrolling:** native CSS `scroll-behavior`. A JS scroll-jacking library is deliberately avoided because it harms accessibility and mobile performance.
- **`prefers-reduced-motion`:** all motion is switched off, and content shows immediately.

## Mobile

- A full-screen menu with large serif links, staggered in, and the address and service info at the bottom.
- The sticky values sequence becomes a vertical stack of cards below 48rem.
- The filmstrip uses native touch scrolling with scroll-snap.
- Headlines scale with `clamp()`. Touch targets are at least 44px. Image `sizes` are tuned so phones download about 800px images.
