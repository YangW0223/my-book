# 《原子习惯》第 13 章审校记录

日期：2026-12-11。状态：**审校草稿，未正式发布**。原文为用户提供的英文 EPUB（SHA-256：`8b5ed5c8f8c8bbacb5261678b6106239fe2f2cef8a69f9b29f7298d8dc1a0c16`）。

## 来源与定稿校验值

| 对象 | SHA-256 |
| --- | --- |
| `OEBPS/xhtml/23_13_How_to_Stop_Procra.xhtml` | `5ca7ca777665a32c51c9e4274082cdbed372ad2f1d128e957dbcdaadb57c9d3f` |
| `OEBPS/xhtml/40_Notes.xhtml`（本章位置 173–180） | `ec4cf734cec35357c31a5597fd70723a84e000e8ce07f27affc0a6157bd18f77` |
| `OEBPS/xhtml/60_Footnote.xhtml` | `9817372ff4ce14843c2173de0ef40adcb43cd0c73a5f9909a68c0cc843d16875` |
| `OEBPS/xhtml/61_Footnote.xhtml` | `c5709349a475be525c7ab6e4796f601e2f678fd55272d0af3388504de65c1bde` |
| 原图 `OEBPS/images/013_DecisiveMomentsTree.jpg` | `f38b4cb78b372061827a8630565ade6acd08010c1957be85c261e80a246a7a5d` |
| 中文图 `figure-14.svg` | `fa70a185b80b21548ec6f4d5e71b2d6ff9dce1e8d90dcd1accf7df6e6cc51a6b` |
| `drafts/chapter-13-source-info.json` | `12333bd9d17401abdc37e08b0b68775fde93b5bb76ab5160d540b95551fea3ef` |
| `drafts/chapter-13-translations.json` | `11dfe6f6ffb16afc7e10701ab8b9f4ee52c0f6c4ab5b4c73d3710c96049a115b` |
| `drafts/chapter-13.html` | `e6d776f67ea67f7b6ae9fc4496e564026c03a7e2561833d01ec430344b6947e9` |

## 三遍自审及实际覆盖

1. **原文对照：** 对实际 EPUB 章节、原书 Notes、脚注按来源块逐项翻译、对照；核对标题、段落、图文及小结，覆盖 92 块。正文、两分钟版本5项、20格难度表、3组习惯塑造阶段、章末5项总结、图14、8条来源注释及2条脚注均逐块对照。
2. **中文独立通读：** 按中文全文顺序自查搭配、指代、语气、论证衔接及术语，回查修改对应英文。全文通读后统一“决定性时刻”“两分钟法则”“入门习惯”“习惯塑造”“身份认同”；保留引文、反问、强调与作者举例的口吻。
3. **定稿复核：** 重点回查下列修改及相邻上下文。未调用独立审校者或代理；不能把同一审校者的复核记作独立代理复核。回查40%–50%、5:15 p.m.、120秒、五分钟、100多磅、表格和三个五阶段示例；原书page_167在page_166之前出现，按EPUB实际顺序保留锚点。table001 原表外层锚点移入第一个表格单元以保留定位。

## 关键修改及依据

| 来源块 | 初译／风险 | 定稿／处理 | 英文依据 |
| --- | --- | --- | --- |
| b1-003 | 麦克阿瑟奖学金 | 麦克阿瑟研究员奖 | MacArthur Fellowship 是奖励项目名称 |
| b1-014 | 从更大的范围来看 | 从更广泛的意义上说 | in a larger sense |
| b1-022 | 为上课而学习 | 学习课程内容 | study for class 不限于上课前 |
| b1-047 | 掌握每次都去做的习惯 | 养成每次都去做的习惯 | master the habit of showing up |
| b1-048 | 关机习惯 | 结束当天活动的习惯 | power-down habit 在此指为晚间休息建立结束仪式，不仅是关闭设备 |
| b1-052 | 不要超过感觉费力的临界点 | 在开始像任务之前就停下来 | stay below the point where it feels like work |
| b1-075 | 保持好体形 | 保持身体健康 | stay in shape 在健康长寿的目标语境中指保持身体状态 |

## 静态验收

- 92 个唯一来源块，正文 82、来源注释块 8、脚注块 2；来源 ID 集合与译文完全一致，无空译块；原文内联 id/href 签名按位置核对一致。
- HTML 92 个 `data-source-block` 均与 JSON 可见文字对应，129 个页内 ID 唯一，20 个页内链接均命中目标。保留 1 张原图的可见信息与中文图注；原图位置与哈希见来源信息。
- 保留原书引文身份，外部研究与链接未逐项进行事实核查。本轮未运行浏览器交互、独立代理审校或正式全站构建；草稿不修改正式目录、导航、搜索索引与离线清单。
- 未进行外部研究事实核验，未调用独立代理或实际浏览器检查；图14为依据原图节点与关系重绘。
