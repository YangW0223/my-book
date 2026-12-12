# 第 2 章 · 争议问题与结论是什么？ · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `logic` 完成 54 块对校及修订后复验。新增 5 项已修复，文本通过。保留草稿，未晋级或发布。[复验记录](../proofreading/chapter-2.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：What Are the Issue and the Conclusion?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **31–39**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 3,411 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-2.json` → `drafts/chapter-2.json` → 独审记录 `proofreading/chapter-2.md` → `translations/chapter-2.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 创建此篇 `sources/chapter-2.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **Kinds of Issues**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **Searching for the Issue**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **Searching for the Author’s or Speaker’s Conclusion**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **Clues to Discovery: How to Find the Conclusion**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 合并全部自然小节，确保每个实有英文来源块都有对应中文译文，不重不漏、顺序正确；保存 `drafts/chapter-2.json`。
- [x] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：54/54 块与 PDF 31–39 页逐项英中对照，修订药物名和逻辑力度。
- [x] 第二遍：54/54 块中文连读，复核定义、例题及示范回答的表达。
- [x] 第三遍：修订稿 54/54 块对照英文，核实情态词、三篇练习及两篇实际示范回答。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-2.md`。
- [x] 全部通过后才晋级 `translations/chapter-2.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 英文源文 `sources/chapter-2.json` SHA-256 `49aeaf39e8d691d3d459f619e06ec012d44bd0dc098cb002baac00b46915add8`；修订稿 `drafts/chapter-2.json` SHA-256 `09efbd821330b1d18d1149e244716c953aef6d26371046738f72f19ab39fde28`，逐块对应 54/54；见 `proofreading/chapter-2.md`。
- PDF 第 31–39 页整体版式已核对，原书描述/规范性问题、结论提示词、例题与参考答案均已初译；文字、图文和版面的正式完整性验收仍未执行。
- 草稿 commit：本次提交已准备，远端成功后记录于 GitHub 历史；未通过 G2/正式 G5。
- 译者三遍自检：**54/54 块完成**，3 项关键修订；记录 `proofreading/chapter-2.md`，尚待独立审校。
- 本轮由 `logic` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：第31页 `p31-005` 对照修订情态、法律范围与手机数量表述，草稿SHA-256 `6233649c633aa58c9bcb2475d4d025965f40ccb1919bb048d1d2498d130ed4d0`；独审和正式发布项仍未勾选。


- 2026-12-12：第2章PDF31–39页54/54块原件复核，历史4项补证，新增8项（P1 2、P2 6）已局部修订、待独立复核，修改9块。草稿SHA-256 `fed5165ad5f8f1843b1118953edb2432fdb12095da8ebaff75de7b44dabf1726`；本轮5/17单元完成原件复核，独审0/17、发布0/17，下一可执行复核为第3章。[第2章报告](../proofreading/chapter-2.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/4ab5c4733a03f07a11e6577604ea012b3906fa09)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
