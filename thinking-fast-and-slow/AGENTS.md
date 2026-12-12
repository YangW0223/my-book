# 《思考，快与慢》翻译与审校规则

遵守根 [AGENTS.md](../AGENTS.md)、[TRANSLATION_PLAN.md](../TRANSLATION_PLAN.md)、[TRANSLATION_STANDARDS.md](../TRANSLATION_STANDARDS.md)。开工前阅读本书 [详细计划](./translation-plan.md)、[TODO 索引](./todo/README.md)、[术语表](./glossary.md) 和实际篇章 TODO；本文件只补充本书特殊风险，不重新定义通用质量标准。

## 唯一来源与版本锁定
- 英文 Thinking, Fast and Slow，Daniel Kahneman，Farrar, Straus and Giroux；版权 2011；标识 9781429969352；OPF 元数据日期 2017-02-02（不是已核实的新版出版日期）。文件来自本次用户上传；未确认版次。
- SHA-256：`42b95962005cffe54197bc782d75ab5c75e58df8a2edbfc26ccbaad86c927bd3`，4,038,963 字节；原件已归档到私人文件库 `/my-book/thinking-fast-and-slow/original/Thinking-Fast-and-Slow-English.epub`，GitHub 原文目录只保存元数据，不含 EPUB 二进制。每次实际翻译/审校前重新取得原件并核对哈希。无法读取或版本不一致则暂停该篇。
- 按 NCX、独立导航 `OEBPS/nav.xhtml`、OPF manifest/spine、正文 XHTML 实际标记和引用交叉核验。5 部分、38 章，不将部标题、导言、结语、附录、致谢、尾注、索引计入正文 38 章。
- XHTML 的 chapterHeadA 等 class 是实际小节的重要线索，不只看 h2/h3；保留开篇无标题段落和 “Speaking of ...” 示例，不因未列在目录而遗漏。
- 集中尾注文件 not01 有 40 组（导言、38 章、结语），notdis 为说明；附录 A 另有 dm02 内的 25 条 p.endnote（元素计数，逐条核对后确认）。8 个独立脚注分别关联第 5 章（1）、第 9 章（2–6）、附录 A（7）、附录 B（8），不另作正文章节。参考文献保留原始可追溯信息。

## 本书特有的语义风险
- System 1 / System 2 是作者用于解释认知的模型，不将系统人格化叙述误写为具体脑区或神经解剖学定论。区分直觉、自动加工、努力、控制与理性。
- 严格区分 heuristic、bias、availability、representativeness、anchoring、base rate、regression to the mean、validity；避免将统计上的均值回归译成因果机制，将概率、频率、相关性与预测准确性混淆。
- 区分 probability 与 decision weight、risk 与 uncertainty、reference point 与 absolute wealth、loss aversion 与 risk aversion、utility 与 experienced/decision utility、experiencing self 与 remembering self；所有工作译名先写术语表，改动时跨章复核。
- 实验中的问题、备选项、样本量、比例、概率、正负号、收益/损失、条件和对照必须保持；先呈现问题再呈现解释，不能提前泄露答案。案例中人物选择或错误直觉不是作者认可的事实。
- 第 4 章启动效应等历史研究忠实呈现作者当时的陈述；如需讨论后续重复验证争议，必须另作有来源的译注，不能无声改写原论述。不同研究的证据强度不得一概而论。
- 保留图像、公式、表格、图注及邻近说明的对应；区分插图、公式、装饰图及内联符号。逐处记录符号的位置与方向，禁止按相同文件名全局去重。先对照 CSS 确认同一位置互斥显示的兼容副本，只呈现一次。核查坐标、概率、箭头、符号、图中文字。附件中的学术原文区分共同作者及不同论文的脚注、引文和参考文献。
- 尾注以原句短语/实际链接定位；新增编号标为编辑定位，不冒充原注号。索引保留原书页码/定位符，不用 EPUB 阅读器动态页码替代；待正文术语稳定后再对齐。

## 工作流与发布边界
- 每篇先查本篇 G0，按实际自然小节拆分稳定来源块；初译和三遍自检稿只进 drafts/<id>.json。完整原文块和未经授权的正文/图像不得写入公开 Git；必要时将原文块与私人译稿保存在受限工作区，公开仓库仅同步允许公开的元数据和任务状态。
- 必须由未参与初译的独立审校者逐块对照，记录来源、草稿及最终稿实际 SHA-256、修订闭环和明确通过结论；没有独审不得写入 translations/、生成正式阅读 HTML 或标记 G2/已发布。
- 一原章一正式阅读页。目录、部标题及附属资料按其真实类型展示；每篇提交、远端核验后才更新对应 TODO，公共构建/全站检查按根规则执行。不具备许可或发布条件时保留在私人工作区，不伪造发布进度。
- 当前进度以 content-manifest.json 和 todo/README.md 为准；初稿不代表审校完成。无正式发布正文前 books.json 使用 preparing。
