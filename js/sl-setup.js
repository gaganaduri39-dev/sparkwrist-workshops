/* Shoelace 2.20.1 set-up for app.html (loaded as a module after the classic scripts).
   1. Base path: components load from our own copy in vendor/shoelace (no CDN; CSP script-src 'self').
   2. Icons: <sl-icon name="..."> shows our own set (js/sw-icons.js). Shoelace's internal icons
      (password eye, close, chevrons) use ours where the idea matches.
      Both libraries read one same-origin sprite, assets/sw-sprite.svg (made by design/icons/make-sprite.js),
      with <use href>. Shoelace's usual way is to fetch() each icon, and data: URLs, which our
      Content-Security-Policy blocks for fetch() (connect-src 'self'); a sprite needs no fetch.
   3. ?still=1: Shoelace's open and close animations are turned off (prefers-reduced-motion is
      already handled by Shoelace itself).
   4. The autoloader: each <sl-*> element is defined the first time it appears in the page.
   design/APP-NOTES.md has the how-to. */
import { setBasePath } from "../vendor/shoelace/utilities/base-path.js";
import { registerIconLibrary } from "../vendor/shoelace/utilities/icon-library.js";
import { setDefaultAnimation } from "../vendor/shoelace/utilities/animation-registry.js";
// Lit 3.2.1 as bundled in Shoelace 2.20.1: Z is lit-html's private export object, E is its `nothing`.
// Same URL as the components import, so this is the one Lit module they all use.
import { Z as litInternals, E as litNothing } from "../vendor/shoelace/chunks/chunk.OOP2EFQH.js";

/* CSP: a few Shoelace templates bind the style attribute (sl-progress-ring writes
   style="--percentage: ..." and style="stroke-dashoffset: ...", and Lit's styleMap writes its first value
   as an attribute too, e.g. the sl-progress-bar width). Lit commits those with setAttribute("style"),
   which our policy blocks (style-src has no 'unsafe-inline'), so the ring and bar drew full.
   Writing the same text through element.style (CSSOM) is allowed by CSP, so Lit's attribute part does
   that for the style attribute only. Nothing in Shoelace's files is edited and the CSP is unchanged.
   (litInternals.H is Lit's AttributePart and .j its commit; both names are fixed in this pinned build.) */
const AttributePart = litInternals && litInternals.H;
if (AttributePart && typeof AttributePart.prototype.j === "function" && !AttributePart.prototype.swCsp) {
  const commit = AttributePart.prototype.j;
  AttributePart.prototype.j = function (value) {
    if (this.name === "style" && this.element && this.element.style) {
      this.element.style.cssText = value === litNothing || value == null ? "" : String(value);
      return;
    }
    return commit.call(this, value);
  };
  AttributePart.prototype.swCsp = true;
}

const base = new URL("../vendor/shoelace", import.meta.url).href;
setBasePath(base);

const sprite = new URL("../assets/sw-sprite.svg?v=37", import.meta.url).href;
const has = (name) => !!(window.SWI && Object.prototype.hasOwnProperty.call(window.SWI, name));
registerIconLibrary("default", {
  resolver: (name) => (has(name) ? `${sprite}#swi-${name}` : ""),
  spriteSheet: true,
});
const SYSTEM = ["caret", "check", "chevron-down", "chevron-left", "chevron-right", "copy", "eye", "eye-slash", "eyedropper",
  "grip-vertical", "indeterminate", "person-fill", "play-fill", "pause-fill", "radio", "star-fill", "x-lg", "x-circle-fill"];
registerIconLibrary("system", {
  resolver: (name) => (SYSTEM.includes(name) ? `${sprite}#sys-${name}` : ""),
  spriteSheet: true,
});

if (document.documentElement.classList.contains("still")) {
  const ANIM = {
    "sl-alert": ["alert.show", "alert.hide"],
    "sl-copy-button": ["copy.in", "copy.out"],
    "sl-details": ["details.show", "details.hide"],
    "sl-dialog": ["dialog.show", "dialog.hide", "dialog.denyClose", "dialog.overlay.show", "dialog.overlay.hide"],
    "sl-drawer": ["drawer.showTop", "drawer.showEnd", "drawer.showBottom", "drawer.showStart", "drawer.hideTop", "drawer.hideEnd",
      "drawer.hideBottom", "drawer.hideStart", "drawer.denyClose", "drawer.overlay.show", "drawer.overlay.hide"],
    "sl-dropdown": ["dropdown.show", "dropdown.hide"],
    "sl-select": ["select.show", "select.hide"],
    "sl-tooltip": ["tooltip.show", "tooltip.hide"],
  };
  // A component sets its default animations when its module runs, just before it is defined, so wait for that.
  for (const [tag, names] of Object.entries(ANIM)) {
    customElements.whenDefined(tag).then(() => names.forEach((n) => setDefaultAnimation(n, null)));
  }
}

/* sl-copy-button's inner button has no name of its own (its copy-label is only shown in a tooltip), so a
   screen reader hears just "button". Give the inner button the same words as an aria-label after each render. */
customElements.whenDefined("sl-copy-button").then(() => {
  const C = customElements.get("sl-copy-button");
  const name = (el) => { const b = el.shadowRoot && el.shadowRoot.querySelector('[part~="button"]'); if (b) b.setAttribute("aria-label", el.copyLabel || "Copy"); };
  const updated = C.prototype.updated;
  C.prototype.updated = function (changed) { if (updated) updated.call(this, changed); name(this); };
  const walk = (root) => root.querySelectorAll("*").forEach((e) => { if (e.localName === "sl-copy-button") e.updateComplete.then(() => name(e)); if (e.shadowRoot) walk(e.shadowRoot); });
  walk(document);
});

// Load the autoloader only after the base path is set (static imports would run it first).
await import("../vendor/shoelace/shoelace-autoloader.js");
document.documentElement.classList.add("sl-ready");
