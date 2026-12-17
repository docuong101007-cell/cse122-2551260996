/**
 * Trả về câu chào theo giờ hiện tại của máy tính.
 * - Trước 12h: Chào buổi sáng!
 * - Từ 12h đến 17h: Chào buổi chiều!
 * - Từ 18h trở đi: Chào buổi tối!
 */
function getGreetingByHour(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

/**
 * Kiểm tra và tạo đối tượng Date hợp lệ (tránh tự động tràn ngày như 30/02).
 */
function createValidDate(day, month, year) {
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
    return null;
  }
  if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const date = new Date(year, month - 1, day);
  date.setFullYear(year);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

/**
 * Cập nhật giao diện tờ lịch bloc từ ngày, tháng, năm hợp lệ.
 */
function renderCalendar(day, month, year) {
  const date = createValidDate(day, month, year);
  const errorEl = document.getElementById("thong-bao-loi");

  if (!date) {
    errorEl.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.";
    errorEl.hidden = false;
    return false;
  }

  errorEl.textContent = "";
  errorEl.hidden = true;

  const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });
  const weekdayText = weekdayFormatter.format(date);

  document.getElementById("hien-nam").textContent = String(year);
  document.getElementById("hien-thang").textContent = `Tháng ${month}`;
  document.getElementById("hien-ngay").textContent = String(day);
  document.getElementById("hien-thu").textContent = weekdayText;

  return true;
}

function initCalendarApp() {
  const greetingEl = document.getElementById("loi-chao");
  const form = document.getElementById("form-lich");
  const dayInput = document.getElementById("ngay");
  const monthInput = document.getElementById("thang");
  const yearInput = document.getElementById("nam");

  // Hiển thị lời chào theo giờ thực tế của máy tính
  greetingEl.textContent = getGreetingByHour(new Date().getHours());

  // Đồng bộ tờ lịch ban đầu theo giá trị mặc định trong form
  renderCalendar(
    Number.parseInt(dayInput.value, 10),
    Number.parseInt(monthInput.value, 10),
    Number.parseInt(yearInput.value, 10)
  );

  // Xử lý sự kiện submit form mà không tải lại trang
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const day = Number.parseInt(dayInput.value, 10);
    const month = Number.parseInt(monthInput.value, 10);
    const year = Number.parseInt(yearInput.value, 10);

    renderCalendar(day, month, year);
  });
}

document.addEventListener("DOMContentLoaded", initCalendarApp);
