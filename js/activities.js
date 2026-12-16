/* In-browser activities: the code lab (Python challenges), the Week 5 practice inbox,
   and the Week 6 talk planner. Each calls done() once its goal is met. */
const Activities = (() => {
  const $ = (s, r) => r.querySelector(s);
  const el = (tag, props = {}, kids = []) => { const e = Object.assign(document.createElement(tag), props); kids.forEach((k) => e.append(k)); return e; };
  const note = (root, html, kind = "good") => {
    let n = $(".act-note", root);
    if (!n) { n = el("p", { className: "act-note" }); n.setAttribute("role", "status"); root.append(n); }
    n.className = "act-note " + kind;
    n.innerHTML = html;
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
      body: ["Three new levels unlock on Saturday. No need to do anything, they will show up in your game.", "Read what's new on our news page."],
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
  function realfake(root, done) {
    const esc = UI.esc, N = MAIL.length;
    const st = MAIL.map(() => ({ solved: false, tries: 0 }));
    const plain = (t) => t.replace(/\{\{|\}\}/g, "");
    const body = (m) => m.body.map((p) => "<p>" + esc(p).replace(/\{\{/g, '<mark class="flag">').replace(/\}\}/g, "</mark>") + "</p>").join("");
    const ic = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const I = {
      mail: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'), search: ic('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
      pen: ic('<path d="M4 20h4L19 9l-4-4L4 16v4z"/>'), inbox: ic('<path d="M3 13l3-8h12l3 8v6H3v-6z"/><path d="M3 13h5l1 3h6l1-3h5"/>'),
      star: ic('<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.8L12 3.5z"/>'), send: ic('<path d="M4 12l16-8-6 16-3-7-7-1z"/>'),
      file: ic('<path d="M6 3h8l4 4v14H6V3z"/><path d="M14 3v4h4"/>'), warn: ic('<path d="M12 4l9 16H3L12 4z"/><path d="M12 10v4M12 17.5v.5"/>'),
      bin: ic('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'), ok: ic('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'),
      reply: ic('<path d="M10 8L5 13l5 5M5 13h9a5 5 0 015 5"/>'), fwd: ic('<path d="M14 8l5 5-5 5M19 13h-9a5 5 0 00-5 5"/>')
    };
    const FIRST = "Links in this inbox never open. Point at one, or tap it, to see where it really goes.";
    root.innerHTML = `
      <div class="mail" role="group" aria-label="Practice inbox">
        <div class="mail-top">
          <span class="mail-brand">${I.mail}<strong>SparkMail</strong></span>
          <span class="mail-search" aria-hidden="true">${I.search}<span>Search mail</span></span>
          <span class="mail-count">Sorted <b id="mc">0</b> of ${N}</span>
          <span class="mail-me" aria-hidden="true">S</span>
        </div>
        <div class="mail-main">
          <div class="mail-side" aria-hidden="true">
            <span class="mail-compose">${I.pen}Compose</span>
            <ul>
              <li class="on">${I.inbox}<span>Inbox</span><b id="m-in">${N}</b></li>
              <li>${I.star}<span>Starred</span></li>
              <li>${I.send}<span>Sent</span></li>
              <li>${I.file}<span>Drafts</span></li>
              <li>${I.warn}<span>Spam</span><b id="m-spam"></b></li>
              <li>${I.bin}<span>Trash</span></li>
            </ul>
          </div>
          <ul class="mail-list" aria-label="Inbox"></ul>
          <article class="mail-read" aria-live="polite"></article>
        </div>
        <p class="mail-status" id="mail-status">${FIRST}</p>
      </div>`;
    const list = $(".mail-list", root), read = $(".mail-read", root), status = $("#mail-status", root);
    list.innerHTML = MAIL.map((m, i) => `<li><button type="button" class="mail-item" data-i="${i}">
        <span class="mail-from">${esc(m.name)}</span><span class="mail-time">${esc(m.time)}</span>
        <span class="mail-subj">${esc(m.subject)}</span>
        <span class="mail-snip">${esc(plain(m.body[0]))}</span><span class="mail-tag"></span></button></li>`).join("");
    const items = [...list.querySelectorAll(".mail-item")];
    function show(i) {
      const m = MAIL[i], s = st[i];
      items.forEach((b, j) => { b.setAttribute("aria-current", String(j === i)); });
      items[i].classList.add("seen");
      status.textContent = FIRST;
      status.className = "mail-status";
      read.className = "mail-read" + (s.solved ? " solved " + (m.fake ? "is-fake" : "is-real") : "");
      read.innerHTML = `
        ${s.solved
          ? `<div class="mail-verdict">${m.fake ? I.warn : I.ok}<div><strong>${m.fake ? "Phishing. Good catch, you reported it." : "Safe. This one is real, and you kept it."}</strong>${m.fake ? `<ul>${m.flags.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : `<p>${esc(m.why)}</p>`}</div></div>`
          : `<div class="mail-acts"><button type="button" class="mail-btn mail-report" data-v="fake">${I.warn}Report phishing</button><button type="button" class="mail-btn" data-v="real">${I.ok}Not phishing, keep it</button></div><p class="mail-hint" role="status"></p>`}
        <h3 class="mail-h">${esc(m.subject)}<span class="mail-chip">Inbox</span></h3>
        <div class="mail-meta"><span class="mail-avatar c${i % 6}" aria-hidden="true">${esc(m.name[0].toUpperCase())}</span>
          <div><span class="mail-name">${esc(m.name)}</span> <span class="mail-addr">&lt;${esc(m.addr)}&gt;</span><br><span class="mail-to">to me</span></div>
          <span class="mail-when">${esc(m.time)}</span></div>
        <div class="mail-body">${body(m)}${m.link ? `<p><button type="button" class="mail-link" data-url="${esc(m.link.url)}">${esc(m.link.text)}</button></p>` : ""}</div>
        <div class="mail-foot" aria-hidden="true"><span>${I.reply}Reply</span><span>${I.fwd}Forward</span></div>`;
      const link = $(".mail-link", read);
      if (link) {
        const peek = () => { status.textContent = link.dataset.url; status.className = "mail-status on"; };
        const away = () => { status.textContent = FIRST; status.className = "mail-status"; };
        ["mouseenter", "focus", "click"].forEach((ev) => link.addEventListener(ev, peek));
        ["mouseleave", "blur"].forEach((ev) => link.addEventListener(ev, away));
      }
      read.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => {
        s.tries++;
        if ((b.dataset.v === "fake") === m.fake) {
          s.solved = true;
          items[i].classList.add("sorted", m.fake ? "is-fake" : "is-real");
          $(".mail-tag", items[i]).textContent = m.fake ? "Reported" : "Kept";
          const n = st.filter((x) => x.solved).length, spam = st.filter((x, j) => x.solved && MAIL[j].fake).length;
          $("#mc", root).textContent = n;
          $("#m-in", root).textContent = N - n || "";
          $("#m-spam", root).textContent = spam || "";
          show(i);
          if (n === N) {
            const first = st.filter((x) => x.tries === 1).length;
            note(root, `Inbox sorted. You got <strong>${first} of ${N}</strong> right on your first try. ${first === N ? "Nothing gets past you." : "Read the red flags on the ones you missed."}`);
            done({ first, total: N });
          }
        } else {
          read.classList.remove("shake"); void read.offsetWidth; read.classList.add("shake");
          $(".mail-hint", read).textContent = m.fake
            ? "Look again. Who is it really from, what does it want from you, and where does the link go?"
            : "Look again. Does it ask for anything private? Is the address the real one?";
        }
      }));
    }
    list.addEventListener("click", (e) => { const b = e.target.closest(".mail-item"); if (b) show(+b.dataset.i); });
    show(0);
  }

  /* ---------- Code lab: short Python challenges that check themselves ----------
     def.challenges comes from content.js. def.pre (optional) is a warm-up game shown first.
     Progress is kept as { game, codes: [...], ok: [...] }. */
  function pylab(root, done, saved, def, draft) {
    const C = def.challenges;
    const st = { game: !!(saved && saved.game), codes: (saved && saved.codes) || [], ok: (saved && saved.ok) || [] };
    let timer = null;
    const keep = () => { clearTimeout(timer); timer = setTimeout(() => { if (draft) draft(st); }, 1500); };
    const all = () => C.every((_, i) => st.ok[i]);

    function game() {
      root.innerHTML = `<div class="lab-pre"></div>`;
      RUN[def.pre]($(".lab-pre", root), (res) => {
        st.game = true;
        if (res && res.total) st.inbox = res;   // first-try score in the practice inbox
        if (draft) draft(st);
        const row = el("div", { className: "act-row" });
        row.innerHTML = `<button type="button" class="btn"><span>On to the code lab</span></button>`;
        row.querySelector("button").addEventListener("click", () => lab(Math.max(0, C.findIndex((_, i) => !st.ok[i]))));
        root.append(row);
      });
    }

    function lab(i) {
      const c = C[i];
      root.innerHTML = `
        <ol class="lab-tabs" aria-label="Challenges">${C.map((x, j) => `<li><button type="button" data-j="${j}" class="${st.ok[j] ? "done" : ""}" ${j === i ? 'aria-current="step"' : ""}>${st.ok[j] ? UI.icon("check", 16) : ""}<span>${j + 1}. ${UI.esc(x.title)}</span></button></li>`).join("")}</ol>
        <div class="lab">
          <h3 class="lab-title">Challenge ${i + 1} of ${C.length}: ${UI.esc(c.title)}</h3>
          <p class="lab-prompt">${UI.esc(c.prompt)}</p>
          <div class="lab-editor"></div>
          <div class="act-row"><button type="button" class="btn" data-check><span>Check my code</span></button>${c.hint ? '<button type="button" class="btn-text" data-hint>Show a hint</button>' : ""}</div>
          <p class="lab-hint" hidden></p>
          <ul class="check-list" aria-live="polite"></ul>
          <div class="lab-next"></div>
        </div>`;
      const ed = PyRun.editor($(".lab-editor", root), { code: st.codes[i], starter: c.starter, onChange: (v) => { st.codes[i] = v; keep(); } });
      root.querySelectorAll("[data-j]").forEach((b) => b.addEventListener("click", () => lab(+b.dataset.j)));
      const hint = $("[data-hint]", root);
      if (hint) hint.addEventListener("click", () => { const h = $(".lab-hint", root); h.hidden = false; h.textContent = "Hint: " + c.hint; hint.hidden = true; });
      const list = $(".check-list", root), nextBox = $(".lab-next", root), btn = $("[data-check]", root);
      const showNext = () => {
        const nx = C.findIndex((_, j) => !st.ok[j]);
        nextBox.innerHTML = nx >= 0 ? `<button type="button" class="btn btn-ghost"><span>Next challenge</span></button>` : "";
        if (nx >= 0) nextBox.querySelector("button").addEventListener("click", () => lab(nx));
      };
      if (st.ok[i]) { list.innerHTML = c.checks.map((k) => `<li class="ok">${UI.icon("check", 18)}<span>${UI.esc(k.say)}</span></li>`).join(""); showNext(); }
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        list.innerHTML = `<li class="wait">Checking your code...</li>`;
        const code = ed.get();
        st.codes[i] = code;
        const res = await PyRun.check(code, c.checks);
        btn.disabled = false;
        list.innerHTML = res.map((r) => `<li class="${r.ok ? "ok" : "no"}">${UI.icon(r.ok ? "check" : "minus", 18)}<span>${UI.esc(r.say)}</span></li>`).join("");
        if (res.every((r) => r.ok)) {
          const was = all();
          st.ok[i] = true;
          const tab = root.querySelector(`[data-j="${i}"]`);
          tab.classList.add("done");
          if (all()) { note(root, "Code lab complete. Every challenge passed.", "good"); if (!was) done(st); else if (draft) draft(st); }
          else { note(root, "Challenge passed. On to the next one.", "good"); if (draft) draft(st); }
          showNext();
        } else note(root, "Not yet. Press Run to see what your code does, fix it, then check again.", "bad");
      });
    }

    if (def.pre && !st.game) game();
    else lab(Math.max(0, C.findIndex((_, i) => !st.ok[i])));
  }

  /* ---------- Week 6: plan your talk ---------- */
  function showcase(root, done, saved) {
    const s = saved || {};
    const W = window.SPARK.weeks;
    root.innerHTML = `
      <form id="sc" class="stack">
        <label class="field"><span>Which project will you present?</span>
          <select name="pick">${W.map((w) => `<option value="${w.n}">Week ${w.n}: ${UI.esc(w.task.title)}</option>`).join("")}</select></label>
        <label class="field"><span>What does your program do?</span><textarea name="what" rows="2" maxlength="200"></textarea></label>
        <label class="field"><span>One part of the code you'll explain, and how it works</span><textarea name="part" rows="2" maxlength="200"></textarea></label>
        <label class="field"><span>One bug you fixed, and how you found it</span><textarea name="bug" rows="2" maxlength="200"></textarea></label>
        <button class="btn btn-run" type="submit"><span>Save my plan</span></button>
      </form>`;
    const f = $("#sc", root);
    f.pick.value = s.pick || 6;
    ["what", "part", "bug"].forEach((k) => { if (s[k]) f.elements[k].value = s[k]; });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!f.what.value.trim() || !f.part.value.trim() || !f.bug.value.trim()) { note(root, "Fill in all three questions so you know what to say.", "bad"); return; }
      note(root, "Saved. You're ready for Showcase Day.");
      done({ pick: +f.pick.value, what: f.what.value.trim(), part: f.part.value.trim(), bug: f.bug.value.trim() });
    });
  }

  const RUN = { realfake, pylab, showcase };
  return { run: (type, root, done, saved, def, draft) => RUN[type](root, done, saved, def, draft) };
})();
