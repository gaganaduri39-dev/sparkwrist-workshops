/* SparkWrist accounts.
 *
 * Accounts live on the workshop server (api.js), so a student can log in from any laptop and
 * leaders can see and grade their work.
 *   student ("kid") -> made-up nickname + grade + the class code from the workshop room. No email or real name.
 *   leader          -> no sign-up. The site owner sets leader accounts up on the server.
 *
 * Passwords are sent once over HTTPS and never stored: the server keeps only a salted scrypt hash.
 * Logging in sets an HttpOnly cookie that page scripts can't read.
 *
 * This file keeps a copy of the logged-in account in memory (and in localStorage, so pages draw
 * straight away). Progress changes are saved to the server a moment later.
 */
const Auth = (() => {
  const CACHE = "spk_me_v2", DIRTY = "spk_dirty_v2";
  const get = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  const put = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* storage blocked */ } };
  let me = null;
  try { me = JSON.parse(get(CACHE)); } catch { me = null; }
  const keep = () => put(CACHE, me ? JSON.stringify(me) : null);
  const tell = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }));

  async function api(method, url, body) {
    let r;
    try {
      r = await fetch(url, { method, credentials: "same-origin", headers: body ? { "Content-Type": "application/json" } : {}, body: body ? JSON.stringify(body) : undefined, keepalive: method !== "GET" });
    } catch {
      const e = new Error("Can't reach the workshop site. Check the Wi-Fi, then try again."); e.offline = true; throw e;
    }
    let d = {};
    try { d = await r.json(); } catch { /* not JSON */ }
    if (!r.ok) {
      // The server says we're logged out (a leader reset the password, or the session ran out): show the log-in page.
      if (r.status === 401 && me && url !== "/api/login" && url !== "/api/me") { me = null; put(DIRTY, null); keep(); tell("spk-auth"); }
      const e = new Error(d.error || "Something went wrong. Try again."); e.status = r.status; throw e;
    }
    return d;
  }

  /* Saving progress: wait a moment so quick changes go as one request, and retry if the Wi-Fi drops. */
  let timer = null, sending = false;
  const state = () => ({ progress: me.progress || {}, skills: me.skills || {}, seenPunches: me.seenPunches || [], seenStamps: me.seenStamps || [] });
  async function push() {
    clearTimeout(timer); timer = null;
    if (!me || sending) return;
    sending = true;
    try { await api("POST", "/api/me/state", state()); put(DIRTY, null); tell("spk-sync", { ok: true }); }
    catch (e) {
      if (e.status !== 401) { tell("spk-sync", { ok: false }); timer = setTimeout(push, 8000); }
    }
    sending = false;
    if (me && get(DIRTY) && !timer) timer = setTimeout(push, 400);
  }
  function update(fn) {
    if (!me) return null;
    fn(me);
    keep();
    put(DIRTY, me.name);
    if (!timer) timer = setTimeout(push, 500);
    return me;
  }
  window.addEventListener("pagehide", () => { if (get(DIRTY)) push(); });

  // Ask the server who is logged in. If this laptop has unsaved progress for the same account, send it up first.
  const ready = (async () => {
    const before = me ? me.name : null;
    try {
      const d = await api("GET", "/api/me");
      if (me && get(DIRTY) === d.user.name && me.name === d.user.name) {
        me = Object.assign({}, d.user, state());
        keep(); await push();
      } else { me = d.user; put(DIRTY, null); keep(); }
    } catch (e) {
      if (e.status === 401) { me = null; put(DIRTY, null); keep(); }
    }
    if ((me ? me.name : null) !== before) tell("spk-auth");
  })();

  async function signUp(f) { const d = await api("POST", "/api/signup", f); me = d.user; put(DIRTY, null); keep(); return me; }
  async function signIn(name, password) { const d = await api("POST", "/api/login", { name, password }); me = d.user; put(DIRTY, null); keep(); return me; }
  function signOut() {
    const flush = get(DIRTY) && me ? api("POST", "/api/me/state", state()).catch(() => {}) : Promise.resolve();
    me = null; put(DIRTY, null); keep();
    return flush.then(() => api("POST", "/api/logout", {})).catch(() => {});
  }
  async function turnIn(week, code, note, auto) {
    const d = await api("POST", "/api/submit", { week, code, note, auto });
    me.subs = me.subs || {}; me.subs[week] = d.sub; keep();
    return d.sub;
  }
  async function remove(password) { await api("POST", "/api/me/delete", { password }); me = null; put(DIRTY, null); keep(); }
  const changePassword = (old, next) => api("POST", "/api/password", { old, next });
  // Fresh copy from the server, so a student sees a new grade without logging out.
  async function refresh() { try { const d = await api("GET", "/api/me"); if (me && !get(DIRTY)) { me = d.user; keep(); } else if (me) { me.subs = d.user.subs; keep(); } } catch { /* keep what we have */ } return me; }

  return { ready, api, signUp, signIn, signOut, current: () => me, update, turnIn, remove, changePassword, refresh };
})();
