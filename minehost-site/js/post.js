const share = document.querySelector("[data-share-post]");
share?.addEventListener("click", async () => {
  const data = { title: document.title, url: window.location.href };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(data.url);
      share.textContent = "Ссылка скопирована";
      setTimeout(() => { share.textContent = "Поделиться"; }, 1600);
    }
  } catch (_) {}
});
