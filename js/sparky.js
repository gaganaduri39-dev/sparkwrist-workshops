/* Sparky: the workshop helper. A chat button in the corner of every page.
   Asks the server (Claude) when it's set up; otherwise answers from the help topics in js/content.js. */
(() => {
  const S = window.SPARK;
  if (!S || !S.sparky) return;
  const P = S.sparky;
  const { esc, fill } = UI;
  const KEY = "spk_sparky_v1";
  let history = [];
  try { history = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { history = []; }
  let online = true; // flips to false the first time the server says it has no AI key

  /* A normal chat widget: a round button with a chat icon in the corner; while the panel is open it turns into an X.
     The panel is a non-modal <dialog> above the button, so it never locks the page: a student can keep reading the code
     while Sparky answers. The chat inside is Deep Chat (see loadChat below).
     APP only decides the words: on the learning site Sparky talks to a student about lessons; on a public
     page a parent is asking, so the greeting, the ready-made questions and the built-in answers are about
     the workshops (all from js/content.js: session, faq, email). */
  const APP = document.body.classList.contains("app");
  const FAQ = S.faq || [];
  const faqA = (q) => { const f = FAQ.find((x) => x.q === q); return f ? fill(f.a) : ""; };
  // Public pages: what a parent asks, each answered from the facts in js/content.js.
  const PUB = {
    sub: "Ask about the workshops.",
    hello: `Hi, I'm ${P.name}! Ask me about the workshops: when they are, where, and what to bring.`,
    quick: ["When are the workshops?", "Where is it?", "Does it cost anything?", "Do they need a laptop?", "Is it safe?"].filter((q) => /^(When|Where)/.test(q) || faqA(q)),
    stuck: `I'm not sure about that one. Email the workshop leaders at ${S.email} and they will help.`
  };
  const hello = APP ? P.hello : PUB.hello;
  const quickList = APP ? P.quick : PUB.quick;
  // The X the launcher turns into is the "x" icon from our own set; the hover label is Basecoat's tooltip.
  const fabX = (UI.lucide || (() => ""))("x").replace("<svg", '<svg data-sparky-x');
  const fabHtml = `<button type="button" class="sparky-fab" aria-expanded="false" aria-controls="sparky-panel" data-tooltip="Ask ${esc(P.name)}" data-side="left">${window.swIcon ? window.swIcon("chat", 28) : ""}${fabX}<span>Ask ${esc(P.name)}</span></button>`;
  const lu = UI.lucide || (() => "");
  const wrap = document.createElement("div");
  wrap.className = "sparky";
  wrap.innerHTML = `
    <dialog class="sparky-dock" id="sparky-panel" aria-labelledby="sparky-title" aria-describedby="sparky-desc">
      <div class="card sparky-card h-full gap-0 py-0">
        <header class="flex flex-row items-center gap-4 border-b px-4 py-3">
          <div class="flex min-w-0 items-center gap-3">
            <span class="sparky-avatar" aria-hidden="true">${UI.mark(22)}</span>
            <div class="min-w-0">
              <h2 id="sparky-title" class="text-base font-semibold leading-none">${esc(P.name)}</h2>
              <p id="sparky-desc" class="mt-1 text-sm text-muted-foreground">${APP ? "Hints, not answers. You write the code." : PUB.sub}</p>
            </div>
          </div>
          <button type="button" data-sparky-close class="btn ms-auto rounded-full p-0" data-variant="outline" data-size="icon" aria-label="Close ${esc(P.name)}" data-tooltip="Close" data-side="left">${lu("x")}</button>
        </header>
        <div class="sparky-chat" data-sparky-chat></div>
        <p class="sparky-note">${esc(P.privacy)}</p>
      </div>
    </dialog>
    ${fabHtml}`;
  document.body.appendChild(wrap);

  const panel = wrap.querySelector("#sparky-panel");
  const fab = wrap.querySelector(".sparky-fab");
  const slot = wrap.querySelector("[data-sparky-chat]");
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(history.slice(-20))); } catch { /* fine */ } };

  /* The chat: Deep Chat 2.5.1 (MIT, https://github.com/OvidijusParsiunas/deep-chat), self-hosted and unmodified in
     vendor/deep-chat/. Loaded the first time someone opens Sparky. It draws the messages, the typing dots, the question
     buttons and the text box; `connect.handler` hands each question to answer() below, so nothing goes anywhere but
     our own server. Colours only are ours. */
  let chat = null, loading = null;
  const loadChat = () => loading || (loading = new Promise((ok, bad) => {
    const s = document.createElement("script");
    s.type = "module"; s.src = "vendor/deep-chat/deepChat.bundle.js?v=2.5.1"; s.onload = ok; s.onerror = () => { loading = null; bad(new Error("chat did not load")); };
    document.head.append(s);
  }).then(() => customElements.whenDefined("deep-chat")).then(makeChat));
  function makeChat() {
    const FONT = "Figtree, 'Helvetica Neue', Arial, sans-serif", BLUE = "#2F6FEB", DARK = "#1E56C9", NAVY = "#13294B", PALE = "#EFF3F9";
    chat = document.createElement("deep-chat");
    chat.chatStyle = { width: "100%", height: "100%", border: "0", borderRadius: "0", fontFamily: FONT, fontSize: "16px", backgroundColor: "#FFFFFF" };
    chat.messageStyles = { default: {
      shared: { bubble: { maxWidth: "84%", padding: "10px 14px", borderRadius: "18px", fontSize: "16px", lineHeight: "1.45", overflowWrap: "anywhere" }, innerContainer: { fontSize: "16px" } },
      user: { bubble: { backgroundColor: BLUE, color: "#FFFFFF" } },
      ai: { bubble: { backgroundColor: PALE, color: NAVY } } },
      loading: { message: { styles: { bubble: { backgroundColor: PALE, color: BLUE, width: "3.2em" } } } } };
    chat.textInput = { characterLimit: 400, placeholder: { text: APP ? `Ask ${P.name} for help` : `Ask ${P.name} a question`, style: { color: "#5A6B85" } },
      styles: { container: { width: "calc(100% - 32px)", margin: "8px 16px 12px", borderRadius: "24px", border: "1px solid #7C8BA5", boxShadow: "none", backgroundColor: "#FFFFFF" }, text: { padding: "11px 52px 11px 18px", fontSize: "16px", color: NAVY }, focus: { border: `1px solid ${BLUE}`, boxShadow: "0 0 0 3px #CFE0FF" } } };
    const circle = { width: "36px", height: "36px", bottom: "16px", right: "21px", margin: "0", borderRadius: "50%", backgroundColor: BLUE, display: "grid", placeItems: "center" };
    const plane = { styles: { default: { filter: "brightness(0) invert(1)", width: "20px", height: "20px", margin: "0", position: "static" } } };
    chat.submitButtonStyles = { submit: { container: { default: circle, hover: { backgroundColor: DARK }, click: { backgroundColor: NAVY } }, svg: plane },
      disabled: { container: { default: { ...circle, backgroundColor: "#B9C6DA" } }, svg: plane } };
    chat.htmlClassUtilities = { "deep-chat-suggestion-button": { styles: { default: { display: "block", width: "fit-content", maxWidth: "100%", margin: "0 0 8px", padding: "9px 16px", border: `1px solid ${BLUE}`, borderRadius: "20px", backgroundColor: "#FFFFFF", color: DARK, fontFamily: FONT, fontSize: "16px", fontWeight: "600", lineHeight: "1.3", textAlign: "left", cursor: "pointer" }, hover: { backgroundColor: "#EAF2FF" }, click: { backgroundColor: "#CFE0FF" } } } };
    const ask = `<div class="deep-chat-temporary-message">${quickList.map((q) => `<button type="button" class="deep-chat-button deep-chat-suggestion-button">${esc(q)}</button>`).join("")}</div>`;
    chat.messageStyles = { ...chat.messageStyles, html: { shared: { bubble: { maxWidth: "100%", padding: "4px 0 0", backgroundColor: "transparent" } }, ai: { bubble: { backgroundColor: "transparent" } } } };
    chat.auxiliaryStyle = ".html-message { background: transparent !important; padding: 4px 0 0 !important; max-width: 100% !important; } .deep-chat-suggestion-button { padding: 9px 16px !important; } .deep-chat-suggestion-button:focus-visible, .input-button:focus-visible { outline: 3px solid #2F6FEB; outline-offset: 2px; }";
    chat.introMessage = history.length ? { text: hello } : [{ text: hello }, { html: ask }];
    if (history.length) chat.history = history.map((m) => ({ role: m.role === "user" ? "user" : "ai", text: m.content }));
    chat.connect = { stream: true, handler: async (body, signals) => {
      const text = String((body.messages && body.messages.length && body.messages[body.messages.length - 1].text) || "").trim();
      signals.onOpen();
      let shown = false;
      const show = (t) => { shown = true; return signals.onResponse({ text: t, overwrite: true }); };
      const reply = await answer(text, quickList.includes(text), show);
      if (!shown || reply) await show(reply);
      signals.onClose();
    } };
    slot.replaceChildren(chat);
    return new Promise((r) => setTimeout(r, 60));   // Deep Chat paints on the next tick
  }

  const isOpen = () => panel.open;
  // The launcher's state (the round button turns into an X) and the
  // room the app page makes for the panel.
  const mark = (open) => {
    fab.setAttribute("aria-expanded", String(open));
    wrap.classList.toggle("is-open", open);
    fab.setAttribute("data-tooltip", open ? "Close" : `Ask ${P.name}`);
    document.body.classList.toggle("has-sparky-open", open); // lets the app page make room for the side panel
  };
  const set = (open) => {
    if (open && !panel.open) panel.show(); else if (!open && panel.open) panel.close();
    mark(open);
    if (open) loadChat().then(() => { if (isOpen()) chat.focusInput(); }, () => { slot.textContent = PUB.stuck; });
    else fab.focus();
  };
  fab.addEventListener("click", () => set(!isOpen()));
  wrap.querySelector("[data-sparky-close]").addEventListener("click", () => set(false));
  panel.addEventListener("close", () => { if (wrap.classList.contains("is-open")) mark(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) set(false); });

  // Which week is the kid looking at? (app.html#/week/3/quiz, #/teach/3/…)
  const week = () => { const m = location.hash.match(/#\/(?:week|teach)\/(\d)/); return m ? +m[1] : null; };

  // Catch personal info before it leaves the laptop.
  const personal = (t) => /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(t)
    || /\b\d{3}[-.\s)]*\d{3}[-.\s]*\d{4}\b/.test(t)
    || /\b\d{2,6}\s+\w+(\s\w+)?\s+(street|st|road|rd|avenue|ave|lane|ln|drive|dr|court|ct|boulevard|blvd|way|trail|trl)\b/i.test(t)
    || /\bmy (real |full |last )?name is\b|\bmy password is\b|\bi live (at|on)\b/i.test(t);

  // Offline brain: help topics, then code words, then skills and this week.
  const norm = (t) => " " + t.toLowerCase().replace(/[^a-z0-9'\s-]/g, " ").replace(/\s+/g, " ") + " ";
  // A public page (not the learning site): a parent's question, answered from js/content.js (session, faq).
  // publicFact gives the answer when the question is about a fact we hold, or "" when it is not.
  function publicFact(t) {
    const ses = S.session;
    if (/\b(bring|cans?|canned|wristbands?|food drive|donat\w*)\b/.test(t)) return `Bring ${S.foodItems} canned goods to get a wristband. Every can goes to ${S.foodBank}.`;
    if (/\b(when|what time|what day|which days?|days|schedule|drop-off|drop off|pick-up|pick up|pickup|mondays?|tuesdays?|how long|minutes)\b/.test(t)) return `${ses.when} Each session is ${ses.minutes} minutes.`;
    if (/\b(where|room|address|location|which school|what school)\b/.test(t)) return `${ses.where}. Supervised by ${ses.ratio}.`;
    if (/\b(sign up|signup|sign-up|register|enroll)\b/.test(t)) return `A parent or guardian fills out the sign-up form: press Sign up at the top of this page. ${faqA("Does it cost anything?")}`;
    if (/\b(who (runs|is in charge|supervises|teaches|looks after)|teachers?|adults?|supervis\w*|in charge)\b/.test(t)) return `Supervised by ${ses.ratio}.`;
    // Then the parents' questions (S.faq): the one that shares the most words with what was asked.
    const words = (x) => norm(x).split(" ").filter((w) => w.length > 3 && !/^(what|does|they|that|this|with|have|need|your|from|their|students?)$/.test(w));
    const asked = words(t);
    let best = null, score = 0;
    FAQ.forEach((f) => { const n = words(f.q).filter((w) => asked.includes(w)).length; if (n > score) { score = n; best = f; } });
    return best ? fill(best.a) : "";
  }
  function localPublic(t) {
    const fact = publicFact(t);
    if (fact) return fact;
    if (/^\s*(hi|hey|hello|yo|sup)\b/.test(t)) return PUB.hello;
    if (/\b(thanks|thank you|thx)\b/.test(t)) return "You're welcome!";
    return PUB.stuck;
  }
  function local(q) {
    const t = norm(q);
    if (!APP) return localPublic(t);
    const w = week();
    if (/\b(this week|lesson|help me|today)\b/.test(t)) {
      const W = S.weeks[(w || (UI.thisWeek().index + 1)) - 1];
      const skills = W.skills.map((k) => S.skills[k] && S.skills[k].can).filter(Boolean).join(" ");
      return `Week ${W.n} is "${W.title}". ${W.learn} By the end: ${skills} Start with Step by step, then try the code lab. Ask me about any word you don't know.`;
    }
    let best = null, score = 0;
    P.topics.forEach((tp) => { const s = tp.k.filter((k) => t.includes(k)).length; if (s > score) { score = s; best = tp; } });
    if (best) return best.a;
    const v = (S.drillBank && S.drillBank.vocab || []).find(([word]) => t.includes(" " + word.toLowerCase().replace(/s$/, "")));
    if (v) return `${v[0]}: ${v[1]}. Want to see it work? Try it in the Playground, or ask a leader.`;
    const sk = Object.values(S.skills).find((s) => t.includes(s.name.toLowerCase().split(" ")[0].replace(/s$/, "")));
    if (sk) { const W = S.weeks[sk.week - 1]; return `${sk.name} is in Week ${sk.week}: ${W.title}. The goal: "${sk.can}" ${W.learn}`; }
    if (/^\s*(hi|hey|hello|yo|sup)\b/.test(t)) return P.hello;
    if (/\b(thanks|thank you|thx)\b/.test(t)) return "You're welcome! Keep coding with care.";
    return P.stuck;
  }

  // Small models sometimes add markdown. Kids get plain text.
  const clean = (t) => t.replace(/\*\*|__|`/g, "").replace(/^#+\s*/gm, "").replace(/^\s*[-*]\s+/gm, "• ").trimStart();
  // A question our own checked answers cover: the help topics in the learning site, the workshop facts on a public page.
  const topicHit = (q) => { const t = norm(q); return APP ? P.topics.some((tp) => tp.k.some((k) => t.includes(k))) : !!publicFact(t); };

  /* Where answers come from:
     - Quick buttons and common tech trouble: our own checked answers, instantly.
     - Everything else: the AI on our server, streamed word by word. If it's busy, slow or off, built-in answers. */
  async function answer(text, preset, show) {
    if (!text) return P.stuck;
    if (personal(text)) return P.personal;   // it never leaves the laptop, and is not kept
    history.push({ role: "user", content: text });
    save();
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
            if (reply.trim()) show(clean(reply));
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
    history.push({ role: "assistant", content: reply });
    save();
    return reply;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ask-sparky]"); if (!b) return;
    e.preventDefault(); set(true);
    if (b.dataset.q) loadChat().then(() => chat.submitUserMessage({ text: b.dataset.q }), () => {});
  });
})();
