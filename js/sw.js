/* SparkWrist components: the small scripts behind css/sw.css.
   Plain JavaScript, no libraries. Every piece works without this file too:
   the menu links show in the bar, every tab panel shows, details/summary opens.

   window.SW.init(root)          wire up everything inside root (safe to call twice)
   window.SW.tabs(el)            one [data-tabs] block
   window.SW.menu()              the header's Menu button
   window.SW.type(el, text, o)   type text into el, one character at a time (Promise)
   window.SW.copyText(text)      copy to the clipboard (Promise)
   window.SW.icon(name, size)    our own icon (js/sw-icons.js), falling back to UI.icon

   Load it as the FIRST line of <head> (not at the end of <body>): it sets html.still and html.js
   before the page paints, then wires everything up on DOMContentLoaded, after every page script
   has drawn its HTML. It has to be a file: the server's Content-Security-Policy (script-src 'self')
   blocks inline <script> blocks, so the one-line inline still switch would never run.
   design/BUILD-NOTES.md has the markup for each hook and the site each element came from. */

/* The still switch: ?still=1 in the address turns every animation off (for screenshots). */
if (/[?&]still=1(&|$)/.test(location.search)) document.documentElement.classList.add("still");
document.documentElement.classList.add("js");

(() => {
  const html = document.documentElement;
  const quiet = () => html.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Icons in static HTML ----
     <span data-icon="arrow" data-icon-size="18" aria-hidden="true"></span> gets our own icon,
     window.swIcon("arrow", 18), from js/sw-icons.js (names in design/icons/README.md, default 20px).
     A name our set does not have falls back to UI.icon (js/ui.js), if that page loads it. */
  const hasSw = (name) => !!(window.SWI && window.swIcon && Object.prototype.hasOwnProperty.call(window.SWI, name));
  // ui.js declares `const UI` (a global binding, not a window property), so look it up by name.
  const icon = (name, size) => {
    if (hasSw(name)) return window.swIcon(name, size || 20);
    if (typeof UI !== "undefined" && UI.icon) return UI.icon(name, size || 16);
    return "";
  };
  function icons(scope) {
    scope.querySelectorAll("[data-icon]").forEach((el) => {
      if (el.dataset.swReady) return;
      const svg = icon(el.dataset.icon, Number(el.dataset.iconSize) || 0);
      if (!svg) return;
      el.dataset.swReady = "1";
      el.innerHTML = svg;
    });
  }

  /* ---- Header menu (phones and small tablets) ----
     Element from: Browserbase (www.browserbase.com/01-section): the toggle opens a full-height panel
     under the bar; Escape closes it. Ours also returns focus to the button, closes on a link click,
     a click outside, tabbing out, or growing past the phone layout, and locks the page behind it.
     <button data-menu-button aria-controls="site-nav" aria-expanded="false">
       <span data-icon="bars"></span><span data-menu-label>Menu</span></button> */
  function menu() {
    const btn = document.querySelector("[data-menu-button]");
    if (!btn || btn.dataset.swMenu) return;
    btn.dataset.swMenu = "1";
    const bar = btn.closest(".sw-header, .topbar");
    const nav = document.getElementById(btn.getAttribute("aria-controls"));
    if (!bar || !nav) return;
    const label = btn.querySelector("[data-menu-label]");
    const glyph = btn.querySelector("[data-icon]");
    const isOpen = () => bar.classList.contains("is-open");
    const set = (open, focusBtn) => {
      bar.classList.toggle("is-open", open);
      document.body.classList.toggle("sw-menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (label) label.textContent = open ? "Close" : "Menu"; else btn.textContent = open ? "Close" : "Menu";
      if (glyph) glyph.innerHTML = icon(open ? "xmark" : "bars");
      if (open) { const first = nav.querySelector("a"); if (first) first.focus(); }
      else if (focusBtn) btn.focus();
    };
    btn.addEventListener("click", () => set(!isOpen()));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) set(false, true); });
    document.addEventListener("click", (e) => { if (isOpen() && !bar.contains(e.target)) set(false); });
    bar.addEventListener("focusout", (e) => { if (isOpen() && e.relatedTarget && !bar.contains(e.relatedTarget)) set(false); });
    matchMedia("(min-width: 900px)").addEventListener("change", (e) => { if (e.matches && isOpen()) set(false); });
  }

  /* ---- Tabs with a sliding indicator ----
     Underline from ButterCMS (buttercms.com/07-section), segmented from Clerk (clerk.com/01-section),
     vertical from UptimeRobot (uptimerobot.com/08-section). Keyboard pattern as ButterCMS's
     (arrows, Home, End, roving tabindex), with automatic activation.
     <div class="sw-tabs" data-tabs>                         (+ sw-tabs--segmented | sw-tabs--vertical)
       <div class="sw-tabs-list" role="tablist" aria-label="…">
         <button class="sw-tab" role="tab" id="t1" aria-controls="p1" aria-selected="true">…</button> …
       </div>
       <div class="sw-tabs-panels">
         <div class="sw-tabs-panel" role="tabpanel" id="p1" aria-labelledby="t1" tabindex="0">…</div> …
       </div>
     </div>
     One indicator slides to the selected tab with transform only. The block fires "sw:tabchange"
     with detail { index, tab, panel }. The old class names (.tabs-list, .tabs-tab, .tabs-panel) work too. */
  function tabs(root) {
    if (!root || root.dataset.swReady) return;
    const list = root.querySelector('[role="tablist"]');
    if (!list) return;
    const all = () => [...list.querySelectorAll('[role="tab"]')];
    if (!all().length) return;
    root.dataset.swReady = "1";
    const vertical = root.classList.contains("sw-tabs--vertical");
    if (vertical) list.setAttribute("aria-orientation", "vertical");
    const bar = document.createElement("span");
    bar.className = "sw-tabs-indicator tabs-indicator";
    bar.setAttribute("aria-hidden", "true");
    list.appendChild(bar);

    const panelOf = (t) => document.getElementById(t.getAttribute("aria-controls"));
    const stacked = root.classList.contains("tabs--stack") || root.classList.contains("sw-tabs--stack");
    const fill = root.classList.contains("tabs--fill") || root.classList.contains("sw-tabs--segmented");
    const place = () => {
      const t = list.querySelector('[role="tab"][aria-selected="true"]');
      if (!t || !t.offsetWidth) return;   // not on screen yet (hidden parent): try again on resize
      if (vertical) {
        bar.style.height = "";
        bar.style.transform = `translate(0, ${t.offsetTop}px) scaleY(${t.offsetHeight / 100})`;
      } else {
        const y = fill ? t.offsetTop : t.offsetTop + t.offsetHeight - 3;
        bar.style.height = fill ? t.offsetHeight + "px" : "";
        bar.style.transform = `translate(${t.offsetLeft}px, ${y}px) scaleX(${t.offsetWidth / 100})`;
      }
      if (!list.classList.contains("is-ready")) requestAnimationFrame(() => list.classList.add("is-ready"));
    };
    const select = (tab, focus) => {
      const before = list.querySelector('[role="tab"][aria-selected="true"]');
      all().forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const p = panelOf(t);
        if (!p) return;
        if (stacked) { p.toggleAttribute("data-inactive", !on); p.setAttribute("aria-hidden", String(!on)); }
        else p.hidden = !on;
        if (on && before && before !== tab && !quiet()) {
          p.classList.remove("is-entering"); void p.offsetWidth; p.classList.add("is-entering");
        }
      });
      if (focus) tab.focus();
      place();
      if (before !== tab) root.dispatchEvent(new CustomEvent("sw:tabchange", { bubbles: true, detail: { index: all().indexOf(tab), tab, panel: panelOf(tab) } }));
    };
    list.addEventListener("click", (e) => { const t = e.target.closest('[role="tab"]'); if (t && list.contains(t)) select(t); });
    list.addEventListener("keydown", (e) => {
      const items = all(), i = items.indexOf(document.activeElement);
      if (i < 0) return;
      const keys = vertical ? { ArrowDown: i + 1, ArrowUp: i - 1 } : { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + 1, ArrowUp: i - 1 };
      const to = { ...keys, Home: 0, End: items.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      select(items[(to + items.length) % items.length], true);
    });
    const start = all().find((t) => t.getAttribute("aria-selected") === "true") || all()[0];
    list.classList.remove("is-ready");   // first paint: put everything in place without the slide
    select(start, false);
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(place).observe(list);
    else addEventListener("resize", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    root.swSelect = (i) => { const t = all()[i]; if (t) select(t); };
  }

  /* ---- Code window: type text in, one character at a time ----
     SW.type(el, "Meet at noon", { speed: 45, delay: 0 }) returns a Promise that resolves when done.
     With reduced motion or ?still=1 the text appears at once. A caret shows while it types.
     Markup shortcut: <span data-type="Meet at noon"></span> types itself when it scrolls into view
     (data-type-delay="400" waits first). Screen readers get the full text from the start. */
  function type(el, text, opts = {}) {
    const speed = opts.speed || 45, delay = opts.delay || 0;
    el.setAttribute("aria-label", text);
    if (quiet()) { el.textContent = text; return Promise.resolve(); }
    el.textContent = "";
    const caret = document.createElement("span");
    caret.className = "sw-caret"; caret.setAttribute("aria-hidden", "true");
    const out = document.createElement("span"); out.setAttribute("aria-hidden", "true");
    el.append(out, caret);
    return new Promise((done) => {
      let i = 0;
      const step = () => {
        out.textContent = text.slice(0, ++i);
        if (i < text.length) setTimeout(step, speed);
        else { caret.remove(); el.textContent = text; done(); }
      };
      setTimeout(step, delay);
    });
  }
  function typers(scope) {
    const items = [...scope.querySelectorAll("[data-type]")].filter((el) => !el.dataset.swReady);
    items.forEach((el) => { el.dataset.swReady = "1"; if (quiet()) el.textContent = el.dataset.type; });
    if (quiet() || !items.length) return;
    const go = (el) => type(el, el.dataset.type, { delay: Number(el.dataset.typeDelay) || 0 });
    if (typeof IntersectionObserver === "undefined") { items.forEach(go); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { io.unobserve(e.target); go(e.target); }
    }), { threshold: 0.6 });
    items.forEach((el) => { el.textContent = ""; io.observe(el); });
  }

  /* ---- Copy button on a code window ----
     <button type="button" class="sw-code-copy" data-copy>Copy</button> inside .sw-code (or .cw / .py)
     copies the code lines. data-copy="#some-id" copies that element's text instead.
     The label says "Copied" for 2 seconds and a hidden status line tells screen readers. */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((ok, fail) => {
      const ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? ok() : fail(); } catch (err) { fail(err); }
      ta.remove();
    });
  }
  const codeOf = (box) => {
    const lines = box.querySelectorAll(".sw-code-lines > li, .cw-code > li");
    if (lines.length) return [...lines].map((li) => li.textContent.replace(/\u00a0/g, " ")).join("\n").replace(/[ \t]+$/gm, "");
    const ta = box.querySelector("textarea"); if (ta) return ta.value;
    const pre = box.querySelector("pre, code"); return pre ? pre.textContent : "";
  };
  function copyButtons(scope) {
    scope.querySelectorAll("[data-copy]").forEach((b) => {
      if (b.dataset.swReady) return;
      b.dataset.swReady = "1";
      const label = b.textContent.trim() || "Copy";
      let say = b.parentElement.querySelector(".sw-copy-status");
      if (!say) { say = document.createElement("span"); say.className = "sr-only sw-copy-status"; say.setAttribute("role", "status"); b.after(say); }
      let timer;
      b.addEventListener("click", () => {
        const target = b.dataset.copy ? document.querySelector(b.dataset.copy) : b.closest(".sw-code, .cw, .py");
        if (!target) return;
        const text = b.dataset.copy ? codeOf(target) || target.textContent : codeOf(target);
        copyText(text).then(() => { b.textContent = "Copied"; say.textContent = "Code copied."; },
          () => { b.textContent = "Press Ctrl+C"; say.textContent = "Could not copy. Select the code and press Ctrl+C."; });
        clearTimeout(timer);
        timer = setTimeout(() => { b.textContent = label; say.textContent = ""; }, 2000);
      });
    });
  }

  /* ---- Code window footer ----
     <p class="sw-code-foot" data-auto></p> becomes "Python, 7 lines" (data-lang="…" changes the word). */
  function codeFeet(scope) {
    scope.querySelectorAll(".sw-code-foot[data-auto], .cw-foot[data-auto]").forEach((f) => {
      const box = f.closest(".sw-code, .cw");
      const n = box ? box.querySelectorAll(".sw-code-lines > li, .cw-code > li").length : 0;
      if (n) f.textContent = `${f.dataset.lang || "Python"}, ${n} ${n === 1 ? "line" : "lines"}`;
    });
  }

  /* ---- Password Show / Hide ----
     <div class="sw-input-group"><input class="sw-input" type="password" id="pw" …>
       <button type="button" class="sw-btn sw-btn--ghost" data-password-toggle aria-controls="pw">Show</button></div>
     Only switches the input between type="password" and type="text". Its name, id and value never change. */
  function passwords(scope) {
    scope.querySelectorAll("[data-password-toggle]").forEach((b) => {
      if (b.dataset.swReady) return;
      b.dataset.swReady = "1";
      const input = document.getElementById(b.getAttribute("aria-controls")) || b.parentElement.querySelector("input");
      if (!input) return;
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        const show = input.type === "password";
        input.type = show ? "text" : "password";
        b.setAttribute("aria-pressed", String(show));
        b.textContent = show ? "Hide" : "Show";
      });
    });
  }

  /* ---- Code window: hanging indent ----
     Each code line gets --indent = its leading spaces, so a wrapped row hangs under its own code.
     Set from script because the CSP blocks style="" attributes in HTML. */
  function indents(scope) {
    scope.querySelectorAll(".sw-code-lines > li > code, .cw-code > li > code").forEach((c) => {
      const n = (c.textContent.match(/^ */) || [""])[0].length;
      if (n) c.style.setProperty("--indent", n);
    });
  }

  function init(root = document) {
    icons(root);
    menu();
    indents(root);
    root.querySelectorAll("[data-tabs]").forEach(tabs);
    copyButtons(root);
    codeFeet(root);
    passwords(root);
    typers(root);
  }

  window.SW = { init, tabs, menu, type, copyText, icon };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init());
  else init();
})();
