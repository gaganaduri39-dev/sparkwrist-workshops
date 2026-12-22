# Practice inbox: the shadcn/ui Mail example

The Week 5 practice inbox (phishing sorting) used to be a mail layout we put together ourselves out of
Shoelace parts. It looked drawn. It is now a copy of a real open-source mail client: the **Mail example
from shadcn/ui**, with its own markup, its own Tailwind classes and its own icon set.

## Source and licence

- Mail example from shadcn/ui, MIT, (c) 2023 shadcn. https://ui.shadcn.com/examples/mail
  Files at tag `shadcn@2.1.0`, saved in `design/research/github/raw/shadcn-mail/`:
  `mail.tsx`, `nav.tsx`, `mail-list.tsx`, `mail-display.tsx`, `use-mail.ts`, `data.tsx`, `page.tsx` and the
  new-york components in `ui/` (button, badge, separator, tabs, input, avatar, tooltip, textarea, label,
  switch, resizable, scroll-area). `alert.tsx` and `progress.tsx` come from the same tag
  (`apps/www/registry/new-york/ui/`).
- Theme: shadcn's `apps/www/styles/globals.css` CSS variables and the root `tailwind.config.cjs`
  theme extension (colors, radius) at the same tag.
- Tailwind CSS 3.4.17 (MIT), tailwindcss-animate 1.0.7 (MIT, the plugin shadcn uses for the tooltip's
  `animate-in fade-in-0 zoom-in-95`), @tailwindcss/container-queries 0.1.1 (MIT).
- Icons: Lucide (ISC), the set the shadcn example imports from `lucide-react`, copied as inline SVG from
  `lucide-static` 0.460.0: inbox, file, send, archive-x, trash-2, archive, search, reply, reply-all,
  forward, flag, circle-check, lightbulb, external-link, arrow-left. Licence text is in `js/inbox.js`.

Credits are at the top of `js/inbox.js` and `css/app-inbox.css`.

## Files

| File | What it is |
| --- | --- |
| `js/inbox.js` | `window.SparkInbox.mount(rootEl, { mail, onDone })`. Plain DOM, no React. |
| `css/app-inbox.css` | Compiled by the Tailwind CLI from the classes in `js/inbox.js`, minified, 16.5 KB. Every rule is under `.sw-inbox`. |
| `design/harvest/inbox-build/` | `tailwind.config.cjs`, `input.css`, `build.js`, `package.json`. To rebuild after changing classes in `js/inbox.js`: `cd design/harvest/inbox-build && npm install && node build.js`. |
| `design/harvest/inbox-demo.html` + `inbox-demo.js` | Stand-alone check page, mounts the inbox with the eight emails copied unchanged from `js/activities.js`. |
| `design/after/app/inbox-1440.png`, `inbox-390.png` | Screenshots at 2x, inside the Week 5 code lab (the final set, see `design/APP-NOTES.md`). |

## What was copied

Structure and classes, as in the shadcn files:

- **Left panel** (`mail.tsx` + `nav.tsx`, expanded state): the 52px top row, a separator, then the folder
  list as `buttonVariants` links: Inbox (variant `default`, blue, with its count in `text-background`),
  Drafts, Sent, Junk, Trash, Archive (variant `ghost`, size `sm`, `justify-start`, `mr-2 h-4 w-4` icons).
- **Middle panel**: the `px-4 py-2` header with `text-xl font-bold` "Inbox" and the `TabsList` with
  "All mail" / "Unread" (`h-9 rounded-lg bg-muted p-1`, active trigger `bg-background shadow`), a
  separator, the `p-4` search form with the Search icon at `absolute left-2 top-2.5` and the `Input` with
  `pl-8`, then the list (`flex flex-col gap-2 p-4 pt-0`). Each email is the shadcn list button:
  `rounded-lg border p-3 text-sm hover:bg-accent`, `bg-muted` when selected, name in `font-semibold`,
  the `h-2 w-2 rounded-full` unread dot, the time `ml-auto text-xs`, subject `text-xs font-medium`, a
  `line-clamp-2` preview, and `Badge`s under it.
