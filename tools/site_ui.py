"""Shared, embedded presentation for the shelf and personal reading pages."""
from __future__ import annotations

import base64
import html
import json
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent


def e(value: object) -> str:
    return html.escape(str(value), quote=True)


def icon(name: str, size: int = 20) -> str:
    icons = json.loads((ROOT / 'shared/ui/icons.json').read_text(encoding='utf-8'))
    nodes = icons.get(name, icons['book-open'])
    content = ''.join('<' + tag + ' ' + ' '.join(f'{key}="{e(value)}"' for key, value in attrs.items()) + f'></{tag}>' for tag, attrs in nodes)
    return f'<svg width="{int(size)}" height="{int(size)}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">{content}</svg>'


def cover_data(book: dict) -> str:
    """Optional convention-based source asset; no per-book logic in the builder."""
    book_id = book.get('id', '')
    if not isinstance(book_id, str) or '/' in book_id or '\\' in book_id:
        return ''
    for suffix, mime in [('.jpg', 'image/jpeg'), ('.png', 'image/png'), ('.webp', 'image/webp')]:
        path = ROOT / 'shared/covers' / (book_id + suffix)
        if path.is_file():
            return 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode()
    return ''


def site_css() -> str:
    return (ROOT / 'shared/ui/site.css').read_text(encoding='utf-8')


def site_script() -> str:
    return (ROOT / 'shared/ui/site.js').read_text(encoding='utf-8')


def icon_notice() -> str:
    """Keep third-party notices with every independently distributable page."""
    notice = (ROOT / 'shared/ui/NOTICE.md').read_text(encoding='utf-8')
    return '<script id="site-icon-license" type="text/plain">\n' + notice.replace('</script', '<\\/script') + '\n</script>'


def shell_navigation(prefix: str = './', active: str = 'shelf', book: dict | None = None) -> str:
    nav = [('shelf', 'index.html', 'library', '书架'), ('notes', 'notes.html', 'notebook-pen', '笔记'), ('learn', 'learn.html', 'graduation-cap', '学习')]
    brand = f'<a class="site-brand" href="{e(prefix)}index.html" aria-label="返回我的书架"><span class="site-brand-mark">{icon("book-open", 23)}</span><span><strong>我的书架</strong><small>READING SPACE</small></span></a>'
    links = ''
    mobile_links = ''
    for key, filename, symbol, label in nav:
        current = ' aria-current="page"' if active == key else ''
        selected = 'active' if active == key else ''
        count = '<span class="site-nav-count" data-site-due hidden></span>' if key == 'learn' else ''
        links += f'<a class="site-nav-link {selected}" href="{e(prefix + filename)}"{current}>{icon(symbol,19)}<span>{label}</span>{count}</a>'
        mobile_links += f'<a class="{selected}" href="{e(prefix + filename)}"{current}>{icon(symbol,21)}<span>{label}</span></a>'
    recent = ''
    if book:
        directory = book.get('directory', book.get('id', ''))
        recent = f'<div class="site-sidebar-label">当前书籍</div><a class="site-current-book" href="{e(prefix + quote(directory) + "/index.html")}">{icon("book-open", 17)}<span>{e(book.get("title", "全书目录"))}</span></a>'
    else:
        recent = '<div class="site-recent-block" data-site-recent hidden><div class="site-sidebar-label">最近阅读</div><a class="site-current-book" data-site-recent-link><span data-site-recent-title></span></a></div>'
    data_current = ' aria-current="page"' if active == 'data' else ''
    return f'''<aside class="site-sidebar" aria-label="全站导航">{brand}<nav class="site-nav">{links}</nav>{recent}<div class="site-sidebar-bottom"><a class="site-nav-link {"active" if active == "data" else ""}" href="{e(prefix)}offline.html"{data_current}>{icon("cloud-download",18)}<span>数据与离线</span></a><div class="site-profile"><span class="site-avatar">我</span><div><span>个人阅读空间</span><small>阅读 · 思考 · 实践</small></div></div></div></aside><header class="site-mobile-head">{brand}<a class="site-icon-button" href="{e(prefix)}offline.html"{data_current} aria-label="数据与离线">{icon("settings-2",20)}</a></header><nav class="site-mobile-nav" aria-label="全站导航">{mobile_links}</nav>'''
