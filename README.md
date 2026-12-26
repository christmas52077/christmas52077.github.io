# 个人品牌站点（christmas52077.com）

《破局西语》的公开纯静态品牌站点，主域名托管于 Cloudflare Pages（`https://christmas52077.com/`），零构建步骤、全站使用相对路径。

视觉按「纸上词刊」来做：浅色为默认（支持切换深色），粉彩红 / 黄 / 蓝便当格，杂志式大标题与 01—07 细线分栏。页头标志是自制的极简小鱼 SVG。不放真人照片或面部插画。

## V2.7.0

共读区链接至 https://es.christmas52077.com/read22/ 。首页不再加载历史助手资源，保留 assets/assistant.js 和 assets/assistant.css 供兼容性测试。文案从 kb/knowledge.md 同步。

## V2.6.1

首屏的「先听三个词」跳到 `#listen-here`。词包表的三个 Gumroad 入口按完整版本名预选，商品改名后需同步更新 `variant` 并逐项核对。实验日志和最近更新使用墨西哥城日期。分享图 `og.png` 保持 1200 × 630。

## V2.6.0

首页的「先听三个词」直接播放听打站的西班牙标准配音（es-ES），支持 0.6x、0.8x、1.0x。公开实验日志、最近更新和 10 组问答可直接阅读。修改问答时请同步 FAQPage，运行 `node --test tests/assistant.test.mjs` 核对。

## 页面与目录结构

- `index.html`：品牌首页（Hero + `factura` 翻卡、3 步上手阶梯 `#path`、01 免费听打工具、02 50 条试读、03 完整词包、04 作者与「新手怎么开始（3 步必看）」分流、05 精力手册 + 2×2 常用工具 + 关注合作与问答）
- `now/index.html`：站长近况页（我在做什么 / Now：当前坐标、2026 年 12 月正在做的三件事、常用入口与最近更新日期）
- `learn/index.html`：学习与实战指南总览（含 2 篇深度专题指南入口与 3 步快速上手）
- `learn/spanish-10-5-5-2-dictation-guide/index.html`：指南 1《西语词汇与听打实战指南：用 10-5-5-2 滚动复习突破“看得懂但说不出”》
- `learn/minimalist-ai-workflow-for-business-owners/index.html`：指南 2《实体经营者的极简 AI 工作流：少即是多，如何避免工具焦虑并沉淀数字资产》
- `downloads/free-trial-50-mexico-spanish-v1.0.csv`：50 条拉美实战西语免费试读包（UTF-8 带 BOM，直接下载）
- `kb/knowledge.md`：云端 AI 客服知识库 Markdown 原稿（方便日常维护）
- `functions/_kb.js`：纯 ESM 知识库字符串模块（无 Node `fs` 依赖，供 Cloudflare Pages Functions 直接导入）
- `functions/api/chat.js`：Cloudflare Pages Function 客服接口（`POST /api/chat`，对接 Gemini API）
- `assets/assistant.css`、`assets/assistant.js`：暖米色极简悬浮客服气泡与轻量对话抽屉（零第三方 SDK）
- `scripts/sync-kb.mjs`：知识库单源同步脚本（一键将 `kb/knowledge.md` 同步生成为 `functions/_kb.js`，支持 `--check` 校验）
- `tests/assistant.test.mjs`：前端渲染与后端 `POST /api/chat` 单元测试
- `_headers`：Cloudflare Pages 基础安全响应头
- `robots.txt`、`sitemap.xml`、`favicon.svg`、`og.png`

## 核心口径与入口（V1.8.5）

- **主域名**：https://christmas52077.com/
- **免费配套听打软件**：https://es.christmas52077.com （基于开源项目改造的免费西语听打工具，免费，免注册。内置核心 100 词、拉美实战 50 句、50 条精选试读和墨西哥圣诞实战 32 词，另有 10 课、60 句原创情景点读；优先播放内置 5 国 6 种 AI 合成音色，即 408 条词句 × 6 音色（2,448 条免费 AI 语音 MP3），无预录音频时自动回退系统语音，首次联网打开并缓存后，已缓存的内容可离线使用）
- **词包参数（修订封版）**：
  - 全阶核心 5,113 词（103 组 · 可导入 CSV + 302 页 A4 PDF）
  - 拉美实战（含一线实景 120 条）：478 条（含 358 条实战 + 120 条一线实景增补），电子词包（CSV）+ 27 页与 10 页 PDF
