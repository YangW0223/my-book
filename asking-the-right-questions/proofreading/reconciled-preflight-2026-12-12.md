# 第12版《学会提问》｜并行工作冲突对照与安全整合记录（2026-12-12）

**当前分支：`review/asking-12e-reconciled`，直接从当时最新main建立。它与早期审前复核分支`review/asking-12e-content-preflight`不同，原则是保留main上其他代理的每一项既有精修，只迁移英文原文证据明确的新增更正。**

## 分支冲突与处理原则

- 原审前分支有20个提交，但对比时main也已前进26个提交，其中多处同样修改《学会提问》草稿与manifest，导致旧草稿PR无法安全直接合并。
- 对17份草稿按源块ID逐篇比较两分支，发现main独有的准确修订，包括`managed reasoning`统一为预设结论式推理、tanning概念明确、统计学HIV分母、ISBN`á la carte`重音、个别图题和练习段落的源意精修；**这些全部以main为准，没有整文件从旧分支覆盖**。
- 本次仅在6份草稿11处定位上做定向修订；没有迁入旧分支的全部旧`issues`/`todo`或含过期SHA的报告，以免污染新的基线；原分支记录作为可查的历史审前材料保留。

## 本轮修订的来源证据与中文对齐

| 篇章ID | 源块 | 处理 |
| --- | --- | --- |
| chapter-1 | p22-008 | alcoholism描述酒精成瘾/酒精使用障碍，而不只是‘酗酒’行为，按作者疾病vs有意不当行为的问题精确表达。 |
| chapter-1 | p28-006 | 英文脚注原行以*开头，但没有‘原书脚注’编者括号；保留*标识、解释写notes。 |
| chapter-3 | p43-002 | 原作者确有括注The indicator word for the conclusion has been italicized，保留括注意义，删不必要‘原文’视角。 |
| chapter-3 | p43-003 | many indicated that they believed明确是受访教授自述看法，不应被译成没有归属的事实。 |
| chapter-6 | p95-006 | 原文The planning fallacy is a special case / of wishful thinking跨页，删除人为双破折号和重复修饰的一部分。 |
| chapter-6 | p96-002 | 与p95-006合读为‘计划谬误是愿望式思考的一种特殊形式’，正式排版仍需自然段级拼接。 |
| chapter-6 | p100-002 | polygamy不局限一夫多妻；原书这段是论证谬误练习材料，不能当成作者赞同主张。 |
| chapter-9 | p143-002 | two simultaneous events were related指具体两件事，不能额外增添普遍化‘只要……就一定’。 |
| chapter-10 | p153-004 | what are the odds of being robbed at all指乘客个人风险，不是地铁系统任意一起盗窃发生率。 |
| chapter-10 | p153-004 | 对应原文自己在地铁遭盗抢的风险分母，区别70%的被盗电子物品占比。 |
| chapter-12 | p172-002 | one should allow保留规范性‘应该’，不新增only if排他条件。 |

## 真实草稿哈希

| 篇章 | 变更前SHA-256 | 变更后SHA-256 |
| --- | --- | --- |
| chapter-1 | `9ced9f3f242196afcf5f2ff5f8b7d907ade576de303d0af31d4465fc6695b2b8` | `c02b43a2f02677f581614e41adf6cf8ba30c25e4fa58fc5f0a586158c2ca8e95` |
| chapter-3 | `4d08c1799fd6762acd1f43df22fb53d5a171301e95b7af214a880e87365a3508` | `0d3a53fe927d33d560e147c6612de7b6beb0ffe85173f40d38e20eb3ed9c51c0` |
| chapter-6 | `e4fc7d7ff0b8afcf9b6fa5dc8cdecd59a67d86767a11edd1a3e745841b02ac16` | `6c224da8468e48fbbfbfa8c3cf37c73d5c12b953e5516943ede76600034ec9e7` |
| chapter-9 | `2107c88473df953fabdb0feb06aa6ca0dedba0701f0eb2e5a3495b691da45cdd` | `133b46c93b765bc05ac658ec140165b74ef84af92a68aa4b7aa5bdde330daf5e` |
| chapter-10 | `3b97b3f2ef043406b3d6de58fd156bc1fa9b19a827c00366624a3ca955e39755` | `4c5b68a5163c0ec3cc3a0554916ea7c8db9496d053a0dc913de06c3c103cf6dc` |
| chapter-12 | `c9e02c504067a1b2150a7c6d9f9cf3dddd33b0cd2288e61e967045af89d1e253` | `bb7704db4503914ffc121ac5b92187eee5539e936903df3fb7f06bfe43ce024f` |

## 未处理及安全边界

- 本次不能代替独立审校者完整英中审校；尚有原书事实疑点、图表空间关系/图题、页级块跨自然段拼接、脚注、数字与索引跳转要查。
- 第8章另有七处人为分页双破折号，必须在自然段/发布排版阶段修复；不能为了“消除符号”直接盲目删除而丢失上下文。
- 早期完整审前资料在旧分支`proofreading/preflight-<id>.md`和`preflight-handoff-2026-12-12.md`，但部分旧报告哈希对应**旧分支版本**而非本分支修订稿，引用时应标明版本。
- 当前仅在`drafts/`保留译者修订稿；没有另一审校者签署，没有正式译文晋级或HTML发布，版权许可也未得到验证。**G2独审0/17，正式发布0/17。**
