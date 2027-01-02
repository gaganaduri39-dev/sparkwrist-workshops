/* The code lab: short practice problems that check themselves, then one case with evidence to look through.
   The problems and cases are data, one file per week: js/labs/w1.js to js/labs/w6.js (their format is explained at
   the top of js/labs/w1.js). Python runs through js/pyrun.js. The lab is finished after L.need.problems problems and
   L.need.case right answers in the case; everything else stays open for anyone who wants more. Week 6 also has a tab
   for planning the talk (plan: true in its activity), which has to be saved to finish.

   What is saved (the same shape as before): { game, codes: [...], ok: [...], inbox? }. Every problem and every case
   question has its own fixed place (slot) in the two lists, so adding or moving a problem never mixes up saved work:
   0 to 2 were the first version's challenges, 10 to 29 are the problems, 30 to 37 the answers in the case, 39 the
   code written in the case.

   Built from Basecoat 1.3.0 components and Tailwind classes like the rest of the learning site (js/activities.js
   explains which shadcn/ui examples the layout follows). */
const Practice = (() => {
  const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
  const esc = UI.esc, lu = UI.lucide, md = UI.md, code = UI.code;
  const CASE = 30, CASE_CODE = 39;
  const PRE = "overflow-x-auto rounded-md border bg-muted p-3 font-mono text-sm leading-relaxed [font-variant-ligatures:none]";

  /* ---------- Saying what happened, in one sentence ---------- */
  const list = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
  const when = (r) => r.set ? `With ${list(Object.entries(r.set).map(([k, v]) => code(`${k} = ${PyRun.pyValue(v)}`)))}, your code `
    : r.type ? `When someone types ${r.type.map((x) => x === "" ? "nothing" : code(x)).join(", then ")}, your code `
    : r.call ? `${code(r.call)} ` : "Your code ";
  const show = (t) => t === "" ? "nothing" : code(t);
  // The likeliest small reason two texts differ.
  const near = (got, want) => {
    if (!got || !want) return "";
    const flat = (t) => t.replace(/\s+/g, ""), plain = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (flat(got) === flat(want)) return got.split("\n").length !== want.split("\n").length ? "The words are right. Only the line breaks are off." : "The words are right. Only the spaces are off.";
    if (got.toLowerCase() === want.toLowerCase()) return "Only the capital letters are off.";
    if (plain(got) && plain(got) === plain(want)) return "Only the punctuation is off.";
    if (want.length > 1 && got.split("\n").length > want.split("\n").length && ("\n" + got + "\n").includes("\n" + want + "\n")) return "The right answer is in there, with something extra printed around it.";
    return "";
  };
  // How to see the same thing with Run.
  const seeIt = (r, src) => {
    if (r.set) {
      const parts = Object.entries(r.set).filter(([k, v]) => PyRun.lineOf(src, k) && !src.split("\n")[PyRun.lineOf(src, k) - 1].replace(/\s+/g, "").startsWith(`${k}=${PyRun.pyValue(v)}`.replace(/\s+/g, "")));
      return parts.length ? `To watch it happen, change line ${list(parts.map(([k, v]) => `${PyRun.lineOf(src, k)} to ${code(`${k} = ${PyRun.pyValue(v)}`)}`))}, then press Run.` : "Press Run to watch it happen.";
    }
    if (r.type) return `To watch it happen, press Run and type ${r.type.map((x) => x === "" ? "nothing" : code(x)).join(", then ")}.`;
    if (r.call) return `To watch it happen, put ${code(`print(${r.call})`)} on a new line at the bottom and press Run.`;
    return "Press Run to watch it happen.";
  };
  function sentence(r, x, src) {
    if (x.state === "lost") return `Keep ${code(`${x.name} = ...`)} on its own line at the top, with no spaces in front. The checker changes that line to test your code with other values.`;
    if (x.state === "slow") {
      const e = x.error && x.error.kind === "toomuch" ? "printed far too much, so it was stopped" : "never finished, so it was stopped";
      return `${when(r)}${r.call ? "" : ""}${e}. Look for a loop where nothing changes.`;
    }
    if (x.state === "crash") {
      const e = x.error || {};
      if (e.kind === "noinput") return r.type ? `${when(r)}asked for one more answer after that. It should have stopped asking.` : "This one doesn't need input(). The values are already at the top of the code.";
      const ex = PyRun.explain(e, src) || { hint: "" };
      return `${when(r)}crashed${e.line ? ` on line ${e.line}` : ""}. Python said ${code(`${e.type}: ${e.msg}`)}. ${esc(ex.hint)}`;
    }
    if (r.call) {
      if (x.got === "None" && x.want !== "None") {
        return x.said ? `${when(r)}printed ${show(x.said)} but gave back ${code("None")}, which means nothing. print() only shows a value. Use return to hand it back.`
          : `${when(r)}gave back ${code("None")}, which means nothing. The function got to its end without a return.`;
      }
      const q = /^'.*'$/.test(x.got) !== /^'.*'$/.test(x.want) && x.got.replace(/^'|'$/g, "") === x.want.replace(/^'|'$/g, "");
      return `${when(r)}gave ${show(x.got)}. It should give ${show(x.want)}.${q ? (/^'/.test(x.want) ? " One is a number, the other is text." : " One is text, the other isn't.") : ""}`;
    }
    const G = x.got.split("\n"), W = x.want.split("\n");
    if (W.length > 1 || G.length > 1) {
      const k = W.findIndex((l, i) => l !== G[i]), n = near(x.got, x.want);
      if (x.got === "") return `${when(r)}printed nothing. It should print ${W.length === 1 ? show(x.want) : `${W.length} lines`}.`;
      if (k < 0) return `${when(r)}printed ${G.length - W.length === 1 ? "one line" : `${G.length - W.length} lines`} too many. It should stop after ${show(W[W.length - 1])}.`;
      if (G[k] == null) return `${when(r)}stopped printing after line ${G.length}. Line ${k + 1} should be ${show(W[k])}.`;
      return `${when(r)}printed ${show(G[k])} as line ${k + 1}. That line should be ${show(W[k])}. ${n}`;
    }
    return `${when(r)}printed ${show(x.got)}. It should print ${show(x.want)}. ${near(x.got, x.want)}`;
  }

  /* ---------- The results table ----------
     What goes in and what should come out are there from the start. The last two columns fill in after a check.
     Rows past P.show (3 unless the problem says so) appear after the first check. On a phone every row is a small block
     with the names of the columns in it (data-l, css/app-ui.src.css), so the roles say that it is still a table. */
  function tableParts(P) {
    const R = P.rows, r0 = R[0];
    const names = r0.set ? Object.keys(r0.set) : [];
    const heads = r0.set ? names.map((n) => `<th scope="col" role="columnheader"><span class="font-mono font-medium">${esc(n)}</span></th>`) : r0.type ? [`<th scope="col" role="columnheader">Someone types</th>`] : r0.call ? [`<th scope="col" role="columnheader">Call</th>`] : [];
    const WANT = r0.call ? "Should give" : "Should print", GOT = r0.call ? "Yours gave" : "Yours printed";
    const V = "align-top font-mono text-sm whitespace-pre-wrap [font-variant-ligatures:none] [overflow-wrap:break-word]";
    const cell = (t, l) => `<td role="cell" data-l="${esc(l)}" class="${V}">${t === "" ? `<span class="font-sans text-muted-foreground">nothing</span>` : esc(t)}</td>`;
    const ins = (r) => r.set ? names.map((n) => cell(PyRun.pyValue(r.set[n]), n)).join("") : r.type ? `<td role="cell" data-l="Someone types" class="${V}">${r.type.map((x) => x === "" ? `<span class="font-sans text-muted-foreground">nothing</span>` : esc(x)).join("\n")}</td>` : r.call ? cell(r.call, "").replace("(", "(<wbr>") : "";
    const want = (r) => r.call ? r.gives : PyRun.tidy(r.out);
    const mark = (k) => k === "ok" ? `${lu("circle-check", "!size-5 text-success")}<span class="sr-only">Right</span>`
      : k === "no" || k === "crash" || k === "slow" || k === "lost" ? `${lu("circle-x", "!size-5 text-destructive")}<span class="sr-only">Not yet</span>`
      : k === "wait" ? `${lu("loader-circle", "!size-5 animate-spin text-muted-foreground")}<span class="sr-only">Checking</span>` : `<span class="sr-only">Not checked</span>`;
    const said = (t) => `<td role="cell" data-l="${GOT}" class="align-top text-sm">${t}</td>`;
    const yours = (x) => !x || x.state === "skip" || x.state === "wait" ? `<td role="cell" class="${V}"></td>`
      : x.state === "crash" ? (x.error && x.error.kind === "noinput" ? said("asked again") : said("crashed"))
      : x.state === "slow" ? said("never stopped") : x.state === "lost" ? said("line missing") : cell(x.got, GOT);
    const row = (r, x) => `<tr role="row">${ins(r)}${cell(want(r), WANT)}${yours(x)}<td role="cell" class="w-8 ps-0 pe-3 text-end align-top">${mark(x && x.state)}</td></tr>`;
    return {
      head: `<tr role="row">${heads.join("")}<th scope="col" role="columnheader">${WANT}</th><th scope="col" role="columnheader">${GOT}</th><th scope="col" role="columnheader"><span class="sr-only">Right or not</span></th></tr>`,
      row
    };
  }

  // The evidence as something Python can import (from case import ...): one name per file, each file as one text or,
  // with lines: true, as a list of its lines. Then the case's own small functions (lib), if it has any.
  const evidence = (C) => ({ case: C.files.filter((f) => f.py).map((f) => `${f.py} = ${f.lines ? `[${f.text.split("\n").map((l) => JSON.stringify(l)).join(", ")}]` : JSON.stringify(f.text)}`).join("\n") + "\n" + (C.lib || "") + "\n" });
  // What is open right now: a problem's slot, or "case". Sparky is told, so a hint can fit (js/sparky.js).
  let at = null;
  const moduleOf = (n) => { const L = (window.SPARK_LABS || {})[n]; return L && L.case ? evidence(L.case) : undefined; };

  /* ---------- The lab ---------- */
  function run(root, done, saved, def, draft) {
    at = null;
    const L = def.lab, PS = L.problems || [], C = L.case || null;
    const need = Object.assign({ problems: Math.min(4, PS.length), case: C ? 3 : 0 }, L.need);
    const st = Object.assign({}, saved, { game: !!(saved && saved.game), codes: ((saved && saved.codes) || []).slice(), ok: ((saved && saved.ok) || []).slice() });
    let timer = null, mo = null, wrote = false;
    const flush = () => { clearTimeout(timer); timer = null; wrote = true; if (draft) draft(st); };
    const keep = () => { clearTimeout(timer); timer = setTimeout(flush, 1500); };
    const solved = () => PS.filter((p) => st.ok[p.slot]).length;
    const cased = () => C ? C.questions.filter((_, q) => st.ok[CASE + q]).length : 0;
    const planned = () => !def.plan || !!(st.what && st.part && st.bug);
    const all = () => solved() >= need.problems && cased() >= need.case && planned();
    const pct = () => Math.round(((Math.min(solved(), need.problems) + Math.min(cased(), need.case) + (def.plan && planned() ? 1 : 0)) / (need.problems + need.case + (def.plan ? 1 : 0))) * 100);
    const words = () => {
      const s = solved(), c = cased(), to = need.problems - s;
      if (all()) return s === PS.length && (!C || c === C.questions.length) ? "Everything in this lab is done." : "Lab finished. The rest is extra.";
      if (def.before) return `${s} solved. You already finished this part, so these are extra.`;
      if (!planned()) return to > 0 ? `Plan your talk, then solve ${to} problem${to === 1 ? "" : "s"}.` : "Now plan your talk.";
      if (to > 0) return `${s} solved. ${to} more to go${need.case ? ", then the case" : ""}.`;
      return `${s} solved. ${need.case - c} more in the case.`;
    };
    // Tabs: one per problem, then the case, then the talk.
    const TABS = PS.map((p, i) => ({ kind: "problem", label: String(i + 1), long: `Problem ${i + 1}: ${p.title}`, ok: () => !!st.ok[p.slot] }));
    if (C) TABS.push({ kind: "case", label: "Case", long: `The case: ${C.title}`, ok: () => cased() >= (need.case || C.questions.length) });
    if (def.plan) TABS.push({ kind: "talk", label: "Talk", long: "Plan your talk", ok: planned });
    const CT = TABS.findIndex((t) => t.kind === "case"), TT = TABS.findIndex((t) => t.kind === "talk");
    // Something got solved: save it, and tell the week page when this finished the lab.
    const win = (was) => { clearTimeout(timer); timer = null; if (!was && all()) done(st); else flush(); };

    function game() {
      root.innerHTML = `<p class="mb-4 max-w-2xl">Eight emails. Report the fakes and keep the real ones. Every address in here ends in ${code(".example")} so nobody lands on a real site. Read it like .com.</p><div class="lab-pre"></div>`;
      Activities.run(def.pre, $(".lab-pre", root), (res) => {
        st.game = true;
        if (res && res.total && !st.inbox) st.inbox = res;   // first-try score in the practice inbox: a second go never replaces it
        flush();
        const row = document.createElement("div");
        row.className = "card mt-4 sw-lab-pre-next";
        row.innerHTML = `<section class="flex flex-wrap items-center justify-between gap-3">
            <p class="font-medium">Next: ${PS.length} short code problems${C ? " and a case" : ""}.</p>
            <button type="button" class="btn">On to the code lab${lu("arrow-right")}</button>
          </section>`;
        $("button", row).addEventListener("click", () => open(first()));
        root.append(row);
        Activities.focusSl($("button", row));
      });
    }
    const first = () => {
      if (!planned()) return TT;
      if (solved() >= need.problems && cased() < need.case) return CT;
      const i = PS.findIndex((p) => !st.ok[p.slot]);
      return i >= 0 ? i : C ? CT : 0;
    };

    /* The frame around every problem: the tabs and the progress on one row, then the open problem. */
    function open(i, focusTab) {
      if (mo) mo.disconnect();
      const pre = def.pre && st.game ? `<article class="item sw-lab-pre-done" data-variant="outline">
            <section><h3 class="text-base">Practice inbox sorted</h3>${st.inbox && st.inbox.total ? `<p class="line-clamp-none text-base">The first time you sorted it, you got ${+st.inbox.first} of ${+st.inbox.total} right on the first try.</p>` : ""}</section>
            <aside class="max-sm:basis-full"><button type="button" class="btn" data-variant="outline" data-size="sm" data-pre-again>Sort the inbox again</button></aside>
          </article>` : "";
      root.innerHTML = `
        <div class="sw-lab @container space-y-6">
          ${pre}
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div class="tabs min-w-0" id="lab-tabs">
              <nav role="tablist" aria-label="Problems" class="max-w-full justify-start overflow-x-auto">${TABS.map((t, j) => `<button type="button" role="tab" id="lab-tab-${j}" aria-controls="lab-panel" aria-selected="${j === i}" tabindex="${j === i ? 0 : -1}" data-j="${j}" aria-label="${esc(t.long)}${t.ok() ? ", done" : ""}">${t.ok() ? lu("check", "text-success") : ""}<span aria-hidden="true">${esc(t.label)}</span></button>`).join("")}</nav>
            </div>
            <div class="grid w-full gap-2 sm:w-64 sm:shrink-0">
              <p class="text-sm font-medium" id="lab-words" data-words>${esc(words())}</p>
              <div class="progress" role="progressbar" aria-labelledby="lab-words" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct()}"><span data-w="${pct()}"></span></div>
            </div>
          </div>
          <div role="tabpanel" id="lab-panel" aria-labelledby="lab-tab-${i}"></div>
        </div>`;
      bar();
      const again = $("[data-pre-again]", root);
      if (again) again.addEventListener("click", () => { if (mo) mo.disconnect(); game(); Activities.focusSl($("[data-i]", root)); });
      const tabs = $$('#lab-tabs [role="tab"]', root);
      mo = new MutationObserver(() => {
        const j = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
        if (j >= 0 && j !== i) { if (timer) flush(); open(j, true); }
      });
      tabs.forEach((t) => mo.observe(t, { attributes: true, attributeFilter: ["aria-selected"] }));
      // On a phone the tab list can be wider than the screen: bring the picked tab into the strip (centred).
      const strip = tabs[i].parentElement;
      if (strip.scrollWidth > strip.clientWidth) {
        const tr = tabs[i].getBoundingClientRect(), sr = strip.getBoundingClientRect();
        strip.scrollLeft += tr.left - sr.left - (strip.clientWidth - tr.width) / 2;
      }
      if (focusTab) setTimeout(() => tabs[i].focus({ preventScroll: true }), 0);
      const panel = $("#lab-panel", root);
      at = i === CT ? "case" : i === TT ? null : PS[i].slot;
      if (i === CT) theCase(panel, i); else if (i === TT) talk(panel, i); else problem(panel, i);
    }
    const bar = () => { const p = $(".sw-lab .progress", root); if (!p) return; p.setAttribute("aria-valuenow", pct()); $("[data-w]", p).style.width = pct() + "%"; $("[data-words]", root).textContent = words(); };
    // Tick a tab and move the bar, without drawing the page again.
    const tick = (i) => {
      const t = $(`#lab-tab-${i}`, root);
      if (t && TABS[i].ok() && !$("svg", t)) { t.insertAdjacentHTML("afterbegin", lu("check", "text-success")); t.setAttribute("aria-label", TABS[i].long + ", done"); }
      bar();
    };

    // Hints: one at a time. The next one shows up when the one before it has been opened.
    const hintBlock = (hs, id) => !hs || !hs.length ? "" : `<section class="accordion" aria-labelledby="${id}">${hs.map((h, k) => `
        <details class="sw-lab-hint"${k ? " hidden" : ""}>
          <summary>Hint ${k + 1} of ${hs.length}${lu("chevron-down")}</summary>
          <section class="grid gap-2"><p class="text-base">${md(typeof h === "string" ? h : h.say)}</p>${h.code ? `<pre class="${PRE}" tabindex="0">${esc(h.code)}</pre>` : ""}</section>
        </details>`).join("")}</section>`;
    const wireHints = (box) => $$(".sw-lab-hint", box).forEach((d) => d.addEventListener("toggle", () => { const n = d.nextElementSibling; if (d.open && n) n.hidden = false; }));
    const stuck = (hs, id) => `<div class="grid gap-2">
        <h5 class="text-base font-semibold" id="${id}">Stuck?</h5>
        ${hintBlock(hs, id)}
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <p class="text-sm text-muted-foreground">Sparky gives hints, not answers.</p>
          <button type="button" class="btn" data-variant="outline" data-size="sm" data-ask-sparky>${lu("message-square")}Ask Sparky</button>
        </div>
      </div>`;

    // Where to go after a pass: one main action, and a second one when there is a real choice.
    function nextUp(i) {
      const wk = document.querySelector("[data-next]");
      const open_ = PS.map((p, j) => j).filter((j) => !st.ok[PS[j].slot]);
      const nx = open_.find((j) => j > i) ?? open_[0];
      const A = [];
      const go = (j, label) => `<button type="button" class="btn" data-go="${j}">${label}${lu("arrow-right")}</button>`;
      const more = nx != null ? go(nx, `Problem ${nx + 1}: ${esc(PS[nx].title)}`) : "";
      const toCase = C && i !== CT && cased() < C.questions.length ? go(CT, "Open the case") : "";
      const toTalk = !planned() && i !== TT ? go(TT, "Plan your talk") : "";
      const week = all() && wk ? `<a class="btn" href="${esc(wk.getAttribute("href"))}">${esc(wk.textContent.trim())}${lu("arrow-right")}</a>` : "";
      if (toTalk && solved() >= need.problems) A.push(toTalk, more); else if (solved() >= need.problems && cased() < need.case && toCase) A.push(toCase, more); else if (week) A.push(week, more || toCase); else A.push(more || toCase);
      if (week && wk) wk.setAttribute("data-variant", "outline");   // the screen keeps one filled button
      return A.filter(Boolean).slice(0, 2).map((h, k) => k ? h.replace('class="btn"', 'class="btn" data-variant="outline"') : h).join("");
    }
    function say(box, kind, title, html, i, focus) {
      const pass = kind === "pass";
      const act = pass ? nextUp(i) : "";
      box.hidden = false;
      box.innerHTML = `<div class="alert" role="status">${lu(pass ? "circle-check" : "info", pass ? "text-success" : "")}
        <h2 class="sw-lab-result-title outline-none" aria-level="5" tabindex="-1">${title}</h2>
        <section>${html ? `<div class="grid gap-2 text-base">${html}</div>` : ""}${act ? `<div class="mt-3 flex flex-wrap gap-3">${act}</div>` : ""}</section></div>`;
      $$("[data-go]", box).forEach((b) => b.addEventListener("click", () => open(+b.dataset.go, true)));
      if (focus) Activities.focusSl($("[data-go], a.btn", box) || $(".sw-lab-result-title", box));
    }

    /* ---------- One problem ---------- */
    function problem(panel, i) {
      const P = PS[i], s = P.slot, pass = !!st.ok[s];
      panel.innerHTML = `
        <div class="grid gap-6 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] @4xl:gap-8">
          <div class="grid content-start gap-5">
            <div class="space-y-2">
              <h4 class="text-xl font-semibold tracking-tight">${esc(P.title)}</h4>
              ${[].concat(P.text).map((t) => `<p class="text-base leading-7">${md(t)}</p>`).join("")}
              ${P.why ? `<p class="text-base leading-7 text-muted-foreground">${md(P.why)}</p>` : ""}
            </div>
            <div data-table></div>
            ${stuck(P.hints, "lab-hints-h")}
          </div>
          <div class="grid min-w-0 content-start gap-4">
            <div data-work></div>
            <div class="sw-lab-result" hidden></div>
          </div>
        </div>`;
      wireHints(panel);
      const box = $(".sw-lab-result", panel), work = $("[data-work]", panel), tb = $("[data-table]", panel);
      const ctx = { P, i, s, pass, box, work, tb, panel };
      if (P.kind === "predict") predict(ctx); else if (P.kind === "fool") fool(ctx); else coded(ctx);
    }
    function passed(ctx, focus) {
      const was = all(), before = !!st.ok[ctx.s];
      st.ok[ctx.s] = true;
      if (!before || !was) win(was); else flush();
      tick(ctx.i);
      say(ctx.box, "pass", before && !focus ? "You solved this one." : ctx.P.kind === "predict" ? "That's what it prints." : ctx.P.kind === "fool" ? "You fooled it." : "Every row is right.", ctx.P.win ? `<p>${md(ctx.P.win)}</p>` : "", ctx.i, focus);
    }

    // Write it, finish it, fix it, put it in order: code that is checked row by row.
    function coded(ctx) {
      const { P, s, box, work, tb } = ctx, R = P.rows, T = tableParts(P), cut = Math.min(P.show || 3, R.length);
      let results = ctx.pass ? R.map((r) => ({ state: "ok", got: r.call ? r.gives : PyRun.tidy(r.out) })) : null;
      const table = () => {
        const rows = results ? R : R.slice(0, cut), hidden = R.length - rows.length;
        tb.innerHTML = `<div class="grid gap-2"><div class="table-container rounded-md border" tabindex="0" role="region" aria-label="What goes in and what should come out"><table class="table lab-rows" role="table"><thead role="rowgroup">${T.head}</thead><tbody role="rowgroup">${rows.map((r, k) => T.row(r, results && results[k])).join("")}</tbody></table></div>
          ${hidden ? `<p class="text-sm text-muted-foreground">${hidden === 1 ? "One more row shows" : `${hidden} more rows show`} up after your first check.</p>` : ""}</div>`;
      };
      table();
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "btn sw-lab-check"; btn.setAttribute("data-check", "");
      const idle = `${lu("check")}<span class="sw-lab-check-label">Check my code</span>`;
      btn.innerHTML = idle;
      const ed = P.kind === "order" ? order(ctx, btn) : PyRun.editor(work, {
        code: st.codes[s], starter: P.starter, file: P.file || "main.py", files: P.files, main: false, minRows: 6, maxRows: 18,
        label: `Your code for problem ${ctx.i + 1}: ${P.title}`, onChange: (v) => { st.codes[s] = v; keep(); } });
      if (P.kind !== "order") ed.end.append(btn);
      if (ctx.pass) { btn.setAttribute("data-variant", "outline"); say(box, "pass", "You solved this one.", P.win ? `<p>${md(P.win)}</p>` : "", ctx.i, false); }
      let checking = false;
      btn.addEventListener("click", async () => {
        if (checking) return;
        checking = true;
        const hadFocus = document.activeElement === btn;   // a disabled button drops keyboard focus, so hand it back after
        const src = ed.get();
        if (P.kind !== "order") st.codes[s] = src;
        btn.disabled = true;
        btn.innerHTML = `${lu("loader-circle", "animate-spin")}<span class="sw-lab-check-label">Checking…</span>`;
        box.hidden = true;
        results = R.map(() => ({ state: "wait" })); table();
        const out = src.trim() ? await PyRun.rows(src, R, { files: P.files }) : { rows: R.map(() => ({ state: "skip" })), stop: { empty: true } };
        checking = false; btn.disabled = false; btn.innerHTML = idle;
        if (!tb.isConnected) return;   // they moved on to another problem while this one was being checked
        results = out.rows; table();
        const right = results.filter((x) => x.state === "ok").length;
        if (right === R.length) {
          btn.setAttribute("data-variant", "outline");
          if (ed.hasError && ed.hasError()) ed.note("Your code is right. Press Run to see what it prints now.", "py-dim");
          passed(ctx, true);
          return;
        }
        btn.removeAttribute("data-variant");
        if (out.stop) {
          const e = out.stop.error;
          if (out.stop.empty) say(box, "fail", "There's no code yet.", "<p>Write something first, then check it.</p>", ctx.i);
          else if (e.kind === "stopped") { results = null; table(); }
          else if (e.kind === "noinput") say(box, "fail", "Nothing was checked yet.", `<p>${R[0].call ? "Take the input() out of this one. The checker calls your function and hands it the values." : "This one doesn't need input()."}</p>`, ctx.i);
          else if (e.kind === "timeout" || e.kind === "toomuch") say(box, "fail", "Your code never finished.", `<p>${esc(PyRun.explain(e, src).hint)}</p>`, ctx.i);
          else { const ex = PyRun.explain(e, src); say(box, "fail", "Python couldn't run your code yet.", `<p>${esc(ex.hint)}</p>${ex.raw ? `<p class="text-sm text-muted-foreground">Python said ${code(ex.raw)}</p>` : ""}`, ctx.i); if (e.line && ed.cm) ed.cm.markLine(e.line); }
        } else {
          const k = results.findIndex((x) => x.state !== "ok"), x = results[k];
          const one = x.state === "lost" ? "" : `<p class="text-muted-foreground">${seeIt(R[k], src)}</p>`;
          say(box, "fail", x.state === "lost" ? "The checker couldn't find a line it needs." : `${right} of ${R.length} rows right.`, `<p>${sentence(R[k], x, src)}</p>${P.kind === "order" ? "" : one}`, ctx.i);
        }
        if (hadFocus && (document.activeElement === document.body || !document.activeElement)) btn.focus();
      });
    }

    // Put it in order: the lines of a working program, mixed up. Two buttons move a line up or down.
    function order(ctx, btn) {
      const { P, s, work } = ctx;
      const good = (v) => Array.isArray(v) && v.length === P.lines.length && v.slice().sort().join("\n") === P.lines.slice().sort().join("\n");
      let L2 = P.lines.slice();
      try { const v = JSON.parse(st.codes[s]); if (good(v)) L2 = v; } catch { /* nothing saved yet */ }
      work.innerHTML = `<div class="grid min-w-0 gap-2"><p class="label" id="ord-h">Mixed-up lines</p>
        <ol class="grid min-w-0 gap-1" aria-labelledby="ord-h" data-lines></ol>
        <div class="flex flex-wrap items-center gap-2"><button type="button" class="btn" data-variant="secondary" data-reset>${lu("rotate-ccw")}Start over</button><span class="ms-auto" data-end></span></div></div>`;
      const ol = $("[data-lines]", work);
      const draw = (f) => {
        ol.innerHTML = L2.map((l, k) => `<li class="flex min-w-0 items-center gap-2 rounded-md border bg-background py-1 ps-3 pe-1">
            <code class="min-w-0 flex-1 overflow-x-auto py-1 font-mono text-sm whitespace-pre [font-variant-ligatures:none]">${esc(l)}</code>
            <button type="button" class="btn shrink-0" data-variant="ghost" data-size="icon-sm" data-up="${k}" aria-label="Move line ${k + 1} up"${k ? "" : " disabled"}>${lu("chevron-up")}</button>
            <button type="button" class="btn shrink-0" data-variant="ghost" data-size="icon-sm" data-down="${k}" aria-label="Move line ${k + 1} down"${k < L2.length - 1 ? "" : " disabled"}>${lu("chevron-down")}</button>
          </li>`).join("");
        if (f) { const b = $(`[data-${f[0]}="${f[1]}"]:not([disabled])`, ol) || $(`[data-${f[0] === "up" ? "down" : "up"}="${f[1]}"]`, ol); if (b) b.focus(); }
      };
      const put = () => { st.codes[s] = JSON.stringify(L2); keep(); };
      ol.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        const up = b.dataset.up != null, k = +(up ? b.dataset.up : b.dataset.down), to = up ? k - 1 : k + 1;
        [L2[k], L2[to]] = [L2[to], L2[k]];
        draw([up ? "up" : "down", to]); put();
      });
      $("[data-reset]", work).addEventListener("click", () => { L2 = P.lines.slice(); draw(); put(); });
      $("[data-end]", work).append(btn);
      draw();
      return { get: () => L2.join("\n") + "\n" };
    }

    // Predict it: read the code, type what it prints. The page runs the same code to see if that is right.
    function predict(ctx) {
      const { P, s, box, work, tb } = ctx;
      tb.remove();
      work.innerHTML = `<div class="grid gap-4">
          <div class="flex min-w-0 flex-col gap-2"><p class="label">${esc(P.file || "main.py")}</p><div class="sw-cm" data-cm></div></div>
          <form class="grid gap-2" autocomplete="off" novalidate>
            <label class="label" for="pre-a">What does it print? One line for each line it prints.</label>
            <textarea class="textarea min-h-20 resize-none font-mono text-base [font-variant-ligatures:none]" id="pre-a" rows="${Math.max(2, Math.min(8, P.lines || 3))}" maxlength="600" autocapitalize="off" autocorrect="off" spellcheck="false">${esc(st.codes[s] || "")}</textarea>
            <div class="flex flex-wrap items-center gap-2"><button type="submit" class="btn">${lu("check")}Check my answer</button></div>
          </form>
          <div data-play hidden></div>
        </div>`;
      const play = () => { const h = $("[data-play]", work); h.hidden = false; $("[data-cm]", work).parentElement.hidden = true; PyRun.editor(h, { code: P.code, starter: P.code, file: P.file || "main.py", files: P.files, main: false, label: "The code, ready to run and change" }); work.firstElementChild.prepend(h); };
      const f = $("form", work), ta = $("textarea", work), btn = $("button", f);
      const view = window.SWEditor.create($("[data-cm]", work), { doc: P.code.replace(/\n$/, ""), readOnly: true, label: "The code to read", minLines: 3, maxLines: 18 });
      ta.addEventListener("input", () => { st.codes[s] = ta.value; view.clearMark(); keep(); });
      if (ctx.pass) { btn.setAttribute("data-variant", "outline"); play(); say(box, "pass", "You solved this one.", P.win ? `<p>${md(P.win)}</p>` : "", ctx.i, false); }
      let busy = false;
      f.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (busy) return;
        const mine = PyRun.tidy(ta.value).split("\n").map((l) => l.trim());
        if (!ta.value.trim()) { say(box, "fail", "Type your guess first.", "<p>A wrong guess costs nothing.</p>", ctx.i); ta.focus(); return; }
        busy = true;
        const r = await PyRun.run(P.code, { inputs: P.type || [], quiet: true, files: P.files, limitMs: 4000 }).done;
        busy = false;
        if (!f.isConnected) return;
        const real = PyRun.tidy(r.out).split("\n").map((l) => l.trim());
        const k = real.findIndex((l, n) => l !== mine[n]);
        if (k < 0 && mine.length === real.length) { btn.setAttribute("data-variant", "outline"); if ($("[data-play]", work).hidden) play(); passed(ctx, true); return; }
        const few = k >= 0 && mine[k] == null;
        say(box, "fail", "Not what it prints.", `<p>${few ? `It prints more than ${mine.length === 1 ? "one line" : `${mine.length} lines`}. Your first ${mine.length === 1 ? "one is" : `${mine.length} are`} right.`
          : k < 0 ? `It prints ${real.length === 1 ? "one line" : `${real.length} lines`}. You wrote ${mine.length}.`
          : `${k ? `The first ${k === 1 ? "line is" : `${k} lines are`} right. ` : ""}Look at line ${k + 1} of what you typed again. ${near(mine[k], real[k])}`}</p>`, ctx.i);
      });
    }

    // Fool it: a checker that is a little wrong. Find what gets past it.
    function fool(ctx) {
      const { P, s, box, work, tb } = ctx, goals = P.goals;
      let tries = [];
      try { const v = JSON.parse(st.codes[s]); if (Array.isArray(v)) tries = v.filter((x) => typeof x === "string").slice(-12); } catch { /* nothing tried yet */ }
      work.innerHTML = `<div class="grid gap-4">
          <div class="flex min-w-0 flex-col gap-2"><p class="label">${esc(P.file || "checker.py")}</p><div class="sw-cm" data-cm></div></div>
          <form class="grid gap-2" autocomplete="off" novalidate>
            <label class="label" for="fool-a">${esc(P.ask)}</label>
            <div class="flex gap-2"><input class="input min-w-0 flex-1 font-mono text-base [font-variant-ligatures:none]" id="fool-a" maxlength="120" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button type="submit" class="btn">Try it</button></div>
          </form>
        </div>`;
      window.SWEditor.create($("[data-cm]", work), { doc: P.code.replace(/\n$/, ""), readOnly: true, label: "The checker", minLines: 3, maxLines: 18 });
      const V = "align-top font-mono text-sm whitespace-pre-wrap [font-variant-ligatures:none] [overflow-wrap:break-word]";
      let seen = [];   // { x, cols: [...], hit: [...] }
      const table = () => {
        const got = goals.map((_, g) => seen.some((t) => t.hit[g]));
        tb.innerHTML = `<div class="grid gap-3">
          ${goals.length > 1 ? `<ul class="grid gap-2">${goals.map((g, k) => `<li class="flex items-start gap-3">${lu(got[k] ? "circle-check" : "circle", "mt-0.5 size-5 shrink-0 " + (got[k] ? "text-success" : "text-muted-foreground"))}<span class="text-base">${md(g.say)}<span class="sr-only">${got[k] ? ", done" : ", not yet"}</span></span></li>`).join("")}</ul>` : ""}
          ${seen.length ? `<div class="table-container rounded-md border" tabindex="0" role="region" aria-label="What you tried"><table class="table"><thead><tr><th scope="col">You tried</th>${P.cols.map((c) => `<th scope="col">${esc(c[0])}</th>`).join("")}<th scope="col"><span class="sr-only">Fooled it or not</span></th></tr></thead><tbody>${seen.map((t) => `<tr><td class="${V}">${t.x === "" ? `<span class="font-sans text-muted-foreground">nothing</span>` : esc(t.x)}</td>${t.cols.map((c) => `<td class="${V}">${esc(c)}</td>`).join("")}<td class="w-8 pe-3 text-end align-top">${t.hit.some(Boolean) ? `${lu("circle-check", "!size-5 text-success")}<span class="sr-only">Fooled it</span>` : ""}</td></tr>`).join("")}</tbody></table></div>` : ""}</div>`;
        return got.every(Boolean);
      };
      const test = async (x) => {
        const v = P.num ? (/^-?\d+$/.test(x.trim()) ? x.trim() : null) : JSON.stringify(x);
        if (v == null) return { bad: "This one wants a whole number." };
        const ask = [...P.cols.map((c) => c[1]), ...goals.map((g) => `bool(${g.test})`)];
        const src = `${P.code}\n${P.lib || ""}\nx = ${v}\n` + ask.map((e) => `try:\n    print("@@" + repr(${e}))\nexcept Exception as e:\n    print("@@crashed")`).join("\n") + "\n";
        const r = await PyRun.run(src, { inputs: [], quiet: true, files: P.files, limitMs: 4000 }).done;
        if (r.error) return { bad: PyRun.explain(r.error, src).hint };
        const o = r.out.split("\n").filter((l) => l.startsWith("@@")).map((l) => l.slice(2));
        return { x, cols: o.slice(0, P.cols.length), hit: o.slice(P.cols.length).map((t) => t === "True") };
      };
      const f = $("form", work), inp = $("input", f);
      (async () => { for (const x of tries) { const t = await test(x); if (!f.isConnected) return; if (!t.bad) seen.push(t); } table(); if (ctx.pass) { $("button", f).setAttribute("data-variant", "outline"); say(box, "pass", "You solved this one.", P.win ? `<p>${md(P.win)}</p>` : "", ctx.i, false); } })();
      let busy = false;
      f.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (busy) return;
        busy = true;
        const x = inp.value, t = await test(x);
        busy = false;
        if (!f.isConnected) return;
        if (t.bad) { say(box, "fail", "That one didn't run.", `<p>${esc(t.bad)}</p>`, ctx.i); return; }
        const had = goals.map((_, g) => seen.some((y) => y.hit[g]));
        seen = seen.filter((y) => y.x !== x).concat(t).slice(-12);
        tries = seen.map((y) => y.x); st.codes[s] = JSON.stringify(tries); keep();
        const won = table(), fresh = t.hit.some((h, g) => h && !had[g]);
        if (won) { $("button", f).setAttribute("data-variant", "outline"); passed(ctx, true); return; }
        inp.select();
        say(box, "fail", fresh ? "That's one." : "Not fooled.", `<p>${fresh ? md(P.left || "Now find the next one.") : md(P.no || "The checker got that one right. Read its lines again and look for a case it forgets.")}</p>`, ctx.i);
      });
    }

    // Week 6: what to say on Showcase Day. The form is the showcase activity in js/activities.js; its answers are saved next to the rest.
    function talk(panel, i) {
      panel.innerHTML = `<div class="grid gap-6"><div class="space-y-2"><h4 class="text-xl font-semibold tracking-tight">Plan your talk</h4>
          <p class="text-base leading-7">You get two minutes in front of the families. Pick one project and write down what you'll say.</p></div><div data-talk></div></div>`;
      Activities.run("showcase", $("[data-talk]", panel), (res) => { const was = all(); Object.assign(st, res); win(was); tick(i); }, st);
    }

    /* ---------- The case ---------- */
    const plain64 = (t) => { try { return new TextDecoder().decode(Uint8Array.from(atob(t), (c) => c.charCodeAt(0))); } catch { return ""; } };
    const clean = (t) => String(t).trim().replace(/^["'`]+|["'`.]+$/g, "").replace(/\s+/g, " ").toLowerCase().replace(/^\$?(\d{1,3}(?:,\d{3})+)$/, (m, d) => d.replace(/,/g, ""));
    async function digest(q, t) {
      const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${C.salt}|${q}|${clean(t)}`));
      return [...new Uint8Array(b)].slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join("");
    }
    function theCase(panel, i) {
      const Q = C.questions;
      const file = (k) => { const T = C.files[k].text.split("\n"); return `<ol class="sw-ev" tabindex="0" aria-label="${esc(C.files[k].name)}, ${T.length} lines">${T.map((l) => `<li>${esc(l) || "&nbsp;"}</li>`).join("")}</ol>`; };
      panel.innerHTML = `
        <div class="grid gap-6 @4xl:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] @4xl:gap-8">
          <div class="contents @4xl:grid @4xl:content-start @4xl:gap-6">
            <div class="order-1 space-y-2">
              <h4 class="text-xl font-semibold tracking-tight">${esc(C.title)}</h4>
              ${[].concat(C.story).map((t) => `<p class="text-base leading-7">${md(t)}</p>`).join("")}
              <p class="text-base leading-7 text-muted-foreground">${need.case ? `Answer ${need.case} of the ${Q.length} questions to finish. Try as often as you like.` : "This one is extra. Do as much of it as you like, here or at home."}</p>
            </div>
            <ol class="order-3 grid gap-4" data-qs>${Q.map((q, k) => `<li class="card gap-3 py-4" data-q="${k}"></li>`).join("")}</ol>
            <div class="order-5" data-end></div>
          </div>
          <div class="contents @4xl:grid @4xl:min-w-0 @4xl:content-start @4xl:gap-6">
            <div class="order-2 grid min-w-0 gap-2">
              <p class="label" id="ev-h">Evidence</p>
              ${C.files.length > 1 ? `<div class="tabs min-w-0" id="ev-tabs"><nav role="tablist" aria-label="Evidence files" class="max-w-full justify-start overflow-x-auto">${C.files.map((f, k) => `<button type="button" role="tab" id="ev-tab-${k}" aria-controls="ev-panel" aria-selected="${!k}" tabindex="${k ? -1 : 0}"><span class="font-mono text-sm">${esc(f.name)}</span></button>`).join("")}</nav></div>` : `<p class="font-mono text-sm">${esc(C.files[0].name)}</p>`}
              <div ${C.files.length > 1 ? 'role="tabpanel" id="ev-panel" aria-labelledby="ev-tab-0"' : 'aria-labelledby="ev-h"'} class="min-w-0" data-ev></div>
            </div>
            <div class="order-4 min-w-0" data-code></div>
          </div>
        </div>`;
      const ev = $("[data-ev]", panel); ev.innerHTML = file(0);
      const et = $$("#ev-tabs [role=tab]", panel);
      if (et.length) {
        const o = new MutationObserver(() => { const k = et.findIndex((t) => t.getAttribute("aria-selected") === "true"); if (k >= 0 && ev.dataset.k !== String(k)) { ev.dataset.k = k; ev.innerHTML = file(k); ev.setAttribute("aria-labelledby", `ev-tab-${k}`); } });
        et.forEach((t) => o.observe(t, { attributes: true, attributeFilter: ["aria-selected"] }));
      }
      PyRun.editor($("[data-code]", panel), { code: st.codes[CASE_CODE], starter: C.starter, file: "case.py", files: evidence(C), main: false, minRows: 6, maxRows: 18, label: "Your code for the case",
        onChange: (v) => { st.codes[CASE_CODE] = v; keep(); } });
      const end = (fresh) => {
        const e = $("[data-end]", panel);
        if (cased() < (need.case || Q.length)) { e.innerHTML = ""; return; }
        const left = Q.length - cased();
        say(e, "pass", left ? "That's enough to finish the case." : "Case closed.", left ? `<p>${left === 1 ? "One question is" : `${left} questions are`} left. Get ${left === 1 ? "it" : "them all"} and you find out how it ends.</p>`
          : (C.end ? JSON.parse(plain64(C.end)) : []).map((t) => `<p>${md(t)}</p>`).join(""), i, false);
        if (fresh) Activities.focusSl($(".sw-lab-result-title", e));
      };
      const card = (k) => {
        const q = Q[k], li = $(`[data-q="${k}"]`, panel), ok = !!st.ok[CASE + k], id = `cq-${k}`;
        li.innerHTML = ok
          ? `<section class="grid gap-2 px-4"><p class="text-base font-medium">${k + 1}. ${md(q.q)}</p><p class="flex items-start gap-2 text-base">${lu("circle-check", "mt-0.5 size-5 shrink-0 text-success")}<span><span class="font-mono font-semibold">${esc(st.codes[CASE + k] || "")}</span><span class="sr-only"> is right.</span></span></p>${q.right ? `<p class="text-base">${md(plain64(q.right))}</p>` : ""}</section>`
          : `<section class="grid gap-3 px-4"><form class="grid gap-2" autocomplete="off" novalidate><label class="text-base font-medium" for="${id}">${k + 1}. ${md(q.q)}</label>
              <div class="flex gap-2"><input class="input min-w-0 flex-1 font-mono text-base [font-variant-ligatures:none]" id="${id}" value="${esc(st.codes[CASE + k] || "")}" placeholder="${esc(q.shape || "")}" maxlength="80" aria-describedby="${id}-m" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button type="submit" class="btn" data-variant="outline">Check<span class="sr-only"> question ${k + 1}</span></button></div>
              <p class="text-sm text-muted-foreground empty:hidden" id="${id}-m" role="status"></p></form>${hintBlock(q.hints, id + "-h").replace('<section class="accordion"', `<section class="accordion" aria-label="Hints for question ${k + 1}"`).replace(` aria-labelledby="${id}-h"`, "")}</section>`;
        wireHints(li);
        const f = $("form", li); if (!f) return;
        const inp = $("input", f), m = $(`#${id}-m`, li);
        inp.addEventListener("input", () => { m.textContent = ""; inp.removeAttribute("aria-invalid"); });
        f.addEventListener("submit", async (e) => {
          e.preventDefault();
          const v = inp.value.trim();
          if (!v) { m.textContent = q.shape ? `Type an answer first. It looks like this: ${q.shape}` : "Type an answer first."; inp.focus(); return; }
          const h = await digest(k, v);
          if (!f.isConnected) return;
          if (![].concat(q.hash).includes(h)) { st.codes[CASE + k] = v; keep(); inp.setAttribute("aria-invalid", "true"); m.textContent = `Not ${v}.${q.shape ? ` The answer looks like this: ${q.shape}` : ""}`; inp.select(); return; }
          const was = all(), c = cased();
          st.ok[CASE + k] = true; st.codes[CASE + k] = v;
          win(was); tick(i); card(k);
          const fresh = c < need.case && cased() >= need.case;
          end(fresh || cased() === Q.length);
          if (!fresh && cased() < Q.length) { const n = Q.findIndex((_, j) => j > k && !st.ok[CASE + j]); const nx = n >= 0 && $(`#cq-${n}`, panel); if (nx) nx.focus({ preventScroll: true }); }
        });
      };
      Q.forEach((_, k) => card(k));
      end(false);
    }

    if (def.pre && !st.game) game(); else open(first());
  }

  return { run, moduleOf, at: () => at };
})();
