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
| `ex25` | Trang du lịch CSE.TLU Travel (Bootstrap 5) |

Bài mới nhất là `ex08`: cổng thông tin gồm menu dọc 5 chuyên mục bên trái
(Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc) và 4 nhóm nội dung với
7 bài viết tóm tắt (tiêu đề xanh, ảnh minh họa 140px bên phải), có liên kết
"Về đầu trang" ở cuối mỗi chuyên mục và responsive cho màn hình nhỏ (≤ 600px).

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
├── ex25/                  # Trang du lịch dùng Bootstrap 5
├── docs/
│   ├── ex07-screenshot.png
│   └── ex08-screenshot.png
└── README.md
```

## Cách chạy dự án

1. Mở trực tiếp `exNN/index.html` bằng trình duyệt (nhấp đúp hoặc chuột phải → **Open with Chrome**).
2. Hoặc mở thư mục dự án bằng VS Code, chuột phải vào `exNN/index.html` → **Open with Live Server**.
3. Không cần cài dependency, không cần bước build; tất cả là HTML/CSS tĩnh.

Ví dụ với bài mới nhất: mở `ex08/index.html`, dùng thanh **CHUYÊN MỤC** bên trái để
nhảy nhanh tới từng chuyên mục, bấm **Về đầu trang** để quay lại đầu trang.

## Công nghệ sử dụng

- **HTML5** ngữ nghĩa: `article`, `header`, `nav`, `main`, `section`, `h1`, `h2`, `ul`, `li`.
- **CSS3**: biến `:root`, CSS Grid, Flexbox, `float` định vị ảnh, media query cho responsive,
  `scroll-behavior: smooth` cho liên kết neo.
- **Bootstrap 5.3.3** (CDN) ở bài `ex25`.

## Ảnh chụp giao diện

![Giao diện bài ex08](docs/ex08-screenshot.png)

Ảnh cũ của bài ex07: `docs/ex07-screenshot.png`.

## Ghi chú

- Toàn bộ ảnh trong `images/` của các bài được tạo minh họa cho bài tập, không dùng cho mục đích thương mại.
- Không lưu khóa API, mật khẩu hay thông tin bí mật trong repository.
