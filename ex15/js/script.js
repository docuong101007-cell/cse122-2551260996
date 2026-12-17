const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const banPhimEl = document.getElementById("ban-phim");

let bieuThuc = "";
let vuaTinhXong = false;

const TOAN_TU = new Set(["+", "-", "*", "/"]);

function dinhDangHienThi(expr) {
  return expr
    .replace(/\*/g, " × ")
    .replace(/\//g, " ÷ ")
    .replace(/\+/g, " + ")
    .replace(/-/g, " − ")
    .replace(/%/g, "%")
    .replace(/\s+/g, " ")
    .trim();
}

function dinhDangSo(giaTri) {
  if (!Number.isFinite(giaTri)) {
    throw new Error("Không hợp lệ");
  }
  const lamTron = Number(giaTri.toPrecision(12));
  return Object.is(lamTron, -0) ? "0" : String(lamTron);
}

// Bộ tách token an toàn (không dùng eval)
function tachToken(expr) {
  const tokens = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if (ch === " ") {
      i += 1;
      continue;
    }

    if ((ch >= "0" && ch <= "9") || ch === ".") {
      let soStr = "";
      let coDauCham = false;
      while (i < expr.length && ((expr[i] >= "0" && expr[i] <= "9") || expr[i] === ".")) {
        if (expr[i] === ".") {
          if (coDauCham) throw new Error("Số thập phân không hợp lệ");
          coDauCham = true;
        }
        soStr += expr[i];
        i += 1;
      }
      if (soStr === ".") throw new Error("Số không hợp lệ");
      tokens.push({ type: "number", value: parseFloat(soStr) });
      continue;
    }

    if ("+-*/%()".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      i += 1;
      continue;
    }

    throw new Error("Ký tự không hợp lệ");
  }

  // Hỗ trợ nhân ngầm định: 2(3+4), (2+3)(4+5), (2+3)4, 50%(10)
  const ketQuaTokens = [];
  for (let idx = 0; idx < tokens.length; idx += 1) {
    const cur = tokens[idx];
    const prev = ketQuaTokens[ketQuaTokens.length - 1];
    if (prev) {
      const prevKetThucGiaTri =
        prev.type === "number" ||
        (prev.type === "op" && prev.value === ")");
      const curBatDauNgoac = cur.type === "op" && cur.value === "(";
      const prevDongNgoac = prev.type === "op" && prev.value === ")";
      const curLaSo = cur.type === "number";

      if ((prevKetThucGiaTri && curBatDauNgoac) || (prevDongNgoac && curLaSo)) {
        ketQuaTokens.push({ type: "op", value: "*" });
      }
    }
    ketQuaTokens.push(cur);
  }

  return ketQuaTokens;
}

// Bộ phân tích cú pháp đệ quy (Recursive Descent Parser) tính biểu thức an toàn
function tinhBieuThucAnToan(expr) {
  const tokens = tachToken(expr);
  if (tokens.length === 0) return 0;

  let pos = 0;

  function peek() {
    return tokens[pos] || null;
  }

  function consume() {
    const tok = tokens[pos];
    pos += 1;
    return tok;
  }

  // expression := term (('+' | '-') term)*
  function parseExpression() {
    let left = parseTerm();
    while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }

  // term := unary (('*' | '/' | '%' binary) unary)*
  function parseTerm() {
    let left = parseUnary();
    while (peek() && peek().type === "op") {
      const opVal = peek().value;
      if (opVal === "*" || opVal === "/") {
        consume();
        const right = parseUnary();
        if (opVal === "/") {
          if (right === 0) throw new Error("Không thể chia cho 0");
          left /= right;
        } else {
          left *= right;
        }
      } else if (opVal === "%") {
        // Nếu sau '%' là số hoặc ngoặc mở thì tính chia lấy dư; ngược lại là phần trăm (/ 100)
        const nextTok = tokens[pos + 1];
        const laToanTuHaiNgoi =
          nextTok &&
          (nextTok.type === "number" ||
            (nextTok.type === "op" && nextTok.value === "("));

        consume();
        if (laToanTuHaiNgoi) {
          const right = parseUnary();
          if (right === 0) throw new Error("Không thể chia cho 0");
          left %= right;
        } else {
          left /= 100;
        }
      } else {
        break;
      }
    }
    return left;
  }

  // unary := ('+' | '-') unary | postfix
  function parseUnary() {
    if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
      const op = consume().value;
      const val = parseUnary();
      return op === "-" ? -val : val;
    }
    return parsePrimary();
  }

  // primary := number | '(' expression ')'
  function parsePrimary() {
    const tok = peek();
    if (!tok) throw new Error("Biểu thức chưa hoàn chỉnh");

    if (tok.type === "number") {
      consume();
      return tok.value;
    }

    if (tok.type === "op" && tok.value === "(") {
      consume();
      const val = parseExpression();
      const dong = peek();
      if (!dong || dong.type !== "op" || dong.value !== ")") {
        throw new Error("Thiếu dấu đóng ngoặc");
      }
      consume();
      return val;
    }

    throw new Error("Cú pháp không hợp lệ");
  }

  const ketQua = parseExpression();
  if (pos < tokens.length) {
    throw new Error("Biểu thức không hợp lệ");
  }
  return ketQua;
}

