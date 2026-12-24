# B2light AI 智能问答部署与迁移指南

你的作品集已经内置了 **「混合双引擎」架构**：
- **默认零成本开箱即用**：不配任何 Key、不部署任何后端，GitHub Pages / 阿里云纯静态 Nginx / 本地双击打开都能完整运行（含 35 个作品解读、四大视角切换、能力维度条、JD 匹配度诊断与可溯源引用卡片）。
- **随时一键升级真 AI**：只需改 [scripts/ai-config.js](../scripts/ai-config.js) 里的 `apiEndpoint` 一行配置，自由提问与 JD 诊断即可无缝切换到云端大模型（预设问题仍走本地零延迟秒答，且云端报错自动静默降级）。

---

## 阶段一：GitHub Pages 纯静态即刻上线（当前状态）

1. 直接推送当前仓库到 GitHub Pages 即可生效，**无需任何配置**。
2. 所有访客都能使用：
   - 右下角悬浮液态玻璃胶囊 **「问问 AI」**
   - 顶部快捷键 **`⌘K` / `Ctrl K`**（搜项目 + 直接问 AI）
   - 首页每张项目卡片底部 **「✦ AI 总结」**
   - 全部 35 个 `projects/*.html` 详情页顶栏 **「✦ AI 总结」**
   - 抽屉 / 全屏双形态切换、4 大视角（通用 / HR 招聘官 / 业务负责人 / JD 匹配诊断）

---

## 阶段二：3 分钟白嫖官方免费 Gemini API（不依赖个人订阅）

> Google 消费级网页版订阅不包含 API 额度，但用你的 Google 账号在 **Google AI Studio**（`https://aistudio.google.com`）可直接免费申请 API Key（**免绑卡**）。

### 方式 A：Vercel 一键代理（最省事）
1. 在 Vercel 导入本 GitHub 仓库（仓库已内置 [api/chat.js](../api/chat.js) 和 [vercel.json](../vercel.json)）。
2. 进入 **Settings → Environment Variables**，添加：
   - `GEMINI_API_KEY` = 你在 AI Studio 申请的免费 Key
   - `ALLOWED_ORIGIN` = `*`（正式上线后可改为你的域名，如 `https://www.b2light.top,https://你的用户名.github.io`）
   - *(可选兜底)* `OPENAI_COMPAT_API_KEY` / `OPENAI_COMPAT_BASE_URL` / `OPENAI_COMPAT_MODEL`
3. 部署完成后得到地址：`https://你的项目.vercel.app/api/chat`。
4. 把它填入 [scripts/ai-config.js](../scripts/ai-config.js) 的 `apiEndpoint`，提交推送即可。

### 方式 B：Cloudflare Workers 免费代理（配合阿里云大陆站最推荐 ⭐）
1. 登录 Cloudflare Dashboard → **Workers & Pages → Create Worker**。
2. 粘贴 [deploy/cloudflare-worker.js](../deploy/cloudflare-worker.js) 的全部内容并部署。
3. 在 **Settings → Variables** 添加 Secret 变量 `GEMINI_API_KEY`（可选 `ALLOWED_ORIGIN`）。
4. 绑定一个自定义子域名（如 `ai.b2light.top`），避免默认 `workers.dev` 在国内部分网络下波动。
5. 将 `https://ai.b2light.top` 填入 `scripts/ai-config.js` 的 `apiEndpoint`。

---

## 阶段三：迁移到阿里云中国大陆 ECS 服务器

> **避坑提醒**：阿里云大陆节点（北京/杭州/上海等）无法直连 Google Gemini；阿里云香港 IP 也被 Gemini 地区限制。因此建议二选一：

### 方案 A：动静分离（0 元继续白嫖免费 Gemini，最推荐 ⭐）
- **阿里云 ECS Nginx**：托管全部静态网页（国内访问极速、备案域名稳定）；
- **Cloudflare Worker（或 Vercel）**：只负责转发 `/api/chat` 去调用免费 Gemini API；
- 前端 `scripts/ai-config.js` 的 `apiEndpoint` 指向你的 Worker 地址即可，**完全不用在 ECS 上维护 Node 进程**。

### 方案 B：全链路纯国内（不依赖任何海外节点）
1. 申请一个国内免费/超低价模型的 OpenAI 兼容 Key（如 **智谱 `glm-4-flash`** 长期免费、**阿里云百炼 Qwen** 或 **DeepSeek**）。
2. 在 ECS 上用 Node.js 18+ 启动仓库内置的 [deploy/aliyun-server.mjs](../deploy/aliyun-server.mjs)：
   ```bash
   PORT=3080 \
   LLM_BASE_URL="https://open.bigmodel.cn/api/paas/v4" \
   LLM_API_KEY="你的Key" \
   LLM_MODEL="glm-4-flash" \
   node deploy/aliyun-server.mjs
   ```
   （生产环境建议配合 `pm2` 或 `systemd` 守护进程。）
3. 在 Nginx 站点配置里加上反向代理：
   ```nginx
   location /api/ {
     proxy_pass http://127.0.0.1:3080;
     proxy_set_header Host $host;
     proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
   }
   ```
4. 将 `scripts/ai-config.js` 的 `apiEndpoint` 改为 `"/api/chat"` 即可生效，前端 UI 零改动！

---

## 小技巧：上线前临时测试接口

点击网页右下角 **「问问 AI」** → 点击标题栏旁的 **「本地智库 · 零延迟」** 状态胶囊，可以直接输入任意接口地址并保存在当前浏览器中测试，满意后再写进 `scripts/ai-config.js` 正式发布。
