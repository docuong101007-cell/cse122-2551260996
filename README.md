# CSE122 – Bài tập HTML5, CSS hiện đại & Bootstrap 5

Repository lưu trữ bài tập môn **CSE122** của sinh viên **docuong101007-cell – MSSV 2551260996**.
Mỗi bài nằm trong một thư mục `exNN/` gồm `index.html`, `css/style.css` và thư mục `images/`.

## Thông tin sinh viên

- GitHub: [docuong101007-cell](https://github.com/docuong101007-cell)
- Mã sinh viên: 2551260996
- Môn học: CSE122 – HTML5, JavaScript, CSS hiện đại & thiết kế giao diện responsive

## Danh sách bài tập

| Thư mục | Nội dung |
| --- | --- |
| `ex01` | Trang HTML cơ bản |
| `ex02` | Trang giới thiệu Vạn Lý Trường Thành |
| `ex03` | Trang giới thiệu Vịnh Hạ Long |
| `ex04` | Trang giới thiệu Đà Nẵng |
| `ex05` | Trang hoa hồng |
| `ex06` | Các món ngon Hà Nội |
| `ex07` | Trang khuyến mãi dầu gội Double Rich |
| `ex08` | Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?" |
| `ex09` | Trang Hồ sơ cá nhân trực tuyến (CV Online) |
| `ex10` | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) |
| `ex11` | Thư viện ảnh danh thắng Việt Nam (`figure` / `figcaption`) |
| `ex12` | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm (HTML5, CSS3, JavaScript) |
| `ex13` | Đồng hồ số điện tử thời gian thực LED 7 thanh (`setInterval`, GIF) |
| `ex14` | Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam" (CSS Grid, JavaScript DOM) |
| `ex15` | Ứng dụng Máy tính bỏ túi đơn giản (Calculator — CSS Grid 4×5, Parser an toàn) |
| `ex16` | Ứng dụng Quản lý danh sách việc cần làm (To-do List — DOM & bộ đếm tự động) |
| `ex17` | Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation — Regex & phản hồi trực quan) |
| `ex18` | Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột (CSS Grid, Drop Cap, `columns: 2`) |
| `ex19` | Trang địa danh "Mũi Né – Huyền bí và quyến rũ" (CSS Grid `300px 1fr`, `text-shadow`, viền nét đứt) |
| `ex20` | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter (13 hiệu ứng + chữ vàng ánh kim) |
| `ex21` | Bố cục cổng thông tin 4 vùng với CSS Grid Areas (`banner`, `menu`, `main`, `qc`) |
| `ex22` | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS (`.toi`, nút gạt 64×32px) |
| `ex23` | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom (`scale(1.12)`, lớp phủ chú thích) |
| `ex24` | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table — Pure CSS, `.plan.hot`) |
| `ex25` | Trang du lịch CSE.TLU Travel (Bootstrap 5) |
| `ex26` | Form đăng ký CLB Lập trình Web với Bootstrap 6 (`6.0.0-alpha.2`, `data-bs-validate`) |
| `ex27` | Trang sản phẩm du lịch với Card, Modal (`<dialog>`) & Accordion (`<details>`) |
| `ex28` | Trình chiếu ảnh Carousel & Tabs (`carousel-overlay`, `nav-pills`) |
| `ex29` | Bảng dữ liệu sinh viên & Phân trang (`table-responsive`, `pagination`) |
| `ex30` | Bảng điều khiển quản trị Admin Dashboard (`sidebar`, KPI cards, `progress-bar`) |

