// Sổ tay Lý thuyết hiểu bản chất — Phần 1 (Chương 1: Sai số & Chuẩn, Chương 2: PT phi tuyến)
// Chiều sâu ngang ET2100 DSA Studio: bản chất, chứng minh/suy ra công thức, ví dụ chạy tay, bảng so sánh, bẫy đề thật HUST & SVG trực quan.
window.PPT_THEORY_DEEP = window.PPT_THEORY_DEEP || {};

// ---------- SVG CHƯƠNG 1: SAI SỐ & CHUẨN ----------
const SVG_ABS_REL_ERR = `
<div class="svg-box">
<svg viewBox="0 0 680 198" width="680" height="198" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Minh họa khoảng bất định sai số tuyệt đối và so sánh sai số tương đối">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Ý nghĩa hình học của a = a₀ ± Δa và vì sao Δa nhỏ chưa chắc chính xác!</text>

  <!-- Number line -->
  <line x1="50" y1="68" x2="630" y2="68" stroke="#64748b" stroke-width="1.6"/>
  <polygon points="635,68 627,64 627,72" fill="#64748b"/>
  <!-- Uncertainty band -->
  <rect x="210" y="54" width="260" height="28" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <line x1="340" y1="45" x2="340" y2="90" stroke="#1d4ed8" stroke-width="2.2"/>
  <circle cx="388" cy="68" r="5" fill="#047857"/>
  <text x="210" y="102" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">a − Δa</text>
  <text x="340" y="104" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">a (số gần đúng)</text>
  <text x="470" y="102" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">a + Δa</text>
  <text x="388" y="42" font-size="10.5" font-weight="700" fill="#047857" text-anchor="middle">a* (giá trị thật nằm trong đây)</text>
  <line x1="210" y1="48" x2="338" y2="48" stroke="#b45309" stroke-width="1.5"/>
  <text x="274" y="43" font-size="10" font-weight="700" fill="#b45309" text-anchor="middle">Δa (bán kính)</text>

  <!-- Two comparison boxes -->
  <rect x="34" y="122" width="292" height="64" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
  <text x="180" y="142" font-size="11.5" font-weight="800" fill="#b91c1c" text-anchor="middle">Đo cây bút dài 10 cm, lệch Δ = 0.5 cm</text>
  <text x="180" y="162" font-size="11" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">δ = 0.5 / 10 = 5%  (KÉM chính xác!)</text>
  <text x="180" y="178" font-size="9.8" fill="#64748b" text-anchor="middle">Sai số tuyệt đối bé nhưng so với vật đo lại rất lớn</text>

  <rect x="354" y="122" width="292" height="64" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
  <text x="500" y="142" font-size="11.5" font-weight="800" fill="#065f46" text-anchor="middle">Đo phòng học dài 1000 cm, lệch Δ = 2 cm</text>
  <text x="500" y="162" font-size="11" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">δ = 2 / 1000 = 0.2%  (RẤT chính xác!)</text>
  <text x="500" y="178" font-size="9.8" fill="#64748b" text-anchor="middle">Luôn dùng δ = Δ/|a| để so sánh 2 phép đo khác cỡ</text>
</svg>
</div>`;

const SVG_SIG_DIGITS = `
<div class="svg-box">
<svg viewBox="0 0 680 178" width="680" height="178" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Phân biệt chữ số đáng tin nghĩa rộng và nghĩa hẹp theo vị trí mũ 10^-s">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Ví dụ soi chữ số đáng tin: a = 3.14159 với Δa = 0.002</text>

  <!-- Digit boxes -->
  <g font-family="'Roboto Mono',monospace" text-anchor="middle">
    <!-- Reliable digits -->
    <rect x="78" y="42" width="68" height="44" rx="8" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/>
    <text x="112" y="69" font-size="20" font-weight="800" fill="#065f46">3</text>
    <text x="112" y="102" font-size="10" fill="#065f46" font-weight="700">10⁰</text>

    <text x="158" y="72" font-size="22" font-weight="800" fill="#334155">.</text>

    <rect x="170" y="42" width="68" height="44" rx="8" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/>
    <text x="204" y="69" font-size="20" font-weight="800" fill="#065f46">1</text>
    <text x="204" y="102" font-size="10" fill="#065f46" font-weight="700">10⁻¹</text>

    <rect x="248" y="42" width="68" height="44" rx="8" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/>
    <text x="282" y="69" font-size="20" font-weight="800" fill="#065f46">4</text>
    <text x="282" y="102" font-size="10" fill="#065f46" font-weight="700">10⁻²</text>

    <!-- Borderline / Doubtful -->
    <rect x="326" y="42" width="68" height="44" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
    <text x="360" y="69" font-size="20" font-weight="800" fill="#b45309">1</text>
    <text x="360" y="102" font-size="10" fill="#b45309" font-weight="700">10⁻³</text>

    <rect x="404" y="42" width="68" height="44" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.6"/>
    <text x="438" y="69" font-size="20" font-weight="800" fill="#b91c1c">5</text>
    <text x="438" y="102" font-size="10" fill="#b91c1c" font-weight="700">10⁻⁴</text>

    <rect x="482" y="42" width="68" height="44" rx="8" fill="#fee2e2" stroke="#b91c1c" stroke-width="1.6"/>
    <text x="516" y="69" font-size="20" font-weight="800" fill="#b91c1c">9</text>
    <text x="516" y="102" font-size="10" fill="#b91c1c" font-weight="700">10⁻⁵</text>
  </g>

  <!-- Bracket lines & explanation -->
  <path d="M 78 116 L 78 122 L 316 122 L 316 116" fill="none" stroke="#047857" stroke-width="2"/>
  <text x="197" y="140" font-size="10.5" font-weight="800" fill="#065f46" text-anchor="middle">Đáng tin! (Δ = 0.002 ≤ 0.5 × 10⁻² = 0.005)</text>
  <text x="197" y="156" font-size="9.8" fill="#475569" text-anchor="middle">Gồm 3 chữ số đáng tin (2 chữ số sau dấu phẩy)</text>

  <rect x="330" y="118" width="320" height="48" rx="8" fill="#fffbeb" stroke="#fde68a"/>
  <text x="490" y="136" font-size="10.2" font-weight="700" fill="#b45309" text-anchor="middle">Chữ số 1 (hàng 10⁻³): Đáng nghi (Δ = 0.002 &gt; 0.0005)</text>
  <text x="490" y="153" font-size="9.8" fill="#475569" text-anchor="middle">HUST chuẩn dùng nghĩa chặt: đáng tin khi Δ ≤ 0.5 × 10⁻ˢ</text>
</svg>
</div>`;

