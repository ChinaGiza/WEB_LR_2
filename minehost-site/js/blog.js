const blogFilters = document.querySelectorAll("[data-blog-filter]");
const blogSearch = document.querySelector("[data-blog-search]");
const blogCards = [...document.querySelectorAll("[data-blog-category]")];
const updateBlog = () => {
  const selected = document.querySelector("[data-blog-filter][aria-pressed=true]")?.dataset.blogFilter || "all";
  const query = (blogSearch?.value || "").trim().toLocaleLowerCase("ru");
  let count = 0;
  blogCards.forEach((card) => {
    const matches = (selected === "all" || card.dataset.blogCategory === selected)
      && (!query || card.textContent.toLocaleLowerCase("ru").includes(query));
    card.hidden = !matches;
    if (matches) count++;
  });
  const empty = document.querySelector("[data-blog-empty]");
  if (empty) empty.hidden = count !== 0;
};
blogFilters.forEach((button) => button.addEventListener("click", () => {
  blogFilters.forEach((item) => { item.setAttribute("aria-pressed", String(item === button)); item.classList.toggle("is-active", item === button); });
  updateBlog();
}));
blogSearch?.addEventListener("input", updateBlog);
