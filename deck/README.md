# SparkWrist Workshops: FBLA Event Planning slides

13 slides in the current site's look (Figtree, navy, blue and yellow, the dotted ink), in the order of the FBLA
Event Planning rating sheet. Each slide's title is the rating sheet's own words, so a judge can tick each row as it
goes by. Built in `v4/`.

| File | What it is |
| --- | --- |
| `SparkWrist-FBLA.pptx` | The slides, for PowerPoint or Canva. All text is editable. Budget and attendance are real charts. |
| `SparkWrist-FBLA.pdf` | A backup that looks the same on any computer. One slide per page. |
| `speaker-notes.md` | What to say on each slide and for how long. 7 minutes in total. |
| `SAMPLES-TO-REPLACE.md` | Every sample number and prompt on the slides, slide by slide. |
| `contact-sheet.png` | All 13 slides at a glance. |
| `v4/fonts/` | Figtree and JetBrains Mono. Install them if PowerPoint shows a different font. |
| `outreach/` | The flyer and the "How a workshop runs" pages sent to the middle school. |
| `v4/` | The scripts and pictures that make the slides. `v2/`, `v3/`, `build/` and `index.html` are earlier versions. |

## Before you present

Anything in [brackets] is a sample or a prompt, not a fact. Search the slides for `[` and replace each one;
`SAMPLES-TO-REPLACE.md` lists them all. On the Budget and Evaluation charts the brackets are part of the label
format: after Edit Data, choose Format Data Labels, Number, and take the brackets out of the format.

- **Photos:** the dashed frames on Planning Process and Execution Summary are for your own photos.
- **Date:** the rating sheet gives zero for Execution Summary if the event has not happened, and asks for its date
  and photos. Fill in the first workshop's date and how many sessions have been held.
- **Insurance and permits:** ask Mr. Mosley what covers the sessions and who approved the room, and put that on the
  Legal & Risk Management slide.
- **The tracker picture** on Event Overview shows the count on the day it was taken. Retake it before you present.

## Rebuilding

```bash
cd deck/v4 && npm install
```

```bash
node make.js && node samples.js
```
