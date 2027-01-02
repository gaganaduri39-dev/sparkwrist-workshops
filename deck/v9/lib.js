/* SparkWrist deck, ninth version: the builder.
 *
 * A slide is a list of things placed by hand on a 1920 x 1080 canvas, drawn in the order given:
 *   { pic: 'media/x.jpg', x, y, w, h }              a picture file as it is
 *   { html: '<div>...</div>', x, y, w, h }          a snippet drawn by the browser, saved as one picture
 *   { text: 'words' | [{ text, color, bold, font, size, br }], x, y, w, h, size, font, color, align, valign }   real, editable text
 *   { box: true, x, y, w, h, fill, line, lineW }    a plain rectangle      { oval: true, ... }  an oval
 *   { para: true, x, y, w, h, lean, fill, morph }   a slanted panel: x, y, w, h is the box around it, lean how far its top is pushed to the right.
 *     Panels with the same `morph` name are the same panel on every slide: between slides it glides from one place to the next (PowerPoint's Morph).
 * Any item may have:  rot (degrees), name, alt, g ('card1': items with the same g become one PowerPoint group),
 *   fx: { do: 'fade|wipe|fly|rise|zoom|stamp|swing|path|pulse|spin|grow', from: 'left|right|top|bottom', at: ms, ms: length }   its animation.
 *     press: 1 makes it wait for the next press of the key, 2 for the one after that; `at` counts from there.
 *   A group takes its animation from the first item in it that has one.
 * build() writes the .pptx with native PowerPoint animations and our fonts inside the file, checks it, and draws every slide.
 * film() plays the same slides and the same animations in a browser and saves them as a video.
 */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { execFileSync, spawn } = require('child_process');
const need = (n) => require(require.resolve(n, { paths: [__dirname, path.join(__dirname, '..', 'v4'), path.join(__dirname, '..', 'build'), process.env.NODE_PATH || '', '/opt/node22/lib/node_modules'].filter(Boolean) }));
const W = 1920, H = 1080, inch = (px) => px / 144, pt = (px) => px / 2, EMU = 6350;      // 1 px = 6350 EMU, 2 px = 1 pt
const C = { blue: '2F6FEB', blueDark: '1F4FB5', navy: '13294B', deep: '0B1B33', yellow: 'FFD23F', sky: 'EAF2FF', mid: 'BFD6FF', white: 'FFFFFF', grey: '5B6B84' };
const F = { body: 'Archivo', black: 'Archivo Black' };      // the same two fonts as our flyer
const here = (...p) => path.join(__dirname, ...p), url = (f) => 'file://' + (path.isAbsolute(f) ? f : here(f));
const SKILL = '/root/.claude/skills/synced/0aec5dea-4816-4343-937d-1559e9b72ce2_a8ae585c-f5fa-4dbe-8ce2-261d44a790da/pptx';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const FACES = [['Archivo', 400, 'Archivo-Regular'], ['Archivo', 700, 'Archivo-Bold'], ['Archivo Black', 400, 'ArchivoBlack-Regular']];
const CSS = () => FACES.filter((f) => fs.existsSync(here('fonts', f[2] + '.ttf'))).map(([n, w, f]) => `@font-face{font-family:"${n}";font-weight:${w};src:url(${url('fonts/' + f + '.ttf')})}`).join('') +
  '*{box-sizing:border-box}html,body{margin:0;background:transparent}body{font-family:Archivo;color:#13294B;-webkit-font-smoothing:antialiased}img{display:block}';

async function browser(fn) { const b = await need('playwright').chromium.launch({ args: ['--allow-file-access-from-files', '--font-render-hinting=none'] }); try { return await fn(b); } finally { await b.close(); } }

/* Turns items tilted together: each one is moved around (cx, cy) and turned by the same angle, so a card and its words stay one piece in every program. */
function tilt(items, deg, cx, cy) {
  if (cx == null) { const x0 = Math.min(...items.map((i) => i.x)), x1 = Math.max(...items.map((i) => i.x + i.w)), y0 = Math.min(...items.map((i) => i.y)), y1 = Math.max(...items.map((i) => i.y + i.h)); cx = (x0 + x1) / 2; cy = (y0 + y1) / 2; }
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return items.map((i) => { const mx = i.x + i.w / 2 - cx, my = i.y + i.h / 2 - cy; return { ...i, x: cx + mx * c - my * s - i.w / 2, y: cy + mx * s + my * c - i.h / 2, rot: (i.rot || 0) + deg }; });
}

