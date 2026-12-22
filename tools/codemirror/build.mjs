// esbuild script for vendor/codemirror/cm.js (run by tools/build-editor.sh with the build folder's esbuild).
// One patch: style-mod (CodeMirror's style injector) writes a <style> element when it mounts in a page,
// which the site's Content-Security-Policy (style-src 'self') blocks, so the editor would be unstyled.
// It already knows how to use a constructed stylesheet (adoptedStyleSheets, CSSOM, allowed by the policy)
// but only inside a shadow root. The patch lets the document use that path too.
import * as esbuild from "esbuild";
import { readFile } from "node:fs/promises";

const [entry, outfile, banner] = process.argv.slice(2);
const cspSafeStyleMod = {
  name: "csp-safe-style-mod",
  setup(build) {
    build.onLoad({ filter: /style-mod[\\/]src[\\/]style-mod\.js$/ }, async (args) => {
      const src = await readFile(args.path, "utf8");
      const from = "if (!root.head && root.adoptedStyleSheets && win.CSSStyleSheet) {";
      if (!src.includes(from)) throw new Error("style-mod changed: the CSP patch no longer applies");
      return { contents: src.replace(from, "if (root.adoptedStyleSheets && win.CSSStyleSheet) {"), loader: "js" };
    });
  }
};
await esbuild.build({
  entryPoints: [entry], outfile, bundle: true, format: "iife", minify: true, target: "es2019",
  legalComments: "none", banner: { js: banner }, plugins: [cspSafeStyleMod], logLevel: "info"
});
