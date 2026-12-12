# 第12版《学会提问》第9章｜三遍译者自检报告

**结论：82/82 英中来源块三遍译者自检完成；独立审校未执行，G2 未放行。**

## 版本、范围与哈希
- 第12版 Pearson 2018 原始PDF，物理页134–147，印刷页119–132；原始全PDF SHA-256 0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544。
- 英文 sources/chapter-9.json：82块，SHA-256 a23d30f8f9ede166954e68ea036e885ba172b7eac6f3e2ed0a4f045fcd33e910（本轮未变更）。
- 中文 drafts/chapter-9.json：82块，原SHA-256 7206461be55568e2f49c2eeaf85ff6fcd5b8616fbf856bc0589bc8dd42ba2f31，修订后 77c3ce59ad9c8b398f4c2e670422e07076a50bb2eebd791fd1f60e8140b2266b。
- 源译ID完全对应，结构性漏块、重复和无来源中文块为0；但不意味着全章独立审校通过。

## 三遍译者检查
1. 第一遍（82/82）：对照原版PDF的其他可能原因、相关与因果、原因之一与唯一原因、基本归因错误、后此谬误及三篇练习和两篇示范答案。重点发现图中Life为中央而非另一个与周边并列的标签。
2. 第二遍（82/82）：连续通读中文，检查跨页段落和条件性判断、数值，纠正第142页因果图的结构及第143页把仅仅有关联直接断言为因果的译法。
3. 第三遍（82/82）：对照实际PDF第142页放射图（中心Life，箭头指向），第143页Exhibit9-1六条标准，回查143–144页《行尸走肉》跨页原文及146页原书疑点；图形未重制。

## 修订明细
| 来源块 | 等级 | 原文事实 | 译者修改 |
| --- | --- | --- | --- |
| p142-005 | P1 | Life是中心、Race左、Emotion右，周边箭头指向中央。 | 改为标明中心与左右位置的中文标签。 |
| p142-006 | P2 | I create my own destiny是右下角另一人的独立话语气泡。 | 明确与图中原因标签相区别。 |
| p143-002 | P1 | 源文two simultaneous events were related。 | 改为误认两事之间存在关联，而非作者明说存在已证的因果。 |

## 未决事项及独立审校
- 历史事件中的可能原因、错误吸烟防流感论证、图示142和Exhibit143的结构及第146页原文突然引入恐怖主义案例等均保留在issues/chapter-9.md。
- 本章当前有13项OPEN，包括新增两项自检后仍待不同审校者复核的事项。
- 没有另一位审校者审查全篇。不得晋级translations/或发布HTML，不将译者自检作为独立校对。

## 2026-12-12 · 因果例证与译者元说明分离（定向对照，非独立审校）

- 本轮据第12版英文来源核对PDF134–142页的 `p134-007/p135-005/p136-005/p139-004/p139-006/p142-008` 等块，重点对照作者假说与译者说明的边界。
- **P2**：页码 `p134-007` 的“原书印刷页码”、图示 `p135-005` 的“原书排版为散布的词语”、`p142-008` 的“图题”皆为后加编辑说明，已移出作者正文。保留所有原书数字、因果短语、图题。
- **P1叙述身份**：`p136-005`、`p139-004` 的“这些只是竞争性假说”“不是吸烟建议”属于译者说明，已移至草稿notes与本记录；`p139-006` 对“吸烟杀死病毒”的括号增加了原文没有的“未证实假说”旁白，也已分离。原作者把这些作为**需要检验、甚至荒谬的因果解释**，不构成医学事实或健康建议。
- 草稿SHA-256：`2107c88473df953fabdb0feb06aa6ca0dedba0701f0eb2e5a3495b691da45cdd`。图142与表143尚未独立复核，G2和G3均未放行。


## 2026-12-12 · 第9章全单元原件复核

