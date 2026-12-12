"""Render the 2021 reading edition. Run tools/build_site.py afterwards."""
from pathlib import Path as P
import json, hashlib, re, base64, html, io, zipfile, collections
from PIL import Image
import argparse
if not __debug__:
    raise RuntimeError('Validation requires Python without -O')
parser = argparse.ArgumentParser(description='Build the reviewed Influence reader from a private source directory.')
parser.add_argument('archive', type=P, help='Directory containing original/, sources/ and translations/')
root = parser.parse_args().archive
book = P(__file__).resolve().parents[1]
dest = book.parent

def read(p):
    return json.loads(p.read_bytes())

def save(p, data):
    p.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')

def sha(x):
    return hashlib.sha256(x).hexdigest()

def esc(s):
    return html.escape(s, quote=True)
m = read(book / 'content-manifest.json')
ents = m['entries']
src = root / 'sources'
ts = root / 'translations'
assert m['source']['publicDistributionPermission'] == 'user_confirmed_for_reading_edition'
assert m['source']['publicDistributionScope'] == ['reviewed_chinese_reading_pages', 'cover_and_illustrations', 'front_and_back_matter']
assert len(ents) == 25
for e in ents:
    assert e['independentReviewStatus'] == ('passed_abridged' if e['id'] == 'chapter-4' else 'passed'), e['id']
    for folder, record in [(src, 'sourceArchive'), (ts, 'translationArchive')]:
        assert sha((folder / (e['id'] + '.json')).read_bytes()) == e[record]['sha256'], e['id']
epub = root / 'original' / m['source']['filename']
assert sha(epub.read_bytes()) == m['source']['sha256']
z = zipfile.ZipFile(epub)
assert z.testzip() is None

def slug(i):
    return {'notes': 'author-notes', 'index': 'subject-index'}.get(i, i)

def filename(i):
    return slug(i) + '.html'

def label(e):
    return '第 ' + e['id'][8:] + ' 章' if e['kind'] == 'chapter' else ('书前 · ' if e['spineOrder'] <= 6 else '书后 · ') + str(e['spineOrder'] if e['spineOrder'] <= 6 else e['spineOrder'] - 15).zfill(2)

def title(e):
    return e['titleZhWorking'] + ('（有节略）' if e['id'] == 'chapter-4' else '')

def page(title, body):
    return f'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{esc(title)} · 影响力</title><link rel="stylesheet" href="./assets/reading.css"></head><body><main class="main">{body}</main></body></html>\n'

def img(s, alt, front=False):
    raw = z.read(s['imagePath'])
    assert sha(raw) == s['imageSha256']
    if s['id'] == 'cover-001':
        thumb = Image.open(io.BytesIO(raw)).convert('RGB')
        thumb.thumbnail((310, 470))
        thumb.save(dest / 'shared/covers/influence.jpg', quality=88, optimize=True)
    return '<img class="' + ('front-image' if front else 'illustration') + '" loading="lazy" alt="' + esc(alt) + '" src="data:image/jpeg;base64,' + base64.b64encode(raw).decode() + '">'
# Resolve source anchors before generating any cross-chapter links.
docs = {}
anchors = {}
pages = {}
for e in ents:
    i = e['id']
    f = ts / (i + '.json')
    assert sha(f.read_bytes()) == e['translationArchive']['sha256']
    assert sha((src / f.name).read_bytes()) == e['sourceArchive']['sha256']
    ss = read(src / f.name)['sourceBlocks']
    dd = read(f)['blocks']
    assert [a['id'] for a in ss] == [a['sourceId'] for a in dd]
    docs[i] = list(zip(ss, dd))
    path = P(e['epubPath']).name
    pages[path] = i
    anchors[path, e['anchor']] = 'chapter-start'
    for s, d in docs[i]:
        if s.get('anchor') and s['path'] == e['epubPath']:
            anchors[path, s['anchor']] = s['id']
sup = str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹')

def marker(t, l):
    n = l['text']
    opts = ['〔原注' + n + '〕', n.translate(sup), n]
    for x in opts:
        pos = t.rfind(x)
        if pos >= 0 and (x != n or pos + len(x) == len(t)):
            return (pos, x)
    raise ValueError((l['id'], t[-30:]))