- **海外与国内购买及免费领取**：
  - 《破局西语》词包海外购买（Gumroad，$9.9 / $9.9 / $14.9）：https://christmas52077.gumroad.com/l/wvvxw
  - 《破局西语》词包国内购买（爱发电微信/支付宝，¥68 / ¥68 / ¥98，拍下自动发百度网盘链接，免翻墙直连）：https://afdian.com/item/92d76816ed2c11f1afff52540025c377
  - 《35+ 精力稳态与家庭零内耗自检手册（免费试读版）》（$0+）：https://christmas52077.gumroad.com/l/lfxncu
- **常用工具（2×2 对称网格，第三方推广，`rel="sponsored noopener"`）**：Typefully、沉浸式翻译 (Immersive Translate)、italki、ZeroSTUDY（以上 4 项为推广链接，另列 Buffer 为普通链接）
- **关注与品牌合作**：
  - X：https://x.com/christmas52077
  - YouTube (@christmas52077)：https://www.youtube.com/@christmas52077
  - Bluesky：https://bsky.app/profile/christmas52077.bsky.social
  - 商务赞助 / 推广合作：https://transformer.gg/c/christmas52077
- **JSON-LD**：首页含 Person、Organization、WebSite、SoftwareApplication（听打软件 V2.7.0）、Product 与 FAQPage；指南页含 BreadcrumbList、Article / CollectionPage 与 FAQPage。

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
- **环境变量（V1.7.0 云端 AI 客服，在 Cloudflare Pages → Settings → Environment variables 配置）**：
  - `GEMINI_API_KEY`（必填，建议设为 Encrypted/Secret）：Google Gemini API 密钥
  - `GEMINI_MODEL`（可选）：默认 `gemini-3.5-flash-lite`
- **客服限流**：在独立的 Cloudflare Worker 中使用 `workers/chat-limiter/wrangler.toml` 创建 SQLite Durable Object。随后在 Pages 的生产环境配置 Durable Object 绑定 `CHAT_LIMITER`，选择 Worker `poju-chat-limiter` 的 `ChatLimiter` 类。预览环境应绑定独立的 Worker，避免共用生产额度。缺少绑定或限流服务异常时，客服返回中文降级提示并暂停 Gemini 调用。
- **边缘防护与额度**：为 `POST /api/chat` 在 Cloudflare WAF 配置按 IP 的速率规则，覆盖自定义域名入口，使用高于应用软限制的阈值，让一般超限请求收到应用的中文 `429`。Durable Object 默认每 IP 每 UTC 分钟 15 次，全站每日共 200 次 Gemini 调用尝试，`CHAT_DAILY_REQUEST_LIMIT` 在 Worker 端配置，按 UTC 午夜重置。应用返回 `Retry-After`。同时在 Gemini 项目设置供应商侧的配额，覆盖同一密钥的其他调用入口。
- **维护知识库**：修改 `kb/knowledge.md` 后，运行以下 Node 命令一键同步更新 `functions/_kb.js`（Pages Functions 运行于 Workers 环境，不直接用 `fs` 读 `.md`）：
  ```powershell
  node scripts/sync-kb.mjs
  # 校验是否一致：
  node scripts/sync-kb.mjs --check
  ```

## 版本记录

