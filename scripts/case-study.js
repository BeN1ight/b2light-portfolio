/* ==========================================================================
   Jingyi Academy — Interactive Case Study Engine
   TOC ScrollSpy, Market SVG Tooltip, UX Map, Copy Swatches, Tabs & 5s Toast
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const toastEl = document.getElementById("glass-toast");
  let toastTimer = null;

  function showCaseToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 2200);
  }

  // 1. Sticky TOC ScrollSpy
  const tocNav = document.querySelector(".cs-toc-nav");
  const tocLinks = Array.from(document.querySelectorAll(".cs-toc-link"));
  const sections = tocLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (tocLinks.length && sections.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          tocLinks.forEach((link) => {
            const active = link.getAttribute("href") === id;
            link.classList.toggle("is-active", active);
            if (active && tocNav) {
              const targetLeft = link.offsetLeft - tocNav.clientWidth / 2 + link.clientWidth / 2;
              tocNav.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
            }
          });
        });
      },
      { rootMargin: "-26% 0px -62% 0px" }
    );
    sections.forEach((sec) => spy.observe(sec));
  }

  // 2. Market Size Interactive SVG Chart Tooltip (2015-2025)
  const marketHits = document.querySelectorAll(".cs-bar-hit");
  const marketTip = document.getElementById("cs-market-tooltip");
  if (marketHits.length && marketTip) {
    const showMetric = (el) => {
      const year = el.dataset.year;
      const scale = el.dataset.scale;
      const growth = el.dataset.growth;
      marketTip.innerHTML =
        `<strong>${year} 年</strong><br />` +
        `市场规模：<strong>${scale} 亿元</strong><br />` +
        `同比增速：<strong>${growth}</strong>`;
    };
    marketHits.forEach((el) => {
      el.addEventListener("pointerenter", () => showMetric(el));
      el.addEventListener("focus", () => showMetric(el));
      el.addEventListener("click", () => showMetric(el));
    });
  }

  // 3. User Experience Map Stage Highlighting
  const stageBtns = Array.from(document.querySelectorAll(".cs-ux-stage-btn"));
  const stageCells = Array.from(document.querySelectorAll(".cs-ux-cell[data-stage]"));
  if (stageBtns.length) {
    const setStage = (stageIdx) => {
      stageBtns.forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.stage === stageIdx))
      );
      stageCells.forEach((c) =>
        c.classList.toggle("is-stage-active", c.dataset.stage === stageIdx)
      );
    };
    stageBtns.forEach((btn) => {
      btn.addEventListener("click", () => setStage(btn.dataset.stage));
      btn.addEventListener("pointerenter", () => setStage(btn.dataset.stage));
    });
  }

  // 4. Color Swatch Click-to-Copy
  document.querySelectorAll("[data-copy-hex]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const hex = btn.dataset.copyHex;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(hex);
        } else {
          const ta = document.createElement("textarea");
          ta.value = hex;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        showCaseToast(`已复制色值 ${hex}`);
      } catch (_) {
        showCaseToast(`色值：${hex}`);
      }
    });
  });

  // 5. Generic Accessible Tab Switching (Product Details + Mobile Modules)
  document.querySelectorAll("[data-cs-tablist]").forEach((tablist) => {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs
      .map((t) => document.getElementById(t.getAttribute("aria-controls")))
      .filter(Boolean);

    const activateTab = (targetTab) => {
      const panelId = targetTab.getAttribute("aria-controls");
      tabs.forEach((t) => {
        const selected = t === targetTab;
        t.setAttribute("aria-selected", String(selected));
      });
      panels.forEach((p) => {
        p.hidden = p.id !== panelId;
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activateTab(tab));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          next.focus();
          activateTab(next);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          prev.focus();
          activateTab(prev);
        }
      });
    });
  });

  // 6. PC Pages Category Filter (All / Student Frontend / Admin Backend)
  const pcFilterBar = document.getElementById("pc-filter-tabs");
  const pcCards = Array.from(document.querySelectorAll(".cs-pc-card[data-pc-group]"));
  if (pcFilterBar && pcCards.length) {
    const filterBtns = Array.from(pcFilterBar.querySelectorAll("[data-pc-filter]"));
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.pcFilter;
        filterBtns.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        pcCards.forEach((card) => {
          const show = filter === "all" || card.dataset.pcGroup === filter;
          card.hidden = !show;
        });
      });
    });
  }

  // 7. Interactive 5-Second "Resume Last Lesson" Toast Demo
  const resumeBtn = document.getElementById("btn-replay-resume-toast");
  const resumeToast = document.getElementById("cs-resume-toast");
  const resumeBar = document.getElementById("cs-resume-bar");
  const resumeStatus = document.getElementById("cs-resume-status");
  if (resumeBtn && resumeToast && resumeBar) {
    let demoTimer = null;
    const triggerResumeDemo = () => {
      clearTimeout(demoTimer);
      resumeToast.classList.remove("is-faded");
      resumeBar.classList.remove("is-running");
      void resumeBar.offsetWidth;
      resumeBar.classList.add("is-running");
      if (resumeStatus) resumeStatus.textContent = "显示中 · 将于 5 秒后自动收起";
      demoTimer = setTimeout(() => {
        resumeToast.classList.add("is-faded");
        if (resumeStatus) resumeStatus.textContent = "已自动隐去（点击按钮可重播）";
      }, 5000);
    };
    resumeBtn.addEventListener("click", triggerResumeDemo);
  }
});
