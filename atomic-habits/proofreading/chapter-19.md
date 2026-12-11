# 《原子习惯》第 19 章审校记录

日期：2026-12-11。基线提交：`223a8f4861eef3c2284812a9fca0aac5ab6d1a43`。本章仅提交审校草稿。

## 受审来源与最终文件 SHA-256

| 对象 | SHA-256 |
| --- | --- |
| 用户提供的 EPUB | `8b5ed5c8f8c8bbacb5261678b6106239fe2f2cef8a69f9b29f7298d8dc1a0c16` |
| OEBPS/xhtml/31_19_The_Goldilocks_Rul.xhtml | `9255d08ae4fb2b0ba988713675dc9bb5a2448412986e56bd3cacb9a5ebf57448` |
| OEBPS/xhtml/40_Notes.xhtml | `ec4cf734cec35357c31a5597fd70723a84e000e8ce07f27affc0a6157bd18f77` |
| OEBPS/xhtml/71_Footnote.xhtml | `af28cf9d265da77d6bd9bed232460a58417c40f93a4f7a8d4f43c5f907650632` |
| OEBPS/xhtml/72_Footnote.xhtml | `28b44d7171dbae6cc2aff888552d21479782249f131f6a22bef7c6e6a22fd996` |
| OEBPS/images/014_GoldilocksRule.jpg | `ee05a0fceff8db93890419e59daea9050b460c4fc86d83d7be9cfdeebf8d1a98` |
| drafts/assets/chapter-19/figure-15.svg | `be9876fc06c82238bc8db74ca7e8cfab64740e4c28962e24828143700df3c50e` |
| drafts/chapter-19-source-info.json | `6a1aac367fa859ae0f7dd1c31c6c5ff06ecc9b8ef58807615ce1dc1768d363d9` |
| drafts/chapter-19-translations.json | `9b7133dcfc2ec094ea6c68364c778d9d381ad7e5f5d8200eb00bf0e7703f1ef5` |
| drafts/chapter-19.html | `cc05829d30b662b9b5efaa062ce15690d89b8b1396f8a4eb7cb6e823116c0b3a` |

## 审校范围与处理

- 原文对照：46个正文、图题、图注及小结块，集中 Notes 251—258（零起始 body-child 索引），正文锚点226—233，2条原书脚注；5项章末小结全部保留。
- 中文通读及定稿回查：b1-003—010 核对马丁经历、演出数字、时间线及引语；b1-011—014、017—021 保留“最佳难度”“难度恰好能够应付”及条件性措辞，4% 为原书的近似数值，不升格为通用科学定律；b1-024—028 保留教练的反直觉回答、作者感受与马基雅维利引语；b1-029—033 区分创造渴望和放大已有渴望，保留50/50及原书作者的限定；b1-035—046 核对专业人士、业余人士及坚持枯燥的论述。f1-001 保留“尚未得到证实，只是我的猜测”，避免把作者假说当作研究结论；f2-001 保留实验中偶然发现与间歇性强化的叙述。n5-001 原书比例1:96按原文保留，未擅改成精确的4%推导。
- 图15原图已目视检查：无数值刻度；保留倒U形曲线、峰值附近的双虚线区间及阴影、横纵轴、无聊与失败标签及引线，五个英文标签全部汉化。图注中的“焦虑”不替换图上的“失败”。图题不当作正文章节标题。SVG源码与内嵌SVG完全一致（独立文件仅多末尾换行）。章首装饰图沿用仓库资源。
- 统一术语：恰到好处法则、心流状态、可变奖赏、提示、渴望、奖赏、强化、让它简便易行。研究及成书时的统计仅忠实转述，未外部核验。

## 静态验收与边界

- 实际 XHTML 来源映射序列 SHA-256：`dfbefe8aae7e69c17e2a8611f5b23020918c620ba57fdce2b869d86cdf61b251`。56个来源块与译文逐项对应，id/href 签名一致，无空译文。
- HTML 56个唯一 data-source-block，93个唯一 id，20个内部链接均命中现有目标；图15 SVG有五个中文标签，无远程资源。原书脚注和来源注释保留，HTML由同一译文数据生成。
- **本次为同一审校者自审，不是独立代理复核。** 未运行浏览器交互、实际SVG渲染截图、全站构建或外部事实核查；正式发布前应完成相应检查。未修改正式目录或其他章节。
