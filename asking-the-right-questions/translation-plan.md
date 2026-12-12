# 《学会提问》（第 12 版）· 重新制定的翻译执行计划

> 本计划于 **2026-12-12** 根据用户新上传的 **Pearson 2018 年第 12 版** PDF 重新建立，完全替代第 8 版的书内翻译计划和章节进度。此前中文草稿、英文来源块、序言审校结论均已宣告作废，**不得复制或沿用为本版译文**。被撤销的旧稿只保留在 Git 历史中供审计，详见 [版本迁移说明](./VERSION_MIGRATION.md)。

## 1. 唯一翻译来源与版本锁定

- 英文书名：*Asking the Right Questions: A Guide to Critical Thinking*；作者 M. Neil Browne、Stuart M. Keeley；**Twelfth Edition，2018，Pearson**。
- 用户提供的 PDF：**191 物理页、8,218,457 字节、SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`**。PDF 第 16 页为正文印刷第 1 页；第 12–15 页为 Preface；第 188–191 页为 Index。
- **原件已存私人 ChatGPT Library**：`/my-book/asking-the-right-questions/original/Asking-the-Right-Questions-12th-Edition-English.pdf`。公开 GitHub 的 `original/` 仅保存书目元数据和校验说明，**完整 PDF 并未进入 Git**；没有公开传播许可前不得推送该二进制。
- 开始任何新的 source/或 draft/ 文件前，先取得可实际打开的完整 PDF，并现场比对 SHA-256；不能凭旧版提取块、文件名或对话记忆确认来源。
- 17/17 单元文本独审通过，[私人正式阅读版 v1.0.0](./proofreading/private-edition-v1.0.0.md)已交付。[线上版发布与验收记录](./proofreading/web-edition-v1.0.0.md)。书架仍为 `preparing`。[独审与校样验收](./proofreading/independent-acceptance.md)

## 2. 第 12 版的篇章结构与顺序

| 顺序 | 任务 | PDF 物理页 | 英文词数（估计） | 状态 | TODO |
| ---: | --- | ---: | ---: | --- | --- |
| 1 | 封面、扉页与版权页 | 1–5 | ≈397 | 文本独审通过，正式稿已晋级 | [front-matter](./todo/front-matter.md) |
| 2 | 原书目录 | 6–10 | ≈675 | 文本独审通过，正式稿已晋级 | [table-of-contents](./todo/table-of-contents.md) |
| 3 | 序言 | 12–15 | ≈1,635 | 文本独审通过，正式稿已晋级 | [preface](./todo/preface.md) |
| 4 | 第 1 章 · 正确提问的益处与方法 | 16–30 | ≈6,159 | 文本独审通过，正式稿已晋级 | [chapter-1](./todo/chapter-1.md) |
| 5 | 第 2 章 · 争议问题与结论是什么？ | 31–39 | ≈3,411 | 文本独审通过，正式稿已晋级 | [chapter-2](./todo/chapter-2.md) |
| 6 | 第 3 章 · 理由是什么？ | 40–51 | ≈4,281 | 文本独审通过，正式稿已晋级 | [chapter-3](./todo/chapter-3.md) |
| 7 | 第 4 章 · 哪些词语或短语存在歧义？ | 52–66 | ≈6,157 | 文本独审通过，正式稿已晋级 | [chapter-4](./todo/chapter-4.md) |
| 8 | 第 5 章 · 有哪些价值观假设与描述性假设？ | 67–85 | ≈7,563 | 文本独审通过，正式稿已晋级 | [chapter-5](./todo/chapter-5.md) |
| 9 | 第 6 章 · 推理中是否存在谬误？ | 86–102 | ≈6,204 | 文本独审通过，正式稿已晋级 | [chapter-6](./todo/chapter-6.md) |
| 10 | 第 7 章 · 个人经历、个案、证言与权威陈述作为证据的价值 | 103–114 | ≈4,618 | 文本独审通过，正式稿已晋级 | [chapter-7](./todo/chapter-7.md) |
| 11 | 第 8 章 · 证据质量如何：个人观察与研究？ | 115–133 | ≈8,028 | 文本独审通过，正式稿已晋级 | [chapter-8](./todo/chapter-8.md) |
| 12 | 第 9 章 · 是否存在其他可能的原因？ | 134–147 | ≈4,941 | 文本独审通过，正式稿已晋级 | [chapter-9](./todo/chapter-9.md) |
| 13 | 第 10 章 · 统计数据是否具有误导性？ | 148–157 | ≈3,782 | 文本独审通过，正式稿已晋级 | [chapter-10](./todo/chapter-10.md) |
| 14 | 第 11 章 · 遗漏了哪些重要信息？ | 158–169 | ≈4,948 | 文本独审通过，正式稿已晋级 | [chapter-11](./todo/chapter-11.md) |
| 15 | 第 12 章 · 可以得出哪些合理结论？ | 170–177 | ≈2,689 | 文本独审通过，正式稿已晋级 | [chapter-12](./todo/chapter-12.md) |
| 16 | 第 13 章 · 妨碍批判性思维的障碍 | 178–187 | ≈3,952 | 文本独审通过，正式稿已晋级 | [chapter-13](./todo/chapter-13.md) |
| 17 | 索引 | 188–191 | ≈764 | 文本独审通过，正式稿已晋级 | [index](./todo/index.md) |

**统计口径：** 13 章正文，另有书前信息、位于书前的 Contents、Preface、Index 四项，共 **17 个跟踪单元**。第 3 页与第 11 页为空白说明页，不算章节；原书 **Final Words 位于第 13 章中（约 PDF 185 页起）**，不能另立独立结语。英文词数仅用于排任务，不是版面/完整性验收凭据。

## 3. 为什么必须从零制定

1. **第 8 版14章，第 12 版13章**；第 12 版将价值观假设与描述性假设合并在第 5 章，而旧版曾分为两章。
2. 新版第 7/8 章分配证据类型的方式不同；第 9/10/11/12 章分别对应其他可能原因、统计、遗漏信息和合理结论，不能沿用旧章号。
3. **第 13 章是「妨碍批判性思维的障碍」**，包含灰度思维以后进一步延伸的心理因素与末尾 Final Words；旧版「练习与回顾」和独立 Final Word 在新版的结构中不存在。
4. 第 12 版增改实例、练习和图示，旧版原文、译文、题目/答案、页码和译者自检记录无法直接证明新版质量。即使个别句子相同，也必须重新按新版 PDF 核验。

## 4. 分篇任务和检查门禁

- **G0｜来源完整性**：核实当前 PDF 哈希及实际可见页；清点本篇 Learning Objectives、主小节、图表、Attention、Critical Question、Exercises、Sample Responses、作者注释与版式；明确不适用项目和任何文本缺失。提取 `sources/<id>.json` 时每块带稳定 ID、物理页、原文和图片定位；**只有本版来源可以写入**。
- **G1｜逐小节翻译初稿**：按照每篇 TODO 中列出的真实小节分组翻译，保留观点/结论/理由/证据的区分、条件、否定、概率、示例的立场；图表与文字共同译出。合稿到 `drafts/<id>.json`，不进入正式译文目录。
- **G2｜译者三遍自检 + 强制独立审校**：先逐句英中语义对校，再脱离原文通读中文，再对照终稿复核；由不同审校者独立逐块审校、问题闭环及记录真实 SHA-256 后才可放行。未通过不能生成 `translations/`。
- **G3｜正式结构化章节**：经 G2 放行后，生成一原章一 HTML，保留章题、插图、练习、示范回答、小节锚点及相邻章节；未发布篇章不建假 HTML。
- **G4｜验证**：依据 `TRANSLATION_STANDARDS.md` 内容与图像验证，并在需要发布时执行全站构建与技术检查；程序验证不代表语义审校。
- **G5｜逐篇提交和核实**：每章的来源、译文、审校报告和本篇 TODO 一起提交；远端成功后才能标记该项提交完成，回读 commit SHA、相关文件、manifest 与书籍展示状态。

**每完成一项才将其 Markdown `- [ ]` 勾成 `- [x]`。** G0、G1、G2、G3、G4、G5 相互独立；旧版任务上的已勾选记录一律不继承。

## 5. 逐章重点与图文完整性

### 第 1 章：正确提问的益处与方法
- 原文：*The Benefit and Manner of Asking the Right Questions*；物理页 16–30；预计 6159 个英文词。
- 工作分组：1. The Noisy, Confused World We Live In；2. Experts Cannot Rescue Us, Despite What They Say；3. The Necessity of Relying on Our Mind；4. Critical Thinking to the Rescue；5. The Sponge and Panning for Gold: Alternative Thinking Styles；6. Weak-Sense and Strong-Sense Critical Thinking；7. Critical Thinking and Other People；8. Keeping the Conversation Going；9. Writing and Speaking as Critical Thinkers。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 2 章：争议问题与结论是什么？
- 原文：*What Are the Issue and the Conclusion?*；物理页 31–39；预计 3411 个英文词。
- 工作分组：1. Kinds of Issues；2. Searching for the Issue；3. Searching for the Author’s or Speaker’s Conclusion；4. Clues to Discovery: How to Find the Conclusion；5. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 3 章：理由是什么？
- 原文：*What Are the Reasons?*；物理页 40–51；预计 4281 个英文词。
- 工作分组：1. Initiating the Questioning Process；2. Words That Identify Reasons；3. Keeping the Reasons and Conclusions Straight；4. Reasons First, Then Conclusions；5. Writing and Speaking as Critical Thinkers；6. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 4 章：哪些词语或短语存在歧义？
- 原文：*What Words or Phrases Are Ambiguous?*；物理页 52–66；预计 6157 个英文词。
- 工作分组：1. The Confusing Flexibility of Words；2. Locating Key Terms and Phrases；3. Checking for Ambiguity and Determining Ambiguity；4. Context and Ambiguity；5. Ambiguity, Definitions, and the Dictionary；6. Limits of Your Responsibility to Clarify Ambiguity；7. Writing and Speaking as Critical Thinkers；8. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 5 章：有哪些价值观假设与描述性假设？
- 原文：*What Are the Value and Descriptive Assumptions?*；物理页 67–85；预计 7563 个英文词。
- 工作分组：1. General Guide for Identifying Assumptions；2. Value Conflicts and Assumptions；3. From Values to Value Assumptions and Typical Value Conflicts；4. The Communicator’s Background and Consequences as Clues；5. The Value of Knowing the Value Priorities of Others; Values and Relativism；6. Identifying and Evaluating Descriptive Assumptions；7. Illustrating Descriptive Assumptions and Common Descriptive Assumptions；8. Clues for Locating Assumptions；9. Writing and Speaking as Critical Thinkers；10. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 6 章：推理中是否存在谬误？
- 原文：*Are There Any Fallacies in the Reasoning?*；物理页 86–102；预计 6204 个英文词。
- 工作分组：1. A Questioning Approach to Finding Reasoning Fallacies；2. Evaluating Assumptions as a Starting Point；3. Discovering Other Common Reasoning Fallacies；4. Looking for Diversions；5. Sleight of Hand: Begging the Question；6. Summary of Reasoning Errors and Expanding Your Knowledge；7. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 7 章：个人经验、个案、证言与权威陈述作为证据的价值
- 原文：*The Worth of Personal Experience, Case Examples, Testimonials, and Statements of Authority as Evidence*；物理页 103–114；预计 4618 个英文词。
- 工作分组：1. Fact or Opinion?；2. The Need for Dependable Evidence；3. Sources of Evidence；4. Personal Experience as Evidence；5. Case Examples as Evidence；6. Testimonials as Evidence；7. Appeals to Authority as Evidence；8. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 8 章：证据质量如何：个人观察与研究？
- 原文：*How Good Is the Evidence: Personal Observation and Research Studies?*；物理页 115–133；预计 8028 个英文词。
- 工作分组：1. Personal Observation as Evidence；2. Biased Surveys and Questionnaires；3. Research Studies as Evidence；4. General Problems with Research Findings；5. Generalizing from the Research Sample；6. Generalizing from the Research Measures；7. When You Can Most Trust Expert Opinion；8. Research and the Internet；9. Writing and Speaking as Critical Thinkers；10. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 9 章：是否存在其他可能的原因？
- 原文：*Are There Rival Causes?*；物理页 134–147；预计 4941 个英文词。
- 工作分组：1. When to Look for Rival Causes；2. The Pervasiveness of Rival Causes；3. Detecting Rival Causes；4. The Cause or a Cause；5. Multiple Perspectives as a Guide to Rival Causes；6. Confusing Causation with Association；7. Confusing “After This” with “Because of This”；8. Explaining Individual Events or Acts；9. Evaluating Rival Causes；10. Rival Causes and Your Own Communication；11. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 10 章：统计数据是否具有误导性？
- 原文：*Are Any Statistics Deceptive?*；物理页 148–157；预计 3782 个英文词。
- 工作分组：1. Unknowable and Biased Statistics；2. Confusing Averages；3. Measurement Errors；4. Concluding One Thing, Proving Another；5. Deceiving by Omitting Information；6. Using Statistics in Your Writing；7. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 11 章：遗漏了哪些重要信息？
- 原文：*What Significant Information Is Omitted?*；物理页 158–169；预计 4948 个英文词。
- 工作分组：1. The Benefits of Detecting Omitted Information；2. The Certainty of Incomplete Reasoning；3. Questions That Identify Omitted Information；4. But We Need to Know the Numbers；5. The Importance of the Negative View；6. Omitted Information That Remains Missing；7. Writing and Speaking as Critical Thinkers；8. Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 12 章：可以得出哪些合理结论？
- 原文：*What Reasonable Conclusions Are Possible?*；物理页 170–177；预计 2689 个英文词。
- 工作分组：1. Dichotomous Thinking: Impediment to Considering Multiple Conclusions；2. Grey Thinking: Two Sides or Many?；3. Productivity of If-Clauses；4. The Liberating Effect of Recognizing Alternative Conclusions；5. Summary, Practice Exercises and Sample Responses。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 第 13 章：妨碍批判性思维的障碍
- 原文：*Speed Bumps Interfering with Your Critical Thinking*；物理页 178–187；预计 3952 个英文词。
- 工作分组：1. The Discomfort of Asking the Right Questions；2. Thinking Too Quickly；3. Stereotypes；4. Mental Habits That Betray Us；5. Halo Effect and Belief Perseverance；6. Availability Heuristic and Answering the Wrong Question；7. Egocentrism；8. Wishful Thinking；9. Final Words (本章内部小节，不能拆成独立结语)。
- 完整性要求：按本章 PDF 可视内容核对图表、章节目标、例子、Practice Exercises 与 Sample Responses；未核对项不得勾选。

### 非正文章节

- 书前信息：准确保存版本、作者、出版与版权信息；不将版权页内容误当正式译文授权。
- Contents：书前目录，按第 12 版真实层级/印刷页码建立映射，不沿用旧版后置目录。
- Preface：翻译第 12 版序言四个 PDF 页，包含作者对本次修订的说明与致谢。
- Index：只在全书目录/正文/术语确定后处理；逐一保留索引对应的**印刷页码**和主题层次，避免把 PDF 物理页当成原书印刷页。

## 6. 当前准备阶段、风险与恢复顺序

- 已核实 PDF 的版次、作者、页数、哈希、书前目录、13 章边界和内部 Final Words；并已把 PDF **私人归档**。
- 17/17 单元文本独审通过，[私人正式阅读版 v1.0.0](./proofreading/private-edition-v1.0.0.md)已交付。[线上版发布与验收记录](./proofreading/web-edition-v1.0.0.md)。
- 私人正式稿和阅读页已交付。线上版以发布与验收记录为准。
- 恢复顺序：根 `AGENTS.md` → `TRANSLATION_PLAN.md` → `TRANSLATION_STANDARDS.md` → 本书 `AGENTS.md` → 本计划 → [TODO 总索引](./todo/README.md) → 当前篇 TODO → 本版 PDF 真实文件和哈希 → GitHub 当前分支。
- 旧版无效提交定位见 [VERSION_MIGRATION.md](./VERSION_MIGRATION.md)。若后续要将原版 PDF 公开推送，必须先独立确认传播权限；私人文件库已保存不等于 GitHub 文件可访问。



### 以下为阶段记录，当前进度见篇章表

每一篇在 `issues/<篇章ID>.md` 记录 OPEN 疑点、物理页、来源块 ID、暂定译法和后续检查动作。问题日志只是翻译阶段的风险登记，不等于审校通过；不对未经核实的原文、图表或事实作无证据的修正。第 8 章记录见 [issues/chapter-8.md](./issues/chapter-8.md)。

## 2026-12-12 · 第11章译者自检续做

第12版PDF158–169页12/12块已完成译者三遍文本自检，修订限定范围、跨页和译注混入；见[proofreading/chapter-11.md](./proofreading/chapter-11.md)。仍为`draft`，无独立审校、不晋级`translations/`。下一项按顺序对第12章自检，之后第13章与索引。

## 2026-12-12 · 第12章译者自检续做

PDF170–177页44/44英中块完成译者三遍文本自检，修复跨页重复、排他限定和混入作者正文的译者说明，详见[proofreading/chapter-12.md](./proofreading/chapter-12.md)。仍为`draft`，没有独立审校、不晋级正式译文；下一章为第13章。

## 2026-12-12 · 第13章译者自检续做

PDF178–187页10/10页级块完成三遍译者自检，图186/187的十障碍与四能力图已目视核对，正式复现/独立对校仍待开展；详见[proofreading/chapter-13.md](./proofreading/chapter-13.md)。**正文13/13章已经完成译者文本自检，但0章通过独立审校；正式发布仍为0章。** 下一步Index索引。

## 2026-12-12 · 17/17跟踪单元译者自检阶段完成

第12版书前信息、目录、序言、13章正文和索引全部17/17单元已有草稿并完成译者三遍文本自检。索引PDF188–191页4/4页级块核对、10处See交叉引用及两个原书索引疑点记录于[proofreading/index.md](./proofreading/index.md)。**本进度不构成独立审校通过：独立审校0/17，正式章节0/17，仍在drafts/。** 后续由另一审校者逐篇检查英文源文、图文、术语、索引参照并形成独立记录；通过后才晋级translations/和发布HTML。

## 2026-12-12 全书块级完整性证明

[结构及哈希核验报告](./proofreading/full-draft-coverage-2026-12-12.md)已验证17/17单元、1010/1010来源译文ID映射，34份JSON哈希符合manifest，所有来源版次一致。该结果仅为数据完整性核验；细粒度PDF内容覆盖与独立审校仍未通过，正式出版仍为0章。

## 2026-12-12 · 定向精修阶段结束，转入独立审校准备

第12版17/17跟踪单元均已有三遍译者自检稿，随后完成逐篇定向来源对照与有证据的精修。局部精修**不属于**独立审校，对剩余未覆盖语句不作质量承诺。更新后的全部34份源/译JSON哈希、1010项双语ID映射及130条OPEN问题编号详见[续作后全书结构校验报告](./proofreading/resumed-targeted-audit-2026-12-12.md)。

后续的优先级为：先由未参与初译的审校者独立复核书前/目录/序言，再按第1至13章逐章对照英文，并对图表、练习、含跨页连句的页级块做更细的自然段核验；最后完成索引词条ID与交叉引用目标的复核。尤其第8章19个页级块、第11章12个页级块、第13章10个页级块和索引4个页级块，不能因为块ID一致就认定覆盖了每个自然段和可视图示。所有未放行内容留在drafts，`translations/`与正式章节继续为空。

## 2026-12-12 · 台账分流（独审准备）

15份日志共131个唯一编号，130项是之前的历史快照。以[分类台账](./issues/triage.md)与[逐篇独审任务](./todo/independent-review.md)为入口，先书前信息、目录、序言，再第1–13章，最后索引；保留原有全部历史问题和草稿，分类不是独立审校通过。

## 2026-12-12 · 书前信息实际复核

实际PDF1–5页及33/33源译块已复核，原件与源译稿SHA-256均重新计算匹配，确认FM-IND-01已修正。尚不能证明独审者独立性，保持draft，不签署G2。下一项仍为可确认独立性的书前信息审校，之后按原书顺序推进。[复核报告](./proofreading/front-matter.md)。
