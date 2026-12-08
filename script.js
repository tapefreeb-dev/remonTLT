document.addEventListener("DOMContentLoaded", () => {
  // Подсветка текущей страницы в меню
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Обработка всех форм заявки на сайте
  document.querySelectorAll(".js-order-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = data.get("name");
      const phone = data.get("phone");
      const statusEl = form.querySelector(".status");

      statusEl.textContent = `Заявка принята! Перезвоним ${name} по номеру ${phone} в течение 10 минут.`;
      form.reset();
    });
  });
});
