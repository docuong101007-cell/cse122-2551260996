const frmClb = document.getElementById("frmClb");
const ketQuaEl = document.getElementById("ketQua");

frmClb.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!frmClb.checkValidity()) {
    frmClb.reportValidity();
    return;
  }

  const hoTen = document.getElementById("hoTen").value.trim();
  const maSv = document.getElementById("maSv").value.trim();
  const lop = document.getElementById("lop").value;
  const kyNangEl = frmClb.querySelector('input[name="kn"]:checked');
  const kyNang = kyNangEl ? kyNangEl.value : "";

  ketQuaEl.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  ketQuaEl.classList.remove("d-none");
});

frmClb.addEventListener("reset", () => {
  ketQuaEl.textContent = "";
  ketQuaEl.classList.add("d-none");
});
