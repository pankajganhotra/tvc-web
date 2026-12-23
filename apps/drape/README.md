# drape

Live at https://drape.thevibecoder.co.in. Next.js landing page, privacy policy and terms for Drape (Android app, in development). Deploys from CI when this folder changes.

- `pnpm --filter drape dev` (port 3109).
- `public/wardrobe/*.webp`: garment photos generated with FLUX.1-schnell (Apache-2.0, free to use) for TVC-138 and cut out with rembg (isnet-general-use). They are not real customer clothes, and the outfits are picked by hand to show the idea. The page captions say so. Originals are in Drive TVC-Assets/drape-tvc138.
- Photo facts follow apps-infra `apps/drape/app.json` (ML Kit cut-out on the phone, encrypted upload for garment recognition, no account, no ads).
- Early access is a mailto to support@thevibecoder.co.in until the app is on Google Play.
