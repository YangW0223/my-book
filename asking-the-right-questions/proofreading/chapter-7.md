# 第12版《学会提问》第7章｜三遍译者自检

**PDF103–114页，66/66块译者三遍自检完成；独立审校未执行，G2未放行。**

## 原文与SHA
- Pearson 2018第12版原PDF整件 SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`；本章PDF103–114（印刷88–99）。
- `sources/chapter-7.json` 66块、SHA-256 `75efb60f74f3ff1f7a2d3b38f5c4f513e9856c34ed1e529fca66f4de87d9d93b`（未修改）；`drafts/chapter-7.json` 66块、修改前SHA `36f283e93adf4c49cec8643d96673ccac3942ef551c5160f7f771a0e210d161c`、修改后SHA `e3ea2ffce6081237602703fcb1bc0a1e5717d39440f2203f6bf615326434f7ad`。
- 66/66来源ID与中文ID对应，结构性漏块、重复与新增来源译文均为0；只是译者自检，不是独立质量认证。

## 三遍实际检查
1. **英中对照（66/66）**：核对事实／意见、可靠证据、个人经历、个案、证言、权威声明及互联网评论的论证条件；核对第106页“七类证据”图表的7条；练习3篇、示范回答2篇。
2. **脱离英语通读（66/66）**：关注“好证据与足够证据”的区别、原书对个人证言选择性偏差和权威利益冲突的论证。发现4处译者旁白混入作者正文，属于译者解释与原作文本身份混淆，现移至notes。
3. **终稿回核（66/66）**：逐项检查材料与练习的逻辑主体，重新查看文中例证、各类证据、历史统计和专名。确保原书对电子烟安全性的营销主张是待批判的案例，而非作者的真实建议；未擅自现代化纠正其历史数据。

## 主要修订
| 块 | 等级 | 原稿缺陷与来源 | 实际处理 |
| --- | --- | --- | --- |
| `p104-002` | P2 | 初译给伊朗核武“事实性主张”例句加了译者事实声明。 | 移到 `draft.notes`，不混作者引例。 |
| `p106-002` | P2 | 阿司匹林论证案例被追加“非服药建议”。 | 移至 `draft.notes`，保留原书语义。 |
| `p112-002` | P2 | 网购评论五星比例等历史数据被夹入非作者括号说明。 | 移到 `draft.notes`。 |
| `p113-005` | P2 | 电子烟广告反例被加入译者免责声明。 | 移到 `draft.notes`，与原文分离。 |

## 独审未决
- PDF110页Thomas Watson“全球只需五台计算机”引语及历史出处、PDF112页“多达三分之一评论假造”和亚马逊五星比例，需独立依据审校；未经本次联网事实校验。
- PDF106页 Exhibit7-1 七证据类型结构需要在正式页面重建，不能只当普通段落。
- 证言样本与权威专业资格的表达，以及电子烟营销案例，需另一审校者完整复核。原书第三篇练习没有示范回答，不应编造。
- **独立审校仍未进行，`translations/`与正式HTML均不生成。**

## 2026-12-12 · 第111–113页局部对照修订（非独立审校）

- 对照第12版原PDF物理页111–113和来源 `p111-002/p112-002/p113-003`，发现第111页末 `even` 与112页首 `though` 接成 `even though`。本次只核实并修订已定位块，未作全章第二审校者审查。
- **P1**：`p112-002` 将让步 `even though` 错译为“因为”，现恢复“尽管”；这处误译改变了评论表面可信与伪造风险之间的逻辑。
- **P2**：同块 `60 percent of Amazon product reviews are five stars` 的“原书援引的历史统计称”是无英文依据的编辑旁白，已从正文移出，仍须核实来源及原书历史数据。
- **P2**：`p113-003` 祛痘产品练习材料原文是直接陈述，原译加“广告称”改变了说话人，已移除；不代表认可材料疗效。
- 草稿修改后SHA-256：`6cea3ec2c8bb39db0c1232b8751e78c57a235dfbf90e5f086bfb24b596e629b6`；独立审校与G2均未开展，继续保留 `draft`。


## 2026-12-12 · 第7章全单元原件复核

- 固定受审提交 `abc57fffa358a5927da16ca2e78f40302a307679`，实际原件SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`，191页。本轮查看实际PDF103–114页12页渲染及提取文字。受审源/旧稿SHA-256 `75efb60f74f3ff1f7a2d3b38f5c4f513e9856c34ed1e529fca66f4de87d9d93b` / `6cea3ec2c8bb39db0c1232b8751e78c57a235dfbf90e5f086bfb24b596e629b6` 与manifest一致。
- 逐块阅读66/66英中块，核对事实/意见、证据定义、Exhibit7-1、四类证据、直接引语、三篇练习、两篇示范回答。按实际PDF默认提取顺序规范化英数字符，SHA一致10/12页，计数一致12/12页；不匹配页103、106，不以哈希或计数替代语义、版面核验。
- 历史7项补证，新增19项（P1 9、P2 10），修改17个译文块；其余49块保持。历史引语、统计及医学例证按原作者表述保留，不确认现代事实，不新增第三篇答案。七项证据图表正式复现待G3。

