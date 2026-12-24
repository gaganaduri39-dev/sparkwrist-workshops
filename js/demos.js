/* Six small working versions of what students build, one a week. Used on the home page (a bento grid) and on
   What we teach (one wide tile per week). They follow the rules of the real projects in js/content.js:
   five tries for the vault, a score out of 4 for the password, "Real or Fake" for the emails.

   Layout and motion ported from Magic UI (MIT, https://github.com/magicuidesign/magicui; copies in
   design/research/github/raw/magicui/):
     bento-grid.tsx     the grid and its cards (a visual on top, the title and one line under it)
     hyper-text.tsx     scramble(): letters spin through the alphabet and settle from left to right, 800ms
     animated-list.tsx  each new email springs in
     terminal.tsx       the toolkit's window, one line after another
   Buttons, fields and type are the site's own components (css/sw.css); styles for the tiles: css/demos.css.
   Nothing typed here leaves the page.

     SWDemos.tile(week, { tone, wide })  -> HTML for one tile        SWDemos.mount(root)  -> make them work */
(() => {
  const S = window.SPARK;
  if (!S || !S.weeks) return;
  const { esc } = UI;
  const still = document.documentElement.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const arrow = '<span data-icon="loop" data-icon-size="18" aria-hidden="true"></span>';

  /* hyper-text.tsx: index <= progress shows the real letter, the rest are random */
  function scramble(el, text, ms = 800) {
    cancelAnimationFrame(el._raf || 0);
    if (still) { el.textContent = text; return; }
    const t0 = performance.now(), chars = [...text];
    const step = (t) => {
      const p = Math.min((t - t0) / ms, 1), n = p * chars.length;
      el.textContent = chars.map((c, i) => (c === " " || i <= n ? c : AZ[Math.floor(Math.random() * 26)])).join("");
      if (p < 1) el._raf = requestAnimationFrame(step); else el.textContent = text;
    };
    el._raf = requestAnimationFrame(step);
  }
  // Run fn once, when el first comes into view
  const onView = (el, fn) => {
    if (still || !("IntersectionObserver" in window)) { fn(); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); } }, { threshold: 0.35 });
    io.observe(el);
  };
  const codename = () => {
    const color = pick(["Blue", "Red", "Gold", "Green", "Silver"]), animal = pick(["Fox", "Owl", "Wolf", "Tiger", "Otter", "Hawk"]);
    return `${color} ${animal} ${pick([2, 3, 4, 5, 6, 8, 9]) * 7}`.toUpperCase();   // favourite number x 7, as in the project
  };
  const caesar = (text, key) => [...text.toUpperCase()].map((c) => (AZ.includes(c) ? AZ[(AZ.indexOf(c) + key + 26) % 26] : c)).join("");
  const COMMON = ["password", "123456", "qwerty", "letmein", "iloveyou", "abc123"];
  function score(pw) {
    const rules = [
      [pw.length >= 12, "Make it 12 characters or longer."],
      [/\d/.test(pw), "Add a number."],
      [/[A-Z]/.test(pw), "Add a capital letter."],
      [!COMMON.includes(pw.toLowerCase()), "That one is on every attacker's list. Pick something else."]
    ];
    const n = pw ? rules.filter((r) => r[0]).length : 0;
    const bad = rules[3][0] ? rules.find((r) => !r[0]) : rules[3];
    return { n, rating: n >= 4 ? "Strong" : n >= 2 ? "OK" : "Weak", tip: bad ? bad[1] : "All four rules pass." };
  }

  const DEMOS = {
    1: {
      html: () => `<p class="demo-name" data-name aria-live="polite">BLUE FOX 21</p>
        <button type="button" class="sw-btn sw-btn--primary" data-go>New codename ${arrow}</button>`,
      run(box) {
        const name = box.querySelector("[data-name]");
        const go = () => scramble(name, codename());
        box.querySelector("[data-go]").addEventListener("click", go);
        onView(box, () => { if (!still) go(); });
      }
    },
    2: {
      html: () => `<div class="demo-vault-top"><p class="demo-big" data-state aria-live="polite">Locked</p><p class="demo-note" data-tries>5 tries left</p></div>
        <div class="demo-keys" role="group" aria-label="Guess a number from 1 to 20">${Array.from({ length: 20 }, (_, i) => `<button type="button" class="sw-btn sw-btn--secondary demo-key" data-n="${i + 1}">${i + 1}</button>`).join("")}</div>
        <button type="button" class="sw-btn sw-btn--primary" data-again hidden>Lock a new number ${arrow}</button>`,
      run(box) {
        const $ = (q) => box.querySelector(q), keys = [...box.querySelectorAll("[data-n]")];
        let secret, left;
        const reset = () => {
          secret = 1 + Math.floor(Math.random() * 20); left = 5;
          keys.forEach((k) => { k.disabled = false; k.classList.remove("is-hit"); });
          $("[data-state]").textContent = "Locked"; $("[data-tries]").textContent = "5 tries left";
          $("[data-again]").hidden = true; box.classList.remove("is-open");
        };
        const end = (text, note, open) => {
          $("[data-state]").textContent = text; $("[data-tries]").textContent = note;
          keys.forEach((k) => { k.disabled = true; k.classList.toggle("is-hit", +k.dataset.n === secret); });
          box.classList.toggle("is-open", open); $("[data-again]").hidden = false; $("[data-again]").focus({ preventScroll: true });
        };
        keys.forEach((k) => k.addEventListener("click", () => {
          const n = +k.dataset.n; left--;
          if (n === secret) { end("Cracked!", `The code was ${secret}. You used ${5 - left} ${5 - left === 1 ? "try" : "tries"}.`, true); return; }
          if (!left) { end("Locked for good", `The code was ${secret}.`, false); return; }
          const low = n < secret;
          keys.forEach((x) => { if (low ? +x.dataset.n <= n : +x.dataset.n >= n) x.disabled = true; });
          $("[data-state]").textContent = low ? "Too low" : "Too high";
          $("[data-tries]").textContent = `${left} ${left === 1 ? "try" : "tries"} left`;
          const next = keys.find((x) => !x.disabled); if (next && document.activeElement === document.body) next.focus({ preventScroll: true });
        }));
        $("[data-again]").addEventListener("click", () => { reset(); keys[9].focus({ preventScroll: true }); });
        reset();
      }
    },
    3: {
      html: (id) => `<p class="demo-cipher" data-out aria-live="off">PHHW DW QRRQ</p>
        <div class="demo-fields">
          <div class="sw-field"><label class="sw-label" for="${id}-msg">Your message</label><input class="sw-input" id="${id}-msg" data-msg type="text" maxlength="18" value="Meet at noon" autocomplete="off" spellcheck="false"></div>
          <div class="sw-field"><label class="sw-label" for="${id}-key">Key: <output data-keyout>3</output></label><input class="demo-range" id="${id}-key" data-key type="range" min="0" max="25" value="3"></div>
        </div>`,
      run(box) {
        const $ = (q) => box.querySelector(q), out = $("[data-out]");
        const text = () => caesar($("[data-msg]").value, +$("[data-key]").value) || " ";
        const show = () => { cancelAnimationFrame(out._raf || 0); out.textContent = text(); $("[data-keyout]").textContent = $("[data-key]").value; };
        $("[data-msg]").addEventListener("input", show); $("[data-key]").addEventListener("input", show);
        show(); onView(box, () => scramble(out, text(), 1000));
      }
    },
    4: {
      html: (id) => `<div class="demo-score"><p class="demo-big" data-rating>OK</p><p class="demo-note" data-points>2 out of 4</p></div>
        <div class="demo-bar" aria-hidden="true"><span data-bar></span></div>
        <div class="sw-field"><label class="sw-label" for="${id}-pw">Make up a password</label><input class="sw-input" id="${id}-pw" data-pw type="text" maxlength="40" value="maple7" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="${id}-tip ${id}-real"></div>
        <p class="demo-tip" id="${id}-tip" data-tip aria-live="polite"></p>
        <p class="demo-note" id="${id}-real">Never type a real one.</p>`,
      run(box) {
        const $ = (q) => box.querySelector(q);
        const show = () => {
          const r = score($("[data-pw]").value);
          $("[data-rating]").textContent = r.rating; $("[data-points]").textContent = `${r.n} out of 4`; $("[data-tip]").textContent = r.tip;
          $("[data-bar]").style.transform = `scaleX(${r.n / 4})`;
        };
        $("[data-pw]").addEventListener("input", show); show();
      }
    },
    5: {
      html: () => `<div class="demo-mail" data-mail aria-live="polite"></div>
        <div class="demo-row" data-ask><button type="button" class="sw-btn sw-btn--secondary" data-say="real">Real</button><button type="button" class="sw-btn sw-btn--primary" data-say="fake">Fake</button></div>
        <div class="demo-row" data-after hidden><button type="button" class="sw-btn sw-btn--primary" data-next>Next email <span class="sw-btn-arrow" data-icon="arrow" aria-hidden="true"></span></button></div>`,
      run(box) {
        // Shortened from the Week 5 practice inbox (js/activities.js)
        const MAIL = [
          { from: "GameHub Rewards", addr: "prizes@gamehub-g1fts.biz", text: "You won 10,000 free coins! Type your password in the next 5 minutes to claim them.", fake: true, why: "It rushes you, asks for your password, and the address is not gamehub.com." },
          { from: "Coach", addr: "coach@schoolmail.org", text: "Team, the gym is booked until 5, so practice starts at 5:00 today. Bring water.", fake: false, why: "A school address, no link, and it asks for nothing private." },
          { from: "GameHub Security", addr: "security@gamehub-acc0unt.net", text: "Confirm your password within 10 minutes or your account will be closed.", fake: true, why: "A threat and a rush, and the address says acc0unt with a zero." },
          { from: "Bridgeland Library", addr: "library@schoolmail.org", text: "Your library book is due this Friday. You can renew it at the front desk.", fake: false, why: "A real school address, no link and no rush." }
        ];
        const $ = (q) => box.querySelector(q); let i = 0;
        const show = () => {
          const m = MAIL[i];
          $("[data-mail]").innerHTML = `<div class="demo-mail-card"><p class="demo-mail-from">${esc(m.from)}</p><p class="demo-mail-addr">${esc(m.addr)}</p><p>${esc(m.text)}</p><p class="demo-mail-why" data-why hidden></p></div>`;
          $("[data-ask]").hidden = false; $("[data-after]").hidden = true;
        };
        $("[data-ask]").addEventListener("click", (e) => {
          const b = e.target.closest("[data-say]"); if (!b) return;
          const m = MAIL[i], right = (b.dataset.say === "fake") === m.fake, why = $("[data-why]");
          why.innerHTML = `<strong>${right ? "Right" : "Not quite"}, it's ${m.fake ? "fake" : "real"}.</strong> ${esc(m.why)}`; why.hidden = false;
          $("[data-ask]").hidden = true; $("[data-after]").hidden = false; $("[data-next]").focus({ preventScroll: true });
        });
        $("[data-next]").addEventListener("click", () => { i = (i + 1) % MAIL.length; show(); $('[data-say="real"]').focus({ preventScroll: true }); });
        show();
      }
    },
    6: {
      html: () => `<div class="demo-term" data-term role="log" aria-label="Toolkit output" tabindex="0"></div>
        <div class="demo-row" role="group" aria-label="Pick from the menu">${[["1", "New codename"], ["2", "Encrypt a word"], ["3", "Check a password"], ["q", "Quit"]].map(([k, t]) => `<button type="button" class="sw-btn sw-btn--secondary demo-pick" data-k="${k}" aria-label="${k}, ${t}">${k}</button>`).join("")}</div>`,
      run(box) {
        const term = box.querySelector("[data-term]"); let timers = [];
        const line = (t, c) => { const p = document.createElement("p"); p.textContent = t; if (c) p.className = c; term.append(p); term.scrollTop = term.scrollHeight; };
        const lines = (list) => { timers.forEach(clearTimeout); timers = []; list.forEach(([t, c], i) => { if (still) line(t, c); else timers.push(setTimeout(() => line(t, c), i * 160)); }); };
        const MENU = [["SECURITY TOOLKIT", "is-title"], ["1. New codename"], ["2. Encrypt a word"], ["3. Check a password"], ["q. Quit"]];
        const start = () => { term.textContent = ""; lines(MENU); };
        box.addEventListener("click", (e) => {
          const b = e.target.closest("[data-k]"); if (!b) return;
          const k = b.dataset.k;
          if (k === "q") { lines([["Pick one: q", "is-in"], ["Bye!"]]); timers.push(setTimeout(start, 1600)); return; }
          const w = pick(["PIZZA", "ROBOT", "LUNCH", "SOCCER"]), pw = pick(["maple7", "password", "Maple-Rocket-Tiger-7"]), r = score(pw);
          lines([[`Pick one: ${k}`, "is-in"], [k === "1" ? codename() : k === "2" ? `${w} becomes ${caesar(w, 3)}` : `${pw} scores ${r.n} out of 4: ${r.rating}`, "is-out"]]);
        });
        onView(box, start);
      }
    }
  };

  let seq = 0;
  /* bento-grid.tsx BentoCard: the visual, then the title and one line. The words come first in the HTML. */
  function tile(w, { tone = "white", wide = false, title, text, level = 3 } = {}) {
    const id = `demo-${w.n}-${++seq}`;
    return `<div class="demo demo--${tone}${wide ? " demo--wide" : ""}" data-demo="${w.n}">
      <div class="demo-words"><h${level}>${esc(title || `Week ${w.n}: ${w.title}`)}</h${level}><p>${esc(text || w.do || "")}</p></div>
      <div class="demo-play demo-play--${w.n}">${DEMOS[w.n].html(id)}</div>
    </div>`;
  }
  function mount(root = document) {
    root.querySelectorAll("[data-demo]").forEach((t) => { if (t.dataset.on) return; t.dataset.on = "1"; DEMOS[t.dataset.demo].run(t.querySelector(".demo-play")); });
  }
  window.SWDemos = { tile, mount };
})();
