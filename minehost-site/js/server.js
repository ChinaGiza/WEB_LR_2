const copyIp = document.querySelector("[data-copy-ip]");
copyIp?.addEventListener("click", async () => {
  const label = copyIp.querySelector("[data-copy-label]");
  try { await navigator.clipboard.writeText(copyIp.dataset.copyIp); }
  catch (_) {
    const value = document.createElement("textarea"); value.value = copyIp.dataset.copyIp;
    document.body.append(value); value.select(); document.execCommand("copy"); value.remove();
  }
  if (label) { label.textContent = "Скопировано"; setTimeout(() => { label.textContent = "Копировать"; }, 1600); }
});
