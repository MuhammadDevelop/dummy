// Shared Theme (Dark / Light mode), Modal Notifications & Interactive Animation Engine
(function () {
  const THEME_KEY = "theme";

  const SUN_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2"></path>
      <path d="M12 20v2"></path>
      <path d="m4.93 4.93 1.41 1.41"></path>
      <path d="m17.66 17.66 1.41 1.41"></path>
      <path d="M2 12h2"></path>
      <path d="M20 12h2"></path>
      <path d="m6.34 17.66-1.41 1.41"></path>
      <path d="m19.07 4.93-1.41 1.41"></path>
    </svg>
  `;

  const MOON_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
    </svg>
  `;

  const MODAL_ICONS = {
    success: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="m9 12 2 2 4-4"></path>
      </svg>
    `,
    error: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="m15 9-6 6"></path>
        <path d="m9 9 6 6"></path>
      </svg>
    `,
    warning: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
        <path d="M12 9v4"></path>
        <path d="M12 17h.01"></path>
      </svg>
    `,
    info: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 16v-4"></path>
        <path d="M12 8h.01"></path>
      </svg>
    `,
  };

  const DEFAULT_TITLES = {
    success: "Muvaffaqiyatli",
    error: "Xatolik",
    warning: "Diqqat",
    info: "Xabarnoma",
  };

  function getSavedTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
    return "light";
  }

  function applyTheme(theme, animate) {
    if (animate) {
      document.documentElement.classList.add("theme-transition");
      setTimeout(() => {
        document.documentElement.classList.remove("theme-transition");
      }, 340);
    }
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    updateToggleButton(theme);
  }

  function updateToggleButton(theme) {
    const btn = document.querySelector(".theme-toggle-btn");
    if (!btn) return;
    const isDark = theme === "dark";
    btn.setAttribute("aria-label", isDark ? "Light rejimga o'tish" : "Dark rejimga o'tish");
    btn.innerHTML = `
      <span class="theme-icon">${isDark ? SUN_ICON : MOON_ICON}</span>
      <span class="theme-label">${isDark ? "Light" : "Dark"}</span>
    `;
  }

  function mountThemeToggle() {
    if (document.querySelector(".theme-toggle-btn")) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle-btn ripple-host";

    const header = document.querySelector(".header");
    const signBtn = header ? header.querySelector(".sign") : null;

    if (header && signBtn) {
      btn.classList.add("in-header");
      header.insertBefore(btn, signBtn);
    } else if (header) {
      btn.classList.add("in-header");
      header.appendChild(btn);
    } else {
      btn.classList.add("floating");
      document.body.appendChild(btn);
    }

    updateToggleButton(getSavedTheme());

    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  // Top scroll progress bar, scrolled header state & floating back-to-top button
  function initScrollFeatures() {
    if (document.querySelector(".login")) return;

    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);

    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "scroll-top-btn ripple-host";
    topBtn.setAttribute("aria-label", "Yuqoriga qaytish");
    topBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m18 15-6-6-6 6"></path>
      </svg>
    `;
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    document.body.appendChild(topBtn);

    const header = document.querySelector(".header");
    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        bar.style.width = progress + "%";

        if (header) {
          header.classList.toggle("is-scrolled", scrollTop > 12);
        }
        topBtn.classList.toggle("is-shown", scrollTop > 280);
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Interactive Touch & Click Ripple Effect across all buttons
  function initButtonRipples() {
    const selector = ".div_btn, .sign, .login_btn, .btn_add-cooment, .btn_cancel, .delete-btn, .theme-toggle-btn, .scroll-top-btn, .app-modal-btn";

    document.addEventListener("pointerdown", (e) => {
      const target = e.target.closest(selector);
      if (!target) return;

      target.classList.add("ripple-host");
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.6;
      const ripple = document.createElement("span");
      ripple.className = "ui-ripple";
      ripple.style.width = size + "px";
      ripple.style.height = size + "px";
      ripple.style.left = e.clientX - rect.left - size / 2 + "px";
      ripple.style.top = e.clientY - rect.top - size / 2 + "px";

      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  }

  // Interactive Pointer Spotlight on Cards (Desktop/Mouse)
  function initCardSpotlight() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".interactive-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - rect.left + "px");
      card.style.setProperty("--my", e.clientY - rect.top + "px");
    }, { passive: true });
  }

  // Shimmer loading skeletons while fetch() is loading products/users
  function mountInitialSkeletons() {
    if (!localStorage.getItem("auth")) return;

    const productGrid = document.querySelector("#container");
    if (productGrid && productGrid.children.length === 0) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 8; i++) {
        const skel = document.createElement("div");
        skel.className = "ui-skeleton-card";
        skel.innerHTML = `
          <div class="ui-skel-box ui-skel-img"></div>
          <div class="ui-skel-box ui-skel-line"></div>
          <div class="ui-skel-box ui-skel-line short"></div>
          <div class="ui-skel-box ui-skel-line wide"></div>
          <div class="ui-skel-box ui-skel-btn"></div>
        `;
        frag.appendChild(skel);
      }
      productGrid.appendChild(frag);
    }

    const adminGrid = document.querySelector(".container");
    if (adminGrid && adminGrid.children.length === 0) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 8; i++) {
        const skel = document.createElement("div");
        skel.className = "ui-skeleton-card ui-skeleton-card--user";
        skel.innerHTML = `
          <div class="ui-skel-box ui-skel-avatar"></div>
          <div class="ui-skel-box ui-skel-line"></div>
          <div class="ui-skel-box ui-skel-line short"></div>
          <div class="ui-skel-box ui-skel-line wide"></div>
        `;
        frag.appendChild(skel);
      }
      adminGrid.appendChild(frag);
    }
  }

  // Staggered Scroll-Reveal Observer for Products, Admin Users, Comments & Page Sections
  function initScrollReveal() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer =
      !prefersReduced && "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  observer.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
          )
        : null;

    function prepareItems(elements, makeInteractive) {
      let stagger = 0;
      elements.forEach((el) => {
        if (el.classList.contains("ui-skeleton-card")) return;
        if (makeInteractive) el.classList.add("interactive-card");
        if (el.dataset.revealBound === "1") return;
        el.dataset.revealBound = "1";

        if (prefersReduced || !observer) {
          el.classList.add("is-visible");
          return;
        }

        const delay = Math.min(stagger * 55, 385);
        stagger += 1;
        el.style.setProperty("--reveal-delay", delay + "ms");
        el.classList.add("anim-reveal");
        observer.observe(el);

        // Fallback so offscreen/dynamic elements never stay hidden
        setTimeout(() => {
          if (el.isConnected && !el.classList.contains("is-visible")) {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight + 80) {
              el.classList.add("is-visible");
            }
          }
        }, 650 + delay);
      });
    }

    // Static page sections
    prepareItems(document.querySelectorAll(".single, .comment, .all_body"), false);

    // Dynamic containers (products, admin users, comments)
    const dynamicTargets = [
      { el: document.querySelector("#container"), interactive: true },
      { el: document.querySelector(".container"), interactive: true },
      { el: document.querySelector(".comment_div"), interactive: false },
    ];

    dynamicTargets.forEach(({ el, interactive }) => {
      if (!el) return;
      prepareItems(Array.from(el.children), interactive);

      const mo = new MutationObserver(() => {
        prepareItems(Array.from(el.children), interactive);
      });
      mo.observe(el, { childList: true });
    });

    // Smooth crossfade pop when single product image changes via gallery
    const singleImg = document.querySelector(".singe_img");
    if (singleImg) {
      const imgObserver = new MutationObserver(() => {
        singleImg.classList.remove("img-swap-anim");
        void singleImg.offsetWidth;
        singleImg.classList.add("img-swap-anim");
      });
      imgObserver.observe(singleImg, { attributes: true, attributeFilter: ["src"] });
    }
  }

  function initUI() {
    mountThemeToggle();
    initScrollFeatures();
    initButtonRipples();
    initCardSpotlight();
    mountInitialSkeletons();
    initScrollReveal();
  }

  // Apply theme immediately to avoid flash
  applyTheme(getSavedTheme(), false);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUI);
  } else {
    initUI();
  }

  // Modal notification replacement for alert()
  window.showModal = function showModal(message, options = {}) {
    const existing = document.querySelector(".app-modal-backdrop");
    if (existing) existing.remove();

    const type = MODAL_ICONS[options.type] ? options.type : "info";
    const title = options.title || DEFAULT_TITLES[type];
    const buttonText = options.buttonText || "Tushunarli";
    const onClose = typeof options.onClose === "function" ? options.onClose : null;

    const backdrop = document.createElement("div");
    backdrop.className = "app-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");

    backdrop.innerHTML = `
      <div class="app-modal app-modal--${type}">
        <button type="button" class="app-modal-close" aria-label="Yopish">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6 6 18"></path>
            <path d="m6 6 12 12"></path>
          </svg>
        </button>
        <div class="app-modal-icon">${MODAL_ICONS[type]}</div>
        <h2 class="app-modal-title">${title}</h2>
        <p class="app-modal-message">${message}</p>
        <button type="button" class="app-modal-btn ripple-host">${buttonText}</button>
      </div>
    `;

    document.body.appendChild(backdrop);

    let closed = false;
    function closeModal() {
      if (closed) return;
      closed = true;
      document.removeEventListener("keydown", handleKeyDown);
      backdrop.classList.remove("is-open");
      setTimeout(() => {
        backdrop.remove();
        if (onClose) onClose();
      }, 200);
    }

    function handleKeyDown(e) {
      if (e.key === "Escape" || e.key === "Enter") {
        closeModal();
      }
    }

    const okBtn = backdrop.querySelector(".app-modal-btn");
    const closeBtn = backdrop.querySelector(".app-modal-close");

    okBtn.addEventListener("click", closeModal);
    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", handleKeyDown);

    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      okBtn.focus();
    });

    return { close: closeModal };
  };
})();
