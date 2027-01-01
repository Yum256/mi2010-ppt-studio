// Sổ tay Lý thuyết hiểu bản chất — Phần 3 (Chương 5: Bình phương tối thiểu, Chương 6: Tích phân số, Chương 7: Bài toán Cauchy ODE)
// Chiều sâu ngang ET2100 DSA Studio: bản chất, chứng minh/suy ra công thức, ví dụ chạy tay khớp đề thật, bảng so sánh, bẫy đề HUST & 9 sơ đồ SVG trực quan.
window.PPT_THEORY_DEEP = window.PPT_THEORY_DEEP || {};

// ---------- SVG CHƯƠNG 5: BÌNH PHƯƠNG TỐI THIỂU ----------
const SVG_LSQ_VS_INTERP = `
<div class="svg-box">
<svg viewBox="0 0 680 212" width="680" height="212" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh đa thức nội suy đi qua mọi điểm nhiễu (dao động mạnh) và đường hồi quy bình phương tối thiểu (mượt, sát xu thế)">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Vì sao dữ liệu đo có nhiễu PHẢI dùng Bình phương tối thiểu thay vì Nội suy?</text>

  <!-- Left: Interpolation overfitting -->
  <g transform="translate(26,34)">
    <rect x="0" y="0" width="298" height="146" rx="9" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.4"/>
    <text x="149" y="20" font-size="11.2" font-weight="800" fill="#b91c1c" text-anchor="middle">Nội suy Pₙ(x): Ép đi qua MỌI điểm</text>
    <line x1="22" y1="126" x2="278" y2="126" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="28" y1="30" x2="28" y2="132" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- Oscillating curve through noisy points -->
    <path d="M 46 108 C 68 140, 74 44, 96 68 C 118 92, 128 122, 148 80 C 168 38, 178 106, 200 72 C 222 38, 232 98, 258 46" fill="none" stroke="#dc2626" stroke-width="2.2"/>
    <circle cx="46" cy="108" r="4" fill="#0f172a"/>
    <circle cx="96" cy="68" r="4" fill="#0f172a"/>
    <circle cx="148" cy="80" r="4" fill="#0f172a"/>
    <circle cx="200" cy="72" r="4" fill="#0f172a"/>
    <circle cx="258" cy="46" r="4" fill="#0f172a"/>
    <text x="149" y="140" font-size="9.6" fill="#991b1b" text-anchor="middle">Gặp nhiễu nhỏ → đa thức uốn lượn dữ dội (overfit)!</text>
  </g>

  <!-- Right: LSQ -->
  <g transform="translate(356,34)">
    <rect x="0" y="0" width="298" height="146" rx="9" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.4"/>
    <text x="149" y="20" font-size="11.2" font-weight="800" fill="#065f46" text-anchor="middle">Bình phương tối thiểu: Bám XU THẾ chung</text>
    <line x1="22" y1="126" x2="278" y2="126" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="28" y1="30" x2="28" y2="132" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- Smooth line -->
    <line x1="38" y1="110" x2="266" y2="44" stroke="#047857" stroke-width="2.4"/>
    <!-- Vertical residuals r_i -->
    <line x1="46" y1="108" x2="46" y2="107.7" stroke="#d97706" stroke-width="2"/>
    <line x1="96" y1="68" x2="96" y2="93.2" stroke="#d97706" stroke-width="2" stroke-dasharray="3 2"/>
    <line x1="148" y1="80" x2="148" y2="78.2" stroke="#d97706" stroke-width="2"/>
    <line x1="200" y1="72" x2="200" y2="63.1" stroke="#d97706" stroke-width="2" stroke-dasharray="3 2"/>
    <line x1="258" y1="46" x2="258" y2="46.3" stroke="#d97706" stroke-width="2"/>
    <text x="108" y="84" font-size="9.5" font-weight="800" fill="#b45309">rᵢ = yᵢ − ŷᵢ</text>
    <circle cx="46" cy="108" r="4" fill="#0f172a"/>
    <circle cx="96" cy="68" r="4" fill="#0f172a"/>
    <circle cx="148" cy="80" r="4" fill="#0f172a"/>
    <circle cx="200" cy="72" r="4" fill="#0f172a"/>
    <circle cx="258" cy="46" r="4" fill="#0f172a"/>
    <text x="149" y="140" font-size="9.6" fill="#065f46" text-anchor="middle">Chấp nhận sai lệch dọc rᵢ nhỏ để tổng ∑rᵢ² cực tiểu</text>
  </g>

  <text x="340" y="202" font-size="10.2" fill="#475569" text-anchor="middle">Nội suy: số bậc = n (khớp điểm chính xác).  BPTT: chọn mô hình ít tham số (2–3 hệ số) để lọc nhiễu và dự báo!</text>
</svg>
</div>`;

const SVG_RESIDUAL_SQUARES = `
<div class="svg-box">
<svg viewBox="0 0 680 184" width="680" height="184" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Minh họa tổng diện tích các hình vuông sai số dọc (yᵢ − ŷᵢ)² trong phương pháp bình phương tối thiểu">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Ý nghĩa hình học của chữ "BÌNH PHƯƠNG TỐI THIỂU": Cực tiểu hóa tổng diện tích các ô vuông</text>

  <line x1="44" y1="152" x2="368" y2="152" stroke="#64748b" stroke-width="1.4"/>
  <line x1="54" y1="32" x2="54" y2="160" stroke="#64748b" stroke-width="1.4"/>

  <!-- Regression line y = -0.3x + 150 scaled -->
  <line x1="66" y1="138" x2="356" y2="48" stroke="#1d4ed8" stroke-width="2.4"/>

  <!-- Points & Residual squares -->
  <!-- P1: (96, 108) on line y=128.7 => r=20.7 -->
  <rect x="96" y="108" width="21" height="21" fill="#f59e0b" fill-opacity="0.28" stroke="#b45309" stroke-width="1.4"/>
  <circle cx="96" cy="108" r="4" fill="#0f172a"/>
  <!-- P2: (162, 128) on line y=108.2 => r=19.8 -->
  <rect x="142" y="108" width="20" height="20" fill="#f59e0b" fill-opacity="0.28" stroke="#b45309" stroke-width="1.4"/>
  <circle cx="162" cy="128" r="4" fill="#0f172a"/>
  <!-- P3: (224, 62) on line y=89 => r=27 -->
  <rect x="224" y="62" width="27" height="27" fill="#ef4444" fill-opacity="0.25" stroke="#b91c1c" stroke-width="1.5"/>
  <circle cx="224" cy="62" r="4" fill="#0f172a"/>
  <!-- P4: (312, 76) on line y=61.6 => r=14.4 -->
  <rect x="298" y="62" width="14" height="14" fill="#f59e0b" fill-opacity="0.28" stroke="#b45309" stroke-width="1.4"/>
  <circle cx="312" cy="76" r="4" fill="#0f172a"/>

  <text x="208" y="170" font-size="10" fill="#475569" text-anchor="middle">S = diện tích(□₁ + □₂ + □₃ + □₄) = ∑(yᵢ − ŷᵢ)² → min</text>

  <!-- Right explanation box -->
  <rect x="394" y="38" width="262" height="126" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="525" y="60" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">Vì sao bình phương thay vì |yᵢ − ŷᵢ|?</text>
  <text x="410" y="84" font-size="10.4" fill="#334155">1. Không triệt tiêu dấu (+ và − không tự khử)</text>
  <text x="410" y="106" font-size="10.4" fill="#334155">2. Khả vi trơn khắp nơi → đặt ∂S/∂c = 0</text>
  <text x="410" y="122" font-size="9.8" fill="#047857" font-weight="700">    ra ngay HỆ TUYẾN TÍNH 2×2 giải Cramer!</text>
  <text x="410" y="144" font-size="10.4" fill="#334155">3. Điểm lệch lớn bị phạt mạnh (bình phương)</text>
  <text x="410" y="157" font-size="9.4" fill="#64748b">    → kéo đường cong ưu tiên giảm sai số lớn nhất</text>
</svg>
</div>`;

const SVG_LSQ_LINEARIZATION = `
<div class="svg-box">
<svg viewBox="0 0 680 182" width="680" height="182" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Sơ đồ 4 bước tuyến tính hóa mô hình phi tuyến sang phương trình chuẩn và biến đổi ngược">
  <defs><marker id="lsqArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#1d4ed8"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Quy trình vàng 4 bước xử lý MỌI mô hình phi tuyến trong đề MI2010</text>

  <!-- Box 1 -->
  <rect x="20" y="42" width="142" height="78" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="91" y="63" font-size="10.8" font-weight="800" fill="#1e3a8a" text-anchor="middle">1. Tiền xử lý y</text>
  <text x="91" y="81" font-size="9.8" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">Trừ c: y − c</text>
  <text x="91" y="96" font-size="9.8" font-family="'Roboto Mono',monospace" fill="#b91c1c" text-anchor="middle">Nếu y&lt;0: nhân (−1)</text>
  <text x="91" y="111" font-size="9.8" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">Nghịch đảo: 1/y</text>

  <line x1="162" y1="81" x2="184" y2="81" stroke="#1d4ed8" stroke-width="2" marker-end="url(#lsqArr)"/>

  <!-- Box 2 -->
  <rect x="188" y="42" width="148" height="78" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.6"/>
  <text x="262" y="63" font-size="10.8" font-weight="800" fill="#b45309" text-anchor="middle">2. Tuyến tính hóa</text>
  <text x="262" y="83" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">Y = c₁φ₁(x) + c₂φ₂(x)</text>
  <text x="262" y="102" font-size="9.4" fill="#64748b" text-anchor="middle">Lấy ln hai vế với</text>
  <text x="262" y="114" font-size="9.4" fill="#64748b" text-anchor="middle">mũ aeᵇˣ / lũy thừa axᵇ</text>

  <line x1="336" y1="81" x2="358" y2="81" stroke="#1d4ed8" stroke-width="2" marker-end="url(#lsqArr)"/>

  <!-- Box 3 -->
  <rect x="362" y="42" width="144" height="78" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.6"/>
  <text x="434" y="63" font-size="10.8" font-weight="800" fill="#065f46" text-anchor="middle">3. Hệ chuẩn 2×2</text>
  <text x="434" y="82" font-size="9.9" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">Δ, Δ₁, Δ₂ (Cramer)</text>
  <text x="434" y="98" font-size="9.5" fill="#065f46" text-anchor="middle">hoặc Casio 880</text>
  <text x="434" y="112" font-size="9.5" fill="#065f46" font-weight="700" text-anchor="middle">2-Variable → a, b</text>

  <line x1="506" y1="81" x2="528" y2="81" stroke="#1d4ed8" stroke-width="2" marker-end="url(#lsqArr)"/>

  <!-- Box 4 -->
  <rect x="532" y="42" width="128" height="78" rx="9" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.6"/>
  <text x="596" y="63" font-size="10.8" font-weight="800" fill="#ffffff" text-anchor="middle">4. Đổi ngược!</text>
  <text x="596" y="82" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#dbeafe" text-anchor="middle">a = eᴬ (y&gt;0)</text>
  <text x="596" y="98" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#fef3c7" text-anchor="middle">a = −eᴬ (y&lt;0)</text>
  <text x="596" y="113" font-size="9.4" fill="#dbeafe" text-anchor="middle">Rồi cộng lại + c</text>

  <!-- Caution banner -->
  <rect x="40" y="136" width="600" height="34" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="340" y="157" font-size="10.4" font-weight="700" fill="#b91c1c" text-anchor="middle">CẢNH BÁO: Giữ tối thiểu 7 chữ số thập phân ở các tổng ∑φᵢφⱼ — làm tròn sớm sẽ làm Cramer Δ₁, Δ₂ sai lệch nặng!</text>
</svg>
</div>`;

