/* Sparky: the workshop helper. A chat button in the corner of every page.
   Every question goes to the AI on our own server (POST /api/sparky, sparky-server.js), which holds the workshop
   facts and the six weeks. There are no ready-made questions or canned answers: if the AI cannot be reached,
   Sparky says so. */
(() => {
  const S = window.SPARK;
  if (!S || !S.sparky) return;
  const P = S.sparky;
  const { esc } = UI;
  const KEY = "spk_sparky_v1";
  let history = [];
  try { history = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { history = []; }

  /* A normal chat widget: a round button with a chat icon in the corner; while the panel is open it turns into an X.
     The panel is a non-modal <dialog> above the button, so it never locks the page: a student can keep reading the code
     while Sparky answers. The chat inside is Deep Chat (see loadChat below).
     APP only decides the greeting: on the learning site a student is asking about lessons; on a public page a
     parent is asking about the workshops. */
  const APP = document.body.classList.contains("app");
  const hello = APP ? P.hello : `Hi, I'm ${P.name}. Ask me about the workshops: when they are, where, and what to bring.`;
  // Said only when the AI cannot be reached. Never a made-up answer.
  const DOWN = APP ? `I can't answer right now. Try again in a minute, or ask a leader.` : `I can't answer right now. Try again in a minute, or email the workshop leaders at ${S.email}.`;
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
            <span class="sparky-avatar" aria-hidden="true">${UI.mark(20)}</span>
            <div class="min-w-0">
              <h2 id="sparky-title" class="text-base font-semibold leading-none">${esc(P.name)}</h2>
              <p id="sparky-desc" class="mt-1 text-sm text-muted-foreground">${APP ? "Hints, not answers. You write the code." : "Ask about the workshops."}</p>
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
     vendor/deep-chat/. Loaded the first time someone opens Sparky. It draws the messages, the typing dots and the
     text box; `connect.handler` hands each question to answer() below, so nothing goes anywhere but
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
    chat.auxiliaryStyle = ".input-button:focus-visible { outline: 3px solid #2F6FEB; outline-offset: 2px; }";
    chat.introMessage = { text: hello };
    if (history.length) chat.history = history.map((m) => ({ role: m.role === "user" ? "user" : "ai", text: m.content }));
    chat.connect = { stream: true, handler: async (body, signals) => {
      const text = String((body.messages && body.messages.length && body.messages[body.messages.length - 1].text) || "").trim();
      signals.onOpen();
      let shown = false;
      const show = (t) => { shown = true; return signals.onResponse({ text: t, overwrite: true }); };
      const reply = await answer(text, show);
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
    if (open) loadChat().then(() => { if (isOpen()) chat.focusInput(); }, () => { slot.textContent = DOWN; });
    else fab.focus();
  };
  fab.addEventListener("click", () => set(!isOpen()));
  wrap.querySelector("[data-sparky-close]").addEventListener("click", () => set(false));
  panel.addEventListener("close", () => { if (wrap.classList.contains("is-open")) mark(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) set(false); });

  // Which week is the kid looking at? (app.html#/week/3/quiz, #/teach/3/…)
  const week = () => { const m = location.hash.match(/#\/(?:week|teach)\/(\d)/); return m ? +m[1] : null; };

  // Catch personal info before it leaves the laptop.
  // An address is a number, one or two words and a street word: "1234 Maple Grove Drive". A few everyday phrases have
  // the same shape. Only these exact ones are let through, because none of them is a street name; when in doubt, stop it.
  const STREET = "(?:street|st|road|rd|avenue|ave|lane|ln|drive|dr|court|ct|boulevard|blvd|way|trail|trl)";
  const COUNTED = "characters?|chars|digits?|letters?|numbers?|words?|guesses|tries|codes|passwords?|lines|minutes";
  const EVERYDAY = [
    "(?:\\w+\\s+)?food\\s+drive", "(?:canned\\s+goods|canned|cans?)\\s+drive",                                   // the 90 can food drive
    "(?:(?:[kmgt]b|external|usb)\\s+)?(?:hard|flash|thumb|usb|ssd|disk|external|[kmgt]b)\\s+drive",             // a 64 GB flash drive
    "(?:minutes?|mins?|hours?|hrs?)\\s+drive",                                                                  // a 20 minute drive
    "(?:do|should|can|could|must|when|where|how|if|then|and)\\s+(?:i|we|you|they|parents|people)\\s+drive",     // at 4:05 do I drive in?
    `(?:\\w+\\s+)?(?:is|are|was|were|${COUNTED})\\s+way`,                                                       // is 12 characters way better than 8?
    `(?:is|are|was|go|goes|move|moves|${COUNTED})\\s+(?:the|this|that|a|any|some|no|each|every|another|other|same|either|which|what|one)\\s+way`, // 26 letters that way
    "(?:the|a|is)\\s+(?:right|wrong|best|better|easy|easier|easiest|fast|faster|fastest|quick|quickest|short|shortest|long|only|safe|safer|safest|good|bad|same|different|other|hard)\\s+way", // is 100 the right way?
    "(?:(?:the|which|what|is)\\s+)?(?:pick\\s*up|drop\\s*off|car|bus|carpool)\\s+lane",                       // the 4:05 pick up lane
    "(?:am|pm)\\s+ct"                                                                                           // 3:10 PM CT
  ].join("|");
  const address = new RegExp(`\\b\\d{2,6}\\s+(?!(?:${EVERYDAY})\\b(?!\\s+${STREET}\\b))\\w+(\\s\\w+)?\\s+${STREET}\\b`, "i");
  const personal = (t) => /[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(t)
    || /\b\d{3}[-.\s)]*\d{3}[-.\s]*\d{4}\b/.test(t)
    || address.test(t)
    || /\bmy (real |full |last )?name is\b|\bmy password is\b|\bi live (at|on)\b/i.test(t);

  // Small models sometimes add markdown. Kids get plain text.
  const clean = (t) => t.replace(/\*\*|__|`/g, "").replace(/^#+\s*/gm, "").replace(/^\s*[-*]\s+/gm, "• ").trimStart();
  /* Every question goes to the AI on our server and comes back word by word. The one thing answered here is
     personal information, which is caught before it leaves the laptop. If the AI cannot be reached, say so. */
  async function answer(text, show) {
    if (!text) return DOWN;
    if (personal(text)) return P.personal;   // it never leaves the laptop, and is not kept
    history.push({ role: "user", content: text });
    save();
    let reply = "";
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
        if (r.ok && d.reply) reply = clean(String(d.reply)).trim();
        else if (d.error) reply = String(d.error);   // the server's own words, e.g. too many questions in a minute
      }
    } catch { /* no connection: fall through to DOWN */ }
    if (!reply) reply = DOWN;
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
