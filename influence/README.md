# 《影响力》（2021 年增订版）

Robert B. Cialdini，Harper Business，2021 年增订版。

全书 25 项均已验收。24 项按全译标准通过，第 4 章单独验收为「审校通过（有节略）」。正文 9 章中，8 章按全译标准通过，第 4 章第 178、180 块保留节略。

- [全书独审报告](./proofreading/99-independent-review.md)
- [逐篇进度及提交](./todo/README.md)
- [原件信息](./original/README.md) · [内容清单](./content-manifest.json)
- [翻译计划](./translation-plan.md) · [术语表](./glossary.md) · [书内规则](./AGENTS.md)

[阅读目录](./index.html) · [第 4 章（有节略）](./chapter-4.html) · [集中尾注](./author-notes.html) · [索引](./subject-index.html)

2026-12-12，用户确认公开中文阅读版，范围包括封面、配图和书前书后材料。英文 EPUB、原文抽取、草稿和审定稿 JSON 仍仅作私人归档。

## 深度研读

[全书 9 章研读目录](./study-notes/index.html) · [Markdown](./study-notes/README.md)。包括序言和导言导读、逐章讲解、研究证据与适用边界、对照案例、图解和练习。

## 重新构建

公共导航、搜索和离线清单由仓库根目录的 `python3 tools/build_site.py` 生成。仅更新公共界面时，可直接使用仓库中的阅读页。

按审定稿重建阅读页时，需要 Python 3、Pillow 和私人归档目录。该目录须包含 `original/`、`sources/`、`translations/`。构建器检查独审状态、公开范围和各文件的 SHA-256，保留本次验收的第 4 章节略版。

```sh
python3 influence/tools/build_content.py /path/to/private/influence
python3 tools/build_site.py
python3 tools/check_site.py
node tools/test_reader_store.cjs
node tools/test_reader_study.cjs
```
