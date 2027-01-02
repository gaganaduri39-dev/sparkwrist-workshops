/* Leader screens: run sheets, grading, the class list and parent sign-ups.
   Routes: #/hub  #/hub/week/2  #/hub/grade  #/hub/grade/week/2  #/hub/grade/<nickname>/<week>
           #/hub/class  #/hub/class/week/2  #/hub/kid/<nickname>  #/hub/signups
   Every screen is a port of a shadcn/ui example (shadcn@2.1.0, MIT; the JSX is in
   design/research/github/raw/shadcn-examples/), rebuilt with Basecoat 1.3.0 markup and Tailwind classes
   (design/APP-UI.md):
     Tables (grading queue, class, progress by week, parent sign-ups)
                    tasks/: data-table.tsx (toolbar, bordered Table, pagination), data-table-toolbar.tsx (filter
                    Input, faceted filters, Reset, View), data-table-faceted-filter.tsx (Popover + Command with
                    checkbox rows and counts), data-table-column-header.tsx (sort menu per column),
                    data-table-pagination.tsx, data-table-view-options.tsx, data-table-row-actions.tsx, and
                    data/data.tsx's statuses (an icon + a word per status). Grid.js is no longer used here.
     Run sheet      dashboard/page.tsx: heading row with the actions on the right, Tabs, then the
                    "grid gap-4 md:grid-cols-2 lg:grid-cols-7" of Cards (col-span-4 + col-span-3);
                    the plan is a Table with a TableFooter total (ui/table.tsx); team-switcher.tsx's outline button for the week.
     Grading        cards/: a Card around the student's code (our CodeMirror window, read only), a Card form
                    with the rubric as Checkboxes (cookie-settings.tsx rows), a Textarea (report-an-issue.tsx)
                    and the footer Buttons Save grade / Send back to fix.
     One student    cards/team-members.tsx header (Avatar + name + muted line), Tables, Cards.
     Class sub-nav  forms/components/sidebar-nav.tsx (ghost links, the current one bg-muted).
     Confirmations  Basecoat alert-dialog (shadcn AlertDialog).
   Icons: our own set (js/sw-icons.js). UI.lucide takes the Lucide name the shadcn example uses and returns our
   icon (CHROME in js/ui.js).
   Only the look changed: every API call, form field name and route is as before. */
