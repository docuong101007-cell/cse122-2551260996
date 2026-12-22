const pagination = document.getElementById("phan-trang");

if (pagination) {
  const pageItems = pagination.querySelectorAll(".page-item:not(.disabled)");

  pagination.addEventListener("click", (event) => {
    const link = event.target.closest(".page-link");
    if (!link) return;
    event.preventDefault();

    const item = link.closest(".page-item");
    if (!item || item.classList.contains("disabled")) return;

    const text = link.textContent.trim();
    if (text !== "1" && text !== "2" && text !== "3") return;

    pageItems.forEach((li) => {
      li.classList.remove("active");
      const a = li.querySelector(".page-link");
      if (a) a.removeAttribute("aria-current");
    });

    item.classList.add("active");
    link.setAttribute("aria-current", "page");
  });
}
