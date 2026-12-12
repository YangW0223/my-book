# 第12版《学会提问》第11章｜译者三遍自检

**实际范围：PDF物理页158–169，共12/12页级英中来源块。译者三遍文本自检完成；独立审校尚未开展，G2未放行。**

## 真实来源与文件SHA-256

- 2018 Pearson第12版、191页PDF：`0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`（本轮重新打开并核验）。
- `sources/chapter-11.json`：12块、SHA-256 `681c6c339cc09fccf110eb25b26b9c9a2d214ea747220d033ed387d9a27950f0`，本轮未修改。
- `drafts/chapter-11.json`：12块、修改前SHA-256 `64f19792896de7433921180a0fbc1885634eaf84bd59fcf2c6bd3f1b6e41885f`，修改后SHA-256 `04bb23ea9aa9c7accdfa9dc85be4085a7184ed4a8bb10fcb9411d04f0f4e2e73`。
- 源译ID12/12一一对应：遗漏0、重复0、无来源译文0；包含第168页3篇练习与第169页2篇原书示范回答，未编写不存在的第3篇示范回答。

## 实际复核

1. **第一遍英中对照**：核对158–169页12/12块，检查结论、限定词、否定、图表、数值、跨页连接与练习答案。
2. **第二遍中文通读**：连贯阅读12个中文页级块，修复跨页语气和复合论点不通顺，避免混淆作者论证与译者说明。
3. **第三遍修订后回核**：再查受影响源句、图表11-1五项、162页九类遗漏信息清单、幸福指数1–2及1–100、酒精2盎司、学费论证的正反理由和五个追问、第168–169页三篇练习与两篇示范回答。
4. **可视检查的边界**：查看第158–169页全部12页版面概览，重点放大核对158、160、162、168、169页；自然段细分及正式图形复现仍未完成，不等于逐像素全页核对。

## 关键修订

| 来源块 | 级别 | 英文依据与原问题 | 修订结果 |
| --- | --- | --- | --- |
| p158-001 / p159-001 | P2 | 连续句被页级草稿拆成两个破折号。 | 去掉重复跨页破折号。 |
| p159-001 | P2 | `information that shapes the reasoning`强调影响论证推理。 | 修复误转为“改变你对推理作何判断”的重心。 |
| p165-001 / p166-001 | P2 | `private and public college`跨页并列疑问。 | 恢复“私立大学还是公立大学”的连续提问。 |
| p166-001 | P1 | `Public universities should offer free tuition to all in-state students.` 条件限定学生，并非只限定“本州公立大学”。 | 改为“公立大学应当向所有本州学生免收学费”。 |
| p167-001 | P2 | `it's not an argument`判断的是论证而不是议题。 | 让判断对象回到“论证”。 |
| p168-001 | P2 | 原文没有对医学事实的译者括号说明，且 `can help` 是例证中的主张。 | 正文删除译者说明并改正情态，解释移到draft.notes。 |
| p169-001 | P1/P2 | `can be used` 与 `no tests on human cloning have occurred in the United States` 均为原作者示范回应中的原句。 | 还原作者陈述，不在正文插入“原书写作时”或现代历史说明；保存在notes。 |
| p165-001 | P2 | `our audience`含读者与听众。 | 补明“读者或听众”。 |

## 尚未完成及放行结论

- `issues/chapter-11.md` 的C11-01—C11-11继续保持OPEN，特别是细粒度图表、历史事例、数字分母及完整可视呈现，需由不同审校者独立逐块复核。
- 当前只完成译者三遍自检；**无独立审校者、无独立审校通过结论、无正式HTML或网页构建**。草稿必须保留在`drafts/`，不升级为`translations/`。

## 2026-12-12 · 词义、页码与研究推测语气定向修订（非独审）

