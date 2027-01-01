# What should be on the website: recommendations

Ordered by impact for a first-time visitor. Each item says what is needed from the church. The site's design system already has the building blocks for all of them.

**Status, 2 January 2027:** items 3 (page structure) and 15 (share image) are built. Everything else needs information or material that only the church can provide. The site does not invent it.

## 1. Must have before launch

| # | Add | Why | Needed from the church |
|---|---|---|---|
| 1 | **Service times**, on Home, Visit, in the footer and in search results (JSON-LD) | It is the first thing visitors look for | Days, times, service names |
| 2 | **Phone, email, and WhatsApp if used** | Nobody can get in touch today | Approved contact details |
| 3 | **Impressum and Datenschutz** pages: **built** at `/impressum` and `/datenschutz` and linked in the footer. The privacy text describes what the site actually does (no cookies, tracking, forms or third-party embeds; Netlify hosting). | Legally required in Germany (§ 5 DDG, GDPR) | Fill in `church.legal` and the contact fields in `src/content/church.ts`. Have a lawyer or data-protection adviser review both texts before launch. |
| 4 | **Consent for published photos**, especially children | GDPR Art. 6; trust | Written consent, or replacement photos |
| 5 | **"What to expect on your first visit"** | Lowers the barrier for newcomers: language of the service, length, dress, children, parking, accessibility | Short answers from the pastor |
| 6 | **Postcode, entrance and a building photo** | Osterrade 12 is not easy to find without them | Postcode, entrance description, one photo of the entrance |

## 2. High value in the first months

| # | Add | Notes |
|---|---|---|
| 7 | **Meet the pastor**: portrait, name, title and a short welcome video | The strongest trust signal on any church site. A 60-second welcome video would become the hero film. |
| 8 | **Leadership team**: photos and roles | Elders, deacons, ministry leaders |
| 9 | **Ministries**, one page each: choir, children, youth, women, men | The photos show these groups. Each needs a description, leader, meeting time and a photo. |
| 10 | **Sermons and messages**, as a YouTube or podcast archive with speaker, date, scripture and topic | Add when recordings exist. The Film component already plays video. |
| 11 | **Events calendar**, with Christmas, Easter, anniversaries and conferences, plus an "add to calendar" link | Could be fed from a simple shared calendar |
| 12 | **Live stream link**, if services are streamed | Shown on Home on service days |
| 13 | **Prayer request form**, private, with named recipients | Needs a data-protection note and an agreed person who receives requests |
| 14 | **Giving**: bank transfer details, with an optional online option | With a clear statement on how gifts are used |

## 3. Brand and media

| # | Add | Notes |
|---|---|---|
| 15 | **A high-resolution or vector master of the emblem** | The only file is 138×175 px. The emblem appears only in the navigation bar. (The link-preview image is already rebuilt in the brand fonts, at 147 KB, using `scripts/og_image.py`.) |
| 16 | **A new photo shoot** (services, worship, prayer, baptisms, community) | The newest photos are from 2020. Plain backgrounds make clean cut-outs. |
| 17 | **Short real films**: worship (20 s, silent loop), the congregation, the pastor's welcome | They replace the generated light film and the 2019 montage |
| 18 | **Testimonies**: two or three short stories from members | Real voices, with consent |
| 19 | **Church history**: founding, journey and milestones | A timeline section exists in the design system |

## 4. Reach

| # | Add | Notes |
|---|---|---|
| 20 | **German version** (and other congregation languages) | Visitors in Hamburg search in German |
| 21 | **Google Business Profile** with address, times and photos | Most "church near me" searches end there |
| 22 | **Official social accounts** (Instagram, Facebook, YouTube), linked in the footer | None could be found publicly |
| 23 | **Newsletter or WhatsApp channel sign-up** | Keeps first-time visitors connected |