window.PPT_THEORY_DEEP['lsq'] = {
  essence: `
    <p><strong>Xuất hiện ở 10/12 đề cuối kỳ (gần như chắc chắn 2đ!).</strong> Khác với <em>Nội suy</em> (bảng số liệu chính xác, ép đa thức bậc <code>n</code> đi qua tất cả điểm), trong <strong>Bình phương tối thiểu (BPTT)</strong> ta có bảng dữ liệu đo thực nghiệm mang nhiễu (thường 5–11 điểm) và biết trước dạng quy luật lý thuyết (ví dụ phân rã phóng xạ, tăng trưởng mũ, định luật lũy thừa).</p>
    <p><strong>Bài toán cốt lõi:</strong> Tìm các tham số <code>c₁, c₂</code> của hàm xấp xỉ <code>ŷ(x) = c₁φ₁(x) + c₂φ₂(x)</code> sao cho <strong>tổng bình phương sai lệch dọc</strong> <code>S(c₁, c₂) = ∑[yᵢ − (c₁φ₁(xᵢ) + c₂φ₂(xᵢ))]²</code> đạt giá trị nhỏ nhất!</p>
    ${SVG_LSQ_VS_INTERP}
  `,
  mechanics: `
    <h4>1. Suy ra hệ phương trình chuẩn 2×2 từ điều kiện cực trị</h4>
    ${SVG_RESIDUAL_SQUARES}
    <p>Xem <code>S(c₁, c₂) = ∑[yᵢ − c₁φ₁(xᵢ) − c₂φ₂(xᵢ)]²</code> là hàm bậc 2 theo hai biến <code>(c₁, c₂)</code>. Điểm cực tiểu bắt buộc thỏa <code>∂S/∂c₁ = 0</code> và <code>∂S/∂c₂ = 0</code>:</p>
    <div class="step-calc">
      ∂S/∂c₁ = −2 ∑ φ₁(xᵢ)·[yᵢ − c₁φ₁(xᵢ) − c₂φ₂(xᵢ)] = 0<br>
      ∂S/∂c₂ = −2 ∑ φ₂(xᵢ)·[yᵢ − c₁φ₁(xᵢ) − c₂φ₂(xᵢ)] = 0
    </div>
    <p>Chia hai vế cho <code>−2</code> và chuyển số hạng tự do sang phải, ta thu được <strong>hệ phương trình chuẩn (Normal Equations)</strong> cực kỳ đối xứng:</p>
    <div class="step-calc emerald">
      (∑φ₁²)·c₁ &nbsp;+&nbsp; (∑φ₁φ₂)·c₂ &nbsp;=&nbsp; ∑φ₁·Y<br>
      (∑φ₁φ₂)·c₁ &nbsp;+&nbsp; (∑φ₂²)·c₂ &nbsp;=&nbsp; ∑φ₂·Y
    </div>
    <p>Giải bằng <strong>quy tắc Cramer</strong>:</p>
    <div class="eq-line"><code>Δ = (∑φ₁²)(∑φ₂²) − (∑φ₁φ₂)², &nbsp; Δ₁ = (∑φ₁Y)(∑φ₂²) − (∑φ₁φ₂)(∑φ₂Y), &nbsp; Δ₂ = (∑φ₁²)(∑φ₂Y) − (∑φ₁Y)(∑φ₁φ₂)</code></div>
    <p><strong>Tại sao luôn là cực tiểu duy nhất?</strong> Theo bất đẳng thức Cauchy–Schwarz, <code>(∑φ₁²)(∑φ₂²) ≥ (∑φ₁φ₂)²</code> nên <code>Δ &gt; 0</code> (trừ khi hai cột <code>φ₁, φ₂</code> tỷ lệ với nhau!). Mặt <code>S(c₁, c₂)</code> là một <em>paraboloid mở lên trên</em> nên nghiệm Cramer luôn là cực tiểu toàn cục duy nhất.</p>

    <h4>2. Bảng tổng hợp MỌI phép tuyến tính hóa trong đề thi HUST (2018–2025)</h4>
    ${SVG_LSQ_LINEARIZATION}
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Dạng hàm đề bài</th><th>Đặt <code>Y</code></th><th><code>φ₁(x)</code></th><th><code>φ₂(x)</code></th><th>Quan hệ <code>c₁, c₂ → a, b</code></th><th class="left">Đề thật</th></tr></thead>
      <tbody>
        <tr><td class="left"><code>y = ae^(bx) + c</code> (<code>y &gt; c</code>)</td><td><code>ln(y − c)</code></td><td><code>1</code></td><td><code>x</code></td><td><code>a = e^(c₁), b = c₂</code></td><td class="left">2025.1 (+0.5), 2024.2 (+1), 2022.2 (−2)</td></tr>
        <tr><td class="left"><code>y = ae^(bx)</code> (<strong>toàn bộ <code>y &lt; 0</code></strong>)</td><td><strong><code>ln(−y)</code></strong></td><td><code>1</code></td><td><code>x</code></td><td><strong><code>a = −e^(c₁)</code></strong>, <code>b = c₂</code></td><td class="left">2019.1 Đ1 C2 (bẫy dấu!)</td></tr>
        <tr><td class="left"><code>y = be^(ax)</code> (đảo tên <code>a, b</code>!)</td><td><code>ln y</code></td><td><code>1</code></td><td><code>x</code></td><td><code>b = e^(c₁), a = c₂</code></td><td class="left">Đề phụ nhiều kỳ</td></tr>
        <tr><td class="left"><code>y = axᵇ</code> (<code>x, y &gt; 0</code>)</td><td><code>ln y</code></td><td><code>1</code></td><td><code>ln x</code></td><td><code>a = e^(c₁), b = c₂</code></td><td class="left">2021.2 C2</td></tr>
        <tr><td class="left"><code>y = b(x − 1)ᵃ</code> (<code>x &gt; 1, y &gt; 0</code>)</td><td><code>ln y</code></td><td><code>1</code></td><td><code>ln(x − 1)</code></td><td><code>b = e^(c₁), a = c₂</code></td><td class="left">2022.1 C2</td></tr>
        <tr><td class="left"><code>y = (ax + b)⁻¹</code></td><td><code>1 / y</code></td><td><code>x</code></td><td><code>1</code></td><td><code>a = c₁, b = c₂</code> (trực tiếp!)</td><td class="left">2023.2 Đ1 C2</td></tr>
        <tr><td class="left"><code>y = ax² + b/x</code></td><td><code>y</code></td><td><code>x²</code></td><td><code>1/x</code></td><td><code>a = c₁, b = c₂</code> (trực tiếp!)</td><td class="left">2018.1 Đ1 C2</td></tr>
        <tr><td class="left"><code>y = ax² + b/x²</code></td><td><code>y</code></td><td><code>x²</code></td><td><code>1/x²</code></td><td><code>a = c₁, b = c₂</code> (trực tiếp!)</td><td class="left">2023.1 Đ2 C1</td></tr>
        <tr><td class="left"><code>y = ax² + b</code></td><td><code>y</code></td><td><code>x²</code></td><td><code>1</code></td><td><code>a = c₁, b = c₂</code> (trực tiếp!)</td><td class="left">2020.1 Đ1 C1</td></tr>
        <tr><td class="left"><code>y = a + b·ln x</code></td><td><code>y</code></td><td><code>1</code></td><td><code>ln x</code></td><td><code>a = c₁, b = c₂</code></td><td class="left">Thường gặp kiểm tra nhanh</td></tr>
        <tr><td class="left"><code>y = a/(x + b)</code></td><td><code>1/y</code></td><td><code>x</code></td><td><code>1</code></td><td><code>a = 1/c₁, b = c₂/c₁</code></td><td class="left">Biến đổi <code>1/y = (1/a)x + b/a</code></td></tr>
      </tbody>
    </table></div>
    <p><em>Lưu ý mẹo nhỏ với dạng <strong>tuyến tính trực tiếp</strong> (<code>ax²+b/x</code>, <code>ax²+b/x²</code>, <code>(ax+b)⁻¹</code>):</em> Không cần lấy <code>ln</code>, cũng không có bước <code>e^A</code> — nhớ chú ý cột <code>φ₁</code> KHÔNG phải lúc nào cũng là <code>1</code>! Do đó phải lập đủ <code>∑φ₁²</code> (chứ không phải <code>n</code>!).</p>

    <h4>3. Ví dụ chạy tay đầy đủ (1): Mô hình có hằng số cộng (CK 2025.1 Đ1 C3)</h4>
    <p><strong>Đề:</strong> Tìm <code>y = ae^(bx) + 0.5</code> từ 6 điểm <code>x = [1, 1.1, 1.2, 1.3, 1.4, 1.5]</code>, <code>y = [3.7, 4.0, 4.4, 4.8, 5.4, 5.8]</code>.</p>
    <ol>
      <li>Chuyển vế trước khi lấy log: <code>y − 0.5 = ae^(bx) ⇒ Y = ln(y − 0.5) = A + bx</code> (<code>A = ln a, φ₁ = 1, φ₂ = x</code>).</li>
      <li>Lập bảng 6 dòng (mỗi số giữ 7 chữ số thập phân):
        <div class="table-scroll"><table class="ppt-table compact">
          <thead><tr><th>i</th><th>xᵢ</th><th>yᵢ</th><th>Yᵢ = ln(yᵢ−0.5)</th><th>xᵢ²</th><th>xᵢ·Yᵢ</th></tr></thead>
          <tbody>
            <tr><td>1</td><td>1.0</td><td>3.7</td><td>1.1631508</td><td>1.00</td><td>1.1631508</td></tr>
            <tr><td>2</td><td>1.1</td><td>4.0</td><td>1.2527630</td><td>1.21</td><td>1.3780393</td></tr>
            <tr><td>3</td><td>1.2</td><td>4.4</td><td>1.3609766</td><td>1.44</td><td>1.6331719</td></tr>
            <tr><td>4</td><td>1.3</td><td>4.8</td><td>1.4586150</td><td>1.69</td><td>1.8961995</td></tr>
            <tr><td>5</td><td>1.4</td><td>5.4</td><td>1.5892352</td><td>1.96</td><td>2.2249293</td></tr>
            <tr><td>6</td><td>1.5</td><td>5.8</td><td>1.6677068</td><td>2.25</td><td>2.5015602</td></tr>
            <tr class="sum-row"><td>Σ</td><td>7.5000000</td><td>—</td><td>8.4924474</td><td>9.5500000</td><td>10.7970510</td></tr>
          </tbody>
        </table></div>
      </li>
      <li>Giải hệ chuẩn Cramer (<code>∑1² = 6</code>):
        <div class="step-calc">
          6·A + 7.5·b = 8.4924474 &nbsp;|&nbsp; 7.5·A + 9.55·b = 10.7970510<br>
          Δ = 6×9.55 − 7.5² = <strong>1.0500000</strong><br>
          Δ₁ = 8.4924474×9.55 − 7.5×10.7970510 = <strong>0.1249901</strong> ⇒ A = 0.1190382<br>
          Δ₂ = 6×10.7970510 − 8.4924474×7.5 = <strong>1.0889506</strong> ⇒ b = 1.0370958
        </div>
      </li>
      <li>Đổi ngược: <code>a = e^(0.1190382) = 1.1264129</code> ⇒ <strong><code>y = 1.1264129·e^(1.0370958x) + 0.5</code></strong>.</li>
      <li><strong>Kiểm tra phần dư tại 6 điểm:</strong> <code>rᵢ = yᵢ − ŷᵢ = [0.0224, −0.0249, −0.0101, −0.0373, 0.0887, −0.0371]</code> — dao động đều quanh 0, lệch lớn nhất chưa tới 0.09 (chắc chắn đúng 100%!).</li>
    </ol>

    <h4>4. Ví dụ chạy tay (2): Bẫy kinh điển toàn bộ y &lt; 0 (CK 2019.1 Đ1 C2)</h4>
    <p>Khi bảng cho <code>y = [−1.38, −2.57, …, −8.47]</code> và hỏi <code>y = ae^(bx)</code>, nhiều bạn bấm <code>ln(−1.38)</code> thấy máy báo <code>Math ERROR</code> rồi bó tay! Cách xử lý chuẩn:</p>
    <div class="step-calc emerald">
      Vì <code>e^(bx) &gt; 0</code> với mọi <code>x</code> nên <code>y &lt; 0 ⇔ a &lt; 0</code>.<br>
      Nhân (−1) hai vế: <strong>−y = (−a)·e^(bx) &gt; 0</strong> ⇒ lấy log: <strong>Y = ln(−y) = ln(−a) + bx = A + bx</strong>.<br>
      Với 9 điểm của CK 2019.1 Đ1 C2: <code>Δ = 9.2000000, Δ₁ = −16.7775951, Δ₂ = 14.7589069</code><br>
      ⇒ <code>A = −1.8236516, b = 1.6042290</code> ⇒ <strong>a = −e^(−1.8236516) = −0.1614352</strong> (nhớ dấu TRỪ!)
    </div>

    <h4>5. Vì sao lấy ln(y) chỉ xấp xỉ bài toán BPTT gốc? (Hiểu sâu bản chất!)</h4>
    <p>Khi ta tối thiểu hóa <code>∑(ln yᵢ − A − bxᵢ)²</code>, theo xấp xỉ vi phân <code>ln yᵢ − ln ŷᵢ ≈ (yᵢ − ŷᵢ)/yᵢ</code> — nghĩa là tuyến tính hóa bằng <code>ln</code> thực chất cực tiểu hóa <strong>tổng bình phương sai số TƯƠNG ĐỐI</strong> thay vì sai số tuyệt đối <code>∑(yᵢ − ŷᵢ)²</code>. Vì vậy hai cách cho hệ số hơi khác nhau, nhưng trong chương trình MI2010, chuẩn chấm điểm <strong>LUÔN dùng cách tuyến tính hóa</strong> (vì giải hệ phi tuyến bằng Newton nhiều biến không nằm trong yêu cầu đề thi).</p>
    <p><strong>Mẹo Casio fx-880BTG:</strong> Vào <code>Statistics → 2-Variable</code>, đặt <code>Frequency = Off</code> (bắt buộc!), nhập <code>X = φ₂(xᵢ), Y = Yᵢ</code> → <code>TOOLS → Reg Results</code> ra ngay <code>a (= c₁), b (= c₂)</code>; rồi mở <code>2-Variable Calc</code> chép sạch <code>n, ∑x, ∑x², ∑y, ∑xy</code> vào bảng bài thi!</p>
  `,
  traps: `<ul>
    <li><strong>Bẫy 1 — Quên dấu trừ khi <code>y &lt; 0</code> (CK 2019.1 Đ1 C2):</strong> Cả bước đặt <code>Y = ln(−y)</code> lẫn bước kết luận <code>a = −e^A</code> đều phải có dấu âm! Đổi xong thử thay <code>x = 1.5</code>: nếu <code>ŷ</code> ra số dương là sai ngay.</li>
    <li><strong>Bẫy 2 — Lấy <code>ln(y)</code> trước rồi mới trừ hằng số <code>c</code>:</strong> Với <code>y = ae^(bx) + 0.5</code> hoặc <code>ae^(bx) − 2</code> (CK 2022.2), bắt buộc chuyển vế thành <code>y − 0.5</code> (hoặc <code>y + 2</code>!) rồi mới lấy <code>ln</code>! (Chú ý với <code>−2</code> mà bảng có <code>y = −0.641</code>, thì <code>y + 2 = 1.359 &gt; 0</code> nên lấy <code>ln</code> hoàn toàn hợp lệ!)</li>
    <li><strong>Bẫy 3 — Quên đổi ngược <code>a = e^A</code>:</strong> Rất nhiều bạn giải xong <code>A = 0.1190382</code> rồi kết luận luôn <code>y = 0.1190382·e^(1.037x) + 0.5</code> — mất thẳng 0.5đ oan uổng!</li>
    <li><strong>Bẫy 4 — Trộn thứ tự <code>a, b</code> trên Casio fx-880BTG:</strong> Trong chế độ hồi quy <code>y = a + bx</code> của Casio, <code>a</code> là hệ số đứng với <code>1</code> (hệ số tự do), còn <code>b</code> đứng với <code>x</code>. Nếu đề viết <code>y = b(x − 1)ᵃ</code> hay <code>y = be^(ax)</code> thì <code>a, b</code> của máy BỊ ĐẢO NGƯỢC với đề!</li>
    <li><strong>Bẫy 5 — Làm tròn sớm các tổng <code>∑x², ∑xY</code> chỉ còn 2–3 chữ số thập phân:</strong> Nhìn phép tính <code>Δ₁ = 8.4924474×9.55 − 7.5×10.7970510 = 0.1249901</code> (81.1029 − 80.9779!): hai số ~81 trừ nhau chỉ còn 0.12! Làm tròn ở chữ số thứ 2 là <code>Δ₁</code> sai tới <strong>20–50%</strong> (hiện tượng khử mất chữ số)!</li>
    <li><strong>Bẫy 6 — Nhầm <code>∑φ₁² = n</code> khi <code>φ₁ ≠ 1</code>:</strong> Với <code>y = ax² + b/x</code>, <code>φ₁ = x²</code> nên <code>∑φ₁² = ∑x⁴</code> chứ KHÔNG phải số lượng điểm <code>n</code>!</li>
  </ul>`,
  summaryHtml: `
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Nhóm mô hình</th><th>Phép biến đổi nhanh</th><th>Hệ số cuối cùng</th></tr></thead>
      <tbody>
        <tr><td class="left">Mũ <code>ae^(bx) + c</code></td><td><code>Y = ln(±(y − c))</code>, <code>X = x</code></td><td><code>a = ±e^A, b = B</code></td></tr>
        <tr><td class="left">Lũy thừa <code>axᵇ</code> / <code>b(x−1)ᵃ</code></td><td><code>Y = ln y</code>, <code>X = ln x</code> (hoặc <code>ln(x−1)</code>)</td><td>Hệ số đứng 1 qua <code>e^(·)</code></td></tr>
        <tr><td class="left">Hữu tỷ <code>(ax + b)⁻¹</code></td><td><code>Y = 1/y</code>, <code>X = x</code></td><td><code>a = B, b = A</code> (không <code>exp</code>)</td></tr>
        <tr><td class="left">Tổ hợp <code>ax² + b/xᵏ</code></td><td><code>φ₁ = x², φ₂ = x⁻ᵏ</code> (trực tiếp)</td><td>Cramer trực tiếp ra <code>a, b</code></td></tr>
      </tbody>
    </table></div>
    <p><strong>Quy trình 5 bước ăn trọn 2đ BPTT:</strong> (1) Chuyển vế / xử lý dấu <code>y &lt; 0</code> → viết rõ <code>Y, φ₁, φ₂</code> → (2) Lập bảng tính, chép tổng <strong>7 chữ số</strong> (dùng Casio <code>2-Variable Calc</code> khi <code>φ₁ = 1</code>) → (3) Viết hệ chuẩn 2×2 &amp; tính rõ <code>Δ, Δ₁, Δ₂</code> → (4) Đổi ngược <code>a = ±e^A</code> (nếu có) và đóng khung hàm <code>y = …</code> → (5) <strong>Thay thử 1 điểm <code>xᵢ</code> đầu + 1 điểm cuối</strong> vào hàm vừa tìm: phải xấp xỉ <code>yᵢ</code> gốc (lệch &lt; vài %).</p>`
};

