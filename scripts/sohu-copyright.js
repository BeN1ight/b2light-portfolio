/* ==========================================================================
   Sohu Video Copyright System — Interactive Architecture & Compliance Sandbox
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  document.documentElement.classList.add("vc-js");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------------
     0. Interactive Hero Cinema Player & Timecode Scrubber
     ---------------------------------------------------------------------- */
  const heroPlayer = document.getElementById("vc-hero-player");
  const playBtn = document.getElementById("vc-btn-play-toggle");
  const tcEl = document.getElementById("vc-player-tc");
  const stateEl = document.getElementById("vc-player-state");
  const fillEl = document.getElementById("vc-scrubber-fill");
  if (heroPlayer && playBtn) {
    let isPlaying = !reducedMotion;
    let seconds = 4462; // 01:14:22
    let pct = 68;
    heroPlayer.classList.toggle("is-playing", isPlaying);
    playBtn.textContent = isPlaying ? "❚❚" : "▶";

    const fmtTc = (s) => {
      const h = String(Math.floor(s / 3600)).padStart(2, "0");
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      const sec = String(s % 60).padStart(2, "0");
      return `TC ${h}:${m}:${sec} · 7s → 2s`;
    };

    setInterval(() => {
      if (!isPlaying) return;
      seconds += 1;
      pct = pct >= 96 ? 18 : pct + 1.2;
      if (tcEl) tcEl.textContent = fmtTc(seconds);
      if (fillEl) fillEl.style.width = `${pct.toFixed(1)}%`;
    }, 1000);

    playBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      heroPlayer.classList.toggle("is-playing", isPlaying);
      playBtn.textContent = isPlaying ? "❚❚" : "▶";
      if (stateEl) {
        stateEl.textContent = isPlaying ? "● 播控运行中" : "❚❚ 已暂停预览";
        stateEl.style.color = isPlaying ? "#34d399" : "#fbbf24";
      }
    });
  }

  /* ----------------------------------------------------------------------
     1. Scroll Reveal & KPI Counter Animation
     ---------------------------------------------------------------------- */
  const reveals = Array.from(document.querySelectorAll(".vc-reveal"));
  const counters = Array.from(document.querySelectorAll("[data-vc-count]"));

  function runCounter(el) {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    const target = Number(el.dataset.vcCount || 0);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    if (reducedMotion || !Number.isFinite(target)) {
      el.textContent = `${prefix}${target}${suffix}`;
      return;
    }
    const start = performance.now();
    const duration = 850;
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const val = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = `${prefix}${val}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = `${prefix}${target}${suffix}`;
    };
    requestAnimationFrame(step);
  }

  const checkImmediate = () => {
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) el.classList.add("is-visible");
    });
    counters.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) runCounter(el);
    });
  };
  checkImmediate();

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.hasAttribute("data-vc-count")) runCounter(entry.target);
            entry.target.querySelectorAll("[data-vc-count]").forEach(runCounter);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
    );
    reveals.forEach((el) => { if (!el.classList.contains("is-visible")) io.observe(el); });
    counters.forEach((el) => { if (el.dataset.counted !== "1") io.observe(el); });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
    counters.forEach(runCounter);
  }

  setTimeout(() => {
    reveals.forEach((el) => el.classList.add("is-visible"));
    counters.forEach(runCounter);
  }, 1400);

  /* ----------------------------------------------------------------------
     2. Sticky Horizontal Chapter Bar ScrollSpy
     ---------------------------------------------------------------------- */
  const stripLinks = Array.from(document.querySelectorAll(".vc-strip-link"));
  const sections = stripLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            stripLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ----------------------------------------------------------------------
     3. 218 -> 89 System Pruning Interactive Matrix (8 Capability Domains)
     ---------------------------------------------------------------------- */
  const domains = {
    purchase: {
      title: "① 采购管理（保留 5 项 · 下线 34 项）",
      keepPct: 13,
      keep: ["采购申请（统一新采购中心入口）", "剧集维护（支持调增调减）", "供应商主数据联动", "授权维护与预算审批状况"],
      drop: ["版权自建采购申请/合同/付款（26项全下线）", "旧版权采购合同管理", "旧付款计划与续约列表", "重复供应商注册表单"],
      note: "将单部剧、打包剧、全剧库、付费分成、保底分成全部收口至采购中心、合同系统与 PR 系统，取消 34 项重复菜单。"
    },
    rights: {
      title: "② 权益管理（保留 9 项 · 下线 11 项）",
      keepPct: 45,
      keep: ["待操作列表（采购/自制/换剧/付费分成）", "权益列表（含赠送全量追溯）", "分端权益修改与同步时间", "权益重叠校验与延期法务审批"],
      drop: ["分散的 3 处上下线管理旧菜单", "付费内容管理下的旧上下线入口", "待上线/临近上线/已下线冗余列表"],
      note: "彻底合并分散的上下线入口，所有剧集类型在单一权益工作台完成合规校验与 VRS 上下线联动。"
    },
    inhouse: {
      title: "③ 自制管理（保留 12 项 · 下线 23 项）",
      keepPct: 34,
      keep: ["自制工作台（7 节点全链路串联）", "排播表与上线状态管理", "自制费用/权益模板", "自制共管账户与结案 VV 核算"],
      drop: ["自建自制合同管理（回归合同系统）", "自建自制费用/付款管理（回归 PR）", "自制供应商配置与旧评分规则（18 项清理）"],
      note: "保留影视制片核心业务，将立项预算、合同用章与付款计划剥离给 PR 与合同专业系统，支持 3 端移动审批。"
    },
    finance: {
      title: "④ 财务管理（保留 19 项 · 下线 18 项）",
      keepPct: 51,
      keep: ["会计科目映射与自动会计规则", "资产折旧与 EBS 资产同步", "付费分成财务规则与结算", "财务资产与费用确认（IA）管理"],
      drop: ["16 项长期废弃的旧财务报表", "冗余费用审核及低频核算子菜单"],
      note: "守住影视资产入账、摊销与 EBS 对接核心壁垒，下线 16 项零使用率旧报表。"
    },
    distrib: {
      title: "⑤ 分销 / 换剧 / IP（保留 27 项 · 下线 5 项）",
      keepPct: 84,
      keep: ["客户名录与分销合同/发票管理", "换剧方案与换剧合同申请", "独家剧查询与 IP 评审管理"],
      drop: ["IP 用户管理", "分销收入旧 BI 报表等 3 项冗余功能"],
      note: "换剧上下线已合入统一权益管理，其余分销与 IP 评审维持轻量稳定运行。"
    },
    query: {
      title: "⑥ 剧集查询（保留 8 项 · 下线 5 项）",
      keepPct: 62,
      keep: ["统一采购/自制/换剧剧集查询", "合同与补充协议关联查询", "KIS 剧集信息同步与全年播出计划"],
      drop: ["旧版零散综合查询统计", "长期失效的第三方影视评分同步页面"],
      note: "收口为统一剧集主数据查询入口，为 KIS 与 VRS 提供准确口径。"
    },
    report: {
      title: "⑦ 报表管理（保留 0 项 · 下线 24 项 → 解耦至 BI）",
      keepPct: 4,
      keep: ["由独立异步 Java 报表服务 + MySQL 结果库承接"],
      drop: ["剧集性价比分析 / 独家剧价值评估等 15 项失效报表", "强耦合 Oracle DBLink 的 9 项旧资产统计表"],
      note: "作为「去 O」先行专项，彻底剥离强依赖 Oracle 存储过程的 24 项旧报表，通过 Java 服务异步写入 MySQL 与 BI。"
    },
    admin: {
      title: "⑧ 管理员与底座配置（保留 9 项 · 下线 9 项）",
      keepPct: 50,
      keep: ["RBAC 角色与资源权限隔离", "后台任务监控（迁往 XXL-JOB）", "我方主体同步与工作流管理"],
      drop: ["重复员工信息维护与旧版消息通知配置等 9 项菜单"],
      note: "建立统一权限隔离基线，为数据库迁移与 Tomcat 拆分部署扫清冗余配置障碍。"
    }
  };

  const domainBtns = document.querySelectorAll("[data-domain]");
  const domTitle = document.getElementById("vc-dom-title");
  const domKeepBar = document.getElementById("vc-dom-keep-bar");
  const domKeepList = document.getElementById("vc-dom-keep-list");
  const domDropList = document.getElementById("vc-dom-drop-list");
  const domNote = document.getElementById("vc-dom-note");

  function selectDomain(key) {
    const d = domains[key];
    if (!d) return;
    domainBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.domain === key));
    if (domTitle) domTitle.textContent = d.title;
    if (domKeepBar) domKeepBar.style.width = `${d.keepPct}%`;
    if (domKeepList) domKeepList.innerHTML = d.keep.map((x) => `<li>${x}</li>`).join("");
    if (domDropList) domDropList.innerHTML = d.drop.map((x) => `<li>${x}</li>`).join("");
    if (domNote) domNote.textContent = d.note;
  }

  domainBtns.forEach((btn) => btn.addEventListener("click", () => selectDomain(btn.dataset.domain)));
  selectDomain("purchase");

  /* ----------------------------------------------------------------------
     4. Terminal Rights Compliance & Overlap Simulator
     ---------------------------------------------------------------------- */
  const simTypeBtns = document.querySelectorAll("[data-sim-type]");
  const chkOverdue = document.getElementById("vc-chk-overdue");
  const chkUnsigned = document.getElementById("vc-chk-unsigned");
  const chkOverlap = document.getElementById("vc-chk-overlap");
  const chkLate16 = document.getElementById("vc-chk-late16");
  const btnRunSim = document.getElementById("vc-btn-run-rights");
  const simOutput = document.getElementById("vc-rights-output");
  let currentSimType = "purchase";

  function runRightsCheck() {
    if (!simOutput) return;
    const checkedTerms = Array.from(document.querySelectorAll("input[name='vc-term']:checked")).map((i) => i.value);
    const termsText = checkedTerms.length ? checkedTerms.join("、") : "未选择授权端";

    const alerts = [];
    let severity = "ok";

    if (!checkedTerms.length) {
      severity = "danger";
      alerts.push("⛔ 请至少勾选 1 个授权终端（PC / PAD / Mobile / OTT / IPTV）。");
    }

    if (currentSimType === "inhouse") {
      alerts.push("ℹ️ <strong>自制剧规则</strong>：授权期间默认为「预计上线日期 – 无限期」，无超期法务审批与合同弹窗，若上线前曾被分销或换剧则自动转为非独家。");
    } else {
      if (chkLate16?.checked) {
        severity = "warn";
        alerts.push("⏰ <strong>播放通知 16:00 截点校验</strong>：当前已过 16:00，选择当日上线已自动清空并弹窗提示「16 点后上线应选择下一天」。");
      }
      if (chkOverdue?.checked) {
        severity = "warn";
        alerts.push("📎 <strong>超期上线（前 7 后 15 规则）</strong>：已强制展示「延期附件上传（≤50MB）」与「必填延期理由（≤250字）」，提交后流转至狐小e 法务待办审核。");
      }
      if (chkUnsigned?.checked) {
        severity = "warn";
        alerts.push("⚖️ <strong>未签署合同风险拦截</strong>：弹窗提示「该采购单暂未签署合同，确认是否提交上线」，放行同时通过服务号向法务推送风险评估告警。");
      }
      if (chkOverlap?.checked) {
        severity = "danger";
        alerts.push("🚫 <strong>KIS ID 跨类型权益重叠</strong>：检测到《长安旧事》（KIS-20260812）在 [" + termsText + "] 与历史「保底分成」授权期存在交集，已拦截提交并展示冲突明细表！");
      }
    }

    if (!alerts.length || (alerts.length === 1 && currentSimType === "inhouse")) {
      if (currentSimType !== "inhouse") {
        alerts.push(`✅ <strong>校验通过</strong>：剧集授权终端（${termsText}）权益无重叠、合同状态正常且未超期，可直接同步至 VRS 执行上线。`);
      }
    }

    simOutput.className = `vc-alert-box vc-alert-box--${severity}`;
    simOutput.innerHTML = alerts.map((a) => `<div style="margin-bottom:6px;">${a}</div>`).join("");
  }

  simTypeBtns.forEach((b) => {
    b.addEventListener("click", () => {
      currentSimType = b.dataset.simType;
      simTypeBtns.forEach((x) => x.classList.toggle("is-active", x === b));
      runRightsCheck();
    });
  });

  [chkOverdue, chkUnsigned, chkOverlap, chkLate16].forEach((el) => {
    if (el) el.addEventListener("change", runRightsCheck);
  });
  document.querySelectorAll("input[name='vc-term']").forEach((el) => el.addEventListener("change", runRightsCheck));
  if (btnRunSim) btnRunSim.addEventListener("click", runRightsCheck);
  runRightsCheck();

  /* ----------------------------------------------------------------------
     5. Episode Adjustment (调增 / 调减 / 换剧) & Amount Law Sandbox
     ---------------------------------------------------------------------- */
  const adjData = {
    swap: {
      rule: "不变类（换剧 / 档期微调）：总金额维持 ¥1,200 万不变，若涉及付款计划节点改动需补充协议。",
      ebs: "¥1,500 万",
      po: "¥1,200 万",
      contract: "¥1,200 万",
      paid: "¥400 万",
      rows: [
        { name: "《长安旧事》", status: "删除", badge: "vc-tag--red", price: "¥400 万 → ¥0", term: "PC / Mobile / OTT", note: "风险下线删除（未付清）" },
        { name: "《山河纪实》", status: "新增", badge: "vc-tag--green", price: "¥400 万", term: "PC / Mobile / OTT", note: "等额换入新剧集" },
        { name: "《星海迷航》", status: "变更", badge: "vc-tag--yellow", price: "¥800 万", term: "<s>IPTV</s> → PC/Mobile", note: "缩减终端触发下线预警" }
      ]
    },
    reduce: {
      rule: "调减类（风险艺人/未达标删剧）：调减后总金额跌至 ¥900 万（仍 ≥ 已付款 ¥400 万），自动释放 PR 预算 ¥300 万！",
      ebs: "¥1,500 万",
      po: "¥900 万 (释放 300万)",
      contract: "¥900 万",
      paid: "¥400 万",
      rows: [
        { name: "《法医探案录》", status: "删除", badge: "vc-tag--red", price: "<s>¥300 万</s> → ¥0", term: "PC / Mobile", note: "未分摊付款，允许删剧并释放 PR" },
        { name: "《星海迷航》", status: "正常", badge: "", price: "¥800 万", term: "PC / PAD / Mobile / OTT", note: "已确认资产，系统锁定禁止调高单价" },
        { name: "《江南烟雨》", status: "变更", badge: "vc-tag--yellow", price: "<s>¥150 万</s> → ¥100 万", term: "PC / Mobile", note: "单集与总价同步下调" }
      ]
    },
    increase: {
      rule: "调增类（新增采买剧集）：总金额增至 ¥1,450 万，需先发起增补采购单占用 EBS 预算（仍 ≤ EBS ¥1,500 万）。",
      ebs: "¥1,500 万",
      po: "¥1,450 万 (+250万)",
      contract: "¥1,450 万 (含补协)",
      paid: "¥400 万",
      rows: [
        { name: "《长安旧事》", status: "正常", badge: "", price: "¥400 万", term: "PC / Mobile / OTT", note: "原剧保持不变" },
        { name: "《星海迷航》", status: "正常", badge: "", price: "¥800 万", term: "PC / PAD / Mobile / OTT", note: "已分摊付款行禁止删除" },
        { name: "《极光追踪》", status: "新增", badge: "vc-tag--green", price: "¥250 万", term: "PC / Mobile / OTT", note: "增补采购并自动同步资产与版权" }
      ]
    }
  };

  const adjBtns = document.querySelectorAll("[data-adj-mode]");
  const adjRuleEl = document.getElementById("vc-adj-rule");
  const adjEbsEl = document.getElementById("vc-adj-ebs");
  const adjPoEl = document.getElementById("vc-adj-po");
  const adjContractEl = document.getElementById("vc-adj-contract");
  const adjPaidEl = document.getElementById("vc-adj-paid");
  const adjTbody = document.getElementById("vc-adj-tbody");

  function renderAdj(mode) {
    const d = adjData[mode];
    if (!d) return;
    adjBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.adjMode === mode));
    if (adjRuleEl) adjRuleEl.textContent = d.rule;
    if (adjEbsEl) adjEbsEl.textContent = d.ebs;
    if (adjPoEl) adjPoEl.textContent = d.po;
    if (adjContractEl) adjContractEl.textContent = d.contract;
    if (adjPaidEl) adjPaidEl.textContent = d.paid;
    if (adjTbody) {
      adjTbody.innerHTML = d.rows
        .map((r) => `
          <tr>
            <td><strong>${r.name}</strong></td>
            <td>${r.price}</td>
            <td>${r.term}</td>
            <td>${r.note}</td>
            <td><span class="vc-tag ${r.badge}">${r.status}</span></td>
          </tr>`)
        .join("");
    }
  }

  adjBtns.forEach((b) => b.addEventListener("click", () => renderAdj(b.dataset.adjMode)));
  renderAdj("swap");

  /* ----------------------------------------------------------------------
     6. In-House 7-Node Pipeline & Oracle-to-MySQL 4-Stage Migration
     ---------------------------------------------------------------------- */
  const pipeNodes = [
    { title: "01 · 自制意向（网络剧专属）", owner: "版权系统 · 制片工作台", desc: "记录题材、IP 归属与市场机会分析；草稿或驳回态可随时修改，未过立项也可直接删除。" },
    { title: "02 · 自制立项 & 增补费用", owner: "版权立项 → 推送 PR 系统审批", desc: "提交立项与费用明细表格后流转 PR 三端审批（MyFamily / 狐小e / PC），通过后生成版权代码与 PR 单号。" },
    { title: "03 · 自制合同 & 补充协议", owner: "回归公司专业合同系统", desc: "支持一个立项单对应多个合同，点击法律编号直达合同系统；草稿态保留版权编辑，审批态跳转专业系统。" },
    { title: "04 · 自制付款 & 计划申报", owner: "回归 PR 付款与供应商系统", desc: "非创建人经授权也可发起付款，自动复用财务助手双端提醒与记账科目自学习能力。" },
    { title: "05 · 排播表调度", owner: "版权系统 · 排播模块", desc: "协同总编室与频道运营完成待排播 → 已排播档期锁定，实时回写自制工作台进度条。" },
    { title: "06 · 权益上线管理", owner: "版权统一权益工作台 → VRS", desc: "自制剧一键带出全部授权终端，期间为「预计上线日期 – 无限期」，无需合同弹窗与重叠校验。" },
    { title: "07 · 结案报告 & VV 核算", owner: "版权系统 + 财务确认节点", desc: "结案节点财务可校准制作/宣传成本与更新 VV 播放量数据，完成单部自制剧投产闭环。" }
  ];

  const pipeBtns = document.querySelectorAll("[data-pipe-idx]");
  const pipeDetail = document.getElementById("vc-pipe-detail");
  pipeBtns.forEach((b) => {
    b.addEventListener("click", () => {
      const item = pipeNodes[Number(b.dataset.pipeIdx)];
      if (!item || !pipeDetail) return;
      pipeBtns.forEach((x) => x.classList.toggle("is-active", x === b));
      pipeDetail.innerHTML = `<strong>${item.title}</strong>（归属：${item.owner}）<div style="margin-top:4px;color:var(--vc-ink-sub);">${item.desc}</div>`;
    });
  });

  const dbStages = {
    s1: {
      title: "Stage 1 · 影子验证（Oracle 唯一写源，MySQL 异步对账）",
      oracle: "继续承接全部核心交易写操作与旧版页面直读。",
      java: "本地异步报表服务同时读 Oracle 口径、组装资产结果并双写 MySQL 影子库。",
      mysql: "保存影子结果供数据比对，彻底摆脱 DBLink 与存储过程黑盒。"
    },
    s2: {
      title: "Stage 2 · 灰度切换（白名单切流 MySQL 结果库）",
      oracle: "业务表仍在 Oracle，停止旧存储过程报表生成。",
      java: "作为唯一资产报表生成器，支持按 REPORT_ID 查询与 VRM Excel 导出。",
      mysql: "保存正式结果库，白名单业务/财务用户切入 MySQL 查询验证。"
    },
    s3: {
      title: "Stage 3 · 全量报表与调度解耦（XXL-JOB 接管）",
      oracle: "业务表仍在 Oracle，旧报表存储过程、DBLink 与 Quartz 作业按清单下线。",
      java: "全链路接入 trace key（合同号/PR号/流程号）与 JaCoCo 覆盖矩阵。",
      mysql: "全部用户与 BI 页面统一消费 MySQL 8.4.10 结果库，支持 API 回调。"
    },
    s4: {
      title: "Stage 4 · 核心库迁移（MySQL 8.4 MGR 接管主库）",
      oracle: "核心库停写、全量校验导出并降级为受控只读回退备份。",
      java: "仅需切换 Java 服务数据源配置，业务层与前端页面实现零改造平稳着陆。",
      mysql: "MySQL 8.4.10 InnoDB + MGR 高可用集群正式承接版权、合同、付款全量交易。"
    }
  };

  const dbBtns = document.querySelectorAll("[data-db-stage]");
  const dbTitle = document.getElementById("vc-db-title");
  const dbOracle = document.getElementById("vc-db-oracle");
  const dbJava = document.getElementById("vc-db-java");
  const dbMysql = document.getElementById("vc-db-mysql");

  dbBtns.forEach((b) => {
    b.addEventListener("click", () => {
      const s = dbStages[b.dataset.dbStage];
      if (!s) return;
      dbBtns.forEach((x) => x.classList.toggle("is-active", x === b));
      if (dbTitle) dbTitle.textContent = s.title;
      if (dbOracle) dbOracle.textContent = s.oracle;
      if (dbJava) dbJava.textContent = s.java;
      if (dbMysql) dbMysql.textContent = s.mysql;
    });
  });
});
