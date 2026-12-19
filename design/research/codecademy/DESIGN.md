<!-- BEGIN learning-screens study (catalog, lessons, editor, login) -->

# Codecademy: Python course catalog

This study covers one page, the Python catalog: how a learning catalog is filtered and how each course card is built. All values are evidence about Codecademy and are recorded for structure only. Do not reuse Codecademy's colours, fonts, logo or words.

## Sources and capture context

| Page | URL | Files in this folder |
|---|---|---|
| Python catalog | https://www.codecademy.com/catalog/language/python | `screenshot-catalog-python.png` (1920x17035), `branding-catalog-python.json`, `page-catalog-python.md` |

- **Capture:** 2026-12-19, 04:41-04:44 UTC, with Firecrawl scrape (branding, markdown and links, plus a full-page screenshot with waitFor 3 s). Logged out, desktop width 1920.
- **Images:** the `images` format returned 0 images. The cards are built in CSS and the art is inline SVG, so there was no image inventory to collect.
- **Page contents:** "132 results", plus a countdown sale banner that is a campaign, not part of the system.
- **Not in scope:** the logged-in learning environment.

## Tokens

| Role | Value | Source |
|---|---|---|
| Page background | `#FFF0E5` (peach) | extracted |
| Ink, card border | `#10162F` | extracted |
| Primary action | `#3A10E5` (blue-violet) fill, white text ("Sign Up", "Join Pro") | extracted |
| Promo accent | `#FFD300` (yellow) | extracted |
| Card | white, 1px `#10162F` border, radius 4px | extracted |
| **Stacked-card shadow** (bundles only) | `-6px 6px 0 #fff, -6px 6px 0 1px #10162F`, i.e. a second outlined card offset down-left behind the first | extracted (`card.shadow`) |
| Card type strip | pale lime for "Course" and "Free course"; pale blue for "Skill path"; ink fill with white text for "Career path" | visual |
| Type | Apercu (UI); type strip labels in a monospace face | extracted / visual |
| Sizes | H1 64px; card title about 18px bold; card body about 13px | extracted / visual |
| Radius | 4px everywhere | extracted |
| Spacing base | 4px | extracted |

## Layout and components

The page runs top to bottom in this order:

1. Promo banner with a countdown.
2. Nav: logo, Catalog ▾, Live Courses ▾, Resources ▾, Pricing ▾, Teams, then search, "Log In" and a "Sign Up" button.
3. Breadcrumb: "Catalog / Python".
4. H1 with a line icon: "Python courses".
5. A two-column intro, split about 55/45 by a vertical rule:
   - Left: "About Python", a 4-line paragraph and an AI "Tell me more" link.
   - Right: "Related topics" as a 2-column list of links.
6. "Python courses" H2 with a full-width rule under it.
7. **Filter sidebar and results** (sidebar about 25% wide, results about 75%):
   - **Sidebar:** "Filters" with "132 results" right-aligned. Four groups, each a bold label followed by square checkboxes:
     - Level: Beginner, Intermediate, Advanced.
     - Price: Free, Paid, with a "View plans" link.
     - Type: Career path, Skill path, Certification path, Course, each with an ⓘ tooltip.
     - Average time to complete: under 5 h, 5-10 h, 10-20 h, 20-60 h, 60+ h.
     - A full-width "Clear filters" button closes the sidebar.
   - **Results:** a search field with "Search Python courses" and a magnifier, and a "Most relevant ▾" sort select. Below them, a 3-column grid of cards with gutters of about 32px (visual).
8. "Related resources", then "Related projects".

**Course card anatomy**, checked at full resolution (`screenshot-catalog-python.png`, x 640-1600, y 690-1010), top to bottom:

1. **Type strip**: a full-width coloured band about 32px tall with a monospace label ("Course", "Free course", "Skill path", "Career path").
2. Title, bold, 1-2 lines.
3. Description, 2-3 lines.
4. Flexible space, so the next rows sit at the bottom of every card.
5. A **dotted rule**, then "Includes **5** Courses" (bundles only).
6. A dotted rule, then a certificate glyph and "With **Certificate**" (when true).
7. A dotted rule, then the footer row: a level glyph (bar chart) with "**Beginner** Friendly" on the left and "16 hours" on the right.

Cards in a row share the same height, and the metadata rows line up across the row because they are pinned to the bottom. Bundles ("Skill path", "Career path") carry the offset stacked-card shadow, so a multi-course item reads as "more than one" before anyone reads its label.

## Imagery treatment

- There are no photos or illustrations anywhere in the catalog grid.
- The only graphics are small line glyphs: level bars, certificate, ⓘ, and the language icon beside the H1.
- Colour carries the item type (the strip). Line weight and the offset shadow carry the bundle.

## Patterns worth taking for SparkWrist

Each pattern is structural.

1. **Card metadata pinned to the bottom edge, in the same order on every card.**
   - For the 6 weeks: the footer row reads "55 min · Project: <name>" and sits at the same height on every card.
   - *Parent:* compares weeks at a glance.
   - *Kid:* finds "what do I build" in the same spot each time.
2. **Type strip naming the kind of thing in a short monospace label**, at the top of each card ("WEEK 1", "PROJECT", "SHOWCASE DAY").
   - It is cheap, it reads as code, and it replaces decorative art.
   - *Kid:* gets a code-flavoured label instead of a cartoon.
3. **Dotted-rule rows for "what's included"** under the description. For example: "Includes: lesson · code lab · quiz · project" and "Ends with: Showcase Day certificate".
   - *Parent:* reads deliverables as a list, not a paragraph.
4. **Offset stacked-card outline for an item that contains others.** Use it on the Showcase Day card to show it gathers all 6 projects. Use it once and nowhere else.
5. **Filter sidebar with a live result count and "Clear filters".** This belongs in leader tools (Class list: filter by week, "project not turned in", "needs grading"), not in the student app.
   - *Leader:* answers "who is behind?" in one click (site-audit §0.8).
6. **Breadcrumb plus a plain H1 with one line icon** as the whole page header. No hero band.

Do not take:

- a 132-item catalog for 6th graders;
- countdown sale banners;
- the AI "Tell me more" link;
- four filter groups on a student screen.

<!-- END learning-screens study -->
