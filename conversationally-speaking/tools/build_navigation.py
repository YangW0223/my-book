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
    if current:
        bookmark = node('button', type='button', class_='reader-quick-bookmark', data_reader_action='toggle-bookmark', aria_pressed='false', aria_label='收藏当前小节', title='收藏当前小节')
        bookmark.append(icon('bookmark'))
        bookmark.append(node('span', '收藏', class_='reader-quick-bookmark-label'))
        topbar.append(bookmark)
    tools_toggle = node('button', type='button', class_='reader-tools-toggle', data_reader_open='settings', aria_label='打开阅读工具', aria_haspopup='dialog', aria_controls='reader-tools-dialog')
    tools_toggle.append(icon('settings'))
    tools_toggle.append(node('span', '阅读工具', class_='reader-tools-label'))
    topbar.append(tools_toggle)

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
        item = node('li', class_='book-chapter', data_chapter_id=chapter['id'], data_chapter_label=chapter['label'], data_chapter_title=chapter['title'], data_chapter_href=chapter['href'])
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
        bookmark = node('button', type='button', class_='reader-quick-bookmark reader-sidebar-bookmark', data_reader_action='toggle-bookmark', aria_pressed='false', aria_label='收藏当前小节')
        bookmark.append(icon('bookmark'))
        bookmark.append(node('span', '收藏当前小节', class_='reader-quick-bookmark-label'))
        footer.append(bookmark)
    shortcuts = node('div', class_='reader-local-shortcuts')
    for name, label in [('bookmarks', '我的书签'), ('settings', '阅读设置')]:
        shortcuts.append(node('button', label, type='button', data_reader_open=name, aria_haspopup='dialog', aria_controls='reader-tools-dialog'))
    footer.append(shortcuts)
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


