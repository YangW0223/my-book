# 第12版｜逐篇独立审校执行清单

当前17/17单元有三遍自检稿、0/17独审通过、0/17发布。按原书顺序执行，不提前勾选。

- [x] 将15份问题日志的131个编号分类并保留历史证据（[问题分类台账](../issues/triage.md)）。
- [x] 使用实际私人PDF重新确认版本和SHA-256（书前信息复核报告已记录）。
- [ ] 核实独审者未参与初译或实际隔离方式；不能证明独立性时仅记录实际复核范围，不放行G2。

## 逐篇审校顺序

- [ ] [front-matter](./front-matter.md) — 首项：PDF1–5页、33个来源块及FM-IND-01。登记1项。
- [ ] [table-of-contents](./table-of-contents.md) — 目录层级、印刷页码。无历史编号不代表无问题。
- [ ] [preface](./preface.md) — 版本修订说明及致谢。无历史编号不代表无问题。
- [ ] [chapter-1](./chapter-1.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记7项。
- [ ] [chapter-2](./chapter-2.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记4项。
- [ ] [chapter-3](./chapter-3.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记5项。
- [ ] [chapter-4](./chapter-4.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记7项。
- [ ] [chapter-5](./chapter-5.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记9项。
- [ ] [chapter-6](./chapter-6.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记8项。
- [ ] [chapter-7](./chapter-7.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记7项。
- [ ] [chapter-8](./chapter-8.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记13项。 页级块须细化自然段或词条并核对实际覆盖。
- [ ] [chapter-9](./chapter-9.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记14项。
- [ ] [chapter-10](./chapter-10.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记13项。
- [ ] [chapter-11](./chapter-11.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记12项。 页级块须细化自然段或词条并核对实际覆盖。
- [ ] [chapter-12](./chapter-12.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记10项。
- [ ] [chapter-13](./chapter-13.md) — 全章逐块对照原PDF、中文稿、图表、练习、引用及作者立场。登记13项。 页级块须细化自然段或词条并核对实际覆盖。
- [ ] [index](./index.md) — 双栏词条、页码及交叉引用。登记8项。 页级块须细化自然段或词条并核对实际覆盖。

## 常规验收事项（不是已确认的翻译缺陷）

| 篇章 | 验收编号（原记录含页码及核查动作） |
|---|---|
| [chapter-1](../issues/chapter-1.md) | C1-06、C1-07 |
| [chapter-2](../issues/chapter-2.md) | C2-02、C2-03、C2-04 |
| [chapter-3](../issues/chapter-3.md) | C3-05 |
| [chapter-4](../issues/chapter-4.md) | C4-06 |
| [chapter-5](../issues/chapter-5.md) | C5-07 |
| [chapter-6](../issues/chapter-6.md) | C6-01、C6-02、C6-03、C6-06 |
| [chapter-7](../issues/chapter-7.md) | C7-01、C7-04、C7-05、C7-06 |
| [chapter-8](../issues/chapter-8.md) | C8-03、C8-07、C8-09、C8-10 |
| [chapter-9](../issues/chapter-9.md) | C9-03、C9-05、C9-09、C9-11 |
| [chapter-10](../issues/chapter-10.md) | C10-03、C10-05、C10-08、C10-09、C10-10 |
| [chapter-11](../issues/chapter-11.md) | C11-01、C11-02、C11-04、C11-05、C11-09、C11-10、C11-11 |
| [chapter-12](../issues/chapter-12.md) | C12-05、C12-08、C12-09 |
| [chapter-13](../issues/chapter-13.md) | C13-05、C13-06、C13-09、C13-12 |
| [index](../issues/index.md) | INDEX-01、INDEX-02、INDEX-05、INDEX-07 |

这些编号随相应篇章TODO执行，不重复统计为翻译错误。图表任务见分类台账。

## 每篇执行与交付

1. 锁定PDF版本、物理页码、源／译稿实际SHA-256，记录受审提交与独立性。
2. 逐块对照实际PDF自然段、源块、中文译文，完整通读；回查历史编号并发现新问题，重点核对限定、逻辑、图表、例题、引用、索引。
3. 记录覆盖与等级；译者修订后由独审者确认最终稿，P0/P1闭环、P2处理及全篇通过证据齐全才允许G2放行。
4. 同步逐篇TODO、proofreading、triage.json与manifest计数，一篇一提交，回读远端后再推进下一篇。未经许可不提交完整英文或中文正文、不公开发布。


- 2026-12-12：审校准备分支已重新打开实际PDF、重新计算原件及源译稿SHA-256，逐块核对书前信息33/33；FM-IND-01当前修订已实际核实。详见[复核记录](../proofreading/front-matter.md)。独立审校者身份/隔离方式尚不可证，不勾选独审或G2，下一正式任务仍为书前信息独审签署。
