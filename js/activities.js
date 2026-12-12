/* In-browser activities, one per week. Each calls done() once its goal is met. */
const Activities = (() => {
  const $ = (s, r) => r.querySelector(s);
  const el = (tag, props = {}, kids = []) => { const e = Object.assign(document.createElement(tag), props); kids.forEach((k) => e.append(k)); return e; };
  const note = (root, html, kind = "good") => {
    let n = $(".act-note", root);
    if (!n) { n = el("p", { className: "act-note" }); n.setAttribute("role", "status"); root.append(n); }
    n.className = "act-note " + kind;
    n.innerHTML = html;
  };
  const ARROW = {
    up: '<path d="M12 19V5m-6 6 6-6 6 6"/>',
    down: '<path d="M12 5v14m-6-6 6 6 6-6"/>',
    left: '<path d="M19 12H5m6-6-6 6 6 6"/>',
    right: '<path d="M5 12h14m-6-6 6 6-6 6"/>'
  };
  const arrow = (d) => `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ARROW[d]}</svg>`;

  /* ---------- Week 1: program the robot ---------- */
  const LEVELS = [
    { start: [0, 2], goal: [3, 2], walls: [] },
    { start: [0, 4], goal: [4, 4], walls: [[2, 4], [2, 3]] },
    { start: [0, 0], goal: [4, 4], walls: [[1, 0], [1, 1], [1, 2], [3, 4], [3, 3], [3, 2]] }
  ];
  const MOVES = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

  function robot(root, done) {
    let level = 0, prog = [], running = false;
    root.innerHTML = `
      <div class="act-split">
        <div>
          <p class="act-level">Level <strong id="lv">1</strong> of ${LEVELS.length}</p>
          <svg id="grid" class="robot-grid" viewBox="0 0 250 250" role="img" aria-label="5 by 5 grid with a robot and a flag"></svg>
        </div>
        <div>
          <p class="act-label">Add a move</p>
          <div class="move-btns">${Object.keys(MOVES).map((d) => `<button type="button" class="chip-btn" data-m="${d}">${arrow(d)}<span>${d[0].toUpperCase() + d.slice(1)}</span></button>`).join("")}</div>
          <p class="act-label">Your program <span class="muted">(click a step to remove it)</span></p>
          <ol id="prog" class="prog" aria-live="polite"></ol>
          <div class="act-row">
            <button type="button" class="btn btn-run" id="run"><span>Run</span></button>
            <button type="button" class="btn-text" id="clear">Clear</button>
          </div>
        </div>
      </div>`;
    const grid = $("#grid", root);
    const draw = (pos, crashed = false) => {
      const L = LEVELS[level];
      let s = "";
      for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) s += `<rect x="${x * 50 + 2}" y="${y * 50 + 2}" width="46" height="46" rx="8" class="cell"/>`;
      L.walls.forEach(([x, y]) => { s += `<rect x="${x * 50 + 2}" y="${y * 50 + 2}" width="46" height="46" rx="8" class="wall"/>`; });
      const [gx, gy] = L.goal;
      s += `<g transform="translate(${gx * 50 + 14} ${gy * 50 + 10})"><path d="M4 2v28" class="flag-pole"/><path d="M5 3h18l-5 6 5 6H5z" class="flag"/></g>`;
      const [rx, ry] = pos;
      s += `<g class="bot ${crashed ? "crashed" : ""}" transform="translate(${rx * 50 + 9} ${ry * 50 + 9})"><path d="M16 0v-4" class="bot-ant"/><circle cx="16" cy="-6" r="3" class="bot-tip"/><rect width="32" height="30" rx="9" class="bot-body"/><rect x="5" y="6" width="22" height="17" rx="6" class="bot-visor"/><circle cx="11" cy="13" r="3" class="bot-eye"/><circle cx="21" cy="13" r="3" class="bot-eye"/><path d="M12.5 18.5q3.5 2.6 7 0" class="bot-mouth"/></g>`;
      grid.innerHTML = s;
    };
    const renderProg = () => {
      const ol = $("#prog", root);
      ol.innerHTML = prog.length ? "" : '<li class="empty">No steps yet</li>';
      prog.forEach((m, i) => {
        const li = el("li");
        const b = el("button", { type: "button", className: "step-chip", innerHTML: `${arrow(m)}<span class="sr">${m}, step ${i + 1}. Remove</span>` });
        b.addEventListener("click", () => { if (!running) { prog.splice(i, 1); renderProg(); } });
        li.append(b);
        ol.append(li);
      });
    };
    const reset = () => { prog = []; renderProg(); draw(LEVELS[level].start); $("#lv", root).textContent = level + 1; };
    root.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => { if (!running && prog.length < 20) { prog.push(b.dataset.m); renderProg(); } }));
    $("#clear", root).addEventListener("click", () => { if (!running) { reset(); note(root, ""); } });
    $("#run", root).addEventListener("click", async () => {
      if (running || !prog.length) return;
      running = true;
      const L = LEVELS[level];
      let [x, y] = L.start;
      draw([x, y]);
      for (const m of prog) {
        await new Promise((r) => setTimeout(r, 320));
        const nx = x + MOVES[m][0], ny = y + MOVES[m][1];
        if (nx < 0 || ny < 0 || nx > 4 || ny > 4 || L.walls.some(([wx, wy]) => wx === nx && wy === ny)) {
          draw([x, y], true);
          note(root, "Bonk! The robot hit a wall. Find the step that went wrong and fix it.", "bad");
          running = false;
          return;
        }
        x = nx; y = ny;
        draw([x, y]);
      }
      running = false;
      if (x === L.goal[0] && y === L.goal[1]) {
        if (level < LEVELS.length - 1) {
          note(root, `Level ${level + 1} done. On to the next one.`);
          level++;
          setTimeout(reset, 700);
        } else {
          note(root, "All 3 levels done. You just wrote your first programs and debugged them.");
          done({});
        }
      } else {
        note(root, "Close! The robot stopped before the flag. Add the missing steps.", "bad");
      }
    });
    reset();
  }

  /* ---------- Week 2: draw with loops ---------- */
  const SHAPES = [
    { name: "a square", n: 4, turn: 90, hint: "A square has 4 corners. 360 ÷ 4 = ?" },
    { name: "a triangle", n: 3, turn: 120, hint: "A triangle has 3 corners. 360 ÷ 3 = ?" },
    { name: "a hexagon", n: 6, turn: 60, hint: "A hexagon has 6 corners. 360 ÷ 6 = ?" },
    { name: "a star", n: 5, turn: 144, hint: "Stars are tricky: repeat 5 times and turn 144." }
  ];
  function turtle(root, done) {
    let idx = 0, busy = false;
    root.innerHTML = `
      <div class="act-split">
        <div>
          <p class="act-level">Challenge <strong id="ci">1</strong> of ${SHAPES.length}: draw <strong id="cn"></strong></p>
          <canvas id="cv" class="turtle" width="560" height="560" aria-label="Drawing area"></canvas>
        </div>
        <div>
          <div class="code-block">
            <div class="cb cb-loop"><label>repeat <input id="n" type="number" min="1" max="12" value="4" inputmode="numeric"> times</label></div>
            <div class="cb cb-in"><label>move <input id="len" type="number" min="20" max="160" value="110" inputmode="numeric"> steps</label></div>
            <div class="cb cb-in"><label>turn <input id="t" type="number" min="1" max="359" value="45" inputmode="numeric"> degrees</label></div>
            <div class="cb cb-end"></div>
          </div>
          <div class="act-row">
            <button type="button" class="btn btn-run" id="draw"><span>Draw</span></button>
            <button type="button" class="btn-text" id="hint">Hint</button>
          </div>
        </div>
      </div>`;
    const cv = $("#cv", root), ctx = cv.getContext("2d");
    const css = getComputedStyle(document.documentElement);
    const setChallenge = () => { $("#ci", root).textContent = idx + 1; $("#cn", root).textContent = SHAPES[idx].name; ctx.clearRect(0, 0, 560, 560); };
    $("#hint", root).addEventListener("click", () => note(root, SHAPES[idx].hint, "info"));
    $("#draw", root).addEventListener("click", async () => {
      if (busy) return;
      busy = true;
      const n = Math.min(12, Math.max(1, parseInt($("#n", root).value, 10) || 1));
      const len = Math.min(160, Math.max(20, parseInt($("#len", root).value, 10) || 100)) * 2;
      const t = Math.min(359, Math.max(1, parseInt($("#t", root).value, 10) || 90));
      ctx.clearRect(0, 0, 560, 560);
      ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = css.getPropertyValue("--blue").trim();
      let x = 280 - len / 2, y = 380, a = 0;
      ctx.beginPath(); ctx.moveTo(x, y);
      for (let i = 0; i < n; i++) {
        x += len * Math.cos(a); y += len * Math.sin(a);
        ctx.lineTo(x, y); ctx.stroke();
        a -= (t * Math.PI) / 180;
        await new Promise((r) => setTimeout(r, 220));
      }
      busy = false;
      const S = SHAPES[idx];
      if (n === S.n && t === S.turn) {
        if (idx < SHAPES.length - 1) { note(root, `That's ${S.name}. Next challenge!`); idx++; setTimeout(setChallenge, 900); }
        else { note(root, "All 4 shapes done. One loop, one number change, totally different art."); done({}); }
      } else if ((n * t) % 360 === 0) {
        note(root, `Nice shape, but it's not ${S.name}. Check how many times you repeat.`, "bad");
      } else {
        note(root, "The shape didn't close up. Try a turn that goes into 360 evenly.", "bad");
      }
    });
    setChallenge();
  }

  /* ---------- Week 3: rules + catch game ---------- */
  const RULES = [
    { when: "When the green flag is clicked", then: "Set score to 0 and start the game" },
    { when: "When the left arrow key is pressed", then: "Move the basket left" },
    { when: "When the right arrow key is pressed", then: "Move the basket right" },
    { when: "If the apple touches the basket", then: "Add 1 point and drop a new apple" }
  ];
  function rules(root, done) {
    const opts = [...RULES.map((r) => r.then)].sort();
    root.innerHTML = `
      <ol class="rule-list">
        ${RULES.map((r, i) => `<li><span class="rule-when">${r.when}</span><span class="rule-then">then</span>
          <select data-i="${i}" aria-label="${r.when}, then"><option value="">Choose…</option>${opts.map((o) => `<option>${o}</option>`).join("")}</select></li>`).join("")}
      </ol>
      <div class="act-row"><button type="button" class="btn btn-run" id="check"><span>Check my rules</span></button></div>
      <div id="game" hidden>
        <p class="act-level">Your game works. Catch 5 apples! Score: <strong id="score">0</strong></p>
        <canvas id="gc" class="catch" width="640" height="360" tabindex="0" aria-label="Catch game. Use the left and right arrow keys or the buttons."></canvas>
        <div class="act-row">
          <button type="button" class="chip-btn" id="gl">${arrow("left")}<span>Left</span></button>
          <button type="button" class="chip-btn" id="gr">${arrow("right")}<span>Right</span></button>
        </div>
      </div>`;
    $("#check", root).addEventListener("click", () => {
      const sels = [...root.querySelectorAll("select")];
      let right = 0;
      sels.forEach((s) => { const ok = s.value === RULES[s.dataset.i].then; s.classList.toggle("ok", ok); s.classList.toggle("no", !!s.value && !ok); if (ok) right++; });
      if (right < RULES.length) { note(root, `${right} of ${RULES.length} rules are right. Fix the red ones.`, "bad"); return; }
      note(root, "All rules match. Now play your game.", "info");
      $("#game", root).hidden = false;
      play();
    });
    function play() {
      const c = $("#gc", root), g = c.getContext("2d");
      const css = getComputedStyle(document.documentElement);
      const col = (v) => css.getPropertyValue(v).trim();
      let bx = 280, ax = 100 + Math.random() * 440, ay = -20, score = 0, left = false, right = false, over = false;
      const key = (e, v) => { if (e.key === "ArrowLeft") { left = v; e.preventDefault(); } if (e.key === "ArrowRight") { right = v; e.preventDefault(); } };
      c.addEventListener("keydown", (e) => key(e, true));
      c.addEventListener("keyup", (e) => key(e, false));
      const hold = (btn, set) => {
        ["pointerdown"].forEach((ev) => btn.addEventListener(ev, () => set(true)));
        ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => btn.addEventListener(ev, () => set(false)));
      };
      hold($("#gl", root), (v) => { left = v; });
      hold($("#gr", root), (v) => { right = v; });
      c.focus();
      const tick = () => {
        if (over) return;
        if (left) bx -= 9;
        if (right) bx += 9;
        bx = Math.max(0, Math.min(560, bx));
        ay += 4.2 + score * 0.5;
        if (ay > 300 && ay < 330 && ax > bx - 10 && ax < bx + 90) {
          score++; $("#score", root).textContent = score; ay = -20; ax = 40 + Math.random() * 560;
          if (score >= 5) { over = true; note(root, "5 apples caught. You built a game out of if/then rules!"); done({}); }
        }
        if (ay > 380) { ay = -20; ax = 40 + Math.random() * 560; }
        g.clearRect(0, 0, 640, 360);
        g.fillStyle = col("--paper"); g.fillRect(0, 0, 640, 360);
        g.fillStyle = col("--coral"); g.beginPath(); g.arc(ax, ay, 16, 0, Math.PI * 2); g.fill();
        g.fillStyle = col("--navy"); g.fillRect(ax - 2, ay - 26, 4, 12);
        g.fillStyle = col("--blue"); g.beginPath(); g.roundRect(bx, 310, 80, 30, 10); g.fill();
        if (!over) requestAnimationFrame(tick);
      };
      tick();
    }
  }

  /* ---------- Week 4: crack it, then lock it ---------- */
  const shift = (s, k) => s.replace(/[a-z]/gi, (c) => { const b = c <= "Z" ? 65 : 97; return String.fromCharCode(((c.charCodeAt(0) - b + k + 260) % 26) + b); });
  const COMMON = ["password", "123456", "qwerty", "letmein", "abc123", "111111", "iloveyou", "monkey", "football", "minecraft", "roblox", "fortnite", "princess", "admin"];
  function rate(pw) {
    let pool = 0;
    if (/[a-z]/.test(pw)) pool += 26;
    if (/[A-Z]/.test(pw)) pool += 26;
    if (/\d/.test(pw)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(pw)) pool += 33;
    let bits = pw.length * Math.log2(pool || 1);
    const tips = [];
    if (COMMON.some((w) => pw.toLowerCase().includes(w))) { bits = Math.min(bits, 20); tips.push("That's one of the most common passwords. Tricksters try those first."); }
    if (/(.)\1{2,}/.test(pw)) { bits -= 10; tips.push("Lots of the same letter in a row is easy to guess."); }
    if (/(123|234|345|456|abc|qwe)/i.test(pw)) { bits -= 10; tips.push("Patterns like 123 or abc are easy to guess."); }
    if (pw && pw.length < 12) tips.push("Make it longer. Add another word.");
    bits = Math.max(0, bits);
    const lv = bits >= 95 ? 4 : bits >= 75 ? 3 : bits >= 55 ? 2 : bits >= 35 ? 1 : 0;
    return { lv, label: ["Very weak", "Weak", "Okay", "Strong", "Super strong"][lv], tips };
  }
  function codes(root, done) {
    const secret = "CODE WITH CARE", key = 3, coded = shift(secret, key);
    let cracked = false, locked = false;
    const finish = () => { if (cracked && locked) { note(root, "Both parts done. You cracked a code and built a strong password."); done({}); } };
    root.innerHTML = `
      <div class="act-part">
        <h3>1. Crack the spy's message</h3>
        <p>The spy used a Caesar cipher. Slide the shift until the bottom row helps you read it.</p>
        <p class="coded">${coded}</p>
        <label class="act-inline">Shift: <input id="k" type="range" min="1" max="25" value="1"> <strong id="kv">1</strong></label>
        <pre class="strips" id="strips" aria-label="Alphabet decoder"></pre>
        <form id="crack" class="act-row">
          <label class="field grow"><span>What does it say?</span><input id="guess" autocomplete="off"></label>
          <button class="btn btn-run" type="submit"><span>Check</span></button>
        </form>
      </div>
      <div class="act-part">
        <h3>2. Lock it with a strong password</h3>
        <p><strong>Don't type your real password.</strong> Make up a practice one using 3 or 4 random words.</p>
        <label class="field"><span>Practice password</span><input id="pw" autocomplete="off" spellcheck="false" placeholder="purple-taco-rocket"></label>
        <div class="meter" aria-hidden="true"><div id="bar"></div></div>
        <p class="meter-label" id="lab" aria-live="polite">Start typing</p>
        <ul id="tips" class="tips"></ul>
      </div>`;
    const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const strips = () => { const k = +$("#k", root).value; $("#kv", root).textContent = k; $("#strips", root).textContent = `code: ${shift(abc, k).split("").join(" ")}\nreal: ${abc.split("").join(" ")}`; };
    $("#k", root).addEventListener("input", strips);
    strips();
    $("#crack", root).addEventListener("submit", (e) => {
      e.preventDefault();
      if ($("#guess", root).value.trim().toUpperCase().replace(/\s+/g, " ") === secret) {
        if (!cracked) { cracked = true; note(root, "Cracked! The key was 3. Now do part 2.", "info"); finish(); }
      } else note(root, "Not yet. Find the shift where every code letter turns into a real word.", "bad");
    });
    $("#pw", root).addEventListener("input", (e) => {
      const r = rate(e.target.value);
      const bar = $("#bar", root);
      bar.style.width = e.target.value ? (r.lv + 1) * 20 + "%" : "0";
      bar.dataset.lv = r.lv;
      $("#lab", root).textContent = e.target.value ? r.label : "Start typing";
      $("#tips", root).replaceChildren(...r.tips.map((t) => el("li", { textContent: t })));
      if (!locked && r.lv >= 3) { locked = true; finish(); if (!cracked) note(root, "Strong password! Now crack the message in part 1.", "info"); }
    });
  }

  /* ---------- Week 5: real or fake ---------- */
  const MSGS = [
    { from: "Bridgeland Library", text: "Your book is due Friday. You can renew it at the front desk.", fake: false, why: "It doesn't ask for anything private and tells you to go in person. Real." },
    { from: "BlockCraft Rewards <prizes@b1ockcraft-gifts.biz>", text: "YOU WON 10,000 FREE COINS!!! Type your password in the next 5 minutes to claim them.", fake: true, why: "Free stuff, a rush, a weird website, and it asks for your password. Fake." },
    { from: "Mom", text: "Can you text me when practice is over?", fake: false, why: "A normal message from someone you know. Real." },
    { from: "System Alert", text: "Your tablet has 3 VIRUSES! Click here right now to clean it.", fake: true, why: "Scary pop-ups that rush you to click are tricks. Fake." },
    { from: "Class website, from your teacher", text: "Don't forget the field trip form is due Monday.", fake: false, why: "It's on your class website and doesn't ask for private info. Real." },
    { from: "gamer_kid_10", text: "I'm 10 too! Don't tell your parents we're chatting. What school do you go to?", fake: true, why: "Asking you to keep secrets from parents and asking for your school are big red flags. Tell a grown-up." }
  ];
  function realfake(root, done) {
    let right = 0;
    root.innerHTML = `<p class="act-level">Correct: <strong id="rc">0</strong> of ${MSGS.length}</p><div class="msgs"></div>`;
    const box = $(".msgs", root);
    MSGS.forEach((m) => {
      const card = el("article", { className: "msg" });
      card.innerHTML = `<p class="msg-from"></p><p class="msg-text"></p><div class="msg-btns"><button type="button" class="chip-btn" data-v="real">Real</button><button type="button" class="chip-btn" data-v="fake">Fake</button></div><p class="msg-why" aria-live="polite"></p>`;
      $(".msg-from", card).textContent = m.from;
      $(".msg-text", card).textContent = m.text;
      card.querySelectorAll("[data-v]").forEach((b) => b.addEventListener("click", () => {
        if (card.classList.contains("solved")) return;
        if ((b.dataset.v === "fake") === m.fake) {
          card.classList.add("solved");
          $(".msg-why", card).textContent = m.why;
          right++;
          $("#rc", root).textContent = right;
          if (right === MSGS.length) { note(root, "All 6 right. You can spot a trick message."); done({}); }
        } else {
          card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
          $(".msg-why", card).textContent = "Look again. Check who it's from and what it wants you to do.";
        }
      }));
      box.append(card);
    });
  }

  /* ---------- Week 6: get ready to present ---------- */
  function showcase(root, done, saved) {
    const s = saved || {};
    root.innerHTML = `
      <form id="sc">
        <label class="field"><span>Link to the Scratch project you'll present</span><input name="link" value="" placeholder="https://scratch.mit.edu/projects/..." inputmode="url"></label>
        <label class="field"><span>What does your game do?</span><textarea name="what" rows="2" maxlength="200"></textarea></label>
        <label class="field"><span>One block you used, and why</span><textarea name="block" rows="2" maxlength="200"></textarea></label>
        <label class="field"><span>One bug you fixed</span><textarea name="bug" rows="2" maxlength="200"></textarea></label>
        <button class="btn btn-run" type="submit"><span>Save my plan</span></button>
      </form>`;
    const f = $("#sc", root);
    ["link", "what", "block", "bug"].forEach((k) => { if (s[k]) f.elements[k].value = s[k]; });
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const link = f.link.value.trim();
      if (!/^https:\/\/scratch\.mit\.edu\/projects\/\d+\/?$/.test(link)) { note(root, "Paste a Scratch project link. It looks like https://scratch.mit.edu/projects/123456", "bad"); return; }
      if (!f.what.value.trim() || !f.block.value.trim() || !f.bug.value.trim()) { note(root, "Fill in all three questions so you know what to say.", "bad"); return; }
      note(root, "Saved. You're ready for Showcase Day.");
      done({ link, what: f.what.value.trim(), block: f.block.value.trim(), bug: f.bug.value.trim() });
    });
  }

  const RUN = { robot, turtle, rules, codes, realfake, showcase };
  return { run: (type, root, done, saved) => RUN[type](root, done, saved), shift };
})();