- **Right panel** (`mail-display.tsx`): the `p-2` toolbar of ghost `size="icon"` buttons (Archive,
  Move to junk, Move to trash | Reply, Reply all, Forward), a separator, the header block (`Avatar`
  `h-10 w-10` with `AvatarFallback` initials, name, subject line, address line, date `ml-auto text-xs
  text-muted-foreground`), separator, the body (`flex-1 whitespace-pre-wrap p-4 text-sm`), separator
  `mt-auto`, and the reply form (`Textarea` with `p-4`, a row with the small `Send` button `ml-auto`).
- **Panel dividers**: the `ResizableHandle` line (`w-px bg-border`).
- **Outer frame**: the examples page wrapper (`rounded-lg border bg-background shadow`).
- Hint, verdict and the "Inbox sorted" message are shadcn `Alert`s (`rounded-lg border px-4 py-3`,
  icon at `left-4 top-4`, `AlertTitle`, `AlertDescription`). "Sorted n of 8" uses shadcn's `Progress`
  (`h-2 rounded-full bg-primary/20`, indicator moved with `translateX`). The link's real address shows
  in shadcn's `TooltipContent` (`rounded-md bg-primary px-3 py-1.5 text-xs`, `sideOffset` 4).
- shadcn's `cn()` runs tailwind-merge; `js/inbox.js` has a tiny `cn()` that does the same for the
  class groups the copy combines (justify, whitespace, height, padding), so `Textarea className="p-4"`
  and `Nav`'s `justify-start` win as they do in the original.

Theme: shadcn's own variables, recoloured, set on `.sw-inbox` (not `:root`):
`--primary` and `--ring` blue #2F6FEB, `--foreground` navy #13294B, `--accent` pale blue #EAF2FF,
`--muted` #F4F6FA, `--muted-foreground` #4B5B74, `--secondary` #E9EEF5, `--border` #D6DDE7,
`--input` #7F8CA2 (3.4:1 edge for the search box), `--destructive` #B42318, `--radius` 0.5rem.
Font Figtree (`font-sans`), JetBrains Mono (`font-mono`, unused here).

## What behaves exactly as before

Same eight emails, same phishing answers, red flags and explanations (data is passed in, not copied
into `js/inbox.js`); same two choices "Report phishing" / "Not phishing, keep it" (the app's secondary
pill, the public site's `.sw-btn--secondary`, written as the `PILL` class lists in `js/inbox.js`; same weight so
neither hints at the answer), placed right under the email header with the
line "Is this email phishing?"; same hint texts after a wrong pick; same verdict texts; the red flags in
the body light up (yellow `mark`, navy words) only after the right answer; "Sorted n of 8"; same link
peek (pointing at, focusing or tapping the link shows "This link really goes to: ..." in the status line
at the bottom of the reading pane, plus the URL in a tooltip; links never open); same search over
sender, address, subject and words, with "No emails match your search."; and on the last email the same
"Inbox sorted. You got n of 8 right on your first try. ..." message and one call to
`onDone({ first, total })`, the object `done()` saved before.

Keyboard: Tab reaches the tabs, search, every email, then the two choices and the link. Up and down
arrows move between emails, left and right switch tabs. After the right answer focus moves to the
verdict title. Focus rings are shadcn's (`ring-1`/`ring-2` in blue); list rows keep the site's 3px blue
outline from `css/sw.css`.

## What was dropped, and why

- **Account switcher**: one pretend account, nothing to switch. Its 52px row holds "Sorted n of 8".
- **Second folder group** (Social 972, Updates 342, Forums, Shopping, Promotions): fake counts that
  mean nothing to a 12-year-old.
- **Collapsing the folder panel and dragging the dividers** (react-resizable-panels): the divider lines
  stay, the drag grips are gone, because a grip that does nothing is confusing.
- **Snooze popover with a calendar and the "More" menu**: nothing to snooze in practice mode.
- **"Mute this thread" switch**: its place in the reply row now says "Replying is off in practice mode."
- **`backdrop-blur` on the search strip**: the house rules ban blur; it is plain `bg-background`.
- **Relative dates** ("about 2 hours ago", date-fns): the emails keep their clock times ("8:02 AM").
- **Toolbar buttons and Send are `disabled`**, the textarea too. The toolbar icon buttons keep shadcn's own
  disabled state; Send is the app's disabled pill (#E9EEF5 with #6B778A words).
  Drafts, Sent, Junk, Trash and Archive are shown but cannot be picked.