const SVG_VECTOR_NORMS = `
<div class="svg-box">
<svg viewBox="0 0 680 202" width="680" height="202" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Hình cầu đơn vị của 3 chuẩn véc-tơ ‖x‖₁, ‖x‖₂ và ‖x‖∞ trong mặt phẳng">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Tập { x ∈ ℝ² : ‖x‖ ≤ 1 } — Nhìn hình hiểu ngay 3 loại chuẩn véc-tơ</text>

  <!-- Norm 1 -->
  <g transform="translate(115,92)">
    <line x1="-68" y1="0" x2="68" y2="0" stroke="#94a3b8" stroke-width="1"/>
    <line x1="0" y1="-54" x2="0" y2="54" stroke="#94a3b8" stroke-width="1"/>
    <polygon points="0,-40 40,0 0,40 -40,0" fill="#dbeafe" fill-opacity="0.8" stroke="#1d4ed8" stroke-width="2"/>
    <text x="0" y="74" font-size="11.2" font-weight="800" fill="#1d4ed8" text-anchor="middle">‖x‖₁ = ∑|xᵢ| (hình thoi)</text>
    <text x="46" y="-4" font-size="9" fill="#475569">1</text>
  </g>

  <!-- Norm 2 -->
  <g transform="translate(340,92)">
    <line x1="-68" y1="0" x2="68" y2="0" stroke="#94a3b8" stroke-width="1"/>
    <line x1="0" y1="-54" x2="0" y2="54" stroke="#94a3b8" stroke-width="1"/>
    <circle cx="0" cy="0" r="40" fill="#d1fae5" fill-opacity="0.8" stroke="#047857" stroke-width="2"/>
    <text x="0" y="74" font-size="11.2" font-weight="800" fill="#047857" text-anchor="middle">‖x‖₂ = √(∑xᵢ²) (hình tròn)</text>
    <text x="46" y="-4" font-size="9" fill="#475569">1</text>
  </g>

  <!-- Norm Inf -->
  <g transform="translate(565,92)">
    <line x1="-68" y1="0" x2="68" y2="0" stroke="#94a3b8" stroke-width="1"/>
    <line x1="0" y1="-54" x2="0" y2="54" stroke="#94a3b8" stroke-width="1"/>
    <rect x="-40" y="-40" width="80" height="80" fill="#fef3c7" fill-opacity="0.75" stroke="#b45309" stroke-width="2"/>
    <text x="0" y="74" font-size="11.2" font-weight="800" fill="#b45309" text-anchor="middle">‖x‖∞ = max|xᵢ| (hình vuông)</text>
    <text x="46" y="-4" font-size="9" fill="#475569">1</text>
  </g>

  <text x="340" y="192" font-size="10.2" fill="#475569" text-anchor="middle">Bất đẳng thức vàng: ‖x‖∞ ≤ ‖x‖₂ ≤ ‖x‖₁  (với véc-tơ 3 chiều [−4, 2, −3]ᵀ: 4 ≤ 5.3852 ≤ 9)</text>
</svg>
</div>`;

