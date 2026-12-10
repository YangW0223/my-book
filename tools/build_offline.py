#!/usr/bin/env python3
"""Generate the optional website offline cache after all HTML pages are built.

The reader keeps self-contained HTML. This generator adds a separate service
worker and explicit whole-book downloads for HTTPS/localhost deployments.
"""
from __future__ import annotations

import hashlib
import html
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'shared' / 'offline'


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def json_text(value: object) -> str:
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(',', ':')).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026')


def resource(path: Path) -> dict:
    data = path.read_bytes()
    return {'path': path.relative_to(ROOT).as_posix(), 'bytes': len(data), 'sha256': digest(data)}


def render_offline(catalogue: dict) -> str:
    css = (SOURCE / 'offline-client.css').read_text(encoding='utf-8')
    client = (SOURCE / 'offline-client.js').read_text(encoding='utf-8')
    rows = ''.join('<li><a href="./' + html.escape(book['directory'], quote=True) + '/index.html">' + html.escape(book['title']) + '</a></li>' for book in catalogue['books'])
    return f'''<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="主动保存整本书，断网后继续阅读，并管理已保存的离线副本。"><title>离线阅读 · 我的书架</title>
<style>body{{margin:0;background:#f4f5f5;color:#263746;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;line-height:1.65}}*{{box-sizing:border-box}}a{{color:#315e88}}{css}</style></head>
<body><main class="offline-wrap"><a href="./index.html" class="offline-back">← 返回书架</a><header class="offline-header"><h1>离线阅读</h1><p>先把书保存好，断网时也能接着读。</p></header>
<section id="offline-root" aria-label="管理离线书籍"><p>正在检查离线功能…</p><noscript><p>请开启 JavaScript，以保存和管理网站离线副本。</p><ul>{rows}</ul></noscript></section>
<section class="offline-help"><h2>保存的内容与使用方式</h2><p>每本书包含全书目录、所有已发布章节、正文搜索、书签、笔记、复习、练习及备份页面。英文 EPUB、Word 和图片源文件不在网站离线副本中；章节内已包含阅读所需图片。</p><p>保存成功后，在同一个浏览器打开原网站地址即可阅读。书籍有更新时，联网后检查并更新离线副本；更新失败或取消会保留原有副本。浏览器清理网站数据时可能移除缓存。</p><p>移除离线副本只清理网页缓存，不删除个人阅读记录。书签、笔记、复习与练习记录请通过书中的“备份与恢复”另外导出留存。</p></section></main>
<script type="application/json" id="offline-config">{{"root":"./"}}</script><script type="application/json" id="offline-catalogue">{json_text(catalogue)}</script><script id="offline-client-script">{client}</script></body></html>
'''


def build_offline(books: list[dict]) -> dict:
    """Called by build_site after root index and all configured books are complete."""
    book_manifests = []
    for book in books:
        if book['status'] != 'ready':
            continue
        directory = ROOT / book['directory']
        files = [resource(path) for path in sorted(directory.glob('*.html'))]
        if not files or not (directory / 'index.html').is_file():
            raise ValueError(f'Cannot cache a book without published HTML: {book["id"]}')
        version = digest(json_text(files).encode('utf-8'))[:20]
        book_manifests.append({'id': book['id'], 'title': book['title'], 'directory': book['directory'],
                               'version': version, 'bytes': sum(file['bytes'] for file in files), 'files': files})
    # The release seed never contains generated offline HTML or worker bytes.
    # It includes their source instead, so repeated builds are deterministic.
    release_seed = {
        'books': book_manifests,
        'index': resource(ROOT / 'index.html'),
        'sources': {name: digest((SOURCE / name).read_bytes()) for name in ['service-worker.js', 'offline-client.js', 'offline-client.css']},
        'builder': digest(Path(__file__).read_bytes()),
    }
    version = digest(json_text(release_seed).encode('utf-8'))[:20]
    catalogue = {'version': version, 'books': [{key: value for key, value in book.items() if key != 'files'} | {'fileCount': len(book['files'])} for book in book_manifests]}
    (ROOT / 'offline.html').write_text(render_offline(catalogue), encoding='utf-8')
    manifest = {'schema': 1, 'version': version, 'shell': [resource(ROOT / 'index.html'), resource(ROOT / 'offline.html')], 'books': book_manifests}
    (ROOT / 'offline-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    source = (SOURCE / 'service-worker.js').read_text(encoding='utf-8')
    if source.count('/* OFFLINE_MANIFEST */') != 1:
        raise ValueError('Missing or duplicate offline manifest placeholder')
    (ROOT / 'service-worker.js').write_text(source.replace('null /* OFFLINE_MANIFEST */', json_text(manifest)), encoding='utf-8')
    print(f'offline.html, offline-manifest.json, service-worker.js: {len(book_manifests)} book(s), release {version}')
    return manifest


if __name__ == '__main__':
    from build_site import load_books
    build_offline(load_books())
