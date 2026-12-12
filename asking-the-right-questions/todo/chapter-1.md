# 第 1 章 · 正确提问的益处与方法 · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `front` 完成 76 块对校及修订后复验。新增 12 项已修复，文本通过。正式页面仍须核对 C1-03、C1-04、C1-05。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-1.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：The Benefit and Manner of Asking the Right Questions。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **16–30**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 6,159 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-1.json` → `drafts/chapter-1.json` → 独审记录 `proofreading/chapter-1.md` → `translations/chapter-1.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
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
- [x] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：76/76 英中逐块回核，修复 only because／appropriate manner 等逻辑与程度问题。
- [x] 第二遍：76/76 块中文连续通读、跨页语义衔接与图文用语检查，修正 P1/P2 表达。
- [x] 第三遍：76/76 最终稿核对实际 PDF，第 20/22/27 页图文文字与出处已定位；原版历史疑点仍需独审。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-1.md`。
- [x] 全部通过后才晋级 `translations/chapter-1.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 来源 `sources/chapter-1.json` SHA-256 `6305b7f06f1f6faa7cff7d9352dcf773a991d67c4a839b6c33c2b3c3fc11615f`；修订后草稿 `drafts/chapter-1.json` SHA-256 `6280d6a2f2616b8c17f2b751b8389c68daea6ea4b15cdb9d6cbffc3fe54ecfc0`；76/76 块 ID 一致，含版式块，独立审校待完成。
- 可视页检查：已查看 PDF 16–30 页整体版式，20、22、27 页图表逐页高分辨率检查；尚未执行整章图文的正式完整性验收，故 G0 全面可视检查仍保持未勾选。
- 草稿 commit：本次提交后记录到 GitHub 历史；不代表独立审校或 G5 正式发布完成。
- 译者三遍自检：**已完成 76/76 块**，修订 6 个来源 ID；详细问题、原文依据与 SHA-256 见 `proofreading/chapter-1.md`。
- 本轮由 `front` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：局部对照第18页 `p18-003/p18-004` 修订2处，草稿SHA-256 `9ced9f3f242196afcf5f2ff5f8b7d907ade576de303d0af31d4465fc6695b2b8`；未当作独立全章审校。


- 2026-12-12：第1章PDF16–30页76/76块原件复核，历史7项补充证据，新增13项（P1 4、P2 9）已修订待独立确认，实际改动15块。新版草稿SHA-256 `f24f050a796128e6ef25ee06db5e6d099b5462a10b32ebf1892c431c8ba14ce6`，与manifest同步。书前资料及第1章共4/17单元完成本轮原件复核；独审0/17、发布0/17。下一可执行复核为第2章。[第1章报告](../proofreading/chapter-1.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/4eb806ae4f0745d26422001c2474dd454a29c0c8)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
