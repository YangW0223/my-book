# 第12版《学会提问》第8章｜三遍译者自检报告

**范围：PDF 115–133 页，19 个“每个物理页一个块”的英中对应单元。本轮完成译者三遍自检；独立审校未开始，G2 未放行。**

## 来源与哈希
- 原版 PDF：Pearson 2018，第 12 版，191 物理页，SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- 英文 `sources/chapter-8.json`，19 页级来源块，SHA-256 `ee5f1a517ad1fa148cdf27d6d7744c97ab18d281be1cd5198d07489e8c4e8f54`，本轮未修改。
- 中文 `drafts/chapter-8.json`，19 页级草稿块，修订前 SHA-256 `4a03dd1e5bd4ce82d74c4053a065e330ab01ff2f11ca74898ba83d1710d3e4d4`，修订后 SHA-256 `efcc7eec2d734c698889303bf7f4185d4d79185fa981894eb803b60e9b49cb98`。
- 源译 ID 集合一致，漏块 0、重复 ID 0、无来源中文块 0。**此映射以页为单位，并不能证明每一自然段、每张图中的所有文字都已经通过独立核对。**

## 三遍译者自检
1. **第一遍：19/19 页级来源和译文逐页对照**。核对个人观察、调查问卷及其措辞偏差、研究设计、复现、样本与测量的差别、权威意见、互联网资料、演讲与写作建议、三篇练习及作者实际提供的两篇示范答案。发现 p120-001 中研究者偏差的因果方向被译反。
2. **第二遍：中文连续通读 19/19 页级块**。检查专业术语、跨页段落与列表、科学研究的优缺点说明、适用条件和作者与译者说话主体。发现图形制作备注不应作为原作者正文。
3. **第三遍：修订稿与原版 PDF 回核**。对照 p120-001 英文 `Like all of us, researchers have expectations ... that bias the questions they ask...` 修正因果主语；对照第 121 页大拇指利弊图像：PROS 3 项、CONS 4 项，中文均保留；移除草稿正文中的译者排版括号。核对跨页句和 3 篇练习与现有 2 篇示范回答的数量。

## 关键修订
| 块 | 级别 | 英文依据／问题 | 实际修订 |
| --- | --- | --- | --- |
| `p120-001` | **P1** | 原文研究者具有偏见、预期、价值和需要，它们会影响研究选题、执行和解释。旧译却写成“研究者影响研究的预期、态度……”。 | 改为“研究者也有自己的预期……这些因素会造成偏差，影响研究者的选题、方法和解释”。 |
| `p121-001` | P2 | 两个向上／向下大拇指图形是版面信息，旧译将其说明作为原作者括号插入中文正文。 | 将图形描述移至 `draft.notes`，保持作者的图表正文只有 PROS 3 项、CONS 4 项。 |

## 不得声称已经完成的工作
- **独立审校未进行**，来源与译文目前是 19 个页级块而非自然段细分；逐页图形关系和英文完整性最终仍需独审与可视版面检查，见 `issues/chapter-8.md` 12 个 OPEN。
- 原书中历史医疗研究表述、麻疹疫苗/自闭症等已经受到反驳的主张，是原书用于研究可信度讨论的反例，不能被当成现时医学建议或科学事实。
- **G2 不能放行**；未建立正式 `translations/chapter-8.json`、HTML，未运行站点发布验收。

## 2026-12-12 · 历史研究例证与编辑说明定向修订（非独立审校）

- 核对范围为第12版原文PDF120–121页的研究结论变动与利弊图，及第127页网络资源段；不是全文19页第二审校者对校。
- `p120-001`（P2）：英文 `the following research “facts” have been reported ... yet have been refuted` 没有“原书指出”导语，现以原作者语气陈述“曾被报道、后来遭反驳”；疫苗与自闭症错误关联等原书历史例证的解释性免责声明从作者正文移至本审校记录/草稿notes。**这些曾遭反驳的观点不是医疗建议。**
- `p121-001`（P2）：删去图题中无原文的“（图示）”，原图的PROS与CONS文字保留；`p127-001` 删去原文没有的转述框架“原书建议”，还原直接建议句。
- 草稿修改后SHA-256：`794738be687ce21a27acc4272a2661cb688bffd67c41ae0234a7a05384ba2cc4`；上述仅为译者定向修订，独立审校、19页逐段覆盖与图形重建仍未完成。


## 2026-12-12 · 第8章全单元原件复核与段落锚点

