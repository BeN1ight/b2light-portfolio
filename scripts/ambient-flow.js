/* ==========================================================================
   B2light — Minimalist WebGL Liquid Silk Shader Background
   Domain-warped fluid aurora currents with silk-crest specular sheen,
   anodized micro-grain dither, smooth Dark/Light crossfade & Canvas 2D fallback.
   ========================================================================== */

(() => {
  const canvas = document.getElementById("ambient-flow-canvas");
  if (!canvas) return;

  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDarkTheme = () => document.documentElement.getAttribute("data-theme") === "dark";

  const state = {
    width: 0,
    height: 0,
    themeVal: isDarkTheme() ? 1 : 0,
    targetThemeVal: isDarkTheme() ? 1 : 0,
    pointerX: 0.52,
    pointerY: 0.36,
    targetX: 0.52,
    targetY: 0.36,
    pointerActive: false,
    scrollNorm: 0,
    time: 0,
    lastTs: 0,
    rafId: 0,
    resizeTimer: 0,
  };

  /** Create a WebGL program from vertex & fragment GLSL sources, or return null on failure. */
  function initWebGL(gl) {
    const vertSrc = `
      attribute vec2 a_pos;
      void main() {
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `;

    const fragSrc = `
      precision highp float;
      uniform vec2 u_res;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_scroll;
      uniform float u_theme;

      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

      float snoise(vec2 v) {
        const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy));
        vec2 x0 = v - i + dot(i, C.xx);
        vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod289(i);
        vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
        vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
        m = m * m;
        m = m * m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      float fbm(vec2 p) {
        float val = 0.0;
        float amp = 0.62;
        mat2 rot = mat2(0.84, -0.54, 0.54, 0.84);
        for (int i = 0; i < 2; i++) {
          val += amp * snoise(p);
          p = rot * p * 1.68 + vec2(2.3, 5.7);
          amp *= 0.38;
        }
        return val;
      }

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      void main() {
        vec2 uv01 = gl_FragCoord.xy / u_res.xy;
        float aspect = u_res.x / max(1.0, u_res.y);
        vec2 p = vec2((uv01.x - 0.5) * aspect, uv01.y - 0.5);

        // Broad diagonal studio coordinates + gentle pointer inertia & scroll glide
        vec2 mp = vec2((u_mouse.x - 0.5) * aspect, (0.5 - u_mouse.y));
        float pDist = length(p - mp);
        vec2 diag = vec2(p.x * 0.52 + p.y * 0.24, p.y * 0.58 - p.x * 0.18);
        vec2 flowCoord = diag + vec2(0.0, -u_scroll * 0.28) + (p - mp) * exp(-pDist * 1.45) * 0.08;

        float t = u_time * 0.075;

        // Broad, serene domain-warped silk drapes (zero noisy eddies)
        vec2 q;
        q.x = fbm(flowCoord + vec2(0.0, t * 0.72));
        q.y = fbm(flowCoord + vec2(3.4, 1.9) - vec2(t * 0.48, 0.0));

        vec2 r;
        r.x = fbm(flowCoord + 0.78 * q + vec2(1.7, 6.2) + 0.26 * t);
        r.y = fbm(flowCoord + 0.78 * q + vec2(5.1, 2.4) - 0.22 * t);

        float f = fbm(flowCoord + 0.68 * r);
        float fold = clamp(0.5 + 0.48 * f, 0.0, 1.0);
        float crest = pow(smoothstep(0.32, 0.94, clamp(0.5 + 0.46 * (f + 0.28 * r.x), 0.0, 1.0)), 1.35);
        float ribbon = smoothstep(0.16, 0.88, clamp(0.5 + 0.42 * (q.x - r.y), 0.0, 1.0));

        // Dark Titanium luxury palette (calm obsidian + sculpted deep sapphire/teal silk)
        vec3 dObsidian = vec3(0.0235, 0.0275, 0.0431); // #06070b
        vec3 dNavy     = vec3(0.0471, 0.1098, 0.2118); // #0c1c36
        vec3 dSapphire = vec3(0.0824, 0.2431, 0.4588); // #153e75
        vec3 dTeal     = vec3(0.0745, 0.3137, 0.3804); // #135061
        vec3 dBronze   = vec3(0.1686, 0.1176, 0.0941); // #2b1e18
        vec3 dSilver   = vec3(0.4510, 0.7216, 0.9804); // #73b8fa

        vec3 darkCol = mix(dObsidian, dNavy, smoothstep(0.15, 0.68, fold));
        darkCol = mix(darkCol, dSapphire, smoothstep(0.42, 0.90, fold) * 0.64);
        darkCol = mix(darkCol, dTeal, smoothstep(0.28, 0.86, ribbon) * 0.40);
        float warmZone = smoothstep(1.15, 0.12, length(p - vec2(0.46 * aspect, -0.34)));
        darkCol = mix(darkCol, dBronze, warmZone * (0.24 + 0.26 * ribbon) * 0.50);
        darkCol += dSilver * crest * 0.19;
        darkCol += vec3(0.14, 0.44, 0.82) * exp(-pDist * 2.1) * 0.09;

        // Daylight Silver luxury palette (rich sculpted sky/glacier-aqua/champagne silk)
        vec3 lPorcelain = vec3(0.8941, 0.9176, 0.9608); // #e4eaf5
        vec3 lSky       = vec3(0.6196, 0.7647, 0.9725); // #9ec3f8
        vec3 lAzure     = vec3(0.4275, 0.6392, 0.9490); // #6da3f2
        vec3 lMistTeal  = vec3(0.5412, 0.8588, 0.8471); // #8adbd8
        vec3 lAlabaster = vec3(0.9569, 0.7843, 0.6510); // #f4c8a6
        vec3 lPearl     = vec3(1.0000, 1.0000, 1.0000);

        vec3 lightCol = mix(lPorcelain, lSky, smoothstep(0.14, 0.68, fold) * 0.85);
        lightCol = mix(lightCol, lAzure, smoothstep(0.46, 0.92, fold) * 0.48);
        lightCol = mix(lightCol, lMistTeal, smoothstep(0.22, 0.82, ribbon) * 0.56);
        lightCol = mix(lightCol, lAlabaster, warmZone * (0.34 + 0.30 * ribbon) * 0.68);
        lightCol = mix(lightCol, lPearl, crest * 0.72);
        lightCol += vec3(0.32, 0.58, 0.96) * exp(-pDist * 2.0) * 0.10;

        vec3 col = mix(lightCol, darkCol, u_theme);

        // Micro cinema grain to eliminate 8-bit gradient banding
        float grain = (hash12(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * mix(0.007, 0.012, u_theme);
        col = clamp(col + grain, 0.0, 1.0);

        gl_FragColor = vec4(col, 1.0);
      }
    `;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(prog, "a_pos");
    gl.useProgram(prog);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    return {
      gl,
      prog,
      uRes: gl.getUniformLocation(prog, "u_res"),
      uTime: gl.getUniformLocation(prog, "u_time"),
      uMouse: gl.getUniformLocation(prog, "u_mouse"),
      uScroll: gl.getUniformLocation(prog, "u_scroll"),
      uTheme: gl.getUniformLocation(prog, "u_theme"),
    };
  }

  /** Clean volumetric Canvas 2D fallback when WebGL is unavailable. */
  function drawCanvas2DFallback(ctx2d) {
    const w = state.width;
    const h = state.height;
    const dark = state.themeVal > 0.5;
    const t = state.time * 0.25;

    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = dark ? "#07080c" : "#e4eaf5";
    ctx2d.fillRect(0, 0, w, h);

    const lobes = dark
      ? [
          { x: 0.24 + Math.sin(t) * 0.08, y: 0.22 + Math.cos(t * 0.8) * 0.06, r: 0.65, c0: "rgba(26,74,143,0.45)", c1: "rgba(26,74,143,0)" },
          { x: 0.78 + Math.cos(t * 0.7) * 0.07, y: 0.34 + Math.sin(t * 0.9) * 0.07, r: 0.58, c0: "rgba(24,102,120,0.34)", c1: "rgba(24,102,120,0)" },
          { x: 0.72 + Math.sin(t * 0.6) * 0.05, y: 0.82, r: 0.52, c0: "rgba(56,38,30,0.32)", c1: "rgba(56,38,30,0)" },
          { x: state.pointerX, y: state.pointerY, r: 0.44, c0: "rgba(65,138,224,0.16)", c1: "rgba(65,138,224,0)" },
        ]
      : [
          { x: 0.24 + Math.sin(t) * 0.08, y: 0.22 + Math.cos(t * 0.8) * 0.06, r: 0.68, c0: "rgba(158,195,248,0.78)", c1: "rgba(158,195,248,0)" },
          { x: 0.78 + Math.cos(t * 0.7) * 0.07, y: 0.34 + Math.sin(t * 0.9) * 0.07, r: 0.62, c0: "rgba(138,219,216,0.68)", c1: "rgba(138,219,216,0)" },
          { x: 0.72 + Math.sin(t * 0.6) * 0.05, y: 0.82, r: 0.55, c0: "rgba(244,200,166,0.66)", c1: "rgba(244,200,166,0)" },
          { x: state.pointerX, y: state.pointerY, r: 0.45, c0: "rgba(255,255,255,0.58)", c1: "rgba(255,255,255,0)" },
        ];

    const maxDim = Math.max(w, h);
    for (const lobe of lobes) {
      const gx = lobe.x * w;
      const gy = lobe.y * h;
      const grad = ctx2d.createRadialGradient(gx, gy, 0, gx, gy, lobe.r * maxDim);
      grad.addColorStop(0, lobe.c0);
      grad.addColorStop(1, lobe.c1);
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);
    }
  }

  let webgl = null;
  let ctx2d = null;

  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (gl) webgl = initWebGL(gl);

  if (webgl) {
    canvas.dataset.renderer = "webgl";
  } else {
    ctx2d = canvas.getContext("2d", { alpha: false });
    if (!ctx2d) return;
    canvas.dataset.renderer = "2d";
  }

  function resizeCanvas() {
    state.width = Math.max(1, window.innerWidth);
    state.height = Math.max(1, window.innerHeight);
    if (webgl) {
      const scale = Math.min(window.devicePixelRatio || 1, 1.0) * 0.72;
      canvas.width = Math.max(1, Math.floor(state.width * scale));
      canvas.height = Math.max(1, Math.floor(state.height * scale));
      webgl.gl.viewport(0, 0, canvas.width, canvas.height);
    } else {
      const scale = 0.5;
      canvas.width = Math.max(1, Math.floor(state.width * scale));
      canvas.height = Math.max(1, Math.floor(state.height * scale));
      ctx2d.setTransform(scale, 0, 0, scale, 0, 0);
    }
  }

  function renderFrame(dt) {
    if (!state.pointerActive) {
      state.targetX = 0.52 + Math.sin(state.time * 0.16) * 0.12;
      state.targetY = 0.36 + Math.cos(state.time * 0.13) * 0.08;
    }

    const pointerEase = dt > 0 ? 1 - Math.exp(-2.6 * dt) : 1;
    const themeEase = dt > 0 ? 1 - Math.exp(-6.5 * dt) : 1;
    state.pointerX += (state.targetX - state.pointerX) * pointerEase;
    state.pointerY += (state.targetY - state.pointerY) * pointerEase;
    state.themeVal += (state.targetThemeVal - state.themeVal) * themeEase;

    if (webgl) {
      const g = webgl.gl;
      g.useProgram(webgl.prog);
      g.uniform2f(webgl.uRes, canvas.width, canvas.height);
      g.uniform1f(webgl.uTime, state.time);
      g.uniform2f(webgl.uMouse, state.pointerX, state.pointerY);
      g.uniform1f(webgl.uScroll, state.scrollNorm);
      g.uniform1f(webgl.uTheme, state.themeVal);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    } else if (ctx2d) {
      drawCanvas2DFallback(ctx2d);
    }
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
    if (REDUCED_MOTION || state.rafId || document.hidden) return;
    state.lastTs = 0;
    state.rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (!state.rafId) return;
    cancelAnimationFrame(state.rafId);
    state.rafId = 0;
  }

  const themeObserver = new MutationObserver(() => {
    state.targetThemeVal = isDarkTheme() ? 1 : 0;
    if (REDUCED_MOTION || !state.rafId) {
      state.themeVal = state.targetThemeVal;
      renderFrame(0);
    }
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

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
