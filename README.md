# Romantic Proposal Website ❤️

A 4-page interactive story: Welcome → Apology → Proposal → Instagram message.
Plain HTML, CSS and vanilla JavaScript. No build step, no frameworks.

## Files

```
index.html     page structure and text
style.css      design, animations, responsive layout
script.js      page flow, hearts, balloons, YES/NO logic, music control
images/        photo1.jpg (page 1), photo2.jpg (page 2), photo3.jpg (pages 3 and 4)
audio/         music.mp3 (soft background loop)
```

## Preview on your computer

Double-click `index.html`, or run a local server:

```
python3 -m http.server 8000
```

Then open http://localhost:8000

## Deploy (free)

**Netlify:** go to app.netlify.com/drop and drag the unzipped folder onto the page. You get a link right away.

**GitHub Pages:** create a repo, upload all files (keep the `images/` and `audio/` folders), then go to Settings → Pages → Deploy from branch → `main` / root.

## Customize

- **Text:** edit the headings in `index.html`.
- **Instagram link:** edit the `href` of the `.ig` button in `index.html`.
- **Photos:** replace the files in `images/` with the same names. Portrait photos work best, with the face in the upper half. To move the crop, change `background-position` for `#p1`–`#p4` in `style.css`.
- **Music:** replace `audio/music.mp3` with your own song (same name).
- **NO button:** in `script.js`, `noCount >= 7` sets how many clicks before it disappears, `Math.max(0.75, ...)` sets its smallest size, and `msgs` holds the playful messages.
- **Celebration length:** the `3000` in the YES handler in `script.js` is the 3 seconds before the final message appears.

## Notes

- Music starts only after the first tap on NEXT, as browsers require. The 🔊/🔇 button toggles it.
- The fonts (Great Vibes, Poppins) load from Google Fonts, so the site needs internet. Without it, default fonts are used.
- The NO button shrinks and shakes on each click, then fades away on the 7th click, leaving only YES.
- Test on a phone before sharing the link.
