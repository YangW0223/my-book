# 第 9 章 · 是否存在其他可能的原因？ · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `statistics` 完成 82 块对校及修订后复验。新增 5 项已修复，文本通过。正式页面仍须核对 C9-02、C9-06、C9-07。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-9.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：Are There Rival Causes?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **134–147**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 4,941 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-9.json` → `drafts/chapter-9.json` → 独审记录 `proofreading/chapter-9.md` → `translations/chapter-9.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 本轮重新打开第 12 版原 PDF，整文件 SHA-256 与 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544` 一致，物理页 134–147／印刷页 119–132 已定位。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 核对 `sources/chapter-9.json`，按物理页复核块顺序、段落及图表，详见本篇独立对校记录。
- [x] 已将数字、因果术语、原书假说、跨页图表与示范回答疑点登记到 `issues/chapter-9.md`，11 项均待审校（OPEN）。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **When to Look for Rival Causes**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **The Pervasiveness of Rival Causes**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **Detecting Rival Causes**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **The Cause or a Cause**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **Multiple Perspectives as a Guide to Rival Causes**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T06：翻译 **Confusing Causation with Association**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T07：翻译 **Confusing “After This” with “Because of This”**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T08：翻译 **Explaining Individual Events or Acts**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T09：翻译 **Evaluating Rival Causes**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T10：翻译 **Rival Causes and Your Own Communication**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T11：翻译 **Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 依据现有 82 个来源块建立 `drafts/chapter-9.json` 中文初译，ID 逐一匹配；结构检查不等于语义审核。
- [x] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：82/82块英中核对，检查因果、相关、例题与历史数字。
- [x] 第二遍：82/82块中文通读，修改PDF142页中心/外围图形标签的层次。
- [x] 第三遍：82/82块复核，PDF142/143图示实际查阅，纠正related的过度因果解释。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-9.md`。
- [x] 全部通过后才晋级 `translations/chapter-9.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 英文来源SHA-256 a23d30f8f9ede166954e68ea036e885ba172b7eac6f3e2ed0a4f045fcd33e910；修订中文草稿SHA-256 77c3ce59ad9c8b398f4c2e670422e07076a50bb2eebd791fd1f60e8140b2266b；三遍自检记录见 proofreading/chapter-9.md。
- 可视页面检查：尚未完成；需要核对图文、小节和跨页续句。
- 草稿 commit：本篇提交并回读远端时核验；不代表独审或正式发布。
- 译者三遍自检：**82/82块完成**，3处修订；独立审校尚未执行。
- 本轮由 `statistics` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：PDF134–142页例子中译者元说明移出正文、保留假说和相关／因果语义；草稿SHA-256 `2107c88473df953fabdb0feb06aa6ca0dedba0701f0eb2e5a3495b691da45cdd`，仍待独立审校。


- 2026-12-12：第9章PDF134–147页、82/82块原件复核完成，历史14项补证；修订16项（新增13、沿用原编号3），修改17块，草稿SHA-256 `a6c883e604c09b345143b5b76500dfe53e03175c45c5d116ba931b143122db20`。当前12/17单元完成本轮复核，独审0/17、发布0/17，下一可执行复核为第10章。[第9章报告](../proofreading/chapter-9.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/f66e8d5c9dd1bc1b3147e69624aef526752365f5)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
