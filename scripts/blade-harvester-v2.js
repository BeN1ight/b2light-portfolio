/* ==========================================================================
   BLADE X1 · 刀锋者多用联合收割机 (2026 Flagship Redesign)
   Interactive Stage, Slope Self-Leveling Simulator, AEGIS-X HMI & CMF Engine
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Scroll Reveal */
  const revealEls = document.querySelectorAll(".bh-reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  /* 2. Sticky Chapter Strip Scroll-Spy */
  const stripLinks = Array.from(document.querySelectorAll(".bh-strip-link"));
  const sections = stripLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (stripLinks.length && sections.length) {
    const updateActiveChapter = () => {
      const y = window.scrollY + 180;
      let activeIdx = 0;
      sections.forEach((sec, idx) => {
        if (sec.offsetTop <= y) activeIdx = idx;
      });
      stripLinks.forEach((link, idx) => {
        link.classList.toggle("is-active", idx === activeIdx);
      });
    };
    window.addEventListener("scroll", updateActiveChapter, { passive: true });
    updateActiveChapter();
  }

  /* 3. Hero Stage Switcher (Studio vs Field) */
  const heroImg = document.getElementById("bh-hero-img");
  const heroCaption = document.getElementById("bh-hero-caption");
  const heroBtns = document.querySelectorAll("[data-hero-view]");
  const heroViews = {
    studio: {
      src: "../assets/projects/blade-harvester-v2/hero-studio.jpg",
      alt: "刀锋者 BLADE X1 曜石黑金棚拍旗舰主视觉",
      caption: "<strong>混凝土棚拍旗舰版</strong> · 曜石金属黑折面装甲 × 拉丝香槟金前三角履带总成"
    },
    field: {
      src: "../assets/projects/blade-harvester-v2/hero-field.jpg",
      alt: "刀锋者 BLADE X1 黄金时刻麦田作业主视觉",
      caption: "<strong>黄金时刻麦田实景</strong> · 9.2m 仿形激光雷达割台高速收割作业姿态"
    }
  };

  heroBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.heroView;
      const cfg = heroViews[key];
      if (!cfg || !heroImg) return;
      heroImg.src = cfg.src;
      heroImg.alt = cfg.alt;
      if (heroCaption) heroCaption.innerHTML = cfg.caption;
      heroBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    });
  });

  /* 4. Interactive Terrain-X Slope Self-Leveling Simulator */
  const slopeSlider = document.getElementById("bh-slope-range");
  const slopePresets = document.querySelectorAll("[data-slope-preset]");
  const slopeGround = document.getElementById("bh-svg-ground");
  const slopeTracks = document.getElementById("bh-svg-tracks");
  const valTerrain = document.getElementById("bh-val-terrain");
  const valCabin = document.getElementById("bh-val-cabin");
  const valStroke = document.getElementById("bh-val-stroke");
  const valPressure = document.getElementById("bh-val-pressure");

  const renderSlope = (deg) => {
    const angle = Math.max(-18, Math.min(18, Number(deg) || 0));
    if (slopeSlider) slopeSlider.value = String(angle);
    if (slopeGround) slopeGround.setAttribute("transform", `rotate(${angle} 260 156)`);
    if (slopeTracks) slopeTracks.setAttribute("transform", `rotate(${angle} 260 156)`);
    if (valTerrain) valTerrain.textContent = `${angle > 0 ? "+" : ""}${angle.toFixed(1)}°`;
    if (valCabin) valCabin.textContent = `${(Math.abs(angle) * 0.012).toFixed(2)}°`;
    if (valStroke) valStroke.textContent = `${Math.round(Math.abs(angle) * 21)} mm`;
    if (valPressure) valPressure.textContent = `${(36.4 + Math.abs(angle) * 0.14).toFixed(1)} kPa`;

    slopePresets.forEach((p) => {
      p.classList.toggle("is-active", Number(p.dataset.slopePreset) === angle);
    });
  };

  if (slopeSlider) {
    slopeSlider.addEventListener("input", (e) => renderSlope(e.target.value));
    slopePresets.forEach((btn) => {
      btn.addEventListener("click", () => renderSlope(btn.dataset.slopePreset));
    });
    renderSlope(16);
  }

  /* 5. Interactive AEGIS-X Smart Cockpit HMI Simulator */
  const hmiBtns = document.querySelectorAll("[data-hmi-mode]");
  const hmiModes = {
    cruise: {
      title: "AUTO-HARVEST · 麦田智能巡航",
      speed: "8.4",
      height: "115",
      grain: "78%",
      loss: "0.9%",
      level: "0.1°",
      straw: "24 mm",
      uav: "机库待命 · 100%",
      note: "LiDAR 割台边界锁定正常 · 双转子粉碎还田同步开启"
    },
    slope: {
      title: "TERRAIN-X · 丘陵 16° 坡地调平",
      speed: "6.2",
      height: "120",
      grain: "64%",
      loss: "1.0%",
      level: "0.2°",
      straw: "25 mm",
      uav: "高空地形前视扫描中",
      note: "右侧电液摇臂伸展 +336 mm · 脱粒筛体与座舱维持水平"
    },
    uav: {
      title: "AERO-DOCK · 空地协同处方作业",
      speed: "7.8",
      height: "95",
      grain: "82%",
      loss: "0.8%",
      level: "0.1°",
      straw: "22 mm",
      uav: "前飞 180 m · 多光谱回传",
      note: "无人机识别前方 40 m 倒伏麦区，割台已预降 20 mm 贴地仿形"
    },
    night: {
      title: "NIGHT-OPS · 夜间 60m 无影巡航",
      speed: "7.1",
      height: "118",
      grain: "91%",
      loss: "1.1%",
      level: "0.2°",
      straw: "24 mm",
      uav: "已归舱磁吸快充 · 88%",
      note: "矩阵 LED 广域照明 100% · UWB 已锁定运粮车准备同步卸粮"
    }
  };

  const applyHmiMode = (modeKey) => {
    const m = hmiModes[modeKey];
    if (!m) return;
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set("bh-hmi-title", m.title);
    set("bh-hmi-speed", m.speed);
    set("bh-hmi-height", m.height);
    set("bh-hmi-grain", m.grain);
    set("bh-hmi-loss", m.loss);
    set("bh-hmi-level", m.level);
    set("bh-hmi-straw", m.straw);
    set("bh-hmi-uav", m.uav);
    set("bh-hmi-note", m.note);

    hmiBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.hmiMode === modeKey)));
  };

  hmiBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyHmiMode(btn.dataset.hmiMode));
  });
  if (hmiBtns.length) applyHmiMode("cruise");
});
