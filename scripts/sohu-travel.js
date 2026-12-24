/* ==========================================================================
   Sohu Travel System — Interactive Experience & Data Visualization Engine
   Works seamlessly on static HTTP & local file:// preview
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("st-js");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------------
     0. Apple Liquid Glass Cursor Specular Glare & Subtle Hero 3D Tilt
     ---------------------------------------------------------------------- */
  const glareTargets = document.querySelectorAll(
    ".st-hero-card, .st-arch-shell, .st-lab-window, .st-thanks-card"
  );
  glareTargets.forEach((el) => {
    el.classList.add("st-glass-interactive");
    if (el.dataset.stGlareBound === "1") return;
    el.dataset.stGlareBound = "1";
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  const heroStage = document.getElementById("st-hero-stage");
  const heroDevice = document.getElementById("st-hero-device");
  if (
    heroStage &&
    heroDevice &&
    !reducedMotion &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    let rafId = 0;
    let lx = 0;
    let ly = 0;
    const updateTilt = () => {
      rafId = 0;
      const r = heroStage.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const nx = ((lx - r.left) / r.width - 0.5) * 2;
      const ny = ((ly - r.top) / r.height - 0.5) * 2;
      heroDevice.style.transform = `perspective(920px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4.5).toFixed(2)}deg)`;
    };
    heroStage.addEventListener("pointermove", (e) => {
      lx = e.clientX;
      ly = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(updateTilt);
    });
    heroStage.addEventListener("pointerleave", () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      heroDevice.style.transform = "";
    });
  }

  /* ----------------------------------------------------------------------
     1. Scroll Reveal + Animated Metric Counters (with safe fallback)
     ---------------------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll(".st-reveal"));
  const countEls = Array.from(document.querySelectorAll("[data-count-to]"));

  function animateCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    const target = Number(el.dataset.countTo || 0);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const formatted = target >= 1000 ? target.toLocaleString("en-US") : String(target);
    el.textContent = `${prefix}${formatted}${suffix}`;
  }

  const revealVisibleImmediate = () => {
    revealEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top <= window.innerHeight * 0.96) el.classList.add("is-visible");
    });
    countEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top <= window.innerHeight * 0.96) animateCounter(el);
    });
  };
  revealVisibleImmediate();

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.hasAttribute("data-count-to")) animateCounter(entry.target);
            entry.target.querySelectorAll("[data-count-to]").forEach(animateCounter);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px 40px 0px" }
    );
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible")) io.observe(el); });
    countEls.forEach((el) => { if (el.dataset.counted !== "1") io.observe(el); });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    countEls.forEach(animateCounter);
  }

  setTimeout(() => {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    countEls.forEach(animateCounter);
  }, 1400);

  /* ----------------------------------------------------------------------
     2. Floating TOC ScrollSpy
     ---------------------------------------------------------------------- */
  const tocLinks = Array.from(document.querySelectorAll(".st-toc-link"));
  const sections = tocLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            tocLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-30% 0px -58% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ----------------------------------------------------------------------
     3. Interactive System Architecture Explorer
     ---------------------------------------------------------------------- */
  const archInfoMap = {
    touchpoints:
      "<strong>多端触点层</strong>：整合 PC 工作台、移动端「狐小e」与差旅 AI 矩阵（狐务员右侧抽屉/全屏、员工端 AI 智能行程规划、管理端 AI 差旅数据看板 / NL2BI），实现日常/国际/高管/项目四类场景同源展示与智能服务闭环。",
    engines:
      "<strong>核心业务与 AI 引擎层</strong>：承载统一申请路由、变更&超标合流、PR 预占用与后补校验、宝库订票调度（bookCode 防覆盖）、数电票批量解析验真、项目差旅轻维表同步、租车双维审批，以及「静态制度 RAG + 职级动态规则 + Function Calling 工具调用」AI 引擎。",
    external:
      "<strong>外部商旅生态层</strong>：对接宝库商旅引擎（每日 0 点同步城市库与三字码映射）、元通/UATP 及国航两方结算渠道、国家税务数电票接口，打通全球航线预订与行程单数字化。",
    foundation:
      "<strong>内部底座与技术升级层</strong>：打通 PS 人事主数据（证件签发国三转二字码）、PR 采购预算系统、ERP 结账付款、企业工作流、云文档轻维表及技术平台主 Agent；完成 JDK 1.6→1.8 与 Spring 3.x→5.3 升级，接口提速 30%–40%、慢查询降 50%。"
  };

  const archBtns = document.querySelectorAll("[data-arch-target]");
  const archLayers = document.querySelectorAll(".st-arch-layer");
  const archInspector = document.getElementById("st-arch-inspector");

  function selectArchLayer(key) {
    archBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.archTarget === key));
    archLayers.forEach((l) => l.classList.toggle("is-selected", l.dataset.archLayer === key));
    if (archInspector && archInfoMap[key]) {
      archInspector.innerHTML = archInfoMap[key];
    }
  }

  archBtns.forEach((btn) => btn.addEventListener("click", () => selectArchLayer(btn.dataset.archTarget)));
  archLayers.forEach((layer) => layer.addEventListener("click", () => selectArchLayer(layer.dataset.archLayer)));

  /* ----------------------------------------------------------------------
     4. Requirement Priority Filter (P0 / P1 / P2)
     ---------------------------------------------------------------------- */
  const reqBtns = document.querySelectorAll("[data-req-filter]");
  const reqCards = document.querySelectorAll(".st-req-card");
  reqBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.reqFilter;
      reqBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      reqCards.forEach((card) => {
        const match = f === "all" || card.dataset.prio === f;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* ----------------------------------------------------------------------
     5. Daily Travel Before / After Comparison Switch
     ---------------------------------------------------------------------- */
  const baBtns = document.querySelectorAll("[data-ba-mode]");
  const baPanels = document.querySelectorAll("[data-ba-panel]");
  baBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.baMode;
      baBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      baPanels.forEach((p) => {
        p.style.display = p.dataset.baPanel === mode ? "grid" : "none";
      });
    });
  });

  /* ----------------------------------------------------------------------
     6. E-Invoice Verification Interactive Lab
     ---------------------------------------------------------------------- */
  const invData = {
    flight: [
      { order: "T2025071801", ticket: "999-2407189021", type: "出票", channel: "元通 / UATP", bill: "¥1,350", inv: "¥1,350", status: "一致", state: "ok", note: "自动验真通过" },
      { order: "T2025071808", ticket: "999-2407189155", type: "改期", channel: "国航两方", bill: "¥2,180", inv: "¥2,180", status: "一致", state: "ok", note: "客票号+金额二次匹配" },
      { order: "T2025071903", ticket: "784-9901234412", type: "出票", channel: "元通 / UATP", bill: "¥1,640", inv: "¥1,590", status: "不一致", state: "err", note: "金额差异 ¥50，需填备注" },
      { order: "T2025072011", ticket: "999-2407201102", type: "退票", channel: "国航两方", bill: "¥120", inv: "—", status: "待匹配", state: "warn", note: "退票场景无电子发票" }
    ],
    train: [
      { order: "T2025071814", ticket: "E827361904", type: "正常", channel: "铁路电子客票", bill: "¥553", inv: "¥553", status: "一致", state: "ok", note: "购买方抬头校验一致" },
      { order: "T2025071922", ticket: "E827399018", type: "改签", channel: "铁路电子客票", bill: "¥612", inv: "¥612", status: "一致", state: "ok", note: "进项税额自动拆分" },
      { order: "T2025072105", ticket: "E827410092", type: "正常", channel: "铁路电子客票", bill: "¥420", inv: "¥420", status: "抬头异常", state: "err", note: "购买方名称≠费用公司" }
    ]
  };

  let invTab = "flight";
  let invFilter = "all";
  let invVerifiedBoost = false;

  const invBody = document.getElementById("st-inv-tbody");
  const invStatusText = document.getElementById("st-inv-status-text");
  const invVerifyBtn = document.getElementById("st-btn-verify-inv");

  function renderInvoiceRows() {
    if (!invBody) return;
    const rows = (invData[invTab] || []).filter((r) => {
      if (invFilter === "all") return true;
      if (invFilter === "ok") return r.state === "ok";
      return r.state !== "ok";
    });

    invBody.innerHTML = rows
      .map((r) => {
        const badgeCls =
          r.state === "ok" ? "st-chip--ok" : r.state === "err" ? "st-chip--err" : "st-chip--warn";
        const rowStyle = r.state === "err" ? ' style="background: var(--st-danger-soft);"' : "";
        return `
          <tr${rowStyle}>
            <td style="font-family:var(--font-mono);color:var(--st-accent);font-weight:600;">${r.order}</td>
            <td style="font-family:var(--font-mono);">${r.ticket}</td>
            <td>${r.type}</td>
            <td>${r.channel}</td>
            <td style="font-family:var(--font-mono);">${r.bill}</td>
            <td style="font-family:var(--font-mono);">${r.inv}</td>
            <td><span class="st-chip ${badgeCls}">${r.status}</span></td>
            <td>${r.note}</td>
          </tr>`;
      })
      .join("");
  }

  document.querySelectorAll("[data-inv-tab]").forEach((b) => {
    b.addEventListener("click", () => {
      invTab = b.dataset.invTab;
      document.querySelectorAll("[data-inv-tab]").forEach((x) => x.classList.toggle("is-active", x === b));
      renderInvoiceRows();
    });
  });

  document.querySelectorAll("[data-inv-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      invFilter = b.dataset.invFilter;
      document.querySelectorAll("[data-inv-filter]").forEach((x) => x.classList.toggle("is-active", x === b));
      renderInvoiceRows();
    });
  });

  if (invVerifyBtn) {
    invVerifyBtn.addEventListener("click", () => {
      if (invVerifiedBoost) return;
      invVerifiedBoost = true;
      invVerifyBtn.disabled = true;
      invVerifyBtn.textContent = "批量解析与验真中…";
      if (invStatusText) invStatusText.textContent = "正在比对电子客票号、购买方名称与含税金额…";
      setTimeout(() => {
        invData.flight[3].inv = "¥120";
        invData.flight[3].status = "一致";
        invData.flight[3].state = "ok";
        invData.flight[3].note = "人工补录核验完成";
        invVerifyBtn.textContent = "✓ 本批次已自动校验完成";
        if (invStatusText) invStatusText.textContent = "完成校验：一致记录自动归档，异常行标红锁定备注必填。";
        renderInvoiceRows();
      }, 650);
    });
  }
  renderInvoiceRows();

  /* ----------------------------------------------------------------------
     7. Travel AI Assistant Streaming Chat Demo
     ---------------------------------------------------------------------- */
  const aiScenarios = {
    hotel: {
      q: "我是 5 级员工，下周去北京出差，酒店住宿标准是多少？可以订火车一等座吗？",
      a: "已结合您的职级（5 级）与出差目的地（北京 · 一线城市）匹配公司动态差旅政策：\n1. 住宿标准：北京地区酒店上限为 650 元 / 间夜（含税）；若超出标准将自动流转超标审批。\n2. 火车席别：普通员工标准为二等座 / 硬卧；但在单程预算额度范围内，宝库订票支持自选不超预算的席别。",
      disclaimer: "提示：以上政策按当前职级与城市实时匹配，具体金额与审批流以差旅系统最终展示为准。"
    },
    status: {
      q: "我的差旅单 T2025081902 卡在谁那里了？为什么还没出票？",
      a: "已调取您的个人差旅单据接口（T2025081902 · 北京→深圳）：\n• 当前节点：ES 报预算核定中（由于返程当日航班临时无实时报价，触发「预算待确认」非阻塞提交流程）。\n• 下一步：ES 老师填写参考预算后，将通过狐小e服务号向您推送提醒并进入直属审批。",
      disclaimer: "提示：仅查询当前登录员工本人及代提权限范围内的单据状态。"
    },
    pr: {
      q: "我临时要紧急飞广州，来不及先提 PR 采购单了怎么办？",
      a: "您可以直接发起「国内日常差旅」先走审批并订票出行！系统已支持 PR 单后补机制：\n• 操作路径：我的行程 → 进入该已审批差旅单 → 发起「差旅变更」→ 关联补录 PR 单号。\n• 规则提醒：请在行程结束前完成 PR 后补与财务审批闭环，无需再走线下邮件审批。",
      disclaimer: "提示：关联后补 PR 单需完成审批后方可进入财务对账与结账。"
    },
    delay: {
      q: "火车晚点导致需要改签，差旅单需要重新审批吗？",
      a: "根据当前差旅变更与预算占用规则：\n1. 若改签后票价未超出原差旅单已批预算，且出发/到达城市未跨类型变动，可直接通过宝库改签并自动同步票号。\n2. 若行程要素变更或预算超出原额度，系统将把「变更与超标」合流提交，审批页仅高亮变动行程。",
      disclaimer: "提示：信息仅供参考，实际是否触发审批以差旅系统校验结果为准。"
    },
    plan: {
      q: "下周三至周五从北京去上海出差，偏好早班高铁和静安区酒店，帮我规划合规行程并生成申请单。",
      a: "已结合您的职级差标（上海住宿上限示例）、历史出行偏好与当日车次酒店报价，生成 2 套合规最优方案（演示示例）：\n• 方案 A（推荐 · 全部合规）：去程 G1（早班高铁直达上海虹桥，二等座）+ 静安寺商圈协议酒店（含税单晚不超标，距地铁步行 4 分钟）+ 返程周五晚班高铁。\n• 方案 B（更低成本）：去程早班次高铁错峰发车，住宿选静安边缘协议店，总预算较方案 A 再省约 12%。\n• 下一步：确认方案后点击「一键带入差旅申请单」，自动回填往返行程、城市与参考预算，无需手工重复录入。",
      disclaimer: "提示：以上为交互演示示例；实际车次、协议价与差标金额以系统实时接口返回为准。"
    },
    nl2bi: {
      q: "查看部门本季度差旅费用大盘、高频航线和超标主要原因。",
      a: "已通过组织架构权限校验并生成部门差旅 NL2BI 洞察摘要（交互演示数据，非真实保密账单）：\n• 费用结构：机票占比最高，酒店与打车/火车次之，结构与集团基线接近。\n• 高频航线 TOP：北京–上海、北京–深圳、北京–广州位列前三，集中于业务线跨区项目支持与客户拜访。\n• 超标热点归因：主要由临近出发（≤ 2 天）高折扣舱位减少及重点展会期间核心商圈酒店溢价引起。\n• 支持继续下钻追问：「对比上季度临近订票占比」或「定位超标率最高的出差项目」。",
      disclaimer: "提示：演示回答仅展示 NL2BI 交互形态与归因结构，未披露真实未公开部门财务明细。"
    }
  };

  const aiBtns = document.querySelectorAll("[data-ai-key]");
  const aiUserEl = document.getElementById("st-ai-user-msg");
  const aiReplyEl = document.getElementById("st-ai-reply-msg");
  let streamTimer = null;

  function playAiScenario(key) {
    const item = aiScenarios[key];
    if (!item || !aiUserEl || !aiReplyEl) return;
    aiBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.aiKey === key));
    aiUserEl.textContent = item.q;
    if (streamTimer) clearInterval(streamTimer);

    if (reducedMotion) {
      aiReplyEl.innerHTML = `${item.a.replace(/\n/g, "<br>")}<div class="st-chat-disclaimer">${item.disclaimer}</div>`;
      return;
    }

    const chars = Array.from(item.a);
    let idx = 0;
    aiReplyEl.innerHTML = '<span class="st-cursor"></span>';
    streamTimer = setInterval(() => {
      idx += 3;
      const slice = chars.slice(0, idx).join("").replace(/\n/g, "<br>");
      if (idx >= chars.length) {
        clearInterval(streamTimer);
        aiReplyEl.innerHTML = `${slice}<div class="st-chat-disclaimer">${item.disclaimer}</div>`;
      } else {
        aiReplyEl.innerHTML = `${slice}<span class="st-cursor"></span>`;
      }
    }, 24);
  }

  aiBtns.forEach((btn) => btn.addEventListener("click", () => playAiScenario(btn.dataset.aiKey)));
  playAiScenario("hotel");

  /* ----------------------------------------------------------------------
     8. Desensitized Live Gemini Sandbox (AI Itinerary Planner + NL2BI)
     ---------------------------------------------------------------------- */
  const escapeTxt = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const mdSimple = (s) =>
    escapeTxt(s)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");

  const sbTabs = document.querySelectorAll("[data-sandbox-tab]");
  sbTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.sandboxTab;
      sbTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.getElementById("st-sandbox-itinerary")?.classList.toggle("is-active", target === "itinerary");
      document.getElementById("st-sandbox-nl2bi")?.classList.toggle("is-active", target === "nl2bi");
    });
  });

  const planBtn = document.getElementById("st-sb-plan-btn");
  const planOut = document.getElementById("st-sb-plan-output");
  const ticketToast = document.getElementById("st-sb-ticket-toast");

  async function runItinerarySandbox() {
    if (!planOut) return;
    const from = document.getElementById("st-sb-from")?.value.trim() || "北京";
    const to = document.getElementById("st-sb-to")?.value.trim() || "上海";
    const days = Number(document.getElementById("st-sb-days")?.value || 3);
    const level = document.getElementById("st-sb-level")?.value || "L5";
    const pref = document.getElementById("st-sb-pref")?.value.trim() || "";

    if (ticketToast) ticketToast.style.display = "none";
    if (planBtn) {
      planBtn.disabled = true;
      planBtn.textContent = "生成方案中…";
    }
    planOut.innerHTML = `<div class="st-sb-loading">正在结合职级差标（${escapeTxt(level)}）与偏好校验合规方案…</div>`;

    let res;
    if (window.B2LIGHT_AI_ENGINE && window.B2LIGHT_AI_ENGINE.runTravelSandbox) {
      res = await window.B2LIGHT_AI_ENGINE.runTravelSandbox({ type: "itinerary", from, to, days, level, pref });
    } else {
      const cap = level === "L6" ? 850 : level === "L4" ? 500 : 650;
      res = {
        mode: "local",
        summary: `已按 ${level}（${to}住宿上限 ¥${cap}/晚）生成 2 套脱敏合规方案。`,
        plans: [
          { badge: "推荐 · 体验合规", title: `${from} ↔ ${to}（早班优选）`, detail: `协议酒店约 ¥${Math.round(cap * 0.88)}/晚 × ${Math.max(1, days - 1)} 晚，符合职级差标。`, total: 1106 + Math.round(cap * 0.88) * Math.max(1, days - 1), saving: "差标内合规" },
          { badge: "极致省钱 · 预算优先", title: `${from} ↔ ${to}（错峰低价）`, detail: `外围高分协议店约 ¥${Math.round(cap * 0.72)}/晚，预计更省成本。`, total: 960 + Math.round(cap * 0.72) * Math.max(1, days - 1), saving: "更优预算控制" }
        ]
      };
    }

    if (planBtn) {
      planBtn.disabled = false;
      planBtn.textContent = "✦ 生成合规方案";
    }

    const modeTag = res.mode === "cloud" ? `✦ 云端 Gemini 实时建议（${escapeTxt(res.provider || "flash")}）` : "本地脱敏计算引擎（离线秒级兜底）";
    const cardsHtml = (res.plans || [])
      .map(
        (p, i) => `
      <div class="st-sb-plan-card${i === 0 ? " is-primary" : ""}">
        <div class="st-sb-plan-head">
          <span class="st-chip ${i === 0 ? "st-chip--ok" : "st-chip--info"}">${escapeTxt(p.badge)}</span>
          <strong class="st-sb-plan-price">¥${Number(p.total).toLocaleString()}</strong>
        </div>
        <h4>${escapeTxt(p.title)}</h4>
        <p>${escapeTxt(p.detail)}</p>
        <div class="st-sb-plan-foot">
          <span class="st-sb-saving">${escapeTxt(p.saving)}</span>
          <button type="button" class="st-sb-fill-btn" data-fill-plan="${i}">一键带入模拟差旅单 →</button>
        </div>
      </div>`
      )
      .join("");

    planOut.innerHTML = `
      <div class="st-sb-summary">${mdSimple(res.summary)}<span class="st-sb-mode">${modeTag}</span></div>
      <div class="st-sb-plans-grid">${cardsHtml}</div>
    `;

    planOut.querySelectorAll("[data-fill-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = res.plans[Number(btn.dataset.fillPlan)];
        if (!ticketToast || !picked) return;
        const mockNo = `DEMO-${new Date().getFullYear()}12-${String(Math.floor(100 + Math.random() * 899))}`;
        ticketToast.style.display = "block";
        ticketToast.innerHTML = `✓ 已模拟回填差旅申请单 <strong>${mockNo}</strong>：${escapeTxt(from)} → ${escapeTxt(to)}（${days} 天 · ${escapeTxt(level)} · ${escapeTxt(picked.badge)}），参考预算 <strong>¥${Number(picked.total).toLocaleString()}</strong>，无需手工重复录入字段。`;
      });
    });
  }

  if (planBtn) planBtn.addEventListener("click", runItinerarySandbox);
  document.querySelectorAll("[data-sb-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fromEl = document.getElementById("st-sb-from");
      const toEl = document.getElementById("st-sb-to");
      const daysEl = document.getElementById("st-sb-days");
      const prefEl = document.getElementById("st-sb-pref");
      if (btn.dataset.sbPreset === "shenzhen") {
        if (fromEl) fromEl.value = "北京";
        if (toEl) toEl.value = "深圳";
        if (daysEl) daysEl.value = "2";
        if (prefEl) prefEl.value = "高性价比直飞，南山科技园附近协议酒店";
      } else {
        if (fromEl) fromEl.value = "北京";
        if (toEl) toEl.value = "上海";
        if (daysEl) daysEl.value = "3";
        if (prefEl) prefEl.value = "偏好早班高铁，静安区地铁沿线酒店";
      }
      runItinerarySandbox();
    });
  });

  // Tab 2: NL2BI Sandbox
  const nlAskBtn = document.getElementById("st-nl-ask-btn");
  const nlInput = document.getElementById("st-nl-input");
  const nlOut = document.getElementById("st-nl-output");

  async function runNl2biSandbox(presetQuery) {
    if (!nlOut) return;
    const query = (presetQuery || (nlInput ? nlInput.value : "")).trim() || "本季度差旅超标的主要原因是什么？";
    if (nlInput && presetQuery) nlInput.value = presetQuery;

    if (nlAskBtn) {
      nlAskBtn.disabled = true;
      nlAskBtn.textContent = "分析中…";
    }
    nlOut.innerHTML = `<span class="st-sb-loading">正在解析自然语言指标口径并生成脱敏归因结论…</span>`;

    let res;
    if (window.B2LIGHT_AI_ENGINE && window.B2LIGHT_AI_ENGINE.runTravelSandbox) {
      res = await window.B2LIGHT_AI_ENGINE.runTravelSandbox({ type: "nl2bi", query });
    } else {
      res = {
        mode: "local",
        focus: "over",
        insight: "**超标归因（脱敏模拟）**：近 3 个月超标单约 **61%** 来自临近出发 ≤ 2 天订票，**27%** 来自展会期间酒店溢价。"
      };
    }

    if (nlAskBtn) {
      nlAskBtn.disabled = false;
      nlAskBtn.textContent = "✦ NL2BI 分析";
    }

    document.querySelectorAll("[data-bar-group]").forEach((grp) => {
      grp.classList.toggle("is-highlighted", res.focus && grp.dataset.barGroup === res.focus);
    });

    const tag = res.mode === "cloud" ? `✦ 云端 Gemini 实时归因（${escapeTxt(res.provider || "flash")}）` : "本地脱敏分析引擎（离线秒级兜底）";
    nlOut.innerHTML = `${mdSimple(res.insight)}<div class="st-sb-mode" style="margin-top:8px;">${tag} · 仅演示交互与归因结构，非真实财务明细</div>`;
  }

  if (nlAskBtn) nlAskBtn.addEventListener("click", () => runNl2biSandbox());
  if (nlInput) {
    nlInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runNl2biSandbox();
      }
    });
  }
  document.querySelectorAll("[data-nl-q]").forEach((btn) => {
    btn.addEventListener("click", () => runNl2biSandbox(btn.dataset.nlQ));
  });
});
