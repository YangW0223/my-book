#!/usr/bin/env python3
"""Build explicit whole-book offline copies, including their shared resources."""
from __future__ import annotations

import hashlib
import html
import json
import re
from pathlib import Path
from urllib.parse import unquote, urlsplit

from lxml import html as lhtml

from site_ui import icon_notice, cover_data, shell_navigation

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'shared' / 'offline'
SHELL_PAGES = ('index.html', 'notes.html', 'learn.html', 'offline.html')


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def json_text(value: object) -> str:
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':')).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026')


def resource(path: Path) -> dict:
    data = path.read_bytes()
    suffix = path.suffix.lower()
    if suffix in {'.html', '.htm'}:
        kind = 'html'
    elif suffix == '.css':
        kind = 'css'
    elif suffix == '.js':
        kind = 'script'
    elif suffix in {'.woff', '.woff2', '.ttf', '.otf'}:
        kind = 'font'
    elif suffix in {'.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.svg', '.ico'}:
        kind = 'media'
    else:
        raise ValueError(f'Unsupported offline resource: {path}')
    return {'path': path.relative_to(ROOT).as_posix(), 'bytes': len(data), 'sha256': digest(data), 'type': kind}


def local_dependency(value: str, source: Path) -> Path | None:
    value = value.strip()
    if not value or value.startswith('#') or value.startswith('data:'):
        return None
    parsed = urlsplit(value)
    if parsed.scheme or parsed.netloc or parsed.query or parsed.path.startswith('/'):
        raise ValueError(f'Offline resource must use a stable local relative URL: {value} in {source}')
    path = (source.parent / unquote(parsed.path)).resolve()
    if not path.is_relative_to(ROOT) or not path.is_file():
        raise ValueError(f'Missing or out-of-site resource: {value} in {source}')
    return path


def css_dependencies(css: str, source: Path) -> list[Path]:
    # Inline data images/fonts stay in their owner; external CSS is recursively saved.
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    urls = [match[1] for match in re.findall(r'url\(\s*([\"\']?)(.*?)\1\s*\)', css, flags=re.S)]
    urls += re.findall(r'@import\s+[\"\']([^\"\']+)[\"\']', css)
    return [path for value in urls if (path := local_dependency(value, source)) is not None]


def resources_for_pages(pages: list[Path]) -> list[dict]:
    """Return each entry and its local CSS/JS/media dependency closure exactly once."""
    pending = list(pages)
    seen: set[Path] = set()
    while pending:
        path = pending.pop().resolve()
        if path in seen:
            continue
        seen.add(path)
        if path.suffix.lower() in {'.html', '.htm'}:
            document = lhtml.fromstring(path.read_bytes())
            urls = document.xpath('//script[@src]/@src | //link[@rel="stylesheet"]/@href | //img[@src]/@src | //source[@src]/@src')
            pending.extend(dependency for value in urls if (dependency := local_dependency(value, path)) is not None)
            for css in document.xpath('//style/text() | //@style'):
                pending.extend(css_dependencies(css, path))
        elif path.suffix.lower() == '.css':
            pending.extend(css_dependencies(path.read_text(encoding='utf-8'), path))
    return [resource(path) for path in sorted(seen)]


def write_if_changed(path: Path, text: str) -> None:
    data = text.encode('utf-8')
    if not path.exists() or path.read_bytes() != data:
        path.write_bytes(data)


def cover_styles(books: list[dict]) -> str:
    """Decoration only: each rendered cover stays embedded in the offline page."""
    styles = []
    for book in books:
        cover = cover_data(book)
        if not cover:
            continue
        # ids originate in the validated books registry; json.dumps quotes the CSS string.
        selector = '.offline-book[data-book-id=' + json.dumps(book['id']) + ']'
        styles.append(selector + '{--offline-cover:url("' + cover + '");--offline-cover-display:block;--offline-cover-space:116px}')
    return '\n'.join(styles)


