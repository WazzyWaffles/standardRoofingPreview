/**
 * EndlesslyGreene preview platform guard
 * Include on every demo page to reinforce demo-only behavior.
 * Does not replace per-demo form disabling — both should be present.
 */
(() => {
  // Block any late-enabled form submissions across the demo.
  document.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      event.stopPropagation();
    },
    true
  );

  // Soft-disable forms that authors forget to mark disabled.
  document.querySelectorAll("form").forEach((form) => {
    form.setAttribute("novalidate", "");
    form.querySelectorAll("input, textarea, select, button[type='submit']").forEach((el) => {
      if (el.type === "hidden") return;
      el.setAttribute("disabled", "disabled");
      el.setAttribute("aria-disabled", "true");
    });
  });

  // Strip common advertising / analytics globals if accidentally introduced.
  const blocked = [
    "gtag",
    "ga",
    "dataLayer",
    "fbq",
    "lintrk",
    "ttq",
    "_gaq",
  ];
  blocked.forEach((key) => {
    try {
      Object.defineProperty(window, key, {
        configurable: false,
        get() {
          return undefined;
        },
        set() {
          /* ignore */
        },
      });
    } catch {
      /* already defined — leave alone */
    }
  });
})();
