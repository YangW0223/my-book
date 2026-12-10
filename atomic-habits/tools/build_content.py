#!/usr/bin/env python3
"""Render this book's reviewed translations, preserving source and note mappings.

This produces content HTML only. Follow with the repository's build_site.py.
"""
from pathlib import Path
from collections import Counter
from urllib.parse import urlsplit, unquote
import base64, copy, html as escape_html, json, mimetypes, posixpath, re
from lxml import etree, html

BOOK = Path(__file__).resolve().parents[1]
ROOT = BOOK.parent
MANIFEST = BOOK / 'content-manifest.json'
CSS = '''
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;color:#293440;background:#f3f5f7}a{color:#335d87;text-underline-offset:3px}button{font:inherit}.reader,.index-reader{width:min(100%,920px);margin:0 auto;padding:48px clamp(24px,5vw,68px);background:white;border:1px solid #e4e8ed;border-radius:10px}.chapter-header{padding-bottom:28px;margin-bottom:36px;border-bottom:1px solid #e4e8ed}h1{font-size:34px;line-height:1.5;margin:12px 0 18px}.eyebrow,.author,.edition-note,.book-breadcrumb{color:#6e7986;font-size:13px;line-height:1.8}.chapter-body{font-family:"Songti SC","Noto Serif CJK SC","SimSun",serif;font-size:18px;line-height:1.95;overflow-wrap:anywhere}.chapter-body p{margin:0 0 1.15em}.chapter-body h2{font-size:26px;line-height:1.55;margin:2em 0 .8em}.chapter-body h3{font-size:21px;line-height:1.6;margin:1.5em 0 .7em}.chapter-body img{display:block;width:auto;max-width:100%;height:auto;margin:20px auto}.chapter-body figure{margin:28px 0}.chapter-body figcaption,.endnotes{font-size:14px;line-height:1.9;color:#596773}.figure-title{font-weight:700;text-align:center}.chapter-body .w100>img[src^="data:image"]{max-width:100%}.chapter-body .ornament{max-width:90px;max-height:40px;margin:8px 0 24px}.source-meta,.identifier{display:none}.chapter-body .SUP{vertical-align:super;font-size:.75em}.chapter-body .SUB{vertical-align:sub;font-size:.75em}.chapter-body table{width:100%;border-collapse:collapse;font-size:.88em;line-height:1.7;margin:1.4em 0}.chapter-body td,.chapter-body th{border:1px solid #dce2e7;padding:10px;vertical-align:top;min-width:90px}.chapter-body td p,.chapter-body th p{margin:0}.table-scroll{overflow:auto;max-width:100%}.chapter-body [class*="Bullet"]{padding-left:1.2em}.chapter-body [class*="BlockQuote"]{border-left:3px solid #c5d0da;padding-left:1em}.chapter-body [class*="Subhead"]{font-weight:650}.note-link{font:11px/1 sans-serif;vertical-align:super;margin:0 .2em}.translator-notes{padding:1em;border-left:3px solid #98aabc;font-size:.85em}.book-pagination{display:flex;flex-wrap:wrap;justify-content:space-between;gap:18px;margin-top:38px;padding-top:22px;border-top:1px solid #e4e8ed;font-size:14px}.book-pagination a{max-width:46%;line-height:1.8}.chapter-list{display:grid;gap:12px}.chapter-card,.pending-chapter{padding:16px 0;border-bottom:1px solid #e4e8ed}.chapter-card h3,.pending-chapter h3{font-size:19px;margin:5px 0;line-height:1.6}.chapter-number{font-size:13px;color:#74808a;margin:0}.pending-chapter{color:#8a939c}.pending-state{font-size:12px}.catalogue-group{margin-top:36px}.catalogue-group h2{font-size:23px}.catalogue-group>p{font-size:14px;line-height:1.8;color:#74808a}.reading-intro{font-size:16px;line-height:1.9}.reader-footer{font-size:12px;line-height:1.8;color:#84909b;margin-top:36px}.skip-link{position:absolute;left:-9999px}.skip-link:focus{left:12px;top:12px;z-index:999;background:white;padding:12px}.chapter-body a[data-original-href]{color:inherit}.source-note-item{margin-bottom:1.1em}.source-note-item:target{background:#fff7de}@media(max-width:600px){.chapter-body table{font-size:14px}.chapter-body td,.chapter-body th{padding:8px}.book-pagination a{max-width:100%}}@media print{.book-pagination,.book-breadcrumb{display:none}.reader{padding:0;border:0}.chapter-body{font-size:11pt}}
'''

def esc(s): return escape_html.escape(str(s), quote=True)
def node(tag, text=None, **attrs):
    e=etree.Element(tag)
    for k,v in attrs.items():e.set(k.rstrip('_').replace('_','-'),str(v))
    e.text=text
    return e
