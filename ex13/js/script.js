function layDuongDanSo(chuSo) {
  return `images/0${chuSo}.gif`;
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  // Tách hàng chục và hàng đơn vị
  const gioChuc = Math.floor(gio / 10);
  const gioDonVi = gio % 10;

  const phutChuc = Math.floor(phut / 10);
  const phutDonVi = phut % 10;

  const giayChuc = Math.floor(giay / 10);
  const giayDonVi = giay % 10;

  // Cập nhật ảnh chữ số
  document.getElementById("gio-chuc").src = layDuongDanSo(gioChuc);
  document.getElementById("gio-don-vi").src = layDuongDanSo(gioDonVi);

  document.getElementById("phut-chuc").src = layDuongDanSo(phutChuc);
  document.getElementById("phut-don-vi").src = layDuongDanSo(phutDonVi);

  document.getElementById("giay-chuc").src = layDuongDanSo(giayChuc);
  document.getElementById("giay-don-vi").src = layDuongDanSo(giayDonVi);

  // Hiệu ứng nhấp nháy cho 2 dấu hai chấm
  const dauHaiCham = document.querySelectorAll(".hai-cham");
  const hienThi = giay % 2 === 0 ? "1" : "0.2";
  dauHaiCham.forEach((img) => {
    img.style.opacity = hienThi;
  });

  // Cập nhật lời chào theo giờ hệ thống
  const loiChaoEl = document.getElementById("loi-chao");
  if (gio >= 5 && gio < 12) {
    loiChaoEl.textContent = "Chào buổi sáng";
  } else if (gio >= 12 && gio < 18) {
    loiChaoEl.textContent = "Chào buổi chiều";
  } else {
    loiChaoEl.textContent = "Chào buổi tối";
  }
}

// Gọi ngay khi tải trang và lặp lại mỗi 1 giây
capNhat();
setInterval(capNhat, 1000);