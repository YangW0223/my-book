# 第12版《学会提问》第13章｜三遍译者自检

**PDF178–187页10/10页级源译块三遍译者文本自检完成；不同审校者独立审校未开始，G2未放行。**

## 版本及来源校验

- 原件2018 Pearson Twelfth Edition，PDF191页，SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`（本轮重开并核验）。
- 英文 `sources/chapter-13.json` 10块：SHA-256 `2efd03da7f87dae713af5ea1c868d2020c18d9b38c2b0581c4ab0903bf2de395`；本轮未修改。
- 中文 `drafts/chapter-13.json` 10块：修订前SHA-256 `e32dd84eaa88994b8c2ff70fa1f9f82ed0f2a080880543b70f24a980682e845c`、修订后SHA-256 `060710a2bf33808e43c7df0c09b6ec4701493e2ff8971157d697d99148503a3c`。
- 译文ID与源文ID10/10一致，遗漏0、重复0、无来源译文0。Final Words属于本章p185—187页，没有另开结语或第14章。

## 三遍自检范围

1. **英文—中文语义逐块对照**：178–187页10/10块；检查批判性问题造成的社会不适、System1/2、六项刻板印象、光环效应与信念固着、可得性启发式、答非所问、自我中心、愿望式思考、魔法式思考、Final Words。
2. **中文连续通读**：10个草稿块连续回读，修复178/179、180/181、186/187页跨页重复破折号，消除正文混入的译者说明。
3. **修订稿回核**：对修订源句及相邻段落重新核对；重点复查三组跨页句、历史统计的原作措辞、《辛普森一家》角色和两张总结图中文字。
4. **图形可视检查**：十页PDF版面已逐页检查；第186页中央警示与周围10类障碍、第187页人物中心与四个方向的要点已放大核查。草稿文字映射已确认；**图形复现及自然段细粒度英文映射尚未完成**。

## 实质修订与来源依据

| 原文位置 | 严重程度 | 英文依据与问题 | 本次改动 |
| --- | --- | --- | --- |
| p178-001 / p179-001 | P2 | `not everyone is comfortable / having his arguments questioned` 是一个跨页句。 | 删除双破折号，把整个问题完整表达，不改变并非人人都不适的限定。 |
| p179-001 | P2 | `train our System 2 to not rely on System 1`。 | 删除初译额外加入的“不加思索地”，忠实保留“不依赖系统一”。 |
| p180-001 / p181-001 | P2 | `over-exaggerated the / goodness of the celebrity`跨页句。 | 消除双破折号，恢复完整句。 |
| p182-001 | P2 | 历史疟疾与暴力统计是原文作者自己的陈述，没有`按原书所引数字`自我评论。 | 删除正文元说明，移至draft.notes；不将历史数字默认为最新研究。 |
| p185-001 | P2 | `Marge`是《辛普森一家》母亲，和女儿`Maggie`不同。 | 角色名称改为“玛琦（Marge）”，保留英文可追溯性；可参看[角色中英文对照](https://www.wikidata.org/wiki/Q7828)。 |
| p186-001 / p187-001 | P2 | 186页总结图10项，187页示意图4项。原文没有关于`原PDF草稿`的注释。 | 删除正文两段译者备注，移至draft.notes；保留全部图中文字和图题。 |
| p186-001 / p187-001 | P2 | `listener and speaker, the reader and / the writer`为跨页句，中间插入整幅图。 | 将问句在186页译完，187页移去多余破折号，不重复。 |

## 未解决、独审及正式放行

- `issues/chapter-13.md` C13-01—C13-12仍OPEN，尤其涉及统计历史核验、人物/作品引语及两幅原书径向图的正式复现；不同审校者尚未逐块独立签署。
- 译者自检≠独立审校。**不晋级`translations/`、不生成正式HTML、不改变书架preparing状态；不把源译ID一致冒充出版级验证。**

## 2026-12-12 · 最后章节图形文字及中文表达定向精修（非独立审校）

- 局部英文对照PDF179页 `p179-001`、186–187页 `p186-001/p187-001`，未针对全10页独立审校。
- **P2**：`use our critical thinking diplomatically` 意为有分寸、得体地运用批判性思维；旧译“以讲究方式和分寸的态度”搭配生硬，改为“以得体而审慎的方式”。
- **P2**：`respect for good reasoning` 改作“尊重合理的推理”，保持客观评价的表达。
- **P2图文边界**：两幅总结图中多余的“（图示）”“中心警示：”“围绕中心的十种障碍：”“图中四个要点：”为译者版面说明，已移出译文。仍完整保留中央警示、原书10项障碍和4项能力名称。图形空间位置、箭头、对照关系详见issues/C13-10、C13-11，必须在正式可访问页面上复核。
- 草稿SHA-256：`55e7d6cf9b89911d987acf88fa02a4175fbceae3cc852a4b1b844b2468a2ab04`，不宣称独立审校通过或图形正式复刻。


## 2026-12-12 · 第13章全单元原件复核与段落覆盖

- 固定基准 `9dd9a024e9b27752858200725bd63ba7ed1b3663`；沿用已实际验明的第12版191页PDF（SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`），查看178–187页全部10页图像并通读10/10页级英中块。源/旧稿SHA-256 `2efd03da7f87dae713af5ea1c868d2020c18d9b38c2b0581c4ab0903bf2de395` / `55e7d6cf9b89911d987acf88fa02a4175fbceae3cc852a4b1b844b2468a2ab04` 与manifest一致。
- 增加101个正文辅助锚点及15个图示标签记录，见[覆盖与图形关系记录](./chapter-13-coverage.json)。正文锚点验证存在且顺序匹配；图186/187按视觉位置分别核对，抽取文本只验证词汇存在，因为跨栏抽取不保证标签连续。原10个ID不变，不宣称逐句自动完整性证明。三个跨页句合并归属另记。Final Words保留在第13章。
- 历史13项补证，修订8项（P1 6、P2 2；新增5、续修3），改动8个中文块。历史统计仅核对原书措辞，未做外部事实认证。两幅总结图的正式复现仍待执行。