def inner(e):return (e.text or '')+''.join(etree.tostring(c,encoding='unicode',method='html',with_tail=True) for c in e)
def fragment(text):return html.fragment_fromstring(text,create_parent='div')
def load(path):return json.loads(path.read_text(encoding='utf-8'))
def signature(value,attribute):return Counter(fragment(value).xpath(f'.//@{attribute}'))

def validate(source, translated):
    blocks=source['blocks'];lookup=translated['translations']
    assert translated['id']==source['id']
    assert set(lookup)=={b['id'] for b in blocks},f'Incomplete translation: {source["id"]}'
    for b in blocks:
        target=lookup[b['id']]
        assert isinstance(target,str) and target.strip(),b['id']
        for attr in ['id','href']:
            assert signature(b['html'],attr)==signature(target,attr),f'Changed {attr}: {source["id"]}:{b["id"]}'
        assert not fragment(target).xpath('.//script|.//style|.//iframe|.//*[@onload]|.//*[@onclick]'),b['id']

def replace_block(el, translated):
    original_ids=el.xpath('.//*[@id]/@id')
    parsed=fragment(translated)
    present=set(parsed.xpath('.//@id'))
    for child in list(el):el.remove(child)
    el.text=parsed.text
    for child in list(parsed):el.append(child)
    # Preserve print-page anchors too; they carry no printed text.
    for ident in reversed(original_ids):
        if ident not in present:
            mark=node('span',id=ident)
            el.insert(0,mark)

def translated_tree(markup,lookup):
    root=fragment(markup)
    for el in root.xpath('.//*[@data-block-id]'):
        key=el.get('data-block-id')
        replace_block(el,lookup[key]);el.set('data-source-block',key)
        del el.attrib['data-block-id']
    for el in root.iter():
        for key in ['lang','data-epub-type','role']:
            if key in el.attrib:del el.attrib[key]
    return root

