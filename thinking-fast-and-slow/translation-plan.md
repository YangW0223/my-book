# 《思考，快与慢》· 翻译执行计划

## 1. 来源确认与范围

本计划基于 **2026-12-12 用户上传 EPUB**，而非通行译本或网络目录。书名、作者、出版方、标识和版权见 [原文说明](./original/README.md)，SHA-256 为 `42b95962005cffe54197bc782d75ab5c75e58df8a2edbfc26ccbaad86c927bd3`。原件已上传私人文件库 `/my-book/thinking-fast-and-slow/original/Thinking-Fast-and-Slow-English.epub`。公开仓库未上传二进制；原文全文与未授权的译文留在受限工作区，公开发布前核实权限。

已完成 ZIP 完整性校验、OPF manifest 的 103 个资源路径检查、70 项 spine 阅读顺序检查、NCX、nav.xhtml 及 XHTML 小节线索及图表元素计数提取。未做逐段人工核查、图像视觉核查和实际尾注定位，以上不得作为 G0 全部通过。OPF 日期 2017-02-02 是元数据日期，版次未独立核实。

## 2. 全书拆分

5 个部分、38 章正文：第一部分 1–9，第二部分 10–18，第三部分 19–24，第四部分 25–34，第五部分 35–38。导言、结语、两篇附录和其他附属资料单独计数。共 55 个跟踪单元，不等于 55 章。目录任务前置核验，但原书的完整 Contents 实际在书末；保留 spine 中真实位置。所有 70 个 spine XHTML 均纳入至少一个单元；附录 A 专属尾注及 8 个独立脚注归回关联篇章，集中尾注另设全书收口任务。

