# 《掌控谈话》翻译计划

## 1. 来源与版本

书籍 ID：`never-split-the-difference`；英文名 Never Split the Difference: Negotiating As If Your Life Depended On It；Chris Voss · Tahl Raz，HarperCollins 2016。原件 `Never-Split-the-Difference-2016-English.epub`，506,787字节，SHA-256 `84a69519add24bc910a7489056353244fc379218a386a93a1296cdc27cf74871`。原件已归档私人 Library `/my-book/never-split-the-difference/original/Never-Split-the-Difference-2016-English.epub`；公开仓库无二进制，版权许可待核验。详见 [original/source-manifest.json](original/source-manifest.json)。EPUB ZIP 检查通过，OPF 30项资源，spine 24项（均顺序可读），目录 toc.ncx。正文10章、约74,120英文词（按空白分词估算，不作验收指标）。

## 2. 全书范围与来源映射

| 顺序 | ID | 工作标题 | EPUB资源 | 估计词数 | 状态 |
|---|---|---|---|---:|---|
| 1 | `front-matter` | 封面与扉页 | `titlepage.xhtml`、`text/part0000.html` | 0 | 待独立审校 |
| 2 | `dedication` | 献词 | `text/part0001.html` | 21 | 待独立审校 |
| 3 | `table-of-contents` | 目录与电子书导航 | `text/part0002_split_000.html`、`text/part0002_split_001.html` | 438 | 未开始 |
| 4 | `chapter-1` | 谈判的新规则 | `text/part0003.html` | 6487 | 未开始 |
| 5 | `chapter-2` | 镜像回应 | `text/part0004.html` | 8352 | 未开始 |
| 6 | `chapter-3` | 不必感同身受，识别并说出情绪 | `text/part0005.html` | 7656 | 未开始 |
| 7 | `chapter-4` | 警惕“是”，掌握“不” | `text/part0006.html` | 6484 | 未开始 |
| 8 | `chapter-5` | 让对方说出改变谈判的两个词 | `text/part0007.html` | 4879 | 未开始 |
| 9 | `chapter-6` | 改变对方对现实的认知 | `text/part0008.html` | 8465 | 未开始 |
| 10 | `chapter-7` | 让对方以为自己掌控着局面 | `text/part0009.html` | 6552 | 未开始 |
| 11 | `chapter-8` | 确保协议得到执行 | `text/part0010.html` | 7868 | 未开始 |
| 12 | `chapter-9` | 有力地讨价还价 | `text/part0011.html` | 7529 | 未开始 |
| 13 | `chapter-10` | 寻找黑天鹅 | `text/part0012.html` | 9848 | 未开始 |
| 14 | `acknowledgments` | 致谢 | `text/part0013.html` | 892 | 未开始 |
| 15 | `appendix` | 制作一页纸谈判准备表 | `text/part0014.html` | 2089 | 未开始 |
| 16 | `notes` | 原书尾注 | `text/part0015.html` | 620 | 未开始 |
| 17 | `index` | 索引 | `text/part0016.html` | 3786 | 未开始 |
| 18 | `about-the-authors` | 关于作者 | `text/part0017.html` | 157 | 未开始 |
| 19 | `publisher-ad` | 出版方推广页 | `text/part0018.html` | 0 | 未开始 |
| 20 | `credits` | 制作人员 | `text/part0019.html` | 6 | 未开始 |
| 21 | `copyright` | 版权信息 | `text/part0020.html` | 137 | 未开始 |
| 22 | `about-the-publisher` | 关于出版社 | `text/part0021.html` | 78 | 未开始 |

不存在单独序言或结语，不创建虚假占位。24个spine资源归为22项任务，封面和扉页合并，Contents和Guide合并。正文无内嵌图像；封面、扉页与推广图3处图像引用待视觉与许可复核。尾注集中于 text/part0015.html，9 组章标题、23 条编号尾注，须逐条对照定位。原索引依电子版页码说明处理。

## 3. 按自然语义单元执行

### front-matter · 封面与扉页