def render_offline(catalogue: dict) -> str:
    rows = ''.join('<li><a href="./' + html.escape(book['directory'], quote=True) + '/index.html">' + html.escape(book['title']) + '</a></li>' for book in catalogue['books'])
    backups = ''.join('<li class="offline-backup-row"><div><h3>' + html.escape(book['title'])
                      + '</h3><p>阅读位置、笔记、书签、复习与练习</p></div><a class="offline-button" href="./'
                      + html.escape(book['directory'], quote=True)
                      + '/reading-data.html">备份与恢复<span aria-hidden="true"> →</span></a></li>'
                      for book in catalogue['books'])
    if not backups:
        backups = '<li class="offline-empty">书籍准备好后，可以在这里管理各书的阅读记录。</li>'
    return f'''<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#f7f7f5"><meta name="description" content="主动保存书籍的已发布页面，管理离线副本，并备份自己的阅读记录。"><title>数据与离线 · 我的书架</title>
<link rel="stylesheet" id="site-ui-style" href="./shared/ui/site.css"><link rel="stylesheet" id="offline-page-style" href="./shared/offline/offline-client.css"><style id="offline-cover-style">{cover_styles(catalogue['books'])}</style>{icon_notice()}</head>
<body class="site-shell site-offline">{shell_navigation(prefix='./', active='data')}<main class="site-main"><div class="offline-wrap"><header class="offline-header"><p class="offline-kicker">阅读工具</p><h1>数据与离线</h1><p>把书带在身边，也留住自己的想法。</p></header>
<div class="offline-view-tabs" id="offline-view-tabs" role="tablist" aria-label="数据与离线工具" hidden><button type="button" id="offline-tab-books" role="tab" aria-controls="offline-panel-books" aria-selected="true" data-offline-view="books">离线阅读</button><button type="button" id="offline-tab-backups" role="tab" aria-controls="offline-panel-backups" aria-selected="false" tabindex="-1" data-offline-view="backups">备份与恢复</button></div>
<section id="offline-panel-books" role="tabpanel" aria-labelledby="offline-tab-books"><div class="offline-section-heading"><h2>把书带在身边</h2><p>出发前保存好，路上也能接着读。</p></div><section id="offline-root" aria-label="管理离线书籍"><p>正在检查离线功能…</p><noscript><p>请开启 JavaScript，以保存和管理网站离线副本。</p><ul>{rows}</ul></noscript></section>
<section class="offline-help"><h2>离线副本与个人备份</h2><div class="offline-help-columns"><p><strong>离线副本用来读书。</strong>保存全书目录、已发布章节及搜索、笔记、复习等页面。章节内已包含配图；英文 EPUB、Word 和图片源文件不在此副本中。</p><p><strong>个人备份用来留住想法。</strong>阅读位置、笔记、书签、复习和练习保留在当前浏览器。通过“备份与恢复”另存 JSON，便于换设备时继续使用。</p></div><p class="offline-help-detail">保存成功后，用同一个浏览器打开原网站地址即可阅读。联网后可以检查更新；更新失败或取消会保留旧副本。浏览器清理网站数据时可能移除缓存，出发前可再次检查。</p></section></section>
<section id="offline-panel-backups" role="tabpanel" aria-labelledby="offline-tab-backups"><div class="offline-section-heading"><h2>留一份自己的记录</h2><p>选择一本书，导出备份，或从已有文件恢复阅读记录。</p></div><ul class="offline-backup-list">{backups}</ul><section class="offline-help"><h2>每本书，各自保留</h2><p>备份包含该书的阅读位置、笔记、书签、复习、练习与阅读设置。导入时会先预览内容，再确认合并；每本书的记录独立管理。</p><p>移除离线副本只清理网页缓存，不删除个人阅读记录。</p></section></section>
</div></main><script id="site-ui-script" src="./shared/ui/site.js"></script><script type="application/json" id="offline-config">{{"root":"./"}}</script><script type="application/json" id="offline-catalogue">{json_text(catalogue)}</script><script id="offline-client-script" src="./shared/offline/offline-client.js"></script></body></html>
'''


def build_offline(books: list[dict]) -> dict:
    """Called by build_site after root index and all configured books are complete."""
    book_manifests = []
    for book in books:
        if book['status'] != 'ready':
            continue
        directory = ROOT / book['directory']
        pages = sorted(directory.glob('*.html'))
        files = resources_for_pages(pages)
        if not files or not (directory / 'index.html').is_file():
            raise ValueError(f'Cannot cache a book without published HTML: {book["id"]}')
        version = digest(json_text(files).encode('utf-8'))[:20]
        book_manifests.append({'id': book['id'], 'title': book['title'], 'directory': book['directory'],
                               'version': version, 'pageCount': len(pages), 'bytes': sum(file['bytes'] for file in files), 'files': files})
    # The release seed never contains generated offline HTML or worker bytes.
    # It includes their source instead, so repeated builds are deterministic.
    release_seed = {
        'books': book_manifests,
        'shellEntries': resources_for_pages([ROOT / name for name in SHELL_PAGES if name != 'offline.html']),
        'sources': {name: digest((SOURCE / name).read_bytes()) for name in ['service-worker.js', 'offline-client.js', 'offline-client.css']},
        'siteUI': {'style': digest((ROOT / 'shared/ui/site.css').read_bytes()), 'script': digest((ROOT / 'shared/ui/site.js').read_bytes()),
                   'covers': digest(cover_styles(book_manifests).encode('utf-8'))},
        'builder': digest(Path(__file__).read_bytes()),
    }
    version = digest(json_text(release_seed).encode('utf-8'))[:20]
    catalogue = {'version': version, 'books': [{key: value for key, value in book.items() if key != 'files'} | {'fileCount': len(book['files'])} for book in book_manifests]}
    write_if_changed(ROOT / 'offline.html', render_offline(catalogue))
    manifest = {'schema': 1, 'version': version, 'shell': resources_for_pages([ROOT / name for name in SHELL_PAGES]), 'books': book_manifests}
    write_if_changed(ROOT / 'offline-manifest.json', json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    source = (SOURCE / 'service-worker.js').read_text(encoding='utf-8')
    if source.count('/* OFFLINE_MANIFEST */') != 1:
        raise ValueError('Missing or duplicate offline manifest placeholder')
    write_if_changed(ROOT / 'service-worker.js', source.replace('null /* OFFLINE_MANIFEST */', json_text(manifest)))
    print(f'offline.html, offline-manifest.json, service-worker.js: {len(book_manifests)} book(s), release {version}')
    return manifest


if __name__ == '__main__':
    from build_site import load_books
    build_offline(load_books())
