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
    lang: "zh",
    history: [],
    isStreaming: false,
    streamTimer: 0,
    currentSlug: "",
    initialized: false
  };

  try {
    if (window.sessionStorage.getItem("b2light_ai_lang") === "en") state.lang = "en";
  } catch (_) {}

  var els = {};

  function getKB() { return window.B2LIGHT_AI_KB || {}; }
  function getEngine() { return window.B2LIGHT_AI_ENGINE || null; }
  function getConfig() { return window.B2LIGHT_AI_CONFIG || {}; }
  function isEn() { return state.lang === "en"; }

  function updateModeIndicator() {
    var engine = getEngine();
    var endpoint = engine ? engine.getActiveEndpoint() : "";
    if (!els.modePill) return;
    if (endpoint) {
      els.modePill.textContent = isEn() ? "Gemini Live" : "云端 AI 已连接";
      els.modePill.classList.add("is-cloud");
    } else {
      els.modePill.textContent = isEn() ? "Local KB" : "本地智库 · 零延迟";
      els.modePill.classList.remove("is-cloud");
    }
  }

  function updateLanguageChrome() {
    if (!els.overlay) return;
    var en = isEn();
    if (els.langBtn) {
      els.langBtn.textContent = en ? "中" : "EN";
      els.langBtn.title = en ? "切换为中文" : "Switch to English Interview Mode";
    }
    var sub = els.overlay.querySelector(".b2-ai-sub");
    if (sub) sub.textContent = en ? "Portfolio AI · Lenses · JD Match · Tools" : "作品集解读 · 视角切换 · JD 匹配诊断";
    var footSpans = els.overlay.querySelectorAll(".b2-ai-composer-foot span");
    if (footSpans[0]) footSpans[0].textContent = en ? "Enter send · Shift+Enter newline · Esc close" : "Enter 发送 · Shift+Enter 换行 · Esc 关闭";
    if (footSpans[1]) footSpans[1].textContent = en ? "Grounded with clickable citations" : "回答可溯源至站内页面";
    var fabLabel = els.fab ? els.fab.querySelector("span:nth-child(2)") : null;
    if (fabLabel) fabLabel.textContent = en ? "Ask AI" : "问问 AI";
    if (els.contextBtn) els.contextBtn.textContent = en ? "✦ Summarize" : "✦ 一键总结";

    var engine = getEngine();
    var personas = engine && engine.getPersonas ? engine.getPersonas(state.lang) : (getKB().personas || {});
    els.overlay.querySelectorAll("[data-ai-persona]").forEach(function (btn) {
      var k = btn.getAttribute("data-ai-persona");
      if (personas[k]) btn.textContent = personas[k].label;
    });
    updateModeIndicator();
    updateContextBanner();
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
    return '<div class="b2-ai-skill-card"><div class="b2-ai-card-head"><span>' + (isEn() ? "Core Capability Matrix" : "核心能力维度评估") + '</span><span>' + (isEn() ? "Verified Impact" : "基于公开战绩") + '</span></div>' + rows + '</div>';
  }

  function renderToolTraceHtml(toolCalls) {
    if (!Array.isArray(toolCalls) || !toolCalls.length) return "";
    var badges = toolCalls.map(function (tc) {
      return '<span class="b2-ai-tool-badge">⚡ ' + escapeHtml(tc.label || tc.name) + ' ✓</span>';
    }).join("");
    return '<div class="b2-ai-tool-trace"><span class="b2-ai-tool-kicker">Function Calling</span>' + badges + '</div>';
  }

  function renderBriefCardHtml(card) {
    if (!card) return "";
    var en = card.lang === "en";
    var qHtml = (card.questions || []).map(function (q, i) {
      return '<li>' + (i + 1) + '. ' + escapeHtml(q) + '</li>';
    }).join("");
    return (
      '<div class="b2-ai-brief-card">' +
        '<div class="b2-ai-brief-head">' +
          '<div>' +
            '<div class="b2-ai-brief-kicker">📋 ' + (en ? "HR REFERRAL BRIEF" : "HR 推荐简报 · 可直发飞书/钉钉") + '</div>' +
            '<div class="b2-ai-brief-role">' + escapeHtml(card.roleTitle) + '</div>' +
          '</div>' +
          '<button type="button" class="b2-ai-brief-copy" data-copy-brief>' + (en ? "Copy Brief" : "一键复制") + '</button>' +
        '</div>' +
        '<div class="b2-ai-brief-fit">' + escapeHtml(card.fitTag) + '</div>' +
        '<p class="b2-ai-brief-pitch">' + escapeHtml(card.pitch) + '</p>' +
        '<div class="b2-ai-brief-qbox"><strong>' + (en ? "Recommended Screening Questions" : "建议初筛 3 问") + '</strong><ul>' + qHtml + '</ul></div>' +
      '</div>'
    );
  }

  function renderJdCardHtml(report) {
    if (!report) return "";
    var en = isEn();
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
    var applyBtn = Array.isArray(report.recommendedHomeIds) && report.recommendedHomeIds.length
      ? '<button type="button" class="b2-ai-jd-apply-btn" data-apply-adaptive>' + (en ? "✨ Apply to Homepage: Highlight Matching Projects" : "✨ 应用到首页：动态高亮匹配作品与路线") + '</button>'
      : "";

    return (
      '<div class="b2-ai-jd-card">' +
        '<div class="b2-ai-jd-top">' +
          '<div class="b2-ai-jd-ring" style="--jd-pct:' + pct + '"><span>' + pct + '</span></div>' +
          '<div class="b2-ai-jd-summary"><h4>' + (en ? "JD Fit Score" : "JD 综合匹配得分") + '</h4><p>' + escapeHtml(report.level || "") + '</p></div>' +
        '</div>' +
        (tags ? '<div class="b2-ai-jd-tags">' + tags + '</div>' : '') +
        '<div style="display:flex;flex-direction:column;gap:8px;">' + dims + '</div>' +
        applyBtn +
      '</div>'
    );
  }

  function renderSourcesHtml(sources) {
    if (!Array.isArray(sources) || !sources.length) return "";
    var en = isEn();
    var cards = sources.map(function (s) {
      var href = resolveHref(s.href);
      var target = s.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return (
        '<a class="b2-ai-source-card" href="' + escapeHtml(href) + '"' + target + '>' +
          '<span class="b2-ai-source-title">' + escapeHtml(s.title) + '</span>' +
          '<span class="b2-ai-source-meta"><span>' + escapeHtml(s.meta || s.badge || (en ? "Portfolio" : "站内页面")) + '</span><span class="b2-ai-source-go">' + (en ? "Open →" : "查看 →") + '</span></span>' +
        '</a>'
      );
    }).join("");
    return (
      '<div class="b2-ai-sources">' +
        '<div class="b2-ai-sources-label">' + (en ? "Clickable Citations" : "可溯源引用卡片（点击直达）") + '</div>' +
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
        if (promptText === "切换 JD 诊断：评估具体岗位" || promptText === "JD Match") {
          setPersona("jd");
          return;
        }
        if (promptText === "Generate English recruiter brief") {
          generateHrBrief("ai");
          return;
        }
        ask(promptText, { isPreset: true });
      });
    });
    container.querySelectorAll("[data-ai-hr-brief]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        generateHrBrief(btn.getAttribute("data-ai-hr-brief") || "ai");
      });
    });
    container.querySelectorAll("[data-ai-sample-jd]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = Number(btn.getAttribute("data-ai-sample-jd"));
        var engine = getEngine();
        var samples = engine && engine.getSampleJDs ? engine.getSampleJDs(state.lang) : (getKB().sampleJDs || []);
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
      if (result.toolCalls && result.toolCalls.length) extraHtml += renderToolTraceHtml(result.toolCalls);
      if (result.briefCard) extraHtml += renderBriefCardHtml(result.briefCard);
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

      var copyBriefBtn = extras.querySelector("[data-copy-brief]");
      if (copyBriefBtn && result.briefCard) {
        copyBriefBtn.addEventListener("click", function () {
          var c = result.briefCard;
          var plain = [c.pitch, "", (c.lang === "en" ? "Screening Questions:" : "建议初筛问题：")].concat(
            (c.questions || []).map(function (q, i) { return (i + 1) + ". " + q; })
          ).join("\n");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(plain).then(function () {
              copyBriefBtn.textContent = c.lang === "en" ? "Copied ✓" : "已复制 ✓";
              setTimeout(function () { copyBriefBtn.textContent = c.lang === "en" ? "Copy Brief" : "一键复制"; }, 1800);
            }).catch(function () {});
          }
        });
      }

      var applyBtn = extras.querySelector("[data-apply-adaptive]");
      if (applyBtn && result.jdReport) {
        applyBtn.addEventListener("click", function () {
          var plan = {
            roleLabel: result.jdReport.roleLabel || (isEn() ? "Target Role" : "目标匹配岗位"),
            overallScore: result.jdReport.overallScore,
            recommendedHomeIds: result.jdReport.recommendedHomeIds,
            lang: state.lang
          };
          if (window.B2lightSiteActions && window.B2lightSiteActions.applyAdaptiveRoute) {
            window.B2lightSiteActions.applyAdaptiveRoute(plan);
            applyBtn.textContent = isEn() ? "✓ Applied to Homepage" : "✓ 已高亮并排序首页作品";
            if (window.innerWidth <= 768) close();
          } else {
            try { window.sessionStorage.setItem("b2light_adaptive_route", JSON.stringify(plan)); } catch (_) {}
            window.location.href = resolveHref("index.html#projects");
          }
        });
      }

      if (result.mode === "cloud") {
        sourceTag.textContent = (isEn() ? "✦ Cloud LLM" : "✦ 云端大模型回答") + (result.provider ? " · " + result.provider : "");
      } else if (result.fallback) {
        sourceTag.textContent = isEn() ? "Local KB fallback" : ("本地智库兜底（" + (result.fallbackReason || "云端暂不可用") + "）");
      } else {
        sourceTag.textContent = isEn() ? "Local KB · Grounded" : "本地智库 · 基于站内公开资料";
      }

      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "b2-ai-meta-btn";
      copyBtn.textContent = isEn() ? "Copy" : "复制";
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fullText).then(function () {
            copyBtn.textContent = isEn() ? "Copied" : "已复制";
            setTimeout(function () { copyBtn.textContent = isEn() ? "Copy" : "复制"; }, 1600);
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
    var engine = getEngine();
    var personas = engine && engine.getPersonas ? engine.getPersonas(state.lang) : (kb.personas || {});
    var pDef = personas[state.persona] || {
      welcome: isEn() ? "Hi, I'm **B2light AI**." : "你好，我是 **B2light AI**，可以帮你快速了解作品集与核心能力。",
      placeholder: isEn() ? "Ask anything..." : "输入你的问题...",
      quickPrompts: isEn() ? ["30-second executive pitch"] : ["30 秒总结他的核心优势"]
    };

    if (els.textarea) els.textarea.placeholder = pDef.placeholder;
    if (els.sendBtn) els.sendBtn.textContent = isEn() ? "Send" : "发送";

    var welcomeEl = document.createElement("div");
    welcomeEl.className = "b2-ai-msg b2-ai-msg--assistant";

    var briefRowHtml = "";
    if (state.persona === "hr" && kb.hrBriefTracks) {
      briefRowHtml =
        '<div class="b2-ai-brief-triggers">' +
          '<span class="b2-ai-brief-trigger-label">📋 ' + (isEn() ? "One-click Referral Brief:" : "一键生成 HR 推荐简报：") + '</span>' +
          '<div class="b2-ai-chips">' +
            Object.keys(kb.hrBriefTracks).map(function (k) {
              var tr = kb.hrBriefTracks[k];
              return '<button type="button" class="b2-ai-chip b2-ai-chip--jd" data-ai-hr-brief="' + k + '">✦ ' + escapeHtml(isEn() ? tr.labelEn : tr.labelZh) + '</button>';
            }).join("") +
          '</div>' +
        '</div>';
    }

    var chipsHtml = (pDef.quickPrompts || []).map(function (prompt) {
      return '<button type="button" class="b2-ai-chip" data-ai-prompt="' + escapeHtml(prompt) + '">' + escapeHtml(prompt) + '</button>';
    }).join("");

    var sampleJdHtml = "";
    var samples = engine && engine.getSampleJDs ? engine.getSampleJDs(state.lang) : (kb.sampleJDs || []);
    if (state.persona === "jd" && Array.isArray(samples)) {
      sampleJdHtml =
        '<div class="b2-ai-sample-jds">' +
          samples.map(function (s, i) {
            return '<button type="button" class="b2-ai-chip b2-ai-chip--jd" data-ai-sample-jd="' + i + '">✦ ' + escapeHtml(s.label) + '</button>';
          }).join("") +
        '</div>';
    }

    var toolHintHtml = state.persona === "general"
      ? '<div class="b2-ai-tool-hint">' + (isEn() ? 'Try controlling the page: <code>Switch to light mode & show hardware only</code>' : '试试一句话操控网页：<code>切到浅色模式，只看硬件作品</code>') + '</div>'
      : '';

    welcomeEl.innerHTML =
      '<div class="b2-ai-bubble">' +
        renderMarkdownSafe(pDef.welcome) +
        briefRowHtml +
        (chipsHtml ? '<div class="b2-ai-chips">' + chipsHtml + '</div>' : '') +
        sampleJdHtml +
        toolHintHtml +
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
                '<span class="b2-ai-mode-pill" id="b2-ai-mode-pill">本地智库 · 零延迟</span>' +
              '</div>' +
              '<p class="b2-ai-sub">作品集解读 · 视角切换 · JD 匹配诊断</p>' +
            '</div>' +
          '</div>' +
          '<div class="b2-ai-header-actions">' +
            '<button type="button" class="b2-ai-lang-btn" id="b2-ai-lang-btn" title="Switch to English Interview Mode">EN</button>' +
            '<button type="button" class="b2-ai-icon-btn" id="b2-ai-clear-btn" title="清空对话" aria-label="清空对话">' + TRASH_SVG + '</button>' +
            '<button type="button" class="b2-ai-icon-btn" id="b2-ai-fullscreen-btn" title="全屏 / 抽屉切换" aria-label="全屏 / 抽屉切换">' + EXPAND_SVG + '</button>' +
            '<button type="button" class="b2-ai-icon-btn" id="b2-ai-close-btn" title="关闭（Esc）" aria-label="关闭窗口">✕</button>' +
          '</div>' +
        '</header>' +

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
    els.contextBanner = overlay.querySelector("#b2-ai-context-banner");
    els.contextText = overlay.querySelector("#b2-ai-context-text");
    els.contextBtn = overlay.querySelector("#b2-ai-context-btn");
    els.stream = overlay.querySelector("#b2-ai-stream");
    els.streamInner = overlay.querySelector("#b2-ai-stream-inner");
    els.textarea = overlay.querySelector("#b2-ai-textarea");
    els.sendBtn = overlay.querySelector("#b2-ai-send-btn");
    els.fullscreenBtn = overlay.querySelector("#b2-ai-fullscreen-btn");
    els.langBtn = overlay.querySelector("#b2-ai-lang-btn");

    // 绑定交互事件
    fab.addEventListener("click", function () { open(); });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    overlay.querySelector("#b2-ai-close-btn").addEventListener("click", close);
    els.fullscreenBtn.addEventListener("click", toggleFullscreen);
    if (els.langBtn) {
      els.langBtn.addEventListener("click", function () {
        setLanguage(state.lang === "en" ? "zh" : "en");
      });
    }
    overlay.querySelector("#b2-ai-clear-btn").addEventListener("click", function () {
      state.history = [];
      renderWelcome();
    });

    // 视角切换
    overlay.querySelectorAll("[data-ai-persona]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setPersona(btn.getAttribute("data-ai-persona"));
      });
    });

    // 发送与输入自适应
    els.textarea.addEventListener("input", autoResizeTextarea);
    els.textarea.addEventListener("focus", function () {
      if (window.innerWidth <= 768) {
        setTimeout(function () {
          syncMobileViewport();
          scrollToBottom();
        }, 120);
      }
    });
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

    updateLanguageChrome();
    renderWelcome();
  }

  function executeToolCalls(toolCalls) {
    if (!Array.isArray(toolCalls) || !toolCalls.length) return [];
    var actions = window.B2lightSiteActions;
    var executed = [];
    toolCalls.forEach(function (tc) {
      var ok = false;
      var args = tc.args || {};
      if (tc.name === "setLanguage") {
        setLanguage(args.lang, true);
        ok = true;
      } else if (tc.name === "setTheme") {
        if (actions && actions.setTheme) {
          ok = actions.setTheme(args.theme);
        } else {
          if (args.theme === "light") document.documentElement.removeAttribute("data-theme");
          else document.documentElement.setAttribute("data-theme", "dark");
          try { window.localStorage.setItem("b2light_theme", args.theme); } catch (_) {}
          ok = true;
        }
      } else if (actions && typeof actions[tc.name] === "function") {
        if (tc.name === "filterProjects") ok = actions.filterProjects(args.category);
        else if (tc.name === "scrollToSection") ok = actions.scrollToSection(args.section);
        else if (tc.name === "openExperience") ok = actions.openExperience(args.company);
        else if (tc.name === "openPaper") ok = actions.openPaper(args.index);
        else if (tc.name === "openAwards") ok = actions.openAwards(args.query || "");
        else if (tc.name === "clearAdaptiveRoute") ok = actions.clearAdaptiveRoute();
      }
      if (ok) executed.push(tc);
    });
    return executed;
  }

  function setLanguage(lang, silent) {
    state.lang = lang === "en" ? "en" : "zh";
    try { window.sessionStorage.setItem("b2light_ai_lang", state.lang); } catch (_) {}
    updateLanguageChrome();
    if (!silent) {
      state.history = [];
      renderWelcome();
      scrollToBottom();
    }
  }

  async function generateHrBrief(trackId) {
    if (!state.initialized) init();
    if (!state.isOpen) open();

    var kb = getKB();
    var engine = getEngine();
    var tr = kb.hrBriefTracks && kb.hrBriefTracks[trackId] ? kb.hrBriefTracks[trackId] : null;
    var label = tr ? (isEn() ? "Generate HR referral brief: " + tr.roleEn : "一键生成 HR 推荐简报：" + tr.roleZh) : (isEn() ? "Generate HR brief" : "生成 HR 推荐简报");

    stopStreaming();
    appendUserBubble(label);
    state.history.push({ role: "user", content: label });
    var shell = createAssistantShell();
    var res = engine && engine.generateHrBrief
      ? await engine.generateHrBrief(trackId, { lang: state.lang })
      : { text: "Brief generator unavailable.", mode: "local" };
    state.history.push({ role: "assistant", content: res.text });
    finalizeAssistantMessage(shell, res, false);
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

  var savedScrollY = 0;

  function syncMobileViewport() {
    if (!els.overlay) return;
    if (!state.isOpen || window.innerWidth > 768 || !window.visualViewport) {
      els.overlay.style.top = "";
      els.overlay.style.height = "";
      return;
    }
    var vv = window.visualViewport;
    els.overlay.style.top = Math.max(0, Math.round(vv.offsetTop)) + "px";
    els.overlay.style.height = Math.round(vv.height) + "px";
  }

  function bindViewportListeners(enable) {
    if (!window.visualViewport) return;
    if (enable) {
      window.visualViewport.addEventListener("resize", syncMobileViewport);
      window.visualViewport.addEventListener("scroll", syncMobileViewport);
      syncMobileViewport();
    } else {
      window.visualViewport.removeEventListener("resize", syncMobileViewport);
      window.visualViewport.removeEventListener("scroll", syncMobileViewport);
      syncMobileViewport();
    }
  }

  function open(opts) {
    if (!state.initialized) init();
    if (!state.isOpen) {
      savedScrollY = window.scrollY || window.pageYOffset || 0;
    }
    state.isOpen = true;
    els.overlay.classList.add("is-open");
    els.fab.classList.add("is-hidden");
    document.body.classList.add("b2-ai-lock");
    if (window.innerWidth <= 768) {
      document.body.style.top = "-" + savedScrollY + "px";
      bindViewportListeners(true);
    }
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
    bindViewportListeners(false);
    var hadFixedBody = Boolean(document.body.style.top);
    document.body.classList.remove("b2-ai-lock");
    document.body.style.top = "";
    if (hadFixedBody) {
      window.scrollTo(0, savedScrollY);
    }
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
    var detectedTools = engine && engine.detectToolCalls ? engine.detectToolCalls(text, state.lang) : [];
    var executedTools = executeToolCalls(detectedTools);

    var res;
    if (engine) {
      res = await engine.ask(text, {
        persona: state.persona,
        lang: state.lang,
        currentProject: state.currentSlug,
        history: state.history,
        isPreset: Boolean(options && options.isPreset),
        toolCalls: executedTools
      });
    } else {
      res = { text: isEn() ? "Knowledge engine loading..." : "本地知识引擎尚未加载完成，请稍后重试。", mode: "local" };
    }
    if (executedTools.length) res.toolCalls = executedTools;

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
        lang: state.lang,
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
        lang: state.lang,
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
    setPersona: setPersona,
    setLanguage: setLanguage,
    generateHrBrief: generateHrBrief
  };

  if (document.readyState !== "loading") {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
