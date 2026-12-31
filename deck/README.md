# SparkWrist Workshops: FBLA Event Planning slides

13 slides for a 7 minute talk. The titles come from the judges' rating sheet, the look comes from our website and flyer, and every slide moves in its own way. Built in `v8/`.

| File | What it is |
| --- | --- |
| `SparkWrist-FBLA.pptx` | The slides. Present this file from PowerPoint: the animations are inside it. |
| `SparkWrist-FBLA.pdf` | A backup without animations that looks the same on any computer. Keep it on a second device: the first round has no internet. |
| `speaker-notes.md` | What to say on each slide, who might say it, and practice answers for the judges' questions. The same notes are inside the PowerPoint file. |
| `SAMPLES-TO-REPLACE.md` | Everything only the team knows: numbers, dates, photos, quotes. Slide by slide. |
| `contact-sheet.png` | All 13 slides at a glance. |
| `v8/` | The scripts and pictures that make the slides. `v8/README.md` lists where everything comes from. |
| `outreach/` | The flyer and the "How a workshop runs" pages sent to the middle school. |
| `v2/` to `v6/`, `build/`, `index.html` | Earlier versions. |

## Rebuilding

```bash
cd deck/v8 && npm install
```

```bash
node make.js
```

To change words or numbers, edit the PowerPoint file itself. The scripts are for bigger changes, and they need LibreOffice and a file checker that sit in the Claude session where this was made (`SKILL` in `v8/lib.js`).

`node make.js film` makes the preview video. `node tools/fit.js` checks that every text box holds its words, also in the plain font Canva may swap in.
