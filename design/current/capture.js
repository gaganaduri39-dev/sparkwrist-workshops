/* Re-run: SPK_STUDENT_PASS=... SPK_LEADER_PASS=... NODE_PATH=/opt/node-tools/node_modules node design/current/capture.js [public,student1,leader,student2,quizfix]
   Groups student1 and leader write to the local demo data (turn in, grade, a made-up parent sign-up). */
/* Capture every SparkWrist screen from the local server at 1440 and 390 wide.
   Read-only toward the site code; it only uses the app like a person would (local demo data). */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = "http://localhost:4173";
const OUT = "/home/user/sparkwrist/design/current";
const MANIFEST = path.join(OUT, "captures.json");
const DB = "/home/user/sparkwrist/data/db.json";
const STUDENT = [process.env.SPK_STUDENT_NAME || "Nova7", process.env.SPK_STUDENT_PASS];
const LEADER = [process.env.SPK_LEADER_NAME || "Demo Leader", process.env.SPK_LEADER_PASS];
const DESK = { width: 1440, height: 900 }, MOB = { width: 390, height: 844 };

// Secret codes, held only in memory, never printed.
const SECRETS = (() => { const s = JSON.parse(fs.readFileSync(DB, "utf8")).settings || {}; return [s.classCode, s.leaderCode].filter(Boolean).map((x) => String(x).toLowerCase()); })();

const manifest = [];
const only = process.argv[2] ? process.argv[2].split(",") : null;
const want = (group) => !only || only.includes(group);

async function settle(page, ms = 500) {
  await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(ms);
}
async function mask(page) {
  await page.evaluate(() => {
    document.querySelectorAll("#cc, #lc, .code-big").forEach((el) => {
      if (el.dataset.masked) return;
      el.dataset.masked = "1";
      el.textContent = "\u00a0";
      Object.assign(el.style, { display: "inline-block", minWidth: "240px", minHeight: "1.1em", background: "#111111", color: "#111111", borderRadius: "4px" });
    });
  });
  const text = (await page.evaluate(() => document.body.innerText)).toLowerCase();
  if (SECRETS.some((c) => c && text.includes(c))) throw new Error("A class or leader code is visible on this screen; screenshot NOT saved.");
}
async function autoscroll(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
}
// Screenshot the current state at 1440 and/or 390, then go back to 1440.
async function shot(page, slug, meta, widths = [1440, 390], opts = {}) {
  const dir = path.join(OUT, slug);
  fs.mkdirSync(dir, { recursive: true });
  const files = [];
  for (const w of widths) {
    await page.setViewportSize(w === 390 ? MOB : DESK);
    await page.waitForTimeout(450);
    if (opts.scroll) await autoscroll(page);
    if (opts.before) await opts.before(page);
    await page.mouse.move(1, 1); // park the pointer so no hover style shows
    await page.waitForTimeout(150);
    await mask(page);
    const f = path.join(dir, `screenshot-${w}.png`);
    await page.screenshot({ path: f, fullPage: true, animations: "disabled" });
    files.push(path.basename(f));
  }
  await page.setViewportSize(DESK);
  await page.waitForTimeout(250);
  const hash = await page.evaluate(() => location.pathname + location.hash);
  manifest.push({ slug, url: hash, files, ...meta });
  console.log("captured", slug, hash, files.join(" "));
}
async function go(page, hash, waitSel) {
  await page.evaluate((h) => { location.hash = h; }, hash);
  if (waitSel) await page.waitForSelector(waitSel, { timeout: 15000 });
  await settle(page, 600);
}
async function login(page, [name, pw]) {
  await page.goto(BASE + "/app.html#/login");
  await page.waitForSelector("#f input[name=name]");
  await page.fill("#f input[name=name]", name);
  await page.fill("#f input[name=password]", pw);
  await page.click("#f button[type=submit]");
  await page.waitForFunction(() => !document.querySelector("#f input[name=password]"), null, { timeout: 15000 });
  await settle(page, 900);
}
// Press Run in an editor and answer each input() prompt in turn.
async function runEditor(page, scope, answers = []) {
  await page.click(`${scope} [data-run]`);
  for (let i = 0; i < 8; i++) {
    const state = await page.waitForFunction((s) => {
      const r = document.querySelector(s);
      if (!r) return "gone";
      const ask = r.querySelector(".py-ask");
      if (ask && !ask.hidden) return "ask";
      if (!r.querySelector(".py").classList.contains("is-running")) return "done";
      return false;
    }, scope, { timeout: 25000 }).then((h) => h.jsonValue());
    if (state !== "ask") break;
    await page.fill(`${scope} .py-ask input`, answers.length ? answers.shift() : "Fox");
    await page.press(`${scope} .py-ask input`, "Enter");
    await page.waitForTimeout(250);
  }
  await page.waitForTimeout(300);
}
async function step(name, fn) {
  try { await fn(); } catch (e) { console.log("FAILED", name, String(e.message).split("\n")[0]); manifest.push({ slug: name, error: String(e.message).split("\n")[0] }); }
}