// ---------- SVG CHƯƠNG 6: TÍCH PHÂN SỐ ----------
const SVG_TRAP_SIMP = `
<div class="svg-box">
<svg viewBox="0 0 680 212" width="680" height="212" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh trực quan công thức Hình thang (nối dây cung bậc 1) và công thức Simpson (nội suy parabol bậc 2)">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Bản chất của Tích phân số: Thay đường cong f(x) bằng đa thức bậc thấp rồi lấy diện tích chính xác</text>

  <!-- Left: Trapezoid -->
  <g transform="translate(24,34)">
    <rect x="0" y="0" width="302" height="148" rx="9" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.4"/>
    <text x="151" y="20" font-size="11.2" font-weight="800" fill="#1d4ed8" text-anchor="middle">Hình thang (P₁ — đường thẳng nối 2 đầu)</text>
    <line x1="22" y1="126" x2="280" y2="126" stroke="#64748b" stroke-width="1.3"/>
    <!-- Filled trapezoid area -->
    <polygon points="56,126 56,96 246,42 246,126" fill="#bfdbfe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2"/>
    <!-- True convex curve bowing below/above -->
    <path d="M 56 96 Q 168 96 246 42" fill="none" stroke="#0f172a" stroke-width="2.4"/>
    <!-- Error region label -->
    <text x="160" y="72" font-size="9.5" font-weight="700" fill="#b91c1c" text-anchor="middle">khoảng sai số O(h³)/ô</text>
    <circle cx="56" cy="96" r="4" fill="#1d4ed8"/><circle cx="246" cy="42" r="4" fill="#1d4ed8"/>
    <text x="56" y="140" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">x₀</text>
    <text x="246" y="140" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">x₁ = x₀+h</text>
    <text x="151" y="140" font-size="9.8" font-family="'Roboto Mono',monospace" fill="#1e3a8a" text-anchor="middle">S = (h/2)(y₀ + y₁)</text>
  </g>

  <!-- Right: Simpson -->
  <g transform="translate(354,34)">
    <rect x="0" y="0" width="302" height="148" rx="9" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.4"/>
    <text x="151" y="20" font-size="11.2" font-weight="800" fill="#065f46" text-anchor="middle">Simpson (P₂ — parabol qua 3 điểm x₀, x₁, x₂)</text>
    <line x1="22" y1="126" x2="280" y2="126" stroke="#64748b" stroke-width="1.3"/>
    <!-- Parabolic fill nearly identical to true curve -->
    <path d="M 56 126 L 56 96 Q 160 95 246 42 L 246 126 Z" fill="#a7f3d0" fill-opacity="0.65" stroke="#047857" stroke-width="2"/>
    <path d="M 56 96 Q 162 96 246 42" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="5 3"/>
    <circle cx="56" cy="96" r="4" fill="#047857"/><circle cx="151" cy="81" r="4.5" fill="#b45309"/><circle cx="246" cy="42" r="4" fill="#047857"/>
    <text x="151" y="68" font-size="9.5" font-weight="800" fill="#065f46" text-anchor="middle">ô ôm sát đường cong!</text>
    <text x="56" y="140" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">x₀</text>
    <text x="151" y="140" font-size="9.8" font-family="'Roboto Mono',monospace" fill="#065f46" text-anchor="middle">(h/3)(y₀+4y₁+y₂)</text>
    <text x="246" y="140" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">x₂</text>
  </g>

  <text x="340" y="201" font-size="10.2" fill="#475569" text-anchor="middle">Hình thang: đúng chính xác với đa thức bậc ≤ 1 (đoạn n bất kỳ).   Simpson: đúng tới ĐA THỨC BẬC 3 (!) (bắt buộc n chẵn).</text>
</svg>
</div>`;

const SVG_SIMP_WEIGHTS = `
<div class="svg-box">
<svg viewBox="0 0 680 174" width="680" height="174" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Sơ đồ gộp hệ số 1-4-2-4-2-4-1 trong công thức Simpson ghép n=6 đoạn">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Tại sao hệ số Simpson ghép lại là 1 — 4 — 2 — 4 — 2 — 4 — 1? (Ví dụ n = 6 đoạn)</text>

  <!-- 3 parabolic pair brackets -->
  <rect x="64" y="34" width="176" height="22" rx="6" fill="#dbeafe" stroke="#1d4ed8"/>
  <text x="152" y="49" font-size="9.8" font-weight="800" fill="#1e3a8a" text-anchor="middle">Parabol 1: [1, 4, 1]</text>
  <rect x="252" y="34" width="176" height="22" rx="6" fill="#d1fae5" stroke="#047857"/>
  <text x="340" y="49" font-size="9.8" font-weight="800" fill="#065f46" text-anchor="middle">Parabol 2: [1, 4, 1]</text>
  <rect x="440" y="34" width="176" height="22" rx="6" fill="#fef3c7" stroke="#b45309"/>
  <text x="528" y="49" font-size="9.8" font-weight="800" fill="#b45309" text-anchor="middle">Parabol 3: [1, 4, 1]</text>

  <!-- Weight badges for y0..y6 -->
  <g font-family="'Roboto Mono',monospace" text-anchor="middle">
    <!-- y0 -->
    <rect x="52" y="72" width="44" height="44" rx="8" fill="#1d4ed8"/>
    <text x="74" y="99" font-size="18" font-weight="800" fill="#fff">1</text>
    <text x="74" y="132" font-size="10.5" font-weight="700" fill="#334155">y₀</text>
    <text x="74" y="145" font-size="8.8" fill="#64748b">biên</text>
    <!-- y1 -->
    <rect x="140" y="72" width="44" height="44" rx="8" fill="#b45309"/>
    <text x="162" y="99" font-size="18" font-weight="800" fill="#fff">4</text>
    <text x="162" y="132" font-size="10.5" font-weight="700" fill="#b45309">y₁</text>
    <text x="162" y="145" font-size="8.8" fill="#b45309">lẻ</text>
    <!-- y2 -->
    <rect x="228" y="72" width="44" height="44" rx="8" fill="#047857"/>
    <text x="250" y="99" font-size="18" font-weight="800" fill="#fff">2</text>
    <text x="250" y="132" font-size="10.5" font-weight="700" fill="#065f46">y₂</text>
    <text x="250" y="145" font-size="8.8" fill="#065f46">1 + 1 = 2</text>
    <!-- y3 -->
    <rect x="316" y="72" width="44" height="44" rx="8" fill="#b45309"/>
    <text x="338" y="99" font-size="18" font-weight="800" fill="#fff">4</text>
    <text x="338" y="132" font-size="10.5" font-weight="700" fill="#b45309">y₃</text>
    <text x="338" y="145" font-size="8.8" fill="#b45309">lẻ</text>
    <!-- y4 -->
    <rect x="404" y="72" width="44" height="44" rx="8" fill="#047857"/>
    <text x="426" y="99" font-size="18" font-weight="800" fill="#fff">2</text>
    <text x="426" y="132" font-size="10.5" font-weight="700" fill="#065f46">y₄</text>
    <text x="426" y="145" font-size="8.8" fill="#065f46">1 + 1 = 2</text>
    <!-- y5 -->
    <rect x="492" y="72" width="44" height="44" rx="8" fill="#b45309"/>
    <text x="514" y="99" font-size="18" font-weight="800" fill="#fff">4</text>
    <text x="514" y="132" font-size="10.5" font-weight="700" fill="#b45309">y₅</text>
    <text x="514" y="145" font-size="8.8" fill="#b45309">lẻ</text>
    <!-- y6 -->
    <rect x="580" y="72" width="44" height="44" rx="8" fill="#1d4ed8"/>
    <text x="602" y="99" font-size="18" font-weight="800" fill="#fff">1</text>
    <text x="602" y="132" font-size="10.5" font-weight="700" fill="#334155">y₆</text>
    <text x="602" y="145" font-size="8.8" fill="#64748b">biên</text>
  </g>
  <text x="340" y="166" font-size="10" fill="#475569" text-anchor="middle">Điểm chẵn ở giữa (y₂, y₄) được đếm 2 lần do nằm chung ranh giới 2 cặp parabol → hệ số 1+1 = 2! Hệ số ngoài luôn là h/3.</text>
</svg>
</div>`;

// Exact log10 error plot for ∫₀¹ x²eˣ dx across n = 2, 4, 8, 16, 32
// y-axis: log10(err) from -7 (bottom y=162) to 0 (top y=40), scale = 17.43 px per decade
// Trap errs: 1.674e-1 (-0.776 -> 53.5), 4.231e-2 (-1.374 -> 63.9), 1.061e-2 (-1.974 -> 74.4), 2.654e-3 (-2.576 -> 84.9), 6.636e-4 (-3.178 -> 95.4)
// Simp errs: 9.552e-3 (-2.020 -> 75.2), 6.264e-4 (-3.203 -> 95.8), 3.963e-5 (-4.402 -> 116.7), 2.484e-6 (-5.605 -> 137.7), 1.554e-7 (-6.808 -> 158.7)
const SVG_CONVERGENCE_N = `
<div class="svg-box">
<svg viewBox="0 0 680 198" width="680" height="198" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Biểu đồ sai số thực tế thang log của Hình thang O(h^2) và Simpson O(h^4) cho tích phân ∫₀¹ x²eˣ dx">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Tốc độ giảm sai số thực tế trên ∫₀¹ x²eˣ dx (tăng n gấp đôi: Hình thang ÷4, Simpson ÷16!)</text>

  <!-- Gridlines (log10: 0, -2, -4, -6) -->
  <g stroke="#e2e8f0" stroke-width="1">
    <line x1="90" y1="40" x2="540" y2="40"/>
    <line x1="90" y1="74.9" x2="540" y2="74.9"/>
    <line x1="90" y1="109.7" x2="540" y2="109.7"/>
    <line x1="90" y1="144.6" x2="540" y2="144.6"/>
  </g>
  <!-- Axes -->
  <line x1="90" y1="36" x2="90" y2="164" stroke="#64748b" stroke-width="1.4"/>
  <line x1="90" y1="164" x2="546" y2="164" stroke="#64748b" stroke-width="1.4"/>

  <!-- Y labels -->
  <g font-family="'Roboto Mono',monospace" font-size="9.5" fill="#475569" text-anchor="end">
    <text x="82" y="43">10⁰</text>
    <text x="82" y="78">10⁻²</text>
    <text x="82" y="113">10⁻⁴</text>
    <text x="82" y="148">10⁻⁶</text>
  </g>
  <!-- X labels (n = 2, 4, 8, 16, 32 at x = 130, 225, 320, 415, 510) -->
  <g font-family="'Roboto Mono',monospace" font-size="10" fill="#334155" text-anchor="middle" font-weight="700">
    <text x="130" y="179">n=2</text>
    <text x="225" y="179">n=4</text>
    <text x="320" y="179">n=8</text>
    <text x="415" y="179">n=16</text>
    <text x="510" y="179">n=32</text>
  </g>

  <!-- Trapezoidal curve -->
  <polyline points="130,53.5 225,63.9 320,74.4 415,84.9 510,95.4" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
  <g fill="#1d4ed8">
    <circle cx="130" cy="53.5" r="4"/><circle cx="225" cy="63.9" r="4"/><circle cx="320" cy="74.4" r="4"/><circle cx="415" cy="84.9" r="4"/><circle cx="510" cy="95.4" r="4"/>
  </g>
  <text x="518" y="99" font-size="9.6" font-weight="700" fill="#1d4ed8">6.6×10⁻⁴</text>

  <!-- Simpson curve -->
  <polyline points="130,75.2 225,95.8 320,116.7 415,137.7 510,158.7" fill="none" stroke="#047857" stroke-width="2.5"/>
  <g fill="#047857">
    <circle cx="130" cy="75.2" r="4"/><circle cx="225" cy="95.8" r="4"/><circle cx="320" cy="116.7" r="4"/><circle cx="415" cy="137.7" r="4"/><circle cx="510" cy="158.7" r="4"/>
  </g>
  <text x="518" y="160" font-size="9.6" font-weight="700" fill="#047857">1.6×10⁻⁷</text>

  <!-- Legend box -->
  <rect x="556" y="42" width="112" height="62" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="566" y1="62" x2="588" y2="62" stroke="#1d4ed8" stroke-width="2.5"/>
  <text x="594" y="65" font-size="10" font-weight="700" fill="#1d4ed8">Hình thang</text>
  <line x1="566" y1="86" x2="588" y2="86" stroke="#047857" stroke-width="2.5"/>
  <text x="594" y="89" font-size="10" font-weight="700" fill="#047857">Simpson</text>

  <text x="320" y="193" font-size="9.8" fill="#475569" text-anchor="middle">Tại cùng n = 32 đoạn, Simpson chính xác hơn Hình thang hơn 4 200 LẦN!</text>
</svg>
</div>`;

