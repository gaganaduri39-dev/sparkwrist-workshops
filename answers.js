/* The leaders' answer key: GET /api/class/answers, for logged-in leaders only (js/hub.js shows it next to each run sheet).
   This repository is public, so the answers are kept locked in answers.locked (AES-256-GCM). The server opens them with
   the ANSWER_KEY setting. Without that setting the site works as normal and the answer key says it is locked.
   weeks: { 1: { lab: [{ title, code }], case: { title, answers: [{ q, a, code }] }, project, watch: [...] } } */
const fs = require("fs"), path = require("path"), crypto = require("crypto");

function open(file, secret) {
  if (!secret) return { locked: true, weeks: {} };
  try {
    const b = Buffer.from(fs.readFileSync(file, "utf8").trim(), "base64");
    const key = crypto.scryptSync(secret, b.subarray(0, 16), 32);
    const d = crypto.createDecipheriv("aes-256-gcm", key, b.subarray(16, 28));
    d.setAuthTag(b.subarray(28, 44));
    return JSON.parse(Buffer.concat([d.update(b.subarray(44)), d.final()]).toString("utf8"));
  } catch (e) {
    console.error("The answer key did not open:", e.message);
    return { locked: true, weeks: {} };
  }
}
module.exports = open(path.join(__dirname, "answers.locked"), process.env.ANSWER_KEY);
