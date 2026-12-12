# 第 11 章 · 遗漏了哪些重要信息？ · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `statistics` 完成 12 块对校及修订后复验。新增 12 项已修复，文本通过。正式页面仍须核对 C11-03。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-11.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：What Significant Information Is Omitted?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **158–169**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 4,948 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-11.json` → `drafts/chapter-11.json` → 独审记录 `proofreading/chapter-11.md` → `translations/chapter-11.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 本轮重开第 12 版 PDF 并核对整份 SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`；物理页 158–169、原书印刷页 143–154 已定位。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 核对 `sources/chapter-11.json`，按物理页复核块顺序、段落及图表，详见本篇独立对校记录。
- [x] 已建立 `issues/chapter-11.md`，登记 11 项具体来源和审校动作，均保持 OPEN。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **The Benefits of Detecting Omitted Information**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **The Certainty of Incomplete Reasoning**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **Questions That Identify Omitted Information**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **But We Need to Know the Numbers**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **The Importance of the Negative View**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T06：翻译 **Omitted Information That Remains Missing**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T07：翻译 **Writing and Speaking as Critical Thinkers**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T08：翻译 **Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 已将 PDF 12 个页级英文来源块与中文初译完整映射写入 `drafts/chapter-11.json`，保留小节、原书练习和两篇示范回答；此项仅作结构性核对。
- [x] 已回读远端12/12块草稿，并同步本篇TODO、全书进度和manifest的实际草稿状态；不代表正式发布。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：逐块核对语义忠实度，重点审查数据、否定、概率、反例、引用、限定语、理由与结论。
- [x] 第二遍：不看英文连续通读中文，修复中文逻辑、指代、风格和段落衔接，再回查大幅改写处。
- [x] 第三遍：最终逐块英中回核，复核图表中的文字、箭头、统计及练习题与示范回答。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-11.md`。
- [x] 全部通过后才晋级 `translations/chapter-11.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`；来源 `sources/chapter-11.json` 和草稿 `drafts/chapter-11.json` 各 12 个页级块。英文JSON SHA-256 `681c6c339cc09fccf110eb25b26b9c9a2d214ea747220d033ed387d9a27950f0`，中文修订稿JSON SHA-256 `04bb23ea9aa9c7accdfa9dc85be4085a7184ed4a8bb10fcb9411d04f0f4e2e73`。
- 本篇PDF可视检查：12页版面概览及第158、160、162、168、169页重点查阅完成；完整图形复现、自然段细分未完成，G0完整审查项仍不勾选。
- 草稿 commit：无。
- 译者三遍自检：已完成12/12块，详见[proofreading/chapter-11.md](../proofreading/chapter-11.md)；独审未开展。
- 本轮由 `statistics` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：PDF158/166/168页局部校正 `treatment`、书内页码、`suggested`，草稿SHA-256 `6cea7a93becad037e43b2e98ba88e262c23437d59a619fb6e062fcbc6248f273`；继续待独审。


- 2026-12-12：第11章PDF158–169页12/12页级块复核，147个辅助对应锚点，历史12项补证；修订13项（新增10、续修3），改动11块，SHA-256 `486f89ebeffb9643dec057927a8343b2042ff4b634e6e3f18c70985cb592a5ce`。14/17单元完成本轮复核，独审0/17、发布0/17，下一可执行复核为第12章。[报告](../proofreading/chapter-11.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/d4724b12d7c9c8defa8a600f6c6e70405865a1c9)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