window.PPT_THEORY_DEEP['integral'] = {
  essence: `
    <p><strong>Xuất hiện ở 10/12 đề cuối kỳ!</strong> Công thức Newton–Leibniz <code>∫ₐᵇ f(x)dx = F(b) − F(a)</code> chỉ hoạt động khi ta tìm được nguyên hàm sơ cấp. Với các hàm kinh điển như <code>e^(−x²)</code>, <code>e^(sin x)</code>, <code>(x+2)/ln(x+2)</code> — hoặc khi đề chỉ cho một <strong>bảng rời rạc</strong> không có công thức (như CK 2025.2 Đ1 C3) — giải tích hoàn toàn bó tay!</p>
    <p><strong>Ý tưởng cốt lõi cực đẹp:</strong> Chia <code>[a; b]</code> thành <code>n</code> đoạn nhỏ đều nhau với bước <code>h = (b − a)/n</code>. Trên mỗi mảnh nhỏ, thay đường cong <code>f(x)</code> bằng đa thức nội suy bậc thấp (bậc 1 → <strong>Hình thang</strong>, bậc 2 → <strong>Simpson</strong>) rồi lấy tích phân chính xác của đa thức đó.</p>
    ${SVG_TRAP_SIMP}
  `,
  mechanics: `
    <h4>1. Suy ra công thức Hình thang &amp; Simpson (Hiểu để không bao giờ quên hệ số!)</h4>
    <ul>
      <li><strong>Hình thang (ghép <code>n</code> đoạn thẳng, <code>n</code> bất kỳ):</strong> Trên mỗi đoạn <code>[xᵢ, xᵢ₊₁]</code>, diện tích hình thang là <code>(h/2)(yᵢ + yᵢ₊₁)</code>. Cộng từ <code>i = 0</code> đến <code>n − 1</code>: hai biên xuất hiện 1 lần, mọi điểm trong xuất hiện 2 lần!
        <div class="eq-line"><code>I ≈ (h/2)·[ y₀ + yₙ + 2(y₁ + y₂ + … + yₙ₋₁) ] &nbsp;&nbsp;|&nbsp;&nbsp; ΔI ≤ M₂(b − a)³ / (12n²) = M₂(b − a)h² / 12</code></div>
        trong đó <code>M₂ = max<sub>[a,b]</sub>|f''(x)|</code>.
      </li>
      <li><strong>Simpson 1/3 (ghép <code>m = n/2</code> cặp parabol, BẮT BUỘC <code>n</code> chẵn!):</strong> Đặt gốc tại điểm giữa <code>x₁</code> với <code>t ∈ [−h, h]</code>. Đa thức Lagrange bậc 2 qua 3 điểm <code>(−h, y₀), (0, y₁), (h, y₂)</code> có tích phân:
        <div class="step-calc">∫<sub>−h</sub><sup>h</sup> [y₀·t(t−h)/(2h²) − y₁·(t²−h²)/h² + y₂·t(t+h)/(2h²)] dt = <strong>(h/3)·(y₀ + 4y₁ + y₂)</strong></div>
        Cộng <code>m = n/2</code> cặp liền nhau (xem sơ đồ dưới), các điểm chẵn ở giữa được cộng <code>1 + 1 = 2</code>!
        <div class="eq-line"><code>I ≈ (h/3)·[ y₀ + yₙ + 4∑<sub>lẻ</sub> yᵢ + 2∑<sub>chẵn trong</sub> yᵢ ] &nbsp;&nbsp;|&nbsp;&nbsp; ΔI ≤ M₄(b − a)⁵ / (180n⁴) = M₄(b − a)h⁴ / 180</code></div>
        trong đó <code>M₄ = max<sub>[a,b]</sub>|f⁽⁴⁾(x)|</code>. <strong>Điều kỳ diệu:</strong> Simpson không chỉ đúng cho bậc 2 mà đúng cả cho <strong>đa thức bậc 3</strong> (vì hàm lẻ <code>t³</code> tích phân trên <code>[−h, h]</code> bằng 0!), nên sai số nhảy vọt lên bậc <strong><code>O(h⁴)</code></strong>!
      </li>
    </ul>
    ${SVG_SIMP_WEIGHTS}

    <h4>2. Vì sao Simpson đánh bại hoàn toàn Hình thang khi n tăng?</h4>
    ${SVG_CONVERGENCE_N}

    <h4>3. Công thức giải ngược tìm số đoạn tối thiểu n để đạt sai số ε</h4>
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Phương pháp</th><th>Bất phương trình gốc</th><th>Công thức giải ra <code>n</code></th><th>Quy tắc làm tròn</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Hình thang</strong></td><td><code>M₂(b−a)³/(12n²) ≤ ε</code></td><td><code>n ≥ √[ M₂(b−a)³ / (12ε) ]</code></td><td>Làm tròn <strong>LÊN</strong> số nguyên (<code>ceil</code>)</td></tr>
        <tr><td class="left"><strong>Simpson</strong></td><td><code>M₄(b−a)⁵/(180n⁴) ≤ ε</code></td><td><code>n ≥ ⁴√[ M₄(b−a)⁵ / (180ε) ]</code></td><td>Làm tròn <strong>LÊN số nguyên CHẴN</strong>!</td></tr>
      </tbody>
    </table></div>
    <p>Nếu đề nói <em>"<code>k</code> chữ số đáng tin sau dấu phẩy"</em> → lấy <strong><code>ε = 0.5 × 10⁻ᵏ</code></strong> (VD 3 chữ số sau dấu phẩy: <code>ε = 0.5 × 10⁻³ = 0.0005</code>).</p>

    <h4>4. Ba ví dụ chạy tay điển hình phủ trọn mọi biến thể đề HUST</h4>
    <ul>
      <li><strong>Ví dụ 1 — Simpson có công thức hàm + Quy tắc Leibniz tính <code>M₄</code> (CK 2025.1 Đ1 C4):</strong> Tính <code>I = ∫₀¹ x²eˣ dx, h = 0.25</code> (<code>n = 4</code> chẵn).
        <div class="step-calc">
          • Bảng giá trị: <code>y₀=0, y₁=0.0802516, y₂=0.4121803, y₃=1.1908125, y₄=2.7182818</code><br>
          • <code>I ≈ (0.25/3)·[0 + 2.7182818 + 4(0.0802516 + 1.1908125) + 2(0.4121803)] = <strong>0.7189082</strong></code><br>
          • <strong>Mẹo Leibniz:</strong> <code>(x²·eˣ)⁽⁴⁾ = (x² + 8x + 12)eˣ</code> (mỗi lần đạo hàm thêm <code>2x</code> rồi <code>+2</code> vào hệ số: <code>(x²+2x) → (x²+4x+2) → (x²+6x+6) → (x²+8x+12)</code>!)<br>
          • Hàm tăng ngặt trên <code>[0,1]</code> ⇒ <code>M₄ = 21e ≈ 57.0839184</code> ⇒ <code>ΔI ≤ 57.0839184·1·(0.25)⁴/180 = <strong>0.0012388</strong></code><br>
          • Kiểm chứng giá trị thật <code>e − 2 = 0.7182818</code>: lệch thực tế <code>0.0006264 ≤ 0.0012388</code> ✓
        </div>
      </li>
      <li><strong>Ví dụ 2 — Simpson trên bảng rời rạc (CK 2025.2 Đ1 C3):</strong> Cho 7 mốc <code>x = 1, 1.5, 2, 2.5, 3, 3.5, 4</code> (<code>n = 6</code> chẵn, <code>h = 0.5</code>), <code>y = [0, 0.811, 1.386, 1.833, 2.198, 2.506, 2.772]</code>:
        <div class="step-calc emerald">
          <code>I ≈ (0.5/3)·[0 + 2.772 + 4(0.811 + 1.833 + 2.506) + 2(1.386 + 2.198)] = (0.5/3)·30.540 = <strong>5.09</strong></code><br>
          <em>(Với bảng rời rạc không biết công thức <code>f</code>, đề chỉ yêu cầu tính xấp xỉ <code>I</code>, không yêu cầu tìm <code>M₄</code>!)</em>
        </div>
      </li>
      <li><strong>Ví dụ 3 — Bẫy <code>M₂</code> đạt cực đại tại biên TRÁI (CK 2022.2 Đ1 C3):</strong> Tính <code>∫₋₁⁰ 1.5e^(−(x+1)²) dx</code>. Đặt <code>u = x + 1 ∈ [0, 1]</code>:
        <div class="step-calc">
          <code>f'(u) = −3u·e^(−u²)</code> → <code>f''(u) = 3(2u² − 1)e^(−u²)</code> → <code>f'''(u) = 6u(3 − 2u²)e^(−u²) ≥ 0</code> trên <code>[0,1]</code>!<br>
          Suy ra <code>f''(u)</code> tăng từ <code>f''(0) = −3</code> lên <code>f''(1) = 3/e ≈ +1.1036</code> ⇒ <code>|f''|<sub>max</sub> = <strong>3</strong></code> đạt tại <strong>u = 0 (x = −1)</strong>, KHÔNG phải <code>x = 0</code>!<br>
          Để đạt <code>ΔI ≤ 0.5×10⁻⁷</code>: Hình thang cần <code>n ≥ √(3/(12×0.5×10⁻⁷)) = 2236.07 ⇒ <strong>n = 2237</strong></code>. (Trong khi cùng bài đó Simpson với <code>M₄ = 18</code> chỉ cần <strong><code>n = 38</code></strong> — ít hơn gần <strong>60 lần!</strong>)
        </div>
      </li>
    </ul>
  `,
  traps: `<ul>
    <li><strong>Bẫy 1 — Đảo ngược trọng số 4 và 2 trong Simpson:</strong> Chỉ số <strong>LẺ</strong> (<code>y₁, y₃, y₅, …</code>) luôn nhân <strong>4</strong>; chỉ số <strong>CHẴN ở giữa</strong> (<code>y₂, y₄, …</code>) luôn nhân <strong>2</strong>! Mẹo tự soát: với <code>n = 2</code> chỉ có <code>y₁</code> (chỉ số lẻ) nhân 4 → <code>1-4-1</code>!</li>
    <li><strong>Bẫy 2 — Để <code>n</code> lẻ khi dùng Simpson:</strong> Nếu giải ra <code>n ≥ 12.3</code>, làm tròn thành <code>13</code> là SAI vì không chia thành cặp parabol được — bắt buộc chọn <strong><code>n = 14</code></strong>!</li>
    <li><strong>Bẫy 3 — Đánh đồng <code>n</code> và <code>(b − a)</code> trong công thức sai số:</strong> Dạng theo <code>h</code> là <code>M₂(b−a)h²/12</code> và <code>M₄(b−a)h⁴/180</code>; dạng theo <code>n</code> là <code>M₂(b−a)³/12n²</code> và <code>M₄(b−a)⁵/180n⁴</code>. Chú ý số mũ của <code>(b−a)</code> khác với số mũ của <code>h</code> đúng 1 đơn vị!</li>
    <li><strong>Bẫy 4 — Quên xét trị tuyệt đối <code>|f''|</code>, <code>|f⁽⁴⁾|</code> và điểm dừng bên trong:</strong> Như CK 2022.2 ở trên, <code>f''(-1) = −3</code> nhưng <code>|f''(-1)| = 3 &gt; 1.1036 = |f''(0)|</code>! Đừng bao giờ chỉ thay <code>x = b</code>!</li>
    <li><strong>Bẫy 5 — Nhầm mẫu số khi bấm Casio 880:</strong> Simpson chia <strong><code>3</code></strong> (lấy <code>h/3</code>), Hình thang chia <strong><code>2</code></strong> (lấy <code>h/2</code>). Với <code>n = 10</code> trên <code>[1; 2]</code>, nhớ kiểm tra lại tổng có đúng <strong><code>n + 1 = 11</code> giá trị <code>yᵢ</code></strong> (chứ không phải 10!).</li>
    <li><strong>Bẫy 6 — Tính sai đạo hàm cấp 4 của <code>x²eˣ</code> hoặc hàm mũ hợp:</strong> Luôn kiểm chứng lại bằng công thức <code>f'(x)</code> trên giấy nháp hoặc đối chiếu đạo hàm số tại 1 điểm <code>x = 0.5</code> bằng phím <code>d/dx</code> của Casio 880!</li>
  </ul>`,
  summaryHtml: `
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Tiêu chí</th><th>Hình thang</th><th>Simpson 1/3</th></tr></thead>
      <tbody>
        <tr><td class="left">Hệ số nhân bên ngoài</td><td><code>h / 2</code></td><td><code>h / 3</code></td></tr>
        <tr><td class="left">Trọng số nút <code>y₀..yₙ</code></td><td><code>1, 2, 2, …, 2, 1</code></td><td><code>1, 4, 2, 4, …, 4, 1</code></td></tr>
        <tr><td class="left">Điều kiện số đoạn <code>n</code></td><td>Nguyên dương bất kỳ</td><td><strong>Phải CHẴN</strong> (<code>n = 2m</code>)</td></tr>
        <tr><td class="left">Chính xác tuyệt đối đến</td><td>Đa thức bậc ≤ 1</td><td><strong>Đa thức bậc ≤ 3</strong></td></tr>
        <tr><td class="left">Sai số <code>ΔI ≤</code></td><td><code>M₂(b−a)³ / (12n²)</code></td><td><code>M₄(b−a)⁵ / (180n⁴)</code></td></tr>
        <tr><td class="left">Bậc hội tụ toàn cục</td><td><code>O(h²)</code> (gấp đôi <code>n</code> → ÷4)</td><td><code>O(h⁴)</code> (gấp đôi <code>n</code> → ÷16)</td></tr>
      </tbody>
    </table></div>
    <p><strong>Quy trình 5 bước ăn trọn 2đ Tích phân số:</strong> (1) Xác định <code>a, b, n, h = (b−a)/n</code> (soát <code>n</code> chẵn với Simpson!) → (2) Lập bảng đủ <code>n + 1</code> nút <code>(xᵢ, yᵢ)</code> (giữ 7 chữ số thập phân) → (3) Nhóm rõ <code>∑<sub>lẻ</sub></code> và <code>∑<sub>chẵn trong</sub></code> rồi nhân <code>h/2</code> hoặc <code>h/3</code> → (4) Nếu có công thức <code>f</code>, tìm đúng <code>M₂</code> hoặc <code>M₄</code> (xét cả hai biên &amp; cực trị trong!) và ghi <code>ΔI ≤ …</code> → (5) Kiểm chứng chéo bằng phím <strong><code>∫</code> tích phân thật</strong> trên Casio 880!</p>`
};

