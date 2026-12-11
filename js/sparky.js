/* Sparky: the club helper bot. A chat button in the corner of every page.
   Asks the server (Claude) when it's set up; otherwise answers from the help topics in js/content.js. */
(() => {
  const S = window.SPARK;
  if (!S || !S.sparky) return;
  const P = S.sparky;
  const { esc, icon } = UI;
  const KEY = "spk_sparky_v1";
  let history = [];
  try { history = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { history = []; }
  let online = true; // flips to false the first time the server says it has no AI key
  let busy = false;

  const mark = (size) => `<svg class="sparky-mark" viewBox="0 0 200 230" width="${size}" height="${Math.round(size * 1.15)}" aria-hidden="true" focusable="false">
    <path d="M100 8 L184 38 V108 C184 164 148 203 100 222 C52 203 16 164 16 108 V38 Z" fill="#2F6FEB" stroke="#13294B" stroke-width="12" stroke-linejoin="round"/>
    <path d="M112 52 L70 124 H98 L88 178 L132 104 H104 Z" fill="#FFD23F" stroke="#13294B" stroke-width="8" stroke-linejoin="round"/></svg>`;

  const wrap = document.createElement("div");
  wrap.className = "sparky";
  wrap.innerHTML = `
    <section class="sparky-panel" id="sparky-panel" role="dialog" aria-modal="false" aria-labelledby="sparky-title" hidden>
      <header class="sparky-head">
        <span class="sparky-avatar">${mark(26)}</span>
        <div><h2 id="sparky-title">${esc(P.name)}</h2><p>Club helper</p></div>
        <button type="button" class="sparky-close" aria-label="Close ${esc(P.name)}">${icon("plus", 22)}</button>
      </header>
      <div class="sparky-log" role="log" aria-live="polite"></div>
      <div class="sparky-quick"></div>
      <form class="sparky-form" autocomplete="off">
        <label class="sr" for="sparky-in">Ask ${esc(P.name)}</label>
        <input id="sparky-in" maxlength="400" placeholder="Ask ${esc(P.name)} for help…">
        <button type="submit" aria-label="Send">${icon("arrow", 20)}</button>
      </form>
      <p class="sparky-privacy">${esc(P.privacy)}</p>
    </section>
    <button type="button" class="sparky-fab" aria-expanded="false" aria-controls="sparky-panel">${mark(22)}<span>Ask ${esc(P.name)}</span></button>`;
  document.body.appendChild(wrap);

  const panel = wrap.querySelector(".sparky-panel");
  const fab = wrap.querySelector(".sparky-fab");
  const log = wrap.querySelector(".sparky-log");
  const quick = wrap.querySelector(".sparky-quick");
  const form = wrap.querySelector(".sparky-form");
  const input = form.querySelector("input");

  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(history.slice(-20))); } catch { /* fine */ } };
  const bubble = (role, text) => {
    const d = document.createElement("div");
    d.className = "sparky-msg " + (role === "user" ? "from-kid" : "from-bot");
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  };
  const render = () => {
    log.innerHTML = "";
    bubble("assistant", P.hello);
    history.forEach((m) => bubble(m.role, m.content));
    quick.hidden = history.length > 0;
  };
  quick.innerHTML = P.quick.map((q) => `<button type="button">${esc(q)}</button>`).join("");
  quick.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ask(b.textContent, true); });

  const set = (open) => {
    panel.hidden = !open;
    fab.setAttribute("aria-expanded", String(open));
    wrap.classList.toggle("is-open", open);
    if (open) { render(); input.focus(); } else fab.focus();
  };
  fab.addEventListener("click", () => set(panel.hidden));
  wrap.querySelector(".sparky-close").addEventListener("click", () => set(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) set(false); });

  // Which week is the kid looking at? (app.html#/week/3/quiz, #/teach/3/…)
  const week = () => { const m = location.hash.match(/#\/(?:week|teach)\/(\d)/); return m ? +m[1] : null; };

  // Catch personal info before it leaves the laptop.
  const personal = (t) => /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(t)
    || /\b\d{3}[-.\s)]*\d{3}[-.\s]*\d{4}\b/.test(t)
    || /\b\d{2,6}\s+\w+(\s\w+)?\s+(street|st|road|rd|avenue|ave|lane|ln|drive|dr|court|ct|boulevard|blvd|way|trail|trl)\b/i.test(t)
    || /\bmy (real |full |last )?name is\b|\bmy password is\b|\bi live (at|on)\b/i.test(t);

  // Offline brain: help topics, then code words, then skills and this week.
  const norm = (t) => " " + t.toLowerCase().replace(/[^a-z0-9'\s-]/g, " ").replace(/\s+/g, " ") + " ";
  function local(q) {
    const t = norm(q);
    const w = week();
    if (/\b(this week|lesson|help me|today)\b/.test(t)) {
      const W = S.weeks[(w || (UI.thisWeek().index + 1)) - 1];
      const skills = W.skills.map((k) => S.skills[k] && S.skills[k].can).filter(Boolean).join(" ");
      return `Week ${W.n} is "${W.title}". ${W.learn} By the end: ${skills} Start with Step by step, then try the activity. Ask me about any word you don't know.`;
    }
    let best = null, score = 0;
    P.topics.forEach((tp) => { const s = tp.k.filter((k) => t.includes(k)).length; if (s > score) { score = s; best = tp; } });
    if (best) return best.a;
    const v = (S.drillBank && S.drillBank.vocab || []).find(([word]) => t.includes(" " + word.toLowerCase().replace(/s$/, "")));
    if (v) return `${v[0]}: ${v[1]}. Want an example? Ask a leader to show you one in Scratch, or try this week's drill.`;
    const sk = Object.values(S.skills).find((s) => t.includes(s.name.toLowerCase().split(" ")[0].replace(/s$/, "")));
    if (sk) { const W = S.weeks[sk.week - 1]; return `${sk.name} is in Week ${sk.week}: ${W.title}. The goal: "${sk.can}" ${W.learn}`; }
    if (/^\s*(hi|hey|hello|yo|sup)\b/.test(t)) return P.hello;
    if (/\b(thanks|thank you|thx)\b/.test(t)) return "You're welcome! Keep coding with care.";
    return P.stuck;
  }

  // Small models sometimes add markdown. Kids get plain text.
  const clean = (t) => t.replace(/\*\*|__|`/g, "").replace(/^#+\s*/gm, "").replace(/^\s*[-*]\s+/gm, "• ").trimStart();
  const topicHit = (q) => { const t = norm(q); return P.topics.some((tp) => tp.k.some((k) => t.includes(k))); };

  /* Where answers come from:
     - Quick buttons and common tech trouble: the club's own checked answers, instantly.
     - Everything else: the AI on our server, streamed word by word. If it's busy, slow or off, built-in answers. */
  async function ask(text, preset = false) {
    text = String(text || "").trim();
    if (!text || busy) return;
    quick.hidden = true;
    input.value = "";
    if (personal(text)) { bubble("assistant", P.personal); return; }
    history.push({ role: "user", content: text });
    bubble("user", text);
    save();
    busy = true;
    form.querySelector("button").disabled = true;
    const out = bubble("assistant", "");
    out.classList.add("is-typing");
    out.innerHTML = "<i></i><i></i><i></i>";
    out.setAttribute("aria-label", `${P.name} is thinking`);
    log.setAttribute("aria-busy", "true");
    let reply = "";
    if (preset || topicHit(text)) {
      await new Promise((r) => setTimeout(r, 350));
    } else if (online) {
      try {
        const r = await fetch("/api/sparky", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: history.slice(-8), week: week() }) });
        const type = r.headers.get("content-type") || "";
        if (r.ok && type.startsWith("text/plain") && r.body) {
          const reader = r.body.getReader(), dec = new TextDecoder();
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            reply += dec.decode(value, { stream: true });
            if (reply.trim()) { out.classList.remove("is-typing"); out.removeAttribute("aria-label"); out.textContent = clean(reply); log.scrollTop = log.scrollHeight; }
          }
          reply = clean(reply).trim();
        } else {
          const d = await r.json().catch(() => ({}));
          if (r.ok && d.reply) reply = d.reply;
          else if (r.status === 404 || r.status === 405) online = false;
          else if (d.error) reply = d.error;
        }
      } catch { if (!reply) online = false; }
    }
    if (!reply) reply = local(text);
    out.classList.remove("is-typing");
    out.removeAttribute("aria-label");
    out.textContent = reply;
    log.removeAttribute("aria-busy");
    log.scrollTop = log.scrollHeight;
    history.push({ role: "assistant", content: reply });
    save();
    busy = false;
    form.querySelector("button").disabled = false;
    input.focus();
  }
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });
})();
