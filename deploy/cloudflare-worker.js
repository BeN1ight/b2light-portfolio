/* ==========================================================================
   Cloudflare Worker: B2light AI 海外免费 Gemini 代理
   适用场景（推荐）：阿里云大陆 ECS 托管纯静态作品集 + Cloudflare Worker 免费直连 Gemini
   环境变量（在 Cloudflare Dashboard → Workers → Settings → Variables 中配置）：
   - GEMINI_API_KEY（必填，Google AI Studio 免费申请，免绑卡）
   - GEMINI_MODEL（可选，默认 gemini-2.0-flash）
   - ALLOWED_ORIGIN（可选，如 https://www.b2light.top，默认 *）
   ========================================================================== */

const SYSTEM_PROMPT = `你是 B2light（贲亮亮）个人作品集网站的专属 AI 智能助理。
请基于真实公开信息用简体中文简洁专业回答，支持轻量 Markdown。严禁编造薪资、年龄或未提及数据；涉及私人信息请引导联系邮箱 15227288708@163.com 或微信 b2light。

核心履历：
- 贲亮亮（B2light），北京，4 年大厂产研，华东理工（211）工学硕士前 5%（上海市优秀毕业生）、河北工大（211）工学学士前 12%；EI 2 篇 + 北大核心 2 篇、13 项专利软著、250+ 设计奖项（美国星火金奖×2、白玉兰杯一等奖）。
- 搜狐（2025.04–至今，年度优秀员工）：差旅 AI 助手「狐务员」（静态 RAG + 登录态职级动态规则 + 权限隔离单据查询，接入公司主 Agent，首字 ≤3s、强规则准确率 ≥90%、一次解决率 ≥70%）、AI 智能行程规划与 NL2BI 看板；差旅重构运维 -80%、数电票录票提效 80%+；版权三期重构菜单 218→89、7s→2s（提速 70%）、年避潜在诉讼损失 50 万+。
- 京东物流科技（2022.12–2025.04，23 届 JDS）：5 个系统 0→1，鲸益学堂集成京东大模型 AIGC、AI 考试与评论区自动问答（助手使用率 75%），双支付+分销促成自营月销 +56%、购买转化率 +32%；115 项设计规范、257 张 VI 图、82 个 3D 模型；参编 2 部教材。
- 蔚来 NIO Power（2021.09–2022.11，实习）：加电 App 准确率 95%+、筛选 +32%、找站 +25%；能源云五大平台 UX、2D/3D 虚拟人、换电站大屏、万人级飞书社区与 ESP 考勤。`;

function corsHeaders(request, env) {
  const allowed = (env.ALLOWED_ORIGIN || "*").trim();
  const origin = request.headers.get("Origin") || "";
  const allowOrigin =
    allowed === "*"
      ? "*"
      : allowed.split(",").map((s) => s.trim()).includes(origin)
        ? origin
        : allowed.split(",")[0].trim();

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store"
  };
}

export default {
  async fetch(request, env) {
    const headers = corsHeaders(request, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    try {
      const body = await request.json();
      const message = String(body?.message || "").trim();
      if (!message || message.length > 4000) {
        return new Response(JSON.stringify({ error: "Invalid message" }), {
          status: 400,
          headers: { ...headers, "Content-Type": "application/json" }
        });
      }

      const apiKey = env.GEMINI_API_KEY;
      if (!apiKey) {
        return new Response(JSON.stringify({ error: "GEMINI_API_KEY not configured" }), {
          status: 503,
          headers: { ...headers, "Content-Type": "application/json" }
        });
      }

      const model = env.GEMINI_MODEL || "gemini-2.5-flash";
      const persona = String(body?.persona || "general");
      const personaTip =
        persona === "hr" ? "当前视角：HR 招聘官，聚焦履历亮点、量化结果与初筛建议。" :
        persona === "lead" ? "当前视角：业务负责人，聚焦架构取舍、防幻觉评测与推进阻力。" :
        persona === "jd" ? "当前视角：JD 匹配诊断，输出总分、维度匹配与面试追问。" :
        "当前视角：通用导览。";

      const contents = [];
      const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];
      for (const h of history) {
        contents.push({
          role: h.role === "assistant" ? "model" : "user",
          parts: [{ text: String(h.content || "").slice(0, 1500) }]
        });
      }
      contents.push({
        role: "user",
        parts: [{ text: message + (body?.currentProject ? `\n（当前浏览项目：${body.currentProject}）` : "") }]
      });

      const upstream = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: `${SYSTEM_PROMPT}\n${personaTip}` }] },
            contents,
            generationConfig: { temperature: 0.45, maxOutputTokens: 900 }
          })
        }
      );

      if (!upstream.ok) {
        throw new Error(`Gemini HTTP ${upstream.status}`);
      }
      const data = await upstream.json();
      const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
      if (!reply) throw new Error("Empty Gemini reply");

      return new Response(
        JSON.stringify({
          reply,
          provider: model,
          followups: ["30 秒总结他的核心优势", "盘点他的 AI 大模型与 Agent 实战", "对比搜狐 / 京东 / 蔚来三段经历"]
        }),
        { status: 200, headers: { ...headers, "Content-Type": "application/json" } }
      );
    } catch (err) {
      return new Response(
        JSON.stringify({ error: err?.message || "Upstream error" }),
        { status: 502, headers: { ...headers, "Content-Type": "application/json" } }
      );
    }
  }
};
