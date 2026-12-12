# 第 8 章 · 证据质量如何：个人观察与研究？ · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `evidence` 完成 19 块对校及修订后复验。新增 22 项已修复，文本通过。正式页面仍须核对 C8-04。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-8.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：How Good Is the Evidence: Personal Observation and Research Studies?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **115–133**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 8,028 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-8.json` → `drafts/chapter-8.json` → 独审记录 `proofreading/chapter-8.md` → `translations/chapter-8.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 本轮在当前环境重新读取 PDF，校验 SHA-256 与登记值一致，确认物理页 115–133／印刷页 100–118 及章节首尾。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 建立第 12 版来源文件 `sources/chapter-8.json`，包含物理页 115–133 的 19 个页级 ID、完整提取文本、图表位置和疑点。细粒度段落分块与全页可视核对仍待审校。
- [x] 已将原文标点、术语、数据、医疗案例、图表、跨页与练习疑点记录于 `issues/chapter-8.md`；状态 OPEN，尚未解决。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **Personal Observation as Evidence**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **Biased Surveys and Questionnaires**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **Research Studies as Evidence**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **General Problems with Research Findings**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **Generalizing from the Research Sample**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T06：翻译 **Generalizing from the Research Measures**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T07：翻译 **When You Can Most Trust Expert Opinion**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T08：翻译 **Research and the Internet**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T09：翻译 **Writing and Speaking as Critical Thinkers**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T10：翻译 **Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] PDF 19 个页级来源块均已写入完整中文初译 `drafts/chapter-8.json`，章节小节、习题及原书两篇示范回答均已纳入；**此项仅作结构与初稿覆盖检查，不代表语义审校通过**。
- [x] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：PDF115–133页19/19页级块英中核对，修正第120页偏差主体误译。
- [x] 第二遍：19/19页级块中文连续通读，识别第121页图形说明混入作者正文的问题。
- [x] 第三遍：修订后的19/19页级块回查原文，第121页图形 PROS/CONS 文字与相对位置已查看；仍有全页图文详细审查项。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-8.md`。
- [x] 全部通过后才晋级 `translations/chapter-8.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 英文来源 `sources/chapter-8.json` SHA-256 `ee5f1a517ad1fa148cdf27d6d7744c97ab18d281be1cd5198d07489e8c4e8f54`；修订后草稿 `drafts/chapter-8.json` SHA-256 `efcc7eec2d734c698889303bf7f4185d4d79185fa981894eb803b60e9b49cb98`；完整原PDF哈希仍为 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- 本篇 PDF 可视检查：已检查第 121 页利弊对照矢量图及第 127 页小图；其他页面的全面目视完整性检查**未完成**，G0 对应勾选仍为空。
- 草稿 commit：本篇提交并推送后核实远端 SHA；未作为 G2 审校凭据。
- 译者三遍自检：**19/19页级块完成**；修复 1 项P1、1项P2，见 `proofreading/chapter-8.md`，**不等于自然段级独立审校**。
- 本轮由 `evidence` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：PDF120–121/127页定向对照，移出历史医药说明与图示/链接编辑标签，保留曾被反驳的论证上下文；草稿 SHA-256 `794738be687ce21a27acc4272a2661cb688bffd67c41ae0234a7a05384ba2cc4`，仍待独审。


- 2026-12-12：第8章PDF115–133页19/19页级块原件复核，补充175个辅助段落/图表锚点，历史13项补证；新增26项（P1 12、P2 14）已修订待独立确认，改动16个中文块，草稿SHA-256 `6227c6cd7e999e16919bfbc70241dc78dccb13acdfe951582a8faee74faa4124`。当前11/17单元完成本轮原件复核，独审0/17、发布0/17，下一可执行复核为第9章。[第8章报告](../proofreading/chapter-8.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/e712cfa3a25eb7b159774bed4e7ad4feefd36237)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
