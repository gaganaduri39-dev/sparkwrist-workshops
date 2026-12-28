/* A record of every workshop account, kept in MySQL so the owner can see who has signed up and when.
 *
 * What this is NOT: it is not where the site keeps its data. Accounts, passwords, sessions, progress and
 * projects still live in DATA_DIR/db.json (api.js), exactly as before. This file only copies a few plain facts
 * about each account into MySQL, so a MySQL outage can never stop anyone logging in or lose any work.
 *
 * Turned on by the MYSQL_URL variable (mysql://user:password@host:port/database). On Railway that is a
 * reference to the MySQL service: MYSQL_URL=${{MySQL.MYSQL_URL}}. With no MYSQL_URL this file does nothing.
 *
 * Two tables:
 *   accounts        one row per account that exists now
 *     account_key, nickname, role (kid / leader), is_admin, grade, wristband, created_at, last_login_at,
 *     weeks_finished, projects_turned_in, updated_at
 *   account_events  one row each time an account is made or deleted (no nickname, so a deleted account
 *                   leaves only "a 7th grade account was deleted on this date")
 *     id, event (created / deleted), role, grade, happened_at
 *
 * Never copied: passwords or their hashes, login sessions, students' code, the class code.
 * Times are UTC.
 */
const URL_ = (process.env.MYSQL_URL || "").trim();
const WEEKS = 6, RESYNC_MS = Math.max(2000, +process.env.ACCOUNTS_RESYNC_MS || 10 * 60 * 1000);   // how often every row is refreshed from the site's data
let pool = null, ready = false, encrypted = false, users = () => ({});
const log = (...a) => console.log("[accounts-db]", ...a);

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS accounts (
     account_key        VARCHAR(64)  NOT NULL PRIMARY KEY,
     nickname           VARCHAR(40)  NOT NULL,
     role               VARCHAR(10)  NOT NULL,
     is_admin           TINYINT(1)   NOT NULL DEFAULT 0,
     grade              VARCHAR(20)  NOT NULL DEFAULT '',
     wristband          VARCHAR(20)  NOT NULL DEFAULT '',
     created_at         DATETIME     NOT NULL,
     last_login_at      DATETIME     NULL,
     weeks_finished     TINYINT      NOT NULL DEFAULT 0,
     projects_turned_in TINYINT      NOT NULL DEFAULT 0,
     updated_at         DATETIME     NOT NULL,
     INDEX by_created (created_at)
   ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS account_events (
     id          BIGINT      NOT NULL AUTO_INCREMENT PRIMARY KEY,
     event       VARCHAR(20) NOT NULL,
     role        VARCHAR(10) NOT NULL DEFAULT '',
     grade       VARCHAR(20) NOT NULL DEFAULT '',
     happened_at DATETIME    NOT NULL,
     INDEX by_time (happened_at)
   ) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
];

const when = (iso) => { const d = iso ? new Date(iso) : new Date(); return isNaN(d) ? new Date() : d; };
// The same rule the app uses for a finished week: code lab, drill and quiz (2 right) all done.
function counts(u) {
  const p = (u.state && u.state.progress) || {};
  let weeks = 0;
  for (let n = 1; n <= WEEKS; n++) { const w = p[n] || {}; if (w.activity && w.drill && (w.quiz || 0) >= 2) weeks++; }
  return { weeks, projects: Math.min(WEEKS, Object.keys(u.subs || {}).length) };
}
const row = (u) => { const c = counts(u); return [u.key, String(u.name || "").slice(0, 40), u.role === "leader" ? "leader" : "kid", u.admin ? 1 : 0, String(u.grade || "").slice(0, 20), String(u.band || "").slice(0, 20), when(u.createdAt), c.weeks, c.projects, new Date()]; };
const UPSERT = `INSERT INTO accounts (account_key, nickname, role, is_admin, grade, wristband, created_at, weeks_finished, projects_turned_in, updated_at)
  VALUES ? ON DUPLICATE KEY UPDATE nickname = VALUES(nickname), role = VALUES(role), is_admin = VALUES(is_admin), grade = VALUES(grade), wristband = VALUES(wristband),
  created_at = VALUES(created_at), weeks_finished = VALUES(weeks_finished), projects_turned_in = VALUES(projects_turned_in), updated_at = VALUES(updated_at)`;

// Every write goes through here: it never throws into the site, it only logs.
async function run(what, fn) {
  if (!ready) return;
  try { await fn(); } catch (e) { console.error(`[accounts-db] ${what} failed:`, e.code || e.message); }
}

/* Make MySQL match the site: add or refresh every account, and drop rows for accounts that no longer exist
   (deleted while MySQL was unreachable). The very first time, also write a "created" event for each account
   that already existed, dated when it was made. */