Các bài mới nhất (`ex27`–`ex30`) được xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh (`:root` variables, responsive & dark mode):
- `ex27`: Lưới 3 thẻ điểm đến, hộp thoại chi tiết `<dialog id="md">` (`show.bs.dialog`) và Accordion `<details name="ac">`.
- `ex28`: Trình chiếu ảnh Carousel `.carousel-overlay` 3 slide kết hợp `nav-pills` và `tab-content`.
- `ex29`: Bảng kết quả học tập 5 sinh viên với `<thead data-bs-theme="dark">`, huy hiệu trạng thái và thanh phân trang tương tác.
- `ex30`: Bảng điều khiển Admin Dashboard gồm thanh điều hướng `.sidebar` (`230px`), 4 thẻ thống kê KPI với `.progress-bar.theme-*` và tiến độ theo chương.

## Cấu trúc thư mục

```text
cse122-2551260996/
├── ex01/ ... ex06/        # Các bài tập HTML/CSS cơ bản
├── ex07/
│   ├── index.html         # Trang khuyến mãi Double Rich
│   ├── css/
│   │   └── style.css      # Toàn bộ CSS của bài
│   └── images/
│       └── DoubleRich.jpg # Ảnh minh họa sản phẩm
├── ex08/
│   ├── index.html         # Cổng thông tin "Ai? Cái gì? Ở đâu?"
│   ├── css/
│   │   └── style.css      # CSS Grid, Flexbox, media query
│   └── images/            # 7 ảnh minh họa cho bài viết
├── ex09/                  # Trang Hồ sơ cá nhân trực tuyến (CV Online)
├── ex10/                  # Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)
├── ex11/
│   ├── index.html         # Thư viện ảnh danh thắng Việt Nam
│   ├── css/
│   │   └── style.css      # CSS Grid 3 cột, figure/figcaption, responsive
│   └── images/            # 6 ảnh danh thắng Việt Nam
├── ex12/
│   ├── index.html         # Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
│   ├── css/
│   │   └── style.css      # CSS tờ lịch bloc, Flexbox form, responsive, dark mode
│   ├── js/
│   │   └── script.js      # Xử lý Date, Intl.DateTimeFormat, lời chào theo giờ
│   └── images/
│       └── Nen.gif        # Ảnh nền lặp
├── ex13/
│   ├── index.html         # Đồng hồ số điện tử thời gian thực
│   ├── css/
│   │   └── style.css      # Khung đồng hồ nền đen, hộp lời chào, responsive, dark mode
│   ├── js/
│   │   └── script.js      # setInterval cập nhật giờ/phút/giây và lời chào theo giờ
│   └── images/            # 10 ảnh số LED (00.gif–09.gif) và haicham.gif
├── ex14/
│   ├── index.html         # Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"
│   ├── css/
│   │   └── style.css      # Dải tiêu đề xanh lá - chữ vàng, CSS Grid 3 cột, responsive
│   ├── js/
│   │   └── script.js      # Kết xuất 6 thẻ kỳ quan từ mảng dữ liệu đối tượng
│   └── images/            # 6 ảnh kỳ quan thiên nhiên Việt Nam
├── ex15/
│   ├── index.html         # Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
│   ├── css/
│   │   └── style.css      # Vỏ máy 320px, màn hình 2 dòng, bàn phím lưới 4 cột × 5 hàng
│   └── js/
│       └── script.js      # Lắng nghe bấm phím, parser tính biểu thức toán học an toàn
├── ex16/
│   ├── index.html         # Ứng dụng Quản lý danh sách việc cần làm (To-do List)
│   ├── css/
│   │   └── style.css      # Khung ứng dụng 600px, header tím #6d28d9, trạng thái .done
│   └── js/
│       └── script.js      # Quản lý mảng trạng thái công việc, DOM thêm/xoá/đánh dấu & đếm
├── ex17/
│   ├── index.html         # Biểu mẫu Đăng ký tài khoản (Form Validation)
│   ├── css/
│   │   └── style.css      # Khung 560px nền kem #fff7ed, trạng thái input.loi / input.ok
│   └── js/
│       └── script.js      # Kiểm tra Họ tên, Regex Email, Mật khẩu & Xác nhận mật khẩu
├── ex18/
│   ├── index.html         # Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột
│   ├── css/
│   │   └── style.css      # Biến :root, CSS Grid 2fr 1fr, Drop Cap, aside columns: 2
│   └── images/
│       └── Diendien.jpg   # Ảnh minh họa bông điên điển mùa nước nổi
├── ex19/
│   ├── index.html         # Trang địa danh "Mũi Né – Huyền bí và quyến rũ"
│   ├── css/
│   │   └── style.css      # Biến :root, Grid 300px 1fr, text-shadow kép, viền nét đứt #E07B00
│   └── images/
│       └── muine.jpg      # Ảnh minh họa đồi cát Mũi Né
├── ex20/
│   ├── index.html         # Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter (13 nút)
│   ├── css/
│   │   └── style.css      # Biến :root, khung #1c2226, chữ vàng ánh kim, 13 hiệu ứng
│   └── images/
│       └── hoahong.gif    # Ảnh hoa hồng thử hiệu ứng
├── ex21/
│   ├── index.html         # Bố cục cổng thông tin 4 vùng với CSS Grid Areas
│   ├── css/
│   │   └── style.css      # grid-template-areas, banner đỏ #C62828, responsive 1 cột
│   └── images/            # LogoTT.gif, Nen_banner.jpg, Qcao01.gif, Qcao02.gif
├── ex22/
│   ├── index.html         # Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS
│   ├── css/
│   │   └── style.css      # Biến :root và body.toi, nút gạt 64×32px, transition mượt
│   └── js/
│       └── script.js      # Toggle class .toi trên <body> và cập nhật trạng thái
├── ex23/
│   ├── index.html         # Thư viện ảnh nghệ thuật hiệu ứng Hover Zoom (6 danh thắng)
│   ├── css/
│   │   └── style.css      # Lưới 3 cột, scale(1.12), lớp phủ .lop-phu, responsive
│   └── images/            # 6 ảnh danh thắng Việt Nam
├── ex24/
│   ├── index.html         # Bảng giá dịch vụ 3 gói (Starter, Pro, Team — Pure CSS)
│   └── css/
│       └── style.css      # Grid 3 cột, Flexbox căn đáy CTA, .plan.hot nổi bật
├── ex25/                  # Trang du lịch dùng Bootstrap 5
├── ex26/
│   ├── index.html         # Form đăng ký CLB Lập trình Web (Bootstrap 6.0.0-alpha.2)
│   ├── css/
│   │   └── style.css      # .club-card max-width 720px, biến :root và Dark Mode
│   └── js/
│       └── script.js      # Xử lý submit/reset và hiển thị thông báo #ketQua
├── ex27/
│   ├── index.html         # Trang sản phẩm du lịch (Card, Dialog, Accordion)
│   ├── css/
│   │   └── style.css      # Chiều cao ảnh 175px, @media responsive, hover, :root & Dark Mode
│   ├── js/
│   │   └── script.js      # Xử lý sự kiện show.bs.dialog cập nhật nội dung hộp thoại
│   └── images/            # 2-son-doong.jpg, 5-mekong.jpg, 6-phong-nha.jpg
├── ex28/
│   ├── index.html         # Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)
│   ├── css/
│   │   └── style.css      # .container 900px, ảnh Carousel 360px, @media & Dark Mode
│   └── images/            # 1-vinh-ha-long.jpg, 2-son-doong.jpg, 3-thac-ban-gioc.jpg
├── ex29/
│   ├── index.html         # Bảng dữ liệu sinh viên & Phân trang
│   ├── css/
│   │   └── style.css      # Bố cục bảng, @media responsive, biến :root và Dark Mode
│   └── js/
│       └── script.js      # Xử lý chuyển trạng thái .active thanh phân trang
├── ex30/
│   ├── index.html         # Bảng điều khiển quản trị Admin Dashboard
│   └── css/
│       └── style.css      # .sidebar 230px, .progress 6px, @media & Dark Mode
├── docs/
│   ├── ex07-screenshot.png
│   ├── ex08-screenshot.png
│   ├── ex18-screenshot.png
│   ├── ex19-screenshot.png
│   ├── ex20-screenshot.png
│   ├── ex21-screenshot.png
│   ├── ex22-screenshot.png
│   ├── ex23-screenshot.png
│   ├── ex24-screenshot.png
│   ├── ex26-screenshot.png
│   ├── ex27-screenshot.png
│   ├── ex28-screenshot.png
│   ├── ex29-screenshot.png
│   └── ex30-screenshot.png
├── .gitignore
├── package.json
└── README.md
```

