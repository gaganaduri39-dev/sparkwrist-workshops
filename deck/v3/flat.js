/* Turns a group of slide items (rectangles, text boxes, drawings) into ONE picture.
 *
 * Why: a graph built from loose pieces (bars, labels, a line, arrows) comes apart in Canva, because Canva swaps
 * the font and moves text boxes on its own. One picture cannot come apart. Use it for graphs and anything whose
 * pieces must stay lined up. The picture keeps a description (alt) with the numbers, for screen readers.
 *
 *   const { flat } = require('../flat.js');
 *   items.push(flat('Budget graph', [ ...pieces ], 'Budget: $70, spent $52, donated $60'));
 *
 * The pieces keep their slide coordinates; the picture is placed where they sit. */
const L = require('./lib.js');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const hex = (c) => (c == null ? null : c[0] === '#' ? c : '#' + c);

function textHtml(el, dx, dy) {
  const runs = Array.isArray(el.text) ? el.text : [{ text: el.text }];
  const inner = runs.map((r) => {
    const fam = r.font || el.font || L.F.body;
    const size = r.size || el.size || 40;
    const color = hex(r.color || el.color || L.C.white);
    const bold = r.bold != null ? r.bold : !!el.bold;
    const italic = r.italic || el.italic;
    return `<span style="font-family:'${fam}','Mona Sans';font-size:${size}px;color:${color};font-weight:${bold ? 700 : 400}${italic ? ';font-style:italic' : ''}">${esc(r.text)}</span>${r.breakLine ? '<br>' : ''}`;
  }).join('');
  const jc = { top: 'flex-start', middle: 'center', bottom: 'flex-end' }[el.valign || 'top'];
  return `<div style="position:absolute;left:${el.x - dx}px;top:${el.y - dy}px;width:${el.w}px;height:${el.h}px;display:flex;flex-direction:column;justify-content:${jc};text-align:${el.align || 'left'};line-height:${el.lineH || 1.2}"><div>${inner}</div></div>`;
}

function pieceHtml(el, dx, dy) {
  const box = `position:absolute;left:${el.x - dx}px;top:${el.y - dy}px;width:${el.w}px;height:${el.h}px`;
  if (el.rect) return `<div style="${box};background:${el.fill ? hex(el.fill) : 'transparent'}${el.line ? `;box-shadow:inset 0 0 0 ${el.lineW || 3}px ${hex(el.line)}` : ''}"></div>`;
  if (el.text != null) return textHtml(el, dx, dy);
  if (el.art) return `<div style="${box}">${el.art.replace('<svg ', `<svg width="${el.w}" height="${el.h}" style="display:block" `)}</div>`;
  if (el.html) return `<div style="${box};display:flex;align-items:center;justify-content:center">${el.html}</div>`;
  throw new Error(`flat(): cannot draw item "${el.name || '?'}"`);
}

function flat(name, pieces, alt) {
  const x0 = Math.max(0, Math.min(...pieces.map((p) => p.x)));
  const y0 = Math.max(0, Math.min(...pieces.map((p) => p.y)));
  const x1 = Math.min(L.W, Math.max(...pieces.map((p) => p.x + p.w)));
  const y1 = Math.min(L.H, Math.max(...pieces.map((p) => p.y + p.h)));
  const w = Math.round(x1 - x0), h = Math.round(y1 - y0);
  const body = pieces.map((p) => pieceHtml(p, x0, y0)).join('');
  return { html: `<div style="position:relative;width:${w}px;height:${h}px;overflow:hidden">${body}</div>`, x: Math.round(x0), y: Math.round(y0), w, h, name, alt: alt || name };
}

module.exports = { flat };