async function syncAll() {
  const all = Object.values(users());
  const rows = all.map(row);
  for (let i = 0; i < rows.length; i += 200) await pool.query(UPSERT, [rows.slice(i, i + 200)]);
  const [have] = await pool.query("SELECT account_key FROM accounts");
  const keep = new Set(all.map((u) => u.key));
  const gone = have.map((r) => r.account_key).filter((k) => !keep.has(k));
  for (let i = 0; i < gone.length; i += 200) await pool.query("DELETE FROM accounts WHERE account_key IN (?)", [gone.slice(i, i + 200)]);
  const [[ev]] = await pool.query("SELECT COUNT(*) AS n FROM account_events");
  if (!ev.n && all.length) {
    const first = all.map((u) => ["created", u.role === "leader" ? "leader" : "kid", String(u.grade || "").slice(0, 20), when(u.createdAt)]);
    for (let i = 0; i < first.length; i += 200) await pool.query("INSERT INTO account_events (event, role, grade, happened_at) VALUES ?", [first.slice(i, i + 200)]);
  }
  return { accounts: rows.length, removed: gone.length };
}

async function connect(tries = 0) {
  try {
    const mysql = require("mysql2/promise");
    /* Encrypted first. MySQL 8 and 9 make their own certificate, which is not signed by a public authority, so it
       is not verified: the link is already inside the host's private network, and encryption here is what lets
       the password be sent safely. Only if the server offers no encryption at all, connect without it. */
    const base = { uri: URL_, connectionLimit: 3, waitForConnections: true, connectTimeout: 10000, timezone: "Z", dateStrings: false, charset: "utf8mb4" };
    for (const mode of [{ ssl: { rejectUnauthorized: false } }, { allowPublicKeyRetrieval: true }]) {
      pool = mysql.createPool({ ...base, ...mode });
      try { await pool.query("SELECT 1"); encrypted = !!mode.ssl; break; }
      catch (e) { await pool.end().catch(() => {}); pool = null; if (!mode.ssl || !/NO_SSL|secure connection|SSL/i.test(`${e.code} ${e.message}`)) throw e; }
    }
    for (const sql of SCHEMA) await pool.query(sql);
    const r = await syncAll();
    ready = true;
    log(`ready. ${r.accounts} accounts recorded${r.removed ? `, ${r.removed} old rows removed` : ""}. Connection ${encrypted ? "encrypted" : "not encrypted (the server offers none)"}.`);
    setInterval(() => run("resync", syncAll), RESYNC_MS).unref();
  } catch (e) {
    if (pool) { pool.end().catch(() => {}); pool = null; }
    if (tries < 20) setTimeout(() => connect(tries + 1), 30000).unref();
    console.error(`[accounts-db] not connected (${e.code || e.message})${tries < 20 ? ", trying again in 30 seconds" : ", giving up until the next restart"}. The site is not affected.`);
  }
}

module.exports = {
  // api.js calls this once at start-up with a way to read the current accounts.
  start(getUsers) {
    users = getUsers;
    if (!URL_) return log("MYSQL_URL is not set, so accounts are not being recorded in MySQL.");
    if (!/^mysql:\/\//i.test(URL_)) return console.error("[accounts-db] MYSQL_URL does not start with mysql://, so it was ignored.");
    connect();
  },
  // A new account was made.
  created: (u) => run("recording a new account", async () => {
    await pool.query(UPSERT, [[row(u)]]);
    await pool.query("INSERT INTO account_events (event, role, grade, happened_at) VALUES ('created', ?, ?, ?)", [u.role === "leader" ? "leader" : "kid", String(u.grade || "").slice(0, 20), when(u.createdAt)]);
  }),
  // Someone logged in.
  login: (u) => run("recording a log in", async () => {
    await pool.query(UPSERT, [[row(u)]]);
    await pool.query("UPDATE accounts SET last_login_at = ? WHERE account_key = ?", [new Date(), u.key]);
  }),
  // An account was deleted, by its owner or by a leader. Call it BEFORE the account is removed from the site's data.
  removed: (u) => { const role = u.role === "leader" ? "leader" : "kid", grade = String(u.grade || "").slice(0, 20), key = u.key; return run("recording a deleted account", async () => {
    await pool.query("DELETE FROM accounts WHERE account_key = ?", [key]);
    await pool.query("INSERT INTO account_events (event, role, grade, happened_at) VALUES ('deleted', ?, ?, ?)", [role, grade, new Date()]);
  }); },
  // For tests and a clean shutdown.
  isReady: () => ready,
  stop: async () => { ready = false; if (pool) { const p = pool; pool = null; await p.end().catch(() => {}); } }
};
