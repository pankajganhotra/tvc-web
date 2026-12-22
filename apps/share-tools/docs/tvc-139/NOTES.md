# Throwback collage redesign (TVC-139)

**Brief.** People who want a "throwback year" post for Instagram or WhatsApp. Job: photos in, a nostalgic print out, in under a minute, without uploading anything.
**Direction: "One-hour photo lab".** Lab-yellow ground, black ink, a white print with a thick border, one flash-red accent. The page opens on a real print, not an empty box.

## References (what we borrowed)
- Polaroid (polaroid.com): the print with its white border is the product shot. Borrowed: the canvas presented as a slightly turned print.
- Lomography (lomography.com): film-lab tone and confident serif display type. Borrowed: DM Serif Display for the headline and year chips.
- Photo Editor Collage Maker (Play, TVC-62 study): layouts as visual thumbnails, real photos in every frame. Borrowed: grid and story thumbnails, sample photos.

## Plan
- Colours: Lab yellow #f4c542, Ink #17130e, Soft ink #4a3c1c, Paper #fffdf6, Flash red #b8261c (the one accent).
- Type: DM Serif Display (headline, years, text on the collage) + Inter (body 17px, 1.6).
- Bold element: the print. Motion: the print "develops" (desaturated to full colour) when you change year or size; respects reduced motion.

## Proof
- Static export build, Lighthouse mobile: performance 88, accessibility 100, best practices 100, SEO 100. Zero console errors.
- PNG export tested with Playwright: own photos, 2013 look, story size gives a 1080 x 1920 PNG. Unit tests pass (3/3).
- The sample preview renders at half size so the year filter does not block the main thread (TBT went from 1,500 ms to 470 ms). Your own photos always render and export at full size.
- Removed the unused `cn` npm package (components now use `@/lib/utils`). sloplint 0 FAIL.

## Asset licences
`public/samples/s1-s9.jpg`: Unsplash License, via picsum.photos. Authors and links are in `public/samples/CREDITS.md` and credited in the footer.
