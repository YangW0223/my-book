# 第 3 章 · 理由是什么？ · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `logic` 完成 65 块对校及修订后复验。新增 8 项已修复，文本通过。正式页面仍须核对 C3-02、C3-03。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-3.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：What Are the Reasons?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **40–51**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 4,281 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-3.json` → `drafts/chapter-3.json` → 独审记录 `proofreading/chapter-3.md` → `translations/chapter-3.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 创建此篇 `sources/chapter-3.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **Initiating the Questioning Process**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **Words That Identify Reasons**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **Keeping the Reasons and Conclusions Straight**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **Reasons First, Then Conclusions**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **Writing and Speaking as Critical Thinkers**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T06：翻译 **Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 合并全部自然小节，确保每个实有英文来源块都有对应中文译文，不重不漏、顺序正确；保存 `drafts/chapter-3.json`。
- [x] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：65/65 块英中逐项对照实际 PDF，修订 warrants、severely changed 等语义。
- [x] 第二遍：完整中文连读 65/65 块，核对理由与证据层次、例题和中文衔接。
- [x] 第三遍：修订稿 65/65 块回核原 PDF，检查第 42/45 页图文、三篇练习与两篇原有示范答案。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-3.md`。
- [x] 全部通过后才晋级 `translations/chapter-3.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 英文来源 `sources/chapter-3.json` SHA-256 `9dbdb2783ab9a11c9c3796fbf692e730ed5f4dba6c939935f4ebe49972125a86`；修订后中文草稿 `drafts/chapter-3.json` SHA-256 `81ad3661bf99526f081f20cb89da8acc91dc77f24f66e1f04c3eba3c7c1743b2`，65/65 块对应。
- PDF 40–51 页整体布局已查看，第 42 页论证结构图、第 45 页受控推理漫画已高分辨率核对并翻译图中文字；完整正文图文的正式审校仍待开展。
- 草稿 commit：本次 GitHub 提交成功后在远端核实；G5 正式发布仍未完成。
- 译者三遍自检：**65/65 块完成**；4 处修订及完整证据见 `proofreading/chapter-3.md`，独审未执行。
- 本轮由 `logic` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：PDF42/45页六个源块局部复核，统一 managed reasoning 术语与图题标注，草稿SHA-256 `4d08c1799fd6762acd1f43df22fb53d5a171301e95b7af214a880e87365a3508`；未独立审校、未晋级。


- 2026-12-12：第3章PDF40–51页65/65块原件复核，历史5项补证；新增11项（P1 4、P2 7）已修订待独立确认，改动10个中文块及一处图像中文元数据，源／草稿SHA-256 `dc14f81d018353fdfea1b7215790d7ac9918ea205f1de859e4840950295624d3` / `1a5666ca3a5cf34c34adbc73bfdd419cad82c788bbbc658ca9257fc674bda76e`。当前6/17单元已完成本轮原件复核，独审0/17、发布0/17，下一可执行复核为第4章。[第3章报告](../proofreading/chapter-3.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/dad686d08b23a851704b7597f6a1e14f7adee02c)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
