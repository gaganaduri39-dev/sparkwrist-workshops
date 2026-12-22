/* SparkWrist code editor: CodeMirror 6 (MIT, https://codemirror.net), bundled once by esbuild into
 * vendor/codemirror/cm.js (an IIFE, no CDN). Build: bash tools/build-editor.sh
 *
 *   const ed = SWEditor.create(parent, { doc, readOnly, onRun, onChange, label, minLines, maxLines });
 *   ed.get()            the code
 *   ed.set(text)        replace the code (counts as one undo step)
 *   ed.focus()
 *   ed.markLine(n)      highlight line n (Python stopped there) and, unless read-only, select it
 *   ed.clearMark()
 *   ed.view             the CodeMirror EditorView, for anything else
 *
 *   SWEditor.highlight(code)  HTML for a code sample that is shown, not edited (quiz and drill questions):
 *                             the same Lezer Python parser and the same colours as the editor, as spans.
 *
 * What the editor does: line numbers, Python highlighting, bracket matching and closing, undo/redo
 * (Ctrl+Z, Ctrl+Shift+Z / Ctrl+Y), Tab types spaces up to the next multiple of 4 (Shift+Tab takes them
 * away; with a selection Tab indents the lines), Enter keeps the indent and adds 4 after a colon,
 * Backspace in leading spaces removes one indent step, Ctrl+Enter (Cmd+Enter) runs. Esc then Tab
 * leaves the editor (CodeMirror's tab focus mode), so Tab never traps a keyboard user.
 *
 * Styles: CodeMirror adds its own through adoptedStyleSheets (CSSOM), which the site's
 * Content-Security-Policy allows; no <style> element and no style="" attribute is written.
 */
import { EditorState, StateEffect, StateField, Prec, Compartment, EditorSelection } from "@codemirror/state";
import {
  EditorView, keymap, lineNumbers, highlightActiveLine, highlightActiveLineGutter,
  highlightSpecialChars, drawSelection, Decoration
} from "@codemirror/view";
import { defaultKeymap, history, historyKeymap, indentMore, indentLess } from "@codemirror/commands";
import { indentUnit, indentOnInput, bracketMatching, syntaxHighlighting, HighlightStyle } from "@codemirror/language";
import { closeBrackets, closeBracketsKeymap } from "@codemirror/autocomplete";
import { python } from "@codemirror/lang-python";
import { tags as t, highlightCode } from "@lezer/highlight";
import { pythonLanguage } from "@codemirror/lang-python";
import { StyleModule } from "style-mod";

/* Colours. The editor is navy #13294B; every token colour below is 4.5:1 or more on navy, on the
   active-line navy #1B3561 and on the selection #2E4C80 (tools/build-editor.sh prints the ratios). */
const C = {
  bg: "#13294B", gutter: "#0F2340", line: "#1B3561", sel: "#2E4C80", text: "#F2F5FA",
  dim: "#B7C5DB", keyword: "#FFD23F", string: "#A8E6B4", number: "#FFBE9E", fn: "#A6D0FF",
  builtin: "#D9C8FF", error: "#4A2438", cursor: "#FFD23F", ring: "#2F6FEB"
};