window.PPT_THEORY_DEEP['errors'] = {
  essence: `
    <p><strong>Tại sao môn Phương pháp tính mở đầu bằng Sai số?</strong> Trong giải tích thuần túy, ta viết <code>√2</code> hay <code>π</code> và giữ nguyên ký hiệu nên không có sai số. Nhưng khi giải bài toán kỹ thuật bằng máy tính hay tính tay, ta buộc phải <em>cắt cụt</em> (ví dụ <code>π ≈ 3.14</code>, <code>1/√3 ≈ 0.577350</code>) và <em>dừng sớm</em> (dừng lặp sau 5 bước). Mọi phép cộng, trừ, nhân, chia, lấy hàm đều làm sai số ban đầu <strong>lan truyền và phóng đại</strong>.</p>
    <p><strong>2 câu hỏi cốt lõi bạn phải làm chủ 100%:</strong></p>
    <ol>
      <li><strong>Bài toán thuận (Tính sai số đầu ra):</strong> Biết đầu vào <code>x = 0.5 ± 0.01, y = 0.2 ± 0.02</code>, hỏi kết quả <code>z = x²cos(y)</code> lệch tối đa bao nhiêu (<code>Δz, δz</code>)?</li>
      <li><strong>Bài toán ngược (Phân phối sai số):</strong> Muốn tổng <code>A = 1/√3 + 1/√5 + 1/√7 + 1/√11</code> lệch không quá <code>10⁻⁵</code>, hỏi phải giữ mỗi số hạng chính xác tới chữ số thập phân thứ mấy?</li>
    </ol>
  `,
  mechanics: `
    <h4>1. Nguồn gốc sai số &amp; Định nghĩa Sai số tuyệt đối / tương đối</h4>
    <p>Trong tính toán thực tế có <strong>4 nguồn sai số</strong> chính: <em>(1) Sai số mô hình</em> (bỏ qua ma sát khi lập PT vật lý), <em>(2) Sai số số liệu ban đầu</em> (do dụng cụ đo), <em>(3) Sai số phương pháp / cắt cụt</em> (cắt chuỗi Taylor ở bậc 4, thay tích phân bằng Simpson), và <em>(4) Sai số làm tròn</em> (máy tính chỉ lưu hữu hạn chữ số).</p>
    <ul>
      <li><strong>Sai số tuyệt đối thực:</strong> <code>|a* − a|</code> (trong đó <code>a*</code> là giá trị đúng, <code>a</code> là xấp xỉ). Vì hiếm khi biết <code>a*</code>, ta dùng <strong>sai số tuyệt đối giới hạn</strong> <code>Δa ≥ |a* − a|</code> và viết <code>a* = a ± Δa</code> (tức <code>a − Δa ≤ a* ≤ a + Δa</code>). <strong>Lưu ý: <code>Δa</code> luôn ≥ 0!</strong></li>
      <li><strong>Sai số tương đối giới hạn:</strong> <code>δa = Δa / |a|</code> (thường viết dạng phần trăm <code>%</code>). Khi so sánh độ chính xác giữa 2 phép tính khác đơn vị hoặc khác độ lớn, <strong>BẮT BUỘC so sánh <code>δ</code></strong>, không so sánh <code>Δ</code>!</li>
    </ul>
    ${SVG_ABS_REL_ERR}

    <h4>2. Quy tắc chữ số có nghĩa &amp; chữ số đáng tin (Hay bẫy nhất trong GK/CK!)</h4>
    <ul>
      <li><strong>Chữ số có nghĩa:</strong> Mọi chữ số từ chữ số <em>khác 0 đầu tiên bên trái</em> đến chữ số cuối cùng bên phải. Ví dụ: <code>0.004050</code> có <strong>4</strong> chữ số có nghĩa (<code>4, 0, 5, 0</code> — ba số 0 đầu chỉ định vị dấu phẩy!).</li>
      <li><strong>Chữ số đáng tin (theo nghĩa chặt — chuẩn giáo trình HUST MI2010):</strong> Chữ số ở vị trí có thứ nguyên <code>10<sup>s</sup></code> (ví dụ <code>s = −4</code> là chữ số thứ 4 sau dấu phẩy) gọi là <em>đáng tin</em> nếu:
        <div class="eq-line"><code>Δa ≤ 0.5 × 10<sup>s</sup></code></div>
      </li>
      <li><strong>Phân biệt sống còn giữa 2 cách hỏi của đề thi:</strong>
        <div class="table-scroll"><table class="ppt-table full-width">
          <thead><tr><th class="left">Cách diễn đạt trong đề</th><th>Ví dụ với <code>x ∈ (2, 3)</code></th><th>Hàng cuối</th><th>Ngưỡng <code>ε</code> phải dùng</th></tr></thead>
          <tbody>
            <tr><td class="left">"<code>k</code> chữ số đáng tin <strong>SAU dấu phẩy</strong>"</td><td><code>k = 3</code> → <code>2.d₁d₂d₃</code></td><td><code>10⁻³</code></td><td><strong><code>0.5 × 10⁻³</code></strong></td></tr>
            <tr><td class="left">"<code>k</code> chữ số đáng tin" (tổng số nghĩa)</td><td><code>k = 8</code> → <code>2.d₁d₂d₃d₄d₅d₆d₇</code> (1 nguyên + 7 lẻ!)</td><td><code>10⁻⁷</code></td><td><strong><code>0.5 × 10⁻⁷</code></strong></td></tr>
            <tr><td class="left">"Mọi chữ số đều đáng tin"</td><td><code>y₁ = 2.152</code> (hàng cuối <code>10⁻³</code>)</td><td><code>10⁻³</code></td><td><strong><code>Δy₁ = 0.5 × 10⁻³</code></strong></td></tr>
          </tbody>
        </table></div>
      </li>
      <li><strong>Quy tắc làm tròn số:</strong> Bỏ các chữ số sau hàng <code>10<sup>s</sup></code>: nếu chữ số kế sau <code>≥ 5</code> thì tăng thêm 1, <code>&lt; 5</code> thì giữ nguyên. Khi làm tròn sinh sai số làm tròn <code>Δ<sub>lt</sub> = |a<sub>mới</sub> − a<sub>cũ</sub>| ≤ 0.5 × 10<sup>s</sup></code> — <strong>tổng sai số mới = Δ<sub>cũ</sub> + Δ<sub>lt</sub>!</strong></li>
    </ul>
    ${SVG_SIG_DIGITS}

    <h4>3. Suy ra công thức lan truyền sai số từ vi phân toàn phần</h4>
    <p>Với hàm khả vi <code>u = f(x₁, x₂, …, xₙ)</code>, khai triển Taylor bậc 1 quanh <code>(x₁, …, xₙ)</code> cho:</p>
    <div class="eq-line"><code>u(x₁*, …, xₙ*) − u(x₁, …, xₙ) ≈ ∑ (∂f/∂xᵢ)·(xᵢ* − xᵢ)</code></div>
    <p>Áp dụng bất đẳng thức tam giác (trường hợp xấu nhất mọi sai số cùng dấu cộng dồn vào nhau!), ta nhận được <strong>2 công thức gốc cho mọi bài sai số</strong>:</p>
    <div class="step-calc">
      <strong>(1) Sai số tuyệt đối:</strong> &nbsp; Δu = |∂f/∂x₁|·Δx₁ + |∂f/∂x₂|·Δx₂ + … + |∂f/∂xₙ|·Δxₙ<br>
      <strong>(2) Sai số tương đối:</strong> &nbsp; δu = Δu / |u| = |∂(ln|f|)/∂x₁|·Δx₁ + … + |∂(ln|f|)/∂xₙ|·Δxₙ
    </div>
    <p>Từ 2 công thức gốc trên, tự suy ngay ra các quy tắc đặc biệt (không cần học vẹt!):</p>
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Phép toán</th><th>Sai số tuyệt đối <code>Δ</code></th><th>Sai số tương đối <code>δ</code></th><th>Tại sao? (Bản chất)</th></tr></thead>
      <tbody>
        <tr><td class="left"><code>u = x + y</code> hoặc <code>x − y</code></td><td><code>Δx + Δy</code></td><td><code>(Δx+Δy)/|x±y|</code></td><td><code>|∂u/∂x| = |∂u/∂y| = 1</code> → <strong>Hiệu hai số gần nhau làm δ bùng nổ!</strong></td></tr>
        <tr><td class="left"><code>u = x · y</code> hoặc <code>x / y</code></td><td><code>|y|Δx + |x|Δy</code></td><td><strong><code>δx + δy</code></strong></td><td><code>ln(x·y) = ln x + ln y</code> → cộng sai số tương đối</td></tr>
        <tr><td class="left"><code>u = c · xⁿ</code> (<code>c</code> chính xác)</td><td><code>|c·n·xⁿ⁻¹|Δx</code></td><td><strong><code>|n| · δx</code></strong></td><td>Hằng số <code>c</code> không sai số, số mũ <code>n</code> nhân thẳng vào <code>δx</code></td></tr>
        <tr><td class="left"><code>u = e^(2x² − 3y)</code> (GK 2025.1)</td><td><code>|u| · δu</code></td><td><code>|4x|Δx + 3Δy</code></td><td>Lấy <code>ln u = 2x² − 3y</code> đạo hàm siêu nhanh, 0 sợ nhầm!</td></tr>
      </tbody>
    </table></div>

    <h4>4. Ví dụ chạy tay đầy đủ (1): Bài toán ngược phân phối sai số (CK 2024.1 Câu 5)</h4>
    <p><strong>Đề:</strong> Tính <code>A = 1/√3 + 1/√5 + 1/√7 + 1/√11</code> với <code>ΔA ≤ 10⁻⁵</code>.</p>
    <ol>
      <li>Ta có <code>ΔA ≤ Δx₁ + Δx₂ + Δx₃ + Δx₄</code>. Theo <strong>nguyên tắc phân bổ đều</strong>, chia đều ngân sách sai số cho 4 số hạng: <code>Δxᵢ ≤ 10⁻⁵ / 4 = 2.5 × 10⁻⁶</code>.</li>
      <li>Muốn <code>Δxᵢ ≤ 2.5 × 10⁻⁶</code>, ta cần làm tròn mỗi <code>xᵢ</code> đến <strong>6 chữ số sau dấu phẩy</strong> (vì khi đó sai số mỗi số hạng chỉ <code>≤ 0.5 × 10⁻⁶ &lt; 2.5 × 10⁻⁶</code>!).</li>
      <li>Bấm từng số: <code>0.577350 + 0.447214 + 0.377964 + 0.301511 = 1.704039</code>.</li>
      <li>Tổng sai số: <code>ΔA ≤ 4 × 0.5 × 10⁻⁶ = 2 × 10⁻⁶ ≤ 10⁻⁵</code>. (Thậm chí nếu làm tròn tiếp về 5 chữ số <code>1.70404</code>, sai số làm tròn thêm tối đa <code>0.5×10⁻⁵</code> → tổng <code>7×10⁻⁶ ≤ 10⁻⁵</code> vẫn đạt!)</li>
    </ol>

    <h4>5. Ví dụ chạy tay đầy đủ (2): Xét sai số tiềm ẩn của số vô tỉ π (CK 2025.2 Câu 5)</h4>
    <p>Với hình vuông cạnh <code>a = 20 ± 0.1 cm</code> và hình tròn nội tiếp (đường kính <code>a</code>, bán kính <code>a/2</code>):</p>
    <ul>
      <li>Hình vuông: <code>S<sub>v</sub> = a² = 400 cm²</code>, <code>ΔS<sub>v</sub> = 2|a|Δa = 4 cm²</code> → <code>δS<sub>v</sub> = 4/400 = 1%</code>.</li>
      <li>Hình tròn (nếu tưởng <code>π = 3.14</code> tuyệt đối): <code>S<sub>c</sub> = (π/4)a² = 314 cm²</code>, <code>ΔS<sub>c</sub> = (π/2)|a|Δa = 3.14 cm²</code> → <code>δS<sub>c</sub> = 1%</code>.</li>
      <li><strong>Sự thật:</strong> <code>π = 3.14159265…</code> là số vô tỉ nên xấp xỉ <code>3.14</code> luôn mang theo <code>Δπ ≈ 0.0015927 &gt; 0</code>. Phải coi <code>S<sub>c</sub>(a, π)</code> là hàm <strong>2 biến</strong>:
        <div class="step-calc">ΔS<sub>c</sub> = |∂S<sub>c</sub>/∂a|·Δa + |∂S<sub>c</sub>/∂π|·Δπ = (π/2)|a|·Δa + (a²/4)·Δπ ≈ 3.14 + 100·0.0015927 = <strong>3.2993 cm²</strong> ⇒ δS<sub>c</sub> ≈ <strong>1.05% &gt; 1%</strong></div>
      </li>
      <li>Vậy phép tính diện tích <strong>hình vuông chính xác hơn</strong>!</li>
    </ul>

    <h4>6. Chuẩn véc-tơ &amp; Sai số của véc-tơ (GK 2025.1 + Jacobi)</h4>
    <p>Cho véc-tơ <code>x = (x₁, x₂, …, xₙ)ᵀ ∈ ℝⁿ</code>. Chuẩn là thước đo "độ dài" thỏa 3 tiên đề (dương, thuần nhất, bất đẳng thức tam giác). Đề thi dùng 3 chuẩn:</p>
    ${SVG_VECTOR_NORMS}
    <p>Với véc-tơ nghiệm đúng <code>X*</code> và xấp xỉ <code>X</code>, đặt <code>ΔX = X* − X</code>. Khi đó <code>‖ΔX‖</code> là sai số tuyệt đối theo chuẩn đang chọn, và <code>δX = ‖ΔX‖ / ‖X‖</code> (hoặc <code>/ ‖X*‖</code> nếu đề cho <code>X*</code>) là sai số tương đối!</p>
  `,
  traps: `<ul>
    <li><strong>Bẫy 1 — Ghi sai số tuyệt đối có dấu âm (GK 2025.1 C6, C10):</strong> Đề luôn đặt sẵn đáp án nhiễu có dấu <code>−</code>. Nhớ <code>Δu, δu</code> <strong>LUÔN ≥ 0</strong>!</li>
    <li><strong>Bẫy 2 — Trừ sai số khi gặp phép trừ:</strong> <code>Δ(x − y) = Δx + Δy</code>, KHÔNG bao giờ lấy <code>Δx − Δy</code> (vì <code>x</code> có thể lớn hơn thực tế đúng lúc <code>y</code> nhỏ hơn thực tế).</li>
    <li><strong>Bẫy 3 — Quên chuyển Casio fx-880BTG sang Radian:</strong> Trong bài <code>z = x² cos(y)</code> với <code>y = 0.2</code> (CK 2024.2), máy để Degree là sai ngay <code>cos(0.2°) = 0.99999</code> thay vì <code>cos(0.2 rad) = 0.98007</code>!</li>
    <li><strong>Bẫy 4 — Dùng đạo hàm trực tiếp cho hàm mũ/tích phức tạp:</strong> Khi tính <code>δu</code> của <code>u = e^(2x²−3y)</code> hoặc <code>V = d·r·c</code>, hãy lấy <strong><code>ln|u|</code> trước rồi đạo hàm</strong> — nhanh gấp 3 và không bao giờ rút gọn sai.</li>
    <li><strong>Bẫy 5 — Nhầm bán kính với đường kính hình tròn nội tiếp (CK 2025.2 C5):</strong> Cạnh hình vuông là <code>a</code> thì bán kính hình tròn là <code>a/2</code>, diện tích <code>(π/4)a²</code> (KHÔNG phải <code>πa²</code>!).</li>
    <li><strong>Bẫy 6 — Hiện tượng khử mất chữ số (Catastrophic Cancellation):</strong> Khi lấy hiệu hai số gần bằng nhau như <code>0.123456 − 0.123451 = 0.000005</code>, từ 6 chữ số có nghĩa chỉ còn 1 chữ số! Vì vậy trong tính tay luôn giữ tối thiểu <strong>7 chữ số sau dấu phẩy</strong>.</li>
  </ul>`,
  summaryHtml: `
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Dạng câu hỏi</th><th>Công thức chốt</th><th>Mẹo 10 giây</th></tr></thead>
      <tbody>
        <tr><td class="left">Sai số hàm <code>u(x, y)</code></td><td><code>Δu = |uₓ|Δx + |uᵧ|Δy</code></td><td>Kiểm tra góc Radian trên máy!</td></tr>
        <tr><td class="left">Sai số tương đối <code>δu</code></td><td><code>δu = |∂(ln|u|)/∂x|Δx + |∂(ln|u|)/∂y|Δy</code></td><td>Tích/thương → cộng <code>δ</code></td></tr>
        <tr><td class="left"><code>k</code> chữ số đáng tin sau phẩy</td><td><code>Δ ≤ 0.5 × 10⁻ᵏ</code></td><td>Đọc kỹ "sau dấu phẩy" hay "tổng"</td></tr>
        <tr><td class="left">Phân phối sai số tổng <code>n</code> số hạng</td><td><code>Δxᵢ ≤ Δ / n</code></td><td>Làm tròn dư 1–2 chữ số cho an toàn</td></tr>
        <tr><td class="left">3 chuẩn véc-tơ</td><td><code>‖x‖₁=∑|xᵢ|</code> • <code>‖x‖₂=√∑xᵢ²</code> • <code>‖x‖∞=max|xᵢ|</code></td><td><code>δ = ‖ΔX‖ / ‖X‖</code></td></tr>
      </tbody>
    </table></div>
    <p><strong>Quy trình 3 bước làm bài sai số ăn trọn 2đ:</strong> (1) Viết rõ công thức đạo hàm riêng bằng chữ → (2) Thay số đầy đủ kèm <code>|…|</code> và đơn vị → (3) Nếu có hằng số vô tỉ (<code>π, e, √</code>), xét thêm số hạng <code>Δπ</code>/<code>Δ</code> và kết luận rõ ràng!</p>`
};

