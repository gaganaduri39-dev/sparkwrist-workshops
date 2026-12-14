# SparkWrist Workshops: FBLA Event Planning slides

13 slides, made to match the SparkWrist website (same colours, fonts, logo and artwork).

| File | What it is |
| --- | --- |
| `SparkWrist-FBLA.pptx` | The slides, for PowerPoint. Every piece of text is editable, the three charts are real charts, and the speaker notes are under each slide. |
| `SparkWrist-FBLA.pdf` | A backup that looks the same on any computer. One slide per page. |
| `speaker-notes.md` | What to say on each slide, how many seconds, and which rubric words it covers. 7 minutes in total. |
| `index.html` | The same deck as a web page. Open it in a browser; arrow keys or a click move between slides. Works with no internet. |
| `contact-sheet.png` | All 13 slides at a glance. |
| `fonts/` | The two fonts, in case a computer needs them installed. |
| `build/` | The scripts that make everything above. |

## Before you present

Anything in [brackets] is a sample or a prompt, not a real fact. In PowerPoint, search for `[` to find each one, then replace it and delete the brackets.

- **Charts** (slides 5, 7 and 11): right-click the chart and choose Edit Data. The brackets around the chart's numbers are part of the label format; the speaker notes on those slides say how to remove them.
- **Photos** (slide 9): click a dashed frame, then Shape Format, Shape Fill, Picture.
- **Room plan** (slide 6) and **timeline** (slide 9): these are grouped shapes. Ungroup to change them.
- **Wristband strip**: the 8 marks at the bottom light up as the rubric is covered. Leave them as they are unless you reorder slides.

## Rebuilding

The numbers and words live at the top of `build/deck.js` (the `FACTS` list). Change them there, then:

```bash
cd deck/build && npm install
```

```bash
node build.js && node notes.js && node pptx.js && node pdf.js
```

`build.js` writes `index.html`, `notes.js` writes `speaker-notes.md`, `pptx.js` writes the PowerPoint file and `pdf.js` writes the PDF. `check.js` and `controls.js` test the web deck (text size, contrast, overlaps, keys and clicks). The scripts that take pictures need Playwright.
