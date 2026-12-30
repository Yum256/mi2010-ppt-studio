// Sổ tay Lý thuyết hiểu bản chất — Phần 2 (Chuyên đề 5 → 7)
window.PPT_THEORY_DEEP = window.PPT_THEORY_DEEP || {};

const SVG_LSQ_VS_INTERP = `
<div class="svg-box">
<svg viewBox="0 0 660 185" width="660" height="185" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Phân biệt Nội suy đi qua điểm và Bình phương tối thiểu cực tiểu hóa phần dư">
  <!-- Left: Interpolation -->
  <text x="165" y="18" font-size="12" font-weight="800" fill="#1d4ed8" text-anchor="middle">Nội suy (đi qua ĐÚNG mọi điểm)</text>
  <line x1="35" y1="150" x2="295" y2="150" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 55 130 C 95 45, 130 165, 175 95 S 245 30, 275 68" fill="none" stroke="#1d4ed8" stroke-width="2.3"/>
  <g fill="#1d4ed8"><circle cx="55" cy="130" r="4"/><circle cx="110" cy="88" r="4"/><circle cx="175" cy="95" r="4"/><circle cx="228" cy="60" r="4"/><circle cx="275" cy="68" r="4"/></g>
  <text x="165" y="171" font-size="10.2" fill="#475569" text-anchor="middle">Dùng khi bảng số liệu CHÍNH XÁC (ít nhiễu)</text>

  <line x1="330" y1="16" x2="330" y2="174" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Least Squares -->
  <text x="495" y="18" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">Bình phương tối thiểu (min ∑ rᵢ²)</text>
  <line x1="365" y1="150" x2="625" y2="150" stroke="#64748b" stroke-width="1.2"/>
  <line x1="380" y1="132" x2="610" y2="48" stroke="#047857" stroke-width="2.4"/>
  <!-- Residuals -->
  <g stroke="#b45309" stroke-width="1.5" stroke-dasharray="3 2">
    <line x1="395" y1="126" x2="395" y2="138"/>
    <line x1="445" y1="108" x2="445" y2="85"/>
    <line x1="500" y1="88" x2="500" y2="108"/>
    <line x1="555" y1="68" x2="555" y2="54"/>
    <line x1="600" y1="52" x2="600" y2="66"/>
  </g>
  <g fill="#0f172a"><circle cx="395" cy="138" r="4"/><circle cx="445" cy="85" r="4"/><circle cx="500" cy="108" r="4"/><circle cx="555" cy="54" r="4"/><circle cx="600" cy="66" r="4"/></g>
  <text x="495" y="171" font-size="10.2" fill="#475569" text-anchor="middle">Đoạn nét đứt là phần dư rᵢ = f(xᵢ) − yᵢ</text>
</svg>
</div>`;

const SVG_TRAP_SIMP = `
<div class="svg-box">
<svg viewBox="0 0 660 190" width="660" height="190" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh Hình thang và Simpson">
  <!-- Trapezoid -->
  <text x="165" y="18" font-size="12" font-weight="800" fill="#1d4ed8" text-anchor="middle">Hình thang — nối đoạn THẲNG (O(h²))</text>
  <line x1="35" y1="150" x2="295" y2="150" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 55 122 L 130 62 L 205 90 L 275 48 L 275 150 L 55 150 Z" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="1.7"/>
  <path d="M 55 122 Q 115 36 170 74 T 275 48" fill="none" stroke="#0f172a" stroke-width="2.2"/>
  <text x="165" y="172" font-size="10.3" fill="#1e3a8a" font-weight="700" text-anchor="middle">ΔI ≤ M₂(b−a)h² / 12   (mọi n ≥ 1)</text>

  <line x1="330" y1="16" x2="330" y2="176" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Simpson -->
  <text x="495" y="18" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">Simpson — cung PARABOL qua 3 điểm (O(h⁴))</text>
  <line x1="365" y1="150" x2="625" y2="150" stroke="#64748b" stroke-width="1.2"/>
  <path d="M 385 122 Q 460 28 535 90 T 605 48 L 605 150 L 385 150 Z" fill="#d1fae5" fill-opacity="0.75" stroke="#047857" stroke-width="1.7"/>
  <path d="M 385 122 Q 445 36 500 74 T 605 48" fill="none" stroke="#0f172a" stroke-width="2.2"/>
  <g fill="#047857" font-size="10" font-weight="800" text-anchor="middle">
    <text x="385" y="164">1</text><text x="440" y="164">4</text><text x="495" y="164">2</text><text x="550" y="164">4</text><text x="605" y="164">1</text>
  </g>
  <text x="495" y="180" font-size="10.3" fill="#065f46" font-weight="700" text-anchor="middle">ΔI ≤ M₄(b−a)h⁴ / 180   (n CHẴN)</text>
</svg>
</div>`;