| 顺序 | 类型 | 篇章 / 工作标题 | 原文文件（OEBPS/） | 估计词数 | TODO | 状态 |
| ---: | --- | --- | --- | ---: | --- | --- |
| 1 | front_matter | 封面、扉页、版权信息与献词 | 9781429969352_cov.xhtml、9781429969352_tp01.xhtml、notice.xhtml、9781429969352_ded01.xhtml、9781429969352_cop01.xhtml | 278 | [front-matter](./todo/front-matter.md) | 私人草稿已保存，待自检 |
| 2 | table_of_contents | 原书目录与简要导航 | mini_toc.xhtml、9781429969352_con01.xhtml、toc.ncx、nav.xhtml | 264 | [table-of-contents](./todo/table-of-contents.md) | 私人草稿已保存，待自检 |
| 3 | introduction | 导言 | 9781429969352_dm01.xhtml | 5286 | [introduction](./todo/introduction.md) | 私人草稿已保存，待自检 |
| 4 | part_divider | 第1部分 · 两个系统 | 9781429969352_pt01.xhtml | 4 | [part-1](./todo/part-1.md) | 私人草稿已保存，待自检 |
| 5 | chapter | 第 1 章 · 故事的主角 | 9781429969352_ch01.xhtml | 4201 | [chapter-1](./todo/chapter-1.md) | 私人草稿已保存，待自检 |
| 6 | chapter | 第 2 章 · 注意力与努力 | 9781429969352_ch02.xhtml | 3271 | [chapter-2](./todo/chapter-2.md) | 私人草稿已保存，待自检 |
| 7 | chapter | 第 3 章 · 懒惰的控制者 | 9781429969352_ch03.xhtml | 4409 | [chapter-3](./todo/chapter-3.md) | 私人草稿已保存，待自检 |
| 8 | chapter | 第 4 章 · 联想机器 | 9781429969352_ch04.xhtml | 3636 | [chapter-4](./todo/chapter-4.md) | 私人草稿已保存，待自检 |
| 9 | chapter | 第 5 章 · 认知轻松感 | 9781429969352_ch05.xhtml、footnote1.xhtml | 4468 | [chapter-5](./todo/chapter-5.md) | 私人草稿已保存，待自检 |
| 10 | chapter | 第 6 章 · 常态、意外与原因 | 9781429969352_ch06.xhtml | 3087 | [chapter-6](./todo/chapter-6.md) | 私人草稿已保存，待自检 |
| 11 | chapter | 第 7 章 · 仓促下结论的机器 | 9781429969352_ch07.xhtml | 4024 | [chapter-7](./todo/chapter-7.md) | 私人草稿已保存，待自检 |
| 12 | chapter | 第 8 章 · 判断如何发生 | 9781429969352_ch08.xhtml | 2761 | [chapter-8](./todo/chapter-8.md) | 私人草稿已保存，待自检 |
| 13 | chapter | 第 9 章 · 回答一个更容易的问题 | 9781429969352_ch09.xhtml、footnote2.xhtml、footnote3.xhtml、footnote4.xhtml、footnote5.xhtml、footnote6.xhtml | 2750 | [chapter-9](./todo/chapter-9.md) | 私人草稿已保存，待自检 |
| 14 | part_divider | 第2部分 · 启发式与偏差 | 9781429969352_pt02.xhtml | 5 | [part-2](./todo/part-2.md) | 私人草稿已保存，待自检 |
| 15 | chapter | 第 10 章 · 小数定律 | 9781429969352_ch10.xhtml | 4212 | [chapter-10](./todo/chapter-10.md) | 私人草稿已保存，待自检 |
| 16 | chapter | 第 11 章 · 锚定效应 | 9781429969352_ch11.xhtml | 4100 | [chapter-11](./todo/chapter-11.md) | 私人草稿已保存，待自检 |
| 17 | chapter | 第 12 章 · 可得性的科学 | 9781429969352_ch12.xhtml | 2818 | [chapter-12](./todo/chapter-12.md) | 私人草稿已保存，待自检 |
| 18 | chapter | 第 13 章 · 可得性、情绪与风险 | 9781429969352_ch13.xhtml | 3391 | [chapter-13](./todo/chapter-13.md) | 私人草稿已保存，待自检 |
| 19 | chapter | 第 14 章 · 汤姆 W 的专业 | 9781429969352_ch14.xhtml | 3525 | [chapter-14](./todo/chapter-14.md) | 私人草稿已保存，待自检 |
| 20 | chapter | 第 15 章 · 琳达：少即是多 | 9781429969352_ch15.xhtml | 3734 | [chapter-15](./todo/chapter-15.md) | 私人草稿已保存，待自检 |
| 21 | chapter | 第 16 章 · 原因胜过统计 | 9781429969352_ch16.xhtml | 3414 | [chapter-16](./todo/chapter-16.md) | 私人草稿已保存，待自检 |
| 22 | chapter | 第 17 章 · 均值回归 | 9781429969352_ch17.xhtml | 3750 | [chapter-17](./todo/chapter-17.md) | 私人草稿已保存，待自检 |
| 23 | chapter | 第 18 章 · 约束直觉预测 | 9781429969352_ch18.xhtml | 3921 | [chapter-18](./todo/chapter-18.md) | 私人草稿已保存，待自检 |
| 24 | part_divider | 第3部分 · 过度自信 | 9781429969352_pt03.xhtml | 3 | [part-3](./todo/part-3.md) | 私人草稿已保存，待自检 |
| 25 | chapter | 第 19 章 · 理解的错觉 | 9781429969352_ch19.xhtml | 3986 | [chapter-19](./todo/chapter-19.md) | 私人草稿已保存，待自检 |
| 26 | chapter | 第 20 章 · 有效性错觉 | 9781429969352_ch20.xhtml | 5346 | [chapter-20](./todo/chapter-20.md) | 私人草稿已保存，待自检 |
| 27 | chapter | 第 21 章 · 直觉与公式 | 9781429969352_ch21.xhtml | 4644 | [chapter-21](./todo/chapter-21.md) | 私人草稿已保存，待自检 |
| 28 | chapter | 第 22 章 · 专家直觉：何时可以信任？ | 9781429969352_ch22.xhtml | 4407 | [chapter-22](./todo/chapter-22.md) | 私人草稿已保存，待自检 |
| 29 | chapter | 第 23 章 · 外部视角 | 9781429969352_ch23.xhtml | 3851 | [chapter-23](./todo/chapter-23.md) | 私人草稿已保存，待自检 |
| 30 | chapter | 第 24 章 · 资本主义的引擎 | 9781429969352_ch24.xhtml | 4228 | [chapter-24](./todo/chapter-24.md) | 私人草稿已保存，待自检 |
| 31 | part_divider | 第4部分 · 选择 | 9781429969352_pt04.xhtml | 3 | [part-4](./todo/part-4.md) | 私人草稿已保存，待自检 |
| 32 | chapter | 第 25 章 · 伯努利的错误 | 9781429969352_ch25.xhtml | 3447 | [chapter-25](./todo/chapter-25.md) | 私人草稿已保存，待自检 |
| 33 | chapter | 第 26 章 · 前景理论 | 9781429969352_ch26.xhtml | 4102 | [chapter-26](./todo/chapter-26.md) | 私人草稿已保存，待自检 |
| 34 | chapter | 第 27 章 · 禀赋效应 | 9781429969352_ch27.xhtml | 4263 | [chapter-27](./todo/chapter-27.md) | 私人草稿已保存，待自检 |
| 35 | chapter | 第 28 章 · 坏事 | 9781429969352_ch28.xhtml | 3793 | [chapter-28](./todo/chapter-28.md) | 私人草稿已保存，待自检 |
| 36 | chapter | 第 29 章 · 四重模式 | 9781429969352_ch29.xhtml | 4545 | [chapter-29](./todo/chapter-29.md) | 私人草稿已保存，待自检 |
| 37 | chapter | 第 30 章 · 罕见事件 | 9781429969352_ch30.xhtml | 4720 | [chapter-30](./todo/chapter-30.md) | 私人草稿已保存，待自检 |
| 38 | chapter | 第 31 章 · 风险策略 | 9781429969352_ch31.xhtml | 2798 | [chapter-31](./todo/chapter-31.md) | 私人草稿已保存，待自检 |
| 39 | chapter | 第 32 章 · 心理记账 | 9781429969352_ch32.xhtml | 4458 | [chapter-32](./todo/chapter-32.md) | 私人草稿已保存，待自检 |
| 40 | chapter | 第 33 章 · 偏好反转 | 9781429969352_ch33.xhtml | 3579 | [chapter-33](./todo/chapter-33.md) | 私人草稿已保存，待自检 |
| 41 | chapter | 第 34 章 · 框架与现实 | 9781429969352_ch34.xhtml | 4569 | [chapter-34](./todo/chapter-34.md) | 私人草稿已保存，待自检 |
| 42 | part_divider | 第5部分 · 两个自我 | 9781429969352_pt05.xhtml | 4 | [part-5](./todo/part-5.md) | 私人草稿已保存，待自检 |
| 43 | chapter | 第 35 章 · 两个自我 | 9781429969352_ch35.xhtml | 3382 | [chapter-35](./todo/chapter-35.md) | 私人草稿已保存，待自检 |
| 44 | chapter | 第 36 章 · 作为故事的人生 | 9781429969352_ch36.xhtml | 1990 | [chapter-36](./todo/chapter-36.md) | 私人草稿已保存，待自检 |
| 45 | chapter | 第 37 章 · 体验幸福感 | 9781429969352_ch37.xhtml | 2703 | [chapter-37](./todo/chapter-37.md) | 私人草稿已保存，待自检 |
| 46 | chapter | 第 38 章 · 思考人生 | 9781429969352_ch38.xhtml | 4127 | [chapter-38](./todo/chapter-38.md) | 私人草稿已保存，待自检 |
| 47 | conclusion | 结语 | 9781429969352_bm01.xhtml | 4690 | [conclusions](./todo/conclusions.md) | 私人草稿已保存，待自检 |
| 48 | appendix | 不确定性下的判断：启发式与偏差 | 9781429969352_bm02.xhtml、9781429969352_dm02.xhtml、footnote7.xhtml | 8304 | [appendix-a](./todo/appendix-a.md) | 私人草稿已保存，待自检 |
| 49 | appendix | 选择、价值与框架 | 9781429969352_bm03.xhtml、footnote8.xhtml | 8442 | [appendix-b](./todo/appendix-b.md) | 私人草稿已保存，待自检 |
| 50 | acknowledgments | 致谢 | 9781429969352_ack01.xhtml | 258 | [acknowledgments](./todo/acknowledgments.md) | 私人草稿已保存，待自检 |
| 51 | notes | 集中尾注 | 9781429969352_notdis.xhtml、9781429969352_not01.xhtml | 16572 | [notes](./todo/notes.md) | 私人草稿已保存，待自检 |
| 52 | index | 索引 | 9781429969352_ind01.xhtml | 3229 | [index](./todo/index.md) | 私人中英索引草稿已保存，待自检 |
| 53 | author_bio | 作者简介 | abouttheauthor.xhtml | 57 | [about-the-author](./todo/about-the-author.md) | 私人草稿已保存，待自检 |
| 54 | bibliography | 作者其他作品 | 9781429969352_adc01.xhtml | 68 | [also-by](./todo/also-by.md) | 私人草稿已保存，待自检 |
| 55 | publisher_material | 出版方通讯订阅信息 | newsletter.xhtml | 47 | [newsletter](./todo/newsletter.md) | 私人草稿已保存，待自检 |

