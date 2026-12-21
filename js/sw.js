/* SparkWrist components: the small scripts behind css/sw.css.
   Plain JavaScript, no libraries. Every piece works without this file too:
   the menu links show in the bar, every tab panel shows, details/summary opens.

   window.SW.init(root)    wire up everything inside root (safe to call twice)
   window.SW.tabs(el)      one [data-tabs] block
   window.SW.menu()        the header's Menu button
   Load it as the FIRST line of <head> (not at the end of <body>): it sets html.still and html.js
   before the page paints, then wires everything up on DOMContentLoaded, after every page script
   has drawn its HTML. It has to be a file: the server's Content-Security-Policy (script-src 'self')
   blocks inline <script> blocks, so the one-line inline still switch would never run.
   design/BUILD-NOTES.md has the markup for each hook. */

/* The still switch: ?still=1 in the address turns every animation off (for screenshots). */
if (/[?&]still=1(&|$)/.test(location.search)) document.documentElement.classList.add("still");
document.documentElement.classList.add("js");

(() => {
  const html = document.documentElement;
  const quiet = () => html.classList.contains("still") || matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Header menu (phones and small tablets) ----
     <button data-menu-button aria-controls="site-nav" aria-expanded="false">Menu</button>
     Opens the nav as a panel under the bar. Escape, a link, or a click outside closes it;
     Escape returns focus to the button. */
  function menu() {
    const btn = document.querySelector("[data-menu-button]");
    if (!btn || btn.dataset.swReady) return;
    btn.dataset.swReady = "1";
    const bar = btn.closest(".topbar");
    const nav = document.getElementById(btn.getAttribute("aria-controls"));
    if (!bar || !nav) return;
    const isOpen = () => bar.classList.contains("is-open");
    const set = (open, focusBtn) => {
      bar.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Close" : "Menu";
      if (open) { const first = nav.querySelector("a"); if (first) first.focus(); }
      else if (focusBtn) btn.focus();
    };
    btn.addEventListener("click", () => set(!isOpen()));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) set(false, true); });
    document.addEventListener("click", (e) => { if (isOpen() && !bar.contains(e.target)) set(false); });
    // Tabbing out of the open panel closes it, so it never hides the page behind it.
    bar.addEventListener("focusout", (e) => { if (isOpen() && e.relatedTarget && !bar.contains(e.relatedTarget)) set(false); });
    // Growing past the phone layout closes it.
    matchMedia("(min-width: 900px)").addEventListener("change", (e) => { if (e.matches && isOpen()) set(false); });
  }

  /* ---- Tabs with a sliding indicator ----
     Structure from: https://21st.dev/@ibelick/components/animated-tabs
     <div class="tabs" data-tabs>
       <div class="tabs-list" role="tablist" aria-label="…"> <button class="tabs-tab" role="tab" aria-controls="p1" aria-selected="true">…</button> … </div>
       <div class="tabs-panels"> <div class="tabs-panel" role="tabpanel" id="p1" tabindex="0">…</div> … </div>
     </div>
     Click or arrow keys pick a tab (automatic activation); Home and End jump; Tab goes into the panel.
     One indicator slides to the selected tab with transform only. The block fires "sw:tabchange"
     with detail { index, tab, panel } so a page can react. */
  function tabs(root) {
    if (!root || root.dataset.swReady) return;
    const list = root.querySelector('[role="tablist"]');
    if (!list) return;
    const all = () => [...list.querySelectorAll('[role="tab"]')];
    if (!all().length) return;
    root.dataset.swReady = "1";
    const bar = document.createElement("span");
    bar.className = "tabs-indicator";
    bar.setAttribute("aria-hidden", "true");
    list.appendChild(bar);

    const panelOf = (t) => document.getElementById(t.getAttribute("aria-controls"));
    const stacked = root.classList.contains("tabs--stack");
    const place = () => {
      const t = list.querySelector('[role="tab"][aria-selected="true"]');
      if (!t || !t.offsetWidth) return;   // not on screen yet (hidden parent): try again on resize
      const fill = root.classList.contains("tabs--fill");
      const y = fill ? t.offsetTop : t.offsetTop + t.offsetHeight - 3;
      bar.style.height = fill ? t.offsetHeight + "px" : "";
      bar.style.transform = `translate(${t.offsetLeft}px, ${y}px) scaleX(${t.offsetWidth / 100})`;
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
      const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      select(items[(to + items.length) % items.length], true);
    });
    const start = all().find((t) => t.getAttribute("aria-selected") === "true") || all()[0];
    // First paint: put everything in place without the slide.
    list.classList.remove("is-ready");
    select(start, false);
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(place).observe(list);
    else addEventListener("resize", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    root.swSelect = (i) => { const t = all()[i]; if (t) select(t); };
  }

  /* ---- Copy button on a code window ----
     <button type="button" class="cw-copy" data-copy>Copy</button> inside .cw copies the .cw-code text.
     data-copy="#some-id" copies that element's text instead. The label says "Copied" for 2 seconds. */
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
    const lines = box.querySelectorAll(".cw-code > li");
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
        const target = b.dataset.copy ? document.querySelector(b.dataset.copy) : b.closest(".cw, .py");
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
     <p class="cw-foot" data-auto></p> becomes "Python, 7 lines" (data-lang="…" changes the language word). */
  function codeFeet(scope) {
    scope.querySelectorAll(".cw-foot[data-auto]").forEach((f) => {
      const box = f.closest(".cw");
      const n = box ? box.querySelectorAll(".cw-code > li").length : 0;
      if (n) f.textContent = `${f.dataset.lang || "Python"}, ${n} ${n === 1 ? "line" : "lines"}`;
    });
  }

  /* ---- Password Show / Hide ----
     <div class="input-with-button"><input class="input" type="password" id="pw" …>
       <button type="button" class="btn btn-link" data-password-toggle aria-controls="pw" aria-pressed="false">Show</button></div>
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
     Each .cw-code line gets --indent = its leading spaces, so a wrapped row hangs under its own code.
     Set from script because the CSP blocks style="" attributes in HTML. */
  function indents(scope) {
    scope.querySelectorAll(".cw-code > li > code").forEach((c) => {
      const n = (c.textContent.match(/^ */) || [""])[0].length;
      if (n) c.style.setProperty("--indent", n);
    });
  }

  function init(root = document) {
    menu();
    indents(root);
    root.querySelectorAll("[data-tabs]").forEach(tabs);
    copyButtons(root);
    codeFeet(root);
    passwords(root);
  }

  window.SW = { init, tabs, menu, copyText };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init());
  else init();
})();