/* 1. every browser-drawn piece becomes a picture. Pieces that hang off the slide are cut at its edge. */
async function draw(slides, out) {
  fs.mkdirSync(path.join(out, 'art'), { recursive: true });
  const jobs = [];
  for (const s of slides) for (const el of s.items) if (el.html) {
    const css = CSS() + (s.css || ''), ext = el.jpg ? 'jpg' : 'png', k = el.k || 2;
    const files = (el.html.match(/file:\/\/[^)"']+/g) || []).map((f) => { try { const t = fs.statSync(decodeURI(f.slice(7))); return t.size + ':' + t.mtimeMs; } catch (e) { throw new Error('missing picture ' + f); } });
    let crop = { x: 0, y: 0, width: el.w, height: el.h };
    if (!el.rot && !el.whole) { const cx = Math.max(0, -el.x), cy = Math.max(0, -el.y); crop = { x: cx, y: cy, width: Math.min(el.w, W - el.x) - cx, height: Math.min(el.h, H - el.y) - cy }; if (crop.width <= 0 || crop.height <= 0) { el._skip = 1; continue; } el._b = { x: el.x + cx, y: el.y + cy, w: crop.width, h: crop.height }; }
    el._f = path.join(out, 'art', crypto.createHash('md5').update(css + el.html + el.w + 'x' + el.h + k + JSON.stringify(crop) + files.join()).digest('hex').slice(0, 14) + '.' + ext);
    if (!fs.existsSync(el._f) && !jobs.some((j) => j.el._f === el._f)) jobs.push({ el, css, crop, k, ext });
  } else if (el.pic) el._f = path.isAbsolute(el.pic) ? el.pic : here(el.pic);
  if (jobs.length) await browser(async (b) => {
    const work = async (list) => { for (const { el, css, crop, k, ext } of list) {
      const c = await b.newContext({ deviceScaleFactor: k, viewport: { width: Math.ceil(el.w), height: Math.ceil(el.h) } }), p = await c.newPage(), f = el._f + '.html';
      fs.writeFileSync(f, `<!doctype html><meta charset=utf8><style>${css}</style><body><div style="position:relative;width:${el.w}px;height:${el.h}px;overflow:hidden">${el.html}</div>`);
      await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForFunction(() => [...document.images].every((i) => i.complete));
      const bad = await p.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src)); if (bad.length) throw new Error('picture did not load: ' + bad[0]);
      if (el.words) { const o = await p.evaluate(() => { const box = document.body.firstElementChild, r = document.createRange(); r.selectNodeContents(box); const q = r.getBoundingClientRect(), b = box.getBoundingClientRect(); return [Math.round(q.right - b.right), Math.round(q.bottom - b.bottom)]; }); if (o[0] > 2 || o[1] > (el.slack || 26)) console.log(`CUT: "${el.alt}" needs ${Math.max(0, o[0])} px more width, ${Math.max(0, o[1])} px more height`); }
      await p.screenshot(ext === 'jpg' ? { path: el._f, type: 'jpeg', quality: 88, clip: crop } : { path: el._f, omitBackground: true, clip: crop }); fs.unlinkSync(f); await c.close();
    } };
    await Promise.all([0, 1, 2].map((n) => work(jobs.filter((_, i) => i % 3 === n))));
  });
  const png = jobs.map((j) => j.el._f).filter((f) => f.endsWith('.png')); if (png.length) execFileSync('node', [here('tools', 'shrink.js'), ...png]);
  return jobs.length;
}

