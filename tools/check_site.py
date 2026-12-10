#!/usr/bin/env python3
"""Check generated HTML, offline resources, links and unchanged chapter bodies."""
from __future__ import annotations

import argparse
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote, urlsplit

from lxml import etree, html

from build_site import ROOT, catalogue_for, load_books


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--baseline', help='Optional git ref used to compare translated chapter main elements')
    args = parser.parse_args()
    books = load_books()
    pages = [ROOT / 'index.html']
    chapters = []
    for book in books:
        if book['status'] != 'ready':
            continue
        directory = ROOT / book['directory']
        pages.extend(directory.glob('*.html'))
        chapters.extend(directory / unquote(urlsplit(chapter['href']).path) for chapter in catalogue_for(book))
        for name in ['index.html', 'bookmarks.html', 'reading-data.html', 'notes.html', 'search.html']:
            assert (directory / name).is_file(), f'Missing page: {directory / name}'
    cache = {path.resolve(): html.parse(str(path)).getroot() for path in pages}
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
        if path.parent != ROOT:
            for module in ['store', 'notes', 'search']:
                embedded = document.xpath(f'//script[@id="reader-{module}-script"]')
                source = (ROOT / f'shared/reader/reader-{module}.js').read_text(encoding='utf-8').strip()
                assert len(embedded) == 1 and embedded[0].text.strip() == source, f'Outdated {module} in {path.name}'
            expected_css = '\n'.join((ROOT / f'shared/reader/reader-{module}.css').read_text(encoding='utf-8') for module in ['navigation', 'notes', 'search']).strip()
            assert document.xpath('//style[@id="reader-navigation-style"]')[0].text.strip() == expected_css, f'Outdated reader CSS: {path.name}'
            navigation = (ROOT / 'shared/reader/reader-navigation.js').read_text(encoding='utf-8')
            theme, separator, runtime = navigation.partition('/* reader-theme-init:end */')
            assert separator and document.xpath('//script[@id="reader-theme-script"]')[0].text.strip() == theme.strip()
            assert document.xpath('//script[@id="reader-navigation-script"]')[0].text.strip() == runtime.strip()
            assert bool(document.xpath('//script[@id="reader-search-index"]')) == (path.name == 'search.html'), f'Full book index embedded in the wrong page: {path.name}'
    if args.baseline:
        for path in chapters:
            original = subprocess.run(['git', 'show', f'{args.baseline}:{path.relative_to(ROOT)}'], cwd=ROOT, capture_output=True, check=True).stdout
            before = html.fromstring(original).xpath('//main')[0]
            after = cache[path.resolve()].xpath('//main')[0]
            assert etree.tostring(before, method='html') == etree.tostring(after, method='html'), f'Translated content changed: {path.name}'
    print(f'PASS: {len(pages)} self-contained HTML pages, {link_count} local links, {len(chapters)} chapters' + (' unchanged from ' + args.baseline if args.baseline else ''))


if __name__ == '__main__':
    main()
