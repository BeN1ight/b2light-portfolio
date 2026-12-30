# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **主要访客**：互联网/AI 大厂产品总监与业务面试官。处于简历初筛或面试前 30–90 秒深度评估场景，核心任务是快速验证候选人是否兼具最前沿的审美判断力与复杂企业级系统/AI 产品落地能力，从而决定是否推进深度沟通。
- **次要访客**：HR、猎头与行业同行。

## Product Purpose

展示 B2light（工业设计工程硕士转型大厂资深产品经理）的真实作品集与履历证据，以一线审美水准与可验证的复杂系统落地成果，促成面试邀约或深度产品交流。

## Positioning

区别于普通产品经理文字简历或模板化作品集，该站点以 422 份真实软硬件/界面/3D 资产、35 个跨软硬件案例（16 年视频版权老系统重构、企业差旅重构与多 Agent 矩阵、ERP-Design 设计规范官网、京东商业化教学平台、蔚来智能补能产品）、4 篇学术论文及内置 B2light AI 2.0 助理，直观证明“科班工业设计审美 + 复杂企业系统架构与 AI 落地”的稀缺复合力。

## Operating Context

- 以桌面端办公/会议室显示器为主要使用场景（面试官高频审阅），同时完整适配移动端快速浏览。
- 支持纯静态托管（GitHub Pages / Vercel / Cloudflare）及本地 `file://` 直接打开；内置 `/api/chat.js` 驱动 B2light AI 2.0 助理。

## Capabilities and Constraints

- **必须保留的核心资产与能力**：
  - 全部真实履历数据、公司经历、量化指标与 35 个作品子页（`projects/*.html`）；
  - 4 篇学术论文 PDF（`assets/papers/*.pdf`）与 250+ 奖项/13 项专利软著清单检索；
  - B2light AI 2.0 全站智能助理完整功能（抽屉/全屏切换、四大视角、JD 匹配诊断、项目总结、溯源卡片）；
  - 站内快速索引（⌘K/Ctrl+K）、作品分类筛选、一键复制联系（邮箱 `15227288708@163.com` / 微信 `b2light`）。
- **技术约束**：纯静态 HTML/CSS/Vanilla JS 架构，不引入重型构建框架，保证静态托管与本地 `file://` 双兼容。
- **明确允许的重构突破**：
  - 不强制保留原有深浅双主题切换；
  - 不强制保留首页 3D 卡通人物形象（可用真实作品与交互展品主导首屏）；
  - 彻底摒弃现有 Apple Liquid Glass 暗色毛玻璃视觉世界；
  - 允许全面重写并精炼全站文案以去除 AI 味，但严禁虚构或篡改任何真实经历、机构名与量化数据。

## Brand Commitments

- **品牌标识**：`B2light`（`b2light.top`）。
- **表达语调（Voice）**：克制、准确、有设计人分寸感的中文表达；拒绝 AI 套话、公文腔排比与空洞热词，直接呈现问题、取舍与结果。
- **用户锁定视觉方向**：遵循正宗 Apple Liquid Glass（iOS 26 / macOS Tahoe HIG）光学与动效语言，保留浅色日光清透与深空暗夜双主题，主打真正晶体透明的玻璃控制层与苹果系统级底部 Tab / 按钮滑动液态玻璃弹性动效。

## Evidence on Hand

- 首页与全站数据注册表：`index.html`、`scripts/main.js`、`scripts/ai-knowledge.js`；
- 搜狐旗舰深度案例：`projects/sohu-travel.html`、`projects/sohu-copyright.html`，以及公开可访问的 ERP-Design 设计规范官网（`https://erpwebstatic.bjcnc.scs.sohucs.com/erp/erp-design/newest/index.html`）；
- 京东项目合集（`projects/jd.html` 及 6 个子页）、蔚来项目合集（`projects/nio.html` 及 8 个子页）、工业硬件与视觉作品（19 个子页）；
- `assets/` 目录下 422 份真实图片/SVG/PDF 资产（含 4 篇论文 PDF）。

## Product Principles

1. **作品与事实先于自我标榜**：让真实界面、硬件实体、系统结构与前后对比直接说话。
2. **最前沿的当代审美即产品力**：每一处排版比例、留白节奏与交互手感都体现工业设计科班的精准与克制，彻底去 AI 模板味。
3. **去 AI 味的真实人话**：删除修饰性套话，用具体问题、关键决策和可核验结果组织文字。
4. **30 秒高信噪比扫描 + 可下钻深度**：首屏一眼立住辨识度，同时用实用且炫酷的交互支撑面试官下钻细节。
5. **全站统一语法**：首页、35 个作品子页与 B2light AI 助理共享一套完整的视觉与交互体系。

## Accessibility & Inclusion

保证键盘导航可达、正文对比度 ≥ 4.5:1、遵循 `prefers-reduced-motion` 并完整适配桌面端与移动端视口。
