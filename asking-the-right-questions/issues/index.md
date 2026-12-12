# 书后索引 Index · 翻译问题记录（全部待审校）

> **2026-12-12 独审结果**　独立代理 `conclusions` 完成 4 块对校及修订后复验。新增 2 项已修复，文本通过。另待验收 INDEX-07、INDEX-08。保留草稿，未晋级或发布。[本轮逐项证据](../proofreading/index.md)。以下 OPEN 为历史状态。

> 第 12 版原 PDF 第 188–191 页（印刷 173–176 页）。此台账只记录草译期间发现的差异；**没有执行独立审校，也没有核对全部原版索引交叉引用**。

| 编号 | 来源页 | 具体问题 | 审校阶段动作 | 状态 |
| --- | --- | --- | --- | --- |
| INDEX-01 | 188–191 | Index 原文为双栏，文字抽取可能交错左右栏与缩进层级。 | 在 PDF 可视页中核对 A–W 的首词、完整词条、子词条、排序与缩进；译稿目前按栏和字母分组。 | OPEN |
| INDEX-02 | 188–191 | 索引引用的是**原书印刷页码**，不是 PDF 物理页码，两者相差 15 页。 | 对关键章节及子节抽查索引实际位置，保留所印页码；如网站需要提供 PDF 页索引，另增派生字段。 | OPEN |
| INDEX-03 | 189 · `p189-001` | 索引写 `Final Word`（单数），第 13 章正文实际写 `Final Words`（复数）。 | 判断是否印刷差异或抽取差错，正式中文索引词与正文一致且记录译注。 | OPEN |
| INDEX-04 | 191 · `p191-001` | Testimonials 下的 `Omitted information, 194`：194 大于本版索引的最终印刷第 176 页。 | 对原 PDF 191 页图像及第 7 章个人证言相关段落查证，未核实前保留 194。 | OPEN |
| INDEX-05 | 189–191 | `See` 交叉引用的目标词（如 Expert Opinion、Magical Thinking、Strong/Weak-Sense、Personal Testimony）必须与正式中文索引入口统一。 | 审校者建立术语表/交叉引用映射并核验全部目标存在。 | OPEN |
| INDEX-06 | 188–191 | 有部分源项的大小写、拼法或不常见页码（如 Romantic fallacy 62）存在历史编辑疑点。 | 保留来源块，不凭推测纠正；逐项对照正文，必要时添加不改变原文的索引注记。 | OPEN |
| INDEX-07 | 188–191 | 本次以每页一个英文源块和一个中文稿块保存，不能证明逐项完整、版面链接可用或语义无误。 | G2 时重新按条目细分稳定 ID，全文复查两栏、所有页码、专名、关键术语及跨页项。 | OPEN |

问题在本阶段保持 OPEN；不能将初译当作已通过出版级索引检查。

## 2026-12-12 译者自检补充（非独立结论）

- 已查看四页PDF的双栏版面，核查10处See交叉引用、A–W组首词与原书页码；源译阿拉伯数字匹配，惟System 1/System 2翻译为中文数字造成两处差异，见[proofreading/index.md](../proofreading/index.md)。
- 189页原书确印Final Word（单数），191页确印Omitted information 194，均保留原样，不凭推测更改。原来混入中文词条的译者校验括注已转移到notes。
- 修正“Rival causes and how you communicate”及“Preponderance of reliable evidence”两项的译法。
- **七项依旧OPEN**：另一审校者独立复核、可点击索引锚点与逐独立词条ID结构尚未完成。

- **INDEX-08（OPEN）**：原书 `p190-001` 的 `Managed reasoning, 30`、`Respect for Good Reasoning, 11` 已与正文统一，尚需独立逐词条核验章内位置及正式索引链接；未完成G2。


## 2026-12-12 · 原件复核及条目定位

| 历史编号 | 本轮核验 |
|---|---|
| INDEX-01 | 双栏视觉顺序、全部248个独立词条及主/子项缩进、折行与跨页承接核对。 |
| INDEX-02 | 逐项原印页码及范围比对，页+15派生定位；定向抽查正文，完整HTML链接验收待执行。 |
| INDEX-03 | 原索引Final Word单数，正文Final Words；保留英文原貌，中文结语一致。 |
| INDEX-04 | 原索引确印194，正文94确有Omitted information；保留194，不把候选页当成正式勘误。 |
| INDEX-05 | 10处See方向及唯一目标ID、中文引用名核验通过；未建立正式链接。 |
| INDEX-06 | 已核实romantic fallacy实际在印刷62页。Descriptive issue原印21页未见该术语，17页有定义；保留原印21，记录候选17待独立确认。 |
| INDEX-07 | 248个独立条目ID与层级/父项/译文行/页码/交叉引用对应保存至coverage.json；原4个页级ID不变。 |
| INDEX-08 | Managed reasoning和Respect for Good Reasoning与第3章印刷30页、第1章印刷11页及现有草稿术语核对，保留原编号待独立确认。 |

### 新增局部修订（全部待独立确认）

| ID | 等级 | 原文依据 | 修订原因 |
|---|---|---|---|
| INDEX-IND-01 | P1 | Generalizing from the research measures | measure指研究采用的测量方式而非研究测量结果；与第8章对应标题统一。 |
| INDEX-IND-02 | P2 | Romantic fallacy | 统一第5章印刷62页术语，已查原文确有romantic fallacy。 |
| INDEX-IND-03 | P2 | Causal oversimplification | 统一第9章术语及同一索引内两个入口。 |
| INDEX-IND-04 | P2 | Preponderance of reliable evidence | 与第7章原文及草稿所说的可靠证据的相对总体权重一致，避免被理解为时间趋势。 |

- 源词条及印刷页码保留；新稿SHA-256 `5d7312e9253ab7e86eaf084f7612a9a024e597c885f7e52158ed770711a25ccf`。见[独立词条定位记录](../proofreading/index-coverage.json)。未关闭历史事项。
