const formDangKy = document.getElementById("form-dang-ky");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanInput = document.getElementById("xac-nhan-mat-khau");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const thongBaoChung = document.getElementById("thong-bao-chung");

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function datTrangThai(input, tbEl, hopLe, thongDiep) {
  input.classList.remove("loi", "ok");
  tbEl.classList.remove("loi", "ok");

  if (hopLe) {
    input.classList.add("ok");
    tbEl.classList.add("ok");
    tbEl.textContent = "✓ Hợp lệ";
    return true;
  }

  input.classList.add("loi");
  tbEl.classList.add("loi");
  tbEl.textContent = `✗ ${thongDiep}`;
  return false;
}

function kiemTraHoTen() {
  const giaTri = hoTenInput.value.trim();
  if (!giaTri) {
    return datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên không được để trống");
  }
  if (giaTri.length < 2) {
    return datTrangThai(hoTenInput, tbHoTen, false, "Họ và tên phải có ít nhất 2 ký tự");
  }
  return datTrangThai(hoTenInput, tbHoTen, true);
}

function kiemTraEmail() {
  const giaTri = emailInput.value.trim();
  if (!giaTri) {
    return datTrangThai(emailInput, tbEmail, false, "Email không được để trống");
  }
  if (!giaTri.includes("@")) {
    return datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu ký tự @)");
  }
  const phanSauAt = giaTri.split("@")[1] || "";
  if (!phanSauAt || !phanSauAt.includes(".")) {
    return datTrangThai(emailInput, tbEmail, false, "Email không hợp lệ (thiếu tên miền)");
  }
  if (!REGEX_EMAIL.test(giaTri)) {
    return datTrangThai(emailInput, tbEmail, false, "Email không đúng định dạng");
  }
  return datTrangThai(emailInput, tbEmail, true);
}

function kiemTraMatKhau() {
  const giaTri = matKhauInput.value;
  if (!giaTri) {
    return datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu không được để trống");
  }
  if (giaTri.length < 6) {
    return datTrangThai(matKhauInput, tbMatKhau, false, "Mật khẩu phải có ít nhất 6 ký tự");
  }
  return datTrangThai(matKhauInput, tbMatKhau, true);
}

function kiemTraXacNhan() {
  const giaTri = xacNhanInput.value;
  const matKhau = matKhauInput.value;
  if (!giaTri) {
    return datTrangThai(xacNhanInput, tbXacNhan, false, "Vui lòng xác nhận mật khẩu");
  }
  if (giaTri !== matKhau) {
    return datTrangThai(xacNhanInput, tbXacNhan, false, "Mật khẩu xác nhận không khớp");
  }
  return datTrangThai(xacNhanInput, tbXacNhan, true);
}

function anThongBaoChung() {
  thongBaoChung.classList.remove("thanh-cong");
  thongBaoChung.textContent = "";
}

hoTenInput.addEventListener("input", () => {
  anThongBaoChung();
  kiemTraHoTen();
});

emailInput.addEventListener("input", () => {
  anThongBaoChung();
  kiemTraEmail();
});

matKhauInput.addEventListener("input", () => {
  anThongBaoChung();
  kiemTraMatKhau();
  if (xacNhanInput.value.length > 0 || xacNhanInput.classList.contains("loi") || xacNhanInput.classList.contains("ok")) {
    kiemTraXacNhan();
  }
});

xacNhanInput.addEventListener("input", () => {
  anThongBaoChung();
  kiemTraXacNhan();
});

formDangKy.addEventListener("submit", (event) => {
  event.preventDefault();
  anThongBaoChung();

  const hopLeHoTen = kiemTraHoTen();
  const hopLeEmail = kiemTraEmail();
  const hopLeMatKhau = kiemTraMatKhau();
  const hopLeXacNhan = kiemTraXacNhan();

  if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
    thongBaoChung.classList.add("thanh-cong");
    thongBaoChung.textContent = `✓ Đăng ký tài khoản thành công cho ${hoTenInput.value.trim()}!`;
  }
});