// ---------- SVG CHƯƠNG 7: BÀI TOÁN CAUCHY ODE (8 sơ đồ quy trình & hình học trực quan) ----------
const SVG_ODE_SLOPE_FIELD = `
<div class="svg-box">
<svg viewBox="0 0 680 232" width="680" height="232" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Minh họa trường hướng y'=f(x,y), quá trình bước từng đoạn h từ (x0,y0) và sự khác biệt giữa sai số cục bộ 1 bước với sai số toàn cục chồng dần">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Chuyện gì thực sự diễn ra khi giải ODE? — Trường hướng f(x,y) &amp; Sai số chồng dần qua từng bước h</text>

  <!-- Left panel: Real slope field + marching Euler steps -->
  <rect x="18" y="34" width="330" height="186" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <!-- Axes -->
  <line x1="34" y1="184" x2="334" y2="184" stroke="#64748b" stroke-width="1.3"/>
  <line x1="40" y1="40" x2="40" y2="190" stroke="#64748b" stroke-width="1.3"/>

  <!-- 30 genuine slope field ticks for y' = 0.7y -->
  <g stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round" opacity="0.72">
    <line x1="33" y1="174.2" x2="47" y2="171.8"/><line x1="33.5" y1="145.6" x2="46.5" y2="141.0"/><line x1="34" y1="116.8" x2="46" y2="110.2"/><line x1="34.5" y1="87.8" x2="45.5" y2="79.8"/><line x1="35" y1="58.7" x2="45" y2="49.5"/>
    <line x1="88" y1="174.2" x2="102" y2="171.8"/><line x1="88.5" y1="145.6" x2="101.5" y2="141.0"/><line x1="89" y1="116.8" x2="101" y2="110.2"/><line x1="89.5" y1="87.8" x2="100.5" y2="79.8"/><line x1="90" y1="58.7" x2="100" y2="49.5"/>
    <line x1="143" y1="174.2" x2="157" y2="171.8"/><line x1="143.5" y1="145.6" x2="156.5" y2="141.0"/><line x1="144" y1="116.8" x2="156" y2="110.2"/><line x1="144.5" y1="87.8" x2="155.5" y2="79.8"/><line x1="145" y1="58.7" x2="155" y2="49.5"/>
    <line x1="198" y1="174.2" x2="212" y2="171.8"/><line x1="198.5" y1="145.6" x2="211.5" y2="141.0"/><line x1="199" y1="116.8" x2="211" y2="110.2"/><line x1="199.5" y1="87.8" x2="210.5" y2="79.8"/><line x1="200" y1="58.7" x2="210" y2="49.5"/>
    <line x1="253" y1="174.2" x2="267" y2="171.8"/><line x1="253.5" y1="145.6" x2="266.5" y2="141.0"/><line x1="254" y1="116.8" x2="266" y2="110.2"/><line x1="254.5" y1="87.8" x2="265.5" y2="79.8"/><line x1="255" y1="58.7" x2="265" y2="49.5"/>
    <line x1="308" y1="174.2" x2="322" y2="171.8"/><line x1="308.5" y1="145.6" x2="321.5" y2="141.0"/><line x1="309" y1="116.8" x2="321" y2="110.2"/><line x1="309.5" y1="87.8" x2="320.5" y2="79.8"/><line x1="310" y1="58.7" x2="320" y2="49.5"/>
  </g>

  <!-- True solution curve y = 0.65 e^(0.7x) -->
  <polyline points="40,173.1 53.8,170.6 67.6,167.9 81.4,164.9 95.2,161.7 109,158.2 122.8,154.4 136.6,150.3 150.4,145.8 164.2,140.9 178,135.6 191.8,129.9 205.6,123.6 219.4,116.7 233.2,109.3 247,101.2 260.8,92.5 274.6,82.9 288.4,72.5 302.2,61.2 316,48.9" fill="none" stroke="#047857" stroke-width="2.5"/>

  <!-- Marching Euler polyline (3 steps) -->
  <polyline points="40,173.1 132,157.1 224,132.3 316,93.5" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>

  <!-- Local vs Global vertical error bars -->
  <line x1="132" y1="151.7" x2="132" y2="157.1" stroke="#b45309" stroke-width="2.6"/>
  <line x1="316" y1="48.9" x2="316" y2="93.5" stroke="#dc2626" stroke-width="2.6"/>

  <!-- Dots -->
  <circle cx="40" cy="173.1" r="4.8" fill="#1d4ed8"/>
  <circle cx="132" cy="157.1" r="4" fill="#dc2626"/>
  <circle cx="224" cy="132.3" r="4" fill="#dc2626"/>
  <circle cx="316" cy="93.5" r="4" fill="#dc2626"/>
  <circle cx="316" cy="48.9" r="4" fill="#047857"/>

  <!-- Labels inside plot -->
  <text x="50" y="54" font-size="9.2" font-weight="800" fill="#64748b">Các vạch xám = trường hướng f(x,y)</text>
  <text x="206" y="88" font-size="9.4" font-weight="800" fill="#047857" text-anchor="end">Nghiệm đúng y(x)</text>
  <text x="234" y="150" font-size="9.2" font-weight="700" fill="#dc2626">Đường đi xấp xỉ</text>
  <text x="311" y="75" font-size="8.8" font-weight="800" fill="#b91c1c" text-anchor="end">Sai số toàn cục</text>

  <!-- X-axis ticks -->
  <g font-family="'Roboto Mono',monospace" font-size="9.3" font-weight="700" fill="#334155" text-anchor="middle">
    <text x="45" y="198">x₀</text>
    <text x="132" y="198">x₁</text>
    <text x="224" y="198">x₂</text>
    <text x="316" y="198">x₃=X</text>
  </g>
  <text x="184" y="212" font-size="9" fill="#475569" text-anchor="middle">Mỗi bước đi ngang đúng khoảng h, chỉ dựa vào điểm ngay trước đó</text>

  <!-- Right panel: Crystal-clear breakdown -->
  <rect x="364" y="34" width="298" height="186" rx="9" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
  <text x="513" y="54" font-size="11.2" font-weight="800" fill="#1e3a8a" text-anchor="middle">3 điều cốt lõi nhìn hình là hiểu ngay</text>

  <rect x="376" y="64" width="274" height="42" rx="7" fill="#fff" stroke="#93c5fd"/>
  <text x="386" y="80" font-size="9.8" font-weight="800" fill="#1d4ed8">1. Đề cho gì?</text>
  <text x="386" y="96" font-size="9.2" fill="#334155">1 điểm xuất phát (x₀, y₀) + "la bàn độ dốc" y′=f(x,y).</text>

  <rect x="376" y="112" width="274" height="44" rx="7" fill="#fffbeb" stroke="#fde68a"/>
  <text x="386" y="128" font-size="9.8" font-weight="800" fill="#b45309">2. Tại sao phải bước từng đoạn nhỏ h?</text>
  <text x="386" y="145" font-size="9.2" fill="#334155">Từ x₀ nhảy sang x₁=x₀+h → x₂ → … → X (N bước).</text>

  <rect x="376" y="162" width="274" height="48" rx="7" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="386" y="178" font-size="9.8" font-weight="800" fill="#b91c1c">3. Sai số cục bộ vs toàn cục?</text>
  <text x="386" y="193" font-size="9" fill="#334155">1 bước lệch O(hᵖ⁺¹), đi N=(X−x₀)/h bước cộng dồn</text>
  <text x="386" y="205" font-size="9" font-weight="800" fill="#b91c1c">⇒ mất 1 bậc h: toàn cục chỉ còn O(hᵖ)!</text>
</svg>
</div>`;

const SVG_ODE_DECISION = `
<div class="svg-box">
<svg viewBox="0 0 680 218" width="680" height="218" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Bản đồ 10 giây phân loại bài toán Cauchy và chọn đúng thuật toán trong đề thi MI2010">
  <defs><marker id="odeDecArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#1d4ed8"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Bản đồ 10 giây Chương 7: Đọc đề Cauchy → Xác định CẤU TRÚC trước, PHƯƠNG PHÁP sau!</text>

  <!-- Step 1: Structure row -->
  <rect x="18" y="34" width="644" height="72" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="340" y="51" font-size="10.4" font-weight="800" fill="#334155" text-anchor="middle">BƯỚC 1 — Đề cho loại phương trình nào?</text>

  <rect x="30" y="59" width="196" height="38" rx="7" fill="#eff6ff" stroke="#1d4ed8"/>
  <text x="128" y="75" font-size="9.8" font-weight="800" fill="#1e3a8a" text-anchor="middle">A. Bậc 1: y′ = f(x, y)</text>
  <text x="128" y="90" font-size="8.8" fill="#475569" text-anchor="middle">Chạy thẳng (chỉ dùng k₁..k₄)</text>

  <rect x="242" y="59" width="196" height="38" rx="7" fill="#ecfdf5" stroke="#047857"/>
  <text x="340" y="75" font-size="9.8" font-weight="800" fill="#065f46" text-anchor="middle">B. Bậc 2: y″ = g(x, y, y′)</text>
  <text x="340" y="90" font-size="8.8" fill="#065f46" text-anchor="middle">Đặt z = y′ → hệ (y′=z, z′=g)</text>

  <rect x="454" y="59" width="196" height="38" rx="7" fill="#fffbeb" stroke="#b45309"/>
  <text x="552" y="75" font-size="9.8" font-weight="800" fill="#b45309" text-anchor="middle">C. Hệ 2 PT: x′=f, y′=g</text>
  <text x="552" y="90" font-size="8.8" fill="#78350f" text-anchor="middle">Cập nhật song song (x, y) theo t</text>

  <!-- Down arrow -->
  <line x1="340" y1="106" x2="340" y2="124" stroke="#1d4ed8" stroke-width="2" marker-end="url(#odeDecArr)"/>

  <!-- Step 2: 4 methods row -->
  <rect x="18" y="128" width="644" height="78" rx="9" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
  <text x="340" y="145" font-size="10.4" font-weight="800" fill="#1e3a8a" text-anchor="middle">BƯỚC 2 — Áp dụng đúng phương pháp đề yêu cầu (cả A, B, C đều dùng cùng công thức!)</text>

  <rect x="30" y="154" width="146" height="42" rx="7" fill="#fff" stroke="#fca5a5"/>
  <text x="103" y="170" font-size="9.8" font-weight="800" fill="#b91c1c" text-anchor="middle">Euler HIỆN — O(h)</text>
  <text x="103" y="186" font-size="8.8" font-family="'Roboto Mono',monospace" fill="#334155" text-anchor="middle">1 dốc đầu bước</text>

  <rect x="188" y="154" width="146" height="42" rx="7" fill="#fff" stroke="#f59e0b"/>
  <text x="261" y="170" font-size="9.8" font-weight="800" fill="#b45309" text-anchor="middle">Euler ẨN — O(h)</text>
  <text x="261" y="186" font-size="8.8" font-family="'Roboto Mono',monospace" fill="#334155" text-anchor="middle">Rút yₖ₊₁ ở 2 vế</text>

  <rect x="346" y="154" width="146" height="42" rx="7" fill="#fff" stroke="#34d399"/>
  <text x="419" y="170" font-size="9.8" font-weight="800" fill="#065f46" text-anchor="middle">Heun (Hình thang) O(h²)</text>
  <text x="419" y="186" font-size="8.8" font-family="'Roboto Mono',monospace" fill="#334155" text-anchor="middle">Dự báo y* → TB 2 dốc</text>

  <rect x="504" y="154" width="146" height="42" rx="7" fill="#1d4ed8" stroke="#1e3a8a"/>
  <text x="577" y="170" font-size="9.8" font-weight="800" fill="#fff" text-anchor="middle">RK4 cổ điển — O(h⁴)</text>
  <text x="577" y="186" font-size="8.8" font-family="'Roboto Mono',monospace" fill="#dbeafe" text-anchor="middle">4 dốc (1:2:2:1)/6</text>
</svg>
</div>`;

const SVG_EULER_EXPLICIT_VS_IMPLICIT = `
<div class="svg-box">
<svg viewBox="0 0 680 228" width="680" height="228" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh Euler hiện bùng nổ dao động với Euler ẩn ổn định trên phương trình cứng y' = -5y với bước h = 0.5">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Tại sao sinh ra Euler ẨN dù cùng bậc O(h)? — Thử trên bài cứng y′ = −5y, y(0) = 1 với h = 0.5!</text>

  <!-- Left: Explicit Euler explodes -->
  <g transform="translate(18,34)">
    <rect x="0" y="0" width="314" height="140" rx="9" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
    <text x="157" y="19" font-size="10.8" font-weight="800" fill="#b91c1c" text-anchor="middle">Euler HIỆN: yₖ₊₁ = (1 − 2.5)yₖ = −1.5·yₖ</text>
    <!-- Zero line at y=84 -->
    <line x1="22" y1="84" x2="296" y2="84" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- Exact decay e^(-5x): (34,64) -> (116,82.4) -> (198,83.9) -> (280,84) -->
    <polyline points="34,68 75,81 116,83 198,84 280,84" fill="none" stroke="#047857" stroke-width="2" stroke-dasharray="4 3"/>
    <!-- Exploding zigzag: y=1 (68), y=-1.5 (106), y=+2.25 (48), y=-3.375 (118) -->
    <polyline points="34,68 116,106 198,48 280,118" fill="none" stroke="#dc2626" stroke-width="2.4"/>
    <circle cx="34" cy="68" r="3.8" fill="#1d4ed8"/>
    <circle cx="116" cy="106" r="3.8" fill="#dc2626"/>
    <circle cx="198" cy="48" r="3.8" fill="#dc2626"/>
    <circle cx="280" cy="118" r="3.8" fill="#dc2626"/>
    <g font-family="'Roboto Mono',monospace" font-size="9" font-weight="800" fill="#991b1b" text-anchor="middle">
      <text x="34" y="60">1.0</text>
      <text x="116" y="121">−1.5</text>
      <text x="198" y="40">+2.25</text>
      <text x="256" y="120" text-anchor="end">−3.38!</text>
    </g>
    <text x="157" y="135" font-size="9.2" font-weight="700" fill="#b91c1c" text-anchor="middle">Dao động ĐẢO DẤU &amp; BÙNG NỔ ra vô cực!</text>
  </g>

  <!-- Right: Implicit Euler stays rock solid -->
  <g transform="translate(348,34)">
    <rect x="0" y="0" width="314" height="140" rx="9" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
    <text x="157" y="19" font-size="10.8" font-weight="800" fill="#065f46" text-anchor="middle">Euler ẨN: yₖ₊₁ = yₖ / (1 + 2.5) = yₖ / 3.5</text>
    <!-- Zero line at y=112 -->
    <line x1="22" y1="112" x2="296" y2="112" stroke="#94a3b8" stroke-width="1.2"/>
    <!-- Exact decay e^(-5x): (34,46) -> (116,106.6) -> (198,111.5) -> (280,112) -->
    <polyline points="34,46 62,92 116,107 198,111.5 280,112" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/>
    <!-- Implicit Euler: 1.0 (46), 0.286 (93), 0.082 (106.6), 0.023 (110.5) -->
    <polyline points="34,46 116,93 198,106.6 280,110.5" fill="none" stroke="#047857" stroke-width="2.5"/>
    <circle cx="34" cy="46" r="3.8" fill="#1d4ed8"/>
    <circle cx="116" cy="93" r="3.8" fill="#047857"/>
    <circle cx="198" cy="106.6" r="3.8" fill="#047857"/>
    <circle cx="280" cy="110.5" r="3.8" fill="#047857"/>
    <g font-family="'Roboto Mono',monospace" font-size="9" font-weight="800" fill="#065f46" text-anchor="middle">
      <text x="50" y="44">1.0</text>
      <text x="122" y="84">0.286</text>
      <text x="198" y="98">0.082</text>
      <text x="276" y="101">0.023</text>
    </g>
    <text x="157" y="133" font-size="9.2" font-weight="700" fill="#065f46" text-anchor="middle">Bám sát e⁻⁵ˣ tiến êm về 0 — KHÔNG bao giờ nổ!</text>
  </g>

  <!-- Bottom 3-step algebraic recipe for HUST exam -->
  <rect x="18" y="184" width="644" height="34" rx="8" fill="#fffbeb" stroke="#fde68a"/>
  <text x="340" y="205" font-size="10.1" font-weight="800" fill="#b45309" text-anchor="middle">Mẹo đi thi Euler ẨN: Viết yₖ₊₁ = yₖ + h·f(xₖ₊₁, yₖ₊₁) → chuyển hết yₖ₊₁ sang VẾ TRÁI → chia hệ số là ra công thức gọn!</text>
</svg>
</div>`;

