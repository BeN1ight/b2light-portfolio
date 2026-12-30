/* ==========================================================================
   B2light — Apple Liquid Glass Detail & Gallery Interaction Engine
   Compatible with both HTTP static hosting & local file:// double-click
   ========================================================================== */

const safeStorage = {
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  },
  set(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_) {}
  },
};

function closeTopLayerDialog(dialog) {
  if (!dialog || !dialog.open) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && !dialog.hasAttribute("data-closing")) {
    dialog.setAttribute("data-closing", "");
    const timer = setTimeout(() => {
      if (dialog.hasAttribute("data-closing")) {
        dialog.removeAttribute("data-closing");
        dialog.close();
      }
    }, 300);
    dialog.addEventListener(
      "transitionend",
      (e) => {
        if (e.target !== dialog || !dialog.hasAttribute("data-closing")) return;
        clearTimeout(timer);
        dialog.removeAttribute("data-closing");
        dialog.close();
      },
      { once: true }
    );
    return;
  }
  dialog.removeAttribute("data-closing");
  dialog.close();
}

function wireDialogAccessibility(dialog) {
  if (!dialog) return;
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    closeTopLayerDialog(dialog);
  });
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) closeTopLayerDialog(dialog);
    });
  }
}

function attachGlassPointerEffects() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".glass-interactive").forEach((card) => {
    if (card.dataset.glareBound === "1") return;
    card.dataset.glareBound = "1";
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
      if (!reduced && card.classList.contains("hub-card")) {
        const px = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const py = ((e.clientY - r.top) / r.height - 0.5) * 2;
        card.style.transform = `perspective(900px) rotateX(${(-py * 1.8).toFixed(2)}deg) rotateY(${(px * 2).toFixed(2)}deg) translateY(-4px)`;
      }
    });
    card.addEventListener("pointerleave", () => {
      if (card.classList.contains("hub-card")) card.style.transform = "";
    });
  });
}

function loadB2lightAIForDetailPage() {
  if (document.getElementById("b2-ai-assistant-script")) return;
  const ver = "20261230h";
  if (!document.querySelector('link[href*="ai-assistant.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `../styles/ai-assistant.css?v=${ver}`;
    document.head.appendChild(link);
  }
  const scripts = [
    { id: "b2-ai-config-script", src: `../scripts/ai-config.js?v=${ver}` },
    { id: "b2-ai-knowledge-script", src: `../scripts/ai-knowledge.js?v=${ver}` },
    { id: "b2-ai-assistant-script", src: `../scripts/ai-assistant.js?v=${ver}` },
    { id: "b2-liquid-glass-script", src: `../scripts/liquid-glass.js?v=20261230h` }
  ];
  scripts.forEach((item) => {
    if (document.getElementById(item.id)) return;
    const s = document.createElement("script");
    s.id = item.id;
    s.src = item.src;
    s.async = false;
    document.body.appendChild(s);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Automatically mount B2light AI Assistant on all project detail/collection pages
  loadB2lightAIForDetailPage();

  // Sync theme with homepage (default to dark unless explicitly set to light)
  if (safeStorage.get("b2light_theme") === "light") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  attachGlassPointerEffects();

  // Theme toggle
  const themeBtn = document.getElementById("btn-theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) {
        document.documentElement.removeAttribute("data-theme");
        safeStorage.set("b2light_theme", "light");
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
        safeStorage.set("b2light_theme", "dark");
      }
    });
  }

  // Sticky navbar elevation, reading progress & back-to-top button
  const nav = document.getElementById("detail-glass-nav");
  const progressBar = document.getElementById("detail-progress-bar");
  const topFab = document.getElementById("btn-back-to-top");

  const updateScroll = () => {
    const sy = window.scrollY || 0;
    if (nav) nav.classList.toggle("is-scrolled", sy > 36);
    if (topFab) topFab.classList.toggle("is-visible", sy > 480);
    if (progressBar) {
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, sy / scrollable));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  if (topFab) {
    topFab.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Gallery View Mode Switch (Seamless Strip vs Frosted Cards)
  const gallery = document.getElementById("detail-gallery");
  const modeBtns = document.querySelectorAll("[data-gallery-mode]");
  const applyGalleryMode = (mode) => {
    if (!gallery) return;
    const isCards = mode === "cards";
    gallery.classList.toggle("detail-gallery--cards", isCards);
    gallery.classList.toggle("detail-gallery--seamless", !isCards);
    modeBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.galleryMode === mode)));
  };

  if (gallery && modeBtns.length && !document.body.classList.contains("detail-fullscreen-gallery")) {
    const savedMode = safeStorage.get("b2light_gallery_mode");
    if (savedMode === "cards" || savedMode === "seamless") applyGalleryMode(savedMode);
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.galleryMode;
        applyGalleryMode(mode);
        safeStorage.set("b2light_gallery_mode", mode);
      });
    });
  }

  // Interactive Lightbox Dialog
  const lightbox = document.getElementById("lightbox-dialog");
  const plates = Array.from(document.querySelectorAll(".detail-plate"));
  if (lightbox && plates.length) {
    wireDialogAccessibility(lightbox);
    const lbImg = document.getElementById("lightbox-img");
    const lbStage = document.getElementById("lightbox-stage");
    const lbCounter = document.getElementById("lightbox-counter");
    const lbCaption = document.getElementById("lightbox-caption");
    const btnClose = document.getElementById("btn-lightbox-close");
    const btnPrev = document.getElementById("btn-lightbox-prev");
    const btnNext = document.getElementById("btn-lightbox-next");
    const btnZoom = document.getElementById("btn-lightbox-zoom");
    let currentIdx = 0;

    const showSlide = (idx) => {
      currentIdx = (idx + plates.length) % plates.length;
      const imgEl = plates[currentIdx].querySelector("img");
      if (!imgEl) return;
      lbImg.src = imgEl.getAttribute("src");
      lbImg.alt = imgEl.getAttribute("alt") || `详情图 ${currentIdx + 1}`;
      lbCounter.textContent = `${String(currentIdx + 1).padStart(2, "0")} / ${String(plates.length).padStart(2, "0")}`;
      if (lbCaption) lbCaption.textContent = imgEl.getAttribute("alt") || document.title;
      lbStage.classList.remove("is-zoomed");
      if (btnZoom) btnZoom.textContent = "100% 原始宽度";
    };

    const openLightbox = (idx) => {
      showSlide(idx);
      lightbox.showModal();
    };

    plates.forEach((plate, idx) => {
      plate.addEventListener("click", () => openLightbox(idx));
      plate.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    if (btnClose) btnClose.addEventListener("click", () => closeTopLayerDialog(lightbox));
    if (btnPrev) btnPrev.addEventListener("click", () => showSlide(currentIdx - 1));
    if (btnNext) btnNext.addEventListener("click", () => showSlide(currentIdx + 1));

    const toggleZoom = () => {
      const zoomed = lbStage.classList.toggle("is-zoomed");
      if (btnZoom) btnZoom.textContent = zoomed ? "自适应窗口" : "100% 原始宽度";
    };
    if (btnZoom) btnZoom.addEventListener("click", toggleZoom);
    if (lbImg) lbImg.addEventListener("click", toggleZoom);

    document.addEventListener("keydown", (e) => {
      if (!lightbox.open) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showSlide(currentIdx - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showSlide(currentIdx + 1);
      }
    });
  }
});
