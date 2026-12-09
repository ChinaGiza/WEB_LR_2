(() => {
  const projectId = "zprk25m448";
  if (!projectId) return;

  window.clarity = window.clarity || function () {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };

  const loadClarity = () => {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.clarity.ms/tag/${projectId}`;
    document.head.appendChild(script);
  };

  const scheduleClarity = () => {
    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(loadClarity, { timeout: 2000 });
    } else {
      window.setTimeout(loadClarity, 1000);
    }
  };

  if (document.readyState === "complete") {
    scheduleClarity();
  } else {
    window.addEventListener("load", scheduleClarity, { once: true });
  }
})();
