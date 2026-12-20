# System maintainer's report (theme, motion, class names)

Both system files are updated for the blue, white and yellow theme and for motion; the direction pages are not touched and still need the changes listed at the end.

Files changed (nothing else, no commits):
- `/home/user/sparkwrist/design/system.md` (now version 1.2)
- `/home/user/sparkwrist/design/directions/system.css`

How it was checked: I ran `system.css` on a scratch specimen page at 1280, 390 and 360 px, in three modes (normal, `?still=1`, reduced motion emulated). There was no sideways scroll, and still mode and reduced motion both showed zero running animations with everything in its final state. I also loaded Direction A's `codelab-error.html` against the new CSS as a sanity check. Direction B's pages were not opened.

Grep results on `system.css`:
- **Uppercase:** none.
- **Letter-spacing:** only negative values, and only on the display h1, the 36 px h2 and the wordmark.
- **Mono:** only on `code, samp, pre`, `.editor-file`, `.code`, `.editor-gutter`, `.editor-input`, `.output-text`, `.output-ask .input`, `.check-detail dd`.
- **Gradients, blur, filters:** none.
- **Durations:** only 100, 150, 200 and 300 ms.
- **Moving properties:** keyframes touch only `transform` and `opacity`.

## What changed

**system.md**
1. **Colour (section 3) is rewritten.**
   - Palette and roles per the theme, plus a table of what each surface does to text, links, focus ring and buttons.
   - 3.2 lists the five jobs yellow has.
   - 3.3 allowed text pairs, 3.4 non-text edges, 3.5 forbidden pairs, all computed.
   - All "no yellow" and "coral as accent" wording is gone.
2. **New section 8, Motion.** It covers the rules, the tokens, the classes, the eight things that move and why (with the classes to use), reduced motion, the still switch, and the small scripts for the hero run and the Sparky panel. Section 5.5 now points to it.
3. **Banned patterns kept.** Item 7 now also says "no pill badges on any static text"; item 6 names the yellow underline as the one coloured line.
4. **Components updated:** buttons, links, status labels and "you are here", progress, checks, hints, Sparky (the small head SVG is in 4.10), navigation, logo, footer, and new entries for bands, the highlight and the Correct block.
5. **Direction deltas:** the footer is no longer a delta (navy in both); a new row 14 covers where the one highlight goes.

**system.css**
- **Tokens:** `--yellow`, `--sky`, `--motion-100/150/200/300`, `--ease-out`, `--ease-in`, `--stagger`, `--rise`, `--fw-display`, `--stretch-display`.
- **Removed:** `--dur`, `--ease`, `--coral-ink`, `--coral-50`, `.tint-coral`. `--blue-50` stays only as an alias of `--sky`.
- **Surfaces now drive components.** Buttons, statuses, progress bars, links and the focus ring read role tokens that each surface sets. That is why `.btn-primary` turns yellow inside `.band-blue` without extra classes.
- **All motion** sits inside `@media (prefers-reduced-motion: no-preference)`, with `html.still` and `prefers-reduced-motion: reduce` switching everything off.

**Changes beyond the four you listed** (each follows from the theme or a skill):
- "Sent back" and "Needs a look" are now the functional red, because coral is logo-only.
- The footer is navy in both directions.
- A small primary button keeps 16 px words (white on blue is 4.57:1). To make that fit, the phone top bar gap is 12 px and its small buttons have 8 px side padding.
- The Sparky panel is a bottom sheet under 600 px.
- `--shadow-float` alpha went from 0.16 to 0.07.
- Letter-spacing is removed from the 28 px and 24 px headings.

## Contrast table (WCAG 2, computed)

Allowed text pairs:

