# 第 5 章｜有哪些价值观冲突与假设？（WHAT ARE THE VALUE CONFLICTS AND ASSUMPTIONS?）

- **状态**：第 5 章完整初译草稿已提交，尚未进行译者三遍自检或独立审校；G2–G5 未开始。
- **来源**：第 8 版 PDF，物理第 34–43 页；SHA-256：`9e46a5e5ac8a493aab16c5ae1915fe058e5ce54c292f1da76712b6e178726ee4`。
- **目标文件**：`chapter-5.html`（正式发布前不创建空文件）；来源 `sources/chapter-5.json`，草稿 `drafts/chapter-5.json`，独立审校通过后才可进入正式 `translations/chapter-5.json`。
- **估计工作量**：PDF 文本提取约 5,513 英文词（仅用于分块估算）。
- **本篇重点**：价值观冲突、价值观优先顺序与隐含假设。
- **来源风险与审校提醒**：保留“在特定情境中某价值优先于另一价值”的判断，勿把某人的局部价值偏好泛化为其永恒立场。
- [返回 TODO 总索引](./README.md) · [全书详细计划](../translation-plan.md) · [通用质量准则](../../TRANSLATION_STANDARDS.md)

## G0｜来源定位与完整性
- [ ] 本篇 PDF 可视页逐页核对；确认章标题、首尾、跨页续段、图示/表格、练习、示范回答及真实存在的附注。
- [x] 为本篇英文来源建立稳定块 ID、物理页定位及资源/注释映射，记录 PDF 可视文本与提取文本的差异。
- [x] 核对本篇术语与前序章节定义，标出来源缺损及不能自行补写的原文位置。

## G1｜按自然语义组翻译
### 01. 从一般假设走向价值假设
**原书对应范围**：`General Guide for Identifying Assumptions`、`Value Conflicts and Assumptions`、`Discovering Values`、`From Values to Value Assumptions`。
- [x] S01：逐页核对上述原文段落与相邻上下文，建立完整来源块和图文/练习定位。
- [x] T01：完成本组中文初稿；保留原文语气、论证次序、限定条件、数据与例子，完成后回查来源块。

### 02. 识别价值冲突的线索
**原书对应范围**：`Typical Value Conflicts`、`The Communicator's Background as a Clue to Value Assumptions`、`Consequences as Clues to Value Assumptions`、`More Hints for Finding Value Assumptions`。
- [x] S02：逐页核对上述原文段落与相邻上下文，建立完整来源块和图文/练习定位。
- [x] T02：完成本组中文初稿；保留原文语气、论证次序、限定条件、数据与例子，完成后回查来源块。

### 03. 避免误判并审视价值相对主义
**原书对应范围**：`Avoiding a Typical Difficulty When Identifying Value Assumptions`、`Finding Value Assumptions on Your Own`、`Values and Relativism`。
- [x] S03：逐页核对上述原文段落与相邻上下文，建立完整来源块和图文/练习定位。
- [x] T03：完成本组中文初稿；保留原文语气、论证次序、限定条件、数据与例子，完成后回查来源块。

### 04. 练习及图示
**原书对应范围**：`Summary`、`Practice Exercises`、`Sample Responses`、`Critical Question Summary`。
- [x] S04：逐页核对上述原文段落与相邻上下文，建立完整来源块和图文/练习定位。
- [x] T04：完成本组中文初稿；保留原文语气、论证次序、限定条件、数据与例子，完成后回查来源块。

- [x] G1 全篇合稿：所有实际来源块均有对应初稿，保存到 `drafts/<篇章ID>.json`；段落和小节衔接无遗漏、重复或错序。

## G2｜译者三遍自检与强制独立审校
- [ ] 第一遍：逐块英中对照，核实专业术语、数字、否定、条件、引语归属及理由—结论逻辑，标记每一处重要修订。
- [ ] 第二遍：不看英文连续通读整篇中文，修正不自然表达和指代/段落衔接；大幅改写回查英文。
- [ ] 第三遍：以最终译稿再次对照英文，重点复核新增连接词、语义强弱、跨句重写、图文对应和题目/答案。
- [ ] 逐项审查本篇实际存在的图表、逻辑关系图、Practice Exercises、Sample Responses、Summary、Critical Question Summary 及原注/译注；对不存在的项目注明“不适用”，而不是伪造。
- [ ] 保存 `proofreading/chapter-5.md`，登记实际英文来源及最终译文 SHA-256、三遍覆盖范围、关键改动与未决问题，明确独立复核是否执行。
- [ ] 对影响原意、完整性或逻辑的错误已修复；尚有关键来源缺损时保持该项未完成，并在下方列明位置。

## G2 独立审校放行任务（未完成）

- [ ] **独立审校**：由未参与该篇初译的审校者／独立代理，逐块对照原文与 `drafts/<篇章ID>.json`，记录审校身份、全篇覆盖范围、来源及草稿真实 SHA-256 和重要问题。
- [ ] **整改与复核**：译者处理独审问题，独审者复核受影响部分，重要问题全部闭环，记录最终稿 SHA-256 与明确通过结论。
- [ ] **正式晋级**：独审通过后才将核验稿从 `drafts/<篇章ID>.json` 晋级 `translations/<篇章ID>.json`，核实 ID、哈希及审校报告。
- [ ] **G2 验收放行**：只有独审证据与文件状态同步完备才可进入 G3；未通过时保持草稿。

## G3–G5｜正式页面、验证和远端交付
- [ ] G3：生成完整正式 HTML，保留内容、图表、注释、章节锚点、原书顺序和相邻篇章链接，绝不以草稿占位。
- [ ] G4：运行本书适用的内容构建及根 `tools/build_site.py` / `tools/check_site.py` 等检查，核对其他书未被影响。
- [ ] G5：在约定分支提交源文、最终译文、审校报告、TODO 与必要的构建产物；推送后回读远端 SHA/文件/目录，确认正式发布状态。
- [ ] 同步 `todo/README.md`、`translation-plan.md`（若进度文字需要更新）、书内 README 和实际 `content-manifest.json` 状态，不得超前勾选。

## 实际完成记录（执行时填写）
- **来源版本及本篇哈希**：原 PDF SHA-256 `9e46a5e5ac8a493aab16c5ae1915fe058e5ce54c292f1da76712b6e178726ee4`；已建立 107 个源译块，JSON 哈希待后续审校时核算。
- **英中逐块对校**：未开始。
- **中文独立通读**：未开始。
- **最终复核与独立复核**：未开始。
- **图表与练习核对**：未开始。
- **真实 SHA-256、提交 URL/分支**：无。
- **未决问题及来源页码**：第 36–38 页价值观清单可能在原 PDF 中缺失，需逐页检查；第 41 页源文有重复句。三遍自检和独立审校未开始。
