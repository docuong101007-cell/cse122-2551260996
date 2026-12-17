const danhSachKyQuan = [
  {
    soThuTu: 1,
    ten: "Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    hinhAnh: "images/1-vinh-ha-long.jpg",
    moTaAnh: "Cảnh biển và hàng dừa tại Vịnh Hạ Long"
  },
  {
    soThuTu: 2,
    ten: "Hang Sơn Đoòng",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    hinhAnh: "images/2-son-doong.jpg",
    moTaAnh: "Thảm thực vật bên trong Hang Sơn Đoòng"
  },
  {
    soThuTu: 3,
    ten: "Thác Bản Giốc",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    hinhAnh: "images/3-thac-ban-gioc.jpg",
    moTaAnh: "Thác Bản Giốc đổ xuống giữa núi rừng Cao Bằng"
  },
  {
    soThuTu: 4,
    ten: "Fansipan",
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    hinhAnh: "images/4-fansipan.jpg",
    moTaAnh: "Đỉnh núi Fansipan nhìn ra biển mây"
  },
  {
    soThuTu: 5,
    ten: "Đồng bằng sông Cửu Long",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    hinhAnh: "images/5-mekong.jpg",
    moTaAnh: "Thuyền buôn trên sông nước Đồng bằng sông Cửu Long"
  },
  {
    soThuTu: 6,
    ten: "Động Phong Nha",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    hinhAnh: "images/6-phong-nha.jpg",
    moTaAnh: "Hệ thống thạch nhũ kỳ ảo bên trong Động Phong Nha"
  }
];

function hienThiKyQuan() {
  const khungLuoi = document.getElementById("luoi-ky-quan");
  if (!khungLuoi) return;

  const fragment = document.createDocumentFragment();

  danhSachKyQuan.forEach((kyQuan) => {
    const the = document.createElement("article");
    the.className = "the";

    const anh = document.createElement("img");
    anh.src = kyQuan.hinhAnh;
    anh.alt = kyQuan.moTaAnh;
    anh.loading = "lazy";

    const noiDung = document.createElement("div");
    noiDung.className = "noi-dung-the";

    const tieuDe = document.createElement("h2");
    tieuDe.textContent = `${kyQuan.soThuTu}. ${kyQuan.ten}`;

    const moTa = document.createElement("p");
    moTa.textContent = kyQuan.moTa;

    noiDung.appendChild(tieuDe);
    noiDung.appendChild(moTa);
    the.appendChild(anh);
    the.appendChild(noiDung);
    fragment.appendChild(the);
  });

  khungLuoi.appendChild(fragment);
}

hienThiKyQuan();
