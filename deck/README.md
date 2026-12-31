# SparkWrist Workshops: FBLA Event Planning slides

13 slides for a 7 minute talk. The layout follows a deck that placed 2nd at the 2026 FBLA nationals in another
event; the content follows the Event Planning rating sheet, row by row, in its own words. Built in `v6/`.

| File | What it is |
| --- | --- |
| `SparkWrist-FBLA.pptx` | The slides, for Canva, PowerPoint, Keynote or Google Slides. Titles are pictures, so they keep their look. Everything you need to change is real text. |
| `SparkWrist-FBLA.pdf` | A backup that looks the same on any computer. One slide per page. Keep it on a second device: the first round has no internet. |
| `speaker-notes.md` | What to say on each slide, who might say it, and practice answers for the judges' questions. About 6 minutes 20 seconds. The same notes are inside the PowerPoint file. |
| `SAMPLES-TO-REPLACE.md` | Every sample number, prompt and photo place, slide by slide. |
| `contact-sheet.png` | All 13 slides at a glance. |
| `v6/fonts/` | Figtree. Install it if PowerPoint shows a different font. |
| `outreach/` | The flyer and the "How a workshop runs" pages sent to the middle school. |
| `v6/` | The scripts and pictures that make the slides, and where each element comes from (`v6/README.md`). `v2/` to `v5/`, `build/` and `index.html` are earlier versions. |

## Before you present

`SAMPLES-TO-REPLACE.md` lists everything. In short:

- **"Drop your photo here" pictures** are for your own photos: a page of meeting notes, the workshop, your survey.
- **Words in [brackets]** are prompts for your own words: the date, the vendors, insurance and permits, the quotes, the lessons.
- **Slides with a yellow "Sample" tag** hold made-up numbers. Change the numbers, then delete the tag.
- **Date:** the rating sheet gives zero for Execution Summary if the event has not happened, and asks for its date and photos.

## Rebuilding

```bash
cd deck/v6 && npm install
```

```bash
node make.js
```
