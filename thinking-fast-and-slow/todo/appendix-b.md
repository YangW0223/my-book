# 选择、价值与框架（Choices, Values, and Frames）

- 状态：三遍自检及独立审校已完成，G2 通过，已发布中文阅读版。
- 原件 SHA-256：`42b95962005cffe54197bc782d75ab5c75e58df8a2edbfc26ccbaad86c927bd3`。
- 来源：`OEBPS/9781429969352_bm03.xhtml`、`OEBPS/footnote8.xhtml`。
- 粗估英文词数 8442；已提取主要 XHTML 的图像元素 2、table 元素 0（机器计数，实际语义与资源需人工检查）。
- 计划产物：sources/appendix-b.json → drafts/appendix-b.json → proofreading/appendix-b.md → translations/appendix-b.json → 按实际类型生成正式页面/资料；受限内容保存私人工作区，不推送未经授权的全文。
- [索引](./README.md) · [详细计划](../translation-plan.md) · [统一准则](../../TRANSLATION_STANDARDS.md)

## G0｜原文与结构
- [x] 重新打开实际 EPUB，计算 SHA-256，核对 manifest/spine/NCX、文件与章节首尾。
- [x] 逐块清点章首、实际小节、段落、引文、列表、插图、内联符号、表格、实验题目、原注与图注，明确不适用项及缺损。
- [x] 建立稳定来源块 ID 和 XHTML 定位；核对数值、公式、图中文字、实验条件及术语；记录来源块和资源索引。
- [x] 逐一核验独立脚注 `OEBPS/footnote8.xhtml` 及正文/返回关系。
- [x] 核对原论文署名、脚注 8、图、例题、概率与 References。

## G1｜自然单元翻译
- [x] 先核对标题与任何未列标题的开篇、过渡及结尾内容，不凭小节列表遗漏文本。
- [x] T01：处理 **Risky Choice**；保留实际段落、图表、例子、引文及相邻语义。
- [x] T02：处理 **Framing of Outcomes**；保留实际段落、图表、例子、引文及相邻语义。
- [x] T03：处理 **The Psychophysics of Chances**；保留实际段落、图表、例子、引文及相邻语义。
- [x] T04：处理 **Formulation Effects**；保留实际段落、图表、例子、引文及相邻语义。
- [x] T05：处理 **Transactions and Trades**；保留实际段落、图表、例子、引文及相邻语义。
- [x] T06：处理 **Losses and Costs**；保留实际段落、图表、例子、引文及相邻语义。
- [x] T07：处理 **Concluding Remarks**；保留实际段落、图表、例子、引文及相邻语义。
- [x] T08：处理 **References**；保留实际段落、图表、例子、引文及相邻语义。
- [x] 按原文顺序合稿，按[通用准则](../../TRANSLATION_STANDARDS.md)核验来源 ID 和覆盖数量，保存草稿及来源映射。
- [x] 草稿提交/保存与实际状态记录已核实，仍不得宣称 G2 已通过。

## G2｜译者自检与独立审校
- [x] 第一遍：全篇逐块对照，核实漏增误译、逻辑、否定、程度、概率、数字、引文、术语及图表原注。
- [x] 第二遍：脱离英文连续通读中文，检查逻辑、指代、语气与自然度；改写回查英文。
- [x] 第三遍：最终稿逐块回核，核查改写、图表、脚注与来源映射；记录真实哈希及覆盖范围。
- [x] 由未参与初译的另一审校者独立逐块英中对照；记录身份、依据、具体问题和覆盖范围。
- [x] 译者修订、独审复核、问题闭环、明确通过，写入 proofreading/appendix-b.md（真实来源/草稿/最终稿 SHA-256）。
- [x] 独立审校通过才晋级 translations/appendix-b.json；没有独审保持草稿，不勾选通过。

## G3–G5｜正式交付
- [x] G3：确认传播许可与内容完整性、目录和稳定定位，按实际篇章类型构建正式阅读内容；无独审/许可不发布。
- [x] G4：运行适用构建与全站检查，确认既有书籍正文、链接、离线能力未受影响；技术验证不代替语义验收。
- [x] G5：按实际分支提交，核对远端 SHA/文件及真实发布状态；同步 manifest、TODO 和书架。
  
## 本轮复核证据

- [逐篇复核记录](../proofreading/appendix-b.md) · 128 组 · 首轮 15 条记录已处理。
- 私人审定稿 SHA-256　`ba16db616908193cb1a19b5eb03e122c30e9453d40d0688b1ddad16153d8ea5c`
- [阅读页](../appendix-b.html) · [发布验收](./99-final-review.md) · 版本 `d0cd988257`。下文仅为初稿阶段的历史记录。

## 初稿证据（归档）
- 应译 / 已译 / 遗漏 / 重复 / 无来源译文：128 / 128 / 0 / 0 / 0（来源ID结构对齐；非逐块语义审校）。
- 附录正文127块（含27条参考文献与两幅图所对应的来源块）、独立原刊脚注1块；原文图片`445.jpg`和`449.jpg`已目视核对，中文译稿第11、48块保留说明与资源链接。
- 来源SHA-256：`b949a16bf9502df17f9ccd00bd930e9557870d3b0f3c8678428e804011ce9347`；草稿SHA-256：`89d1346ddf0f42def8aaf19f326726a145938944d51063cb3300ff8bbdccea84`；正式稿尚未生成。
- 私人来源：`/my-book/thinking-fast-and-slow/sources/appendix-b.json`；草稿：`/my-book/thinking-fast-and-slow/drafts/appendix-b.json`。
- 待核：第60块原文的85%与上文B选项80%可能有不一致；参考文献Erakar/Eraker、InformationProcessing拼写与原刊脚注1984年第34卷疑点，已照录并待独审确认。
- 三遍自检和独立审校：未开始；不得作为正式译稿对外发布。
- [初稿审校状态记录](../proofreading/appendix-b.md)。
