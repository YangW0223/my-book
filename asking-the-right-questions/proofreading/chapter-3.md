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

## 2026-12-12 · 续作局部定向对照（非独立审校）

- 对照实际第12版PDF第42页油泵→汽车的论证构成图、第45页先有结论再购物找理由的漫画，及 `p42-002/p42-003/p44-003/p45-002/p45-003/p45-004` 六个来源块的中文。
- `p45-002/p45-004`（P1术语一致性）：英文 `managed reasoning` 并非一般“受控推理”，而是以既定结论为方向挑选理由与证据；修为“预设结论式推理”，同步 `glossary.md`。
- `p42-002/p42-003/p44-003/p45-003/p45-004`（P2）：删除混入作者译文的“图中标注”“图题”“强调语”“漫画人物对白”等编辑标签；相应图文角色在本记录和原文的 `kind`／源块定位中保存。正式复刻图形仍需独立验收。
- 修改后草稿SHA-256：`4d08c1799fd6762acd1f43df22fb53d5a171301e95b7af214a880e87365a3508`。只对列出的来源块开展定向复核，`independentReview=not_started`、G2未通过，不计全章独立审校。


## 2026-12-12 · 第3章全单元原件复核

- 固定受审提交 `63deaecd27d52b81d2db6eb845b93436d160d159`，实际原件重新计算SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`，191页。查看实际PDF40–51页全部12页渲染及提取文字。受审源/旧稿SHA-256 `9dbdb2783ab9a11c9c3796fbf692e730ed5f4dba6c939935f4ebe49972125a86` / `4d08c1799fd6762acd1f43df22fb53d5a171301e95b7af214a880e87365a3508` 与manifest一致。
- 实际阅读65/65英中块，包括三项学习目标、warrants定义、两幅图、六条理由提示词、三个练习与两篇示范答案。按实际PDF默认提取顺序规范化英数字符，SHA一致10/12页，计数一致12/12页；不匹配页40、42，该比较不证明标点、图像或语义一致，阅读顺序仍需实际版面核对。
- 历史5项补证，新增11项（P1 4、P2 7），修改10个译文块；其余55块保留。第45页图像中文元数据统一为预设结论式推理，全部英文块及ID不变。

| ID／来源块 | 等级 | 英文依据 | 修订原因 |
|---|---|---|---|
| C3-IND-01 · p40-006 | P2 | We would have no basis for deciding whether to agree with the statements | 原译将两句压缩为追问，遗漏没有依据决定是否同意的明确判断。 |
| C3-IND-02 · p41-002 | P2 | support or justify conclusions | justify 是给出合理依据，不一定是证明；维持本章理由和证据层次区分。 |
| C3-IND-03 · p41-002 | P2 | warrants ... both the reasons and the evidence | 与术语表统一为支持性依据，并保留原书明示的两部分定义。 |
| C3-IND-04 · p43-003 | P1 | Many indicated that they believed that students ... | 恢复调查中教授的信念归属，避免把受访者意见转述成关于学生的确定事实。 |
| C3-IND-05 · p43-003/p43-007 | P2 | The indicator word ... italicized; Therefore; should | 原书明确用斜体指示线索，草稿未保留强调；恢复两处结论提示词的视觉功能。 |
| C3-IND-06 · p43-008 | P1 | decide to terminate a potential life | decide to do 指决定去做，原译误为决定是否去做，改变原论证的行为范围。 |
| C3-IND-07 · p44-005 | P1 | because the evidence is | 原书44页两栏共6条理由提示语；此项在右栏同一行，不能拆为because与the evidence is两项。 |
| C3-IND-08 · p45-002 | P2 | managed reasoning | 正文定义已修正，但后续律师例子仍用受控推理，统一术语。 |
| C3-IND-09 · p47-002/p47-002 | P2 | which levels players should be allowed to be resurrected in | 争议问题是允许复活的等级范围，不是玩家应实际在哪些等级复活。 |
| C3-IND-10 · p48-002 | P1 | the reasons we can find are weak or in obscure blogs ... develop a different conclusion | 原句为薄弱或出自不知名博客的析取条件，原译误为同时满足；并弱化应重新形成结论的要求。 |
| C3-IND-11 · p49-005 | P2 | most parents are working during the afternoons | most parents 不是许多家庭，且工作主体为家长。 |

- 新源文件SHA-256 `dc14f81d018353fdfea1b7215790d7ac9918ea205f1de859e4840950295624d3`（仅中文图像元数据变更）；新草稿SHA-256 `1a5666ca3a5cf34c34adbc73bfdd419cad82c788bbbc658ca9257fc674bda76e`，与manifest同步。所有修订均待真正独立审校确认；未证实独立审校者身份或隔离代理，G2–G5仍未放行。
