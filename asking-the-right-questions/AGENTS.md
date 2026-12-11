# 《学会提问》（第 8 版）翻译与审校规则

本书通用翻译质量、三遍审校与验收遵循 [翻译与审校准则](../TRANSLATION_STANDARDS.md)；内容映射、网页生成和提交同时遵循 [仓库根 AGENTS.md](../AGENTS.md)；本文件仅补充本书约束。

正式翻译前先读 [全书翻译计划](./translation-plan.md)、[TODO 总索引](./todo/README.md) 及当篇 TODO；完成并核验一项后立即勾选，未经审核不得将草稿视为正式篇章。

## 版本与边界

- 唯一 `bookId`：`asking-the-right-questions`；英文书名 *Asking the Right Questions: A Guide to Critical Thinking*；作者 M. Neil Browne、Stuart M. Keeley；来源为用户上传的第 **8** 版 PDF。
- `content-manifest.json` 登记原件 SHA-256、PDF 物理页码及 14 章边界。检查源文件摘要一致后才能使用既有映射；不能混入新版或其他版的章题、案例、练习。
- 当前英文 PDF 存在排版／提取瑕疵，可能将单词拆开、把图像上的文字漏掉，或打断跨页段落。遇到疑点以 PDF 可视页面为准；若页面自身有错字或缺损，明确记录，不能根据常识默默改写。
- 目录实际包含：序言（PDF 1–3 页）、第 1–14 章（4–118 页）、独立结语 Final Word（119 页）、后置的文件目录（120–124 页）；125 页为空白。PDF 页号与原书页码是不同定位体系。

## 内容完整性

- 正文原则上一原章对应一篇完整 HTML，文件名为 `chapter-1.html` 至 `chapter-14.html`；序言 `preface.html` 单列。译名以逐章对照审校后的结果为准。
- 保留每节的 **Critical Question**、**Attention** 提示、论证结构、例题与 **Practice Exercises**、**Sample Responses**、章末 **Critical Question Summary**；这些是内容而不是可删的排版装饰。
- 对框图、逻辑箭头、表格和嵌图逐页检查，保留其前提／理由／结论之间的方向及数值关系；遇到图中的英文，译出图中文字并保留准确结构，必要时制作可核对的中文图。
- 引文、举例和作者评析严格分开，不能将原书虚构论证、假设例题或反方观点写成作者实际认定的事实。原书中的历史统计和时事示例按原文表述，不自动更新为当代数据。
- `sources/` 记录可靠的英文来源块和物理页位置，`translations/` 维护对应的结构化中文段落；`drafts/` 仅作为未发布工作区。首章发布前统一 ID、HTML 结构及生成方式，之后稳定使用。

## 用词与论证审校

- 以 `glossary.md` 为术语初稿，优先统一 issue／conclusion／reason、value assumption／descriptive assumption、evidence／fallacy、correlation／causation 等核心概念。辨析术语定义，不为了表面一致把不同概念合并。
- 保留 **some／most／all**、**may／can／must／should**、否定、例外条件与概率判断；区分“论据支持结论”和“论据证明结论”、描述事实与规范性主张。
- 反问、引导性提问、论证故意设下的陷阱、作者给出的示例答案须分别把握其功能。尤其不要把“批判性思维”误写成专门与人争辩或否定他人的技巧。
- 处理术语如 `rival causes`、`false dilemma`、`begging the question`、`post hoc` 时先确认语境，再选择中文说法。英文首次出现可附原词，术语不确定时如实记入审校记录。

## 每章提交流程

- 先创建来源块 → 翻译 → 英中逐块审校 → 中文通读 → 修订后复核 → 记录 `proofreading/<篇章ID>.md` 的具体覆盖范围、修改和真实 SHA-256。
- 只有整章正文、练习、图表和末尾材料均完成检查才标为发布；未开始的篇章保留 `not_started`，不得以空 HTML、虚假目录链接或其他版本章节占位。
- 逐章提交；确认可用内容后按仓库的 `tools/build_site.py`、`tools/check_site.py` 和相关测试流程发布。不要单独手改构建产物。
- 本次仅为新书初始化：**没有译文，也不声称 PDF 原件已经在 GitHub 中。**
