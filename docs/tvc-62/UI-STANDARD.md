# TVC UI standard (TVC-62) — checklist

Study (screenshots in docs/tvc-62/study): Stripe Invoicing (stripe-invoice.png), Pixlr editor (pixlr-collage.png), Google Play Dynamic Island / notch apps (pillbar-play.png).
Blocked by bot checks, so NOT studied from live pages: Invoice Simple, Zoho Invoice (URL 404), Canva collage. Findings below for those are not claimed.

What the leaders share:
- Stripe: one accent, large plain headline, the product artifact (invoice) shown as the hero image, generous whitespace, one primary button.
- Pixlr: tool-first layout, controls in a side panel, canvas dominant.
- Play notch apps: dark, one phone mockup, one bold tagline, no clutter.

Checklist (every site must pass):
1. Tool/product artifact is visible above the fold; controls beside it (desktop), stacked (390px).
2. shadcn/ui for tabs, toggle groups, radios, checkboxes, accordions, buttons. No browser-default controls visible.
3. Motion (motion/react) only for feedback: selected-state pill, panel swap, tap, saved confirmation. MotionConfig reducedMotion="user". No scroll reveal.
4. Inter, body 16px+, line-height 1.5-1.7, AA contrast, <=2 families.
5. One accent colour; 44px minimum tap targets; visible focus ring.
6. 1440 and 390 screenshots from a production build, before/after, in the PR.
7. vercel.json deploys the default branch only.
8. Single motion library (motion). Cover in tvc-site public/projects retaken after deploy.
