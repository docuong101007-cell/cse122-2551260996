const nutCongGat = document.getElementById("cong-gat");
const trangThaiEl = document.getElementById("trang-thai");

function capNhatTrangThai(dangToi) {
  nutCongGat.setAttribute("aria-checked", String(dangToi));
  trangThaiEl.textContent = dangToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang bật).";
}

nutCongGat.addEventListener("click", () => {
  const dangToi = document.body.classList.toggle("toi");
  capNhatTrangThai(dangToi);
});
