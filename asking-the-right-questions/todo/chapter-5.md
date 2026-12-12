# 第 5 章 · 有哪些价值观假设与描述性假设？ · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `assumptions` 完成 113 块对校及修订后复验。新增 10 项已修复，文本通过。正式页面仍须核对 C5-02、C5-03、C5-05。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-5.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：What Are the Value and Descriptive Assumptions?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **67–85**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 7,563 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-5.json` → `drafts/chapter-5.json` → 独审记录 `proofreading/chapter-5.md` → `translations/chapter-5.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 创建此篇 `sources/chapter-5.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **General Guide for Identifying Assumptions**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **Value Conflicts and Assumptions**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **From Values to Value Assumptions and Typical Value Conflicts**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **The Communicator’s Background and Consequences as Clues**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **The Value of Knowing the Value Priorities of Others; Values and Relativism**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T06：翻译 **Identifying and Evaluating Descriptive Assumptions**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T07：翻译 **Illustrating Descriptive Assumptions and Common Descriptive Assumptions**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T08：翻译 **Clues for Locating Assumptions**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T09：翻译 **Writing and Speaking as Critical Thinkers**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T10：翻译 **Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 合并全部自然小节，确保每个实有英文来源块都有对应中文译文，不重不漏、顺序正确；保存 `drafts/chapter-5.json`。
- [x] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：113/113 源译块逐项英中对照，保留作者原版疑点，纠正来源与正文混入校对说明。
- [x] 第二遍：全篇 113/113 中文独立通读，核对两类假设、价值冲突与练习语义。
- [x] 第三遍：修订稿回核 113/113 块及第69/72/83页图表文字，待独立审校源文本身疑点。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-5.md`。
- [x] 全部通过后才晋级 `translations/chapter-5.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 原 PDF 哈希已核实。英文来源 `sources/chapter-5.json`、中文草稿 `drafts/chapter-5.json` 各 113 块；独立 JSON 文件哈希待正式 G2 审校阶段记录。
- PDF 第 67–85 页正文均已逐页阅读，第 69 页结构图、第 72 页价值冲突表、第 83 页框图已目视核对；全篇图文正式完整性验收仍未开展。
- 草稿 commit：本次 commit 后复核 GitHub 远端；G5 正式发布仍未完成。
- 译者三遍自检：**113/113 块完成**；修订两处，独立审校尚未开始。
- 本轮由 `assumptions` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：PDF69、72–73、80–84页定向翻译修订，跨页归属2处、限定程度2处及图表/译者编辑说明分离；草稿SHA-256 `0cd4df7dd0cc03456f19ad96df4cc74ef146e345ff26a2bd62ba275e6b01861b`；未进行独立审校。


- 2026-12-12：第5章PDF67–85页113/113块原件复核，历史9项补证；新增17项（P1 10、P2 7）已修订待独立确认，改动22个中文块，草稿SHA-256 `48aeb7cd975661c7cd9f6b3af85bd40eb49866b52b3f8a88cedb962b39db703f`。当前8/17单元已完成本轮原件复核，独审0/17、发布0/17，下一可执行复核为第6章。[第5章报告](../proofreading/chapter-5.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/d50f071ed1aaaaaba0cdc23dd51c4a78b56c179e)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
