# Shagun Lifafa: design system (TVC-133)

One product: wedding invite, RSVP per function and UPI gifts in one WhatsApp link (spec: TVC-132).
Direction: **rani lifafa**. The gift envelope Indian families hand over at weddings is rani pink with a ₹1 coin, so the one bold element is that envelope, holding the guest page. Everything else stays quiet: white paper, aubergine ink, hairlines.

## Colour (tokens in `app/globals.css`)
| Token | Hex | Use |
|---|---|---|
| `--paper` | #FFFDFB | page |
| `--blush` | #FBEEF3 | alternate bands, hover tints |
| `--ink` | #2A1230 | text, phone frame, trust band (16.9:1 on paper) |
| `--ink-2` | #5C4860 | secondary text (8.1:1 on paper, 7.3:1 on blush) |
| `--rani` | #B0155A | THE accent: buttons, links, envelope (6.7:1 on paper; white on rani 6.8:1) |
| `--genda` | #F2A516 | marigold: the ₹1 coin and garland only, never text |
| `--leaf` | #1C6A46 | state only: "Works today", success |
Lighthouse accessibility 100 on the built page.

## Type
Display: **Rozha One** (Indian Type Foundry, Latin and Devanagari). Body/UI: **Inter**. Two families, `display: swap`.
h1 clamp(40-64), h2 clamp(32-46), h3 26, lead 19, body 17/1.6, nothing under 16.

## Honesty rule
Every feature carries a status chip: **Works today** (leaf, solid dot) or **Coming** (dashed outline). Today = gift page, UPI link, register. Coming = invite designs, RSVP. The hero mock is captioned as a design preview. Real screenshots are from the live sample page (`/lifafa/DEM0WED01`). Flip the chips when the build ships (TVC-134).

## Invite designs (spec field `design`)
| id | name | bg | ink | accent | motif |
|---|---|---|---|---|---|
| `marigold` | Genda | #FFF1CF | #3B2206 | #9E450A | marigold garland (#E8900C) |
| `ivory` | Haathi daant | #FBF7EE | #2B241B | #74551F | double gold rule #B8964F |
| `peacock` | Mor | #0E3A3B | #F3EEDF | #E7C06A | soft gold glow at top |
| `minimal` | Saada | #FFFFFF | #1B1B1B | #B0155A | none, left-aligned |
Names set in Rozha One, the rest in Inter. Tokens are `--iv-*` in `globals.css`; Flutter should copy the same hex values.

### Occasion designs (TVC-194)
Eight more, one per occasion, each with its own hand-drawn SVG motif (`app/(guest)/[code]/motifs.tsx`, all original, no third-party art) and a Devanagari kicker set in Rozha One. Values live in `lib/invite.ts`.
| id | name | made for | bg | ink | accent (names) | line (motif) | kicker | motif |
|---|---|---|---|---|---|---|---|---|
| `vivah` | Canopy | wedding | #5B1020 | #FBEEDB | #F0C35E | #D9A441 | Happily Ever After | double ogee arch, flower at the apex |
| `haldi` | Turmeric | haldi | #F7C325 | #3A2200 | #7A2E00 | #2E6B2F | Turmeric Ceremony | mango-leaf and marigold toran (#E5650F) |
| `mehndi` | Henna | mehndi | #23402E | #F2EAD6 | #E9A964 | #C98A4B | Henna Night | henna vine with keri, two corners |
| `sangeet` | Drum | sangeet | #1D1748 | #F1ECFF | #FFB547 | #FFB547 | Music Night | drum lacing top and foot, rings #E86A92 |
| `chandni` | Moonlight | reception | #102536 | #E8EEF2 | #E4D2A8 | #8FA9BC | Welcome Reception | jaali of overlapping circles fading down |
| `janamdin` | Bunting | birthday | #FFF6EC | #2A1616 | #B3203A | #B3203A | Birthday | paper bunting, + #138483 and #F0A020 |
| `griha` | Floor Art | griha pravesh | #8A3421 | #FFF3E3 | #FFD48A | #FFF3E3 | Housewarming | pulli kolam band top and foot |
| `godh` | Bangles | godh bharai | #E6EEE4 | #1F2E27 | #9C2F48 | #3F8F5B | Baby Shower | glass bangles (+ #C9A24A) from the corner |
Every ink and accent pair is AA or better on its bg. Long names: the size steps down by total length and by the longest word, so "Venkatasubramanian" never breaks mid-word. Guest pages use Rozha One + Mukta (both Latin and Devanagari), so Hindi names, family lines and messages render in the page's own fonts. Demo pages: `/DEM0ART01` to `/DEM0ART08` (demo mode), screenshots in `docs/tvc-194/`.

## App screens
`docs/tvc-133/screens.html` (rendered: `screens-sheet.jpg`): G1-G3 guest page (invite + functions, RSVP steppers then gift, inline thanks), H1 host home, H2-H3 wizard steps, H4 Guests tab with the free-plan lock, H5 share. 390 px frames, 48 px targets, 16 px minimum text.

## Motion
One moment: on load the envelope flap opens and the phone slides out (1 s). Sections fade up once. All off under `prefers-reduced-motion`; content is visible without JS.