/* 2. PowerPoint animations, written the way PowerPoint writes them */
const SIDE = { top: [1, 'up'], right: [2, 'right'], bottom: [4, 'down'], left: [8, 'left'] };
function timing(list) {
  // list: [{ id, sp (true for shapes with words), fx: [...] }]
  // press: 0 (or nothing) plays by itself when the slide opens, 1 waits for the next press of the key, and so on; `at` counts from there
  let n = 2; const id = () => ++n, builds = [], used = {}; let presses = '', body = '', first = true;
  const all = list.flatMap((t) => t.fx.map((f) => ({ ...f, press: f.press || 0, t }))).sort((a, b) => a.press - b.press || a.at - b.at);
  const part = (press) => { const a = id(), b = id(); body = ''; first = true; return () => { presses += `<p:par><p:cTn id="${a}" fill="hold"><p:stCondLst><p:cond delay="indefinite"/>${press ? '' : '<p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond>'}</p:stCondLst><p:childTnLst><p:par><p:cTn id="${b}" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>${body}</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>`; }; };
  let now = -1, done = () => {};
  for (const f of all) {
    if (f.press !== now) { done(); now = f.press; done = part(now); }
    const tgt = `<p:tgtEl><p:spTgt spid="${f.t.id}"/></p:tgtEl>`, ms = f.ms || 500, side = SIDE[f.from] || SIDE.bottom;
    const attr = (a) => `<p:attrNameLst>${a.map((x) => `<p:attrName>${x}</p:attrName>`).join('')}</p:attrNameLst>`;
    const show = () => `<p:set><p:cBhvr><p:cTn id="${id()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>${tgt}${attr(['style.visibility'])}</p:cBhvr><p:to><p:strVal val="visible"/></p:to></p:set>`;
    const soft = (filter = 'fade', d = ms) => `<p:animEffect transition="in" filter="${filter}"><p:cBhvr><p:cTn id="${id()}" dur="${d}"/>${tgt}</p:cBhvr></p:animEffect>`;
    const move = (a, vals, ease = ' decel="100000"', num) => `<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="${id()}" dur="${ms}"${ease} fill="hold"/>${tgt}${attr([a])}</p:cBhvr><p:tavLst>${vals.map(([tm, v]) => `<p:tav tm="${tm}"><p:val>${num ? `<p:fltVal val="${v}"/>` : `<p:strVal val="${v}"/>`}</p:val></p:tav>`).join('')}</p:tavLst></p:anim>`;
    const go = (a, v) => move(a, [[0, v], [100000, '#' + a]]);
    let p = { id: 10, sub: 0, cls: 'entr', in: '' };
    if (f.do === 'fade') p.in = show() + soft();
    else if (f.do === 'wipe') p = { id: 22, sub: side[0], cls: 'entr', in: show() + soft(`wipe(${side[1]})`) };
    else if (f.do === 'fly') { const v = { left: ['0-#ppt_w/2', '#ppt_y'], right: ['1+#ppt_w/2', '#ppt_y'], top: ['#ppt_x', '0-#ppt_h/2'], bottom: ['#ppt_x', '1+#ppt_h/2'] }[f.from || 'bottom']; p = { id: 2, sub: side[0], cls: 'entr', in: show() + go('ppt_x', v[0]) + go('ppt_y', v[1]) }; }
    else if (f.do === 'rise') p = { id: 42, sub: 0, cls: 'entr', in: show() + soft() + go('ppt_x', '#ppt_x') + go('ppt_y', f.from === 'top' ? '#ppt_y-.06' : '#ppt_y+.06') };
    else if (f.do === 'zoom') p = { id: 53, sub: 16, cls: 'entr', in: show() + go('ppt_w', '0') + go('ppt_h', '0') + soft() };
    else if (f.do === 'stamp') p = { id: 23, sub: 288, cls: 'entr', in: show() + go('ppt_w', '1.7*#ppt_w') + go('ppt_h', '1.7*#ppt_h') + soft('fade', Math.round(ms * .6)) };
    else if (f.do === 'swing') p = { id: 49, sub: 0, cls: 'entr', in: show() + soft('fade', Math.round(ms * .35)) + move('style.rotation', [[0, f.by || -16], [45000, -(f.by || -16) * .45], [75000, (f.by || -16) * .2], [100000, 0]], '', true) };
    else if (f.do === 'path') p = { id: 0, sub: 0, cls: 'path', ease: f.even ? '' : f.land ? ' decel="90000"' : ' accel="20000" decel="20000"', in: `<p:animMotion origin="layout" path="M ${f.start ? `${(f.start[0] / W).toFixed(5)} ${(f.start[1] / H).toFixed(5)}` : '0 0'} ${f.to.map(([x, y]) => `L ${(x / W).toFixed(5)} ${(y / H).toFixed(5)}`).join(' ')} E" pathEditMode="relative" ptsTypes="${'A'.repeat(f.to.length + 1)}"><p:cBhvr><p:cTn id="${id()}" dur="${ms}" fill="hold"/>${tgt}${attr(['ppt_x', 'ppt_y'])}</p:cBhvr></p:animMotion>` };
    else if (f.do === 'spin') p = { id: 8, sub: 0, cls: 'emph', ease: f.even ? '' : ' accel="25000" decel="25000"', in: `<p:animRot by="${Math.round(f.by * 60000)}"><p:cBhvr><p:cTn id="${id()}" dur="${ms}" fill="hold"/>${tgt}<p:attrNameLst><p:attrName>r</p:attrName></p:attrNameLst></p:cBhvr></p:animRot>` };
    else if (f.do === 'grow') p = { id: 6, sub: 0, cls: 'emph', ease: ' decel="60000"', in: `<p:animScale><p:cBhvr><p:cTn id="${id()}" dur="${ms}" fill="hold"/>${tgt}</p:cBhvr><p:by x="${f.k || 110000}" y="${f.k || 110000}"/></p:animScale>` };
    else if (f.do === 'pulse') p = { id: 6, sub: 0, cls: 'emph', in: `<p:animScale><p:cBhvr><p:cTn id="${id()}" dur="${Math.round(ms / 2)}" autoRev="1" fill="hold"/>${tgt}</p:cBhvr><p:by x="${f.k || 108000}" y="${f.k || 108000}"/></p:animScale>` };
    else throw new Error('no such animation: ' + f.do);
    let grp = ''; if (f.t.sp) { const k = used[f.t.id] = f.t.id in used ? used[f.t.id] + 1 : 0; grp = ` grpId="${k}"`; builds.push(`<p:bldP spid="${f.t.id}" grpId="${k}"${f.t.bg ? ' animBg="1"' : ''}/>`); }
    body += `<p:par><p:cTn id="${id()}" presetID="${p.id}" presetClass="${p.cls}" presetSubtype="${p.sub}"${p.ease || ''} fill="hold"${grp} nodeType="${!first ? 'withEffect' : now ? 'clickEffect' : 'afterEffect'}"><p:stCondLst><p:cond delay="${Math.round(f.at || 0)}"/></p:stCondLst><p:childTnLst>${p.in}</p:childTnLst></p:cTn></p:par>`;
    first = false;
  }
  done(); if (!presses) return '';
  return `<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst><p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>` +
    presses +
    `</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst><p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq></p:childTnLst></p:cTn></p:par></p:tnLst>` +
    (builds.length ? `<p:bldLst>${builds.join('')}</p:bldLst>` : '') + `</p:timing>`;
}
const MORPH = '<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006"><mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159"><p:transition spd="slow" p14:dur="1100" xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main"><p159:morph option="byObject"/></p:transition></mc:Choice><mc:Fallback><p:transition spd="med"><p:fade/></p:transition></mc:Fallback></mc:AlternateContent>';   // older PowerPoint fades instead
const CHANGE = { fade: '<p:fade/>', push: '<p:push dir="u"/>', pushleft: '<p:push dir="l"/>', wipe: '<p:wipe dir="l"/>', wipedown: '<p:wipe dir="d"/>', cover: '<p:cover dir="u"/>', coverleft: '<p:cover dir="l"/>', pull: '<p:pull dir="u"/>', split: '<p:split orient="vert" dir="out"/>', zoom: '<p:zoom dir="in"/>' };

