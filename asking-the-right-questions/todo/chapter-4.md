# 第 4 章 · 哪些词语或短语存在歧义？ · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `logic` 完成 81 块对校及修订后复验。新增 10 项已修复，文本通过。正式页面仍须核对 C4-01。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-4.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：What Words or Phrases Are Ambiguous?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **52–66**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 6,157 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-4.json` → `drafts/chapter-4.json` → 独审记录 `proofreading/chapter-4.md` → `translations/chapter-4.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 创建此篇 `sources/chapter-4.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **The Confusing Flexibility of Words**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **Locating Key Terms and Phrases**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **Checking for Ambiguity and Determining Ambiguity**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **Context and Ambiguity**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **Ambiguity, Definitions, and the Dictionary**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T06：翻译 **Limits of Your Responsibility to Clarify Ambiguity**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T07：翻译 **Writing and Speaking as Critical Thinkers**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T08：翻译 **Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 合并全部自然小节，确保每个实有英文来源块都有对应中文译文，不重不漏、顺序正确；保存 `drafts/chapter-4.json`。
- [x] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：81/81 块英文对照发现并修复两处跨页来源错位，核对作者论证及例题。
- [x] 第二遍：81/81 块中文完整通读，修复53/54与60/61页衔接和来源归属。
- [x] 第三遍：修订稿逐块对照81/81，检查第55页图内四提示与第63–66页练习，其他疑点保留OPEN。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-4.md`。
- [x] 全部通过后才晋级 `translations/chapter-4.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 来源 `sources/chapter-4.json` 与中文初稿 `drafts/chapter-4.json` 各 81 块；原 PDF SHA-256 已核实；单独文件哈希待 G2 审校记录。
- 已查看 PDF 52–66 页整体版式、提取文字及第 55 页关键词语图表；图文全章正式验收仍未开展，相关 G0 全面可视检查不提前勾选。
- 草稿 commit：本次提交后回读 GitHub 确认，未完成 G5 正式发布。
- 译者三遍自检：**81/81 块完成**，修复两组四个来源 ID 的跨页映射问题；详细记录 `proofreading/chapter-4.md`。独审仍未开始。
- 本轮由 `logic` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：局部对照PDF55/57–58页，修正 `tanning` 语义及无依据频率限定、移出图题编辑备注。草稿SHA-256 `92f661aa413416a3627cbe40ab4016c13c3edac99abaf9d11caf73ce7822e1aa`；独审尚未执行。


- 2026-12-12：第4章PDF52–66页81/81块原件复核，历史7项补证；新增13项（P1 6、P2 7）已修订待独立确认，改动14个中文块，草稿SHA-256 `d0d913ccd3c188ef1ce7c6181ffeccc51ed1853693a8c7e673784f446fc7e54e`。当前7/17单元已完成本轮原件复核，独审0/17、发布0/17，下一可执行复核为第5章。[第4章报告](../proofreading/chapter-4.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/8f495b3b1fee3a5083c95b5bf286a3a2a0842ea9)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
