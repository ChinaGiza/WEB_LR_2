(() => {
  const variant = document.body.dataset.abVariant;
  if (!variant || !["A", "B"].includes(variant)) return;

  const startedAt = performance.now();
  window.clarity?.("set", "ab_variant", variant);

  document.querySelectorAll('[data-ab-cta="hero"]').forEach((cta) => {
    cta.addEventListener("click", () => {
      if (typeof window.clarity !== "function") return;
      window.clarity("set", "hero_cta_time_seconds", ((performance.now() - startedAt) / 1000).toFixed(1));
      window.clarity("event", "hero_cta_click");
    });
  });
})();
