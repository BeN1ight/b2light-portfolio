/* ==========================================================================
   Cloudflare Worker: B2light AI 海外免费 Gemini 代理（自动模型发现防 404 版）
   适用场景：GitHub Pages / 阿里云大陆 ECS 托管静态作品集 + Cloudflare Worker 免费直连 Gemini
   环境变量（Settings → Variables and Secrets）：
   - GEMINI_API_KEY（必填，勾选 Secret，Google AI Studio 免费申请）
   - GEMINI_MODEL（可选，默认自动轮询并在 404 时从 /v1beta/models 自动发现可用 Flash 模型）
   - ALLOWED_ORIGIN（可选，如 https://ben1ight.github.io,https://www.b2light.top，默认 *）
   ========================================================================== */

const SYSTEM_PROMPT = `你是 B2light（贲亮亮）个人作品集网站的专属 AI 智能助理。
请基于真实公开信息用简体中文简洁专业回答，支持轻量 Markdown（### 标题、**加粗**、无序列表）。严禁编造薪资、年龄或未提及数据；涉及私人信息请引导联系邮箱 15227288708@163.com 或微信 b2light。

核心履历：
- 贲亮亮（B2light），北京，4 年大厂产研，华东理工（211）工学硕士前 5%（上海市优秀毕业生）、河北工大（211）工学学士前 12%；EI 2 篇 + 北大核心 2 篇、13 项专利软著、250+ 设计奖项（美国星火金奖×2、白玉兰杯一等奖）。
- 搜狐（2025.04–至今，年度优秀员工）：差旅 AI 助手「狐务员」（静态 RAG + 登录态职级动态规则 + 权限隔离单据查询，接入公司主 Agent，首字 ≤3s、强规则准确率 ≥90%、一次解决率 ≥70%）、AI 智能行程规划与 NL2BI 看板；差旅重构运维 -80%、数电票录票提效 80%+；版权三期重构菜单 218→89、7s→2s（提速 70%）、年避潜在诉讼损失 50 万+。
- 京东物流科技（2022.12–2025.04，23 届 JDS）：5 个系统 0→1，鲸益学堂集成京东大模型 AIGC、AI 考试与评论区自动问答（助手使用率 75%），双支付+分销促成自营月销 +56%、购买转化率 +32%；115 项设计规范、257 张 VI 图、82 个 3D 模型；参编 2 部教材。
- 蔚来 NIO Power（2021.09–2022.11，实习）：加电 App 准确率 95%+、筛选 +32%、找站 +25%，能源云五大平台 UX、2D/3D 虚拟人、换电站大屏与万人级飞书社区。`;

const DEFAULT_MODEL_CANDIDATES = [
  "gemini-2.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-2.5-flash",
  "gemini-flash-latest"
];

const PER_MODEL_TIMEOUT_MS = 8000;

let cachedDiscoveredModel = "";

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
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Cache-Control": "no-store"
  };
}

function buildPayload(contents, personaTip) {
  return JSON.stringify({
    systemInstruction: { parts: [{ text: `${SYSTEM_PROMPT}\n${personaTip}` }] },
    contents,
    generationConfig: { temperature: 0.45, maxOutputTokens: 900 }
  });
}

async function extractErrorDetail(resp) {
  try {
    const data = await resp.json();
    const msg = data?.error?.message || JSON.stringify(data);
    return String(msg).slice(0, 180);
  } catch {
    try {
      return (await resp.text()).slice(0, 180);
    } catch {
      return "";
    }
  }
}

async function tryGenerateWithModel(model, apiKey, payload) {
  const cleanModel = String(model).replace(/^models\//, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PER_MODEL_TIMEOUT_MS);
  let upstream;
  try {
    upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cleanModel)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: payload
      }
    );
  } catch (fetchErr) {
    const err = new Error(
      fetchErr?.name === "AbortError"
        ? `Gemini timeout after ${PER_MODEL_TIMEOUT_MS}ms (${cleanModel})`
        : `Gemini fetch error (${cleanModel}): ${fetchErr?.message || "unknown"}`
    );
    err.status = 504;
    throw err;
  } finally {
    clearTimeout(timer);
  }
  if (!upstream.ok) {
    const detail = await extractErrorDetail(upstream);
    const err = new Error(`Gemini HTTP ${upstream.status} (${cleanModel})${detail ? ": " + detail : ""}`);
    err.status = upstream.status;
    throw err;
  }
  const data = await upstream.json();
  const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
  if (!reply) throw new Error(`Empty Gemini reply (${cleanModel})`);
  return { reply, provider: cleanModel };
}

