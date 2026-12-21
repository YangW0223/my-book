# 通用深度研读笔记

[章节研读模板](./study-note-template.md) · [首个实例：原子习惯第 2 章](../atomic-habits/study-notes/chapter-02.md)

![从提问、理解、分析、实践到复习的研读流程](./study-note-flow.svg)

## 文件组织

在每本书中新增 `study-notes/`，不改译文正文、原图或个人记录。

- `README.md`：已完成研读笔记目录（标明是解读而非正文）。
- `chapter-NN.md`：唯一内容源，章节编号稳定。
- `assets/`：原创 SVG 图解及必要图片，以相对路径引用，不与原书图混存。
- `chapter-NN.html`：由 Markdown 生成的可阅读版本；可逐步添加独立的交互演示。

## 维护流程

1. 阅读准确版本的原书或已核对译文，记录章号、小节和真实困惑。
2. 按模板整理结论、框架、论证、问题、案例、实践、边界与章节关联。
3. 标注原书观点、分析与个人实践；保持“作者主张”与“解释性推论”分离。
4. 绘制真正有助于理解的图解。优先独立 SVG（可图示源文件维护、离线阅读）；简单关系可用 Mermaid，但 HTML 构建请使用相应本地 SVG 保证不需网络渲染。
5. 自检事实、逻辑、反例、相对路径、SVG 文字及箭头。案例应明确为原书事例或假设性示范，不写入个人隐私或虚构实际成果。
6. 从 Markdown 生成 HTML，不手改生成正文；核对桌面、手机、无 JS 的静态内容及交互演示。

## HTML 构建

安装 Python 3、lxml 和 Pandoc（仅构建时需要，阅读不依赖）。在仓库根执行：

```bash
python3 tools/build_study_notes.py atomic-habits/study-notes/README.md atomic-habits/study-notes/chapter-02.md
python3 tools/build_study_notes.py --check atomic-habits/study-notes/README.md atomic-habits/study-notes/chapter-02.md
```

输出为同目录同名 HTML（README.md 对应 index.html），复用 `shared/study-notes/` 的本地样式和演示脚本。静态内容全部来自 Markdown；HTML 中标记 `study-demo: reading-votes` 的地方插入可操作的阅读模拟（无脚本时保留 Markdown 静态图及说明）。新演示需要明确登记实现，不添加无实际功能的控制。

研读页面不计入正式翻译章节，也未接入现有整书 Service Worker 离线清单或正文检索；下载完整目录后可直接阅读。
