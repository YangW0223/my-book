# 第 12 版《学会提问》第 5 章｜三遍译者自检

**范围：PDF 67–85 页，113/113 英文和中文源译块。译者三遍自检完成；独立审校未进行，G2 不放行，仍处于 drafts。**

## 原始版本与哈希
- PDF：Pearson 2018 第 12 版，全文件 SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- 英文：`sources/chapter-5.json` SHA-256 `d4492d10fc762c19ce6fb587c847f910e258e6c61b08b2a725580e7524bb8801`（113 块，本次未改）；中文 `drafts/chapter-5.json` 113 块，修改前 SHA-256 `8e00e939bddef0c3d5b55072459e3e36cabdaad5be16d4dcd98c96ab5c16d602`，修改后 SHA-256 `6a1ea5f94262af67d2947831ed1a5adb9515725b705bb48019d0705f72114872`。
- 逐块映射：应译 ID 113、对应译文 ID 113，未见缺少/重复/无来源块。但块数一致不等于内容独审通过。

## 三遍自检与实际检查范围
1. **英中对照 113/113**：从 PDF 第 67–85 页检查假设、连接性假设、价值优先顺序、价值表和描述性假设的定义，确认第 5 章将两类假设合并。注意学习目标第 5 项的原文 `descriptive conclusions` 与后文“descriptive assumptions”不一致，**照录原版、未擅改**。
2. **脱离英文通读中文 113/113**：检查论证例子、反问和“我们”的立场、健康与公共安全的价值冲突、汽车驾驶条件实例、描述性假设清单及三篇练习。移除译稿中混入作者正文的校对备注，使工作备注独立于作者内容。
3. **修订稿回核 113/113**：重点复核第 69 页“假设主要特征”放射图、72 页价值冲突表、83 页灰底线索，以及原书第 85 页示范答案中 `The first reason` 所指。原文文字明确写“第一项理由”，但前一页编号的第一项实际上是“建立牢固关系”、第二项才是“求职人脉”。保留原文指代，疑点交独立审校处理。

## 重要问题
| ID | 等级 | 原文／疑点 | 修订 |
| --- | --- | --- | --- |
| `p67-003` | P2 | Learning Objectives 5 原文为 `descriptive conclusions`，但本章后半多谈 `descriptive assumptions`；初译把译者提醒直接放进正文。 | 中文正文只保留“寻找描述性结论”，版本疑点登记在 `issues/chapter-5.md`，独审时再判断是否应加译注。 |
| `p85-003` | **P1** | 原文 `The first reason will be true only if potential employers...`，初译把“first reason”替换为“关于人脉的理由”。 | 译文恢复“第一项理由”；原书论证编号可能不一致，不擅自修正原书。 |
| PDF 69、72、83 | 版式待核 | 中心辐射图、五行两列表与四条灰底线索框。 | 中文文字与顺序已对照，图形本身仍未复刻；不能据此声称已发布。 |

## 放行限制
- **独立审校：未开始**。仍需由另一审校者逐块核对 113 块及源文疑点，在问题台账记录独立判定。
- `G2` 未通过，不晋级 `translations/`，不制作正式章节 HTML，构建/部署检查未开展。

## 2026-12-12 · 局部页块对照及编辑标注清理（非独立审校）

- 本轮实际核对PDF物理页69、72–73、80–84及对应英文来源块，另目视核对第69页假设关系图、第72页价值冲突表；这不是全章由其他审校者开展的独立核验。
- **P1，跨页归属：**`p72-006/p73-002` 英文页断在 `or a / tenant in an apartment`，旧中文把“公寓房客”提前放到PDF72页，现重新对应英文所在页。
- **P1，跨页归属：**`p80-008/p81-002` 英文在 `before we can decide if we want to support / this conclusion and reason...` 截页，旧中文提前概括下一页“其他理由”的内容，现调整两块译文归属。
- **P1，判断程度：**`p83-007` 原文 `most of you will find ... not from what you know, but whom you know` 是练习作者的强断言，删去弱化主张的无来源“可能”；`p84-002` `much better than any ... ever could` 不应译为弱式“更可能”，恢复“远比……更能”。这些是原书例题观点，不是对其真实性的认可。
- **P2，正文清洁：**`p69-004/005/006/007`、`p72-004`、`p83-002` 的“图中标注/图题/表题/小结标题”仅为编辑注释，已从译文移出；`p82-004` 对“描述性假设”分类的译者评论也已移出，仍保留issues/C5-04待独审。
- 修改后草稿SHA-256：`0cd4df7dd0cc03456f19ad96df4cc74ef146e345ff26a2bd62ba275e6b01861b`。独审、图表复现、正式发布尚未执行；保持G2未通过。