const SVG_ODE_SLOPES = `
<div class="svg-box">
<svg viewBox="0 0 660 155" width="660" height="155" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh lấy mẫu độ dốc Euler, Heun và RK4">
  <rect x="18" y="18" width="196" height="118" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4"/>
  <text x="116" y="40" font-size="12" font-weight="800" fill="#334155" text-anchor="middle">Euler hiện — O(h)</text>
  <text x="116" y="66" font-size="10.6" fill="#475569" text-anchor="middle">1 độ dốc tại đầu đoạn</text>
  <text x="116" y="92" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle" font-family="'Roboto Mono',monospace">y₁ = y₀ + h·f(x₀, y₀)</text>
  <text x="116" y="118" font-size="10" fill="#b45309" font-weight="700" text-anchor="middle">Trượt nhanh nếu h lớn</text>

  <rect x="232" y="18" width="196" height="118" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="330" y="40" font-size="12" font-weight="800" fill="#1e3a8a" text-anchor="middle">Euler hình thang — O(h²)</text>
  <text x="330" y="66" font-size="10.6" fill="#334155" text-anchor="middle">TB 2 đầu (dự báo → sửa)</text>
  <text x="330" y="92" font-size="10.3" font-weight="700" fill="#1d4ed8" text-anchor="middle" font-family="'Roboto Mono',monospace">y₁ = y₀ + (h/2)(f₀ + f*)</text>
  <text x="330" y="118" font-size="10" fill="#1d4ed8" font-weight="700" text-anchor="middle">Nhớ thay xₖ₊₁ vào f*!</text>

  <rect x="446" y="18" width="196" height="118" rx="10" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
  <text x="544" y="40" font-size="12" font-weight="800" fill="#065f46" text-anchor="middle">RK4 cổ điển — O(h⁴)</text>
  <text x="544" y="66" font-size="10.6" fill="#334155" text-anchor="middle">4 độ dốc (đầu, 2 giữa, cuối)</text>
  <text x="544" y="92" font-size="10.1" font-weight="700" fill="#047857" text-anchor="middle" font-family="'Roboto Mono',monospace">Δy = (k₁+2k₂+2k₃+k₄)/6</text>
  <text x="544" y="118" font-size="10" fill="#047857" font-weight="700" text-anchor="middle">Chuẩn vàng thi cuối kỳ!</text>
</svg>
</div>`;