def build():
    manifest=load(MANIFEST);entries=manifest['entries'];published=[e for e in entries if e['status']=='published']
    assert published,'No reviewed content to render'
    source_to_entry={f:e for e in entries for f in e['sourceFiles']}
    all_sources={e['id']:load(BOOK/'sources'/f'{e["id"]}.json') for e in published}
    # Footnotes are embedded in the chapter that cites them.
    for e in published:
        for f in all_sources[e['id']]['footnotes']:source_to_entry[f['source_file']]=e
    for index,e in enumerate(published):
        source=all_sources[e['id']];translated=load(BOOK/'translations'/f'{e["id"]}.json');validate(source,translated)
        lookup=translated['translations'];body=node('div',class_='chapter-body')
        pieces=[]
        for section in source['body']:
            tree=translated_tree(section['html'],lookup)
            pieces.append((tree,section['source_file']))
        if source['footnotes']:
            wrapper=node('section',class_='endnotes');wrapper.append(node('h2','原书脚注',id='original-footnotes'))
            for section in source['footnotes']:
                tree=translated_tree(section['html'],lookup);pieces.append((tree,section['source_file'],wrapper))
        if source['endnotes']:
            wrapper=node('section',class_='endnotes');wrapper.append(node('h2','原书来源注释',id='original-notes'))
            wrapper.append(node('p','以下为原书集中注释中与本篇对应的条目。方括号编号用于本页定位；原书通过引用短语对应正文。'))
            for n,markup in enumerate(source['endnotes'],1):
                tree=translated_tree(markup,lookup);tree.set('id',f'source-note-{n}');tree.set('class','source-note-item')
                pieces.append((tree,'OEBPS/xhtml/40_Notes.xhtml',wrapper))
        wrappers=set()
        for piece in pieces:
            tree,origin=piece[:2]
            destination=piece[2] if len(piece)>2 else body
            if destination is not body and id(destination) not in wrappers:body.append(destination);wrappers.add(id(destination))
            for a in tree.xpath('.//a[@href]'):
                href=a.get('href');url=urlsplit(href)
                if url.scheme or url.netloc:continue
                path=posixpath.normpath(posixpath.join(posixpath.dirname(origin),unquote(url.path))) if url.path else origin
                target=source_to_entry.get(path)
                if target and target['status']=='published':
                    a.set('href',('' if target['id']==e['id'] else './'+target['filename'])+('#'+url.fragment if url.fragment else '#chapter-start'))
                else:
                    a.tag='span';a.set('data-original-href',href);del a.attrib['href']
            for im in tree.xpath('.//img'):
                original_name=Path(urlsplit(im.get('src')).path).name
                mapping=load(BOOK/'assets'/'image-map.json') if (BOOK/'assets'/'image-map.json').exists() else {}
                spec=mapping.get(original_name)
                if spec:
                    path=BOOK/spec['path'];im.set('alt',spec['alt'])
                else:
                    path=BOOK/'assets'/'original'/original_name
                    assert original_name in {'Revised_dots.jpg','Avery_logo.jpg','penguin-logo-for-copyright.jpg','next-reads_logo.jpg'},f'Missing translated figure: {original_name}'
                    im.set('alt','' if original_name=='Revised_dots.jpg' else '原书出版方标志')
                assert path.is_file(),path
                mime=mimetypes.guess_type(path.name)[0] or 'image/png'
                im.set('src','data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode())
                im.set('data-original-asset',original_name)
                if original_name=='Revised_dots.jpg':im.set('class','ornament');im.set('aria-hidden','true')
            for heading in tree.xpath('.//h1|.//h2|.//h3|.//h4'):
                cls=heading.get('class','');key=heading.get('data-source-block','')
                if ('Chapter-Number' in cls or 'Chapter-Title' in cls or 'Chapter-Subtitle' in cls) and len(source['body'])==1:
                    heading.tag='p';heading.set('class','source-meta')
                elif heading.tag=='h3':
                    following=heading.getnext()
                    while following is not None and following.tag=='p' and 'Subhead' in following.get('class',''):following=following.getnext()
                    if following is not None and following.tag=='figure':heading.tag='p';heading.set('class','figure-title')
                    else:heading.tag='h2'
                elif heading.tag=='h4':heading.tag='h3'
                elif heading.tag in {'h1','h2'}:heading.tag='h2'
                if heading.tag in {'h2','h3'} and not heading.get('id'):heading.set('id','section-'+key)
            for table in tree.xpath('.//table'):
                parent=table.getparent();pos=parent.index(table);wrap=node('div',class_='table-scroll',tabindex='0',role='region',aria_label='原书表格')
                parent.remove(table);wrap.append(table);parent.insert(pos,wrap)
            destination.append(tree)
        # Source notes already link back to the exact original phrase anchors.
        for n,markup in enumerate(source['endnotes'],1):
            original=fragment(markup)
            backlink=next((a.get('href') for a in original.xpath('.//a[@href]') if '.xhtml#' in a.get('href','')),None)
            if not backlink:continue
            anchor=backlink.split('#',1)[1]
            found=body.xpath('.//*[@id=$anchor]',anchor=anchor)
            if found:
                marker=node('a',f'[{n}]',href=f'#source-note-{n}',class_='note-link',aria_label=f'查看来源注释 {n}')
                found[0].addprevious(marker)
        if translated.get('translator_notes'):
            notes=node('section',class_='translator-notes');notes.append(node('h2','译注',id='translator-notes'))
            for note in translated['translator_notes']:notes.append(node('p',note))
            body.append(notes)
        prev=published[index-1] if index else None;nxt=published[index+1] if index+1<len(published) else None
        navigation='<nav class="book-pagination" aria-label="篇章导航">'
        if prev:navigation+=f'<a href="./{prev["filename"]}">上一已译篇：{esc(prev["label"])} · {esc(prev["title"])}</a>'
        if nxt:navigation+=f'<a href="./{nxt["filename"]}">下一已译篇：{esc(nxt["label"])} · {esc(nxt["title"])}</a>'
        navigation+='<a href="./index.html">返回全书目录</a></nav>'
        article=f'<article class="reader" aria-labelledby="chapter-start"><header class="chapter-header"><nav class="book-breadcrumb"><a href="../index.html">书架</a> / <a href="./index.html">原子习惯</a></nav><p class="eyebrow">{esc(e["label"])}</p><h1 id="chapter-start">{esc(e["title"])}</h1><p class="author">James Clear · 詹姆斯·克利尔</p></header>{etree.tostring(body,encoding="unicode",method="html")}{navigation}</article>'
        write_page(e['filename'],e['title']+' · 原子习惯',article)
    groups=[('导言','从作者的经历开始',['introduction']),('基础','为什么微小改变能带来巨大影响',[f'chapter-{i}' for i in range(1,4)]),('第一法则','让它显而易见',[f'chapter-{i}' for i in range(4,8)]),('第二法则','让它有吸引力',[f'chapter-{i}' for i in range(8,11)]),('第三法则','让它简便易行',[f'chapter-{i}' for i in range(11,15)]),('第四法则','让它令人满足',[f'chapter-{i}' for i in range(15,18)]),('进阶策略','如何从做得不错走向真正卓越',[f'chapter-{i}' for i in range(18,21)]),('结语','让改变持续下去',['conclusion']),('附录与其他资料','保留原书的补充内容、来源说明及索引',[e['id'] for e in entries if e['kind']=='supplement'])]
    byid={e['id']:e for e in entries};count=sum(e['kind']=='chapter' for e in published)
    overview=f'已译 {count} / 20 章，另有 {len(published)-count} 篇。'
    contents=f'<article class="index-reader"><header class="chapter-header"><nav class="book-breadcrumb"><a href="../index.html">返回书架</a></nav><p class="eyebrow">ATOMIC HABITS · JAMES CLEAR</p><h1 id="chapter-start">原子习惯</h1><p class="reading-intro">从微小、可重复的行动开始，让习惯成为长期改变的一部分。</p><p class="translation-status">{overview}</p><p id="reader-book-summary">当前可读 {len(published)} 篇</p><a id="reader-start-reading" href="./{published[0]["filename"]}">开始阅读</a></header>'
    for title,subtitle,ids in groups:
        contents+=f'<section class="catalogue-group"><h2>{esc(title)}</h2><p>{esc(subtitle)}</p><div class="chapter-list">'
        for ident in ids:
            e=byid[ident]
            if e['status']=='published':contents+=f'<article class="chapter-card" id="{ident}" data-chapter-kind="{e["kind"]}" data-chapter-number="{e["number"]}"><p class="chapter-number">{esc(e["label"])}</p><h3><a href="./{e["filename"]}">{esc(e["title"])}</a></h3></article>'
            else:contents+=f'<article class="pending-chapter"><p class="chapter-number">{esc(e["label"])}</p><h3>{esc(e["title"])}</h3><span class="pending-state">待译</span></article>'
        contents+='</div></section>'
    contents+='<footer class="reader-footer">依据提供的英文 EPUB 整理中文译文。所有正文与本篇配图、注释均可随单个 HTML 离线阅读。阅读记录由当前浏览器保存。</footer></article>'
    write_page('index.html','原子习惯 · 全书目录',contents)
    registry=load(ROOT/'books.json');book=next((x for x in registry['books'] if x['id']=='atomic-habits'),None)
    if book is None:
        book=dict(id='atomic-habits',title='原子习惯',originalTitle='Atomic Habits',author='James Clear · 詹姆斯·克利尔',description='从提示、渴望、反应与奖赏出发，理解习惯如何形成，并通过微小行动持续改变。',directory='atomic-habits',kind='book',accent='sage');registry['books'].append(book)
    book['status']='ready';book['statusLabel']='全书已译' if len(published)==len(entries) else f'已译 {count}/20 章 · {len(published)-count} 篇资料'
    (ROOT/'books.json').write_text(json.dumps(registry,ensure_ascii=False,indent=2)+'\n')
    readme=['# 原子习惯 · Atomic Habits','','作者：James Clear（詹姆斯·克利尔）。本项目中文译名为“原子习惯”。','','[打开在线目录](https://yangw0223.github.io/my-book/atomic-habits/index.html)','','## 翻译进度','',overview,'','| 篇章 | 标题 | 状态 | 来源块数 |','| --- | --- | --- | --- |']
    for e in entries:
        status=f'[完整译文](./{e["filename"]})' if e['status']=='published' else '待译'
        blocks=len(all_sources[e['id']]['blocks']) if e['status']=='published' else '—'
        readme.append(f'| {e["label"]} | {e["title"]} | {status} | {blocks} |')
    readme+=['','## 来源与完整性','','原始文件：`'+manifest['sourceFilename']+'`。','SHA-256：`'+manifest['sourceSha256']+'`。','','已发布篇章的 `sources/` 保存原文结构与段落、图表、注释映射，`translations/` 保存对应中文内联内容。所有来源块均须有译文；段落对应检查之外，发布前还需逐段语义核对。','原书脚注与集中 Notes 按归属纳入各篇章；集中注释说明单列。外部商业／育儿资源只翻译 EPUB 内实际收录的介绍及链接。原书索引保留主题、子项与原版定位信息。','封面与书名页的书名、作者和副标题在书前资料与目录中保留；原书目录及六个部分的标题在本书目录重建。内嵌字体为版式资源，不作为译文正文。','','## 构建','','```bash','python3 atomic-habits/tools/build_content.py','python3 tools/build_site.py','python3 tools/check_site.py','```','','内容生成与公共阅读器构建分离。修改公共阅读功能仍遵循根目录验证规范。每个完成篇章独立提交，同时更新目录、相邻篇章导航、搜索索引与离线清单。','']
    (BOOK/'README.md').write_text('\n'.join(readme))
    print(f'Atomic Habits: {len(published)} published pages, {count}/20 chapters')

def write_page(filename,title,article):
    text=f'<!DOCTYPE html>\n<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{esc(title)}</title><style id="book-content-style">{CSS}</style></head><body><a class="skip-link" href="#chapter-start">跳到正文</a><main class="main">{article}</main></body></html>\n'
    (BOOK/filename).write_text(text,encoding='utf-8')

if __name__=='__main__':build()
