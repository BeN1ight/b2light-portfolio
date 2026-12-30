/* ==========================================================================
   B2light — Apple Optical Liquid Glass Kinetic Engine (Plan A: Zero-Ghosting)
   Spring-physics sliding glass droplet, pointer scrubbing, & cursor-angle
   Fresnel specular rim tracking. 100% consistent across Chrome, Edge, Safari.
   ========================================================================== */

(function () {
  "use strict";

  if (window.__B2LIGHT_LIQUID_GLASS_INIT__) return;
  window.__B2LIGHT_LIQUID_GLASS_INIT__ = true;

  const REDUCED_MOTION = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE_POINTER = () =>
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11z"/></svg>'
  };

  function createLiquidTrack(container, itemSelector, opts) {
    if (!container || container.dataset.lgTrackBound === "1") return null;
    container.dataset.lgTrackBound = "1";
    container.classList.add("lg-track");

    const options = Object.assign(
      {
        lensEl: null,
        activeSelector: ".is-active, [aria-selected='true']",
        allowScrub: true,
        allowHoverGlide: true,
        hoverExpandX: 4
      },
      opts || {}
    );

    let lens = options.lensEl;
    if (!lens) {
      lens = document.createElement("div");
      lens.className = "lg-lens";
      lens.setAttribute("aria-hidden", "true");
      container.insertBefore(lens, container.firstChild);
    } else {
      lens.classList.add("lg-lens");
    }

    const spring = {
      x: 0,
      w: 0,
      tx: 0,
      tw: 0,
      vx: 0,
      vw: 0,
      initialized: false,
      raf: 0,
      lastTime: 0,
      scrubbing: false,
      scrubItem: null,
      hovering: false
    };

    const STIFFNESS = 360;
    const DAMPING = 28;

    function getItems() {
      return Array.from(container.querySelectorAll(itemSelector));
    }

    function getActiveItem() {
      return container.querySelector(options.activeSelector) || getItems()[0] || null;
    }

    function measureItem(item, expanded) {
      if (!item) return null;
      const cRect = container.getBoundingClientRect();
      const iRect = item.getBoundingClientRect();
      if (iRect.width <= 0 || cRect.width <= 0) return null;
      const extra = expanded ? options.hoverExpandX : 0;
      return {
        x: iRect.left - cRect.left + container.scrollLeft - extra / 2,
        w: iRect.width + extra
      };
    }

    function applyTransform(sx, sy) {
      lens.style.width = `${Math.max(16, spring.w).toFixed(2)}px`;
      lens.style.transform = `translate3d(${spring.x.toFixed(2)}px, 0, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    }

    function step(now) {
      spring.raf = 0;
      if (!spring.lastTime) spring.lastTime = now;
      const dt = Math.min(0.032, Math.max(0.004, (now - spring.lastTime) / 1000));
      spring.lastTime = now;

      const ax = (spring.tx - spring.x) * STIFFNESS - spring.vx * DAMPING;
      const aw = (spring.tw - spring.w) * STIFFNESS - spring.vw * DAMPING;
      spring.vx += ax * dt;
      spring.vw += aw * dt;
      spring.x += spring.vx * dt;
      spring.w += spring.vw * dt;

      const speed = Math.abs(spring.vx);
      const reduced = REDUCED_MOTION();
      let sx = 1;
      let sy = 1;
      if (!reduced) {
        sx = 1 + Math.min(0.08, speed * 0.00032);
        sy = 1 - Math.min(0.04, speed * 0.00016);
      }

      applyTransform(sx, sy);

      const settled =
        Math.abs(spring.tx - spring.x) < 0.08 &&
        Math.abs(spring.tw - spring.w) < 0.08 &&
        Math.abs(spring.vx) < 0.5 &&
        Math.abs(spring.vw) < 0.5;

      if (!settled) {
        spring.raf = requestAnimationFrame(step);
      } else {
        spring.x = spring.tx;
        spring.w = spring.tw;
        spring.vx = 0;
        spring.vw = 0;
        spring.lastTime = 0;
        applyTransform(1, 1);
      }
    }

    function targetItem(item, instant, expanded) {
      const m = measureItem(item, !!expanded);
      if (!m) return;
      spring.tx = m.x;
      spring.tw = m.w;
      lens.style.opacity = "1";

      if (instant || !spring.initialized || REDUCED_MOTION()) {
        spring.x = m.x;
        spring.w = m.w;
        spring.vx = 0;
        spring.vw = 0;
        spring.initialized = true;
        applyTransform(1, 1);
        return;
      }

      if (!spring.raf) {
        spring.lastTime = 0;
        spring.raf = requestAnimationFrame(step);
      }
    }

    function sync(instant) {
      const active = getActiveItem();
      const expanded = spring.hovering || spring.scrubbing;
      lens.classList.toggle("is-lensing", expanded);
      if (active) targetItem(active, instant, expanded);
    }

    if (options.allowHoverGlide) {
      container.addEventListener("pointermove", (e) => {
        if (spring.scrubbing || !FINE_POINTER()) return;
        const item = e.target.closest(itemSelector);
        if (item && container.contains(item)) {
          spring.hovering = true;
          lens.classList.add("is-lensing");
          const r = item.getBoundingClientRect();
          const angle = (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI + 90;
          lens.style.setProperty("--lg-angle", `${angle.toFixed(1)}deg`);
          targetItem(item, false, true);
        }
      });

      container.addEventListener("pointerleave", () => {
        if (spring.scrubbing) return;
        spring.hovering = false;
        lens.classList.remove("is-lensing");
        sync(false);
      });
    }

    if (options.allowScrub) {
      let startX = 0;
      let moved = false;

      function itemAtClientX(clientX) {
        const items = getItems();
        let best = null;
        let bestDist = Infinity;
        for (let i = 0; i < items.length; i++) {
          const r = items[i].getBoundingClientRect();
          if (clientX >= r.left && clientX <= r.right) return items[i];
          const mid = (r.left + r.right) / 2;
          const d = Math.abs(clientX - mid);
          if (d < bestDist) {
            bestDist = d;
            best = items[i];
          }
        }
        return best;
      }

      container.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        const item = e.target.closest(itemSelector);
        if (!item || !container.contains(item)) return;
        spring.scrubbing = true;
        spring.scrubItem = item;
        startX = e.clientX;
        moved = false;
        lens.classList.add("is-lensing", "is-scrubbing");
        item.classList.add("is-scrub-hover");
        targetItem(item, false, true);
      });

      window.addEventListener("pointermove", (e) => {
        if (!spring.scrubbing) return;
        if (Math.abs(e.clientX - startX) > 6) moved = true;
        const hit = itemAtClientX(e.clientX);
        if (hit && hit !== spring.scrubItem) {
          if (spring.scrubItem) spring.scrubItem.classList.remove("is-scrub-hover");
          spring.scrubItem = hit;
          hit.classList.add("is-scrub-hover");
          targetItem(hit, false, true);
        }
      });

      const endScrub = () => {
        if (!spring.scrubbing) return;
        const chosen = spring.scrubItem;
        spring.scrubbing = false;
        lens.classList.remove("is-scrubbing");
        if (!spring.hovering) lens.classList.remove("is-lensing");
        if (chosen) chosen.classList.remove("is-scrub-hover");
        if (moved && chosen) chosen.click();
        spring.scrubItem = null;
        requestAnimationFrame(() => sync(false));
      };

      window.addEventListener("pointerup", endScrub);
      window.addEventListener("pointercancel", endScrub);
    }

    container.addEventListener("click", () => {
      requestAnimationFrame(() => sync(false));
    });

    window.addEventListener("resize", () => sync(true), { passive: true });
    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => sync(true));
      ro.observe(container);
    }

    requestAnimationFrame(() => sync(true));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => sync(true));
    }
    return { sync, targetItem };
  }

  /**
   * Cursor-angle Fresnel rim + soft inner caustic tracking on buttons (zero DOM overlays).
   */
  const BTN_SELECTOR = [
    ".btn-primary-apple",
    ".btn-secondary-glass",
    ".glass-pill-btn",
    ".glass-icon-btn",
    ".copy-pill",
    ".crumb-pill",
    ".b2-ai-fab",
    ".project-jump-link",
    ".project-preview-btn",
    ".project-ai-btn",
    ".b2-ai-nav-btn",
    ".st-tab-btn",
    ".sc-tab-btn"
  ].join(",");

  function bindLiquidButtons(root) {
    if (!FINE_POINTER()) return;
    const scope = root || document;
    scope.querySelectorAll(BTN_SELECTOR).forEach((btn) => {
      if (btn.dataset.lgOpticBound === "1") return;
      btn.dataset.lgOpticBound = "1";
      btn.classList.add("lg-optic-btn");

      let rafId = 0;
      let lastE = null;

      const update = () => {
        rafId = 0;
        if (!lastE) return;
        const r = btn.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        const x = lastE.clientX - r.left;
        const y = lastE.clientY - r.top;
        const angle = (Math.atan2(y - r.height / 2, x - r.width / 2) * 180) / Math.PI + 90;
        btn.style.setProperty("--lg-x", `${x.toFixed(1)}px`);
        btn.style.setProperty("--lg-y", `${y.toFixed(1)}px`);
        btn.style.setProperty("--lg-angle", `${angle.toFixed(1)}deg`);
      };

      btn.addEventListener("pointermove", (e) => {
        lastE = e;
        if (!rafId) rafId = requestAnimationFrame(update);
      });
    });
  }

  function syncThemeToggleIcons() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const svg = isDark ? ICONS.sun : ICONS.moon;
    document.querySelectorAll("#btn-theme-toggle").forEach((btn) => {
      btn.innerHTML = svg;
      btn.setAttribute("aria-label", isDark ? "切换至浅色日光液态玻璃" : "切换至深空暗夜液态玻璃");
      btn.setAttribute("title", isDark ? "切换浅色日光" : "切换深空暗夜");
    });
  }

  function decoupleBarBackdrop(el) {
    if (!el || el.classList.contains("lg-has-bar-bg")) return;
    el.classList.add("lg-has-bar-bg");
    const bg = document.createElement("div");
    bg.className = "lg-bar-bg";
    bg.setAttribute("aria-hidden", "true");
    el.insertBefore(bg, el.firstChild);
  }

  const activeTracks = [];

  function initAll() {
    decoupleBarBackdrop(document.getElementById("apple-glass-nav"));
    decoupleBarBackdrop(document.getElementById("detail-glass-nav"));
    decoupleBarBackdrop(document.getElementById("project-segmented-control"));

    const topNavLinks = document.querySelector("#apple-glass-nav .nav-links");
    if (topNavLinks) {
      const topNavTrack = createLiquidTrack(topNavLinks, ".nav-link", {
        activeSelector: ".nav-link.is-active",
        allowScrub: true,
        allowHoverGlide: true,
        hoverExpandX: 4
      });
      if (topNavTrack) activeTracks.push(topNavTrack);
      const mo = new MutationObserver(() => {
        if (topNavTrack) topNavTrack.sync(false);
      });
      topNavLinks.querySelectorAll(".nav-link").forEach((link) => {
        mo.observe(link, { attributes: true, attributeFilter: ["class"] });
      });
    }

    const segControl = document.getElementById("project-segmented-control");
    const segIndicator = document.getElementById("segmented-indicator");
    if (segControl && segIndicator) {
      const segTrack = createLiquidTrack(segControl, ".segment-btn", {
        lensEl: segIndicator,
        activeSelector: ".segment-btn[aria-selected='true']",
        allowScrub: true,
        allowHoverGlide: true,
        hoverExpandX: 4
      });
      if (segTrack) activeTracks.push(segTrack);
    }

    // Detail page gallery mode switcher (.detail-mode-group)
    document.querySelectorAll(".detail-mode-group").forEach((group) => {
      decoupleBarBackdrop(group);
      const modeTrack = createLiquidTrack(group, ".mode-pill-btn", {
        activeSelector: ".mode-pill-btn[aria-pressed='true']",
        allowScrub: true,
        allowHoverGlide: true,
        hoverExpandX: 4
      });
      if (modeTrack) activeTracks.push(modeTrack);
    });

    bindLiquidButtons(document);
    syncThemeToggleIcons();

    const themeObserver = new MutationObserver(syncThemeToggleIcons);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });

    setTimeout(() => bindLiquidButtons(document), 600);
  }

  window.B2lightLiquidGlass = {
    createLiquidTrack,
    bindLiquidButtons,
    syncThemeToggleIcons,
    syncAllTracks() {
      activeTracks.forEach((t) => t && t.sync(false));
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