// ---------- SVG CHƯƠNG 2: PHƯƠNG TRÌNH PHI TUYẾN ----------
const SVG_BISECTION_STEPS = `
<div class="svg-box">
<svg viewBox="0 0 680 176" width="680" height="176" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Minh họa co đôi khoảng cách ly nghiệm trong phương pháp Chia đôi">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Phương pháp Chia đôi: Chậm nhưng CHẮC CHẮN hội tụ (mỗi bước giảm đúng 1/2)</text>

  <!-- Step 0 -->
  <text x="64" y="54" font-size="11" font-weight="700" fill="#334155" text-anchor="end">n = 0</text>
  <line x1="82" y1="50" x2="584" y2="50" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>
  <circle cx="82" cy="50" r="5" fill="#b91c1c"/><circle cx="584" cy="50" r="5" fill="#047857"/>
  <text x="82" y="40" font-size="9.5" fill="#b91c1c" font-weight="700" text-anchor="middle">a (−)</text>
  <text x="584" y="40" font-size="9.5" fill="#047857" font-weight="700" text-anchor="middle">b (+)</text>
  <circle cx="333" cy="50" r="5" fill="#b45309"/>
  <text x="333" y="40" font-size="9.5" fill="#b45309" font-weight="700" text-anchor="middle">x₁ (+)</text>
  <text x="602" y="54" font-size="10.5" fill="#475569" font-family="'Roboto Mono',monospace" text-anchor="start">b−a</text>

  <!-- Step 1 -->
  <text x="64" y="88" font-size="11" font-weight="700" fill="#334155" text-anchor="end">n = 1</text>
  <line x1="82" y1="84" x2="333" y2="84" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>
  <line x1="333" y1="84" x2="584" y2="84" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="5 4"/>
  <circle cx="207.5" cy="84" r="5" fill="#b45309"/>
  <text x="207.5" y="75" font-size="9.5" fill="#b45309" font-weight="700" text-anchor="middle">x₂ (−)</text>
  <text x="602" y="88" font-size="10.5" fill="#475569" font-family="'Roboto Mono',monospace" text-anchor="start">(b−a)/2</text>

  <!-- Step 2 -->
  <text x="64" y="122" font-size="11" font-weight="700" fill="#334155" text-anchor="end">n = 2</text>
  <line x1="207.5" y1="118" x2="333" y2="118" stroke="#047857" stroke-width="5" stroke-linecap="round"/>
  <circle cx="270.25" cy="118" r="5" fill="#047857"/>
  <text x="270.25" y="109" font-size="9.5" fill="#047857" font-weight="700" text-anchor="middle">x₃</text>
  <text x="602" y="122" font-size="10.5" fill="#475569" font-family="'Roboto Mono',monospace" text-anchor="start">(b−a)/4</text>

  <!-- True root vertical marker -->
  <line x1="289" y1="34" x2="289" y2="136" stroke="#047857" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="289" y="150" font-size="10.5" font-weight="800" fill="#047857" text-anchor="middle">x* (nghiệm đúng)</text>
  <text x="340" y="168" font-size="10" fill="#475569" text-anchor="middle">Sau n bước: xₙ = (aₙ₋₁ + bₙ₋₁)/2 có sai số |xₙ − x*| ≤ (b − a)/2ⁿ (chỉ cần dấu f, KHÔNG cần đạo hàm!)</text>
</svg>
</div>`;

