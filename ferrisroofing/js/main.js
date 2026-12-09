(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-nav");

  if (toggle && header && nav) {
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
    });
  });

  const revealNodes = document.querySelectorAll("[data-reveal]");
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
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  }

  const hero = document.querySelector(".hero");
  if (hero) {
    requestAnimationFrame(() => hero.classList.add("is-ready"));
  }

  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-trigger");
    if (!button) return;
    button.addEventListener("click", () => {
      const open = item.classList.contains("is-open");
      faqItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  const badgeViewport = document.querySelector(".badge-carousel-viewport");
  const badgeTrack = document.querySelector(".badge-carousel-track");
  const badgeSource = badgeTrack?.querySelector(".badge-carousel-group");

  if (badgeViewport && badgeTrack && badgeSource) {
    let resizeTimer = 0;
    const badgeCarousel = badgeViewport.closest(".badge-carousel");

    const syncBadgeCarousel = () => {
      badgeCarousel?.style.removeProperty("--badge-carousel-window");
      const groupWidth = badgeSource.getBoundingClientRect().width;
      const hostWidth = badgeCarousel?.getBoundingClientRect().width || groupWidth;
      if (!groupWidth) return;

      const windowWidth = Math.min(groupWidth, hostWidth);
      badgeCarousel?.style.setProperty("--badge-carousel-window", `${windowWidth}px`);

      [...badgeTrack.querySelectorAll(".badge-carousel-group")].slice(1).forEach((node) => {
        node.remove();
      });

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