词数为正文 XML body 粗估，正文内英文、数字等均可能计入，不是翻译完整性证据；脚注、图中文字、集中尾注的工作量另核。目录及题名为工作译名。附录 A/B 约 8 千英文词、集中尾注约 1.65 万词，建议按原论文自然小节或实际尾注归属分批；普通章同样以自然论证块为界，不按固定词数切割。各篇真实小节见对应 TODO；章首无标题内容须一并处理，原始小节标签和首尾段落待 G0 确认。

## 3. 每篇验收与逐篇提交
- G0：重新读取 EPUB，核实 SHA 与来源文件，逐块核对原文结构、资源、图表、脚注、尾注、引用及章节边界；稳定块 ID 对应 XHTML + 锚点/结构位置，保存完整性清单。
- G1：按原书实际小节翻译，合并整篇至 drafts/<id>.json（在有权使用的工作区）。译文、实际进度与 TODO 同步提交；无独审只可标草稿。
- G2：根 TRANSLATION_STANDARDS.md 的三遍自检与不同审校者全篇独立审校均完成，记录原文、稿件及最终 SHA、逐块覆盖范围、问题闭环和明确通过结论于 proofreading/<id>.md，才允许晋级 translations/<id>.json。
- G3：整篇通过语义审校且许可已核验，按原章构建正式阅读页，保留图表、注释、稳定锚点与实际目录关系。
- G4：依根规范验证全站构建、检查和适用 Node 测试；不以技术验证代替语义验收。
- G5：逐篇交付，可按阶段提交，核对实际远端 SHA 和文件；若只归档私人草稿，则如实记录私人状态，未正式发布不能标记 G5 发布完成。并行时先同步 main，不改其他书正文与生成物。
- 现阶段无发布章节，无须生成空 HTML，书架为 preparing。正式发布前核实构建器对五部分、附录、注释与索引的分类能力。

