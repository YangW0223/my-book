# 第 3 章独立审校待核清单

> **2026-12-12 独审结果**　独立代理 `logic` 完成 65 块对校及修订后复验。新增 8 项已修复，文本通过。另待验收 C3-02、C3-03。保留草稿，未晋级或发布。[本轮逐项证据](../proofreading/chapter-3.md)。以下 OPEN 为历史状态。

> 第 12 版 PDF 40–51 页；译者三遍自检完成，以下为仍待独立确认的事项。

| ID | 来源位置 | 风险 | 状态 |
| --- | --- | --- | --- |
| C3-01 | p41-002（PDF 41 页） | “warrants”在本书第 3 章意为理由与证据构成的**支持依据**。独审须确认译名与全书术语表一致，不得误解为仅法律保证。 | OPEN |
| C3-02 | p42-002/p42-003（PDF 42 页） | “The Components of a Strong Argument”是加油泵→汽车→箭头的隐喻图，图内标签已经翻译，但还未实际复刻图形。 | OPEN |
| C3-03 | p45-003/p45-004（PDF 45 页） | “Managed Reasoning”漫画对白和图题要求与作者对“先有结论，后挑理由”的论证一致；图形未复现。 | OPEN |
| C3-04 | p43-007/p43-008（PDF 43 页） | 胚胎筛查、出生缺陷与自闭症是原书讨论的示例论证，severely changed 不能随意改为严重下降；独审需复核修订。 | OPEN |
| C3-05 | p49-003…p51-002（PDF 49–51 页） | 三篇 Practice Passages 仅对前两篇提供 Sample Responses，须保留分级结构，不能自拟第三篇作者答案。 | OPEN |

**独立审校未执行；本文件不是已通过的校验报告。**


## 2026-12-12 · 原件复核补证与新增修订

基准提交 `63deaecd27d52b81d2db6eb845b93436d160d159`，PDF40–51页，65/65块。

| 历史编号 | 本轮实际复核结果 |
|---|---|
| C3-01 | 原书明确warrants包含理由和证据，现统一为支持性依据；待独审。 |
| C3-02 | 实际原图为加油泵与汽车及箭头，左为给结论提供燃料的理由和证据，右为清晰简明结论，文本正确；原图复现待G3。 |
| C3-03 | 漫画气泡先有结论再找理由，图题已正确，正文一处残留旧译名及图像元数据已统一；图形未复现。 |
| C3-04 | severely changed确实没有下降方向，保留示例中的判断，未外部核实医疗事实；新增C3-IND-04、06另行修订。 |
| C3-05 | 原书三篇练习、仅两篇示范回答；核对支持性理由及下级理由的缩进层级，不补第三篇答案。 |

### 新增已修订缺陷

| ID／来源块 | 等级 | 英文依据 | 修订原因 |
|---|---|---|---|
| C3-IND-01 · p40-006 | P2 | We would have no basis for deciding whether to agree with the statements | 原译将两句压缩为追问，遗漏没有依据决定是否同意的明确判断。 |
| C3-IND-02 · p41-002 | P2 | support or justify conclusions | justify 是给出合理依据，不一定是证明；维持本章理由和证据层次区分。 |
| C3-IND-03 · p41-002 | P2 | warrants ... both the reasons and the evidence | 与术语表统一为支持性依据，并保留原书明示的两部分定义。 |
| C3-IND-04 · p43-003 | P1 | Many indicated that they believed that students ... | 恢复调查中教授的信念归属，避免把受访者意见转述成关于学生的确定事实。 |
| C3-IND-05 · p43-003/p43-007 | P2 | The indicator word ... italicized; Therefore; should | 原书明确用斜体指示线索，草稿未保留强调；恢复两处结论提示词的视觉功能。 |
| C3-IND-06 · p43-008 | P1 | decide to terminate a potential life | decide to do 指决定去做，原译误为决定是否去做，改变原论证的行为范围。 |
| C3-IND-07 · p44-005 | P1 | because the evidence is | 原书44页两栏共6条理由提示语；此项在右栏同一行，不能拆为because与the evidence is两项。 |
| C3-IND-08 · p45-002 | P2 | managed reasoning | 正文定义已修正，但后续律师例子仍用受控推理，统一术语。 |
| C3-IND-09 · p47-002/p47-002 | P2 | which levels players should be allowed to be resurrected in | 争议问题是允许复活的等级范围，不是玩家应实际在哪些等级复活。 |
| C3-IND-10 · p48-002 | P1 | the reasons we can find are weak or in obscure blogs ... develop a different conclusion | 原句为薄弱或出自不知名博客的析取条件，原译误为同时满足；并弱化应重新形成结论的要求。 |
| C3-IND-11 · p49-005 | P2 | most parents are working during the afternoons | most parents 不是许多家庭，且工作主体为家长。 |

以上11项仍为fixed_pending_review，历史5项未关闭；新草稿SHA-256 `1a5666ca3a5cf34c34adbc73bfdd419cad82c788bbbc658ca9257fc674bda76e`。
