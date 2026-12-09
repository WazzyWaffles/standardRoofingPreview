(() => {
  const body = document.body;
  if (!body.classList.contains("demo-rooffixhouston")) return;

  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-nav");

  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  setScrolled();
  window.addEventListener("scroll", setScrolled, { passive: true });

  if (toggle && nav) {
    const closeNav = () => {
      body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };

    toggle.addEventListener("click", () => {
      const open = !body.classList.contains("nav-open");
      body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  document.querySelectorAll(".faq-item").forEach((item) => {
    const button = item.querySelector(".faq-question");
    if (!button) return;
    button.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        openItem.classList.remove("is-open");
        openItem.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  const form = document.querySelector("#demo-contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
    });
  }

  const revealNodes = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealNodes.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  }

  const badgeViewport = document.querySelector(".badge-carousel-viewport");
  const badgeTrack = document.querySelector(".badge-carousel-track");
  const badgeSource = badgeTrack?.querySelector(".badge-carousel-group");

  if (badgeViewport && badgeTrack && badgeSource) {
    let resizeTimer = 0;
    const badgeCarousel = badgeViewport.closest(".badge-carousel");

    const syncBadgeCarousel = () => {
      // Measure the unique badge set unconstrained, then size the window to match.
      badgeCarousel?.style.removeProperty("--badge-carousel-window");
      const groupWidth = badgeSource.getBoundingClientRect().width;
      const hostWidth = badgeCarousel?.getBoundingClientRect().width || groupWidth;
      if (!groupWidth) return;

      const windowWidth = Math.min(groupWidth, hostWidth);
      badgeCarousel?.style.setProperty("--badge-carousel-window", `${windowWidth}px`);

      [...badgeTrack.querySelectorAll(".badge-carousel-group")].slice(1).forEach((node) => {
        node.remove();
      });

      // Two copies: as the first set leaves, the second set is already entering.
      const copiesNeeded = Math.max(2, Math.ceil(windowWidth / groupWidth) + 1);
      for (let i = 1; i < copiesNeeded; i += 1) {
        const clone = badgeSource.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        clone.querySelectorAll("img[alt]").forEach((img) => {
          img.setAttribute("alt", "");
        });
        badgeTrack.appendChild(clone);
      }

      badgeTrack.style.setProperty("--badge-carousel-distance", `${groupWidth}px`);
      badgeTrack.style.removeProperty("animation");
      void badgeTrack.offsetWidth;
      badgeTrack.style.animation = "";
    };

    const scheduleSync = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(syncBadgeCarousel, 100);
    };

    syncBadgeCarousel();
    window.addEventListener("load", syncBadgeCarousel, { once: true });
    window.addEventListener("resize", scheduleSync, { passive: true });
  }
})();
