# 第 12 版问题台账

**451 个编号中 428 项已处理，另 23 项已通过私人正式版页面验收。** 成品证据见[私人阅读版 v1.0.0](../proofreading/private-edition-v1.0.0.md)。公开站点的验收字段保留待办。 起点 `b2814c5` 的 314 项已逐项对照，本轮新增 137 项均已修订复验。详见[逐篇记录和提交](../proofreading/independent-acceptance.md)与[机器可读台账](./triage.json)。每个编号只计一次。

| 性质 | 合计 | 已处理 | 待验成品 |
|---|---:|---:|---:|
| 已记录的译文或来源问题 | 348 | 347 | 1 |
| 翻译风险 | 19 | 18 | 1 |
| 原书或抽取疑点 | 18 | 17 | 1 |
| 图表版式 | 19 | 0 | 19 |
| 常规验收 | 47 | 46 | 1 |

## 私人正式版已验收的位置

所有下列项目均已在私人正式版复验。C10-SRC-01 检查双图，C13-13 检查两幅总结图的图文关联，INDEX-07、INDEX-08 检查索引跳转。上述 4 项的文本结论均已签署。原书疑点处理表示已决定如何忠实呈现原印内容，不等于证实相关史实。

| 单元 | 私人成品验收编号 |
|---|---|
| [chapter-1](../proofreading/chapter-1.md) | C1-03、C1-04、C1-05 |
| [chapter-3](../proofreading/chapter-3.md) | C3-02、C3-03 |
| [chapter-4](../proofreading/chapter-4.md) | C4-01 |
| [chapter-5](../proofreading/chapter-5.md) | C5-02、C5-03、C5-05 |
| [chapter-6](../proofreading/chapter-6.md) | C6-VIS-01 |
| [chapter-7](../proofreading/chapter-7.md) | C7-02 |
| [chapter-8](../proofreading/chapter-8.md) | C8-04 |
| [chapter-9](../proofreading/chapter-9.md) | C9-02、C9-06、C9-07 |
| [chapter-10](../proofreading/chapter-10.md) | C10-02、C10-SRC-01 |
| [chapter-11](../proofreading/chapter-11.md) | C11-03 |
| [chapter-13](../proofreading/chapter-13.md) | C13-10、C13-11、C13-13 |
| [index](../proofreading/index.md) | INDEX-07、INDEX-08 |

## 历史快照（以下为独审前分类与当时状态）

基准提交：`b3ffe256020b1dae16462b37f053e14b681a609f`。逐份读取15份历史问题记录，合计131个编号（原130项另加FM-IND-01）。此处仅进行台账分类，不是独立语义复核；保留原始编号、OPEN及历史证据，当前分类以[triage.json](./triage.json)为准。复合事项按主要性质计数一次，仍需处理原记录的所有核查要求。尚未证明未修复缺陷为零。

| 性质 | 数量 | 处理状态 |
|---|---:|---|
| 有具体修订记录的缺陷（`recorded_defect`） | 211 | `fixed_pending_review` |
| 待验证的翻译风险（`translation_risk`） | 19 | `needs_verification` |
| 原书或抽取疑点（`source_question`） | 18 | `needs_verification` |
| 图表与排版任务（`visual_task`） | 19 | `layout_pending` |
| 常规验收任务（`acceptance_check`） | 47 | `pending_check` |
| 合计 | 314 | 未关闭 |

## 逐篇分流

