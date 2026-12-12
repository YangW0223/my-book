# 第 1 章 · 正确提问的益处与方法 · 第 12 版逐篇 TODO

- **状态**：未开始（无有效英文来源块、中文草稿、审校记录、正式译文及 HTML）。
- **英语原名**：The Benefit and Manner of Asking the Right Questions。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **16–30**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 6,159 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-1.json` → `drafts/chapter-1.json` → 独审记录 `proofreading/chapter-1.md` → `translations/chapter-1.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

- [ ] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [ ] 关闭 PDF 附加批注层，按[书内规则](../AGENTS.md)逐页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [ ] 创建此篇 `sources/chapter-1.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [ ] 按[来源映射规则](../sources/README.md)将每个应译块分配给一个任务，核对未列入书签的内容，记录排除项及理由。
- [ ] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

本章重点：区分弱式与强式批判性思维，保留练习、核心价值观和沟通环境三个下级标题。

- [ ] T00（PDF 第 16 页起）翻译章题、Learning Objectives 及首个小节前的引入内容。
- [ ] T01 翻译 **The Noisy, Confused World We Live In**（PDF 第 16 页起）。
- [ ] T02 翻译 **Experts Cannot Rescue Us, Despite What They Say**（PDF 第 18 页起）。
- [ ] T03 翻译 **The Necessity of Relying on Our Mind**（PDF 第 19 页起）。
- [ ] T04 翻译 **Critical Thinking to the Rescue**（PDF 第 19 页起）。
- [ ] T05 翻译 **The Sponge and Panning for Gold: Alternative Thinking Styles**（PDF 第 20 页起）。
- [ ] T06 翻译 **Weak-Sense and Strong-Sense Critical Thinking**（PDF 第 22 页起）、**The Importance of Practice**（下级标题，PDF 第 23 页起）。
- [ ] T07 翻译 **Critical Thinking and Other People**（PDF 第 24 页起）、**Primary Values of a Critical Thinker**（下级标题，PDF 第 25 页起）。
- [ ] T08 翻译 **Keeping the Conversation Going**（PDF 第 26 页起）、**Creating a Friendly Environment for Communication**（下级标题，PDF 第 28 页起）。
- [ ] T09 翻译 **Writing and Speaking as Critical Thinkers**（PDF 第 28 页起）。
- [ ] 按原书顺序合稿，逐项核对来源块 ID 与译文，确认缺失、重复及无来源项均为零，保存 `drafts/chapter-1.json`。
- [ ] 同步本篇 TODO、全书进度、manifest 和草稿检查记录，远端提交另行回读登记。

## G2｜三遍自检与不同审校者独立对校

- [ ] 第一遍：逐块核对语义忠实度，重点审查数据、否定、概率、反例、引用、限定语、理由与结论。
- [ ] 第二遍：不看英文连续通读中文，修复中文逻辑、指代、风格和段落衔接，再回查大幅改写处。
- [ ] 第三遍：最终逐块英中回核，复核图表中的文字、箭头、统计及练习题与示范回答。
- [ ] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [ ] 按[通用准则](../../TRANSLATION_STANDARDS.md)逐项分级、处理并复核。独审者核对最终稿 SHA-256 并明确通过，记录于 `proofreading/chapter-1.md`。
- [ ] 全部通过后才晋级 `translations/chapter-1.json`；无独审记录时保持草稿，严禁假装已正式发布。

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
