const planFilters = document.querySelectorAll("[data-plan-filter]");
const planCards = document.querySelectorAll("[data-plan-category]");
planFilters.forEach((button) => button.addEventListener("click", () => {
  const filter = button.dataset.planFilter;
  planFilters.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  planCards.forEach((card) => { card.hidden = filter !== "all" && card.dataset.planCategory !== filter; });
}));
