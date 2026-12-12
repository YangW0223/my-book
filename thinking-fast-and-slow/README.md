# 思考，快与慢（Thinking, Fast and Slow）

作者 Daniel Kahneman（丹尼尔·卡尼曼）。英文原件采用本次上传的 EPUB，详见 [原文归档](./original/README.md)。
 
**正文 38 章、全书 55 项均通过独立审校，中文阅读版已构建，待部署验证。** [修订与复核总表](./proofreading/99-final-review.md)记录了各篇结论。

- [本书规则](./AGENTS.md)
- [详细翻译计划](./translation-plan.md)
- [逐篇 TODO](./todo/README.md)
- [术语表](./glossary.md)
- [原书结构与状态](./content-manifest.json)

[中文阅读目录](./index.html) · [线上入口](https://yangw0223.github.io/my-book/thinking-fast-and-slow/) · [发布核验](./todo/99-final-review.md)

用户确认已获中文译文公开传播授权。公开版不包含英文 EPUB、原版封面、原图或原照片。图表按中文内容重新绘制、重排或转成说明。图像实验的视觉效果可能与原版不同，趋势示意不用于读取精确数据。

## 构建

从仓库根目录执行以下命令。阅读用中文数据及段落结构保存在 `reading-data.json`。合订尾注用 `author-notes.html`，书后索引用 `subject-index.html`，均与公共页面分开。审校记录中的 SHA-256 对应各篇审定稿，发布页面另在清单中记录。

```sh
python3 thinking-fast-and-slow/tools/build_content.py
python3 tools/build_site.py
python3 tools/check_site.py
node tools/test_reader_store.cjs
node tools/test_reader_study.cjs
```

