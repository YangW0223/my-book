#!/usr/bin/env python3
"""Export one published page as a self-contained HTML file outside the repository.

Example:
  python3 tools/export_standalone.py atomic-habits/chapter-7.html \
    --output /tmp/my-book-export/chapter-7.html

CSS, classic scripts and locally loaded images are embedded in source order.
Links to other pages remain relative: export those pages separately or download
the whole repository when navigation between chapters is required.
"""
from __future__ import annotations

import argparse
import base64
import mimetypes
from pathlib import Path
import re

from lxml import etree, html

from local_resources import css_references, html_resource_urls, local_resource, srcset_candidates

ROOT = Path(__file__).resolve().parent.parent


def data_url(path: Path) -> str:
    mime = mimetypes.guess_type(path.name)[0] or 'application/octet-stream'
    return 'data:' + mime + ';base64,' + base64.b64encode(path.read_bytes()).decode('ascii')


def embed_css(source: str, owner: Path, root: Path, ancestors: tuple[Path, ...] = ()) -> str:
    fragments = []
    position = 0
    for reference in css_references(source):
        fragments.append(source[position:reference.start])
        target = local_resource(owner, reference.url, root)
        if reference.imported:
            if target is None or target.suffix.lower() != '.css':
                raise ValueError(f'CSS imports must point to a local .css file: {reference.url[:120]}')
            if target in ancestors or target == owner.resolve():
                raise ValueError(f'Circular CSS import: {target.name}')
            imported = embed_css(target.read_text(encoding='utf-8-sig'), target, root, ancestors + (owner.resolve(),))
            if reference.condition:
                # Layer/supports imports have different cascade semantics; refusing
                # unknown syntax is safer than silently producing a different page.
                if re.match(r'(?:layer\b|supports\s*\()', reference.condition, re.I):
                    raise ValueError('Flatten CSS layer/supports imports before standalone export')
                imported = '@media ' + reference.condition + '{\n' + imported + '\n}'
            fragments.append(imported)
        elif target is None:
            fragments.append(source[reference.start:reference.end])
        else:
            fragments.append('url("' + data_url(target) + '")')
        position = reference.end
    fragments.append(source[position:])
    return ''.join(fragments)


