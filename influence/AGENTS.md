# 《影响力》（2021 年增订版）书籍专属翻译与审校规则

## 规则继承与唯一来源

必须先读根 [AGENTS.md](../AGENTS.md)、[TRANSLATION_PLAN.md](../TRANSLATION_PLAN.md)、[TRANSLATION_STANDARDS.md](../TRANSLATION_STANDARDS.md)，再读 [详细计划](./translation-plan.md)、[TODO 索引](./todo/README.md)、[术语表](./glossary.md)、相应任务与 [来源信息](./original/source-manifest.json)。本文件只补充本书特性，不降低共同准则。

- 仅使用 Robert B. Cialdini 的 2021 年 New and Expanded 版（ISBN 9780062937674），原件 SHA-256 `05e73e71490f4fa8d2297f81f8326f4938a14661bcd98683c935e51d614bbc45`。从私人归档 `/my-book/influence/original/Influence-New-and-Expanded-2021-English.epub` 取得实际 EPUB，复算哈希，禁止混用旧版或其它译本；不可取得时停止相关翻译。
- 实际顺序由 OPF spine 决定：25 项，包括 9 章正文、序言、导言及书前后资料；NCX 主目录不含 Backmatter、BA 两个图像资源。所有条目见 content-manifest.json，不把 7 项原理误作 7 章。
- 完整原版及未经核验公开传播许可的完整译文/原文抽取仅限私人工作区；GitHub 为公开仓库，只存允许公开的计划、元数据与审校状态，不把完整受保护内容放入公开分支、Git 历史或构建产物。许可未确认时 G3/G5 的公开发布受阻；私人草稿和独审可以继续。

## 本书特有的准确性要求

- 统一七项原理：互惠、喜好、社会认同、权威、稀缺、承诺与一致、共同身份认同（Unity，强调共同身份/归属，不等同于喜好或单纯合作）。首次出现必要时加原词；见 glossary.md 的工作译法，变更需跨章复核。
- 区分 influence（影响力/影响）、persuasion（说服）、compliance（应允/顺从）、obedience（服从）、commitment（承诺）、psychological reactance（心理逆反）、automaticity（自动化反应）。不要把应允、态度改变和服从混同；区分权威的专业性、可信度及象征。
- 保留作者故事、研究实验、读者来信/方框材料、图表、图中文字、图题、来源署名、章末 SUMMARY、Defense 等真实材料；图题与正文层级分开，不把案例当作普适定律。读者报告及作者转述标清说话人；不得将例证、相关性和有限实验夸大成因果或保证有效。
- 精确保留实验的样本、处理条件、基线、数字、比例、时间、概率、限定、比较对象、统计含义、语气及适用边界。遇到疑似过时、争议或有待复现的研究，忠实呈现作者当时陈述；额外核查须明确标为译注，不静默改写。
- 保留讽刺、文字游戏与章副标题的文体作用。诸如 Click, Run、Jujitsu、Peer-suasion 与标题隐喻先查上下文，再选译法；不得把隐喻直译成错误心理学术语。
- 集中尾注按序言、导言、1–9 章分组，建立正文引用 ID 与 Notes 目标 ID 的双向映射（共 118 个原文指向尾注的链接；核对每个对应关系）。按原注起点连同后续段落、引文核对，不能只提取 118 个带编号的段落。章内必需尾注随章审校；notes 任务做全书汇总核查。参考文献保留检索身份，索引保留原文印刷页码与原词。外部链接仅按 EPUB 实际内容处理，不补写链接外正文。
- 长章按 h2/h3/h4 与完整案例/论证分块，图、图题、相邻解释与尾注不可分离；来源块 ID 使用篇章 ID 加原始定位与稳定序号，保留实际 EPUB 路径、锚点/DOM 定位和资源引用。整章合稿防止漏重，不以内部任务发布上/中/下篇。

## 交付

先核对来源并建立 sources/<id>.json（私人），再将初稿与三遍自检稿写入 drafts/<id>.json（私人）；另一审校者必须全篇逐块英中对照、记录来源与草稿真实哈希、关键问题及闭环，并复核修订稿。仅在独审明确通过后晋级 translations/<id>.json（私人）。审校记录为 proofreading/<id>.md，必要英文例证遵守公开传播边界；正式公开 HTML 须同时具备授权和 G0–G5 真实验收。每个任务仅凭证据勾选，按篇提交允许公开的状态/元数据；不宣称私人文件已推送至 GitHub。当前状态以 [内容清单](./content-manifest.json) 和 [TODO 索引](./todo/README.md) 为准；禁止使用规则文件中的过时快照替代真实进度。
