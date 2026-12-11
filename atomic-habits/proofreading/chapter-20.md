# 《原子习惯》第 20 章审校记录

## 2026-12-11 复审

从 `main` 的 `9dd7375a70d9b813a08dd162a4db7e69c96abeda` 开始复审。本章状态为审校草稿。

### 审校覆盖

- 复审逐块核对 89 个来源块，含 76 个正文及附属内容块、10 条来源注释和 3 条脚注。已回查 EPUB 目录、阅读顺序、章内图文位置和原书集中尾注归属。
- 独立审校者对照原文后通读中文，并回查修订所依据的英文。合稿时复核关键改动与跨章术语，核对译文数据与阅读草稿的同步。
- 独立对照全部89个来源块（76个正文、图题图注、复盘问题、引文和小结块，10条集中尾注、3条原书脚注），通读中文并逐处回查。核对两幅图16的坐标、虚线和逐层改进关系，复算CBE示例并核对赛季数据和来源说明，逐项核对两组三项自查问题、三个身份认同例子、《道德经》10行引文和署名、章末总结。 对照第 11 章图 11，把图 16 上半图的 Habit Line 统一为“习惯线”，同步图内标签与替代文本。

### 关键修订

本轮修订 48 个译文块。

| 位置 | 原译或风险 | 修订 | 依据 |
| --- | --- | --- | --- |
| b1-019 | 记录他们的数据 | 摸清球员的底数 | Taking Their Number 指用历史数据估量球员的表现基准，亦保留专名以便追溯。 |
| b1-020 | 至少将自己的产出提高1% | 在一个赛季里，把自己的表现至少提高1% | output 结合 CBE 衡量球员表现，具体目标为赛季平均值，保留至少。 |
| b1-021 | 当队友防守的球员突破他时 | 对手突破队友的防守时，及时补防 | the player he’s guarding 指队友负责盯防的对手，交代补防时机。 |
| b1-033 | 我认识一些企业高管和投资者 | 我知道有些企业高管和投资者 | I know of 仅说明知道有这类例子，原文没有陈述私人交往。 |
| b1-042 | 怎样以正直的方式生活和工作 | 现在，我在生活和工作中是怎样做到表里如一的？ | with integrity 回指报告对照个人核心价值观与实际行为的目的。 |
| b1-044 | 适当收缩努力的范围 | 放缓脚步、回到基本功上 | dial my efforts back 指暂时降低投入强度，紧接着交代回到基本功。 |
| b1-050 | 让你的身份认同保持小而精简 | 少用标签定义自己 | keep your identity small 结合上下文，避免过多的角色或观念变成界定自我的标签，正文接着讲单一信念占比过重的风险。 |
| b1-059–062 | 人活着时／死后却僵硬而坚强；草木生长时／枯干而脆弱 | 人初生时／死后却变得僵直坚硬；草木初生时／干枯而易折 | are born 对应初生，stiff and hard 与 brittle 对应物理状态，保留英译诗行的生死并列。 |

### 验收与来源疑点

- HTML 的 89 个来源块与译文数据逐项匹配，133 个 ID 唯一，26 个页内链接均可定位。章首图片和内嵌图资源通过静态检查。
- 技术验收覆盖本地静态结构。浏览器渲染与交互未验证。
- 通过本轮草稿复审。原书的历史与研究叙述按作者语气呈现，个别另行核对的资料在对应译注交代。
- 原书对CBE计划首次实施季的来源存在差异，按原书保留注释3中作者对统计追踪与本书所述计划的区别。原书公式所写等号照录，既有译注说明0.879为近似值及879的计分表示。

### 受审来源与修订后文件 SHA-256

| 文件 | SHA-256 |
| --- | --- |
| 用户提供的英文 EPUB | `8b5ed5c8f8c8bbacb5261678b6106239fe2f2cef8a69f9b29f7298d8dc1a0c16` |
| `OEBPS/xhtml/32_20_The_Downside_of_Cr.xhtml` | `d4756c55e063fef09f29ab21aa826a13d4795a961c2e916871c06063d49995fd` |
| `OEBPS/xhtml/40_Notes.xhtml` | `ec4cf734cec35357c31a5597fd70723a84e000e8ce07f27affc0a6157bd18f77` |
| `OEBPS/xhtml/73_Footnote.xhtml` | `22a90d78935cc90b33fed2b923250ff77d565696abc65a64abf100679cf8427e` |
| `OEBPS/xhtml/74_Footnote.xhtml` | `305da56e8bcbeec1a17d8fb01a7b2170f4bddf905f6c1563fd723239b5c74ab5` |
| `OEBPS/xhtml/75_Footnote.xhtml` | `13465d5e1680f765bfe8caaf340f61f0e4c413f577a26be210e81914b7d91ca7` |
| `OEBPS/images/015_MasteryProcess-a.jpg` | `66a33802669bc79ef6558b23d31812b2c7476c716311e2e4ee96726d90315ccc` |
| `drafts/assets/chapter-20/figure-16-a.svg` | `694dc25d6c6035cf946c846682dc6e3af933f2aee01a5c34969efac447836521` |
| `OEBPS/images/015_MasteryProcess-b.jpg` | `cf2ab16dc771424c10c80dcc18992b6f001d922d4cdf0ecb26f6f862559d0f23` |
| `drafts/assets/chapter-20/figure-16-b.svg` | `f4ff952d95ab0df4a9d48a2decdb8c6535116e754e38ce3d09f0ca5becde2ab1` |
| `drafts/chapter-20-source-info.json` | `81ccf84347ba90519feb66fc0db0d0dc66cdc86ab963c7319c830511cc888adb` |
| `drafts/chapter-20-translations.json` | `4348de5e5cc7a08810e99cc1caa56c70ec52f18ab2fd01c49a6ad1425f5f9419` |
| `drafts/chapter-20.html` | `fb389ef391d937877bb414372a807602670984a21cd1e740f2b1ef936cd946bc` |