| 篇章（原记录） | 已记录缺陷待复核 | 翻译风险 | 原书疑点 | 图表／排版 | 常规验收 |
|---|---|---|---|---|---|
| [front-matter](./front-matter.md) | FM-IND-01 | — | — | — | — |
| [table-of-contents](./table-of-contents.md) | TOC-IND-01、TOC-IND-02 | — | — | — | — |
| [preface](./preface.md) | PF-IND-01、PF-IND-02、PF-IND-03、PF-IND-04、PF-IND-05、PF-IND-06 | — | — | — | — |
| [chapter-1](./chapter-1.md) | C1-IND-01、C1-IND-02、C1-IND-03、C1-IND-04、C1-IND-05、C1-IND-06、C1-IND-07、C1-IND-08、C1-IND-09、C1-IND-10、C1-IND-11、C1-IND-12、C1-IND-13 | — | C1-01、C1-02 | C1-03、C1-04、C1-05 | C1-06、C1-07 |
| [chapter-2](./chapter-2.md) | C2-IND-01、C2-IND-02、C2-IND-03、C2-IND-04、C2-IND-05、C2-IND-06、C2-IND-07、C2-IND-08 | — | C2-01 | — | C2-02、C2-03、C2-04 |
| [chapter-3](./chapter-3.md) | C3-IND-01、C3-IND-02、C3-IND-03、C3-IND-04、C3-IND-05、C3-IND-06、C3-IND-07、C3-IND-08、C3-IND-09、C3-IND-10、C3-IND-11 | C3-01、C3-04 | — | C3-02、C3-03 | C3-05 |
| [chapter-4](./chapter-4.md) | C4-02、C4-03、C4-07、C4-IND-01、C4-IND-02、C4-IND-03、C4-IND-04、C4-IND-05、C4-IND-06、C4-IND-07、C4-IND-08、C4-IND-09、C4-IND-10、C4-IND-11、C4-IND-12、C4-IND-13 | — | C4-04、C4-05 | C4-01 | C4-06 |
| [chapter-5](./chapter-5.md) | C5-08、C5-09、C5-IND-01、C5-IND-02、C5-IND-03、C5-IND-04、C5-IND-05、C5-IND-06、C5-IND-07、C5-IND-08、C5-IND-09、C5-IND-10、C5-IND-11、C5-IND-12、C5-IND-13、C5-IND-14、C5-IND-15、C5-IND-16、C5-IND-17 | — | C5-01、C5-04、C5-06 | C5-02、C5-03、C5-05 | C5-07 |
| [chapter-6](./chapter-6.md) | C6-05、C6-07、C6-08、C6-IND-01、C6-IND-02、C6-IND-03、C6-IND-04、C6-IND-05、C6-IND-06、C6-IND-07、C6-IND-08、C6-IND-09、C6-IND-10、C6-IND-11、C6-IND-12、C6-IND-13、C6-IND-14、C6-IND-15、C6-IND-16、C6-IND-17、C6-IND-18 | C6-04 | — | C6-VIS-01 | C6-01、C6-02、C6-03、C6-06 |
| [chapter-7](./chapter-7.md) | C7-IND-01、C7-IND-02、C7-IND-03、C7-IND-04、C7-IND-05、C7-IND-06、C7-IND-07、C7-IND-08、C7-IND-09、C7-IND-10、C7-IND-11、C7-IND-12、C7-IND-13、C7-IND-14、C7-IND-15、C7-IND-16、C7-IND-17、C7-IND-18、C7-IND-19 | C7-07 | C7-03 | C7-02 | C7-01、C7-04、C7-05、C7-06 |
| [chapter-8](./chapter-8.md) | C8-11、C8-12、C8-IND-01、C8-IND-02、C8-IND-03、C8-IND-04、C8-IND-05、C8-IND-06、C8-IND-07、C8-IND-08、C8-IND-09、C8-IND-10、C8-IND-11、C8-IND-12、C8-IND-13、C8-IND-14、C8-IND-15、C8-IND-16、C8-IND-17、C8-IND-18、C8-IND-19、C8-IND-20、C8-IND-21、C8-IND-22、C8-IND-23、C8-IND-24、C8-IND-25、C8-IND-26 | C8-02、C8-05、C8-06、C8-08、C8-13 | C8-01 | C8-04 | C8-03、C8-07、C8-09、C8-10 |
| [chapter-9](./chapter-9.md) | C9-12、C9-13、C9-14、C9-IND-01、C9-IND-02、C9-IND-03、C9-IND-04、C9-IND-05、C9-IND-06、C9-IND-07、C9-IND-08、C9-IND-09、C9-IND-10、C9-IND-11、C9-IND-12、C9-IND-13 | C9-04、C9-08 | C9-01、C9-10 | C9-02、C9-06、C9-07 | C9-03、C9-05、C9-09、C9-11 |
| [chapter-10](./chapter-10.md) | C10-07、C10-11、C10-12、C10-13、C10-IND-01、C10-IND-02、C10-IND-03、C10-IND-04、C10-IND-05、C10-IND-06、C10-IND-07、C10-IND-08、C10-IND-09 | C10-01、C10-04 | C10-06、C10-SRC-01 | C10-02 | C10-03、C10-05、C10-08、C10-09、C10-10 |
| [chapter-11](./chapter-11.md) | C11-06、C11-07、C11-12、C11-IND-01、C11-IND-02、C11-IND-03、C11-IND-04、C11-IND-05、C11-IND-06、C11-IND-07、C11-IND-08、C11-IND-09、C11-IND-10 | C11-08 | — | C11-03 | C11-01、C11-02、C11-04、C11-05、C11-09、C11-10、C11-11 |
| [chapter-12](./chapter-12.md) | C12-01、C12-02、C12-04、C12-06、C12-10、C12-IND-01、C12-IND-02、C12-IND-03、C12-IND-04、C12-IND-05、C12-IND-06、C12-IND-07 | C12-03 | C12-07 | — | C12-05、C12-08、C12-09 |
| [chapter-13](./chapter-13.md) | C13-03、C13-04、C13-08、C13-13、C13-IND-01、C13-IND-02、C13-IND-03、C13-IND-04、C13-IND-05 | C13-01、C13-02、C13-07 | — | C13-10、C13-11 | C13-05、C13-06、C13-09、C13-12 |
| [index](./index.md) | INDEX-IND-01、INDEX-IND-02、INDEX-IND-03、INDEX-IND-04 | INDEX-08 | INDEX-03、INDEX-04、INDEX-06 | — | INDEX-01、INDEX-02、INDEX-05、INDEX-07 |