const list = (fx) => (fx ? (Array.isArray(fx) ? fx : [fx]) : []).map((f) => ({ at: 0, ms: 500, ...f }));
/* the pieces that move: single items, or whole groups */
function movers(items) {
  const res = [], seen = {};
  items.forEach((el, i) => { if (el._skip) return; if (el.g) { if (!seen[el.g]) { seen[el.g] = { key: el.g, items: [], fx: [] }; res.push(seen[el.g]); } seen[el.g].items.push(i); if (!seen[el.g].fx.length && el.fx) seen[el.g].fx = list(el.fx); } else res.push({ key: null, items: [i], fx: list(el.fx) }); });
  return res;
}

async function build({ out, name, slides, title, fonts = true, render = true }) {
  fs.mkdirSync(out, { recursive: true }); const drawn = await draw(slides, out);
  const P = need('pptxgenjs'), pres = new P(); pres.layout = 'LAYOUT_WIDE'; pres.title = title;
  pres.author = 'Gagan Aduri, Krishay Kondapalli and Woody Liu'; pres.company = 'Bridgeland High School FBLA'; pres.subject = 'FBLA Event Planning'; pres.theme = { headFontFace: F.black, bodyFontFace: F.body };
  slides.forEach((s, si) => {
    const sl = pres.addSlide(); if (s.bgPic) sl.background = { path: path.isAbsolute(s.bgPic) ? s.bgPic : here(s.bgPic) }; else sl.background = { color: s.bg || C.white };
    s.items.forEach((el, i) => {
      if (el._skip) return; const b = el._b || el; el._n = el.morph ? '!!' + el.morph : `${el.name || (el.text != null ? 'Words' : el._f ? 'Picture' : 'Shape')} ${si + 1}.${i + 1}`;
      if (!el.rot && !el.para && !el.whole && (b.x < -.5 || b.y < -.5 || b.x + b.w > W + .5 || b.y + b.h > H + .5)) console.warn(`Slide ${si + 1}: "${el._n}" runs past the slide edge`);
      const box = { x: inch(b.x), y: inch(b.y), w: inch(b.w), h: inch(b.h), objectName: el._n, ...(el.rot ? { rotate: ((el.rot % 360) + 360) % 360 } : {}) };
      if (el._f) sl.addImage({ path: el._f, altText: el.alt || '', ...box });
      else if (el.para) sl.addShape(pres.ShapeType.parallelogram, { ...box, fill: { color: el.fill }, line: { type: 'none' } });
      else if (el.text != null) {
        const run = (r) => ({ text: r.text, options: { fontFace: r.font || el.font || F.body, fontSize: pt(r.size || el.size || 36), color: r.color || el.color || C.navy, bold: /Black/.test(r.font || el.font || '') ? false : r.bold != null ? r.bold : !!el.bold, ...(r.strike ? { strike: 'sngStrike' } : {}), ...(r.br ? { breakLine: true } : {}) } });
        sl.addText(Array.isArray(el.text) ? el.text.map(run) : [run({ text: el.text })], { margin: 0, isTextBox: true, fit: 'none', wrap: el.wrap !== false, valign: el.valign || 'top', align: el.align || 'left', fontFace: el.font || F.body, fontSize: pt(el.size || 36), color: el.color || C.navy, ...(el.lh ? { lineSpacingMultiple: el.lh } : {}), ...(el.track ? { charSpacing: el.track } : {}), ...box });
      } else sl.addShape(el.oval ? pres.ShapeType.ellipse : el.radius ? pres.ShapeType.roundRect : pres.ShapeType.rect, { ...box, ...(el.radius ? { rectRadius: inch(el.radius) } : {}), fill: el.fill ? { color: el.fill, transparency: el.alpha != null ? 100 - el.alpha : 0 } : { type: 'none' }, line: el.line ? { color: el.line, width: pt(el.lineW || 4), dashType: el.dash ? 'dash' : 'solid' } : { type: 'none' } });
    });
    if (s.notes) sl.addNotes(s.notes);
  });
  const file = path.join(out, name + '.pptx'); await pres.writeFile({ fileName: file });
  // groups, animations, slide changes and fonts go in afterwards
  const plan = slides.map((s) => ({ change: s.change === 'morph' ? MORPH : `<p:transition spd="${s.speed || 'med'}">${CHANGE[s.change || 'fade']}</p:transition>`, lean: Object.fromEntries(s.items.filter((e) => e.para).map((e) => [e._n, Math.round(e.lean / Math.min(e.w, e.h) * 1e5)])), movers: movers(s.items).map((m) => ({ key: m.key, names: m.items.map((i) => s.items[i]._n), boxes: m.items.map((i) => { const b = s.items[i]._b || s.items[i]; return [b.x, b.y, b.w, b.h].map((v) => Math.round(v * EMU)); }), sp: m.items.length === 1 && !m.key && !s.items[m.items[0]]._f, bg: s.items[m.items[0]].text == null, fx: m.fx })) }));
  const pf = path.join(out, 'plan.json'); fs.writeFileSync(pf, JSON.stringify(plan));
  execFileSync('python3', [here('tools', 'finish.py'), file, pf, fonts ? here('fonts') : '-'], { stdio: 'inherit' });
  // finish.py tells us the ids; the animation code is then added
  const ids = JSON.parse(fs.readFileSync(pf + '.ids', 'utf8'));
  fs.writeFileSync(pf, JSON.stringify(plan.map((s, i) => timing(s.movers.map((m, j) => ({ id: ids[i][j], sp: m.sp, bg: m.bg, fx: m.fx })).filter((m) => m.fx.length)))));
  execFileSync('python3', [here('tools', 'finish.py'), file, pf, 'timing'], { stdio: 'inherit' }); fs.unlinkSync(pf); fs.unlinkSync(pf + '.ids');
  let ok; try { ok = execFileSync('python3', [path.join(SKILL, 'scripts/office/validate.py'), file], { encoding: 'utf8' }).trim().split('\n').pop(); } catch (e) { ok = 'CHECK FAILED: ' + String(e.stdout || e.message).slice(0, 1500); }
  console.log(`${drawn} pieces drawn. ${ok} ${(fs.statSync(file).size / 1e6).toFixed(1)} MB`);
  if (!render) return file;
  execFileSync('python3', [path.join(SKILL, 'scripts/office/soffice.py'), '--headless', '--convert-to', 'pdf', '--outdir', out, file], { stdio: 'ignore' });
  for (const f of fs.readdirSync(out)) if (/^slide-\d+\.png$/.test(f)) fs.unlinkSync(path.join(out, f));
  execFileSync('pdftoppm', ['-png', '-scale-to-x', '1920', '-scale-to-y', '1080', path.join(out, name + '.pdf'), path.join(out, 'slide')]);
  return file;
}

