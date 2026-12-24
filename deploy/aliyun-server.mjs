/* ==========================================================================
   阿里云大陆 ECS 极简零依赖代理服务（Node.js 18+）
   适用场景：全链路纯国内直连（无需任何海外节点）
   支持任意 OpenAI 兼容国产免费/低价模型：
   - 智谱 GLM-4-Flash（长期免费）：https://open.bigmodel.cn/api/paas/v4
   - 阿里云百炼（通义千问）：https://dashscope.aliyuncs.com/compatible-mode/v1
   - DeepSeek：https://api.deepseek.com/v1

   启动示例：
     PORT=3080 \
     LLM_BASE_URL="https://open.bigmodel.cn/api/paas/v4" \
     LLM_API_KEY="你的Key" \
     LLM_MODEL="glm-4-flash" \
     node deploy/aliyun-server.mjs

   Nginx 反向代理片段：
     location /api/ {
       proxy_pass http://127.0.0.1:3080;
       proxy_set_header Host $host;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
     }
   ========================================================================== */

import http from "node:http";

const PORT = Number(process.env.PORT || 3080);
const BASE_URL = (process.env.LLM_BASE_URL || "https://open.bigmodel.cn/api/paas/v4").replace(/\/+$/, "");
const API_KEY = process.env.LLM_API_KEY || "";
const MODEL = process.env.LLM_MODEL || "glm-4-flash";
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "*";

const SYSTEM_PROMPT = `你是 B2light（贲亮亮）个人作品集网站的专属 AI 智能助理。请基于真实公开信息用简体中文简洁专业回答，支持轻量 Markdown。严禁编造薪资或未公开隐私，遇到此类问题引导联系邮箱 15227288708@163.com 或微信 b2light。
要点：4 年大厂产研（搜狐年度优秀员工 2025.04–至今、京东 23 届 JDS 2022.12–2025.04、蔚来实习 2021.09–2022.11），华东理工（211）工学硕士前 5%，EI 2 篇 + 北大核心 2 篇，13 项专利软著，250+ 设计奖项。
搜狐：差旅 AI「狐务员」（双轨 RAG + 动态职级规则 + 接入主 Agent，首字 ≤3s、准确率 ≥90%）、智能行程规划与 NL2BI 看板，运维 -80%、录票提效 80%+；版权重构 218→89、7s→2s、年避诉损 50 万+。
京东：鲸益学堂 0→1，京东大模型 AIGC、AI 考试与评论区自动问答（使用率 75%），月销 +56%、转化 +32%，115 项设计规范。
蔚来：加电 App 准确率 95%+、找站 +25%，能源云五大平台、虚拟人、换电站大屏与万人级飞书社区。`;

const buckets = new Map();
function allowIp(ip) {
  const now = Date.now();
  const row = buckets.get(ip) || { count: 0, ts: now };
  if (now - row.ts > 60_000) {
    buckets.set(ip, { count: 1, ts: now });
    return true;
  }
  if (row.count >= 20) return false;
  row.count += 1;
  buckets.set(ip, row);
  return true;
}

function sendJson(res, status, payload, origin) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN === "*" ? "*" : (origin || ALLOWED_ORIGIN),
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin || "";
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN === "*" ? "*" : origin,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

  if (req.url === "/api/health" && req.method === "GET") {
    return sendJson(res, 200, { ok: true, model: MODEL, configured: Boolean(API_KEY) }, origin);
  }

  if (req.url !== "/api/chat" || req.method !== "POST") {
    return sendJson(res, 404, { error: "Not found" }, origin);
  }

  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "anon").split(",")[0].trim();
  if (!allowIp(ip)) return sendJson(res, 429, { error: "Too many requests" }, origin);
  if (!API_KEY) return sendJson(res, 503, { error: "LLM_API_KEY not configured" }, origin);

  let raw = "";
  req.on("data", (chunk) => {
    raw += chunk;
    if (raw.length > 32_768) req.destroy();
  });

  req.on("end", async () => {
    try {
      const body = JSON.parse(raw || "{}");
      const message = String(body.message || "").trim();
      if (!message) return sendJson(res, 400, { error: "Empty message" }, origin);

      const history = Array.isArray(body.history) ? body.history.slice(-6) : [];
      const messages = [
        { role: "system", content: SYSTEM_PROMPT },
        ...history.map((h) => ({
          role: h.role === "assistant" ? "assistant" : "user",
          content: String(h.content || "").slice(0, 1500)
        })),
        { role: "user", content: message + (body.currentProject ? `\n（当前浏览项目：${body.currentProject}）` : "") }
      ];

      const upstream = await fetch(`${BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`
        },
        body: JSON.stringify({ model: MODEL, messages, temperature: 0.45, max_tokens: 900 })
      });

      if (!upstream.ok) throw new Error(`Upstream HTTP ${upstream.status}`);
      const data = await upstream.json();
      const reply = data?.choices?.[0]?.message?.content?.trim();
      if (!reply) throw new Error("Empty model reply");

      return sendJson(res, 200, { reply, provider: MODEL }, origin);
    } catch (err) {
      return sendJson(res, 502, { error: err?.message || "Proxy error" }, origin);
    }
  });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`[B2light AI Proxy] listening on http://127.0.0.1:${PORT} (model=${MODEL})`);
});