## 4. 特殊检查
- 通用质量标准只维护在根 TRANSLATION_STANDARDS.md；本书特殊风险见 [AGENTS.md](./AGENTS.md)，译名前核对 [glossary.md](./glossary.md)。
- 第 5/9 章、附录 A/B 有独立脚注；集中尾注按 40 个分组核验且与逐篇关联，最后执行一次全书完整性检查，避免二次翻译造成重复。第 29 章按 6 个内联箭头位置核对 12 个兼容图片元素，另查两幅图。
- 索引保留原书定位与交叉引用，术语稳定后再处理。出版社信息与营销链接按实际收录范围保存，不将外链内容补写为书中内容。

## 5. 开工与恢复

按根 AGENTS.md → 根 TRANSLATION_PLAN.md → 根 TRANSLATION_STANDARDS.md → 本书 AGENTS.md → 本计划 → todo/README.md → 当前任务 → 实际 EPUB 与远端分支。先从 front-matter、table-of-contents、introduction 开始，按原书次序推进；每次实际完成并核验后才勾选。当前正式发布正文 **0/38**，私人原件归档已完成；已开始逐篇翻译，实际状态见下表和 TODO。

## 覆盖核验与收尾

按[统一准则](../TRANSLATION_STANDARDS.md)核对 G1 来源块覆盖，G2 记录三遍自检、独审、问题等级、修订与复核结果。每篇可分阶段提交。私人稿件与审校证据留在受限位置，仅提交允许公开的内容。未获公开许可时如实登记私人进度，公开发布保持受阻。

