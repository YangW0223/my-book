# 原子习惯 · Atomic Habits

作者：James Clear（詹姆斯·克利尔）。本项目中文译名为“原子习惯”。

[打开在线目录](https://yangw0223.github.io/my-book/atomic-habits/index.html)

## 翻译进度

已译 20 / 20 章，另有 9 篇。

| 篇章 | 标题 | 状态 | 来源块数 |
| --- | --- | --- | --- |
| 导言 | 我的故事 | [完整译文](./introduction.html) | 60 |
| 第 1 章 | 原子习惯的惊人力量 | [完整译文](./chapter-1.html) | 122 |
| 第 2 章 | 你的习惯如何塑造你的身份认同，反之亦然 | [完整译文](./chapter-2.html) | 94 |
| 第 3 章 | 用四个简单步骤养成更好的习惯 | [完整译文](./chapter-3.html) | 126 |
| 第 4 章 | 那个看起来不太对劲的人 | [完整译文](./chapter-4.html) | 84 |
| 第 5 章 | 开始一个新习惯的最佳方法 | [完整译文](./chapter-5.html) | 118 |
| 第 6 章 | 动力被高估了，环境往往更重要 | [完整译文](./chapter-6.html) | 70 |
| 第 7 章 | 自控力的秘密 | [完整译文](./chapter-7.html) | 56 |
| 第 8 章 | 如何让习惯变得难以抗拒 | [完整译文](./chapter-8.html) | 86 |
| 第 9 章 | 家人与朋友如何塑造你的习惯 | [完整译文](./chapter-9.html) | 71 |
| 第 10 章 | 如何找到并改变坏习惯的根源 | [完整译文](./chapter-10.html) | 102 |
| 第 11 章 | 走得慢一点，但绝不后退 | [完整译文](./chapter-11.html) | 49 |
| 第 12 章 | 最小努力法则 | [完整译文](./chapter-12.html) | 61 |
| 第 13 章 | 如何用两分钟法则停止拖延 | [完整译文](./chapter-13.html) | 92 |
| 第 14 章 | 如何让好习惯成为必然，让坏习惯无从发生 | [完整译文](./chapter-14.html) | 104 |
| 第 15 章 | 行为改变的首要法则 | [完整译文](./chapter-15.html) | 77 |
| 第 16 章 | 如何每天坚持好习惯 | [完整译文](./chapter-16.html) | 75 |
| 第 17 章 | 责任伙伴如何改变一切 | [完整译文](./chapter-17.html) | 81 |
| 第 18 章 | 天赋的真相：基因何时重要，何时不重要 | [完整译文](./chapter-18.html) | 85 |
| 第 19 章 | 恰到好处法则：如何在生活和工作中保持动力 | [完整译文](./chapter-19.html) | 56 |
| 第 20 章 | 养成好习惯的弊端 | [完整译文](./chapter-20.html) | 89 |
| 结语 | 持久成果的秘密 | [完整译文](./conclusion.html) | 26 |
| 附录 | 四大法则的补充心得 | [完整译文](./appendix-lessons.html) | 47 |
| 附录 | 延伸阅读与应用资源 | [完整译文](./appendix-resources.html) | 11 |
| 致谢 | 致谢 | [完整译文](./acknowledgments.html) | 13 |
| 原书说明 | 注释与参考资料说明 | [完整译文](./source-notes.html) | 3 |
| 索引 | 原书索引 | [完整译文](./subject-index.html) | 507 |
| 书前资料 | 书名、版权与题记 | [完整译文](./front-matter.html) | 25 |
| 书后资料 | 作者介绍与出版方说明 | [完整译文](./about-author.html) | 7 |

## 来源与完整性

原始文件：`Atomic Habits (James Clear) (z-library.sk, 1lib.sk, z-lib.sk).epub`。
SHA-256：`8b5ed5c8f8c8bbacb5261678b6106239fe2f2cef8a69f9b29f7298d8dc1a0c16`。

已发布篇章的 `sources/` 保存原文结构与段落、图表、注释映射，`translations/` 保存对应中文内联内容。所有来源块均须有译文；段落对应检查之外，发布前还需逐段语义核对。
原书脚注与集中 Notes 按归属纳入各篇章；集中注释说明单列。外部商业／育儿资源只翻译 EPUB 内实际收录的介绍及链接。原书索引保留主题、子项与原版定位信息。
封面与书名页的书名、作者和副标题在书前资料与目录中保留；原书目录及六个部分的标题在本书目录重建。内嵌字体为版式资源，不作为译文正文。

## 构建

```bash
python3 atomic-habits/tools/build_content.py
python3 tools/build_site.py
python3 tools/check_site.py
```

内容生成与公共阅读器构建分离。正文基础样式在 `assets/book-content.css`，公共交互与阅读器样式在根 `shared/reader/`；页面以稳定相对路径加载这些文件，仅修改 CSS／JavaScript 不会改动每章 HTML。发布前仍运行全站构建，同步离线资源摘要。

下载整站阅读时保留根 `shared/` 与本书目录；单文件自包含版使用根 `tools/export_standalone.py` 按需导出，参见[下载与导出说明](../README.md#网站离线下载文件与记录保存)。修改公共阅读功能仍遵循根目录验证规范。每个完成篇章独立提交，同时更新目录、相邻篇章导航、搜索索引与离线清单。
