# 第 9 章 · 是否存在其他可能的原因？ · 第 12 版逐篇 TODO

- **状态**：未开始（无有效英文来源块、中文草稿、审校记录、正式译文及 HTML）。
- **英语原名**：Are There Rival Causes?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **134–147**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 4,941 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-9.json` → `drafts/chapter-9.json` → 独审记录 `proofreading/chapter-9.md` → `translations/chapter-9.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

- [ ] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [ ] 关闭 PDF 附加批注层，按[书内规则](../AGENTS.md)逐页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [ ] 创建此篇 `sources/chapter-9.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [ ] 按[来源映射规则](../sources/README.md)将每个应译块分配给一个任务，核对未列入书签的内容，记录排除项及理由。
- [ ] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

本章重点：区分相关、先后与因果，保留其他可能原因及其评价标准。

- [ ] T00（PDF 第 134 页起）翻译章题、Learning Objectives 及首个小节前的引入内容。
- [ ] T01 翻译 **When to Look for Rival Causes**（PDF 第 135 页起）。
- [ ] T02 翻译 **The Pervasiveness of Rival Causes**（PDF 第 136 页起）。
- [ ] T03 翻译 **Detecting Rival Causes**（PDF 第 137 页起）。
- [ ] T04 翻译 **The Cause or a Cause**（PDF 第 137 页起）。
- [ ] T05 翻译 **Multiple Perspectives as a Guide to Rival Causes**（PDF 第 138 页起）。
- [ ] T06 翻译 **Confusing Causation with Association**（PDF 第 139 页起）。
- [ ] T07 翻译 **Confusing “After This” with “Because of This”**（PDF 第 140 页起）。
- [ ] T08 翻译 **Explaining Individual Events or Acts**（PDF 第 141 页起）。
- [ ] T09 翻译 **Evaluating Rival Causes**（PDF 第 142 页起）。
- [ ] T10 翻译 **Rival Causes and Your Own Communication**（PDF 第 142 页起）、**Exploring Potential Causes**（下级标题，PDF 第 143 页起）。
- [ ] T11 翻译 **Practice Exercises**（PDF 第 144 页起）、**Sample Responses**（PDF 第 145 页起）。
- [ ] 按原书顺序合稿，逐项核对来源块 ID 与译文，确认缺失、重复及无来源项均为零，保存 `drafts/chapter-9.json`。
- [ ] 同步本篇 TODO、全书进度、manifest 和草稿检查记录，远端提交另行回读登记。

## G2｜三遍自检与不同审校者独立对校

- [ ] 第一遍：逐块核对语义忠实度，重点审查数据、否定、概率、反例、引用、限定语、理由与结论。
- [ ] 第二遍：不看英文连续通读中文，修复中文逻辑、指代、风格和段落衔接，再回查大幅改写处。
- [ ] 第三遍：最终逐块英中回核，复核图表中的文字、箭头、统计及练习题与示范回答。
- [ ] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [ ] 按[通用准则](../../TRANSLATION_STANDARDS.md)逐项分级、处理并复核。独审者核对最终稿 SHA-256 并明确通过，记录于 `proofreading/chapter-9.md`。
- [ ] 全部通过后才晋级 `translations/chapter-9.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [ ] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [ ] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：按[分支策略](../translation-plan.md)核对本篇交付范围，回读 GitHub 目标分支、提交、文件和目录。
- [ ] 核实 main 合并结果与实际阅读入口，再同步全书 TODO、计划、manifest 和书架的发布状态。

## 待填执行证据

- 当前源/稿实际 SHA：未生成。
- 本篇 PDF 可视检查：未开展。
- 来源块 / 已译块 / 缺失 / 重复 / 无来源项：未统计。
- 交审分支及草稿 commit：无。
- 译者三遍自检：未开始。
- 独立审校者及通过结论：无。
- 问题处理、复核记录及最终稿 SHA-256：无。
- 正式分支提交 / 部署验证：无。
