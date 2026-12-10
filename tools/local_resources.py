"""Read local HTML/CSS dependencies without making network requests.

The published site deliberately uses classic scripts and relative asset paths.
These helpers are shared by validation and standalone export, independently of
the offline manifest builder.
"""
from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit

from lxml import html

URL_START = re.compile(r'url\s*\(', re.I)
URL_OPEN = re.compile(r'url\s*\(\s*', re.I)
IMPORT_START = re.compile(r'@import\b\s*', re.I)


@dataclass(frozen=True)
class CSSReference:
    start: int
    end: int
    url: str
    imported: bool = False
    condition: str = ''


def _string_end(text: str, start: int) -> int:
    quote = text[start]
    cursor = start + 1
    while cursor < len(text):
        if text[cursor] == '\\':
            cursor += 2
        elif text[cursor] == quote:
            return cursor + 1
        else:
            cursor += 1
    raise ValueError('Unterminated CSS string')


def _css_unescape(value: str) -> str:
    def replace(match: re.Match) -> str:
        token = match.group(1)
        if token[0] in '0123456789abcdefABCDEF':
            codepoint = int(token.rstrip(), 16)
            return chr(codepoint) if 0 < codepoint <= 0x10ffff else '\ufffd'
        return '' if token in {'\n', '\r', '\r\n', '\f'} else token
    return re.sub(r'\\([0-9a-fA-F]{1,6}\s?|\r\n|[\s\S])', replace, value)


def _url_function(text: str, start: int) -> tuple[str, int]:
    opening = URL_OPEN.match(text, start)
    if not opening:
        raise ValueError('Invalid CSS URL')
    cursor = opening.end()
    if cursor >= len(text):
        raise ValueError('Unterminated CSS URL')
    if text[cursor] in {'"', "'"}:
        end = _string_end(text, cursor)
        value = text[cursor + 1:end - 1]
        cursor = end
        while cursor < len(text) and text[cursor].isspace():
            cursor += 1
        if cursor >= len(text) or text[cursor] != ')':
            raise ValueError('Invalid CSS URL ending')
        return _css_unescape(value), cursor + 1
    beginning = cursor
    while cursor < len(text):
        if text[cursor] == '\\':
            cursor += 2
        elif text[cursor] == ')':
            return _css_unescape(text[beginning:cursor].strip()), cursor + 1
        else:
            cursor += 1
    raise ValueError('Unterminated CSS URL')


def css_references(text: str) -> list[CSSReference]:
    """Locate actual URL/import tokens, excluding comments and quoted prose."""
    found = []
    cursor = 0
    while cursor < len(text):
        if text.startswith('/*', cursor):
            end = text.find('*/', cursor + 2)
            if end < 0:
                raise ValueError('Unterminated CSS comment')
            cursor = end + 2
            continue
        if text[cursor] in {'"', "'"}:
            cursor = _string_end(text, cursor)
            continue
        imported = IMPORT_START.match(text, cursor)
        if imported:
            start = cursor
            cursor = imported.end()
            if cursor < len(text) and text[cursor] in {'"', "'"}:
                end = _string_end(text, cursor)
                url = _css_unescape(text[cursor + 1:end - 1])
                cursor = end
            else:
                url, cursor = _url_function(text, cursor)
            condition_start = cursor
            level = 0
            while cursor < len(text):
                if text[cursor] in {'"', "'"}:
                    cursor = _string_end(text, cursor)
                    continue
                if text[cursor] == '(':
                    level += 1
                elif text[cursor] == ')':
                    level -= 1
                elif text[cursor] == ';' and level == 0:
                    break
                cursor += 1
            condition = text[condition_start:cursor].strip()
            if cursor < len(text):
                cursor += 1
            found.append(CSSReference(start, cursor, url, True, condition))
            continue
        if (cursor == 0 or not (text[cursor - 1].isalnum() or text[cursor - 1] in {'_', '-'})) and URL_START.match(text, cursor):
            url, end = _url_function(text, cursor)
            found.append(CSSReference(cursor, end, url))
            cursor = end
            continue
        cursor += 1
    return found


def local_resource(owner: Path, source: str, root: Path) -> Path | None:
    """Resolve a resource inside root. Data URLs and local fragments need no file."""
    source = source.strip()
    parsed = urlsplit(source)
    if parsed.scheme.lower() == 'data' or (not parsed.path and not parsed.scheme and not parsed.netloc and parsed.fragment):
        return None
    if parsed.scheme or parsed.netloc or parsed.path.startswith('/') or '\\' in source:
        raise ValueError(f'Asset must use a relative local path: {source[:160]}')
    if not parsed.path:
        raise ValueError(f'Empty local asset path in {owner.name}')
    target = (owner.parent / unquote(parsed.path)).resolve()
    if not target.is_relative_to(root.resolve()) or not target.is_file():
        raise ValueError(f'Missing asset or path outside the repository in {owner.name}: {source[:160]}')
    return target


def srcset_candidates(value: str) -> list[tuple[str, str]]:
    """Parse the ordinary URL/descriptor form, retaining commas inside data URLs."""
    result = []
    cursor = 0
    while cursor < len(value):
        while cursor < len(value) and (value[cursor].isspace() or value[cursor] == ','):
            cursor += 1
        start = cursor
        while cursor < len(value) and not value[cursor].isspace():
            cursor += 1
        url = value[start:cursor]
        if not url:
            break
        if url.endswith(','):
            result.append((url.rstrip(','), ''))
            continue
        start = cursor
        while cursor < len(value) and value[cursor] != ',':
            cursor += 1
        descriptor = value[start:cursor].strip()
        if descriptor and not re.fullmatch(r'(?:\d+w|(?:\d+(?:\.\d+)?|\.\d+)x)', descriptor):
            raise ValueError(f'Unsupported srcset descriptor: {descriptor}')
        result.append((url, descriptor))
    return result


def html_resource_urls(document) -> list[str]:
    refs = list(document.xpath('//@src | //@poster | //object/@data'))
    for element in document.xpath('//link[@href]'):
        if set(element.get('rel', '').lower().split()) & {'stylesheet', 'icon', 'manifest', 'preload', 'modulepreload'}:
            refs.append(element.get('href'))
    for value in document.xpath('//@srcset'):
        refs.extend(url for url, _ in srcset_candidates(value))
    for value in document.xpath('//style/text() | //@style'):
        refs.extend(reference.url for reference in css_references(value))
    for element in document.xpath('//*[local-name()="image" or local-name()="use"]'):
        value = element.get('href') or element.get('{http://www.w3.org/1999/xlink}href') or element.get('xlink:href')
        if value:
            refs.append(value)
    return refs


def resource_closure(pages: list[Path], root: Path) -> set[Path]:
    """Discover locally loaded files independently of the generated manifest."""
    pending = [path.resolve() for path in pages]
    found = set()
    while pending:
        path = pending.pop()
        if path in found:
            continue
        if not path.is_relative_to(root.resolve()) or not path.is_file():
            raise ValueError(f'Invalid dependency: {path}')
        found.add(path)
        if path.suffix.lower() == '.html':
            document = html.parse(str(path)).getroot()
            if document.xpath('//base[@href]'):
                raise ValueError(f'Base URL would change relative resource resolution: {path.name}')
            refs = html_resource_urls(document)
        elif path.suffix.lower() == '.css':
            refs = [item.url for item in css_references(path.read_text(encoding='utf-8-sig'))]
        else:
            refs = []
        for source in refs:
            target = local_resource(path, source, root)
            if target is not None:
                pending.append(target)
    return found
