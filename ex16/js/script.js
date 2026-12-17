const formNhap = document.getElementById("thanh-nhap");
const oNhapViec = document.getElementById("o-nhap-viec");
const danhSachEl = document.getElementById("danh-sach");
const thongKeEl = document.getElementById("thong-ke");

let danhSachViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let nextId = 4;

function capNhatThongKe() {
  const soViecChuaXong = danhSachViec.filter((viec) => !viec.done).length;
  thongKeEl.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
}

function hienThiDanhSach() {
  danhSachEl.innerHTML = "";
  const fragment = document.createDocumentFragment();

  danhSachViec.forEach((viec) => {
    const muc = document.createElement("li");
    muc.dataset.id = String(viec.id);
    if (viec.done) {
      muc.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";
    oKiem.setAttribute("role", "checkbox");
    oKiem.setAttribute("aria-checked", String(viec.done));

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", `Xoá công việc ${viec.ten}`);

    muc.appendChild(oKiem);
    muc.appendChild(tenViec);
    muc.appendChild(nutXoa);
    fragment.appendChild(muc);
  });

  danhSachEl.appendChild(fragment);
  capNhatThongKe();
}

function themViec(tenMoi) {
  const noiDung = tenMoi.trim();
  if (!noiDung) {
    oNhapViec.focus();
    return;
  }

  danhSachViec.push({
    id: nextId,
    ten: noiDung,
    done: false
  });
  nextId += 1;

  oNhapViec.value = "";
  oNhapViec.focus();
  hienThiDanhSach();
}

function doiTrangThai(id) {
  danhSachViec = danhSachViec.map((viec) =>
    viec.id === id ? { ...viec, done: !viec.done } : viec
  );
  hienThiDanhSach();
}

function xoaViec(id) {
  danhSachViec = danhSachViec.filter((viec) => viec.id !== id);
  hienThiDanhSach();
}

formNhap.addEventListener("submit", (event) => {
  event.preventDefault();
  themViec(oNhapViec.value);
});

danhSachEl.addEventListener("click", (event) => {
  const muc = event.target.closest("li");
  if (!muc) return;

  const id = Number(muc.dataset.id);
  if (event.target.closest(".nut-xoa")) {
    xoaViec(id);
  } else {
    doiTrangThai(id);
  }
});

hienThiDanhSach();
