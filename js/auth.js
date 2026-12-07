/* SparkWrist accounts.
 *
 * Two kinds of account, both stored only in this browser (localStorage):
 *   kid    -> made-up nickname + grade (+ optional wristband number). No email or real name.
 *   leader -> first name + the leader code from content.js.
 *
 * Passwords are never stored: each one gets a random 16-byte salt and is run
 * through PBKDF2-SHA256 (210,000 iterations) with the Web Crypto API.
 */
const Auth = (() => {
  const USERS = "spk_users_v1";
  const SESSION = "spk_session_v1";
  const ITER = 210000;
  const enc = new TextEncoder();

  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  const unhex = (h) => new Uint8Array(h.match(/.{2}/g).map((x) => parseInt(x, 16)));
  const load = () => { try { return JSON.parse(localStorage.getItem(USERS)) || {}; } catch { return {}; } };
  const save = (u) => localStorage.setItem(USERS, JSON.stringify(u));
  const keyOf = (name) => name.trim().toLowerCase().replace(/\s+/g, " ");

  async function derive(pw, salt) {
    const k = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
    return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITER }, k, 256));
  }
  function same(a, b) {
    if (a.length !== b.length) return false;
    let d = 0;
    for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return d === 0;
  }

  function checkName(n, role) {
    n = n.trim();
    if (n.length < 3 || n.length > 20) return role === "kid" ? "Your nickname needs 3 to 20 letters or numbers." : "Use 3 to 20 characters.";
    if (!/^[A-Za-z0-9 _-]+$/.test(n)) return "Use only letters, numbers, spaces, - or _.";
    return "";
  }

  async function signUp({ role, name, grade, band, code, password }) {
    const nErr = checkName(name, role);
    if (nErr) throw new Error(nErr);
    if (role === "leader" && code.trim() !== window.SPARK.leaderCode) throw new Error("That leader code isn't right. Ask Gagan, Krishay or Woody.");
    const min = role === "kid" ? 8 : 10;
    if (password.length < min) throw new Error(role === "kid" ? "Make your password at least 8 characters. Try two or three words stuck together." : "Leader passwords need at least 10 characters.");
    const users = load();
    const key = keyOf(name);
    if (users[key]) throw new Error(role === "kid" ? "Someone on this computer already has that nickname. Add a number to make it yours." : "That name is already used on this computer.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    users[key] = {
      role,
      name: name.trim(),
      grade: role === "kid" ? grade : "",
      band: role === "kid" ? String(band || "").trim().slice(0, 12) : "",
      salt: hex(salt),
      hash: await derive(password, salt),
      createdAt: new Date().toISOString(),
      progress: {}
    };
    save(users);
    start(key);
    return users[key];
  }

  async function signIn(name, password) {
    const key = keyOf(name);
    const u = load()[key];
    const h = await derive(password, u ? unhex(u.salt) : new Uint8Array(16));
    if (!u || !same(h, u.hash)) throw new Error("That name or password doesn't match. Check your spelling, or ask a leader for help.");
    start(key);
    return u;
  }

  const start = (key) => localStorage.setItem(SESSION, JSON.stringify({ key, at: Date.now() }));
  const sessionKey = () => { try { return JSON.parse(localStorage.getItem(SESSION)).key; } catch { return null; } };
  const current = () => { const k = sessionKey(); return k ? load()[k] || null : null; };
  function update(fn) {
    const k = sessionKey();
    const users = load();
    if (!k || !users[k]) return null;
    fn(users[k]);
    save(users);
    return users[k];
  }
  const signOut = () => localStorage.removeItem(SESSION);
  // For leaders: every kid account saved on this laptop (no password data).
  const kidsOnDevice = () => Object.values(load()).filter((u) => u.role === "kid").map(({ salt, hash, ...rest }) => rest);
  function remove() {
    const k = sessionKey();
    const users = load();
    delete users[k];
    save(users);
    signOut();
  }

  return { signUp, signIn, signOut, current, update, kidsOnDevice, remove };
})();
