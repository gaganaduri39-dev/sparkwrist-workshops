import { build } from "esbuild"; import fs from "fs";
const [,, entry, out] = process.argv;
await build({ entryPoints: [entry], bundle: true, minify: true, format: "iife", globalName: "PaperShaders", outfile: out, target: "es2020", legalComments: "none",
  banner: { js: "/* @paper-design/shaders 0.0.84 (Apache-2.0, see LICENSE and NOTICE). Modified: bundled, and its injected style tag removed (the site security policy blocks it; the same rules are in our own style sheets). */" },
  plugins: [{ name: "no-inline-style", setup(b) { b.onLoad({ filter: /shader-mount\.js$/ }, (a) => { let s = fs.readFileSync(a.path, "utf8"); const re = /if \(!this\.ownerDocument\.querySelector\("style\[data-paper-shader\]"\)\) \{[\s\S]*?head\.prepend\(styleElement\);\s*\}/; if (!re.test(s)) throw new Error("style block not found"); return { contents: s.replace(re, ""), loader: "js" }; }); } }] });
