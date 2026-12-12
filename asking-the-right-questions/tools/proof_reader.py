"""Build a private proof or a reviewed personal reading edition outside the repository."""
import argparse
import base64
import hashlib
from html import escape
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys

import fitz
from lxml import etree, html

BOOK = Path(__file__).resolve().parents[1]
ROOT = BOOK.parent

# PDF physical page -> (first translated figure block, last, top and bottom in pt).
# Keep original geometry and image credits together with the corresponding Chinese.
FIGURES = {
    20: (4, 7, 166, 455), 22: (2, 6, 50, 394), 27: (2, 2, 50, 284),
    42: (2, 3, 50, 247), 45: (3, 4, 312, 599), 55: (3, 7, 195, 384),
    69: (4, 7, 259, 492), 72: (4, 5, 353, 506), 83: (2, 3, 50, 149),
    99: (2, 3, 50, 321), 106: (7, 8, 380, 520), 121: (1, 1, 234, 602),
    135: (5, 5, 468, 602), 142: (2, 8, 50, 372), 143: (3, 4, 140, 298),
    149: (3, 4, 155, 340), 151: (2, 3, 50, 163), 160: (1, 1, 492, 605),
    186: (1, 1, 50, 338), 187: (1, 1, 50, 358),
}
# Headings in the text sometimes differ from the printed table of contents.
HEADINGS = {
    19: '发现结论的线索：怎样找到结论', 26: '先找理由，再定结论',
    27: '以批判性思考者的方式写作和演讲', 32: '寻找关键词语和短语',
    59: '通过提问寻找推理谬误', 81: '研究作为证据',
    87: '以批判性思考者的方式写作与演讲', 94: '唯一原因，还是原因之一？',
    95: '多种视角帮助发现其他可能原因', 99: '评价其他可能的原因',
    100: '其他可能原因与你自己的表达', 105: '无法确知和存在偏差的统计数据',
    116: '帮助发现遗漏信息的提问', 119: '仍然无法找到的遗漏信息',
    135: '会背叛我们的思维习惯', 141: '愿望式思考：可能是批判性思维道路上最大的一道减速带',
    142: '结语（Final Words）',
}
HEADINGS.update({38: HEADINGS[27], 55: HEADINGS[27], 120: HEADINGS[87]})
# Unmarked source sentences that continue onto the following printed page.
UNMARKED_CONTINUATIONS = {18, 118, 120, 144}
# The source has a paragraph break at these one-sided extraction marks.
END_MARKS = {'p71-005', 'p90-006'}

CSS = """
*{box-sizing:border-box}body{margin:0}article.reader{margin:auto;padding:2rem;max-width:780px}
.reader{overflow-wrap:anywhere}article.reader h1{font-size:1.65em}
.chapter-body a,.reader footer a{color:var(--nav-accent);text-underline-offset:.23em}
.chapter-body [id]{scroll-margin-top:90px}
.chapter-body p{margin:0 0 .96em}.chapter-body h2{margin-top:2em}
.proof,.reader footer,.folio{font:14px/1.7 var(--nav-font);color:var(--nav-muted)}
.folio{display:block;margin:2.2em 0 1em;border-top:1px solid var(--nav-line);padding-top:.65em}
.reader footer{display:flex;justify-content:space-between;margin:2em 0}
.reader figure{margin:1.6em 0;border:1px solid var(--nav-line);border-radius:10px;padding:1em}
.reader figure img{display:block;width:100%;height:auto;max-width:650px;margin:0 auto 1em}
.reader figcaption{font: .92em/1.75 var(--nav-font)}
.reader figcaption p{margin:.4em 0}.reader figure table{width:100%;border-collapse:collapse}
.reader td,.reader th{padding:.65em;text-align:left;border-bottom:1px solid var(--nav-line)}
.reader th{width:36%}.reader figure li{margin-block:.45em}
.reader .bars{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:1rem}
.bars svg{width:100%;color:var(--nav-ink);fill:currentColor;font:13px var(--nav-font)}
.reader [role=doc-footnote]{margin:1em 0;padding:.8em 1em;background:var(--reader-inset);
  border-left:2px solid var(--nav-line);font-size:.9em}
.reader .inline-folio{display:inline}
.reader .sub{margin-left:1.4em}.reader .nested{margin-left:2.8em}
.reader .warning{color:var(--reader-notice);background:var(--reader-notice-bg);padding:.4em}
@media(max-width:700px){.reader-shell article.reader{padding:12px 19px 48px}.reader figure{padding:.65em}}
"""