| Text | On | Ratio |
|---|---|---|
| navy #13294B | white / sky #EAF2FF / surface-2 / surface-3 | 14.52 / 12.89 / 13.42 / 12.45 |
| navy | green-50 / red-50 | 12.62 / 12.69 |
| navy | yellow #FFD23F | 10.05 (the only text colour on yellow) |
| ink-2 #4B5B74 | white / sky / surface-2 / surface-3 | 6.89 / 6.12 / 6.37 / 5.91 |
| ink-2 | green-50 / red-50 | 5.99 / 6.02 |
| blue #2F6FEB | white | 4.57 (white only) |
| blue-ink #2459C4 | white / sky / surface-2 / surface-3 | 6.36 / 5.65 / 5.88 / 5.46 |
| blue-ink | green-50 / red-50 | 5.53 / 5.56 |
| green #17703D | white / sky / surface-2 / green-50 | 6.14 / 5.45 / 5.67 / 5.33 |
| red #B42318 | white / sky / surface-2 / red-50 | 6.57 / 5.84 / 6.08 / 5.75 |
| white | blue #2F6FEB | 4.57 (16 px semibold or larger only) |
| white | blue-ink / blue-press #1D4AA6 / navy | 6.36 / 8.13 / 14.52 |
| on-dark-2 #C9D5E8 | navy | 9.79 |
| yellow | navy | 10.05 |
| yellow | blue | 3.17 (24 px+ or 18.66 px bold+ only; the system never sets it) |
| code-ink | code-bg / code-bar / current / select / error line | 15.36 / 16.53 / 11.57 / 7.74 / 12.90 |
| code-muted | code-bg / code-bar / current / error line | 8.28 / 8.91 / 6.24 / 6.95 |
| on-dark-2 | code-bg / code-bar | 11.23 / 12.09 |
| white | code-bar | 17.92 |
| focus-on-dark #9DBBFF | code-bg / navy | 8.71 / 7.59 |
| code-pass / code-error | code-bg | 10.60 / 7.27 |
| code-error | code-error-line | 6.10 |

Non-text edges (need 3:1):

| Edge | Against | Ratio |
|---|---|---|
| line-strong (input border) | white / surface-2 / sky | 3.40 / 3.14 / 3.02 |
| blue focus ring | white / surface-2 / sky | 4.57 / 4.22 / 4.06 |
| white focus ring | blue / blue-ink | 4.57 / 6.36 |
| navy focus ring | yellow | 10.05 |
| focus-on-dark ring | navy / code-bg / code-bar | 7.59 / 8.71 / 9.37 |
| yellow button | blue band / navy | 3.17 / 10.05 |
| blue button | navy / code-bar | 3.18 / 3.92 |
| navy ring of the "here" dot, navy edge of Ask Sparky | white / sky | 14.52 / 12.89 |
| blue progress fill | surface-3 track / white track | 3.92 / 4.57 |
| white progress fill | navy track / code-rule track | 14.52 / 11.53 |

Forbidden pairs:

| Pair | Ratio |
|---|---|
| yellow text on white / sky / surface-2 / surface-3 | 1.44 / 1.28 / 1.33 / 1.24 |
| white text on yellow | 1.44 |
| blue-ink / green on yellow | 4.41 / 4.25 |
| red / ink-2 on yellow | 4.55 / 4.77 (too close; navy only) |
| white on blue under 16 px semibold | 4.57 |
| on-dark-2 / sky text on blue | 3.08 / 4.06 |
| navy text on blue | 3.18 |
| blue text on sky / surface-2 / surface-3 / green-50 / red-50 | 4.06 / 4.22 / 3.92 / 3.97 / 4.00 |
| blue text or blue ring on navy | 3.18 |
| coral on white / sky / yellow / blue | 2.80 / 2.49 / 1.94 / 1.63 |
| focus-on-dark ring on white | 1.91 |
| on-dark-2 on white | 1.48 |
| line-strong on surface-3 | 2.92 |

Coral at 1.63:1 on blue means the logo never sits on the blue band; it is 5.18 on navy.

## Class names for the direction builders

**First line of every `<head>`, before fonts and CSS:**
`<script>if(/[?&]still=1(&|$)/.test(location.search))document.documentElement.classList.add("still")</script>`

**Surfaces**
- `.band-blue`: flat brand band; white text, forced to 16 px semibold when small; white links and ring.
- `.band-blue-ink`: deeper blue, for small or long text.
- `.band-sky` (page section) and `.tint-blue` (block): pale blue.
- `.band-navy` / `.on-dark`: navy.
- `.footer`: navy by itself.
- `.on-light`: a white surface inside a coloured band. `.box` and the phone menu do this by themselves.
- `.on-yellow`: navy text and ring on yellow.

**Buttons**
- `.btn .btn-primary`: blue on white; turns yellow with navy text inside `.band-blue`; navy inside `.correct`.
- `.btn .btn-on-blue`: the yellow button by name, for navy surfaces. Never on white.
- `.btn-secondary` and `.btn-quiet` are unchanged in use; `.btn-sm` and `.btn-lg` too.

