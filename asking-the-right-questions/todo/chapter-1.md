# 第 1 章 · 正确提问的益处与方法 · 第 12 版逐篇 TODO

- **状态**：第 1 章 PDF 16–30 页 76/76 块已完成三遍译者自检；**独立审校未执行、仍为草稿，禁止正式发布**。见 [审校记录](../proofreading/chapter-1.md)。
- **英语原名**：The Benefit and Manner of Asking the Right Questions。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **16–30**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 6,159 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-1.json` → `drafts/chapter-1.json` → 独审记录 `proofreading/chapter-1.md` → `translations/chapter-1.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

- [x] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [ ] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 创建此篇 `sources/chapter-1.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **The Noisy, Confused World We Live In**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **Experts Cannot Rescue Us, Despite What They Say**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **The Necessity of Relying on Our Mind**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **Critical Thinking to the Rescue**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **The Sponge and Panning for Gold: Alternative Thinking Styles**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T06：翻译 **Weak-Sense and Strong-Sense Critical Thinking**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T07：翻译 **Critical Thinking and Other People**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T08：翻译 **Keeping the Conversation Going**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T09：翻译 **Writing and Speaking as Critical Thinkers**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 合并全部自然小节，确保每个实有英文来源块都有对应中文译文，不重不漏、顺序正确；保存 `drafts/chapter-1.json`。
- [ ] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：76/76 英中逐块回核，修复 only because／appropriate manner 等逻辑与程度问题。
- [x] 第二遍：76/76 块中文连续通读、跨页语义衔接与图文用语检查，修正 P1/P2 表达。
- [x] 第三遍：76/76 最终稿核对实际 PDF，第 20/22/27 页图文文字与出处已定位；原版历史疑点仍需独审。
- [ ] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [ ] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-1.md`。
- [ ] 全部通过后才晋级 `translations/chapter-1.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [ ] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [ ] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 待填执行证据

- 来源 `sources/chapter-1.json` SHA-256 `6305b7f06f1f6faa7cff7d9352dcf773a991d67c4a839b6c33c2b3c3fc11615f`；修订后草稿 `drafts/chapter-1.json` SHA-256 `6280d6a2f2616b8c17f2b751b8389c68daea6ea4b15cdb9d6cbffc3fe54ecfc0`；76/76 块 ID 一致，含版式块，独立审校待完成。
- 可视页检查：已查看 PDF 16–30 页整体版式，20、22、27 页图表逐页高分辨率检查；尚未执行整章图文的正式完整性验收，故 G0 全面可视检查仍保持未勾选。
- 草稿 commit：本次提交后记录到 GitHub 历史；不代表独立审校或 G5 正式发布完成。
- 译者三遍自检：**已完成 76/76 块**，修订 6 个来源 ID；详细问题、原文依据与 SHA-256 见 `proofreading/chapter-1.md`。
- 独立审校者及通过结论：无。
- 正式发布：无。

- 2026-12-12：局部对照第18页 `p18-003/p18-004` 修订2处，草稿SHA-256 `9ced9f3f242196afcf5f2ff5f8b7d907ade576de303d0af31d4465fc6695b2b8`；未当作独立全章审校。

## 2026-12-12 · 审前复核补充

- 已核实p30-002的2009/2014电影演员信息不一致（外部官方演员名单），保留原书人名，独审时再决定译注；p26-002英文原件疑点保留OPEN。
- 已调整p22-008`alcoholism`译名为“酒精成瘾”，详细出处见[preflight-chapter-1.md](../proofreading/preflight-chapter-1.md)，草稿新SHA-256 `e37e7f6a94c21e7878738f9d62ec709986a61b11f1da5520a46df6a4ae0712dc`。
- **独立审校任务继续保持未勾选；内容修订只发生在drafts中。**
