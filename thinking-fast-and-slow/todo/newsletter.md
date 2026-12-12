# 出版方通讯订阅信息（Newsletter Sign-up）

- 状态：三遍自检及独立审校已完成，G2 通过，已发布中文阅读版。
- 原件 SHA-256：`42b95962005cffe54197bc782d75ab5c75e58df8a2edbfc26ccbaad86c927bd3`。
- 来源：`OEBPS/newsletter.xhtml`。
- 粗估英文词数 47；已提取主要 XHTML 的图像元素 2、table 元素 0（机器计数，实际语义与资源需人工检查）。
- 计划产物：sources/newsletter.json → drafts/newsletter.json → proofreading/newsletter.md → translations/newsletter.json → 按实际类型生成正式页面/资料；受限内容保存私人工作区，不推送未经授权的全文。
- [索引](./README.md) · [详细计划](../translation-plan.md) · [统一准则](../../TRANSLATION_STANDARDS.md)

## G0｜原文与结构
- [x] 重新打开实际 EPUB，计算 SHA-256，核对 manifest/spine/NCX、文件与章节首尾。
- [x] 逐块清点章首、实际小节、段落、引文、列表、插图、内联符号、表格、实验题目、原注与图注，明确不适用项及缺损。
- [x] 建立稳定来源块 ID 和 XHTML 定位；核对数值、公式、图中文字、实验条件及术语；记录来源块和资源索引。


## G1｜自然单元翻译
- [x] 先核对标题与任何未列标题的开篇、过渡及结尾内容，不凭小节列表遗漏文本。
- [x] T01：处理 **实际收录文案与原链接；不补写外部内容**；保留实际段落、图表、例子、引文及相邻语义。
- [x] 按原文顺序合稿，按[通用准则](../../TRANSLATION_STANDARDS.md)核验来源 ID 和覆盖数量，保存草稿及来源映射。
- [x] 草稿提交/保存与实际状态记录已核实，仍不得宣称 G2 已通过。

## G2｜译者自检与独立审校
- [x] 第一遍：全篇逐块对照，核实漏增误译、逻辑、否定、程度、概率、数字、引文、术语及图表原注。
- [x] 第二遍：脱离英文连续通读中文，检查逻辑、指代、语气与自然度；改写回查英文。
- [x] 第三遍：最终稿逐块回核，核查改写、图表、脚注与来源映射；记录真实哈希及覆盖范围。
- [x] 由未参与初译的另一审校者独立逐块英中对照；记录身份、依据、具体问题和覆盖范围。
- [x] 译者修订、独审复核、问题闭环、明确通过，写入 proofreading/newsletter.md（真实来源/草稿/最终稿 SHA-256）。
- [x] 独立审校通过才晋级 translations/newsletter.json；没有独审保持草稿，不勾选通过。

## G3–G5｜正式交付
- [x] G3：确认传播许可与内容完整性、目录和稳定定位，按实际篇章类型构建正式阅读内容；无独审/许可不发布。
- [x] G4：运行适用构建与全站检查，确认既有书籍正文、链接、离线能力未受影响；技术验证不代替语义验收。
- [x] G5：按实际分支提交，核对远端 SHA/文件及真实发布状态；同步 manifest、TODO 和书架。
  
## 本轮复核证据

- [逐篇复核记录](../proofreading/newsletter.md) · 9 组 · 首轮 2 条记录已处理。
- 私人审定稿 SHA-256　`77906dffa29516c14950332e16ebe4f955ac87c7325d15a07cf4cafa1d55bd0f`
- [阅读页](../newsletter.html) · [发布验收](./99-final-review.md) · 版本 `d0cd988257`。下文仅为初稿阶段的历史记录。

## 初稿证据（归档）
- 应译或保留资源 / 对应草稿块 / 遗漏 / 重复 / 无来源译文：9 / 9 / 0 / 0 / 0（仅结构对齐）。
- 来源块 SHA-256：`11da1a0f65481086229034634dd4aefeabe53bca9fb40f8e33b3b97d6da87f99`；草稿 SHA-256：`a4884d64b5fc2c5764b108aad4d92307b3697a95c4d44413703da387976c7724`；最终稿未生成。
- 三遍自检：未开始；独立审校：未开始。
- 私人草稿已上传：`/my-book/thinking-fast-and-slow/drafts/newsletter.json`；未正式发布。
- 私人英文来源：`/my-book/thinking-fast-and-slow/sources/newsletter.json`。
- 保留段落顺序、出版社名与全部链接；目视核对 Sign Up 按钮，两处相同图片为兼容资源，逻辑按钮仅呈现一次。
- [初稿审校状态记录](../proofreading/newsletter.md)（尚未审校）。