- 英文原题：Cover and title page；来源：`titlepage.xhtml`、`text/part0000.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 封面；2. 扉页图像。
- 风险：图像内文字需在原件中核对；仅在许可范围内复用图片。
- 任务：[front-matter](todo/front-matter.md)。

### dedication · 献词

- 英文原题：Dedication；来源：`text/part0001.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 献词。
- 风险：保留称谓与致意对象。
- 任务：[dedication](todo/dedication.md)。

### table-of-contents · 目录与电子书导航

- 英文原题：Contents and Guide；来源：`text/part0002_split_000.html`、`text/part0002_split_001.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 原目录；2. 电子书导航 Guide。
- 风险：区分原书目录与电子阅读器导航；不得伪造页码。
- 任务：[table-of-contents](todo/table-of-contents.md)。

### chapter-1 · 谈判的新规则

- 英文原题：THE NEW RULES；来源：`text/part0003.html`；标题锚点 `_idParaDest-4`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇故事；2. 最聪明的笨人；3. 旧式谈判；4. 情感与理智；5. FBI的情绪研究；6. 生活即谈判；7. 本书说明。
- 风险：谈判新旧方法的区别；认知与情绪；FBI方法转变；日常谈判；全书说明。第 1 章有 4 个上标及 4 条尾注，分组标题采用 `p.notes`，逐条核对引文。
- 任务：[chapter-1](todo/chapter-1.md)。

### chapter-2 · 镜像回应

- 英文原题：BE A MIRROR；来源：`text/part0004.html`；标题锚点 `_idParaDest-6`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇；2. 假设与假说；3. 平复情绪；4. 放慢节奏；5. 声音；6. 镜像回应；7. 不对抗的交涉；8. 要点总结。
- 风险：区分假设与待验证假说；语速、声音与复述；避免对抗。上标元素 1 个；有对应集中尾注分组，须按实际内容核对。
- 任务：[chapter-2](todo/chapter-2.md)。

### chapter-3 · 不必感同身受，识别并说出情绪

- 英文原题：DON’T FEEL THEIR PAIN, LABEL IT；来源：`text/part0005.html`；标题锚点 `_idParaDest-8`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇；2. 战术性共情；3. 情绪标记；4. 化解负面、强化正面；5. 先清除障碍；6. 指责预演；7. 航班案例；8. 要点总结。
- 风险：战术性共情、情绪标记、指责预演；避免把推测变成事实。上标元素 2 个；有对应集中尾注分组，须按实际内容核对。
- 任务：[chapter-3](todo/chapter-3.md)。

### chapter-4 · 警惕“是”，掌握“不”

- 英文原题：BEWARE “YES”—MASTER “NO”；来源：`text/part0006.html`；标题锚点 `_idParaDest-10`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇；2. 谈判从“不”开始；3. 在对方的世界里说服；4. 说“不”的保护作用；5. 邮件技巧；6. 要点总结。
- 风险：区分同意、敷衍和承诺；邮件示例、对话语气与否定范围。上标元素 1 个；有对应集中尾注分组，须按实际内容核对。
- 任务：[chapter-4](todo/chapter-4.md)。

### chapter-5 · 让对方说出改变谈判的两个词

- 英文原题：TRIGGER THE TWO WORDS THAT IMMEDIATELY TRANSFORM ANY NEGOTIATION；来源：`text/part0007.html`；标题锚点 `_idParaDest-12`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇；2. 促成领悟；3. 用总结引出“没错”；4. 区分“没错”和“你说得对”；5. 销售案例；6. 职业案例；7. 要点总结。
- 风险：严分 That's right 与 You're right；总结复述与情绪识别。第 5 章无上标和集中尾注分组，勿移用其他章的尾注。
- 任务：[chapter-5](todo/chapter-5.md)。

### chapter-6 · 改变对方对现实的认知

- 英文原题：BEND THEIR REALITY；来源：`text/part0008.html`；标题锚点 `_idParaDest-14`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇；2. 不盲目妥协；3. 期限；4. 公平的相对性；5. 公平一词的使用；6. 价值背后的情绪动机；7. 改变认知；8. 薪资谈判；9. 要点总结。
- 风险：公平感、期限、损失厌恶、薪资谈判；保留比较条件与数字。上标元素 4 个；有对应集中尾注分组，须按实际内容核对。
- 任务：[chapter-6](todo/chapter-6.md)。

### chapter-7 · 让对方以为自己掌控着局面

- 英文原题：CREATE THE ILLUSION OF CONTROL；来源：`text/part0009.html`；标题锚点 `_idParaDest-16`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇；2. 避免在冲突中交涉；3. 对方团队；4. 避免摊牌；5. 暂缓质疑；6. 校准式提问；7. 收款反例；8. 要点总结。
- 风险：校准式提问、利益相关者、开放式问题；保留问句语用。上标元素 2 个；有对应集中尾注分组，须按实际内容核对。
- 任务：[chapter-7](todo/chapter-7.md)。

### chapter-8 · 确保协议得到执行

- 英文原题：GUARANTEE EXECUTION；来源：`text/part0010.html`；标题锚点 `_idParaDest-18`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇；2. 没有“怎么做”，答应也没用；3. 桌后利益相关者；4. 识别谎言等情境；5. 7-38-55规则；6. 三次确认；7. 匹诺曹效应；8. 代词；9. 克里斯折扣；10. 让对方自行竞价；11. 要点总结。
- 风险：承诺与执行、7-38-55规则的语境和适用边界、代词及承诺核验。上标元素 2 个；有对应集中尾注分组，须按实际内容核对。
- 任务：[chapter-8](todo/chapter-8.md)。

### chapter-9 · 有力地讨价还价

- 英文原题：BARGAIN HARD；来源：`text/part0011.html`；标题锚点 `_idParaDest-20`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇；2. 谈判者类型；3. 应对压力；4. 反击与坚定表达；5. 阿克曼报价；6. 租金案例；7. 要点总结。
- 风险：谈判风格、阿克曼报价模型、金额比例和租金案例。上标元素 3 个；有对应集中尾注分组，须按实际内容核对。
- 任务：[chapter-9](todo/chapter-9.md)。

### chapter-10 · 寻找黑天鹅

- 英文原题：FIND THE BLACK SWAN；来源：`text/part0012.html`；标题锚点 `_idParaDest-22`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 开篇；2. 不可预测性中的筹码；3. 未知的未知；4. 三类筹码；5. 理解对方世界观；6. 相似性原则；7. 希望与梦想；8. 世界观作为理由；9. 异常是线索；10. 信息不足；11. 受到约束；12. 其他利益；13. 反常中的机会；14. 克服恐惧；15. 要点总结。
- 风险：未知的未知、三类谈判筹码、世界观、信息约束与误判。上标元素 4 个；有对应集中尾注分组，须按实际内容核对。
- 任务：[chapter-10](todo/chapter-10.md)。

### acknowledgments · 致谢

- 英文原题：Acknowledgments；来源：`text/part0013.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 致谢。
- 风险：人物姓名与关系准确。
- 任务：[acknowledgments](todo/acknowledgments.md)。

