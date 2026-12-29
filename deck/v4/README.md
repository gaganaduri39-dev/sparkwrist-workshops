# SparkWrist Workshops: FBLA Event Planning slides (fourth version)

13 slides in the current site's look (Figtree, navy, blue and yellow, the dotted ink) and in the order of the
FBLA Event Planning rating sheet. Each slide's title is the rating sheet's own words, so a judge can tick each row
as it goes by: Event Overview, Planning Process, Budget, Logistics, Marketing & Promotion, Legal & Risk Management,
Execution Summary, Evaluation & Reflection.

| File | What it is |
| --- | --- |
| `out/SparkWrist-FBLA.pptx` | The slides for PowerPoint or Canva. All text is editable and the three charts are real charts. |
| `out/SparkWrist-FBLA.pdf` | A backup that looks the same on any computer. |
| `out/speaker-notes.md` | What to say on each slide and for how long. 7 minutes in total. |
| `out/contact.png` | All 13 slides at a glance. |
| `SAMPLES-TO-REPLACE.md` | Every sample number and prompt on the slides, slide by slide. |
| `fonts/` | Figtree and JetBrains Mono. Install them if PowerPoint shows a different font. |

## Before you present

Anything in [brackets] is a sample, not a fact. Search the slides for `[` and replace each one. The charts on the
Budget, Marketing and Evaluation slides hold sample numbers too: right-click the chart and choose Edit Data.
The three dashed frames on the Execution Summary slide are for your own photos of a workshop day.

The rating sheet gives zero for Execution Summary if the event has not happened, and asks for its date and photos.
Fill in the first workshop's date and add real photos before you compete.

## Rebuilding

```bash
cd deck/v4 && npm install
```

```bash
node make.js
```

`deck.js` holds every slide and the speaker notes. `kit.js` holds the shared pieces (title, panels, photo frames,
screenshots). `lib.js` writes the PowerPoint file and renders each slide to a picture with LibreOffice.