window.PPT_THEORY_DEEP['lsq'] = {
  essence: `<p>Số liệu thực nghiệm luôn có nhiễu đo, nên nếu ép đa thức đi qua hết mọi điểm nó sẽ dao động điên cuồng. <strong>Bình phương tối thiểu</strong> tìm hàm đơn giản <code>y = c₁φ₁(x) + c₂φ₂(x)</code> sao cho <code>S = ∑[yᵢ − f(xᵢ)]²</code> đạt cực tiểu — dẫn đến hệ phương trình chuẩn 2×2 rất đẹp!</p>`,
  mechanics: `${SVG_LSQ_VS_INTERP}
    <h4>Bảng tuyến tính hóa 100% dạng từng thi CK (2018–2025)</h4>
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Dạng đề bài</th><th>Đổi biến tuyến tính <code>Y = c₁φ₁ + c₂φ₂</code></th><th>Hồi ngược tham số</th><th>Đã thi</th></tr></thead>
      <tbody>
        <tr><td class="left"><code>y = ae^(bx) + c</code></td><td><code>Y = ln(y − c) = ln a + bx</code></td><td><code>a = e^(c₁), b = c₂</code></td><td>2024.2, 2025.1</td></tr>
        <tr><td class="left"><code>y = ae^(bx)</code> (<strong>y &lt; 0!</strong>)</td><td><code>Y = ln(−y) = ln(−a) + bx</code></td><td><code>a = −e^(c₁), b = c₂</code></td><td>2019.1 ĐI</td></tr>
        <tr><td class="left"><code>y = axᵇ</code> (y &lt; 0 thì −y)</td><td><code>Y = ln y = ln a + b ln x</code></td><td><code>a = e^(c₁), b = c₂</code></td><td>2021.2, 2019.1 ĐII</td></tr>
        <tr><td class="left"><code>y = b(x−1)ᵃ</code></td><td><code>Y = ln y = a ln(x−1) + ln b</code></td><td><code>a = c₁, b = e^(c₂)</code></td><td>2022.1</td></tr>
        <tr><td class="left"><code>y = (ax + b)⁻¹</code></td><td><code>Y = 1/y = ax + b</code></td><td><code>a = c₁, b = c₂</code></td><td>2023.2 Đ1</td></tr>
        <tr><td class="left"><code>y = ax² + b/x</code></td><td>Tuyến tính sẵn: <code>φ₁=x², φ₂=1/x</code></td><td><code>a = c₁, b = c₂</code></td><td>2018.1, 2023.1</td></tr>
        <tr><td class="left"><code>y = axⁿ + b</code></td><td>Tuyến tính sẵn: <code>φ₁=xⁿ, φ₂=1</code></td><td><code>a = c₁, b = c₂</code></td><td>2020.1</td></tr>
      </tbody>
    </table></div>`,
  traps: `<ul>
    <li><strong>Bẫy <code>y &lt; 0</code> (CK 2019.1):</strong> Không được bấm <code>ln(y)</code> (máy báo Math ERROR!). Nhân <code>−1</code> cả hai vế → <code>ln(−y) = ln(−a) + bx</code> → trả <code>a = −e^A</code>.</li>
    <li><strong>Quên chuyển hằng số <code>±c</code> trước khi lấy <code>ln</code> (CK 2022.2, 2024.2, 2025.1):</strong> Phải lấy <code>ln(y − c)</code>, KHÔNG phải <code>ln(y) − c</code>.</li>
    <li><strong>Quên <code>exp()</code> khi trả lại <code>a</code> hoặc <code>b</code>!</strong> Giải ra <code>A = ln a</code> chưa phải đáp án cuối.</li>
  </ul>`,
  summaryHtml: `<p>Hệ phương trình chuẩn tổng quát cho <code>Y ≈ c₁φ₁ + c₂φ₂</code>: <code>(∑φ₁²)c₁ + (∑φ₁φ₂)c₂ = ∑φ₁Y</code> và <code>(∑φ₁φ₂)c₁ + (∑φ₂²)c₂ = ∑φ₂Y</code>. Luôn giữ ít nhất 7 chữ số thập phân ở các tổng <code>∑</code>!</p>`
};

window.PPT_THEORY_DEEP['integral'] = {
  essence: `<p>Nhiều hàm rất quen thuộc như <code>e^(−x²)</code>, <code>e^(sin x)</code> không có nguyên hàm sơ cấp! Tích phân số thay đường cong khó tính bằng chuỗi hình thang (bậc 1) hoặc chuỗi cung parabol (bậc 2 — Simpson) rồi cộng diện tích lại.</p>`,
  mechanics: `${SVG_TRAP_SIMP}
    <h4>Hai công thức trụ cột &amp; cách tìm n tối thiểu</h4>
    <ul>
      <li><strong>Hình thang (mọi n ≥ 1):</strong> <code>I ≈ (h/2)[y₀ + yₙ + 2∑<sub>i=1</sub><sup>n−1</sup> yᵢ]</code>, sai số <code>ΔI ≤ M₂(b−a)³ / (12n²)</code>.</li>
      <li><strong>Simpson (n CHẴN):</strong> <code>I ≈ (h/3)[y₀ + yₙ + 4∑<sub>lẻ</sub> yᵢ + 2∑<sub>chẵn trong</sub> yᵢ]</code>, sai số <code>ΔI ≤ M₄(b−a)⁵ / (180n⁴)</code>.</li>
      <li><strong>Cách tìm n đạt sai số ε:</strong> Cho vế phải <code>≤ ε</code>, giải bất phương trình theo <code>n</code>, rồi <strong>làm tròn LÊN</strong> (riêng Simpson phải lấy số <strong>CHẴN</strong> ≥ nghiệm vừa tìm!).</li>
    </ul>`,
  traps: `<ul>
    <li><strong>Nhầm hệ số 4 và 2 trong Simpson:</strong> <code>y₁, y₃, y₅, …</code> (chỉ số <strong>lẻ</strong>) nhân <strong>4</strong>; <code>y₂, y₄, …</code> (chỉ số <strong>chẵn trong</strong>) nhân <strong>2</strong>!</li>
    <li><strong>Nhầm công thức sai số theo <code>h</code> vs <code>n</code>:</strong> Vì <code>h = (b−a)/n</code>, nên <code>(b−a)·h² = (b−a)³/n²</code> và <code>(b−a)·h⁴ = (b−a)⁵/n⁴</code>.</li>
    <li><strong>Đạo hàm cấp 4 của <code>x²eˣ</code> (CK 2025.1):</strong> Dùng Leibniz: <code>(x²eˣ)⁽⁴⁾ = (x² + 8x + 12)eˣ</code> → <code>M₄ = 21e</code> trên <code>[0,1]</code>!</li>
  </ul>`,
  summaryHtml: `<p>Nhớ 2 cặp số thần chú: Hình thang = <strong>(h/2, mẫu 12, M₂, h²)</strong> • Simpson = <strong>(h/3, mẫu 180, M₄, h⁴, n chẵn)</strong>. Nếu đề nói "<code>k</code> chữ số đáng tin sau dấu phẩy" ⇒ <code>ε = 0.5 × 10⁻ᵏ</code>!</p>`
};