const SVG_NEWTON_SECANT = `
<div class="svg-box">
<svg viewBox="0 0 680 232" width="680" height="232" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh hình học Tiếp tuyến Newton và Dây cung và hậu quả khi chọn sai điểm xuất phát">
  <!-- Left: Newton Tangent -->
  <text x="165" y="18" font-size="12" font-weight="800" fill="#1d4ed8" text-anchor="middle">Tiếp tuyến (Newton) — Hội tụ bậc 2</text>
  <line x1="26" y1="176" x2="306" y2="176" stroke="#64748b" stroke-width="1.3"/>
  <line x1="40" y1="30" x2="40" y2="202" stroke="#64748b" stroke-width="1.3"/>
  <path d="M 60 194 Q 178 168 286 42" fill="none" stroke="#0f172a" stroke-width="2.4"/>
  <circle cx="132" cy="176" r="4.2" fill="#047857"/>
  <text x="130" y="193" font-size="10.5" font-weight="800" fill="#047857" text-anchor="middle">x*</text>
  <line x1="258" y1="176" x2="258" y2="74" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <circle cx="258" cy="74" r="4.2" fill="#1d4ed8"/>
  <text x="258" y="193" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">x₀ (f·f″&gt;0)</text>
  <line x1="274" y1="52" x2="180" y2="176" stroke="#1d4ed8" stroke-width="1.9"/>
  <circle cx="180" cy="176" r="4" fill="#1d4ed8"/>
  <text x="182" y="193" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">x₁</text>
  <line x1="180" y1="176" x2="180" y2="152" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <line x1="194" y1="143" x2="142" y2="176" stroke="#047857" stroke-width="1.8"/>
  <circle cx="142" cy="176" r="3.6" fill="#047857"/>
  <text x="148" y="166" font-size="9.5" font-weight="800" fill="#047857">x₂</text>
  <rect x="48" y="34" width="166" height="40" rx="7" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="131" y="51" font-size="10" font-weight="800" fill="#1e3a8a" text-anchor="middle">f(x₀) cùng dấu f″(x₀)</text>
  <text x="131" y="66" font-size="9.5" fill="#334155" text-anchor="middle">⇒ dãy x₀ &gt; x₁ &gt; x₂ &gt; … → x*</text>
  <text x="165" y="216" font-size="9.8" fill="#475569" text-anchor="middle">Mỗi bước số chữ số đúng xấp xỉ TĂNG GẤP ĐÔI!</text>

  <line x1="336" y1="16" x2="336" y2="218" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Secant / Chord -->
  <text x="506" y="18" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">Dây cung (Chốt d) — Hội tụ bậc 1</text>
  <line x1="364" y1="176" x2="646" y2="176" stroke="#64748b" stroke-width="1.3"/>
  <line x1="378" y1="30" x2="378" y2="202" stroke="#64748b" stroke-width="1.3"/>
  <path d="M 396 196 Q 512 168 622 42" fill="none" stroke="#0f172a" stroke-width="2.4"/>
  <circle cx="474" cy="176" r="4.2" fill="#047857"/>
  <text x="474" y="193" font-size="10.5" font-weight="800" fill="#047857" text-anchor="middle">x*</text>
  <line x1="600" y1="176" x2="600" y2="68" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <circle cx="600" cy="68" r="4.8" fill="#b45309"/>
  <text x="600" y="193" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="middle">d (chốt)</text>
  <circle cx="402" cy="194" r="4.2" fill="#047857"/>
  <text x="404" y="166" font-size="10.5" font-weight="700" fill="#047857" text-anchor="middle">x₀</text>
  <line x1="402" y1="194" x2="600" y2="68" stroke="#047857" stroke-width="1.8"/>
  <circle cx="430" cy="176" r="3.8" fill="#1d4ed8"/>
  <text x="430" y="193" font-size="10" font-weight="700" fill="#1d4ed8" text-anchor="middle">x₁</text>
  <rect x="386" y="34" width="176" height="40" rx="7" fill="#ecfdf5" stroke="#a7f3d0"/>
  <text x="474" y="51" font-size="10" font-weight="800" fill="#065f46" text-anchor="middle">f(d) cùng dấu f″(d) (chốt d)</text>
  <text x="474" y="66" font-size="9.5" fill="#334155" text-anchor="middle">x₀ là đầu mút còn lại → dãy tiến tới x*</text>
  <text x="506" y="216" font-size="9.8" fill="#475569" text-anchor="middle">Không cần tính f′(x) trong công thức lặp (chỉ cần m₁, M₁)</text>
</svg>
</div>`;

