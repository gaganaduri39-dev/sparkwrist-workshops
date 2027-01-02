/* SparkWrist Workshops API: accounts, progress, project turn-ins, grading and parent sign-ups.
 *
 * Everything is kept in one JSON file (DATA_DIR/db.json). On Railway, DATA_DIR points at a volume
 * so the data survives new deploys. No database to set up.
 *
 * Security habits (the same ones we teach in the workshops):
 *  - Passwords are never stored. Each one is salted and run through scrypt.
 *  - Logging in sets an HttpOnly cookie, so page scripts can never read the session.
 *  - Students need the class code to sign up. It lives on the server only. Nobody can sign up as a leader:
 *    leader accounts come from ADMIN_NAME / ADMIN_PASSWORD / ADMIN_ACCOUNTS on the server.
 *  - Log-in and sign-up attempts are rate limited.
 *  - Only leaders can read other people's data, and every leader route checks the role.
 */
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { promisify } = require("util");
const scrypt = promisify(crypto.scrypt);

const DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const FILE = path.join(DIR, "db.json");
const SESSION_DAYS = 30;
const MAX_BODY = 200 * 1024;
const WEEKS = 6;
const CAN_LIMIT = 3;   // each student brings 3 canned goods, so nobody can log more than 3 (js/content.js: foodItems)

let db = { users: {}, sessions: {}, settings: {}, log: {}, signups: [] };
try { db = Object.assign(db, JSON.parse(fs.readFileSync(FILE, "utf8"))); } catch { /* first run */ }

let timer = null;
function flush() {
  clearTimeout(timer); timer = null;
  try {
    fs.mkdirSync(DIR, { recursive: true });
    fs.writeFileSync(FILE + ".tmp", JSON.stringify(db));
    fs.renameSync(FILE + ".tmp", FILE);
  } catch (e) { console.error("[api] could not save data:", e.message); }
}
const save = () => { if (!timer) timer = setTimeout(flush, 250); };
process.on("SIGTERM", () => { flush(); process.exit(0); });
process.on("SIGINT", () => { flush(); process.exit(0); });

const rand = (n) => crypto.randomBytes(n).toString("base64url");
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
const keyOf = (name) => String(name || "").trim().toLowerCase().replace(/\s+/g, " ");
const str = (v, max) => String(v == null ? "" : v).slice(0, max);
const WORDS = ["amber", "banjo", "cactus", "comet", "delta", "ember", "falcon", "glacier", "harbor", "indigo", "jungle", "kiwi", "lantern", "maple", "nebula", "orbit", "pepper", "quartz", "rocket", "saturn", "tiger", "umbra", "velvet", "willow", "yonder", "zephyr"];
const word = () => WORDS[crypto.randomInt(WORDS.length)];
const newCode = (prefix) => `${prefix}-${crypto.randomInt(1000, 10000)}`;

async function hashPw(pw, salt) { return (await scrypt(String(pw), salt, 32)).toString("hex"); }
async function setPw(u, pw) { u.salt = rand(16); u.hash = await hashPw(pw, u.salt); }
async function checkPw(u, pw) {
  const h = Buffer.from(await hashPw(pw, u ? u.salt : "none"), "hex");
  const want = Buffer.from(u ? u.hash : "0".repeat(64), "hex");
  return !!u && h.length === want.length && crypto.timingSafeEqual(h, want);
}

/* First run: make the codes and the admin accounts.
   Changing an admin's password in the variables resets it, which is how you recover a lost one. */
