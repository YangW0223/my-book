# 阅读网站高保真原型 v1

[打开 HTML 原型](./index.html)

这份原型用于确认书架、沉浸阅读、笔记、复习、练习和数据工具的视觉及交互方向。下载 HTML 后可直接用浏览器打开；图片、样式与脚本均已内嵌。

## 设计方向

- 全局入口为书架、笔记、学习；数据与离线作为工具入口。
- 真实封面与继续阅读入口优先，采用浅灰白背景、深色文字与少量暖橙色强调。
- 阅读进入独立界面，目录、正文和笔记分区；阅读设置与编辑采用非模态交互。
- 笔记保留摘录、个人想法和原文来源；复习先回想后展开参考；练习记录真实尝试。
- 同时适配桌面、390px 手机和320px窄屏。

## 原型与正式站点

原型是冻结的设计样本，示例内容和状态不代表当前翻译进度；《原子习惯》的正式已译范围以根书架、书内目录及该书内容清单为准。

原型使用独立的 `my-book:design-prototype:2026-12-v1` 存储键。离线保存按钮仅演示交互；演示记录可以单独导出 JSON。正式站点使用原有按书隔离的 v3 数据、真实离线缓存和旧备份兼容逻辑，不复制原型演示数据。

正式界面源码维护在 `shared/` 与 `tools/`，构建后内嵌至阅读页面。原型不纳入生产阅读离线清单。

## 设计参考与资源

- [微信读书官方页面](https://apps.apple.com/cn/app/id952059546)
- [Apple Books](https://www.apple.com/apple-books/)
- [Readwise Reader 布局说明](https://docs.readwise.io/reader/docs/faqs/appearance)
- 《谈话的力量》封面取自用户提供的英文 EPUB；Atomic Habits 封面来自 [James Clear 官网](https://jamesclear.com/atomic-habits)。
- 图标使用 [Lucide](https://lucide.dev/license)，遵循 ISC 及其中 Feather 衍生图标的 MIT 许可；完整许可保留在原型 HTML 和 `shared/ui/NOTICE.md` 中。
