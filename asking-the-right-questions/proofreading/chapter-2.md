# 第 12 版《学会提问》第 2 章｜三遍译者自检记录

**结论：PDF 31–39 页、54/54 英中块完成三遍译者自检；独立审校尚未执行，G2 不放行。**

## 原文、范围、文件校验
- 原 PDF：Pearson 2018 第 12 版，191 物理页，SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`；本次范围 PDF **31–39** 页／印刷 **16–24** 页。
- 英文 `sources/chapter-2.json` **54 块**，SHA-256 `49aeaf39e8d691d3d459f619e06ec012d44bd0dc098cb002baac00b46915add8`（本次未更改）。中文 `drafts/chapter-2.json` **54 块**，修订前 SHA-256 `cd960fdcfe751f2f89fcd3d1b41df749d13e61d4ffd87a111234d79aa14a544f`、修订后 SHA-256 `09efbd821330b1d18d1149e244716c953aef6d26371046738f72f19ab39fde28`。
- 结构核对：54 个 ID 一一对应、重复 0、缺失 0、无来源中文 0；不因此宣称语义独审通过。

## 三遍实际自检
1. **第一遍（54/54）**：打开真实 PDF 第 31–39 页，逐块核对学习目标、描述性／规范性问题、结论定义、找结论的五条线索、三篇练习及原书现有的两篇示范回答。发现 Paxil 药物品牌、无来源因果连接词、`would` 与 `could` 的程度区分问题。
2. **第二遍（54/54）**：不看英文中文连读，检查论证定义、语气、叙述者第一人称示范、三篇练习的结构和中文指代。确保示例所声称的医学与社会结论不被当作本项目事实证明。
3. **第三遍（54/54）**：修订后回核 PDF，检查全部 54 块的段落与英中对应，特别核实第 37–39 页社交媒体论证中条件语气差异。第 32、36 页问号带装饰标记，正式排版前再复核。

## 关键修订
| ID | 级别 | 英文依据 | 原译问题 | 结果 |
| --- | --- | --- | --- | --- |
| `p32-005` | P2 | `Is Paxil an effective way to treat depression?` | 将品牌名直接置换成通用药物名称。 | 保留原书专名“Paxil 能有效治疗抑郁症吗？” |
| `p34-007` | P2 | `Genetically modified foods should not be legal. We have no way of knowing...` | 原文两个陈述句，译文增添“因为”。 | 移除未明说的因果连接，供读者自己判断理由与结论。 |
| `p39-002` | **P1** | `If parents were to restrict... they would avoid...` | “有可能得到避免”削弱了作者较确定的条件推论。 | 改成“如果……就能避免这些问题”。 |

## 待独立审校及发布事项
- PDF **38 页 p38-002** 的示范回答出现 `Few parents who homeschool their child are capable of doing so`，但 PDF 36–37 页的练习原文未直接说出这句话。记录为来源一致性疑点，不擅改。
- 其他 OPEN 事项见 `issues/chapter-2.md`，包含练习第三篇没有原书示范回答、版式问号和例题来源。
- **独立审校未执行**；没有另一位审校者完整对照 54 块及复核 P1/P2，不能升级 `translations/`、生成正式 HTML 或将 G2 标为通过。

## 2026-12-12 · 第31页源文对照修订（尚非独立审校）

- 对照实际第12版PDF第31页的手机论证示例和来源块 `p31-005`。
- `p31-005`（P1）：`try to reduce accidents` 指尝试减少事故，旧译未体现尝试性，改为“试图减少”；`law against the use of a cell phone` 应为驾车使用手机禁令，旧译缩窄为仅禁止发短信；`growing population of cell phones` 修改为“手机日益普及”，避免无依据地只计手机使用者。
- 修改后草稿SHA-256：`6233649c633aa58c9bcb2475d4d025965f40ccb1919bb048d1d2498d130ed4d0`。仅为已定位局部修订，不代表全章独立审校或审校问题闭环；G2未通过。


## 2026-12-12 · 第2章全单元原件复核

- 固定受审提交 `a73a1de5ff7055f2022982bbd8bfc16d7e60cc3f`；实际原件重新计算SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`，191页。本轮查看PDF31–39全部9页渲染和实际提取文本。源/旧稿SHA-256 `49aeaf39e8d691d3d459f619e06ec012d44bd0dc098cb002baac00b46915add8` / `6233649c633aa58c9bcb2475d4d025965f40ccb1919bb048d1d2498d130ed4d0` 均匹配manifest。
- 实际阅读全部54个英文块及中文块，含标题、版式块、两类问题、定义框、5条线索、10个结论提示词、3篇练习及2篇示范回答。按PDF默认提取顺序规范化英数字符后，SHA完全一致8/9页，计数一致9/9页；不同页 31 仍需对提取顺序作进一步核验，不能将统计当语义验收。
- 历史4项逐一补充复核证据；原书示范回答的异常引用、装饰问号及练习答案边界保持真实记录，未擅改作者观点。新增8项（P1 2、P2 6），实际修订9个中文块，其余45块保留。仅依据原文纠错，未重译。

| ID／来源块 | 等级 | 原文依据 | 修订原因 |
|---|---|---|---|
| C2-IND-01 · p32-002 | P1 | Fail to identify ... and you will be reacting to a distorted version | 原书将未识别结论的后果表述为确定的，不是可能；移除无根据的施事归因。 |
| C2-IND-02 · p32-006 | P2 | answers attempting to describe the way the world was, is, or is going to be | 描述性问题的答案是尝试描述事实，不保证已经准确揭示事实。 |
| C2-IND-03 · p32-005/p32-006/p32-009 | P2 | boldfaced words ... Does / What / Is; Should / What ought / Must | 原书用六个加粗疑问标记区分描述性与规范性问题。恢复对应中文强调，并在独立译注数据中记录英文句首词与中文语序不同，避免读者误以为可机械套用汉语句首。 |
| C2-IND-04 · p35-005 | P2 | suggests that | 结论提示词的 suggest 表示暗示或提示，不等于 shows/proves 的更强证据语气。 |
| C2-IND-05 · p36-003 | P2 | Knowing probable biases of the source | bias 指潜在偏见而非一般倾向；恢复作者要求警惕信息来源的含义。 |
| C2-IND-06 · p37-004 | P2 | the violent conditioning from these games | 原书指游戏通过奖励产生的条件作用，而不是已经形成的现实暴力倾向。 |
| C2-IND-07 · p38-002 | P2 | society needs to know | 示范回答中的原文引用与练习一致，不能将需要了解改为必须确认。 |
| C2-IND-08 · p39-002 | P1 | This conclusion doesn’t seem to fit the evidence | 作者评价的是候选结论与证据是否匹配，并保留试探性；旧译变成确定地判断回答不通，丢失关键教学对象和语气。 |

- 新稿实际SHA-256 `fed5165ad5f8f1843b1118953edb2432fdb12095da8ebaff75de7b44dabf1726`。英文文件、54个ID及顺序不变。独立审校者身份／代理隔离未证实，故保留draft及所有独审门禁，未生成正式网页。
