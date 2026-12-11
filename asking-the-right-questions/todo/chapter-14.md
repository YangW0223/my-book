# 第 14 章｜练习与回顾（PRACTICE AND REVIEW）

- **状态**：未开始；译文/审校/发布均未完成。
- **来源**：第 8 版 PDF，物理第 113–118 页；SHA-256：`9e46a5e5ac8a493aab16c5ae1915fe058e5ce54c292f1da76712b6e178726ee4`。
- **目标文件**：`chapter-14.html`（正式发布前不创建空文件）；来源 `sources/chapter-14.json`，译稿 `translations/chapter-14.json`，审校 `proofreading/chapter-14.md`。
- **估计工作量**：PDF 文本提取约 4,242 英文词（仅用于分块估算）。
- **本篇重点**：综合运用十一项批判性问题检验完整论证。
- **来源风险与审校提醒**：**原件可视页 113–114 存在句子截断**，如运动与糖摄入相关示例、另一段列举在第 114 页以“and a”中断。必须逐处记录缺损并对照可核实来源决定如何注释；不得从上下文自创英文原句或无证据补译。此章仅至第 118 页。
- [返回 TODO 总索引](./README.md) · [全书详细计划](../translation-plan.md) · [通用质量准则](../../TRANSLATION_STANDARDS.md)

## G0｜来源定位与完整性
- [ ] 本篇 PDF 可视页逐页核对；确认章标题、首尾、跨页续段、图示/表格、练习、示范回答及真实存在的附注。
- [ ] 为本篇英文来源建立稳定块 ID、物理页定位及资源/注释映射，记录 PDF 可视文本与提取文本的差异。
- [ ] 核对本篇术语与前序章节定义，标出来源缺损及不能自行补写的原文位置。

## G1｜按自然语义组翻译
### 01. 十一项问题总清单
**原书对应范围**：`Question Checklist for Critical Thinking`。
- [ ] S01：逐页核对上述原文段落与相邻上下文，建立完整来源块和图文/练习定位。
- [ ] T01：完成本组中文初稿；保留原文语气、论证次序、限定条件、数据与例子，完成后回查来源块。

### 02. 综合案例和议题、结论、理由、含糊用语
**原书对应范围**：`Asking the Right Questions: A Comprehensive Example`、`What Are the Issue and the Conclusion?`、`What Are the Reasons?`、`What Words or Phrases Are Ambiguous?`。
- [ ] S02：逐页核对上述原文段落与相邻上下文，建立完整来源块和图文/练习定位。
- [ ] T02：完成本组中文初稿；保留原文语气、论证次序、限定条件、数据与例子，完成后回查来源块。

### 03. 价值假设、描述性假设与谬误
**原书对应范围**：`What Are the Value Conflicts and Assumptions?`、`What Are the Descriptive Assumptions?`、`Are There Any Fallacies in the Reasoning?`。
- [ ] S03：逐页核对上述原文段落与相邻上下文，建立完整来源块和图文/练习定位。
- [ ] T03：完成本组中文初稿；保留原文语气、论证次序、限定条件、数据与例子，完成后回查来源块。

### 04. 证据、原因、统计、遗漏及替代结论
**原书对应范围**：`How Good Is the Evidence?`、`Are There Rival Causes?`、`Are the Statistics Deceptive?`、`What Significant Information Is Omitted?`、`What Reasonable Conclusions Are Possible?`。
- [ ] S04：逐页核对上述原文段落与相邻上下文，建立完整来源块和图文/练习定位。
- [ ] T04：完成本组中文初稿；保留原文语气、论证次序、限定条件、数据与例子，完成后回查来源块。

- [ ] G1 全篇合稿：所有实际来源块均有对应初稿，段落和小节衔接无遗漏、重复或错序。

## G2｜三遍审校及内容验收
- [ ] 第一遍：逐块英中对照，核实专业术语、数字、否定、条件、引语归属及理由—结论逻辑，标记每一处重要修订。
- [ ] 第二遍：不看英文连续通读整篇中文，修正不自然表达和指代/段落衔接；大幅改写回查英文。
- [ ] 第三遍：以最终译稿再次对照英文，重点复核新增连接词、语义强弱、跨句重写、图文对应和题目/答案。
- [ ] 逐项审查本篇实际存在的图表、逻辑关系图、Practice Exercises、Sample Responses、Summary、Critical Question Summary 及原注/译注；对不存在的项目注明“不适用”，而不是伪造。
- [ ] 保存 `proofreading/chapter-14.md`，登记实际英文来源及最终译文 SHA-256、三遍覆盖范围、关键改动与未决问题，明确独立复核是否执行。
- [ ] 对影响原意、完整性或逻辑的错误已修复；尚有关键来源缺损时保持该项未完成，并在下方列明位置。

## G3–G5｜正式页面、验证和远端交付
- [ ] G3：生成完整正式 HTML，保留内容、图表、注释、章节锚点、原书顺序和相邻篇章链接，绝不以草稿占位。
- [ ] G4：运行本书适用的内容构建及根 `tools/build_site.py` / `tools/check_site.py` 等检查，核对其他书未被影响。
- [ ] G5：在约定分支提交源文、最终译文、审校报告、TODO 与必要的构建产物；推送后回读远端 SHA/文件/目录，确认正式发布状态。
- [ ] 同步 `todo/README.md`、`translation-plan.md`（若进度文字需要更新）、书内 README 和实际 `content-manifest.json` 状态，不得超前勾选。

## 实际完成记录（执行时填写）
- **来源版本及本篇哈希**：待核验。
- **英中逐块对校**：未开始。
- **中文独立通读**：未开始。
- **最终复核与独立复核**：未开始。
- **图表与练习核对**：未开始。
- **真实 SHA-256、提交 URL/分支**：无。
- **未决问题及来源页码**：PDF 第 113–114 页可视源文截断；须在对校时逐项定位并处理。
