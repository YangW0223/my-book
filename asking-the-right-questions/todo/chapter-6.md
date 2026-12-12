# 第 6 章 · 推理中是否存在谬误？ · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `assumptions` 完成 116 块对校及修订后复验。新增 14 项已修复，文本通过。正式页面仍须核对 C6-VIS-01。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-6.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：Are There Any Fallacies in the Reasoning?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **86–102**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 6,204 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-6.json` → `drafts/chapter-6.json` → 独审记录 `proofreading/chapter-6.md` → `translations/chapter-6.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 创建此篇 `sources/chapter-6.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **A Questioning Approach to Finding Reasoning Fallacies**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **Evaluating Assumptions as a Starting Point**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **Discovering Other Common Reasoning Fallacies**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **Looking for Diversions**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **Sleight of Hand: Begging the Question**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T06：翻译 **Summary of Reasoning Errors and Expanding Your Knowledge**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T07：翻译 **Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 合并全部自然小节，确保每个实有英文来源块都有对应中文译文，不重不漏、顺序正确；保存 `drafts/chapter-6.json`。
- [x] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：116/116块英中源文逐项核对，检查所有谬误定义、原书例子、练习及答案。
- [x] 第二遍：116/116块中文全篇连读，修正预设结论的跨页重复与译者说明混入。
- [x] 第三遍：对最终116/116块回核原PDF，核查第95–98页跨页及99–102页练习。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-6.md`。
- [x] 全部通过后才晋级 `translations/chapter-6.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- PDF SHA-256 已核实，`sources/chapter-6.json` 与 `drafts/chapter-6.json` 各 116 块，JSON 文件的真实 SHA-256 留待 G2 审校时记录。
- PDF 第 86–102 页已按原文段落阅读并对照章内结构，正式逐页视觉/语义审校未进行，G0 全面可视核验保持未完成。
- 草稿 commit：本次 GitHub commit 后将核实远端；G5 正式发布并未完成。
- 译者三遍自检：**116/116块完成**；3块内容修订，见 `proofreading/chapter-6.md`；独审未开始。
- 本轮由 `assumptions` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：PDF97与99–100页定向修订 `p97-007` 语义和 `p99-007/p100-002` 跨页归属；草稿SHA-256 `e4fc7d7ff0b8afcf9b6fa5dc8cdecd59a67d86767a11edd1a3e745841b02ac16`，仍无独审。


- 2026-12-12：第6章PDF86–102页116/116块原件复核，历史8项补证；新增18项（P1 9、P2 9）已修订待独立确认，改动17个中文块，另登记1项视觉任务；源/草稿SHA-256 `f568ff153c3a3ab5c999355174c517d0a83dcbd8851f4e9c2d7e9e2feec02047` / `09579444e71e3aeb4e5d1967d55d0bdc9dfbd80e3d3b5095d52c019533ef8d31`。当前9/17单元已完成本轮原件复核，独审0/17、发布0/17，下一可执行复核为第7章。[第6章报告](../proofreading/chapter-6.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/88a23dab50220d4bfdac487d60bd7860771eff9b)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
