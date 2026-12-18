# TVC UI standard (TVC-62) — checklist

The checklist below is written from a study of the market leaders for each product. The screenshots are in `docs/tvc-62/study`, captured 2026-12-18 at 1440x900.

## Study: 3+ leaders per product

**Invoice maker**
- **Zoho Invoice free generator** (`zoho-invoice-web.png`): the form *is* a paper invoice. You type straight into the document (Your Company, Bill To, Invoice#). Theme dots and template thumbnails sit in a narrow right rail under "Download Invoice". The logo upload is a dashed drop box inside the document.
- **Invoice Simple** (`invoicesimple-web2.png`): one orange accent, one primary button and one outline button. It is built around proof: rating, payment logos, a phone showing a real invoice. The headline promises speed ("in Seconds").
- **Invoice2go** (Play, `invoice2go-play.png`): each store frame shows one job with a two-to-four-word caption ("Generate invoices with a tap"). One blue, white UI, large totals.
- **Zoho Invoice** (Play, `zoho-invoice-play.png`): totals and status are shown first ("Your business health at a glance"). Its frames are one job per screen.
- **Stripe Invoicing** (`stripe-invoice.png`): the invoice artifact is the hero image. One accent, a plain large headline, generous whitespace.

The invoice leaders do these things in common: the document is always on screen, totals are big, there is one accent, and the actions sit next to the document. There are no wizards and nothing hides the preview.

**Photo collage**
- **Canva** (Play, `canva-play.png`): every frame shows real people and real photos. Copy is one short line per frame, and template variety is the selling point ("Thousands of free templates").
- **Photo Editor – Collage Maker** (Play, 10Cr+ installs, `collage-maker-play.png`): the layout grid sits under the canvas as a row of thumbnails. Real photos fill the frame and the count is explicit ("Up to 50 photos").
- **Pixlr** (`pixlr-collage.png`): tool first. Controls are in a side panel and the canvas dominates.
- **Instagram Layout** has been removed from Google Play, so it could not be studied. It was replaced with the collage maker above.

The collage leaders do these things in common: the canvas is the biggest thing on screen, layouts are visual thumbnails rather than words, and sample content is real photos, never UI screenshots.

**Notch / Dynamic Island widgets**
- **dynamicSpot** (1Cr+ installs, `dynamicspot-play.png`): the phone top is shown big. One frame explains one gesture ("Long press to expand the popup").
- **PopNotch** (`popnotch-play.png`): pale backgrounds with the black pill as the only dark object. Lowercase, plain captions ("two live activities, one tap").
- **Dynamic Notch: Island Alerts** (`dynamicnotch-play.png`): a dark purple system. The pill is shown expanded with real content (music, navigation, call).
- **Play search "dynamic island notch"** (`di-search-play.png`, `pillbar-play.png`): every leader shows the pill with live content at a readable size. None shows a grid of tiny screens.

The notch leaders do these things in common: the pill is large enough to read, its content is real (score, song, call), there is one gesture per frame, and the camera cut-out is visible so you see where the pill sits.

## Checklist (every site must pass)
1. The product artifact (invoice, collage, pill) is visible above the fold. On desktop the controls sit beside it; at 390px they stack. A live preview updates as you type.
2. Use shadcn/ui for tabs, toggle groups, selects, radios, checkboxes, accordions, file triggers and buttons. No browser-default control may be visible, and that includes `<select>`.
3. Use Motion (motion/react) only for feedback: selected-state pill, panel or content swap, tap, saved confirmation. Set MotionConfig reducedMotion="user". No scroll reveal.
4. Inter, body 16px or larger, line-height 1.5–1.7, AA contrast, at most 2 families.
5. One accent colour, a minimum tap target of 44px, a visible focus ring.
6. Previews must be readable at 1440: real text at real size. No contact sheets of tiny screens, and each option (theme or layout) must show a visible difference.
7. Sample content is real (real photos, plausible Indian names and amounts). Never use our own UI screenshots as sample photos.
8. Screenshots at 1440 and 390 come from a production build, before and after, in the PR. The page must not scroll sideways at 390.
9. vercel.json deploys the default branch only. Use a single motion library (`motion`). Add no unused packages.
10. After the deploy, re-take the cover in tvc-site `public/projects/<slug>.webp`.
