/* ==========================================================================
   V-TRUCK — Scroll Choreography, Theme Sync & Interactive Engine
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     0. Sync Light/Dark Theme with Site-Wide localStorage["b2light_theme"]
     ------------------------------------------------------------------------ */
  function readTheme() {
    try { return window.localStorage.getItem("b2light_theme"); } catch (_) { return null; }
  }
  function saveTheme(v) {
    try { window.localStorage.setItem("b2light_theme", v); } catch (_) {}
  }
  if (readTheme() === "light") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  var themeBtn = document.getElementById("btn-theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        saveTheme("light");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        saveTheme("dark");
      }
    });
  }

  var reducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Top Hairline Progress & Active Nav Highlight
     ------------------------------------------------------------------------ */
  var progressBar = document.getElementById("vt-nav-progress");
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".vt-nav-link")
  );
  var heroImg = document.getElementById("vt-hero-img");
  var heroSection = document.getElementById("hero");

  /* ------------------------------------------------------------------------
     2. Act 1 — Sticky 4-Mode Scrollytelling
     ------------------------------------------------------------------------ */
  var modesTrack = document.getElementById("vt-modes-track");
  var modeCopies = Array.prototype.slice.call(
    document.querySelectorAll(".vt-mode-copy")
  );
  var modeSlides = Array.prototype.slice.call(
    document.querySelectorAll(".vt-mode-slide")
  );
  var modeTabs = Array.prototype.slice.call(
    document.querySelectorAll(".vt-mode-tab")
  );
  var modeCounter = document.getElementById("vt-modes-counter");
  var activeModeIdx = -1;

  function syncActiveModeVideo() {
    modeSlides.forEach(function (slide, i) {
      var v = slide.querySelector("video");
      if (!v) return;
      if (i === activeModeIdx) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        v.pause();
      }
    });
  }

  function setMode(idx) {
    if (idx === activeModeIdx || idx < 0 || idx >= modeCopies.length) return;
    activeModeIdx = idx;
    modeCopies.forEach(function (el, i) {
      el.classList.toggle("is-active", i === idx);
    });
    modeSlides.forEach(function (el, i) {
      el.classList.toggle("is-active", i === idx);
    });
    modeTabs.forEach(function (el, i) {
      el.classList.toggle("is-active", i === idx);
      el.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    if (modeCounter) {
      modeCounter.textContent = "0" + (idx + 1) + " / 0" + modeCopies.length;
    }
    syncActiveModeVideo();
  }

  /* Interactive 2-Pass Conveyor Rack Cross-Section Toggle */
  var passBtns = Array.prototype.slice.call(document.querySelectorAll(".vt-pass-btn"));
  var headGroup = document.getElementById("vt-head-group");
  var passNote = document.getElementById("vt-pass-note");
  passBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var p = btn.getAttribute("data-pass");
      passBtns.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
      if (headGroup) {
        headGroup.setAttribute("transform", p === "1" ? "translate(0, 145)" : "translate(0, 0)");
      }
      if (passNote) {
        passNote.textContent = p === "1" ? "PASS 1 · TIERS 01–05" : "PASS 2 · TIERS 06–10";
      }
    });
  });

  /* Viewport-Driven Autoplay for Standalone Scroll Videos (Zero Jank) */
  if ("IntersectionObserver" in window) {
    var vIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var v = entry.target;
          if (entry.isIntersecting) {
            var p = v.play();
            if (p && p.catch) p.catch(function () {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    document.querySelectorAll(".vt-scroll-video").forEach(function (v) { vIo.observe(v); });
  }

  modeTabs.forEach(function (btn, idx) {
    btn.addEventListener("click", function () {
      if (window.innerWidth <= 860 || !modesTrack) {
        setMode(idx);
        return;
      }
      var rect = modesTrack.getBoundingClientRect();
      var trackTop = window.scrollY + rect.top - 48;
      var scrollable = Math.max(1, modesTrack.offsetHeight - window.innerHeight);
      var targetY = trackTop + ((idx + 0.15) / modeCopies.length) * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     3. Act 2 — Sticky Mechanical Dissection + SVG Callout Reticle
     ------------------------------------------------------------------------ */
  var anatomyTrack = document.getElementById("vt-anatomy-track");
  var anatomyCanvas = document.getElementById("vt-anatomy-canvas");
  var anatomyItems = Array.prototype.slice.call(
    document.querySelectorAll(".vt-anatomy-item")
  );
  var calloutDot = document.getElementById("vt-callout-dot");
  var calloutRing = document.getElementById("vt-callout-ring");
  var calloutLine = document.getElementById("vt-callout-line");
  var calloutLabel = document.getElementById("vt-callout-label");
  var activeAnatomyIdx = -1;

  // Coordinates in 1600x900 SVG viewBox matching 01-hero-atrium.jpg
  var ANATOMY_POINTS = [
    {
      x: 1080,
      y: 360,
      elbowX: 1170,
      elbowY: 230,
      endX: 1320,
      label: "01 · CNC TELESCOPING GANTRY",
      transform: "scale(1.12) translate(-4%, 2%)"
    },
    {
      x: 845,
      y: 660,
      elbowX: 980,
      elbowY: 770,
      endX: 1220,
      label: "02 · 90° SWERVE SUSPENSION",
      transform: "scale(1.18) translate(-2%, -6%)"
    },
    {
      x: 805,
      y: 515,
      elbowX: 640,
      elbowY: 360,
      endX: 390,
      label: "03 · LIDAR TECHNICAL BELTLINE",
      transform: "scale(1.12) translate(2%, -1%)"
    },
    {
      x: 500,
      y: 430,
      elbowX: 380,
      elbowY: 280,
      endX: 230,
      label: "04 · REAR U-BAY COLD-CHAIN POD",
      transform: "scale(1.12) translate(5%, 1%)"
    }
  ];

  function setAnatomy(idx) {
    if (idx === activeAnatomyIdx || idx < 0 || idx >= ANATOMY_POINTS.length) return;
    activeAnatomyIdx = idx;
    var pt = ANATOMY_POINTS[idx];
    anatomyItems.forEach(function (el, i) {
      el.classList.toggle("is-active", i === idx);
    });
    if (anatomyCanvas && !reducedMotion) {
      anatomyCanvas.style.transform = pt.transform;
    }
    if (calloutDot) {
      calloutDot.setAttribute("cx", pt.x);
      calloutDot.setAttribute("cy", pt.y);
    }
    if (calloutRing) {
      calloutRing.setAttribute("cx", pt.x);
      calloutRing.setAttribute("cy", pt.y);
    }
    if (calloutLine) {
      calloutLine.setAttribute(
        "points",
        pt.x + "," + pt.y + " " + pt.elbowX + "," + pt.elbowY + " " + pt.endX + "," + pt.elbowY
      );
    }
    if (calloutLabel) {
      var alignRight = pt.endX < pt.elbowX;
      calloutLabel.setAttribute("x", alignRight ? pt.endX : pt.elbowX + 8);
      calloutLabel.setAttribute("y", pt.elbowY - 10);
      calloutLabel.textContent = pt.label;
    }
  }

  anatomyItems.forEach(function (btn, idx) {
    btn.addEventListener("click", function () {
      if (window.innerWidth <= 860 || !anatomyTrack) {
        setAnatomy(idx);
        return;
      }
      var rect = anatomyTrack.getBoundingClientRect();
      var trackTop = window.scrollY + rect.top - 48;
      var scrollable = Math.max(1, anatomyTrack.offsetHeight - window.innerHeight);
      var targetY = trackTop + ((idx + 0.15) / ANATOMY_POINTS.length) * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     4. Continuous Scroll Loop (rAF-throttled)
     ------------------------------------------------------------------------ */
  var ticking = false;

  function onScrollFrame() {
    ticking = false;
    var scrollY = window.scrollY;
    var docHeight = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    var globalPct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
    if (progressBar) {
      progressBar.style.width = globalPct.toFixed(2) + "%";
    }

    // Hero subtle scale settle on scroll
    if (heroImg && heroSection && !reducedMotion) {
      var hRect = heroSection.getBoundingClientRect();
      var hProg = Math.min(1, Math.max(0, -hRect.top / Math.max(1, hRect.height)));
      var scaleVal = 1.05 - hProg * 0.05;
      heroImg.style.transform = "scale(" + scaleVal.toFixed(4) + ")";
    }

    // Sticky Modes progress (desktop)
    if (modesTrack && window.innerWidth > 860) {
      var mRect = modesTrack.getBoundingClientRect();
      var mScrollable = Math.max(1, modesTrack.offsetHeight - window.innerHeight);
      var mProg = Math.min(0.999, Math.max(0, (-mRect.top + 48) / mScrollable));
      var mIdx = Math.floor(mProg * modeCopies.length);
      setMode(mIdx);
    }

    // Sticky Anatomy progress (desktop)
    if (anatomyTrack && window.innerWidth > 860) {
      var aRect = anatomyTrack.getBoundingClientRect();
      var aScrollable = Math.max(1, anatomyTrack.offsetHeight - window.innerHeight);
      var aProg = Math.min(0.999, Math.max(0, (-aRect.top + 48) / aScrollable));
      var aIdx = Math.floor(aProg * ANATOMY_POINTS.length);
      setAnatomy(aIdx);
    }

    // Active nav link highlight
    var currentId = "hero";
    navLinks.forEach(function (link) {
      var id = (link.getAttribute("href") || "").replace("#", "");
      var sec = document.getElementById(id);
      if (sec) {
        var top = sec.getBoundingClientRect().top;
        if (top <= 140) currentId = id;
      }
    });
    navLinks.forEach(function (link) {
      var id = (link.getAttribute("href") || "").replace("#", "");
      link.classList.toggle("is-active", id === currentId);
    });
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     5. Interactive 4-Wheel Independent Swerve Kinematic Simulator
     ------------------------------------------------------------------------ */
  var steerBtns = Array.prototype.slice.call(
    document.querySelectorAll(".vt-steer-btn")
  );
  var wheels = {
    fl: document.getElementById("vt-wheel-fl"),
    fr: document.getElementById("vt-wheel-fr"),
    rl: document.getElementById("vt-wheel-rl"),
    rr: document.getElementById("vt-wheel-rr")
  };
  var steerArc = document.getElementById("vt-steer-arc");
  var steerTitle = document.getElementById("vt-steer-title");
  var steerDesc = document.getElementById("vt-steer-desc");
  var telRadius = document.getElementById("vt-tel-radius");
  var telAisle = document.getElementById("vt-tel-aisle");
  var telFront = document.getElementById("vt-tel-front");
  var telRear = document.getElementById("vt-tel-rear");

  var STEER_MODES = {
    straight: {
      title: "标准直行巡航模式（0° 锁定）",
      desc: "四轮零度同步锁定，配合高刚性双叉臂悬架与低重心电池布局，适用于垂直农场主干道快速通行及城市冷链半挂高速直达。",
      radius: "∞ (直线)",
      aisle: "2.20 m",
      front: "0° / 0°",
      rear: "0° / 0°",
      angles: { fl: 0, fr: 0, rl: 0, rr: 0 },
      arc: "M 280 54 L 280 326"
    },
    crab: {
      title: "45° 全向斜向蟹行模式",
      desc: "四只独立轮毂转向模组同向偏转 45°，车身保持平行不甩尾，精准横向贴靠 10 层栽培架，实现 ±10 mm 对接精度。",
      radius: "平移无甩尾",
      aisle: "2.35 m",
      front: "+45° / +45°",
      rear: "+45° / +45°",
      angles: { fl: 45, fr: 45, rl: 45, rr: 45 },
      arc: "M 160 310 L 400 70"
    },
    spin: {
      title: "原地 360° 零半径自转",
      desc: "四轮切线对称偏转至 ±52°，围绕底盘几何中心原地自转掉头，无需倒车揉库即可在尽端狭窄通道完成换向。",
      radius: "0.00 m",
      aisle: "2.20 m 极限",
      front: "+52° / -52°",
      rear: "-52° / +52°",
      angles: { fl: 52, fr: -52, rl: -52, rr: 52 },
      arc: "M 280 78 A 112 112 0 1 1 279.9 78"
    },
    counter: {
      title: "前后桥反相小半径过弯",
      desc: "前轮与后轮反相协同转向，在尾部拖挂冷链半挂车厢或厂区 90° 直角拐弯时显著压缩内轮差，提升复杂动线通过性。",
      radius: "2.45 m",
      aisle: "2.60 m",
      front: "+28° / +24°",
      rear: "-24° / -28°",
      angles: { fl: 28, fr: 24, rl: -24, rr: -28 },
      arc: "M 210 315 Q 245 190 365 75"
    }
  };

  function setSteerMode(key) {
    var m = STEER_MODES[key];
    if (!m) return;
    steerBtns.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-steer") === key);
    });
    if (steerTitle) steerTitle.textContent = m.title;
    if (steerDesc) steerDesc.textContent = m.desc;
    if (telRadius) telRadius.textContent = m.radius;
    if (telAisle) telAisle.textContent = m.aisle;
    if (telFront) telFront.textContent = m.front;
    if (telRear) telRear.textContent = m.rear;
    if (steerArc) steerArc.setAttribute("d", m.arc);
    Object.keys(wheels).forEach(function (k) {
      var el = wheels[k];
      if (!el) return;
      var cx = el.getAttribute("data-cx");
      var cy = el.getAttribute("data-cy");
      el.setAttribute("transform", "rotate(" + m.angles[k] + " " + cx + " " + cy + ")");
    });
  }

  steerBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setSteerMode(btn.getAttribute("data-steer"));
    });
  });

  /* ------------------------------------------------------------------------
     6. IntersectionObserver: Scroll Reveals, KPI Counters & Impact Bars
     ------------------------------------------------------------------------ */
  var revealEls = Array.prototype.slice.call(
    document.querySelectorAll(".vt-reveal")
  );
  var barFills = Array.prototype.slice.call(
    document.querySelectorAll(".vt-bar-fill")
  );

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });

    var barIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var w = entry.target.getAttribute("data-width") || "80%";
            entry.target.style.width = w;
            barIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    barFills.forEach(function (el) {
      barIo.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
    barFills.forEach(function (el) {
      el.style.width = el.getAttribute("data-width") || "80%";
    });
  }

  /* ------------------------------------------------------------------------
     7. Stark Minimalist 2K Lightbox (Zero Blur)
     ------------------------------------------------------------------------ */
  var lightbox = document.getElementById("vt-lightbox");
  var lightboxImg = document.getElementById("vt-lightbox-img");
  var lightboxCap = document.getElementById("vt-lightbox-cap");
  var lightboxClose = document.getElementById("vt-lightbox-close");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "V-TRUCK 2K 高清原图";
    if (lightboxCap) lightboxCap.textContent = caption || "V-TRUCK · 2K RAW";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach(function (img) {
    img.addEventListener("click", function () {
      openLightbox(img.getAttribute("src"), img.getAttribute("alt"));
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.classList.contains("vt-lightbox-body")) {
        closeLightbox();
      }
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ------------------------------------------------------------------------
     Initial Boot
     ------------------------------------------------------------------------ */
  setMode(0);
  setAnatomy(0);
  setSteerMode("crab");
  onScrollFrame();
})();