### appendix · 制作一页纸谈判准备表

- 英文原题：Prepare a Negotiation One Sheet；来源：`text/part0014.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 目标；2. 总结；3. 情绪标记／指责预演；4. 校准式提问；5. 非现金条件。
- 风险：五部分实际结构、可操作问题与空白模板不得改写。
- 任务：[appendix](todo/appendix.md)。

### notes · 原书尾注

- 英文原题：Notes；来源：`text/part0015.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 电子版页码说明；2. 第1章尾注；3. 第2章尾注；4. 第3章尾注；5. 第4章尾注；6. 第6章尾注；7. 第7章尾注；8. 第8章尾注；9. 第9章尾注；10. 第10章尾注。
- 风险：9 个分组标题、23 条编号尾注；逐条确认正文定位；不把上标数量直接当尾注条数。
- 任务：[notes](todo/notes.md)。

### index · 索引

- 英文原题：Index；来源：`text/part0016.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 逐字母条目及子条目；2. 核验原页码映射。
- 风险：电子版页码说明；不能把印刷页码伪造为中文页码。
- 任务：[index](todo/index.md)。

### about-the-authors · 关于作者

- 英文原题：About the Authors；来源：`text/part0017.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 作者介绍；2. 作者链接。
- 风险：作者身份按2016版原文保留，不补写近况。
- 任务：[about-the-authors](todo/about-the-authors.md)。