## 首轮审校记录（历史）

日期：2026-12-11。基线提交：`bbb4a60aab8fb1925c4230bd64d6321d7992024e`。本章仅提交审校草稿。

### 受审来源与最终文件 SHA-256

| 对象 | SHA-256 |
| --- | --- |
| 用户提供的 EPUB | `8b5ed5c8f8c8bbacb5261678b6106239fe2f2cef8a69f9b29f7298d8dc1a0c16` |
| OEBPS/xhtml/32_20_The_Downside_of_Cr.xhtml | `d4756c55e063fef09f29ab21aa826a13d4795a961c2e916871c06063d49995fd` |
| OEBPS/xhtml/40_Notes.xhtml | `ec4cf734cec35357c31a5597fd70723a84e000e8ce07f27affc0a6157bd18f77` |
| OEBPS/xhtml/73_Footnote.xhtml | `22a90d78935cc90b33fed2b923250ff77d565696abc65a64abf100679cf8427e` |
| OEBPS/xhtml/74_Footnote.xhtml | `305da56e8bcbeec1a17d8fb01a7b2170f4bddf905f6c1563fd723239b5c74ab5` |
| OEBPS/xhtml/75_Footnote.xhtml | `13465d5e1680f765bfe8caaf340f61f0e4c413f577a26be210e81914b7d91ca7` |
| OEBPS/images/015_MasteryProcess-a.jpg | `66a33802669bc79ef6558b23d31812b2c7476c716311e2e4ee96726d90315ccc` |
| OEBPS/images/015_MasteryProcess-b.jpg | `cf2ab16dc771424c10c80dcc18992b6f001d922d4cdf0ecb26f6f862559d0f23` |
| drafts/assets/chapter-20/figure-16-a.svg | `acb19c598d7c9a5cabcc443e95d4e5ef7bc8ae5c58b1ef68772325701cb95c84` |
| drafts/assets/chapter-20/figure-16-b.svg | `f4ff952d95ab0df4a9d48a2decdb8c6535116e754e38ce3d09f0ca5becde2ab1` |
| drafts/chapter-20-source-info.json | `c0f0ec39167efca176f98f1bcf1d749a26db3762273953aebd156799f8666fdf` |
| drafts/chapter-20-translations.json | `9b199801d03d4a6cbc949448e8d18b2189ae348b6bcb7b60b22ea71da7a440eb` |
| drafts/chapter-20.html | `a402b69de93e99dd880f8e17e5db103c57f22eb5e81f9e897f78cadc6453fc7c` |

### 原文对照与中文通读

- 全章76个正文、图题、图注、列表、引文及小结来源块，集中 Notes 260—269（零起始 body-child 索引），正文锚点234—243，3条原书脚注。两组各3个复盘问题、3个身份认同示例、10 行《道德经》引文及 1 行署名、4项小结均保留。
- b1-003—015：保留信息组块、自动化、反馈敏感性、表现轻微下降、习惯为必要而非充分条件、刻意练习与精通的论证。区分技能内化、自动化程度与表现水平；保留原文强调“下降”和“确实”。
- b1-017—029：核对1985—1986赛季、29胜5负、1986年夏天及10月、八个月后、1%、138次三双等原书数据。明确虚构比赛算例，复核11＋8＋12＋2＋1＝34，34－5＝29，29/33≈0.879，保留书中879分数表示。n-003保留作者关于1984—1985与1986—1987赛季的来源差异，不将作者研究转述成译者独立核验。
- b1-030—046：保持反思与复盘的作用、频率、原文举例和年度复盘/正直报告的两个独立问题列表；保留两份报告每年数小时的时间表述。b1-047—071：统一“身份认同”，区别具体社会角色与可持续的自我认同；“keep your identity small”另作译注说明。《道德经》引文依书载英译回译，保留全部诗行及署名，注明非古籍逐字引文。
- 两幅图16原图已目视核对：第一幅有自动化程度、重复次数、习惯形成线三个标签；第二幅有技能水平、重复次数两个标签及三段连续递升曲线和三条虚线。SVG根据原图相对关系重绘，不添加数值或科学拟合。图题不是正文章节标题。两份SVG源文件与内嵌图一致（独立文件多末尾换行）。装饰图沿用仓库既有资源。
- 统一术语：习惯、刻意练习、精通、自动化、反馈、身份认同、反思与复盘、核心价值观、复利效应。原书引文及历史和研究陈述保持原书语气，不视为外部已核实事实。

### 静态验收与边界

- 实际 XHTML 来源映射序列 SHA-256：`060d7811fdaa02150f6042b62b16f9613a0b86d1f3d188d3fedc22879e79cb51`。89个来源块与译文逐项对应，原书 id/href 签名一致，无空译文。
- HTML 89个唯一 data-source-block，133个唯一 id，26个内部链接均命中现有目标；3条脚注双向定位、10条来源注释双向定位、两幅SVG内嵌及中文标签保留。HTML由同一译文数据生成。
- 本次为同一审校者自审，而非独立审校代理复核。未运行浏览器交互、实际SVG渲染截图、全站构建或外部事实核查；正式发布前应完成相应检查。未修改正式目录或其他章节。