(async () => {
  const browser = await chromium.launch();
  const newPage = async () => {
    const ctx = await browser.newContext({ viewport: DESK });
    const page = await ctx.newPage();
    page.on("dialog", (d) => d.dismiss());
    page.setDefaultTimeout(15000);
    return { ctx, page };
  };

  /* ---------- Public pages at 390 (1440 comes from Firecrawl on the live site) ---------- */
  if (want("public")) {
    const { ctx, page } = await newPage();
    for (const [slug, url] of [["home", "/index.html"], ["learn", "/learn.html"], ["food", "/food.html"], ["parents", "/parents.html"], ["order", "/order.html"], ["app-login", "/app.html#/login"]]) {
      await step(slug, async () => {
        await page.goto(BASE + url);
        await settle(page, 1200);
        await shot(page, slug, { who: "public", source: "local Playwright (390); 1440 is the Firecrawl capture of the live page" }, [390], { scroll: true });
      });
    }
    for (const [slug, hash, who] of [["app-signup", "#/signup", "student (logged out)"], ["app-signup-leader", "#/signup/leader", "leader (logged out)"]]) {
      await step(slug, async () => {
        await page.goto(BASE + "/app.html" + hash);
        await page.waitForSelector("#f");
        await settle(page, 800);
        await shot(page, slug, { who, source: "local Playwright" });
      });
    }
    // The parent sign-up form after a (made-up, local-only) submission.
    await step("order-submitted", async () => {
      await page.goto(BASE + "/order.html");
      await page.waitForSelector("#f-parent");
      await page.fill("#f-parent", "Demo Parent");
      await page.fill("#f-kid", "Sam");
      await page.selectOption("#f-grade", "7th grade");
      await page.fill("#f-email", "demo.parent@example.com");
      await page.click("#order button[type=submit]");
      await page.waitForSelector("#order-view h1", { timeout: 15000 });
      await settle(page, 600);
      await shot(page, "order-submitted", { who: "parent", source: "local Playwright; made-up local sign-up 'Demo Parent'" });
    });
    await ctx.close();
  }

  /* ---------- Student, first pass (fresh account) ---------- */
  if (want("student1")) {
    const { ctx, page } = await newPage();
    await login(page, STUDENT);
    await step("student-home-new", async () => { await go(page, "#/", ".map"); await shot(page, "student-home-new", { who: "student", note: "Nova7 before any work this run" }); });
    await step("student-path", async () => { await go(page, "#/path", ".map"); await shot(page, "student-path", { who: "student" }); });
    await step("week-1-lesson", async () => { await go(page, "#/week/1/lesson/1", ".wt"); await shot(page, "week-1-lesson", { who: "student", task: "Step by step (lesson), step 1" }); });
    await step("week-1-lesson-code", async () => {
      const total = await page.evaluate(() => +((document.querySelector(".wt-count") || {}).textContent || "").replace(/.*of\s*/, "") || 1);
      let found = 0;
      for (let i = 1; i <= total; i++) {
        await go(page, `#/week/1/lesson/${i}`, ".wt");
        if (await page.$(".wt-code .py")) { found = i; break; }
      }
      if (!found) throw new Error("no lesson step with example code");
      await runEditor(page, ".wt-code", ["Fox", "7", "blue"]);
      await shot(page, "week-1-lesson-code", { who: "student", task: `Step by step, step ${found}, example code run` });
    });
    await step("week-1-codelab-error", async () => {
      await go(page, "#/week/1/activity", ".lab-editor .py");
      await page.fill(".lab-editor textarea.py-code", `# 3 bugs are hiding here. Fix one, press Run, repeat.\nanimal = "wolf\ncolor = "red"\nprint(colour + " " + animal)\nPrint("Codename ready")\n`);
      await runEditor(page, ".lab-editor");
      await page.waitForSelector(".lab-editor .py-err:not([hidden])", { timeout: 15000 });
      await page.click("[data-check]");
      await page.waitForFunction(() => document.querySelector(".check-list li") && !document.querySelector(".check-list li.wait"), null, { timeout: 25000 });
      await settle(page, 300);
      await shot(page, "week-1-codelab-error", { who: "student", task: "Code lab, challenge 1 with the buggy starter: Run shows the error box, Check shows failing checks" });
    });
    await step("week-1-codelab-pass", async () => {
      await page.fill(".lab-editor textarea.py-code", `animal = "wolf"\ncolor = "red"\nprint(color + " " + animal)\nprint("Codename ready")\n`);
      await runEditor(page, ".lab-editor");
      await page.click("[data-check]");
      await page.waitForFunction(() => document.querySelectorAll(".check-list li.ok").length >= 3, null, { timeout: 25000 });
      await settle(page, 400);
      await shot(page, "week-1-codelab-pass", { who: "student", task: "Code lab, challenge 1 fixed: correct output and all checks passing" });
    });
    await step("week-1-drill", async () => {
      await go(page, "#/week/1/drill", ".drill-opt");
      await shot(page, "week-1-drill", { who: "student", task: "Drill, first question" });
      await page.click(".drill-opt >> nth=0");
      await page.waitForSelector("#dn", { timeout: 10000 });
      await settle(page, 300);
      await shot(page, "week-1-drill-feedback", { who: "student", task: "Drill, after answering (feedback shown)" });
    });
    await step("week-1-quiz", async () => {
      await go(page, "#/week/1/quiz", "#quiz");
      await shot(page, "week-1-quiz", { who: "student", task: "Quiz, unanswered" });
      await page.check('input[name=q0][value="1"]', { force: true });
      await page.check('input[name=q1][value="0"]', { force: true });
      await page.check('input[name=q2][value="1"]', { force: true });
      await page.click("#quiz button[type=submit]");
      await page.waitForFunction(() => (document.querySelector("#qres") || {}).textContent, null, { timeout: 10000 });
      await settle(page, 300);
      await shot(page, "week-1-quiz-result", { who: "student", task: "Quiz, submitted with 2 of 3 right (one wrong answer shown)" });
    });
    await step("week-1-project", async () => {
      await go(page, "#/week/1/takehome", "#proj-ed .py");
      await shot(page, "week-1-project", { who: "student", task: "Project, not turned in yet (starter code)" });
      await page.fill("#proj-ed textarea.py-code", `# Codename generator: asks questions and builds a secret agent codename.\n\nprint("--- CODENAME GENERATOR ---")\ncolor = input("Favorite color? ")\nanimal = input("Favorite animal? ")\n\nnumber = int(input("Favorite number? "))\nagent_number = number * 7\n\ncodename = color + " " + animal + " " + str(agent_number)\n\nprint("Welcome, agent " + codename + "!")\n`);
      await page.click("#task [data-check]");
      await page.waitForSelector("#task .check-list li.sum", { timeout: 30000 });
      await runEditor(page, "#proj-ed", ["Blue", "Fox", "6"]);
      await page.fill("#turnin textarea[name=note]", "It asks three questions and builds a secret agent codename. The hardest part was using str() to join the number.");
      await page.click("#turnin button[type=submit]");
      await page.waitForSelector("#turnin .form-ok:not([hidden])", { timeout: 20000 });
      await settle(page, 400);
      await shot(page, "week-1-project-turned-in", { who: "student", task: "Project after Check, Run and Turn in" });
    });
    await step("week-5-inbox", async () => {
      await go(page, "#/week/5/activity", ".mail-item");
      await page.click(".mail-item >> nth=0");
      await settle(page, 400);
      await shot(page, "week-5-inbox", { who: "student", task: "Week 5 code lab pre-game: practice phishing inbox, first email open" });
    });
    await step("week-6-plan-talk", async () => { await go(page, "#/week/6/activity", "#sc"); await shot(page, "week-6-plan-talk", { who: "student", task: "Week 6 activity: plan your Showcase Day talk (form)" }); });
    await step("student-playground", async () => {
      await go(page, "#/play", "#play .py");
      await runEditor(page, "#play", ["Fox"]);
      await shot(page, "student-playground", { who: "student", note: "Playground after pressing Run" });
    });
    await ctx.close();
  }

  /* ---------- Re-take of the quiz result only (pointer parked) ---------- */
  if (only && only.includes("quizfix")) {
    const { ctx, page } = await newPage();
    await login(page, STUDENT);
    await step("week-1-quiz-result", async () => {
      await go(page, "#/week/1/quiz", "#quiz");
      await page.check('input[name=q0][value="1"]', { force: true });
      await page.check('input[name=q1][value="0"]', { force: true });
      await page.check('input[name=q2][value="1"]', { force: true });
      await page.click("#quiz button[type=submit]");
      await page.waitForFunction(() => (document.querySelector("#qres") || {}).textContent, null, { timeout: 10000 });
      await settle(page, 1500);
      await shot(page, "week-1-quiz-result", { who: "student", task: "Quiz, submitted with 2 of 3 right (one wrong answer shown)" });
    });
    await ctx.close();
  }

  /* ---------- Leader ---------- */
  if (want("leader")) {
    const { ctx, page } = await newPage();
    await login(page, LEADER);
    await step("leader-hub", async () => { await go(page, "#/hub", ".week-pills"); await shot(page, "leader-hub", { who: "leader", note: "Run sheets tab, default week" }); });
    await step("leader-hub-week-3", async () => { await go(page, "#/hub/week/3", ".week-pills"); await settle(page, 800); await shot(page, "leader-hub-week-3", { who: "leader", note: "Run sheet for Week 3 (answer key loads below)" }); });
    await step("leader-hub-grade", async () => { await go(page, "#/hub/grade", ".week-pills"); await settle(page, 800); await shot(page, "leader-hub-grade", { who: "leader", note: "Grade projects queue" }); });
    await step("leader-grade-project", async () => {
      await go(page, "#/hub/grade/Nova7/1", "#gf");
      await runEditor(page, "#code", ["Blue", "Fox", "6"]);
      await page.click("#g [data-check]");
      await page.waitForFunction(() => document.querySelector("#g .check-list li") && !document.querySelector("#g .check-list li.wait"), null, { timeout: 30000 });
      const n = await page.$$eval("#gf input[type=checkbox]", (x) => x.length);
      for (let i = 0; i < n - 1; i++) await page.check(`#gf input[name=m${i}]`, { force: true });
      await page.fill("#gf textarea[name=comment]", "Great job joining the number with str(). Next, try .upper() to print the codename in capitals.");
      await settle(page, 300);
      await shot(page, "leader-grade-project", { who: "leader", note: "Grading Nova7's Week 1 project: code run, checks run, rubric ticked, feedback typed (before saving)" });
      await page.click('#gf button[value="graded"]');
      await page.waitForSelector("#gf .form-ok:not([hidden])", { timeout: 15000 });
      await settle(page, 300);
      await shot(page, "leader-grade-saved", { who: "leader", note: "Same view after Save grade" }, [1440]);
    });
    await step("leader-hub-class", async () => { await go(page, "#/hub/class", "#cc"); await settle(page, 600); await shot(page, "leader-hub-class", { who: "leader", note: "Class tab. Class code painted over with a solid box before saving." }); });
    await step("leader-hub-kid", async () => { await go(page, "#/hub/kid/Nova7", "#k table, #k .panel"); await settle(page, 600); await shot(page, "leader-hub-kid", { who: "leader", note: "One student's page (Nova7)" }); });
    await step("leader-hub-signups", async () => { await go(page, "#/hub/signups"); await page.waitForFunction(() => !/Loading/.test((document.querySelector("#s") || {}).textContent || "Loading"), null, { timeout: 15000 }).catch(() => {}); await settle(page, 600); await shot(page, "leader-hub-signups", { who: "leader", note: "Parent sign-ups tab (one made-up local sign-up)" }); });
    await step("leader-teach", async () => {
      await go(page, "#/teach/1/1", ".teach");
      await shot(page, "leader-teach", { who: "leader", note: "Teach mode, Week 1 step 1, view: Both" });
      await page.click('[data-view="screen"]'); await settle(page, 500);
      await shot(page, "leader-teach-projector", { who: "leader", note: "Teach mode, view: Projector (no script)" });
      await page.click('[data-view="notes"]'); await settle(page, 500);
      await shot(page, "leader-teach-script", { who: "leader", note: "Teach mode, view: My script (phone)" });
      await page.click('[data-view="both"]'); await settle(page, 300);
    });
    await step("leader-path", async () => { await go(page, "#/path", ".map"); await shot(page, "leader-path", { who: "leader", note: "The 6 weeks (leader nav)" }); });
    await ctx.close();
  }

  /* ---------- Student, second pass (after grading) ---------- */
  if (want("student2")) {
    const { ctx, page } = await newPage();
    await login(page, STUDENT);
    await step("student-home", async () => { await go(page, "#/", ".map"); await settle(page, 800); await shot(page, "student-home", { who: "student", note: "Dashboard after the run's Week 1 work and a graded project" }); });
    await step("student-sparky-open", async () => {
      await page.click(".sparky-fab");
      await page.waitForSelector(".sparky-panel:not([hidden])");
      await page.click(".sparky-quick button >> nth=0");
      await page.waitForFunction(() => { const m = [...document.querySelectorAll(".sparky-msg.from-bot")]; return m.length >= 2 && !m[m.length - 1].classList.contains("is-typing") && m[m.length - 1].textContent.trim(); }, null, { timeout: 15000 });
      await settle(page, 400);
      await shot(page, "student-sparky-open", { who: "student", note: "Ask Sparky panel open on the dashboard, after one quick question" });
      await page.click(".sparky-close");
    });
    await step("week-1", async () => { await go(page, "#/week/1", ".tasks"); await shot(page, "week-1", { who: "student", note: "Week 1 page after the run's work (tasks ticked), lesson open by default" }); });
    await step("week-1-project-graded", async () => { await go(page, "#/week/1/takehome", "#proj-ed .py"); await shot(page, "week-1-project-graded", { who: "student", task: "Project page showing the leader's grade and feedback" }); });
    await step("student-skills", async () => { await go(page, "#/skills"); await settle(page, 600); await shot(page, "student-skills", { who: "student" }); });
    await step("student-certificate", async () => { await go(page, "#/certificate"); await settle(page, 600); await shot(page, "student-certificate", { who: "student", note: "Locked state: Nova7 has not finished all six weeks" }); });
    await step("student-account", async () => { await go(page, "#/account", "#pw"); await shot(page, "student-account", { who: "student" }); });
    await ctx.close();
  }

  await browser.close();
  let prev = [];
  try { prev = JSON.parse(fs.readFileSync(MANIFEST, "utf8")); } catch { /* first run */ }
  const bySlug = new Map(prev.map((m) => [m.slug, m]));
  manifest.forEach((m) => bySlug.set(m.slug, Object.assign(bySlug.get(m.slug) || {}, m)));
  fs.writeFileSync(MANIFEST, JSON.stringify([...bySlug.values()], null, 1));
  console.log("done", manifest.length, "entries;", manifest.filter((m) => m.error).length, "errors");
})();
