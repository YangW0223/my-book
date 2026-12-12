# 原书目录与简要导航（Contents and mini navigation）

- 状态：三遍自检及独立审校已完成，G2 通过，已发布中文阅读版。
- 原件 SHA-256：`42b95962005cffe54197bc782d75ab5c75e58df8a2edbfc26ccbaad86c927bd3`。
- 来源：`OEBPS/mini_toc.xhtml`、`OEBPS/9781429969352_con01.xhtml`、`OEBPS/toc.ncx`、`OEBPS/nav.xhtml`。
- 粗估英文词数 264；已提取主要 XHTML 的图像元素 2、table 元素 0（机器计数，实际语义与资源需人工检查）。
- 计划产物：sources/table-of-contents.json → drafts/table-of-contents.json → proofreading/table-of-contents.md → translations/table-of-contents.json → 按实际类型生成正式页面/资料；受限内容保存私人工作区，不推送未经授权的全文。
- [索引](./README.md) · [详细计划](../translation-plan.md) · [统一准则](../../TRANSLATION_STANDARDS.md)

## G0｜原文与结构
- [x] 重新打开实际 EPUB，计算 SHA-256，核对 manifest/spine/NCX、文件与章节首尾。
- [x] 逐块清点章首、实际小节、段落、引文、列表、插图、内联符号、表格、实验题目、原注与图注，明确不适用项及缺损。
- [x] 建立稳定来源块 ID 和 XHTML 定位；核对数值、公式、图中文字、实验条件及术语；记录来源块和资源索引。
- [x] 检查 nav.xhtml 的 Contents（58 个链接）和 Guide（3 个链接），逐项回查目标文件和锚点，对照 mini_toc、NCX、完整目录与 spine；区分原书实际后置 Contents 和用于阅读器的目录。

## G1｜自然单元翻译
- [x] 先核对标题与任何未列标题的开篇、过渡及结尾内容，不凭小节列表遗漏文本。
- [x] T01：处理 **短目录与跳转关系**；保留实际段落、图表、例子、引文及相邻语义。
- [x] T02：处理 **完整目录与 NCX、nav.xhtml、spine 交叉核对**；保留实际段落、图表、例子、引文及相邻语义。
- [x] 按原文顺序合稿，按[通用准则](../../TRANSLATION_STANDARDS.md)核验来源 ID 和覆盖数量，保存草稿及来源映射。
- [x] 草稿提交/保存与实际状态记录已核实，仍不得宣称 G2 已通过。

## G2｜译者自检与独立审校
- [x] 第一遍：全篇逐块对照，核实漏增误译、逻辑、否定、程度、概率、数字、引文、术语及图表原注。
- [x] 第二遍：脱离英文连续通读中文，检查逻辑、指代、语气与自然度；改写回查英文。
- [x] 第三遍：最终稿逐块回核，核查改写、图表、脚注与来源映射；记录真实哈希及覆盖范围。
- [x] 由未参与初译的另一审校者独立逐块英中对照；记录身份、依据、具体问题和覆盖范围。
- [x] 译者修订、独审复核、问题闭环、明确通过，写入 proofreading/table-of-contents.md（真实来源/草稿/最终稿 SHA-256）。
- [x] 独立审校通过才晋级 translations/table-of-contents.json；没有独审保持草稿，不勾选通过。

## G3–G5｜正式交付
- [x] G3：确认传播许可与内容完整性、目录和稳定定位，按实际篇章类型构建正式阅读内容；无独审/许可不发布。
- [x] G4：运行适用构建与全站检查，确认既有书籍正文、链接、离线能力未受影响；技术验证不代替语义验收。
- [x] G5：按实际分支提交，核对远端 SHA/文件及真实发布状态；同步 manifest、TODO 和书架。
  
## 本轮复核证据

- [逐篇复核记录](../proofreading/table-of-contents.md) · 74 组 · 首轮 1 条记录已处理。
- 私人审定稿 SHA-256　`07522c25c456bce6990d90bc62a127bf511843ec88d4c37d76b495f137c78253`
- [阅读页](../table-of-contents.html) · [发布验收](./99-final-review.md) · 版本 `d0cd988257`。下文仅为初稿阶段的历史记录。

## 初稿证据（归档）
- 应译 / 已译 / 遗漏 / 重复 / 无来源译文：74 / 74 / 0 / 0 / 0（来源 ID 对齐检查，不代表独审）。
- 来源块 SHA-256：`ad4a389d1439b9e490ef4f9b951bce7667e19b4b550b3651cf6f3f6f08901a9a`；草稿 SHA-256：`2daa931314beb291d18e4559f48c203f19685617152385d0b4140f9cac13d425`；最终稿未生成。
- 三遍自检：未开始；独立审校：未开始。
- 私人草稿已上传：`/my-book/thinking-fast-and-slow/drafts/table-of-contents.json`；正式发布：无。
- 私人英文来源：`/my-book/thinking-fast-and-slow/sources/table-of-contents.json`。
- 74 个主块，nav 58+3 链接、NCX 59 navPoint 均保留别名映射，所有内部目标和锚点检查通过。相同导航标签共享主译文；重复按钮图像只译一次。nav.xhtml 的 head 标题异常（Mine: The Nine Circles Series）保留元数据说明，不冒充本书标题。
- GitHub 仅记录草稿状态及校验元数据，实际稿件在私人文件库。