const Hub = (() => {
  const { esc, ph, weekDate, thisWeek } = UI;
  const A = () => window.App;
  const S = window.SPARK;
  const $ = (s) => A().view.querySelector(s);
  const $$ = (s) => A().view.querySelectorAll(s);
  const WK = (n) => S.weeks.find((w) => w.n === n);
  const post = (url, body) => Auth.api("POST", url, body);
  const load = () => Auth.api("GET", "/api/class");
  const byName = (a, b) => a.name.localeCompare(b.name);
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + "s"}`;
  const enc = encodeURIComponent;
  const field = (f, name) => f.querySelector(`[name="${name}"]`);
  const val = (f, name) => { const el = field(f, name); return el ? String(el.value ?? "") : ""; };

  // Icons: our own set, through UI.lucide (see the note at the top of this file).
  const lu = (name, cls = "") => UI.lucide(name, cls);

  /* ---------- Small pieces ---------- */
  // Basecoat alert (shadcn Alert). kind: "info" | "success" | "warning" | "error".
  const ALERT_ICON = { info: "info", success: "circle-check", warning: "triangle-alert", error: "circle-alert" };
  const note = (kind, title, body = "", cls = "") => `<div class="alert ${cls}"${kind === "error" ? ' data-variant="destructive"' : ""}>${lu(ALERT_ICON[kind], kind === "success" ? "text-success" : "")}<h2 class="text-sm">${title}</h2>${body ? `<section>${body}</section>` : ""}</div>`;
  const fail = (e) => note("error", esc(e && e.message ? e.message : "Something went wrong. Try again in a moment."));
  const loading = (what) => `<p class="flex items-center gap-2 text-sm text-muted-foreground" role="status">${lu("loader-circle", "animate-spin")}<span>Loading ${esc(what)}…</span></p>`;
  const initials = (name) => esc((name || "?").trim().charAt(0).toUpperCase());
  const avatar = (name, size = "") => `<span class="avatar"${size ? ` data-size="${size}"` : ""} aria-hidden="true"><span>${initials(name)}</span></span>`;
  // "2 hours ago" from the browser's own Intl.RelativeTimeFormat. No calendar date anywhere (design/FACTS.md),
  // so there is no hover text either; the exact time stays in datetime for machines.
  const RTF = typeof Intl !== "undefined" && Intl.RelativeTimeFormat ? new Intl.RelativeTimeFormat("en", { numeric: "auto" }) : null;
  const UNITS = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
  function ago(iso) {
    const t = new Date(iso).getTime();
    if (!t) return "";
    const s = (t - Date.now()) / 1000;
    let text = "just now";
    const u = UNITS.find(([, n]) => Math.abs(s) >= n);
    if (u) { const n = Math.round(s / u[1]); text = RTF ? RTF.format(n, u[0]) : `${Math.abs(n)} ${u[0]}${Math.abs(n) === 1 ? "" : "s"} ago`; }
    return `<time datetime="${esc(new Date(t).toISOString())}">${esc(text)}</time>`;
  }
  const head = (title, sub, right = "") => `<div class="flex flex-wrap items-center justify-between gap-4">
      <div class="space-y-1"><h1 class="page-title">${title}</h1>${sub ? `<p class="text-muted-foreground">${sub}</p>` : ""}</div>
      ${right ? `<div class="flex flex-wrap items-center gap-2">${right}</div>` : ""}
    </div>`;
  const crumbs = (items) => `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${items.map(([href, text], i) => i < items.length - 1
    ? `<li class="inline-flex items-center"><a class="transition-colors hover:text-foreground" href="${href}">${esc(text)}</a></li><li class="inline-flex items-center" aria-hidden="true">${lu("chevron-right")}</li>`
    : `<li class="inline-flex items-center"><span class="font-normal text-foreground" aria-current="page">${esc(text)}</span></li>`).join("")}</ol></nav>`;
  const empty = (title, text, foot = "") => `<section class="empty rounded-md border border-dashed p-8"><header><figure class="mb-2 text-muted-foreground">${lu("clipboard-list", "size-6")}</figure><h2 class="text-lg font-semibold">${title}</h2><p class="text-sm text-muted-foreground">${text}</p></header>${foot ? `<footer class="mt-4">${foot}</footer>` : ""}</section>`;

  /* A project's state, as data.tsx's statuses: an icon and a word (never colour alone, never a pill). */
  const subKey = (sub) => !sub ? "none" : sub.status === "graded" ? "graded" : sub.status === "returned" ? "back" : "wait";
  const STATUS = [
    { value: "wait", label: "Needs grading", icon: "timer" },
    { value: "back", label: "Sent back", icon: "undo-2" },
    { value: "graded", label: "Graded", icon: "circle-check" },
    { value: "none", label: "Not turned in", icon: "circle-dashed" }
  ];
  const ST = Object.fromEntries(STATUS.map((x) => [x.value, x]));
  const subWord = (sub) => { const k = subKey(sub); return k === "graded" ? `Graded, ${sub.score} of ${sub.max}` : k === "back" ? "Sent back to fix" : ST[k].label; };
  const subChip = (sub) => { const k = subKey(sub); return `<span class="inline-flex items-center whitespace-nowrap">${lu(ST[k].icon, "mr-2 h-4 w-4 shrink-0 text-muted-foreground")}<span>${esc(subWord(sub))}</span></span>`; };

  /* Confirm a step that can't be undone: Basecoat alert-dialog (shadcn AlertDialog). Resolves true or false. */
  let askSeq = 0;
  function ask(label, text, yes, danger) {
    return new Promise((resolve) => {
      const id = "hub-ask-" + (++askSeq);
      const d = document.createElement("dialog");
      d.className = "alert-dialog";
      d.id = id;
      d.setAttribute("role", "alertdialog");
      d.setAttribute("aria-labelledby", id + "-t");
      d.setAttribute("aria-describedby", id + "-d");
      d.innerHTML = `<div>
          <header><h2 id="${id}-t">${esc(label)}</h2><p id="${id}-d">${esc(text)}</p></header>
          <footer>
            <button type="button" class="btn" data-variant="outline" data-no>Cancel</button>
            <button type="button" class="btn"${danger ? ' data-variant="destructive"' : ""} data-yes>${esc(yes)}</button>
          </footer>
        </div>`;
      let answer = false;
      const back = document.activeElement;
      d.querySelector("[data-yes]").addEventListener("click", () => { answer = true; d.close(); });
      d.querySelector("[data-no]").addEventListener("click", () => d.close());
      d.addEventListener("close", () => { d.remove(); if (back && back.isConnected && back.focus) back.focus(); resolve(answer); });
      document.body.appendChild(d);
      d.showModal();
      d.querySelector("[data-no]").focus();
    });
  }

  /* Basecoat dropdown-menu (shadcn DropdownMenu). items: HTML of menu rows.
     pin: for a menu inside a table. shadcn's menu (Radix) opens in a portal above the page; Basecoat's popover sits
     inside its parent, where the table's scroll box would clip it and grow a scrollbar. A pinned menu is
     position: fixed and placed under (or, with no room, above) its button each time it opens. A menu too tall
     for either side stays under its button and scrolls inside itself (Radix's available-height rule).
     The table's filter popovers (.popover[data-pin]) are placed the same way. */
  const menuBox = (id, trigger, items, popCls = "w-56", align = "end", pin = false) => `<div class="dropdown-menu" id="${id}"${pin ? " data-pin" : ""}>
      ${trigger.replace("<button", `<button id="${id}-trigger" aria-haspopup="menu" aria-controls="${id}-menu" aria-expanded="false"`)}
      <div id="${id}-popover" data-popover aria-hidden="true" data-align="${align}" class="${popCls}${pin ? " fixed" : ""}">
        <div role="menu" id="${id}-menu" aria-labelledby="${id}-trigger">${items}</div>
      </div>
    </div>`;
  // data-table-row-actions.tsx: a ghost 8x8 button with the dots icon and a screen-reader label.
  // Every "h-8" in the tables is the example's 32px for a mouse; "pointer-coarse:h-11" beside it gives a finger 44px.
  const rowMenu = (id, label, items) => menuBox(id,
    `<button type="button" class="btn flex h-8 w-8 p-0 pointer-coarse:h-11 pointer-coarse:w-11 aria-expanded:bg-muted" data-variant="ghost">${lu("ellipsis", "h-4 w-4")}<span class="sr-only">${esc(label)}</span></button>`,
    items, "w-[200px]", "end", true);
  const check = lu("check", "size-4");
  let pinned = null;
  function pinMenu(root) {
    const btn = root.querySelector(":scope > button"), pop = root.querySelector(":scope > [data-popover]");
    if (!btn || !pop) return;
    const scrolled = pop.scrollTop;
    pop.style.maxHeight = "";
    pop.style.overflowY = "";
    const r = btn.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, gap = 4;
    const room = document.documentElement.clientWidth - w - 8;
    const left = Math.max(8, Math.min(pop.dataset.align === "end" ? r.right - w : r.left, room));
    const fitsBelow = r.bottom + gap + h <= window.innerHeight - 8, fitsAbove = r.top - gap - h >= 8;
    const below = fitsBelow || !fitsAbove;
    pop.style.left = left + "px";
    pop.style.right = "auto";
    pop.style.top = (below ? r.bottom : r.top - h - 2 * gap) + "px";   // the popover's own mt-1 is the gap
    if (!fitsBelow && !fitsAbove) {   // too tall for either side: stay below and scroll inside
      pop.style.maxHeight = Math.max(120, window.innerHeight - r.bottom - gap - 8) + "px";
      pop.style.overflowY = "auto";
      pop.scrollTop = scrolled;
    }
    pinned = root;
  }
  // Basecoat sends this event just before it opens any popover.
  document.addEventListener("basecoat:popover", (e) => { const root = e.detail && e.detail.source; if (root && root.matches && root.matches(".dropdown-menu[data-pin], .popover[data-pin]")) pinMenu(root); });
  const repin = () => {
    if (!pinned) return;
    const b = pinned.isConnected && pinned.querySelector(":scope > button");
    if (b && b.getAttribute("aria-expanded") === "true") pinMenu(pinned); else pinned = null;
  };
  // The page (or a table) scrolled: follow the button. Scrolling inside the open menu itself is not a move.
  window.addEventListener("scroll", (e) => { if (pinned && e.target !== document && pinned.contains(e.target)) return; repin(); }, true);
  window.addEventListener("resize", repin);

  /* ---------- Data table: port of the shadcn/ui Tasks example ----------
     cfg = {
       id, rows, columns: [{ key, title, cell(row) -> html, sort(row) -> value | undefined (not sortable),
                             asc, desc (menu words), hide: false (always shown), th, td (classes) }],
       text(row) -> string for the filter input, placeholder,
       facets: [{ key, title, options: [{ value, label, icon }], get(row) -> value, selected: [values] }],
       sort: { key, desc }, size, empty, count(list, all) -> html (left of the pagination), onDraw(list) }
     Sorting, filtering, faceted counts, column hiding and paging work like TanStack Table in the example. */
  const cmp = (a, b) => (typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b), undefined, { numeric: true }));
  function dataTable(root, cfg) {
    const id = cfg.id;
    const cols = cfg.columns;
    const facets = cfg.facets || [];
    const st = { q: "", f: {}, sort: cfg.sort || null, hidden: new Set(cfg.hidden || []), page: 0, size: cfg.size || 10 };
    facets.forEach((fc) => { st.f[fc.key] = new Set((fc.selected || []).map(String)); });
    const passQ = (r) => !st.q || cfg.text(r).toLowerCase().includes(st.q);
    const passF = (r, skip) => facets.every((fc) => fc.key === skip || !st.f[fc.key].size || st.f[fc.key].has(String(fc.get(r))));
    const rowsNow = () => {
      let list = cfg.rows.filter((r) => passQ(r) && passF(r));
      const c = st.sort && cols.find((x) => x.key === st.sort.key);
      if (c && c.sort) { const m = st.sort.desc ? -1 : 1; list = list.slice().sort((a, b) => cmp(c.sort(a), c.sort(b)) * m); }
      return list;
    };
    const filtered = () => !!st.q || facets.some((fc) => st.f[fc.key].size);
    const fid = (fc) => `${id}-f-${fc.key}`;

    // data-table-faceted-filter.tsx: outline sm h-8 border-dashed button; a Popover with a Command inside.
    const facetSel = (fc) => {
      const sel = fc.options.filter((o) => st.f[fc.key].has(String(o.value)));
      if (!sel.length) return "";
      const badge = (t) => `<span class="badge rounded-sm px-1 font-normal" data-variant="secondary">${esc(t)}</span>`;
      return `<span class="mx-2 h-4 w-px shrink-0 bg-border" aria-hidden="true"></span>
        <span class="badge rounded-sm px-1 font-normal lg:hidden" data-variant="secondary">${sel.length}<span class="sr-only"> selected</span></span>
        <span class="hidden space-x-1 lg:flex">${sel.length > 2 ? badge(`${sel.length} selected`) : sel.map((o) => badge(o.label)).join("")}</span>`;
    };
    const optBox = (on) => `<span class="flex h-4 w-4 items-center justify-center rounded-sm border ${on ? "border-primary bg-primary text-primary-foreground" : "border-input [&_svg]:invisible"}" aria-hidden="true">${lu("check", "h-4 w-4")}</span>`;
    const facetHtml = (fc) => `<div class="popover" id="${fid(fc)}" data-pin>
        <button type="button" class="btn h-8 border-dashed pointer-coarse:h-11" data-variant="outline" data-size="sm" id="${fid(fc)}-trigger" aria-expanded="false" aria-controls="${fid(fc)}-pop">
          ${lu("circle-plus", "h-4 w-4")}${esc(fc.title)}<span class="flex items-center" data-facet-sel>${facetSel(fc)}</span>
        </button>
        <div id="${fid(fc)}-pop" data-popover aria-hidden="true" data-align="start" class="fixed w-[220px] min-w-0 p-0">
          <div class="command" id="${fid(fc)}-cmd" aria-label="Filter by ${esc(fc.title)}">
            <header>${lu("search")}<input type="text" id="${fid(fc)}-in" placeholder="${esc(fc.title)}" autocomplete="off" autocorrect="off" spellcheck="false" aria-autocomplete="list" role="combobox" aria-expanded="true" aria-controls="${fid(fc)}-menu" aria-label="Find a ${esc(fc.title.toLowerCase())}" autofocus></header>
            <div role="menu" id="${fid(fc)}-menu" aria-orientation="vertical" data-empty="No results found." aria-label="${esc(fc.title)}">
              <div role="group">
                ${fc.options.map((o, i) => { const on = st.f[fc.key].has(String(o.value)); return `<div role="menuitem" id="${fid(fc)}-o${i}" data-opt="${esc(o.value)}" data-filter="${esc(o.label)}" aria-label="${esc(o.label)}${on ? ", selected" : ""}">
                  ${optBox(on)}${o.icon ? lu(o.icon, "h-4 w-4 text-muted-foreground") : ""}<span>${esc(o.label)}</span>
                  <span class="ml-auto flex h-4 min-w-4 items-center justify-center text-xs tabular-nums" data-count></span>
                </div>`; }).join("")}
              </div>
              <hr role="separator">
              <div role="group">
                <div role="menuitem" id="${fid(fc)}-clear" data-clear data-filter="Clear filters" class="justify-center text-center">Clear filters</div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    // data-table-view-options.tsx: outline sm "View" button, a menu of column checkboxes.
    const viewHtml = () => menuBox(`${id}-view`,
      `<button type="button" class="btn ml-auto hidden h-8 pointer-coarse:h-11 lg:flex" data-variant="outline" data-size="sm">${lu("sliders-horizontal", "h-4 w-4")}View</button>`,
      `<div role="heading">Toggle columns</div><hr role="separator">${cols.filter((c) => c.hide !== false).map((c) => `<div role="menuitemcheckbox" aria-checked="${!st.hidden.has(c.key)}" data-view-col="${c.key}">${esc(c.title)}<span data-indicator>${check}</span></div>`).join("")}`,
      "w-[170px]");

    root.innerHTML = `<div class="space-y-4" id="${id}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-1 flex-wrap items-center gap-2">
            <input class="input h-8 w-[150px] pointer-coarse:h-11 lg:w-[250px]" type="text" id="${id}-q" placeholder="${esc(cfg.placeholder || "Filter…")}" aria-label="${esc(cfg.placeholder || "Filter")}" autocomplete="off">
            ${facets.map(facetHtml).join("")}
            <button type="button" class="btn h-8 px-2 pointer-coarse:h-11 lg:px-3" data-variant="ghost" data-reset-filters hidden>Reset${lu("x", "ml-2 h-4 w-4")}</button>
          </div>
          ${cols.some((c) => c.hide !== false) ? viewHtml() : ""}
        </div>
        <div class="rounded-md border" data-dt-table></div>
        <div data-dt-pages></div>
      </div>`;
    const box = root.querySelector("#" + id);
    const tableEl = box.querySelector("[data-dt-table]");
    const pagesEl = box.querySelector("[data-dt-pages]");
    const resetBtn = box.querySelector("[data-reset-filters]");

    // data-table-column-header.tsx: a ghost sm button with the title and the sort icon, opening Asc / Desc / Hide.
    // Hide is offered only where the View button shows (lg and up), so a hidden column can always be brought back.
    const canView = () => !window.matchMedia || window.matchMedia("(min-width: 1024px)").matches;
    const th = (c) => {
      const on = st.sort && st.sort.key === c.key ? (st.sort.desc ? "desc" : "asc") : "";
      const aria = on ? ` aria-sort="${on === "asc" ? "ascending" : "descending"}"` : "";
      if (!c.sort) return `<th class="${c.th || ""}"${aria}>${c.head || esc(c.title)}</th>`;
      const icon = on === "desc" ? lu("arrow-down", "h-4 w-4") : on === "asc" ? lu("arrow-up", "h-4 w-4") : lu("chevrons-up-down", "h-4 w-4");
      const said = on === "asc" ? `, sorted ${c.asc || "ascending"}` : on === "desc" ? `, sorted ${c.desc || "descending"}` : "";
      return `<th class="${c.th || ""}"${aria}><div class="flex items-center space-x-2" data-col="${c.key}">${menuBox(`${id}-h-${c.key}`,
        `<button type="button" class="btn -ml-3 h-8 whitespace-nowrap pointer-coarse:h-11 aria-expanded:bg-accent" data-variant="ghost" data-size="sm"><span>${esc(c.title)}</span><span class="sr-only">${esc(said)}. Sort or hide this column</span>${icon}</button>`,
        `<div role="menuitem" data-sort="asc">${lu("arrow-up", "h-3.5 w-3.5 text-muted-foreground")}${esc(c.asc || "Ascending")}</div>
         <div role="menuitem" data-sort="desc">${lu("arrow-down", "h-3.5 w-3.5 text-muted-foreground")}${esc(c.desc || "Descending")}</div>
         ${c.hide !== false && canView() ? `<hr role="separator"><div role="menuitem" data-hide>${lu("eye-off", "h-3.5 w-3.5 text-muted-foreground")}Hide</div>` : ""}`,
        "w-44", "start", true)}</div></th>`;
    };

    function draw(focusSel) {
      const list = rowsNow();
      const pages = Math.max(1, Math.ceil(list.length / st.size));
      if (st.page >= pages) st.page = pages - 1;
      const vis = cols.filter((c) => !st.hidden.has(c.key));
      const shown = list.slice(st.page * st.size, (st.page + 1) * st.size);
      tableEl.innerHTML = `<div class="table-container"><table class="table">
          ${cfg.caption ? `<caption class="sr-only">${esc(cfg.caption)}</caption>` : ""}
          <thead><tr>${vis.map(th).join("")}</tr></thead>
          <tbody>${shown.length ? shown.map((r) => `<tr>${vis.map((c) => `<td class="${c.td || ""}">${c.cell(r)}</td>`).join("")}</tr>`).join("")
            : `<tr><td colspan="${vis.length}" class="h-24 text-center">${esc(filtered() ? "No results. Press Reset to see everything." : cfg.empty || "No results.")}</td></tr>`}</tbody>
        </table></div>`;
      // data-table-pagination.tsx
      const nav = (what, icon, label, off, cls = "") => `<button type="button" class="btn h-8 w-8 p-0 pointer-coarse:h-11 pointer-coarse:w-11 ${cls}" data-variant="outline" data-page="${what}"${off ? " disabled" : ""}><span class="sr-only">${label}</span>${lu(icon, "h-4 w-4")}</button>`;
      const first = st.page === 0, last = st.page >= pages - 1;
      pagesEl.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-2">
          <div class="flex-1 text-sm whitespace-nowrap text-muted-foreground" aria-live="polite">${cfg.count ? cfg.count(list, cfg.rows) : `${list.length} of ${cfg.rows.length} rows.`}</div>
          <div class="flex items-center space-x-6 lg:space-x-8">
            <div class="hidden items-center space-x-2 sm:flex">
              <label class="text-sm font-medium whitespace-nowrap" for="${id}-size">Rows per page</label>
              <select class="select h-8 w-[70px] pointer-coarse:h-11" id="${id}-size">${[10, 20, 30, 40, 50].map((n) => `<option value="${n}"${n === st.size ? " selected" : ""}>${n}</option>`).join("")}</select>
            </div>
            <div class="flex w-[100px] items-center justify-center text-sm font-medium whitespace-nowrap">Page ${st.page + 1} of ${pages}</div>
            <div class="flex items-center space-x-2">
              ${nav("first", "chevrons-left", "Go to first page", first, "hidden lg:flex")}
              ${nav("prev", "chevron-left", "Go to previous page", first)}
              ${nav("next", "chevron-right", "Go to next page", last)}
              ${nav("last", "chevrons-right", "Go to last page", last, "hidden lg:flex")}
            </div>
          </div>
        </div>`;
      // Faceted counts, as getFacetedUniqueValues: rows that pass the filter text and the OTHER facets.
      facets.forEach((fc) => {
        const n = new Map();
        cfg.rows.forEach((r) => { if (passQ(r) && passF(r, fc.key)) { const v = String(fc.get(r)); n.set(v, (n.get(v) || 0) + 1); } });
        box.querySelectorAll(`#${fid(fc)}-menu [data-opt]`).forEach((o) => { o.querySelector("[data-count]").textContent = n.get(o.dataset.opt) || ""; });
      });
      resetBtn.hidden = !filtered();
      tableEl.querySelectorAll("[data-w]").forEach((el) => { el.style.width = el.dataset.w + "%"; });
      if (cfg.onDraw) cfg.onDraw(list);
      if (focusSel) setTimeout(() => {
        let el = box.querySelector(focusSel);
        if (el && el.disabled) el = box.querySelector("[data-page]:not([disabled])");
        if (el) el.focus();
      }, 0);
    }
    const facetOf = (el) => facets.find((fc) => el.closest("#" + fid(fc)));
    function paintFacet(fc) {
      const pop = box.querySelector("#" + fid(fc));
      pop.querySelector("[data-facet-sel]").innerHTML = facetSel(fc);
      pop.querySelectorAll("[data-opt]").forEach((o) => {
        const on = st.f[fc.key].has(o.dataset.opt);
        o.querySelector("span").outerHTML = optBox(on);
        o.setAttribute("aria-label", o.dataset.filter + (on ? ", selected" : ""));
      });
      const clear = pop.querySelector("[data-clear]");
      clear.setAttribute("aria-disabled", String(!st.f[fc.key].size));
    }
    facets.forEach(paintFacet);

    box.addEventListener("input", (e) => {
      if (e.target.id !== id + "-q") return;
      st.q = e.target.value.trim().toLowerCase();
      st.page = 0;
      draw();
    });
    box.addEventListener("change", (e) => {
      if (e.target.id !== id + "-size") return;
      st.size = +e.target.value || 10;
      st.page = 0;
      draw("#" + id + "-size");
    });
    box.addEventListener("click", (e) => {
      const t = e.target;
      const sortItem = t.closest("[data-sort]"), hideItem = t.closest("[data-hide]");
      if (sortItem || hideItem) {
        const key = t.closest("[data-col]").dataset.col;
        if (sortItem) { st.sort = { key, desc: sortItem.dataset.sort === "desc" }; draw(`#${id}-h-${key}-trigger`); }
        else { st.hidden.add(key); const v = box.querySelector(`[data-view-col="${key}"]`); if (v) v.setAttribute("aria-checked", "false"); draw(`#${id}-view-trigger`); }
        return;
      }
      const viewItem = t.closest("[data-view-col]");
      if (viewItem) {
        // Basecoat has already flipped aria-checked.
        if (viewItem.getAttribute("aria-checked") === "true") st.hidden.delete(viewItem.dataset.viewCol); else st.hidden.add(viewItem.dataset.viewCol);
        draw();
        return;
      }
      const opt = t.closest("[data-opt]"), clear = t.closest("[data-clear]");
      if (opt || clear) {
        const fc = facetOf(t);
        if (clear) { if (clear.getAttribute("aria-disabled") === "true") return; st.f[fc.key].clear(); }
        else if (st.f[fc.key].has(opt.dataset.opt)) st.f[fc.key].delete(opt.dataset.opt);
        else st.f[fc.key].add(opt.dataset.opt);
        st.page = 0;
        paintFacet(fc);
        draw();
        // A row is not focusable, so a mouse or finger pick drops focus to the page and Basecoat's own
        // Escape (a keydown inside the popover) would never fire. Hand focus back to the search box.
        const fin = box.querySelector(`#${fid(fc)}-in`);
        if (clear || !box.querySelector(`#${fid(fc)}`).contains(document.activeElement)) fin.focus({ preventScroll: true });
        return;
      }
      if (t.closest("[data-reset-filters]")) {
        st.q = ""; box.querySelector(`#${id}-q`).value = "";
        facets.forEach((fc) => { st.f[fc.key].clear(); paintFacet(fc); });
        st.page = 0;
        draw();
        box.querySelector(`#${id}-q`).focus();
        return;
      }
      const pg = t.closest("[data-page]");
      if (pg && !pg.disabled) {
        const pages = Math.max(1, Math.ceil(rowsNow().length / st.size));
        st.page = pg.dataset.page === "first" ? 0 : pg.dataset.page === "prev" ? st.page - 1 : pg.dataset.page === "next" ? st.page + 1 : pages - 1;
        st.page = Math.max(0, Math.min(pages - 1, st.page));
        draw(`[data-page="${pg.dataset.page}"]`);
      }
    });
    draw();
    return { draw, state: st };
  }

  /* ---------- Run sheet for one week ----------
     dashboard/page.tsx: the heading row with the actions on the right (team-switcher.tsx's outline button picks
     the week), Tabs, then the card grid. */
  const tw = () => thisWeek().index + 1;
  const weekPicker = (id, on, href, all) => menuBox(id,
    `<button type="button" class="btn w-[250px] justify-between" data-variant="outline" aria-label="Week: ${on ? `Week ${on}, ${esc(WK(on).title)}` : "All weeks"}. Pick a week"><span class="truncate">${on ? `Week ${on}: ${esc(WK(on).title)}` : "All weeks"}</span>${lu("chevrons-up-down", "ml-auto h-4 w-4 shrink-0 opacity-70")}</button>`,
    `<div role="heading">Weeks</div>
     ${all ? `<a role="menuitemradio" aria-checked="${!on}" href="${all}">All weeks<span data-indicator>${check}</span></a>` : ""}
     ${S.weeks.map((w) => `<a role="menuitemradio" aria-checked="${w.n === on}" href="${href(w.n)}"><span class="truncate">Week ${w.n}: ${esc(w.title)}</span>${w.n === tw() && thisWeek().started ? '<span class="sr-only"> (this week)</span><span class="ms-auto text-xs text-muted-foreground" aria-hidden="true">This week</span>' : ""}<span data-indicator>${check}</span></a>`).join("")}`,
    "w-[280px] max-w-[calc(100vw-1rem)]", "end", true);

  /* A step's script. script: [["say", words], ["ask", question, what they'll probably say], ["do", ...], ["note", ...]]:
     lines to say are in quotes and bigger, what to do and the notes are plain. look = what their screens show when they
     have it, stuck = one question to ask, answer = folded. Used here and in teach mode (js/app.js). */
  const SAID = { say: "Say", ask: "Ask", do: "Do", note: "Note" };
  function script(st, big) {
    const md = UI.md, T = big ? "text-xl leading-relaxed" : "text-base leading-relaxed", N = big ? "text-lg leading-relaxed" : "text-sm leading-relaxed";
    const line = ([k, t, x]) => `<li class="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3">
        <span class="${big ? "pt-1" : "pt-0.5"} text-sm text-muted-foreground">${SAID[k] || ""}</span>
        <div class="grid gap-1"><p class="${k === "say" || k === "ask" ? `${T} font-medium` : `${N}${k === "note" ? " text-muted-foreground" : ""}`}">${k === "say" || k === "ask" ? `&ldquo;${md(t)}&rdquo;` : md(t)}</p>
        ${x ? `<p class="${N} text-muted-foreground">You'll get: ${md(x)}</p>` : ""}</div>
      </li>`;
    return `<ol class="grid gap-4">${(st.script || []).map(line).join("")}</ol>
      ${st.look || st.stuck ? `<div class="grid gap-2 rounded-md bg-muted p-4 ${N}">${st.look ? `<p><span class="font-medium">On their screens:</span> ${md(st.look)}</p>` : ""}${st.stuck ? `<p><span class="font-medium">If someone's stuck, ask:</span> &ldquo;${md(st.stuck)}&rdquo;</p>` : ""}</div>` : ""}
      ${st.answer ? `<section class="accordion"><details><summary>Answer${lu("chevron-down")}</summary><section class="grid gap-2">${[].concat(st.answer).map((t) => `<p class="${N}">${md(t)}</p>`).join("")}</section></details></section>` : ""}`;
  }
  // For every week: what to say when it goes off script, and how to run the room (S.leading in js/content.js).
  const room = () => { const R = S.leading; return !R ? "" : `
      <div class="card"><header><h2>When it goes off script</h2><p>Keep this open on your phone.</p></header>
        <section><dl class="grid gap-3 text-sm">${R.lines.map(([w, t]) => `<div class="grid gap-0.5"><dt class="text-muted-foreground">${esc(w)}</dt><dd class="text-base">${UI.md(t)}</dd></div>`).join("")}</dl></section></div>
      ${R.cards.map((c) => `<div class="card"><header><h2>${esc(c.title)}</h2>${c.sub ? `<p>${esc(c.sub)}</p>` : ""}</header><section><ul class="ml-6 grid list-disc gap-1 text-sm">${c.items.map((x) => `<li>${UI.md(x)}</li>`).join("")}</ul></section></div>`).join("")}`; };

  function sheet(u, n) {
    const W = WK(n || tw()) || S.weeks[0];
    const total = W.plan.steps.reduce((s, x) => s + x.min, 0);
    let at = 0;
    const clock = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
    const date = weekDate(W.n - 1);
    // ui/tabs.tsx TabsContent: the panel is a Tab stop and shows shadcn's ring when it has keyboard focus.
    const PANEL = "rounded-md ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
    const tab = (k, label, on) => `<button type="button" role="tab" id="rs-tab-${k}" aria-controls="rs-${k}" aria-selected="${on}" tabindex="${on ? 0 : -1}">${label}</button>`;
    A().render(`
      <div class="hub-sheet space-y-4">
      ${head(`Week ${W.n}: ${esc(W.title)}`, `Your run sheet: the plan, the script, the answer key and the rubric.${date ? ` Week ${W.n} is on ${esc(date)}.` : ""}`,
        `${weekPicker("rs-week", W.n, (k) => `#/hub/week/${k}`)}
         <button type="button" class="btn no-print" data-variant="outline" data-print>${lu("printer")}Print</button>
         <a class="btn no-print" href="#/teach/${W.n}/1">${lu("presentation")}Start teaching</a>`)}
      <div class="tabs space-y-4" id="rs-tabs">
        <nav role="tablist" aria-label="Run sheet" class="no-print max-w-full justify-start overflow-x-auto">
          ${tab("overview", "Overview", true)}${tab("script", "Script", false)}${tab("project", "Project and quiz", false)}${tab("key", "Answer key", false)}
        </nav>
        <div role="tabpanel" id="rs-overview" aria-labelledby="rs-tab-overview" tabindex="0" class="space-y-4 ${PANEL}">
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div class="card md:col-span-2 lg:col-span-4">
              <header><h2>Plan</h2><p>A ${esc(S.session.minutes)}-minute workshop. Teach mode shows the script one step at a time, with the example code ready to run.</p></header>
              <section><div class="table-container" tabindex="0" role="region" aria-label="Plan for Week ${W.n}"><table class="table">
                <caption class="sr-only">Plan for Week ${W.n}</caption>
                <thead><tr><th class="w-[88px]">Starts at</th><th>What happens</th><th class="text-end">Minutes</th></tr></thead>
                <tbody>${W.plan.steps.map((s) => { const start = at; at += s.min; return `<tr>
                  <td class="font-medium tabular-nums">${clock(start)}</td>
                  <td class="min-w-[180px] whitespace-normal">${ph(s.what)}</td>
                  <td class="text-end tabular-nums">${s.min}</td>
                </tr>`; }).join("")}</tbody>
                <tfoot><tr><td colspan="2">Total</td><td class="text-end tabular-nums">${total}</td></tr></tfoot>
              </table></div></section>
            </div>
            <div class="card md:col-span-2 lg:col-span-3 no-print" id="logbox">
              <header><h2>Session log</h2><p>Saved for all leaders. Use it for the FBLA report.</p></header>
              <section>${loading("the log")}</section>
            </div>
          </div>
          <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <div class="card md:col-span-1 lg:col-span-4">
              <header><h2>What students learn</h2><p>${ph(W.learn)}</p></header>
              <section class="space-y-4 text-sm">
                <div class="space-y-2"><h3 class="text-sm font-medium">Students will be able to say</h3><ul class="ml-6 list-disc">${W.skills.map((k) => `<li>${esc(S.skills[k].can)}</li>`).join("")}</ul></div>
                <p class="text-muted-foreground">Standards: ${W.standards.map(esc).join("; ")} (2026 CSTA PK-12 Computer Science Standards).</p>
              </section>
            </div>
            <div class="card md:col-span-1 lg:col-span-3">
              <header><h2>Before class</h2><p>Bring these, and get the room ready.</p></header>
              <section class="space-y-4 text-sm">
                <ul class="ml-6 list-disc">${W.plan.materials.map((m) => `<li>${ph(m)}</li>`).join("")}</ul>
                <ol class="ml-6 list-decimal">
                  <li>Write the class code on the board. It's on the <a href="#/hub/class">Class</a> page.</li>
                  <li>Open Teach mode on the projector.</li>
                  <li>Run through the project yourself once.</li>
                </ol>
              </section>
            </div>
          </div>
        </div>
        <div role="tabpanel" id="rs-script" aria-labelledby="rs-tab-script" tabindex="0" class="${PANEL}" hidden>
          <div class="grid items-start gap-4 lg:grid-cols-7">
            <div class="card lg:col-span-4">
              <header><h2>Step-by-step script</h2><p>The lines in quotes are yours to say. Say them your own way, and stop as soon as you've asked a question. Teach mode shows one step at a time.</p></header>
              <section><ol class="grid gap-8">${W.walkthrough.map((x, i) => `<li class="grid gap-3">
                  <div><h3 class="text-base font-semibold">${i + 1}. ${esc(x.title)}</h3>${x.min ? `<p class="text-sm text-muted-foreground">About ${x.min} minute${x.min === 1 ? "" : "s"}</p>` : ""}</div>
                  ${script(x, false)}
                </li>`).join("")}</ol></section>
            </div>
            <div class="grid gap-4 lg:col-span-3">${room()}</div>
          </div>
        </div>
        <div role="tabpanel" id="rs-project" aria-labelledby="rs-tab-project" tabindex="0" class="${PANEL}" hidden>
          <div class="grid gap-4 lg:grid-cols-2">
            <div class="card">
              <header><h2>Project: ${esc(W.task.title)}</h2><p>Students turn this in on the Project task. You grade it on the Grade page.</p></header>
              <section class="space-y-4 text-sm">
                <p>${ph(W.task.prompt)}</p>
                <div class="space-y-2"><h3 class="text-sm font-medium">Rubric, 1 point each</h3><ol class="ml-6 list-decimal">${W.task.rubric.map((r) => `<li>${esc(r)}</li>`).join("")}</ol></div>
              </section>
              <footer><a class="btn" data-variant="outline" href="#/hub/grade/week/${W.n}">See Week ${W.n} projects</a></footer>
            </div>
            <div class="card">
              <header><h2>Quiz answers</h2><p>The right answer is in bold.</p></header>
              <section><ol class="ml-6 list-decimal space-y-3 text-sm">${W.quiz.map((q) => `<li>${esc(q.q)}${q.code ? Drills.py(q.code) : "<br>"}<strong class="font-semibold">${esc(q.options[q.answer])}</strong></li>`).join("")}</ol></section>
            </div>
          </div>
        </div>
        <div role="tabpanel" id="rs-key" aria-labelledby="rs-tab-key" tabindex="0" class="${PANEL}" hidden>
          <div id="key">${loading("the answer key")}</div>
        </div>
      </div>
      <section class="accordion no-print max-w-2xl">
        <details>
          <summary>Where our curriculum comes from${UI.lucide("chevron-down")}</summary>
          <section><ul class="ml-6 list-disc text-muted-foreground">${S.sources.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>
        </details>
      </section>
      </div>`, "Run sheets");
    const mine = location.hash;
    let mountKey = () => {};
    // Basecoat's tabs script shows a panel by taking its hidden attribute off.
    new MutationObserver(() => mountKey()).observe($("#rs-key"), { attributes: true, attributeFilter: ["hidden"] });
    $("[data-print]").addEventListener("click", () => {
      // Print every tab, not only the open one.
      const panels = [...$$("#rs-tabs [role=tabpanel]")], was = panels.map((p) => p.hidden);
      const rows = [...$$("#rs-tabs details")], open = rows.map((d) => d.open);   // closed rows would print empty
      panels.forEach((p) => { p.hidden = false; });
      rows.forEach((d) => { d.open = true; });
      mountKey();
      document.body.classList.add("print-only-this"); window.print(); document.body.classList.remove("print-only-this");
      panels.forEach((p, i) => { p.hidden = was[i]; });
      rows.forEach((d, i) => { d.open = open[i]; });
    });

    Auth.api("GET", "/api/class/answers").then((k) => {
      if (location.hash !== mine) return;
      const key = (k.weeks || {})[W.n];
      if (!key) { $("#key").innerHTML = k.locked ? empty("The answer key is locked on this copy of the site.", "It opens when the server has its ANSWER_KEY setting.") : empty("No answer key for this week.", "This week has no code to check."); return; }
      const CS = key.case;
      $("#key").innerHTML = `<div class="space-y-4">
          ${note("info", "Only leaders can see this.", "<p>Keep it off the projector.</p>")}
          <div class="card"><header><h2>Watch for</h2><p>Where students usually get stuck.</p></header>
            <section><ul class="ml-6 grid list-disc gap-1 text-sm">${key.watch.map((x) => `<li>${UI.md(x)}</li>`).join("")}</ul></section></div>
          <div class="card"><header><h2>Practice problems</h2><p>Open one to see one way to do it. Any code that gets every row right counts.</p></header>
            <section class="accordion">${key.lab.map((c, i) => `<details><summary>${i + 1}. ${esc(c.title)}${lu("chevron-down")}</summary>
              <section>${c.wins ? `<p class="mb-3">These get past it: ${c.wins.map((w) => UI.code(w)).join(", ")}</p>` : c.run ? `<p class="mb-3">Run it to see what it prints.</p>` : ""}${c.code ? `<div data-key-code="${i}"></div>` : ""}</section></details>`).join("")}</section></div>
          ${CS ? `<div class="card"><header><h2>The case: ${esc(CS.title)}</h2><p>The answers. Open one to see how to get there.</p></header>
            <section class="accordion">${CS.answers.map((q, i) => `<details><summary><span class="grid gap-1"><span>${i + 1}. ${UI.md(q.q)}</span><span class="font-mono font-semibold">${esc(q.a)}</span></span>${lu("chevron-down")}</summary>
              <section>${/^\s*print\((["']).*\1\)\s*$/.test(q.code || "") ? "<p>They can read it off the evidence.</p>" : q.code ? `<div data-key-code="c${i}"></div>` : ""}</section></details>`).join("")}</section></div>` : ""}
          <div class="card"><header><h2>Project: ${esc(W.task.title)}</h2><p>One way to do it.</p></header><section><div data-key-code="p"></div></section></div>
        </div>`;
      // CodeMirror measures its lines when it is made, so make the editors once the tab is on screen and the row is open.
      mountKey = () => {
        const panel = $("#rs-key");
        if (!panel || panel.hidden) return;
        $$("[data-key-code]").forEach((el) => {
          const row = el.closest("details");
          if (el.dataset.done || (row && !row.open)) return;
          el.dataset.done = "1";
          const i = el.dataset.keyCode;
          const inCase = i[0] === "c", code = i === "p" ? key.project : inCase ? key.case.answers[+i.slice(1)].code : key.lab[+i].code;
          PyRun.editor(el, { code, readOnly: true, file: i === "p" ? "project.py" : inCase ? "case.py" : `problem${+i + 1}.py`, files: inCase && window.Practice ? Practice.moduleOf(W.n) : undefined, maxRows: 30, minRows: 2, main: false });
        });
      };
      $$("#key details").forEach((d) => d.addEventListener("toggle", mountKey));
      mountKey();
    }).catch(() => { if (location.hash === mine) $("#key").innerHTML = empty("The answer key didn't load.", "Refresh the page to try again."); });

    load().then((d) => { if (location.hash === mine) logBox(W, d); }).catch((e) => { if (location.hash === mine) $("#logbox section").innerHTML = fail(e); });
  }
  function logBox(W, d, saved) {
    const L = d.log[W.n] || {};
    const items = Object.values(d.log).reduce((s, x) => s + (+x.items || 0), 0);
    const num = (v) => esc(v === 0 ? "0" : v || "");
    const box = $("#logbox");
    if (!box) return;
    box.innerHTML = `
      <header><h2>Session log</h2><p>Saved for all leaders. Use it for the FBLA report.</p></header>
      <section class="space-y-4">
        <form id="log" class="grid gap-4" novalidate>
          <div class="grid gap-4 sm:grid-cols-2">
            <div class="grid gap-2"><label class="label" for="log-kids">Students at Week ${W.n}</label><input class="input" id="log-kids" name="kids" type="number" min="0" max="500" inputmode="numeric" value="${num(L.kids)}"></div>
            <div class="grid gap-2"><label class="label" for="log-items">Canned goods collected</label><input class="input" id="log-items" name="items" type="number" min="0" max="5000" inputmode="numeric" value="${num(L.items)}"></div>
          </div>
          <div class="grid gap-2"><label class="label" for="log-notes">Notes</label><textarea class="textarea" id="log-notes" name="notes" rows="3" maxlength="500">${esc(L.notes || "")}</textarea></div>
          <div class="hub-log-msg empty:hidden" role="status">${saved ? note("success", "Saved.") : ""}</div>
          <div><button type="submit" class="btn" data-variant="outline">Save log</button></div>
        </form>
        <p class="text-sm text-muted-foreground"><strong class="font-semibold text-foreground">${items}</strong> canned goods logged so far, all weeks together, for ${ph(S.foodBank)}. ${plural((L.here || []).length, "student")} marked here for Week ${W.n} on the <a href="#/hub/class/week/${W.n}">Class page</a>.</p>
      </section>`;
    $("#log").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target, btn = f.querySelector("button[type=submit]");
      btn.disabled = true;
      btn.innerHTML = `${lu("loader-circle", "animate-spin")}Saving…`;
      try {
        const r = await post("/api/class/log", { week: W.n, kids: val(f, "kids"), items: val(f, "items"), notes: val(f, "notes") });
        logBox(W, Object.assign(d, { log: r.log }), true);
        const b = $("#log button[type=submit]"); if (b) b.focus();
      } catch (ex) { btn.disabled = false; btn.textContent = "Save log"; f.querySelector(".hub-log-msg").innerHTML = fail(ex); }
    });
  }

  /* ---------- Grading queue: the Tasks example ---------- */
  async function grade(u, filter) {
    const wk = parseInt(filter, 10) || 0;
    A().render(`<div class="space-y-8">
      <div id="gh">${head("Grade projects", "Every project students turn in lands here.")}</div>
      <div id="q">${loading("projects")}</div></div>`, "Grade projects");
    const mine = location.hash;
    let d;
    try { d = await load(); } catch (e) { if (location.hash === mine) $("#q").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const rows = [];
    d.students.forEach((k) => Object.keys(k.subs || {}).forEach((n) => { if (WK(+n)) rows.push({ k, n: +n, sub: k.subs[n] }); }));
    const rank = { submitted: 0, returned: 1, graded: 2 };
    // Default order: waiting first (oldest at the top), then sent back, then graded (newest first).
    rows.sort((a, b) => (rank[a.sub.status] - rank[b.sub.status]) || (a.sub.status === "submitted" ? new Date(a.sub.at) - new Date(b.sub.at) : new Date(b.sub.at) - new Date(a.sub.at)));
    const waiting = rows.filter((r) => r.sub.status === "submitted");
    const next = (wk && waiting.find((r) => r.n === wk)) || waiting[0];
    $("#gh").innerHTML = head("Grade projects",
      waiting.length ? `${plural(waiting.length, "project")} waiting for a grade. The oldest is at the top.` : "Nothing is waiting for a grade. You're all caught up.",
      `<a class="btn" data-variant="outline" href="/api/class/grades.csv" download="grades.csv">${lu("download")}Download grades (CSV)</a>
       ${next ? `<a class="btn" href="#/hub/grade/${enc(next.k.name)}/${next.n}">Grade next: ${esc(next.k.name)}, Week ${next.n}</a>` : ""}`);
    if (!rows.length) {
      $("#q").innerHTML = empty("Nothing turned in yet.", "Students press Turn in on each week's Project task. Their work shows up here.");
      return;
    }
    const gradeHref = (r) => `#/hub/grade/${enc(r.k.name)}/${r.n}`;
    dataTable($("#q"), {
      id: "queue",
      caption: "Projects turned in",
      rows,
      placeholder: "Filter projects…",
      text: (r) => `${r.k.name} ${r.k.grade} Week ${r.n} ${WK(r.n).task.title}`,
      facets: [
        { key: "week", title: "Week", options: S.weeks.map((w) => ({ value: w.n, label: `Week ${w.n}` })), get: (r) => r.n, selected: wk ? [wk] : [] },
        { key: "status", title: "Status", options: STATUS.filter((x) => x.value !== "none"), get: (r) => subKey(r.sub) }
      ],
      columns: [
        { key: "week", title: "Week", sort: (r) => r.n, asc: "Week 1 first", desc: "Week 6 first", hide: false, cell: (r) => `<div class="w-[64px]">Week ${r.n}</div>` },
        { key: "student", title: "Student", sort: (r) => r.k.name.toLowerCase(), asc: "A to Z", desc: "Z to A", hide: false,
          cell: (r) => `<div class="flex items-center space-x-2"><a class="max-w-[220px] truncate font-medium underline-offset-4 hover:underline" href="${gradeHref(r)}">${esc(r.k.name)}<span class="sr-only">, Week ${r.n} project. ${r.sub.status === "submitted" ? "Grade it" : "Open it"}</span></a><span class="text-muted-foreground">${esc(r.k.grade || "")}</span></div>` },
        { key: "project", title: "Project", sort: (r) => WK(r.n).task.title, asc: "A to Z", desc: "Z to A", cell: (r) => `<span class="max-w-[260px] truncate">${esc(WK(r.n).task.title)}</span>` },
        { key: "at", title: "Turned in", sort: (r) => new Date(r.sub.at).getTime() || 0, asc: "Oldest first", desc: "Newest first",
          cell: (r) => `${ago(r.sub.at)}${r.sub.tries > 1 ? `<span class="text-muted-foreground">, try ${r.sub.tries}</span>` : ""}` },
        { key: "checks", title: "Auto checks", sort: (r) => r.sub.auto ? r.sub.auto.pass / (r.sub.auto.total || 1) : -1, asc: "Fewest passed first", desc: "Most passed first",
          cell: (r) => r.sub.auto ? `${r.sub.auto.pass} of ${r.sub.auto.total} passed` : '<span class="text-muted-foreground">Not run</span>' },
        { key: "status", title: "Status", sort: (r) => rank[r.sub.status], asc: "Needs grading first", desc: "Graded first", cell: (r) => subChip(r.sub) },
        { key: "actions", title: "Actions", head: '<span class="sr-only">Actions</span>', hide: false, td: "w-[52px]",
          cell: (r) => rowMenu(`queue-m-${rows.indexOf(r)}`, `More for ${r.k.name}, Week ${r.n}`,
            `<a role="menuitem" href="${gradeHref(r)}">${r.sub.status === "submitted" ? "Grade this project" : "Open this project"}</a>
             <a role="menuitem" href="#/hub/kid/${enc(r.k.name)}">See ${esc(r.k.name)}'s progress</a>
             <hr role="separator">
             <a role="menuitem" href="#/hub/class/week/${r.n}">Week ${r.n} attendance</a>`) }
      ],
      count: (list, all) => list.length === all.length ? `${plural(all.length, "project")} turned in.` : `Showing ${list.length} of ${plural(all.length, "project")}.`,
      empty: "No projects."
    });
  }

  /* ---------- Grade one project: Cards ---------- */
  async function gradeOne(u, name, n) {
    const W = WK(n);
    if (!W) return A().go("#/hub/grade");
    A().render(`<div class="space-y-6">
      ${crumbs([["#/hub/grade", "Grade projects"], ["", `${name}, Week ${n}`]])}
      <div id="g">${loading("the project")}</div></div>`, "Grade");
    const mine = location.hash;
    let d, key = null;
    try { [d, key] = await Promise.all([load(), Auth.api("GET", "/api/class/answers").catch(() => null)]); } catch (e) { if (location.hash === mine) $("#g").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const k = d.students.find((x) => x.name.toLowerCase() === name.toLowerCase());
    const sub = k && (k.subs || {})[n];
    if (!sub) { $("#g").innerHTML = empty(`${esc(name)} hasn't turned in the Week ${n} project.`, "It shows up here once they press Turn in.", '<a class="btn" data-variant="outline" href="#/hub/grade">Back to all projects</a>'); return; }
    const T = W.task;
    const queue = [];
    d.students.forEach((x) => Object.keys(x.subs || {}).forEach((m) => { if (WK(+m) && x.subs[m].status === "submitted" && !(x.name === k.name && +m === n)) queue.push([x.name, +m, x.subs[m].at]); }));
    queue.sort((a, b) => new Date(a[2]) - new Date(b[2]));
    const sol = key && key.weeks && key.weeks[n] ? key.weeks[n].project : "";
    const nx0 = queue[0];
    const nextHref = (x) => `#/hub/grade/${enc(x[0])}/${x[1]}`;
    $("#g").innerHTML = `<div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          ${avatar(k.name, "lg")}
          <div class="space-y-1">
            <h1 class="page-title">${esc(k.name)}: ${esc(T.title)}</h1>
            <p class="text-muted-foreground">${esc(k.name)}${k.grade ? `, in ${esc(k.grade)},` : ""} turned in this Week ${n} project ${ago(sub.at)}${sub.tries > 1 ? ` on try ${sub.tries}` : ""}.</p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-4">
          <p class="text-sm" id="gst">${subChip(sub)}</p>
          ${nx0 ? `<a class="btn" data-variant="outline" href="${nextHref(nx0)}">Skip to ${esc(nx0[0])}, Week ${nx0[1]}${lu("arrow-right")}</a>` : ""}
        </div>
      </div>
      <div class="grid items-start gap-4 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div class="min-w-0 space-y-4">
          <div class="card">
            <header><h2>Code</h2><p>${esc(k.name)}'s program, read only. Press Run to try it.</p></header>
            <section><div id="code"></div></section>
            <footer class="flex flex-wrap items-center gap-x-4 gap-y-2">
              <button type="button" class="btn" data-variant="outline" data-check>${lu("list-checks")}Run the automatic checks</button>
              ${sub.auto ? `<p class="text-sm text-muted-foreground">When turned in, ${sub.auto.pass} of ${sub.auto.total} passed.</p>` : ""}
            </footer>
            <section class="has-[ul:empty]:hidden" aria-live="polite"><ul class="hub-checks grid gap-2 text-sm empty:hidden"></ul></section>
          </div>
          <div class="card">
            <header><h2 class="flex items-center gap-3">${avatar(k.name, "sm")}<span>${esc(k.name)}'s note</span></h2><p>What ${esc(k.name)} wrote when turning it in.</p></header>
            <section><p class="text-sm">${sub.note ? esc(sub.note) : '<span class="text-muted-foreground">No note this time.</span>'}</p></section>
          </div>
          ${sol ? `<div class="card">
            <header><h2>Answer key</h2><p>One way to solve it. Only leaders can see this.</p></header>
            <section><section class="accordion"><details id="sol"><summary>See the answer key${lu("chevron-down")}</summary><section><div id="sol-code"></div></section></details></section></section>
          </div>` : ""}
        </div>
        <form id="gf" class="card lg:sticky lg:top-6" aria-labelledby="gf-h" novalidate>
          <header>
            <h2 id="gf-h">Rubric</h2>
            <p>Tick each one the project earns. 1 point each.</p>
            <p class="card-action text-sm font-medium tabular-nums" aria-live="polite">Score: <span id="sc">0</span> of ${T.rubric.length}</p>
          </header>
          <section class="grid gap-6">
            <div role="group" class="grid gap-4" aria-labelledby="gf-h">${T.rubric.map((r, i) => `<div class="field" role="group" data-orientation="horizontal">
                <input type="checkbox" class="input" id="gf-m${i}" name="m${i}"${sub.marks && sub.marks[i] ? " checked" : ""}>
                <label class="label font-normal leading-snug" for="gf-m${i}">${i + 1}. ${esc(r)}</label>
              </div>`).join("")}</div>
            <div class="grid gap-2">
              <label class="label" for="gf-comment">Feedback for the student</label>
              <textarea class="textarea" id="gf-comment" name="comment" rows="4" maxlength="600" aria-describedby="gf-comment-help gf-comment-err">${esc(sub.comment || "")}</textarea>
              <p id="gf-comment-help" class="text-sm text-muted-foreground">One thing they did well, and one thing to try next.</p>
              <p id="gf-comment-err" class="text-sm font-medium text-destructive" hidden></p>
            </div>
            ${sub.prev ? `<p class="text-sm text-muted-foreground"><strong class="font-medium text-foreground">Earlier grade:</strong> ${sub.prev.score} of ${sub.prev.max}.${sub.prev.comment ? ` Your feedback then: "${esc(sub.prev.comment)}"` : ""}</p>` : ""}
            <div class="hub-form-msg empty:hidden" role="alert"></div>
          </section>
          <footer class="flex flex-wrap gap-2">
            <button type="submit" class="btn" value="graded" data-status="graded">Save grade</button>
            <button type="submit" class="btn" data-variant="outline" value="returned" data-status="returned">Send back to fix</button>
          </footer>
          <section class="hub-saved grid gap-4 empty:hidden" role="status"></section>
        </form>
      </div></div>`;
    const ed = PyRun.editor($("#code"), { code: sub.code, readOnly: true, file: `${k.name}.py`, maxRows: 34, main: false });
    const sd = $("#sol");
    if (sd) sd.addEventListener("toggle", () => {
      if (!sd.open || sd.dataset.done) return;
      sd.dataset.done = "1";
      PyRun.editor($("#sol-code"), { code: sol, readOnly: true, file: "answer.py", maxRows: 30, main: false });
    });
    const list = $(".hub-checks");
    const checkBtn = $("[data-check]");
    checkBtn.addEventListener("click", async () => {
      checkBtn.disabled = true;
      list.innerHTML = `<li class="flex items-center gap-2 text-muted-foreground">${lu("loader-circle", "animate-spin")}<span>Checking…</span></li>`;
      try {
        const res = await PyRun.check(ed.get(), T.checks);
        list.innerHTML = res.map((r) => `<li class="flex items-start gap-2">${r.ok ? lu("circle-check", "mt-0.5 size-4 shrink-0 text-success") : lu("circle-x", "mt-0.5 size-4 shrink-0 text-muted-foreground")}<span><span class="sr-only">${r.ok ? "Passed: " : "Not yet: "}</span>${esc(r.say)}</span></li>`).join("");
      } catch (e) { list.innerHTML = `<li>${fail(e)}</li>`; }
      checkBtn.disabled = false;
    });
    const f = $("#gf"), marks = () => T.rubric.map((_, i) => !!field(f, "m" + i).checked);
    const tally = () => { $("#sc").textContent = marks().filter(Boolean).length; };
    f.addEventListener("change", tally);
    tally();
    let picked = "graded";
    f.querySelectorAll("[data-status]").forEach((b) => b.addEventListener("click", () => { picked = b.dataset.status; }));
    const comment = field(f, "comment"), err = $("#gf-comment-err");
    comment.addEventListener("input", () => { if (comment.getAttribute("aria-invalid")) { comment.removeAttribute("aria-invalid"); err.hidden = true; } });
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = (e.submitter && (e.submitter.value === "graded" || e.submitter.value === "returned") && e.submitter.value) || picked || "graded";
      picked = "graded";
      const msg = f.querySelector(".hub-form-msg"), ok = f.querySelector(".hub-saved");
      msg.innerHTML = ""; ok.innerHTML = "";
      comment.removeAttribute("aria-invalid"); err.hidden = true;
      if (status === "returned" && val(f, "comment").trim().length < 5) {
        err.textContent = "Tell the student what to fix before you send it back.";
        err.hidden = false;
        comment.setAttribute("aria-invalid", "true");
        comment.focus();
        return;
      }
      const btn = f.querySelector(`[data-status="${status}"]`), was = btn.innerHTML;
      f.querySelectorAll("[data-status]").forEach((b) => { b.disabled = true; });
      btn.innerHTML = `${lu("loader-circle", "animate-spin")}Saving…`;
      try {
        await post("/api/class/grade", { name: k.name, week: n, marks: marks(), comment: val(f, "comment").trim(), status });
        const nx = queue[0];
        // freeCodeCamp's "Submit and continue": after a save, the next student is one button away and takes focus.
        ok.innerHTML = `${note("success", status === "returned" ? "Sent back to the student." : "Grade saved.", `<p>${status === "returned" ? `${esc(k.name)} will see your feedback and can turn it in again.` : `${esc(k.name)} can see the score and your feedback now.`}</p>`)}
          ${nx ? `<a class="btn hub-next w-full" href="${nextHref(nx)}">Next student: ${esc(nx[0])}, Week ${nx[1]}${lu("arrow-right")}</a>` : `<a class="btn hub-next w-full" data-variant="outline" href="#/hub/grade">That was the last one. Back to all projects</a>`}`;
        $("#gst").innerHTML = subChip({ status, score: marks().filter(Boolean).length, max: T.rubric.length });
        // One filled button: once saved, Save grade steps back to outline and the next step is the filled one
        // (task() in js/app.js does the same with Turn in again).
        if (nx) f.querySelector('[data-status="graded"]').setAttribute("data-variant", "outline");
        const go = ok.querySelector(".hub-next");
        if (go) go.focus();
      } catch (ex) { msg.innerHTML = fail(ex); }
      btn.innerHTML = was;
      f.querySelectorAll("[data-status]").forEach((b) => { b.disabled = false; });
    });
  }

  // A student's first-try score in the Week 5 practice inbox, or null if they have not sorted it yet.
  const inboxWeek = (S.weeks.find((w) => w.activity && w.activity.pre === "realfake") || {}).n;
  const inboxOf = (k) => { const a = ((k.progress || {})[inboxWeek] || {}).actData; return a && a.inbox && a.inbox.total ? a.inbox : null; };

  /* Where a student is: the first week they haven't finished, its next task, how many tasks they've done,
     and when they were last active (the newest drill answer or project turned in, else when they signed up). */
  function whereIs(k) {
    const { prog, stepDone, punched, STEPS, tabName } = A();
    const done = S.weeks.reduce((t, w) => t + STEPS.filter(([key]) => stepDone(prog(k, w.n), key)).length, 0);
    const all = S.weeks.length * STEPS.length;
    const w = S.weeks.find((x) => !punched(k, x.n));
    const next = w ? STEPS.find(([key]) => !stepDone(prog(k, w.n), key)) : null;
    const subs = Object.keys(k.subs || {}).map((m) => Object.assign({ n: +m }, k.subs[m]));
    const last = subs.slice().sort((a, b) => new Date(b.at) - new Date(a.at))[0] || null;
    const pick = subs.find((s) => s.status === "submitted") || subs.find((s) => s.status === "returned") || last;
    const times = [...Object.values(k.skills || {}).map((s) => +s.last || 0), ...subs.map((s) => new Date(s.at).getTime() || 0)];
    const seen = Math.max(0, ...times);
    return { done, all, week: w ? w.n : 0, next: next ? tabName(w, next[0]) : "", last, pick, started: done > 0 || subs.length > 0, seen, joined: k.createdAt };
  }
  /* Per week: how many of the 5 tasks are done (an icon and a word), and a Grade link when the project waits. */
  function weekCell(k, w) {
    const { prog, stepDone, STEPS } = A();
    const got = STEPS.filter(([key]) => stepDone(prog(k, w.n), key)).length;
    const sub = (k.subs || {})[w.n];
    const [ic, word] = got === STEPS.length ? ["circle-check", "Done"] : got ? ["circle-dot", `${got} of ${STEPS.length}`] : ["circle", "Not started"];
    const flag = sub && sub.status === "submitted" ? `<a class="ml-3 inline-flex items-center font-medium text-primary underline-offset-4 hover:underline" href="#/hub/grade/${enc(k.name)}/${w.n}">Grade<span class="sr-only"> ${esc(k.name)}'s Week ${w.n} project</span></a>` : "";
    return { html: `<div class="flex items-center"><span class="inline-flex items-center whitespace-nowrap">${lu(ic, "mr-2 h-4 w-4 shrink-0 text-muted-foreground")}<span>${word}</span></span>${flag}</div>`, v: got * 10 + (flag ? 5 : 0) };
  }

  /* ---------- Class ---------- */
  // forms/components/sidebar-nav.tsx, laid out in a row: ghost links, the current one bg-muted.
  const classNav = (on, kids, signups) => `<nav class="flex flex-wrap gap-2" aria-label="Class pages">
      ${[["#/hub/class", "Students", "kids", kids], ["#/hub/signups", "Parent sign-ups", "signups", signups]].map(([href, text, k, n]) => `<a class="btn justify-start ${on === k ? "bg-muted hover:bg-muted" : "hover:bg-transparent hover:underline"}" data-variant="ghost" href="${href}"${on === k ? ' aria-current="page"' : ""}>${text}${n === "" || n == null ? "" : `<span class="text-muted-foreground tabular-nums">${n}</span>`}</a>`).join("")}
    </nav>`;
  async function klass(u, wkArg) {
    A().render(`<div class="space-y-6">${head("Class", "Everyone signed up for the workshops: who is here, where they are and their project grades.")}<div id="c">${loading("the class")}</div></div>`, "Class");
    const mine = location.hash;
    let d;
    try { d = await load(); } catch (e) { if (location.hash === mine) $("#c").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const n = parseInt(wkArg, 10) || tw();
    const kids = d.students.slice().sort(byName);
    const present = new Set(((d.log[n] || {}).here || []));
    const keyOf = (name) => name.trim().toLowerCase().replace(/\s+/g, " ");
    const info = new Map(kids.map((k) => [k.name, whereIs(k)]));
    const projKey = (k) => subKey(info.get(k.name).pick);
    const idx = new Map(kids.map((k, i) => [k.name, i]));
    const codeField = (id, label, help, value, which) => `<div class="grid content-start gap-2">
        <label class="label" for="${id}">${label}</label>
        <div class="input-group">
          <input id="${id}" type="password" readonly autocomplete="off" value="${esc(value)}" aria-describedby="${id}-help">
          <button type="button" class="btn" data-variant="ghost" data-size="xs" data-align="end" aria-controls="${id}" aria-pressed="false" data-show="${id}" aria-label="Show the ${which} code">Show</button>
          <button type="button" class="btn" data-variant="ghost" data-size="xs" data-align="end" data-copy="${id}" aria-label="Copy the ${which} code">${lu("copy")}</button>
        </div>
        <p id="${id}-help" class="text-sm text-muted-foreground">${esc(help)}</p>
        <div><button type="button" class="btn" data-variant="link" data-size="sm" data-new="${which}">Make a new ${which} code</button></div>
      </div>`;
    $("#c").innerHTML = `<div class="space-y-8">
      ${classNav("kids", kids.length, d.signups)}
      <div id="flash" class="empty:hidden" role="status"></div>
      <section class="space-y-4" aria-labelledby="kd">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="space-y-1">
            <h2 id="kd" class="text-xl font-semibold tracking-tight">Attendance and progress</h2>
            <p class="text-sm text-muted-foreground"><strong class="font-semibold text-foreground"><span id="hc">${present.size}</span> of ${kids.length}</strong> marked here for Week ${n}. Tick Here as students arrive.</p>
          </div>
          <div class="flex items-center gap-2">
            <label class="text-sm font-medium" for="att-week">Attendance for</label>
            <select class="select h-8 w-[120px] pointer-coarse:h-11" id="att-week">${S.weeks.map((w) => `<option value="${w.n}"${w.n === n ? " selected" : ""}>Week ${w.n}</option>`).join("")}</select>
          </div>
        </div>
        <div id="roster">${kids.length ? "" : empty("No students yet.", "They make an account at the start of Week 1 with the class code below.")}</div>
      </section>
      ${kids.length ? `
      <section class="space-y-4" aria-labelledby="bw">
        <div class="space-y-1">
          <h2 id="bw" class="text-xl font-semibold tracking-tight">Progress by week</h2>
          <p class="text-sm text-muted-foreground">Each week has 5 tasks: Step by step, Code lab, Drill, Quiz and Project. A Grade link means that week's project is waiting for you. Skills and the Week ${inboxWeek} practice inbox score are on each student's page.</p>
        </div>
        <div id="byweek"></div>
      </section>` : ""}
      <div class="card">
        <header><h2>Sign-up code</h2><p>The code stays hidden so it never shows on the projector. Press Show to see it.</p></header>
        <section class="grid gap-6 md:grid-cols-2">
          ${codeField("cc", "Class code", "Students type it once, when they make their account.", d.classCode, "class")}
        </section>
        <footer><p class="text-sm text-muted-foreground"><strong class="font-medium text-foreground">Leaders:</strong> ${d.leaders.map((l) => esc(l.name) + (l.admin ? " (admin)" : "")).join(", ")}</p></footer>
      </div>
      <p><a class="btn" data-variant="outline" href="/api/class/grades.csv" download="grades.csv">${lu("download")}Download attendance and grades (CSV)</a></p>
      </div>`;
    const flash = (html) => { $("#flash").innerHTML = html; };
    $("#att-week").addEventListener("change", (e) => { refocus = "#att-week"; location.hash = `#/hub/class/week/${e.target.value}`; });
    if (refocus) { const el = $(refocus); refocus = ""; if (el) el.focus(); }
    const weeksOpt = [...S.weeks.map((w) => ({ value: w.n, label: `Week ${w.n}` })), { value: 99, label: "All weeks done", icon: "circle-check" }];
    if (kids.length) {
      dataTable($("#roster"), {
        id: "roster-t",
        caption: `Students, with attendance for Week ${n}`,
        rows: kids,
        placeholder: "Filter students…",
        text: (k) => `${k.name} ${k.grade} ${k.band || ""}`,
        facets: [
          { key: "now", title: "Now on", options: weeksOpt, get: (k) => info.get(k.name).week || 99 },
          { key: "project", title: "Project", options: STATUS, get: (k) => projKey(k) }
        ],
        columns: [
          // The box sits in a 44px label, so the whole cell toggles it on a phone (the box itself stays 16px).
          { key: "here", title: `Here for Week ${n}`, head: `Here<span class="sr-only"> for Week ${n}</span>`, hide: false, th: "w-[60px]",
            cell: (k) => `<label class="-my-2 flex h-11 w-11 cursor-pointer items-center"><input type="checkbox" class="input hub-here-box" data-name="${esc(k.name)}" aria-label="${esc(k.name)} is here for Week ${n}"${present.has(keyOf(k.name)) ? " checked" : ""}></label>` },
          { key: "name", title: "Nickname", sort: (k) => k.name.toLowerCase(), asc: "A to Z", desc: "Z to A", hide: false,
            cell: (k) => `<div class="flex space-x-2"><a class="max-w-[220px] truncate font-medium underline-offset-4 hover:underline" href="#/hub/kid/${enc(k.name)}">${esc(k.name)}</a></div>` },
          { key: "grade", title: "Grade", sort: (k) => k.grade || "", asc: "6th first", desc: "8th first", cell: (k) => esc(k.grade || "") },
          { key: "now", title: "Now on", sort: (k) => info.get(k.name).week || 99, asc: "Week 1 first", desc: "Done first",
            cell: (k) => { const I = info.get(k.name); return I.week ? `Week ${I.week}<span class="text-muted-foreground">, ${esc(I.next)} next</span>` : `<span class="inline-flex items-center">${lu("circle-check", "mr-2 h-4 w-4 shrink-0 text-muted-foreground")}All weeks done</span>`; } },
          { key: "tasks", title: "Tasks done", sort: (k) => info.get(k.name).done, asc: "Fewest first", desc: "Most first",
            cell: (k) => { const I = info.get(k.name), pc = I.all ? Math.round((I.done / I.all) * 100) : 0; return `<div class="flex items-center gap-3"><span class="w-[60px] tabular-nums">${I.done} of ${I.all}</span><div class="progress w-[80px]" role="progressbar" aria-label="${esc(k.name)}: ${I.done} of ${I.all} tasks done" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100"><span data-w="${pc}"></span></div></div>`; } },
          { key: "seen", title: "Last active", sort: (k) => info.get(k.name).seen || 0, asc: "Longest ago first", desc: "Most recent first",
            cell: (k) => { const I = info.get(k.name); return I.seen ? ago(new Date(I.seen).toISOString()) : `<span class="text-muted-foreground">Signed up ${ago(I.joined)}</span>`; } },
          { key: "project", title: "Project", sort: (k) => ({ wait: 0, back: 1, graded: 2, none: 3 })[projKey(k)], asc: "Needs grading first", desc: "Not turned in first",
            cell: (k) => { const I = info.get(k.name); return I.pick ? `<a class="inline-flex items-center gap-1 underline-offset-4 hover:underline" href="#/hub/grade/${enc(k.name)}/${I.pick.n}">${subChip(I.pick)}<span class="text-muted-foreground">Week ${I.pick.n}</span></a>` : subChip(null); } },
          { key: "actions", title: "Actions", head: '<span class="sr-only">Actions</span>', hide: false, td: "w-[52px]",
            cell: (k) => { const I = info.get(k.name); return rowMenu(`roster-m-${idx.get(k.name)}`, `More for ${k.name}`,
              `<a role="menuitem" href="#/hub/kid/${enc(k.name)}">See ${esc(k.name)}'s progress</a>
               ${I.pick ? `<a role="menuitem" href="#/hub/grade/${enc(k.name)}/${I.pick.n}">Open the Week ${I.pick.n} project</a>` : ""}
               <hr role="separator">
               <div role="menuitem" data-reset="${esc(k.name)}">Reset password</div>`); } }
        ],
        count: (list, all) => list.length === all.length ? `${plural(all.length, "student")}.` : `Showing ${list.length} of ${plural(all.length, "student")}.`,
        empty: "No students yet."
      });
      dataTable($("#byweek"), {
        id: "byweek-t",
        caption: "Progress by week",
        rows: kids,
        placeholder: "Filter students…",
        text: (k) => k.name,
        columns: [
          { key: "name", title: "Nickname", sort: (k) => k.name.toLowerCase(), asc: "A to Z", desc: "Z to A", hide: false,
            cell: (k) => `<a class="font-medium underline-offset-4 hover:underline" href="#/hub/kid/${enc(k.name)}">${esc(k.name)}</a>` },
          ...S.weeks.map((w) => ({ key: "w" + w.n, title: `Week ${w.n}`, sort: (k) => weekCell(k, w).v, asc: "Fewest done first", desc: "Most done first", cell: (k) => weekCell(k, w).html }))
        ],
        count: (list, all) => list.length === all.length ? `${plural(all.length, "student")}.` : `Showing ${list.length} of ${plural(all.length, "student")}.`
      });
    }
    // Attendance ticks: one listener on this page (the table redraws its rows on sort, filter and paging).
    const box = $("#c");
    box.addEventListener("change", async (e) => {
      const cb = e.target.closest && e.target.closest(".hub-here-box");
      if (!cb) return;
      const name = cb.dataset.name, here = cb.checked;
      cb.disabled = true;
      try {
        const r = await post("/api/class/attendance", { week: n, name, here });
        if (here) present.add(keyOf(name)); else present.delete(keyOf(name));
        $("#hc").textContent = r.here;
      } catch (err) { cb.checked = !here; flash(fail(err)); }
      cb.disabled = false;
    });
    box.addEventListener("click", async (e) => {
      const b = e.target.closest && e.target.closest("[data-reset]");
      if (!b) return;
      const who = b.dataset.reset;
      if (!(await ask("Reset password?", `Reset the password for ${who}? Their old password will stop working.`, "Reset password"))) return;
      try { const r = await post("/api/class/reset", { name: who }); flash(newPw(who, r.password, "Tell them in person, and have them change it under Account.")); }
      catch (err) { flash(fail(err)); }
    });
    wireCodes(flash);
  }
  // Show / Copy / Make a new code on the sign-up codes card.
  function wireCodes(flash) {
    $$("[data-show]").forEach((b) => b.addEventListener("click", () => {
      const i = $("#" + b.dataset.show), on = i.type === "password";
      i.type = on ? "text" : "password";
      b.textContent = on ? "Hide" : "Show";
      b.setAttribute("aria-pressed", String(on));
    }));
    $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
      const i = $("#" + b.dataset.copy), label = b.getAttribute("aria-label");
      try { await navigator.clipboard.writeText(i.value); b.innerHTML = lu("check"); b.setAttribute("aria-label", "Copied"); }
      catch { flash(note("error", "Couldn't copy.", "<p>Press Show, then select the code and copy it.</p>")); }
      setTimeout(() => { b.innerHTML = lu("copy"); b.setAttribute("aria-label", label); }, 2000);
    }));
    $$("[data-new]").forEach((b) => b.addEventListener("click", async () => {
      const which = b.dataset.new;
      if (!(await ask(which === "leader" ? "Make a new leader code?" : "Make a new class code?",
        which === "leader" ? "The old leader code stops working for new leader sign-ups." : "Students who haven't signed up yet will need the new one.", "Make a new code"))) return;
      try {
        const r = await post("/api/class/codes", { which });
        const set = (id, v) => { const i = $("#" + id); if (i) i.value = v; };
        set("cc", r.classCode);
        if (r.leaderCode) set("lc", r.leaderCode);
        flash(note("success", `New ${which} code made.`, "<p>Press Show in the field to see it.</p>"));
      } catch (err) { flash(fail(err)); }
    }));
  }
  let refocus = "";
  const newPw = (who, pw, how) => note("success", `New password for ${esc(who)}`,
    `<p><code class="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-base text-foreground">${esc(pw)}</code></p><p>${esc(how)}</p>`);

  /* ---------- One student ---------- */
  async function kid(u, name) {
    A().render(`<div class="space-y-6">
      ${crumbs([["#/hub/class", "Class"], ["", name]])}
      <div id="k">${loading("this student")}</div></div>`, name);
    const mine = location.hash;
    let d;
    try { d = await load(); } catch (e) { if (location.hash === mine) $("#k").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const k = d.students.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!k) return A().go("#/hub/class");
    const { skill, level, punches, masteredCount, prog, stepDone, STEPS, tabName, skillsCard } = A();
    // Skills still being practised with under 60% right. A skill the student's own card shows as Learned is not listed.
    const weak = Object.keys(S.skills).filter((key) => { const st = skill(k, key); return !S.skills[key].noDrill && st.status !== "mastered" && st.t >= 3 && st.acc < 0.6; });
    const keyOf = (x) => x.trim().toLowerCase().replace(/\s+/g, " ");
    const I = whereIs(k), L = level(k);
    const yes = (on, word) => `<span class="inline-flex items-center whitespace-nowrap">${lu(on ? "circle-check" : "circle", "mr-2 h-4 w-4 shrink-0 text-muted-foreground")}<span>${word || (on ? "Done" : "Not yet")}</span></span>`;
    const fact = (t, v) => `<div class="space-y-1"><dt class="text-sm text-muted-foreground">${t}</dt><dd class="font-medium">${v}</dd></div>`;
    $("#k").innerHTML = `
      <div class="hub-kid space-y-6">
      <div class="flex items-center gap-4">
        ${avatar(k.name, "lg")}
        <div class="space-y-1">
          <h1 class="page-title">${esc(k.name)}</h1>
          <p class="text-muted-foreground">Last active ${I.seen ? ago(new Date(I.seen).toISOString()) : "not yet"}.</p>
        </div>
      </div>
      <div class="card no-print">
        <header><h2>Where ${esc(k.name)} is</h2><p>Sign-up details and progress so far.</p></header>
        <section><dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${fact("Grade", esc(k.grade || "Not given"))}
          ${fact("Wristband", k.band ? esc(k.band) : "Not given")}
          ${fact("Level", `Level ${L.n}: ${esc(L.name)}`)}
          ${fact("XP", `${L.xp}`)}
          ${fact("Now on", I.week ? `Week ${I.week}, ${esc(I.next)} next` : "Every week done")}
          ${fact("Weeks done", `${punches(k).filter(Boolean).length} of 6`)}
          ${fact("Tasks done", `${I.done} of ${I.all}`)}
          ${fact("Skills learned", `${masteredCount(k)} of ${Object.keys(S.skills).length}`)}
        </dl></section>
      </div>
      ${weak.length ? note("warning", `${esc(k.name)} needs help with ${weak.map((key) => esc(S.skills[key].name)).join(", ")}.`, `<p>${weak.map((key) => `${esc(S.skills[key].name)}: ${Math.round(skill(k, key).acc * 100)}% right`).join(". ")}. Try a quick one-on-one and redo that week's drill together.</p>`, "no-print") : ""}
      <section class="space-y-4 no-print" aria-labelledby="kw">
        <div class="space-y-1"><h2 id="kw" class="text-xl font-semibold tracking-tight">Weeks and projects</h2>
          <p class="text-sm text-muted-foreground">Week ${inboxWeek} practice inbox: ${inboxOf(k) ? `${inboxOf(k).first} of ${inboxOf(k).total} emails right on the first try.` : "not sorted yet."}</p></div>
        <div class="rounded-md border"><div class="table-container"><table class="table">
          <caption class="sr-only">${esc(k.name)}'s weeks</caption>
          <thead><tr><th>Week</th><th>Here</th>${STEPS.map(([key]) => `<th>${esc(tabName(null, key))}</th>`).join("")}<th>Project grade</th></tr></thead>
          <tbody>${S.weeks.map((w) => {
            const p = prog(k, w.n), sub = (k.subs || {})[w.n], hereNow = ((d.log[w.n] || {}).here || []).includes(keyOf(k.name));
            return `<tr><td class="font-medium">Week ${w.n}<span class="text-muted-foreground">: ${esc(w.title)}</span></td>
              <td>${yes(hereNow, hereNow ? "Here" : "Not marked")}</td>
              ${STEPS.map(([key]) => `<td>${yes(stepDone(p, key))}</td>`).join("")}
              <td>${sub ? `<a class="underline-offset-4 hover:underline" href="#/hub/grade/${enc(k.name)}/${w.n}">${subChip(sub)}</a>` : subChip(null)}</td></tr>`;
          }).join("")}</tbody>
        </table></div></div>
      </section>
      <section class="space-y-4 no-print" aria-labelledby="ks">
        <h2 id="ks" class="text-xl font-semibold tracking-tight">Skills</h2>
        <div class="rounded-md border"><div class="table-container"><table class="table">
          <caption class="sr-only">${esc(k.name)}'s skills</caption>
          <thead><tr><th>Skill</th><th>Week</th><th class="text-end">Right</th><th class="text-end">Tries</th><th class="text-end">Accuracy</th><th>Status</th></tr></thead>
          <tbody>${Object.keys(S.skills).map((key) => {
            const st = skill(k, key), nd = S.skills[key].noDrill;
            const status = st.status === "mastered" ? ["circle-check", "Learned"] : st.status === "practicing" ? ["circle-dot", "Practicing"] : ["circle", "Not started"];
            return `<tr><td class="font-medium">${esc(S.skills[key].name)}</td><td>Week ${S.skills[key].week}</td>
              <td class="text-end tabular-nums">${nd ? "None" : st.r}</td><td class="text-end tabular-nums">${nd ? "None" : st.t}</td>
              <td class="text-end tabular-nums">${st.t && !nd ? Math.round(st.acc * 100) + "%" : "None"}</td>
              <td><span class="inline-flex items-center whitespace-nowrap">${lu(status[0], "mr-2 h-4 w-4 shrink-0 text-muted-foreground")}${status[1]}</span></td></tr>`;
          }).join("")}</tbody>
        </table></div></div>
      </section>
      <div class="card hub-print">
        <header class="no-print">
          <h2>Printable skills card</h2>
          <p>A one-page card of the skills ${esc(k.name)} learned, to take home.</p>
          <div class="card-action"><button type="button" class="btn" data-variant="outline" data-size="sm" data-print>${lu("printer")}Print</button></div>
        </header>
        <section><section class="accordion"><details class="hub-print-card"><summary class="no-print">See the card${lu("chevron-down")}</summary><section>${skillsCard(k, esc(k.name))}</section></details></section></section>
      </div>
      <div class="card no-print">
        <header><h2>Account</h2><p>Reset the password if ${esc(k.name)} forgot it. Removing a student deletes all their work.</p></header>
        <section id="flash" class="empty:hidden" role="status"></section>
        <footer class="flex flex-wrap gap-2">
          <button type="button" class="btn" data-variant="outline" data-reset>Reset password</button>
          <button type="button" class="btn" data-variant="destructive" data-remove>Remove this student</button>
        </footer>
      </div>
      </div>`;
    $("[data-print]").addEventListener("click", () => { const c = $(".hub-print-card"), was = c.open; c.open = true; document.body.classList.add("print-kid"); window.print(); document.body.classList.remove("print-kid"); c.open = was; });
    $("[data-reset]").addEventListener("click", async () => {
      if (!(await ask("Reset password?", `Reset the password for ${k.name}? Their old password will stop working.`, "Reset password"))) return;
      try { const r = await post("/api/class/reset", { name: k.name }); $("#flash").innerHTML = newPw(k.name, r.password, "Tell them in person."); } catch (e) { $("#flash").innerHTML = fail(e); }
    });
    $("[data-remove]").addEventListener("click", async () => {
      if (!(await ask(`Remove ${k.name}?`, `Remove ${k.name} and all their work? This can't be undone.`, "Remove student", true))) return;
      try { await post("/api/class/remove", { name: k.name }); A().go("#/hub/class"); } catch (e) { $("#flash").innerHTML = fail(e); }
    });
  }

  /* ---------- Parent sign-ups from the homepage form ---------- */
  async function signups() {
    A().render(`<div class="space-y-6">${head("Parent sign-ups", "Families who filled in the sign-up form on the website. Only leaders can see this.")}<div id="s">${loading("sign-ups")}</div></div>`, "Parent sign-ups");
    const mine = location.hash;
    let d, kids = null;
    try { [d, kids] = await Promise.all([Auth.api("GET", "/api/class/signups"), load().then((x) => x.students.length).catch(() => null)]); } catch (e) { if (location.hash === mine) $("#s").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const rows = d.signups.slice().reverse();
    const total = rows.reduce((s, r) => s + (+r.qty || 1), 0);
    $("#s").innerHTML = `<div class="space-y-6">${classNav("signups", kids == null ? "" : kids, rows.length)}<div id="flash" class="empty:hidden" role="status"></div>` + (rows.length ? `
      <p class="text-sm text-muted-foreground"><strong class="font-semibold text-foreground">${rows.length} famil${rows.length === 1 ? "y" : "ies"}</strong> signed up <strong class="font-semibold text-foreground">${plural(total, "student")}</strong>. Use these emails only to contact families about the workshops.</p>
      <div id="sgrid"></div>` : empty("No sign-ups yet.", "They appear here when a parent fills in the form on the Sign up page.")) + "</div>";
    if (!rows.length) return;
    const grades = [...new Set(rows.map((r) => String(r.grade || "")).filter(Boolean))].sort();
    dataTable($("#sgrid"), {
      id: "signups-t",
      caption: "Parent sign-ups",
      rows,
      placeholder: "Filter families…",
      text: (r) => `${r.parent} ${r.kid} ${r.email} ${r.grade}`,
      facets: grades.length ? [{ key: "grade", title: "Grade", options: grades.map((g) => ({ value: g, label: g })), get: (r) => String(r.grade || "") }] : [],
      columns: [
        { key: "parent", title: "Parent", sort: (r) => String(r.parent || "").toLowerCase(), asc: "A to Z", desc: "Z to A", hide: false, cell: (r) => `<span class="font-medium">${esc(r.parent)}</span>` },
        { key: "kid", title: "Student", sort: (r) => String(r.kid || "").toLowerCase(), asc: "A to Z", desc: "Z to A", cell: (r) => String(r.kid || "").length > 40 ? `<span class="block w-72 whitespace-normal">${esc(r.kid)}</span>` : esc(r.kid) },
        { key: "grade", title: "Grade", sort: (r) => String(r.grade || ""), asc: "6th first", desc: "8th first", cell: (r) => esc(r.grade) },
        { key: "email", title: "Email", sort: (r) => String(r.email || ""), asc: "A to Z", desc: "Z to A", cell: (r) => `<a class="underline-offset-4 hover:underline" href="mailto:${esc(r.email)}">${esc(r.email)}</a>` },
        { key: "qty", title: "Students", sort: (r) => +r.qty || 1, asc: "Fewest first", desc: "Most first", td: "tabular-nums", cell: (r) => esc(r.qty) },
        { key: "at", title: "Signed up", sort: (r) => new Date(r.at).getTime() || 0, asc: "Oldest first", desc: "Newest first", cell: (r) => ago(r.at) },
        { key: "actions", title: "Actions", head: '<span class="sr-only">Actions</span>', hide: false, td: "w-[52px]",
          cell: (r) => rowMenu(`signups-m-${rows.indexOf(r)}`, `More for ${r.parent}'s sign-up`,
            `<a role="menuitem" href="mailto:${esc(r.email)}">Email ${esc(r.parent)}</a><hr role="separator"><div role="menuitem" data-variant="destructive" data-id="${esc(r.id)}">Remove sign-up</div>`) }
      ],
      count: (list, all) => list.length === all.length ? `${plural(all.length, "sign-up")}.` : `Showing ${list.length} of ${plural(all.length, "sign-up")}.`
    });
    $("#s").addEventListener("click", async (e) => {
      const b = e.target.closest && e.target.closest("[data-id]");
      if (!b) return;
      if (!(await ask("Remove this sign-up?", "The family's details will be deleted from the list.", "Remove sign-up", true))) return;
      try { await post("/api/class/signups/remove", { id: b.dataset.id }); signups(); } catch (err) { $("#flash").innerHTML = fail(err); }
    });
  }

  function route(u, [a, b, c]) {
    if (a === "grade" && b === "week") return grade(u, c);
    if (a === "grade" && b) return gradeOne(u, decodeURIComponent(b), parseInt(c, 10));
    if (a === "grade") return grade(u);
    if (a === "class") return klass(u, b === "week" ? c : 0);
    if (a === "kid") return kid(u, decodeURIComponent(b || ""));
    if (a === "signups") return signups();
    return sheet(u, a === "week" ? parseInt(b, 10) : 0);
  }
  // icon(name, cls): our icons through UI.lucide, for teach mode in js/app.js.
  return { route, icon: lu, script };
})();
