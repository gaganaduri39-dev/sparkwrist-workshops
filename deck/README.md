# SparkWrist Workshops: FBLA Event Planning slides

13 slides for a 7 minute talk. The layout follows a deck that placed 2nd at the 2026 FBLA nationals in another
event; the content follows the Event Planning rating sheet, row by row, in its own words. Built in `v5/`.

| File | What it is |
| --- | --- |
| `SparkWrist-FBLA.pptx` | The slides, for PowerPoint, Keynote, Google Slides or Canva. All text is editable. The budget and attendance charts are real charts. |
| `SparkWrist-FBLA.pdf` | A backup that looks the same on any computer. One slide per page. |
| `speaker-notes.md` | What to say on each slide, who might say it, and for how long. About 5 minutes 35 seconds of talking. |
| `SAMPLES-TO-REPLACE.md` | Every sample number, prompt and photo frame, slide by slide. |
| `contact-sheet.png` | All 13 slides at a glance. |
| `v5/fonts/` | Figtree. Install it if PowerPoint shows a different font. |
| `outreach/` | The flyer and the "How a workshop runs" pages sent to the middle school. |
| `v5/` | The scripts and pictures that make the slides, and where each element comes from (`v5/README.md`). `v5/deck-30.js` is a longer, 30 slide version. `v2/`, `v3/`, `v4/`, `build/` and `index.html` are earlier versions. |

## Before you present

`SAMPLES-TO-REPLACE.md` lists everything. In short:

- **Dashed "Your photo" frames** are for your own photos: the three of you, a page of meeting notes, the workshop, your survey.
- **Words in [brackets]** are prompts for your own words: the date, the vendors, insurance and permits, the quotes, the lessons.
- **Slides with a small dashed "Sample" flag** hold made-up numbers. Change the numbers, then delete the flag.
- **Date:** the rating sheet gives zero for Execution Summary if the event has not happened, and asks for its date and photos.

To use Canva: Create a design, Import file, choose `SparkWrist-FBLA.pptx`.

## Rebuilding

```bash
cd deck/v4 && npm install
```

```bash
cd ../v5 && node make.js
```
