# 《学会提问》（第 12 版）翻译与审校规则

本书遵循根 [AGENTS.md](../AGENTS.md)、[TRANSLATION_PLAN.md](../TRANSLATION_PLAN.md)、[TRANSLATION_STANDARDS.md](../TRANSLATION_STANDARDS.md)；开始工作前必须阅读本书 [详细计划](./translation-plan.md)、[逐篇 TODO](./todo/README.md) 和相应篇章任务，不得假设旧版任务已完成。

## 唯一有效版本

- **Twelfth Edition，Pearson 2018**；作者 M. Neil Browne、Stuart M. Keeley；书籍固定 ID：`asking-the-right-questions`。
- PDF 191 物理页，8,218,457 字节；SHA-256：`0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- 原件私人归档：`/my-book/asking-the-right-questions/original/Asking-the-Right-Questions-12th-Edition-English.pdf`。**GitHub 没有这份 PDF 的二进制**；不得用仓库 README 替代打开实际源 PDF 的操作。
- 第 8 版原文、序言译文和第 1–13 章旧草稿及审校记录，**全部作废**；不得以旧版源块或旧版 TODO 完成状态完成新任务。
- 新版从 Preface、13 章正文、前置 Contents 与后置 Index 组成；不存在旧版第 14 章。**Final Words 在第 13 章内部**；不要建独立结语。
- 任何涉及目录、段落、练习或图片的内容以 PDF 可视页面为准；英文抽取可能存在断词、排序或漏掉图中文字的问题。遇到确有缺损时说明具体页码，不作推测性补写。

## 原文与任务对应

- 保留原 PDF 字节和 SHA-256。核验正文、图表、强调格式和截图时默认关闭 PDF 附加批注层，必要时对比开关前后页面。第 12 版归档件的 36 页含 120 处高亮批注，其中 2 处带文字。不得将其当作原书强调、作者注释或译文内容，也不要公开批注者信息。保留出版排版本身的强调、底纹、框图和原注。归属存疑时记下页码和疑点，核实前不放行相关内容。
- 逐篇按[来源映射规则](./sources/README.md)建立来源块与任务的对应关系。书签和目录只能辅助定位。逐页清点章首、无标题引入语、嵌套小节、图表及章末内容，发现遗漏时先补任务。每个应译块只归属一个任务，允许一个任务包含多个小节。
- 练习中的诱导措辞、歧义和有意设置的推理错误须保留。不要补出原文没有的逻辑连接词、结论提示或答案。区分题干、示范回答和作者评论，分别核对编号及边界。

## 必保留的学术结构

- 严格区分争议问题（issue）、结论（conclusion）、理由（reasons）、证据（evidence）、隐含假设（assumptions）、谬误（fallacies）；不得把作者用于举反例的错误推理当成事实主张。
- 将 **Learning Objectives、Critical Question、Attention、论证框图、统计图、表格、Practice Exercises、Sample Responses、Final Words** 等按原书实际位置保留；每篇可能具有不同数量，不能由模板伪造。
- 保留否定/范围/概率/程度限定，特别注意 some、most、all、may、might、must、should、not necessarily；相关性不可译成因果关系。
- 统计数字、样本数、原书引用、历史事件与署名严格按源文逐字核查；若需要当代核验，标为译者额外注释，不能替换原作者的历史陈述。
- 第 12 版第 5 章将价值观假设与描述性假设合并；第 6 章出现叙事谬误与计划谬误，第 8 章包括研究测量，第 10 章包括测量误差，第 12 章有 Grey Thinking，第 13 章讨论多种思维障碍。首次出现的术语写入 [术语表](./glossary.md)。

## 提交与发布

1. 对照当前 PDF SHA、页码、图文和目录创建 `sources/<id>.json`；章节按自然小节分组翻译到 `drafts/<id>.json`，逐项更新本篇 TODO。
2. 译者三遍自检与**另一审校者独立逐块对照**两者都要完成，记录实际源文/译文 SHA-256 与修订闭环；按[通用标准](../TRANSLATION_STANDARDS.md)分级验收，未通过的篇章不得晋级或生成正式 HTML。
3. 完成 G2 后再生成整章正式 HTML；译文与图表不得拆开，所有章节锚点和目录来源需一致。
4. 一篇独立交付，按[计划](./translation-plan.md)分阶段提交。远端验证前不得勾选 G5。没有正式已发布章节前，书架状态保持 `preparing`。
5. 完整 PDF 只存私人归档；公开仓库里只放许可范围内的内容，不得未经权限核验公开传播整本英文原书。

**当前状态：第 12 版翻译尚未开始（0/13）；旧第 8 版草稿已作废。**
