# Flit (TVC-259)

File transfer between any two browsers, any two people. No sign-up. WebRTC data channel, free STUN only, no TURN.

## Step 1: competitors (from product knowledge, not re-verified live)
| Tool | Strength | Common complaints |
|---|---|---|
| PairDrop / Snapdrop | Same-network discovery, no sign-up | Mostly same Wi-Fi; Snapdrop is stale and clone sites carry ads |
| LocalSend | Fast, native, offline | Needs an app on both devices; no browser-only path |
| ToffeeShare | Browser, works across networks | Closed service, slow when it relays, upsell |
| Wormhole | End-to-end encrypted links | Size caps on free tier, link/upload flow |

**Our one thing:** every file is SHA-256 checked on the receiver ("Checksum matches" or a loud warning), and failures are said plainly: when a direct link is impossible we explain why and never silently relay.

## How it works
- Signalling: Next.js API routes + Supabase tables `flit_rooms`/`flit_signals` (existing Supabase project, service-role only, RLS on). Rows hold only the 6-char code and SDP/ICE data. Rooms expire after 10 min (cascade delete). Limits: 20 codes per IP-hash per hour, 300 signals per code, 8 KB per message.
- Files never touch the server. Receiver streams to disk via `showSaveFilePicker` (Chromium desktop); iOS Safari and Firefox buffer in memory, so big files there can fail.
- Env: `FLIT_SUPABASE_URL`, `FLIT_SUPABASE_KEY` (service role), `FLIT_SALT`. Schema: `sql/schema.sql`.

## Tested
- 209,715,200-byte random file between two Chromium contexts (1440 px and 390 px) on one machine, real Next.js build: SHA-256 matched (`99204ec7…9078`), 92 s. Memory-buffer path only (stream-to-disk not exercised headless). Screenshots in `docs/`.
- NOT yet tested: real phone, mobile data / NAT traversal. Needs a real phone.
