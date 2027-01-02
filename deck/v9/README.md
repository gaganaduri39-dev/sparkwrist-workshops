# Version 9

One big thing on each slide and a handful of words. The rest is said out loud.

- `slides/01.js` to `13.js`: one file per slide. Everything is placed by hand on a 1920 x 1080 page.
- `kit.js`: the pieces they share (titles, slanted panels). `lib.js`: builds the PowerPoint file with its animations, and the preview video.
- `notes.js`: what we say. It goes into the PowerPoint notes, into `../speaker-notes.md` (`node tools/notes.js`) and into `../SparkWrist-what-to-say.pdf` (`node tools/talk.js`).
- `press: 1` on a movement means it waits for a press of the key. Only slides 6, 8 and 12 have one.
- The slanted panels have the same names on every slide (`!!band`, `!!blue`, `!!yellow`), so PowerPoint's Morph makes them glide from one slide to the next. Versions of PowerPoint without Morph show a fade.

## Where things come from

| What | From | Licence |
| --- | --- | --- |
| Archivo and Archivo Black (`fonts/`) | Omnibus-Type, through Google Fonts | SIL Open Font License 1.1 (`fonts/OFL.txt`) |
| Screens of the website, both flyers | Our own | |
| 31,254 reports and $67.1 million | FBI Internet Crime Report 2025, page 6 | Public |
