#!/usr/bin/env python3
"""Build all configured books and the self-contained root bookshelf.

Run from any directory: python3 tools/build_site.py (Python 3 + lxml).
The catalogue is build-time data; the published website needs no server API.
"""
from __future__ import annotations

import argparse
import html as text_html
import json
from pathlib import Path
import re
import subprocess
import sys
from urllib.parse import quote, unquote, urlsplit

from lxml import html

ROOT = Path(__file__).resolve().parent.parent


def e(value: object) -> str:
    return text_html.escape(str(value), quote=True)


def has_class(name: str) -> str:
    return f"contains(concat(' ', normalize-space(@class), ' '), ' {name} ')"


def load_books() -> list[dict]:
    data = json.loads((ROOT / 'books.json').read_text(encoding='utf-8'))
    if data.get('version') != 1 or not isinstance(data.get('books'), list):
        raise ValueError('books.json requires version 1 and a books array')
    ids, directories = set(), set()
    for book in data['books']:
        for key in ['id', 'title', 'directory', 'kind', 'status']:
            if not isinstance(book.get(key), str) or not book[key].strip():
                raise ValueError(f'Missing book field: {key}')
        if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', book['id']):
            raise ValueError(f'Invalid book id: {book["id"]}')
        directory = ROOT / book['directory']
        if directory.resolve().parent != ROOT or not directory.is_dir():
            raise ValueError(f'Invalid book directory: {book["directory"]}')
        if book['id'] in ids or book['directory'] in directories:
            raise ValueError('Book ids and directories must be unique')
        ids.add(book['id'])
        directories.add(book['directory'])
        if book['status'] not in {'ready', 'preparing'} or book['kind'] not in {'book', 'topic'}:
            raise ValueError('Unsupported book status or kind')
        if book['status'] == 'ready':
            config = json.loads((directory / 'book.json').read_text(encoding='utf-8'))
            if config.get('id') != book['id'] or config.get('title') != book['title']:
                raise ValueError(f'books.json and {book["directory"]}/book.json disagree')
    return data['books']


def catalogue_for(book: dict) -> list[dict]:
    if book['status'] != 'ready':
        return []
    directory = ROOT / book['directory']
    document = html.parse(str(directory / 'index.html')).getroot()
    catalogue = []
    for card in document.xpath(f"//article[{has_class('chapter-card')}]"):
        link = card.xpath('./h3/a')[0]
        url = urlsplit(link.get('href'))
        filename = unquote(url.path).removeprefix('./')
        chapter_path = directory / filename
        if url.scheme or url.netloc or chapter_path.resolve().parent != directory or not chapter_path.is_file():
            raise ValueError(f'Invalid chapter link: {link.get("href")}')
        chapter_id = 'preface' if card.get('id') == 'author-preface' else card.get('id')
        kind = card.get('data-chapter-kind', 'preface' if chapter_id == 'preface' else 'chapter')
        chapter = html.parse(str(chapter_path)).getroot()
        headings = chapter.xpath(f"//div[{has_class('chapter-body')}]//*[self::h2 or self::h3]")
        sections = [{'id': 'chapter-start', 'title': '序言正文' if chapter_id == 'preface' else ('本章开篇' if kind == 'chapter' else '本篇正文')}]
        for heading in headings:
            for sup in heading.xpath('.//sup'):
                sup.drop_tree()
            sections.append({'id': heading.get('id'), 'title': ' '.join(heading.text_content().split())})
        catalogue.append({
            'id': chapter_id,
            'kind': kind,
            'label': card.xpath(f"./p[{has_class('chapter-number')}]")[0].text_content().strip(),
            'title': link.text_content().strip(),
            'href': './' + quote(filename),
            'sections': sections,
        })
    if not catalogue:
        raise ValueError(f'No published chapters in {book["directory"]}')
    return catalogue


def book_card(book: dict) -> str:
    ready = book['status'] == 'ready'
    book_url = './' + quote(book['directory']) + '/'
    title = e(book['title'])
    heading = f'<a class="book-title-link" href="{book_url}index.html">{title}</a>' if ready else title
    author = e(book.get('author') or '知识框架与阅读笔记')
    if ready:
        chapters = book['catalogue']
        count = sum(chapter['kind'] == 'chapter' for chapter in chapters)
        other = len(chapters) - count
        summary = (f'{count} 章' + (f' · 另有 {other} 篇' if other else '')) if count else f'{other} 篇已收录'
        first = book_url + chapters[0]['href'].removeprefix('./')
        controls = f'''<div class="book-reading"><span data-book-summary>{summary}</span><progress class="book-progress" max="100" value="0" hidden></progress><span class="book-reading-detail" data-book-position hidden></span></div>
        <div class="book-actions"><a class="book-primary" data-book-start href="{first}"><span>开始阅读</span><span aria-hidden="true">→</span></a><a class="book-secondary" href="{book_url}index.html">全书目录</a><a class="book-secondary" data-book-review href="{book_url}review.html">复习清单</a><a class="book-secondary" href="{book_url}practice.html">练习记录</a></div>'''
    else:
        controls = '<p class="book-pending">已有知识框架，阅读页面整理中。</p>'
    return f'''<li><article class="book-card" data-book-id="{e(book['id'])}" data-status="{e(book['status'])}" data-accent="{e(book.get('accent', 'blue'))}" aria-labelledby="book-{e(book['id'])}">
      <div class="book-cover" aria-hidden="true"><span class="book-cover-title">{title}</span><span class="book-cover-subtitle">{e(book.get('originalTitle', 'READING NOTES')).upper()}</span></div>
      <div class="book-content"><div class="book-heading"><h2 id="book-{e(book['id'])}">{heading}</h2><span class="book-status">{e(book.get('statusLabel', '可阅读' if ready else '整理中'))}</span></div>
      <p class="book-author">{author}</p><p class="book-description">{e(book.get('description', ''))}</p>{controls}</div>
    </article></li>'''