const SVG_EULER_VS_HEUN = `
<div class="svg-box">
<svg viewBox="0 0 680 218" width="680" height="218" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh hình học trên một bước [xₖ, xₖ₊₁] giữa nghiệm đúng, Euler hiện (một độ dốc trái) và Euler cải tiến Heun (trung bình hai độ dốc)">
  <defs><marker id="odeArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#b45309"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Hình học 1 bước [xₖ, xₖ₊₁]: Vì sao Euler hiện lệch còn Heun (Hình thang) bám sát đường cong?</text>

  <!-- Axes -->
  <line x1="60" y1="178" x2="620" y2="178" stroke="#64748b" stroke-width="1.4"/>
  <line x1="74" y1="34" x2="74" y2="188" stroke="#64748b" stroke-width="1.4"/>

  <!-- Vertical step markers xk, xk+1 -->
  <line x1="120" y1="40" x2="120" y2="178" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <line x1="420" y1="40" x2="420" y2="178" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <text x="120" y="195" font-size="11" font-weight="800" fill="#334155" text-anchor="middle">xₖ</text>
  <text x="270" y="195" font-size="10.5" fill="#64748b" text-anchor="middle">bước h</text>
  <text x="420" y="195" font-size="11" font-weight="800" fill="#334155" text-anchor="middle">xₖ₊₁ = xₖ + h</text>

  <!-- True curved solution -->
  <path d="M 120 152 Q 280 144 420 58" fill="none" stroke="#0f172a" stroke-width="2.6"/>
  <circle cx="420" cy="58" r="4.5" fill="#0f172a"/>
  <text x="432" y="54" font-size="10.5" font-weight="800" fill="#0f172a">Nghiệm đúng y(xₖ₊₁)</text>

  <!-- Explicit Euler -->
  <line x1="120" y1="152" x2="420" y2="126" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/>
  <circle cx="420" cy="126" r="4.5" fill="#dc2626"/>
  <text x="432" y="130" font-size="10.2" font-weight="700" fill="#dc2626">Euler hiện yₖ* (LỆCH LỚN!)</text>
  <text x="272" y="164" font-size="9.5" fill="#b91c1c" font-weight="700" text-anchor="middle">Chỉ dùng dốc đầu mút f(xₖ, yₖ)</text>

  <!-- Slope arrow at predicted point -->
  <line x1="392" y1="150" x2="444" y2="96" stroke="#b45309" stroke-width="1.9" marker-end="url(#odeArr)"/>
  <text x="450" y="106" font-size="9.3" font-weight="700" fill="#b45309">Đo lại dốc f* tại (xₖ₊₁, yₖ*)</text>

  <!-- Heun averaged slope -->
  <line x1="120" y1="152" x2="420" y2="66" stroke="#047857" stroke-width="2.6"/>
  <circle cx="420" cy="66" r="4.5" fill="#047857"/>
  <text x="432" y="75" font-size="10.3" font-weight="800" fill="#065f46">Heun yₖ₊₁ (trung bình f₀ &amp; f*)</text>

  <circle cx="120" cy="152" r="5" fill="#1d4ed8"/>
  <text x="108" y="148" font-size="10" font-weight="800" fill="#1d4ed8" text-anchor="end">(xₖ, yₖ)</text>

  <text x="340" y="211" font-size="10" fill="#475569" text-anchor="middle">Heun = "đi nháp" bằng Euler hiện tới yₖ*, đo lại độ dốc cuối đoạn f*, rồi lấy TRUNG BÌNH 2 độ dốc → giảm sai số về O(h²)!</text>
</svg>
</div>`;

const SVG_RK4_GEOMETRY = `
<div class="svg-box">
<svg viewBox="0 0 680 242" width="680" height="242" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Bản vẽ hình học 2D của 4 điểm thăm dò k1, k2, k3, k4 trong RK4 trên bài toán mẫu y'=x+y, y(0)=1, h=1">
  <defs><marker id="odeRkGeo1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#047857"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Nhìn tận mắt 4 phát "bắn thử" của RK4 trong mặt phẳng (x, y) — Ví dụ y′ = x + y, y(0) = 1, h = 1</text>

  <!-- Plot axes (left 46..474) -->
  <line x1="68" y1="198" x2="466" y2="198" stroke="#64748b" stroke-width="1.4"/>
  <line x1="90" y1="36" x2="90" y2="204" stroke="#64748b" stroke-width="1.4"/>
  <!-- Midpoint & endpoint vertical guides -->
  <line x1="270" y1="40" x2="270" y2="198" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <line x1="450" y1="40" x2="450" y2="198" stroke="#cbd5e1" stroke-dasharray="4 3"/>

  <!-- Exact solution curve y = 2e^x - x - 1 -->
  <polyline points="90,176 108,173.7 126,171.1 144,168.4 162,165.3 180,162 198,158.4 216,154.5 234,150.3 252,145.8 270,140.9 288,135.7 306,130.1 324,124 342,117.6 360,110.7 378,103.4 396,95.5 414,87.2 432,78.3 450,68.8" fill="none" stroke="#0f172a" stroke-width="2.4"/>

  <!-- Probe ray 1: (0,1)->(0.5,1.5) via k1=1 -->
  <line x1="90" y1="176" x2="270" y2="154" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="5 3"/>
  <!-- Probe ray 2: (0,1)->(0.5,2.0) via k2=2 -->
  <line x1="90" y1="176" x2="270" y2="132" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 3"/>
  <!-- Probe ray 3: (0,1)->(1.0,3.5) via k3=2.5 -->
  <line x1="90" y1="176" x2="450" y2="66" stroke="#b45309" stroke-width="1.7" stroke-dasharray="4 3"/>
  <!-- Final RK4 step: (0,1)->(1.0, 3.417) -->
  <line x1="90" y1="176" x2="446" y2="71" stroke="#047857" stroke-width="2.8" marker-end="url(#odeRkGeo1)"/>

  <!-- 4 probe points -->
  <circle cx="90" cy="176" r="5.5" fill="#1d4ed8"/>
  <circle cx="270" cy="154" r="5.5" fill="#1d4ed8"/>
  <circle cx="270" cy="132" r="5.5" fill="#059669"/>
  <circle cx="450" cy="66" r="5" fill="#b45309"/>
  <circle cx="450" cy="70" r="4.5" fill="#047857" stroke="#fff" stroke-width="1.2"/>

  <!-- Numbered badges & labels (placed in open whitespace with zero curve overlap) -->
  <text x="80" y="172" font-size="9.8" font-weight="800" fill="#1d4ed8" text-anchor="end">① (0, 1)</text>
  <text x="280" y="164" font-size="9.4" font-weight="800" fill="#1d4ed8">② (0.5, 1+k₁/2=1.5)</text>
  <line x1="250" y1="100" x2="266" y2="127" stroke="#059669" stroke-width="1.2" stroke-dasharray="2 2"/>
  <text x="256" y="96" font-size="9.4" font-weight="800" fill="#059669" text-anchor="end">③ (0.5, 1+k₂/2=2.0)</text>
  <text x="444" y="54" font-size="9.2" font-weight="800" fill="#b45309" text-anchor="end">④ (1, 1+k₃=3.5)</text>
  <line x1="406" y1="126" x2="396" y2="100" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="2 2"/>
  <text x="456" y="138" font-size="9.2" font-weight="800" fill="#0f172a" text-anchor="end">Nghiệm đúng (3.437)</text>

  <!-- X axis labels -->
  <g font-family="'Roboto Mono',monospace" font-size="10" font-weight="800" text-anchor="middle" fill="#334155">
    <text x="90" y="213">xₖ = 0</text>
    <text x="270" y="213">xₖ + h/2 = 0.5</text>
    <text x="450" y="213">xₖ + h = 1</text>
  </g>

  <!-- Right summary card -->
  <rect x="480" y="38" width="184" height="162" rx="9" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
  <text x="572" y="58" font-size="10.4" font-weight="800" fill="#065f46" text-anchor="middle">4 độ dốc đo được (h=1)</text>
  <g font-family="'Roboto Mono',monospace" font-size="9.4">
    <text x="492" y="80" fill="#1d4ed8" font-weight="800">① k₁ = 1·(0+1) = 1.0</text>
    <text x="492" y="100" fill="#059669" font-weight="800">② k₂ = 1·(0.5+1.5)=2.0</text>
    <text x="492" y="120" fill="#065f46" font-weight="800">③ k₃ = 1·(0.5+2.0)=2.5</text>
    <text x="492" y="140" fill="#b45309" font-weight="800">④ k₄ = 1·(1.0+3.5)=4.5</text>
  </g>
  <line x1="490" y1="152" x2="654" y2="152" stroke="#a7f3d0"/>
  <text x="572" y="169" font-size="9.4" font-weight="800" fill="#065f46" text-anchor="middle">y₁ = 1+(1+4+5+4.5)/6</text>
  <text x="572" y="186" font-size="10.2" font-family="'Roboto Mono',monospace" font-weight="800" fill="#047857" text-anchor="middle">= 3.4167 (đúng 3.437!)</text>

  <text x="340" y="233" font-size="9.6" fill="#475569" text-anchor="middle">Dù bước h = 1 cực to, RK4 chỉ lệch 0.02 so với nghiệm thật (trong khi Euler hiện ra 2.0 — lệch tới 1.44!).</text>
</svg>
</div>`;

const SVG_RK4_SLOPES = `
<div class="svg-box">
<svg viewBox="0 0 680 198" width="680" height="198" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Bảng công thức 4 hệ số k1, k2, k3, k4 và thanh trọng số 1:2:2:1 chia 6 của RK4 cổ điển">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Công thức chốt RK4 cổ điển: Trọng số 1 : 2 : 2 : 1 (chính là Simpson nếu f chỉ phụ thuộc x!)</text>

  <!-- Step interval axis -->
  <line x1="70" y1="108" x2="610" y2="108" stroke="#64748b" stroke-width="2"/>
  <circle cx="110" cy="108" r="5" fill="#1d4ed8"/>
  <circle cx="340" cy="108" r="5" fill="#047857"/>
  <circle cx="570" cy="108" r="5" fill="#b45309"/>
  <text x="110" y="126" font-size="10.8" font-weight="800" fill="#1d4ed8" text-anchor="middle">xₖ</text>
  <text x="340" y="126" font-size="10.8" font-weight="800" fill="#065f46" text-anchor="middle">xₖ + h/2 (giữa đoạn — đo 2 lần!)</text>
  <text x="570" y="126" font-size="10.8" font-weight="800" fill="#b45309" text-anchor="middle">xₖ + h</text>

  <!-- 4 Slope cards -->
  <rect x="44" y="34" width="132" height="58" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="110" y="53" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">k₁ (trọng số 1)</text>
  <text x="110" y="70" font-size="9.5" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">h·f(xₖ, yₖ)</text>
  <text x="110" y="84" font-size="8.8" fill="#475569" text-anchor="middle">Dốc ngay đầu đoạn</text>

  <rect x="196" y="34" width="136" height="58" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.7"/>
  <text x="264" y="53" font-size="11" font-weight="800" fill="#065f46" text-anchor="middle">k₂ (trọng số 2)</text>
  <text x="264" y="70" font-size="9.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">h·f(xₖ+h/2, yₖ+k₁/2)</text>
  <text x="264" y="84" font-size="8.8" fill="#475569" text-anchor="middle">Đi thử nửa bước bằng k₁</text>

  <rect x="348" y="34" width="136" height="58" rx="8" fill="#d1fae5" stroke="#047857" stroke-width="1.7"/>
  <text x="416" y="53" font-size="11" font-weight="800" fill="#065f46" text-anchor="middle">k₃ (trọng số 2)</text>
  <text x="416" y="70" font-size="9.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">h·f(xₖ+h/2, yₖ+k₂/2)</text>
  <text x="416" y="84" font-size="8.8" fill="#475569" text-anchor="middle">Sửa lại giữa đoạn bằng k₂</text>

  <rect x="504" y="34" width="132" height="58" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="1.6"/>
  <text x="570" y="53" font-size="11" font-weight="800" fill="#b45309" text-anchor="middle">k₄ (trọng số 1)</text>
  <text x="570" y="70" font-size="9.3" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">h·f(xₖ+h, yₖ+k₃)</text>
  <text x="570" y="84" font-size="8.8" fill="#475569" text-anchor="middle">Đi hết bước bằng k₃</text>

  <!-- Weighted average bar (1 : 2 : 2 : 1) / 6 -->
  <g transform="translate(80,142)">
    <rect x="0" y="0" width="86" height="28" rx="5" fill="#1d4ed8"/>
    <text x="43" y="18" font-size="10.5" font-weight="800" fill="#fff" text-anchor="middle">1/6 · k₁</text>
    <rect x="88" y="0" width="172" height="28" rx="5" fill="#047857"/>
    <text x="174" y="18" font-size="10.5" font-weight="800" fill="#fff" text-anchor="middle">2/6 · k₂</text>
    <rect x="262" y="0" width="172" height="28" rx="5" fill="#059669"/>
    <text x="348" y="18" font-size="10.5" font-weight="800" fill="#fff" text-anchor="middle">2/6 · k₃</text>
    <rect x="436" y="0" width="86" height="28" rx="5" fill="#b45309"/>
    <text x="479" y="18" font-size="10.5" font-weight="800" fill="#fff" text-anchor="middle">1/6 · k₄</text>
  </g>
  <text x="340" y="188" font-size="10" fill="#475569" text-anchor="middle">Chú ý: Hệ số h ĐÃ nằm trong từng kᵢ ⇒ công thức cộng cuối chỉ là yₖ₊₁ = yₖ + (k₁+2k₂+2k₃+k₄)/6 (KHÔNG nhân thêm h!).</text>
</svg>
</div>`;

