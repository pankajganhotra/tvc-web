# Live pill redesign (TVC-139)

**Brief.** Android users in India who like Dynamic-Island-style widgets. Job: show the pill doing something useful at a readable size, prove the prototype runs, and collect waitlist sign-ups and pack picks.
**Direction: "Lock-screen daylight".** A pale sky ground where the black pill, and the black pill-shaped buttons that echo it, are the only dark objects.

## References (what we borrowed)
- Nothing Phone (nothing.tech): the hardware is shown huge, with one small red signal dot. Borrowed: the cropped phone top as the hero and the signal dot in the logo.
- Apple's Dynamic Island page (apple.com/iphone): the island is shown with live content at a size you can read. Borrowed: the big pill that cycles cricket, UPI and train.
- PopNotch (Play, TVC-62 study): pale backgrounds with the black pill as the only dark thing. Borrowed: the palette rule.

## Plan
- Colours: Sky #dfe8ef, Haze #f2f6f9, Ink #10151b, Slate #46525e, Pill #050608, Signal #ff5a3c (used only inside the pill).
- Type: Bricolage Grotesque (headings) + Inter (body 17px, 1.6).
- Bold element: the live pill in the hero. Motion: the hero cycles widgets every 3.2 s, and stops when reduced motion is set; the theme and widget selectors slide.

## Proof
- Local production build, Lighthouse mobile: performance 94, accessibility 100, best practices 96, SEO 100. The only console item is the Vercel Analytics script 404 on localhost.
- Fixed `aria-controls` on the theme and widget tabs, which pointed at panels that did not exist.
- Kept: /privacy, analytics, the Supabase waitlist with pack pick and tester opt-in, and the real Firebase Test Lab recording (now shown at phone size beside honest copy). sloplint 0 FAIL.
- Assets: none added. Fonts are Google Fonts (OFL), self-hosted by next/font.
