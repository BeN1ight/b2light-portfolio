/* ==========================================================================
   B2light AI — 全站智能助理 UI 控制器
   挂载：window.B2lightAI = { open, close, toggleFullscreen, ask, summarizeProject, summarizeExperience, setPersona }
   特点：抽屉/全屏切换 · 四大视角 · 可溯源卡片 · 能力雷达条 · JD 匹配诊断 · 流式打字机
   ========================================================================== */

(function () {
  "use strict";

  if (window.__B2LIGHT_AI_INITIALIZED__) return;
  window.__B2LIGHT_AI_INITIALIZED__ = true;

  // 自动识别当前脚本相对站点根目录的 basePath（首页 ""，projects/ 下 "../"）
  function detectBasePath() {
    var scripts = document.getElementsByTagName("script");
    for (var i = 0; i < scripts.length; i++) {
      var src = scripts[i].getAttribute("src") || "";
      if (src.indexOf("ai-assistant.js") !== -1) {
        if (src.indexOf("../") === 0) return "../";
        return "";
      }
    }
    return /\/projects\//i.test(window.location.pathname || "") ? "../" : "";
  }

  var BASE_PATH = detectBasePath();

  function detectCurrentProjectSlug() {
    var path = window.location.pathname || "";
    var match = path.match(/\/projects\/([^/?#]+?)(?:\.html?)?$/i);
    if (!match) return "";
    var engine = window.B2LIGHT_AI_ENGINE;
    return engine ? engine.resolveProjectSlug(match[1]) : match[1];
  }

  function resolveHref(href) {
    if (!href) return "#";
    if (/^(https?:|mailto:|tel:|#)/i.test(href)) return href;
    if (BASE_PATH && href.indexOf(BASE_PATH) === 0) return href;
    return BASE_PATH + href.replace(/^\.?\//, "");
  }

  // 先做严格 HTML 转义，再将白名单轻量 Markdown 转换为安全 HTML
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInline(escaped) {
    return escaped
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
  }

  function renderMarkdownSafe(text) {
    var lines = escapeHtml(text).split(/\r?\n/);
    var out = [];
    var inUl = false;
    var inOl = false;

    function closeLists() {
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (inOl) { out.push("</ol>"); inOl = false; }
    }

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) {
        closeLists();
        continue;
      }
      if (/^###\s+/.test(line)) {
        closeLists();
        out.push("<h3>" + formatInline(line.replace(/^###\s+/, "")) + "</h3>");
      } else if (/^####\s+/.test(line)) {
        closeLists();
        out.push("<h4>" + formatInline(line.replace(/^####\s+/, "")) + "</h4>");
      } else if (/^[-*•]\s+/.test(line)) {
        if (inOl) { out.push("</ol>"); inOl = false; }
        if (!inUl) { out.push("<ul>"); inUl = true; }
        out.push("<li>" + formatInline(line.replace(/^[-*•]\s+/, "")) + "</li>");
      } else if (/^\d+\.\s+/.test(line)) {
        if (inUl) { out.push("</ul>"); inUl = false; }
        if (!inOl) { out.push("<ol>"); inOl = true; }
        out.push("<li>" + formatInline(line.replace(/^\d+\.\s+/, "")) + "</li>");
      } else {
        closeLists();
        out.push("<p>" + formatInline(line) + "</p>");
      }
    }
    closeLists();
    return out.join("");
  }

  var SPARKLE_SVG =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 2l2.1 5.9L20 10l-5.9 2.1L12 18l-2.1-5.9L4 10l5.9-2.1L12 2zm7 12l1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14zM5 14l.8 2.2L8 17l-2.2.8L5 20l-.8-2.2L2 17l2.2-.8L5 14z"/>' +
    "</svg>";

  var EXPAND_SVG =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/>' +
    '<line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/>' +
    "</svg>";

  var SHRINK_SVG =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/>' +
    '<line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/>' +
    "</svg>";

  var TRASH_SVG =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>' +
    "</svg>";

  var state = {
    isOpen: false,
    isFullscreen: false,
    persona: "general",
    history: [],
    isStreaming: false,
    streamTimer: 0,
    currentSlug: "",
    initialized: false
  };

  var els = {};

  function getKB() { return window.B2LIGHT_AI_KB || {}; }
  function getEngine() { return window.B2LIGHT_AI_ENGINE || null; }
  function getConfig() { return window.B2LIGHT_AI_CONFIG || {}; }

  function updateModeIndicator() {
    var engine = getEngine();
    var endpoint = engine ? engine.getActiveEndpoint() : "";
    if (!els.modePill) return;
    if (endpoint) {
      els.modePill.textContent = "云端 AI 已连接";
      els.modePill.classList.add("is-cloud");
    } else {
      els.modePill.textContent = "本地智库 · 零延迟";
      els.modePill.classList.remove("is-cloud");
    }
  }

  function renderSkillCardHtml(capabilities) {
    if (!Array.isArray(capabilities) || !capabilities.length) return "";
    var rows = capabilities.map(function (c) {
      return (
        '<div class="b2-ai-skill-row">' +
          '<div class="b2-ai-skill-label"><span>' + escapeHtml(c.name) + '</span><span class="b2-ai-skill-score">' + Number(c.score) + '%</span></div>' +
          '<div class="b2-ai-bar-track"><div class="b2-ai-bar-fill" style="width:' + Math.min(100, Math.max(0, Number(c.score))) + '%"></div></div>' +
          '<div class="b2-ai-skill-ev">' + escapeHtml(c.evidence) + '</div>' +
        '</div>'
      );
    }).join("");
    return '<div class="b2-ai-skill-card"><div class="b2-ai-card-head"><span>核心能力维度评估</span><span>基于公开战绩</span></div>' + rows + '</div>';
  }

  function renderJdCardHtml(report) {
    if (!report) return "";
    var pct = Math.min(100, Math.max(0, Number(report.overallScore) || 0));
    var tags = (report.matchedKeywords || []).map(function (kw) {
      return '<span class="b2-ai-jd-tag">' + escapeHtml(kw) + '</span>';
    }).join("");
    var dims = (report.dimensions || []).map(function (d) {
      return (
        '<div class="b2-ai-skill-row">' +
          '<div class="b2-ai-skill-label"><span>' + escapeHtml(d.name) + '</span><span class="b2-ai-skill-score">' + Number(d.score) + '%</span></div>' +
          '<div class="b2-ai-bar-track"><div class="b2-ai-bar-fill" style="width:' + Math.min(100, Math.max(0, Number(d.score))) + '%"></div></div>' +
        '</div>'
      );
    }).join("");

    return (
      '<div class="b2-ai-jd-card">' +
        '<div class="b2-ai-jd-top">' +
          '<div class="b2-ai-jd-ring" style="--jd-pct:' + pct + '"><span>' + pct + '</span></div>' +
          '<div class="b2-ai-jd-summary"><h4>JD 综合匹配得分</h4><p>' + escapeHtml(report.level || "") + '</p></div>' +
        '</div>' +
        (tags ? '<div class="b2-ai-jd-tags">' + tags + '</div>' : '') +
        '<div style="display:flex;flex-direction:column;gap:8px;">' + dims + '</div>' +
      '</div>'
    );
  }

  function renderSourcesHtml(sources) {
    if (!Array.isArray(sources) || !sources.length) return "";
    var cards = sources.map(function (s) {
      var href = resolveHref(s.href);
      var target = s.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return (
        '<a class="b2-ai-source-card" href="' + escapeHtml(href) + '"' + target + '>' +
          '<span class="b2-ai-source-title">' + escapeHtml(s.title) + '</span>' +
          '<span class="b2-ai-source-meta"><span>' + escapeHtml(s.meta || s.badge || "站内页面") + '</span><span class="b2-ai-source-go">查看 →</span></span>' +
        '</a>'
      );
    }).join("");
    return (
      '<div class="b2-ai-sources">' +
        '<div class="b2-ai-sources-label">可溯源引用卡片（点击直达）</div>' +
        '<div class="b2-ai-sources-grid">' + cards + '</div>' +
      '</div>'
    );
  }

  function scrollToBottom() {
    if (!els.stream) return;
    requestAnimationFrame(function () {
      els.stream.scrollTop = els.stream.scrollHeight;
    });
  }

  function setStreamingUi(active) {
    state.isStreaming = active;
    if (!els.sendBtn) return;
    if (active) {
      els.sendBtn.textContent = "停止";
      els.sendBtn.classList.add("is-stop");
      els.sendBtn.disabled = false;
    } else {
      els.sendBtn.textContent = "发送";
      els.sendBtn.classList.remove("is-stop");
      els.sendBtn.disabled = false;
    }
  }

  function stopStreaming() {
    if (state.streamTimer) {
      clearInterval(state.streamTimer);
      state.streamTimer = 0;
    }
    setStreamingUi(false);
  }

  function appendUserBubble(text) {
    var msg = document.createElement("div");
    msg.className = "b2-ai-msg b2-ai-msg--user";
    msg.innerHTML = '<div class="b2-ai-bubble">' + escapeHtml(text).replace(/\n/g, "<br/>") + '</div>';
    els.streamInner.appendChild(msg);
    scrollToBottom();
  }

  function createAssistantShell() {
    var msg = document.createElement("div");
    msg.className = "b2-ai-msg b2-ai-msg--assistant";
    msg.innerHTML =
      '<div class="b2-ai-bubble"><div class="b2-ai-typing"><span></span><span></span><span></span></div></div>' +
      '<div class="b2-ai-extras"></div>' +
      '<div class="b2-ai-msg-meta"><span class="b2-ai-source-tag"></span><div class="b2-ai-msg-actions"></div></div>';
    els.streamInner.appendChild(msg);
    scrollToBottom();
    return msg;
  }

  function attachFollowupHandlers(container) {
    container.querySelectorAll("[data-ai-prompt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var promptText = btn.getAttribute("data-ai-prompt") || "";
        if (promptText === "切换 JD 诊断：评估具体岗位") {
          setPersona("jd");
          return;
        }
        ask(promptText, { isPreset: true });
      });
    });
    container.querySelectorAll("[data-ai-sample-jd]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-ai-sample-jd"));
        var samples = getKB().sampleJDs || [];
        if (samples[idx] && els.textarea) {
          els.textarea.value = samples[idx].text;
          autoResizeTextarea();
          els.textarea.focus();
          ask(samples[idx].text, { isPreset: false });
        }
      });
    });
  }

  function finalizeAssistantMessage(msgEl, result, instant) {
    var bubble = msgEl.querySelector(".b2-ai-bubble");
    var extras = msgEl.querySelector(".b2-ai-extras");
    var sourceTag = msgEl.querySelector(".b2-ai-source-tag");
    var actions = msgEl.querySelector(".b2-ai-msg-actions");

    var fullText = String((result && result.text) || "");

    function renderExtrasAndMeta() {
      var extraHtml = "";
      if (result.jdReport) extraHtml += renderJdCardHtml(result.jdReport);
      if (result.skillCard) extraHtml += renderSkillCardHtml(result.skillCard);
      extraHtml += renderSourcesHtml(result.sources);
      if (Array.isArray(result.followups) && result.followups.length) {
        extraHtml +=
          '<div class="b2-ai-followups">' +
            result.followups.map(function (f) {
              return '<button type="button" class="b2-ai-chip" data-ai-prompt="' + escapeHtml(f) + '">' + escapeHtml(f) + '</button>';
            }).join("") +
          '</div>';
      }
      extras.innerHTML = extraHtml;
      attachFollowupHandlers(extras);

      if (result.mode === "cloud") {
        sourceTag.textContent = "✦ 云端大模型回答" + (result.provider ? " · " + result.provider : "");
      } else if (result.fallback) {
        sourceTag.textContent = "本地智库兜底（" + (result.fallbackReason || "云端暂不可用") + "）";
      } else {
        sourceTag.textContent = "本地智库 · 基于站内公开资料";
      }

      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "b2-ai-meta-btn";
      copyBtn.textContent = "复制";
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fullText).then(function () {
            copyBtn.textContent = "已复制";
            setTimeout(function () { copyBtn.textContent = "复制"; }, 1600);
          }).catch(function () {});
        }
      });
      actions.innerHTML = "";
      actions.appendChild(copyBtn);
      scrollToBottom();
    }

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (instant || reduced || fullText.length < 30) {
      bubble.innerHTML = renderMarkdownSafe(fullText);
      renderExtrasAndMeta();
      setStreamingUi(false);
      return;
    }

    // 流式打字机效果
    stopStreaming();
    setStreamingUi(true);
    var cursor = 0;
    var step = Math.max(8, Math.ceil(fullText.length / 42));
    state.streamTimer = setInterval(function () {
      cursor += step;
      if (cursor >= fullText.length) {
        clearInterval(state.streamTimer);
        state.streamTimer = 0;
        bubble.innerHTML = renderMarkdownSafe(fullText);
        renderExtrasAndMeta();
        setStreamingUi(false);
        return;
      }
      bubble.innerHTML = renderMarkdownSafe(fullText.slice(0, cursor));
      scrollToBottom();
    }, 24);
  }

  function renderWelcome() {
    if (!els.streamInner) return;
    stopStreaming();
    els.streamInner.innerHTML = "";
    var kb = getKB();
    var pDef = (kb.personas && kb.personas[state.persona]) || {
      welcome: "你好，我是 **B2light AI**，可以帮你快速了解作品集与核心能力。",
      placeholder: "输入你的问题...",
      quickPrompts: ["30 秒总结他的核心优势"]
    };

    if (els.textarea) els.textarea.placeholder = pDef.placeholder;

    var welcomeEl = document.createElement("div");
    welcomeEl.className = "b2-ai-msg b2-ai-msg--assistant";

    var chipsHtml = (pDef.quickPrompts || []).map(function (prompt) {
      return '<button type="button" class="b2-ai-chip" data-ai-prompt="' + escapeHtml(prompt) + '">' + escapeHtml(prompt) + '</button>';
    }).join("");

    var sampleJdHtml = "";
    if (state.persona === "jd" && Array.isArray(kb.sampleJDs)) {
      sampleJdHtml =
        '<div class="b2-ai-sample-jds">' +
          kb.sampleJDs.map(function (s, i) {
            return '<button type="button" class="b2-ai-chip b2-ai-chip--jd" data-ai-sample-jd="' + i + '">✦ ' + escapeHtml(s.label) + '</button>';
          }).join("") +
        '</div>';
    }

    welcomeEl.innerHTML =
      '<div class="b2-ai-bubble">' +
        renderMarkdownSafe(pDef.welcome) +
        (chipsHtml ? '<div class="b2-ai-chips">' + chipsHtml + '</div>' : '') +
        sampleJdHtml +
      '</div>';

    els.streamInner.appendChild(welcomeEl);
    attachFollowupHandlers(welcomeEl);
  }

  function updateContextBanner() {
    if (!els.contextBanner) return;
    var kb = getKB();
    var slug = state.currentSlug;
    var proj = slug && kb.projects ? kb.projects[slug] : null;
    if (proj) {
      els.contextBanner.classList.add("is-visible");
      els.contextText.innerHTML = "当前页面：<strong>" + escapeHtml(proj.title) + "</strong>";
      els.contextBtn.onclick = function () {
        summarizeProject(slug);
      };
    } else {
      els.contextBanner.classList.remove("is-visible");
    }
  }

  function buildUI() {
    // 1. 右下角悬浮胶囊
    var fab = document.createElement("button");
    fab.type = "button";
    fab.id = "b2-ai-fab";
    fab.className = "b2-ai-fab";
    fab.setAttribute("aria-label", "打开 B2light AI 作品集智能助理");
    fab.innerHTML =
      '<span class="b2-ai-fab-icon">' + SPARKLE_SVG + '</span>' +
      '<span>问问 AI</span>' +
      '<span class="b2-ai-fab-dot" aria-hidden="true"></span>';
    document.body.appendChild(fab);
    els.fab = fab;

    // 2. 抽屉 / 全屏主窗口
    var overlay = document.createElement("div");
    overlay.id = "b2-ai-overlay";
    overlay.className = "b2-ai-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "B2light AI 作品集智能助理");

    var kb = getKB();
    var personaKeys = ["general", "hr", "lead", "jd"];
    var personaBtns = personaKeys.map(function (k) {
      var def = (kb.personas && kb.personas[k]) || { label: k };
      return '<button type="button" class="b2-ai-persona-btn' + (k === state.persona ? ' is-active' : '') + '" data-ai-persona="' + k + '">' + escapeHtml(def.label) + '</button>';
    }).join("");

    overlay.innerHTML =
      '<div class="b2-ai-panel">' +
        '<header class="b2-ai-header">' +
          '<div class="b2-ai-brand">' +
            '<div class="b2-ai-avatar">' + SPARKLE_SVG + '</div>' +
            '<div class="b2-ai-brand-text">' +
              '<div class="b2-ai-title-row">' +
                '<h2 class="b2-ai-title">B2light AI</h2>' +
                '<button type="button" class="b2-ai-mode-pill" id="b2-ai-mode-pill" title="点击配置云端 API 接口">本地智库 · 零延迟</button>' +
              '</div>' +
              '<p class="b2-ai-sub">作品集解读 · 视角切换 · JD 匹配诊断</p>' +
            '</div>' +
          '</div>' +
          '<div class="b2-ai-header-actions">' +
            '<button type="button" class="b2-ai-icon-btn" id="b2-ai-clear-btn" title="清空对话" aria-label="清空对话">' + TRASH_SVG + '</button>' +
            '<button type="button" class="b2-ai-icon-btn" id="b2-ai-fullscreen-btn" title="全屏 / 抽屉切换" aria-label="全屏 / 抽屉切换">' + EXPAND_SVG + '</button>' +
            '<button type="button" class="b2-ai-icon-btn" id="b2-ai-close-btn" title="关闭（Esc）" aria-label="关闭窗口">✕</button>' +
          '</div>' +
        '</header>' +

        '<div class="b2-ai-settings" id="b2-ai-settings">' +
          '<div class="b2-ai-settings-title"><span>云端大模型接口配置（可选）</span><button type="button" class="b2-ai-meta-btn" id="b2-ai-settings-close">收起</button></div>' +
          '<div class="b2-ai-settings-row">' +
            '<input type="url" class="b2-ai-settings-input" id="b2-ai-endpoint-input" placeholder="如 https://ai.example.com/api/chat 或 /api/chat" />' +
            '<button type="button" class="b2-ai-settings-btn b2-ai-settings-btn--primary" id="b2-ai-endpoint-save">保存</button>' +
            '<button type="button" class="b2-ai-settings-btn" id="b2-ai-endpoint-reset">重置</button>' +
          '</div>' +
          '<p class="b2-ai-settings-hint">留空即使用纯前端本地智库（零 Key、零延迟）。填入 Vercel / Cloudflare Worker / 阿里云代理地址后，自由提问将自动调用云端大模型，失败时平滑降级。</p>' +
        '</div>' +

        '<div class="b2-ai-persona-bar"><div class="b2-ai-persona-inner">' + personaBtns + '</div></div>' +

        '<div class="b2-ai-context-banner" id="b2-ai-context-banner">' +
          '<div class="b2-ai-context-inner">' +
            '<span class="b2-ai-context-text" id="b2-ai-context-text"></span>' +
            '<button type="button" class="b2-ai-context-btn" id="b2-ai-context-btn">✦ 一键总结</button>' +
          '</div>' +
        '</div>' +

        '<div class="b2-ai-stream" id="b2-ai-stream"><div class="b2-ai-stream-inner" id="b2-ai-stream-inner"></div></div>' +

        '<div class="b2-ai-composer"><div class="b2-ai-composer-inner">' +
          '<div class="b2-ai-input-box">' +
            '<textarea class="b2-ai-textarea" id="b2-ai-textarea" rows="1" placeholder="输入问题或粘贴 JD，Enter 发送..."></textarea>' +
            '<button type="button" class="b2-ai-send-btn" id="b2-ai-send-btn">发送</button>' +
          '</div>' +
          '<div class="b2-ai-composer-foot">' +
            '<span>Enter 发送 · Shift+Enter 换行 · Esc 关闭</span>' +
            '<span>回答可溯源至站内页面</span>' +
          '</div>' +
        '</div></div>' +
      '</div>';

    document.body.appendChild(overlay);

    els.overlay = overlay;
    els.modePill = overlay.querySelector("#b2-ai-mode-pill");
    els.settings = overlay.querySelector("#b2-ai-settings");
    els.endpointInput = overlay.querySelector("#b2-ai-endpoint-input");
    els.contextBanner = overlay.querySelector("#b2-ai-context-banner");
    els.contextText = overlay.querySelector("#b2-ai-context-text");
    els.contextBtn = overlay.querySelector("#b2-ai-context-btn");
    els.stream = overlay.querySelector("#b2-ai-stream");
    els.streamInner = overlay.querySelector("#b2-ai-stream-inner");
    els.textarea = overlay.querySelector("#b2-ai-textarea");
    els.sendBtn = overlay.querySelector("#b2-ai-send-btn");
    els.fullscreenBtn = overlay.querySelector("#b2-ai-fullscreen-btn");

    // 绑定交互事件
    fab.addEventListener("click", function () { open(); });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    overlay.querySelector("#b2-ai-close-btn").addEventListener("click", close);
    els.fullscreenBtn.addEventListener("click", toggleFullscreen);
    overlay.querySelector("#b2-ai-clear-btn").addEventListener("click", function () {
      state.history = [];
      renderWelcome();
    });

    // 设置面板
    els.modePill.addEventListener("click", function () {
      var engine = getEngine();
      els.endpointInput.value = engine ? engine.getActiveEndpoint() : "";
      els.settings.classList.toggle("is-open");
    });
    overlay.querySelector("#b2-ai-settings-close").addEventListener("click", function () {
      els.settings.classList.remove("is-open");
    });
    overlay.querySelector("#b2-ai-endpoint-save").addEventListener("click", function () {
      var cfg = getConfig();
      var val = (els.endpointInput.value || "").trim();
      try {
        if (val) window.localStorage.setItem(cfg.storageKeyEndpoint || "b2light_ai_endpoint", val);
        else window.localStorage.removeItem(cfg.storageKeyEndpoint || "b2light_ai_endpoint");
      } catch (_) {}
      updateModeIndicator();
      els.settings.classList.remove("is-open");
    });
    overlay.querySelector("#b2-ai-endpoint-reset").addEventListener("click", function () {
      var cfg = getConfig();
      try { window.localStorage.removeItem(cfg.storageKeyEndpoint || "b2light_ai_endpoint"); } catch (_) {}
      els.endpointInput.value = "";
      updateModeIndicator();
    });

    // 视角切换
    overlay.querySelectorAll("[data-ai-persona]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setPersona(btn.getAttribute("data-ai-persona"));
      });
    });

    // 发送与输入自适应
    els.textarea.addEventListener("input", autoResizeTextarea);
    els.textarea.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    });
    els.sendBtn.addEventListener("click", function () {
      if (state.isStreaming) stopStreaming();
      else handleSubmit();
    });

    // Esc 关闭
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.isOpen) {
        e.preventDefault();
        close();
      }
    });

    // 详情页自动注入顶栏「✦ AI 总结」按钮与 ⌘K 快捷键
    injectDetailPageEnhancements();

    updateModeIndicator();
    updateContextBanner();
    renderWelcome();
  }

  function injectDetailPageEnhancements() {
    var detailNav = document.getElementById("detail-glass-nav");
    if (!detailNav) return;

    var navActions = detailNav.querySelector(".nav-actions");
    if (navActions && !document.getElementById("btn-detail-ai-summary")) {
      var aiBtn = document.createElement("button");
      aiBtn.type = "button";
      aiBtn.id = "btn-detail-ai-summary";
      aiBtn.className = "b2-ai-nav-btn";
      aiBtn.setAttribute("aria-label", "让 AI 总结当前作品");
      aiBtn.innerHTML = SPARKLE_SVG + '<span class="b2-ai-nav-label">AI 总结</span>';
      aiBtn.addEventListener("click", function () {
        if (state.currentSlug) summarizeProject(state.currentSlug);
        else open();
      });
      var themeToggle = document.getElementById("btn-theme-toggle");
      if (themeToggle) navActions.insertBefore(aiBtn, themeToggle);
      else navActions.appendChild(aiBtn);
    }

    // 详情页未挂载首页 #cmd-dialog，绑定 ⌘K / Ctrl K 直接唤起 AI 助理
    if (!document.getElementById("cmd-dialog")) {
      document.addEventListener("keydown", function (e) {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          if (state.isOpen) close();
          else open();
        }
      });
    }
  }

  function autoResizeTextarea() {
    if (!els.textarea) return;
    els.textarea.style.height = "auto";
    els.textarea.style.height = Math.min(132, els.textarea.scrollHeight) + "px";
  }

  function handleSubmit() {
    if (!els.textarea) return;
    var val = els.textarea.value.trim();
    if (!val) return;
    els.textarea.value = "";
    autoResizeTextarea();
    ask(val, { isPreset: false });
  }

  function open(opts) {
    if (!state.initialized) init();
    state.isOpen = true;
    els.overlay.classList.add("is-open");
    els.fab.classList.add("is-hidden");
    document.body.classList.add("b2-ai-lock");
    if (opts && opts.fullscreen) {
      state.isFullscreen = true;
      els.overlay.classList.add("is-fullscreen");
      els.fullscreenBtn.innerHTML = SHRINK_SVG;
    }
    if (opts && opts.persona) {
      setPersona(opts.persona, true);
    }
    updateModeIndicator();
    updateContextBanner();
    setTimeout(function () {
      if (els.textarea && window.innerWidth > 768) els.textarea.focus();
    }, 180);
  }

  function close() {
    if (!state.initialized) return;
    stopStreaming();
    state.isOpen = false;
    els.overlay.classList.remove("is-open");
    els.fab.classList.remove("is-hidden");
    document.body.classList.remove("b2-ai-lock");
  }

  function toggleFullscreen() {
    if (!state.initialized) return;
    state.isFullscreen = !state.isFullscreen;
    els.overlay.classList.toggle("is-fullscreen", state.isFullscreen);
    els.fullscreenBtn.innerHTML = state.isFullscreen ? SHRINK_SVG : EXPAND_SVG;
    scrollToBottom();
  }

  function setPersona(personaId, silent) {
    var kb = getKB();
    if (!kb.personas || !kb.personas[personaId]) return;
    state.persona = personaId;
    if (els.overlay) {
      els.overlay.querySelectorAll("[data-ai-persona]").forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-ai-persona") === personaId);
      });
    }
    if (!silent) {
      state.history = [];
      renderWelcome();
      scrollToBottom();
    }
  }

  async function ask(query, options) {
    if (!state.initialized) init();
    if (!state.isOpen) open();

    var text = String(query || "").trim();
    if (!text) return;

    stopStreaming();
    appendUserBubble(text);
    state.history.push({ role: "user", content: text });

    var shell = createAssistantShell();
    var engine = getEngine();
    var res;
    if (engine) {
      res = await engine.ask(text, {
        persona: state.persona,
        currentProject: state.currentSlug,
        history: state.history,
        isPreset: Boolean(options && options.isPreset)
      });
    } else {
      res = { text: "本地知识引擎尚未加载完成，请稍后重试。", mode: "local" };
    }

    state.history.push({ role: "assistant", content: res.text });
    finalizeAssistantMessage(shell, res, false);
  }

  async function summarizeProject(idOrSlug) {
    if (!state.initialized) init();
    if (!state.isOpen) open();

    var engine = getEngine();
    var kb = getKB();
    var slug = engine ? engine.resolveProjectSlug(idOrSlug) : idOrSlug;
    var proj = slug && kb.projects ? kb.projects[slug] : null;
    var promptLabel = proj ? "请帮我总结「" + proj.title + "」的核心痛点、方案与成果" : "请帮我总结这个项目";

    stopStreaming();
    appendUserBubble(promptLabel);
    state.history.push({ role: "user", content: promptLabel });
    var shell = createAssistantShell();
    var localRes = engine ? engine.summarizeProject(slug, state.persona) : { text: "暂未找到该项目档案。", mode: "local" };
    var res = localRes;
    if (engine && engine.getActiveEndpoint()) {
      res = await engine.ask(promptLabel, {
        persona: state.persona,
        currentProject: slug || state.currentSlug,
        history: state.history,
        isPreset: false,
        fallbackResult: localRes
      });
    }
    state.history.push({ role: "assistant", content: res.text });
    finalizeAssistantMessage(shell, res, false);
  }

  async function summarizeExperience(companyKey) {
    if (!state.initialized) init();
    if (!state.isOpen) open();

    var engine = getEngine();
    var kb = getKB();
    var exp = kb.experiences ? kb.experiences[companyKey] : null;
    var promptLabel = exp ? "请总结我在「" + exp.company + "」的核心经历与亮点" : "请总结这段大厂经历";

    stopStreaming();
    appendUserBubble(promptLabel);
    state.history.push({ role: "user", content: promptLabel });
    var shell = createAssistantShell();
    var localRes = engine ? engine.summarizeExperience(companyKey, state.persona) : { text: "暂未找到该经历档案。", mode: "local" };
    var res = localRes;
    if (engine && engine.getActiveEndpoint()) {
      res = await engine.ask(promptLabel, {
        persona: state.persona,
        currentProject: state.currentSlug,
        history: state.history,
        isPreset: false,
        fallbackResult: localRes
      });
    }
    state.history.push({ role: "assistant", content: res.text });
    finalizeAssistantMessage(shell, res, false);
  }

  function init() {
    if (state.initialized) return;
    state.initialized = true;
    state.currentSlug = detectCurrentProjectSlug();
    buildUI();
  }

  window.B2lightAI = {
    open: open,
    close: close,
    toggleFullscreen: toggleFullscreen,
    ask: ask,
    summarizeProject: summarizeProject,
    summarizeExperience: summarizeExperience,
    setPersona: setPersona
  };

  if (document.readyState !== "loading") {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
