// Hướng dẫn mẹo bấm máy Casio fx-880BTG (ClassWiz II) cho thi cuối kỳ MI2010 Phương pháp tính
// Toàn bộ tên phím & menu đã đối chiếu chính xác với fx-880BTG (KHÔNG nhầm phím fx-580VN X).
window.PPT_CASIO_880 = [
  {
    id: 'c880-setup',
    topic: 'setup',
    badge: 'Bắt buộc • 20 giây đầu',
    title: 'Cài đặt máy & 4 khác biệt lớn so với fx-580VN X',
    summary: 'Thiết lập 1 lần trước khi làm bài để máy hiển thị sẵn 7 chữ số thập phân, tính đúng Radian và không bị kẹt phím.',
    lcdPreview: 'Angle Unit: Radian\nNumber Format: Fix 7\nInput/Output: MathI/DecimalO\nAuto Calc (Spreadsheet): On',
    steps: [
      { title: 'Chuyển góc sang Radian', detail: 'Bấm <kbd class="ckey">SETTINGS</kbd> → <strong>Calc Settings</strong> → <strong>Angle Unit</strong> → chọn <strong>Radian</strong> (<kbd class="ckey">OK</kbd>). Bắt buộc cho mọi câu có <code>cos, sin, tan</code> (2024.2 C1, 2024.1 C4, 2023.1 C4, 2022.2 C4).' },
      { title: 'Hiện thẳng số thập phân & Fix 7', detail: 'Trong <strong>Calc Settings</strong>: <strong>Input/Output</strong> → chọn <strong>MathI/DecimalO</strong> (khỏi bấm đổi phân số từng lần). Vào <strong>Number Format</strong> → <strong>Fix</strong> → <strong>7</strong> để chép đúng yêu cầu đề thi.' },
      { title: 'Lưu ý nhỏ khi gặp sai số quá nhỏ (10⁻⁸, 10⁻⁹)', detail: 'Khi để <code>Fix 7</code>, số <code>0.00000004</code> hiện thành <code>0.0000000</code>! Muốn đọc đúng mũ <code>×10⁻ⁿ</code>, tạm chuyển sang <strong>Norm 2</strong> (hoặc <strong>Sci 5</strong>). Máy vẫn lưu ngầm 15 chữ số nên không mất độ chính xác.' },
      { title: 'Bật Auto Calc cho Spreadsheet', detail: '<kbd class="ckey">HOME</kbd> → <strong>Spreadsheet</strong> → <kbd class="ckey">TOOLS</kbd> → <strong>Spreadsheet Settings</strong> → <strong>Auto Calc</strong> → <strong>On</strong>.' }
    ],
    exampleTitle: 'Bảng đổi phím nhanh từ fx-580VN X → fx-880BTG',
    tableHtml: `<div class="table-scroll" tabindex="0" role="region" aria-label="Bảng chuyển phím fx-580 sang fx-880BTG">
      <table class="ppt-table full-width">
        <thead><tr><th class="left">Thao tác</th><th class="left">Trên fx-580VN X (cũ)</th><th class="left">Trên fx-880BTG (mới)</th></tr></thead>
        <tbody>
          <tr><td class="left">Đổi chế độ (App)</td><td class="left"><code>MODE</code></td><td class="left"><kbd class="ckey">HOME</kbd> → chọn app → <kbd class="ckey">OK</kbd></td></tr>
          <tr><td class="left">Gán biến nhớ (A..F, x, y, z)</td><td class="left"><code>STO</code> + biến</td><td class="left"><kbd class="ckey">VARIABLE</kbd> → chọn biến → <strong>Store</strong></td></tr>
          <tr><td class="left">Lưu hàm f(x), g(x)</td><td class="left">Không có sẵn</td><td class="left"><kbd class="ckey">FUNCTION</kbd> → <strong>Define f(x) / g(x)</strong></td></tr>
          <tr><td class="left">Giải PT (SOLVE)</td><td class="left"><code>SHIFT</code> + <code>CALC</code></td><td class="left"><kbd class="ckey">HOME</kbd> → <strong>Equation</strong> → <strong>Solver</strong></td></tr>
          <tr><td class="left">Đạo hàm, Tích phân, Tổng ∑</td><td class="left">Phím ngoài / <code>SHIFT</code></td><td class="left"><kbd class="ckey">CATALOG</kbd> → <strong>Func Analysis</strong></td></tr>
          <tr><td class="left">Menu Matrix / Vector / Stats</td><td class="left"><code>OPTN</code></td><td class="left"><kbd class="ckey">TOOLS</kbd> hoặc <kbd class="ckey">CATALOG</kbd> trong app</td></tr>
          <tr><td class="left">Đổi phân số ⇔ thập phân</td><td class="left"><code>S⇔D</code></td><td class="left"><kbd class="ckey">FORMAT</kbd> → <strong>Decimal</strong></td></tr>
          <tr><td class="left">Lặp nhiều lệnh bằng <code>:</code></td><td class="left"><code>ALPHA</code> + <code>:</code></td><td class="left"><strong>Không còn!</strong> Dùng <strong>Spreadsheet</strong> / <strong>Matrix</strong> / <strong>Ans</strong></td></tr>
        </tbody>
      </table>
    </div>`,
    trap: 'fx-880BTG không còn phím CALC hay dấu hai chấm ":" nối lệnh ở Calculate — bù lại máy có <strong>Spreadsheet (5 cột A–E × 45 hàng)</strong> và <strong>Ma trận 4×4</strong> mạnh hơn hẳn fx-580!'
  },

  {
    id: 'c880-nonlinear',
    topic: 'nonlinear',
    badge: 'Ăn điểm nhanh',
    title: 'Tiếp tuyến (Newton), Dây cung, Chia đôi & Lặp đơn',
    summary: 'Dùng cặp f(x)/g(x) + Ans cho tốc độ bấm nhanh nhất, hoặc dùng Spreadsheet để hiện đồng thời cả cột xₖ lẫn Δxₖ.',
    lcdPreview: 'f(x) = 2x^2 - 3ln(x) - 4\ng(x) = 4x - 3/x\nCalculate: 2 [EXE]\nAns - f(Ans)/g(Ans) [EXE] -> 1.7045295\n                    [EXE] -> 1.6628193',
    steps: [
      { title: 'Cách 1 — Siêu tốc bằng f(x), g(x) + Ans (Tiếp tuyến / Lặp đơn)', detail: '1. Bấm <kbd class="ckey">FUNCTION</kbd> → <strong>Define f(x)</strong> → nhập hàm <code>f(x)</code> → <kbd class="ckey">EXE</kbd>.<br>2. Bấm <kbd class="ckey">FUNCTION</kbd> → <strong>Define g(x)</strong> → nhập đạo hàm <code>f′(x)</code> → <kbd class="ckey">EXE</kbd>.<br>3. Về <kbd class="ckey">HOME</kbd> → <strong>Calculate</strong>, gõ giá trị đầu <code>x₀</code> (VD <code>2</code>) → <kbd class="ckey">EXE</kbd> (để <code>Ans = x₀</code>).<br>4. Gõ <code>Ans − f(Ans) / g(Ans)</code> (chèn <code>f</code>, <code>g</code> bằng <kbd class="ckey">FUNCTION</kbd>) → mỗi lần bấm <kbd class="ckey">EXE</kbd> là ra ngay <code>x₁, x₂, x₃, …</code>!<br><em>Mẹo: Với Lặp đơn <code>x = φ(x)</code>, chỉ cần <code>Define f(x) = φ(x)</code> rồi lặp <code>f(Ans)</code>!</em>' },
      { title: 'Cách 2 — Hiện sẵn cả bảng (xₖ, Δxₖ) bằng Spreadsheet', detail: 'Vào <kbd class="ckey">HOME</kbd> → <strong>Spreadsheet</strong> (đã Define <code>f(x), g(x)</code> ở trên):<br>• Ô <code>A1</code>: nhập <code>2</code> (<code>x₀</code>).<br>• Con trỏ ở <code>A2</code> → <kbd class="ckey">TOOLS</kbd> → <strong>Fill Formula</strong> → Form: <code>=A1−f(A1)/g(A1)</code>, Range: <code>A2:A6</code> → <kbd class="ckey">EXE</kbd>.<br>• Con trỏ ở <code>B2</code> → <strong>Fill Formula</strong> → Form: <code>=(2/3)(A2−A1)²</code>, Range: <code>B2:B6</code> → <kbd class="ckey">EXE</kbd>.<br>⇒ Cột A là <code>x₁..x₅</code>, cột B là <code>Δx₁..Δx₅</code> chép thẳng vào giấy thi!' },
      { title: 'Dây cung (chốt cố định d) bằng Spreadsheet', detail: 'Lưu giá trị <code>f(d)</code> vào biến <code>D</code> (hoặc gõ thẳng số). Trong Spreadsheet: <code>A1 = x₀</code>; ô <code>A2</code> điền công thức <code>=A1−f(A1)*(A1−d)/(f(A1)−D)</code> (thay <code>d</code> bằng số, VD <code>1.2</code>); ô <code>B2</code> điền <code>=K*abs(A2−A1)</code> với <code>K = (M₁−m₁)/m₁</code>.' },
      { title: 'Kiểm chứng nghiệm thật trong 3 giây (Solver)', detail: '<kbd class="ckey">HOME</kbd> → <strong>Equation</strong> → <strong>Solver</strong> → nhập <code>2x²−3ln(x)−4 = 0</code> (dấu <code>=</code> ở <kbd class="ckey">SHIFT</kbd> + dấu mở ngoặc / nút <code>=</code>) → <kbd class="ckey">EXE</kbd> → chọn <code>x</code> → nhập <strong>Initial?</strong> = giữa khoảng <code>1.75</code> → <strong>Execute</strong> → biết ngay nghiệm chuẩn <code>1.6619127</code> để đối chiếu!' }
    ],
    exampleTitle: 'Thử ngay với CK 2025.2 Đề 1 Câu 1 (2x² − 3ln x − 4 = 0)',
    exampleHtml: `<div class="step-calc"><code>A1 = 2</code> → <code>A2 = 1.7045295</code>, <code>B2 = 0.0582019</code><br>→ <code>A3 = 1.6628193</code>, <code>B3 = 0.0011598</code> &nbsp; <em>(Solver báo nghiệm thực ≈ 1.6619127)</em></div>`,
    trap: 'Trong Spreadsheet có thể dùng hàm <code>f(A1)</code> hoặc <code>g(A1)</code> nhưng hãy <strong>bấm <code>Define f(x)</code> trước</strong> và nhớ nhập <code>abs(...)</code> từ <kbd class="ckey">CATALOG</kbd> → <strong>Numeric Calc</strong> → <strong>Abs</strong> khi tính sai số dây cung!'
  },

  {
    id: 'c880-jacobi',
    topic: 'linear',
    badge: 'Vũ khí tối thượng',
    title: 'Jacobi 3×3, 4×4 & Lặp đơn x = Bx + d bằng Matrix',
    summary: 'fx-880BTG hỗ trợ ma trận đến 4×4 — bấm trọn bộ Câu 2 (2025.2) và Câu 5 (2023.1) chỉ trong 30 giây, không bao giờ cộng nhầm dấu!',
    lcdPreview: 'MatA (4x4) = B = I - TA\nMatB (4x1) = d = Tb\nMatC (4x1) = x^(0)\nMatA * MatC + MatB  [EXE] -> x^(1)\nMatAns - MatC       [EXE] -> hiệu x1-x0\nMatA * MatAns + MatB [EXE] -> x^(2)',
    steps: [
      { title: 'Bước 1 — Nhập ma trận B, d, x⁽⁰⁾ vào Matrix', detail: 'Vào <kbd class="ckey">HOME</kbd> → <strong>Matrix</strong> → <kbd class="ckey">TOOLS</kbd> → chọn:<br>• <strong>MatA</strong> (kích thước <code>4×4</code> hoặc <code>3×3</code>): nhập <code>B = I − TA</code> (đường chéo chính toàn <code>0</code>, ô ngoài nhập <code>−aᵢⱼ/aᵢᵢ</code> — gõ thẳng phân số như <code>1/10</code>, máy tự chia!).<br>• <strong>MatB</strong> (kích thước <code>4×1</code>): nhập <code>d = Tb</code> (VD: <code>1/10, 4/20, 6/20, 4/10</code>).<br>• <strong>MatC</strong> (kích thước <code>4×1</code>): nhập <code>x⁽⁰⁾</code> (VD: <code>0.1, 0.2, 0.3, 0.4</code>).' },
      { title: 'Bước 2 — Tính x⁽¹⁾ và hiệu ‖x⁽¹⁾ − x⁽⁰⁾‖∞', detail: 'Bấm <kbd class="ckey">AC</kbd> để ra màn hình tính ma trận. Chèn tên ma trận qua <kbd class="ckey">CATALOG</kbd> → <strong>Matrix</strong> (hoặc phím tắt ma trận):<br>1. Nhập <code>MatA × MatC + MatB</code> → <kbd class="ckey">EXE</kbd> ⇒ ra ngay <strong><code>x⁽¹⁾</code></strong> (được lưu vào <code>MatAns</code>).<br>2. Nhập <code>MatAns − MatC</code> → <kbd class="ckey">EXE</kbd> ⇒ đọc max trị tuyệt đối chính là <code>‖x⁽¹⁾ − x⁽⁰⁾‖∞</code>!' },
      { title: 'Bước 3 — Lặp cực nhanh x⁽²⁾, x⁽³⁾, x⁽⁴⁾, x⁽⁵⁾', detail: 'Lưu <code>x⁽¹⁾</code> vào <code>MatD</code> (tùy chọn) để lát trừ xem hiệu. Hoặc cứ gõ:<br>• <code>MatA × MatC + MatB</code> → <kbd class="ckey">EXE</kbd> ra <code>x⁽¹⁾</code>.<br>• Muốn ra <code>x⁽²⁾</code>: bấm mũi tên lên, sửa <code>MatC</code> thành <code>MatAns</code> → <code>MatA × MatAns + MatB</code> → từ giờ <strong>mỗi lần bấm <kbd class="ckey">EXE</kbd> là tăng 1 bước lặp!</strong><br><em>Mẹo: Ghi lại hiệu <code>MatAns − x_cũ</code> ở bước cuối bằng cách lưu tạm <code>MatAns → MatD</code> trước khi bấm <code>EXE</code> lần nữa!</em>' },
      { title: 'Bước 4 — Tính số bước n tiên nghiệm & Kiểm chứng nghiệm đúng', detail: '• Tiên nghiệm: gõ <code>ln(ε*(1−q)/(λ*diff)) / ln(q)</code> rồi <strong>làm tròn LÊN</strong> (VD: <code>11.1658 → n = 12</code>).<br>• Kiểm chứng đáp số đúng: <kbd class="ckey">HOME</kbd> → <strong>Equation</strong> → <strong>Simul Equation</strong> → <strong>4 Unknowns</strong> → nhập thẳng <code>A</code> và <code>b</code>!' }
    ],
    exampleTitle: 'Thử ngay với CK 2025.2 Đề 1 Câu 2 (4×4)',
    exampleHtml: `<div class="step-calc"><code>MatA × MatC + MatB</code> → <strong>[0.02; 0.17; 0.24; 0.28]ᵀ</strong><br><code>MatAns − MatC</code> → <code>[−0.08; −0.03; −0.06; −0.12]ᵀ</code> ⇒ <code>‖x₁−x₀‖∞ = 0.12</code>, <code>Δx₁ = 1.5 × 0.12 = 0.18</code><br><code>MatA × MatAns + MatB</code> → <strong>[0.041; 0.183; 0.2585; 0.296]ᵀ</strong></div>`,
    trap: 'Đừng quên đổi dấu khi nhập <code>MatA = I − TA</code>! Riêng khi kiểm tra chéo trội ở bài số lẻ dài (như <code>2023.1 Câu 5</code>), nhớ chia thẳng <code>2.34 + 2.49 + 1.57</code> trong máy thay vì nhẩm.'
  },

  {
    id: 'c880-interp',
    topic: 'interp',
    badge: 'Xuất hiện 19/19 đề',
    title: 'Bảng sai phân, Kiểm tra Bảng tích S & Đạo hàm P′(t)/h',
    summary: 'Lập bảng sai phân bằng Spreadsheet tránh sai dấu âm 100%, và dùng f(x) vs g(x) kiểm tra chéo Bảng tích S trong 5 giây!',
    lcdPreview: 'Spreadsheet (h = 0.5):\nA1:A7 = 0, 0.811, 1.386, ...\nB2: =A2-A1  (Fill B2:B7 -> SP1)\nC3: =B3-B2  (Fill C3:C7 -> SP2)\nD4: =C4-C3  (Fill D4:D7 -> SP3)\nE5: =D5-D4  (Fill E5:E7 -> SP4)',
    steps: [
      { title: 'Tạo Bảng sai phân trong Spreadsheet (chống nhầm dấu!)', detail: '1. Nhập toàn bộ cột <code>y₀, y₁, …, y₆</code> vào <code>A1:A7</code>.<br>2. Di chuyển tới <code>B2</code> → <kbd class="ckey">TOOLS</kbd> → <strong>Fill Formula</strong> → Form: <code>=A2−A1</code>, Range: <code>B2:B7</code> ⇒ ra trọn cột <strong>SP1</strong>.<br>3. Tương tự: <code>C3</code> điền <code>=B3−B2</code> (<code>C3:C7</code> → <strong>SP2</strong>); <code>D4</code> điền <code>=C4−C3</code> (<code>D4:D7</code> → <strong>SP3</strong>); <code>E5</code> điền <code>=D5−D4</code> (<code>E5:E7</code> → <strong>SP4</strong>).<br><em>Nếu bảng có 6–7 điểm (vượt 5 cột A–E): đọc SP4 ra giấy, rồi chỉ còn 3 số cuối tính tay ra SP5, SP6 là xong trong 5 giây!</em>' },
      { title: 'Mẹo đọc đúng hệ số Newton tiến vs lùi', detail: '• <strong>Newton tiến:</strong> đọc theo đường chéo <code>A1, B2, C3, D4, E5…</code>.<br>• <strong>Newton lùi:</strong> đọc theo hàng cuối <code>A7, B7, C7, D7, E7…</code>.' },
      { title: 'Kiểm chứng Bảng tích S không thể sai!', detail: 'Sau khi nhân tay <code>p(t) = Dᵀ·S·(tᵐ,…,1)ᵀ</code> ra dạng chính tắc:<br>1. Bấm <kbd class="ckey">FUNCTION</kbd> → <strong>Define f(x)</strong>: nhập dạng <strong>tích</strong> (biến <code>x</code> đóng vai <code>t</code>): <code>y₀ + (Δy₀/1!)x + (Δ²y₀/2!)x(x−1) + …</code>.<br>2. <strong>Define g(x)</strong>: nhập dạng <strong>chính tắc</strong> bạn vừa rút gọn.<br>3. Thử tại <code>t*</code> (VD <code>1.6</code>) và thêm 1 điểm lẻ bất kỳ (VD <code>0.37</code>): nếu <code>f(0.37) − g(0.37) = 0</code> → <strong>Bảng tích S đúng 100%!</strong>' },
      { title: 'Tính nhanh đạo hàm y′(x) = P′(t)/h', detail: 'Tại <kbd class="ckey">HOME</kbd> → <strong>Calculate</strong>, bấm <kbd class="ckey">CATALOG</kbd> → <strong>Func Analysis</strong> → <strong>Derivative (d/dx)</strong> → nhập <code>d/dx(f(x), t*) / h</code> → máy trả thẳng đạo hàm chuẩn!' }
    ],
    exampleTitle: 'Kiểm chứng nhanh CK 2025.2 Đề 1 Câu 3',
    exampleHtml: `<div class="step-calc"><code>t = (1.8 − 1) / 0.5 = 1.6</code><br><code>f(1.6) = 1.1753956</code> (dạng tích) &nbsp;==&nbsp; <code>g(1.6) = 1.1753956</code> (dạng chính tắc) → <strong>KHỚP!</strong></div>`,
    trap: 'Với bài <strong>mốc bất kỳ</strong> (<code>2020.1</code>), nhớ dùng tỷ sai phân <code>=(B3−B2)/(x₃−x₁)</code> — dễ gõ nhất là để cột <code>A = xᵢ</code>, <code>B = yᵢ</code>, rồi gõ tay <code>TSP</code> bằng nút phân số!'
  },

  {
    id: 'c880-lsq',
    topic: 'lsq',
    badge: 'Bẫy dấu âm & +c',
    title: 'Bình phương tối thiểu: Lấy thẳng ∑x, ∑x², ∑xy & đối chiếu a, b',
    summary: 'Dùng Statistics 2-Variable lấy toàn bộ các tổng ∑ (khỏi cộng tay 11 số!) và xem luôn đáp số a, b chuẩn để kiểm chứng Cramer.',
    lcdPreview: 'Statistics -> 2-Variable:\nx: 1, 1.1, 1.2, 1.3, 1.4, 1.5\ny: ln(3.7-0.5), ln(4.0-0.5), ...\nTOOLS -> 2-Variable Calc (lấy Σx, Σx², Σy, Σxy)\nTOOLS -> Reg Results (đọc thẳng A, b!)',
    steps: [
      { title: 'Cách 1 — Cho hàm mũ dịch chuyển / y < 0 / phân thức', detail: '1. Vào <kbd class="ckey">HOME</kbd> → <strong>Statistics</strong> → <strong>2-Variable</strong>.<br>2. Cột <code>x</code>: nhập <code>xᵢ</code> (hoặc <code>ln(xᵢ)</code> nếu hàm <code>axᵇ</code>; <code>ln(xᵢ−1)</code> nếu <code>b(x−1)ᵃ</code>).<br>3. Cột <code>y</code>: nhập giá trị ĐÃ TUYẾN TÍNH HÓA — VD: <code>ln(3.7−0.5)</code> cho <code>ae^(bx)+0.5</code>, hoặc <code>ln(−(−1.38)) = ln(1.38)</code> cho bẫy <code>y &lt; 0</code>, hoặc <code>1/3.16</code> cho <code>(ax+b)⁻¹</code>!<br>4. Bấm <kbd class="ckey">AC</kbd> → <kbd class="ckey">TOOLS</kbd> → <strong>Select Reg. Type</strong> → chọn <strong><code>y = a + bx</code></strong>.<br>5. Bấm <kbd class="ckey">TOOLS</kbd> → <strong>2-Variable Calc</strong> để chép trọn bộ <code>n, ∑x, ∑x², ∑y, ∑xy</code> vào giấy thi!' },
      { title: 'Lấy ngay đáp số kiểm chứng Cramer', detail: 'Bấm <kbd class="ckey">TOOLS</kbd> → <strong>Reg Results</strong> để đọc thẳng hệ số góc và tung độ gốc (<strong>lưu ý</strong> trên 880, <code>y = a + bx</code> thì <code>a</code> là hệ số tự do <code>A</code>, <code>b</code> là hệ số của <code>x</code>!). Nếu đề có <code>ae^(bx)</code> gốc không dịch (VD <code>2023.2 Đ2</code>), chọn thẳng Reg Type <strong><code>y = a·e^(bx)</code></strong>!' },
      { title: 'Cách 2 — Đối chiếu bài y = ax² + b/x (11 điểm như 2023.1)', detail: 'Dùng <kbd class="ckey">HOME</kbd> → <strong>Spreadsheet</strong>: nhập <code>xᵢ</code> vào cột <code>A</code>, <code>yᵢ</code> vào cột <code>B</code>. Gõ công thức:<br>• <code>C1 = A1²</code> (Fill <code>C1:C11</code>) &nbsp;• <code>D1 = 1/A1</code> (Fill <code>D1:D11</code>)<br>• Ô <code>E1 = C1*C1</code> → dùng <kbd class="ckey">CATALOG</kbd> → <strong>Spreadsheet</strong> → <strong>Sum(E1:E11)</strong> để lấy <code>∑x⁴</code> nhanh không sai sót! Sau đó bấm <kbd class="ckey">HOME</kbd> → <strong>Equation</strong> → <strong>Simul Equation</strong> → <strong>2 Unknowns</strong> để kiểm chứng Cramer.' }
    ],
    exampleTitle: 'Cực nhanh cho CK 2025.1 Đề 1 Câu 3 (y = ae^(bx) + 0.5)',
    exampleHtml: `<div class="step-calc"><code>2-Variable</code> (nhập <code>yᵢ = ln(y − 0.5)</code>) → <code>Reg Results (y = a + bx)</code>:<br><code>a (= A = ln a₀) = 0.1190382</code> ⇒ <code>e^A = 1.1264129</code>; &nbsp; <code>b = 1.0370958</code>!</div>`,
    trap: 'Nhớ kiểm tra <strong>Frequency = Off</strong> trong Statistics trước khi nhập! Nếu trước đó có bật cột Freq thì máy sẽ hiện thừa 1 cột. Và nhớ khi <code>y &lt; 0</code> phải tự thêm dấu <strong><code>−</code></strong> trước <code>e^A</code>!'
  },

  {
    id: 'c880-integral',
    topic: 'integral',
    badge: '1 dòng ra đáp số',
    title: 'Hình thang & Simpson: Table lấy nút + Tổng ∑ tính thẳng I',
    summary: 'Kết hợp Table (liệt kê y₀..yₙ) và hàm ∑ trong CATALOG để tính đúng 7 chữ số thập phân chỉ trong 1 biểu thức!',
    lcdPreview: 'Simpson (h = 0.25, n = 4, m = 2):\n(0.25/3)*(f(0) + f(1)\n  + 4*∑(f(0+(2x-1)*0.25), 1, 2)\n  + 2*∑(f(0+2x*0.25), 1, 1))',
    steps: [
      { title: 'Bước 1 — Liệt kê nhanh bảng nút y₀..yₙ bằng Table', detail: '1. Bấm <kbd class="ckey">FUNCTION</kbd> → <strong>Define f(x)</strong> nhập hàm dưới dấu tích phân (VD: <code>x²·eˣ</code>).<br>2. Vào <kbd class="ckey">HOME</kbd> → <strong>Table</strong> → <kbd class="ckey">TOOLS</kbd> → <strong>Table Range</strong>: <code>Start = a</code>, <code>End = b</code>, <code>Step = h</code> → <kbd class="ckey">EXE</kbd>.<br>3. Chép sạch toàn bộ cột <code>f(x)</code> ra bảng giấy thi!' },
      { title: 'Bước 2 — Gõ đúng 1 dòng Tổng ∑ trong Calculate', detail: 'Vào <kbd class="ckey">HOME</kbd> → <strong>Calculate</strong>, lấy ký hiệu <code>∑</code> tại <kbd class="ckey">CATALOG</kbd> → <strong>Func Analysis</strong> → <strong>Summation (∑)</strong>:<br>• <strong>Hình thang (n đoạn):</strong> <code>(h/2)·(f(a) + f(b) + 2·∑(f(a + x·h), x=1→n−1))</code><br>• <strong>Simpson (n = 2m đoạn):</strong> <code>(h/3)·(f(a) + f(b) + 4·∑(f(a + (2x−1)·h), x=1→m) + 2·∑(f(a + 2x·h), x=1→m−1))</code>' },
      { title: 'Bước 3 — Đối chiếu với tích phân thực ∫', detail: 'Lấy <kbd class="ckey">CATALOG</kbd> → <strong>Func Analysis</strong> → <strong>Integration (∫)</strong> tính thẳng <code>∫ₐᵇ f(x)dx</code>. Nếu kết quả Hình thang/Simpson của bạn lệch xa quá mức sai số lý thuyết <code>ΔI</code> → biết ngay nhập sai 1 nút hoặc nhầm hệ số 4 và 2!' }
    ],
    exampleTitle: 'Thử ngay với CK 2025.1 Đề 1 Câu 4 (∫₀¹ x²eˣ dx, h = 0.25)',
    exampleHtml: `<div class="step-calc"><code>(0.25/3)·(f(0) + f(1) + 4·∑(f((2x−1)·0.25),1,2) + 2·f(0.5))</code> = <strong>0.7185697</strong><br><em>(Tích phân đúng ∫₀¹ x²eˣ dx = 0.7182818; lệch 0.0002879 ≤ ΔI = 0.0012400!)</em></div>`,
    trap: 'Với bài <strong>tìm n tối thiểu</strong> dùng số liệu rời rạc như <code>n = 15</code> (<code>2022.1 C4</code>) hay <code>n = 19</code> (<code>2018.1 C4</code>), dùng công thức <code>∑</code> cực kỳ lợi hại — KHÔNG cần ngồi liệt kê 19 số rồi cộng tay!'
  },

  {
    id: 'c880-ode',
    topic: 'ode',
    badge: 'Tiết kiệm 10 phút',
    title: 'Cauchy ODE: Euler hiện, Hình thang, Ẩn & RK4 (1D / 2D)',
    summary: 'Dùng Spreadsheet (5 cột A–E) cho ODE bậc 1, và dùng phím VARIABLE để quản lý gọn gàng hệ 2 phương trình (x′, y′).',
    lcdPreview: 'Spreadsheet (RK4 1D: y\'=f(x,y)):\nA1=x0, B1=y0\nC1: =h*f(A1,B1)       [k1]\nD1: =h*f(A1+h/2,B1+C1/2) [k2]\nE1: =h*f(A1+h/2,B1+D1/2) [k3]',
    steps: [
      { title: 'Cách nhanh nhất cho Hệ 2 PT / Bậc 2 (dùng phím VARIABLE)', detail: 'Ví dụ <strong>CK 2025.2 Câu 4</strong> (<code>x′ = t+x+y, y′ = xy+2x+1, h = 0.1</code>):<br>1. Bấm <kbd class="ckey">VARIABLE</kbd>, lưu <code>t₀ = 1 → A</code>, <code>x₀ = 2 → B</code>, <code>y₀ = −2 → C</code>, <code>h = 0.1 → D</code>.<br>2. Ở <strong>Calculate</strong>, tính <code>f₀ = A + B + C</code> → <code>Store E</code>; <code>g₀ = B·C + 2B + 1</code> → <code>Store F</code>.<br>3. Tính dự báo <code>x* = B + D·E</code> → <code>Store x</code>; <code>y* = C + D·F</code> → <code>Store y</code>.<br>4. <strong>Bước hiệu chỉnh (chú ý <code>tₖ₊₁ = A + D</code>!):</strong><br>• <code>B + (D/2)·(E + (A+D) + x + y)</code> → ghi <code>x₁</code><br>• <code>C + (D/2)·(F + x·y + 2x + 1)</code> → ghi <code>y₁</code><br>5. Ghi đè <code>x₁ → B</code>, <code>y₁ → C</code>, <code>A+D → A</code>, rồi bấm <kbd class="ckey">↑</kbd> gọi lại y nguyên các biểu thức ở bước 2–4 để ra bước <code>k = 1</code>!' },
      { title: 'Cách nhanh cho RK4 hệ 2 PT (CK 2025.1 C5, 2024.2 C5)', detail: 'Lưu <code>x → A, y → B, z → C, h → D</code>. Vì <code>kᵢ = h·z</code> rất ngắn, bạn chỉ cần ghi song song 4 cặp <code>(k₁, l₁) → (k₄, l₄)</code> ra nháp:<br>• <code>k₁ = D·C</code>; <code>l₁ = D·g(A, B, C)</code><br>• Lưu tạm <code>A + D/2</code> (tâm giữa) rồi thay <code>z = C + l₁/2</code> tính <code>k₂, l₂</code>; tương tự <code>k₃, l₃</code>; cuối cùng thay <code>x = A + D, z = C + l₃</code> tính <code>k₄, l₄</code>.<br>• Tính tổng <code>B + (k₁ + 2k₂ + 2k₃ + k₄)/6</code> → lưu vào <code>B</code>; tương tự cho <code>C</code>!' },
      { title: 'Euler hiện & RK4 bậc 1 bằng Spreadsheet (VD 2021.2 C5)', detail: '<strong>Euler hiện 1D:</strong> <code>A1 = x₀</code>, <code>B1 = y₀</code> → <code>A2 = A1 + h</code>, <code>B2 = B1 + h*f(A1,B1)</code> → <strong>Fill Formula</strong> xuống bao nhiêu bước tùy thích!<br><strong>RK4 1D:</strong> Dùng cả 5 cột <code>A=x, B=y, C=k₁, D=k₂, E=k₃</code>; rồi tính riêng <code>k₄ = h*f(A1+h, B1+E1)</code> ở ô tiếp theo.' }
    ],
    exampleTitle: 'Gợi ý phân bổ biến trên phím VARIABLE (dễ nhớ, không lẫn)',
    exampleHtml: `<div class="step-calc"><code>A = x (hoặc t)</code> &nbsp;|&nbsp; <code>B = y (hoặc x)</code> &nbsp;|&nbsp; <code>C = z = y' (hoặc y)</code> &nbsp;|&nbsp; <code>D = h</code><br><code>E = fₖ (hoặc k₁)</code> &nbsp;|&nbsp; <code>F = gₖ (hoặc l₁)</code> &nbsp;|&nbsp; <code>x, y = dự báo x*, y*</code></div>`,
    trap: 'Nhớ <strong>cập nhật <code>A + D</code> (tức <code>tₖ₊₁</code>)</strong> khi tính <code>f(tₖ₊₁, x*, y*)</code> trong Euler cải tiến! Rất nhiều bạn quên giữ nguyên <code>A</code> cũ dẫn đến sai cả <code>x₁</code> lẫn <code>x₂</code>.'
  }
];
