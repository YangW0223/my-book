#!/usr/bin/env python3
"""Targeted standalone-export safety and dependency regressions."""
from __future__ import annotations

import base64
from pathlib import Path
import tempfile
import unittest

from lxml import html

from export_standalone import export_standalone
from local_resources import css_references, resource_closure


class StandaloneExportTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporary.cleanup)
        self.directory = Path(self.temporary.name)
        self.root = self.directory / 'site'
        self.assets = self.root / 'assets'
        self.assets.mkdir(parents=True)
        self.page = self.root / 'chapter.html'
        self.output = self.directory / 'export' / 'chapter.html'
        self.image = self.assets / 'cover).png'
        self.image.write_bytes(base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aTocAAAAASUVORK5CYII='))
        (self.assets / 'base.css').write_text('body { color: rgb(10, 20, 30); }', encoding='utf-8')
        (self.assets / 'book.css').write_text('@import "base.css" screen;\n.cover {background: url("cover).png")}\n/* url(https://example.invalid/not-loaded.png) */\n.label::after{content:"url(https://example.invalid/text-only)"}', encoding='utf-8')
        (self.assets / 'first.js').write_text('window.sequence = ["first"];', encoding='utf-8')
        (self.assets / 'second.js').write_text('window.sequence.push("second"); window.sample = "</script><img src=x>"; window.mixedCase = "</Script>";', encoding='utf-8')
        self.page.write_text('''<!doctype html><html><head><title>Fixture</title>
<link id="book-style" rel="stylesheet" href="./assets/book.css"></head><body>
<main><h1 id="chapter-start">Unchanged words</h1><img src="./assets/cover).png"></main>
<a href="next.html#chapter-start">Next</a><script id="config" type="application/json">{"bookId":"fixture"}</script>
<script id="first" src="./assets/first.js"></script><script id="second" src="./assets/second.js"></script>
</body></html>''', encoding='utf-8')

    def test_export_embeds_real_dependencies_in_order_and_retains_navigation(self):
        dependencies = resource_closure([self.page], self.root)
        self.assertEqual({path.name for path in dependencies}, {'chapter.html', 'base.css', 'book.css', 'cover).png', 'first.js', 'second.js'})
        result = export_standalone(self.page, self.output, root=self.root)
        self.assertGreater(result['embeddedAssets'], 0)
        document = html.parse(str(self.output))
        self.assertFalse(document.xpath('//script[@src] | //link[@rel="stylesheet"]'))
        self.assertTrue(document.xpath('//img')[0].get('src').startswith('data:image/png;base64,'))
        self.assertEqual(document.xpath('//h1/text()'), ['Unchanged words'])
        self.assertEqual(document.xpath('//a/@href'), ['next.html#chapter-start'])
        self.assertEqual(document.xpath('//script/@id'), ['config', 'first', 'second'])
        self.assertIn('window.sample = "<\\/script><img src=x>";', document.xpath('//script[@id="second"]/text()')[0])
        self.assertIn('window.mixedCase = "<\\/Script>";', document.xpath('//script[@id="second"]/text()')[0])
        css = document.xpath('//style/text()')[0]
        self.assertIn('@media screen{', css)
        self.assertNotIn('@import', css)
        self.assertTrue(all(item.url.startswith('data:') for item in css_references(css)))

    def test_rejects_remote_and_out_of_tree_resources_before_output_write(self):
        existing = self.directory / 'existing.html'
        existing.write_text('keep me', encoding='utf-8')
        for value in ['https://example.invalid/remote.css', '//example.invalid/remote.css', '../existing.html', '/assets/book.css', '%2e%2e/existing.html']:
            with self.subTest(value=value):
                self.page.write_text(f'<html><head><link rel="stylesheet" href="{value}"></head><body></body></html>', encoding='utf-8')
                with self.assertRaises(ValueError):
                    export_standalone(self.page, existing, root=self.root, overwrite=True)
                self.assertEqual(existing.read_text(encoding='utf-8'), 'keep me')

    def test_never_overwrites_repository_and_requires_explicit_export_overwrite(self):
        original = self.page.read_bytes()
        with self.assertRaises(ValueError):
            export_standalone(self.page, self.page, root=self.root, overwrite=True)
        self.assertEqual(self.page.read_bytes(), original)
        export_standalone(self.page, self.output, root=self.root)
        with self.assertRaises(ValueError):
            export_standalone(self.page, self.output, root=self.root)
        export_standalone(self.page, self.output, root=self.root, overwrite=True)

    def test_rejects_symlink_escape_and_circular_css(self):
        external = self.directory / 'outside.js'
        external.write_text('window.outside = true;', encoding='utf-8')
        (self.assets / 'escape.js').symlink_to(external)
        self.page.write_text('<script src="./assets/escape.js"></script>', encoding='utf-8')
        with self.assertRaises(ValueError):
            export_standalone(self.page, self.output, root=self.root)
        (self.assets / 'base.css').write_text('@import "book.css";', encoding='utf-8')
        self.page.write_text('<link rel="stylesheet" href="./assets/book.css">', encoding='utf-8')
        with self.assertRaisesRegex(ValueError, 'Circular'):
            export_standalone(self.page, self.output, root=self.root)

    def test_refuses_unsupported_script_scheduling(self):
        for attribute in ['defer', 'async', 'type="module"']:
            with self.subTest(attribute=attribute):
                self.page.write_text(f'<script {attribute} src="./assets/first.js"></script>', encoding='utf-8')
                with self.assertRaisesRegex(ValueError, 'classic scripts'):
                    export_standalone(self.page, self.output, root=self.root)


if __name__ == '__main__':
    unittest.main()
