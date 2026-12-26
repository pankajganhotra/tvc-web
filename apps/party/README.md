# Fooled You (apps/party)

Party game: host screen + phones as controllers. v0 = friends mode (bluff-and-vote, buzzer bonus).

- `engine/` pure room state machine (`game.ts`, unit tests). Modes are `ModeConfig`s; couples/streamer = new config + view tweaks.
- `worker/` Cloudflare Worker + `Room` Durable Object (one per room, hibernating WebSockets, alarm = phase timer) + `Stats` DO (anonymous counters; `GET /stats?token=` needs secret `STATS_TOKEN`).
- `components/`, `app/` plain UI. Restyle via CSS vars in `app/globals.css`.
- `content/` prompts (`dev-fixtures.json` are dev only, never ship) and `packs.json` (dev titles).

Dev: `pnpm worker:dev` + `pnpm dev` (set `NEXT_PUBLIC_PARTY_API` to the worker URL in prod). Tests: `pnpm test`, `pnpm test:e2e`.
Deploy worker: `pnpm worker:deploy` (needs a Cloudflare token with Workers Scripts edit).
Next step (not in v0): couples + streamer modes.

## Party games engine (TVC-289)

Evening of games on one big screen with phones as controllers. Separate from the Fooled You code above (that still runs on the Cloudflare worker).

- Routes: `/evening` (pick games, open a room), `/play/<game>` (one game alone), `/p?code=ABCD` (phone), `/privacy`.
- `party/transport.ts`: `Transport` interface. `SupabaseTransport` = Realtime Broadcast + Presence, channels prefixed `party:`, no tables. `LocalTransport` (`?t=local`) = BroadcastChannel for e2e. Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (public by design).
- `party/evening.ts`: host = authority. Playlist, one score, join, host-only intents, validation, rate limit, private view per player.
- `party/games/*`: `GameModule` (`setup, onIntent, tick, view, score, done`). Add a game = add a file and register it in `games/index.ts`.
- `themes/*.json`: tokens (CSS vars `--p-*`), art and audio slots, word lists. A new theme = a new file; one has `"default": true`. Code never names a theme (a test enforces it).
- Tests: `pnpm test` (unit, runs in CI), `pnpm test:e2e:party` (host + 2 phones, CI workflow `party-e2e`).

Trust model: fun grade. A join message carries the player's secret id once on the join channel; everything after goes on per-player channels. Nothing here may carry money.