- 基准提交 `0faf3f2d96f0cae6c065e729d62ac6add259b0f4`；本轮重新计算原PDF SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`，191页。结合上次中断前的82块全文逐项对照、PDF134–147页视觉记录，以及本轮重新查看135、142、143页图形，完成当前修订。受审源/旧稿SHA-256 `a23d30f8f9ede166954e68ea036e885ba172b7eac6f3e2ed0a4f045fcd33e910` / `2107c88473df953fabdb0feb06aa6ca0dedba0701f0eb2e5a3495b691da45cdd` 均与manifest一致。
- 规范化英数字符按默认提取顺序的SHA一致12/14页，计数一致14/14页；哈希不匹配页134、142。字符统计不代替语义、版面及阅读顺序判断。历史14项补证；本轮修订16项（P1 8、P2 8；新增13项、沿用原编号3项），实际修改17个译文块。
- 图形：135页8项因果表达、142页中心与十组箭头及独立人物气泡、143页六项比较原因标准、144页五点总结框，图中文字与空间关系核对，正式复现待G3。三篇练习、两篇示范回答，未补写第三篇。历史案例及假说不作现实事实背书。

| ID／来源块 | 等级 | 英文依据 | 修订原因 |
|---|---|---|---|
| C9-IND-01 · p135-002 | P2 | another very plausible explanation | 原文只说另一种很合理的解释，不预设相对可信度。 |
| C9-IND-02 · p136-004 | P2 | over 24 hours / misplaced | 恢复超出24小时的量值，misplaced不必然表示永久丢失。 |
| C9-IND-03 · p137-002 | P1 | possibly causing more life stress | 保留替代因果假设的不确定性。 |
| C9-IND-04 · p139-006 | P1 | both caused by related factors | 第三因素模型中的因果关系不能弱化为一般相关；本段为待检验的假设例证。 |
| C9-IND-05 · p139-007 | P1 | most evidence | most不等于many，恢复原作者量词。 |
| C9-IND-06 · p141-004 | P2 | follows another in time | 原书论及时间先后而非仅紧接发生。 |
| C9-12 · p142-003 | P1 | Birth Nation/War | 实际图中Birth Nation/War为同一组标签；不拆为出生和国家两个因素。 |
| C9-14 · p142-005/p142-006 | P2 | Race Life Emotion / I create my own destiny! | 图形位置说明不作为作者图中文字，移动至notes，保留全部标签。 |
| C9-13 · p143-002 | P1 | two simultaneous events were related | 原文只评价这个具体推理，不是断言主人公提出普遍且必然的规律。 |
| C9-IND-07 · p143-004 | P1 | implied by a greater variety of accepted truths / disconfirmed by fewer accepted beliefs | 恢复推导关系、已接受信念与比较维度，不替换为已证实事实或一般冲突。 |
| C9-IND-08 · p143-005 | P1 | A caused B, not B caused A, or C caused both A and B. Or something else entirely | 这里在论证实际因果方向时对比其他可能方向，原译不能排除会改变本句逻辑要求。 |
| C9-IND-09 · p143-006 | P2 | diseases ... resistant to treatment | 抵抗治疗不限于药物耐药性。 |
| C9-IND-10 · p145-002 | P2 | can provide a clear and convincing answer | 材料作者声称可以提供明确答案，不能用译者的似乎弱化这一论证。 |
| C9-IND-11 · p145-003 | P2 | germs and bacteria / less likely to sanitize | germs语义不能扩大为所有微生物；less likely是行为概率，不必然是主观意愿。 |
| C9-IND-12 · p146-002 | P1 | those who did not volunteer / become eligible | 未主动参加不等于不愿参加；原书示例讨论资格而非实际获得医保，保留其历史语境。 |
| C9-IND-13 · p146-004 | P2 | many alternative plausible explanations | plausible不是同样合理；不强行消除原书自身突兀类比。 |

- 新草稿 SHA-256 `a6c883e604c09b345143b5b76500dfe53e03175c45c5d116ba931b143122db20`；英文来源及稳定ID不变。尚无独立审校者身份/隔离证据，G2–G5未放行。
