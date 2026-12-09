const coreFilters = document.querySelectorAll("[data-core-filter]");
const coreCards = document.querySelectorAll("[data-core-category]");
coreFilters.forEach((button) => button.addEventListener("click", () => {
  const filter = button.dataset.coreFilter;
  coreFilters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  coreCards.forEach((card) => { card.hidden = filter !== "all" && card.dataset.coreCategory !== filter; });
}));
