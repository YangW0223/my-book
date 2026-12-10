"""Build the offline search page and index without changing translated HTML.

The Python and JS text walkers intentionally use the same block-owner rules.
Only .chapter-body text is indexed; navigation and personal data are excluded.
"""
from __future__ import annotations

import re
from lxml import etree

BLOCK_TAGS = frozenset({
    'p', 'li', 'td', 'th', 'figcaption', 'blockquote', 'pre', 'dt', 'dd',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
})
SKIP_TAGS = frozenset({'script', 'style', 'noscript', 'template'})


def _blocks(page, section_ids):
    bodies = page.xpath("//*[contains(concat(' ', normalize-space(@class), ' '), ' chapter-body ')]")
    if not bodies:
        return []
    body = bodies[0]
    runs = []
    section = 'chapter-start'

    def add(text, owner):
        if not text:
            return
        if runs and runs[-1]['owner'] is owner and runs[-1]['sectionId'] == section:
            runs[-1]['parts'].append(text)
        else:
            runs.append({'owner': owner, 'sectionId': section, 'parts': [text]})

    def visit(element, owner):
        nonlocal section
        if not isinstance(element.tag, str) or element.tag in SKIP_TAGS:
            return
        if element.get('id') in section_ids and element.tag in {'h2', 'h3'}:
            section = element.get('id')
        if element.tag in BLOCK_TAGS:
            owner = element
        add(element.text, owner)
        for child in element:
            visit(child, owner)
            add(child.tail, owner)

    visit(body, body)
    result = []
    for run in runs:
        text = re.sub(r'\s+', ' ', ''.join(run['parts'])).strip()
        if text:
            result.append({'sectionId': run['sectionId'], 'text': text, 'blockIndex': len(result)})
    return result


def build_search_index(chapters):
    """Return small JSON data to embed only in search.html, never every chapter."""
    blocks = []
    for chapter in chapters:
        section_ids = {item['id'] for item in chapter['sections']}
        for item in _blocks(chapter['page'], section_ids):
            blocks.append({'chapterId': chapter['id'], **item})
    return {'version': 1, 'blocks': blocks}


def make_search_content(node, chapters):
    content = node('section', id='reader-search-page', class_='reader-search-page', aria_label='搜索正文')
    form = node('form', id='reader-search-form', class_='reader-fulltext-form', role='search', aria_label='正文搜索')
    form.append(node('label', '想找哪一句话？', for_='reader-fulltext-query', class_='reader-fulltext-label'))
    row = node('div', class_='reader-fulltext-input-row')
    row.append(node('input', id='reader-fulltext-query', type='search', name='q', placeholder='输入正文中的词句', autocomplete='off', maxlength='200', aria_controls='reader-search-results', aria_describedby='reader-fulltext-help'))
    row.append(node('button', '搜索', type='submit', class_='reader-button reader-button-primary'))
    form.append(row)
    controls = node('div', class_='reader-fulltext-controls')
    controls.append(node('label', '搜索范围', for_='reader-fulltext-scope'))
    scope = node('select', id='reader-fulltext-scope', name='scope', aria_controls='reader-search-results')
    scope.append(node('option', '全书正文', value='all'))
    for chapter in chapters:
        scope.append(node('option', chapter['label'] + ' · ' + chapter['title'], value=chapter['id']))
    controls.append(scope)
    controls.append(node('button', '清除', type='button', id='reader-fulltext-clear', class_='reader-button', hidden='hidden'))
    form.append(controls)
    form.append(node('p', '检索已收录篇章的正文、对话、表格文字和注释。图片内文字不参与搜索。', id='reader-fulltext-help', class_='reader-help'))
    content.append(form)
    content.append(node('p', '输入关键词，找到书中的原话。', id='reader-search-status', class_='reader-search-status', role='status', aria_live='polite', aria_atomic='true'))
    empty = node('div', id='reader-search-empty', class_='reader-empty reader-search-intro')
    empty.append(node('h2', '从一句话，回到上下文'))
    empty.append(node('p', '搜索结果会显示所属章节和附近文字，点击即可回到原文。'))
    content.append(empty)
    content.append(node('ol', id='reader-search-results', class_='reader-search-results'))
    content.append(node('button', '显示更多结果', type='button', id='reader-search-more', class_='reader-button reader-search-more', hidden='hidden'))
    return content