window.PPT_THEORY_DEEP['ode'] = {
  essence: `<p>Phương trình vi phân cho ta biết <em>độ dốc</em> <code>y' = f(x, y)</code> tại mọi điểm và 1 điểm xuất phát <code>(x₀, y₀)</code>. Ta đi từng bước nhỏ <code>h</code> giống người leo núi nhìn la bàn: chỉ nhìn 1 lần (Euler), nhìn 2 đầu đoạn rồi trung bình (Euler cải tiến / hình thang), hoặc nhìn 4 vị trí có trọng số (RK4).</p>`,
  mechanics: `${SVG_ODE_SLOPES}
    <h4>1. Quy bài toán bậc 2 về hệ 2 phương trình bậc 1</h4>
    <p>Gặp <code>y'' = g(x, y, y'), y(x₀)=y₀, y'(x₀)=y₀'</code> → đặt <code>z = y'</code> → giải hệ:</p>
    <p><code>y' = z</code> (dùng <code>k₁, k₂, k₃, k₄</code>) và <code>z' = g(x, y, z)</code> (dùng <code>l₁, l₂, l₃, l₄</code>).</p>
    <h4>2. Euler ẩn (CK 2023.2)</h4>
    <p><code>y<sub>k+1</sub> = y<sub>k</sub> + h·f(x<sub>k+1</sub>, y<sub>k+1</sub>)</code> — rút tường minh <code>y<sub>k+1</sub></code> rồi mới thế số (VD: <code>y'=x(y+1) ⇒ y<sub>k+1</sub> = (y<sub>k</sub> + hx<sub>k+1</sub>)/(1 − hx<sub>k+1</sub>)</code>).</p>
    <h4>3. Bảng 4 hệ số RK4 (1D &amp; 2D)</h4>
    <ul>
      <li><code>k₁ = h·f(t, x, y);  l₁ = h·g(t, x, y)</code></li>
      <li><code>k₂ = h·f(t+h/2, x+k₁/2, y+l₁/2);  l₂ = h·g(t+h/2, x+k₁/2, y+l₁/2)</code></li>
      <li><code>k₃ = h·f(t+h/2, x+k₂/2, y+l₂/2);  l₃ = h·g(t+h/2, x+k₂/2, y+l₂/2)</code></li>
      <li><code>k₄ = h·f(t+h, x+k₃, y+l₃);  l₄ = h·g(t+h, x+k₃, y+l₃)</code></li>
      <li><code>x<sub>k+1</sub> = x<sub>k</sub> + (k₁+2k₂+2k₃+k₄)/6;  y<sub>k+1</sub> = y<sub>k</sub> + (l₁+2l₂+2l₃+l₄)/6</code></li>
    </ul>`,
  traps: `<ul>
    <li><strong>Quên cập nhật <code>t</code> lên <code>t<sub>k+1</sub></code> trong bước hiệu chỉnh Euler hình thang!</strong> (Bẫy siêu hay gặp ở bài hệ có biến <code>t</code> tường minh như CK 2025.2 Câu 4!)</li>
    <li><strong>Quên nhân <code>h</code> trong <code>k₁..k₄</code> của RK4</strong> (hoặc nhân nhầm <code>h</code> lần 2 ở cuối).</li>
    <li><strong>Nhầm hàm lượng giác Degree vs Radian</strong> trong <code>cos(2y² + y′)</code> (CK 2023.1) — luôn để Radian!</li>
  </ul>`,
  summaryHtml: `<p>Bậc chính xác toàn cục: Euler hiện <code>O(h)</code> &lt; Euler cải tiến / ẩn <code>O(h²)</code> &lt; RK4 <code>O(h⁴)</code>. Luôn lập bảng <code>(k, tₖ, xₖ*, yₖ*, x<sub>k+1</sub>, y<sub>k+1</sub>)</code> sạch sẽ như mẫu FaMI 2025.2!</p>`
};
