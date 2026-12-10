#!/usr/bin/env python3
"""Regenerate the shared book navigation, embedded in every standalone HTML.

Run: python3 tools/build_reader.py --all  (requires lxml)
The index chapter cards define the published chapter order. Section labels are
read from the corresponding chapter headings; translated articles are untouched.
"""
from __future__ import annotations

import argparse
import copy
import json
import re
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit

from lxml import etree, html
from site_ui import cover_data, icon as site_icon, icon_notice, shell_navigation, site_css, site_script

ROOT = Path(__file__).resolve().parent.parent
SHARED = ROOT / 'shared' / 'reader'
BOOK = ROOT
CONFIG = {}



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
        'settings': '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3" fill="white"/><circle cx="15" cy="17" r="3" fill="white"/>',
        'bookmark': '<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4V4Z"/>',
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
        kind = card.get('data-chapter-kind', 'preface' if chapter_id == 'preface' else 'chapter')
        number = card.get('data-chapter-number') or (chapter_id.removeprefix('chapter-') if chapter_id != 'preface' else '序')
        if number.isdigit():
            number = f'{int(number):02d}'
        chapter = {
            'id': chapter_id,
            'kind': kind,
            'number': number,
            'label': card.xpath(f"./p[{has_class('chapter-number')}]")[0].text_content().strip(),
            'title': title_link.text_content().strip(),
            'filename': filename,
            'href': './' + quote(filename),
            'page': page,
            'sections': [{'id': 'chapter-start', 'title': '序言正文' if chapter_id == 'preface' else ('本章开篇' if kind == 'chapter' else '本篇正文'), 'level': 1}],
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
    back = node('a', href='./index.html', class_='reader-topbar-back', aria_label='返回全书目录', title='返回全书目录')
    back.append(html.fragment_fromstring(site_icon('arrow-left')))
    topbar.append(back)
    title = node('div', class_='reader-topbar-book')
    title.append(node('strong', CONFIG['title']))
    title.append(node('span', current['label'] if current else '全书目录'))
    topbar.append(title)
    topbar.append(node('span', current['title'] if current else '', class_='reader-topbar-title'))
    toggle = node('button', id='book-nav-toggle', type='button', aria_controls='book-nav', aria_expanded='true', aria_label='打开目录')
    toggle.append(icon('menu'))
    toggle.append(node('span', '目录', class_='nav-toggle-label'))
    topbar.append(toggle)
    if current:
        bookmark = node('button', type='button', class_='reader-quick-bookmark', data_reader_action='toggle-bookmark', aria_pressed='false', aria_label='收藏当前小节', title='收藏当前小节')
        bookmark.append(icon('bookmark'))
        bookmark.append(node('span', '收藏', class_='reader-quick-bookmark-label'))
        topbar.append(bookmark)
    tools_toggle = node('button', type='button', class_='reader-tools-toggle', data_reader_open='settings', aria_label='打开阅读设置', aria_controls='reader-settings-panel', aria_expanded='false')
    tools_toggle.append(icon('settings'))
    tools_toggle.append(node('span', '阅读设置', class_='reader-tools-label'))
    topbar.append(tools_toggle)

    aside = node('aside', id='book-nav', class_='book-nav', tabindex='-1', aria_label='阅读目录')
    brand_row = node('div', class_='book-nav-brand-row')
    brand = node('a', href='./index.html', class_='book-brand', aria_label=CONFIG['title'] + ' · 全书目录')
    book_icon = icon('book')
    book_icon.set('class', 'book-brand-mark')
    brand.append(book_icon)
    brand_copy = node('span', class_='book-brand-copy')
    brand_copy.append(node('span', CONFIG['title'], class_='book-brand-name'))
    brand_copy.append(node('span', CONFIG.get('authorLabel', CONFIG['author']), class_='book-brand-author'))
    brand.append(brand_copy)
    brand_row.append(brand)
    close = node('button', id='book-nav-close', type='button', class_='nav-icon-button', aria_label='收起目录', title='收起目录')
    close.append(icon('close'))
    brand_row.append(close)
    aside.append(brand_row)

    heading = node('div', class_='book-nav-heading')
    heading.append(node('h2', '目录', id='book-nav-heading'))
    heading.append(node('span', f"{CONFIG.get('catalogueCountLabel', '已收录')} {len(chapters)} 篇", class_='book-nav-count'))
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
        item = node('li', class_='book-chapter', data_chapter_id=chapter['id'], data_chapter_kind=chapter['kind'], data_chapter_label=chapter['label'], data_chapter_title=chapter['title'], data_chapter_href=chapter['href'])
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
        locate = node('button', type='button', id='book-nav-locate', class_='nav-locate')
        locate.append(icon('locate'))
        locate.append(node('span', '定位当前小节'))
        footer.append(locate)
    shortcuts = node('div', class_='reader-local-shortcuts')
    for page_id, label, filename in [('bookmarks', '我的书签', 'bookmarks.html'), ('notes', '划线与笔记', 'notes.html'), ('review', '复习清单', 'review.html'), ('practice', '练习记录', 'practice.html'), ('search', '正文搜索', 'search.html'), ('data', '备份与恢复', 'reading-data.html')]:
        link = node('a', label, href='./' + filename, data_reader_page=page_id)
        if current_id == page_id:
            link.set('aria-current', 'page')
        shortcuts.append(link)
    shortcuts.append(node('a', '返回书架', href=CONFIG['shelfHref']))
    shortcuts.append(node('a', '离线阅读', href=CONFIG['shelfHref'].removesuffix('index.html') + 'offline.html?book=' + CONFIG['id']))
    shortcuts.append(node('button', '阅读设置', type='button', data_reader_open='settings', aria_controls='reader-settings-panel', aria_expanded='false'))
    footer.append(shortcuts)
    meta = node('div', class_='book-nav-meta')
    chapter_count = sum(c['kind'] == 'chapter' for c in chapters)
    other_count = len(chapters) - chapter_count
    meta_label = f'{chapter_count} 章' if chapter_count else ''
    if other_count:
        other_label = '作者序言' if other_count == 1 and any(c['id'] == 'preface' for c in chapters) else f'{other_count} 篇资料'
        meta_label += (' · ' if meta_label else '') + other_label
    meta.append(node('span', meta_label))
    home = node('a', '全书目录', href='./index.html')
    if current_id == 'index':
        home.set('aria-current', 'page')
    meta.append(home)
    footer.append(meta)
    aside.append(footer)
    backdrop = node('button', id='book-nav-backdrop', class_='book-nav-backdrop', type='button', tabindex='-1', aria_label='关闭目录', aria_hidden='true')
    return topbar, aside, backdrop


def make_reader_settings():
    """An inline, nonmodal panel leaves the translated main untouched."""
    settings = node('aside', id='reader-settings-panel', class_='reader-settings-panel', hidden='hidden', aria_labelledby='reader-settings-title', data_active_settings='theme', tabindex='-1')
    header = node('header', class_='reader-settings-header')
    header.append(node('h2', '阅读设置', id='reader-settings-title'))
    header.append(node('button', '重置', type='button', class_='reader-button reader-settings-reset', data_reader_action='reset-settings', aria_label='恢复默认排印'))
    header.append(node('button', '收起', type='button', class_='reader-settings-close', data_reader_settings_close='true', aria_label='收起阅读设置'))
    settings.append(header)
    settings.append(node('p', '调整会立即应用到正文', class_='reader-tool-description'))
    tabs = node('div', class_='reader-settings-tabs', role='group', aria_label='阅读设置类别')
    for name, label in [('theme', '主题'), ('size', '字号'), ('layout', '排版')]:
        tabs.append(node('button', label, type='button', data_reader_settings_tab=name, aria_pressed='true' if name == 'theme' else 'false'))
    settings.append(tabs)
    categories = [
        ('theme', '主题', [
            ('theme', '阅读主题', [('light', '白天'), ('paper', '暖纸'), ('dark', '夜间'), ('system', '系统')]),
        ]),
        ('size', '字号', [
            ('fontSize', '正文字号', [('default', '默认'), ('18', '18'), ('20', '20'), ('22', '22')]),
        ]),
        ('layout', '排版', [
            ('lineHeight', '行距', [('compact', '紧凑'), ('default', '标准'), ('relaxed', '宽松')]),
            ('fontFamily', '正文字体', [('serif', '宋体 / 衬线'), ('sans', '黑体 / 无衬线')]),
            ('width', '桌面阅读宽度', [('narrow', '窄'), ('normal', '标准'), ('wide', '宽')]),
        ]),
    ]
    for name, label, groups in categories:
        category = node('section', class_='reader-settings-category', data_settings_category=name, aria_label=label)
        for key, title, choices in groups:
            field = node('fieldset', class_='reader-setting' + (' reader-width-setting' if key == 'width' else ''))
            field.append(node('legend', title))
            group = node('div', class_='reader-choice-group')
            for value, choice_label in choices:
                button = node('button', choice_label, type='button', data_reader_preference=key, data_value=value, aria_pressed='false')
                if key == 'theme' and value == 'system':
                    button.set('aria-label', '跟随系统')
                group.append(button)
            field.append(group)
            category.append(field)
        settings.append(category)
    preview = node('div', class_='reader-settings-preview', aria_label='排版预览')
    preview.append(node('span', '排版预览', class_='reader-preview-label'))
    preview.append(node('p', CONFIG.get('previewText', '留一点时间，读完这一页，记下此刻的想法。'), class_='reader-preview-text'))
    settings.append(preview)
    return settings


def make_bookmark_content():
    bookmarks = node('section', id='reader-panel-bookmarks', class_='reader-bookmarks-page', aria_label='书签管理')
    bookmarks.append(node('p', '0 条书签', id='reader-bookmark-count', class_='reader-library-count', aria_live='polite'))
    filters = node('div', class_='reader-bookmark-filters', role='search', aria_label='筛选书签')
    search = node('div', class_='reader-filter-field reader-bookmark-search-field')
    search.append(node('label', '搜索书签', for_='reader-bookmark-search'))
    search_box = node('div', class_='reader-bookmark-search-box')
    search_box.append(node('input', id='reader-bookmark-search', type='search', placeholder='搜索书签名称或小节', autocomplete='off', aria_controls='reader-bookmark-list'))
    search_box.append(node('button', '清除', id='reader-bookmark-search-clear', type='button', aria_label='清除书签搜索', hidden='hidden'))
    search.append(search_box)
    filters.append(search)
    chapter = node('div', class_='reader-filter-field reader-bookmark-chapter-field')
    chapter.append(node('label', '章节', for_='reader-bookmark-chapter'))
    chapter_select = node('select', id='reader-bookmark-chapter', aria_controls='reader-bookmark-list')
    chapter_select.append(node('option', '全部章节', value='all'))
    chapter.append(chapter_select)
    filters.append(chapter)
    sort = node('div', class_='reader-filter-field reader-bookmark-sort-field')
    sort.append(node('label', '排序', for_='reader-bookmark-sort'))
    sort_select = node('select', id='reader-bookmark-sort', aria_controls='reader-bookmark-list')
    sort_select.append(node('option', '最近添加', value='recent'))
    sort_select.append(node('option', '按章节顺序', value='chapter'))
    sort.append(sort_select)
    filters.append(sort)
    bookmarks.append(filters)
    empty = node('div', id='reader-bookmark-empty', class_='reader-empty')
    empty.append(node('h2', '还没有书签'))
    empty.append(node('p', '阅读时点击“收藏”，把想再看的小节留在这里。'))
    empty.append(node('a', '回到全书目录', href='./index.html', class_='reader-button'))
    bookmarks.append(empty)
    no_results = node('div', id='reader-bookmark-no-results', class_='reader-empty reader-search-empty', hidden='hidden')
    no_results.append(node('h2', '没有找到匹配的书签'))
    no_results.append(node('p', '试试其他关键词，或清除筛选。'))
    no_results.append(node('button', '清除筛选', type='button', class_='reader-button', data_reader_action='reset-bookmark-filter'))
    bookmarks.append(no_results)
    bookmarks.append(node('ul', id='reader-bookmark-list', class_='reader-bookmarks'))
    editor = node('form', id='reader-bookmark-editor', class_='reader-bookmark-editor', hidden='hidden')
    editor.append(node('label', '书签名称', for_='reader-bookmark-name'))
    editor.append(node('input', id='reader-bookmark-name', type='text', maxlength='200', required='required', autocomplete='off'))
    actions = node('div', class_='reader-panel-actions')
    actions.append(node('button', '保存名称', type='submit', class_='reader-button reader-button-primary'))
    actions.append(node('button', '取消', type='button', class_='reader-button', data_reader_action='cancel-rename'))
    editor.append(actions)
    bookmarks.append(editor)
    return bookmarks


def make_data_content():
    data = node('section', id='reader-panel-data', class_='reader-data-page', aria_label='管理阅读记录')
    storage = node('section', class_='reader-data-section reader-storage-section', aria_label='记录保存位置')
    storage.append(node('p', id='reader-storage-status', class_='reader-storage-status', role='status'))
    storage.append(node('p', '记录保存在当前浏览器。换设备时，可导出备份后在新设备上导入。', class_='reader-help'))
    data.append(storage)
    export = node('section', class_='reader-data-section', aria_labelledby='reader-export-title')
    export.append(node('h2', '导出备份', id='reader-export-title'))
    export.append(node('p', '保存阅读位置、书签、笔记、复习清单、练习目标与记录，以及已读和排印设置。', class_='reader-tool-description'))
    export.append(node('p', id='reader-last-export', class_='reader-help'))
    export.append(node('button', '导出备份 JSON', type='button', class_='reader-button reader-button-primary', data_reader_action='export'))
    data.append(export)
    import_section = node('section', class_='reader-data-section', aria_labelledby='reader-import-title')
    import_section.append(node('h2', '导入备份', id='reader-import-title'))
    import_section.append(node('p', '选择备份文件后，先预览内容再合并。相同记录会保留较新的内容。', class_='reader-tool-description'))
    file_field = node('div', class_='reader-import-field')
    file_field.append(node('label', '选择备份文件', for_='reader-import-file'))
    file_field.append(node('input', id='reader-import-file', type='file', accept='.json,application/json'))
    import_section.append(file_field)
    preview = node('section', id='reader-import-preview', class_='reader-import-preview', hidden='hidden', aria_label='导入预览')
    preview.append(node('p', id='reader-import-summary'))
    actions = node('div', class_='reader-panel-actions')
    actions.append(node('button', '确认合并', type='button', class_='reader-button reader-button-primary', data_reader_action='confirm-import'))
    actions.append(node('button', '取消', type='button', class_='reader-button', data_reader_action='cancel-import'))
    preview.append(actions)
    import_section.append(preview)
    data.append(import_section)
    clear = node('section', class_='reader-data-section reader-data-clear', aria_labelledby='reader-clear-title')
    clear.append(node('h2', '清理记录', id='reader-clear-title'))
    clear.append(node('p', '按需清理当前浏览器中的记录。操作前可以先导出一份备份。', class_='reader-help'))
    actions = node('div', class_='reader-panel-actions')
    actions.append(node('button', '清除阅读进度', type='button', class_='reader-button reader-button-danger', data_reader_action='clear-progress'))
    actions.append(node('button', '清空书签', type='button', class_='reader-button reader-button-danger', data_reader_action='clear-bookmarks'))
    actions.append(node('button', '清空划线与笔记', type='button', class_='reader-button reader-button-danger', data_reader_action='clear-annotations'))
    actions.append(node('button', '清空复习清单', type='button', class_='reader-button reader-button-danger', data_reader_action='clear-reviews'))
    actions.append(node('button', '清空练习记录', type='button', class_='reader-button reader-button-danger', data_reader_action='clear-practices'))
    clear.append(actions)
    confirm = node('section', id='reader-data-confirm', class_='reader-data-confirm', hidden='hidden', aria_label='确认清除')
    confirm.append(node('p', id='reader-data-confirm-text'))
    actions = node('div', class_='reader-panel-actions')
    actions.append(node('button', '确认清除', type='button', class_='reader-button reader-button-danger', data_reader_action='confirm-clear'))
    actions.append(node('button', '取消', type='button', class_='reader-button', data_reader_action='cancel-clear'))
    confirm.append(actions)
    clear.append(confirm)
    data.append(clear)
    return data


def make_personal_page(current_id, chapters):
    """Single source for standalone personal pages; their controls live in main."""
    pages = {
        'bookmarks': ('我的书签', '收藏过的小节，都在这里。随时找到它，接着读。'),
        'data': ('备份与恢复', '把阅读记录保存下来，也带到下一台设备。'),
        'notes': ('我的笔记', '留住打动你的句子，写下自己的理解。'),
        'search': ('正文搜索', '从本书已收录的正文中，找到想再读的内容。'),
        'review': ('我的学习', '先回想，再看参考。把读过的内容慢慢变成自己的理解。'),
        'practice': ('我的学习', '给自己定一个小目标，把实际做过的练习记下来。'),
    }
    title, description = pages[current_id]
    page = node('html', lang='zh-CN')
    head = node('head')
    head.append(node('meta', charset='UTF-8'))
    head.append(node('meta', name='viewport', content='width=device-width, initial-scale=1'))
    head.append(node('meta', name='description', content=description))
    head.append(node('title', title + ' · ' + CONFIG['title']))
    page.append(head)
    body = node('body', class_='reader-personal-page')
    main = node('main', class_='main site-main')
    article = node('article', class_='reader-library reader-' + current_id + '-library', aria_labelledby='personal-page-title')
    header = node('header', class_='reader-library-header')
    topline = node('div', class_='reader-library-topline')
    topline.append(node('a', '返回全书目录', id='reader-personal-back', class_='reader-library-back', href='./index.html'))
    topline.append(node('span', CONFIG['title'], class_='reader-library-book-label'))
    header.append(topline)
    heading = node('div', class_='reader-library-heading')
    heading.append(node('h1', title, id='personal-page-title'))
    heading.append(node('p', description, class_='reader-library-description'))
    header.append(heading)
    article.append(header)
    groups = {
        'notes': [('notes', 'notes.html', '划线与笔记'), ('bookmarks', 'bookmarks.html', '书签')],
        'bookmarks': [('notes', 'notes.html', '划线与笔记'), ('bookmarks', 'bookmarks.html', '书签')],
        'review': [('review', 'review.html', '复习'), ('practice', 'practice.html', '练习')],
        'practice': [('review', 'review.html', '复习'), ('practice', 'practice.html', '练习')],
        'data': [('offline', CONFIG['shelfHref'].removesuffix('index.html') + 'offline.html', '离线阅读'), ('data', 'reading-data.html', '备份与恢复')],
    }
    if current_id in groups:
        tabs = node('nav', class_='reader-page-tabs', aria_label='页内导航')
        for tab_id, filename, label in groups[current_id]:
            link = node('a', label, href=filename, data_reader_page=tab_id)
            if tab_id == current_id:
                link.set('aria-current', 'page')
            tabs.append(link)
        article.append(tabs)
    article.append(node('div', id='reader-page-status', class_='reader-notice', role='status', aria_live='polite', hidden='hidden'))
    if current_id == 'bookmarks':
        article.append(make_bookmark_content())
    elif current_id == 'data':
        article.append(make_data_content())
    elif current_id == 'notes':
        article.append(node('section', id='reader-notes-root', aria_label='划线与笔记管理'))
    elif current_id == 'review':
        article.append(node('section', id='reader-review-root', aria_label='复习清单管理'))
    elif current_id == 'practice':
        article.append(node('section', id='reader-practice-root', aria_label='练习目标与记录'))
    else:
        from reader_search import make_search_content
        article.append(make_search_content(node, chapters))
    noscript = node('noscript')
    notice = node('div', class_='reader-empty reader-noscript')
    notice.append(node('p', '请开启 JavaScript，以读取和管理当前浏览器中的书签与阅读记录。'))
    notice.append(node('a', '返回全书目录', href='./index.html'))
    noscript.append(notice)
    article.append(noscript)
    main.append(article)
    body.append(main)
    page.append(body)
    return page


def decorate_index(page, chapters):
    """Build the book entry from real catalogue data, including future books."""
    main = page.find('body').xpath(f'./main[{has_class("main")}]')[0]
    main.set('class', 'main site-main')
    container = main.xpath(f'./*[{has_class("index-reader")}]')[0]
    # The chapter cards and unpublished groups remain the catalogue source.
    for old in container.xpath('./header'):
        container.remove(old)
    header = node('header', class_='book-overview', id='chapter-start')
    back = node('a', '返回书架', href=CONFIG['shelfHref'], class_='reader-library-back book-overview-back')
    header.append(back)
    image = cover_data(CONFIG)
    if image:
        header.append(node('img', src=image, alt=CONFIG['title'] + '封面', class_='book-overview-cover', width='146', height='218'))
    else:
        placeholder = node('div', class_='book-overview-cover book-cover-placeholder', aria_hidden='true')
        placeholder.append(node('span', CONFIG['title']))
        header.append(placeholder)
    copy = node('div', class_='book-overview-copy')
    copy.append(node('p', '我的书架 / 书籍详情', class_='book-overview-eyebrow'))
    copy.append(node('h1', CONFIG['title'], id='book-title'))
    copy.append(node('p', CONFIG['author'], class_='book-overview-author'))
    copy.append(node('p', CONFIG.get('previewText', ''), class_='book-overview-description'))
    chapter_count = sum(chapter['kind'] == 'chapter' for chapter in chapters)
    pending_count = len(container.xpath(f'.//*[{has_class("pending-chapter")}]'))
    published = f'已收录 {chapter_count} 章' if chapter_count else '已收录'
    other = len(chapters) - chapter_count
    if other:
        published += (f'，另有 {other} 篇' if chapter_count else f' {other} 篇')
    if pending_count:
        published += ' · 持续更新中'
    copy.append(node('p', published, class_='book-overview-published'))
    header.append(copy)
    resume = node('section', class_='reader-resume-card', aria_labelledby='reader-resume-title')
    resume_copy = node('div', class_='reader-resume-copy')
    resume_copy.append(node('p', '开始阅读', id='reader-resume-kicker', class_='reader-resume-kicker'))
    resume_copy.append(node('h2', '从' + chapters[0]['label'] + '开始', id='reader-resume-title'))
    resume_copy.append(node('p', id='reader-resume-detail', class_='reader-resume-detail', hidden='hidden'))
    resume.append(resume_copy)
    resume_bottom = node('div', class_='reader-resume-bottom')
    progress = node('div', class_='reader-home-progress-wrap')
    progress.append(node('progress', id='reader-home-progress', max='100', value='0', aria_label='上次阅读位置', hidden='hidden'))
    progress.append(node('span', id='reader-home-progress-text', hidden='hidden'))
    resume_bottom.append(progress)
    resume_bottom.append(node('a', '开始阅读 →', id='reader-start-reading', class_='start-reading', href=chapters[0]['href']))
    resume.append(resume_bottom)
    header.append(resume)
    tools = node('nav', class_='book-overview-tools', aria_label='本书工具')
    for page_id, filename, label in [('notes', 'notes.html', '笔记与划线'), ('review', 'review.html', '复习与练习'), ('search', 'search.html', '搜索正文')]:
        tools.append(node('a', label, href='./' + filename, data_reader_page=page_id))
    header.append(tools)
    container.insert(0, header)
    # Generated catalogues may omit status badges; add them without changing links.
    for card in container.xpath(f'.//*[{has_class("chapter-card")}]'):
        if not card.xpath('.//*[@data-chapter-state]'):
            chapter_id = 'preface' if card.get('id') == 'author-preface' else card.get('id')
            card.append(node('span', class_='chapter-read-state', data_chapter_state=chapter_id, hidden='hidden'))


def make_reader_feedback(current_id, chapters):
    """Shared notices and chapter actions remain outside translated articles."""
    hint = node('div', id='reader-return-hint', class_='reader-return-hint', hidden='hidden')
    hint.append(node('span', id='reader-return-text'))
    hint.append(node('button', '回到上次位置', type='button', class_='reader-button', data_reader_action='resume-here'))
    hint.append(node('button', '关闭', type='button', class_='reader-button', data_reader_action='dismiss-resume', aria_label='关闭上次阅读位置提示'))
    toast = node('div', id='reader-toast', class_='reader-toast', role='status', aria_live='polite', hidden='hidden')
    nodes = [hint, toast]
    if current_id in {chapter['id'] for chapter in chapters}:
        end = node('section', id='reader-end-actions', class_='reader-end-actions', aria_label='本章阅读记录')
        end.append(node('p', '读完这一篇了吗？可手动记录你的阅读状态。', id='reader-read-state-label'))
        end.append(node('button', '标记本篇已读', type='button', class_='reader-button reader-button-primary', data_reader_action='toggle-read', aria_pressed='false'))
        end.append(node('button', '收藏当前小节', type='button', class_='reader-button', data_reader_action='add-bookmark'))
        nodes.append(end)
        current_index = next(i for i, chapter in enumerate(chapters) if chapter['id'] == current_id)
        footer = node('footer', id='reader-bottom-bar', class_='reader-bottom-bar', aria_label='阅读进度与翻篇')
        if current_index:
            footer.append(node('a', '← 上一篇', href=chapters[current_index - 1]['href'], class_='reader-bottom-previous'))
        else:
            footer.append(node('a', '全书目录', href='./index.html', class_='reader-bottom-previous'))
        progress = node('div', class_='reader-bottom-progress')
        label = node('div', class_='reader-progress-label')
        label.append(node('span', chapters[current_index]['label']))
        label.append(node('output', '0%', id='reader-progress-value', for_='reader-progress'))
        progress.append(label)
        progress.append(node('progress', id='reader-progress', max='100', value='0', aria_label='本篇阅读进度'))
        footer.append(progress)
        if current_index + 1 < len(chapters):
            footer.append(node('a', '下一篇 →', href=chapters[current_index + 1]['href'], class_='reader-bottom-next'))
        else:
            footer.append(node('a', '返回书架 →', href=CONFIG['shelfHref'], class_='reader-bottom-next'))
        nodes.append(footer)
    return nodes


def install(page, current_id, chapters, css, script):
    body = page.find('body')
    main = body.xpath(f'./main[{has_class("main")}]')[0]
    # Keep article, illustrations, notes and previous/next navigation unchanged.
    before_main = etree.tostring(main, method='html')
    for old in list(body):
        if (old.tag == 'aside' or old.tag == 'script'
                or old.get('id') in {'book-nav-backdrop', 'menu-overlay', 'reader-tools-dialog', 'reader-return-hint', 'reader-toast', 'reader-end-actions', 'reader-bottom-bar'}
                or any(cls in old.get('class', '').split() for cls in ['mobile-bar', 'reader-topbar', 'site-mobile-head', 'site-mobile-nav'])):
            body.remove(old)
    is_chapter = current_id in {chapter['id'] for chapter in chapters}
    classes = [c for c in body.get('class', '').split() if c not in {'reader-shell', 'nav-open', 'nav-collapsed', 'menu-open', 'nav-searching', 'reader-settings-open', 'reader-chapter-page', 'site-shell', 'reader-book-page'}]
    body.set('class', ' '.join(classes + ['reader-shell'] + (['reader-chapter-page'] if is_chapter else ['site-shell', 'reader-book-page'])))
    body.set('data-reader-current', current_id)
    body.set('data-reader-navigation-version', '7')
    body.set('data-reader-book-id', CONFIG['id'])
    position = list(body).index(main)
    topbar, navigation, backdrop = make_navigation(chapters, current_id)
    shell = [topbar, make_reader_settings(), navigation, backdrop]
    if not is_chapter:
        for element in [topbar, navigation, backdrop]:
            element.set('hidden', 'hidden')
        active = 'notes' if current_id in {'notes', 'bookmarks'} else ('learn' if current_id in {'review', 'practice'} else ('data' if current_id == 'data' else 'shelf'))
        book = {**CONFIG, 'directory': str(BOOK.relative_to(ROOT))}
        shell = html.fragments_fromstring(shell_navigation(CONFIG['shelfHref'].removesuffix('index.html'), active, book)) + shell
    for offset, element in enumerate(shell):
        body.insert(position + offset, element)
    for element in make_reader_feedback(current_id, chapters):
        body.append(element)
    head = page.find('head')
    for previous in head.xpath('./style[@id="reader-navigation-style"] | ./style[@id="site-ui-style"] | ./script[@id="reader-theme-script"] | ./script[@id="reader-config"] | ./script[@id="site-icon-license"]'):
        head.remove(previous)
    theme_script, separator, main_script = script.partition('/* reader-theme-init:end */')
    if not separator:
        raise ValueError('Missing early theme boundary in reader-navigation.js')
    config = {'bookId': CONFIG['id'], 'title': CONFIG['title'], 'author': CONFIG['author']}
    head.insert(2, node('script', json.dumps(config, ensure_ascii=False).replace('<', '\\u003c'), id='reader-config', type='application/json'))
    head.insert(3, node('script', '\n' + theme_script.strip() + '\n', id='reader-theme-script'))
    head.append(node('style', '\n' + css.rstrip() + '\n', id='reader-navigation-style'))
    head.append(html.fragment_fromstring(icon_notice()))
    if not is_chapter:
        head.append(node('style', '\n' + site_css().strip() + '\n', id='site-ui-style'))
    if current_id == 'search':
        from reader_search import build_search_index
        body.append(node('script', json.dumps(build_search_index(chapters), ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c'), id='reader-search-index', type='application/json'))
    body.append(node('script', '\n' + (SHARED / 'reader-study-store.js').read_text(encoding='utf-8').strip() + '\n', id='reader-study-store-script'))
    body.append(node('script', '\n' + (SHARED / 'reader-store.js').read_text(encoding='utf-8').strip() + '\n', id='reader-store-script'))
    body.append(node('script', '\n' + main_script.strip() + '\n', id='reader-navigation-script'))
    for name in ['notes', 'search', 'review', 'practice']:
        source = SHARED / f'reader-{name}.js'
        if not source.is_file():
            raise ValueError(f'Missing shared reader module: {source.name}')
        body.append(node('script', '\n' + source.read_text(encoding='utf-8').strip() + '\n', id=f'reader-{name}-script'))
    if not is_chapter:
        body.append(node('script', '\n' + site_script().strip() + '\n', id='site-ui-script'))
    offline_client = ROOT / 'shared/offline/offline-client.js'
    if offline_client.is_file():
        offline_config = {'root': CONFIG['shelfHref'].removesuffix('index.html'), 'bookId': CONFIG['id']}
        body.append(node('script', json.dumps(offline_config, ensure_ascii=False).replace('<', '\\u003c'), type='application/json', id='offline-config'))
        body.append(node('script', '\n' + offline_client.read_text(encoding='utf-8').strip() + '\n', id='offline-client-script'))
    assert etree.tostring(main, method='html') == before_main, 'Article changed during navigation rebuild'
    return '<!DOCTYPE html>\n' + etree.tostring(page, encoding='unicode', method='html') + '\n'


def configure_book(directory):
    global BOOK, CONFIG
    requested = Path(directory)
    BOOK = (requested if requested.is_absolute() else ROOT / requested).resolve()
    if not BOOK.is_relative_to(ROOT) or BOOK == ROOT:
        raise ValueError('Book directory must be inside this repository')
    CONFIG = json.loads((BOOK / 'book.json').read_text(encoding='utf-8'))
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,79}', CONFIG.get('id', '')):
        raise ValueError('Book id must be a stable lowercase slug')
    if not all(isinstance(CONFIG.get(key), str) and CONFIG[key].strip() for key in ['title', 'author']):
        raise ValueError('Book title and author are required')
    CONFIG['shelfHref'] = '../' * len(BOOK.relative_to(ROOT).parts) + 'index.html'
    return CONFIG


def build_book(directory):
    configure_book(directory)
    index, chapters = read_catalogue()
    decorate_index(index, chapters)
    css = '\n'.join((SHARED / f'reader-{name}.css').read_text(encoding='utf-8') for name in ['navigation', 'notes', 'search', 'review', 'practice'])
    script = (SHARED / 'reader-navigation.js').read_text(encoding='utf-8')
    outputs = [(BOOK / 'index.html', install(index, 'index', chapters, css, script))]
    for chapter in chapters:
        outputs.append((BOOK / chapter['filename'], install(chapter['page'], chapter['id'], chapters, css, script)))
    for current_id, filename in [('bookmarks', 'bookmarks.html'), ('data', 'reading-data.html'), ('notes', 'notes.html'), ('search', 'search.html'), ('review', 'review.html'), ('practice', 'practice.html')]:
        outputs.append((BOOK / filename, install(make_personal_page(current_id, chapters), current_id, chapters, css, script)))
    for path, content in outputs:
        path.write_text(content, encoding='utf-8')
        print(f'{path.relative_to(ROOT)}: reader updated')
    return len(outputs)


def main():
    parser = argparse.ArgumentParser(description='Build offline, self-contained book readers from shared source')
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--book', help='Book directory relative to repository root')
    group.add_argument('--all', action='store_true', help='Rebuild all ready books in books.json (default)')
    args = parser.parse_args()
    if args.book:
        build_book(args.book)
    else:
        registry = json.loads((ROOT / 'books.json').read_text(encoding='utf-8'))
        for book in registry['books']:
            if book.get('status') == 'ready':
                config = configure_book(book['directory'])
                if config['id'] != book['id']:
                    raise ValueError('Registry and book.json use different book ids')
                build_book(book['directory'])


if __name__ == '__main__':
    main()
