# SparkWrist Workshops: FBLA Event Planning slides

13 slides for a 7 minute talk. Each slide shows one big thing, and the team says the rest. The titles come from the judges' rating sheet, the look comes from our website and flyers. Built in `v9/`.

| File | What it is |
| --- | --- |
| `SparkWrist-FBLA.pptx` | The slides. Present this file from PowerPoint: the animations are inside it. |
| `SparkWrist-what-to-say.pdf` | The whole talk to print and practise with: a small picture of each slide, who speaks, what they say, and answers for the judges' questions. |
| `SparkWrist-FBLA.pdf` | A backup of the slides without animations that looks the same on any computer. Keep it on a second device: the first round has no internet. |
| `speaker-notes.md` | The same talk as plain text. It is also inside the PowerPoint file, under each slide. |
| `SAMPLES-TO-REPLACE.md` | Everything only the team knows: numbers, dates, photos, quotes. Slide by slide. |
| `contact-sheet.png` | All 13 slides at a glance. |
| `v9/` | The scripts and pictures that make the slides. `v9/README.md` lists where everything comes from. |
| `outreach/` | The flyer and the "How a workshop runs" pages sent to the middle school. |
| `v2/` to `v8/`, `build/`, `index.html` | Earlier versions. |

## Rebuilding

```bash
cd deck/v9 && npm install
```

```bash
node make.js
```

To change words or numbers, edit the PowerPoint file itself. The scripts are for bigger changes, and they need LibreOffice and a file checker that sit in the Claude session where this was made (`SKILL` in `v9/lib.js`).

`node make.js film` makes the preview video. `node tools/fit.js` checks that every text box holds its words, also in the plain font Canva may swap in.
