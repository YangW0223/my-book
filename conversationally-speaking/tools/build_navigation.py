#!/usr/bin/env python3
"""Regenerate the shared book navigation, embedded in every standalone HTML.

Run: python3 tools/build_navigation.py  (requires lxml)
The index chapter cards define the published chapter order. Section labels are
read from the corresponding chapter headings; translated articles are untouched.
"""
from __future__ import annotations

import copy
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit

from lxml import etree, html

BOOK = Path(__file__).resolve().parent.parent


def has_class(name: str) -> str:
    return f"contains(concat(' ', normalize-space(@class), ' '), ' {name} ')"


def node(tag: str, text: str | None = None, **attrs):
    result = etree.Element(tag)
    for key, value in attrs.items():
        result.set(key.rstrip('_').replace('_', '-'), str(value))
    if text is not None:
        result.text = text
    return result


def icon(kind: str):
    paths = {
        'book': '<path d="M12 6.5C9.5 4.7 6.5 4.2 3 5v14c3.5-.8 6.5-.3 9 1.5 2.5-1.8 5.5-2.3 9-1.5V5c-3.5-.8-6.5-.3-9 1.5Z"/><path d="M12 6.5v14"/>',
        'menu': '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M13 9h4M13 13h4"/>',
        'close': '<path d="m6 6 12 12M18 6 6 18"/>',
        'chevron': '<path d="m9 5 7 7-7 7"/>',
        'search': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
        'locate': '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    }
    return etree.fromstring((
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" '
        'width="20" height="20" fill="none" stroke="currentColor" '
        'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" '
        'aria-hidden="true" focusable="false">' + paths[kind] + '</svg>'
    ).encode())


def label_without_notes(element) -> str:
    cleaned = copy.deepcopy(element)
    for sup in cleaned.xpath('.//sup'):
        sup.drop_tree()
    return ' '.join(cleaned.text_content().split())


def read_catalogue():
    index = html.parse(str(BOOK / 'index.html')).getroot()
    chapters = []
    for card in index.xpath(f"//article[{has_class('chapter-card')}]"):
        title_link = card.xpath('./h3/a')[0]
        href = title_link.get('href')
        filename = unquote(urlsplit(href).path).removeprefix('./')
        path = BOOK / filename
        if path.parent != BOOK or not path.is_file():
            raise ValueError(f'Invalid chapter path: {filename}')
        page = html.parse(str(path)).getroot()
        chapter_id = card.get('id')
        chapter_id = 'preface' if chapter_id == 'author-preface' else chapter_id
        number = chapter_id.removeprefix('chapter-') if chapter_id != 'preface' else '序'
        if number.isdigit():
            number = f'{int(number):02d}'
        chapter = {
            'id': chapter_id,
            'number': number,
            'label': card.xpath(f"./p[{has_class('chapter-number')}]")[0].text_content().strip(),
            'title': title_link.text_content().strip(),
            'filename': filename,
            'href': './' + quote(filename),
            'page': page,
            'sections': [{'id': 'chapter-start', 'title': '序言正文' if chapter_id == 'preface' else '本章开篇', 'level': 1}],
        }
        for heading in page.xpath(f"//div[{has_class('chapter-body')}]//*[self::h2 or self::h3]"):
            section_id = heading.get('id')
            if not section_id:
                raise ValueError(f'Missing heading id: {filename}: {heading.text_content()}')
            level = 1 if heading.tag == 'h2' or 'note' in section_id else 2
            chapter['sections'].append({'id': section_id, 'title': label_without_notes(heading), 'level': level})
        all_ids = page.xpath('//@id')
        if len(all_ids) != len(set(all_ids)):
            raise ValueError(f'Duplicate id in {filename}')
        for section in chapter['sections']:
            if section['id'] not in all_ids:
                raise ValueError(f'Missing anchor: {filename}#{section["id"]}')
        chapters.append(chapter)
    if not chapters:
        raise ValueError('No published chapters found in index.html')
    return index, chapters


def make_navigation(chapters, current_id):
    current = next((c for c in chapters if c['id'] == current_id), None)
    topbar = node('div', class_='reader-topbar')
    toggle = node('button', id='book-nav-toggle', type='button', aria_controls='book-nav', aria_expanded='true', aria_label='打开目录')
    toggle.append(icon('menu'))
    toggle.append(node('span', '目录', class_='nav-toggle-label'))
    topbar.append(toggle)
    topbar.append(node('span', (current['label'] + ' · ' + current['title']) if current else '谈话的力量', class_='reader-topbar-title'))

    aside = node('aside', id='book-nav', class_='book-nav', tabindex='-1', aria_label='阅读目录')
    brand_row = node('div', class_='book-nav-brand-row')
    brand = node('a', href='./index.html', class_='book-brand', aria_label='谈话的力量 · 全书目录')
    book_icon = icon('book')
    book_icon.set('class', 'book-brand-mark')
    brand.append(book_icon)
    brand_copy = node('span', class_='book-brand-copy')
    brand_copy.append(node('span', '谈话的力量', class_='book-brand-name'))
    brand_copy.append(node('span', 'ALAN GARNER', class_='book-brand-author'))
    brand.append(brand_copy)
    brand_row.append(brand)
    close = node('button', id='book-nav-close', type='button', class_='nav-icon-button', aria_label='收起目录', title='收起目录')
    close.append(icon('close'))
    brand_row.append(close)
    aside.append(brand_row)

    heading = node('div', class_='book-nav-heading')
    heading.append(node('h2', '目录', id='book-nav-heading'))
    heading.append(node('span', f'已译 {len(chapters)} 篇', class_='book-nav-count'))
    aside.append(heading)
    search = node('div', class_='book-search', role='search', aria_label='目录搜索')
    search.append(icon('search'))
    search.append(node('label', '搜索章节和小节', for_='book-nav-search', class_='sr-only'))
    search.append(node('input', id='book-nav-search', type='search', placeholder='搜索章节和小节', autocomplete='off', spellcheck='false', aria_controls='book-nav-tree', aria_describedby='book-nav-status'))
    search.append(node('kbd', '/', aria_hidden='true'))
    clear = node('button', id='book-nav-clear', type='button', class_='nav-icon-button', aria_label='清除搜索', hidden='hidden')
    clear.append(icon('close'))
    search.append(clear)
    aside.append(search)
    toolbar = node('div', class_='book-nav-tools')
    toolbar.append(node('span', '按原书顺序', id='book-nav-status', role='status', aria_live='polite', aria_atomic='true'))
    toolbar.append(node('button', '收起小节', id='book-nav-collapse-all', type='button'))
    aside.append(toolbar)

    scroll = node('nav', id='book-nav-scroll', class_='book-nav-scroll', aria_labelledby='book-nav-heading')
    tree = node('ol', id='book-nav-tree', class_='book-chapters')
    for chapter in chapters:
        is_current = chapter['id'] == current_id
        item = node('li', class_='book-chapter', data_chapter_id=chapter['id'], data_chapter_label=chapter['label'], data_chapter_title=chapter['title'])
        if is_current:
            item.set('data-current', 'true')
        row = node('div', class_='book-chapter-row')
        link = node('a', href='#chapter-start' if is_current else chapter['href'], class_='book-chapter-link', aria_label=chapter['label'] + '：' + chapter['title'])
        if is_current:
            link.set('aria-current', 'page')
        link.append(node('span', chapter['number'], class_='book-chapter-number', aria_hidden='true'))
        link.append(node('span', chapter['title'], class_='book-chapter-title'))
        row.append(link)
        section_list_id = 'nav-sections-' + chapter['id']
        expander = node('button', class_='chapter-expander', type='button', data_expand_chapter=chapter['id'], aria_expanded='true' if is_current else 'false', aria_controls=section_list_id, aria_label=('收起' if is_current else '展开') + chapter['label'] + '小节')
        expander.append(icon('chevron'))
        row.append(expander)
        item.append(row)
        sections = node('ol', id=section_list_id, class_='book-sections')
        if not is_current:
            sections.set('hidden', 'hidden')
        for section in chapter['sections']:
            section_item = node('li', class_=f'book-section-item section-level-{section["level"]}', data_section_title=section['title'])
            section_href = '#' + section['id'] if is_current else chapter['href'] + '#' + section['id']
            section_link = node('a', section['title'], href=section_href, class_='book-section-link' + (' toc-link' if is_current else ''), data_section_id=section['id'])
            section_item.append(section_link)
            sections.append(section_item)
        item.append(sections)
        tree.append(item)
    scroll.append(tree)
    empty = node('div', id='book-nav-empty', class_='book-nav-empty', hidden='hidden')
    empty.append(node('p', '没有找到相关章节或小节'))
    empty.append(node('button', '清除搜索', type='button', data_clear_search='true'))
    scroll.append(empty)
    aside.append(scroll)

    footer = node('footer', class_='book-nav-footer')
    if current:
        progress_label = node('div', class_='reader-progress-label')
        progress_label.append(node('span', '序言进度' if current_id == 'preface' else '本章进度'))
        progress_label.append(node('output', '0%', id='reader-progress-value', for_='reader-progress'))
        footer.append(progress_label)
        footer.append(node('progress', id='reader-progress', max='100', value='0', aria_label='本篇阅读进度'))
        locate = node('button', type='button', id='book-nav-locate', class_='nav-locate')
        locate.append(icon('locate'))
        locate.append(node('span', '定位当前小节'))
        footer.append(locate)
    meta = node('div', class_='book-nav-meta')
    chapter_count = sum(c['id'] != 'preface' for c in chapters)
    meta.append(node('span', f'{chapter_count} 章 · 作者序言'))
    home = node('a', '全书目录', href='./index.html')
    if current_id == 'index':
        home.set('aria-current', 'page')
    meta.append(home)
    footer.append(meta)
    aside.append(footer)
    backdrop = node('button', id='book-nav-backdrop', class_='book-nav-backdrop', type='button', tabindex='-1', aria_label='关闭目录', aria_hidden='true')
    return topbar, aside, backdrop


def install(page, current_id, chapters, css, script):
    body = page.find('body')
    main = body.xpath(f'./main[{has_class("main")}]')[0]
    # Keep article, illustrations, notes and previous/next navigation unchanged.
    before_main = etree.tostring(main, method='html')
    for old in list(body):
        if (old.tag == 'aside' or old.tag == 'script'
                or old.get('id') in {'book-nav-backdrop', 'menu-overlay'}
                or any(cls in old.get('class', '').split() for cls in ['mobile-bar', 'reader-topbar'])):
            body.remove(old)
    classes = [c for c in body.get('class', '').split() if c not in {'reader-shell', 'nav-open', 'nav-collapsed', 'menu-open', 'nav-searching'}]
    body.set('class', ' '.join(classes + ['reader-shell']))
    body.set('data-reader-current', current_id)
    body.set('data-reader-navigation-version', '1')
    position = list(body).index(main)
    for offset, element in enumerate(make_navigation(chapters, current_id)):
        body.insert(position + offset, element)
    head = page.find('head')
    for previous in head.xpath('./style[@id="reader-navigation-style"]'):
        head.remove(previous)
    head.append(node('style', '\n' + css.rstrip() + '\n', id='reader-navigation-style'))
    body.append(node('script', '\n' + script.rstrip() + '\n', id='reader-navigation-script'))
    assert etree.tostring(main, method='html') == before_main, 'Article changed during navigation rebuild'
    return '<!DOCTYPE html>\n' + etree.tostring(page, encoding='unicode', method='html') + '\n'


def main():
    index, chapters = read_catalogue()
    css = (BOOK / 'assets/reader-navigation.css').read_text(encoding='utf-8')
    script = (BOOK / 'assets/reader-navigation.js').read_text(encoding='utf-8')
    outputs = [(BOOK / 'index.html', install(index, 'index', chapters, css, script))]
    for chapter in chapters:
        outputs.append((BOOK / chapter['filename'], install(chapter['page'], chapter['id'], chapters, css, script)))
    for path, content in outputs:
        path.write_text(content, encoding='utf-8')
        print(f'{path.name}: navigation updated')


if __name__ == '__main__':
    main()