## 状态与处理规则

- 性质（category）与状态（status）分别维护。已记录缺陷仅表示历史记录中有具体修订事实；`fixed_pending_review` 不代表本轮独立核实。风险条目中有定向修订的以 `revisionReported` 提示，不自动认定为缺陷。
- `needs_verification` 先回查原文，确认实际缺陷才改为 `recorded_defect` 与 `open`（未修复）。原书疑点先区分原书问题与抽取问题，保持作者原意，必要时注明依据；不擅自改写。
- `pending_check` 为验收任务，由[独审TODO](../todo/independent-review.md)执行，不计作翻译错误。图表 `layout_pending` 必须在G2确认文字、数值及语义关系，只有最终页面形式可以留给G3。
- 独审发现缺陷按根准则P0–P3定级（不以分类代替严重程度），登记实际PDF页、源块、文件哈希、修订及复核证据。独立复核确认、验收完成或有依据保留后才置 `verified`／`closed`；不自动关闭问题。
- `openIssueCount` 仍表示未关闭的历史编号（含验收任务），不是未修复的译文错误数。独审、G2及发布独立统计。

## 当前复核证据

FM-IND-01 已在实际PDF与当前草稿中确认修订正确，见[书前信息复核](../proofreading/front-matter.md)。由于独审者身份/隔离证据未确认，状态仍为 `fixed_pending_review`，未减少未关闭编号数。

## 2026-12-12 · 目录新增复核发现

历史131项之外新增目录2项已修复缺陷、待独立复核；当前133项未闭环（已修订待复核24项，翻译风险27，原书疑点17，图表18，常规验收47）。详见[目录问题](./table-of-contents.md)。

## 2026-12-12 · 序言新增复核发现

新增6项有原文依据的局部缺陷，均已修订待独立复核；现139个未闭环编号（修订待复核30，翻译风险27，原书疑点17，图表18，常规验收47）。见[序言问题日志](./preface.md)。

## 2026-12-12 · 第1章新增复核发现

历史7项增加本轮复核证据，未关闭；新增13项均已修订待独立确认：C1-IND-01、C1-IND-02、C1-IND-03、C1-IND-04、C1-IND-05、C1-IND-06、C1-IND-07、C1-IND-08、C1-IND-09、C1-IND-10、C1-IND-11、C1-IND-12、C1-IND-13。现152项未闭环（修订待复核43、翻译风险27、原书疑点17、图表18、常规验收47）。见[第1章问题记录](./chapter-1.md)。

## 2026-12-12 · 第2章复核发现

原有4项补证，新增8项已修订待独立确认（C2-IND-01、C2-IND-02、C2-IND-03、C2-IND-04、C2-IND-05、C2-IND-06、C2-IND-07、C2-IND-08）；当前160个未闭环编号，已修订待复核51项，其余分类不变。详见[第2章问题日志](./chapter-2.md)。

## 2026-12-12 · 第3章复核发现

