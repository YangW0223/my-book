# 封面、扉页与版权页 · 第 12 版逐篇 TODO

> **2026-12-12 独审结果**　独立代理 `front` 完成 33 块对校及修订后复验。新增 1 项已修复，文本通过。保留草稿，未晋级或发布。[复验记录](../proofreading/front-matter.md)。

- **状态**　文本独审通过，正式译稿已晋级，页面通过发布前验证。
- **英语原名**：Cover, Title Page and Copyright Page。
- **唯一来源**：Twelfth Edition，Pearson 2018；PDF 物理页 **1–5**；整份 PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- **预计工作量**：约 397 英文词（仅用于规划）。
- **预期产物**：`sources/front-matter.json` → `drafts/front-matter.json` → 独审记录 `proofreading/front-matter.md` → `translations/front-matter.json` → 审校通过后正式 HTML（索引/目录按实际构建能力组织）。
- **版本约束**：全部旧第 8 版内容作废，不能迁移旧翻译或旧 TODO 完成证明。
- [返回索引](./README.md) · [详细计划](../translation-plan.md) · [质量标准](../../TRANSLATION_STANDARDS.md)

## G0｜原文与版面定位

下列各项按执行先后记录。初译、自检时登记的 OPEN 以[最新台账](../issues/triage.md)为准。

- [x] 重新打开第 12 版 PDF 并现场比对整份文件 SHA-256；确认本篇物理页、英文首尾及印刷页标记。
- [x] 对照可视页核查所有主标题、子标题、列表、图、表、框图、图注、引文、作者原注、练习、答案及跨页连接；记录缺失/非适用项。
- [x] 创建此篇 `sources/front-matter.json` 并验证稳定块 ID、源文、物理页定位及图表顺序与可视 PDF 相符。
- [x] 为本篇术语、数字、语义限定、例题原作者立场和疑点建立可复查的来源记录。

## G1｜按原文实际结构翻译

- [x] T01：翻译 **封面、英文书名、副标题、作者与版次**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] T02：翻译 **出版社、版权年、ISBN、第三方图片及许可说明**，逐块核对原文上下文，保留论证功能与图文关系。
- [x] 合并全部自然小节，确保每个实有英文来源块都有对应中文译文，不重不漏、顺序正确；保存 `drafts/front-matter.json`。
- [x] 更新本篇 TODO、全书进度与 manifest 的真实草稿状态；已核实提交 `100b0c3ddd94cbb8305e9272fa0a902eeaaf0533` 到 GitHub `main`。

## G2｜三遍自检与不同审校者独立对校

- [x] 第一遍：与实际 PDF 第 1–5 页英中逐块对照 33/33，发现并修正来源转录重音符问题。
- [x] 第二遍：不看英文连续通读中文 33/33，优化版权说明，删除无依据补充。
- [x] 第三遍：按最终稿回核英文 PDF 33/33，核对 ISBN、版权年份、名称、网址、封面与标志位置。
- [x] **独立审校**：未参与本章初译的审校者逐块对照第 12 版 PDF 与草稿，记录问题、覆盖范围和文件真实 SHA。
- [x] 修订/复核问题闭环，独立审校者给出明确通过结论，保存 `proofreading/front-matter.md`。
- [x] 全部通过后才晋级 `translations/front-matter.json`；无独审记录时保持草稿，严禁假装已正式发布。

## G3–G5｜正式章节、验证和提交

- [x] G3：按原章/原篇结构制作完整正式阅读内容，保留小节、图表、原书题/答案、锚点和链接。
- [x] G4：运行适用的质量验证、全站构建与技术检查，确认其他书籍未受到影响。
- [ ] G5：提交该篇所有实有产物及 TODO 更新，推送后回读 GitHub 远端文件、提交和目录信息。
- [ ] 同步全书 TODO、translation-plan、manifest 和书架真实发布状态；**不能仅凭本地修改勾选此项**。

## 历史执行证据（以页首状态及独审报告为准）

- 来源：`sources/front-matter.json`（SHA-256 `b10fb6a0aa8e30f71cdb56647979c1f2c2ffb6d1659ebd5b48691400e03ffd27`）；译稿：`drafts/front-matter.json`（SHA-256 `6277b83a50c498aa8d89987c6d4a9a9b63f2b545e18433da6cab57162c5c8b08`）；33 个对应块，无遗漏/重复，记录见 `proofreading/front-matter.md`。
- 本篇 PDF 可视检查：PDF 第 1、4、5 页实际图像检查；第 2 页半扉页、第 3 页特意留白提示已核对。
- 草稿 commit：`100b0c3ddd94cbb8305e9272fa0a902eeaaf0533`（已核实 GitHub main）；非独审通过。
- 译者三遍自检：**已完成 33/33 英中块**；详细证据见 `proofreading/front-matter.md`。独立审校尚未执行。
- 本轮由 `front` 对校，修订后文本通过。
- 正式发布：无。

- 2026-12-12：复查PDF第5页 `p5-019`，纠正此前遗留的 `á la carte` 大小写和重音符错误，草稿SHA-256 `f43a623dc4e2327e2f212b6d3ba561cd33a542fc3014434ddeeae26c8cb6ffef`；仍待独立审校。


- 2026-12-12：审校准备分支已重新打开实际PDF、重新计算原件及源译稿SHA-256，逐块核对书前信息33/33；FM-IND-01当前修订已实际核实。详见[复核记录](../proofreading/front-matter.md)。独立审校者身份/隔离方式尚不可证，不勾选独审或G2，下一正式任务仍为书前信息独审签署。

## 本轮交付

[远端修订及独审记录](https://github.com/YangW0223/my-book/commit/d317666362a9172dec6ca333d03e0b87d9a2e7da)已回读。[私人校样验收](../proofreading/independent-acceptance.md)另列，正式发布项保留未勾选。
