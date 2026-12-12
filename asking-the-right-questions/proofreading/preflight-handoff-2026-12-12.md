# 《学会提问》Pearson 第12版｜全书审前复核与独立审校交接报告（2026-12-12）

> **审前结论：17/17份跟踪单元已经完成有证据范围的审前定向核查；第12版已有草稿1,010/1,010源译块，34/34份JSON SHA-256与manifest一致，块ID缺失/重复/空白为0。没有独立审校，不能进入正式版。**

## 来源、执行范围与可验证数据

- 用户提供的源文件是2018年Pearson Twelfth Edition PDF，191物理页，SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`；旧第8版译稿不在本轮来源范围。
- GitHub当前审查工作分支：`review/asking-12e-content-preflight`，**与main分离且尚未合并**。不同书籍的并行编辑使main继续前进，因此合并之前需重新比对分支和处理可能的冲突。
- **17/17单元已完成译者三遍文本自检；本轮是相同维护任务进行的第二轮审前定向核查，不满足“未参与初译的不同审校者逐块对校”的独立性条件。**
- 2026-12-12对本分支实际重新读取17份英文来源JSON和17份中文草稿JSON、计算34个SHA-256并与`content-manifest.json`逐项比对，全部一致；版本SHA一致17/17；无遗漏ID、额外译文ID、重复ID或空译文；**这些不等于按PDF自然段证明源文无漏，更不等于语义审校通过。**

## 单元交接明细

| 单元 | 中英对应块 | 审前定向核查记录 | 独立审校状态 |
| --- | ---: | --- | --- |
| front-matter | 33 | proofreading/preflight-front-matter.md | not_started |
| table-of-contents | 143 | proofreading/preflight-table-of-contents.md | not_started |
| preface | 32 | proofreading/preflight-preface.md | not_started |
| chapter-1 | 76 | proofreading/preflight-chapter-1.md | not_started |
| chapter-2 | 54 | proofreading/preflight-chapter-2.md | not_started |
| chapter-3 | 65 | proofreading/preflight-chapter-3.md | not_started |
| chapter-4 | 81 | proofreading/preflight-chapter-4.md | not_started |
| chapter-5 | 113 | proofreading/preflight-chapter-5.md | not_started |
| chapter-6 | 116 | proofreading/preflight-chapter-6.md | not_started |
| chapter-7 | 66 | proofreading/preflight-chapter-7.md | not_started |
| chapter-8 | 19 | proofreading/preflight-chapter-8.md | not_started |
| chapter-9 | 82 | proofreading/preflight-chapter-9.md | not_started |
| chapter-10 | 60 | proofreading/preflight-chapter-10.md | not_started |
| chapter-11 | 12 | proofreading/preflight-chapter-11.md | not_started |
| chapter-12 | 44 | proofreading/preflight-chapter-12.md | not_started |
| chapter-13 | 10 | proofreading/preflight-chapter-13.md | not_started |
| index | 4 | proofreading/preflight-index.md | not_started |
| **总计** | **1010** | **17项审前记录** | **0项通过** |

## 已识别的高风险审校项目

1. **源书事实/内部不一致**：第1章2009电影演员与实际演员表不吻合；第2章示范回答引用练习没有的话；第4章Brandeis引语1923归属尚无确定出处；第7章Thomas Watson 1943五台计算机名言缺乏可靠一手归属；第9章高管盗窃案例突然类比terrorism；第12章Trump/Obama免社区学院学费政策的历史归属疑点；Index词条Final Word/Final Words差异及疑似越界页码194。均只登记证据，**未将原书英文/原作者叙述擅改**。
2. **译文已修订的语义问题**：章节1酒精成瘾术语、3教授调查属于受访者意见、6 polygamy范围、7 60%不增“约”、9关联判断不得泛化为“只要就一定”、10乘客个人遭窃风险与物品构成比例、12 should allow的规范力度，以及多处编者说明混入作者正文。准确修改与新草稿哈希见各章`proofreading/`。
3. **版面图示有文本但尚未重建**：第3章燃料/汽车及手推车漫画、第5章五项假设及价值冲突表、第7章七类证据、第8章PROS/CONS、第9章因果归因关系图、第10章两张截断/完整纵轴柱图、第11章五项与九类清单、第12章五项政策条件与三项替代结论、第13章十项与四项径向图；每张必须在独审和发布阶段核准层级、方向、数据及所需使用权。
4. **跨页语义**：第8章七组`——`/ `——`是人工分页续接而非作者标点；此外多个章节使用整页级源译块，须建立可追溯自然段跨页关系，避免正式HTML中出现断句/重复。详见[跨页专项报告](./cross-page-artifact-audit.md)。
5. **数字差异机器扫描**：初步原文/中文数字字符串对比发现多种“格式不同但意思相同”的情况，例如`2.2 million`→“220万”、英文`over 200`→“二百多”、`20th century`→“二十世纪”以及源PDF页眉页码；不应自动按数字字符串差异断定误译或清零差异。下一位审校者应重点核对单位、分母、统计期间、比较范围和图形数值。
6. **版权与发布**：原件PDF版权页标注All Rights Reserved。私人持有原件及维护翻译草稿不证明拥有公开发行完整翻译衍生作品的许可；在尚未确认传播权、独审及网站验收前，不发布完整正式HTML、不改变书架`preparing`状态。

## 下一位独立审校者操作要求

1. 单独重新读取PDF原件，不沿用本报告的“已修复”结论作为真理；从根`AGENTS.md`、`TRANSLATION_STANDARDS.md`、书内`AGENTS.md`以及每篇`todo/<id>.md`开始，记录本人身份、覆盖范围、原件/源稿/译稿SHA。
2. 每篇`sources/*.json`与`drafts/*.json`逐块英中独立对校；对于整页来源，进一步以自然段与可视PDF图表为单位确认漏译、重复、错译、概率/否定/因果/数量及原作者/译注边界。抽查不能替代整章。
3. 按P0/P1/P2/P3分级登记并逐项闭环，对不同审校者修改后草稿重新哈希和回核；只有独立审校者明确签署通过的单元才可从`drafts/`晋级`translations/`。
4. 图表的合法使用/重绘及完整PDF可视核查、正式HTML/导航/跨页拼接/全站构建和部署属于G3–G5，必须单独完成；不能因为本次结构性哈希检查通过就直接发布。

**实际放行结论：译者自检17/17，审前定向记录17/17，独立审校0/17，正式发布0/17。**