全部 55 项内容完成后执行[全书最终验收](./todo/99-final-review.md)。跨章检查发现实质性问题时重新打开受影响任务，修订并独立复核。

- 2026-12-12：front-matter 初稿 11 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：table-of-contents 初稿 74 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：introduction 初稿 61 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：part-1 初稿 2 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-1 初稿 85 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-2 初稿 48 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-3 初稿 79 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-4 初稿 56 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-5 初稿 102 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-6 初稿 37 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-7 初稿 52 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-8 初稿 61 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-9 初稿 80 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：part-2 初稿 2 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-10 初稿 59 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-11 初稿 67 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-12 初稿 64 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-13 初稿 43 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-14 初稿 77 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-15 初稿 81 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-16 初稿 54 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-17 初稿 70 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-18 初稿 74 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：part-3 初稿 2 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-19 初稿 60 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-20 初稿 64 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-21 初稿 59 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-22 初稿 60 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-23 初稿 63 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-24 初稿 68 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：part-4 初稿 2 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-25 初稿 62 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-26 初稿 84 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-27 初稿 72 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-28 初稿 62 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-29 初稿 80 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-30 初稿 84 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-31 初稿 50 块已存私人工作区（无独立审校）；表格图像文字已目视对照并转录，源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-32 初稿73块已存私人工作区（无独立审校）；源稿SHA与路径详见content-manifest.json。

- 2026-12-12：chapter-33 初稿80块已存私人工作区（无独立审校）；原表格单元格保留来源映射，源稿SHA与路径详见content-manifest.json。

- 2026-12-12：acknowledgments 初稿 2 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：about-the-author 初稿 3 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：also-by 初稿 7 块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：chapter-34 初稿86块已存私人工作区（无独立审校）；图14已目视核对并译入对应块，源稿SHA与路径详见content-manifest.json。

- 2026-12-12：newsletter 初稿9块已存私人工作区（无独立审校）；源稿 SHA 与路径详见 content-manifest.json。

- 2026-12-12：part-5 两个标题源块已译为私人初稿，实际部正文为空；无独立审校。

- 2026-12-12：chapter-35 初稿48块已存私人工作区（无独立审校）；图15已目视核对并译入对应源块，原文与草稿SHA详见content-manifest.json。

- 2026-12-12：chapter-36 初稿28块已存私人工作区（无独立审校）；源稿与草稿SHA详见content-manifest.json。

- 2026-12-12：chapter-37 初稿45块已存私人工作区（无独立审校）；源稿与草稿SHA详见content-manifest.json。

- 2026-12-12：chapter-38 初稿61块已存私人工作区（无独立审校）；图16已目视核对并译入对应源块。正文38/38章均已有私人初稿；源稿与草稿SHA详见content-manifest.json。

- 2026-12-12：conclusions 初稿39块已保存私人工作区；三遍自检及独立审校尚未开始。

- 2026-12-12：appendix-a 原论文初稿99块已存私人工作区；涉及印刷公式的符号、参考文献疑点记录至对应TODO，尚未独立审校。

- 2026-12-12：appendix-b 128块私人初稿（含原图2幅及参考文献）已归档，未独立审校；来源映射及SHA详见content-manifest.json。

- 2026-12-12：全书402条集中尾注已与各章译注双向核验映射，连同41个分组标题及1条检索说明合并444块私人初稿；未独立审校。

- 2026-12-12：index 全777条索引词已保留英文检索词，609个常规主题译为中文，168个人名保留原拼写，388个不同子项译为中文；标出8处原排版疑点。全55个单元均已有私人初稿，三遍自检及独审仍未完成。