def read(name):
    return json.loads((BOOK / name).read_text(encoding='utf-8'))


def fmt(line):
    return re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', escape(line))


def bars():
    data = read('proofreading/chapter-10-chart-evidence.json')
    parts = []
    for n, g in enumerate(data['graphs'], 1):
        bottom = data['plotY']['bottom']
        span = bottom - data['plotY']['top']
        ticks = range(g['axis'][0], g['axis'][1] + 1, g['step'])
        parts.append(f'<svg viewBox="0 0 254 270" role="img" aria-label="图 {n}，票数从 {ticks[0]} 到 {ticks[-1]}">'
                     f'<text x="8" y="18">图 {n}　票数</text>')
        for i, tick in enumerate(ticks):
            y = 222 - i * 18
            parts.append(f'<path d="M46 {y}H248" stroke="currentColor" opacity=".22"/>'
                         f'<text x="40" y="{y+4}" text-anchor="end">{tick:,}</text>')
        left = g['barBounds'][0][0]
        for i, (top, (x0, x1), label) in enumerate(zip(g['barTopY'], g['barBounds'], data['categories'])):
            h = (bottom - top) * 180 / span
            x, width = 66 + (x0 - left) * 1.61, (x1 - x0) * 1.61
            parts.append(f'<rect x="{x}" y="{222-h}" width="{width}" height="{h}" fill="var(--nav-accent)"/>'
                         f'<text x="{x+width/2}" y="240" text-anchor="middle">{escape(label)}</text>')
        parts.append('<text x="146" y="262" text-anchor="middle">最喜欢的食物</text></svg>')
    return '<div class="bars">' + ''.join(parts) + '</div>'


def figure(pdf, page, lines):
    _, _, top, bottom = FIGURES[page]
    left = 26 if page == 121 else 34  # The thumbs-up diagram extends into the margin.
    pix = pdf[page-1].get_pixmap(clip=fitz.Rect(left, top, 398, bottom), matrix=fitz.Matrix(3, 3))
    png = base64.b64encode(pix.tobytes('png')).decode('ascii')
    caption = [line for line in lines if line.strip()]
    if page == 72:
        rows = []
        for line in caption[1:]:
            a, b = re.fullmatch(r'\d+\. \*\*(.+?)：\*\*(.+)', line).groups()
            rows.append(f'<tr><th scope="row">{fmt(a)}</th><td>{fmt(b)}</td></tr>')
        zh = f'<table><caption>{fmt(caption[0])}</caption><tbody>{"".join(rows)}</tbody></table>'
    elif page == 142:
        # Keep the speaker's claim separate from the ten inbound arrows.
        labels = [v for l in caption[:-1] for v in l.split('；')]
        rows = ''.join(f'<li>{fmt(labels[i])} → {fmt(labels[6])}</li>'
                       for i in (0, 1, 4, 7, 9, 11, 10, 5, 3, 2))
        zh = f'<strong>{fmt(caption[-1])}</strong><ul>{rows}</ul><p>{fmt(labels[8])}</p>'
    elif page in (186, 187):
        offset = 2 if page == 186 else 1
        center = caption[offset-1].strip('*')
        labels = [l.removeprefix('• ') for l in caption[offset:]]
        if page == 186:
            labels = labels[1:] + labels[:1]  # Clockwise from twelve o'clock.
        arrows = ['↑', '↗', '↗', '↘', '↘', '↓', '↙', '↙', '↖', '↖'] if page == 186 else ['↑','←','→','↓']
        rows = ''.join(f'<li>{arrow} {fmt(l)}</li>' for arrow,l in zip(arrows,labels,strict=True))
        zh = f'<strong>{fmt(center)}</strong><ul>{rows}</ul>'
        if page == 186:
            zh += f'<p>{fmt(caption[0])}</p>'
    elif page in (22, 55, 83, 99, 106, 143, 151, 160):
        title = caption.pop(-1 if page in (22, 55) else 0)
        if page == 99:
            title += '　' + caption.pop(0)
        items = ''.join('<li>'+fmt(re.sub(r'^(?:\d+\.|[-✓])\s*', '', l))+'</li>' for l in caption)
        zh = f'<strong>{fmt(title)}</strong><ol>{items}</ol>'
    else:
        zh = ''.join(f'<p>{fmt(l)}</p>' for l in caption)
    chart = bars() if page == 149 else ''
    return (f'<figure id="fig-{page}"><img alt="原书第 {page} 物理页图版，中文对照见下方" '
            f'src="data:image/png;base64,{png}">{chart}<figcaption>{zh}</figcaption></figure>')