def make_reader_tools(current_id):
    """Personal controls stay outside main so the translated book is immutable."""
    dialog = node('dialog', id='reader-tools-dialog', class_='reader-tools-dialog', aria_labelledby='reader-tools-title')
    header = node('header', class_='reader-dialog-header')
    header.append(node('h2', '阅读工具', id='reader-tools-title'))
    close = node('button', type='button', class_='nav-icon-button', data_reader_close='true', aria_label='关闭阅读工具')
    close.append(icon('close'))
    header.append(close)
    dialog.append(header)
    tabs = node('div', class_='reader-tool-tabs', role='tablist', aria_label='阅读工具分类')
    for name, label in [('settings', '阅读设置'), ('bookmarks', '我的书签'), ('data', '备份与恢复')]:
        tabs.append(node('button', label, id='reader-tab-' + name, type='button', role='tab', data_reader_tab=name, aria_controls='reader-panel-' + name, aria_selected='true' if name == 'settings' else 'false', tabindex='0' if name == 'settings' else '-1'))
    dialog.append(tabs)

    settings = node('section', id='reader-panel-settings', class_='reader-tool-panel', role='tabpanel', aria_labelledby='reader-tab-settings', tabindex='0')
    settings.append(node('p', '按你的习惯调整排印，设置会应用到所有章节。', class_='reader-tool-description'))
    groups = [
        ('theme', '阅读主题', [('light', '白天'), ('paper', '暖纸'), ('dark', '夜间'), ('system', '跟随系统')]),
        ('fontSize', '正文字号', [('default', '默认'), ('18', '18'), ('20', '20'), ('22', '22')]),
        ('lineHeight', '行距', [('compact', '紧凑'), ('default', '标准'), ('relaxed', '宽松')]),
        ('fontFamily', '正文字体', [('serif', '宋体 / 衬线'), ('sans', '黑体 / 无衬线')]),
        ('width', '桌面阅读宽度', [('narrow', '窄'), ('normal', '标准'), ('wide', '宽')]),
    ]
    for key, title, choices in groups:
        field = node('fieldset', class_='reader-setting')
        field.append(node('legend', title))
        group = node('div', class_='reader-choice-group')
        for value, label in choices:
            group.append(node('button', label, type='button', data_reader_preference=key, data_value=value, aria_pressed='false'))
        field.append(group)
        settings.append(field)
    preview = node('div', class_='reader-settings-preview', aria_label='排版预览')
    preview.append(node('span', '排版预览', class_='reader-preview-label'))
    preview.append(node('p', '从一句问候开始，给彼此留一点表达和倾听的时间。', class_='reader-preview-text'))
    settings.append(preview)
    settings.append(node('p', '手机自动保留阅读边距，桌面可调整阅读宽度。', class_='reader-help'))
    settings.append(node('button', '恢复默认排印', type='button', class_='reader-button', data_reader_action='reset-settings'))
    dialog.append(settings)

    bookmarks = node('section', id='reader-panel-bookmarks', class_='reader-tool-panel', role='tabpanel', aria_labelledby='reader-tab-bookmarks', tabindex='0', hidden='hidden')
    context = node('div', class_='reader-bookmark-current', hidden='hidden')
    context.append(node('p', id='reader-bookmark-context'))
    context.append(node('button', '收藏当前小节', type='button', id='reader-add-bookmark', class_='reader-button reader-button-primary', data_reader_action='add-bookmark'))
    bookmarks.append(context)
    sort_row = node('div', class_='reader-panel-actions')
    sort_row.append(node('label', '排序', for_='reader-bookmark-sort'))
    sort_select = node('select', id='reader-bookmark-sort')
    sort_select.append(node('option', '最近添加', value='recent'))
    sort_select.append(node('option', '按章节顺序', value='chapter'))
    sort_row.append(sort_select)
    sort_row.append(node('span', '0 条书签', id='reader-bookmark-count'))
    bookmarks.append(sort_row)
    bookmarks.append(node('p', '还没有书签。阅读时打开这里，收藏想再看的小节。', id='reader-bookmark-empty', class_='reader-empty'))
    bookmarks.append(node('ul', id='reader-bookmark-list', class_='reader-bookmarks'))
    editor = node('form', id='reader-bookmark-editor', class_='reader-bookmark-editor', hidden='hidden')
    editor.append(node('label', '书签名称', for_='reader-bookmark-name'))
    editor.append(node('input', id='reader-bookmark-name', type='text', maxlength='200', required='required', autocomplete='off'))
    actions = node('div', class_='reader-panel-actions')
    actions.append(node('button', '保存名称', type='submit', class_='reader-button reader-button-primary'))
    actions.append(node('button', '取消', type='button', class_='reader-button', data_reader_action='cancel-rename'))
    editor.append(actions)
    bookmarks.append(editor)
    dialog.append(bookmarks)

    data = node('section', id='reader-panel-data', class_='reader-tool-panel', role='tabpanel', aria_labelledby='reader-tab-data', tabindex='0', hidden='hidden')
    data.append(node('p', '备份包含阅读位置、已读状态、书签与排印设置。导入时合并记录，保留较新的内容。', class_='reader-tool-description'))
    data.append(node('p', id='reader-storage-status', class_='reader-storage-status', role='status'))
    data.append(node('p', id='reader-last-export', class_='reader-help'))
    data.append(node('button', '导出备份 JSON', type='button', class_='reader-button reader-button-primary', data_reader_action='export'))
    file_field = node('div', class_='reader-import-field')
    file_field.append(node('label', '选择备份文件', for_='reader-import-file'))
    file_field.append(node('input', id='reader-import-file', type='file', accept='.json,application/json'))
    data.append(file_field)
    preview = node('section', id='reader-import-preview', class_='reader-import-preview', hidden='hidden', aria_label='导入预览')
    preview.append(node('p', id='reader-import-summary'))
    actions = node('div', class_='reader-panel-actions')
    actions.append(node('button', '确认合并', type='button', class_='reader-button reader-button-primary', data_reader_action='confirm-import'))
    actions.append(node('button', '取消', type='button', class_='reader-button', data_reader_action='cancel-import'))
    preview.append(actions)
    data.append(preview)
    data.append(node('p', '记录保存在当前浏览器。清理网站数据或使用无痕模式可能丢失记录；换设备时可手动导入备份。', class_='reader-help'))
    actions = node('div', class_='reader-panel-actions')
    actions.append(node('button', '清除阅读进度', type='button', class_='reader-button reader-button-danger', data_reader_action='clear-progress'))
    actions.append(node('button', '清空书签', type='button', class_='reader-button reader-button-danger', data_reader_action='clear-bookmarks'))
    data.append(actions)
    confirm = node('section', id='reader-data-confirm', class_='reader-data-confirm', hidden='hidden', aria_label='确认清除')
    confirm.append(node('p', id='reader-data-confirm-text'))
    actions = node('div', class_='reader-panel-actions')
    actions.append(node('button', '确认清除', type='button', class_='reader-button reader-button-danger', data_reader_action='confirm-clear'))
    actions.append(node('button', '取消', type='button', class_='reader-button', data_reader_action='cancel-clear'))
    confirm.append(actions)
    data.append(confirm)
    dialog.append(data)
    feedback = node('div', id='reader-dialog-status', class_='reader-notice', role='status', aria_live='polite', hidden='hidden')
    dialog.append(feedback)

    hint = node('div', id='reader-return-hint', class_='reader-return-hint', hidden='hidden')
    hint.append(node('span', id='reader-return-text'))
    hint.append(node('button', '回到上次位置', type='button', class_='reader-button', data_reader_action='resume-here'))
    hint.append(node('button', '关闭', type='button', class_='reader-button', data_reader_action='dismiss-resume', aria_label='关闭上次阅读位置提示'))
    toast = node('div', id='reader-toast', class_='reader-toast', role='status', aria_live='polite', hidden='hidden')
    nodes = [dialog, hint, toast]
    if current_id != 'index':
        end = node('section', id='reader-end-actions', class_='reader-end-actions', aria_label='本章阅读记录')
        end.append(node('p', '读完这一篇了吗？可手动记录你的阅读状态。', id='reader-read-state-label'))
        end.append(node('button', '标记本篇已读', type='button', class_='reader-button reader-button-primary', data_reader_action='toggle-read', aria_pressed='false'))
        end.append(node('button', '收藏当前小节', type='button', class_='reader-button', data_reader_action='add-bookmark'))
        nodes.append(end)
    return nodes


