#!/usr/bin/env python3
"""Render independent study-note Markdown to deterministic local HTML (Pandoc + lxml)."""
import argparse
from html import escape
from pathlib import Path
import os
import re
import subprocess
from lxml import html

ROOT = Path(__file__).resolve().parents[1]
SHARED = ROOT / "shared/study-notes"
DEMO_MARKER = "<!-- study-demo: reading-votes -->"
DEMO = '''<section class="demo" data-reading-votes aria-label="阅读选票模拟" hidden>
  <h3>试一试：一周阅读习惯</h3>
  <p>点击每天的按钮，切换是否完成阅读。此处只是教学模拟，不是实际个人记录。</p>
  <div class="vote-days" role="group" aria-label="一周每日阅读状态">
    <button type="button" aria-pressed="true" data-day="周一">周一<span>完成</span></button>
    <button type="button" aria-pressed="true" data-day="周二">周二<span>完成</span></button>
    <button type="button" aria-pressed="false" data-day="周三">周三<span>未完成</span></button>
    <button type="button" aria-pressed="true" data-day="周四">周四<span>完成</span></button>
    <button type="button" aria-pressed="true" data-day="周五">周五<span>完成</span></button>
    <button type="button" aria-pressed="false" data-day="周六">周六<span>未完成</span></button>
    <button type="button" aria-pressed="true" data-day="周日">周日<span>完成</span></button>
  </div>
  <p class="vote-count" aria-live="polite"><strong data-done>5</strong> 次完成 · <span data-missed>2</span> 次未完成</p>
  <progress max="7" value="5" aria-label="本周阅读完成次数"></progress>
  <p data-feedback>多数行动都支持你想建立的阅读习惯。偶尔中断并不等于失败。</p>
  <button type="button" class="reset" data-reset>恢复示例</button>
</section>'''
def render(source):
    if source.suffix != ".md" or source.parent.name != "study-notes" or ROOT not in source.parents:
        raise ValueError(f"Expect a Markdown file in a repository study-notes directory: {source}")
    page = source.with_name("index.html" if source.name == "README.md" else source.stem + ".html")
    fragment = subprocess.run(["pandoc", "--from=gfm", "--to=html5", str(source)], check=True,
                              capture_output=True, text=True).stdout
    fragment = fragment.replace(DEMO_MARKER, DEMO)
    if re.search(r"<!--\s*study-demo:", fragment):
        raise ValueError("Unknown study-demo marker")
    body = html.fragment_fromstring(fragment, create_parent="article")
    body.set("class", "note")
    body.set("id", "content")
    headings = body.xpath("./h1")
    if len(headings) != 1:
        raise ValueError("A study note needs one level-one heading")
    title = headings[0].text_content()
    for link in body.xpath(".//a[@href]"):
        if link.get("href") == "./README.md":
            link.set("href", "./index.html")
    # A scroll container preserves readable table columns on narrow screens.
    for table in body.xpath(".//table"):
        wrap = html.Element("div", {"class": "table-wrap", "tabindex": "0", "role": "region",
                                    "aria-label": "对照表，可横向滚动"})
        parent = table.getparent()
        parent.replace(table, wrap)
        wrap.append(table)
    toc = "".join(f'<a href="#{escape(h.get("id"), quote=True)}">{escape(h.text_content())}</a>'
                  for h in body.xpath("./h2[@id]"))
    article = html.tostring(body, encoding="unicode", method="html")
    rel = lambda p: Path(os.path.relpath(p, page.parent)).as_posix()
    stylesheet = rel(SHARED / "study-notes.css")
    script = rel(SHARED / "study-notes.js")
    source_url = rel(source)
    note_index = '<a href="./index.html">研读目录</a>' if page.name != "index.html" else ''
    parent_label = "书架" if source.parent.parent == ROOT else "原书目录"
    nav = f'<a href="../index.html">{parent_label}</a>{note_index}<a href="{escape(source_url, quote=True)}">Markdown 源文件</a>'
    toc_html = f'<details class="toc" open><summary>本篇目录</summary><nav aria-label="本篇目录">{toc}</nav></details>' if toc else ''
    content = f'''<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)} · 深度研读</title>
<link rel="stylesheet" href="{stylesheet}">
<script src="{script}" defer></script>
</head>
<body>
<a class="skip" href="#content">跳至笔记正文</a>
<header class="top"><nav aria-label="研读导航">{nav}</nav></header>
<main class="layout">
{toc_html}
{article}
</main>
</body>
</html>
'''
    return page, content

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Check generated HTML matches source")
    parser.add_argument("sources", nargs="+")
    args = parser.parse_args()
    for name in args.sources:
        page, content = render((ROOT / name).resolve())
        if args.check:
            if not page.exists() or page.read_text(encoding="utf8") != content:
                raise SystemExit(f"Out of date: {page.relative_to(ROOT)}")
        else:
            page.write_text(content, encoding="utf8")
        print(page.relative_to(ROOT))
if __name__ == "__main__":
    main()