def index_lines(page, text, entries, targets):
    by_line = {e['draftLine']: e for e in entries}
    for number, line in enumerate(text.splitlines(), 1):
        if not line.strip() or number == 1:
            continue
        entry = by_line.get(number)
        if not entry:
            yield f'<p>{fmt(line)}</p>'
            continue
        assert entry['draftEntry'].strip() == line.strip(), (page, line)
        key = entry['id']
        label = fmt(line.strip())
        if entry.get('seeTargetId'):
            label = f'<a class="see" href="#{entry["seeTargetId"]}">{label}</a>'
        elif entry['printedPageRefs']:
            refs = iter(entry['printedPageRefs'])

            def replace(match):
                ref = next(refs)
                assert ref == match[0], (key, ref, match[0])
                first = int(ref.split('–')[0])
                if key in ('idx-191-24', 'idx-189-58'):
                    return f'<span class="warning">{ref}（原印页码存疑）</span>'
                return f'<a class="ref" href="{targets[first+15]}#pdf-{first+15}">{ref}</a>'

            # Only the page-list suffix contains page references.
            pos = label.rindex('，'+entry['printedPageRefs'][0]) + 1
            label = label[:pos] + re.sub(r'\d+(?:–\d+)?', replace, label[pos:])
            assert next(refs, None) is None
        cls = 'sub' if entry['level'] else 'term'
        yield f'<p class="{cls}" id="{key}">{label}</p>'


