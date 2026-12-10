#!/usr/bin/env python3
"""Check generated HTML, offline resources, links and unchanged chapter bodies."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote, urlsplit

from lxml import etree, html

from build_offline import SHELL_PAGES, cover_styles
from build_site import ROOT, catalogue_for, load_books
from site_ui import site_css, site_script


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--baseline', help='Optional git ref used to compare translated chapter main elements')
    args = parser.parse_args()
    books = load_books()
    pages = [ROOT / name for name in SHELL_PAGES]
    for path in pages:
        assert path.is_file(), f'Missing site entry: {path.name}'
    chapters = []
    for book in books:
        if book['status'] != 'ready':
            continue
        directory = ROOT / book['directory']
        pages.extend(directory.glob('*.html'))
        chapters.extend(directory / unquote(urlsplit(chapter['href']).path) for chapter in catalogue_for(book))
        for name in ['index.html', 'bookmarks.html', 'reading-data.html', 'notes.html', 'search.html', 'review.html', 'practice.html']:
            assert (directory / name).is_file(), f'Missing page: {directory / name}'
    cache = {path.resolve(): html.parse(str(path)).getroot() for path in pages}
    expected_site_css = site_css().strip()
    expected_site_script = site_script().strip()
    link_count = 0
    for path in pages:
        document = cache[path.resolve()]
        ids = document.xpath('//@id')
        assert len(ids) == len(set(ids)), f'Duplicate ids: {path.relative_to(ROOT)}'
        assert document.xpath('//title'), f'Missing title: {path}'
        assert not document.xpath('//meta[translate(@http-equiv,"REFSH","refsh")="refresh"]'), f'Automatic redirect: {path}'
        for resource in document.xpath('//*[@src] | //link[@rel="stylesheet"]'):
            source = resource.get('src') or resource.get('href')
            assert source.startswith('data:'), f'Nonembedded resource in {path.name}: {source[:120]}'
        for style in document.xpath('//style'):
            for resource in re.findall(r'url\(\s*[\'"]?([^\)\'"\s]+)', style.text or ''):
                assert resource.startswith(('data:', '#')), f'Nonembedded CSS resource in {path.name}: {resource[:120]}'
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
        offline = document.xpath('//script[@id="offline-client-script"]')
        assert len(offline) == 1 and offline[0].text.strip() == (ROOT / 'shared/offline/offline-client.js').read_text(encoding='utf-8').strip(), f'Outdated offline client: {path.name}'
        has_site_shell = bool(document.xpath('//body[contains(concat(" ", normalize-space(@class), " "), " site-shell ")]'))
        if path.parent == ROOT:
            assert has_site_shell, f'Missing shared site shell: {path.name}'
        if has_site_shell:
            for tag, element_id, expected in [('style', 'site-ui-style', expected_site_css), ('script', 'site-ui-script', expected_site_script)]:
                embedded = document.xpath(f'//{tag}[@id="{element_id}"]')
                assert len(embedded) == 1 and (embedded[0].text or '').strip() == expected, f'Outdated {element_id}: {path.relative_to(ROOT)}'
            for class_name in ['site-sidebar', 'site-mobile-head', 'site-mobile-nav']:
                assert len(document.xpath(f'//*[contains(concat(" ", normalize-space(@class), " "), " {class_name} ")]')) == 1, f'Missing or duplicate {class_name}: {path.relative_to(ROOT)}'
            assert len(document.xpath('//main[contains(concat(" ", normalize-space(@class), " "), " site-main ")]')) == 1, f'Missing shared site main: {path.relative_to(ROOT)}'
        if path.parent == ROOT and path.name in {'index.html', 'notes.html', 'learn.html'}:
            for module in ['study-store', 'store']:
                embedded = document.xpath(f'//script[@id="reader-{module}-script"]')
                assert len(embedded) == 1 and embedded[0].text.strip() == (ROOT / f'shared/reader/reader-{module}.js').read_text(encoding='utf-8').strip(), f'Outdated shelf module {module}: {path.name}'
            for tag, element_id, source in [('style', 'bookshelf-style', 'shared/shelf/bookshelf.css'), ('script', 'bookshelf-script', 'shared/shelf/bookshelf.js')]:
                embedded = document.xpath(f'//{tag}[@id="{element_id}"]')
                assert len(embedded) == 1 and (embedded[0].text or '').strip() == (ROOT / source).read_text(encoding='utf-8').strip(), f'Outdated {element_id}: {path.name}'
        if path == ROOT / 'offline.html':
            catalogue = json.loads(document.xpath('//script[@id="offline-catalogue"]')[0].text)
            for element_id, expected in [('offline-page-style', (ROOT / 'shared/offline/offline-client.css').read_text(encoding='utf-8')), ('offline-cover-style', cover_styles(catalogue['books']))]:
                embedded = document.xpath(f'//style[@id="{element_id}"]')
                assert len(embedded) == 1 and (embedded[0].text or '').strip() == expected.strip(), f'Outdated {element_id}: {path.name}'
        if path.parent != ROOT:
            for module in ['study-store', 'store', 'notes', 'search', 'review', 'practice']:
                embedded = document.xpath(f'//script[@id="reader-{module}-script"]')
                source = (ROOT / f'shared/reader/reader-{module}.js').read_text(encoding='utf-8').strip()
                assert len(embedded) == 1 and embedded[0].text.strip() == source, f'Outdated {module} in {path.name}'
            expected_css = '\n'.join((ROOT / f'shared/reader/reader-{module}.css').read_text(encoding='utf-8') for module in ['navigation', 'notes', 'search', 'review', 'practice']).strip()
            assert document.xpath('//style[@id="reader-navigation-style"]')[0].text.strip() == expected_css, f'Outdated reader CSS: {path.name}'
            navigation = (ROOT / 'shared/reader/reader-navigation.js').read_text(encoding='utf-8')
            theme, separator, runtime = navigation.partition('/* reader-theme-init:end */')
            assert separator and document.xpath('//script[@id="reader-theme-script"]')[0].text.strip() == theme.strip()
            assert document.xpath('//script[@id="reader-navigation-script"]')[0].text.strip() == runtime.strip()
            assert bool(document.xpath('//script[@id="reader-search-index"]')) == (path.name == 'search.html'), f'Full book index embedded in the wrong page: {path.name}'
    manifest = json.loads((ROOT / 'offline-manifest.json').read_text(encoding='utf-8'))
    worker = (ROOT / 'service-worker.js').read_text(encoding='utf-8')
    worker_manifest, _ = json.JSONDecoder().raw_decode(worker.split('const MANIFEST = ', 1)[1])
    assert worker_manifest == manifest, 'Worker and offline manifest disagree'
    assert {entry['path'] for entry in manifest['shell']} == set(SHELL_PAGES), 'Offline shell does not cover exactly the site entries'
    resources = manifest['shell'] + [entry for book in manifest['books'] for entry in book['files']]
    assert len(resources) == len({entry['path'] for entry in resources}), 'Duplicate offline paths'
    assert {entry['path'] for entry in resources} == {str(path.relative_to(ROOT)) for path in pages}, 'Offline manifest does not cover exactly the published reading pages'
    for entry in resources:
        content = (ROOT / entry['path']).read_bytes()
        assert len(content) == entry['bytes'] and hashlib.sha256(content).hexdigest() == entry['sha256'], f'Stale offline digest: {entry["path"]}'
    if args.baseline:
        for path in chapters:
            original = subprocess.run(['git', 'show', f'{args.baseline}:{path.relative_to(ROOT)}'], cwd=ROOT, capture_output=True, check=True).stdout
            before = html.fromstring(original).xpath('//main')[0]
            after = cache[path.resolve()].xpath('//main')[0]
            assert etree.tostring(before, method='html') == etree.tostring(after, method='html'), f'Translated content changed: {path.name}'
    print(f'PASS: {len(pages)} self-contained HTML pages and exact offline digests, {link_count} local links, {len(chapters)} chapters' + (' unchanged from ' + args.baseline if args.baseline else ''))


if __name__ == '__main__':
    main()
