# christmas52077.github.io

《破局西语》的公开纯静态品牌站点，兼容 GitHub Pages 与 Cloudflare Pages 直接托管（零构建步骤、全站使用相对路径）。

视觉按「纸上词刊」来做：浅色为默认（支持切换深色），粉彩红 / 黄 / 蓝便当格，杂志式大标题与 01—06 细线分栏。页头标志是自制的极简小鱼 SVG。不放真人照片或面部插画。

## 页面与目录结构

- `index.html`：品牌首页（Hero 概览、关于我、01—06 索引栏、词包版本对比、免费资源与 4 条 CSV 主动回忆预览、自研听打软件与常用工具、实战指南入口、关注与合作、FAQ）
- `learn/index.html`：学习与实战指南总览（含 2 篇深度专题指南入口与 3 步快速上手）
- `learn/spanish-10-5-5-2-dictation-guide/index.html`：指南 1《西语词汇与听打实战指南：用 10-5-5-2 滚动复习突破“看得懂但说不出”》
- `learn/minimalist-ai-workflow-for-business-owners/index.html`：指南 2《实体经营者的极简 AI 工作流：少即是多，如何避免工具焦虑并沉淀数字资产》
- `downloads/free-trial-50-mexico-spanish-v1.0.csv`：50 条墨西哥实战西语免费试读包（UTF-8 带 BOM，直接下载）
- `_headers`：Cloudflare Pages 基础安全响应头（GitHub Pages 会忽略）
- `robots.txt`、`sitemap.xml`、`favicon.svg`、`og.png`

## 核心口径与入口（V1.5）

- **官方听打软件 V2.1.1**：https://poju-spanish.pages.dev （纯离线 PWA，默写 / 听写 / 跟打三模式，支持导入 CSV，无第三方追踪）
- **词包参数（修订封版）**：
  - 全阶核心 5,113 词（103 组 · 可导入 CSV + 302 页 A4 PDF）
  - 拉美/墨西哥经商与生活实战 358 条（CSV + 27 页 PDF）+ 附赠 120 条墨西哥一线实景增补（CSV + 10 页 PDF，合计 478 条）
- **购买与免费领取（仅 Gumroad）**：
  - 《破局西语》词包（$9.9 / $9.9 / $14.9）：https://jinglebellz.gumroad.com/l/wvvxw
  - 《35+ 精力稳态与家庭零内耗自检手册（免费试读版）》（$0+）：https://jinglebellz.gumroad.com/l/lfxncu
- **常用工具（第三方推广，`rel="sponsored noopener"`）**：AI 沉浸式翻译、italki、ZeroSTUDY、Typefully（页面已注明可能获得分佣、不增加访客费用）
- **关注与品牌合作**：
  - X：https://x.com/christmas52077
  - Bluesky：https://bsky.app/profile/christmas52077.bsky.social
  - 品牌合作 / 赞助：https://transformer.gg/c/christmas52077
- **JSON-LD**：首页含 WebSite、SoftwareApplication（听打软件 V2.1.1）、Product 与 FAQPage；指南页含 BreadcrumbList、Article / CollectionPage 与 FAQPage。

## 本站不放的内容

- 店名、私人 Gmail 或其他私人邮箱、电话、住址，以及正面照或面部画像
- 任何尚未开展、或无法在本页核验的业务
- 未核实的平台链接、占位入口或空许诺文案
- 第三方统计、广告或外部字体脚本
- 虚构数字、评价或学成承诺

## 部署到 Cloudflare Pages

- **Framework preset**：`None`
- **Build command**：留空
- **Build output directory**：`/`（或 `.`）
- **Production branch**：`main`

## 版本记录

- V1.5.0（2026-11-28）：接入「破局西语」听打软件 V2.1.1（`https://poju-spanish.pages.dev`）；同步词包参数（103 组 · 302 页 A4 PDF / 27 页 PDF / 10 页 PDF / 合计 478 条）；页脚与关注区低调恢复品牌合作入口（`https://transformer.gg/c/christmas52077`）；新增 2 篇 `/learn/` 静态实战指南并升级 `/learn/` 总览与 `sitemap.xml`；补全 `overflow-x: clip` 与移动端导航适配，新增 `_headers` 完成 Cloudflare Pages 迁移准备。
- V1.4（2026-11-28）：新增开篇速览、CSV 4 条主动回忆预览、版本对比表与 `/learn/` 入门页。
- V1.3（2026-11-28）：免费区新增 50 条试读包 CSV 下载卡；常用工具按场景分组；顶部导航滚动高亮；FAQ 与 JSON-LD 同步。
- V1.2（2026-11-28）：下线未完成的网页工具入口；新增站内「常用工具」；小屏适配、主题按钮 44×44、首绘前恢复主题；Product JSON-LD、meta 摘要、robots.txt、sitemap.xml。
- V1.1：去掉使用说明浮层，补三行关于我与完整 OG，社交只保留 X 和 Bluesky。