async function boot() {
  const st = db.settings;
  if (!st.classCode) st.classCode = process.env.CLASS_CODE || newCode("SPARK");
  if (!st.leaderCode) st.leaderCode = process.env.LEADER_CODE || `LEAD-${rand(5)}`;
  // Admins come from ADMIN_NAME / ADMIN_PASSWORD, plus ADMIN_ACCOUNTS="Name:password,Name:password".
  const wanted = [];
  if (process.env.ADMIN_PASSWORD) wanted.push([str(process.env.ADMIN_NAME || "admin", 20).trim(), process.env.ADMIN_PASSWORD]);
  String(process.env.ADMIN_ACCOUNTS || "").split(",").forEach((pair) => {
    const i = pair.indexOf(":");
    if (i > 0) wanted.push([str(pair.slice(0, i), 20).trim(), pair.slice(i + 1).trim()]);
  });
  st.adminSeeds = st.adminSeeds || {};
  for (const [name, pw] of wanted) {
    const k = keyOf(name), tag = sha(name + "\n" + pw);
    if (!k || pw.length < 10 || st.adminSeeds[k] === tag || (k === keyOf(process.env.ADMIN_NAME || "admin") && st.adminSeed === tag)) continue;
    const u = db.users[k] || (db.users[k] = { key: k, name, createdAt: new Date().toISOString(), state: {}, subs: {} });
    u.role = "leader"; u.admin = true;
    await setPw(u, pw);
    endSessions(k);
    st.adminSeeds[k] = tag;
    console.log(`[api] admin account "${name}" is ready.`);
  }
  if (!wanted.length && !Object.values(db.users).some((u) => u.admin)) console.log("[api] no ADMIN_PASSWORD set, so there is no admin account yet.");
  flush();
}
const ready = boot();
// A record of each account also goes to MySQL when MYSQL_URL is set (accounts-db.js). This file's data stays the
// source: nothing here ever reads from MySQL or waits for it.
const track = require("./accounts-db.js");
ready.then(() => track.start(() => db.users), () => {});

/* ---------- small helpers ---------- */
const hits = new Map();
function limited(req, bucket, max, minutes, countRefused = true) {
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").split(",")[0].trim();
  const k = bucket + "|" + ip, now = Date.now();
  const list = (hits.get(k) || []).filter((t) => now - t < minutes * 60000);
  const over = list.length >= max;
  if (!over || countRefused) list.push(now);
  hits.set(k, list);
  if (hits.size > 5000) hits.clear();
  return over;
}
class Fail extends Error { constructor(code, msg) { super(msg); this.code = code; } }
const need = (ok, code, msg) => { if (!ok) throw new Fail(code, msg); };

