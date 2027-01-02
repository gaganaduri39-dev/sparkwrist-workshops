"""Finishes the PowerPoint file pptxgenjs wrote.
  finish.py deck.pptx plan.json FONTDIR   groups, slide changes, our fonts inside the file; writes plan.json.ids
  finish.py deck.pptx timings.json timing puts each slide's animation in"""
import sys, json, zipfile, shutil, struct, re, os
from lxml import etree
P = 'http://schemas.openxmlformats.org/presentationml/2006/main'; A = 'http://schemas.openxmlformats.org/drawingml/2006/main'; R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
q = lambda n: '{%s}%s' % ({'p': P, 'a': A, 'r': R}[n[0]], n[2:])
file, plan, mode = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3]
zin = zipfile.ZipFile(file); parts = {i.filename: zin.read(i.filename) for i in zin.infolist() if not i.filename.endswith('/')}; order = list(parts); zin.close()
slide = lambda i: 'ppt/slides/slide%d.xml' % (i + 1)
save = lambda root: etree.tostring(root, xml_declaration=True, encoding='UTF-8', standalone=True)

def eot(path):
    """A TrueType font wrapped the way Canva and PowerPoint store fonts inside a .pptx"""
    from fontTools.ttLib import TTFont
    data = open(path, 'rb').read(); f = TTFont(path); o = f['OS/2']; n = f['name']; w = lambda s: s.encode('utf-16le')
    pan = bytes(getattr(o.panose, k) for k in ('bFamilyType', 'bSerifStyle', 'bWeight', 'bProportion', 'bContrast', 'bStrokeVariation', 'bArmStyle', 'bLetterForm', 'bMidline', 'bXHeight'))
    name = lambda i: str(n.getName(i, 3, 1, 0x409) or n.getDebugName(i) or '')
    fam, sty, ver, full = name(1), name(2), name(5), name(4)
    head = struct.pack('<IIII', 0, len(data), 0x00020002, 0) + pan + struct.pack('<BBIHH', 1, 1 if o.fsSelection & 1 else 0, o.usWeightClass, 0, 0x504C)
    head += struct.pack('<IIII', o.ulUnicodeRange1, o.ulUnicodeRange2, o.ulUnicodeRange3, o.ulUnicodeRange4) + struct.pack('<II', getattr(o, 'ulCodePageRange1', 1), getattr(o, 'ulCodePageRange2', 0))
    head += struct.pack('<I', f['head'].checkSumAdjustment) + b'\0' * 16
    for s in (fam, sty, ver, full, ''): head += b'\0\0' + struct.pack('<H', len(w(s))) + w(s)
    head += struct.pack('<IIHHII', 0x50475342, 0, 0, 0, 0, 0)
    out = head + data
    return struct.pack('<I', len(out)) + out[4:], fam, pan.hex().upper()

if mode == 'timing':
    for i, t in enumerate(plan):
        s = parts[slide(i)].decode('utf8'); s = re.sub(r'<p:timing>.*?</p:timing>', '', s, flags=re.S)
        if t: end = '</mc:AlternateContent>' if '<mc:AlternateContent' in s else '</p:transition>'; s = s.replace(end, end + t, 1); etree.fromstring(s.encode('utf8'))
        parts[slide(i)] = s.encode('utf8')
