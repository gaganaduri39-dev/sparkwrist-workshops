/* Leader screens: run sheets, grading, the class list and parent sign-ups.
   Routes: #/hub  #/hub/week/2  #/hub/grade  #/hub/grade/week/2  #/hub/grade/<nickname>/<week>
           #/hub/class  #/hub/class/week/2  #/hub/kid/<nickname>  #/hub/signups
   Every control comes from a library (design/APP-NOTES.md "Which component for which control"):
     Shoelace 2.20.1   tabs (sl-tab-group), filters with live counts (sl-tab + sl-badge), buttons, cards,
                       sl-details, sl-checkbox, sl-input, sl-textarea, sl-radio-group, sl-alert, sl-dialog,
                       sl-avatar, sl-icon, sl-relative-time, sl-breadcrumb, sl-copy-button, sl-spinner
     Grid.js 6.2.0     every data table: sort, search and pages
   Layouts:
     grading queue      Exercism's mentoring queue in a sortable table
     grading screen     Google Classroom's grading tool (work left, grade panel right)
     class progress     code.org's teacher progress table (one row per student, one column per week, key on top)
   css/app-leader.css lays the pages out and themes the libraries through --sl-* and ::part() only.
   Only the markup changed in the redesign: every API call, form field name and route is as before. */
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
  // Shoelace form controls are not in form.elements: read each one by its name (APP-NOTES "Form data gotchas").
  const field = (f, name) => f.querySelector(`[name="${name}"]`);
  const val = (f, name) => { const el = field(f, name); return el ? String(el.value ?? "") : ""; };

  /* ---------- Small pieces, all Shoelace ---------- */
  const ICON = { danger: "warn", success: "circle-check", primary: "info", warning: "warn", neutral: "info" };
  const note = (variant, html, cls = "") => `<sl-alert class="hub-alert ${cls}" variant="${variant}" open><sl-icon slot="icon" name="${ICON[variant]}"></sl-icon>${html}</sl-alert>`;
  const fail = (e) => note("danger", esc(e && e.message ? e.message : "Something went wrong. Try again in a moment."));
  const loading = (what) => `<p class="hub-loading" role="status"><sl-spinner></sl-spinner><span>Loading ${esc(what)}...</span></p>`;
  const avatar = (name, size = "") => `<sl-avatar class="hub-av ${size}" initials="${esc((name || "?").trim().charAt(0).toUpperCase())}" label="" aria-hidden="true"></sl-avatar>`;
  const ago = (iso) => iso ? `<sl-relative-time date="${esc(iso)}" sync></sl-relative-time>` : "";

  /* A project's state as an icon and a word (never colour alone, never a pill). */
  const subKey = (sub) => !sub ? "none" : sub.status === "graded" ? "graded" : sub.status === "returned" ? "back" : "wait";
  const ST = { wait: ["clock", "Needs grading"], back: ["back", "Sent back to fix"], graded: ["circle-check", "Graded"], none: ["minus", "Not turned in"] };
  const subWord = (sub) => { const k = subKey(sub); return k === "graded" ? `Graded ${sub.score} of ${sub.max}` : ST[k][1]; };
  const subChip = (sub) => { const k = subKey(sub); return `<span class="hub-st hub-st--${k}"><sl-icon name="${ST[k][0]}"></sl-icon><span>${esc(subWord(sub))}</span></span>`; };

  /* Confirm a step that can't be undone: an sl-dialog instead of the browser's confirm(). Resolves true or false. */
  function ask(label, text, yes, danger) {
    return new Promise((resolve) => {
      const d = document.createElement("sl-dialog");
      d.className = "hub-dialog";
      d.label = label;
      d.innerHTML = `<p>${esc(text)}</p>
        <sl-button slot="footer" variant="default" data-no>Cancel</sl-button>
        <sl-button slot="footer" variant="${danger ? "danger" : "primary"}" data-yes>${esc(yes)}</sl-button>`;
      let answer = false;
      const back = document.activeElement;
      d.querySelector("[data-yes]").addEventListener("click", () => { answer = true; d.hide(); });
      d.querySelector("[data-no]").addEventListener("click", () => d.hide());
      d.addEventListener("sl-after-hide", (e) => { if (e.target !== d) return; d.remove(); if (back && back.focus) back.focus(); resolve(answer); });
      document.body.appendChild(d);
      customElements.whenDefined("sl-dialog").then(() => d.show());
    });
  }

  /* Navigation tabs (GitHub UnderlineNav as sl-tab-group). Each tab carries the route it opens; Enter or
     a click goes there. activation="manual" so the arrow keys only move focus. After the new page draws,
     focus goes back to the tab that was picked. */
  let refocus = "";
  const navTabs = (id, label, items) => `<sl-tab-group class="hub-tabs" id="${id}" activation="manual" data-nav aria-label="${esc(label)}">
      ${items.map(([href, text, on, extra]) => `<sl-tab slot="nav" panel="${esc(href)}" ${on ? "active" : ""}>${text}${extra || ""}</sl-tab>`).join("")}
    </sl-tab-group>`;
  function wireNav() {
    $$("sl-tab-group[data-nav]").forEach((g) => g.addEventListener("sl-tab-show", (e) => { refocus = g.id; location.hash = e.detail.name; }));
    if (refocus) {
      const g = $("#" + refocus);
      refocus = "";
      const pickOf = () => g.localName === "sl-radio-group" ? g.querySelector(`sl-radio-button[value="${g.value}"]`) : g.querySelector("sl-tab[active]");
      // Wait until Shoelace has drawn the new tabs (they only become focusable after their first update).
      if (g) customElements.whenDefined(g.localName === "sl-radio-group" ? "sl-radio-button" : "sl-tab")
        .then(() => g.updateComplete).then(() => { const t = pickOf(); return t && t.updateComplete.then(() => requestAnimationFrame(() => t.focus())); });
    }
  }
  const tw = () => thisWeek().index + 1;
  const nowBadge = (n) => (n === tw() && thisWeek().started ? ' <sl-badge class="hub-now" variant="warning">This week</sl-badge>' : "");
  const weekTabs = (id, label, href, on, all) => navTabs(id, label, [
    ...(all ? [[all, "All weeks", !on]] : []),
    ...S.weeks.map((w) => [href(w.n), `Week ${w.n}`, w.n === on, nowBadge(w.n)])
  ]);
  // Filter tabs with live counts (GitHub issues list header "Open 1  Closed 524"), no route change.
  const filterTabs = (id, label, items, on) => `<sl-tab-group class="hub-tabs hub-filters" id="${id}" aria-label="${esc(label)}">
      ${items.map(([k, l, n]) => `<sl-tab slot="nav" panel="${k}" ${k === on ? "active" : ""}>${esc(l)} <sl-badge variant="${k === on ? "primary" : "neutral"}" class="hub-count">${n}</sl-badge></sl-tab>`).join("")}
    </sl-tab-group>`;
  function wireFilter(id, onPick) {
    const g = $("#" + id);
    if (!g) return;
    g.addEventListener("sl-tab-show", (e) => {
      g.querySelectorAll("sl-tab").forEach((t) => { const b = t.querySelector("sl-badge"); if (b) b.variant = t.panel === e.detail.name ? "primary" : "neutral"; });
      onPick(e.detail.name);
    });
  }

  /* ---------- Grid.js tables ----------
     Each cell is { h: html shown, v: value to sort by, t: text to search }. gridjs.html() puts raw HTML in,
     so every piece of text in h has been through esc() already. */
  const C = (h, v, t) => ({ h, v: v === undefined ? h : v, t: t === undefined ? (typeof v === "string" ? v : "") : t });
  const cmp = (a, b) => (typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b), undefined, { numeric: true }));
  function table(el, cols, rows, opts = {}) {
    const g = new gridjs.Grid({
      columns: cols.map((c) => ({
        name: c.name,
        sort: c.sort === false ? false : { compare: (a, b) => cmp(a && a.v, b && b.v) },
        formatter: (cell) => gridjs.html(cell ? cell.h : "")
      })),
      data: rows,
      sort: true,
      search: opts.search ? { selector: (cell) => (cell && cell.t) || "" } : false,
      pagination: opts.limit && rows.length > opts.limit ? { limit: opts.limit, summary: true } : false,
      autoWidth: false,
      className: { container: `hub-grid ${opts.cls || ""}` },
      language: {
        search: { placeholder: opts.search || "Search" },
        sort: { sortAsc: "Sort this column, lowest first", sortDesc: "Sort this column, highest first" },
        pagination: { previous: "Back", next: "Next", navigate: (p, ps) => `Page ${p} of ${ps}`, page: (p) => `Page ${p}`, showing: "Showing", of: "of", to: "to", results: opts.noun || "rows" },
        noRecordsFound: opts.empty || "Nothing here yet.",
        loading: "Loading...",
        error: "The table couldn't load. Refresh the page to try again."
      }
    });
    g.render(el);
    return {
      grid: g,
      // Show a different set of rows (a filter tab) in the same table.
      show(next, empty) { g.updateConfig({ data: next, language: Object.assign({}, g.config.language, { noRecordsFound: empty || opts.empty }) }).forceRender(); }
    };
  }

  /* ---------- Run sheet for one week ---------- */
  function sheet(u, n) {
    const W = WK(n || tw()) || S.weeks[0];
    const total = W.plan.steps.reduce((s, x) => s + x.min, 0);
    let at = 0;
    const clock = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
    const date = weekDate(W.n - 1);
    A().render(`
      <div class="hub hub-sheet-page">
      ${weekTabs("sheet-weeks", "Pick a week", (k) => `#/hub/week/${k}`, W.n)}
      <header class="app-head hub-head">
        <h1 class="page-title">Week ${W.n}: ${esc(W.title)}</h1>
        <p class="page-sub">Your run sheet: the plan, the script, the answer key and the rubric for this week.</p>
        <dl class="hub-lines">
          ${date ? `<div><dt>Date</dt><dd>${esc(date)}</dd></div>` : ""}
          <div><dt>Length</dt><dd>About ${total} minutes</dd></div>
        </dl>
      </header>
      <div class="hub-sheet">
        <article class="hub-doc keep" aria-labelledby="rs">
          <sl-card class="hub-start no-print">
            <div class="hub-start-in">
              <div class="hub-start-text">
                <h2 id="rs" class="hub-start-title">Ready to teach Week ${W.n}?</h2>
                <p>Teach mode puts one step at a time on the projector, with the example code ready to run.</p>
              </div>
              <div class="hub-start-acts">
                <sl-button variant="primary" size="large" href="#/teach/${W.n}/1"><sl-icon slot="prefix" name="play"></sl-icon>Start teaching Week ${W.n}</sl-button>
                <sl-button variant="default" data-print><sl-icon slot="prefix" name="print"></sl-icon>Print run sheet</sl-button>
                <sl-button variant="text" href="#/week/${W.n}">Preview what students see</sl-button>
              </div>
            </div>
          </sl-card>
          <dl class="hub-facts">
            <div><dt>Goal</dt><dd>${ph(W.learn)}</dd></div>
            <div><dt>Students will be able to say</dt><dd>${W.skills.map((k) => esc(S.skills[k].can)).join(" ")}</dd></div>
            <div><dt>Standards</dt><dd class="hub-quiet">${W.standards.map(esc).join("; ")} (CSTA K-12 CS Standards, Level 2)</dd></div>
          </dl>
          <h3 class="hub-rule-title">Bring</h3>
          <ul class="hub-bring">${W.plan.materials.map((m) => `<li>${ph(m)}</li>`).join("")}</ul>
          <h3 class="hub-rule-title">Plan</h3>
          <ol class="hub-plan">${W.plan.steps.map((s) => { const start = at; at += s.min; return `<li><span class="hub-plan-time"><span class="hub-plan-at">${clock(start)}</span><span class="hub-plan-min">${s.min} min</span></span><span class="hub-plan-what">${ph(s.what)}</span></li>`; }).join("")}</ol>
          <h3 class="hub-rule-title">Step-by-step script</h3>
          <p class="hub-quiet">Teach mode shows these one at a time on the projector, with the example code ready to run.</p>
          <ol class="hub-script">${W.walkthrough.map((x) => `<li><p class="hub-script-title">${esc(x.title)}</p><p>${ph(x.say || "")}</p>${x.tip ? `<p class="hub-tip"><sl-icon name="lightbulb"></sl-icon><span><strong>Tip:</strong> ${ph(x.tip)}</span></p>` : ""}</li>`).join("")}</ol>
          <h3 class="hub-rule-title">Project: ${esc(W.task.title)}</h3>
          <p>${ph(W.task.prompt)}</p>
          <p class="hub-label">Rubric, 1 point each</p>
          <ol class="hub-numbered">${W.task.rubric.map((r) => `<li>${esc(r)}</li>`).join("")}</ol>
          <h3 class="hub-rule-title">Quiz answers</h3>
          <ol class="hub-numbered">${W.quiz.map((q) => `<li>${esc(q.q)} <strong class="hub-answer">${esc(q.options[q.answer])}</strong></li>`).join("")}</ol>
          <div id="key">${loading("the answer key")}</div>
        </article>
        <aside class="hub-side no-print" aria-label="Session log and checklist">
          <sl-card class="hub-card" id="logbox"><h2 slot="header" class="hub-card-title">Session log</h2>${loading("the log")}</sl-card>
          <sl-card class="hub-card">
            <h2 slot="header" class="hub-card-title">Before class</h2>
            <ol class="hub-todo">
              <li>Write the class code on the board. It's on the <a href="#/hub/class">Class</a> page.</li>
              <li>Open Teach mode on the projector.</li>
              <li>Run through the project yourself once.</li>
            </ol>
          </sl-card>
        </aside>
      </div>
      <sl-details class="hub-sources no-print" summary="Where our curriculum comes from"><ul>${S.sources.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></sl-details>
      </div>`, "Leader hub");
    wireNav();
    $("[data-print]").addEventListener("click", () => {
      const k = $("#key sl-details"), was = k && k.open;
      if (k) k.open = true;
      document.body.classList.add("print-only-this"); window.print(); document.body.classList.remove("print-only-this");
      if (k) k.open = was;
    });
    const mine = location.hash;

    Auth.api("GET", "/api/class/answers").then((k) => {
      if (location.hash !== mine) return;
      const key = (k.weeks || {})[W.n];
      if (!key) { $("#key").innerHTML = ""; return; }
      const labs = (W.activity.challenges || []).map((c, i) => `<h4 class="hub-key-title">Code lab ${i + 1}: ${esc(c.title)}</h4><pre class="hub-pre">${esc(key.lab[i] || "")}</pre>`).join("");
      $("#key").innerHTML = `
        <h3 class="hub-rule-title">Watch for</h3>
        <ul class="hub-bring">${key.watch.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <sl-details class="hub-key">
          <span slot="summary" class="hub-key-sum"><sl-icon name="key"></sl-icon><span><strong>Answer key</strong> <span class="hub-quiet">Only leaders can see this.</span></span></span>
          ${labs}
          <h4 class="hub-key-title">Project: ${esc(W.task.title)}</h4><pre class="hub-pre">${esc(key.project)}</pre>
        </sl-details>`;
    }).catch(() => { if (location.hash === mine) $("#key").innerHTML = ""; });

    load().then((d) => { if (location.hash === mine) logBox(W, d); }).catch((e) => { if (location.hash === mine) $("#logbox").innerHTML = `<h2 slot="header" class="hub-card-title">Session log</h2>${fail(e)}`; });
  }
  function logBox(W, d, saved) {
    const L = d.log[W.n] || {};
    const items = Object.values(d.log).reduce((s, x) => s + (+x.items || 0), 0);
    const num = (v) => esc(v === 0 ? "0" : v || "");
    $("#logbox").innerHTML = `
      <h2 slot="header" class="hub-card-title">Session log</h2>
      <form id="log" class="hub-log" novalidate>
        <p class="hub-quiet">Saved for all leaders. Use it for the FBLA report.</p>
        <sl-input name="kids" type="number" min="0" max="500" inputmode="numeric" label="Students at Week ${W.n}" value="${num(L.kids)}"></sl-input>
        <sl-input name="items" type="number" min="0" max="5000" inputmode="numeric" label="Canned goods collected at Week ${W.n}" value="${num(L.items)}"></sl-input>
        <sl-textarea name="notes" rows="3" maxlength="500" label="Notes" resize="auto" value="${esc(L.notes || "")}"></sl-textarea>
        <div class="hub-log-msg" role="status">${saved ? note("success", "Saved.") : ""}</div>
        <sl-button type="submit" variant="default">Save log</sl-button>
      </form>
      <div class="hub-log-total">
        <p><strong>${items}</strong> canned goods logged so far, all weeks together, for ${ph(S.foodBank)}.</p>
        <p>${plural((L.here || []).length, "student")} marked here for Week ${W.n} on the <a href="#/hub/class/week/${W.n}">Class page</a>.</p>
      </div>`;
    $("#log").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target, btn = f.querySelector("sl-button[type=submit]");
      btn.loading = true;
      try { const r = await post("/api/class/log", { week: W.n, kids: val(f, "kids"), items: val(f, "items"), notes: val(f, "notes") }); logBox(W, Object.assign(d, { log: r.log }), true); }
      catch (ex) { btn.loading = false; f.querySelector(".hub-log-msg").innerHTML = fail(ex); }
    });
  }

  /* ---------- Grading queue ----------
     Exercism's mentoring queue (who, what, when, status, one button) in a Grid.js table, with
     filter tabs and live counts over it. */
  async function grade(u, filter) {
    const wk = parseInt(filter, 10) || 0;
    A().render(`<div class="hub">
      <header class="app-head hub-head"><h1 class="page-title">Grade projects</h1><p class="page-sub">Every project students turn in lands here. The oldest one waiting for a grade is at the top.</p></header>
      ${weekTabs("grade-weeks", "Filter by week", (k) => `#/hub/grade/week/${k}`, wk, "#/hub/grade")}
      <div id="q">${loading("projects")}</div></div>`, "Grade projects");
    wireNav();
    const mine = location.hash;
    let d;
    try { d = await load(); } catch (e) { if (location.hash === mine) $("#q").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const rows = [];
    d.students.forEach((k) => Object.keys(k.subs || {}).forEach((n) => rows.push({ k, n: +n, sub: k.subs[n] })));
    const rank = { submitted: 0, returned: 1, graded: 2 };
    rows.sort((a, b) => (rank[a.sub.status] - rank[b.sub.status]) || (a.sub.status === "submitted" ? new Date(a.sub.at) - new Date(b.sub.at) : new Date(b.sub.at) - new Date(a.sub.at)));
    const shown = wk ? rows.filter((r) => r.n === wk) : rows;
    const waiting = rows.filter((r) => r.sub.status === "submitted").length;
    const of = (k) => shown.filter((r) => subKey(r.sub) === k);
    // One main button on the page: the oldest project waiting. Every other row gets the outlined button.
    const firstWait = shown.find((r) => r.sub.status === "submitted");
    const cells = (list) => list.map((r) => [
      C(`<span class="hub-who">${avatar(r.k.name)}<span class="hub-who-text"><a class="hub-who-name" href="#/hub/kid/${enc(r.k.name)}">${esc(r.k.name)}</a><span class="hub-quiet">${esc(r.k.grade)}</span></span></span>`, r.k.name, r.k.name),
      C(`<span class="hub-cell-main">Week ${r.n}</span><span class="hub-quiet hub-sub">${esc(WK(r.n).task.title)}</span>`, r.n, `Week ${r.n} ${WK(r.n).task.title}`),
      C(`${ago(r.sub.at)}${r.sub.tries > 1 ? `<span class="hub-quiet hub-sub">Try ${r.sub.tries}</span>` : ""}`, new Date(r.sub.at).getTime(), ""),
      C(r.sub.auto ? `${r.sub.auto.pass} of ${r.sub.auto.total} passed` : '<span class="hub-quiet">Not run</span>', r.sub.auto ? r.sub.auto.pass / (r.sub.auto.total || 1) : -1, ""),
      C(subChip(r.sub), rank[r.sub.status], subWord(r.sub)),
      C(`<sl-button size="small" variant="${r === firstWait ? "primary" : "default"}" href="#/hub/grade/${enc(r.k.name)}/${r.n}">${r.sub.status === "submitted" ? "Grade" : "Open"}<span class="sr"> ${esc(r.k.name)}, Week ${r.n}</span></sl-button>`, 0, "")
    ]);
    const on = of("wait").length ? "wait" : "all";
    const EMPTY = { wait: "No projects need grading. You're all caught up.", back: "No projects are sent back right now.", graded: "No graded projects yet.", all: "Nothing turned in yet." };
    $("#q").innerHTML = `
      <p class="hub-summary">${waiting ? `<strong>${plural(waiting, "project")} waiting for a grade.</strong>` : "<strong>Nothing is waiting for a grade.</strong>"} ${plural(rows.length, "project")} turned in so far.</p>
      ${shown.length ? `
        ${filterTabs("grade-filter", "Show projects", [["wait", "Needs grading", of("wait").length], ["back", "Sent back", of("back").length], ["graded", "Graded", of("graded").length], ["all", "All", shown.length]], on)}
        <div id="queue"></div>` : `
        <sl-card class="hub-empty"><p class="hub-empty-title">Nothing turned in ${wk ? "for Week " + wk + " " : ""}yet.</p><p class="hub-quiet">Students press Turn in on each week's Project task. Their work shows up here.</p></sl-card>`}
      <p class="hub-foot-link"><sl-button variant="text" href="/api/class/grades.csv" download="grades.csv"><sl-icon slot="prefix" name="list"></sl-icon>Download all grades as a spreadsheet (CSV)</sl-button></p>`;
    if (!shown.length) return;
    const pick = (k) => cells(k === "all" ? shown : of(k));
    const T = table($("#queue"), [{ name: "Student", cls: "hub-col-who" }, { name: "Project" }, { name: "Turned in" }, { name: "Auto checks" }, { name: "Status" }, { name: "Action", sort: false, cls: "hub-col-act" }],
      pick(on), { search: "Find a student or project", limit: 20, noun: "projects", empty: EMPTY[on], cls: "hub-queue" });
    wireFilter("grade-filter", (k) => T.show(pick(k), EMPTY[k]));
  }

  /* ---------- Grade one project ----------
     Google Classroom's grading tool: the student's work on the left, the grade panel on the right. */
  async function gradeOne(u, name, n) {
    const W = WK(n);
    if (!W) return A().go("#/hub/grade");
    A().render(`<div class="hub">
      <sl-breadcrumb class="hub-crumbs" label="You are here"><sl-breadcrumb-item href="#/hub/grade">Grade projects</sl-breadcrumb-item><sl-breadcrumb-item>${esc(name)}, Week ${n}</sl-breadcrumb-item></sl-breadcrumb>
      <div id="g">${loading("the project")}</div></div>`, "Grade");
    const mine = location.hash;
    let d, key = null;
    try { [d, key] = await Promise.all([load(), Auth.api("GET", "/api/class/answers").catch(() => null)]); } catch (e) { if (location.hash === mine) $("#g").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const k = d.students.find((x) => x.name.toLowerCase() === name.toLowerCase());
    const sub = k && (k.subs || {})[n];
    if (!sub) { $("#g").innerHTML = `<sl-card class="hub-empty"><p class="hub-empty-title">${esc(name)} hasn't turned in the Week ${n} project.</p><p><sl-button variant="default" href="#/hub/grade">Back to all projects</sl-button></p></sl-card>`; return; }
    const T = W.task;
    const queue = [];
    d.students.forEach((x) => Object.keys(x.subs || {}).forEach((m) => { if (x.subs[m].status === "submitted" && !(x.name === k.name && +m === n)) queue.push([x.name, +m, x.subs[m].at]); }));
    queue.sort((a, b) => new Date(a[2]) - new Date(b[2]));
    const sol = key && key.weeks && key.weeks[n] ? key.weeks[n].project : "";
    const nx0 = queue[0];
    const nextHref = (x) => `#/hub/grade/${enc(x[0])}/${x[1]}`;
    $("#g").innerHTML = `
      <header class="hub-grade-head">
        <div class="hub-grade-who">
          ${avatar(k.name, "hub-av--lg")}
          <h1 class="page-title hub-grade-title">${esc(k.name)}: ${esc(T.title)}</h1>
        </div>
        <dl class="hub-lines hub-lines--row">
          <div><dt>Project</dt><dd>Week ${n}</dd></div>
          <div><dt>Grade</dt><dd>${esc(k.grade || "Not given")}</dd></div>
          <div><dt>Turned in</dt><dd>${ago(sub.at)}${sub.tries > 1 ? `, try ${sub.tries}` : ""}</dd></div>
          <div><dt>Status</dt><dd id="gst">${subChip(sub)}</dd></div>
        </dl>
        <div class="hub-grade-queue">
          <p>${nx0 ? `${plural(queue.length, "more project")} waiting after this one.` : "This is the only project waiting."}</p>
          ${nx0 ? `<sl-button variant="default" size="small" href="${nextHref(nx0)}">Skip to ${esc(nx0[0])}, Week ${nx0[1]}<sl-icon slot="suffix" name="arrow"></sl-icon></sl-button>` : ""}
        </div>
      </header>
      <div class="hub-grade">
        <section class="hub-work" aria-label="The student's code">
          <div id="code"></div>
          <div class="hub-checks-row">
            <sl-button variant="default" size="small" data-check><sl-icon slot="prefix" name="play"></sl-icon>Run the automatic checks</sl-button>
            ${sub.auto ? `<span class="hub-quiet">When turned in, ${sub.auto.pass} of ${sub.auto.total} passed.</span>` : ""}
          </div>
          <ul class="hub-checks" aria-live="polite"></ul>
          <sl-card class="hub-note">
            <div slot="header" class="hub-note-head">${avatar(k.name)}<h2 class="hub-note-title">${esc(k.name)}'s note</h2></div>
            <p class="hub-note-text">${sub.note ? esc(sub.note) : '<span class="hub-quiet">No note this time.</span>'}</p>
          </sl-card>
          ${sol ? `<sl-details class="hub-key"><span slot="summary" class="hub-key-sum"><sl-icon name="key"></sl-icon><span><strong>Answer key</strong> <span class="hub-quiet">One way to solve it.</span></span></span><pre class="hub-pre">${esc(sol)}</pre></sl-details>` : ""}
        </section>
        <sl-card class="hub-gradebox">
          <div slot="header" class="hub-gradebox-head">
            <h2 id="gf-h" class="hub-card-title">Rubric</h2>
            <p class="hub-score" aria-live="polite">Score: <strong><span id="sc">0</span> out of ${T.rubric.length}</strong></p>
          </div>
          <form id="gf" class="hub-gradeform" aria-labelledby="gf-h" novalidate>
            <p class="hub-quiet">Tick each one the project earns. 1 point each. Press Run on the code to try the program yourself.</p>
            <div class="hub-rubric">${T.rubric.map((r, i) => `<sl-checkbox name="m${i}" ${sub.marks && sub.marks[i] ? "checked" : ""}>${i + 1}. ${esc(r)}</sl-checkbox>`).join("")}</div>
            <sl-textarea name="comment" rows="4" maxlength="600" resize="auto" label="Feedback for the student" help-text="One thing they did well, and one thing to try next." value="${esc(sub.comment || "")}"></sl-textarea>
            ${sub.prev ? `<p class="hub-prev"><strong>Earlier grade:</strong> ${sub.prev.score} of ${sub.prev.max}.${sub.prev.comment ? ` Your feedback then: "${esc(sub.prev.comment)}"` : ""}</p>` : ""}
            <div class="hub-form-msg" role="alert"></div>
            <div class="hub-gradebox-acts">
              <sl-button type="submit" variant="primary" value="graded" data-status="graded">Save grade</sl-button>
              <sl-button type="submit" variant="default" value="returned" data-status="returned">Send back to fix</sl-button>
            </div>
          </form>
          <div class="hub-saved" role="status"></div>
        </sl-card>
      </div>`;
    const ed = PyRun.editor($("#code"), { code: sub.code, readOnly: true, file: `${k.name}.py`, maxRows: 34 });
    // Run as a Shoelace button, errors in an sl-alert, input() in an sl-input (js/activities.js tools()).
    if (typeof Activities !== "undefined" && Activities.tools) Activities.tools($("#code"), ed, { label: "Run the student's code" });
    const list = $(".hub-checks");
    const checkBtn = $("[data-check]");
    checkBtn.addEventListener("click", async () => {
      checkBtn.loading = true;
      list.innerHTML = `<li class="hub-check"><sl-spinner></sl-spinner><span>Checking...</span></li>`;
      const res = await PyRun.check(ed.get(), T.checks);
      list.innerHTML = res.map((r) => `<li class="hub-check ${r.ok ? "is-ok" : "is-no"}"><sl-icon name="${r.ok ? "circle-check" : "minus"}"></sl-icon><span><span class="sr">${r.ok ? "Passed: " : "Not yet: "}</span>${esc(r.say)}</span></li>`).join("");
      checkBtn.loading = false;
    });
    const f = $("#gf"), marks = () => T.rubric.map((_, i) => !!field(f, "m" + i).checked);
    const tally = () => { $("#sc").textContent = marks().filter(Boolean).length; };
    f.addEventListener("sl-change", tally);
    customElements.whenDefined("sl-checkbox").then(tally);
    // Which button was pressed: Shoelace submits through a stand-in button, so keep the choice from the click too.
    let picked = "graded";
    f.querySelectorAll("[data-status]").forEach((b) => b.addEventListener("click", () => { picked = b.dataset.status; }));
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = (e.submitter && (e.submitter.value === "graded" || e.submitter.value === "returned") && e.submitter.value) || picked || "graded";
      picked = "graded";
      const msg = f.querySelector(".hub-form-msg"), ok = $(".hub-saved"), comment = field(f, "comment");
      msg.innerHTML = ""; ok.innerHTML = "";
      comment.removeAttribute("aria-invalid");
      if (status === "returned" && val(f, "comment").trim().length < 5) {
        msg.innerHTML = note("danger", "Tell the student what to fix before you send it back.");
        comment.setAttribute("aria-invalid", "true");
        comment.focus();
        return;
      }
      const btn = f.querySelector(`[data-status="${status}"]`);
      btn.loading = true;
      try {
        await post("/api/class/grade", { name: k.name, week: n, marks: marks(), comment: val(f, "comment").trim(), status });
        const nx = queue[0];
        // freeCodeCamp's "Submit and continue": after a save, the next student becomes the one main button and takes focus.
        ok.innerHTML = `${note("success", `<strong>${status === "returned" ? "Sent back to the student." : "Grade saved."}</strong> ${status === "returned" ? `${esc(k.name)} will see your feedback and can turn it in again.` : `${esc(k.name)} can see the score and your feedback now.`}`)}
          ${nx ? `<sl-button class="hub-next" variant="primary" href="${nextHref(nx)}">Next student: ${esc(nx[0])}, Week ${nx[1]}<sl-icon slot="suffix" name="arrow"></sl-icon></sl-button>` : `<sl-button class="hub-next" variant="default" href="#/hub/grade">That was the last one. Back to all projects</sl-button>`}`;
        $("#gst").innerHTML = subChip({ status, score: marks().filter(Boolean).length, max: T.rubric.length });
        const go = ok.querySelector(".hub-next");
        if (go) customElements.whenDefined("sl-button").then(() => go.focus());
      } catch (ex) { msg.innerHTML = fail(ex); }
      btn.loading = false;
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
  /* Per week, code.org style: how many of the 5 tasks are done, and the project's state. */
  function weekCell(k, w) {
    const { prog, stepDone, STEPS } = A();
    const got = STEPS.filter(([key]) => stepDone(prog(k, w.n), key)).length;
    const sub = (k.subs || {})[w.n];
    const [ic, word, cls] = got === STEPS.length ? ["circle-check", "Done", "done"] : got ? ["play", `${got} of ${STEPS.length}`, "part"] : ["minus", "Not started", "none"];
    const flag = sub && sub.status === "submitted" ? `<a class="hub-wk-flag" href="#/hub/grade/${enc(k.name)}/${w.n}"><sl-icon name="clock"></sl-icon>Grade</a>` : "";
    return C(`<span class="hub-wk hub-wk--${cls}"><sl-icon name="${ic}"></sl-icon><span>${word}</span></span>${flag}`, got * 10 + (flag ? 5 : 0), "");
  }

  /* ---------- Class ----------
     The attendance and progress table (one row per student, as code.org's teacher progress view),
     then the by-week table with its key, as code.org prints its key above the table. */
  const classTabs = (on, kids, signups) => navTabs("class-tabs", "Class", [
    ["#/hub/class", "Students", on === "kids", ` <sl-badge variant="neutral" class="hub-count">${kids}</sl-badge>`],
    ["#/hub/signups", "Parent sign-ups", on === "signups", ` <sl-badge variant="neutral" class="hub-count">${signups}</sl-badge>`]
  ]);
  async function klass(u, wkArg) {
    A().render(`<div class="hub"><header class="app-head hub-head"><h1 class="page-title">Class</h1><p class="page-sub">Everyone signed up for the workshops: who is here, where they are and their project grades.</p></header><div id="c">${loading("the class")}</div></div>`, "Class");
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
    const groups = {
      all: kids,
      wait: kids.filter((k) => Object.values(k.subs || {}).some((s) => s.status === "submitted")),
      graded: kids.filter((k) => projKey(k) === "graded"),
      new: kids.filter((k) => !info.get(k.name).started)
    };
    const codeField = (id, label, help, value, which) => `<div class="hub-code">
        <sl-input id="${id}" class="hub-code-input" label="${label}" type="password" password-toggle readonly autocomplete="off" value="${esc(value)}" help-text="${esc(help)}">
          <sl-copy-button slot="suffix" id="${id}-copy" value="${esc(value)}" copy-label="Copy the ${which} code" success-label="Copied" error-label="Couldn't copy. Select it and copy instead."></sl-copy-button>
        </sl-input>
        <sl-button variant="text" size="small" data-new="${which}">Make a new ${which} code</sl-button>
      </div>`;
    const rank = { wait: 0, back: 1, graded: 2, none: 3 };
    const rowCells = (list) => list.map((k) => {
      const I = info.get(k.name);
      return [
        C(`<sl-checkbox class="hub-here-box" data-name="${esc(k.name)}" ${present.has(keyOf(k.name)) ? "checked" : ""}><span class="sr">${esc(k.name)} is here for Week ${n}</span></sl-checkbox>`, k.name, ""),
        C(`<span class="hub-who">${avatar(k.name)}<span class="hub-who-text"><a class="hub-who-name" href="#/hub/kid/${enc(k.name)}">${esc(k.name)}</a><span class="hub-quiet">${esc(k.grade)}</span></span></span>`, k.name.toLowerCase(), `${k.name} ${k.grade} ${k.band}`),
        C(I.week ? `<span class="hub-cell-main">Week ${I.week}</span><span class="hub-quiet hub-sub">Next: ${esc(I.next)}</span>` : `<span class="hub-st hub-st--graded"><sl-icon name="circle-check"></sl-icon><span>All 6 weeks done</span></span>`, I.week || 99, I.week ? `Week ${I.week}` : "done"),
        C(`<span class="hub-tasks"><span>${I.done} of ${I.all}</span><sl-progress-bar value="${I.all ? Math.round((I.done / I.all) * 100) : 0}" label="${I.done} of ${I.all} tasks done"></sl-progress-bar></span>`, I.done, ""),
        C(I.seen ? ago(new Date(I.seen).toISOString()) : `<span class="hub-quiet">Signed up ${ago(I.joined)}</span>`, I.seen || 0, ""),
        C(I.pick ? `<a class="hub-st-link" href="#/hub/grade/${enc(k.name)}/${I.pick.n}">${subChip(I.pick)}<span class="sr">, Week ${I.pick.n}</span></a><span class="hub-quiet hub-sub">Week ${I.pick.n}</span>` : subChip(null), rank[subKey(I.pick)], subWord(I.pick)),
        C(`<sl-button variant="text" size="small" data-reset="${esc(k.name)}">Reset password<span class="sr"> for ${esc(k.name)}</span></sl-button>`, 0, "")
      ];
    });
    const EMPTY = { all: "No students yet.", wait: "No students have a project waiting for a grade.", graded: "No graded projects yet.", new: "Everyone has started. Nice." };
    $("#c").innerHTML = `
      ${classTabs("kids", kids.length, d.signups)}
      <div id="flash" role="status"></div>
      <section class="hub-section" aria-labelledby="kd">
        <div class="hub-section-head">
          <div>
            <h2 id="kd" class="hub-section-title">Attendance and progress</h2>
            <p class="hub-quiet"><strong class="hub-strong"><span id="hc">${present.size}</span> of ${kids.length}</strong> marked here for Week ${n}. Tick Here as students arrive.</p>
          </div>
          <sl-radio-group class="hub-weekpick" id="att-week" label="Attendance for week" value="${n}">
            ${S.weeks.map((w) => `<sl-radio-button size="small" value="${w.n}"><span class="sr">Week </span>${w.n}</sl-radio-button>`).join("")}
          </sl-radio-group>
        </div>
        ${kids.length ? `
          ${filterTabs("class-filter", "Show students", [["all", "All", kids.length], ["wait", "Needs grading", groups.wait.length], ["graded", "Graded", groups.graded.length], ["new", "Not started", groups.new.length]], "all")}
          <div id="roster"></div>` : `<sl-card class="hub-empty"><p class="hub-empty-title">No students yet.</p><p class="hub-quiet">They make an account at the start of Week 1 with the class code above.</p></sl-card>`}
      </section>
      ${kids.length ? `
      <section class="hub-section" aria-labelledby="bw">
        <div class="hub-section-head"><div>
          <h2 id="bw" class="hub-section-title">Progress by week</h2>
          <p class="hub-quiet">Each week has 5 tasks: Step by step, Code lab, Drill, Quiz and Project.</p>
        </div></div>
        <ul class="hub-legend" aria-label="Key">
          <li><span class="hub-wk hub-wk--done"><sl-icon name="circle-check"></sl-icon><span>Done</span></span> All 5 tasks finished.</li>
          <li><span class="hub-wk hub-wk--part"><sl-icon name="play"></sl-icon><span>2 of 5</span></span> Started. The number says how many tasks are done.</li>
          <li><span class="hub-wk hub-wk--none"><sl-icon name="minus"></sl-icon><span>Not started</span></span> No tasks done yet.</li>
          <li><span class="hub-wk-flag"><sl-icon name="clock"></sl-icon>Grade</span> The project is turned in and waiting for you.</li>
        </ul>
        <div id="byweek"></div>
      </section>
      <p class="hub-key-line">Skills learned and the Week ${inboxWeek} practice inbox score are on each student's page.</p>` : ""}
      <sl-card class="hub-codes">
        <h2 slot="header" class="hub-card-title">Sign-up codes</h2>
        <div class="hub-codes-in">
          ${codeField("cc", "Class code", "Students type it once, when they make their account. It stays hidden so it never shows on the projector.", d.classCode, "class")}
          ${d.leaderCode ? codeField("lc", "Leader code", "Only for Gagan, Krishay and Woody.", d.leaderCode, "leader") : ""}
        </div>
        <p class="hub-leaders" slot="footer"><strong>Leaders:</strong> ${d.leaders.map((l) => esc(l.name) + (l.admin ? " (admin)" : "")).join(", ")}</p>
      </sl-card>
      <p class="hub-foot-link"><sl-button variant="text" href="/api/class/grades.csv" download="grades.csv"><sl-icon slot="prefix" name="list"></sl-icon>Download attendance and grades as a spreadsheet (CSV)</sl-button></p>`;
    wireNav();
    const flash = (html) => { $("#flash").innerHTML = html; };
    $("#att-week").addEventListener("sl-change", (e) => { refocus = "att-week"; location.hash = `#/hub/class/week/${e.target.value}`; });
    if (kids.length) {
      const T = table($("#roster"), [{ name: `Here for Week ${n}`, sort: false, cls: "hub-col-here" }, { name: "Nickname", cls: "hub-col-who" }, { name: "Current week" }, { name: "Tasks done" }, { name: "Last active" }, { name: "Project" }, { name: "Account", sort: false, cls: "hub-col-act" }],
        rowCells(kids), { search: "Find a student", limit: 20, noun: "students", empty: EMPTY.all, cls: "hub-roster" });
      wireFilter("class-filter", (k) => T.show(rowCells(groups[k]), EMPTY[k]));
      table($("#byweek"), [{ name: "Nickname", cls: "hub-col-who" }, ...S.weeks.map((w) => ({ name: `Week ${w.n}` }))],
        kids.map((k) => [C(`<a class="hub-who-name" href="#/hub/kid/${enc(k.name)}">${esc(k.name)}</a>`, k.name.toLowerCase(), k.name), ...S.weeks.map((w) => weekCell(k, w))]),
        { search: "Find a student", limit: 20, noun: "students", cls: "hub-byweek" });
    }
    // Attendance ticks: one listener on this page's box (Grid.js redraws rows on sort, search and paging).
    const box = $("#c");
    box.addEventListener("sl-change", async (e) => {
      const box = e.target.closest && e.target.closest(".hub-here-box");
      if (!box) return;
      const name = box.dataset.name, here = box.checked;
      try {
        const r = await post("/api/class/attendance", { week: n, name, here });
        if (here) present.add(keyOf(name)); else present.delete(keyOf(name));
        $("#hc").textContent = r.here;
      } catch (err) { box.checked = !here; flash(fail(err)); }
    });
    box.addEventListener("click", async (e) => {
      const b = e.target.closest && e.target.closest("[data-reset]");
      if (!b) return;
      const who = b.dataset.reset;
      if (!(await ask("Reset password?", `Reset the password for ${who}? Their old password will stop working.`, "Reset password"))) return;
      try { const r = await post("/api/class/reset", { name: who }); flash(newPw(who, r.password, "Tell them in person, and have them change it under My account.")); }
      catch (err) { flash(fail(err)); }
    });
    $$("[data-new]").forEach((b) => b.addEventListener("click", async () => {
      const which = b.dataset.new;
      if (!(await ask(which === "leader" ? "Make a new leader code?" : "Make a new class code?",
        which === "leader" ? "The old leader code stops working for new leader sign-ups." : "Students who haven't signed up yet will need the new one.", "Make a new code"))) return;
      try {
        const r = await post("/api/class/codes", { which });
        const set = (id, v) => { const i = $("#" + id), c = $("#" + id + "-copy"); if (i) i.value = v; if (c) c.value = v; };
        set("cc", r.classCode);
        if (r.leaderCode) set("lc", r.leaderCode);
        flash(note("success", `New ${which} code made. Press the eye in the field to see it.`));
      } catch (err) { flash(fail(err)); }
    }));
  }
  const newPw = (who, pw, how) => note("success", `New password for <strong>${esc(who)}</strong>: <code class="hub-pw">${esc(pw)}</code> <sl-copy-button value="${esc(pw)}" copy-label="Copy the new password" success-label="Copied"></sl-copy-button> ${esc(how)}`);

  /* ---------- One student ---------- */
  async function kid(u, name) {
    A().render(`<div class="hub">
      <sl-breadcrumb class="hub-crumbs" label="You are here"><sl-breadcrumb-item href="#/hub/class">Class</sl-breadcrumb-item><sl-breadcrumb-item>${esc(name)}</sl-breadcrumb-item></sl-breadcrumb>
      <div id="k">${loading("this student")}</div></div>`, name);
    const mine = location.hash;
    let d;
    try { d = await load(); } catch (e) { if (location.hash === mine) $("#k").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const k = d.students.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!k) return A().go("#/hub/class");
    const { skill, level, punches, masteredCount, prog, stepDone, STEPS, tabName, skillsCard } = A();
    const weak = Object.keys(S.skills).filter((key) => { const st = skill(k, key); return !S.skills[key].noDrill && st.t >= 3 && st.acc < 0.6; });
    const keyOf = (x) => x.trim().toLowerCase().replace(/\s+/g, " ");
    const I = whereIs(k), L = level(k);
    const yes = (on, word) => `<span class="hub-wk hub-wk--${on ? "done" : "none"}"><sl-icon name="${on ? "circle-check" : "minus"}"></sl-icon><span>${word || (on ? "Done" : "Not yet")}</span></span>`;
    $("#k").innerHTML = `
      <div class="hub-kid">
      <header class="hub-grade-head hub-kid-head">
        <div class="hub-grade-who">${avatar(k.name, "hub-av--lg")}<h1 class="page-title hub-grade-title">${esc(k.name)}</h1></div>
        <dl class="hub-lines hub-lines--row">
          <div><dt>Grade</dt><dd>${esc(k.grade || "Not given")}</dd></div>
          ${k.band ? `<div><dt>Wristband</dt><dd>${esc(k.band)}</dd></div>` : ""}
          <div><dt>Level</dt><dd>Level ${L.n}, ${esc(L.name)}</dd></div>
          <div><dt>XP</dt><dd>${L.xp}</dd></div>
          <div><dt>Last active</dt><dd>${I.seen ? ago(new Date(I.seen).toISOString()) : "Not yet"}</dd></div>
        </dl>
      </header>
      <dl class="hub-stats">
        <div><dt>Now on</dt><dd>${I.week ? `Week ${I.week}. Next: ${esc(I.next)}` : "All 6 weeks done"}</dd></div>
        <div><dt>Weeks done</dt><dd>${punches(k).filter(Boolean).length} of 6</dd></div>
        <div><dt>Tasks done</dt><dd>${I.done} of ${I.all}</dd></div>
        <div><dt>Skills learned</dt><dd>${masteredCount(k)} of ${Object.keys(S.skills).length}</dd></div>
      </dl>
      ${weak.length ? note("warning", `<strong>Needs help with:</strong> ${weak.map((key) => `${esc(S.skills[key].name)} (${Math.round(skill(k, key).acc * 100)}% right)`).join(", ")}. Try a quick one-on-one and redo that week's drill together.`, "hub-help") : ""}
      <section class="hub-section keep" aria-labelledby="kw">
        <div class="hub-section-head"><h2 id="kw" class="hub-section-title">Weeks and projects</h2></div>
        <div id="kweeks"></div>
        <p class="hub-key-line inbox-score"><strong>Week ${inboxWeek} practice inbox:</strong> ${inboxOf(k) ? `${inboxOf(k).first} of ${inboxOf(k).total} emails right on the first try.` : "Not sorted yet."}</p>
      </section>
      <section class="hub-section keep" aria-labelledby="ks">
        <div class="hub-section-head"><h2 id="ks" class="hub-section-title">Skills</h2></div>
        <div id="kskills"></div>
      </section>
      <sl-card class="hub-print">
        <div slot="header" class="hub-print-head no-print">
          <div><h2 class="hub-card-title">Printable skills card</h2><p class="hub-quiet">A one-page card of the skills ${esc(k.name)} learned, to take home.</p></div>
          <sl-button variant="default" size="small" data-print><sl-icon slot="prefix" name="print"></sl-icon>Print skills card</sl-button>
        </div>
        <sl-details class="hub-print-card" summary="See the card">${skillsCard(k, esc(k.name))}</sl-details>
      </sl-card>
      <sl-card class="hub-danger no-print">
        <h2 slot="header" class="hub-card-title">Account</h2>
        <p class="hub-quiet">Reset the password if ${esc(k.name)} forgot it. Removing a student deletes all their work.</p>
        <div class="hub-acts">
          <sl-button variant="default" data-reset>Reset password</sl-button>
          <sl-button variant="danger" outline data-remove>Remove this student</sl-button>
        </div>
        <div id="flash" role="status"></div>
      </sl-card>
      </div>`;
    table($("#kweeks"), [{ name: "Week", cls: "hub-col-who" }, { name: "Here" }, ...STEPS.map(([key]) => ({ name: tabName(null, key) })), { name: "Project grade" }],
      S.weeks.map((w) => {
        const p = prog(k, w.n), sub = (k.subs || {})[w.n], hereNow = ((d.log[w.n] || {}).here || []).includes(keyOf(k.name));
        return [
          C(`<span class="hub-cell-main">Week ${w.n}</span><span class="hub-quiet hub-sub">${esc(w.title)}</span>`, w.n, w.title),
          C(yes(hereNow, hereNow ? "Here" : "Not marked"), hereNow ? 1 : 0),
          ...STEPS.map(([key]) => C(yes(stepDone(p, key)), stepDone(p, key) ? 1 : 0)),
          C(sub ? `<a class="hub-st-link" href="#/hub/grade/${enc(k.name)}/${w.n}">${subChip(sub)}</a>` : subChip(null), sub ? ({ submitted: 0, returned: 1, graded: 2 })[sub.status] : 3)
        ];
      }), { cls: "hub-weeks" });
    table($("#kskills"), [{ name: "Skill", cls: "hub-col-who" }, { name: "Week" }, { name: "Right" }, { name: "Tries" }, { name: "Accuracy" }, { name: "Status" }],
      Object.keys(S.skills).map((key) => {
        const st = skill(k, key), nd = S.skills[key].noDrill;
        const status = st.status === "mastered" ? ["done", "circle-check", "Learned", 2] : st.status === "practicing" ? ["part", "play", "Practicing", 1] : ["none", "minus", "Not started", 0];
        return [
          C(`<span class="hub-cell-main">${esc(S.skills[key].name)}</span>`, S.skills[key].name),
          C(String(S.skills[key].week), S.skills[key].week),
          C(nd ? "None" : String(st.r), nd ? -1 : st.r),
          C(nd ? "None" : String(st.t), nd ? -1 : st.t),
          C(st.t && !nd ? Math.round(st.acc * 100) + "%" : "None", st.t && !nd ? st.acc : -1),
          C(`<span class="hub-wk hub-wk--${status[0]}"><sl-icon name="${status[1]}"></sl-icon><span>${status[2]}</span></span>`, status[3])
        ];
      }), { cls: "hub-skills" });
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
    A().render(`<div class="hub"><header class="app-head hub-head"><h1 class="page-title">Parent sign-ups</h1><p class="page-sub">Families who filled in the sign-up form on the website. Only leaders can see this.</p></header><div id="s">${loading("sign-ups")}</div></div>`, "Parent sign-ups");
    const mine = location.hash;
    let d, kids = null;
    try { [d, kids] = await Promise.all([Auth.api("GET", "/api/class/signups"), load().then((x) => x.students.length).catch(() => null)]); } catch (e) { if (location.hash === mine) $("#s").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const rows = d.signups.slice().reverse();
    const total = rows.reduce((s, r) => s + (+r.qty || 1), 0);
    $("#s").innerHTML = `${classTabs("signups", kids == null ? "" : kids, rows.length)}<div id="flash" role="status"></div>` + (rows.length ? `
      <p class="hub-summary"><strong>${rows.length} famil${rows.length === 1 ? "y" : "ies"}</strong> signed up <strong>${plural(total, "student")}</strong>.</p>
      <div id="sgrid"></div>
      <p class="hub-foot-link hub-quiet">Use these emails only to contact families about the workshops.</p>` : `<sl-card class="hub-empty"><p class="hub-empty-title">No sign-ups yet.</p><p class="hub-quiet">They appear here when a parent fills in the form on the Sign up page.</p></sl-card>`);
    wireNav();
    if (kids == null) { const b = $("#class-tabs sl-tab sl-badge"); if (b) b.remove(); }
    if (!rows.length) return;
    table($("#sgrid"), [{ name: "Parent", cls: "hub-col-who" }, { name: "Student" }, { name: "Grade" }, { name: "Email" }, { name: "Students" }, { name: "Signed up" }, { name: "Remove", sort: false, cls: "hub-col-act" }],
      rows.map((r) => [
        C(`<span class="hub-cell-main">${esc(r.parent)}</span>`, String(r.parent || "").toLowerCase(), r.parent),
        C(esc(r.kid), String(r.kid || "").toLowerCase(), r.kid),
        C(esc(r.grade), String(r.grade || ""), r.grade),
        C(`<a href="mailto:${esc(r.email)}">${esc(r.email)}</a>`, String(r.email || ""), r.email),
        C(esc(r.qty), +r.qty || 1),
        C(ago(r.at), new Date(r.at).getTime() || 0),
        C(`<sl-button variant="text" size="small" data-id="${esc(r.id)}">Remove<span class="sr"> ${esc(r.parent)}'s sign-up</span></sl-button>`, 0)
      ]), { search: "Find a family", limit: 20, noun: "sign-ups", cls: "hub-signups" });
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
  return { route };
})();
