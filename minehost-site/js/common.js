(() => {
  const root = document.documentElement;
  const screen = document.querySelector(".site-frame.screen");
  const themeButtons = [...document.querySelectorAll(".theme-toggle")];
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let saved = null;
  try { saved = localStorage.getItem("minehost-theme"); } catch (_) {}
  let explicitChoice = saved === "light" || saved === "dark";
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    if (screen) screen.dataset.theme = theme;
    themeButtons.forEach((button) => {
      button.textContent = theme === "dark" ? "☀" : "☾";
      button.setAttribute("aria-label", "Переключить тему. Сейчас " + (theme === "dark" ? "тёмная" : "светлая") + " тема");
      button.setAttribute("aria-pressed", String(theme === "dark"));
      button.title = theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему";
    });
  };
  applyTheme(explicitChoice ? saved : (media.matches ? "dark" : "light"));
  themeButtons.forEach((button) => button.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    explicitChoice = true;
    try { localStorage.setItem("minehost-theme", next); } catch (_) {}
    applyTheme(next);
  }));
  if (media.addEventListener) media.addEventListener("change", (event) => {
    if (!explicitChoice) applyTheme(event.matches ? "dark" : "light");
  });

  const menu = document.querySelector(".main-nav");
  const burger = document.querySelector(".burger");
  const closeMenu = () => {
    if (!menu || !burger) return;
    menu.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
    document.body.classList.remove("menu-open");
  };
  burger?.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    burger.classList.toggle("is-open", open);
    menu?.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  });
  menu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
  window.addEventListener("resize", () => {
    if (screen) screen.dataset.device = window.innerWidth < 768 ? "mobile" : window.innerWidth < 1024 ? "tablet" : "desktop";
    if (window.innerWidth > 767) closeMenu();
  });
  if (screen) screen.dataset.device = window.innerWidth < 768 ? "mobile" : window.innerWidth < 1024 ? "tablet" : "desktop";

  const progress = document.querySelector(".scroll-progress");
  let progressFrame = 0;
  const updateProgress = () => {
    if (!progress || progressFrame) return;
    progressFrame = window.requestAnimationFrame(() => {
      progressFrame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    });
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  const revealItems = document.querySelectorAll(".animate-on-scroll");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          current.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: "0px 0px -24px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
  document.querySelectorAll(".footer__copy").forEach((copy) => {
    copy.innerHTML = copy.innerHTML.replace("2026", String(new Date().getFullYear()));
  });
})();