| ID／来源块 | 等级 | 英文依据 | 修订原因 |
|---|---|---|---|
| C7-IND-01 · p104-002/p104-002 | P2 | shape the probability that the pitch was indeed what the umpire claimed it was | 阴影影响的是判定符合实际的可能性，不单是好球区的判定。 |
| C7-IND-02 · p104-002 | P1 | the probability that all of us would experience the same thing is a measure | 恢复all量词、可能性与可靠程度之间的衡量关系；许多人不等于所有观察者。 |
| C7-IND-03 · p105-005/p105-005 | P2 | will not hesitate to answer / because they are embarrassed | 恢复作者的断言力度及对情绪原因的明确解释。 |
| C7-IND-04 · p106-006 | P1 | back up or to justify the dependability of a factual claim | 证据支持或说明可靠性，并不一定能证明事实；与本章核心定义一致。 |
| C7-IND-05 · p107-002 | P1 | no evidence will be a slam dunk that gets the job done conclusively | 原文指证据不能决定性解决所讨论的问题，不是说不能证明世间一切。 |
| C7-IND-06 · p107-005/p107-005 | P1 | not enough to give you a representative sample / typical or probable | 恢复样本不足的判断及典型性/可能性区别。 |
| C7-IND-07 · p107-006 | P1 | based on experiences with only a few members of the group | 草率概括依据与少数成员有关的经历，而不特指少数成员自己的个人经历。 |
| C7-IND-08 · p108-002/p108-002 | P2 | high-paying jobs and further study at large universities / remained in the top 5 percent | 大型大学不等同一流大学，且保留工作的具体对象与持续成绩。 |
| C7-IND-09 · p109-002 | P1 | the endorsement lacks any of the information we would need | 恢复证言定义中缺少所需判断信息的条件，不将它改写成通常信息不足。 |
| C7-IND-10 · p109-003/p109-003/p109-003 | P2 | have often been selective / Often, believing is seeing / drug companies often give doctors grants | 保留原文对频率的陈述，区分作者历史例证与译者事实核验。 |
| C7-IND-11 · p110-003/p110-003 | P1 | sources that are supposed to know more than most of us / become adept in more than a few dimensions | 权威是被认为掌握更多知识的来源，不是规范上应该知道；原句限定个人只能熟悉少数方面。 |
| C7-IND-12 · p110-007 | P2 | Video won’t be able to hold onto any market | video在此历史引语中是视频媒介，不限录像制品；不自行改动引语归属。 |
| C7-IND-13 · p111-002/p111-002 | P1 | expertise, training, or special knowledge / good access to pertinent facts | special knowledge并非特殊经验；good修饰获取事实的条件而不是事实质量。 |
| C7-IND-14 · p111-002/p111-002 | P2 | frequently making dependable claims / no built-in process to evaluate such claims | frequently不是一向；保留原文描述内置机制的判断，不额外添加通常。 |
| C7-IND-15 · p112-002 | P1 | at many sites as many as one-third of the reviews are faked / no direct knowledge of what is being reviewed | 恢复many及研究报告所述伪造比例，保留研究归属；被评价对象并不限于产品。 |
| C7-IND-16 · p112-003 | P2 | Give arguments every chance they deserve | 指公平给予论证充分获得更好证据的机会，而非仅给审查机会。 |
| C7-IND-17 · p113-005 | P2 | chemicals used in the e-cigarette juice that creates the inhaled vapor | 保留被引用的健康主张和烟油产生吸入蒸气的因果关系，不将vapor直接译成烟雾。 |
| C7-IND-18 · p113-006 | P2 | many restaurants and businesses are opening | many并不必然表示数量相对过去增加。 |
| C7-IND-19 · p114-008 | P2 | perhaps its claims would be less suspect | 降低可疑程度不等于积极确认说服力，保持作者谨慎的评价。 |

- 新草稿SHA-256 `e8c795d970c66ac55d7dc5e5a43a9d45060ff1d6aeb6e20a91258379ad29b638`，全部英文块及ID不变，与manifest同步。所有修订待独立确认，G2–G5仍未放行。
