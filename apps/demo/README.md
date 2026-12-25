# demo: personal concept sites

One deployment, one prospect record per slug (tables `demo_prospects`, `demo_opens`). Page is `noindex`, carries "Concept by TVC, not the official site", expires after 60 days (render check + daily `/api/prune` cron), and `tvc-demo delete <slug>` removes it at once. Opens are logged as slug + time only; link-preview bots are skipped.

    node apps/demo/scripts/demo.mjs new --name "Smile Studio" --type clinic --area "Indiranagar, Bengaluru" --phone "+91 98xxxxxxx" --services "Check-up|from public listing;Whitening" [--brand "#1f6f6b"]
    node apps/demo/scripts/demo.mjs opens
    node apps/demo/scripts/demo.mjs delete <slug>

Types: clinic, salon, gym (booking) · restaurant, cafe (food) · boutique, shop, builder (store) · coaching, hotel (booking, own wording). Facts only from the business's public listing: no prices, reviews or photos unless listed.
Env on Vercel: `DEMO_DATABASE_URL`, `CRON_SECRET`.
