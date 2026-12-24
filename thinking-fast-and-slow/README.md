# 思考，快与慢（Thinking, Fast and Slow）

作者 Daniel Kahneman（丹尼尔·卡尼曼）。英文原件采用本次上传的 EPUB，详见 [原文归档](./original/README.md)。
 
**正文 38 章、全书 55 项均通过独立审校，中文阅读版已发布。** [修订与复核总表](./proofreading/99-final-review.md)记录了各篇结论。

- [本书规则](./AGENTS.md)
- [详细翻译计划](./translation-plan.md)
- [逐篇 TODO](./todo/README.md)
- [术语表](./glossary.md)
- [原书结构与状态](./content-manifest.json)

[中文阅读目录](./index.html) · [线上入口](https://yangw0223.github.io/my-book/thinking-fast-and-slow/) · [发布核验](./todo/99-final-review.md)

用户确认公开传播授权涵盖中文译文、原书插图、照片和封面。英文 EPUB 未公开。28 个不同图片文件用于 29 处，原图按字节核验。图表附中文说明或中文表格，公式符号和箭头按正文排印。

## 深度研读

[全书 38 章研读目录](./study-notes/index.html) · [Markdown](./study-notes/README.md)。包含导言、结语与两篇论文附录的解读，配有实验示意、正反案例与练习。

## 构建

从仓库根目录执行以下命令。阅读用中文数据及段落结构保存在 `reading-data.json`。图片映射在 `assets/image-map.json`，构建时复用已嵌入页面的原图并校验 SHA-256。如从零构建，可将原图目录作为内容构建脚本的第一个参数。合订尾注用 `author-notes.html`，书后索引用 `subject-index.html`，均与公共页面分开。审校记录中的 SHA-256 对应各篇审定稿，发布页面另在清单中记录。

```sh
python3 thinking-fast-and-slow/tools/build_content.py
python3 tools/build_site.py
python3 tools/check_site.py
node tools/test_reader_store.cjs
node tools/test_reader_study.cjs
```