const SVG_FIXED_POINT_COBWEB = `
<div class="svg-box">
<svg viewBox="0 0 680 202" width="680" height="202" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Đồ thị mạng nhện so sánh lặp đơn hội tụ |phi'| < 1 và phân kỳ |phi'| > 1">
  <!-- Converging Cobweb -->
  <text x="165" y="18" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">Hội tụ: q = max|φ′(x)| &lt; 1 (độ dốc thoai thoải)</text>
  <line x1="35" y1="168" x2="295" y2="168" stroke="#64748b" stroke-width="1.2"/>
  <line x1="45" y1="180" x2="45" y2="30" stroke="#64748b" stroke-width="1.2"/>
  <!-- y = x -->
  <line x1="45" y1="168" x2="215" y2="34" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 3"/>
  <text x="228" y="38" font-size="9.5" fill="#64748b" font-weight="700">y = x</text>
  <!-- y = phi(x) flatter -->
  <path d="M 45 128 Q 145 96 270 68" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <text x="260" y="60" font-size="10" fill="#1d4ed8" font-weight="700" text-anchor="end">y = φ(x)</text>
  <!-- staircase steps -->
  <path d="M 240 168 L 240 76 L 160 76 L 160 95 L 136 95 L 136 101" fill="none" stroke="#047857" stroke-width="1.8"/>
  <circle cx="127" cy="103" r="4" fill="#047857"/>
  <text x="240" y="183" font-size="9.5" fill="#047857" font-weight="700" text-anchor="middle">x₀</text>
  <text x="160" y="183" font-size="9.5" fill="#047857" font-weight="700" text-anchor="middle">x₁</text>
  <text x="126" y="183" font-size="9.5" fill="#047857" font-weight="800" text-anchor="middle">x*</text>

  <line x1="340" y1="16" x2="340" y2="188" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Diverging Cobweb -->
  <text x="510" y="18" font-size="12" font-weight="800" fill="#b91c1c" text-anchor="middle">Phân kỳ: |φ′(x)| &gt; 1 (độ dốc dựng đứng)</text>
  <line x1="380" y1="168" x2="640" y2="168" stroke="#64748b" stroke-width="1.2"/>
  <line x1="390" y1="180" x2="390" y2="30" stroke="#64748b" stroke-width="1.2"/>
  <line x1="390" y1="168" x2="590" y2="32" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5 3"/>
  <path d="M 410 176 Q 485 112 528 32" fill="none" stroke="#b91c1c" stroke-width="2.2"/>
  <path d="M 465 168 L 465 114 L 472 114 L 472 103 L 486 103 L 486 80 L 516 80 L 516 42" fill="none" stroke="#b45309" stroke-width="1.7"/>
  <text x="510" y="188" font-size="10" fill="#b91c1c" font-weight="700" text-anchor="middle">Mỗi bước đẩy xₖ RA XA khỏi nghiệm x*!</text>
</svg>
</div>`;