- V1.8.10（2026-12-02）：极简清理升级：删除闲置云端接口 `functions/api/x-reply.js` 及对应无用测试，缩减接口暴露面；在首页「破局西语」听打软件模块下预留一行克制引导入口「看 6 分钟新手视频教程（YouTube）」（暂链向 YouTube 频道页）；保持其他页面与 AI 客服功能不变。
- V1.8.9（2026-12-01）：新增无状态云端接口 `functions/api/x-reply.js`（`POST /api/x-reply` + `OPTIONS` CORS 预检），复用现有 `GEMINI_API_KEY` 为「X 助手 Chrome 插件」提供免费开箱即用草稿生成能力；内置严格长度校验（正文 ≤ 1,500 字、人设/规则/样本总长 ≤ 3,000 字）、话题预过滤、按 IP 保守限流与 429 统一友好降级提示，并补齐单元测试；未改动现有 `/api/chat` 与官网前端。
- V1.8.8（2026-11-30）：转化文案与链接细节收口：词包弹窗购买按钮动态渲染支付方式、币种与准确金额（`¥68`/`¥98` 与 `US$9.90`/`US$14.90`），补充「海内外为同一份词包、内容完全相同，仅按支付方式选择渠道」及防重复付款提示；为 X 长文链接补充「需登录 X 查看」提示并并列站内 `/learn/` 免费指南入口；统一全站购买入口 `utm_source=christmas52077.com`；将 `transformer.gg` 入口明确标注为「商务赞助 / 推广合作」。
- V1.8.7（2026-11-30）：按审计建议收口文案与安全细节：拆清海内外双渠道（Gumroad 按地区换算当地币种与最终金额，通过订单邮件与下载页交付；爱发电支持微信支付/支付宝与快捷登录，自动回复发放百度网盘下载链接与提取码）；优化数字商品退款与售后表述并同步至 `kb/knowledge.md` 与 `functions/api/chat.js`；为词包区底部汇总与弹窗购买按钮补充轻量 `utm_source` / `utm_medium` 来源标识；在 `_headers` 补充 `Permissions-Policy: camera=(), microphone=(), geolocation=()`。
- V1.8.6（2026-11-30）：「按场景选词包」交互升级：将 3 张词包卡片改造为可点击交互卡片（悬停微浮起与右下角「查看详情与购买 →」提示）；点击任意卡片弹出适配深浅色模式与移动端 `390×844` 的详情弹窗（支持点击遮罩、右上角 `×` 与 `Esc` 关闭），完整展示交付明细、随包附赠 1 页《买家导入与使用指南》、后续勘误权益、海内外双价及爱发电/Gumroad 并列主按钮；同步保留原折叠明细与汇总双按钮。
- V1.8.5（2026-11-30）：正式域名切换与国内爱发电支付通道封版：全站由 Pages 默认域名切换至正式自定义域名 `https://christmas52077.com/` 与 `https://es.christmas52077.com/`（含 canonical、OG、JSON-LD、`sitemap.xml`、`robots.txt`、`functions/api/chat.js`、`kb/knowledge.md`）；补充 YouTube (@christmas52077) 入口；「按场景选词包」并列接入爱发电国内支付通道（微信/支付宝，¥68 / ¥68 / ¥98，自动发百度网盘链接免翻墙直连），词包文案统一调整为「拉美实战（含一线实景 120 条）」；更新 AI 客服与口音胶囊为「内置 5 国 6 种离线 AI 合成音色，手机和电脑点开即听，无需额外下载系统语音包」。
- V1.8.4（2026-11-30）：收口封版升级：新增轻量 `/now/` 页面并接入全站导航与 `sitemap.xml`；首页增加「3 步阶梯」路径卡与「新手怎么开始（3 步必看）」目标分流卡，统一工具出处说明为「基于开源项目改造的免费西语听打工具」；破局助手升级为欢迎语下方 5 个高频 FAQ 快捷胶囊（本地直出、零 API 消耗与零延迟），收紧 System Prompt（120–180 字、严格依据 KB、统一引导 `去 X 私信站长 (@christmas52077)`）；全站红线复查与自动化回归全部通过。
- V1.8.3（2026-11-30）：P0 全站替换旧 Gumroad 账号为 `christmas52077.gumroad.com`（`wvvxw` / `lfxncu`）；购买区补充美元计价与当地货币自动换算提示；破局助手新增越界/无法回答时自动附带「去 X 私信站长」与抽屉底部常驻人工入口，修复输入框发送后字数计数器偶发不清零问题；提高全部 4 个页面深色模式顶栏主题切换图标对比度并修复 `/learn/` 子页面 `#icon-sun` 静态 `hidden` 隐患；统一「听打软件」品牌与「自动档」写法。
- V1.8.2（2026-11-29）：更新首页 Hero 主副标题及 Meta 描述文案。
- V1.8.1（2026-11-29）：收口优化：顶部/页脚「问答」直达 `#faq`（保留 `#about` 深链接可用），修复嵌套 `#guides` 区块的滚动监听高亮 Bug；手机端（390×844）将 50 条试读词包卡与 35+ 手册卡改为显式左对齐按钮+右避让，与右下角悬浮客服互不遮挡；云端破局助手新增 5 类高频问题（选版、退款、国内支付、语音设置、词包导入）精准静态短答与 429 限流优先匹配+输入保留，收紧提示词（1 句结论 + 最多 3 个步骤、越界礼貌 1 句结束）并上线后端清洗器（统一「软件设置」、链接去重、清除裸列表符）与前端语义化列表渲染。
- V1.8.0（2026-11-29）：面向 390×844 手机首屏与快速扫读重做信息架构：首屏精简标题并接入真实 `factura` 互动翻卡，仅保留「打开免费听打 ↗」主按钮；重构 01–05 板块顺序（听打工具 + 高保真 `café` 练习示例 → 50 条试读含手机端先显 1 题展开其余 3 题 → 3 个 US$9.90/US$14.90 词包与折叠明细 → 作者与短标题实战指南 → 精力手册、常用工具含 ZeroSTUDY 校正、5 条合并问答）；修复 `[id]` `scroll-margin-top` 锚点遮挡与深浅色单图标切换，手机端右下角破局助手收为 48px 圆形悬浮钮；升级云端提示词（2–4 句先给结论、仅附 1–2 个中文标签链接）、IME 统一码点计数与隐私告知，并同步更新 `kb/knowledge.md` 与 `functions/_kb.js`。
- V1.7.2（2026-11-29）：全站面向普通用户文案去技术化与视觉精简：去掉前端可见的裸域名、文件大小（KB）、`V2.1.1` / `PWA` / `UTF-8 带 BOM` / `纯静态页面` / `rel="sponsored noopener"` 说明文字，统一用「电子词包 / 词包」替代前端可见的 `CSV`；删除 4 题翻卡下方重复下载按钮；将右下角「问问破局助手」悬浮按钮整体放大约 20%，更新快捷提问与欢迎语；同步精简 `kb/knowledge.md`（补充默认严格校验重音与一键切换自然女声/男声说明，后台保留 CSV 同义词检索）并同步 `functions/_kb.js`。
- V1.7.1（2026-11-29）：修复客服气泡 URL 正则吞进中文括号/标点与行内反引号残留渲染 Bug，优化抽屉底部输入区与字数统计间距；后端升级为动态同源放行（无缝适配未来自定义域名）、精炼系统提示词与防注入护栏、429/异常返回结构化兜底链接；新增 `scripts/sync-kb.mjs` 单源同步脚本与 `tests/assistant.test.mjs` 全量单元测试。
- V1.7.0（2026-11-29）：接入「云端知识库 AI 客服（破局助手）」：新增 `kb/knowledge.md` 与无 `fs` 依赖的 `functions/_kb.js`；新增 Cloudflare Pages Function `functions/api/chat.js`（仅 `POST`、校验同源 Origin/Referer、单条 ≤ 200 字、最多保留 4 轮上下文、限流与未配置密钥友好降级、对接 Gemini API）；全站首页与 `/learn/` 指南页接入极简暖米色悬浮客服气泡与 3 个高频快捷提问胶囊。
- V1.6.0（2026-11-28）：全站主域名切换至 Pages 默认域名；首屏大幅减字并按优先级重排 3 个直达 CTA 与 7 大板块顺序；预留「30 秒实操演示视频」隐藏折叠占位；调整听打工具介绍口径，保持低调务实说明；「常用工具」重排为 2×2 对称网格并充实 2 行介绍；更新真诚版「关于我」；修复 `/learn/` 指南页 `.tldr` 内强调词异常换行缩进的 CSS Bug。
- V1.5.0（2026-11-28）：接入听打软件 V2.1.1（Pages 默认域名）；同步修订版词包参数；恢复品牌合作入口；新增 2 篇 `/learn/` 静态实战指南并更新 `sitemap.xml`；新增 `_headers`。
- V1.4（2026-11-28）：新增开篇速览、CSV 4 条主动回忆预览、版本对比表与 `/learn/` 入门页。
- V1.3（2026-11-28）：免费区新增 50 条试读包 CSV 下载卡；常用工具按场景分组；顶部导航滚动高亮；FAQ 与 JSON-LD 同步。
- V1.2（2026-11-28）：下线未完成的网页工具入口；新增站内「常用工具」；小屏适配、主题按钮 44×44、首绘前恢复主题；Product JSON-LD、meta 摘要、robots.txt、sitemap.xml。
- V1.1：去掉使用说明浮层，补三行关于我与完整 OG，社交只保留 X 和 Bluesky。
