/* The SparkWrist Workshops server: static pages, the workshop API (api.js) and Sparky (sparky-server.js).
 * Runs on Railway, Render, Fly or any Node host. Sends hardened security headers,
 * the same habits we teach in the workshops.
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const sparky = require("./sparky-server");
const api = require("./api");

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".md": "text/markdown; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm"
};
// Only these top-level paths are public; server code, git data, etc. are never served.
const PUBLIC = new Set(["index.html", "learn.html", "food.html", "parents.html", "app.html", "order.html", "css", "js", "assets", "py", "vendor"]);

const HEADERS = {
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Cross-Origin-Opener-Policy": "same-origin"
};

/* The Python runner page is the one place that may turn text into running code ('unsafe-eval'),
   because that is how Python runs in a browser. It is loaded in a sandboxed iframe that cannot
   reach the site's cookies or pages, and it may not load anything except its own three scripts. */
const RUNNER_HEADERS = Object.assign({}, HEADERS, {
  "Content-Security-Policy": "default-src 'none'; script-src 'self' 'unsafe-eval'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'",
  "X-Frame-Options": "SAMEORIGIN"
});
const zipped = new Map(); // gzip each text file once, then reuse it

http.createServer((req, res) => {
  if (req.url === "/api/sparky") return sparky.handle(req, res, HEADERS);
  if (req.url.startsWith("/api/")) return api.handle(req, res, HEADERS);
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", ...HEADERS });
    return res.end();
  }
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname); }
  catch { res.writeHead(400, HEADERS); return res.end("Bad request"); }

  if (urlPath === "/healthz") { res.writeHead(200, { "Content-Type": "text/plain", ...HEADERS }); return res.end("ok"); }
  if (urlPath === "/" || urlPath === "") urlPath = "/index.html";

  // Path-traversal defense: normalize, then require the result to stay inside ROOT and an allowlisted folder.
  const file = path.normalize(path.join(ROOT, urlPath));
  const rel = path.relative(ROOT, file);
  const top = rel.split(path.sep)[0];
  if (rel.startsWith("..") || path.isAbsolute(rel) || !PUBLIC.has(top)) {
    res.writeHead(404, { "Content-Type": "text/plain", ...HEADERS });
    return res.end("Not found");
  }

  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { "Content-Type": "text/plain", ...HEADERS }); return res.end("Not found"); }
    const ext = path.extname(file).toLowerCase();
    const cache = ext === ".html" || top === "js" || top === "css" ? "no-cache" : top === "py" || top === "vendor" ? "public, max-age=86400" : "public, max-age=600";
    const head = { "Content-Type": TYPES[ext] || "application/octet-stream", "Cache-Control": cache, ...(rel === path.join("py", "runner.html") ? RUNNER_HEADERS : HEADERS) };
    const text = /^(text\/|application\/(json|manifest)|image\/svg)/.test(head["Content-Type"]);
    if (text && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
      const tag = file + ":" + st.mtimeMs;
      let buf = zipped.get(tag);
      if (!buf) { buf = zlib.gzipSync(fs.readFileSync(file)); zipped.set(tag, buf); }
      res.writeHead(200, { ...head, "Content-Encoding": "gzip", Vary: "Accept-Encoding", "Content-Length": buf.length });
      return res.end(req.method === "HEAD" ? undefined : buf);
    }
    // Video players (Safari above all) ask for a file in pieces, so answer byte ranges.
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    if (range && (range[1] || range[2])) {
      const start = range[1] ? Number(range[1]) : Math.max(0, st.size - Number(range[2]));
      const end = range[1] && range[2] ? Math.min(Number(range[2]), st.size - 1) : st.size - 1;
      if (start > end || start >= st.size) { res.writeHead(416, { ...head, "Content-Range": `bytes */${st.size}` }); return res.end(); }
      res.writeHead(206, { ...head, "Accept-Ranges": "bytes", "Content-Range": `bytes ${start}-${end}/${st.size}`, "Content-Length": end - start + 1 });
      if (req.method === "HEAD") return res.end();
      return fs.createReadStream(file, { start, end }).pipe(res);
    }
    res.writeHead(200, { ...head, "Accept-Ranges": "bytes", "Content-Length": st.size });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}).listen(PORT, () => console.log(`SparkWrist running on port ${PORT}`));