else:
    ids = []; used = set()
    for i, sl in enumerate(plan):
        root = etree.fromstring(parts[slide(i)])
        for sp in root.iter(q('p:sp')):      # how far each slanted panel leans
            n = sp.find('.//' + q('p:cNvPr')).get('name')
            if n in sl.get('lean', {}):
                av = sp.find('.//' + q('a:prstGeom') + '/' + q('a:avLst')); [av.remove(c) for c in list(av)]; etree.SubElement(av, q('a:gd'), name='adj', fmla='val %d' % sl['lean'][n])
        tree = root.find(q('p:cSld')).find(q('p:spTree'))
        by = {e.find('.//' + q('p:cNvPr')).get('name'): e for e in tree if e.tag in (q('p:sp'), q('p:pic'), q('p:cxnSp'), q('p:graphicFrame'))}
        top = max([int(e.get('id')) for e in tree.iter(q('p:cNvPr'))] + [1]); row = []
        for m in sl['movers']:
            els = [by[n] for n in m['names']]
            if m['key'] is None: row.append(int(els[0].find('.//' + q('p:cNvPr')).get('id'))); continue
            pos = [tree.index(e) for e in els]
            if pos != list(range(pos[0], pos[0] + len(pos))): print('slide', i + 1, 'group', m['key'], 'is not in one run: order may change')
            top += 1; x0 = min(b[0] for b in m['boxes']); y0 = min(b[1] for b in m['boxes']); x1 = max(b[0] + b[2] for b in m['boxes']); y1 = max(b[1] + b[3] for b in m['boxes'])
            g = etree.Element(q('p:grpSp')); nv = etree.SubElement(g, q('p:nvGrpSpPr')); etree.SubElement(nv, q('p:cNvPr'), id=str(top), name=m['key']); etree.SubElement(nv, q('p:cNvGrpSpPr')); etree.SubElement(nv, q('p:nvPr'))
            xf = etree.SubElement(etree.SubElement(g, q('p:grpSpPr')), q('a:xfrm'))
            for t, a, b in (('a:off', x0, y0), ('a:ext', x1 - x0, y1 - y0), ('a:chOff', x0, y0), ('a:chExt', x1 - x0, y1 - y0)): etree.SubElement(xf, q(t), **({'x': str(a), 'y': str(b)} if 'ff' in t else {'cx': str(a), 'cy': str(b)}))
            tree.insert(pos[0], g)
            for e in els: g.append(e)
            row.append(top)
        ids.append(row); s = save(root).decode('utf8'); used |= set(re.findall(r'<a:latin typeface="([^"+]+)"', s))
        s = re.sub(r'(<mc:AlternateContent(?:(?!</mc:AlternateContent>).)*<p:transition.*?</mc:AlternateContent>)|(<p:transition.*?</p:transition>)', '', s, flags=re.S).replace('</p:clrMapOvr>', '</p:clrMapOvr>' + sl['change'], 1); s = re.sub(r'descr="/[^"]*"', 'descr=""', s); parts[slide(i)] = s.encode('utf8')
    json.dump(ids, open(sys.argv[2] + '.ids', 'w'))
    if mode != '-':
        fams = {}
        for f in sorted(os.listdir(mode)):
            if not f.endswith('.ttf'): continue
            b, fam, pan = eot(os.path.join(mode, f))
            if fam in used: fams.setdefault(fam, {})['bold' if f.endswith('-Bold.ttf') else 'regular'] = (b, pan)
        rel = parts['ppt/_rels/presentation.xml.rels'].decode('utf8'); k = max(int(x) for x in re.findall(r'Id="rId(\d+)"', rel)); lst = ''; no = 0
        for fam, st in sorted(fams.items()):
            lst += '<p:embeddedFont><p:font typeface="%s" panose="%s"/>' % (fam, st.get('regular', st.get('bold'))[1])
            for w in ('regular', 'bold'):
                if w in st: k += 1; no += 1; n = 'fonts/font%d.fntdata' % no; parts['ppt/' + n] = st[w][0]; order.append('ppt/' + n); rel = rel.replace('</Relationships>', '<Relationship Id="rId%d" Type="%s/font" Target="%s"/></Relationships>' % (k, R, n)); lst += '<p:%s r:id="rId%d"/>' % (w, k)
            lst += '</p:embeddedFont>'
        parts['ppt/_rels/presentation.xml.rels'] = rel.encode('utf8'); p = parts['ppt/presentation.xml'].decode('utf8')
        p = re.sub(r'(<p:notesSz[^>]*/>)', r'\1<p:embeddedFontLst>' + lst + '</p:embeddedFontLst>', p, count=1); p = re.sub(r'\s(embedTrueTypeFonts|saveSubsetFonts)="[^"]*"', '', p); p = p.replace('<p:presentation ', '<p:presentation embedTrueTypeFonts="1" saveSubsetFonts="1" ', 1); parts['ppt/presentation.xml'] = p.encode('utf8')
        ct = parts['[Content_Types].xml'].decode('utf8')
        if 'fntdata' not in ct: ct = re.sub(r'(<Types[^>]*>)', r'\1<Default Extension="fntdata" ContentType="application/x-fontdata"/>', ct, count=1)
        parts['[Content_Types].xml'] = ct.encode('utf8'); print('fonts inside the file:', ', '.join(sorted(fams)), '| used but missing:', ', '.join(sorted(used - set(fams))) or 'none')
with zipfile.ZipFile(file + '.tmp', 'w', zipfile.ZIP_DEFLATED) as z:
    for n in order: z.writestr(n, parts[n])
shutil.move(file + '.tmp', file)
