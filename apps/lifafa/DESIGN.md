# Lifafa Invites — design system (TVC-36)

Mood: wedding stationery, calm and warm. One warm base, one accent, generous space, quiet motion.
Bar: Settle Up web (clear hierarchy, no clutter). Original work; the reel was mood only.

## Colour (tokens in `app/globals.css`)
| Token | Hex | Use |
|---|---|---|
| `--base` | #FFF9F1 | page background (warm ivory) |
| `--surface` | #FFFFFF | cards, inputs |
| `--sunken` | #F6EBDD | bar tracks, chips |
| `--line` | #E9DAC6 | hairlines, borders (decorative only) |
| `--ink` | #2A1A1F | body and headings on light (15:1) |
| `--ink-2` | #6B5A5E | secondary text (6.1:1 on base) |
| `--accent` | #7A1631 | THE accent: deep maroon. Buttons, headings, links, progress fills (10.1:1 on base, 10.6:1 white-on-accent) |
| `--accent-soft` | #F6E4E7 | tinted chips/hover backgrounds from the accent |
| `--ok` | #1F6B4A | state only: funded / success (6.4:1) |
| `--err` | #A5201F | state only: form errors (7.4:1) |

Why maroon: lal/maroon is the colour of Indian wedding stationery and lifafas, reads as trustworthy next to money, and gives AA contrast with white. Gold is dropped as a second accent; it appears only as a hairline gradient rule.

## Type
Display: Cormorant Garamond 500/700 (+italic for emphasis). Body/UI: Manrope 400/600/700. No third font.
Scale (fluid): `--t-display` clamp(44,7vw,80) / 1.02, `--t-h2` clamp(32,4.4vw,48) / 1.1, `--t-h3` 26, `--t-lead` 19/30, `--t-body` 17/28, `--t-small` 14/20. Numerals tabular.

## Space, radius, elevation
Spacing (4px base): 4 8 12 16 24 32 48 64 96 (`--s-1..9`). Section rhythm 96 desktop / 64 mobile.
Radius: 12 input-inner, 20 card, 28 hero card, 999 pill.
Elevation: `--sh-1` hairline lift for cards; `--sh-2` hover/raised; `--sh-3` hero invite. All tinted with the accent at 6-14% alpha, never grey.

## Recipes
- **Card**: surface, 1px `--line`, radius 20, padding 32 (24 mobile), `--sh-1`; hover (pointer devices) lifts 3px to `--sh-2`.
- **Button**: pill, 48px tall, 600. Primary = accent fill, white text; hover lifts 1px + darker fill, active presses to scale .98. Secondary = surface + 1.5px accent border. Focus ring: 3px accent outline at 3px offset.
- **Input**: 52px tall pill, surface, 1.5px `--line`; hover border darkens; focus = accent border + 4px `--accent-soft` ring; error = `--err` border + message with icon, `aria-invalid`; disabled .6.

## States (waitlist form)
Six fields (name, contact, wedding month, guests, would-pay) are all required. idle → focus → busy ("Sending…", button disabled) → success (form is replaced by a confirmation card with a drawn check) | error (inline message, role=alert, focus stays on the field). Empty/invalid submit is caught client-side with the same error pattern. Works without JS (native form post and redirect).

## Motion
Easing `cubic-bezier(.2,.7,.2,1)`. Hero: staggered rise (eyebrow, headline, lead, buttons, sample invite) at 90ms steps; the sample invite's maroon envelope flap opens once. Scroll: sections fade-up once, goal bars fill once. Hover: cards lift, buttons press. Success: card pops in, check draws in 500ms. All of it is off under `prefers-reduced-motion` (content shown immediately, final states set).

## Accessibility
AA on all text (ratios above, verified by script in the ticket). Focus-visible rings everywhere. 44px+ touch targets. Checked at 360px: no horizontal scroll.

## Components added for the waitlist page
- **Plan card**: card recipe + tick-list; the paid plan gets a 1.5px accent border, `--sh-2` and a "Most couples" chip.
- **Sample invite**: white card, inset hairline frame, accent motif and event list; labelled "Sample invite" with fictional names. Static, no editor.
- **Waitlist form**: a raised card (`--sh-2`) holding 12px-radius inputs, a custom select caret and pill radios; missing fields get the `--err` border and one alert line; success replaces the form with the check card.
