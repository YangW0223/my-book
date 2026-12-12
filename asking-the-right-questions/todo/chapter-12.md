# 第 12 章 · 可以得出哪些合理结论？ · 第 12 版逐篇 TODO

- **状态**：第 12 版 PDF 170–177 页的 44 个中英来源块完成初译；已完成PDF8页版面查看及44/44块译者三遍文本自检；独立审校、正式发布及图形正式复现尚未完成。问题见 [issues/chapter-12.md](../issues/chapter-12.md)。
- **英语原名**：What Reasonable Conclusions Are Possible?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **170–177**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 2,689 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-12.json` → `drafts/chapter-12.json` → 独审记录 `proofreading/chapter-12.md` → `translations/chapter-12.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

- [x] 本轮已核对第 12 版 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`，物理页 170–177／印刷页 155–162 的版次与边界。
- [ ] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [ ] 创建此篇 `sources/chapter-12.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 记录翻译疑点 `issues/chapter-12.md` 共 9 项，均为待审校（OPEN），未解决。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **Dichotomous Thinking: Impediment to Considering Multiple Conclusions**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **Grey Thinking: Two Sides or Many?**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T03：翻译 **Productivity of If-Clauses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T04：翻译 **The Liberating Effect of Recognizing Alternative Conclusions**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T05：翻译 **Summary, Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 根据现存的 44 个英文原文块建立 44 个中文初译块，保存 `drafts/chapter-12.json`；结构校验不等于语义审核。
- [x] 已确认GitHub远端存在44/44源译块，并同步本篇TODO、全书索引及manifest为“译者三遍自检完成，待独审”；不视为已正式发布。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：逐块核对语义忠实度，重点审查数据、否定、概率、反例、引用、限定语、理由与结论。
- [x] 第二遍：不看英文连续通读中文，修复中文逻辑、指代、风格和段落衔接，再回查大幅改写处。
- [x] 第三遍：最终逐块英中回核，复核图表中的文字、箭头、统计及练习题与示范回答。
- [ ] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [ ] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-12.md`。
- [ ] 全部通过后才晋级 `translations/chapter-12.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [ ] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [ ] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 待填执行证据

- 来源`sources/chapter-12.json`44英文块、中文`drafts/chapter-12.json`44译文块均实际存在。源SHA-256 `91e1680f36f667e976074be781d224b56aad1aada307b4ba9d6dcbc6578b3957`；修订草稿SHA-256 `5276b878dda21e72acaad0f10408b9cb3429f60c9067bf9c3f25cf70596802f4`。
- 本篇PDF可视检查：已查看第170–177页8页版面，重点放大第173、175页五项政策条件和三种儿童广告替代结论；正式排版复现及独立图表审校尚待进行。
- 草稿 commit：无。
- 译者三遍自检：已完成44/44文本块，见[proofreading/chapter-12.md](../proofreading/chapter-12.md)；独审尚未开展。
- 独立审校者及通过结论：无。
- 正式发布：无。

- 2026-12-12：定向修订第12章 `p175-002` 企业法律人格条件句及 `p170-008` 页码，SHA-256 `c9e02c504067a1b2150a7c6d9f9cf3dddd33b0cd2288e61e967045af89d1e253`，仍待独审。


- 2026-12-12：第12章PDF170–177页44/44块复核，历史10项补证；修订10项（新增7、续修3），改动10块，SHA-256 `db7fefd761da3dcb90c58369e155e267a1a37214be0feb5fba6a3461d8857525`。15/17单元完成本轮复核，独审0/17、发布0/17，下一可执行复核为第13章。[报告](../proofreading/chapter-12.md)。
