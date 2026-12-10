#!/usr/bin/env python3
"""Check shared website assets, offline dependencies, links and chapter bodies."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import subprocess
from urllib.parse import unquote, urlsplit

from lxml import etree, html

from build_offline import SHELL_PAGES, cover_styles
from build_site import ROOT, catalogue_for, load_books
from local_resources import local_resource, resource_closure


def require_asset(document, path: Path, tag: str, element_id: str, source: str):
    elements = document.xpath(f'//{tag}[@id="{element_id}"]')
    assert len(elements) == 1, f'Missing or duplicate shared asset {element_id}: {path.relative_to(ROOT)}'
    element = elements[0]
    attr = 'href' if tag == 'link' else 'src'
    value = element.get(attr, '')
    parsed = urlsplit(value)
    assert not parsed.query and not parsed.fragment, f'Asset URL must remain stable: {path.name}: {value}'
    assert local_resource(path, value, ROOT) == ROOT / source, f'Incorrect {element_id} in {path.relative_to(ROOT)}'
    assert not (element.text or '').strip(), f'Public implementation must not be embedded: {element_id}: {path.name}'
    if tag == 'link':
        assert element.get('rel') == 'stylesheet', f'Missing stylesheet relation: {element_id}'
    else:
        assert element.get('type', '').lower() in {'', 'text/javascript'}, f'Shared scripts must be classic scripts: {element_id}'
        assert element.get('async') is None and element.get('defer') is None, f'Script load order changed: {element_id}'
    return element


def require_order(document, element_ids: list[str], path: Path) -> None:
    actual = [node.get('id') for node in document.iter() if node.get('id') in element_ids]
    assert actual == element_ids, f'Incorrect shared asset order in {path.relative_to(ROOT)}: {actual}'


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--baseline', help='Optional git ref used to compare translated chapter main elements')
    args = parser.parse_args()
    books = load_books()
    pages = [ROOT / name for name in SHELL_PAGES]
    book_pages = {}
    for path in pages:
        assert path.is_file(), f'Missing site entry: {path.name}'
    chapters = []
    for book in books:
        if book['status'] != 'ready':
            continue
        directory = ROOT / book['directory']
        book_pages[book['id']] = sorted(directory.glob('*.html'))
        pages.extend(book_pages[book['id']])
        chapters.extend(directory / unquote(urlsplit(chapter['href']).path) for chapter in catalogue_for(book))
        for name in ['index.html', 'bookmarks.html', 'reading-data.html', 'notes.html', 'search.html', 'review.html', 'practice.html']:
            assert (directory / name).is_file(), f'Missing page: {directory / name}'
    cache = {path.resolve(): html.parse(str(path)).getroot() for path in pages}
    dependencies = resource_closure(pages, ROOT)
    link_count = 0
    for path in pages:
        document = cache[path.resolve()]
        ids = document.xpath('//@id')
        assert len(ids) == len(set(ids)), f'Duplicate ids: {path.relative_to(ROOT)}'
        assert document.xpath('//title'), f'Missing title: {path}'
        assert not document.xpath('//meta[translate(@http-equiv,"REFSH","refsh")="refresh"]'), f'Automatic redirect: {path}'
        assert not document.xpath('//base[@href]'), f'Base URL breaks relative resource paths: {path.name}'
        for link in document.xpath('//a[@href]'):
            url = urlsplit(link.get('href'))
            if url.scheme or url.netloc:
                assert url.scheme not in {'javascript'}, f'Unsafe link in {path.name}'
                continue
            assert not url.path.startswith('/'), f'Root-absolute link breaks project Pages/file mode: {path.name}: {url.path}'
            target = (path.parent / unquote(url.path)).resolve() if url.path else path.resolve()
            if target.is_dir():
                target = target / 'index.html'
            assert target.is_relative_to(ROOT) and target.is_file(), f'Broken link in {path.name}: {link.get("href")}'
            if url.fragment and target.suffix == '.html':
                if target not in cache:
                    cache[target] = html.parse(str(target)).getroot()
                assert unquote(url.fragment) in cache[target].xpath('//@id'), f'Broken anchor in {path.name}: {link.get("href")}'
            link_count += 1
        require_asset(document, path, 'script', 'offline-client-script', 'shared/offline/offline-client.js')
        require_order(document, ['offline-config', 'offline-client-script'], path)
        has_site_shell = bool(document.xpath('//body[contains(concat(" ", normalize-space(@class), " "), " site-shell ")]'))
        if path.parent == ROOT:
            assert has_site_shell, f'Missing shared site shell: {path.name}'
        if has_site_shell:
            require_asset(document, path, 'link', 'site-ui-style', 'shared/ui/site.css')
            require_asset(document, path, 'script', 'site-ui-script', 'shared/ui/site.js')
            for class_name in ['site-sidebar', 'site-mobile-head', 'site-mobile-nav']:
                assert len(document.xpath(f'//*[contains(concat(" ", normalize-space(@class), " "), " {class_name} ")]')) == 1, f'Missing or duplicate {class_name}: {path.relative_to(ROOT)}'
            assert len(document.xpath('//main[contains(concat(" ", normalize-space(@class), " "), " site-main ")]')) == 1, f'Missing shared site main: {path.relative_to(ROOT)}'
        if path.parent == ROOT and path.name in {'index.html', 'notes.html', 'learn.html'}:
            for module in ['study-store', 'store']:
                require_asset(document, path, 'script', f'reader-{module}-script', f'shared/reader/reader-{module}.js')
            require_asset(document, path, 'link', 'bookshelf-style', 'shared/shelf/bookshelf.css')
            require_asset(document, path, 'script', 'bookshelf-script', 'shared/shelf/bookshelf.js')
            require_order(document, ['site-ui-style', 'bookshelf-style'], path)
            require_order(document, ['bookshelf-data', 'reader-study-store-script', 'reader-store-script', 'site-ui-script', 'bookshelf-script', 'offline-config', 'offline-client-script'], path)
        if path == ROOT / 'offline.html':
            catalogue = json.loads(document.xpath('//script[@id="offline-catalogue"]')[0].text)
            require_asset(document, path, 'link', 'offline-page-style', 'shared/offline/offline-client.css')
            embedded = document.xpath('//style[@id="offline-cover-style"]')
            assert len(embedded) == 1 and (embedded[0].text or '').strip() == cover_styles(catalogue['books']).strip(), 'Outdated embedded offline cover styles'
            require_order(document, ['site-ui-style', 'offline-page-style', 'site-ui-script', 'offline-config', 'offline-catalogue', 'offline-client-script'], path)
        if path.parent != ROOT:
            script_ids = []
            for module in ['study-store', 'store', 'navigation', 'notes', 'search', 'review', 'practice']:
                element_id = f'reader-{module}-script'
                require_asset(document, path, 'script', element_id, f'shared/reader/reader-{module}.js')
                script_ids.append(element_id)
            style_ids = []
            for module in ['navigation', 'notes', 'search', 'review', 'practice']:
                element_id = f'reader-{module}-style'
                require_asset(document, path, 'link', element_id, f'shared/reader/reader-{module}.css')
                style_ids.append(element_id)
            if has_site_shell:
                style_ids.append('site-ui-style')
                script_ids.append('site-ui-script')
            require_order(document, style_ids, path)
            require_order(document, script_ids + ['offline-config', 'offline-client-script'], path)
            theme = require_asset(document, path, 'script', 'reader-theme-script', 'shared/reader/reader-theme.js')
            assert theme.getparent().tag == 'head', f'Theme must initialize before first paint: {path.name}'
            require_order(document, ['reader-config', 'reader-theme-script', 'reader-study-store-script'], path)
            assert len(document.xpath('//script[@id="reader-config" and @type="application/json"]')) == 1, f'Missing book identity: {path.name}'
            assert len(document.xpath('//script[@id="reader-search-index"]')) == int(path.name == 'search.html'), f'Full book index embedded in the wrong page: {path.name}'
    manifest = json.loads((ROOT / 'offline-manifest.json').read_text(encoding='utf-8'))
    worker = (ROOT / 'service-worker.js').read_text(encoding='utf-8')
    worker_manifest, _ = json.JSONDecoder().raw_decode(worker.split('const MANIFEST = ', 1)[1])
    assert worker_manifest == manifest, 'Worker and offline manifest disagree'
    assert manifest['schema'] == 1, 'Unexpected offline manifest schema'
    groups = [('site shell', manifest['shell'], [ROOT / name for name in SHELL_PAGES])]
    assert {book['id'] for book in manifest['books']} == set(book_pages), 'Offline book catalogue disagrees with ready books'
    for book in manifest['books']:
        assert book['pageCount'] == len(book_pages[book['id']]), f'Incorrect page count: {book["id"]}'
        assert book['bytes'] == sum(entry['bytes'] for entry in book['files']), f'Incorrect resource size: {book["id"]}'
        groups.append((book['id'], book['files'], book_pages[book['id']]))
    unique_resources = {}
    for name, entries, entry_pages in groups:
        assert len(entries) == len({entry['path'] for entry in entries}), f'Duplicate paths in offline group: {name}'
        expected = {path.relative_to(ROOT).as_posix() for path in resource_closure(entry_pages, ROOT)}
        assert {entry['path'] for entry in entries} == expected, f'Offline dependency coverage mismatch: {name}'
        for entry in entries:
            target = local_resource(ROOT / 'index.html', entry['path'], ROOT)
            assert target is not None and target.relative_to(ROOT).as_posix() == entry['path'], f'Noncanonical offline path: {entry["path"]}'
            if entry['path'] in unique_resources:
                assert unique_resources[entry['path']] == entry, f'Conflicting shared resource versions: {entry["path"]}'
                continue
            unique_resources[entry['path']] = entry
            content = target.read_bytes()
            assert len(content) == entry['bytes'] and hashlib.sha256(content).hexdigest() == entry['sha256'], f'Stale offline digest: {entry["path"]}'
            expected_type = {'.html': 'html', '.css': 'css', '.js': 'script', '.woff': 'font', '.woff2': 'font', '.ttf': 'font', '.otf': 'font'}.get(target.suffix.lower(), 'media')
            assert entry['type'] == expected_type, f'Incorrect offline resource type: {entry["path"]}'
    assert set(unique_resources) == {path.relative_to(ROOT).as_posix() for path in dependencies}, 'Offline resources do not match published website dependencies'
    if args.baseline:
        for path in chapters:
            original = subprocess.run(['git', 'show', f'{args.baseline}:{path.relative_to(ROOT)}'], cwd=ROOT, capture_output=True, check=True).stdout
            before = html.fromstring(original).xpath('//main')[0]
            after = cache[path.resolve()].xpath('//main')[0]
            assert etree.tostring(before, method='html') == etree.tostring(after, method='html'), f'Translated content changed: {path.name}'
    print(f'PASS: {len(pages)} website HTML pages, {len(unique_resources) - len(pages)} shared/local assets with exact offline digests, {link_count} local links, {len(chapters)} chapters' + (' unchanged from ' + args.baseline if args.baseline else ''))


if __name__ == '__main__':
    main()