def linked(i, s, b):
    t = b['textZh']
    extra = []
    refs = []
    for l in b['links']:
        u = l['href']
        file, _, frag = u.partition('#')
        if u.startswith(('http://', 'https://', 'mailto:')):
            extra.append(f'<a class="extra-link" href="{esc(u)}" rel="noreferrer">原书链接 ↗</a>')
            continue
        target = pages[file]
        if i == 'table-of-contents':
            return f'<a href="{filename(target)}">{esc(t)}</a>'
        if target == 'table-of-contents':
            continue
        if i == 'notes':
            extra.append(f'''<a id="{l['id']}" class="note-return" role="doc-backlink" href="{filename(target)}#{frag}">返回正文 ↩</a>''')
            continue
        if target == 'notes':
            pos, x = marker(t, l)
            refs.append((pos, x, f'''<sup><a role="doc-noteref" id="{l['id']}" href="author-notes.html#{frag}" aria-label="原注{l['text']}">{esc(x)}</a></sup>'''))
            continue
        loc = anchors[file, frag]
        var = l['text'].replace('Chapter ', '第 ').replace('Figure ', '图 ').replace('EBOX ', '电子专栏 ')
        if l['text'].startswith('Chapter '):
            var += ' 章'
        extra.append(f'<a class="extra-link" href="{filename(target)}#{loc}">{esc(var)} ↗</a>')
    txt = ''
    st = 0
    for pos, x, h in sorted(refs):
        txt += esc(t[st:pos]) + h
        st = pos + len(x)
    txt += esc(t[st:])
    if i == 'index' and b.get('indexLevel') != 'heading_or_disclaimer':
        pagestr = b.get('printedPageText', '')
        if pagestr:
            head, sep, tail = txt.partition('，' + esc(pagestr))
            assert sep
            nums = collections.Counter((q for q in b['italicRuns'] if re.fullmatch('[0-9–n]+', q)))
            parts = re.split('(, )', pagestr)
            for j in range(len(parts) - 1, -1, -1):
                if nums[parts[j]]:
                    nums[parts[j]] -= 1
                    parts[j] = '<i>' + parts[j] + '</i>'
            txt = head + '，' + ''.join(parts) + tail
        key = b['originalSearchKey']
        if key and (not t.startswith(key)):
            extra.append(f'<span class="original-key" lang="en">{esc(key)}</span>')
    return ''.join(extra) + txt if i == 'notes' else txt + ''.join(extra)
# Author notes are rendered once, in the original spine position.
cards = []
for ix, e in enumerate(ents):
    i = e['id']
    body = []
    kind = e['kind']
    cap = title(e)
    cards.append(f'''<article class="chapter-card" id="{slug(i)}" data-chapter-kind="{kind}" data-chapter-number="{(i[8:] if kind == 'chapter' else '·')}"><p class="chapter-number">{label(e)}</p><h3><a href="{filename(i)}">{esc(cap)}</a></h3></article>''')
    if i == 'chapter-4':
        body.append('<aside class="notice">本章保留了研究假说与统计结果。两处涉及蓄意制造事故的具体做法已略去，并在原处标明。</aside>')
    if i in ('cover', 'title-page'):
        body.append(img(docs[i][0][0], cap, True) + '<div class="cover-copy">')
    prev = ''
    units = set()
    for j, (s, b) in enumerate(docs[i]):
        k = s['type']
        cl = s.get('class') or ''
        id_ = s['id']
        if k == 'author_note' and i != 'notes':
            continue
        group = 'ul' if k == 'li' else 'box' if cl.startswith('box_') else ''
        if prev != group:
            if prev:
                body.append('</ul>' if prev == 'ul' else '</div>')
            if group:
                body.append('<ul>' if group == 'ul' else '<div class="box">')
            prev = group
        if i == 'index' and b.get('unit', '').startswith('T-') and (b['unit'] not in units):
            units.add(b['unit'])
            letter = b['unit'][2:]
            body.append(f'<h2 id="letter-{letter}">{letter}</h2>')
        attr = f'id="{id_}" data-source-id="{id_}"'
        if k == 'hr':
            body.append('<hr ' + attr + '>')
            continue
        txt = linked(i, s, b)
        if k == 'image':
            alt = docs[i][j + 1][1]['textZh'] if j + 1 < len(docs[i]) and docs[i][j + 1][0]['class'] == 'image_caption' else cap
            body.append(f'<figure {attr}>' + img(s, alt) + '<figcaption>' + txt + '</figcaption></figure>')
            continue
        tag = k if k in ('h1', 'h2', 'h3', 'h4', 'li') else 'p'
        if kind == 'chapter' and j < 3:
            tag = ['p', 'h1', 'p'][j]
            cl = ['kicker', 'chapter-name', 'subheading'][j]
        elif j == 0 and k == 'h2':
            tag = 'h1'
        elif k == 'author_note':
            cl += ' author-note'
        if i == 'cover' and j == 3:
            cl = 'cover-heading'
        body.append(f'<{tag} {attr} class="{esc(cl)}">{txt}</{tag}>')
        if b.get('translatorNote'):
            body.append('<aside class="notice">' + esc(b['translatorNote']) + '</aside>')
    if prev:
        body.append('</ul>' if prev == 'ul' else '</div>')
    if i in ('cover', 'title-page'):
        body.append('</div>')
    previous = filename(ents[ix - 1]['id']) if ix else 'index.html'
    following = filename(ents[ix + 1]['id']) if ix + 1 < len(ents) else 'index.html'
    foot = f'''<footer><a href="{previous}">{('上一篇' if ix else '全书目录')}</a><a href="{following}">{('下一篇' if ix + 1 < len(ents) else '全书目录')}</a></footer>'''
    (book / filename(i)).write_text(page(cap, '<article class="reader" id="chapter-start"><div class="chapter-body">' + ''.join(body) + '</div>' + foot + '</article>'))
(book / 'index.html').write_text(page('全书目录', '<div class="index-reader">' + ''.join(cards) + '</div>'))
print('Generated', len(ents), 'entries')
z.close()
shelf = read(dest / 'books.json')
me = next((x for x in shelf['books'] if x['id'] == 'influence'))
me.update(status='ready', statusLabel='全书 9 章 · 第 4 章有节略')
save(dest / 'books.json', shelf)
cfg = read(book / 'book.json')
cfg.update(catalogueCountLabel='9 章 · 16 篇附属材料', previewText='从互惠到共同身份认同，理解说服的七项原理与防御方法。2021 年增订版，第 4 章有两处明示节略。')
save(book / 'book.json', cfg)
