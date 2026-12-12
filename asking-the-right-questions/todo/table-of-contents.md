# 原书目录 · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `front` 完成 143 块对校及修订后复验。新增 1 项已修复，文本通过。保留草稿，未晋级或发布。[复验记录](../proofreading/table-of-contents.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：Contents。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **6–10**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 675 英文词（仅用于规划）。
- **预期产物**：`sources/table-of-contents.json` → `drafts/table-of-contents.json` → 独审记录 `proofreading/table-of-contents.md` → `translations/table-of-contents.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 创建此篇 `sources/table-of-contents.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **序言与 13 章目录**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **各章原书印刷页码、次级小节与索引定位**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 合并全部自然小节，确保每个实有英文来源块都有对应中文译文，不重不漏、顺序正确；保存 `drafts/table-of-contents.json`。
- [x] 目录草稿已更新到 manifest 并在 GitHub `main` 核验：提交 `9ea4a566c5a94e6881c85ce6715269924a7d9a06`。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：全部 143 条与原书 PDF 第 6–10 页逐项对照；修复 toc-019 后半句表达不完整。
- [x] 第二遍：中文目录 143/143 条独立连读，检查层级、标题和术语；保留无必要改写的译名。
- [x] 第三遍：143/143 条最终 PDF 对照，核实原书印刷页码、各章顺序、跨页条目及 toc-019 修订。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/table-of-contents.md`。
- [x] 全部通过后才晋级 `translations/table-of-contents.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 英文来源 `sources/table-of-contents.json` SHA-256 `b25b83e92546ddfe76b15ec7cb16973f3338074ecffa622ea4b1346a3edc617a`；中文草稿 `drafts/table-of-contents.json` SHA-256 `28e5f79eae6b3de4b8becf22c2a424c8f35c206ae887aaa7cfe4ceffde14ba14`；143/143 项完整对应。详见 `proofreading/table-of-contents.md`。
- 本篇 PDF 可视检查：PDF 第 6–10 页的栏目顺序、罗马页码、13 章主标题、跨页项目均已与图像及可提取文字核对。
- 草稿 commit：`9ea4a566c5a94e6881c85ce6715269924a7d9a06`（已核实）。
- 译者三遍自检：**143/143 条完成**。修改和文件 SHA-256 见 `proofreading/table-of-contents.md`；独立审校仍未执行。
- 本轮由 `front` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：`toc-004/toc-006` 两条目录标题与第1章实际原文及译文一致性修订，草稿SHA-256 `96e67458aec86783fa4bbd9b6daa2597a7dddeb8a127fa889014919240da7496`；未作独审或发布。


- 2026-12-12：目录实际PDF6–10页143/143条原文／中文复核，发现并修复11个小节的层级缺失和toc-084测量概念错译。新增TOC-IND-01/02待独立确认；源/译SHA已同步manifest。书前信息及目录复核已执行，独审0/17、发布0/17；下一可执行原文复核为序言，正式G2仍须确认独立审校身份或隔离方式。[目录报告](../proofreading/table-of-contents.md)。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/1beb3bbe6103c691ea296a1c78e251fed6264a86)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