### publisher-ad · 出版方推广页

- 英文原题：Bookperk advertisement；来源：`text/part0018.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 推广图片。
- 风险：属于出版附属材料，不作为正文；原件图中文字待核验。
- 任务：[publisher-ad](todo/publisher-ad.md)。

### credits · 制作人员

- 英文原题：Credits；来源：`text/part0019.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 制作人员。
- 风险：保留署名。
- 任务：[credits](todo/credits.md)。

### copyright · 版权信息

- 英文原题：Copyright；来源：`text/part0020.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 版权声明。
- 风险：核对原始版权许可，不将翻译计划当作公开传播许可。
- 任务：[copyright](todo/copyright.md)。

### about-the-publisher · 关于出版社

- 英文原题：About the Publisher；来源：`text/part0021.html`。
- 内部单元（按原始 p.head/自然结构初步划分，开工时补来源块边界）：1. 出版方信息。
- 风险：保留出版机构与链接。
- 任务：[about-the-publisher](todo/about-the-publisher.md)。

## 4. 执行次序及里程碑

G0：核对实际源件、结构、每章源块与尾注归属；先完成书前资料，再按章1–10推进；章内先通读完整故事/对话，再分小节翻译并整章合稿。致谢、附录、尾注、索引和书后资料按原序处理；尾注定位与翻译提前随相关章处理，最终全书统一核验。G1 逐单元完成初稿和覆盖验收。G2 先做三遍译者自检，保留在 drafts，再独立逐块审校、修订闭环与哈希验收后才晋级 translations；G3：整章正式HTML、目录、锚点及注释；G4：构建与技术验证；G5：逐篇提交与远端复核。执行细则见根 TRANSLATION_PLAN.md、TRANSLATION_STANDARDS.md 及 AGENTS.md。

分批建议：第1–3章建立基础术语；第4–6章重点复核话术及认知偏差；第7–9章重点复核执行、报价与数字；第10章、附录与尾注进行全书术语和工具复核。最长的第10章按自然小节分块，绝不拆成多个正式章。书前图像、索引、版权页、推广信息按独立任务明确处理，不纳入正文章数。初始状态0/10，0草稿、0独审、0发布。

## 5. 术语与质量

遵循 [AGENTS.md](AGENTS.md) 和 [glossary.md](glossary.md)；严分肯定句语用、否定、校准问句、故事与研究证据，保留原有对话、邮件、清单、数字、Key Lessons、附录五部分、原注及引用关系。每篇以源块ID贯穿 sources/drafts/translations/proofreading/todo；实际 SHA-256 与逐块覆盖记录是审校证据。不能根据自动脚本或自检放行。

## 6. 分支与交付

初始化提交仅建结构、计划与元数据，书架登记 preparing。正式翻译按用户指定分支逐篇提交；没有独审的稿件不进入正式目录。版权许可未核验之前，完整源文和译文在私人受限位置维护，公开仓库不得成为完整原书或未经许可译文的分发渠道。获准发布后先运行 python3 tools/build_site.py、python3 tools/check_site.py 及适用 Node 测试；重新构建确认幂等，验证目录、阅读锚点与站点数据隔离，再按指定目标合并并回读远端。无正式正文时不生成伪章节或 ready 标志。

## 7. 当前进度

2026-12-12：来源包、目录和spine清点，原件私人归档成功；建立初步映射、全部TODO、术语工作表。尚未逐块抽取、翻译、审校或构建。下一步：回读源 EPUB 与哈希，完成 front-matter 的来源与许可核验；无权限的图片保留私域定位，不公开发布。

## 覆盖核验与收尾

按[统一准则](../TRANSLATION_STANDARDS.md)核对 G1 来源块覆盖，G2 记录三遍自检、独审、问题等级、修订与复核结果。每篇可分阶段提交。私人稿件与审校证据留在受限位置，仅提交允许公开的内容。未获公开许可时如实登记私人进度，公开发布保持受阻。

全部 22 项内容完成后执行[全书最终验收](./todo/99-final-review.md)。跨章检查发现实质性问题时重新打开受影响任务，修订并独立复核。

- 2026-12-12：front-matter 已完成私人草稿（11/11 来源块）与三遍译者自检；待独审。下一项 dedication。

- 2026-12-12：dedication 已完成私人草稿（4/4 来源块）与三遍译者自检；待独审。下一项 table-of-contents。

- 2026-12-12：table-of-contents 已完成私人草稿（294/294 来源块）与三遍译者自检；待独审。下一项 chapter-1。

- 2026-12-12：chapter-1 的七个单元已有稿件；174个来源块中168个为普通初稿，6个历史暴力事件相关块仅概述；4条尾注已形成初稿。G1尚未通过，三遍自检未完成，独审未开始。源文件与草稿保存于私人 Library，公开只登记校验元数据。

- 2026-12-12：chapter-2 八个自然单元均形成对应稿件，173个正文块中172个普通初稿、1个概述块；1条尾注初译，已建立引用映射。G1尚未通过，三遍自检未完成，独审未开始；私人归档完成。继续chapter-3，保留前章待验收任务。

- 2026-12-12：chapter-3 八个自然单元均完成初稿，205/205个正文来源块、2条尾注均有对应中文稿件；完成结构检查和局部术语核对，尚未完成全章三遍自检与独审，私人归档完成。下一项 chapter-4，保留既有自检待办。

- 2026-12-12：chapter-4 六个自然单元均完成初稿，195/195个正文来源块、1条尾注均有对应中文稿件；完成结构检查和局部术语核对，尚未完成全章三遍自检与独审，私人归档完成。下一项 chapter-5，保留既有自检待办。

- 2026-12-12：chapter-5 七个自然单元均形成对应稿件，144个正文块中143个普通初稿、1个概述块；无原书尾注。G1尚未通过，三遍自检未完成，独审未开始；私人归档完成。继续chapter-6，保留前章待验收任务。

- 2026-12-12：chapter-6 九个自然单元均形成对应稿件，208个正文块中206个普通初稿、2个概述块；4条原书尾注有初稿且建立引用对应。G1尚未通过，三遍自检未完成，独审未开始；私人归档完成。下一项 chapter-7，保留前章待验收任务。

- 2026-12-12：chapter-7 八个自然单元均形成对应稿件，163个正文块中153个普通初稿、10个概述块；2条原书尾注初译并建立引用对应。G1尚未通过，三遍自检未完成，独审未开始；私人归档完成。下一项 chapter-8，保留前章待验收任务。

- 2026-12-12：chapter-8 十一个自然单元均形成对应稿件，214个正文块中213个普通初稿、1个概述块；2条原书尾注初译并建立引用对应。G1尚未通过，三遍自检未完成，独审未开始；私人归档完成。下一项 chapter-9，保留前章待验收任务。

- 2026-12-12：chapter-9 七个自然单元均完成初稿，221/221个正文来源块、3条尾注均有对应中文稿件；完成结构检查和局部术语核对，尚未完成全章三遍自检与独审，私人归档完成。下一项 chapter-10，保留既有自检待办。

- 2026-12-12：chapter-10 十五个自然单元均形成对应稿件，266个正文块中229个普通初稿、37个概述块；4条原书尾注初译并建立引用对应。G1尚未通过，三遍自检未完成，独审未开始；私人归档完成。正文10章均有对应稿件，下一项 acknowledgments，保留前章待验收任务。
