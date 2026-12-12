# 第 12 章 · 可以得出哪些合理结论？ · 第 12 版逐篇 TODO

- **状态**：PDF 第 170–177 页的英文来源块已建立，但未完成视觉检查和中文初译；G1、G2、G3、G4、G5 均未完成。
- **英语原名**：What Reasonable Conclusions Are Possible?。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **170–177**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 2,689 英文词（仅用于规划）。
- **预期产物**：`sources/chapter-12.json` → `drafts/chapter-12.json` → 独审记录 `proofreading/chapter-12.md` → `translations/chapter-12.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

- [ ] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [ ] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [ ] 创建此篇 `sources/chapter-12.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [ ] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

- [ ] T01：翻译 **Dichotomous Thinking: Impediment to Considering Multiple Conclusions**，逐块核对原文上下文，保留论证功能与图文关系。
- [ ] T02：翻译 **Grey Thinking: Two Sides or Many?**，逐块核对原文上下文，保留论证功能与图文关系。
- [ ] T03：翻译 **Productivity of If-Clauses**，逐块核对原文上下文，保留论证功能与图文关系。
- [ ] T04：翻译 **The Liberating Effect of Recognizing Alternative Conclusions**，逐块核对原文上下文，保留论证功能与图文关系。
- [ ] T05：翻译 **Summary, Practice Exercises and Sample Responses**，逐块核对原文上下文，保留论证功能与图文关系。
- [ ] 合并全部自然小节，确保每个实有英文来源块都有对应中文译文，不重不漏、顺序正确；保存 `drafts/chapter-12.json`。
- [ ] 更新本篇 TODO、全书进度与 manifest 的**真实**草稿状态；确认草稿远端存在后才标记本篇已提交。

## G2｜三遍自检与不同审校者独立对校

- [ ] 第一遍：逐块核对语义忠实度，重点审查数据、否定、概率、反例、引用、限定语、理由与结论。
- [ ] 第二遍：不看英文连续通读中文，修复中文逻辑、指代、风格和段落衔接，再回查大幅改写处。
- [ ] 第三遍：最终逐块英中回核，复核图表中的文字、箭头、统计及练习题与示范回答。
- [ ] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [ ] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/chapter-12.md`。
- [ ] 全部通过后才晋级 `translations/chapter-12.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [ ] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [ ] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 待填执行证据

- 来源 `sources/chapter-12.json` 已建立，共 44 英文块；中文草稿不存在，后续须依据第 12 版完整翻译。
- 本篇 PDF 可视检查：未开展。
- 草稿 commit：无。
- 译者三遍自检：未开始。
- 独立审校者及通过结论：无。
- 正式发布：无。
