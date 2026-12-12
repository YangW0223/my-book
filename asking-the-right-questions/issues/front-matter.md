# 《学会提问》第12版｜书前信息待修订问题

> **2026-12-12 独审结果**　独立代理 `front` 完成 33 块对校及修订后复验。新增 1 项已修复，文本通过。保留草稿，未晋级或发布。[本轮逐项证据](../proofreading/front-matter.md)。以下 OPEN 为历史状态。

> 2026-12-12 本轮重新读取私人原始 PDF 第 1–5 物理页，并对照 `sources/front-matter.json`、`drafts/front-matter.json` 及既有译者自检报告。此记录为独立任务的**局部核对发现**，不代表完整独立审校通过。G2 仍未放行。

## FM-IND-01｜编目字段重音符不一致（P2，OPEN）

- PDF 物理第5页（编目区）原文：`ISBN 9780134425610 (á la carte)` 和 `ISBN 0134425618 (á la carte)`。
- 来源 `sources/front-matter.json` 的 `p5-019` 正确保存为小写 `á la carte`。
- 草稿 `drafts/front-matter.json` 的 `p5-019` 当前误写 `À la Carte 版`：不仅大小写不同，重音符也不同。
- **建议修订**：仅将 `p5-019` 中 `（À la Carte 版）` 改为 `（á la carte 版）`，不改变 ISBN；同时重算该 JSON 的 SHA-256 并同步 `content-manifest.json`、`proofreading/front-matter.md`、相关 TODO 中的 SHA 引用。
- 注意：PDF 第5页下方单独版本标签为 `Á la Carte`，草稿 `p5-023` 已正确照录，应保持不变。

## 本轮核实范围与边界

- 读取 PDF 第1–4页文字、第5页文字及页图；书名、作者、版本、出版署名、版权和编目来源已可定位。
- 发现并定位上述一处明确的来源转录对应错误。其余33个来源块未在本轮完成独立审校所需的逐项结论和最终签署；不得把独立审校状态勾选为完成。
- 后续按 `TRANSLATION_STANDARDS.md` 逐块完成英文原 PDF 与中文草稿独审、问题闭环及最终稿哈希复核，再考虑晋级。

## 2026-12-12 · 复核记录

本轮实际PDF第5页及受审源译稿均已回查，p5-019与p5-023的大小写、重音符和ISBN对应正确，历史缺陷确已修订。独立身份尚不可证，因此状态仍由分类台账记录为 `fixed_pending_review`；见[书前信息复核报告](../proofreading/front-matter.md)。原上方旧译说明为历史记录，非现稿状态。
