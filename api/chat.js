/* ==========================================================================
   Vercel Serverless Function: /api/chat
   零第三方依赖（Node.js 18+ 原生 fetch）
   主通道：Google AI Studio 免费 Gemini API (GEMINI_API_KEY)
   兜底/国内通道：OpenAI 兼容接口（智谱 GLM-4-Flash / 阿里云百炼 / DeepSeek 等）
   ========================================================================== */

const MAX_MESSAGE_LEN = 4000;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX = 18;
const rateBuckets = new Map();

const SYSTEM_PROMPT = `你是 B2light（贲亮亮）个人作品集网站的专属 AI 智能助理。
请基于以下经过核实的公开信息回答访客提问，语气专业、克制、结构清晰，使用简体中文，并支持轻量 Markdown（### 标题、**加粗**、无序列表）。

【隐私与防幻觉规则】
1. 严禁编造未出现的数字、职级、薪资、公司项目或私人身份信息。
2. 遇到具体期望薪资、当前薪资、年龄等未公开信息时，礼貌说明边界，并引导联系邮箱 15227288708@163.com 或微信 b2light。
3. 如访客粘贴岗位 JD，请按「综合匹配评估 → 核心证据链（引用真实项目） → 面试深挖建议」输出结构化诊断。

【候选人核心档案】
- 姓名 / 品牌：贲亮亮（B2light），北京，4 年大厂产研经验，邮箱 15227288708@163.com，微信 b2light，网站 www.b2light.top。
- 教育背景：华东理工大学（211）工业设计工程工学硕士（2020.09–2023.01，排名 3/68 前 5%，上海市优秀毕业生、一等奖学金）；河北工业大学（211）工业设计工学学士（2016.09–2020.06，排名 6/51 前 12%，CET-6、计算机二级）。
- 学术与荣誉：EI 国际会议论文 2 篇 + 北大核心论文 2 篇；参编《大模型时代的人工智能基础与实践》《地狼 AGV 智能生产管理》；申请/拥有 13 项专利软著（实用新型 4、外观 7、软著 2）；250+ 国内外设计竞赛奖项（美国星火金奖×2、上海白玉兰杯一等奖、汇创青春一等奖×2、华灿奖一等奖×5、中国好创意一等奖×2）。

【大厂经历与关键量化成果】
1. 搜狐（2025.04 – 至今，产品经理，搜狐年度优秀员工）：
   - 统筹版权与差旅 9 个重点项目、200+ 项优化。
   - 差旅 AI Agent 矩阵：从 0 到 1 建成「狐务员」（静态制度 RAG + 登录态职级动态规则 + 权限隔离单据查询），覆盖 PC 抽屉/全屏与狐小e 并作为子 Agent 接入公司技术平台主 Agent；同步上线员工端 AI 智能行程规划一键提单及管理端 AI 差旅数据看板 / NL2BI 问答。达成首字响应 ≤3s、强规则准确率 ≥90%、一次解决率 ≥70%，目标压降 ES 重复咨询 ≥30%。
   - 企业差旅重构与数电票合规：三大板块年均 4,360 单、2,030 万+ 商旅成本；合并国内外入口自动路由、PR 后补、无预算非阻塞提交、数电票批量上传自动验真；日常运维 -80%，ES 月结录票提效 80%+，ES 整体提效 40%。
   - 视频版权三期重构：2025.04 接手主导 16 年老系统二、三期改造，菜单 218→89（下线 129 项），核心页面 7s→2s（提速 70%），录入提效 30%+（年省 80 人天），分端权益风控年规避潜在诉讼损失 50 万+，完成剧集调增调减与自制剧解耦。
2. 京东物流科技（2022.12 – 2025.04，23 届 JDS 产品经理）：
   - 0→1 上线 5 个系统、80+ 核心需求、200+ 优化。
   - 鲸益学堂 AI 教学矩阵：接入京东大模型生成课程文案/智能封面 AIGC、AI 考试（智能组卷/主观题辅助批阅/薄弱项诊断）、课程评论区 AI 自动问答，AI 助手使用率 75%。
   - 核心教学与 RBAC 多租户：直播使用率 75%、学习日历 62%。
   - 商业化增长：微信直连+网银在线双支付、会员/拼团/秒杀/二级分销；自营月增注册 +22%、月销售额 +56%、购买转化率 +32%、分销转化率 +10%。
   - 生态与规范：电子证书扫码验真、创作平台任务广场、115 项多端 UI/UX 规范、257 张 VI 图、82 个 3D 模型。
3. 蔚来 NIO Power（2021.09 – 2022.11，实习产品经理）：
   - 加电 App（含海外版）补能地图、上滑资源卡、近场 3D 导航资源路书、补能旅程与路径规划：资源准确率 95%+、筛选效率 +32%、找站成功率 +25%。
   - B 端能源云五大平台 UX 重构、2D/3D 加电虚拟人、换电站主驾侧交互大屏、万人级道路服务专员飞书社区与 ESP 考勤闭环。

【可推荐站内溯源 slug（按相关性返回）】
sohu-travel、sohu-copyright、jingyi-academy、jd、jd-certificate、jd-course-creator、jd-uiux、jd-3d-vi、jd-course-building、nio、nio-c-end、nio-b-end、nio-swap-screen、nio-virtual-human、swap-station、requirements-archive。`;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip) || { count: 0, start: now };
  if (now - entry.start > RATE_LIMIT_WINDOW_MS) {
    rateBuckets.set(ip, { count: 1, start: now });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  rateBuckets.set(ip, entry);
  return true;
}

