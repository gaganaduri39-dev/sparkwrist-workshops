/* In-browser activities: the code lab (Python challenges), the Week 5 practice inbox,
   and the Week 6 talk planner. Each calls done() once its goal is met.
   Every control is a Shoelace 2.20.1 component (sl-button, sl-split-panel, sl-alert, sl-menu ...);
   css/app-lab.css only lays them out and themes them through --sl-* and ::part(). */
const Activities = (() => {
  const $ = (s, r) => r.querySelector(s);
  const el = (tag, props = {}, kids = []) => { const e = Object.assign(document.createElement(tag), props); kids.forEach((k) => e.append(k)); return e; };
  // A Shoelace element draws its inside a moment after it is added, so wait for that before focusing it.
  const focusSl = (e) => {
    if (!e) return;
    const t = e.localName;
    if (!t.startsWith("sl-")) { e.focus(); return; }
    customElements.whenDefined(t).then(() => e.updateComplete).then(() => e.focus()).catch(() => {});
  };
  // Focus a line inside an sl-alert once the alert has opened (its content is hidden until then).
  const afterOpen = (alert, sel) => customElements.whenDefined("sl-alert").then(() => alert.updateComplete).then(() => { const t = $(sel, alert); if (t) t.focus(); }).catch(() => {});
  // A message under an activity (saved, or what is missing): a Shoelace alert.
  const note = (root, html, kind = "good") => {
    let n = $(".act-note", root);
    if (!n) { n = el("sl-alert", { className: "act-note" }); root.append(n); }
    n.setAttribute("variant", kind === "good" ? "success" : "warning");
    n.innerHTML = `<sl-icon slot="icon" name="${kind === "good" ? "circle-check" : "warn"}"></sl-icon><p>${html}</p>`;
    n.setAttribute("open", "");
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
  /* Layout: Gmail's inbox (message list beside the reading pane, Report phishing / Not phishing at the
     top of the open email, the link's real address at the bottom of the window), built from Shoelace:
     sl-input to search, sl-split-panel for list | email, sl-menu-item rows with an sl-avatar,
     sl-button for the two choices, sl-tooltip on the link, sl-alert for the hint and the verdict. */
  function realfake(root, done) {
    const esc = UI.esc, N = MAIL.length;
    const st = MAIL.map(() => ({ solved: false, tries: 0 }));
    const plain = (t) => t.replace(/\{\{|\}\}/g, "");
    const body = (m) => m.body.map((p) => "<p>" + esc(p).replace(/\{\{/g, '<mark class="flag">').replace(/\}\}/g, "</mark>") + "</p>").join("");
    const initial = (m) => esc(m.name.replace(/[^A-Za-z]/g, "")[0].toUpperCase());
    const FIRST = "Links in this inbox never open. Point at one, or tap it, to see where it really goes.";
    root.innerHTML = `
      <div class="inb" role="group" aria-label="Practice inbox">
        <div class="inb-top">
          <p class="inb-brand"><sl-icon name="mail"></sl-icon><strong>SparkMail</strong></p>
          <sl-input class="inb-search" label="Search mail" placeholder="Search mail" clearable autocomplete="off"></sl-input>
          <div class="inb-count">
            <p>Sorted <strong id="mc">0</strong> of ${N}</p>
            <sl-progress-bar value="0" label="Emails sorted"></sl-progress-bar>
          </div>
        </div>
        <sl-split-panel class="inb-split" position="38">
          <div slot="start" class="inb-side">
            <sl-menu class="inb-list" aria-label="Inbox"></sl-menu>
            <p class="inb-none" hidden>No emails match your search.</p>
          </div>
          <article slot="end" class="inb-read" aria-live="polite"></article>
        </sl-split-panel>
        <p class="inb-status" id="mail-status">${FIRST}</p>
      </div>`;
    const list = $(".inb-list", root), read = $(".inb-read", root), status = $("#mail-status", root);
    const bar = $(".inb-count sl-progress-bar", root), search = $(".inb-search", root), none = $(".inb-none", root);
    list.innerHTML = MAIL.map((m, i) => `
      <sl-menu-item class="inb-item" data-i="${i}" value="${i}">
        <sl-avatar slot="prefix" initials="${initial(m)}" label="" aria-hidden="true"></sl-avatar>
        <span class="inb-row"><span class="inb-from">${esc(m.name)}</span><span class="inb-time">${esc(m.time)}</span></span>
        <span class="inb-subj">${esc(m.subject)}</span>
        <span class="inb-snip">${esc(plain(m.body[0]))}</span>
        <span class="inb-tag" hidden></span>
      </sl-menu-item>`).join("");
    const items = [...list.querySelectorAll(".inb-item")];
    function show(i) {
      const m = MAIL[i], s = st[i];
      items.forEach((b, j) => { b.classList.toggle("is-current", j === i); if (j === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      items[i].classList.add("seen");
      status.textContent = FIRST;
      status.className = "inb-status";
      read.className = "inb-read" + (s.solved ? " solved " + (m.fake ? "is-fake" : "is-real") : "");
      read.innerHTML = `
        ${s.solved
          ? `<sl-alert class="inb-verdict" variant="success" open><sl-icon slot="icon" name="circle-check"></sl-icon><p class="inb-verdict-title" tabindex="-1">${m.fake ? "Phishing. Good catch, you reported it." : "Safe. This one is real, and you kept it."}</p>${m.fake ? `<p>The red flags:</p><ul>${m.flags.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : `<p>${esc(m.why)}</p>`}</sl-alert>`
          : `<div class="inb-acts">
              <sl-button variant="default" data-v="fake"><sl-icon slot="prefix" name="flag"></sl-icon>Report phishing</sl-button>
              <sl-button variant="default" data-v="real"><sl-icon slot="prefix" name="circle-check"></sl-icon>Not phishing, keep it</sl-button>
            </div>
            <sl-alert class="inb-hint" variant="primary"><sl-icon slot="icon" name="lightbulb"></sl-icon><p class="inb-hint-text"></p></sl-alert>`}
        <h3 class="inb-h">${esc(m.subject)}</h3>
        <div class="inb-meta">
          <sl-avatar initials="${initial(m)}" label="" aria-hidden="true"></sl-avatar>
          <div class="inb-who">
            <p><span class="inb-name">${esc(m.name)}</span> <span class="inb-addr">&lt;${esc(m.addr)}&gt;</span></p>
            <p class="inb-to">To me</p>
          </div>
          <p class="inb-when">${esc(m.time)}</p>
        </div>
        <div class="inb-body">${body(m)}${m.link ? `<p><sl-tooltip hoist content="${esc(m.link.url)}"><sl-button variant="text" class="inb-link" data-url="${esc(m.link.url)}">${esc(m.link.text)}</sl-button></sl-tooltip></p>` : ""}</div>`;
      const link = $(".inb-link", read);
      if (link) {
        const peek = () => { status.textContent = "This link really goes to: " + link.dataset.url; status.className = "inb-status on"; };
        const away = () => { status.textContent = FIRST; status.className = "inb-status"; };
        ["mouseenter", "sl-focus", "click"].forEach((ev) => link.addEventListener(ev, peek));
        ["mouseleave", "sl-blur"].forEach((ev) => link.addEventListener(ev, away));
      }
      read.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => {
        s.tries++;
        if ((b.dataset.v === "fake") === m.fake) {
          s.solved = true;
          items[i].classList.add("sorted", m.fake ? "is-fake" : "is-real");
          const tag = $(".inb-tag", items[i]);
          tag.innerHTML = `<sl-icon name="check"></sl-icon>${m.fake ? "Reported as phishing" : "Kept"}`;
          tag.hidden = false;
          const n = st.filter((x) => x.solved).length;
          $("#mc", root).textContent = n;
          bar.value = Math.round((n / N) * 100);
          show(i);
          afterOpen($(".inb-verdict", read), ".inb-verdict-title");
          if (n === N) {
            const first = st.filter((x) => x.tries === 1).length;
            note(root, `Inbox sorted. You got <strong>${first} of ${N}</strong> right on your first try. ${first === N ? "Nothing gets past you." : "Read the red flags on the ones you missed."}`);
            done({ first, total: N });
          }
        } else {
          $(".inb-hint-text", read).textContent = m.fake
            ? "Look again. Who is it really from, what does it want from you, and where does the link go?"
            : "Look again. Does it ask for anything private? Is the address the real one?";
          $(".inb-hint", read).setAttribute("open", "");
        }
      }));
    }
    // Pick an email: click, or the arrow keys and Enter (sl-menu does the keys).
    list.addEventListener("sl-select", (e) => {
      const it = e.detail && e.detail.item;
      if (!it) return;
      show(+it.dataset.i);
      // On a phone the email opens under the list, so bring it into view.
      if (read.getBoundingClientRect().top > window.innerHeight * 0.6) read.scrollIntoView({ block: "start" });
    });
    // Search: keep the emails whose sender, address, subject or words match.
    const filter = () => {
      const q = String(search.value || "").trim().toLowerCase();
      let shown = 0;
      items.forEach((it, i) => {
        const m = MAIL[i];
        const ok = !q || [m.name, m.addr, m.subject, plain(m.body.join(" "))].join(" ").toLowerCase().includes(q);
        it.hidden = !ok; it.inert = !ok;
        if (ok) shown++;
      });
      none.hidden = shown > 0;
    };
    ["sl-input", "sl-clear"].forEach((ev) => search.addEventListener(ev, filter));
    show(0);
  }

  /* ---------- Shoelace controls around the code editor ----------
     js/pyrun.js draws the editor (textarea, console) and keeps running it; it is not ours to edit.
     tools() puts Shoelace controls around it and drives the same editor through its own API:
     - an sl-button-group over the editor: Run (Ctrl + Enter, in an sl-tooltip; Stop while it runs) and
       Start over (asks first in an sl-dialog when the code was changed);
     - Python's errors in an sl-alert under the editor: what Python said, in code type, then plain words;
     - input() answers in an sl-input under the output.
     pyrun's own buttons, error box and answer field stay in the page, hidden (.py-sl), so pyrun's
     code paths are unchanged. Returns { tools, end } so a screen can add its own button at the end. */
  let toolSeq = 0;
  function tools(host, ed, opts = {}) {
    const esc = UI.esc;
    const py = $(".py", host);
    if (!py) return null;
    const id = ++toolSeq;
    py.classList.add("py-sl");
    const reset = $("[data-reset]", py);
    const starter = opts.starter != null ? opts.starter : null;
    const bar = el("div", { className: "sw-ed-tools" });
    bar.innerHTML = `
      <sl-button-group label="${esc(opts.label || "Run your code")}">
        <sl-tooltip hoist content="Runs your code. Keys: Ctrl + Enter">
          <sl-button variant="default" class="sw-ed-run" data-sl-run><sl-icon slot="prefix" name="play"></sl-icon><span class="sw-ed-run-label">Run</span></sl-button>
        </sl-tooltip>
        ${reset && starter != null ? `<sl-button variant="default" class="sw-ed-reset" data-sl-reset><sl-icon slot="prefix" name="loop"></sl-icon>Start over</sl-button>` : ""}
      </sl-button-group>
      <span class="sw-ed-tools-end"></span>`;
    host.insertBefore(bar, py);
    const run = $("[data-sl-run]", bar), runLabel = $(".sw-ed-run-label", bar), runIcon = $("[data-sl-run] sl-icon", bar);

    // Run turns into Stop while the code runs (pyrun marks .py.is-running).
    let running = false;
    const sync = () => {
      running = py.classList.contains("is-running");
      runLabel.textContent = running ? "Stop" : "Run";
      runIcon.setAttribute("name", running ? "square" : "play");
      run.setAttribute("variant", running ? "neutral" : "default");
    };
    new MutationObserver(sync).observe(py, { attributes: true, attributeFilter: ["class"] });
    run.addEventListener("click", () => { if (running) ed.stop(); else ed.run(); });

    // Start over: the same reset as pyrun's button, but asked in an sl-dialog instead of the browser's confirm().
    const resetBtn = $("[data-sl-reset]", bar);
    if (resetBtn) {
      const dlg = el("sl-dialog", { className: "sw-ed-dialog" });
      dlg.setAttribute("label", "Start over with the starter code?");
      dlg.innerHTML = `<p>Your changes to this code will be erased.</p>
        <sl-button slot="footer" variant="default" data-keep>Keep my code</sl-button>
        <sl-button slot="footer" variant="primary" data-erase>Start over</sl-button>`;
      host.append(dlg);
      const doReset = () => { ed.set(starter); reset.click(); };   // the code now equals the starter, so pyrun clears without asking
      resetBtn.addEventListener("click", () => { if (ed.get() === starter) doReset(); else dlg.show(); });
      $("[data-keep]", dlg).addEventListener("click", () => dlg.hide());
      $("[data-erase]", dlg).addEventListener("click", () => { dlg.hide(); doReset(); ed.focus(); });
    }

    // Python's error: copied from pyrun's (hidden) box into an sl-alert under the editor.
    const errSrc = $(".py-err", py);
    const alert = el("sl-alert", { className: "sw-ed-err" });
    alert.setAttribute("variant", "primary");
    host.insertBefore(alert, py.nextSibling);
    const mirror = () => {
      if (errSrc.hidden) { alert.removeAttribute("open"); return; }
      const raw = $(".py-raw", errSrc);
      const words = [...errSrc.querySelectorAll("p:not(.py-raw)")].map((p) => p.textContent.replace(/^\s*Something to fix\.\s*/, "")).join(" ").trim();
      alert.innerHTML = `<sl-icon slot="icon" name="lightbulb"></sl-icon>
        <p class="sw-ed-err-title">Something to fix</p>
        ${raw && raw.textContent ? `<p class="sw-ed-err-label">What Python said:</p><pre class="sw-ed-err-raw">${esc(raw.textContent)}</pre>` : ""}
        <p class="sw-ed-err-label">What it means:</p><p class="sw-ed-err-words">${esc(words)}</p>`;
      alert.setAttribute("open", "");
    };
    new MutationObserver(mirror).observe(errSrc, { attributes: true, attributeFilter: ["hidden"], childList: true, subtree: true, characterData: true });

    // input(): pyrun shows its answer form; we show an sl-input instead and hand the answer to pyrun's form.
    const askSrc = $(".py-ask", py), askIn = askSrc && $("input", askSrc);
    if (askSrc && askIn) {
      const ask = el("form", { className: "sw-ed-ask", hidden: true });
      ask.setAttribute("autocomplete", "off");
      ask.innerHTML = `<sl-input class="sw-ed-ask-in" id="sw-ask-${id}" label="Your program is asking. Type your answer, then press Enter." autocomplete="off" autocapitalize="off" spellcheck="false"></sl-input>
        <sl-button type="submit" variant="primary">Enter</sl-button>`;
      askSrc.after(ask);
      const field = $("sl-input", ask);
      ask.addEventListener("submit", (e) => {
        e.preventDefault();
        askIn.value = field.value || "";
        askSrc.requestSubmit();
      });
      new MutationObserver(() => {
        ask.hidden = askSrc.hidden;
        if (!askSrc.hidden) { field.value = ""; setTimeout(() => focusSl(field), 0); }
      }).observe(askSrc, { attributes: true, attributeFilter: ["hidden"] });
    }
    return { tools: bar, end: $(".sw-ed-tools-end", bar) };
  }

  /* ---------- Code lab: short Python challenges that check themselves ----------
     def.challenges comes from content.js. def.pre (optional) is a warm-up game shown first.
     Progress is kept as { game, codes: [...], ok: [...] }.
     Layout (css/app-lab.css): TryHackMe's split room in an sl-split-panel, the brief, checks and
     hints on the left, the editor on the right (stacked on phones). Over it: where you are
     ("Challenge 2 of 3"), an sl-progress-bar and the challenges as an sl-button-group.
     Check my code sits at the end of the editor's button row (freeCodeCamp's lower jaw). */
  function pylab(root, done, saved, def, draft) {
    const C = def.challenges;
    const st = { game: !!(saved && saved.game), codes: (saved && saved.codes) || [], ok: (saved && saved.ok) || [] };
    let timer = null;
    const keep = () => { clearTimeout(timer); timer = setTimeout(() => { if (draft) draft(st); }, 1500); };
    const all = () => C.every((_, i) => st.ok[i]);
    const esc = UI.esc;
    // One hint string, shown a sentence at a time (futurecoder's "Get another hint"). Same words, nothing added.
    const hintParts = (h) => String(h || "").split(/(?<=[.!?])\s+(?=[A-Z])/).filter((x) => x.trim());

    function game() {
      root.innerHTML = `<div class="lab-pre"></div>`;
      RUN[def.pre]($(".lab-pre", root), (res) => {
        st.game = true;
        if (res && res.total) st.inbox = res;   // first-try score in the practice inbox
        if (draft) draft(st);
        const row = el("sl-card", { className: "sw-lab-pre-next" });
        row.innerHTML = `<p>Next: ${C.length} short code challenges.</p><sl-button variant="primary" size="large">On to the code lab<sl-icon slot="suffix" name="arrow"></sl-icon></sl-button>`;
        row.querySelector("sl-button").addEventListener("click", () => lab(Math.max(0, C.findIndex((_, i) => !st.ok[i]))));
        root.append(row);
        focusSl(row.querySelector("sl-button"));
      });
    }

    function lab(i) {
      const c = C[i];
      const hints = hintParts(c.hint);
      const nDone = () => C.filter((_, j) => st.ok[j]).length;
      const badge = (k) => k === "ok" ? `<sl-badge variant="success">Passed</sl-badge>` : k === "no" ? `<sl-badge variant="neutral">Not yet</sl-badge>` : k === "wait" ? `<sl-badge variant="primary">Checking</sl-badge>` : `<sl-badge variant="neutral" class="is-quiet">Not checked</sl-badge>`;
      const row = (say, k) => `<li class="${k}"><sl-icon name="${k === "ok" ? "circle-check" : k === "wait" ? "clock" : "minus"}"></sl-icon><span class="sw-lab-check-say">${esc(say)}</span>${badge(k)}</li>`;
      root.innerHTML = `
        <div class="sw-lab-box"><div class="sw-lab">
          <div class="sw-lab-top">
            <div class="sw-lab-where">
              <p class="sw-lab-steps-count">Challenge ${i + 1} of ${C.length}</p>
              <sl-progress-bar class="sw-lab-bar" value="${Math.round((nDone() / C.length) * 100)}" label="Challenges done"></sl-progress-bar>
              <p class="sw-lab-done-words"><span class="sw-lab-done-n">${nDone()}</span> of ${C.length} done</p>
            </div>
            <nav class="sw-lab-steps" aria-label="Challenges">
              <sl-button-group label="Challenges">${C.map((x, j) => `<sl-button size="small" variant="${j === i ? "primary" : "default"}" data-j="${j}" class="sw-lab-step ${st.ok[j] ? "is-done" : ""}" ${j === i ? 'aria-current="step"' : ""}>${st.ok[j] ? '<sl-icon slot="prefix" name="check"></sl-icon>' : ""}<span class="sw-lab-step-n">${j + 1}</span><span class="sw-lab-step-name">. ${esc(x.title)}</span><span class="sr">${st.ok[j] ? ", done" : ""}</span></sl-button>`).join("")}</sl-button-group>
            </nav>
          </div>
          <sl-split-panel class="sw-lab-split" position="42">
            <div slot="start" class="sw-lab-brief">
              <div class="sw-lab-head">
                <h3 class="sw-lab-title">${esc(c.title)}</h3>
                <p class="sw-lab-prompt">${esc(c.prompt)}</p>
              </div>
              <section class="sw-lab-checks" aria-labelledby="lab-checks-h">
                <h4 id="lab-checks-h">What Check my code looks for</h4>
                <ul class="sw-lab-checklist" aria-live="polite">${c.checks.map((k) => row(k.say, "todo")).join("")}</ul>
              </section>
              <section class="sw-lab-hints" aria-labelledby="lab-hints-h">
                <h4 id="lab-hints-h">Stuck?</h4>
                <div class="sw-lab-hintlist"></div>
                ${hints.length ? `<sl-button variant="default" class="sw-lab-hint-btn" data-hint><sl-icon slot="prefix" name="lightbulb"></sl-icon><span class="sw-lab-hint-label">Show a hint</span></sl-button>` : ""}
                <p class="sw-lab-hints-done" hidden>That's every hint. Still stuck? Ask Sparky, or put your hand up and a leader will come over.</p>
                <div class="sw-lab-help">
                  <p>Sparky gives hints, not answers.</p>
                  <sl-button variant="default" size="small" class="sw-lab-sparky" data-ask-sparky><sl-icon slot="prefix" name="sparkle"></sl-icon>Ask Sparky</sl-button>
                </div>
              </section>
            </div>
            <div slot="end" class="sw-lab-code">
              <div class="lab-editor"></div>
              <sl-alert class="sw-lab-result"></sl-alert>
            </div>
          </sl-split-panel>
        </div></div>`;
      const wrap = $(".sw-lab", root);
      const host = $(".lab-editor", root);
      const ed = PyRun.editor(host, { code: st.codes[i], starter: c.starter, onChange: (v) => { st.codes[i] = v; keep(); } });
      const tb = tools(host, ed, { starter: c.starter });
      // Check my code: the one main action, at the end of the editor's button row.
      const btn = el("sl-button", { className: "sw-lab-check" });
      btn.setAttribute("variant", "primary");
      btn.setAttribute("data-check", "");
      btn.innerHTML = `<sl-icon slot="prefix" name="check"></sl-icon><span class="sw-lab-check-label">Check my code</span>`;
      tb.end.append(btn);
      root.querySelectorAll("[data-j]").forEach((b) => b.addEventListener("click", () => lab(+b.dataset.j)));

      const hint = $("[data-hint]", root), hintList = $(".sw-lab-hintlist", root);
      let shown = 0;
      if (hint) hint.addEventListener("click", () => {
        const h = el("sl-alert", { className: "sw-lab-hint" });
        h.setAttribute("variant", "neutral");
        h.innerHTML = `<sl-icon slot="icon" name="lightbulb"></sl-icon><p tabindex="-1"><strong>${hints.length > 1 ? `Hint ${shown + 1} of ${hints.length}.` : "Hint."}</strong> ${esc(hints[shown])}</p>`;
        h.setAttribute("open", "");
        hintList.append(h);
        shown++;
        if (shown >= hints.length) { hint.hidden = true; $(".sw-lab-hints-done", root).hidden = false; }
        else $(".sw-lab-hint-label", hint).textContent = "Show another hint";
        afterOpen(h, "p");
      });

      const list = $(".sw-lab-checklist", root), box = $(".sw-lab-result", root);
      const rows = (res) => res.map((r) => row(r.say, r.ok ? "ok" : "no")).join("");
      // After a pass: one main action. The next challenge, or the next task of the week once the lab is done.
      const result = (kind, title, text, focus) => {
        wrap.classList.toggle("is-passed", kind === "pass");
        btn.setAttribute("variant", kind === "pass" ? "default" : "primary");
        box.setAttribute("variant", kind === "pass" ? "success" : "primary");
        const nx = C.findIndex((_, j) => !st.ok[j]);
        const wk = document.querySelector("[data-next]");
        const action = kind !== "pass" ? ""
          : nx >= 0 ? `<sl-button variant="primary" data-go="${nx}">Next challenge: ${esc(C[nx].title)}<sl-icon slot="suffix" name="arrow"></sl-icon></sl-button>`
          : wk ? `<sl-button variant="primary" href="${esc(wk.getAttribute("href"))}">${esc(wk.textContent.trim())}<sl-icon slot="suffix" name="arrow"></sl-icon></sl-button>` : "";
        box.innerHTML = `<sl-icon slot="icon" name="${kind === "pass" ? "circle-check" : "info"}"></sl-icon><p class="sw-lab-result-title" tabindex="-1">${title}</p>${text ? `<p>${text}</p>` : ""}${action ? `<div class="sw-lab-result-actions">${action}</div>` : ""}`;
        box.setAttribute("open", "");
        const go = $("[data-go]", box);
        if (go) go.addEventListener("click", () => lab(+go.dataset.go));
        if (focus) { const a = $(".sw-lab-result-actions > *", box); if (a) focusSl(a); else afterOpen(box, ".sw-lab-result-title"); }
      };
      if (st.ok[i]) {
        list.innerHTML = rows(c.checks.map((k) => ({ say: k.say, ok: true })));
        result("pass", "You passed this challenge.", all() ? "Every challenge in this lab is done. You can still change your code and check it again." : "", false);
      }
      btn.addEventListener("click", async () => {
        if (btn.loading) return;
        btn.loading = true;
        $(".sw-lab-check-label", btn).textContent = "Checking";
        list.innerHTML = c.checks.map((k) => row(k.say, "wait")).join("");
        const code = ed.get();
        st.codes[i] = code;
        const res = await PyRun.check(code, c.checks);
        btn.loading = false;
        $(".sw-lab-check-label", btn).textContent = "Check my code";
        list.innerHTML = rows(res);
        if (res.every((r) => r.ok)) {
          const was = all();
          st.ok[i] = true;
          const tab = root.querySelector(`[data-j="${i}"]`);
          tab.classList.add("is-done");
          if (!$("sl-icon", tab)) tab.insertAdjacentHTML("afterbegin", '<sl-icon slot="prefix" name="check"></sl-icon>');
          $(".sr", tab).textContent = ", done";
          $(".sw-lab-bar", root).value = Math.round((nDone() / C.length) * 100);
          $(".sw-lab-done-n", root).textContent = nDone();
          // Python's last message came from an older run of this code, so it steps aside.
          if (!$(".py-err", root).hidden) ed.note("Your code passed every check. Press Run to see what it prints now.", "py-dim");
          if (all()) { result("pass", "Correct. Every check passed.", "That was the last challenge, so the code lab is done.", true); if (!was) done(st); else if (draft) draft(st); }
          else { result("pass", "Correct. Every check passed.", "", true); if (draft) draft(st); }
        } else {
          const n = res.filter((r) => r.ok).length;
          result("fail", `Not yet: ${n} of ${res.length} checks passed.`, "Press Run to see what your code prints. If Python shows an error, the note under the editor says what to change. Then check again.", false);
        }
      });
    }

    if (def.pre && !st.game) game();
    else lab(Math.max(0, C.findIndex((_, i) => !st.ok[i])));
  }

  /* ---------- Week 6: plan your talk ----------
     Shoelace fields (sl-select, sl-textarea) are not in form.elements, so each is read by its name.
     The same values reach done(): { pick: number, what, part, bug }. */
  function showcase(root, done, saved) {
    const s = saved || {};
    const W = window.SPARK.weeks;
    const esc = UI.esc;
    const area = (k, label) => `<sl-textarea id="sc-${k}" name="${k}" label="${label}" rows="2" resize="auto" maxlength="200" value="${esc(s[k] || "")}"></sl-textarea>`;
    root.innerHTML = `
      <form id="sc" class="sw-plan" novalidate>
        <sl-select id="sc-pick" name="pick" label="Which project will you present?" value="${esc(String(s.pick || 6))}">${W.map((w) => `<sl-option value="${w.n}">Week ${w.n}: ${esc(w.task.title)}</sl-option>`).join("")}</sl-select>
        ${area("what", "What does your program do?")}
        ${area("part", "One part of the code you'll explain, and how it works")}
        ${area("bug", "One bug you fixed, and how you found it")}
        <sl-button type="submit" variant="primary" class="sw-plan-save">Save my plan</sl-button>
      </form>`;
    const f = $("#sc", root);
    const v = (k) => String(f.querySelector(`[name="${k}"]`).value || "");
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!v("what").trim() || !v("part").trim() || !v("bug").trim()) { note(root, "Fill in all three questions so you know what to say.", "bad"); return; }
      note(root, "Saved. You're ready for Showcase Day.");
      done({ pick: +v("pick"), what: v("what").trim(), part: v("part").trim(), bug: v("bug").trim() });
    });
  }

  const RUN = { realfake, pylab, showcase };
  return { run: (type, root, done, saved, def, draft) => RUN[type](root, done, saved, def, draft), tools, focusSl };
})();