def export_standalone(source: Path, output: Path, *, root: Path = ROOT, overwrite: bool = False) -> dict:
    root = root.resolve()
    source = source.resolve()
    output = output.resolve()
    if not source.is_relative_to(root) or not source.is_file() or source.suffix.lower() != '.html':
        raise ValueError('Input must be a published .html file inside the repository')
    if output.is_relative_to(root):
        raise ValueError('Choose an output outside the repository; published pages and sources must not be overwritten')
    if output.suffix.lower() != '.html':
        raise ValueError('Output must end in .html')
    if output.exists() and not overwrite:
        raise ValueError('Output already exists; use --force to replace this exported copy')
    document = html.parse(str(source)).getroot()
    if document.xpath('//base[@href] | //iframe | //object | //embed'):
        raise ValueError('Standalone export does not support base URLs or embedded documents')
    original_main = [etree.tostring(node, method='html') for node in document.xpath('//main')]
    embedded_count = 0
    for element in document.xpath('//link[@rel="stylesheet"]'):
        target = local_resource(source, element.get('href', ''), root)
        if target is None:
            raise ValueError('Stylesheets must reference local CSS files before export')
        css = embed_css(target.read_text(encoding='utf-8-sig'), target, root)
        if re.search(r'</style\s*[>\s]', css, re.I):
            raise ValueError(f'Unsafe closing style token in {target.name}')
        element.tag = 'style'
        for attr in ['href', 'rel', 'integrity', 'crossorigin']:
            element.attrib.pop(attr, None)
        element.text = css
        embedded_count += 1
    for element in document.xpath('//script[@src]'):
        if element.get('type', '').lower() == 'module' or element.get('async') is not None or element.get('defer') is not None:
            raise ValueError('Standalone export requires ordered classic scripts without async/defer')
        target = local_resource(source, element.get('src'), root)
        if target is None:
            continue
        script = target.read_text(encoding='utf-8-sig')
        # Escaping the slash preserves JavaScript string/comment content while
        # preventing the HTML parser from ending the script element early.
        script = re.sub(r'</script', lambda match: match.group(0).replace('/', '\\/', 1), script, flags=re.I)
        for attr in ['src', 'integrity', 'crossorigin']:
            element.attrib.pop(attr, None)
        element.text = script
        embedded_count += 1
    # Current chapter images are already data URLs. These paths also support a
    # future local cover/image without making the export depend on its directory.
    for element in document.xpath('//*[@src] | //*[@poster]'):
        for attr in ['src', 'poster']:
            if element.get(attr):
                target = local_resource(source, element.get(attr), root)
                if target is not None:
                    element.set(attr, data_url(target))
                    embedded_count += 1
    for element in document.xpath('//*[@srcset]'):
        candidates = []
        for url, descriptor in srcset_candidates(element.get('srcset')):
            target = local_resource(source, url, root)
            candidates.append((data_url(target) if target is not None else url) + (' ' + descriptor if descriptor else ''))
            embedded_count += int(target is not None)
        element.set('srcset', ', '.join(candidates))
    for element in document.xpath('//style'):
        # Linked sheets were already resolved relative to their own directories.
        # Their URL references are now data URLs, so a second pass is harmless.
        element.text = embed_css(element.text or '', source, root)
    for element in document.xpath('//*[@style]'):
        element.set('style', embed_css(element.get('style'), source, root))
    for element in document.xpath('//*[local-name()="image" or local-name()="use"]'):
        for attr in ['href', '{http://www.w3.org/1999/xlink}href', 'xlink:href']:
            if element.get(attr):
                target = local_resource(source, element.get(attr), root)
                if target is not None:
                    if element.tag.lower().endswith('use'):
                        raise ValueError('External SVG symbols must be embedded in the source before export')
                    element.set(attr, data_url(target))
                    embedded_count += 1
    for element in document.xpath('//link[@href]'):
        relations = set(element.get('rel', '').lower().split())
        if relations & {'preload', 'modulepreload', 'manifest'}:
            element.getparent().remove(element)
        elif 'icon' in relations:
            target = local_resource(source, element.get('href'), root)
            if target is not None:
                element.set('href', data_url(target))
                embedded_count += 1
    for reference in html_resource_urls(document):
        if local_resource(source, reference, root) is not None:
            raise ValueError(f'Export still depends on a local resource: {reference[:120]}')
    # Resource embedding may legitimately change img/style attributes in main.
    # For today's already-embedded chapter media, preserve its exact DOM bytes.
    current_main = [etree.tostring(node, method='html') for node in document.xpath('//main')]
    main_unchanged = original_main == current_main
    content = '<!DOCTYPE html>\n' + etree.tostring(document, encoding='unicode', method='html') + '\n'
    output.parent.mkdir(parents=True, exist_ok=True)
    # All validation finishes before touching the requested output file.
    output.write_text(content, encoding='utf-8')
    return {'source': str(source), 'output': str(output), 'bytes': output.stat().st_size,
            'embeddedAssets': embedded_count, 'mainUnchanged': main_unchanged}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('page', help='Published HTML path relative to the repository (or an absolute path inside it)')
    parser.add_argument('--output', required=True, type=Path, help='Destination .html outside the repository')
    parser.add_argument('--force', action='store_true', help='Replace an existing exported file (never a repository source)')
    args = parser.parse_args()
    source = Path(args.page)
    if not source.is_absolute():
        source = ROOT / source
    try:
        result = export_standalone(source, args.output, overwrite=args.force)
    except (OSError, ValueError) as error:
        parser.exit(1, f'Export failed: {error}\n')
    print(f'Exported {result["output"]}: {result["bytes"]} bytes, {result["embeddedAssets"]} embedded assets')
    print('The page opens by itself. Links to other chapters and personal pages still require those pages.')


if __name__ == '__main__':
    main()
