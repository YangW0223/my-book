# 《学会提问》第12版｜定向精修后全书结构与SHA核验（2026-12-12）

> **结论**：对照本轮精修后的GitHub `main` 提交 `82b882f5a9f6aa71b46baa1e2dae425ce034384b`，已验证17/17单元的34份英文来源／中文草稿JSON的SHA-256均与`content-manifest.json`一致；1010/1010已登记英中块ID一一对应，没有空译文、缺失、重复或无来源中文块。所有17单元仍为`draft`、独立审校`not_started`，无正式发布。

本报告是**当前仓库文件、来源版本和ID结构的校验**，不是PDF逐自然段完整性证明、逐句语义校对、独立审校或网页发布验收。

## 输入及核验范围

- 源版本：M. Neil Browne / Stuart M. Keeley，*Asking the Right Questions: A Guide to Critical Thinking*，Twelfth Edition（Pearson，2018），191页。
- PDF SHA-256：`0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。
- 对17个单元逐一读取`sources/<id>.json`、`drafts/<id>.json`，以原始UTF-8文件计算SHA-256，与manifest的`sourceSha256`、`draftSha256`作精确比较。
- 检查来源块`blocks[].id`无重复、译文对象`translations`与来源ID集合相等、每个译文非空；检查源/译文件的`originalSha256`等于登记PDF哈希。
- 读取每个草稿的`status`、`independentReview`与manifest登记状态，排除“已有草稿被错误标记已审校/已发布”。
- 本轮校验按6+6+5单元三次分组执行：分别403、477、130个来源块，总计1010；34份文件全部校验成功。

## 核验结果

| 项目 | 当前结果 | 适用边界 |
| --- | --- | --- |
| 跟踪单元数 | 17/17，13章正文及4项书前/书后内容 | 不等于17个正式HTML页面 |
| 中英JSON的SHA-256 | 34/34符合manifest | 只表明GitHub文件与登记哈希一致 |
| 已登记英文来源与中文块 | 1010/1010一一匹配 | 无法排除来源PDF抽取本身的遗漏或词义错误 |
| 重复、缺失、额外或空白译文 | 0 | 块内跨页拼接、图中位置仍待人工验收 |
| 原件PDF版本哈希 | 17/17单元一致 | 不等于已检查原PDF的每一行 |
| 正式发布／独立审校 | 0/17／0/17 | 此次精修仍属于译者定向修订 |

## 问题登记与下一阶段

- 对14个`issues/<id>.md`按独立编号`C1-01`、…、`INDEX-01`去重，得到**130个OPEN编号**，并据此同步manifest的`openIssueCount`；这不等于130项已确认存在的译文错误，包含原书疑点、图文发布风险与待审检查项。
- 第8、11、13章以及Index仍以页级块为主，需要按自然段及图表关系进一步核对；索引保留原版`Final Word`（单数）与`Testimonials—Omitted information, 194`原书疑点，未凭猜测修改。
- 独立审校必须使用不同于初译/本轮精修的审校者或隔离代理重新逐块英中对照，记录英文依据、问题等级、P0/P1闭环和最终文件SHA，明确放行后才可晋级`translations/`和生成正式HTML。
- 没有运行网站构建、网页可访问性及发布验证；没有擅自声称审校通过。本次也未获得完整英文原件的公开传播许可。

## 关联文件

- 最新当前状态：[全书任务](../todo/README.md)、[翻译计划](../translation-plan.md)、[草稿目录](../drafts/README.md)、[待审问题](../issues/README.md)、[草稿映射](../content-manifest.json)。
- 先前的完整性快照保留在[full-draft-coverage-2026-12-12.md](./full-draft-coverage-2026-12-12.md)。
