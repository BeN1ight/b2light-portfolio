# B2light — 产品经理个人官网与作品集（Apple Liquid Glass 纯静态独立版）

基于 Apple Liquid Glass 设计语言构建的产品经理个人主页与全站离线作品集，已完整脱离原 WordPress 站点，支持 GitHub Pages / Vercel / Cloudflare Pages 直接部署或本地浏览器直接打开浏览。

## 目录结构

- `index.html`：个人官网首页（概览指标、互动职业时间轴、京东 & 蔚来产研履历、分段项目筛选、250+ 荣誉与专利检索、`⌘K` 快速索引、深空钛金属/浅色银白主题切换）
- `projects/`：完整重建的 **33 个** Apple Liquid Glass 静态详情与项目合集页（含京东 8 项、蔚来 9 项、其他工业/展板/插画/动效 10 项及代表作品详图页，支持沉浸长图连看/玻璃卡片切换与原生灯箱缩放）
- `assets/projects/`：全站 **299+ 张** 高清设计详图与封面（已统一优化为本地 `.webp`）
- `assets/papers/`：4 篇学术论文完整 PDF 原档
- `styles/` & `scripts/`：设计系统样式表与无依赖交互引擎
- `vercel.json` & `_redirects`：预置 Clean URLs、静态资源缓存及原 WordPress 中文路径 `301` 重定向规则