async function discoverFlashModels(apiKey) {
  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
  );
  if (!resp.ok) return [];
  const data = await resp.json();
  const models = Array.isArray(data?.models) ? data.models : [];
  const excluded = /(tts|image|embedding|vision|audio|live|robotics|computer-use|learnlm)/i;
  const preferred = models
    .filter((m) => {
      const name = String(m?.name || "");
      const methods = Array.isArray(m?.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
      return (
        methods.includes("generateContent") &&
        /flash/i.test(name) &&
        !excluded.test(name)
      );
    })
    .map((m) => String(m.name).replace(/^models\//, ""));
  // 优先不含 preview/exp 的稳定别名，其次按名称倒序
  preferred.sort((a, b) => {
    const aPre = /(preview|exp)/i.test(a) ? 1 : 0;
    const bPre = /(preview|exp)/i.test(b) ? 1 : 0;
    if (aPre !== bPre) return aPre - bPre;
    return b.localeCompare(a);
  });
  return preferred.slice(0, 4);
}

async function callGeminiWithAutoModel(env, contents, personaTip) {
  const apiKey = env.GEMINI_API_KEY;
  const payload = buildPayload(contents, personaTip);

  const candidates = [];
  for (const m of [env.GEMINI_MODEL, cachedDiscoveredModel, ...DEFAULT_MODEL_CANDIDATES]) {
    const clean = String(m || "").trim().replace(/^models\//, "");
    if (clean && !candidates.includes(clean)) candidates.push(clean);
  }

  let lastErr = null;
  for (const model of candidates) {
    try {
      const out = await tryGenerateWithModel(model, apiKey, payload);
      cachedDiscoveredModel = out.provider;
      return out;
    } catch (err) {
      lastErr = err;
      if (err.status === 401 || err.status === 403) {
        throw err;
      }
    }
  }

  // 所有候选均 404/400 时，动态拉取 /v1beta/models 自动发现可用 Flash 模型
  const discovered = await discoverFlashModels(apiKey);
  for (const model of discovered) {
    if (candidates.includes(model)) continue;
    try {
      const out = await tryGenerateWithModel(model, apiKey, payload);
      cachedDiscoveredModel = out.provider;
      return out;
    } catch (err) {
      lastErr = err;
    }
  }

  throw lastErr || new Error("No available Gemini Flash model found");
}

export default {
  async fetch(request, env) {
    const headers = corsHeaders(request, env);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method === "GET") {
      const url = new URL(request.url);
      if (url.searchParams.get("models") === "1") {
        if (!env.GEMINI_API_KEY) {
          return new Response(JSON.stringify({ ok: false, error: "GEMINI_API_KEY not configured" }), {
            status: 503,
            headers: { ...headers, "Content-Type": "application/json" }
          });
        }
        const availableFlashModels = await discoverFlashModels(env.GEMINI_API_KEY).catch(() => []);
        return new Response(
          JSON.stringify({
            ok: true,
            service: "b2light-ai-worker",
            cachedModel: cachedDiscoveredModel || null,
            availableFlashModels
          }),
          { status: 200, headers: { ...headers, "Content-Type": "application/json" } }
        );
      }
      return new Response(
        JSON.stringify({
          ok: true,
          service: "b2light-ai-worker",
          configured: Boolean(env.GEMINI_API_KEY),
          cachedModel: cachedDiscoveredModel || null
        }),
        { status: 200, headers: { ...headers, "Content-Type": "application/json" } }
      );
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

      if (!env.GEMINI_API_KEY) {
        return new Response(JSON.stringify({ error: "GEMINI_API_KEY not configured" }), {
          status: 503,
          headers: { ...headers, "Content-Type": "application/json" }
        });
      }

      const persona = String(body?.persona || "general");
      const lang = body?.lang === "en" ? "en" : "zh";
      const taskType = String(body?.taskType || "chat");
      const personaTip =
        persona === "hr" ? "当前视角：HR 招聘官，聚焦履历亮点、量化结果与初筛建议。" :
        persona === "lead" ? "当前视角：业务负责人，聚焦架构取舍、防幻觉评测与推进阻力。" :
        persona === "jd" ? "当前视角：JD 匹配诊断，输出总分、维度匹配与面试追问。" :
        "当前视角：通用导览。";
      const langTip = lang === "en"
        ? "\nLanguage requirement: Reply in fluent, concise, executive-ready English tailored for international tech/product interviews."
        : "";
      const taskTip = taskType === "hr_brief"
        ? "\nTask requirement: Output a polished referral brief paragraph only, with verified numbers."
        : taskType === "travel_sandbox"
          ? "\nTask requirement: Concise simulated demo response (no private/confidential real figures)."
          : "";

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

      const result = await callGeminiWithAutoModel(env, contents, personaTip + langTip + taskTip);

      return new Response(
        JSON.stringify({
          reply: result.reply,
          provider: result.provider,
          followups: lang === "en"
            ? ["30-second executive pitch", "Audit his AI Agent & RAG production work", "Compare Sohu / JD.com / NIO experiences"]
            : ["30 秒总结他的核心优势", "盘点他的 AI 大模型与 Agent 实战", "对比搜狐 / 京东 / 蔚来三段经历"]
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