window.PPT_THEORY_DEEP['nonlinear'] = {
  essence: `
    <p><strong>Vì sao không thể giải bằng công thức?</strong> Từ phương trình bậc 5 trở lên (như <code>x⁵ − x − 1 = 0</code> trong đề CK 2024.1) hoặc phương trình siêu việt (<code>2x² − 3ln x − 4 = 0</code> trong đề CK 2025.2), toán học chứng minh <em>không tồn tại công thức nghiệm đóng</em>. Do đó ta phải tìm nghiệm bằng cách lặp dần.</p>
    <p><strong>Chiến lược chung 2 giai đoạn của mọi bài:</strong></p>
    <ol>
      <li><strong>Phân ly nghiệm:</strong> Tìm một khoảng <code>(a; b)</code> chứa <strong>duy nhất 1 nghiệm</strong> (<code>f(a)·f(b) &lt; 0</code> và <code>f'(x)</code> không đổi dấu trên <code>[a; b]</code> — tức hàm đơn điệu chặt!).</li>
      <li><strong>Làm mịn nghiệm:</strong> Bắt đầu từ khoảng <code>[a; b]</code> đó, dùng 1 trong 4 cơ chế để co sai số xuống dưới ngưỡng <code>ε</code>: <strong>Chia đôi</strong> (cắt đôi khoảng), <strong>Dây cung</strong> (kẻ dây nối), <strong>Tiếp tuyến</strong> (kẻ tiếp tuyến Taylor bậc 1), hoặc <strong>Lặp đơn</strong> (ánh xạ co Banach).</li>
    </ol>
  `,
  mechanics: `
    <h4>1. Phương pháp Chia đôi (Bisection) — Chậm nhưng bất bại</h4>
    <p>Mỗi bước chia đôi khoảng <code>[aₙ₋₁; bₙ₋₁]</code> tại trung điểm <code>xₙ = (aₙ₋₁ + bₙ₋₁)/2</code>. Nếu <code>f(xₙ) = 0</code> thì xong; nếu <code>f(aₙ₋₁)·f(xₙ) &lt; 0</code> thì giữ nửa trái <code>[aₙ₋₁; xₙ]</code>, ngược lại giữ nửa phải <code>[xₙ; bₙ₋₁]</code>.</p>
    <ul>
      <li><strong>Đánh giá sai số tiên nghiệm:</strong> Vì sau <code>n</code> lần chia, độ dài khoảng còn <code>(b − a)/2ⁿ</code> và cả <code>x*</code> lẫn <code>xₙ</code> đều nằm trong khoảng đó, ta có <strong><code>|xₙ − x*| ≤ (b − a)/2ⁿ</code></strong> (với <code>xₙ</code> là trung điểm bước <code>n</code>: thực chất còn chặt hơn <code>(b − a)/2ⁿ⁺¹</code> nếu tính thêm nửa cuối, nhưng chuẩn HUST GK 2025.1 C7 dùng <strong><code>(b − a)/2ⁿ</code></strong>!).</li>
      <li><strong>Tìm số bước <code>n</code> trước khi bấm:</strong> Giải <code>(b − a)/2ⁿ ≤ ε ⇔ n ≥ log₂((b − a)/ε)</code>, làm tròn lên! Ví dụ <code>[1; 2], ε = 0.5×10⁻³</code> → <code>2ⁿ ≥ 2000 → n = 11</code> (vì <code>2¹⁰ = 1024, 2¹¹ = 2048</code>).</li>
    </ul>
    ${SVG_BISECTION_STEPS}

    <h4>2. Dây cung (Secant / Chord) &amp; Tiếp tuyến (Newton-Raphson) — Nguồn gốc công thức &amp; Quy tắc Fourier</h4>
    <p><strong>Tại sao ra công thức Tiếp tuyến?</strong> Khai triển Taylor bậc 1 tại <code>xₖ</code>: <code>0 = f(x*) ≈ f(xₖ) + f'(xₖ)(x* − xₖ)</code> ⇒ rút ngay <strong><code>xₖ₊₁ = xₖ − f(xₖ)/f'(xₖ)</code></strong>! Còn Dây cung chính là thay đạo hàm <code>f'(xₖ)</code> bằng hệ số góc dây nối hai điểm <code>(d, f(d))</code> và <code>(xₖ, f(xₖ))</code>: <strong><code>xₖ₊₁ = xₖ − f(xₖ)(xₖ − d)/(f(xₖ) − f(d))</code></strong>.</p>
    <p><strong>Điều kiện Fourier để hội tụ đơn điệu về nghiệm &amp; KHÔNG nhảy ra ngoài <code>[a; b]</code>:</strong></p>
    <ol>
      <li><code>(a; b)</code> là KCLN: <code>f(a)·f(b) &lt; 0</code>.</li>
      <li><code>f'(x)</code> và <code>f''(x)</code> liên tục và <strong>không đổi dấu</strong> trên <code>[a; b]</code> (tức đường cong chỉ đi lên/đi xuống, và chỉ lồi hoặc lõm!).</li>
      <li><strong>Chọn đầu mút có <code>f</code> cùng dấu <code>f''</code></strong> (tức <code>f(u)·f''(u) &gt; 0</code>):
        <ul>
          <li>Với <strong>Tiếp tuyến:</strong> đầu mút đó là điểm xuất phát <strong><code>x₀</code></strong>.</li>
          <li>Với <strong>Dây cung:</strong> đầu mút đó là điểm cố định <strong><code>d</code></strong>, đầu mút còn lại là <strong><code>x₀</code></strong>!</li>
        </ul>
      </li>
    </ol>
    ${SVG_NEWTON_SECANT}
    <p><strong>Chứng minh nhanh tại sao sai số Tiếp tuyến có bậc 2:</strong> Phần dư Taylor bậc 2 cho <code>|xₙ − x*| ≤ [M₂ / (2m₁)]·|xₙ − xₙ₋₁|²</code>, trong đó <code>m₁ = min<sub>[a,b]</sub>|f'(x)|</code> và <code>M₂ = max<sub>[a,b]</sub>|f''(x)|</code>. Nghĩa là nếu bước trước sai <code>10⁻²</code> thì bước sau sai cỡ <code>(10⁻²)² = 10⁻⁴</code>, bước tiếp <code>10⁻⁸</code> — cực kỳ nhanh!</p>

    <h4>3. Phương pháp Lặp đơn <code>x = φ(x)</code> &amp; Định lý ánh xạ co Banach</h4>
    <p>Từ <code>f(x) = 0</code>, ta viết lại thành <code>x = φ(x)</code> (ví dụ <code>x³ − 4x − 11 = 0</code> viết thành <code>φ(x) = ∛(4x + 11)</code> chứ KHÔNG viết <code>φ(x) = (x³ − 11)/4</code> vì đạo hàm lớn!). Định lý Banach yêu cầu đủ <strong>2 điều kiện</strong>:</p>
    <ol>
      <li><strong>Ánh xạ vào chính nó:</strong> <code>∀x ∈ [a; b] ⇒ φ(x) ∈ [a; b]</code>.</li>
      <li><strong>Co thực sự:</strong> <code>∃q &lt; 1</code> sao cho <code>|φ'(x)| ≤ q &lt; 1</code> với mọi <code>x ∈ [a; b]</code>.</li>
    </ol>
    ${SVG_FIXED_POINT_COBWEB}
    <p><strong>2 công thức sai số kinh điển (hay hỏi phân biệt tiên nghiệm vs hậu nghiệm trong GK 2025.1 C11!):</strong></p>
    <div class="step-calc">
      • <strong>Tiên nghiệm</strong> (chỉ dùng <code>q, x₀, x₁, n</code> để đoán trước số lần lặp): &nbsp; |xₙ − x*| ≤ <strong>[qⁿ / (1 − q)] · |x₁ − x₀|</strong><br>
      • <strong>Hậu nghiệm</strong> (dùng bước vừa tính xong để quyết định dừng): &nbsp; |xₙ − x*| ≤ <strong>[q / (1 − q)] · |xₙ − xₙ₋₁|</strong>
    </div>

    <h4>4. Bảng so sánh tổng thể 4 phương pháp</h4>
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Phương pháp</th><th>Cần đạo hàm?</th><th>Tốc độ</th><th>Sai số TIÊN nghiệm</th><th>Sai số HẬU nghiệm</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Chia đôi</strong></td><td>Không</td><td>Chậm (bậc 1, <code>q=0.5</code>)</td><td><code>(b − a)/2ⁿ</code></td><td>—</td></tr>
        <tr><td class="left"><strong>Lặp đơn</strong></td><td>Để tìm <code>q</code></td><td>Bậc 1 (tùy <code>q</code>)</td><td><code>[qⁿ/(1−q)]·|x₁−x₀|</code></td><td><code>[q/(1−q)]·|xₙ−xₙ₋₁|</code></td></tr>
        <tr><td class="left"><strong>Dây cung</strong></td><td>Chỉ kiểm tra dấu &amp; <code>m₁, M₁</code></td><td>Bậc 1 (nhanh vừa)</td><td>—</td><td><code>[(M₁−m₁)/m₁]|xₙ−xₙ₋₁|</code> hoặc <code>|f(xₙ)|/m₁</code></td></tr>
        <tr><td class="left"><strong>Tiếp tuyến</strong></td><td>Có (<code>f'</code> mỗi bước)</td><td><strong>Rất nhanh (bậc 2!)</strong></td><td>—</td><td><code>[M₂/(2m₁)]|xₙ−xₙ₋₁|²</code> hoặc <code>|f(xₙ)|/m₁</code></td></tr>
      </tbody>
    </table></div>

    <h4>5. Ví dụ kiểm tra nhanh dấu Fourier (CK 2025.2 Câu 1)</h4>
    <p><code>f(x) = 2x² − 3ln x − 4 = 0</code> trên <code>(1.5; 2.0)</code>: có <code>f'(x) = 4x − 3/x &gt; 0</code> (đồng biến, <code>m₁ = f'(1.5) = 4</code>) và <code>f''(x) = 4 + 3/x² &gt; 0</code> (nghịch biến, <code>M₂ = f''(1.5) = 16/3</code>!). Do <code>f(2) ≈ 1.9206 &gt; 0</code> cùng dấu <code>f''(2) &gt; 0</code> ⇒ Tiếp tuyến chọn <strong><code>x₀ = 2</code></strong>. Chỉ sau 2 bước lặp, sai số đã tụt từ <code>0.0582</code> xuống <code>0.00116</code>!</p>
  `,
  traps: `<ul>
    <li><strong>Bẫy 1 — Tưởng <code>M₂</code> luôn đạt ở đầu mút phải <code>b</code>!</strong> Với hàm có <code>x</code> dưới mẫu như <code>f''(x) = 4 + 3/x²</code> (CK 2025.2 C1) hoặc <code>φ'(x) = 4/(9(2x+4)^(2/3))</code> (GK 2025.1 C2), đạo hàm <em>nghịch biến</em> nên MAX đạt ở <strong>đầu mút TRÁI <code>a</code></strong>! Luôn kiểm tra tính đơn điệu của <code>f', f''</code> trước khi thế số!</li>
    <li><strong>Bẫy 2 — Nhầm điểm chốt <code>d</code> với <code>x₀</code> trong Dây cung:</strong> <code>f(d)·f''(d) &gt; 0</code> quyết định điểm <strong>CỐ ĐỊNH <code>d</code></strong>, không phải <code>x₀</code>. Ví dụ GK 2025.1 C12: <code>f' &gt; 0, f'' &gt; 0, f(1.9) &gt; 0</code> → chọn <code>d = 1.9, x₀ = 1.7</code>.</li>
    <li><strong>Bẫy 3 — Đảo ngược công thức dừng lặp đơn:</strong> Muốn <code>[q/(1−q)]|xₙ − xₙ₋₁| ≤ ε</code> thì phải thỏa <code>|xₙ − xₙ₋₁| ≤ [(1 − q)/q]·ε</code> (nhiều bạn quên chia <code>q</code> và tưởng chỉ cần <code>|xₙ − xₙ₋₁| ≤ ε</code> — khi <code>q &gt; 0.5</code> thì <code>q/(1−q) &gt; 1</code> nên SAI hoàn toàn!).</li>
    <li><strong>Bẫy 4 — Kết luận <code>n</code> sai trong Chia đôi (GK 2025.1 C7):</strong> Chia đôi 3 lần trên <code>(2; 3)</code>: <code>x₁ = 2.5, x₂ = 2.75, x₃ = 2.625</code> và <code>Δx₃ = 1/2³ = 0.125</code> (KHÔNG phải <code>0.0625</code>).</li>
    <li><strong>Bẫy 5 — Dùng hàm không co khi biến đổi <code>x = φ(x)</code>:</strong> Ví dụ với <code>x³ − 4x − 11 = 0</code> trên <code>[2;3]</code>, rút <code>x = (x³−11)/4</code> cho <code>φ'(x) = 3x²/4 ∈ [3; 6.75] &gt; 1</code> (phân kỳ!). Phải rút ngược lại qua căn bậc 3: <code>φ(x) = ∛(4x + 11)</code> mới có <code>q ≈ 0.187 &lt; 1</code>!</li>
  </ul>`,
  summaryHtml: `<p><strong>Quy trình 5 bước ăn trọn 2đ PT phi tuyến:</strong> (1) Chứng minh KCLN: <code>f(a)f(b) &lt; 0</code> và dấu <code>f'</code> không đổi → (2) Xét dấu <code>f''</code>, lập bảng min/max tìm đúng <code>m₁, M₁, M₂</code> (cẩn thận hàm nghịch biến!) → (3) Chọn <code>x₀</code> (hoặc chốt <code>d</code>) theo <code>f·f'' &gt; 0</code> → (4) Viết rõ công thức sai số <code>(*)</code> → (5) Bấm máy bằng <strong>Casio 880 (<code>f(x)/g(x) + Ans</code> hoặc <code>Spreadsheet</code>)</strong>, chép đủ 7 chữ số thập phân và đóng khung <code>x* = xₙ ± Δxₙ</code>!</p>`
};