const theme = EditorView.theme({
  "&": { color: C.text, backgroundColor: C.bg, fontSize: "16px", borderRadius: "calc(var(--radius, 0.5rem) - 2px)" },
  "&.cm-focused": { outline: `3px solid ${C.ring}`, outlineOffset: "2px" },
  ".cm-scroller": { fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', lineHeight: "1.6", overflow: "auto",
    // No ligatures: students must see the two characters they type (!= and ==, not one joined sign).
    fontVariantLigatures: "none" },
  ".cm-content": { padding: "8px 0", caretColor: C.cursor },
  ".cm-line": { padding: "0 12px 0 8px" },
  "&.cm-focused .cm-cursor": { borderLeftColor: C.cursor, borderLeftWidth: "2px" },
  ".cm-cursor": { borderLeftColor: C.cursor, borderLeftWidth: "2px" },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, ::selection": { backgroundColor: C.sel },
  ".cm-activeLine": { backgroundColor: C.line },
  ".cm-gutters": { backgroundColor: C.gutter, color: C.dim, border: "none", borderRight: `1px solid ${C.line}` },
  ".cm-lineNumbers .cm-gutterElement": { padding: "0 10px 0 12px", minWidth: "2.5ch" },
  ".cm-activeLineGutter": { backgroundColor: C.line, color: C.text },
  "&.cm-focused .cm-matchingBracket": { backgroundColor: C.sel, outline: `1px solid ${C.keyword}`, color: "inherit" },
  ".cm-matchingBracket": { backgroundColor: C.sel, color: "inherit" },
  "&.cm-focused .cm-nonmatchingBracket": { backgroundColor: C.error, outline: `1px solid ${C.number}` },
  ".cm-sw-error": { backgroundColor: C.error },
  ".cm-sw-error.cm-activeLine": { backgroundColor: C.error },
  ".cm-specialChar": { color: C.number }
}, { dark: true });

const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.definitionKeyword, t.moduleKeyword, t.operatorKeyword, t.bool, t.null, t.self], color: C.keyword },
  { tag: [t.string, t.special(t.string), t.docString], color: C.string },
  { tag: [t.number, t.integer, t.float], color: C.number },
  { tag: [t.function(t.variableName), t.function(t.definition(t.variableName)), t.definition(t.function(t.variableName))], color: C.fn },
  { tag: [t.standard(t.variableName), t.className, t.definition(t.className)], color: C.builtin },
  { tag: [t.comment, t.lineComment], color: C.dim, fontStyle: "italic" },
  { tag: [t.operator, t.punctuation, t.paren, t.squareBracket, t.brace, t.separator, t.derefOperator], color: C.text },
  { tag: [t.variableName, t.propertyName, t.attributeName], color: C.text },
  { tag: t.invalid, color: C.number }
]);

/* The line Python stopped on. */
const setMark = StateEffect.define();
const markField = StateField.define({
  create: () => Decoration.none,
  update(deco, tr) {
    deco = tr.docChanged ? Decoration.none : deco.map(tr.changes);
    for (const e of tr.effects) if (e.is(setMark)) {
      deco = e.value == null ? Decoration.none : Decoration.set([Decoration.line({ class: "cm-sw-error" }).range(e.value)]);
    }
    return deco;
  },
  provide: (f) => EditorView.decorations.from(f)
});

/* Tab with nothing selected types spaces up to the next multiple of 4, like the old editor did. */
const tabSpaces = (view) => {
  const { state } = view;
  if (state.readOnly) return false;
  if (state.selection.ranges.some((r) => !r.empty)) return indentMore(view);
  view.dispatch(state.changeByRange((r) => {
    const line = state.doc.lineAt(r.head), col = r.head - line.from;
    const add = " ".repeat(4 - (col % 4));
    return { changes: { from: r.head, insert: add }, range: EditorSelection.cursor(r.head + add.length) };
  }), { scrollIntoView: true, userEvent: "input" });
  return true;
};

/* Typing over a selection. Chrome replaces the selected (coloured) text itself and tries to keep its look by
   writing a style attribute, which the site's Content-Security-Policy refuses with a console error. Nothing
   breaks, but there should be no errors, so the editor makes this change itself: the same steps CodeMirror
   takes for typed text (the input handlers first, such as closeBrackets wrapping a selection in brackets, then
   a plain replace). Composed input (IME, dead keys) and multi-cursor edits are left to CodeMirror. */
const typeOverSelection = EditorView.domEventHandlers({
  beforeinput(e, view) {
    if (e.inputType !== "insertText" || !e.data || view.composing || view.state.readOnly) return false;
    const sel = view.state.selection;
    if (sel.ranges.length !== 1 || sel.main.empty) return false;
    const { from, to } = sel.main, text = e.data;
    const plain = () => view.state.update(view.state.replaceSelection(text), { scrollIntoView: true, userEvent: "input.type" });
    e.preventDefault();
    if (!view.state.facet(EditorView.inputHandler).some((h) => h(view, from, to, text, plain))) view.dispatch(plain());
    return true;
  }
});