**Yellow pieces**
- `.hl`: the one flat highlight; one per page, a whole phrase.
- `.here`: dot plus bold words. `.here-dot`: dot alone, with sr-only text.
- `tr.is-here`: the current table row (replaces `tr.is-current`).
- `.progress-steps > .is-current`: yellow with a navy outline.
- `.correct` with `.correct-mark`, `.correct-text`, `.correct-action`.
- `.btn .btn-sm .sparky-btn` with `<svg class="sparky-face">`; copy the SVG from system.md 4.10. Drop `btn-secondary` from it.

**Motion**
- `.fade-up`, `.fade-in`, `.check-in`.
- `style="--i: n"`: stagger at 30 ms per step, capped at 6 steps.
- `.stagger-100` on a parent; `.delay-100`, `.delay-200`, `.delay-300`.
- `.swap` > `.swap-from[aria-hidden]` + `.swap-to`: one thing turning into another.
- `.was-here`: on a done step segment.
- `.panel-in` / `.panel-out`: added by the script on the Sparky panel.
- `.tab-stack` > `.tab-panel`, with `.fade-in` and `.is-leaving`.
- **Hero run:** `[data-run]` on the codebox, `.typed`, `.run-result`, `[data-run-again]`; markup and script are in system.md 8.4.
- **Built in, no class:** hover colour and 1 px press, progress fill, a check's details opening, the error line tint.

**Per-screen recipes** are in the table in system.md 8.4.

## Skills used, and one thing each changed

| Skill | One thing it changed |
|---|---|
| VectorLab anti-slop | Added the "no pill badges on static text" ban; `--r-pill` is limited to progress tracks and the logo dot. |
| VectorLab motion | Token names and the two curves; everything maps to 100/150/200/300; progress fills with `scaleX`. |
| VectorLab reduced-motion | All motion lives inside `no-preference`; every moving state also has words. |
| VectorLab transitions | Stagger is 30 ms per item capped at 180 ms; Esc closes and returns focus without waiting for the exit; tab cross-fade causes no layout jump. |
| VectorLab typography | Tightening only at 32 px and up; display line height 1.08 → 1.1. |
| VectorLab colour-palette | Shadow alpha is under 0.08, with the panel's border doing the separating. |
| VectorLab spacing | Odd values moved onto the 4/8 grid (input padding, status and progress gaps). |
| VectorLab viewports | Footer and breadcrumb links are 44 px on touch; overflow proven at 360 and 390. |
| VectorLab keyboard | The focus ring colour is set per surface: white on blue, navy on yellow. |
| VectorLab errors | Voice rule that errors talk about the line, not the person. |
| VectorLab verbs | "Run it again"; the Correct block's button is "Start the drill". "Next: Drill" stays allowed in step bars. |
| ui-ux-pro-max (local search) | Its "one or two moving things per view" and "exit faster than enter" rules went into 8.1; its kids-learning palette confirmed dark text on the yellow accent. Its font suggestion (Baloo 2) was rejected: owner's fonts win. |
| frontend-design | One orchestrated load moment on the home page and no scroll reveals; the highlight covers a whole phrase, never a single word. |
| 21st check | The shadow token now derives from `--navy` via `color-mix`; new rule in 4.2 that no link uses `href="#"`. Its other findings were artefacts of the trimmed copy I sent, or `:root` token definitions. |

I sent 21st the changed CSS sections without comments and a specimen with school and people's names removed, not the whole 1,700-line file.

Where a skill lost to the owner:
- Typography's "never above 700" lost to heavy 800 headlines.
- Viewports' "full-height slide-over on narrow" lost to the bottom sheet.
- Transitions' 30 ms stagger lost to 100 ms between checks.
- Colour-palette's "no large accent fills" lost to the blue band.

## What the direction builders must change in their own files

- `a/direction.css` still uses `var(--coral)` twice (`.a-here-mark`, `.a-hero h1 .a-spark`). Use `.here` and `.hl` instead.
- A's hero is `.band-navy on-dark`; the theme wants `.band-blue`. Keep the logo out of the blue band.
- All ten pages lack the still switch line.
- All ten pages use the old 16 px Sparky glyph with `btn-secondary`.
- `codelab-correct.html` uses `.notice-pass`; it should use `.correct`.
- `tr.is-current` should become `tr.is-here`.
- A's `.footer.band-navy` overrides are no longer needed.
- Replace `href="#"` placeholders.

## For the owner

- The logo's small dot on the i is still coral, as the site draws it; the theme note says "only the W".
- The yellow current-page underline on a white bar is 1.44:1; bold text is the second cue.
- "Run it again" is hidden under reduced motion.
- The site's own error sentence ("You asked for an item…") is kept word for word in mockups.

These are items 12 to 15 in system.md section 7.
