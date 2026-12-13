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
| `ex25` | Trang du lịch CSE.TLU Travel (Bootstrap 5) |

Bài mới nhất là `ex07`: trang tĩnh dùng HTML5 + CSS Grid, bố cục 2 cột `1fr 1px 1fr`,
có vạch phân cách dọc ở giữa và responsive cho màn hình nhỏ (≤ 600px).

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
├── ex25/                  # Trang du lịch dùng Bootstrap 5
├── docs/
│   └── ex07-screenshot.png
└── README.md
```

## Cách chạy dự án

1. Mở trực tiếp `ex07/index.html` bằng trình duyệt (nhấp đúp hoặc chuột phải → **Open with Chrome**).
2. Hoặc mở thư mục dự án bằng VS Code, chuột phải vào `ex07/index.html` → **Open with Live Server**.
3. Không cần cài dependency, không cần bước build; tất cả là HTML/CSS tĩnh.

## Công nghệ sử dụng

- **HTML5** ngữ nghĩa: `article`, `header`, `section`, `h1`, `h2`, `ul`, `li`.
- **CSS3**: biến `:root`, CSS Grid, `float` định vị ảnh, media query cho responsive.
- **Bootstrap 5.3.3** (CDN) ở bài `ex25`.

## Ảnh chụp giao diện

![Giao diện bài ex07](docs/ex07-screenshot.png)

## Ghi chú

- Ảnh sản phẩm Double Rich trong `ex07/images/` được tạo minh họa cho bài tập, không dùng cho mục đích thương mại.
- Không lưu khóa API, mật khẩu hay thông tin bí mật trong repository.