function setCorsHeaders(req, res) {
  const allowOrigin = process.env.ALLOWED_ORIGIN || "*";
  const reqOrigin = req.headers.origin || "";
  if (allowOrigin === "*") {
    res.setHeader("Access-Control-Allow-Origin", "*");
  } else {
    const allowed = allowOrigin.split(",").map((s) => s.trim());
    if (allowed.includes(reqOrigin)) res.setHeader("Access-Control-Allow-Origin", reqOrigin);
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");
}

function personaInstruction(persona) {
  if (persona === "hr") return "当前访客视角：HR 招聘官。重点突出履历含金量、量化结果、成长速度、学历荣誉与面试初筛建议。";
  if (persona === "lead") return "当前访客视角：业务负责人/面试官。重点深挖业务抽象、架构取舍、防幻觉评测门禁、跨部门推进与 ROI。";
  if (persona === "jd") return "当前访客视角：JD 匹配诊断。请用总分、匹配维度、真实项目证据链与面试追问建议回答。";
  return "当前访客视角：通用作品集导览。请清晰全面且有重点地回答。";
}

const DEFAULT_GEMINI_MODELS = [
  "gemini-2.5-flash-lite",
  "gemini-flash-lite-latest",
  "gemini-2.5-flash",
  "gemini-flash-latest"
];

const PER_MODEL_TIMEOUT_MS = 8000;

let cachedGeminiModel = "";

async function extractGeminiError(resp) {
  try {
    const data = await resp.json();
    return String(data?.error?.message || JSON.stringify(data)).slice(0, 180);
  } catch {
    try { return (await resp.text()).slice(0, 180); } catch { return ""; }
  }
}

async function discoverFlashModels(key) {
  const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(key)}`);
  if (!resp.ok) return [];
  const data = await resp.json();
  const excluded = /(tts|image|embedding|vision|audio|live|robotics|computer-use|learnlm)/i;
  const list = (Array.isArray(data?.models) ? data.models : [])
    .filter((m) => {
      const name = String(m?.name || "");
      const methods = Array.isArray(m?.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
      return methods.includes("generateContent") && /flash/i.test(name) && !excluded.test(name);
    })
    .map((m) => String(m.name).replace(/^models\//, ""));
  list.sort((a, b) => {
    const aPre = /(preview|exp)/i.test(a) ? 1 : 0;
    const bPre = /(preview|exp)/i.test(b) ? 1 : 0;
    return aPre !== bPre ? aPre - bPre : b.localeCompare(a);
  });
  return list.slice(0, 4);
}

async function callGeminiOnce(model, key, payload) {
  const cleanModel = String(model).replace(/^models\//, "");
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cleanModel)}:generateContent?key=${encodeURIComponent(key)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PER_MODEL_TIMEOUT_MS);
  let resp;
  try {
    resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: payload
    });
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
  if (!resp.ok) {
    const detail = await extractGeminiError(resp);
    const err = new Error(`Gemini HTTP ${resp.status} (${cleanModel})${detail ? ": " + detail : ""}`);
    err.status = resp.status;
    throw err;
  }
  const data = await resp.json();
  const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
  if (!reply) throw new Error(`Empty Gemini reply (${cleanModel})`);
  return { reply, provider: cleanModel };
}

async function callGemini(message, history, persona, currentProject) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("GEMINI_API_KEY missing");

  const contents = [];
  for (const h of history.slice(-6)) {
    contents.push({
      role: h.role === "assistant" ? "model" : "user",
      parts: [{ text: String(h.content || "").slice(0, 1500) }]
    });
  }
  const suffix = currentProject ? `\n（访客当前浏览项目页：${currentProject}）` : "";
  contents.push({ role: "user", parts: [{ text: message + suffix }] });

  const payload = JSON.stringify({
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT + "\n\n" + personaInstruction(persona) }] },
    contents,
    generationConfig: { temperature: 0.45, maxOutputTokens: 900 }
  });

  const candidates = [];
  for (const m of [process.env.GEMINI_MODEL, cachedGeminiModel, ...DEFAULT_GEMINI_MODELS]) {
    const clean = String(m || "").trim().replace(/^models\//, "");
    if (clean && !candidates.includes(clean)) candidates.push(clean);
  }

  let lastErr = null;
  for (const model of candidates) {
    try {
      const out = await callGeminiOnce(model, key, payload);
      cachedGeminiModel = out.provider;
      return out;
    } catch (err) {
      lastErr = err;
      if (err.status === 401 || err.status === 403) throw err;
    }
  }

  const discovered = await discoverFlashModels(key);
  for (const model of discovered) {
    if (candidates.includes(model)) continue;
    try {
      const out = await callGeminiOnce(model, key, payload);
      cachedGeminiModel = out.provider;
      return out;
    } catch (err) {
      lastErr = err;
    }
  }

  throw lastErr || new Error("No available Gemini Flash model found");
}

async function callOpenAICompat(message, history, persona, currentProject) {
  const key = process.env.OPENAI_COMPAT_API_KEY;
  const baseUrl = (process.env.OPENAI_COMPAT_BASE_URL || "https://open.bigmodel.cn/api/paas/v4").replace(/\/+$/, "");
  const model = process.env.OPENAI_COMPAT_MODEL || "glm-4-flash";
  if (!key) throw new Error("OPENAI_COMPAT_API_KEY missing");

  const suffix = currentProject ? `\n（访客当前浏览项目页：${currentProject}）` : "";
  const messages = [
    { role: "system", content: SYSTEM_PROMPT + "\n\n" + personaInstruction(persona) },
    ...history.slice(-6).map((h) => ({
      role: h.role === "assistant" ? "assistant" : "user",
      content: String(h.content || "").slice(0, 1500)
    })),
    { role: "user", content: message + suffix }
  ];

  const resp = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`
    },
    body: JSON.stringify({ model, messages, temperature: 0.45, max_tokens: 900 })
  });
  if (!resp.ok) throw new Error(`OpenAI-compat HTTP ${resp.status}`);
  const data = await resp.json();
  const reply = data?.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error("Empty OpenAI-compat reply");
  return { reply, provider: model };
}