const still = () => document.documentElement.classList.contains("still")
  || (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches);

function create(parent, opts = {}) {
  const readOnly = !!opts.readOnly;
  const ro = new Compartment();
  const runKeys = Prec.highest(keymap.of([{ key: "Mod-Enter", preventDefault: true, run: () => { if (opts.onRun) opts.onRun(); return true; } }]));
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc: opts.doc || "",
      extensions: [
        runKeys,
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightSpecialChars(),
        history(),
        // ?still=1 and reduced motion: a steady cursor (no blinking).
        drawSelection({ cursorBlinkRate: still() ? 0 : 1200 }),
        EditorState.allowMultipleSelections.of(false),
        indentOnInput(),
        syntaxHighlighting(highlight),
        bracketMatching(),
        closeBrackets(),
        highlightActiveLine(),
        python(),
        indentUnit.of("    "),
        EditorState.tabSize.of(4),
        keymap.of([
          ...closeBracketsKeymap,
          { key: "Tab", run: tabSpaces, shift: indentLess },
          ...defaultKeymap,
          ...historyKeymap
        ]),
        ro.of([EditorState.readOnly.of(readOnly)]),
        EditorView.contentAttributes.of({
          "aria-label": opts.label || "Python code",
          ...(readOnly ? { "aria-readonly": "true" } : {}),
          autocorrect: "off", autocapitalize: "off", spellcheck: "false", translate: "no"
        }),
        markField,
        typeOverSelection,
        theme,
        EditorView.updateListener.of((u) => { if (u.docChanged && opts.onChange) opts.onChange(u.state.doc.toString()); })
      ]
    })
  });
  // Height: between minLines and maxLines lines of code, then it scrolls (set through the CSSOM).
  const lh = 16 * 1.6, pad = 16;
  if (opts.minLines) view.scrollDOM.style.minHeight = `${Math.round(opts.minLines * lh + pad)}px`;
  if (opts.maxLines) view.scrollDOM.style.maxHeight = `${Math.round(opts.maxLines * lh + pad)}px`;
  // Arrow keys inside the editor belong to the editor, not to page shortcuts (teach mode's arrows).
  view.dom.addEventListener("keydown", (e) => { if (/^Arrow|^Page|^Home$|^End$/.test(e.key)) e.stopPropagation(); });

  return {
    view,
    get: () => view.state.doc.toString(),
    set: (text) => {
      text = String(text == null ? "" : text);
      if (text === view.state.doc.toString()) return;
      view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text }, selection: { anchor: Math.min(view.state.selection.main.head, text.length) } });
    },
    focus: () => view.focus(),
    markLine: (n) => {
      const doc = view.state.doc;
      if (!n || n < 1 || n > doc.lines) return;
      const line = doc.line(n);
      const tr = { effects: [setMark.of(line.from), EditorView.scrollIntoView(line.from, { y: "nearest" })] };
      if (!readOnly) tr.selection = { anchor: line.from, head: line.to };
      view.dispatch(tr);
    },
    clearMark: () => view.dispatch({ effects: setMark.of(null) }),
    setReadOnly: (on) => view.dispatch({ effects: ro.reconfigure([EditorState.readOnly.of(!!on)]) }),
    destroy: () => view.destroy()
  };
}

/* A code sample in a question: parsed by Lezer's Python grammar, coloured by the editor's own highlight
   style. The caller puts the result inside <pre class="sw-code">; the colour classes come from the
   style module, mounted here through the CSSOM. */
const escHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function highlightHtml(code) {
  code = String(code == null ? "" : code);
  StyleModule.mount(document, highlight.module);
  let out = "";
  highlightCode(code, pythonLanguage.parser.parse(code), highlight,
    (text, classes) => { out += classes ? `<span class="${classes}">${escHtml(text)}</span>` : escHtml(text); },
    () => { out += "\n"; });
  return out;
}

window.SWEditor = { create, highlight: highlightHtml, version: "codemirror 6 (view 6.44.2, state 6.7.6, lang-python 6.2.1)" };
