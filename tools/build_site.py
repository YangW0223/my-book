#!/usr/bin/env python3
"""Build all configured books and the static root bookshelf.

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
from site_ui import icon_notice, cover_data, icon, shell_navigation

ROOT = Path(__file__).resolve().parent.parent


def e(value: object) -> str:
    return text_html.escape(str(value), quote=True)


def has_class(name: str) -> str:
    return f"contains(concat(' ', normalize-space(@class), ' '), ' {name} ')"


def write_if_changed(path: Path, text: str) -> None:
    encoded = text.encode('utf-8')
    if not path.exists() or path.read_bytes() != encoded:
        path.write_bytes(encoded)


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


def summary_for(book: dict) -> str:
    chapters = book.get('catalogue', [])
    count = sum(item['kind'] == 'chapter' for item in chapters)
    other = len(chapters) - count
    return (f'{count} 章' + (f' · 另有 {other} 篇' if other else '')) if count else f'{other} 篇已收录'


def book_cover(book: dict, class_name: str = 'shelf-cover-image') -> str:
    cover = cover_data(book)
    if cover:
        label = '专题封面' if book['kind'] == 'topic' else '原版封面'
        return f'<img class="{e(class_name)}" data-book-cover src="{cover}" alt="{e(book["title"])}{label}">'
    fallback = f'<span class="shelf-cover-type">{icon("library",30)}<span>{e(book.get("originalTitle", "READING NOTES"))}</span><strong>{e(book["title"])}</strong></span>'
    if book['status'] != 'ready':
        fallback += f'<span class="shelf-cover-state">{e(book.get("statusLabel", "整理中"))}</span>'
    return fallback


def book_card(book: dict) -> str:
    ready = book['status'] == 'ready'
    book_url = './' + quote(book['directory']) + '/'
    cover = book_cover(book)
    title = e(book['title'])
    stage_class = 'shelf-cover-stage' + (' shelf-topic-stage' if book['kind'] == 'topic' else '')
    stage = f'<a class="{stage_class}" href="{book_url}index.html" aria-label="查看《{title}》目录">{cover}</a>' if ready else f'<div class="{stage_class}">{cover}</div>'
    heading = f'<a href="{book_url}index.html">{title}</a>' if ready else title
    if ready:
        first = book_url + book['catalogue'][0]['href'].removeprefix('./')
        actions = f'<div class="shelf-book-actions"><a class="site-button-link" data-book-start href="{first}"><span>开始阅读</span>{icon("arrow-up-right",14)}</a><a class="shelf-book-detail-link" href="{book_url}index.html">目录</a></div>'
        reading = f'<div class="shelf-book-reading"><span data-book-summary>{summary_for(book)}</span><progress data-book-progress max="100" value="0" hidden></progress><span data-book-position hidden></span></div>'
    else:
        actions = ''
        reading = '<p class="shelf-book-pending">内容整理完成后开放阅读</p>'
    return f'''<li class="shelf-book-item"><article class="shelf-book" data-book-id="{e(book['id'])}" data-status="{e(book['status'])}" data-kind="{e(book['kind'])}" data-accent="{e(book.get('accent', 'blue'))}">{stage}<div class="shelf-book-copy"><div class="shelf-book-title"><h3>{heading}</h3>{f'<a class="shelf-book-detail-icon" href="{book_url}index.html" aria-label="{title}的详情与目录">{icon("chevron-right",16)}</a>' if ready else ''}</div><p class="shelf-book-author">{e(book.get('author') or '知识框架与学习笔记')}</p><span class="site-pill {'' if book['kind'] == 'topic' else 'site-pill-accent'}">{e(book.get('statusLabel', '可阅读' if ready else '整理中'))}</span><p class="shelf-book-description">{e(book.get('description',''))}</p>{reading}{actions}</div></article></li>'''


def featured_book(book: dict | None) -> str:
    if not book:
        return '<div class="site-empty"><h2>好内容，正在路上。</h2><p>书籍整理完成后，会在这里开放阅读。</p></div>'
    first = './' + quote(book['directory']) + '/' + book['catalogue'][0]['href'].removeprefix('./')
    return f'''<div class="shelf-featured-cover" id="shelf-featured-cover">{book_cover(book)}</div><div class="shelf-featured-copy"><p class="shelf-featured-label" id="shelf-featured-label">{icon('book-open',14)}<span>从这里开始</span></p><h2 id="shelf-featured-title">{e(book['title'])}</h2><p class="shelf-featured-position" id="shelf-featured-position">{e(book['catalogue'][0]['label'])} · {e(book['catalogue'][0]['title'])}</p><div class="shelf-featured-progress" id="shelf-featured-progress" hidden><progress max="100" value="0" aria-label="当前篇章阅读进度"></progress><span></span></div><a class="site-button site-button-dark" id="shelf-featured-start" href="{first}">{icon('book-open',16)}<span>开始阅读</span></a><p class="shelf-featured-note" id="shelf-featured-note">{e(book.get('description',''))}</p></div>'''


def page_scripts(records: list[dict], mode: str) -> str:
    """Keep page data inline; load shared behavior from stable local URLs."""
    data = json.dumps({'version': 1, 'mode': mode, 'books': records}, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c').replace('>', '\\u003e').replace('&', '\\u0026')
    modules = ''.join(f'<script id="reader-{module}-script" src="./shared/reader/reader-{module}.js"></script>' for module in ['study-store', 'store'])
    return f'''<script type="application/json" id="bookshelf-data">{data}</script>{modules}<script id="site-ui-script" src="./shared/ui/site.js"></script><script id="bookshelf-script" src="./shared/shelf/bookshelf.js"></script><script type="application/json" id="offline-config">{{"root":"./"}}</script><script id="offline-client-script" src="./shared/offline/offline-client.js"></script>'''


def document(content: str, records: list[dict], mode: str, title: str, description: str) -> str:
    return f'''<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="description" content="{e(description)}"><meta name="theme-color" content="#f7f7f5"><title>{e(title)}</title><link id="site-ui-style" rel="stylesheet" href="./shared/ui/site.css"><link id="bookshelf-style" rel="stylesheet" href="./shared/shelf/bookshelf.css">{icon_notice()}</head><body class="site-shell site-{mode}" data-shelf-mode="{mode}">{shell_navigation(active=mode)}<main class="site-main"><div class="site-content">{content}</div></main>{page_scripts(records, mode)}</body></html>
'''


def build_shelf(books: list[dict]) -> str:
    records = [{**book, 'catalogue': catalogue_for(book)} for book in books]
    ordered = sorted(records, key=lambda book: book['status'] != 'ready')
    first = next((book for book in ordered if book['status'] == 'ready'), None)
    content = f'''<div class="shelf-topline"><p class="site-kicker" data-site-date>留一点时间，读本好书。</p><button class="shelf-search-trigger" type="button" aria-label="搜索书名或作者" aria-controls="shelf-controls" aria-expanded="true">{icon('search',17)}<span>搜索书名或作者</span><kbd>⌘ K</kbd></button></div><header class="shelf-heading"><h1 class="site-page-title">留一点时间，读本好书。</h1><p class="site-page-description" id="shelf-welcome">选一本喜欢的书，从这一页开始。</p></header><section class="shelf-featured-grid" aria-label="阅读与想法"><div class="shelf-featured" id="shelf-featured">{featured_book(first)}</div><aside class="shelf-memory"><div class="shelf-memory-label">{icon('quote',17)}<span id="shelf-memory-label">阅读留下的痕迹</span></div><blockquote id="shelf-memory-text">把喜欢的句子，<br>留给以后的自己。</blockquote><p id="shelf-memory-source">划线与想法，会在这里与你重逢。</p><div class="shelf-memory-actions"><a class="site-button-link" id="shelf-memory-link" href="./notes.html">打开笔记</a><a class="shelf-due-link" href="./learn.html">{icon('graduation-cap',15)}<span id="shelf-due-label">我的学习</span></a></div></aside></section><section class="shelf-library" aria-labelledby="shelf-library-title"><div class="shelf-library-heading"><h2 id="shelf-library-title">我的藏书 <span>{len(books)} 项</span></h2><div class="shelf-view-toggle" role="group" aria-label="书架布局"><button class="site-icon-button" type="button" data-shelf-view="grid" aria-label="封面视图" aria-pressed="true">{icon('layout-grid',17)}</button><button class="site-icon-button" type="button" data-shelf-view="list" aria-label="列表视图" aria-pressed="false">{icon('list',19)}</button></div></div><div class="shelf-filter-line"><div class="site-tabs shelf-tabs" role="group" aria-label="筛选书籍">{''.join(f'<button class="site-tab" type="button" data-shelf-filter="{key}" aria-pressed="{str(key == "all").lower()}">{label}</button>' for key,label in [('all','全部'),('ready','可阅读'),('preparing','整理中')])}</div><label class="shelf-sort"><span class="site-sr-only">书籍排序</span><select id="shelf-sort"><option value="recent">最近阅读</option><option value="title">书名顺序</option><option value="default">收录顺序</option></select>{icon('chevrons-up-down',14)}</label></div><div class="shelf-search-row" id="shelf-controls"><label class="shelf-search-field">{icon('search',17)}<span class="site-sr-only">搜索书名、作者或简介</span><input type="search" id="shelf-search" placeholder="搜索书名、作者或简介" autocomplete="off" aria-controls="book-list"><button class="site-icon-button" id="shelf-search-clear" type="button" aria-label="清除搜索" hidden>{icon('x',16)}</button></label><button class="site-button-link shelf-search-close" id="shelf-search-close" type="button" aria-label="收起搜索并清除关键词">取消</button><span class="shelf-filter-summary" id="shelf-results" role="status" aria-live="polite" hidden></span></div><p id="shelf-storage-notice" class="site-notice" role="status" hidden></p><ul class="shelf-book-grid" id="book-list">{''.join(book_card(book) for book in ordered)}</ul><section class="site-empty" id="shelf-empty" hidden><h2>没有找到匹配的书籍</h2><p>换个关键词，或看看全部内容。</p><button class="site-button" id="shelf-reset" type="button">清除筛选</button></section></section><noscript><p class="site-notice">可直接打开书籍。筛选、排序与本地阅读记录需要开启 JavaScript。</p></noscript><footer class="site-footer"><p>阅读位置与学习记录，保留在当前浏览器。</p><a href="./offline.html">{icon('cloud-download',14)} 数据与离线</a></footer>'''
    return document(content, records, 'shelf', '我的书架', '阅读书籍、记录想法，从上次停下的地方继续。')


def hub_book(book: dict, mode: str) -> str:
    base = './' + quote(book['directory']) + '/'
    page = 'notes.html' if mode == 'notes' else 'review.html'
    return f'''<article class="hub-book" data-book-id="{e(book['id'])}"><a class="hub-book-cover" href="{base}index.html" aria-label="《{e(book['title'])}》全书目录">{book_cover(book)}</a><div class="hub-book-copy"><h2><a href="{base}{page}">{e(book['title'])}</a></h2><p>{e(book.get('author',''))}</p><p class="hub-book-counts" data-hub-counts>读取本机记录后显示</p><div class="hub-book-actions">{f'<a class="site-button-link" data-hub-primary href="{base}notes.html"><span>查看笔记</span>{icon("arrow-up-right",14)}</a><a data-hub-secondary href="{base}bookmarks.html">书签</a>' if mode == 'notes' else f'<a class="site-button-link" data-hub-primary href="{base}review.html"><span>开始复习</span>{icon("arrow-up-right",14)}</a><a data-hub-secondary href="{base}practice.html">练习记录</a>'}<a class="hub-backup" href="{base}reading-data.html">备份</a></div></div></article>'''


def build_hub(books: list[dict], mode: str) -> str:
    records = [{**book, 'catalogue': catalogue_for(book)} for book in books]
    ready = [book for book in records if book['status'] == 'ready']
    is_notes = mode == 'notes'
    title = '我的笔记' if is_notes else '我的学习'
    description = '好的句子，和读到它时的你。' if is_notes else '一次回想，一次尝试。把读过的，变成自己的。'
    kicker = '阅读留下的痕迹' if is_notes else '让理解，慢慢成为习惯'
    tabs = [('notes','笔记'),('bookmarks','书签')] if is_notes else [('review','复习'),('practice','练习')]
    content = f'''<header class="site-page-head"><div><p class="site-kicker">{kicker}</p><h1 class="site-page-title">{title}</h1><p class="site-page-description">{description}</p></div><p class="site-heading-meta" id="hub-total">按书籍整理的个人记录</p></header><div class="site-tabs hub-tabs" role="tablist" aria-label="{'阅读记录' if is_notes else '学习方式'}">{''.join(f'<button class="site-tab" role="tab" type="button" data-hub-tab="{key}" aria-selected="{str(index == 0).lower()}" tabindex="{0 if index == 0 else -1}">{label}<span class="site-tab-count" data-hub-tab-count="{key}" hidden></span></button>' for index,(key,label) in enumerate(tabs))}</div><p id="shelf-storage-notice" class="site-notice" role="status" hidden></p><div id="hub-panel" role="tabpanel" tabindex="0"><section class="hub-intro"><h2 id="hub-section-title">{'从一本书里，找回那些想法。' if is_notes else '把理解，再带回生活里。'}</h2><p id="hub-section-description">{'选择书籍，查看、编辑笔记或回到原文。' if is_notes else '选择一本书，开始复习，或记录一次真实的尝试。'}</p></section><section class="hub-book-list" aria-label="按书籍查看个人记录">{''.join(hub_book(book, mode) for book in ready)}</section><section class="hub-recent-section" id="hub-recent" hidden><div class="hub-section-heading"><h2 id="hub-recent-title">最近留下的想法</h2><span id="hub-recent-summary"></span></div><div id="hub-recent-list"></div></section><section class="site-empty hub-empty" id="hub-empty" hidden>{icon('notebook-pen' if is_notes else 'graduation-cap',30)}<h2 id="hub-empty-title">{'从第一条笔记开始' if is_notes else '给自己一个小小的开始'}</h2><p id="hub-empty-description">{'阅读时选中喜欢的句子，写下自己的理解。' if is_notes else '在书中把想回顾的内容加入复习，或者定下一个练习目标。'}</p><a class="site-button" href="./index.html">回到书架，读一会儿</a></section></div><noscript><p class="site-notice">请选择书籍进入笔记或学习页面。汇总当前浏览器的记录需要开启 JavaScript。</p></noscript><footer class="site-footer"><p>个人记录按书籍保存；在各书页面编辑、导出和恢复。</p><a href="./offline.html">{icon('cloud-download',14)} 数据与离线</a></footer>'''
    return document(content, records, mode, title + ' · 我的书架', description)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--shelf-only', action='store_true', help='Refresh root pages after building books')
    args = parser.parse_args()
    books = load_books()
    if not args.shelf_only:
        for book in books:
            if book['status'] == 'ready':
                subprocess.run([sys.executable, str(ROOT / 'tools/build_reader.py'), '--book', book['directory']], check=True)
    write_if_changed(ROOT / 'index.html', build_shelf(books))
    for mode in ['notes', 'learn']:
        write_if_changed(ROOT / (mode + '.html'), build_hub(books, mode))
    print(f'Root shelf, notes and learning pages updated ({len(books)} entries)')
    from build_offline import build_offline
    build_offline(books)


if __name__ == '__main__':
    main()
