/* Sparky: the workshop helper robot. A chat button in the corner of every page.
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
  let busy = false;

  /* The round launcher (.sparky-fab, css/sw.css) shows the owner's own Sparky head (UI.sparky, head only)
     filling the circle, like a chat widget's agent picture; while the panel is open it turns into an X.
     The panel is a port of shadcn/ui's chat card (MIT, design/research/github/raw/shadcn-cards-chat/chat.tsx)
     in a non-modal <dialog> that floats above the launcher (Intercom and Crisp put their chat there), so it
     never locks the page: a student can keep reading the code while Sparky answers. Built from Basecoat: card,
     avatar, btn, input; the close X and the send arrow are our own icons (UI.lucide answers from js/sw-icons.js).
     The same markup on every page: the learning site styles it from css/app-ui.css, the public pages from
     css/pages/public-ui.css (the panel's place and the site's pill buttons: css/pages/public-ui.src.css).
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
  const head = UI.sparky(48, { face: true, wave: false }).replace('class="sparky-bot', 'class="sparky-fab-head sparky-bot');
  // The X the launcher turns into is the "x" icon from our own set; the hover label is Basecoat's tooltip.
  const fabX = (UI.lucide || (() => ""))("x").replace("<svg", '<svg data-sparky-x');
  const fabHtml = `<button type="button" class="sparky-fab" aria-expanded="false" aria-controls="sparky-panel" data-tooltip="Ask ${esc(P.name)}" data-side="left">${head}${fabX}<span>Ask ${esc(P.name)}</span></button>`;
  const lu = UI.lucide || (() => "");
  const wrap = document.createElement("div");
  wrap.className = "sparky";
  wrap.innerHTML = `
    <dialog class="sparky-dock" id="sparky-panel" aria-labelledby="sparky-title" aria-describedby="sparky-desc">
      <div class="card sparky-card h-full gap-0 py-0">
        <header class="flex flex-row items-center gap-4 border-b px-4 py-3">
          <div class="flex min-w-0 items-center gap-3">
            <span class="avatar size-10 shrink-0 rounded-full bg-brand-navy" aria-hidden="true">${UI.sparky(32, { face: true, dark: true, wave: false })}</span>
            <div class="min-w-0">
              <h2 id="sparky-title" class="text-base font-semibold leading-none">${esc(P.name)}</h2>
              <p id="sparky-desc" class="mt-1 text-sm text-muted-foreground">${APP ? "Hints, not answers. You write the code." : PUB.sub}</p>
            </div>
          </div>
          <button type="button" data-sparky-close class="btn ms-auto rounded-full p-0" data-variant="outline" data-size="icon" aria-label="Close ${esc(P.name)}" data-tooltip="Close" data-side="left">${lu("x")}</button>
        </header>
        <section class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 py-4">
          <div class="sparky-app-log space-y-4" data-sparky-log role="log" aria-live="polite"></div>
          <div data-sparky-quick class="sparky-app-quick flex flex-wrap gap-2" role="group" aria-label="Questions you can ask"></div>
        </section>
        <footer class="grid gap-2 border-t px-4 py-3">
          <form data-sparky-form class="sparky-app-form flex w-full items-center gap-2" autocomplete="off">
            <label class="sr-only" for="sparky-in">Ask ${esc(P.name)}</label>
            <input id="sparky-in" class="input flex-1 text-base" maxlength="400" placeholder="${APP ? `Ask ${esc(P.name)} for help…` : `Ask ${esc(P.name)} a question…`}" autocomplete="off">
            <button type="submit" class="btn p-0" data-size="icon" aria-label="Send">${lu("arrow-up")}</button>
          </form>
          <p class="text-sm text-muted-foreground">${esc(P.privacy)}</p>
        </footer>
      </div>
    </dialog>
    ${fabHtml}`;
  document.body.appendChild(wrap);

  const panel = wrap.querySelector("#sparky-panel");
  const fab = wrap.querySelector(".sparky-fab");
  const fabHead = fab.querySelector(".sparky-fab-head");
  const log = wrap.querySelector("[data-sparky-log]");
  const quick = wrap.querySelector("[data-sparky-quick]");
  const form = wrap.querySelector("[data-sparky-form]");
  const input = form.querySelector("input");
  const send = form.querySelector("button");

  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(history.slice(-20))); } catch { /* fine */ } };
  // Messages: shadcn's chat card bubbles (the student's on the right in blue, Sparky's on the left in muted).
  const bubble = (role, text) => {
    const d = document.createElement("div");
    d.className = "sparky-bubble flex w-max max-w-[85%] flex-col gap-2 rounded-lg px-3 py-2 text-base whitespace-pre-wrap [overflow-wrap:anywhere] " + (role === "user" ? "ms-auto bg-primary text-primary-foreground" : "bg-muted text-foreground");
    d.textContent = text;
    log.appendChild(d);
    scrollEnd();
    return d;
  };
  const scrollEnd = () => { const sc = log.parentElement; sc.scrollTop = sc.scrollHeight; };
  const render = () => {
    log.innerHTML = "";
    bubble("assistant", hello);
    history.forEach((m) => bubble(m.role, m.content));
    quick.hidden = history.length > 0;
  };
  quick.innerHTML = quickList.map((q) => `<button type="button" class="btn h-auto min-h-8 whitespace-normal py-1.5 text-start" data-variant="outline" data-size="sm" data-q="${esc(q)}">${esc(q)}</button>`).join("");
  quick.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) ask(b.dataset.q, true);
  });

  const isOpen = () => panel.open;
  // The launcher's state (the round button turns into an X: the head hides, our x icon shows) and the
  // room the app page makes for the panel.
  const mark = (open) => {
    fab.setAttribute("aria-expanded", String(open));
    wrap.classList.toggle("is-open", open);
    if (fabHead) fabHead.toggleAttribute("hidden", open);
    fab.setAttribute("data-tooltip", open ? "Close" : `Ask ${P.name}`);
    document.body.classList.toggle("has-sparky-open", open); // lets the app page make room for the side panel
  };
  const set = (open) => {
    if (open) render();
    if (open && !panel.open) panel.show(); else if (!open && panel.open) panel.close();
    mark(open);
    if (open) input.focus(); else fab.focus();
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
    send.disabled = true;
    const out = bubble("assistant", "");
    out.classList.add("is-typing");
    out.innerHTML = lu("loader-circle", "size-5 animate-spin text-muted-foreground");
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
            if (reply.trim()) { out.classList.remove("is-typing"); out.removeAttribute("aria-label"); out.textContent = clean(reply); scrollEnd(); }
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
    scrollEnd();
    history.push({ role: "assistant", content: reply });
    save();
    busy = false;
    send.disabled = false;
    input.focus();
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-ask-sparky]"); if (!b) return; e.preventDefault(); set(true); if (b.dataset.q) ask(b.dataset.q, quickList.includes(b.dataset.q)); });
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });
})();
