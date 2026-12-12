# 《学会提问》第 12 版线上阅读版 v1.0.0

已按用户确认发布至 GitHub Pages。[线上阅读入口](https://yangw0223.github.io/my-book/asking-the-right-questions/)。

## 版本和范围

- 内容基于 [私人正式版签署提交 4d188be](https://github.com/YangW0223/my-book/commit/4d188bee35f4fc31c5541aba1f192557520e17b5)，17 份签署译稿逐字节晋级到 `translations/`。每篇正文、锚点及图文布局均沿用已验收的版本。
- 阅读入口包含序言、13 章正文、原书目录、书后索引、原书封面和 20 处图表。源 PDF 仍为私人归档。
- 在书架中提供目录、搜索、阅读记录及离线保存入口。旧书的 43 篇页面逐字节核验一致。

## 发布前验证

- 全站构建检查通过，85 个 HTML、31 个本地资源，18,132 条站内链接。
- 1366、375、320 像素宽度通过目录、索引、正文、图表、搜索、原书注和字号设置测试。
- 真实 Service Worker 保存后断网复开验证通过。缓存不完整、并发保存、取消和更新失败均有相应处理。
- 阅读数据及学习数据测试通过。GitHub Pages 实际部署以线上读回结果为准。

## 线上验收

- GitHub Pages 部署 [8493705964](https://github.com/YangW0223/my-book/actions/runs/48962580641) 成功。发布提交为 [`bfe353c`](https://github.com/YangW0223/my-book/commit/bfe353c97bfdfb8012cd0ad76977b7142808c686)。
- 公网书架、阅读目录、各篇正文、索引、搜索和离线清单已回读。17 个阅读单元及 4 个站点资源均返回 HTTP 200，文件哈希与验收构建一致。