def body(e, pdf, headings, targets, translation, formal):
    tr = translation['translations']
    blocks = read(e['sourcePath'])['blocks']
    if e['id'] == 'table-of-contents':
        for b in blocks:
            key, p = b['id'], b['targetPdfPage']
            anchor = key if b['level'] > 1 else 'chapter-start'
            cls = ['', '', 'sub', 'nested'][b['level']]
            yield (f'<p class="{cls}"><a class="toc-link" href="{targets[p]}#{anchor}">'
                   f'{fmt(tr[key])}　{escape(b["sourcePrintedPage"])}</a></p>')
        return
    index = {p['pdfPage']: p['entries'] for p in read('proofreading/index-coverage.json')['pages']}
    last = None
    for b in blocks:
        k, p = b['id'], b['pdfPage']
        if p != last:
            label = f'印刷页 {p-15}' if p >= 16 else f'PDF {p}'
            yield f'<span class="folio" id="pdf-{p}">{label}</span>'
            last = p
        text = tr[k]
        if formal and k == 'p1-001':
            png = pdf[0].get_pixmap(matrix=fitz.Matrix(2, 2)).tobytes('png')
            yield ('<figure class="original-cover"><img alt="原书封面" src="data:image/png;base64,'
                   + base64.b64encode(png).decode('ascii') + '"></figure>')
        if not formal and k in ('p1-001', 'p4-001', 'p5-001'):
            png = pdf[p-1].get_pixmap(matrix=fitz.Matrix(2,2)).tobytes('png')
            yield (f'<details><summary>核对书前原页 · {p}</summary>'
                   f'<img width="100%" alt="书前原页 {p}" src="data:image/png;base64,{base64.b64encode(png).decode()}"></details>')
        if k == 'p162-001':
            title, *groups = text.strip().split('\n\n')
            yield f'<p>{fmt(title)}</p><ol id="missing-information">'
            for group in groups:
                heading, *items = group.splitlines()
                yield '<li>'+fmt(heading.split('. ',1)[1])+'<ol type="a">'
                for item in items:
                    yield '<li>'+fmt(item.strip().split('. ',1)[1])+'</li>'
                yield '</ol></li>'
            yield '</ol>'
            continue
        if p in index:
            yield from index_lines(p, text, index[p], targets)
            continue
        if re.match(r'^第 \d+ 章　', text) or k == 'p12-001':
            text = text.partition('\n')[2]
        if 'header' in b['kind'] or text in ('章', str(p-15)) or b['kind'] == 'layout_marker':
            continue
        if k == 'p28-006':
            yield (f'<aside id="note-28" role="doc-footnote"><p><strong>原书注</strong> '
                   f'{fmt(text)} <a href="#ref-28">返回引文</a></p></aside>')
            continue
        if formal and k in END_MARKS:
            if not text.endswith('——'):
                raise ValueError(f'Unexpected page boundary in {k}')
            text = text[:-2]
        lines = text.splitlines()
        insert = None
        if p in FIGURES:
            start, end, *_ = FIGURES[p]
            seq = int(k.split('-')[1])
            if start < seq <= end:
                continue
            if seq == start:
                group = [l for i in range(start,end+1) for l in tr[f'p{p}-{i:03}'].splitlines()]
                cut = {69: 1, 121: '科学研究作为证据', 160: '图表 11-1'}.get(p, 0)
                if isinstance(cut, str):
                    cut = next(i for i,l in enumerate(group) if l.startswith(cut))
                stop = {186: '本书花了', 187: '和其他批判性'}.get(p)
                limit = next(i for i,l in enumerate(group) if l.startswith(stop)) if stop else len(group)
                insert = figure(pdf, p, group[cut:limit])
                lines = group[:cut] + [None] + group[limit:]
        for line in lines:
            if line is None:
                yield insert
            elif line.strip():
                title = line.strip('* ')
                if (p, title) in headings:
                    anchor, level = headings[p, title]
                    yield f'<h{level} id="{anchor}">{escape(title)}</h{level}>'
                elif formal and b['kind'] in ('subheading', 'section_heading') and line == lines[0]:
                    level = 2 if b['kind'] == 'subheading' else 3
                    yield f'<h{level} id="{k}">{fmt(line)}</h{level}>'
                elif formal and (title == '学习目标' or title.startswith('学习目标：1. ')):
                    yield f'<h2 id="{k}-objectives">学习目标</h2>'
                    goals = title.removeprefix('学习目标：')
                    if goals != title:
                        for goal in re.split(r'(?=\d+\. )', goals):
                            if goal:
                                yield f'<p>{fmt(goal.strip())}</p>'
                elif k == 'p28-003' and line.endswith('*'):
                    yield f'<p>{fmt(line[:-1])}<a id="ref-28" href="#note-28">*</a></p>'
                else:
                    yield f'<p>{fmt(line)}</p>'


def format_lists(body):
    """Render adjacent translated list items while retaining their displayed numbering."""
    group = None
    current_tag = None
    for paragraph in list(body):
        prefix = re.match(r'(?:(\d+)\.\s+|[-•]\s+)', paragraph.text or '') if paragraph.tag == 'p' else None
        if prefix is None:
            group = None
            continue
        number = prefix.group(1)
        tag = 'ol' if number else 'ul'
        if group is None or current_tag != tag:
            group = etree.Element(tag)
            paragraph.addprevious(group)
            current_tag = tag
        paragraph.tag = 'li'
        paragraph.text = paragraph.text[prefix.end():]
        if number:
            paragraph.set('value', number)
        group.append(paragraph)


