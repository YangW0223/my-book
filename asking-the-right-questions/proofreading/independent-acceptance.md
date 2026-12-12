# 第 12 版独立对校及私人校样验收

**2026-12-12　17/17 单元文本独审通过，正式晋级 0，公开发布 0。** 现有译文保留在 `drafts/`。下一步核定完整译文、封面、照片和插画的可使用范围，确定正式呈现方式。未确认公开传播许可，未把私人校样、原件或裁图加入站点。

## 对校和修订

基准 [`b2814c5`](https://github.com/YangW0223/my-book/commit/b2814c5fa5febf8a16a8b9ac1da61683252b1755)。6 个独立代理分别在不继承初译对话的任务中读取 Pearson 2018 第 12 版私人原件、来源块和草稿，逐篇核对英文、中文、图示及记录，单独通读中文。主任务审定修改并写入工作树，由提出意见的代理回查改动、上下文及最终摘要。下表每篇链接均有具体依据与最终签署。未聘请外部人工审校者。

原件 191 页、8,218,457 字节，SHA-256 `0dfa4515a57c7b4542bff9ef7c7ad43f8ba75c90ae78f39b7796a6a93a495544`。复算 34 份 JSON 摘要，与[内容清单](../content-manifest.json)及独审记录一致。1,010 个英中块 ID 顺序一致，无缺块、重复、额外或空译。另重定位第 8、11、13 章的 175、147、101 组辅助锚点及索引 248 条。稿件内自检时的状态字段保留为签署快照，当前审校状态由清单和逐篇记录管理。

| 证据 | 代理 | 块数 | 旧编号 | 新 P1 | 新 P2 | 改动译块 | 待正式验收 | 远端提交 |
|---|---|---:|---:|---:|---:|---:|---:|---|
| [front-matter](./front-matter.md) | front | 33 | 1 | 0 | 1 | 1 | 0 | [`d317666`](https://github.com/YangW0223/my-book/commit/d317666362a9172dec6ca333d03e0b87d9a2e7da) |
| [table-of-contents](./table-of-contents.md) | front | 143 | 2 | 0 | 1 | 2 | 0 | [`1beb3bb`](https://github.com/YangW0223/my-book/commit/1beb3bbe6103c691ea296a1c78e251fed6264a86) |
| [preface](./preface.md) | front | 32 | 6 | 0 | 4 | 4 | 0 | [`e3eaf2a`](https://github.com/YangW0223/my-book/commit/e3eaf2aed1b49bd002c6ddee962fd4de9885a2c5) |
| [chapter-1](./chapter-1.md) | front | 76 | 20 | 4 | 8 | 12 | 3 | [`4eb806a`](https://github.com/YangW0223/my-book/commit/4eb806ae4f0745d26422001c2474dd454a29c0c8) |
| [chapter-2](./chapter-2.md) | logic | 54 | 12 | 1 | 4 | 6 | 0 | [`4ab5c47`](https://github.com/YangW0223/my-book/commit/4ab5c4733a03f07a11e6577604ea012b3906fa09) |
| [chapter-3](./chapter-3.md) | logic | 65 | 16 | 2 | 6 | 7 | 2 | [`dad686d`](https://github.com/YangW0223/my-book/commit/dad686d08b23a851704b7597f6a1e14f7adee02c) |
| [chapter-4](./chapter-4.md) | logic | 81 | 20 | 1 | 9 | 13 | 1 | [`8f495b3`](https://github.com/YangW0223/my-book/commit/8f495b3b1fee3a5083c95b5bf286a3a2a0842ea9) |
| [chapter-5](./chapter-5.md) | assumptions | 113 | 26 | 1 | 9 | 11 | 3 | [`d50f071`](https://github.com/YangW0223/my-book/commit/d50f071ed1aaaaaba0cdc23dd51c4a78b56c179e) |
| [chapter-6](./chapter-6.md) | assumptions | 116 | 27 | 5 | 9 | 13 | 1 | [`88a23da`](https://github.com/YangW0223/my-book/commit/88a23dab50220d4bfdac487d60bd7860771eff9b) |
| [chapter-7](./chapter-7.md) | evidence | 66 | 26 | 2 | 7 | 9 | 1 | [`7eac271`](https://github.com/YangW0223/my-book/commit/7eac2715afec1cbdf21e50a4de97e8715f1da8b8) |
| [chapter-8](./chapter-8.md) | evidence | 19 | 39 | 5 | 17 | 14 | 1 | [`e712cfa`](https://github.com/YangW0223/my-book/commit/e712cfa3a25eb7b159774bed4e7ad4feefd36237) |
| [chapter-9](./chapter-9.md) | statistics | 82 | 27 | 1 | 4 | 5 | 3 | [`f66e8d5`](https://github.com/YangW0223/my-book/commit/f66e8d5c9dd1bc1b3147e69624aef526752365f5) |
| [chapter-10](./chapter-10.md) | statistics | 60 | 23 | 3 | 5 | 8 | 2 | [`c6d0374`](https://github.com/YangW0223/my-book/commit/c6d037422c8689e7a32e6c8825e0c52f5a1a2b9a) |
| [chapter-11](./chapter-11.md) | statistics | 12 | 22 | 3 | 9 | 9 | 1 | [`d4724b1`](https://github.com/YangW0223/my-book/commit/d4724b12d7c9c8defa8a600f6c6e70405865a1c9) |
| [chapter-12](./chapter-12.md) | conclusions | 44 | 17 | 1 | 3 | 4 | 0 | [`099bd66`](https://github.com/YangW0223/my-book/commit/099bd66a7a684f6c090c3a9a18606a25bab138d0) |
| [chapter-13](./chapter-13.md) | conclusions | 10 | 18 | 2 | 8 | 8 | 3 | [`dcce93f`](https://github.com/YangW0223/my-book/commit/dcce93fb6ea0013fa3aabac5316434e7352229be) |
| [index](./index.md) | conclusions | 4 | 12 | 1 | 1 | 2 | 2 | [`68f14d9`](https://github.com/YangW0223/my-book/commit/68f14d9ccc7aa2827502602119f127f2d84916e1) |
| 合计 | 6 | 1010 | 314 | 32 | 105 | 128 | 23 | |

新增 137 个问题编号均已修复并复验，未遗留已知 P0、P1、P2 文本问题。一个编号可以跨块，同块也可有多项修订。另修复来源块 p20-005 中心图题与扇区文字交错、p99-002 图签遗漏。第 2、3 章去除练习额外的结论提示语，第 9 章区分原因的可信程度与数量，第 10 章恢复遭窃概率的对象和生存时间的比较起点。序言、第 13 章与索引统一 truthiness。

## 原书疑点处理

以下结论供编辑使用，与作者原文分列。更多依据见对应篇章的独审记录。18 项均对照原件，历史事实只按可获得证据说明。

| 编号 | 决定 |
|---|---|
| C1-01、C1-02 | 保留双重否定及电影示例中的演员。2009 年影评与 2014 年电影的演员关联存在疑点，片方资料见[第 1 章](./chapter-1.md)。 |
| C2-01、C4-05 | 练习和示范的引文、课本与平板电脑的成本说法不完全对应。保留两端差异，不把答案补回练习。 |
| C4-04 | 原印 1923。1890 年论文和 1928 年异议意见提供相似措辞，不能证实引语该年的出处，见[第 4 章](./chapter-4.md)。 |
| C5-01、C5-04、C5-06 | 学习目标的“描述性结论”、期望结果的分类、求职人脉对应的理由序号均循原印；不代作者重分类或重排。 |
| C7-03 | 两则引语只按书中归属转述。沃森一则的[引语资料](https://libquotes.com/thomas-j-watson/quote/lbp6l9a)明确标为未经证实，扎纳克一则的[出处追踪](https://quoteinvestigator.com/2019/11/27/plywood/)所见早期记录晚于 1946 年。未取得两人当年发言的一手记录。 |
| C8-01、C9-01、C9-10 | 侧栏问号是图标，不重复标点。突兀的类比为原书内容，保留其论证语境。 |
| C10-06 | 保留气压与测量时序的例证。[第二巡回上诉法院判决](https://law.justia.com/cases/federal/appellate-courts/ca2/15-2801/15-2801-2016-04-25.html)说明下级法院的理由涉及告知及程序公平，且裁决被推翻。不能据此称法院已证实温度解释。 |
| C10-SRC-01 | 原件两组柱高按轴域换算后不完全一致，分别照原图比例复现，未添加猜测票数。[坐标证据](./chapter-10-chart-evidence.json)。 |
| C12-07 | 练习确写特朗普且未列条件。可核实的[2015 年白宫提案](https://obamawhitehouse.archives.gov/the-press-office/2015/01/09/fact-sheet-white-house-unveils-america-s-college-promise-proposal-tuitio)有就读强度、成绩和学业进度条件。两者不可等同，不改练习人名。 |
| INDEX-03、INDEX-04、INDEX-06 | 原索引 Final Word 与正文 Final Words 均译“结语”。保留 194、21 两个疑点页码并标示存疑，不建跳转。94、17 只作核查候选。浪漫主义谬误的原印 62 页已核实。 |

## 校样及网页验收

本地校样使用独立临时目录和单书配置，按原页分隔以便对照。保留原页标记及跨页接缝。图文以原图配中文呈现，并非全部重绘。目录从 143 项原印记录定位，15 项篇首、117 项二级和 11 项三级。书后索引使用独立页面标识 `back-index`，避免与书内首页冲突。

- 已逐一查看 20 处裁图与原页。PDF 20、22、27、42、45、55、69、72、83、99、106、121、135、142、143、149、151、160、186、187。含灰框、表格、图注、商业照片署名、箭头与独立气泡。书前第 1、4、5 页另可展开查看。第 149 页附中文矢量对照图，6 根柱高逐一按原坐标验证。原图可在本地查阅，未据此确认公开使用权。
- 隔离校样站检查通过，28 页 HTML、20 个样式及脚本资源、4,833 处本地链接，连续两次构建字节一致。248 条索引中，275 组页码或范围生成 273 个指向原印起页的链接，两处存疑不链接。链接有效性已全检，正文语义落点仅做定向查验。
- Chromium 143 离线打开校样，1366、375、320 像素三档均通过。逐篇查图像加载与横向溢出、相邻篇链接，实际点击目录、十个参见、页码、脚注往返、设置、搜索定位及清除高亮；手机宽度另验目录开合。解压后的交付包重复通过。未测试 iOS 或 Android 实机。
- 修复桌面端搜索定位栏被工具栏遮挡的问题，见 [`60715d6`](https://github.com/YangW0223/my-book/commit/60715d6e7a981776ffec03e096e18b40205490c2)。两本既有书分别在 1366、1024、375 像素验证真实搜索与清除高亮。全站检查 61 个 HTML、30 个资源、12,891 个本地链接，43 篇正文相对基准不变，二次构建一致。存储与学习两套 Node 测试通过。
- 正式页面仍待验收的 23 个编号包括 19 项图表任务和 C10-SRC-01、C13-13、INDEX-07、INDEX-08 的版面或跳转部分。均已在私人校样检查。正式稿确定后仅对变化内容及上述成品事项复验。没有确认正式站点部署或真机离线缓存。

## 复现私人校样

从本书目录执行。需要 Python 3.10 以上、PyMuPDF、lxml、Playwright 和 Chromium。选择仓库外尚不存在的私有目录。原件哈希或源译文件摘要不符时构建会停止。

```sh
python3 tools/proof_reader.py "$PDF" "$OUT"
python3 "$OUT/tools/check_site.py"
python3 tools/check_proof.py "$OUT"
```

使用自备 Chromium 时给最后一条命令加 `--chromium /绝对路径/chromium`。打开输出目录中的 `index.html`。校样以本地文件方式测试，跨页面记录共享取决于浏览器。不要把输出目录加入 Git 或公开托管。