const SVG_ODE_COUPLED_LANES = `
<div class="svg-box">
<svg viewBox="0 0 680 248" width="680" height="248" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Sơ đồ hạ bậc ODE cấp 2 thành hệ 2 làn song song (y vị trí dùng k, z vận tốc dùng l) chạy thực tế trên CK 2025.1 C5">
  <defs><marker id="odeLaneArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#047857"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Vì sao ODE cấp 2 phải tính SONG SONG từng cặp (kᵢ, lᵢ)? — Chạy số thật CK 2025.1 Đ1 C5 (h = 0.2)</text>

  <!-- Top physics bridge -->
  <rect x="18" y="34" width="644" height="36" rx="8" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="340" y="56" font-size="10.3" font-weight="800" fill="#1e3a8a" text-anchor="middle">Trực giác vật lý: y = Vị trí (y′ = z → dùng k)  •  z = Vận tốc (z′ = y″ = g → dùng l)  ⇒  y″ = y′x + x − 1  thành  y′=z, z′=zx+x−1</text>

  <!-- 4 lockstep stages + merge -->
  <!-- Stage 1 -->
  <rect x="18" y="84" width="118" height="106" rx="8" fill="#f8fafc" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="77" y="101" font-size="10" font-weight="800" fill="#1e3a8a" text-anchor="middle">Tầng 1 (x=1.0)</text>
  <text x="77" y="116" font-size="8.6" font-family="'Roboto Mono',monospace" fill="#475569" text-anchor="middle">y=1, z=0</text>
  <rect x="26" y="124" width="102" height="24" rx="5" fill="#dbeafe"/>
  <text x="77" y="140" font-size="9.4" font-family="'Roboto Mono',monospace" font-weight="800" fill="#1e3a8a" text-anchor="middle">k₁ = 0.0000</text>
  <rect x="26" y="154" width="102" height="24" rx="5" fill="#fef3c7"/>
  <text x="77" y="170" font-size="9.4" font-family="'Roboto Mono',monospace" font-weight="800" fill="#b45309" text-anchor="middle">l₁ = 0.0000</text>

  <line x1="136" y1="137" x2="152" y2="137" stroke="#047857" stroke-width="1.8" marker-end="url(#odeLaneArr)"/>

  <!-- Stage 2 -->
  <rect x="156" y="84" width="118" height="106" rx="8" fill="#f8fafc" stroke="#047857" stroke-width="1.5"/>
  <text x="215" y="101" font-size="10" font-weight="800" fill="#065f46" text-anchor="middle">Tầng 2 (x=1.1)</text>
  <text x="215" y="116" font-size="8.4" font-family="'Roboto Mono',monospace" fill="#475569" text-anchor="middle">y+k₁/2, z+l₁/2</text>
  <rect x="164" y="124" width="102" height="24" rx="5" fill="#dbeafe"/>
  <text x="215" y="140" font-size="9.4" font-family="'Roboto Mono',monospace" font-weight="800" fill="#1e3a8a" text-anchor="middle">k₂ = 0.0000</text>
  <rect x="164" y="154" width="102" height="24" rx="5" fill="#fef3c7"/>
  <text x="215" y="170" font-size="9.4" font-family="'Roboto Mono',monospace" font-weight="800" fill="#b45309" text-anchor="middle">l₂ = 0.0200</text>

  <line x1="274" y1="137" x2="290" y2="137" stroke="#047857" stroke-width="1.8" marker-end="url(#odeLaneArr)"/>

  <!-- Stage 3 -->
  <rect x="294" y="84" width="118" height="106" rx="8" fill="#f8fafc" stroke="#047857" stroke-width="1.5"/>
  <text x="353" y="101" font-size="10" font-weight="800" fill="#065f46" text-anchor="middle">Tầng 3 (x=1.1)</text>
  <text x="353" y="116" font-size="8.4" font-family="'Roboto Mono',monospace" fill="#475569" text-anchor="middle">y=1, z=0.01</text>
  <rect x="302" y="124" width="102" height="24" rx="5" fill="#dbeafe"/>
  <text x="353" y="140" font-size="9.4" font-family="'Roboto Mono',monospace" font-weight="800" fill="#1e3a8a" text-anchor="middle">k₃ = 0.0020</text>
  <rect x="302" y="154" width="102" height="24" rx="5" fill="#fef3c7"/>
  <text x="353" y="170" font-size="9.4" font-family="'Roboto Mono',monospace" font-weight="800" fill="#b45309" text-anchor="middle">l₃ = 0.0222</text>

  <line x1="412" y1="137" x2="428" y2="137" stroke="#047857" stroke-width="1.8" marker-end="url(#odeLaneArr)"/>

  <!-- Stage 4 -->
  <rect x="432" y="84" width="118" height="106" rx="8" fill="#f8fafc" stroke="#b45309" stroke-width="1.5"/>
  <text x="491" y="101" font-size="10" font-weight="800" fill="#b45309" text-anchor="middle">Tầng 4 (x=1.2)</text>
  <text x="491" y="116" font-size="8.3" font-family="'Roboto Mono',monospace" fill="#475569" text-anchor="middle">y+k₃, z+l₃</text>
  <rect x="440" y="124" width="102" height="24" rx="5" fill="#dbeafe"/>
  <text x="491" y="140" font-size="9.2" font-family="'Roboto Mono',monospace" font-weight="800" fill="#1e3a8a" text-anchor="middle">k₄ = 0.00444</text>
  <rect x="440" y="154" width="102" height="24" rx="5" fill="#fef3c7"/>
  <text x="491" y="170" font-size="9.2" font-family="'Roboto Mono',monospace" font-weight="800" fill="#b45309" text-anchor="middle">l₄ = 0.04533</text>

  <line x1="550" y1="137" x2="564" y2="137" stroke="#047857" stroke-width="1.8" marker-end="url(#odeLaneArr)"/>

  <!-- Final merge -->
  <rect x="568" y="84" width="96" height="106" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.8"/>
  <text x="616" y="102" font-size="9.8" font-weight="800" fill="#065f46" text-anchor="middle">Cập nhật</text>
  <text x="616" y="116" font-size="8.4" fill="#065f46" text-anchor="middle">(1:2:2:1)/6</text>
  <rect x="574" y="124" width="84" height="24" rx="5" fill="#1d4ed8"/>
  <text x="616" y="140" font-size="8.8" font-family="'Roboto Mono',monospace" font-weight="800" fill="#fff" text-anchor="middle">y₁=1.00141</text>
  <rect x="574" y="154" width="84" height="24" rx="5" fill="#b45309"/>
  <text x="616" y="170" font-size="8.8" font-family="'Roboto Mono',monospace" font-weight="800" fill="#fff" text-anchor="middle">z₁=0.02162</text>

  <!-- Bottom rule -->
  <rect x="18" y="202" width="644" height="34" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="340" y="223" font-size="9.9" font-weight="800" fill="#b91c1c" text-anchor="middle">QUY TẮC BẮT BUỘC: Tính xong CẢ CẶP (k₁, l₁) mới sang Tầng 2! (Tuyệt đối KHÔNG tính hết k₁..k₄ trước rồi mới tính l!)</text>
</svg>
</div>`;

const SVG_ODE_FLOWCHART = `
<div class="svg-box">
<svg viewBox="0 0 680 184" width="680" height="184" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Sơ đồ khối chuẩn đi thi giải bài toán Cauchy y' = f(x,y) trên [x0, X] bằng RK4 hoặc Heun">
  <defs><marker id="odeFlowArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#1d4ed8"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Mẫu Sơ đồ khối ăn trọn điểm câu thuật toán (CK 2022.1 C6 &amp; CK 2023.2 C6b)</text>

  <!-- Start -->
  <rect x="16" y="46" width="76" height="36" rx="18" fill="#1d4ed8"/>
  <text x="54" y="68" font-size="10.2" font-weight="800" fill="#fff" text-anchor="middle">Bắt đầu</text>
  <line x1="92" y1="64" x2="108" y2="64" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#odeFlowArr)"/>

  <!-- Input -->
  <polygon points="118,44 234,44 224,84 108,84" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="171" y="61" font-size="9.4" font-weight="800" fill="#1e3a8a" text-anchor="middle">Nhập x₀, y₀, X, h</text>
  <text x="171" y="75" font-size="9" fill="#334155" text-anchor="middle">và hàm f(x, y)</text>
  <line x1="229" y1="64" x2="245" y2="64" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#odeFlowArr)"/>

  <!-- Init -->
  <rect x="248" y="44" width="114" height="40" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
  <text x="305" y="61" font-size="9.2" font-family="'Roboto Mono',monospace" font-weight="700" fill="#0f172a" text-anchor="middle">x=x₀; y=y₀;</text>
  <text x="305" y="75" font-size="9.2" font-family="'Roboto Mono',monospace" fill="#334155" text-anchor="middle">In (x, y)</text>
  <line x1="362" y1="64" x2="378" y2="64" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#odeFlowArr)"/>

  <!-- Condition diamond -->
  <polygon points="434,38 488,64 434,90 380,64" fill="#fffbeb" stroke="#b45309" stroke-width="1.6"/>
  <text x="434" y="67" font-size="9.8" font-weight="800" fill="#b45309" text-anchor="middle">x &lt; X ?</text>

  <!-- False -> End -->
  <line x1="488" y1="64" x2="578" y2="64" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#odeFlowArr)"/>
  <text x="530" y="57" font-size="9.2" font-weight="800" fill="#b91c1c" text-anchor="middle">Sai (dừng)</text>
  <rect x="582" y="46" width="82" height="36" rx="18" fill="#047857"/>
  <text x="623" y="68" font-size="10.2" font-weight="800" fill="#fff" text-anchor="middle">Kết thúc</text>

  <!-- True -> Process body below -->
  <line x1="434" y1="90" x2="434" y2="112" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#odeFlowArr)"/>
  <text x="448" y="105" font-size="9.2" font-weight="800" fill="#047857">Đúng</text>

  <!-- Body box -->
  <rect x="232" y="116" width="408" height="56" rx="8" fill="#ecfdf5" stroke="#047857" stroke-width="1.6"/>
  <text x="436" y="135" font-size="9.5" font-weight="800" fill="#065f46" text-anchor="middle">• Nếu RK4: Tính k₁, k₂, k₃, k₄ → y ← y + (k₁+2k₂+2k₃+k₄)/6</text>
  <text x="436" y="150" font-size="9.5" font-weight="800" fill="#065f46" text-anchor="middle">• Nếu Heun: y* = y + h·f(x,y) → y ← y + (h/2)[f(x,y) + f(x+h, y*)]</text>
  <text x="436" y="165" font-size="9.2" font-family="'Roboto Mono',monospace" fill="#1e3a8a" text-anchor="middle">Cập nhật: x ← x + h;  In (x, y)</text>

  <!-- Loop back arrow -->
  <path d="M 232 144 L 184 144 L 184 102 L 404 102 L 404 79" fill="none" stroke="#1d4ed8" stroke-width="1.7" stroke-dasharray="4 3" marker-end="url(#odeFlowArr)"/>
  <text x="202" y="134" font-size="8.6" font-weight="700" fill="#1d4ed8" text-anchor="middle">Lặp lại</text>
</svg>
</div>`;

