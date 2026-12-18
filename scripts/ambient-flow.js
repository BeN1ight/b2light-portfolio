/* ==========================================================================
   B2light — Google Flow-Inspired Interactive Ambient Background Engine
   Flowing light ribbons, cursor-reactive studio halo, tilted ambient cards,
   and drifting luminous motes harmonized with Apple Liquid Glass themes.
   ========================================================================== */

(() => {
  const canvas = document.getElementById("ambient-flow-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const THEMES = {
    dark: {
      composite: "lighter",
      haloStops: ["rgba(41, 151, 255, 0.22)", "rgba(34, 211, 238, 0.08)", "rgba(10, 10, 14, 0)"],
      ribbonColors: [
        { line: "rgba(59, 130, 246, 0.34)", glow: "rgba(41, 151, 255, 0.10)" },
        { line: "rgba(34, 211, 238, 0.28)", glow: "rgba(50, 215, 147, 0.08)" },
        { line: "rgba(147, 197, 253, 0.24)", glow: "rgba(59, 130, 246, 0.07)" },
        { line: "rgba(255, 159, 67, 0.20)", glow: "rgba(255, 159, 67, 0.06)" },
        { line: "rgba(56, 189, 248, 0.26)", glow: "rgba(34, 211, 238, 0.07)" },
      ],
      cardFill: "rgba(255, 255, 255, 0.035)",
      cardStroke: "rgba(255, 255, 255, 0.13)",
      cardAccent: ["rgba(59, 130, 246, 0.17)", "rgba(34, 211, 238, 0.14)", "rgba(255, 159, 67, 0.13)"],
      particleRgb: "168, 218, 255",
      particleBaseAlpha: 0.36,
    },
    light: {
      composite: "source-over",
      haloStops: ["rgba(0, 113, 227, 0.14)", "rgba(20, 184, 166, 0.06)", "rgba(245, 245, 247, 0)"],
      ribbonColors: [
        { line: "rgba(0, 113, 227, 0.24)", glow: "rgba(0, 113, 227, 0.08)" },
        { line: "rgba(20, 184, 166, 0.22)", glow: "rgba(20, 184, 166, 0.07)" },
        { line: "rgba(56, 189, 248, 0.20)", glow: "rgba(56, 189, 248, 0.06)" },
        { line: "rgba(245, 158, 11, 0.16)", glow: "rgba(245, 158, 11, 0.05)" },
        { line: "rgba(14, 165, 233, 0.20)", glow: "rgba(0, 113, 227, 0.06)" },
      ],
      cardFill: "rgba(255, 255, 255, 0.48)",
      cardStroke: "rgba(15, 23, 42, 0.09)",
      cardAccent: ["rgba(0, 113, 227, 0.14)", "rgba(20, 184, 166, 0.13)", "rgba(245, 158, 11, 0.12)"],
      particleRgb: "0, 113, 227",
      particleBaseAlpha: 0.26,
    },
  };

  const state = {
    width: 0,
    height: 0,
    dpr: 1,
    isMobile: false,
    isDark: document.documentElement.getAttribute("data-theme") === "dark",
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    pointerX: 0.5,
    pointerY: 0.35,
    targetX: 0.5,
    targetY: 0.35,
    pointerActive: false,
    scrollNorm: 0,
    time: 0,
    lastTs: 0,
    rafId: 0,
    resizeTimer: 0,
    ribbons: [],
    cards: [],
    particles: [],
  };

  /** Build deterministic-feeling ambient ribbons, peripheral cards, and motes for viewport size. */
  function rebuildScene() {
    const ribbonCount = state.isMobile ? 3 : 5;
    state.ribbons = Array.from({ length: ribbonCount }, (_, i) => ({
      baseY: 0.2 + (i / Math.max(1, ribbonCount - 1)) * 0.62,
      amp: (state.isMobile ? 26 : 44) + (i % 3) * 14,
      freq: 0.0022 + i * 0.00055,
      speed: (0.28 + i * 0.07) * (i % 2 === 0 ? 1 : -1),
      phase: i * 1.35,
      lineWidth: state.isMobile ? 1.4 : 1.75,
      glowWidth: state.isMobile ? 14 : 24,
      colorIndex: i,
    }));

    const desktopCardSpecs = [
      { rx: 0.06, ry: 0.16, w: 124, h: 152, rot: -0.22, kind: 0, depth: 1.1, phase: 0.2 },
      { rx: 0.93, ry: 0.2, w: 132, h: 144, rot: 0.2, kind: 1, depth: 1.3, phase: 1.4 },
      { rx: 0.04, ry: 0.54, w: 112, h: 132, rot: 0.17, kind: 2, depth: 0.9, phase: 2.6 },
      { rx: 0.95, ry: 0.58, w: 120, h: 148, rot: -0.18, kind: 0, depth: 1.2, phase: 3.7 },
      { rx: 0.11, ry: 0.84, w: 130, h: 118, rot: -0.14, kind: 1, depth: 1.0, phase: 4.5 },
      { rx: 0.88, ry: 0.86, w: 118, h: 126, rot: 0.24, kind: 2, depth: 1.15, phase: 5.4 },
    ];
    const mobileCardSpecs = [
      { rx: 0.06, ry: 0.14, w: 86, h: 102, rot: -0.2, kind: 0, depth: 0.7, phase: 0.4 },
      { rx: 0.94, ry: 0.46, w: 88, h: 106, rot: 0.2, kind: 1, depth: 0.8, phase: 2.1 },
      { rx: 0.08, ry: 0.82, w: 84, h: 96, rot: 0.15, kind: 2, depth: 0.75, phase: 4.2 },
    ];
    state.cards = (state.isMobile ? mobileCardSpecs : desktopCardSpecs).map((spec, idx) => ({
      ...spec,
      accentIdx: idx % 3,
    }));

    const particleCount = state.isMobile ? 20 : 44;
    state.particles = Array.from({ length: particleCount }, (_, i) => {
      const seed = (i * 1.6180339) % 1;
      const seed2 = ((i + 7) * 0.754877) % 1;
      return {
        x: seed,
        y: 0.08 + seed2 * 0.84,
        vx: 0.008 + (i % 5) * 0.003,
        size: 1.1 + (i % 4) * 0.55,
        phase: i * 0.9,
      };
    });
  }

  function resizeCanvas() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    state.isMobile = state.width <= 768;
    state.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.floor(state.width * state.dpr));
    canvas.height = Math.max(1, Math.floor(state.height * state.dpr));
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    rebuildScene();
  }

  function drawRoundedRectPath(x, y, w, h, r) {
    const radius = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function drawHalo(palette) {
    const cx = state.pointerX * state.width;
    const cy = state.pointerY * state.height;
    const radius = Math.max(state.width, state.height) * 0.42;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, palette.haloStops[0]);
    grad.addColorStop(0.45, palette.haloStops[1]);
    grad.addColorStop(1, palette.haloStops[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, state.width, state.height);
  }

  function evalRibbonY(ribbon, x, t) {
    const pointerOffset = (state.pointerY - 0.5) * 34;
    const scrollOffset = state.scrollNorm * 26 * (ribbon.colorIndex % 2 === 0 ? 1 : -1);
    const wave1 = Math.sin(x * ribbon.freq + t * ribbon.speed + ribbon.phase);
    const wave2 = Math.cos(x * ribbon.freq * 0.52 - t * ribbon.speed * 0.7 + ribbon.phase * 1.4);
    return (
      ribbon.baseY * state.height +
      (wave1 * 0.68 + wave2 * 0.32) * ribbon.amp +
      pointerOffset +
      scrollOffset
    );
  }

  function drawRibbons(palette, t) {
    const step = state.isMobile ? 28 : 22;
    ctx.save();
    ctx.globalCompositeOperation = palette.composite;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const ribbon of state.ribbons) {
      const style = palette.ribbonColors[ribbon.colorIndex % palette.ribbonColors.length];
      ctx.beginPath();
      for (let x = -step; x <= state.width + step; x += step) {
        const y = evalRibbonY(ribbon, x, t);
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = style.glow;
      ctx.lineWidth = ribbon.glowWidth;
      ctx.stroke();

      ctx.strokeStyle = style.line;
      ctx.lineWidth = ribbon.lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  }

  /** Draw minimal Google Flow studio motif inside each tilted peripheral glass card. */
  function drawCardMotif(card, accent, t) {
    const hw = card.w * 0.5;
    const hh = card.h * 0.5;
    ctx.strokeStyle = accent;
    ctx.fillStyle = accent;

    if (card.kind === 0) {
      // Equalizer bars motif
      const bars = 6;
      const barW = (card.w * 0.56) / bars;
      const startX = -card.w * 0.28;
      for (let i = 0; i < bars; i++) {
        const ratio = 0.24 + 0.34 * (0.5 + 0.5 * Math.sin(t * 1.4 + card.phase + i * 0.9));
        const bh = card.h * ratio;
        drawRoundedRectPath(startX + i * barW * 1.12, hh * 0.45 - bh, barW * 0.7, bh, 3);
        ctx.fill();
      }
    } else if (card.kind === 1) {
      // Sequencer dot grid motif
      const cols = 4;
      const rows = 4;
      const gapX = (card.w * 0.62) / (cols - 1);
      const gapY = (card.h * 0.56) / (rows - 1);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const active = Math.sin(t * 1.1 + card.phase + r * 1.1 + c * 0.7) > 0.15;
          ctx.globalAlpha = active ? 1 : 0.35;
          ctx.beginPath();
          ctx.arc(-card.w * 0.31 + c * gapX, -card.h * 0.28 + r * gapY, active ? 3.5 : 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    } else {
      // Flowing waveform arc inside card
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let px = -hw * 0.68; px <= hw * 0.68; px += 6) {
        const py = Math.sin(px * 0.08 + t * 1.5 + card.phase) * (hh * 0.26);
        if (px === -hw * 0.68) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
  }

  function drawCards(palette, t) {
    const px = (state.pointerX - 0.5) * 26;
    const py = (state.pointerY - 0.5) * 20;

    for (const card of state.cards) {
      const driftX = Math.sin(t * 0.28 + card.phase) * 10;
      const driftY = Math.cos(t * 0.34 + card.phase) * 12;
      const scrollY = (state.scrollNorm - 0.5) * 32 * card.depth;
      const cx = card.rx * state.width + driftX - px * card.depth;
      const cy = card.ry * state.height + driftY - py * card.depth - scrollY;
      const rot = card.rot + Math.sin(t * 0.22 + card.phase) * 0.04;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);

      drawRoundedRectPath(-card.w * 0.5, -card.h * 0.5, card.w, card.h, 16);
      ctx.fillStyle = palette.cardFill;
      ctx.fill();
      ctx.lineWidth = 1;
      ctx.strokeStyle = palette.cardStroke;
      ctx.stroke();

      drawCardMotif(card, palette.cardAccent[card.accentIdx], t);
      ctx.restore();
    }
  }

  function drawParticles(palette, t, dt) {
    const pointerPxX = state.pointerX * state.width;
    const pointerPxY = state.pointerY * state.height;

    for (const p of state.particles) {
      if (dt > 0) {
        p.x = (p.x + p.vx * dt) % 1;
      }
      const x = p.x * state.width;
      const waveY = Math.sin(x * 0.003 + t * 0.55 + p.phase) * 22;
      const y = p.y * state.height + waveY;

      const dx = x - pointerPxX;
      const dy = y - pointerPxY;
      const dist = Math.hypot(dx, dy);
      const boost = dist < 180 ? (1 - dist / 180) * 0.45 : 0;
      const twinkle = 0.55 + 0.45 * Math.sin(t * 1.8 + p.phase);
      const alpha = Math.min(0.85, palette.particleBaseAlpha * twinkle + boost);

      ctx.beginPath();
      ctx.arc(x, y, p.size + boost * 1.4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${palette.particleRgb}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
  }

  function renderFrame(dt) {
    if (!state.pointerActive) {
      state.targetX = 0.5 + Math.sin(state.time * 0.24) * 0.14;
      state.targetY = 0.36 + Math.cos(state.time * 0.19) * 0.1;
    }
    const ease = dt > 0 ? 1 - Math.exp(-3.6 * dt) : 1;
    state.pointerX += (state.targetX - state.pointerX) * ease;
    state.pointerY += (state.targetY - state.pointerY) * ease;

    const palette = state.isDark ? THEMES.dark : THEMES.light;
    ctx.clearRect(0, 0, state.width, state.height);

    drawHalo(palette);
    drawRibbons(palette, state.time);
    drawCards(palette, state.time);
    drawParticles(palette, state.time, dt);
  }

  function tick(ts) {
    if (!state.lastTs) state.lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, (ts - state.lastTs) / 1000));
    state.lastTs = ts;
    state.time += dt;

    renderFrame(dt);
    state.rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (state.reducedMotion || state.rafId || document.hidden) return;
    state.lastTs = 0;
    state.rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (!state.rafId) return;
    cancelAnimationFrame(state.rafId);
    state.rafId = 0;
  }

  // Track theme changes triggered by the navigation toggle
  const themeObserver = new MutationObserver(() => {
    state.isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (state.reducedMotion || !state.rafId) {
      renderFrame(0);
    }
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  // Pointer & scroll reactivity
  window.addEventListener(
    "pointermove",
    (e) => {
      if (state.width <= 0 || state.height <= 0) return;
      state.pointerActive = true;
      state.targetX = e.clientX / state.width;
      state.targetY = e.clientY / state.height;
    },
    { passive: true }
  );

  window.addEventListener(
    "pointerleave",
    () => {
      state.pointerActive = false;
    },
    { passive: true }
  );

  const updateScrollNorm = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    state.scrollNorm = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  };
  window.addEventListener("scroll", updateScrollNorm, { passive: true });

  window.addEventListener(
    "resize",
    () => {
      clearTimeout(state.resizeTimer);
      state.resizeTimer = setTimeout(() => {
        resizeCanvas();
        renderFrame(0);
      }, 120);
    },
    { passive: true }
  );

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  resizeCanvas();
  updateScrollNorm();
  renderFrame(0);
  startLoop();
})();