function body(req) {
  return new Promise((resolve, reject) => {
    if (!/^application\/json/i.test(req.headers["content-type"] || "")) return reject(new Fail(415, "Send JSON."));
    let size = 0; const chunks = [];
    req.on("data", (c) => { size += c.length; if (size > MAX_BODY) { reject(new Fail(413, "That's too big to save.")); req.destroy(); } else chunks.push(c); });
    req.on("end", () => { try { const v = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"); resolve(v && typeof v === "object" ? v : {}); } catch { reject(new Fail(400, "Bad JSON.")); } });
    req.on("error", () => reject(new Fail(400, "Bad request.")));
  });
}
const cookieOf = (req) => { const m = /(?:^|;\s*)spk_sid=([^;]+)/.exec(req.headers.cookie || ""); return m ? m[1] : ""; };
function who(req) {
  const tok = cookieOf(req);
  if (!tok) return null;
  const s = db.sessions[sha(tok)];
  if (!s || s.exp < Date.now()) return null;
  return db.users[s.key] || null;
}
function cookie(req, tok, age) {
  const secure = req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
  return `spk_sid=${tok}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure}`;
}
function startSession(req, u, extra) {
  const tok = rand(32);
  db.sessions[sha(tok)] = { key: u.key, exp: Date.now() + SESSION_DAYS * 864e5 };
  const now = Date.now();
  Object.keys(db.sessions).forEach((k) => { if (db.sessions[k].exp < now) delete db.sessions[k]; });
  save();
  extra["Set-Cookie"] = cookie(req, tok, SESSION_DAYS * 86400);
}
const endSessions = (key) => Object.keys(db.sessions).forEach((s) => { if (db.sessions[s].key === key) delete db.sessions[s]; });

// What a browser is allowed to know about an account. Never the salt or hash.
function pub(u) {
  const s = u.state || {};
  return { name: u.name, role: u.role, admin: !!u.admin, grade: u.grade || "", band: u.band || "", createdAt: u.createdAt,
    progress: s.progress || {}, skills: s.skills || {}, seenPunches: s.seenPunches || [], seenStamps: s.seenStamps || [], subs: u.subs || {}, cans: cansOf(u) };
}
/* Canned goods. Each student logs how many they handed in, from 0 to CAN_LIMIT. The number is kept on the
   student's account (u.cans) and the public total is always worked out from those, so it cannot be pushed up by
   sending the same request again or by sending a bigger number. Only student accounts count. */
const cansOf = (u) => { const n = Math.floor(Number(u && u.cans)); return u && u.role === "kid" && n > 0 ? Math.min(CAN_LIMIT, n) : 0; };
function canTotals() {
  let total = 0, students = 0;
  for (const u of Object.values(db.users)) { const n = cansOf(u); if (n) { total += n; students++; } }
  return { total, students, limit: CAN_LIMIT };
}
function checkName(n, kid) {
  n = String(n || "").trim();
  if (n.length < 3 || n.length > 20) return kid ? "Your nickname needs 3 to 20 letters or numbers." : "Use 3 to 20 characters.";
  if (!/^[A-Za-z0-9 _-]+$/.test(n)) return "Use only letters, numbers, spaces, - or _.";
  return "";
}
const weekOf = (v) => { const n = parseInt(v, 10); need(n >= 1 && n <= WEEKS, 400, "Pick a week from 1 to 6."); return n; };
const student = (name) => { const u = db.users[keyOf(name)]; need(u && u.role === "kid", 404, "No student with that nickname."); return u; };
const csvCell = (v) => { let s = String(v == null ? "" : v); if (/^[=+\-@\t]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };

/* ---------- routes ---------- */
const R = {};

R["GET /api/me"] = (req) => { const u = who(req); need(u, 401, "Not logged in."); return { user: pub(u) }; };

R["POST /api/signup"] = async (req, b, extra) => {
  need(!limited(req, "signup", 12, 30), 429, "Too many tries. Wait a few minutes.");
  need(b.role !== "leader", 403, "Leader accounts are set up by the site owner.");   // leader sign-up is closed (owner's call)
  const kid = b.role !== "leader";
  const err = checkName(b.name, kid);
  need(!err, 400, err);
  const code = str(b.code, 40).trim().toLowerCase();
  if (kid) need(code && code === String(db.settings.classCode).toLowerCase(), 403, "That class code isn't right. It's on the board in the workshop room.");
  else need(code && code === String(db.settings.leaderCode).toLowerCase(), 403, "That leader code isn't right. Ask Gagan, Krishay or Woody.");
  const pw = String(b.password || "");
  need(pw.length >= (kid ? 8 : 10) && pw.length <= 200, 400, kid ? "Make your password at least 8 characters. Three random words stuck together work great." : "Leader passwords need at least 10 characters.");
  if (kid) need(/^(6th|7th|8th) grade$/.test(b.grade || ""), 400, "Pick your grade.");
  const key = keyOf(b.name);
  need(!db.users[key], 409, kid ? "Someone already has that nickname. Add a number to make it yours." : "That name is already taken.");
  need(Object.keys(db.users).length < 3000, 503, "The workshop is full right now. Tell a leader.");
  const u = { key, name: str(b.name, 20).trim(), role: kid ? "kid" : "leader", grade: kid ? b.grade : "", band: kid ? str(b.band, 12).trim() : "", createdAt: new Date().toISOString(), state: {}, subs: {} };
  await setPw(u, pw);
  db.users[key] = u;
  startSession(req, u, extra);
  track.created(u);
  return { user: pub(u) };
};

R["POST /api/login"] = async (req, b, extra) => {
  need(!limited(req, "login", 15, 10), 429, "Too many tries. Wait a few minutes, then try again.");
  const u = db.users[keyOf(b.name)];
  const ok = await checkPw(u, str(b.password, 200));
  need(ok, 401, "That name or password doesn't match. Check your spelling, or ask a leader for help.");
  startSession(req, u, extra);
  track.login(u);
  return { user: pub(u) };
};

R["POST /api/logout"] = (req, b, extra) => {
  const tok = cookieOf(req);
  if (tok) { delete db.sessions[sha(tok)]; save(); }
  extra["Set-Cookie"] = cookie(req, "", 0);
  return { ok: true };
};

// The food drive total, for the public pages. No names, only the count.
R["GET /api/cans"] = () => canTotals();

// A student logs the canned goods they handed in. Whole numbers from 0 to CAN_LIMIT only.
R["POST /api/me/cans"] = (req, b) => {
  const u = who(req); need(u, 401, "Not logged in.");
  need(u.role === "kid", 403, "Only students log canned goods.");
  need(!limited(req, "cans", 40, 10), 429, "Too many tries. Wait a few minutes.");
  const n = b.cans;
  need(typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= CAN_LIMIT, 400, `Pick a number from 0 to ${CAN_LIMIT}. Each student brings ${CAN_LIMIT} canned goods.`);
  u.cans = n;
  save();
  return Object.assign({ cans: n }, canTotals());
};

// A student's own progress (finished steps, drill history). Whole thing is replaced each save.
R["POST /api/me/state"] = (req, b) => {
  const u = who(req); need(u, 401, "Not logged in.");
  const s = {};
  if (b.progress && typeof b.progress === "object") s.progress = b.progress;
  if (b.skills && typeof b.skills === "object") s.skills = b.skills;
  if (Array.isArray(b.seenPunches)) s.seenPunches = b.seenPunches.slice(0, 6).map(Boolean);
  if (Array.isArray(b.seenStamps)) s.seenStamps = b.seenStamps.slice(0, 40).map((x) => str(x, 30));
  need(JSON.stringify(s).length < 150000, 413, "That's too big to save.");
  u.state = Object.assign({}, u.state, s);
  save();
  return { ok: true };
};

R["POST /api/password"] = async (req, b, extra) => {
  const u = who(req); need(u, 401, "Not logged in.");
  need(!limited(req, "pw", 10, 10), 429, "Too many tries. Wait a few minutes.");
  need(await checkPw(u, str(b.old, 200)), 403, "Your current password isn't right.");
  const pw = String(b.next || "");
  need(pw.length >= (u.role === "kid" ? 8 : 10) && pw.length <= 200, 400, u.role === "kid" ? "Make it at least 8 characters." : "Make it at least 10 characters.");
  await setPw(u, pw);
  endSessions(u.key);
  startSession(req, u, extra);
  return { ok: true };
};

R["POST /api/me/delete"] = async (req, b, extra) => {
  const u = who(req); need(u, 401, "Not logged in.");
  need(!u.admin, 403, "The admin account can't be deleted here.");
  need(await checkPw(u, str(b.password, 200)), 403, "That password isn't right.");
  track.removed(u);
  endSessions(u.key); delete db.users[u.key]; save();
  extra["Set-Cookie"] = cookie(req, "", 0);
  return { ok: true };
};

// Turn in a project. Turning in again replaces the code and sends it back to "waiting for a grade".
R["POST /api/submit"] = (req, b) => {
  const u = who(req); need(u && u.role === "kid", 403, "Only students turn in projects.");
  need(!limited(req, "submit", 40, 10), 429, "Slow down a little, then try again.");
  const n = weekOf(b.week);
  const code = str(b.code, 20000);
  need(code.trim().length >= 10, 400, "Write some code before you turn it in.");
  const old = (u.subs || {})[n] || {};
  const auto = b.auto && typeof b.auto === "object" ? { pass: Math.max(0, Math.min(20, parseInt(b.auto.pass, 10) || 0)), total: Math.max(0, Math.min(20, parseInt(b.auto.total, 10) || 0)) } : null;
  u.subs = u.subs || {};
  u.subs[n] = { code, note: str(b.note, 400), auto, at: new Date().toISOString(), status: "submitted", tries: (old.tries || 0) + 1,
    prev: old.score != null ? { score: old.score, max: old.max, comment: old.comment || "" } : old.prev || null };
  save();
  return { sub: u.subs[n] };
};

/* ----- leaders only below ----- */
const leader = (req) => { const u = who(req); need(u && u.role === "leader", 403, "Leaders only."); return u; };

R["GET /api/class"] = (req) => {
  const me = leader(req);
  const all = Object.values(db.users);
  return {
    students: all.filter((u) => u.role === "kid").map(pub),
    leaders: all.filter((u) => u.role === "leader").map((u) => ({ name: u.name, admin: !!u.admin })),
    classCode: db.settings.classCode,
    leaderCode: me.admin ? db.settings.leaderCode : null,
    log: db.log,
    signups: db.signups.length
  };
};

R["POST /api/class/grade"] = (req, b) => {
  const me = leader(req);
  const u = student(b.name), n = weekOf(b.week);
  const sub = (u.subs || {})[n];
  need(sub, 404, "That student hasn't turned this project in yet.");
  need(Array.isArray(b.marks) && b.marks.length >= 1 && b.marks.length <= 8, 400, "Tick the rubric first.");
  sub.marks = b.marks.map(Boolean);
  sub.score = sub.marks.filter(Boolean).length;
  sub.max = sub.marks.length;
  sub.comment = str(b.comment, 600);
  sub.status = b.status === "returned" ? "returned" : "graded";
  sub.by = me.name;
  sub.gradedAt = new Date().toISOString();
  save();
  return { sub };
};

R["POST /api/class/reset"] = async (req, b) => {
  const me = leader(req);
  const u = db.users[keyOf(b.name)];
  need(u && (u.role === "kid" || (me.admin && !u.admin)), 404, "No student with that nickname.");
  const pw = `${word()}-${word()}-${crypto.randomInt(10, 100)}`;
  await setPw(u, pw);
  endSessions(u.key); save();
  return { password: pw };
};

R["POST /api/class/remove"] = (req, b) => {
  const me = leader(req);
  const u = db.users[keyOf(b.name)];
  need(u && (u.role === "kid" || (me.admin && !u.admin)), 404, "No student with that nickname.");
  track.removed(u);
  endSessions(u.key); delete db.users[u.key];
  Object.values(db.log).forEach((l) => { if (l.here) l.here = l.here.filter((k) => k !== u.key); });
  save();
  return { ok: true };
};

R["POST /api/class/log"] = (req, b) => {
  leader(req);
  const n = weekOf(b.week);
  const num = (v, max) => { const x = parseInt(v, 10); return x >= 0 ? Math.min(x, max) : ""; };
  db.log[n] = Object.assign({}, db.log[n], { kids: num(b.kids, 500), items: num(b.items, 5000), notes: str(b.notes, 500) });
  save();
  return { log: db.log };
};

R["POST /api/class/attendance"] = (req, b) => {
  leader(req);
  const n = weekOf(b.week), u = student(b.name);
  const l = db.log[n] = Object.assign({ here: [] }, db.log[n]);
  l.here = (l.here || []).filter((k) => k !== u.key);
  if (b.here) l.here.push(u.key);
  save();
  return { here: l.here.length };
};

R["POST /api/class/codes"] = (req, b) => {
  const me = leader(req);
  if (b.which === "leader") { need(me.admin, 403, "Only the admin can change the leader code."); db.settings.leaderCode = `LEAD-${rand(5)}`; }
  else db.settings.classCode = newCode("SPARK");
  save();
  return { classCode: db.settings.classCode, leaderCode: me.admin ? db.settings.leaderCode : null };
};

// Teach mode: which step the class is on, so a leader's phone and the projector stay together.
// Kept in memory only. It is not worth saving.
const teachNow = { week: 0, step: 0, rev: 0 };
R["GET /api/class/teach"] = (req) => { leader(req); return teachNow; };
R["POST /api/class/teach"] = (req, b) => {
  leader(req);
  const week = weekOf(b.week), step = Math.max(1, Math.min(40, parseInt(b.step, 10) || 1));
  if (week !== teachNow.week || step !== teachNow.step) { teachNow.week = week; teachNow.step = step; teachNow.rev++; }
  return teachNow;
};

R["GET /api/class/signups"] = (req) => { leader(req); return { signups: db.signups }; };
R["POST /api/class/signups/remove"] = (req, b) => { leader(req); db.signups = db.signups.filter((s) => s.id !== b.id); save(); return { ok: true }; };

R["GET /api/class/answers"] = (req) => { leader(req); return require("./answers"); };

// Gradebook as a spreadsheet file.
R["GET /api/class/grades.csv"] = (req) => {
  leader(req);
  const head = ["Nickname", "Grade", "Band"];
  for (let n = 1; n <= WEEKS; n++) head.push(`W${n} here`, `W${n} status`, `W${n} score`, `W${n} feedback`);
  head.push("Practice inbox (first try)");
  // Any week's activity can carry an inbox score; today that is the Week 5 practice inbox.
  const inbox = (u) => { const p = (u.state && u.state.progress) || {}; for (const n of Object.keys(p)) { const i = p[n] && p[n].actData && p[n].actData.inbox; if (i && i.total) return `${i.first}/${i.total}`; } return ""; };
  const rows = Object.values(db.users).filter((u) => u.role === "kid").sort((a, b) => a.name.localeCompare(b.name)).map((u) => {
    const r = [u.name, u.grade, u.band || ""];
    for (let n = 1; n <= WEEKS; n++) {
      const s = (u.subs || {})[n];
      r.push(((db.log[n] || {}).here || []).includes(u.key) ? "yes" : "", s ? s.status : "not turned in", s && s.score != null ? `${s.score}/${s.max}` : "", s ? s.comment || "" : "");
    }
    r.push(inbox(u));
    return r;
  });
  return { csv: [head].concat(rows).map((r) => r.map(csvCell).join(",")).join("\r\n") + "\r\n", file: "sparkwrist-grades.csv" };
};

/* ----- public: the parent sign-up form ----- */
R["POST /api/signups"] = (req, b) => {
  // One school Wi-Fi is one address for everyone on it, so a whole room of families has to fit in an hour. A refused try
  // is not counted, so waiting an hour always works. The daily limit keeps one person from filling the list.
  need(!limited(req, "form", 30, 60, false), 429, "Too many sign-ups from this Wi-Fi in the last hour. Try again in an hour, or email us.");
  need(!limited(req, "form-day", 100, 1440, false), 429, "Too many sign-ups from this Wi-Fi today. Try again tomorrow, or email us.");
  // The same lengths the form allows (js/order.js): one family can list several first names.
  const parent = str(b.parent, 60).trim(), kid = str(b.kid, 80).trim(), email = str(b.email, 120).trim();
  const grade = str(b.grade, 30), qty = Math.max(1, Math.min(10, parseInt(b.qty, 10) || 1));
  need(parent && kid && /^(6th grade|7th grade|8th grade|More than one grade)$/.test(grade) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 400, "Please add your name, your student's first name, a grade, a working email.");
  need(db.signups.length < 2000, 503, "Sign-ups are full right now. Please email us.");
  db.signups.push({ id: rand(8), parent, kid, grade, email, qty, at: new Date().toISOString() });
  save();
  return { ok: true };
};

async function handle(req, res, HEADERS) {
  const extra = {};
  const send = (code, obj) => {
    const out = JSON.stringify(obj);
    res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store", "Content-Length": Buffer.byteLength(out), ...HEADERS, ...extra });
    res.end(out);
  };
  try {
    await ready;
    const url = new URL(req.url, "http://x");
    const fn = R[`${req.method} ${url.pathname}`];
    need(fn, 404, "Not found.");
    let b = {};
    if (req.method !== "GET") {
      // Cross-site forms can't send JSON or a matching Origin, so both checks block forged requests.
      const origin = req.headers.origin;
      if (origin) { let host = ""; try { host = new URL(origin).host; } catch { /* bad origin */ } need(host === req.headers.host, 403, "Wrong site."); }
      b = await body(req);
    }
    const out = await fn(req, b, extra);
    if (out && out.csv != null) {
      res.writeHead(200, { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${out.file}"`, "Cache-Control": "no-store", ...HEADERS });
      return res.end("﻿" + out.csv);
    }
    send(200, out);
  } catch (e) {
    if (e instanceof Fail) return send(e.code, { error: e.message });
    console.error("[api]", e);
    send(500, { error: "Something went wrong on our side. Try again." });
  }
}

module.exports = { handle };
