# Invoice redesign (TVC-139)

**Brief.** Freelancers and small shops who need one clean PDF invoice now. Job: get from blank to downloaded PDF without an account.
**Direction: "Ledger desk".** The invoice is a sheet of paper on a warm grey desk. Everything else stays quiet.

## References (what we borrowed)
- Stripe Invoicing (stripe.com/invoicing): the invoice itself is the hero image. Borrowed: the paper as the biggest thing on screen.
- Mercury (mercury.com): calm finance pages with monospaced figures. Borrowed: tabular mono numbers for amounts and dates.
- Zoho free invoice generator (TVC-62 study): you fill in the document, not a wizard. Borrowed: a live preview that updates as you type and never hides.

## Plan
- Colours: Desk #ebe7dd, Paper #fffdf8, Ink #1c1b17, Graphite #57534a, Rule #d8d2c4, Ledger green #1e5b3a (the one accent).
- Type: Inter (body 17px, 1.6) + IBM Plex Mono (figures, labels). Headline clamp 36 to 64px.
- Bold element: the paper invoice, with its total due set in large mono green.
- Motion: tab underline slides; the paper lifts when the PDF is built; respects reduced motion.

## Proof
- Local production build, Lighthouse mobile: performance 92, accessibility 100, best practices 96, SEO 100. The only console item is `/_vercel/insights/script.js` 404 on localhost (it exists only on Vercel).
- PDF download tested end to end with Playwright (two lines, INR), PDF text checked.
- sloplint 0 FAIL. Page does not scroll sideways at 390 or 1280 (the live site did, by 32 and 94 px).
- Assets: none added. Fonts are Google Fonts (OFL), self-hosted by next/font.
