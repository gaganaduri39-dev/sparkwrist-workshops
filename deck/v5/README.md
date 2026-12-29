# SparkWrist Workshops: FBLA Event Planning slides (fifth version)

29 slides for a 7 minute talk, plus one backup slide for the question period. Build with `node make.js` (writes `out/`: the PowerPoint file, a PDF, a picture of every slide, and the speaker notes).

## Where the layout comes from

The slide types and their order follow a deck that placed 2nd at the 2026 FBLA nationals in another event: one big problem number with its source, the solution in three steps, one titled slide for each row of the rating sheet with a subtitle that changes, slides that repeat with one thing added, full-screen title cards, sources, thank you. That deck's made-up person and its pixel art are not used.

The content follows the Event Planning rating sheet in its own order and its own words: Event Overview, Planning Process, Budget, Logistics, Marketing & Promotion, Legal & Risk Management, Execution Summary, Evaluation & Reflection.

## Where the elements come from

Nothing on the slides was drawn for this deck.

| Element | Source | Licence |
|---|---|---|
| Stickers (laptop, shield, canned goods, ticket and the rest) | OpenMoji, github.com/hfg-gmuend/openmoji. Recolored to the site's blue, yellow and navy, with a white cut-out edge added. Originals in `media/openmoji/`. | CC BY-SA 4.0 |
| Hand-drawn arrows and the marker strokes under "37%" | Handy Arrows by DaryaKro, github.com/eronred/handy-arrows. Recolored. `media/handy/`. | CC BY 4.0 |
| Yellow marker behind title words | Drawn at build time by rough-notation, github.com/rough-stuff/rough-notation. `vendor/`. | MIT |
| Circuit pattern in the bottom strip | Hero Patterns by Steve Schoger, heropatterns.com, from the `hero-patterns` package. `vendor/`. | CC BY 4.0 (package MIT) |
| Type | Figtree, the website's font. `fonts/`. | SIL Open Font Licence |
| Screenshots, flyer, logo | Our own website and files. | Ours |

The credits are on slide 28, as FBLA asks.

## Files

- `deck.js`: every slide and what is said on it. `kit.js`: the building blocks. `lib.js`: turns them into PowerPoint.
- `SAMPLES-TO-REPLACE.md`: what the team must fill in before presenting.
