# 第 12 版《学会提问》第 3 章｜三遍译者自检

**实际范围：PDF 40–51 页（印刷 25–36），65/65 个源译块。三遍译者自检完成；独立审校未执行，G2 未放行。**

## 原件及文件 SHA-256
- 原 PDF 第 12 版 Pearson 2018，整件 SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- 原文：`sources/chapter-3.json`，65 块，SHA-256 `9dbdb2783ab9a11c9c3796fbf692e730ed5f4dba6c939935f4ebe49972125a86`（未修改）；中文草稿：`drafts/chapter-3.json`，65 块，修订前 SHA-256 `3d9017318d724c8162259612b838b85510698964a24365b4281f68e994a39bf7`；修订后 SHA-256 `81ad3661bf99526f081f20cb89da8acc91dc77f24f66e1f04c3eba3c7c1743b2`。
- 来源 ID 与草稿 ID 对齐 65/65，未发现结构性漏块、重复块、无英文来源的中文块。但完整语义与图片仍须独立审校。

## 三遍译者检查
**第一遍（65/65）：**以第 12 版原 PDF 40–51 页和源文分块为依据，检查理由／证据／warrants 的关系、论证构成、为什么提问、识别理由的提示词、受控推理、大学学位与体育赛程三篇练习。发现 “warrants” 仅留下英文以及“severely changed”被译为必然向下变化等语义问题。

**第二遍（65/65）：**脱离英文通读中文版，检查长篇写作论证、段落衔接、第一人称例句和支持性理由的分级缩进。纠正解释词的自然中文及语义方向，让读者区分作者的示例论证与作者赞同的观点。

**第三遍（65/65）：**对照最终修订稿回查 PDF。重点检查第 42 页“燃料→结论”结构图、45 页“先有结论再买理由”漫画的标题／文本，第 43 页胚胎筛查论证的判断力度，以及第 49–51 页三篇练习和前两篇原书示范答案，第三篇没有示范答案，不补造。

## 关键修订
| ID | 级别 | 依据 | 修改 |
| --- | --- | --- | --- |
| `p41-002` | P2 | `the warrants for the argument, meaning both the reasons and the evidence` | 增补“论证依据（warrants）”，保留中英文对照；指理由和证据的共同支持结构。 |
| `p43-007` | **P1** | `It cannot be said that a person’s quality of life is severely changed by a birth defect` | 原译“严重下降”无依据增加变化方向。调整为“不能断言出生缺陷会严重改变一个人的生活质量”。 |
| `p43-008` | P2 | `demonstrates that ... quality of life is not severely changed` | 将“严重下降”改为“发生严重改变”，保留原书示例推理的陈述力度。 |
| `p49-004` | P2 | `higher wages will lead to a higher standard of living` | 删除译者无依据添加的“可能”。 |

## 留待独审及正式页面
- PDF **42** 页有以加油泵、汽车、箭头呈现的论证图；**45** 页有 Managed Reasoning 漫画。当前只翻译图中文字并记录位置，未复刻视觉内容。
- 对胚胎筛查/自闭症及原书研究数据的示例，应审核叙述者与意见归属，不能将材料中的结论误认为已证实的医疗事实。
- **独立审校：未开始**。仍需未参与初译的审校者全篇逐块核验 65 个块，并复核上述修改；不得晋级 `translations/` 或发布 HTML。

## 2026-12-12 · 审前定向复核补记

教授观点归属p43-003已修，PDF42页图和45页漫画已核对可视结构。详情在[preflight-chapter-3.md](./preflight-chapter-3.md)。草稿新SHA-256 `9bae92a236fadf4773e5592eb435cfb2cd8fbe754d181c7ff93d8a126e0f34ed`；本轮并非不同审校者独立审校。

## 2026-12-12 · 全书文字边界交叉复核

- p43-002：括号确来自英文原作者(The indicator word for the conclusion has been italicized.)，因此仅精修译文，不删除作者括注。
- 当前草稿SHA-256：`bb57906eba84b101d0638b6ef5dbdf87db56477f350b22b1491b83f9ad086d1a`（此前`9bae92a236fadf4773e5592eb435cfb2cd8fbe754d181c7ff93d8a126e0f34ed`），本次仍非独立审校，独审待办保持未完成。
