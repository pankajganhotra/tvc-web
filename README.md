# tvc-web

Every TVC website and web tool in one repo. Each folder in `apps/` is its own site with its own
Vercel project, so a push to `main` deploys only the sites it changed, after their CI build passes.

| Folder | Vercel project | Live |
| --- | --- | --- |
| `tvc-site` | tvc-site | www.thevibecoder.co.in |
| `lifafa` | lifafa-site | shagun-lifafa.thevibecoder.co.in |
| `settle-up` | settle-up-site | settle-up.thevibecoder.co.in |
| `platewise` | platewise-site | platewise.thevibecoder.co.in |
| `openpace` | openpace-site | openpace.thevibecoder.co.in |
| `kafila-run` | kafila-run-site | kafila-run.thevibecoder.co.in |
| `brick-blocker` | brick-blocker-site | brickblocker.thevibecoder.co.in |
| `kyc-track` | kyc-track-site | kyc-track.thevibecoder.co.in |
| `drape` | drape-site | drape.thevibecoder.co.in |
| `pill` | pill-site | pill.thevibecoder.co.in |
| `invoice` | invoice-site | invoice.thevibecoder.co.in |
| `share-tools` | tvc-share-tools | share.thevibecoder.co.in |

```sh
pnpm install
pnpm --filter pill dev
pnpm --filter "...[origin/main]" build   # only what you changed
```

- Mobile apps: this repo holds the landing page at `<app>.thevibecoder.co.in`. The Flutter web app
  runs at `app.<app>.thevibecoder.co.in` and deploys from the app's own repo.
- `tvc-site` reads the app registry from tvc-core: run it with `REGISTRY_DIR=<tvc-core checkout>`.
- Add a site: create `apps/<name>` with a unique `name` and its `vercelProject` in `package.json`,
  copy a `vercel.json` (git deploys off, CI deploys), then create a Vercel project with root `apps/<name>` on this repo.
- One lockfile, at the root. Never add a `package-lock.json` inside an app.
- Pull requests run CI on the affected apps only and never deploy.