window.PPT_THEORY_DEEP['ode'] = {
  essence: `
    <p><strong>Xuất hiện ở 11/12 đề cuối kỳ (gần như chắc chắn 2đ!).</strong> Bài toán Cauchy cho bạn đúng 2 dữ kiện: <em>một điểm xuất phát</em> <code>y(x₀) = y₀</code> và <em>quy luật độ dốc tại mọi vị trí</em> <code>y' = f(x, y)</code>, rồi hỏi: <em>"Khi đi tới <code>x = X</code>, đường cong nghiệm <code>y(X)</code> có giá trị bằng bao nhiêu?"</em></p>
    <p>Vì đa số phương trình phi tuyến (như <code>y' = 0.12x² + 1.15xy − 2.06y²</code> hay <code>y'' = −√(xy)cos(y+y')</code>) <strong>không thể giải ra công thức đóng</strong>, ta buộc phải chia quãng đường <code>[x₀; X]</code> thành <code>N</code> bước nhỏ đều nhau <code>h</code> và <strong>dò đường đi từng bước một</strong>:</p>
    ${SVG_ODE_SLOPE_FIELD}
    <p><strong>Toàn bộ Chương 7 chỉ xoay quanh 2 câu hỏi cực rõ:</strong> (1) Đề cho PT bậc 1, bậc 2 hay hệ 2 PT? và (2) Mỗi bước <code>h</code> ta dò độ dốc bao nhiêu lần (1 lần → <strong>Euler</strong>, 2 lần → <strong>Heun</strong>, 4 lần → <strong>RK4</strong>)?</p>
    ${SVG_ODE_DECISION}
  `,
  mechanics: `
    <h4>1. So sánh trực diện 4 phương pháp trên CÙNG 1 bài toán mẫu: <code>y' = y, y(0) = 1</code></h4>
    <p>Trước khi học công thức, hãy xem cả 4 phương pháp cùng chạy từ <code>x = 0</code> đến <code>x = 1</code> (bước <code>h = 0.2</code>, 5 bước) để tìm nghiệm đúng <code>y(1) = e ≈ 2.7182818</code> — bạn sẽ thấy ngay sự chênh lệch khổng lồ giữa <code>O(h)</code>, <code>O(h²)</code> và <code>O(h⁴)</code>:</p>
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th>x</th><th>Nghiệm đúng eˣ</th><th>Euler hiện O(h)</th><th>Euler ẩn O(h)</th><th>Heun O(h²)</th><th>RK4 O(h⁴)</th></tr></thead>
      <tbody>
        <tr><td>0.2</td><td>1.2214028</td><td>1.2000000</td><td>1.2500000</td><td>1.2200000</td><td>1.2214000</td></tr>
        <tr><td>0.6</td><td>1.8221188</td><td>1.7280000</td><td>1.9531250</td><td>1.8158480</td><td>1.8221065</td></tr>
        <tr><td>1.0</td><td><strong>2.7182818</strong></td><td>2.4883200</td><td>3.0517578</td><td>2.7027082</td><td><strong>2.7182511</strong></td></tr>
        <tr class="sum-row"><td>Sai số tại x=1</td><td>0</td><td>0.22996</td><td>0.33348</td><td>0.01557 (gấp 15×!)</td><td><strong>0.000031 (gấp 7 500×!)</strong></td></tr>
      </tbody>
    </table></div>

    <h4>2. Euler hiện vs Euler ẩn — Hiểu rõ vì sao cần Euler ẩn (CK 2023.2 C6a)</h4>
    <ul>
      <li><strong>Euler hiện (Explicit Euler):</strong> Từ Taylor bậc 1 <code>y(xₖ + h) ≈ y(xₖ) + h·y'(xₖ)</code> ⇒ <strong><code>yₖ₊₁ = yₖ + h·f(xₖ, yₖ)</code></strong>. Chỉ nhìn độ dốc ở <em>đầu bước</em> rồi đi thẳng nên rất dễ lệch hoặc <strong>dao động bùng nổ</strong> nếu bước <code>h</code> hơi lớn trên phương trình giảm nhanh ("cứng").</li>
      <li><strong>Euler ẩn (Implicit / Backward Euler):</strong> Lấy độ dốc ở <em>cuối bước</em> ⇒ <strong><code>yₖ₊₁ = yₖ + h·f(xₖ₊₁, yₖ₊₁)</code></strong>. Dù sai số toàn cục vẫn là <strong><code>O(h)</code></strong> (KHÔNG phải <code>O(h²)</code>!), Euler ẩn <strong>ổn định tuyệt đối (A-stable)</strong> — nhìn ngay sự khác biệt trên <code>y' = −5y</code> với <code>h = 0.5</code>:</li>
    </ul>
    ${SVG_EULER_EXPLICIT_VS_IMPLICIT}
    <p><strong>Ví dụ chạy tay Euler ẩn (CK 2023.2 Đ1 C6a):</strong> <code>y' = x(y + 1), y(1) = 3, h = 0.1</code> — tính <code>y(1.1), y(1.2)</code>:</p>
    <div class="step-calc">
      Viết công thức ẩn: <code>yₖ₊₁ = yₖ + h·xₖ₊₁(yₖ₊₁ + 1)</code> → gom <code>yₖ₊₁</code> sang trái: <code>(1 − h·xₖ₊₁)yₖ₊₁ = yₖ + h·xₖ₊₁</code><br>
      ⇒ <strong><code>yₖ₊₁ = (yₖ + h·xₖ₊₁) / (1 − h·xₖ₊₁)</code></strong><br>
      • <code>k = 0 (x₁ = 1.1)</code>: <code>y(1.1) = (3 + 0.1·1.1) / (1 − 0.1·1.1) = 3.11 / 0.89 = <strong>3.4943820</strong></code><br>
      • <code>k = 1 (x₂ = 1.2)</code>: <code>y(1.2) = (3.4943820 + 0.12) / 0.88 = <strong>4.1072523</strong></code>
    </div>

    <h4>3. Euler cải tiến / Hình thang (Heun) — Cơ chế "Dự báo nháp → Hiệu chỉnh"</h4>
    <p>Thay vì chỉ tin độ dốc đầu đoạn <code>f₀ = f(xₖ, yₖ)</code>, ta dùng Euler hiện để <strong>bước nháp</strong> tới cuối đoạn <code>(xₖ₊₁, yₖ*)</code>, đo độ dốc cuối đoạn <code>f* = f(xₖ₊₁, yₖ*)</code>, rồi quay về <code>(xₖ, yₖ)</code> bước thật bằng <strong>trung bình cộng hai độ dốc <code>(f₀ + f*)/2</code></strong>!</p>
    ${SVG_EULER_VS_HEUN}
    <div class="step-calc">
      • <strong>Bước nháp (Dự báo):</strong> &nbsp; <code>yₖ* = yₖ + h · f(xₖ, yₖ)</code><br>
      • <strong>Bước thật (Hiệu chỉnh):</strong> &nbsp; <code>yₖ₊₁ = yₖ + (h/2) · [ f(xₖ, yₖ) + f(<strong>xₖ₊₁</strong>, yₖ*) ]</code> &nbsp; <em>(bậc toàn cục <strong>O(h²)</strong>!)</em>
    </div>
    <p><strong>Ví dụ chạy tay Heun trên hệ 2 PT (CK 2025.2 Đ1 C4, bước <code>k = 0</code>):</strong> <code>x' = t + x + y, y' = xy + 2x + 1</code> với <code>x(1) = 2, y(1) = −2, h = 0.1</code>:</p>
    <div class="step-calc emerald">
      • Tại <code>t₀ = 1</code>: <code>f₀ = 1 + 2 − 2 = 1</code>; &nbsp; <code>g₀ = 2(−2) + 4 + 1 = 1</code><br>
      • Dự báo (Euler hiện): <code>x₀* = 2 + 0.1(1) = 2.1</code>; &nbsp; <code>y₀* = −2 + 0.1(1) = −1.9</code><br>
      • Đo lại dốc tại <strong><code>t₁ = 1.1</code></strong> (KHÔNG giữ <code>t = 1</code>!): <code>f* = 1.1 + 2.1 − 1.9 = 1.3</code>; &nbsp; <code>g* = 2.1(−1.9) + 4.2 + 1 = 1.21</code><br>
      • Hiệu chỉnh: <code>x₁ = 2 + 0.05(1 + 1.3) = <strong>2.1150000</strong></code>; &nbsp; <code>y₁ = −2 + 0.05(1 + 1.21) = <strong>−1.8895000</strong></code>
    </div>

    <h4>4. Runge–Kutta bậc 4 cổ điển (RK4) — Nhìn tận mắt 4 lần dò độ dốc k₁, k₂, k₃, k₄</h4>
    <p>Heun chỉ sửa 1 lần ở cuối đoạn nên đạt <code>O(h²)</code>. RK4 đi xa hơn: nó thực hiện <strong>4 phát bắn thăm dò</strong> (1 ở đầu đoạn, 2 lần tinh chỉnh ngay giữa đoạn <code>xₖ + h/2</code>, 1 ở cuối đoạn), rồi gộp trọng số <code>1 : 2 : 2 : 1</code> chia 6 để khớp chuỗi Taylor tới tận <code>h⁴</code>!</p>
    ${SVG_RK4_GEOMETRY}
    ${SVG_RK4_SLOPES}
    <div class="eq-line"><code>k₁ = h·f(xₖ, yₖ) &nbsp;|&nbsp; k₂ = h·f(xₖ+h/2, yₖ+k₁/2) &nbsp;|&nbsp; k₃ = h·f(xₖ+h/2, yₖ+k₂/2) &nbsp;|&nbsp; k₄ = h·f(xₖ+h, yₖ+k₃) &nbsp;⇒&nbsp; yₖ₊₁ = yₖ + (k₁+2k₂+2k₃+k₄)/6</code></div>

    <h4>5. Hạ bậc ODE cấp 2 (y″ = g(x, y, y′)) &amp; Quy trình chạy song song 4 tầng (CK 2025.1 C5)</h4>
    <p>Tại sao chỉ cần đặt <strong><code>z = y'</code></strong> là giải được mọi PT vi phân cấp 2? Hãy nghĩ theo vật lý: biết <em>gia tốc</em> <code>y''</code>, muốn tìm <em>vị trí</em> <code>y</code> ta phải theo dõi song song <strong>vận tốc <code>z = y'</code></strong>! Lúc này 1 PT cấp 2 tách thành hệ 2 PT cấp 1 ghép đôi — và trong RK4 ta phải tính <strong>đồng thời từng cặp <code>(kᵢ, lᵢ)</code> theo từng tầng 1 → 2 → 3 → 4</strong>:</p>
    ${SVG_ODE_COUPLED_LANES}
    <div class="step-calc emerald">
      • <strong>Tầng 1:</strong> <code>k₁ = h·f(xₖ, yₖ, zₖ)</code>; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>l₁ = h·g(xₖ, yₖ, zₖ)</code><br>
      • <strong>Tầng 2:</strong> <code>k₂ = h·f(xₖ+h/2, yₖ+k₁/2, zₖ+l₁/2)</code>; &nbsp; <code>l₂ = h·g(xₖ+h/2, yₖ+k₁/2, zₖ+l₁/2)</code><br>
      • <strong>Tầng 3:</strong> <code>k₃ = h·f(xₖ+h/2, yₖ+k₂/2, zₖ+l₂/2)</code>; &nbsp; <code>l₃ = h·g(xₖ+h/2, yₖ+k₂/2, zₖ+l₂/2)</code><br>
      • <strong>Tầng 4:</strong> <code>k₄ = h·f(xₖ+h, yₖ+k₃, zₖ+l₃)</code>; &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <code>l₄ = h·g(xₖ+h, yₖ+k₃, zₖ+l₃)</code><br>
      ⇒ <strong><code>yₖ₊₁ = yₖ + (k₁+2k₂+2k₃+k₄)/6</code></strong> &nbsp;|&nbsp; <strong><code>zₖ₊₁ = zₖ + (l₁+2l₂+2l₃+l₄)/6</code></strong>
    </div>

    <h4>6. Sơ đồ khối chuẩn đi thi (CK 2022.1 C6 &amp; CK 2023.2 Đ1 C6b)</h4>
    <p>Nếu đề yêu cầu vẽ sơ đồ khối thuật toán Heun hoặc RK4 trên đoạn <code>[x₀; X]</code> bước <code>h</code>, chỉ cần vẽ đúng 5 khối chuẩn dưới đây (nhớ mũi tên vòng lặp quay ngược lên trên hình thoi kiểm tra <code>x &lt; X ?</code>!):</p>
    ${SVG_ODE_FLOWCHART}
  `,
  traps: `<ul>
    <li><strong>Bẫy 1 — Giữ nguyên <code>tₖ</code> thay vì <code>tₖ₊₁</code> ở bước hiệu chỉnh Heun (CK 2025.2 Đ1 C4)!</strong> Rất nhiều bạn thay <code>t = 1</code> vào <code>f(t, x*, y*)</code> thay vì <code>t = 1.1</code>. Nhớ: <code>y*</code> là dự báo ở <em>cuối bước</em> <code>xₖ + h</code>!</li>
    <li><strong>Bẫy 2 — Nhân <code>h</code> HAI LẦN (hoặc quên nhân <code>h</code>) trong RK4:</strong> Chuẩn HUST &amp; FaMI gộp sẵn <code>h</code> vào trong <code>kᵢ = h·f(…)</code>, nên bước cộng cuối chỉ là <code>+(k₁+2k₂+2k₃+k₄)/6</code> — TUYỆT ĐỐI không nhân thêm <code>h</code> ở ngoài nữa!</li>
    <li><strong>Bẫy 3 — Thay <code>xₖ</code> thay vì <code>xₖ₊₁</code> trong Euler ẩn:</strong> Công thức đúng là <code>yₖ₊₁ = yₖ + h·f(<strong>xₖ₊₁</strong>, yₖ₊₁)</code>! Dùng nhầm <code>x₀ = 1</code> thay vì <code>x₁ = 1.1</code> là sai ngay từ bước đầu.</li>
    <li><strong>Bẫy 4 — Quên đổi Casio fx-880BTG sang Radian khi có <code>cos, sin</code>!</strong> Trong CK 2023.1 Đ2 C4 (<code>cos(y² + 2y')</code>) và CK 2022.2 Đ1 C4 (<code>cos(y + y')</code>), để Degree là sai sạch toàn bộ bảng!</li>
    <li><strong>Bẫy 5 — Lẫn <code>kᵢ</code> với <code>lᵢ</code> hoặc quên tính <code>z₁</code> khi làm bước 2 của ODE cấp 2:</strong> Luôn nhớ <code>y</code> chỉ ghép với <code>k</code>, <code>z = y'</code> chỉ ghép với <code>l</code>, tính xong cả cặp tầng <code>i</code> mới qua tầng <code>i+1</code>. Dù đề chỉ hỏi <code>y(1.4)</code> vẫn bắt buộc phải có <code>z(1.2)</code> để chạy bước 2!</li>
    <li><strong>Bẫy 6 — Lầm tưởng Euler ẩn đạt bậc <code>O(h²)</code>:</strong> Nhìn bảng so sánh trên <code>y' = y</code> thấy ngay: Euler ẩn sai số cùng cỡ <strong><code>O(h)</code></strong> với Euler hiện; ưu điểm của nó là <em>tính ổn định</em> trên bài cứng! Muốn bậc <code>O(h²)</code> phải dùng <strong>Heun / Hình thang</strong>.</li>
  </ul>`,
  summaryHtml: `
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Phương pháp</th><th>Số lần tính <code>f</code>/bước</th><th>Sai số cục bộ</th><th>Sai số toàn cục</th><th>Đặc điểm nổi bật</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Euler hiện</strong></td><td>1</td><td><code>O(h²)</code></td><td><code>O(h)</code></td><td>Đơn giản nhất, dễ nổ khi bài cứng</td></tr>
        <tr><td class="left"><strong>Euler ẩn</strong></td><td>Giải PT <code>yₖ₊₁</code></td><td><code>O(h²)</code></td><td><strong><code>O(h)</code></strong></td><td>Siêu ổn định (A-stable), CK 2023.2</td></tr>
        <tr><td class="left"><strong>Heun / Hình thang</strong></td><td>2</td><td><code>O(h³)</code></td><td><strong><code>O(h²)</code></strong></td><td>Dự báo–Hiệu chỉnh, hay thi hệ 2D!</td></tr>
        <tr><td class="left"><strong>RK4 cổ điển</strong></td><td>4</td><td><code>O(h⁵)</code></td><td><strong><code>O(h⁴)</code></strong></td><td>Chuẩn vàng độ chính xác (chia 2 <code>h</code> → ÷16!)</td></tr>
      </tbody>
    </table></div>
    <p><strong>Quy trình 5 bước ăn trọn 2đ Chương 7:</strong> (1) Chuyển máy sang <strong>Radian</strong> nếu có <code>sin/cos</code> → (2) Nếu PT bậc 2, viết rõ đặt <code>z = y'</code> và điều kiện <code>(x₀, y₀, z₀)</code> → (3) Ghi rõ công thức quy ước <code>kᵢ = h·f(…), lᵢ = h·g(…)</code> → (4) Lập bảng theo từng bước <code>k = 0, 1, …</code> (giữ 7 chữ số thập phân, tính song song từng tầng!) → (5) Soát nhanh dấu của <code>y₁ − y₀</code> với <code>h·y'(x₀)</code> (khi bước nhỏ không thể ngược dấu!).</p>`
};
