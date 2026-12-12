# 第 10 章 · 统计数据是否具有误导性？ · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `statistics` 完成 60 块对校及修订后复验。新增 8 项已修复，文本通过。正式页面仍须核对 C10-02、C10-SRC-01。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-10.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：Are Any Statistics Deceptive?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **148–157**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 3,782 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-10.json` → `drafts/chapter-10.json` → 独审记录 `proofreading/chapter-10.md` → `translations/chapter-10.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 本轮重开第 12 版 PDF，确认 SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`、物理页 148–157／印刷页 133–142 与章首尾。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 创建此篇 `sources/chapter-10.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 在 `issues/chapter-10.md` 记录 10 项含页码和原文块 ID 的待审问题；全部 OPEN，暂不解决。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **Unknowable and Biased Statistics**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **Confusing Averages**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **Measurement Errors**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **Concluding One Thing, Proving Another**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **Deceiving by Omitting Information**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T06：翻译 **Using Statistics in Your Writing**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T07：翻译 **Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 已将 60 个英文来源块对应中文初译整合至 `drafts/chapter-10.json`；仅核验 ID 和结构，语义审校尚未实施。
- [x] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：60/60块英中对照，核查平均数、测量误差、图表和章末统计练习。
- [x] 第二遍：60/60块中文通读，修复“至少”无来源扩写和译者图表备注混入正文。
- [x] 第三遍：PDF148–157页修订稿回核60/60块，查看第149页双轴对比柱状图和151页平均数表；其余视觉审核独审前仍待完成。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-10.md`。
- [x] 全部通过后才晋级 `translations/chapter-10.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 英文来源SHA-256 6c9681a26f82fce83eafb5a407aace5e8f7dba3e9820d2cce82a2d730a5cf792；修订中文草稿SHA-256 859008c333b957c216116ad1410c724ecf68216f1545ccf55b8eb5d794050f31，原PDF SHA已核实为第12版；报告见proofreading/chapter-10.md。
- 本篇 PDF 可视检查：未开展。
- 草稿 commit：无。
- 译者三遍自检：已完成60/60块，修订2处，12项OPEN独审待确认。
- 本轮由 `statistics` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：定向更正 `p154-004` 百分比分母、`p155-006/p156-002` 电视柜跨页重复、`p152-002` 限定与编辑说明，草稿SHA-256 `3b97b3f2ef043406b3d6de58fd156bc1fa9b19a827c00366624a3ca955e39755`；待独立审校。


- 2026-12-12：第10章PDF148–157页60/60块原件复核，13项历史补证；修订12项（新增9项、续修3项），改动16块，另登记原图疑点1项。新增[双柱图矢量坐标证据](../proofreading/chapter-10-chart-evidence.json)。草稿SHA-256 `57c5b60f1789ee0ddd564ca37cf7ff3f1686306f856433da68d1e88db5b697ba`。13/17单元本轮复核完成，独审0/17、发布0/17，下一可执行复核为第11章。[报告](../proofreading/chapter-10.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/c6d037422c8689e7a32e6c8825e0c52f5a1a2b9a)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