def private_reading_layout(markup):
    """Join page continuations, retaining print anchors and the linked original note."""
    body = html.fragment_fromstring(markup, create_parent='div')
    note = body.find('aside[@id="note-28"]')
    if note is not None:
        reference = body.xpath('.//a[@id="ref-28"]')[0]
        reference.getparent().addnext(note)

    joined = []
    for folio in body.xpath('./span[@class="folio"]'):
        previous = folio.getprevious()
        following = folio.getnext()
        # On page 142 the figure precedes the continuation in the printed layout.
        if following is not None and following.get('id') == 'fig-142':
            following = following.getnext()
        if previous is None or following is None or previous.tag != 'p' or following.tag != 'p':
            continue
        leaf = previous[-1] if len(previous) else previous
        last = leaf.tail if len(previous) else leaf.text
        first = following.text
        marked = (last or '').endswith('——') and (first or '').startswith('——')
        page = int(folio.get('id').removeprefix('pdf-'))
        if not marked and page not in UNMARKED_CONTINUATIONS:
            continue
        if marked:
            if len(previous):
                leaf.tail = last[:-2]
            else:
                leaf.text = last[:-2]
        anchor = etree.SubElement(previous, 'span', {'id': f'pdf-{page}', 'class': 'inline-folio',
                                                     'aria-label': f'原书印刷页 {page - 15}'})
        anchor.tail = first[2:] if marked else first
        previous.extend(list(following))
        body.remove(following)
        body.remove(folio)
        joined.append(page)

    format_lists(body)
    return ''.join(etree.tostring(element, encoding='unicode', method='html') for element in body), joined


