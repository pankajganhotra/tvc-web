# Shagun Lifafa: design system (TVC-133)

One product: wedding invite, RSVP per function and UPI shagun in one WhatsApp link (spec: TVC-132).
Direction: **rani lifafa**. The shagun envelope Indian families hand over at weddings is rani pink with a ₹1 coin, so the one bold element is that envelope, holding the guest page. Everything else stays quiet: white paper, aubergine ink, hairlines.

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
Display: **Rozha One** (Indian Type Foundry, Latin + Devanagari, so "शगुन" sets in the same face). Body/UI: **Inter**. Two families, `display: swap`.
h1 clamp(40-64), h2 clamp(32-46), h3 26, lead 19, body 17/1.6, nothing under 16.

## Honesty rule
Every feature carries a status chip: **Works today** (leaf, solid dot) or **Coming** (dashed outline). Today = shagun page, UPI link, register. Coming = invite designs, RSVP. The hero mock is captioned as a design preview. Real screenshots are from the live sample page (`/lifafa/DEM0WED01`). Flip the chips when the build ships (TVC-134).

## Invite designs (spec field `design`)
| id | name | bg | ink | accent | motif |
|---|---|---|---|---|---|
| `marigold` | Genda | #FFF1CF | #3B2206 | #9E450A | marigold garland (#E8900C) |
| `ivory` | Haathi daant | #FBF7EE | #2B241B | #74551F | double gold rule #B8964F |
| `peacock` | Mor | #0E3A3B | #F3EEDF | #E7C06A | soft gold glow at top |
| `minimal` | Saada | #FFFFFF | #1B1B1B | #B0155A | none, left-aligned |
Names set in Rozha One, the rest in Inter. Tokens are `--iv-*` in `globals.css`; Flutter should copy the same hex values.

## App screens
`docs/tvc-133/screens.html` (rendered: `screens-sheet.jpg`): G1-G3 guest page (invite + functions, RSVP steppers then shagun, inline thanks), H1 host home, H2-H3 wizard steps, H4 Guests tab with the free-plan lock, H5 share. 390 px frames, 48 px targets, 16 px minimum text.

## Motion
One moment: on load the envelope flap opens and the phone slides out (1 s). Sections fade up once. All off under `prefers-reduced-motion`; content is visible without JS.
