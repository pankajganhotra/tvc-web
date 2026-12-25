# Fooled You (apps/party)

Party game: host screen + phones as controllers. v0 = friends mode (bluff-and-vote, buzzer bonus).

- `engine/` pure room state machine (`game.ts`, unit tests). Modes are `ModeConfig`s; couples/streamer = new config + view tweaks.
- `worker/` Cloudflare Worker + `Room` Durable Object (one per room, hibernating WebSockets, alarm = phase timer) + `Stats` DO (anonymous counters; `GET /stats?token=` needs secret `STATS_TOKEN`).
- `components/`, `app/` plain UI. Restyle via CSS vars in `app/globals.css`.
- `content/` prompts (`dev-fixtures.json` are dev only, never ship) and `packs.json` (dev titles).

Dev: `pnpm worker:dev` + `pnpm dev` (set `NEXT_PUBLIC_PARTY_API` to the worker URL in prod). Tests: `pnpm test`, `pnpm test:e2e`.
Deploy worker: `pnpm worker:deploy` (needs a Cloudflare token with Workers Scripts edit).
Next step (not in v0): couples + streamer modes.