| ID／来源块 | 等级 | 英文依据 | 修订原因 |
|---|---|---|---|
| C13-IND-01 · p179-001 | P2 | He may not be accustomed ... or why | 原文并列两种不习惯的行为，没有比较程度。 |
| C13-03 · p181-001 | P1 | probably including even her thinking | 恢复光环效应例证中的probably，不将推测绝对化。 |
| C13-04 · p181-001 | P1 | see only that evidence that confirms what we already believe as being good evidence | 确认偏误是偏好印证既有信念的证据，不等同于证据已经证明信念为真。 |
| C13-IND-02 · p182-001 | P1 | a factor of several thousand percent | 百分比与百分点不是同一单位；恢复原有反讽措辞，历史统计不视为当代认证。 |
| C13-IND-03 · p183-001 | P1 | would otherwise be dismissed immediately once we recognized | 恢复反事实与条件关系，原来会因来源不属于同一圈子而排斥，新的视角使其得到倾听。 |
| C13-IND-04 · p184-001 | P2 | cannot recall what it is like | 恢复知识的诅咒的原定义力度，不以翻译改写作者主张。 |
| C13-08 · p185-001 | P1 | rely on magic as a causal explanation ... or to attempt to control things that science cannot | 区分借助魔法解释科学未能解释的现象与尝试控制科学无法控制的事情。 |
| C13-IND-05 · p186-001/p187-001 | P1 | approaches beliefs with a willingness to agree, but uses a questioning attitude | 愿意赞同的开放态度与随后核实支持力度是两个步骤；正文及总结图统一。 |

- 新稿SHA-256 `67ee1d6188f4d4cdfed63b207ec6588d070aca744e8568a501fdadfde2506bbe`；英文原文和来源ID不变。独立审校者身份及隔离证据待确认，G2–G5未放行。