## Installation

1. Clone repository về máy:
   ```bash
   git clone https://github.com/docuong101007-cell/cse122-2551260996.git
   cd cse122-2551260996
   ```
2. Không bắt buộc cài dependency vì toàn bộ bài tập dùng HTML5/CSS3/JS thuần và Bootstrap CDN. Nếu muốn chạy local static server qua `npx serve`:
   ```bash
   npm start
   ```

## Usage

- **Mở trực tiếp bằng trình duyệt:**
  - `ex26/index.html`: Form đăng ký CLB Lập trình Web (điền thông tin và bấm **Đăng ký ngay** để xem `#ketQua`).
  - `ex27/index.html`: Trang sản phẩm du lịch (bấm **Chi tiết** để mở `<dialog>`, bấm tiêu đề Accordion để đóng/mở).
  - `ex28/index.html`: Trình chiếu ảnh Carousel 3 slide và chuyển tab **Giới thiệu / Lịch trình / Chi phí**.
  - `ex29/index.html`: Bảng kết quả học tập 5 sinh viên kèm thanh phân trang tương tác.
  - `ex30/index.html`: Giao diện quản trị Admin Dashboard gồm sidebar, 4 thẻ KPI và tiến độ theo chương.
- **Chạy qua Live Server / `npm start`:** Truy cập `http://localhost:3000/ex27/` (hoặc `ex26/`, `ex28/`, `ex29/`, `ex30/`).
- **Xem mã nguồn trực tuyến:** [https://github.com/docuong101007-cell/cse122-2551260996](https://github.com/docuong101007-cell/cse122-2551260996)

## Công nghệ sử dụng

- **HTML5** ngữ nghĩa: `article`, `header`, `nav`, `main`, `section`, `aside`, `figure`, `dialog`, `details`.
- **CSS3**: biến `:root`, CSS Grid (`grid-template-areas`), Flexbox, `transition`, media query cho responsive và `@media (prefers-color-scheme: dark)`.
- **JavaScript (ES6+):** thao tác DOM, `Date`, `Intl.DateTimeFormat('vi-VN')`, form validation và sự kiện Bootstrap 6 (`show.bs.dialog`).
- **Bootstrap 6 (`6.0.0-alpha.2` CDN)** ở các bài `ex26`–`ex30` (và Bootstrap 5.3.3 ở `ex25`).

## Ảnh chụp giao diện

![Giao diện bài ex26](docs/ex26-screenshot.png)

![Giao diện bài ex27](docs/ex27-screenshot.png)

![Giao diện bài ex28](docs/ex28-screenshot.png)

![Giao diện bài ex29](docs/ex29-screenshot.png)

![Giao diện bài ex30](docs/ex30-screenshot.png)

Các ảnh chụp trước đó: `docs/ex24-screenshot.png`, `docs/ex23-screenshot.png`, `docs/ex22-screenshot.png`, `docs/ex21-screenshot.png`, `docs/ex20-screenshot.png`, `docs/ex19-screenshot.png`, `docs/ex18-screenshot.png`, `docs/ex08-screenshot.png`, `docs/ex07-screenshot.png`.

## Ghi chú

- Toàn bộ ảnh trong `images/` của các bài được tạo minh họa cho bài tập, không dùng cho mục đích thương mại.
- Không lưu khóa API, mật khẩu hay thông tin bí mật trong repository.
