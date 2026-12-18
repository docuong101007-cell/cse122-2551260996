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
| `ex25` | Trang du lịch CSE.TLU Travel (Bootstrap 5) |

Bài mới nhất là `ex18`: trang bài viết ẩm thực **Bông điên điển – Món ngon mùa nước nổi** dùng bố cục CSS Grid 2 cột (`2fr 1fr`),
chữ cái đầu rơi (`.cot-bai p:first-of-type::first-letter`) màu cam `#E65100`, ảnh `images/Diendien.jpg` bo góc `8px`,
và hộp `<aside>` **Hương vị miền Nam** chia danh sách 7 đặc sản thành 2 cột (`columns: 2`).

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
├── ex25/                  # Trang du lịch dùng Bootstrap 5
├── docs/
│   ├── ex07-screenshot.png
│   ├── ex08-screenshot.png
│   └── ex18-screenshot.png
├── .gitignore
├── package.json
└── README.md
```

## Cách chạy dự án

1. Mở trực tiếp `exNN/index.html` bằng trình duyệt (nhấp đúp hoặc chuột phải → **Open with Chrome**).
2. Hoặc mở thư mục dự án bằng VS Code, chuột phải vào `exNN/index.html` → **Open with Live Server**.
3. Không cần cài dependency, không cần bước build; tất cả là HTML/CSS tĩnh.

Ví dụ với bài mới nhất: mở `ex18/index.html` để xem trang bài viết "Bông điên điển" kèm hộp "Hương vị miền Nam" chia 2 cột.

## Công nghệ sử dụng

- **HTML5** ngữ nghĩa: `article`, `header`, `nav`, `main`, `section`, `h1`, `h2`, `ul`, `li`.
- **CSS3**: biến `:root`, CSS Grid, Flexbox, `float` định vị ảnh, media query cho responsive,
  `scroll-behavior: smooth` cho liên kết neo.
- **JavaScript (ES6+):** `Date`, `Intl.DateTimeFormat('vi-VN')`, xử lý sự kiện `submit` và `event.preventDefault()` ở bài `ex12`.
- **Bootstrap 5.3.3** (CDN) ở bài `ex25`.

## Ảnh chụp giao diện

![Giao diện bài ex18](docs/ex18-screenshot.png)

Các ảnh chụp trước đó: `docs/ex08-screenshot.png`, `docs/ex07-screenshot.png`.

## Ghi chú

- Toàn bộ ảnh trong `images/` của các bài được tạo minh họa cho bài tập, không dùng cho mục đích thương mại.
- Không lưu khóa API, mật khẩu hay thông tin bí mật trong repository.
