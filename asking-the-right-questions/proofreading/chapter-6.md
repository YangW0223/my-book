# 第12版《学会提问》第6章｜三遍译者自检记录

**范围：PDF 86–102页（印刷71–87页），116/116个来源块。译者三遍自检完成；独立审校未执行，G2未放行。**

## 版本、内容与实际SHA
- 第12版 Pearson 2018 原PDF整件 SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- 英文 `sources/chapter-6.json` 116块，SHA-256 `93583c993736c22103cf6b7bb7f659326b4153dcd2f38792df27c32c4ea4589a`，本轮未修改。
- 中文 `drafts/chapter-6.json` 116块，修订前SHA-256 `be26bbd1f53394266bf0e9ec027418e593115be9be341cdc0bac40d399e53a2f`、修订后SHA-256 `68cf6e7853bd057ed011a679972fdfc1cd16af40134459664c2595754220ea32`。全部ID有对应翻译，无缺漏、重复或凭空来源块。

## 三遍译者审查
1. **第一遍（116/116）**：对照原版 PDF 检查谬误辨识逻辑，包括人身攻击、叙事谬误、滑坡、追求完美、诉诸大众/权威/情感、稻草人、虚假两难、以命名代替解释、计划谬误、转移话题、预设结论。对照三篇练习及只有前两篇示范回答。
2. **第二遍（116/116）**：脱离英文阅读整章中文，检查例题语气、反讽、讲述者/被评价者与术语一致性。特别检查第97–98页“退学不可取，因为……”跨页例子：原稿把后页的解释提前译到前页，并在后页重复，现修正。
3. **第三遍（116/116）**：以修订后的译稿逐块回核第97–98页的跨页语义、95–96页计划谬误的定义衔接，以及第99–102页练习。原书对同性婚姻的歧视性反对论证只作谬误练习，译者的免责声明从中文正文移至 notes，不冒充作者原话。

## 修订摘要
| 来源块 | 等级 | 原文依据与问题 | 修订 |
| --- | --- | --- | --- |
| `p97-011` | **P1** | 原文页尾仅到 `to argue that dropping out of school is`，但旧译已提前完整解释后页的论证。 | 译文止于“退学不可取，因为退学——”，对应第97页范围。 |
| `p98-002` | **P1** | 原文第98页承接 `undesirable because it is bad` 后进一步解释 `begs the question`。 | 将完整解释归还本页，避免在相邻块重复。 |
| `p100-002` | P2 | 原书关于同性婚姻的不当论证属于练习材料；旧稿追加“不是作者或译者认可”的译者评论。 | 保留原材料原话，将元说明移入 draft.notes，不作为作者正文。 |

## 独审与正式发布
- **待独审**：第95–96页的定义跨页、原第87页“谬误与草率假设”关系、全部逻辑谬误的定义，原第100–102页歧视性言论作为反面练习的语气、是否遗漏图形和示范回答。
- 与独审无关的源文历史陈述仍以原作者文本为准，不能因当代法律/社会常识改变而擅自修订。
- **独立审校未执行**，仍留 drafts，不进入 translations，不建立正式HTML。

## 2026-12-12 · 第97与99–100页定向修订（非独立审校）

- 本轮实际对照原PDF第97页母女对话 `p97-007`，及第99–100页练习1跨页句 `p99-007/p100-002`；并核对各块所属英文和中文相邻关系，非116块独立复核。
- `p97-007`（P1）：`Why did you lie to me about where you were going with your boyfriend?` 是质问去向信息为什么撒谎，旧译“说要和男朋友去别的地方”加入了原文没有的“别的地方”，现改为“你为什么要在和男朋友去哪里的事情上骗我？”。
- `p99-007/p100-002`（P1位置）：英文第99页仅到 `passing laws`，第100页续为 `that allow gay marriage`，旧中文把“允许同性婚姻”提前译入第99页；现按源文跨页归属调整，无删改该反面练习论证。
- 修改后草稿SHA-256：`e4fc7d7ff0b8afcf9b6fa5dc8cdecd59a67d86767a11edd1a3e745841b02ac16`。相关观点属于供谬误分析的练习，不代表确认其真实性或赞同；后续需独立审校检验。


## 2026-12-12 · 第6章全单元原件复核

