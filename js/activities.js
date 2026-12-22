/* In-browser activities: the code lab (Python challenges), the Week 5 practice inbox,
   and the Week 6 talk planner. Each calls done() once its goal is met.
   Every screen is a port of a shadcn/ui example (MIT, design/research/github/raw/), built from Basecoat
   1.3.0 components (btn, card, tabs, alert, badge, progress, accordion, label, select, textarea) and
   Tailwind classes; icons are our own set through UI.lucide (CHROME in js/ui.js). The code editor is CodeMirror 6 through js/pyrun.js.
   - Code lab: the Playground example (header row, Separator, Tabs, instructions beside the editor and
     its output), the check list as Card rows (cards/team-members.tsx), hints in an Accordion.
   - Practice inbox: the Mail example (js/inbox.js, design/harvest/inbox.md).
   - Talk planner: forms/profile-form.tsx (label, control, description, message, one Button). */
const Activities = (() => {
  const $ = (s, r) => r.querySelector(s);
  const esc = UI.esc, lu = UI.lucide;
  // Focus an element once it is in the page (kept for callers of Activities.focusSl).
  const focusSl = (e) => { if (e) setTimeout(() => e.focus(), 0); };
  // A message under an activity (saved, or what is missing): a Basecoat alert.
  const note = (root, html, kind = "good") => {
    let n = $(".act-note", root);
    if (!n) { n = document.createElement("div"); root.append(n); }
    n.className = "act-note alert mt-4 max-w-2xl";   // the form's reading width (max-w-2xl), not the whole column
    n.setAttribute("role", kind === "good" ? "status" : "alert");
    n.innerHTML = `${lu(kind === "good" ? "circle-check" : "circle-alert", kind === "good" ? "text-success" : "")}<h2>${html}</h2>`;
  };
  /* ---------- Week 5 practice inbox ----------
     A pretend email inbox. Students open each email and decide: report it as phishing, or keep it.
     Nothing here is real: the senders, sites and links are made up, and links never open.
     Pointing at a link shows where it really goes, like the bar at the bottom of a browser.
     In an email body, {{double curly brackets}} mark a red flag; it lights up after the student decides. */
  const MAIL = [
    { name: "Bridgeland Library", addr: "library@schoolmail.org", time: "8:02 AM", subject: "Your book is due Friday",
      body: ["Hi! This is a reminder that your library book is due this Friday.", "You can renew it at the front desk before school or at lunch."],
      fake: false, why: "A real school address, no link, no rush, and it sends you to a real place: the front desk." },
    { name: "GameHub Rewards", addr: "prizes@gamehub-g1fts.biz", time: "8:15 AM", subject: "YOU WON 10,000 FREE COINS!!!",
      body: ["Congratulations, lucky player!", "{{You have been picked to get 10,000 free coins.}} To claim them, {{type your password}} on the page below {{in the next 5 minutes}}."],
      link: { text: "Claim my coins", url: "https://gamehub.com.claim-coins.net/login" },
      fake: true, flags: ["A prize you never entered to win", "A rush: 5 minutes", "It asks for your password", "The address is gamehub-g1fts.biz, not gamehub.com", "The link really goes to claim-coins.net"] },
    { name: "Coach", addr: "coach@schoolmail.org", time: "9:40 AM", subject: "Practice moved to 5:00 today",
      body: ["Team, the gym is booked until 5, so practice starts at 5:00 today.", "Bring water. See you there."],
      fake: false, why: "It comes from a school address, asks for nothing private, and has no link." },
    { name: "GameHub Security", addr: "security@gamehub-acc0unt.net", time: "10:12 AM", subject: "Unusual sign-in. Confirm now.",
      body: ["We saw a sign-in to your account from a new device.", "{{Confirm your password within 10 minutes or your account will be closed.}}"],
      link: { text: "https://gamehub.com/login", url: "https://gamehub.com.login-check.net/" },
      fake: true, flags: ["A threat and a rush: 10 minutes or your account is closed", "The address says acc0unt, with a zero", "The link looks like gamehub.com, but it really goes to login-check.net"] },
    { name: "GameHub", addr: "news@gamehub.com", time: "11:30 AM", subject: "New levels land this weekend",
      body: ["Three new levels come out on Saturday. No need to do anything, they will show up in your game.", "Read what's new on our news page."],
      link: { text: "See what's new", url: "https://gamehub.com/news" },
      fake: false, why: "The address is the real gamehub.com, the link goes to gamehub.com, and it asks for nothing. A link by itself does not make an email fake." },
    { name: "new_friend_22", addr: "newfriend22@quickmail.co", time: "12:05 PM", subject: "oops sent my code to you",
      body: ["hey!! i typed your number by mistake and my {{login code}} got sent to your phone.", "can you {{send it to me}}? {{dont tell anyone}}, its embarrassing lol"],
      fake: true, flags: ["It asks for a login code. That code is the key to your account, not theirs", "It asks you to keep a secret", "You don't know this person"] },
    { name: "Class website", addr: "noreply@schoolmail.org", time: "1:20 PM", subject: "Field trip form due Monday",
      body: ["Don't forget: the signed field trip form is due Monday.", "You can print another copy from the class page."],
      link: { text: "Open the class page", url: "https://schoolmail.org/forms" },
      fake: false, why: "A school address and a link that really goes to schoolmail.org. It doesn't ask you to type anything private." },
    { name: "SchoolMail Help Desk", addr: "helpdesk@schoolmail-reset.org", time: "2:48 PM", subject: "Your mailbox is full",
      body: ["{{Your mailbox is full and new email is being deleted.}}", "{{Sign in today}} to keep your account."],
      link: { text: "Keep my email", url: "https://schoolmail.org.reset-now.net/" },
      fake: true, flags: ["It scares you: email is being deleted", "A rush: sign in today", "The address is schoolmail-reset.org, not schoolmail.org", "The link really goes to reset-now.net"] }
  ];

  /* Layout: the Mail example from shadcn/ui (MIT): js/inbox.js, css/app-inbox.css,
     design/harvest/inbox.md. Same emails, choices, hints, verdicts and done({ first, total }). */
  function realfake(root, done) {
    window.SparkInbox.mount(root, { mail: MAIL, onDone: done });
  }

  /* ---------- The code editor's button row ----------
     js/pyrun.js draws the whole editor now (CodeMirror 6, Basecoat buttons, output, input() field,
     error alert, Start over dialog). tools() is kept for the screens that call it: it hands back the
     editor's button row and its empty end slot, so a screen can add its own button there.
     opts.main === false makes Run a quiet button (the screen's own button is the main action). */
  function tools(host, ed, opts = {}) {
    if (!ed || !ed.bar) return null;
    if (opts.main === false && ed.main) ed.main(false);
    return { tools: ed.bar, end: ed.end };
  }

  /* ---------- Code lab: short Python challenges that check themselves ----------
     def.challenges comes from content.js. def.pre (optional) is a warm-up game shown first.
     Progress is kept as { game, codes: [...], ok: [...] }.
     Port of shadcn's Playground example (examples/playground/page.tsx): the header row (title on the
     left, progress on the right), a Separator, then Tabs for the challenges; inside, the instructions
     column beside the editor column (grid, stacked when the box is narrow: a container query).
     "What Check my code looks for" is a Card whose rows follow cards/team-members.tsx (text on the
     left, a status Badge on the right). Hints are a Basecoat Accordion, one item per hint.
     Check my code is the main button, at the end of the editor's button row. */
  function pylab(root, done, saved, def, draft) {
    const C = def.challenges;
    const st = { game: !!(saved && saved.game), codes: (saved && saved.codes) || [], ok: (saved && saved.ok) || [] };
    if (saved && saved.inbox) st.inbox = saved.inbox;   // keep the practice inbox score when the lab is reopened
    let timer = null;
    const keep = () => { clearTimeout(timer); timer = setTimeout(() => { if (draft) draft(st); }, 1500); };
    const all = () => C.every((_, i) => st.ok[i]);
    // One hint string, split into its sentences (futurecoder's "Get another hint"). Same words, nothing added.
    const hintParts = (h) => String(h || "").split(/(?<=[.!?])\s+(?=[A-Z])/).filter((x) => x.trim());
    let mo = null;

    function game() {
      root.innerHTML = `<div class="lab-pre"></div>`;
      RUN[def.pre]($(".lab-pre", root), (res) => {
        st.game = true;
        if (res && res.total && !st.inbox) st.inbox = res;   // first-try score in the practice inbox: a second go never replaces it
        if (draft) draft(st);
        const row = document.createElement("div");
        row.className = "card mt-4 sw-lab-pre-next";
        row.innerHTML = `<section class="flex flex-wrap items-center justify-between gap-3">
            <p class="font-medium">Next: ${C.length} short code challenges.</p>
            <button type="button" class="btn">On to the code lab${lu("arrow-right")}</button>
          </section>`;
        $("button", row).addEventListener("click", () => lab(Math.max(0, C.findIndex((_, i) => !st.ok[i]))));
        root.append(row);
        focusSl($("button", row));
      });
    }

    function lab(i, focusTab) {
      const c = C[i];
      const hints = hintParts(c.hint);
      const nDone = () => C.filter((_, j) => st.ok[j]).length;
      const pctDone = () => Math.round((nDone() / C.length) * 100);
      const badge = (k) => k === "ok" ? `<span class="badge">Passed</span>`
        : k === "no" ? `<span class="badge" data-variant="outline">Not yet</span>`
        : k === "wait" ? `<span class="badge" data-variant="secondary">Checking</span>`
        : `<span class="badge" data-variant="secondary">Not checked</span>`;
      const row = (say, k) => `<li class="flex items-center justify-between gap-4 ${k}">
          <span class="flex min-w-0 items-start gap-3">${lu(k === "ok" ? "circle-check" : k === "wait" ? "loader-circle" : k === "no" ? "circle-x" : "circle",
            "mt-0.5 size-5 shrink-0 " + (k === "ok" ? "text-success" : k === "wait" ? "animate-spin text-muted-foreground" : "text-muted-foreground"))}
            <span class="text-base">${esc(say)}</span></span>
          ${badge(k)}
        </li>`;
      const tab = (x, j) => `<button type="button" role="tab" id="lab-tab-${j}" aria-controls="lab-panel" aria-selected="${j === i}" tabindex="${j === i ? 0 : -1}" data-j="${j}">${st.ok[j] ? lu("check", "text-success") : ""}<span>${j + 1}. ${esc(x.title)}</span><span class="sr-only">${st.ok[j] ? ", done" : ""}</span></button>`;
      if (mo) mo.disconnect();
      // The warm-up is done: say so, with the way back in. Basecoat Item (shadcn item.tsx: ItemContent with
      // ItemTitle and ItemDescription, then ItemActions holding an outline sm Button), outline variant. On a
      // phone the actions take their own row under the words (the item wraps, as shadcn's ItemFooter does).
      const pre = def.pre && st.game ? `<article class="item sw-lab-pre-done" data-variant="outline">
            <section><h3 class="text-base">Practice inbox sorted</h3>${st.inbox && st.inbox.total ? `<p class="line-clamp-none text-base">The first time you sorted it, you got ${+st.inbox.first} of ${+st.inbox.total} right on the first try.</p>` : ""}</section>
            <aside class="max-sm:basis-full"><button type="button" class="btn" data-variant="outline" data-size="sm" data-pre-again>Sort the inbox again</button></aside>
          </article>` : "";
      root.innerHTML = `
        <div class="sw-lab @container space-y-4">
          ${pre}
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div class="grid gap-1">
              <h3 class="text-lg font-semibold">Challenge ${i + 1} of ${C.length}</h3>
              <p class="text-sm text-muted-foreground"><span data-done-n>${nDone()}</span> of ${C.length} done</p>
            </div>
            <div class="progress w-full sm:w-56" role="progressbar" aria-label="Challenges done" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pctDone()}"><span data-w="${pctDone()}"></span></div>
          </div>
          <hr role="separator">
          <div class="tabs gap-6" id="lab-tabs">
            <nav role="tablist" aria-label="Challenges" class="max-w-full justify-start overflow-x-auto">${C.map(tab).join("")}</nav>
            <div role="tabpanel" id="lab-panel" aria-labelledby="lab-tab-${i}">
              <div class="grid gap-6 @4xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                <div class="grid content-start gap-6">
                  <div class="space-y-2">
                    <h4 class="text-xl font-semibold tracking-tight">${esc(c.title)}</h4>
                    <p class="text-base leading-7">${esc(c.prompt)}</p>
                  </div>
                  <div class="card gap-4 py-4">
                    <header class="px-4"><h2 id="lab-checks-h" aria-level="5">What Check my code looks for</h2><p>Press Check my code when you think it's right.</p></header>
                    <section class="px-4"><ul class="sw-lab-checklist grid gap-4" aria-labelledby="lab-checks-h" aria-live="polite">${c.checks.map((k) => row(k.say, "todo")).join("")}</ul></section>
                  </div>
                  <div class="grid gap-2">
                    <h5 class="text-base font-semibold" id="lab-hints-h">Stuck?</h5>
                    ${hints.length ? `<section class="accordion" aria-labelledby="lab-hints-h">${hints.map((h, k) => `
                      <details class="sw-lab-hint">
                        <summary>${hints.length > 1 ? `Hint ${k + 1} of ${hints.length}` : "Show a hint"}${lu("chevron-down")}</summary>
                        <section><p class="text-base">${esc(h)}</p></section>
                      </details>`).join("")}</section>` : ""}
                    <div class="flex flex-wrap items-center gap-3 pt-2">
                      <p class="text-sm text-muted-foreground">Sparky gives hints, not answers.</p>
                      <button type="button" class="btn" data-variant="outline" data-size="sm" data-ask-sparky>${lu("message-square")}Ask Sparky</button>
                    </div>
                  </div>
                </div>
                <div class="grid min-w-0 content-start gap-4">
                  <div class="lab-editor"></div>
                  <div class="sw-lab-result" hidden></div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
      $("[data-w]", root).style.width = pctDone() + "%";
      const again = $("[data-pre-again]", root);
      if (again) again.addEventListener("click", () => { if (mo) mo.disconnect(); game(); focusSl($("[data-i]", root)); });
      const host = $(".lab-editor", root);
      const ed = PyRun.editor(host, { code: st.codes[i], starter: c.starter, main: false, label: `Your code for challenge ${i + 1}: ${c.title}`, onChange: (v) => { st.codes[i] = v; keep(); } });
      // Check my code: the one main action, at the end of the editor's button row.
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn sw-lab-check";
      btn.setAttribute("data-check", "");
      btn.innerHTML = `${lu("check")}<span class="sw-lab-check-label">Check my code</span>`;
      ed.end.append(btn);

      // Switching challenges: Basecoat's tabs set aria-selected (click, arrow keys, Home, End); draw that challenge.
      const tabs = [...root.querySelectorAll('[role="tab"]')];
      mo = new MutationObserver(() => {
        const j = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
        if (j >= 0 && j !== i) lab(j, true);
      });
      tabs.forEach((t) => mo.observe(t, { attributes: true, attributeFilter: ["aria-selected"] }));
      // On a phone the tab list can be wider than the screen: bring the picked tab into the strip (centred).
      const strip = tabs[i].parentElement;
      if (strip.scrollWidth > strip.clientWidth) {
        const tr = tabs[i].getBoundingClientRect(), sr = strip.getBoundingClientRect();
        strip.scrollLeft += tr.left - sr.left - (strip.clientWidth - tr.width) / 2;
      }
      if (focusTab) setTimeout(() => tabs[i].focus({ preventScroll: true }), 0);

      const list = $(".sw-lab-checklist", root), box = $(".sw-lab-result", root);
      const rows = (res) => res.map((r) => row(r.say, r.ok ? "ok" : "no")).join("");
      // After a pass: one main action. The next challenge, or the next task of the week once the lab is done.
      const result = (kind, title, text, focus) => {
        const pass = kind === "pass";
        if (pass) btn.setAttribute("data-variant", "outline"); else btn.removeAttribute("data-variant");
        const nx = C.findIndex((_, j) => !st.ok[j]);
        const wk = document.querySelector("[data-next]");
        const action = !pass ? ""
          : nx >= 0 ? `<button type="button" class="btn" data-go="${nx}">Next challenge: ${esc(C[nx].title)}${lu("arrow-right")}</button>`
          : wk ? `<a class="btn" href="${esc(wk.getAttribute("href"))}">${esc(wk.textContent.trim())}${lu("arrow-right")}</a>` : "";
        // The week's own Next link at the bottom steps back to outline, so the screen keeps one filled button.
        if (pass && nx < 0 && wk) wk.setAttribute("data-variant", "outline");
        box.hidden = false;
        box.innerHTML = `<div class="alert" role="status">${lu(pass ? "circle-check" : "info", pass ? "text-success" : "")}
          <h2 class="sw-lab-result-title" aria-level="5" tabindex="-1">${title}</h2>
          <section>${text ? `<p>${text}</p>` : ""}${action ? `<div class="mt-3 flex flex-wrap gap-3">${action}</div>` : ""}</section></div>`;
        const go = $("[data-go]", box);
        if (go) go.addEventListener("click", () => lab(+go.dataset.go, true));
        if (focus) { const a = $("[data-go], a.btn", box); focusSl(a || $(".sw-lab-result-title", box)); }
      };
      if (st.ok[i]) {
        list.innerHTML = rows(c.checks.map((k) => ({ say: k.say, ok: true })));
        result("pass", "You passed this challenge.", all() ? "Every challenge in this lab is done. You can still change your code and check it again." : "", false);
      }
      let checking = false;
      btn.addEventListener("click", async () => {
        if (checking) return;
        checking = true;
        // A disabled button drops keyboard focus to the page, so remember it and hand it back after the check.
        const hadFocus = document.activeElement === btn;
        btn.disabled = true;
        btn.innerHTML = `${lu("loader-circle", "animate-spin")}<span class="sw-lab-check-label">Checking…</span>`;
        list.innerHTML = c.checks.map((k) => row(k.say, "wait")).join("");
        const code = ed.get();
        st.codes[i] = code;
        const res = await PyRun.check(code, c.checks);
        checking = false;
        btn.disabled = false;
        btn.innerHTML = `${lu("check")}<span class="sw-lab-check-label">Check my code</span>`;
        list.innerHTML = rows(res);
        if (res.every((r) => r.ok)) {
          const was = all();
          st.ok[i] = true;
          const t = tabs[i];
          if (!$("svg", t)) t.insertAdjacentHTML("afterbegin", lu("check", "text-success"));
          $(".sr-only", t).textContent = ", done";
          const bar = $(".progress", root);
          bar.setAttribute("aria-valuenow", pctDone());
          $("[data-w]", bar).style.width = pctDone() + "%";
          $("[data-done-n]", root).textContent = nDone();
          // Python's last message came from an older run of this code, so it steps aside.
          if (ed.hasError()) ed.note("Your code passed every check. Press Run to see what it prints now.", "py-dim");
          if (all()) { result("pass", "Correct. Every check passed.", "That was the last challenge, so the code lab is done.", true); if (!was) done(st); else if (draft) draft(st); }
          else { result("pass", "Correct. Every check passed.", "", true); if (draft) draft(st); }
        } else {
          const n = res.filter((r) => r.ok).length;
          result("fail", `Not yet: ${n} of ${res.length} checks passed.`, "Press Run to see what your code prints. If Python shows an error, the note under Output says what to change. Then check again.", false);
          if (hadFocus && (document.activeElement === document.body || !document.activeElement)) btn.focus();
        }
      });
    }

    if (def.pre && !st.game) game();
    else lab(Math.max(0, C.findIndex((_, i) => !st.ok[i])));
  }

  /* ---------- Week 6: plan your talk ----------
     Port of shadcn's forms/profile-form.tsx: a space-y-8 form of items (Label, control, description,
     message) and one Button. A native select and Basecoat textareas, so every field is in form.elements.
     The same values reach done(): { pick: number, what, part, bug }. */
  function showcase(root, done, saved) {
    const s = saved || {};
    const W = window.SPARK.weeks;
    const pick = String(s.pick || 6);
    const area = (k, label, help) => `
        <div class="grid gap-2">
          <label class="label" for="sc-${k}">${label}</label>
          <textarea class="textarea min-h-20 resize-none text-base" id="sc-${k}" name="${k}" rows="3" maxlength="200" aria-describedby="sc-${k}-help sc-${k}-err">${esc(s[k] || "")}</textarea>
          <p class="text-sm text-muted-foreground" id="sc-${k}-help">${help}</p>
          <p class="text-sm font-medium text-destructive" id="sc-${k}-err" hidden>Write a sentence or two here.</p>
        </div>`;
    root.innerHTML = `
      <form id="sc" class="sw-plan max-w-2xl space-y-8" novalidate>
        <div class="grid gap-2">
          <label class="label" for="sc-pick">Which project will you present?</label>
          <select class="select w-full text-base" id="sc-pick" name="pick" aria-describedby="sc-pick-help">${W.map((w) => `<option value="${w.n}"${String(w.n) === pick ? " selected" : ""}>Week ${w.n}: ${esc(w.task.title)}</option>`).join("")}</select>
          <p class="text-sm text-muted-foreground" id="sc-pick-help">Pick the one you're proudest of.</p>
        </div>
        ${area("what", "What does your program do?", "One or two sentences, as if you're telling a friend.")}
        ${area("part", "One part of the code you'll explain, and how it works", "Pick a few lines and say what each one does.")}
        ${area("bug", "One bug you fixed, and how you found it", "What went wrong, and what told you where to look.")}
        <button type="submit" class="btn sw-plan-save"${s.what && s.part && s.bug ? ' data-variant="outline"' : ""}>Save my plan</button>
      </form>`;
    const f = $("#sc", root);
    const v = (k) => String(f.elements[k].value || "");
    ["what", "part", "bug"].forEach((k) => f.elements[k].addEventListener("input", () => {
      if (v(k).trim()) { f.elements[k].removeAttribute("aria-invalid"); $(`#sc-${k}-err`, root).hidden = true; }
    }));
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const empty = ["what", "part", "bug"].filter((k) => !v(k).trim());
      ["what", "part", "bug"].forEach((k) => {
        const bad = empty.includes(k);
        if (bad) f.elements[k].setAttribute("aria-invalid", "true"); else f.elements[k].removeAttribute("aria-invalid");
        $(`#sc-${k}-err`, root).hidden = !bad;
      });
      if (empty.length) { note(root, "Fill in all three questions so you know what to say.", "bad"); f.elements[empty[0]].focus(); return; }
      note(root, "Saved. You're ready for Showcase Day.");
      // Saved: the week's Next button is the main action now, so this one steps back to outline.
      $(".sw-plan-save", root).setAttribute("data-variant", "outline");
      done({ pick: +v("pick"), what: v("what").trim(), part: v("part").trim(), bug: v("bug").trim() });
    });
  }

  const RUN = { realfake, pylab, showcase };
  return { run: (type, root, done, saved, def, draft) => RUN[type](root, done, saved, def, draft), tools, focusSl };
})();
