# Phase 1: Discovery report

Date: 1 January 2027

## 1. The existing website (unitedchurchhamburg.com)

A WordPress site from 2019 (Elementor, a free wp-royal-themes theme). Four pages, no updates since about January 2020.

| Page | URL | Content |
|---|---|---|
| Home | `/` | "Welcome to United Church Of God, Grace Arena Hamburg." Then a long article: **"Man's Greatest Need (Salvation)"**, signed *Pastor S. Enofe*, ending with a prayer of salvation. |
| Gallery | `/?page_id=928` | 18 photos: 8 professional group portraits (about January 2020) and 10 phone photos from a Christmas celebration (8 December 2019). |
| About US | `/?page_id=54` | Mission (Matthew 28:18-19), Vision and values (Colossians 1:18, four values A to D), Statement of faith (Ephesians 4:4-6 and three "We believe" points). |
| Location & Contact | `/?page_id=39` | A Google Maps embed for **Osterrade 12, Hamburg**, and the directions "Bus 29, X80, X32, 134, 12 and 534. Stop: BG Klinikum Boberg. 5 min by foot." |

### Verified facts (used on the new site)

- **Name:** "United Church Of God, Grace Arena Hamburg" (site). The church's own banner, visible in a photo, reads **"United Church of God Int'l · Grace Arena (BFP) · Hamburg Germany"**.
- **Leader named:** Pastor S. Enofe. No title beyond "Pastor" and no photo is identified as him.
- **Mission:** Matthew 28:18-19 and the Great Commission paragraph (kept word for word).
- **Vision:** "That He might have the pre-eminence in all things". The site cites this as Col. 1:8; it is **Colossians 1:18**.
- **Values:** the four points A to D (kept word for word).
- **Statement of faith:** Ephesians 4:4-6 and the three beliefs (kept word for word).
- **Address:** Osterrade 12, Hamburg (postcode not stated).
- **Public transport:** the bus lines and stop above.
- **Emblem:** an oval medallion with Jesus as the Good Shepherd carrying a lamb, lettered "United Church of God · Hamburg · Germany".

### Problems with the existing site

- No service times, phone, email, postcode, social links, events or sermons: a first-time visitor cannot find out **when** to come or **how** to get in touch.
- The headline tagline and title are inconsistent ("united Church Of God" in lower case, "About US").
- A theme placeholder is visible ("No Widgets found in the Sidebar Alt!"), the navigation is repeated, and there are theme credit links.
- The home page is a single long article. The vision and values, the most distinctive content, are hidden on "About US".
- Citation error: Col. 1:8 should be Col. 1:18.
- Spelling errors in the salvation message (Savour, Damination, decleared, beloveth, fullfilled).
- The logo is a 138 × 175 px GIF, too small for modern screens, print or social previews.
- Mixed http/https links, a Google Maps iframe with no consent (GDPR), and no Impressum or Datenschutz page (both required in Germany).
- The photos are 2019 to 2020; none newer were available.

## 2. Local computer search

I searched Desktop, Documents, Downloads, Pictures, Videos, OneDrive and `VS Editor` (6 levels deep) for *united church*, *grace arena*, *Enofe*, *UCH*, *UCG*, *church*, *Gemeinde*, *Kirche* and *Boberg*.

**Result: no United Church Hamburg materials exist on this computer.** The only Hamburg logo found (`Downloads/KAC Hamburg Logo.jpg`) belongs to a different organisation and was not used. Nothing was modified, moved or deleted.

## 3. Social media and the wider web

- No official Facebook, Instagram, YouTube or TikTok account could be found for "Grace Arena Hamburg" or "United Church of God Hamburg".
- An old directory listing (topafric.com, about 9 years old) names the church's pastor as *Solomon Enofe*, with an address at Legien Str. 18A, 22111 Hamburg, and a phone number. This is **not used**: it is out of date, conflicts with the current site's address, and is unverified.
- The international "United Church of God" (a US denomination founded in 1995) is a **different body**. No link to it is claimed.

## 4. Asset inventory

Downloaded from the church's own public website into `brand-source/website-2019/` (originals, untouched). Web copies are in `src/assets/`, built by `scripts/prepare_images.py`.

| Asset | Source file | Web copy | Used for |
|---|---|---|---|
| Official logo (GIF 138×175) | `logo.gif` | `brand/logo.png`, `app/icon.png`, `app/apple-icon.png` | Header, footer, favicon |
| Choir in burgundy robes | `IMG_1727` | `photos/choir.jpg` | Home hero |
| Children and young people | `IMG_1669` | `photos/children-youth.jpg` | Mission, Community |
| Men of the church | `IMG_1677` | `photos/men.jpg` | Community |
| Women of the church | `IMG_1698` | `photos/women.jpg` | Community |
| Group portraits (4) | `IMG_1741/1750/1760/1767` | `photos/group-*.jpg` | About hero, Community |
| Couple under the welcome banner | `cropped-DSC_0048` | `photos/welcome-banner.jpg` | Welcome strip |
| Sanctuary with banner | `cropped-IMG_3113c-5` | `photos/sanctuary.jpg` | Visit page |
| Christmas celebration, 8 Dec 2019 (10) | `WhatsApp-Image-2019-12-08-*` | `christmas-2019/01-10.jpg` | Home, Community |
| Fog/birds header (stock, 2015) | theme default | not used | Stock, not the church's |

**Missing assets:** a high-resolution or vector logo, a pastor portrait (identified), recent photos (2023 onward), video, sermon recordings, event material, a photo of the building's exterior or entrance.

## 5. Reference projects studied

- **Amen Tech (`amen-tech-web`):** Next.js 16.5.3, React 19, CSS Modules with a token-based design system, no animation library. One small `MotionRuntime` (shared IntersectionObserver reveals, reduced-motion aware, content never hidden without JS), self-hosted fonts through `next/font`, strict CSP and security headers, JSON-LD, sitemap, robots and OG images.
- **P2P Global (`p2p-global-web`):** Next.js 16.5.3 plus Tailwind 4, Framer Motion and next-intl. Chapter-based storytelling, pinned step sequences, word-rise headlines, cinematic media and a dark, immersive palette.

**Principles carried over:** restraint, typography-led statements, one motion runtime, reveals that degrade gracefully, performance budgets, and accessibility first.
**Deliberately different:** a warm, light-and-dark editorial rhythm (not a dark tech aesthetic), a serif display face, an arch motif taken from the church's oval emblem, and a colour palette taken from the church itself.