- 对照第12版PDF158/166/168页三处相关块，不是全章另一审校者的独立对校。
- **P2**：`p158-001` 广告 `doctor-prescribed treatment` 未明确说药物，修订为“背痛治疗产品”；广告是待分析案例而非治疗推荐。
- **P2**：`p166-001` 作者引用 `page 147`，保留“第147页”，移出“PDF第162页”等非作者来源说明。
- **P1**：`p168-001` `Researchers have suggested` 是研究者提出的解释，不应译成断言既成事实；现改为“主要原因可能是”，保留推测程度。
- 修订后草稿SHA-256：`6cea7a93becad037e43b2e98ba88e262c23437d59a619fb6e062fcbc6248f273`；独立审校和G2均未通过。


## 2026-12-12 · 第11章全单元原件复核与段落覆盖

- 固定基准 `5f2750fbb904cd91ba63f535348b185de64c8369`，实际PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`，191页。查看158–169页全部12页渲染，通读12/12页级英中块。源/旧稿SHA-256 `681c6c339cc09fccf110eb25b26b9c9a2d214ea747220d033ed387d9a27950f0` / `6cea7a93becad037e43b2e98ba88e262c23437d59a619fb6e062fcbc6248f273` 与manifest一致。规范化英数字符SHA一致11/12页，计数一致12/12页；哈希不匹配页158，不以字符统计替代语义与图文核验。
- 增加147个对应锚点（[覆盖记录](./chapter-11-coverage.json)），验证实际源/译文锚点存在及顺序，保留原有12个稳定ID，非机械逐句验收。第160页五项、162页九类及所有子项、163页四个问题和164页四类负面后果、三篇练习和两篇示范回答已核对。历史12项补证，修订13项（P1 6、P2 7；新编号10、沿用3），实际修改11个中文块。

| ID／来源块 | 等级 | 英文依据 | 修订原因 |
|---|---|---|---|
| C11-IND-01 · p158-001 | P2 | persuade you to buy more | 恢复more所表达的购买数量。 |
| C11-12 · p158-001 | P2 | what to take for your sore back | 原书讨论背痛治疗产品，并非限定为口服药；保持广告对象与提问范围一致。 |
| C11-IND-02 · p159-001 | P1 | whether you should be influenced ... information that shapes the reasoning | 遗漏信息影响的是论证推理本身及是否接受其影响，而非是否被情绪打动或仅评价过程。 |
| C11-IND-03 · p160-001 | P2 | annoying omissions / notorious | 令人烦恼的是省略这一行为，不是被省略的细节；恢复作者对过度简化的负面评价。 |
| C11-IND-04 · p160-001 | P2 | often want to extinguish your curiosity | 原书使用频率而非仅表示可能。 |
| C11-IND-05 · p161-001 | P2 | Happiness Scale | 原例用假设性的量表分数及范围说明信息缺失，不必然是综合指数；统一为幸福量表。 |
| C11-IND-06 · p162-001 | P1 | Would the data look different / frequency of prediction failures ... frequency of successes | 第七类需要比较数据而非仅图形；第九类考察成功/失败的频率而非孤立绝对次数。 |
| C11-IND-07 · p163-001 | P1 | more likely to have a job when you are 23 | 23岁时有工作的概率与在该年龄找到工作的概率不是同一统计对象。 |
| C11-06 · p165-001/p166-001 | P1 | private / and public college? / pay for buildings and grounds | 保留私立与公立两者皆包含的设问、跨页归属及校舍/场地的全部费用范围。 |
| C11-07 · p166-001 | P1 | will narrow the inequality gap | 示例的支持理由以确定语气提出，译者不替作者预先弱化为有助于。 |
| C11-IND-08 · p167-001 | P2 | questions that most critical readers ask | 恢复大多数批判性读者提出的问题，不额外限定为最可能的重要问题。 |
| C11-IND-09 · p168-001 | P2 | proteins ... used to fight diseases | 原书例证仅说对抗疾病，不应增加明确治疗效果。 |
| C11-IND-10 · p169-001 | P1 | Clones can be used ... Clones can be used to help combat | 示范回答主语为克隆体，原译分别缩窄为器官、扩大为技术；恢复原论证指代。 |

- 新稿SHA-256 `486f89ebeffb9643dec057927a8343b2042ff4b634e6e3f18c70985cb592a5ce`；原英文及ID不变。原作者历史例证未作现代科学事实核实。独立审校者身份/隔离方式待确认，G2–G5未放行。
