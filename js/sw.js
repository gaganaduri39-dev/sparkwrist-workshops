/* SparkWrist components: the small scripts behind css/sw.css.
   Plain JavaScript, no libraries. Every piece works without this file too:
   the menu links show in the bar, every tab panel shows, details/summary opens.

   window.SW.init(root)          wire up everything inside root (safe to call twice)
   window.SW.tabs(el)            one [data-tabs] block
   window.SW.menu()              the header's Menu button
   window.SW.editor(box, opts)   mount the real code editor (CodeMirror 6, vendor/codemirror/cm.js) in box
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

  /* ---- Arrow Fill Button on touch ----
     From the source (Hyperiux Vault's Arrow Fill Button): a finger has no hover, so a press plays the fill and it
     stays for the length of the animation after the finger lifts. The mouse uses :hover in css/sw.css. */
  document.addEventListener("pointerdown", (e) => {
    const b = e.pointerType !== "mouse" && e.target.closest && e.target.closest("[data-afb]");
    if (!b) return;
    clearTimeout(b._afb); b.dataset.pressed = "true";
    const up = () => { b._afb = setTimeout(() => { b.dataset.pressed = "false"; }, 450); b.removeEventListener("pointerup", up); b.removeEventListener("pointercancel", up); };
    b.addEventListener("pointerup", up); b.addEventListener("pointercancel", up);
  });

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

  /* ---- The code editor: CodeMirror 6, never an imitation ----
     SW.editor(box, { doc, readOnly, label, onRun, minLines, maxLines }) mounts window.SWEditor
     (vendor/codemirror/cm.js) inside box and returns its handle ({ get, set, focus, markLine, clearMark, view }),
     or null when the page did not load the editor (box then keeps showing its plain <pre>).
     CodeMirror writes its stylesheet with style-mod. Mounted in the page itself, style-mod adds a <style>
     element, which the Content-Security-Policy blocks (style-src 'self'), so the editor would show unstyled.
     Inside a shadow root it uses adoptedStyleSheets (CSSOM) instead, which the policy allows.
     The plain <pre> the page wrote in box stays in the page (a shadow root hides it), so a Copy button
     with data-copy="#box-id" still finds the code. js/pages/home.js mounts its own lab the same way. */
  function editor(box, opts = {}) {
    if (!window.SWEditor || !box || !box.attachShadow || box.shadowRoot || typeof CSSStyleSheet === "undefined" || !("adoptedStyleSheets" in Document.prototype)) return null;
    const shadow = box.attachShadow({ mode: "open" });
    const frame = new CSSStyleSheet();
    frame.replaceSync(":host { display: flex; flex-direction: column; min-width: 0; }"
      + " .sw-cm { flex: 1; display: flex; min-width: 0; min-height: 0; }"
      + " .sw-cm > .cm-editor { flex: 1; min-width: 0; border-radius: 0; }"
      + " .sw-cm > .cm-editor.cm-focused { outline-offset: -3px; }");
    shadow.adoptedStyleSheets = [frame];
    const mount = document.createElement("div");
    mount.className = "sw-cm";
    shadow.append(mount);
    const ed = window.SWEditor.create(mount, opts);
    // A sample that is only read: a phone does not open its keyboard when the code is tapped.
    if (opts.readOnly && ed.view) ed.view.contentDOM.setAttribute("inputmode", "none");
    return ed;
  }

  /* ---- Copy button under a code sample ----
     <button type="button" class="sw-btn sw-btn--secondary sw-btn--sm" data-copy="#code-id">
       <span data-icon="copy" data-icon-size="16" aria-hidden="true"></span><span data-copy-label>Copy</span></button>
     copies the text of the <pre> inside #code-id (the box SW.editor mounted the editor in).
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
    const ta = box.querySelector("textarea"); if (ta) return ta.value;
    const pre = box.querySelector("pre, code"); return (pre || box).textContent;
  };
  function copyButtons(scope) {
    scope.querySelectorAll("[data-copy]").forEach((b) => {
      if (b.dataset.swReady) return;
      b.dataset.swReady = "1";
      const word = b.querySelector("[data-copy-label]") || b;
      const label = word.textContent.trim() || "Copy";
      let say = b.parentElement.querySelector(".sw-copy-status");
      if (!say) { say = document.createElement("span"); say.className = "sr-only sw-copy-status"; say.setAttribute("role", "status"); b.after(say); }
      let timer;
      b.addEventListener("click", () => {
        const target = b.dataset.copy ? document.querySelector(b.dataset.copy) : b.closest(".py");
        if (!target) return;
        copyText(codeOf(target).replace(/\u00a0/g, " ").replace(/[ \t]+$/gm, "")).then(() => { word.textContent = "Copied"; say.textContent = "Code copied."; },
          () => { word.textContent = "Press Ctrl+C"; say.textContent = "Could not copy. Select the code and press Ctrl+C."; });
        clearTimeout(timer);
        timer = setTimeout(() => { word.textContent = label; say.textContent = ""; }, 2000);
      });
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

  function init(root = document) {
    icons(root);
    menu();
    root.querySelectorAll("[data-tabs]").forEach(tabs);
    copyButtons(root);
    passwords(root);
  }

  window.SW = { init, tabs, menu, editor, copyText, icon };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init());
  else init();
})();
