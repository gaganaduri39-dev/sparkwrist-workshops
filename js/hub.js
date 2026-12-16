/* Leader screens: run sheets, grading, the class list and parent sign-ups.
   Routes: #/hub  #/hub/week/2  #/hub/grade  #/hub/grade/<nickname>/<week>  #/hub/class  #/hub/kid/<nickname>  #/hub/signups */
const Hub = (() => {
  const { esc, ph, icon, weekDate, thisWeek } = UI;
  const A = () => window.App;
  const S = window.SPARK;
  const $ = (s) => A().view.querySelector(s);
  const here = (re) => re.test(location.hash);
  const WK = (n) => S.weeks.find((w) => w.n === n);
  const fail = (e) => `<p class="form-error" role="alert">${esc(e.message)}</p>`;
  const post = (url, body) => Auth.api("POST", url, body);
  const load = () => Auth.api("GET", "/api/class");
  const byName = (a, b) => a.name.localeCompare(b.name);
  const chip = (k, label) => `<span class="chip chip-${k}">${esc(label)}</span>`;
  const subChip = (sub) => !sub ? chip("none", "Not turned in") : sub.status === "graded" ? chip("graded", `${sub.score} of ${sub.max}`) : sub.status === "returned" ? chip("fix", "Sent back") : chip("wait", "Needs grading");
  const tabs = (on) => `<nav class="hub-tabs" aria-label="Leader hub">
      ${[["#/hub", "Run sheets", "sheet"], ["#/hub/grade", "Grade projects", "grade"], ["#/hub/class", "Class", "class"], ["#/hub/signups", "Parent sign-ups", "signups"]].map(([h, l, k]) => `<a href="${h}" ${k === on ? 'aria-current="page"' : ""}>${l}</a>`).join("")}</nav>`;

  /* ---------- Run sheet for one week ---------- */
  function sheet(u, n) {
    const tw = thisWeek();
    const W = WK(n || tw.index + 1) || S.weeks[0];
    const total = W.plan.steps.reduce((s, x) => s + x.min, 0);
    A().render(`
      <h1 class="page-title">Leader hub</h1>
      <p class="page-sub">Everything you need to teach each week: the plan, the script, the answer key and the rubric.</p>
      ${tabs("sheet")}
      <nav class="week-pills" aria-label="Pick a week">${S.weeks.map((w) => `<a href="#/hub/week/${w.n}" ${w.n === W.n ? 'aria-current="page"' : ""}>Week ${w.n}</a>`).join("")}</nav>
      <div class="hub-grid">
        <section class="hub-main panel keep" aria-labelledby="rs">
          <p class="wk-n">Week ${W.n} run sheet${weekDate(W.n - 1) ? " · " + weekDate(W.n - 1) : ""} · about ${total} minutes</p>
          <h2 id="rs" class="h-small">${esc(W.title)}</h2>
          <p><strong>Goal:</strong> ${ph(W.learn)}</p>
          <p><strong>Students will be able to say:</strong> ${W.skills.map((k) => esc(S.skills[k].can)).join(" ")}</p>
          <p class="small muted">Standards: ${W.standards.map(esc).join("; ")} (CSTA K-12 CS Standards, Level 2)</p>
          <div class="act-row no-print"><a class="btn" href="#/teach/${W.n}/1"><span>Start teaching Week ${W.n}</span></a><button type="button" class="btn btn-ghost" data-print><span>Print run sheet</span></button><a href="#/week/${W.n}">Preview what students see</a></div>
          <h3 class="h-small">Bring</h3>
          <ul class="mats">${W.plan.materials.map((m) => `<li>${ph(m)}</li>`).join("")}</ul>
          <h3 class="h-small">Plan</h3>
          <ol class="run-steps">${W.plan.steps.map((s) => `<li><span class="min">${s.min} min</span><span>${ph(s.what)}</span></li>`).join("")}</ol>
          <h3 class="h-small">Step-by-step script</h3>
          <p class="small muted">Teach mode shows these one at a time on the projector, with the example code ready to run.</p>
          <ol class="run-steps script">${W.walkthrough.map((x, j) => `<li><span class="min">Step ${j + 1}</span><span><strong>${esc(x.title)}.</strong> ${ph(x.say || "")}${x.tip ? ` <em class="tip">Tip: ${ph(x.tip)}</em>` : ""}</span></li>`).join("")}</ol>
          <h3 class="h-small">Project: ${esc(W.task.title)}</h3>
          <p>${ph(W.task.prompt)}</p>
          <p><strong>Rubric (1 point each):</strong></p>
          <ol class="mats">${W.task.rubric.map((r) => `<li>${esc(r)}</li>`).join("")}</ol>
          <h3 class="h-small">Quiz answers</h3>
          <ol class="mats">${W.quiz.map((q) => `<li>${esc(q.q)} <strong>${esc(q.options[q.answer])}</strong></li>`).join("")}</ol>
          <div id="key"><p class="muted small">Loading the answer key...</p></div>
        </section>
        <aside class="hub-side no-print">
          <div class="panel" id="logbox"><h2 class="h-small">Session log</h2><p class="muted small">Loading...</p></div>
          <div class="panel">
            <h2 class="h-small">Before class</h2>
            <ul class="mats">
              <li>Write the class code on the board (it's under Class).</li>
              <li>Open Teach mode on the projector.</li>
              <li>Run through the project yourself once.</li>
            </ul>
          </div>
        </aside>
      </div>
      <details class="panel no-print sources"><summary><strong>Where our curriculum comes from</strong></summary><ul class="mats">${S.sources.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>`, "Leader hub");
    $("[data-print]").addEventListener("click", () => { document.body.classList.add("print-only-this"); window.print(); document.body.classList.remove("print-only-this"); });
    const mine = location.hash;

    Auth.api("GET", "/api/class/answers").then((k) => {
      if (location.hash !== mine) return;
      const key = (k.weeks || {})[W.n];
      if (!key) { $("#key").innerHTML = ""; return; }
      const labs = (W.activity.challenges || []).map((c, i) => `<h4>Code lab ${i + 1}: ${esc(c.title)}</h4><pre class="code">${esc(key.lab[i] || "")}</pre>`).join("");
      $("#key").innerHTML = `
        <h3 class="h-small">Watch for</h3>
        <ul class="mats">${key.watch.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <details class="key"><summary><strong>Answer key</strong> (only leaders can see this)</summary>
          ${labs}
          <h4>Project: ${esc(W.task.title)}</h4><pre class="code">${esc(key.project)}</pre>
        </details>`;
    }).catch(() => { if (location.hash === mine) $("#key").innerHTML = ""; });

    load().then((d) => { if (location.hash === mine) logBox(W, d); }).catch((e) => { if (location.hash === mine) $("#logbox").innerHTML = `<h2 class="h-small">Session log</h2>${fail(e)}`; });
  }
  function logBox(W, d) {
    const L = d.log[W.n] || {};
    const items = Object.values(d.log).reduce((s, x) => s + (+x.items || 0), 0);
    $("#logbox").innerHTML = `
      <h2 class="h-small">Session log</h2>
      <p class="small muted">Saved for all leaders. Use it for the FBLA report.</p>
      <form id="log" class="stack">
        <label class="field"><span>Students at Week ${W.n}</span><input name="kids" type="number" min="0" max="500" value="${esc(L.kids === 0 ? "0" : L.kids || "")}"></label>
        <label class="field"><span>Food items collected at Week ${W.n}</span><input name="items" type="number" min="0" max="5000" value="${esc(L.items === 0 ? "0" : L.items || "")}"></label>
        <label class="field"><span>Notes</span><textarea name="notes" rows="3" maxlength="500">${esc(L.notes || "")}</textarea></label>
        <button class="btn btn-sm" type="submit"><span>Save log</span></button>
        <p class="form-ok" role="status" hidden>Saved.</p>
      </form>
      <p class="small">All weeks: <strong>${items}</strong> food items logged for ${ph(S.foodBank)}. ${(L.here || []).length} marked here for Week ${W.n} on the Class page.</p>`;
    $("#log").addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = e.target;
      try { const r = await post("/api/class/log", { week: W.n, kids: f.kids.value, items: f.items.value, notes: f.notes.value }); logBox(W, Object.assign(d, { log: r.log })); $("#log .form-ok").hidden = false; }
      catch (ex) { f.insertAdjacentHTML("beforeend", fail(ex)); }
    });
  }

  /* ---------- Grading queue ---------- */
  async function grade(u, filter) {
    A().render(`<h1 class="page-title">Grade projects</h1><p class="page-sub">Every project students turn in lands here. Newest work that needs a grade is at the top.</p>${tabs("grade")}<div id="q"><p class="muted">Loading...</p></div>`, "Grade projects");
    const mine = location.hash;
    let d;
    try { d = await load(); } catch (e) { if (location.hash === mine) $("#q").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const rows = [];
    d.students.forEach((k) => Object.keys(k.subs || {}).forEach((n) => rows.push({ k, n: +n, sub: k.subs[n] })));
    const rank = { submitted: 0, returned: 1, graded: 2 };
    rows.sort((a, b) => (rank[a.sub.status] - rank[b.sub.status]) || (a.sub.status === "submitted" ? new Date(a.sub.at) - new Date(b.sub.at) : new Date(b.sub.at) - new Date(a.sub.at)));
    const wk = parseInt(filter, 10) || 0;
    const shown = wk ? rows.filter((r) => r.n === wk) : rows;
    const waiting = rows.filter((r) => r.sub.status === "submitted").length;
    $("#q").innerHTML = `
      <p class="grade-count"><strong>${waiting}</strong> project${waiting === 1 ? "" : "s"} waiting for a grade · ${rows.length} turned in so far</p>
      <nav class="week-pills" aria-label="Filter by week"><a href="#/hub/grade" ${wk ? "" : 'aria-current="page"'}>All weeks</a>${S.weeks.map((w) => `<a href="#/hub/grade/week/${w.n}" ${w.n === wk ? 'aria-current="page"' : ""}>Week ${w.n}</a>`).join("")}</nav>
      ${shown.length ? `<div class="panel"><div class="table-wrap"><table>
        <thead><tr><th>Student</th><th>Project</th><th>Turned in</th><th class="c">Auto checks</th><th>Status</th><th></th></tr></thead>
        <tbody>${shown.map((r) => `<tr>
          <td><a href="#/hub/kid/${encodeURIComponent(r.k.name)}">${esc(r.k.name)}</a><span class="muted small"> · ${esc(r.k.grade)}</span></td>
          <td>Week ${r.n}: ${esc(WK(r.n).task.title)}</td>
          <td>${esc(A().when(r.sub.at))}${r.sub.tries > 1 ? ` <span class="muted small">(try ${r.sub.tries})</span>` : ""}</td>
          <td class="c">${r.sub.auto ? `${r.sub.auto.pass}/${r.sub.auto.total}` : "–"}</td>
          <td>${subChip(r.sub)}</td>
          <td><a class="btn btn-sm ${r.sub.status === "submitted" ? "" : "btn-ghost"}" href="#/hub/grade/${encodeURIComponent(r.k.name)}/${r.n}"><span>${r.sub.status === "submitted" ? "Grade" : "Open"}</span></a></td>
        </tr>`).join("")}</tbody></table></div></div>` : `<div class="panel"><p class="muted">Nothing turned in ${wk ? "for this week " : ""}yet. Students press Turn in on each week's Project task.</p></div>`}
      <p class="small"><a href="/api/class/grades.csv" download>Download all grades as a spreadsheet (CSV)</a></p>`;
  }

  /* ---------- Grade one project ---------- */
  async function gradeOne(u, name, n) {
    const W = WK(n);
    if (!W) return A().go("#/hub/grade");
    A().render(`<a class="back" href="#/hub/grade">${icon("back", 18)} All projects</a><div id="g"><p class="muted">Loading...</p></div>`, "Grade");
    const mine = location.hash;
    let d, key = null;
    try { [d, key] = await Promise.all([load(), Auth.api("GET", "/api/class/answers").catch(() => null)]); } catch (e) { if (location.hash === mine) $("#g").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const k = d.students.find((x) => x.name.toLowerCase() === name.toLowerCase());
    const sub = k && (k.subs || {})[n];
    if (!sub) { $("#g").innerHTML = `<div class="panel"><p>${esc(name)} hasn't turned in the Week ${n} project.</p></div>`; return; }
    const T = W.task;
    const queue = [];
    d.students.forEach((x) => Object.keys(x.subs || {}).forEach((m) => { if (x.subs[m].status === "submitted" && !(x.name === k.name && +m === n)) queue.push([x.name, +m, x.subs[m].at]); }));
    queue.sort((a, b) => new Date(a[2]) - new Date(b[2]));
    const sol = key && key.weeks && key.weeks[n] ? key.weeks[n].project : "";
    $("#g").innerHTML = `
      <h1 class="page-title">${esc(k.name)}: ${esc(T.title)}</h1>
      <p class="page-sub">Week ${n} · ${esc(k.grade)} · turned in ${esc(A().when(sub.at))}${sub.tries > 1 ? ` (try ${sub.tries})` : ""} · ${subChip(sub)}</p>
      <div class="grade-grid">
        <section aria-label="The student's code">
          <div id="code"></div>
          <div class="act-row"><button type="button" class="btn btn-ghost btn-sm" data-check><span>Run the automatic checks</span></button><span class="muted small">${sub.auto ? `When turned in: ${sub.auto.pass} of ${sub.auto.total} passed.` : ""}</span></div>
          <ul class="check-list" aria-live="polite"></ul>
          <h2 class="h-small">Student's note</h2>
          <p class="note-box">${esc(sub.note || "(no note)")}</p>
          ${sol ? `<details class="key"><summary><strong>Answer key</strong></summary><pre class="code">${esc(sol)}</pre></details>` : ""}
        </section>
        <form id="gf" class="panel stack grade-form">
          <h2 class="h-small">Rubric</h2>
          <p class="small muted">Tick each one the project earns. 1 point each. Press Run on the left to try the program yourself.</p>
          <ul class="checks">${T.rubric.map((r, i) => `<li><label><input type="checkbox" name="m${i}" ${sub.marks && sub.marks[i] ? "checked" : ""}><span>${esc(r)}</span></label></li>`).join("")}</ul>
          <p class="grade-score">Score: <strong id="sc">0</strong> out of ${T.rubric.length}</p>
          <label class="field"><span>Feedback for the student</span><span class="hint">One thing they did well, and one thing to try next.</span>
            <textarea name="comment" rows="4" maxlength="600">${esc(sub.comment || "")}</textarea></label>
          ${sub.prev ? `<p class="small muted">Earlier grade: ${sub.prev.score} of ${sub.prev.max}${sub.prev.comment ? `. "${esc(sub.prev.comment)}"` : ""}</p>` : ""}
          <p class="form-error" role="alert" hidden></p>
          <div class="act-row"><button class="btn" type="submit" value="graded"><span>Save grade</span></button><button class="btn btn-ghost" type="submit" value="returned"><span>Send back to fix</span></button></div>
          <p class="form-ok" role="status" hidden></p>
        </form>
      </div>`;
    const ed = PyRun.editor($("#code"), { code: sub.code, readOnly: true, file: `${k.name}.py`, maxRows: 34 });
    const list = $(".check-list");
    const checkBtn = $("[data-check]");
    checkBtn.addEventListener("click", async () => {
      checkBtn.disabled = true;
      list.innerHTML = `<li class="wait">Checking...</li>`;
      const res = await PyRun.check(ed.get(), T.checks);
      list.innerHTML = res.map((r) => `<li class="${r.ok ? "ok" : "no"}">${icon(r.ok ? "check" : "minus", 18)}<span>${esc(r.say)}</span></li>`).join("");
      checkBtn.disabled = false;
    });
    const f = $("#gf"), marks = () => T.rubric.map((_, i) => f.elements["m" + i].checked);
    const tally = () => { $("#sc").textContent = marks().filter(Boolean).length; };
    f.addEventListener("change", tally); tally();
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = (e.submitter && e.submitter.value) || "graded";
      const err = f.querySelector(".form-error"), ok = f.querySelector(".form-ok");
      err.hidden = true; ok.hidden = true;
      if (status === "returned" && f.comment.value.trim().length < 5) { err.textContent = "Tell the student what to fix before you send it back."; err.hidden = false; f.comment.focus(); return; }
      try {
        await post("/api/class/grade", { name: k.name, week: n, marks: marks(), comment: f.comment.value.trim(), status });
        const nx = queue[0];
        ok.innerHTML = `${status === "returned" ? "Sent back to the student." : "Grade saved."} ${nx ? `<a href="#/hub/grade/${encodeURIComponent(nx[0])}/${nx[1]}">Grade the next one (${esc(nx[0])}, Week ${nx[1]})</a>` : `<a href="#/hub/grade">That was the last one. Back to all projects</a>`}`;
        ok.hidden = false;
      } catch (ex) { err.textContent = ex.message; err.hidden = false; }
    });
  }

  // A student's first-try score in the Week 5 practice inbox, or null if they have not sorted it yet.
  const inboxWeek = (S.weeks.find((w) => w.activity && w.activity.pre === "realfake") || {}).n;
  const inboxOf = (k) => { const a = ((k.progress || {})[inboxWeek] || {}).actData; return a && a.inbox && a.inbox.total ? a.inbox : null; };

  /* ---------- Class list ---------- */
  async function klass(u, wkArg) {
    A().render(`<h1 class="page-title">Class</h1><p class="page-sub">Everyone signed up for the workshops, their progress, attendance and project scores.</p>${tabs("class")}<div id="c"><p class="muted">Loading...</p></div>`, "Class");
    const mine = location.hash;
    let d;
    try { d = await load(); } catch (e) { if (location.hash === mine) $("#c").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const n = parseInt(wkArg, 10) || thisWeek().index + 1;
    const kids = d.students.slice().sort(byName);
    const present = new Set(((d.log[n] || {}).here || []));
    const keyOf = (name) => name.trim().toLowerCase().replace(/\s+/g, " ");
    $("#c").innerHTML = `
      <div class="codes">
        <div class="code-card"><p class="code-label">Class code (students need it to sign up)</p><p class="code-big" id="cc">${esc(d.classCode)}</p><button type="button" class="btn-text" data-new="class">Make a new class code</button></div>
        ${d.leaderCode ? `<div class="code-card"><p class="code-label">Leader code (only for Gagan, Krishay and Woody)</p><p class="code-big" id="lc">${esc(d.leaderCode)}</p><button type="button" class="btn-text" data-new="leader">Make a new leader code</button></div>` : ""}
      </div>
      <p class="small muted">Leaders: ${d.leaders.map((l) => esc(l.name) + (l.admin ? " (admin)" : "")).join(", ")}</p>
      <div id="flash" role="status"></div>
      <nav class="week-pills" aria-label="Attendance week">${S.weeks.map((w) => `<a href="#/hub/class/week/${w.n}" ${w.n === n ? 'aria-current="page"' : ""}>Week ${w.n}</a>`).join("")}</nav>
      <section class="panel" aria-labelledby="kd">
        <h2 id="kd" class="h-small">Students (${kids.length}) · <span id="hc">${present.size}</span> here for Week ${n}</h2>
        <p class="small muted">Tick "Here" to take attendance for Week ${n}. Dots show finished weeks. Scores are project grades. Inbox is how many Week ${inboxWeek} practice emails they got right on the first try. Click a nickname for details.</p>
        ${kids.length ? `<div class="table-wrap"><table>
          <thead><tr><th class="c">Here</th><th>Nickname</th><th>Grade</th><th>Band</th>${S.weeks.map((w) => `<th class="c">W${w.n}</th>`).join("")}<th class="c">Skills</th><th class="c">Inbox</th><th></th></tr></thead>
          <tbody>${kids.map((k) => `<tr>
            <td class="c"><input type="checkbox" class="here" data-name="${esc(k.name)}" aria-label="${esc(k.name)} is here for Week ${n}" ${present.has(keyOf(k.name)) ? "checked" : ""}></td>
            <td><a href="#/hub/kid/${encodeURIComponent(k.name)}">${esc(k.name)}</a></td><td>${esc(k.grade)}</td><td>${esc(k.band || "–")}</td>
            ${S.weeks.map((w) => { const sub = (k.subs || {})[w.n]; return `<td class="c"><span class="punch ${A().punched(k, w.n) ? "on" : ""}"></span><span class="sr">${A().punched(k, w.n) ? "week done" : "not yet"}</span>${sub ? `<a class="cell-score ${sub.status}" href="#/hub/grade/${encodeURIComponent(k.name)}/${w.n}">${sub.status === "graded" ? `${sub.score}/${sub.max}` : sub.status === "returned" ? "back" : "new"}</a>` : ""}</td>`; }).join("")}
            <td class="c">${A().masteredCount(k)}/${Object.keys(S.skills).length}</td>
            <td class="c">${inboxOf(k) ? `${inboxOf(k).first}/${inboxOf(k).total}` : "–"}</td>
            <td class="row-acts"><button type="button" class="btn-text" data-reset="${esc(k.name)}">Reset password</button></td>
          </tr>`).join("")}</tbody></table></div>` : `<p class="muted">No students yet. They make an account at the start of Week 1 with the class code above.</p>`}
      </section>
      <p class="small"><a href="/api/class/grades.csv" download>Download attendance and grades as a spreadsheet (CSV)</a> · <a href="#/hub/signups">Parent sign-ups (${d.signups})</a></p>`;
    const flash = (html) => { $("#flash").innerHTML = html; };
    A().view.querySelectorAll(".here").forEach((box) => box.addEventListener("change", async () => {
      try { const r = await post("/api/class/attendance", { week: n, name: box.dataset.name, here: box.checked }); $("#hc").textContent = r.here; }
      catch (e) { box.checked = !box.checked; flash(fail(e)); }
    }));
    A().view.querySelectorAll("[data-reset]").forEach((b) => b.addEventListener("click", async () => {
      const who = b.dataset.reset;
      if (!confirm(`Reset the password for ${who}? Their old password will stop working.`)) return;
      try { const r = await post("/api/class/reset", { name: who }); flash(`<p class="form-ok">New password for <strong>${esc(who)}</strong>: <code class="pw">${esc(r.password)}</code> Tell them in person, and have them change it under My account.</p>`); }
      catch (e) { flash(fail(e)); }
    }));
    A().view.querySelectorAll("[data-new]").forEach((b) => b.addEventListener("click", async () => {
      const which = b.dataset.new;
      if (!confirm(which === "leader" ? "Make a new leader code? The old one stops working for new leader sign-ups." : "Make a new class code? Students who haven't signed up yet will need the new one.")) return;
      try { const r = await post("/api/class/codes", { which }); $("#cc").textContent = r.classCode; if (r.leaderCode && $("#lc")) $("#lc").textContent = r.leaderCode; }
      catch (e) { flash(fail(e)); }
    }));
  }

  /* ---------- One student ---------- */
  async function kid(u, name) {
    A().render(`<a class="back" href="#/hub/class">${icon("back", 18)} Class</a><div id="k"><p class="muted">Loading...</p></div>`, name);
    const mine = location.hash;
    let d;
    try { d = await load(); } catch (e) { if (location.hash === mine) $("#k").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const k = d.students.find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!k) return A().go("#/hub/class");
    const { skill, level, punches, masteredCount, prog, stepDone, STEPS, tabName, skillsCard } = A();
    const weak = Object.keys(S.skills).filter((key) => { const st = skill(k, key); return !S.skills[key].noDrill && st.t >= 3 && st.acc < 0.6; });
    const keyOf = (x) => x.trim().toLowerCase().replace(/\s+/g, " ");
    $("#k").innerHTML = `
      <h1 class="page-title">${esc(k.name)}</h1>
      <p class="page-sub">${esc(k.grade)}${k.band ? " · band #" + esc(k.band) : ""} · ${punches(k).filter(Boolean).length} of 6 weeks done · ${masteredCount(k)} of ${Object.keys(S.skills).length} skills learned · Level ${level(k).n} (${esc(level(k).name)}), ${level(k).xp} XP</p>
      ${weak.length ? `<p class="form-error">Needs help with: ${weak.map((key) => `${esc(S.skills[key].name)} (${Math.round(skill(k, key).acc * 100)}% right)`).join(", ")}. Try a quick one-on-one and redo that week's drill together.</p>` : ""}
      <div class="panel keep">
        <h2 class="h-small">Weeks and projects</h2>
        <div class="table-wrap"><table><thead><tr><th>Week</th><th class="c">Here</th>${STEPS.map(([key]) => `<th class="c">${tabName(null, key)}</th>`).join("")}<th>Project grade</th></tr></thead>
        <tbody>${S.weeks.map((w) => { const p = prog(k, w.n), sub = (k.subs || {})[w.n]; return `<tr><td>${w.n}. ${esc(w.title)}</td><td class="c">${((d.log[w.n] || {}).here || []).includes(keyOf(k.name)) ? "Yes" : "–"}</td>${STEPS.map(([key]) => `<td class="c"><span class="punch ${stepDone(p, key) ? "on" : ""}"></span><span class="sr">${stepDone(p, key) ? "done" : "not yet"}</span></td>`).join("")}<td>${sub ? `<a href="#/hub/grade/${encodeURIComponent(k.name)}/${w.n}">${subChip(sub)}</a>` : subChip(null)}</td></tr>`; }).join("")}</tbody></table></div>
        <p class="small inbox-score"><strong>Week ${inboxWeek} practice inbox:</strong> ${inboxOf(k) ? `${inboxOf(k).first} of ${inboxOf(k).total} emails right on the first try.` : "not sorted yet."}</p>
      </div>
      <div class="panel keep">
        <h2 class="h-small">Skills</h2>
        <div class="table-wrap"><table><thead><tr><th>Skill</th><th>Week</th><th class="c">Right</th><th class="c">Tries</th><th class="c">Accuracy</th><th>Status</th></tr></thead>
        <tbody>${Object.keys(S.skills).map((key) => { const st = skill(k, key), nd = S.skills[key].noDrill; return `<tr><td>${esc(S.skills[key].name)}</td><td>${S.skills[key].week}</td><td class="c">${nd ? "–" : st.r}</td><td class="c">${nd ? "–" : st.t}</td><td class="c">${st.t && !nd ? Math.round(st.acc * 100) + "%" : "–"}</td><td>${st.status === "mastered" ? "<strong>Learned</strong>" : st.status === "practicing" ? "Practicing" : "Not started"}</td></tr>`; }).join("")}</tbody></table></div>
      </div>
      ${skillsCard(k, esc(k.name))}
      <div class="act-row no-print"><button type="button" class="btn btn-ghost" data-print><span>Print skills card</span></button><button type="button" class="btn-text" data-reset>Reset password</button><button type="button" class="btn-text danger" data-remove>Remove this student</button></div>
      <div id="flash" role="status"></div>`;
    $("[data-print]").addEventListener("click", () => window.print());
    $("[data-reset]").addEventListener("click", async () => {
      if (!confirm(`Reset the password for ${k.name}?`)) return;
      try { const r = await post("/api/class/reset", { name: k.name }); $("#flash").innerHTML = `<p class="form-ok">New password: <code class="pw">${esc(r.password)}</code> Tell them in person.</p>`; } catch (e) { $("#flash").innerHTML = fail(e); }
    });
    $("[data-remove]").addEventListener("click", async () => {
      if (!confirm(`Remove ${k.name} and all their work? This can't be undone.`)) return;
      try { await post("/api/class/remove", { name: k.name }); A().go("#/hub/class"); } catch (e) { $("#flash").innerHTML = fail(e); }
    });
  }

  /* ---------- Parent sign-ups from the homepage form ---------- */
  async function signups() {
    A().render(`<h1 class="page-title">Parent sign-ups</h1><p class="page-sub">Families who filled in the sign-up form on the website. Only leaders can see this.</p>${tabs("signups")}<div id="s"><p class="muted">Loading...</p></div>`, "Parent sign-ups");
    const mine = location.hash;
    let d;
    try { d = await Auth.api("GET", "/api/class/signups"); } catch (e) { if (location.hash === mine) $("#s").innerHTML = fail(e); return; }
    if (location.hash !== mine) return;
    const rows = d.signups.slice().reverse();
    const total = rows.reduce((s, r) => s + (+r.qty || 1), 0);
    $("#s").innerHTML = rows.length ? `
      <p class="grade-count"><strong>${rows.length}</strong> famil${rows.length === 1 ? "y" : "ies"} · <strong>${total}</strong> student${total === 1 ? "" : "s"} signed up</p>
      <div class="panel"><div class="table-wrap"><table>
        <thead><tr><th>Parent</th><th>Student</th><th>Grade</th><th>Email</th><th class="c">Students</th><th>Signed up</th><th></th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${esc(r.parent)}</td><td>${esc(r.kid)}</td><td>${esc(r.grade)}</td><td><a href="mailto:${esc(r.email)}">${esc(r.email)}</a></td><td class="c">${esc(r.qty)}</td><td>${esc(A().when(r.at))}</td><td><button type="button" class="btn-text" data-id="${esc(r.id)}">Remove</button></td></tr>`).join("")}</tbody>
      </table></div></div>
      <p class="small muted">Use these emails only to contact families about the workshops.</p>` : `<div class="panel"><p class="muted">No sign-ups yet. They appear here when a parent fills in the form on the Sign up page.</p></div>`;
    A().view.querySelectorAll("[data-id]").forEach((b) => b.addEventListener("click", async () => {
      if (!confirm("Remove this sign-up?")) return;
      try { await post("/api/class/signups/remove", { id: b.dataset.id }); signups(); } catch (e) { alert(e.message); }
    }));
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
