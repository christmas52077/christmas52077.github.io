# christmas52077.github.io

《破局西语》的公开单页站点，由 GitHub Pages 在 `main` 根目录托管：

https://christmas52077.github.io/

视觉按「纸上词刊」来做：浅色为默认，粉彩红 / 黄 / 蓝便当格，杂志式大标题与 01—04 细线分栏。页头标志是自制的极简小鱼 SVG。不放真人照片或面部插画。

站点定位备忘写在仓库外的工作目录，不随本仓库发布。

## 页面里有什么

- 开篇标题「说得清，用得上」，以及 V1.0 数字（2026-11-27 封版）：5,113 个核心词、358 条拉美实战词句、120 条一线实景增补（随版本 2、3，合计 478 条）
- 三行「关于我」（不写店名、邮箱或地址）
- 词包三个版本（Gumroad：https://jinglebellz.gumroad.com/l/wvvxw ，$9.9 / $9.9 / $14.9，以购买页为准）
- 免费资源：50 条墨西哥实战西语免费试读包（`downloads/free-trial-50-mexico-spanish-v1.0.csv`，UTF-8 带 BOM，直接下载）；《35+ 精力稳态与家庭零内耗自检手册（免费试读版）》（https://jinglebellz.gumroad.com/l/lfxncu ，$0+）
- 常用工具（分「外语输入与口语」「极简排期」两组；站内板块，推广链接，`rel="sponsored noopener"`，页面已写明可能获得分佣、不增加访客费用）：AI 沉浸式翻译、italki、ZeroSTUDY、Typefully
- 关注：X https://x.com/christmas52077 ；Bluesky https://bsky.app/profile/christmas52077.bsky.social（展示名 @christmas52077.bsky.social）
- 与上述产品相关的常见问题（页内 FAQ 与 `<head>` 中的 FAQPage JSON-LD 保持一致）
- 完整 Open Graph / Twitter Card，分享图为 `og.png`（1200×630）
- `<head>` 内含 WebSite、4 个 Product（3 个词包版本 + 免费手册，仅价格与 USD 币种）和 FAQPage 的 JSON-LD；另有 `robots.txt` 与 `sitemap.xml`
- 主题在首次绘制前由 `<head>` 内联脚本恢复（localStorage `poju-theme`，否则跟随系统）
- 外观主题键为 `poju-theme`（默认浅色）

## 本站不放的内容

- 店名、私人邮箱、电话、住址，以及正面照或面部画像
- 任何尚未开展、或无法在本页核验的业务
- 源文案里所有占位项，未核实的平台链接，以及「即将上线」类空许诺
- 虚构数字、评价或学成承诺

## 如何修改

1. 在本仓库编辑 `index.html`（可在 GitHub 网页上直接改，或本地改完后提交到 `main`）。更换分享图时同步更新 `og.png`（1200×630）。
2. 正文、价格、链接和常见问题如有改动，请同步修改「问答」的 FAQ，以及 `<head>` 里的 FAQPage JSON-LD 与 Open Graph 描述。
3. 改价格前先打开对应 Gumroad 购买页核对；无法核验时不要写死数字，可改成「查看价格」。
4. 把改动提交到 `main` 分支后，通常一两分钟内会更新到上述地址。
5. 不要加入需要编译的工具链，也不要加入统计、广告或第三方字体脚本。
6. 不要把店名、私人联系方式、未确认的履历或未开展的业务写进页面。社交外链只放已确定公开的 X 与 Bluesky。
7. 更换标志时，请同时更新 `favicon.svg` 和 `og.png`。

## 版本记录

- V1.3（2026-11-28）：免费区新增 50 条试读包 CSV 下载卡（与自检手册双卡对称）；常用工具按场景分组；顶部导航滚动高亮（IntersectionObserver，aria-current）；卡片悬停与留白微调；FAQ 与 JSON-LD 同步。
- V1.2（2026-11-28）：下线未完成的网页工具入口；新增站内「常用工具」；小屏（320/360px）适配、主题按钮 44×44、首绘前恢复主题；Bluesky 展示名、「词包 V1.0」版本标；Product JSON-LD、meta 摘要、robots.txt、sitemap.xml。
- V1.1：去掉使用说明浮层，补三行关于我与完整 OG，社交只保留 X 和 Bluesky。