def install(page, current_id, chapters, css, script):
    body = page.find('body')
    main = body.xpath(f'./main[{has_class("main")}]')[0]
    # Keep article, illustrations, notes and previous/next navigation unchanged.
    before_main = etree.tostring(main, method='html')
    for old in list(body):
        if (old.tag == 'aside' or old.tag == 'script'
                or old.get('id') in {'book-nav-backdrop', 'menu-overlay', 'reader-tools-dialog', 'reader-return-hint', 'reader-toast', 'reader-end-actions'}
                or any(cls in old.get('class', '').split() for cls in ['mobile-bar', 'reader-topbar'])):
            body.remove(old)
    classes = [c for c in body.get('class', '').split() if c not in {'reader-shell', 'nav-open', 'nav-collapsed', 'menu-open', 'nav-searching'}]
    body.set('class', ' '.join(classes + ['reader-shell']))
    body.set('data-reader-current', current_id)
    body.set('data-reader-navigation-version', '3')
    position = list(body).index(main)
    for offset, element in enumerate(make_navigation(chapters, current_id)):
        body.insert(position + offset, element)
    for element in make_reader_tools(current_id):
        body.append(element)
    head = page.find('head')
    for previous in head.xpath('./style[@id="reader-navigation-style"] | ./script[@id="reader-theme-script"]'):
        head.remove(previous)
    theme_script, separator, main_script = script.partition('/* reader-theme-init:end */')
    if not separator:
        raise ValueError('Missing early theme boundary in reader-navigation.js')
    head.insert(2, node('script', '\n' + theme_script.strip() + '\n', id='reader-theme-script'))
    head.append(node('style', '\n' + css.rstrip() + '\n', id='reader-navigation-style'))
    body.append(node('script', '\n' + main_script.strip() + '\n', id='reader-navigation-script'))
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