function capNhatManHinh(hienThiLoi = false) {
  ketQuaEl.classList.remove("loi");
  phepTinhEl.textContent = dinhDangHienThi(bieuThuc);

  if (hienThiLoi) {
    ketQuaEl.textContent = "Lỗi";
    ketQuaEl.classList.add("loi");
    return;
  }

  if (!bieuThuc) {
    ketQuaEl.textContent = "0";
    return;
  }

  // Xem trước kết quả nếu biểu thức hiện tại hợp lệ
  try {
    const giaTri = tinhBieuThucAnToan(bieuThuc);
    ketQuaEl.textContent = dinhDangSo(giaTri);
  } catch {
    // Giữ nguyên dòng kết quả trong khi người dùng đang gõ dở phép tính
  }
}

function chenGiaTri(giaTri) {
  if (vuaTinhXong) {
    if (TOAN_TU.has(giaTri) || giaTri === "%") {
      vuaTinhXong = false;
    } else {
      bieuThuc = "";
      vuaTinhXong = false;
    }
  }

  const kyTuCuoi = bieuThuc.slice(-1);

  // Ngăn nhập 2 toán tử nhị phân liên tiếp (trừ dấu '-' âm sau '(' hoặc toán tử)
  if (TOAN_TU.has(giaTri)) {
    if (bieuThuc === "" && giaTri !== "-") return;
    if (TOAN_TU.has(kyTuCuoi)) {
      if (giaTri === "-" && (kyTuCuoi === "*" || kyTuCuoi === "/")) {
        bieuThuc += giaTri;
      } else {
        bieuThuc = bieuThuc.slice(0, -1) + giaTri;
      }
      capNhatManHinh();
      return;
    }
  }

  // Ngăn nhiều dấu chấm trong cùng một số
  if (giaTri === ".") {
    const phanSoCuoi = bieuThuc.split(/[+\-*/%()]/).pop() || "";
    if (phanSoCuoi.includes(".")) return;
    if (phanSoCuoi === "") {
      bieuThuc += "0.";
      capNhatManHinh();
      return;
    }
  }

  if (giaTri === "%") {
    if (bieuThuc === "" || TOAN_TU.has(kyTuCuoi) || kyTuCuoi === "(") return;
  }

  bieuThuc += giaTri;
  capNhatManHinh();
}

function chenNgoacThongMinh() {
  if (vuaTinhXong) {
    bieuThuc = "";
    vuaTinhXong = false;
  }

  let soNgoacMo = 0;
  for (const ch of bieuThuc) {
    if (ch === "(") soNgoacMo += 1;
    if (ch === ")") soNgoacMo -= 1;
  }

  const kyTuCuoi = bieuThuc.slice(-1);
  const coTheDong =
    soNgoacMo > 0 &&
    kyTuCuoi !== "" &&
    !TOAN_TU.has(kyTuCuoi) &&
    kyTuCuoi !== "(";

  bieuThuc += coTheDong ? ")" : "(";
  capNhatManHinh();
}

function xoaSach() {
  bieuThuc = "";
  vuaTinhXong = false;
  capNhatManHinh();
}

function xoaMotKyTu() {
  if (vuaTinhXong) {
    xoaSach();
    return;
  }
  bieuThuc = bieuThuc.slice(0, -1);
  capNhatManHinh();
}

function tinhKetQua() {
  if (!bieuThuc) return;

  // Tự động đóng ngoặc còn thiếu nếu cần
  let bieuThucCanTinh = bieuThuc;
  let soNgoacMo = 0;
  for (const ch of bieuThucCanTinh) {
    if (ch === "(") soNgoacMo += 1;
    if (ch === ")") soNgoacMo -= 1;
  }
  if (soNgoacMo > 0) {
    bieuThucCanTinh += ")".repeat(soNgoacMo);
  }

  try {
    const giaTri = tinhBieuThucAnToan(bieuThucCanTinh);
    const ketQuaStr = dinhDangSo(giaTri);
    phepTinhEl.textContent = dinhDangHienThi(bieuThucCanTinh);
    ketQuaEl.classList.remove("loi");
    ketQuaEl.textContent = ketQuaStr;
    bieuThuc = ketQuaStr;
    vuaTinhXong = true;
  } catch {
    capNhatManHinh(true);
    bieuThuc = "";
    vuaTinhXong = false;
  }
}

// Lắng nghe sự kiện bấm chuột trên bàn phím máy tính
banPhimEl.addEventListener("click", (event) => {
  const nut = event.target.closest("button");
  if (!nut) return;

  const action = nut.dataset.action;
  const value = nut.dataset.value;

  if (action === "clear") {
    xoaSach();
  } else if (action === "paren") {
    chenNgoacThongMinh();
  } else if (action === "equals") {
    tinhKetQua();
  } else if (value !== undefined) {
    chenGiaTri(value);
  }
});

// Hỗ trợ gõ trực tiếp từ bàn phím vật lý
document.addEventListener("keydown", (event) => {
  const key = event.key;

  if ((key >= "0" && key <= "9") || key === "." || key === "%" || TOAN_TU.has(key)) {
    event.preventDefault();
    chenGiaTri(key);
  } else if (key === "(" || key === ")") {
    event.preventDefault();
    if (vuaTinhXong) {
      bieuThuc = "";
      vuaTinhXong = false;
    }
    bieuThuc += key;
    capNhatManHinh();
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    tinhKetQua();
  } else if (key === "Escape" || key === "c" || key === "C") {
    event.preventDefault();
    xoaSach();
  } else if (key === "Backspace") {
    event.preventDefault();
    xoaMotKyTu();
  }
});