- 固定受审提交 `aeff315b3876bfd1826ca1715c29009e999965ab`，实际原件SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`，191页。本轮查看实际PDF115–133页19页渲染及提取文字。受审源/旧稿SHA-256 `ee5f1a517ad1fa148cdf27d6d7744c97ab18d281be1cd5198d07489e8c4e8f54` / `794738be687ce21a27acc4272a2661cb688bffd67c41ae0234a7a05384ba2cc4` 与manifest一致。
- 实际阅读19/19页级英中块，按段落、标题、清单项目、图表文字及练习建立175个辅助对照锚点，详见[覆盖记录](./chapter-8-coverage.json)。全部锚点在相应源/译块验证存在；保留原ID，非机械逐句对齐证明。按实际PDF默认提取顺序规范化英数字符，SHA一致16/19页，计数一致18/19页；不匹配页115、121、123，计数/哈希不替代语义和版面核验。
- 历史13项补证，新增26项（P1 12、P2 14），修改16个中文页块；英文内容与ID不变。核对10条研究线索、抽样三条件及示例统计、测量实例、八条专家建议、写作七点、三篇练习和两篇示范答案；第121页利弊图3/4条及127页装饰图实际查看，正式图形与版面待G3。原书遭反驳的医疗主张保持历史反例身份。

| ID／来源块 | 等级 | 英文依据 | 修订原因 |
|---|---|---|---|
| C8-IND-01 · p116-001 | P1 | most reliable reports / recent observations / optimal conditions | 恢复最可靠、近期观察及最佳条件三个限定。 |
| C8-IND-02 · p117-001 | P1 | children at the age of 18 | children是原例有意制造语境偏差的措辞；改为中性年轻人会削弱教学例证。 |
| C8-IND-03 · p118-001 | P1 | similar observations / because they have been replicated | 相似观察不必完全相同，复现增加可信度不表示只有复现才可信。 |
| C8-IND-04 · p119-001 | P2 | competent research | 研究做得得当与研究者态度认真不同。 |
| C8-IND-05 · p119-001 | P2 | often provide misleading conclusions | 恢复经常发生的判断力度。 |
| C8-IND-06 · p120-001 | P1 | always interpret / important subjective elements are always involved | 恢复always；不得将始终涉及主观因素弱化为可能。 |
| C8-IND-07 · p120-001 | P2 | it will be very difficult / help fend off Alzheimer’s disease | 恢复困难程度与有助于防范而非预防的强度。保留原书中遭反驳的历史例证身份。 |
| C8-IND-08 · p120-001 | P2 | research varies in how artificial it is / the world outside | 研究情境的人为化程度不等同研究舞弊；原文推广至研究之外的世界，而非只指实验室。 |
| C8-IND-09 · p121-001 | P1 | can affect / might ultimately affect | 恢复两处可能性限定，不将利益因素的影响写成确定因果。 |
| C8-IND-10 · p121-001 | P1 | tend to have a much higher rate of positive findings | 恢复往往比例高得多的明确比较，不仅是更容易报告。 |
| C8-IND-11 · p121-001 | P2 | Scientific Research as Evidence / subject to public verifiability / can only support conclusions | 图题恢复原文范围，三项优点和四项局限保持独立，不附加图内未写的解释。 |
| C8-IND-12 · p122-001 | P1 | scientifically based conclusion | 有科学依据的结论不应因存在疑问而被拒绝；保留前提。 |
| C8-IND-13 · p122-001 | P2 | most dependable reports / How recently | 恢复最高程度及研究距今时间。 |
| C8-IND-14 · p123-001 | P1 | Are conditions in the research artificial and therefore distorted? / how we sample is crucial | 失真对象为研究条件而非直接断言结果失真；抽样至关重要但不单独直接决定全部外推范围。 |
| C8-IND-15 · p124-001 | P2 | people who have landline phones only | 拥有设备与使用设备不同，恢复抽样框的定义。 |
| C8-IND-16 · p126-001 | P1 | confirms or disconfirms other beliefs / studies that you have judged to be well designed and not unduly influenced | 恢复证实/反驳关系，读者判断同时涵盖研究设计和利益冲突。 |
| C8-IND-17 · p127-001 | P2 | more in depth you will want to study | 研究越深入的需要指向读者，不是读者值得花更多精力。 |
| C8-IND-18 · p128-001 | P2 | Assumptions also require evidence | 原书没有只限定隐含假设。 |
| C8-IND-19 · p129-001 | P2 | not always or even usually the case / scientific research, when done well, is the most reliable | 恢复两处判断力度，保留开展得好的条件。 |
| C8-IND-20 · p129-001 | P2 | page 107 | 将译者额外添加的PDF物理页提示移至notes；正文保留作者的印刷页码。 |
| C8-IND-21 · p129-001 | P2 | research suggests ... we actually become more rigid | 原句在研究提示框架内断言变化，下一句另行设置如果研究成立的条件。 |
| C8-IND-22 · p129-001/p130-001 | P2 | it is not just / natural but indeed responsible ... | 将提前进入前页的形容词归还后页，使跨页译文与来源对应。 |
| C8-IND-23 · p130-001 | P1 | we may have to settle for less / chances are pretty high that he is not an expert in any of these areas | 恢复可能不得不退而求其次及很可能不是任一领域专家的程度。 |
| C8-IND-24 · p130-001 | P2 | evidence we do not agree with | 不同意证据不等于不喜欢；保持作者讨论对证据的判断。 |
| C8-IND-25 · p131-001 | P1 | in the face of all the evidence against it | 保留all量词，不将其改为数量很多。 |
| C8-IND-26 · p133-001 | P1 | who did not volunteer / then the sample is biased | 没有主动参加不等于不愿参加；存在两组差异时作者明确判定样本有偏差。 |

- 新草稿SHA-256 `6227c6cd7e999e16919bfbc70241dc78dccb13acdfe951582a8faee74faa4124`，manifest同步；原件复核不等于独立审校，G2–G5未放行。