历史5项补证，新增11项已修订待独立确认（C3-IND-01、C3-IND-02、C3-IND-03、C3-IND-04、C3-IND-05、C3-IND-06、C3-IND-07、C3-IND-08、C3-IND-09、C3-IND-10、C3-IND-11）。总171项，已修订待复核62项，其余分类不变。[第3章问题日志](./chapter-3.md)。

## 2026-12-12 · 第4章复核发现

历史7项补证，新增13项已修订待独立确认（C4-IND-01、C4-IND-02、C4-IND-03、C4-IND-04、C4-IND-05、C4-IND-06、C4-IND-07、C4-IND-08、C4-IND-09、C4-IND-10、C4-IND-11、C4-IND-12、C4-IND-13）。总184项，已修订待复核75项，其余分类不变。[第4章问题日志](./chapter-4.md)。

## 2026-12-12 · 第5章复核发现

历史9项补证，新增17项已修订待独立确认（C5-IND-01、C5-IND-02、C5-IND-03、C5-IND-04、C5-IND-05、C5-IND-06、C5-IND-07、C5-IND-08、C5-IND-09、C5-IND-10、C5-IND-11、C5-IND-12、C5-IND-13、C5-IND-14、C5-IND-15、C5-IND-16、C5-IND-17）。总201项，已修订待复核92项，其余分类不变。[第5章问题日志](./chapter-5.md)。

## 2026-12-12 · 第6章复核发现

历史8项补证，新增18项已修订待独立确认（C6-IND-01、C6-IND-02、C6-IND-03、C6-IND-04、C6-IND-05、C6-IND-06、C6-IND-07、C6-IND-08、C6-IND-09、C6-IND-10、C6-IND-11、C6-IND-12、C6-IND-13、C6-IND-14、C6-IND-15、C6-IND-16、C6-IND-17、C6-IND-18），另补登C6-VIS-01总结框图形任务。总220项，已修订待复核110项、图表任务19项。[第6章问题日志](./chapter-6.md)。

## 2026-12-12 · 第7章复核发现

历史7项补证，新增19项已修订待独立确认（C7-IND-01、C7-IND-02、C7-IND-03、C7-IND-04、C7-IND-05、C7-IND-06、C7-IND-07、C7-IND-08、C7-IND-09、C7-IND-10、C7-IND-11、C7-IND-12、C7-IND-13、C7-IND-14、C7-IND-15、C7-IND-16、C7-IND-17、C7-IND-18、C7-IND-19）。总239项，已修订待复核129项，其余分类不变。[第7章问题日志](./chapter-7.md)。

## 2026-12-12 · 第8章复核发现

历史13项补证，新增26项已修订待独立确认（C8-IND-01、C8-IND-02、C8-IND-03、C8-IND-04、C8-IND-05、C8-IND-06、C8-IND-07、C8-IND-08、C8-IND-09、C8-IND-10、C8-IND-11、C8-IND-12、C8-IND-13、C8-IND-14、C8-IND-15、C8-IND-16、C8-IND-17、C8-IND-18、C8-IND-19、C8-IND-20、C8-IND-21、C8-IND-22、C8-IND-23、C8-IND-24、C8-IND-25、C8-IND-26）。总265项，已修订待复核155项，其余分类不变。[第8章问题日志](./chapter-8.md)。

## 2026-12-12 · 第9章复核发现

历史14项补证；本轮修订16项，其中3项使用原编号，新增13个编号。逐篇分流表已依据当前JSON重建，避免只显示历史ID。总台账278项，见[第9章记录](./chapter-9.md)。

## 2026-12-12 · 第10章复核发现

历史13项补证，修订12项（新增9、原编号续修3）；另登记C10-SRC-01原图疑点。总台账288项，详见[问题记录](./chapter-10.md)。

## 2026-12-12 · 第11章复核发现

历史12项补证，修订13项（新增10、原编号续修3），总台账298项，见[第11章记录](./chapter-11.md)。

## 2026-12-12 · 第12章复核发现

历史10项补证，修订10项（新增7、原编号续修3），总台账305项，见[第12章记录](./chapter-12.md)。

## 2026-12-12 · 第13章复核发现

历史13项补证，修订8项（新增5、原编号续修3），总台账310项，见[第13章记录](./chapter-13.md)。

## 2026-12-12 · 索引复核发现

历史8项补证，新增4项修订，全书台账314项；17/17单元本轮原件复核完成，未独审签署或关闭历史项。见[索引记录](./index.md)。