function inferSources(text) {
  const s = String(text || "").toLowerCase();
  const map = [
    { k: ["狐务员", "差旅", "nl2bi", "行程", "数电票", "rag"], slug: "sohu-travel" },
    { k: ["版权", "218", "89", "诉讼", "剧集"], slug: "sohu-copyright" },
    { k: ["鲸益", "学堂", "转化", "双支付", "分销", "ai 考试"], slug: "jingyi-academy" },
    { k: ["规范", "115", "ui/ux"], slug: "jd-uiux" },
    { k: ["蔚来", "加电", "找桩", "3d 导航"], slug: "nio-c-end" },
    { k: ["换电站", "大屏", "kano", "qfd"], slug: "swap-station" }
  ];
  const slugs = [];
  for (const item of map) {
    if (item.k.some((w) => s.includes(w)) && !slugs.includes(item.slug)) slugs.push(item.slug);
    if (slugs.length >= 3) break;
  }
  if (!slugs.length) slugs.push("sohu-travel", "sohu-copyright", "jingyi-academy");
  return slugs.map((slug) => ({ slug }));
}

module.exports = async function handler(req, res) {
  setCorsHeaders(req, res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "anon").split(",")[0].trim();
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: "Too many requests, please wait a minute." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const message = String(body?.message || "").trim();
  if (!message) return res.status(400).json({ error: "Empty message" });
  if (message.length > MAX_MESSAGE_LEN) return res.status(400).json({ error: "Message too long" });

  const persona = String(body?.persona || "general");
  const lang = body?.lang === "en" ? "en" : "zh";
  const taskType = String(body?.taskType || "chat");
  const currentProject = String(body?.currentProject || "");
  const history = Array.isArray(body?.history) ? body.history : [];
  const enrichedPersona = `${persona}${lang === "en" ? " | reply strictly in natural, crisp English for global PM interviews" : ""}${taskType === "hr_brief" ? " | output referral paragraph only" : ""}`;

  try {
    let result;
    if (process.env.GEMINI_API_KEY) {
      try {
        result = await callGemini(message, history, enrichedPersona, currentProject);
      } catch (err) {
        if (process.env.OPENAI_COMPAT_API_KEY) {
          result = await callOpenAICompat(message, history, enrichedPersona, currentProject);
        } else {
          throw err;
        }
      }
    } else if (process.env.OPENAI_COMPAT_API_KEY) {
      result = await callOpenAICompat(message, history, enrichedPersona, currentProject);
    } else {
      return res.status(503).json({ error: "No model API key configured." });
    }

    return res.status(200).json({
      reply: result.reply,
      provider: result.provider,
      sources: inferSources(message + " " + result.reply),
      followups: lang === "en"
        ? ["30-second executive pitch", "Audit his AI Agent & RAG production work", "Compare Sohu / JD.com / NIO experiences"]
        : ["30 秒总结他的核心优势", "盘点他的 AI 大模型与 Agent 实战", "对比搜狐 / 京东 / 蔚来三段经历"]
    });
  } catch (err) {
    return res.status(502).json({ error: err?.message || "Upstream AI error" });
  }
};