- Small changes for the activity: the address line reads "From:" (the example says "Reply-To:") and
  wraps instead of clamping, because the address is a red flag the student must be able to read;
  initials are kept to two letters; the unread dot uses `bg-primary` (the example hard-codes
  `bg-blue-600`).

**Icons**: the brief said to use our icon set (window.SWI) where a name fits. The owner's direction in
this conversation is to remove everything hand-drawn, and `js/sw-icons.js` describes itself as
"hand-drawn for sparkwrist.xyz", so the inbox uses Lucide for every icon, the same icons the shadcn
example uses. `UI.icon` is not called.

## Small screens

shadcn's example page shows only a picture below 768px. Here the layout follows the width of its own
box (container queries, so it works inside the week page, not just the window):

- 1024px wide and up: folders | list | email (20% / 32% / rest).
- 768 to 1023px: list | email; "Sorted n of 8" moves under the search box.
- Under 768px: the list fills the box; tapping an email opens it in the same box with an "Inbox" back
  button in the toolbar (focus goes to the sender's name; Back returns focus to that email in the list).

Checked at 1440 and 390: no sideways scroll, all eight sorted by mouse, keyboard and touch, hints,
verdicts, link peek, search, tabs and the completion call all work, no console errors, served with the
production Content-Security-Policy (no inline `<style>`, no `style=""`; the only styles set from code are
the progress transform and the tooltip's left/top, through the CSSOM, which the CSP allows).

## Scoping

`important: ".sw-inbox"` puts every utility under `.sw-inbox` (specificity 0,2,0). Preflight is off;
`input.css` holds a scoped copy of the parts the inbox needs (box-sizing, border reset, margins, list
and button resets, `[hidden]`). Tailwind's `--tw-*` defaults rule is rewritten by `build.js` from `*` to
`.sw-inbox *`, and its `::backdrop` rule is removed, so nothing reaches the rest of the app. Reduced
motion and `html.still` switch off the tooltip animation and transitions.

## Swapping it into the app (after the other builder is done)

### 1. app.html

Add the stylesheet after `css/app-leader.css`:

```html
  <link rel="stylesheet" href="css/app-inbox.css?v=37">
```

Add the script before `js/activities.js`:

```html
  <script src="js/inbox.js?v=37"></script>
```

(Use whatever `?v=` the other builder ends on.)

### 2. js/activities.js

Keep `const MAIL = [...]` exactly as it is. Replace everything from the comment line that starts

```js
  /* Layout: Gmail's inbox (message list beside the reading pane, Report phishing / Not phishing at the
```

down to and including the closing `  }` of `function realfake` (the line after `    show(0);`), that is
the block just above `  /* ---------- Shoelace controls around the code editor ----------`, with:

```js
  /* Layout: the Mail example from shadcn/ui (MIT): js/inbox.js, css/app-inbox.css,
     design/harvest/inbox.md. Same emails, choices, hints, verdicts and done({ first, total }). */
  function realfake(root, done) {
    window.SparkInbox.mount(root, { mail: MAIL, onDone: done });
  }
```

Nothing else in `activities.js` changes: `pylab`'s `game()` still calls `RUN[def.pre](..., (res) => ...)`
and still stores `res` in `st.inbox`. `note()` is no longer used by the inbox (SparkInbox shows its own
"Inbox sorted" alert); it is still used by `showcase`, so keep it.

### 3. css/app-lab.css (optional clean-up)

The old `.inb*` rules (about 65 lines from `.inb {`, plus `.inb-verdict-title:focus-visible` in the
focus rule near line 159) no longer match anything and can be deleted.

### 4. Check

Open Week 5, start the code lab, sort the inbox. "On to the code lab" should appear after the eighth
email, and the saved progress should hold `inbox: { first, total: 8 }` as before. If an app stylesheet
styles bare `h2`, `p` or `button` inside the lab with a class in front (for example `.sw-lab-pre p`),
it can beat the scoped reset (0,1,1); utilities (0,2,0) still win, so only reset-level properties such
as margins would differ.