- 固定受审提交 `90e9a0fd2fd0c71fd7bbf9246bb56f6953939aa3`，实际原件SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`，191页。本轮查看实际PDF86–102页17页渲染及提取文字。受审源/旧稿SHA-256 `93583c993736c22103cf6b7bb7f659326b4153dcd2f38792df27c32c4ea4589a` / `e4fc7d7ff0b8afcf9b6fa5dc8cdecd59a67d86767a11edd1a3e745841b02ac16` 与manifest一致。
- 逐块阅读116/116英中块，核对各类谬误定义、例题、直接引语、三篇练习、两篇示范回答。按实际PDF默认提取顺序规范化英数字符，SHA一致15/17页，计数一致16/17页；不匹配页86、99，计数/哈希不替代语义及实际版面核验。
- 历史8项补证，新增18项缺陷（P1 9、P2 9），修改17个译文块，其余99块保持。原书反面论证非译者立场，不擅自改写。第99页总结框标题及14条文字已回核；补登视觉元数据及C6-VIS-01，图形/灰底布局待G3。

| ID／来源块 | 等级 | 英文依据 | 修订原因 |
|---|---|---|---|
| C6-IND-01 · p87-004 | P2 | so that you will not fall for such tricks | 补回本章训练的明确目的。 |
| C6-IND-02 · p89-003 | P1 | whether the driver was fleeing an armed robbery | 反面案例有意留下事实空白；避免自行断言司机实施过抢劫，保留逃离事件的开放表述。 |
| C6-IND-03 · p89-003 | P1 | a narrative offering a possible explanation ... that narrative is the explanation | 恢复叙事谬误将一种可能解释误当成真实解释的核心区别。 |
| C6-IND-04 · p89-006 | P2 | prevent it from deciding next year that candy is detrimental to public health | 保留原句明确说出的推理步骤；不得在例证中补写原句未直接断言的禁令。 |
| C6-IND-05 · p91-006 | P2 | California Association for the Treatment of AIDS Victims | 保留原书明确列出的机构名称及英文，便于核查历史材料，不将名称泛化。 |
| C6-IND-06 · p91-008 | P1 | a recent survey shows a consensus approving marijuana as a medical treatment | 恢复民调被用来推断共识这一关键论证，不能只说公众赞同。 |
| C6-IND-07 · p91-010 | P1 | An attempt to justify a claim by appealing to sentiments | 原定义是试图诉诸共同情感或态度为主张辩护，不是这种手法真的能证明主张。 |
| C6-IND-08 · p92-006 | P1 | whether the state with all its power should be given the tools and techniques | 原例问是否应赋予拥有国家权力的一方相关工具，译稿错写成国家主动运用权力取得工具。 |
| C6-IND-09 · p94-002 | P2 | the error is referred to as an either-or or false dilemma fallacy | 恢复在过度简化条件满足时的分类，不额外加入可能。 |
| C6-IND-10 · p95-006 | P1 | our past behavior is not a very good predictor | 不太好的预测依据不等于完全没有预测价值。 |
| C6-IND-11 · p95-006 | P2 | The planning fallacy is a special case / of wishful thinking | 删除跨页衔接中重复的特殊形式，保留原定义。 |
| C6-IND-12 · p97-011/p98-002 | P1 | to argue that dropping out of school is / undesirable because it is bad | 将仍提前进入97页的谓语和理由归还98页，并修复跨页引号，确保对应英文块。 |
| C6-IND-13 · p99-003 | P2 | Appeals to emotions | 与本章已定义的诉诸情感名称保持一致。 |
| C6-IND-14 · p99-007/p100-002 | P2 | passing laws / that allow gay marriage | 一段反面练习材料的跨页引号不应在未完句中关闭再开启，保留单一引用边界。 |
| C6-IND-15 · p100-002 | P1 | it’s only a matter of time ... such as polygamy | 原反例声称只是时间问题而非很快；polygamy为多配偶婚姻，不限于一夫多妻。保留例题立场而不赞同其推断。 |
| C6-IND-16 · p100-006 | P2 | relatives who have worked for the CIA / exactly | 恢复曾任职及说话者确信的语气，作为待辨认的人身攻击例句。 |
| C6-IND-17 · p101-003 | P1 | Legalization of gay marriage does not automatically carry with it | 原文分析实际合法化的逻辑后果，不是个人同意该政策的行为。 |
| C6-IND-18 · p102-002 | P2 | there would still be assaults and safety issues | 恢复练习中明确提出的假设后果，不能改成只有可能发生。 |

- 新源SHA-256 `f568ff153c3a3ab5c999355174c517d0a83dcbd8851f4e9c2d7e9e2feec02047`（仅新增实际视觉元数据，英文块不变）；新草稿SHA-256 `09579444e71e3aeb4e5d1967d55d0bdc9dfbd80e3d3b5095d52c019533ef8d31`，manifest已同步。修订须独立确认，G2–G5未放行。
