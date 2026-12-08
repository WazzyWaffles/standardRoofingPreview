(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  const closeNav = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    nav.classList.remove("is-open");
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  const form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
    });

    form.querySelectorAll("input, textarea, button").forEach((el) => {
      el.setAttribute("disabled", "disabled");
      el.setAttribute("aria-disabled", "true");
    });
  }

  const revealTargets = document.querySelectorAll(
    ".section-header, .service-block, .assessment-copy, .inquiry-form, .repairs-copy, .repairs-figure, .about-grid article, .manufacturer-note, .areas-list, .local-phones, .final-cta-inner, .trust-list li"
  );

  revealTargets.forEach((el) => el.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // Keep sticky header offset in sync with demo banner height on mobile.
  const banner = document.querySelector(".demo-banner");
  const syncBannerOffset = () => {
    if (!banner || !header) return;
    const height = banner.getBoundingClientRect().height;
    document.documentElement.style.setProperty("--banner-h", `${height}px`);
  };

  syncBannerOffset();
  window.addEventListener("resize", syncBannerOffset);
})();