/* 3. the same slides, moving, as a video */
const poly = (e) => `polygon(${[[e.x + e.lean, e.y], [e.x + e.w, e.y], [e.x + e.w - e.lean, e.y + e.h], [e.x, e.y + e.h]].map((p) => p.map((v) => v.toFixed(1) + 'px').join(' ')).join(',')})`, GLIDE = 1100;
function page(s, prev) {
  const one = (el) => {
    if (el._skip) return ''; if (el.para) return `<div style="position:absolute;inset:0;background:#${el.fill};clip-path:${poly(el)}"></div>`; const b = el._b || el, at = `position:absolute;left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;${el.rot ? `transform:rotate(${el.rot}deg);` : ''}`;
    if (el._f) return `<img src="file://${el._f}" style="${at}">`;
    if (el.text != null) { const runs = (Array.isArray(el.text) ? el.text : [{ text: el.text }]).map((r) => `<span style="font-family:'${r.font || el.font || F.body}';font-size:${r.size || el.size || 36}px;color:#${r.color || el.color || C.navy};font-weight:${!/Black/.test(r.font || el.font || '') && (r.bold != null ? r.bold : el.bold) ? 700 : 400}">${esc(r.text)}</span>${r.br ? '<br>' : ''}`).join('');
      return `<div style="${at}display:flex;flex-direction:column;justify-content:${{ top: 'flex-start', middle: 'center', bottom: 'flex-end' }[el.valign || 'top']}"><div style="text-align:${el.align || 'left'};line-height:${(el.lh || 1) * 1.088};white-space:pre-wrap;letter-spacing:${(el.track || 0) * 2}px;font-size:${el.size || 36}px">${runs}</div></div>`; }
    return `<div style="${at}${el.fill ? `background:#${el.fill};opacity:${(el.alpha != null ? el.alpha : 100) / 100};` : ''}${el.line ? `border:${el.lineW || 4}px ${el.dash ? 'dashed' : 'solid'} #${el.line};` : ''}border-radius:${el.oval ? '50%' : (el.radius || 0) + 'px'}"></div>`;
  };
  const ms = movers(s.items), html = ms.map((m, k) => { const bs = m.items.map((i) => s.items[i]._b || s.items[i]), x0 = Math.min(...bs.map((b) => b.x)), y0 = Math.min(...bs.map((b) => b.y)), x1 = Math.max(...bs.map((b) => b.x + b.w)), y1 = Math.max(...bs.map((b) => b.y + b.h));
    m.box = [x0, y0, x1, y1]; return `<div id="m${k}" style="position:absolute;inset:0;transform-origin:${(x0 + x1) / 2}px ${(y0 + y1) / 2}px">${m.items.map((i) => one(s.items[i])).join('')}</div>`; }).join('');
  const every = ms.flatMap((m) => m.fx), from = [0]; for (let k = 1; every.some((f) => (f.press || 0) >= k); k++) from.push(from[k - 1] + Math.max(0, ...every.filter((f) => (f.press || 0) === k - 1).map((f) => f.at + f.ms)) + (s.wait || 1300));   // when the key is pressed in the video
  const bg = s.bgPic ? `background:url(file://${path.isAbsolute(s.bgPic) ? s.bgPic : here(s.bgPic)}) 0 0/100% 100%` : `background:#${s.bg || C.white}`;
  const glide = prev && s.change === 'morph' ? GLIDE : 0, was = {}; if (glide) prev.items.forEach((e) => { if (e.morph) was[e.morph] = e; });
  const old = glide ? `<div id=old style="position:absolute;inset:0">${prev.items.filter((e) => !e.para).map((e) => { const gone = [].concat(e.fx || []).filter((f) => f.do === 'path').pop(), [x, y] = gone ? gone.to[gone.to.length - 1] : [0, 0]; return x || y ? `<div style="position:absolute;inset:0;transform:translate(${x}px,${y}px)">${one(e)}</div>` : one(e); }).join('')}</div>` : '';
  const morph = glide ? ms.map((m, k) => ({ id: 'm' + k, e: s.items[m.items[0]] })).filter((m) => m.e.morph && was[m.e.morph]).map((m) => ({ id: m.id, from: poly(was[m.e.morph]), to: poly(m.e), c0: '#' + was[m.e.morph].fill, c1: '#' + m.e.fill })) : [];
  const stay = glide ? ms.map((m, k) => ({ id: 'm' + k, m })).filter(({ m }) => m.fx.every((f) => /path|spin|grow|pulse/.test(f.do)) && !s.items[m.items[0]].para).map((x) => x.id) : [];
  return { glide, morph, stay, bg: glide ? ['#' + prev.bg, '#' + s.bg] : null, html: `<!doctype html><meta charset=utf8><style>${CSS()}</style><body><div id=stage style="position:relative;width:1920px;height:1080px;overflow:hidden;${bg}">${old}${html}</div>`, plan: ms.map((m, k) => ({ id: 'm' + k, box: m.box, fx: m.fx.map((f) => ({ ...f, at: f.at + from[f.press || 0] + glide })) })).filter((m) => m.fx.length) };
}
const PLAY = ({ plan, morph, stay, bg, glide }) => {
  if (glide) { const o = { duration: glide, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'both' }; document.getElementById('stage').animate([{ backgroundColor: bg[0] }, { backgroundColor: bg[1] }], o); document.getElementById('old').animate([{ opacity: 1 }, { opacity: 0 }], { duration: glide * .4, fill: 'both' });
    for (const id of stay) document.getElementById(id).animate([{ opacity: 0 }, { opacity: 1 }], { delay: glide * .35, duration: glide * .55, fill: 'both' });
    for (const m of morph) document.getElementById(m.id).firstElementChild.animate([{ clipPath: m.from, backgroundColor: m.c0 }, { clipPath: m.to, backgroundColor: m.c1 }], o); }
  for (const m of plan) { const n = document.getElementById(m.id), [x0, y0, x1, y1] = m.box, base = { fill: 'both' };
    for (const f of m.fx) { const o = { ...base, delay: f.at, duration: f.ms, easing: 'cubic-bezier(.2,.7,.3,1)' }, clip = (a) => `inset(${a})`;
      const T = y0, R = 1920 - x1, B = 1080 - y1, L = x0, on = `${T}px ${R}px ${B}px ${L}px`, off = { left: `${T}px ${1920 - x0}px ${B}px ${L}px`, right: `${T}px ${R}px ${B}px ${x1}px`, top: `${T}px ${R}px ${1080 - y0}px ${L}px`, bottom: `${y1}px ${R}px ${B}px ${L}px` };
      if (f.do === 'fade') n.animate([{ opacity: 0 }, { opacity: 1 }], o);
      if (f.do === 'wipe') { n.animate([{ clipPath: clip(off[f.from || 'left']) }, { clipPath: clip(on) }], { ...o, easing: 'linear', fill: 'backwards' }); }
      if (f.do === 'fly') n.animate([{ transform: { left: `translateX(${-x1}px)`, right: `translateX(${1920 - x0}px)`, top: `translateY(${-y1}px)`, bottom: `translateY(${1080 - y0}px)` }[f.from || 'bottom'] }, { transform: 'none' }], o);
      if (f.do === 'rise') n.animate([{ opacity: 0, transform: `translateY(${f.from === 'top' ? -65 : 65}px)` }, { opacity: 1, transform: 'none' }], o);
      if (f.do === 'zoom') n.animate([{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'none' }], o);
      if (f.do === 'stamp') n.animate([{ opacity: 0, transform: 'scale(1.7)' }, { opacity: 1, offset: .6 }, { opacity: 1, transform: 'none' }], o);
      if (f.do === 'swing') { const b = f.by || -16; n.animate([{ opacity: 0 }, { opacity: 1, offset: .35 }, { opacity: 1 }], { ...o, easing: 'linear' }); n.animate([{ transform: `rotate(${b}deg)` }, { transform: `rotate(${-b * .45}deg)`, offset: .45 }, { transform: `rotate(${b * .2}deg)`, offset: .75 }, { transform: 'none' }], { ...o, easing: 'ease-in-out' }); }
      if (f.do === 'path') n.animate([f.start || [0, 0], ...f.to].map(([x, y]) => ({ transform: `translate(${x}px,${y}px)` })), { ...o, easing: f.even ? 'linear' : f.land ? 'cubic-bezier(.12,.75,.3,1)' : 'ease-in-out', fill: 'forwards' });
      if (f.do === 'spin') n.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${f.by}deg)` }], { ...o, easing: f.even ? 'linear' : 'ease-in-out', fill: 'forwards' });
      if (f.do === 'grow') n.animate([{ transform: 'none' }, { transform: `scale(${(f.k || 110000) / 100000})` }], { ...o, easing: 'ease-out', fill: 'forwards' });
      if (f.do === 'pulse') n.animate([{ transform: 'none' }, { transform: `scale(${(f.k || 108000) / 100000})` }, { transform: 'none' }], { ...o, fill: 'none' }); } }
  document.getAnimations().forEach((a) => a.pause());
};
/* frames for the slides in `only` (or all), one mp4 per slide, then joined */
async function film({ out, name, slides, fps = 25, width = 1280, hold = 1600 }) {
  await draw(slides, out); const dir = path.join(out, 'film'); fs.mkdirSync(dir, { recursive: true });
  const todo = slides.map((s, i) => i), no = (i) => slides[i].no || i + 1;
  await browser(async (b) => { const next = todo.slice(); const work = async () => { while (next.length) { const i = next.shift(), pg = page(slides[i], i && slides[i - 1].no === (slides[i].no || 0) - 1 ? slides[i - 1] : null), c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: width / W }), p = await c.newPage(), f = path.join(dir, `p${no(i)}.html`);
    fs.writeFileSync(f, pg.html); await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForFunction(() => [...document.images].every((x) => x.complete)); await p.evaluate(PLAY, { plan: pg.plan, morph: pg.morph, stay: pg.stay, bg: pg.bg, glide: pg.glide });
    const end = Math.max(600, pg.glide, ...pg.plan.flatMap((m) => m.fx.map((x) => x.at + x.ms))), n = Math.ceil(end / 1000 * fps) + 1, mp4 = path.join(dir, `s${String(no(i)).padStart(2, '0')}.mp4`);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-vf', `tpad=stop_mode=clone:stop_duration=${hold / 1000},scale=${width}:-2`, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', String(fps), mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let k = 0; k < n; k++) { await p.evaluate((t) => document.getAnimations().forEach((a) => { a.currentTime = t; }), k * 1000 / fps); const buf = await p.screenshot({ type: 'jpeg', quality: 92 }); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise((r) => ff.on('close', r)); fs.unlinkSync(f); await c.close(); } }; await Promise.all([work(), work(), work()]); });
  const files = fs.readdirSync(dir).filter((f) => /^s\d+\.mp4$/.test(f)).sort().map((f) => path.join(dir, f)), lst = path.join(dir, 'list.txt'); /* slides filmed earlier stay in the video */ fs.writeFileSync(lst, files.map((f) => `file '${f}'`).join('\n'));
  const mp4 = path.join(out, name + '.mp4'); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', mp4]); return mp4;
}
module.exports = { W, H, C, F, here, url, esc, tilt, browser, build, film, page, PLAY, CSS, movers };
