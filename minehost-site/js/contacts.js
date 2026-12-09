const form = document.querySelector("[data-contact-form]");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const subject = encodeURIComponent("MineHost: " + values.get("topic"));
  const body = encodeURIComponent("Имя: " + values.get("name") + "\nEmail: " + values.get("email") + "\n\n" + values.get("message"));
  const status = document.querySelector("[data-form-status]");
  if (status) status.textContent = "Откроется почтовый клиент. Проверьте письмо и нажмите «Отправить».";
  window.location.href = "mailto:support@minehost.ru?subject=" + subject + "&body=" + body;
});
