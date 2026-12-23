# lifafa-site
Shagun Lifafa landing page (Next.js). Design: DESIGN.md. Screenshots and app screen designs in docs/tvc-133. Contact: support@thevibecoder.co.in

Guest pages: `app/(guest)/[code]` serves the shagun and invite pages at `lifafa.thevibecoder.co.in/<code>` (moved from `lifafa/web`). They read `publicSnapshots` from Firestore, so the project needs `FIREBASE_PROJECT_ID`; `LIFAFA_DEMO=1` turns on the sample `DEM0WED01`.
