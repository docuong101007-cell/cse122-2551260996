const dialogEl = document.getElementById("md");
const mdTitle = document.getElementById("mdTitle");
const mdBody = document.getElementById("mdBody");

if (dialogEl && mdTitle && mdBody) {
  dialogEl.addEventListener("show.bs.dialog", (event) => {
    const btn = event.relatedTarget;
    if (!btn) return;
    mdTitle.textContent = btn.dataset.title || "Chi tiết điểm đến";
    mdBody.textContent = btn.dataset.info || "";
  });
}