def build(source, destination, formal=False):
    manifest = read('content-manifest.json')
    if hashlib.sha256(source.read_bytes()).hexdigest() != manifest['source']['sha256']:
        raise ValueError('Not the registered 12th edition PDF')
    if destination.resolve().is_relative_to(ROOT):
        raise ValueError('Private output must stay outside the repository')
    destination.mkdir(mode=0o700, parents=True, exist_ok=False)
    for folder in ('shared', 'tools'):
        shutil.copytree(ROOT/folder, destination/folder, ignore=shutil.ignore_patterns('__pycache__', 'covers'))
    book = destination/BOOK.name
    book.mkdir()
    config = read('book.json')
    edition_label = '私人阅读版' if formal else '私人校样'
    config['title'] += ' · ' + edition_label
    # Standalone QA site, never alter the production registry or deploy these pages.
    record = next(b for b in read('../books.json')['books'] if b['id'] == BOOK.name)
    record.update(status='ready', title=config['title'], statusLabel=edition_label,
                  description=('第 12 版完整中文阅读版，含 13 章、图表和索引。' if formal
                               else '供个人对校使用，按原书页码分段。'))
    config['catalogueCountLabel'] = '13 章' if formal else '校样'
    (destination/'books.json').write_text(json.dumps({'version':1,'books':[record]},ensure_ascii=False),encoding='utf-8')
    (book/'book.json').write_text(json.dumps(config, ensure_ascii=False), encoding='utf-8')
    (book/'proof.css').write_text(CSS, encoding='utf-8')
    entries = manifest['entries']
    if formal:
        approved_dir = destination/'translations'
        approved_dir.mkdir()
        if len(entries) != 17 or any(e['independentReviewStatus'] != 'text_approved' for e in entries):
            raise ValueError('All 17 units must have an independent approval')
        edition = {
            'bookId': config['id'],
            'edition': 12,
            'version': '1.0.0',
            'sourceSha256': manifest['source']['sha256'],
            'units': [],
        }
    names = {e['id']: ('back-index' if e['id']=='index' else e['id'])+'.html' for e in entries}
    targets = {p: names[e['id']] for e in entries for p in range(e['pdfPages'][0], e['pdfPages'][1]+1)}
    headings = {}
    titles = read('drafts/table-of-contents.json')['translations']
    for b in read('sources/table-of-contents.json')['blocks']:
        if b['level'] > 1:
            k = b['id']
            title = HEADINGS.get(int(k[-3:]), titles[k])
            headings[b['targetPdfPage'], title] = k, b['level']

    def write(name, title, content):
        (book/name).write_text('<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{title} · {edition_label}</title><link rel="stylesheet" href="proof.css"></head>'
            f'<body><main class="main">{content}</main></body></html>', encoding='utf-8')

    cards = []
    with fitz.open(source) as pdf:
        for i, e in enumerate(entries):
            for kind in ('draft','source'):
                if hashlib.sha256((BOOK/e[kind+'Path']).read_bytes()).hexdigest()!=e[kind+'Sha256']:
                    raise ValueError(e['id']+' has changed since review')
            u = e['id']
            label = '第 '+u[8:]+' 章' if u.startswith('chapter-') else e['titleZhWorking']
            translation_path = BOOK/e['draftPath']
            if formal:
                report = (BOOK/e['selfReviewReportPath']).read_text(encoding='utf-8').rsplit('## 独立对校 ·', 1)[-1]
                if e['draftSha256'] not in report or e['sourceSha256'] not in report:
                    raise ValueError(f'Missing signed source or translation for {u}')
                translation_path = approved_dir/(u+'.json')
                shutil.copyfile(BOOK/e['draftPath'], translation_path)
            draft = json.loads(translation_path.read_text(encoding='utf-8'))
            source_ids = [b['id'] for b in read(e['sourcePath'])['blocks']]
            if source_ids != list(draft['translations']) or len(set(source_ids)) != e['sourceBlockCount']:
                raise ValueError(f'Translation coverage changed for {u}')
            title = escape(draft['titleZhDraft'])
            if u.startswith('chapter-'):
                title = escape(next(v.splitlines()[0] for v in draft['translations'].values()
                                    if re.match(r'^第 \d+ 章　', v)))
            cards.append(f'<article class="chapter-card" id="{names[u][:-5]}" data-chapter-kind="{e["kind"]}">'
                         f'<p class="chapter-number">{escape(label)}</p><h3><a href="{names[u]}">{escape(draft["titleZhDraft"])}</a></h3></article>')
            links = ''.join(f'<a href="{names[entries[j]["id"]]}">{text}</a>'
                            for j,text in [(i-1,'上一篇'),(i+1,'下一篇')] if 0<=j<len(entries))
            content = ''.join(body(e, pdf, headings, targets, draft, formal))
            if formal:
                pages = []
                if u.startswith('chapter-'):
                    content, pages = private_reading_layout(content)
                edition['units'].append({
                    'id': u,
                    'translationPath': f'translations/{u}.json',
                    'sourceSha256': e['sourceSha256'],
                    'translationSha256': e['draftSha256'],
                    'independentReviewCommit': e['independentReviewCommit'],
                    'joinedPdfPages': pages,
                })
            label_html = '' if formal else '<span class="proof">私人校样</span>'
            write(names[u], title, '<article class="reader" id="chapter-start">'
                  f'<header>{label_html}<h1>{title}</h1></header>'
                  f'<div class="chapter-body">{content}</div><footer>{links}</footer></article>')
    if formal:
        (destination/'edition.json').write_text(json.dumps(edition, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    write('index.html','目录','<div class="index-reader">'+''.join(cards)+'</div>')
    subprocess.run([sys.executable, str(destination/'tools/build_site.py')],
                   cwd=destination, check=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pdf', type=Path)
    parser.add_argument('output', type=Path, help='New private directory outside the repository')
    parser.add_argument('--formal', action='store_true', help='Build the reviewed personal edition')
    args = parser.parse_args()
    build(args.pdf.resolve(), args.output.resolve(), formal=args.formal)
