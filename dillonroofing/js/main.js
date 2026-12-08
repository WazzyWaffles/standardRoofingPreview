(() => {
  const body = document.body;
  const nav = document.getElementById("primary-nav");
  const toggle = document.querySelector(".nav-toggle");

  if (nav && toggle) {
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", () => {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });
  }

  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();
    });
  });

  // Preview-guard disables every input. Re-enable estimate radios only so
  // visitors can try the replacement / repair paths without submitting.
  const radios = document.querySelectorAll('input[type="radio"][name="need"]');
  radios.forEach((radio) => {
    radio.removeAttribute("disabled");
    radio.removeAttribute("aria-disabled");
  });

  const estimateField = document.getElementById("estimate_type");

  const selectEstimate = (value) => {
    if (!value) return;
    if (estimateField) {
      estimateField.disabled = false;
      estimateField.value = value;
      estimateField.disabled = true;
    }
    radios.forEach((radio) => {
      radio.checked = radio.value === value;
    });
  };

  document.querySelectorAll("[data-estimate]").forEach((link) => {
    link.addEventListener("click", () => {
      selectEstimate(link.getAttribute("data-estimate"));
    });
  });

  const revealNodes = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    revealNodes.forEach((node) => observer.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  }
})();