## 2026-12-12 · 第5章全单元原件复核

- 固定受审提交 `20ce6d9c2748ccee0c444ac8953388fef2ffecb9`，实际原件SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`，191页。本轮查看实际PDF67–85页19页渲染及提取文字。受审源/旧稿SHA-256 `d4492d10fc762c19ce6fb587c847f910e258e6c61b08b2a725580e7524bb8801` / `0cd4df7dd0cc03456f19ad96df4cc74ef146e345ff26a2bd62ba275e6b01861b` 与manifest一致。
- 实际阅读113/113英中块，检查假设定义、连接性假设、价值冲突、三幅图表/框图、三篇练习和两篇示范答案。按实际PDF默认提取顺序规范化英数字符，SHA一致14/19页，计数一致18/19页；不匹配页67、69、72、74、83，不以字符计数或哈希替代语义及视觉顺序核验。
- 历史9项补证，新增17项（P1 10、P2 7），修改22个译文块；其余91块保持。原书第67页学习目标、82页假设分类、85页理由编号疑点保留。第69/72/83页图表标签与关系已回核，正式复现待G3。

| ID／来源块 | 等级 | 英文依据 | 修订原因 |
|---|---|---|---|
| C5-IND-01 · p70-006 | P2 | every U.S. president ... eventually gets involved | 恢复原作者的全称判断与确定语气；不把原书观点视作已核实的历史事实。 |
| C5-IND-02 · p74-002 | P1 | supports the conclusion if a value assumption is made | 恢复充分条件的 if，避免将其擅自改成必要条件 only if。 |
| C5-IND-03 · p75-003 | P2 | lemon chiffon | 甜品口味不是雪纺布料，修正词义。 |
| C5-IND-04 · p75-003 | P1 | The choice of value preferences requires reasoning. That reasoning | reasoning 指推理过程，不只是单个理由；后文另行强调理由及证据。 |
| C5-IND-05 · p75-004 | P2 | biological makeup ... environment, self-interested or altruistic | 生物特性不等同遗传，自利也不必然意味着自私自利，保持原对比范围。 |
| C5-IND-06 · p75-005/p76-003 | P1 | This car will get you to your destination / This particular car will get you where you want to go | 保持对未来结果的明确主张，不改成仅具有某种能力。 |
| C5-IND-07 · p76-008 | P1 | the taking for granted of one meaning for a term that has multiple possible meanings | 定义性假设是默认语境中采用某个词义，而不是否认一个词具有其他含义。 |
| C5-IND-08 · p77-002 | P1 | you can say reasoning is sound when | 恢复原文的充分条件表述，避免增加 only。 |
| C5-IND-09 · p77-005 | P2 | descriptive assumptions are often wrong | 恢复作者对错误频率的判断，不额外添加可能。 |
| C5-IND-10 · p78-005 | P1 | what else must be true for the conclusion to follow | 逻辑推出结论不等同于单独断言结论为真；保留识别连接性假设的推理方向。 |
| C5-IND-11 · p70-007/p80-003/p80-005/p80-006/p80-007/p81-003/p81-003/p81-004 | P1 | recreational drugs / legalization of drugs / drug use | 原例讨论娱乐性使用的毒品及其合法化，而非所有一般药品；统一例题中的对象范围。 |
| C5-IND-12 · p81-004 | P1 | people left to their own devices will not do what is best | 恢复作者所描述的家长式保护主义背后的假设力度；不把该假设写成译者主张。 |
| C5-IND-13 · p82-004 | P2 | The conclusion—we should convince students ... | 删除译者视角“原书把”，恢复作者直接分析论证的声音。 |
| C5-IND-14 · p83-006 | P2 | this focus on freedom and excitement | 原练习批评关注点，未加入过分这一限定。 |
| C5-IND-15 · p83-007 | P1 | most of you ... not from what you know, but whom you know | 恢复大多数人的量词与原文明确的否定—转折，而非把断言弱化为相对重要程度。 |
| C5-IND-16 · p84-002 | P1 | do not experience an interpersonal connection with multiple teachers | 练习作者明确主张缺少这一联系，译文不得改为难以形成。 |
| C5-IND-17 · p85-003/p85-003 | P2 | Benefits of a sorority ... It is possible, for example | 保留此处姐妹会的具体范围和假设性例子，不自行扩写为两种组织或现实事实。 |

- 新草稿SHA-256 `48aeb7cd975661c7cd9f6b3af85bd40eb49866b52b3f8a88cedb962b39db703f`，全部英文块和ID不变，与manifest同步。所有修订均待真正独立审校确认；未证实独立审校者身份或隔离代理，G2–G5仍未放行。
