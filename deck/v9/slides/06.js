/* Logistics: the plan of the room, as big as it gets. Students walk in and sit down; on the key press a teacher walks one out. */
module.exports = ({ N, BL, Y, WH, SKY, N2, X, B, panels, head, dot, bar }) => { const rx = 110, ry = 180, rw = 1700, rh = 740, f = (at, ms = 250) => ({ do: 'fade', at, ms });
  const items = [...panels({ blue: [-400, 470, BL, { h: 560 }], yellow: [94, 30, Y, { h: 560 }], band: [150, 90, N2, { h: 560 }], 'band 2': [2316, 90, N2], 'yellow 2': [2426, 30, Y], 'blue 2': [2476, 520, BL] }), ...head('night', '', 'LOGISTICS'), { box: true, name: 'Room', x: rx, y: ry, w: rw, h: rh, fill: WH }];
  const door = [rx + 150, ry + rh - 34], line = [ry + 372, ry + 590], tables = [[300, 0], [740, 0], [1180, 0], [520, 1], [960, 1]];
  items.push(bar(rx + 600, ry, 500, 30, BL, { name: 'Screen' }), B('Screen', rx + 1124, ry + 12, 200, 46, { size: 36 }), X('Room 2008', rx + 44, ry + 34, 460, 64, { size: 50, color: BL }), bar(rx + 40, ry + rh - 24, 220, 24, Y, { name: 'Door' }), B('Door', rx + 44, ry + rh - 76, 200, 46, { size: 36 }));
  tables.forEach(([x, r]) => items.push({ box: true, name: 'Table', x: rx + x, y: line[r] - 158, w: 320, h: 110, fill: 'CFE0FF', radius: 12 }));
  [['Canned goods', 330, 320], ['Pizza, donuts', 1300, 320]].forEach(([w, x, ww]) => items.push({ box: true, name: 'Table for ' + w.toLowerCase(), x: rx + x, y: ry + rh - 88, w: ww, h: 66, fill: 'EDEFF4', radius: 10 }, B(w, rx + x, ry + rh - 88, ww, 66, { size: 36, align: 'center', valign: 'middle' })));
  // the ones who sit furthest from the door come in first, along the free lane behind each row of tables
  const seats = tables.flatMap(([x, r]) => [55, 160, 265].map((dx) => ({ x: rx + x + dx, y: line[r], r }))).sort((a, b) => a.r - b.r || b.x - a.x);
  seats.forEach((s, i) => { const d = [door[0] - s.x, door[1] - s.y], far = Math.hypot(...d), at = 300 + i * 210, fx = [{ do: 'fade', at, ms: 60 }, { do: 'path', start: d, to: [[d[0], 0], [0, 0]], at, ms: 700 + far * .9 }]; if (i === 14) fx.push({ do: 'path', to: [[-(s.x - door[0]), 0], [-(s.x - door[0]), door[1] - s.y + 240]], at: 300, ms: 2600, press: 1 }); items.push(dot(s.x, s.y, 64, BL, { name: 'Student', whole: true, fx })); });
  [[850, 132], [680, 262], [1120, 262]].forEach(([x, y]) => items.push(dot(rx + x, ry + y, 66, Y, { line: N, lineW: 5, name: 'One of us' })));
  items.push(dot(rx + 1600, ry + 500, 68, N, { name: 'Teacher' }), dot(rx + 64, ry + 480, 68, N, { name: 'Teacher', whole: true, fx: { do: 'path', to: [[0, 0], [86, 110], [86, 430]], at: 300, ms: 2600, press: 1 } }));
  // the key stands in the room itself, so its dots look exactly like the people
  [['15 students', BL], ['3 of us', Y], ['2 teachers', N]].forEach(([w, c], i) => items.push(dot(rx + 1374, ry + 50 + i * 56, 38, c, { ...(c === Y ? { line: N, lineW: 4 } : {}), name: 'Key' }), B(w, rx + 1408, ry + 24 + i * 56, 270, 52, { size: 40 })));
  items.push(X([{ text: 'In ' }, { text: '3:10', color: Y }], rx, 942, 500, 84, { size: 68, color: WH }), X([{ text: 'Out ' }, { text: '4:05', color: Y }], rx + rw - 500, 942, 500, 84, { size: 68, color: WH, align: 'right' }));
  return { bg: N, change: 'morph', press: null, items }; };