def build_shelf(books: list[dict]) -> str:
    records = [{**book, 'catalogue': catalogue_for(book)} for book in books]
    ready = sum(book['status'] == 'ready' for book in books)
    pending = len(books) - ready
    css = (ROOT / 'shared/shelf/bookshelf.css').read_text(encoding='utf-8')
    script = (ROOT / 'shared/shelf/bookshelf.js').read_text(encoding='utf-8')
    store = (ROOT / 'shared/reader/reader-store.js').read_text(encoding='utf-8')
    study = (ROOT / 'shared/reader/reader-study-store.js').read_text(encoding='utf-8')
    offline_client = (ROOT / 'shared/offline/offline-client.js').read_text(encoding='utf-8')
    data = json.dumps({'version': 1, 'books': records}, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026')
    summary = f'{ready} 本可阅读' + (f' · {pending} 项整理中' if pending else '')
    return f'''<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="我的书架：阅读书籍、查看学习专题，从上次的位置继续。"><title>我的书架</title><style id="bookshelf-style">{css}</style></head>
<body><header class="shelf-masthead"><div class="shelf-wrap"><span class="shelf-brand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C9.5 4.7 6.5 4.2 3 5v14c3.5-.8 6.5-.3 9 1.5 2.5-1.8 5.5-2.3 9-1.5V5c-3.5-.8-6.5-.3-9 1.5Z"/><path d="M12 6.5v14"/></svg>我的书架</span><a class="book-secondary" href="./offline.html">离线阅读</a></div></header>
<main class="shelf-wrap shelf-main"><div class="shelf-intro"><div><h1>选一本，慢慢读。</h1><p class="shelf-description">书籍与学习专题，从这里开始，也从这里继续。</p></div><p class="shelf-total">{summary}</p></div>
<div class="shelf-controls" id="shelf-controls" hidden><div class="shelf-tabs" role="group" aria-label="筛选书籍状态"><button type="button" data-shelf-filter="all" aria-pressed="true">全部 {len(books)}</button><button type="button" data-shelf-filter="ready" aria-pressed="false">可阅读 {ready}</button><button type="button" data-shelf-filter="preparing" aria-pressed="false">整理中 {pending}</button></div>
<div class="shelf-search" role="search"><label class="sr-only" for="shelf-search">搜索书名、作者或简介</label><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></svg><input type="search" id="shelf-search" placeholder="搜索书名、作者" autocomplete="off" aria-controls="book-list"><button type="button" id="shelf-search-clear" aria-label="清除搜索" hidden>×</button></div></div>
<p id="shelf-storage-notice" class="shelf-notice" role="status" hidden></p><p id="shelf-results" class="shelf-results" role="status" aria-live="polite" hidden></p>
<ul class="book-list" id="book-list">{''.join(book_card(book) for book in records)}</ul>
<section id="shelf-empty" class="shelf-empty" hidden><h2>没有找到匹配的书籍</h2><p>换个关键词，或看看全部内容。</p><button id="shelf-reset" type="button">清除筛选</button></section>
<noscript><p class="shelf-notice">可直接打开书籍。筛选与本地阅读进度需要开启 JavaScript。</p></noscript>
<footer class="shelf-footer"><p>阅读记录保存在当前浏览器；换设备可在书中导出、导入备份。</p><p>一点一点，读有所获。</p></footer></main>
<script type="application/json" id="bookshelf-data">{data}</script><script id="reader-study-store-script">{study}</script><script id="reader-store-script">{store}</script><script id="bookshelf-script">{script}</script><script type="application/json" id="offline-config">{{"root":"./"}}</script><script id="offline-client-script">{offline_client}</script></body></html>
'''


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--shelf-only', action='store_true', help='Only refresh the root shelf after building books')
    args = parser.parse_args()
    books = load_books()
    if not args.shelf_only:
        for book in books:
            if book['status'] == 'ready':
                subprocess.run([sys.executable, str(ROOT / 'tools/build_reader.py'), '--book', book['directory']], check=True)
    output = build_shelf(books)
    (ROOT / 'index.html').write_text(output, encoding='utf-8')
    print(f'index.html: bookshelf updated ({len(books)} entries)')
    from build_offline import build_offline
    build_offline(books)


if __name__ == '__main__':
    main()
