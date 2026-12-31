// Sổ tay Lý thuyết hiểu bản chất — Phần 2 (Chương 3: Hệ TT & Jacobi, Chương 4: Nội suy & Đạo hàm số)
window.PPT_THEORY_DEEP = window.PPT_THEORY_DEEP || {};

// ---------- SVG CHƯƠNG 3: HỆ TT & JACOBI ----------
const SVG_JACOBI_FLOW = `
<div class="svg-box">
<svg viewBox="0 0 680 206" width="680" height="206" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Quy trình chuyển Ax=b thành dạng lặp x=Bx+d trong Jacobi">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Sơ đồ biến đổi Ax = b → x = Bx + d (tách đường chéo chính T)</text>

  <!-- Step 1: Ax = b -->
  <rect x="20" y="42" width="130" height="62" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="85" y="66" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle" font-family="'Roboto Mono',monospace">A·x = b</text>
  <text x="85" y="88" font-size="9.6" fill="#475569" text-anchor="middle">Tách A = D + (L+U)</text>

  <!-- Arrow -->
  <line x1="150" y1="73" x2="178" y2="73" stroke="#1d4ed8" stroke-width="2"/>
  <polygon points="183,73 175,69 175,77" fill="#1d4ed8"/>

  <!-- Step 2: Multiply T = D^-1 -->
  <rect x="186" y="42" width="150" height="62" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.6"/>
  <text x="261" y="63" font-size="11.5" font-weight="800" fill="#b45309" text-anchor="middle">Nhân trái với T = D⁻¹</text>
  <text x="261" y="82" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">T = diag(1/a₁₁,…,1/aₙₙ)</text>
  <text x="261" y="96" font-size="9.4" fill="#64748b" text-anchor="middle">TA·x = Tb</text>

  <!-- Arrow -->
  <line x1="336" y1="73" x2="364" y2="73" stroke="#047857" stroke-width="2"/>
  <polygon points="369,73 361,69 361,77" fill="#047857"/>

  <!-- Step 3: x = (I - TA)x + Tb -->
  <rect x="372" y="42" width="148" height="62" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.7"/>
  <text x="446" y="64" font-size="12" font-weight="800" fill="#065f46" text-anchor="middle" font-family="'Roboto Mono',monospace">x = Bx + d</text>
  <text x="446" y="83" font-size="10" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">B = I − TA</text>
  <text x="446" y="97" font-size="10" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">d = Tb</text>

  <!-- Arrow -->
  <line x1="520" y1="73" x2="546" y2="73" stroke="#047857" stroke-width="2"/>
  <polygon points="551,73 543,69 543,77" fill="#047857"/>

  <!-- Step 4: Loop -->
  <rect x="554" y="42" width="106" height="62" rx="9" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.6"/>
  <text x="607" y="66" font-size="11.5" font-weight="800" fill="#ffffff" text-anchor="middle">Lặp</text>
  <text x="607" y="85" font-size="10" font-family="'Roboto Mono',monospace" fill="#dbeafe" text-anchor="middle">x⁽ᵏ⁺¹⁾=Bx⁽ᵏ⁾+d</text>

  <!-- Bottom comparison -->
  <rect x="20" y="122" width="308" height="72" rx="9" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
  <text x="174" y="142" font-size="11.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Trường hợp 1: Chéo trội HÀNG (ưu tiên!)</text>
  <text x="174" y="162" font-size="10.4" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">|aᵢᵢ| &gt; ∑<tspan dy="3" font-size="8">j≠i</tspan><tspan dy="-3">|aᵢⱼ|  •  chuẩn ‖·‖∞  •  λ = 1</tspan></text>
  <text x="174" y="182" font-size="10.2" font-weight="700" fill="#1d4ed8" text-anchor="middle" font-family="'Roboto Mono',monospace">q = max<tspan dy="3" font-size="8">i</tspan><tspan dy="-3"> (∑|aᵢⱼ| / |aᵢᵢ|) &lt; 1</tspan></text>

  <rect x="352" y="122" width="308" height="72" rx="9" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.5"/>
  <text x="506" y="142" font-size="11.5" font-weight="800" fill="#065f46" text-anchor="middle">Trường hợp 2: Chéo trội CỘT</text>
  <text x="506" y="162" font-size="10.4" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">|aⱼⱼ| &gt; ∑<tspan dy="3" font-size="8">i≠j</tspan><tspan dy="-3">|aᵢⱼ|  •  chuẩn ‖·‖₁</tspan></text>
  <text x="506" y="182" font-size="10.2" font-weight="700" fill="#b45309" text-anchor="middle" font-family="'Roboto Mono',monospace">q = max<tspan dy="3" font-size="8">j</tspan><tspan dy="-3"> (∑|aᵢⱼ|/|aⱼⱼ|) • λ = max|aᵢᵢ|/min|aᵢᵢ|</tspan></text>
</svg>
</div>`;

const SVG_MATRIX_NORMS = `
<div class="svg-box">
<svg viewBox="0 0 680 144" width="680" height="144" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Minh họa trực quan cách cộng hàng (chuẩn vô cùng) và cộng cột (chuẩn 1) của ma trận B">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Cách nhẩm nhanh ‖B‖∞ (tổng HÀNG) vs ‖B‖₁ (tổng CỘT) không bao giờ lẫn!</text>

  <!-- Row norm visual -->
  <g transform="translate(50,38)">
    <rect x="0" y="0" width="160" height="22" rx="4" fill="#dbeafe" stroke="#1d4ed8"/>
    <rect x="0" y="28" width="160" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
    <rect x="0" y="56" width="160" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="80" y="15" font-size="10" font-weight="700" fill="#1e3a8a" text-anchor="middle">|b₁₁| + |b₁₂| + |b₁₃| → Σ₁</text>
    <text x="80" y="43" font-size="10" fill="#475569" text-anchor="middle">|b₂₁| + |b₂₂| + |b₂₃| → Σ₂</text>
    <text x="80" y="71" font-size="10" fill="#475569" text-anchor="middle">|b₃₁| + |b₃₂| + |b₃₃| → Σ₃</text>
    <text x="200" y="44" font-size="11.5" font-weight="800" fill="#1d4ed8">‖B‖∞ = max(Σ₁, Σ₂, Σ₃)</text>
    <text x="200" y="61" font-size="9.5" fill="#475569">Cộng NGANG từng hàng (∞ = nằm ngang!)</text>
  </g>

  <line x1="365" y1="34" x2="365" y2="128" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Col norm visual -->
  <g transform="translate(390,38)">
    <rect x="0" y="0" width="38" height="78" rx="4" fill="#d1fae5" stroke="#047857"/>
    <rect x="44" y="0" width="38" height="78" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
    <rect x="88" y="0" width="38" height="78" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="19" y="42" font-size="10" font-weight="800" fill="#065f46" text-anchor="middle">↓Σ₁</text>
    <text x="63" y="42" font-size="10" fill="#475569" text-anchor="middle">↓Σ₂</text>
    <text x="107" y="42" font-size="10" fill="#475569" text-anchor="middle">↓Σ₃</text>
    <text x="142" y="44" font-size="11.5" font-weight="800" fill="#047857">‖B‖₁ = max(Σ₁, Σ₂, Σ₃)</text>
    <text x="142" y="61" font-size="9.5" fill="#475569">Cộng DỌC từng cột (1 = dựng đứng!)</text>
  </g>
</svg>
</div>`;

window.PPT_THEORY_DEEP['linear'] = {
  essence: `
    <p><strong>Tại sao phải lặp thay vì bấm Gauss khử thẳng?</strong> Với hệ cỡ nhỏ 3×3 hay 4×4, Gauss cho nghiệm chính xác ngay. Nhưng trong thực tế mô phỏng (kết cấu, mạch điện, khí động học), ma trận <code>A</code> có hàng triệu ẩn và rất thưa (99% là số 0). Khử Gauss làm ma trận bị <em>điền đầy</em> và tích tụ sai số làm tròn khổng lồ. Phương pháp lặp <strong>Jacobi</strong> chỉ giữ lại phép nhân ma trận–véc-tơ <code>Bx + d</code>, cực kỳ nhanh và ổn định nếu <code>A</code> đủ "lớn trên đường chéo".</p>
    <p><strong>Trực giác 1 câu:</strong> Mỗi phương trình thứ <code>i</code> bị phần tử đường chéo <code>aᵢᵢ</code> "áp đảo" toàn bộ các phần tử còn lại cộng lại → ta rút <code>xᵢ</code> theo các biến kia; sai số sau mỗi vòng lặp tự động co lại ít nhất theo tỉ lệ <code>q &lt; 1</code>.</p>
  `,
  mechanics: `
    <h4>1. Quy trình chuyển Ax = b sang dạng lặp Jacobi x = Bx + d</h4>
    ${SVG_JACOBI_FLOW}
    <p>Viết cụ thể từng phần tử của <code>B = I − TA</code> và <code>d = Tb</code> (cách nhanh nhất để nhập thẳng vào <code>MatA, MatB</code> của Casio 880!):</p>
    <div class="step-calc">
      • Đường chéo chính của <code>B</code>: &nbsp; <strong>b<sub>ii</sub> = 0</strong> (mọi <code>i</code> — nhớ kiểm tra ngay điều này!)<br>
      • Ngoài đường chéo (<code>j ≠ i</code>): &nbsp; <strong>b<sub>ij</sub> = −a<sub>ij</sub> / a<sub>ii</sub></strong> (nhớ đảo dấu!)<br>
      • Véc-tơ tự do: &nbsp; <strong>d<sub>i</sub> = b<sub>i</sub> / a<sub>ii</sub></strong> (GIỮ nguyên dấu của <code>b<sub>i</sub></code>!)
    </div>

    <h4>2. Mẹo nhớ không bao giờ lẫn ‖B‖∞ (hàng) và ‖B‖₁ (cột)</h4>
    ${SVG_MATRIX_NORMS}
    <p><strong>Tại sao chéo trội cột phải nhân thêm <code>λ = max|aᵢᵢ| / min|aᵢᵢ|</code>?</strong> Vì khi đặt <code>y = D·x</code> (nhân từng hàng với <code>aᵢᵢ</code>), phép lặp trong biến <code>y</code> có ma trận co đúng bằng <code>‖I − AT‖₁ = q<sub>cột</sub> &lt; 1</code>! Lúc đổi ngược về <code>x = D⁻¹·y</code>, sai số giữa <code>y</code> và <code>x</code> chênh nhau tối đa đúng bằng tỉ lệ giữa phần tử đường chéo lớn nhất và nhỏ nhất — chính là <code>λ</code>!</p>

    <h4>3. Hai công thức đánh giá sai số (Hậu nghiệm &amp; Tiên nghiệm)</h4>
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Loại đánh giá</th><th>Công thức</th><th>Khi nào dùng?</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Hậu nghiệm (*)</strong></td><td><code>‖xₙ − x*‖ ≤ [λ·q / (1 − q)] · ‖xₙ − xₙ₋₁‖</code></td><td>Sau khi tính đến <code>xₙ</code>, kết luận sai số thực tế đã đạt được</td></tr>
        <tr><td class="left"><strong>Tiên nghiệm</strong></td><td><code>‖xₙ − x*‖ ≤ [λ·qⁿ / (1 − q)] · ‖x₁ − x₀‖ ≤ ε</code></td><td>Hỏi "<em>cần ít nhất bao nhiêu lần lặp</em> để đạt sai số ε?"</td></tr>
      </tbody>
    </table></div>
    <p>Cách giải bất phương trình tiên nghiệm ra <code>n</code> (tự biến đổi để khỏi học vẹt!):</p>
    <div class="step-calc">
      qⁿ ≤ ε·(1 − q) / (λ·‖x₁ − x₀‖)<br>
      Lấy <code>ln</code> 2 vế — <strong>CHÚ Ý: vì <code>0 &lt; q &lt; 1</code> nên <code>ln(q) &lt; 0</code> ⇒ ĐỔI CHIỀU BẤT PHƯƠNG TRÌNH!</strong><br>
      ⇒ <strong>n ≥ ln[ ε(1 − q) / (λ‖x₁ − x₀‖) ] / ln(q)</strong> &nbsp;→ luôn <strong>làm tròn LÊN</strong> (<code>ceil</code>)!
    </div>

    <h4>4. Dạng lặp đơn tổng quát <code>x = Bx + d</code> (CK 2020.1 Câu 3)</h4>
    <p>Nếu đề đã cho sẵn <code>B, d</code> (không bắt tách từ <code>A</code>), chỉ cần kiểm tra <code>q = ‖B‖∞ &lt; 1</code> (hoặc <code>‖B‖₁ &lt; 1</code>) — khi đó <strong>luôn có <code>λ = 1</code></strong>, lặp thẳng <code>xₖ₊₁ = Bxₖ + d</code> và đánh giá <code>‖xₙ − x*‖ ≤ [q/(1−q)]·‖xₙ − xₙ₋₁‖</code>.</p>

    <h4>5. Công thức lặp tìm ma trận nghịch đảo A⁻¹ (CK 2018.1 Câu 6)</h4>
    <p>Nếu <code>A</code> chéo trội hàng, đặt <code>T = diag(1/a₁₁, …, 1/aₙₙ)</code> và <code>G = I − TA</code>. Khi đó <code>‖G‖∞ = q &lt; 1</code>, nên chuỗi Neumann hội tụ:</p>
    <div class="step-calc">
      TA = I − G ⇒ A⁻¹ = (I − G)⁻¹·T = (I + G + G² + G³ + …)·T<br>
      ⇒ Dãy lặp: &nbsp; <strong>X₀ = T; &nbsp; Xₖ₊₁ = (I − TA)Xₖ + T = GXₖ + T</strong> &nbsp; (sai số <code>‖Xₖ − A⁻¹‖∞ ≤ [q/(1−q)]‖Xₖ − Xₖ₋₁‖∞</code>)
    </div>

    <h4>6. Phương pháp Gauss-Jordan &amp; Phần tử khử toàn phần (GK 2025.1 C9)</h4>
    <p>Khác với khử Gauss (chỉ khử tam giác dưới rồi thế ngược), <strong>Gauss-Jordan</strong> khử cả <em>trên lẫn dưới</em> đường chéo chính để đưa <code>[A | b]</code> thẳng về <code>[I | x]</code>. Khi chọn phần tử khử toàn phần: ở mỗi bước, tìm phần tử <code>|aᵢⱼ|</code> <strong>lớn nhất</strong> trong các hàng/cột chưa chọn. Mẹo sách HUST tránh phân số khi khử: nhân hàng đích với <code>|p|</code> rồi trừ để giữ số nguyên (VD ở bước 1 có <code>p₁ = −9</code> tại <code>(3,3)</code> thì <code>a₂₂' = 9(−5) − (−1)(2) = −43</code>, thực chất là <code>−43/9</code>).</p>
  `,
  traps: `<ul>
    <li><strong>Bẫy 1 — Quên <code>λ</code> khi làm chéo trội cột!</strong> Với ma trận vừa trội hàng vừa trội cột (như CK 2025.2 C2), <strong>luôn chọn chéo trội hàng</strong> để được <code>λ = 1</code> gọn nhẹ nhất!</li>
    <li><strong>Bẫy 2 — Không đổi dấu khi lập <code>B = I − TA</code>:</strong> Rất nhiều bạn quên dấu trừ của <code>−aᵢⱼ/aᵢᵢ</code>. Kiểm tra nhanh: nếu <code>aᵢᵢ &gt; 0</code> và <code>aᵢⱼ &lt; 0</code> thì <code>bᵢⱼ</code> phải <strong>DƯƠNG</strong>!</li>
    <li><strong>Bẫy 3 — Làm tròn xuống số bước <code>n</code>:</strong> Giải ra <code>n ≥ 11.1658</code> mà ghi <code>n = 11</code> là sai (bước 11 chưa đạt <code>10⁻³</code>!). Bắt buộc lấy <strong><code>n = 12</code></strong>.</li>
    <li><strong>Bẫy 4 — Dùng nhầm <code>‖x₂ − x₁‖</code> trong công thức tiên nghiệm:</strong> Công thức tiên nghiệm luôn dùng <strong><code>‖x₁ − x₀‖</code></strong> (hiệu ở bước ĐẦU TIÊN)!</li>
    <li><strong>Bẫy 5 — Nhầm chuẩn <code>‖·‖∞</code> với <code>‖·‖₁</code>:</strong> <code>‖·‖∞</code> là <em>tổng hàng / max thành phần véc-tơ</em> (chữ ∞ nằm ngang!). <code>‖·‖₁</code> là <em>tổng cột / tổng trị tuyệt đối véc-tơ</em> (số 1 đứng dọc!).</li>
  </ul>`,
  summaryHtml: `<p><strong>Quy trình 5 bước Jacobi ăn trọn 2đ:</strong> (1) Viết đủ từng bất đẳng thức kiểm tra chéo trội hàng/cột → (2) Chọn chéo trội hàng (ưu tiên) → ghi rõ <code>T, B = I − TA, d = Tb, q, λ</code> → (3) Viết công thức hậu nghiệm <code>(*)</code> → (4) Bấm <strong>Casio 880 Matrix 4×4</strong> tính <code>x₁, x₂, …</code> và <code>MatAns − x_cũ</code>, ghi đủ từng thành phần vào bảng → (5) Nếu hỏi <code>n</code>, thế vào tiên nghiệm và làm tròn <strong>LÊN</strong>!</p>`
};

// ---------- SVG CHƯƠNG 4: NỘI SUY & ĐẠO HÀM SỐ ----------
const SVG_DIFF_TRIANGLE = `
<div class="svg-box">
<svg viewBox="0 0 680 212" width="680" height="212" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Bảng sai phân hạ tam giác chỉ rõ đường chéo Newton tiến và hàng cuối Newton lùi">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Đọc đúng vị trí hệ số trên Bảng sai phân: Tiến = CHÉO CHÍNH • Lùi = HÀNG CUỐI</text>

  <!-- Headers -->
  <g font-family="'Roboto Mono',monospace" font-size="11" font-weight="800" text-anchor="middle" fill="#334155">
    <rect x="65" y="34" width="68" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="99" y="50">xₖ</text>
    <rect x="137" y="34" width="76" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="175" y="50">yₖ</text>
    <rect x="217" y="34" width="76" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="255" y="50">SP1</text>
    <rect x="297" y="34" width="76" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="335" y="50">SP2</text>
    <rect x="377" y="34" width="76" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="415" y="50">SP3</text>
  </g>

  <!-- Rows (4 nodes from 2024.1 D1 example: [0,1,2,3], [0.1,0.9,2.1,3.2]) -->
  <g font-family="'Roboto Mono',monospace" font-size="11" text-anchor="middle">
    <!-- Row 0 -->
    <rect x="65" y="62" width="68" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="99" y="80" font-weight="700">0</text>
    <rect x="137" y="62" width="76" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="175" y="80" font-weight="800" fill="#1e3a8a">0.1</text>

    <!-- Row 1 -->
    <rect x="65" y="94" width="68" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="99" y="112" font-weight="700">1</text>
    <rect x="137" y="94" width="76" height="28" rx="4" fill="#ffffff" stroke="#dce5f0"/><text x="175" y="112">0.9</text>
    <rect x="217" y="94" width="76" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="255" y="112" font-weight="800" fill="#1e3a8a">0.8</text>

    <!-- Row 2 -->
    <rect x="65" y="126" width="68" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="99" y="144" font-weight="700">2</text>
    <rect x="137" y="126" width="76" height="28" rx="4" fill="#ffffff" stroke="#dce5f0"/><text x="175" y="144">2.1</text>
    <rect x="217" y="126" width="76" height="28" rx="4" fill="#ffffff" stroke="#dce5f0"/><text x="255" y="144">1.2</text>
    <rect x="297" y="126" width="76" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="335" y="144" font-weight="800" fill="#1e3a8a">0.4</text>

    <!-- Row 3 (bottom = backward!) -->
    <rect x="65" y="158" width="68" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="99" y="176" font-weight="700">3</text>
    <rect x="137" y="158" width="76" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="2"/><text x="175" y="176" font-weight="800" fill="#065f46">3.2</text>
    <rect x="217" y="158" width="76" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="2"/><text x="255" y="176" font-weight="800" fill="#065f46">1.1</text>
    <rect x="297" y="158" width="76" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="2"/><text x="335" y="176" font-weight="800" fill="#065f46">−0.1</text>
    <rect x="377" y="158" width="76" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/><text x="415" y="176" font-weight="800" fill="#b45309">−0.5</text>
  </g>

  <!-- Right legend cards -->
  <rect x="476" y="42" width="184" height="66" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="568" y="61" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">Newton TIẾN (từ x₀ = 0)</text>
  <text x="568" y="79" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">Δᵏy₀: 0.1, 0.8, 0.4, −0.5</text>
  <text x="568" y="96" font-size="9.5" fill="#475569" text-anchor="middle">Ô xanh + vàng (đường chéo)</text>

  <rect x="476" y="120" width="184" height="66" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
  <text x="568" y="139" font-size="11" font-weight="800" fill="#065f46" text-anchor="middle">Newton LÙI (từ x₃ = 3)</text>
  <text x="568" y="157" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">∇ᵏy₃: 3.2, 1.1, −0.1, −0.5</text>
  <text x="568" y="174" font-size="9.5" fill="#475569" text-anchor="middle">Ô lục + vàng (hàng cuối)</text>

  <text x="260" y="204" font-size="10" fill="#475569" text-anchor="middle">Mỗi ô = (ô ngay trái) − (ô chéo trên-trái). Ví dụ: 0.4 = 1.2 − 0.8;  −0.5 = −0.1 − 0.4.</text>
</svg>
</div>`;

const SVG_HORNER_TABLE = `
<div class="svg-box">
<svg viewBox="0 0 680 198" width="680" height="198" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Quy tắc tính Bảng tích S chuẩn FaMI Rebel Club">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Quy tắc tính nhanh Bảng tích S (Horner) — Nhân thêm nhân tử (t − aₙ)</text>
  <rect x="116" y="46" width="96" height="38" rx="6" fill="#f1f5f9" stroke="#64748b"/>
  <text x="164" y="69" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle" font-family="'Roboto Mono',monospace">s(n−1, k)</text>
  <rect x="262" y="46" width="112" height="38" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="318" y="69" font-size="11.5" font-weight="700" fill="#1e3a8a" text-anchor="middle" font-family="'Roboto Mono',monospace">s(n−1, k+1)</text>
  <rect x="26" y="112" width="66" height="38" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
  <text x="59" y="135" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle" font-family="'Roboto Mono',monospace">aₙ</text>
  <rect x="116" y="112" width="96" height="38" rx="6" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
  <text x="164" y="135" font-size="12" font-weight="800" fill="#047857" text-anchor="middle" font-family="'Roboto Mono',monospace">s(n, k)</text>
  <defs><marker id="ha2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#1d4ed8"/></marker></defs>
  <line x1="286" y1="84" x2="195" y2="112" stroke="#1d4ed8" stroke-width="2" marker-end="url(#ha2)"/>
  <text x="266" y="106" font-size="10" font-weight="700" fill="#1d4ed8">bê chéo (+)</text>
  <line x1="164" y1="84" x2="164" y2="111" stroke="#b45309" stroke-width="2" marker-end="url(#ha2)"/>
  <line x1="92" y1="131" x2="115" y2="131" stroke="#b45309" stroke-width="2" marker-end="url(#ha2)"/>
  <text x="103" y="104" font-size="10" font-weight="700" fill="#b45309" text-anchor="middle">− aₙ ·</text>
  <rect x="404" y="46" width="252" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="530" y="68" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">Công thức ô (n, k)</text>
  <text x="530" y="92" font-size="11" font-weight="800" fill="#1d4ed8" text-anchor="middle" font-family="'Roboto Mono',monospace">s(n,k) = s(n−1,k+1) − aₙ·s(n−1,k)</text>
  <text x="530" y="116" font-size="10.2" fill="#475569" text-anchor="middle">• Newton tiến: aₙ = 0, 1, 2, 3, …</text>
  <text x="530" y="134" font-size="10.2" fill="#475569" text-anchor="middle">• Newton lùi:  aₙ = 0, −1, −2, −3, …</text>
  <text x="530" y="152" font-size="10.2" fill="#b45309" font-weight="700" text-anchor="middle">• Mốc bất kỳ:  aₙ = x₀, x₁, x₂, …</text>
  <text x="200" y="178" font-size="10.3" fill="#475569" text-anchor="middle">Ví dụ nhân (t − 1) vào [1, 0]: ô t² = 1 − 1·0 = 1; ô t¹ = 0 − 1·1 = −1; ô 1 = 0 ⇒ t² − t!</text>
</svg>
</div>`;

const SVG_NUM_DIFF = `
<div class="svg-box">
<svg viewBox="0 0 680 148" width="680" height="148" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Sơ đồ trọng số của 3 công thức đạo hàm số bậc O(h^2)">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">3 công thức đạo hàm số bậc O(h²) — TẤT CẢ đều chia cho 2h!</text>

  <!-- Forward 3pt -->
  <g transform="translate(22,38)">
    <rect x="0" y="0" width="198" height="94" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
    <text x="99" y="20" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">3 điểm cận TRÁI (biên đầu x₀)</text>
    <g font-family="'Roboto Mono',monospace" font-size="12" font-weight="800" text-anchor="middle">
      <circle cx="42" cy="48" r="14" fill="#1d4ed8"/><text x="42" y="52" fill="#fff">−3</text>
      <circle cx="99" cy="48" r="14" fill="#dbeafe" stroke="#1d4ed8"/><text x="99" y="52" fill="#1e3a8a">+4</text>
      <circle cx="156" cy="48" r="14" fill="#dbeafe" stroke="#1d4ed8"/><text x="156" y="52" fill="#1e3a8a">−1</text>
    </g>
    <text x="99" y="80" font-size="9.8" fill="#334155" text-anchor="middle">y′(x₀) ≈ (−3y₀+4y₁−y₂) / (2h)</text>
  </g>

  <!-- Central -->
  <g transform="translate(241,38)">
    <rect x="0" y="0" width="198" height="94" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
    <text x="99" y="20" font-size="11" font-weight="800" fill="#065f46" text-anchor="middle">TRUNG TÂM (các điểm trong xᵢ)</text>
    <g font-family="'Roboto Mono',monospace" font-size="12" font-weight="800" text-anchor="middle">
      <circle cx="42" cy="48" r="14" fill="#d1fae5" stroke="#047857"/><text x="42" y="52" fill="#065f46">−1</text>
      <circle cx="99" cy="48" r="14" fill="#047857"/><text x="99" y="52" fill="#fff">0</text>
      <circle cx="156" cy="48" r="14" fill="#d1fae5" stroke="#047857"/><text x="156" y="52" fill="#065f46">+1</text>
    </g>
    <text x="99" y="80" font-size="9.8" fill="#334155" text-anchor="middle">y′(xᵢ) ≈ (yᵢ₊₁ − yᵢ₋₁) / (2h)</text>
  </g>

  <!-- Backward 3pt -->
  <g transform="translate(460,38)">
    <rect x="0" y="0" width="198" height="94" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>
    <text x="99" y="20" font-size="11" font-weight="800" fill="#b45309" text-anchor="middle">3 điểm cận PHẢI (biên cuối xₙ)</text>
    <g font-family="'Roboto Mono',monospace" font-size="12" font-weight="800" text-anchor="middle">
      <circle cx="42" cy="48" r="14" fill="#fef3c7" stroke="#b45309"/><text x="42" y="52" fill="#b45309">+1</text>
      <circle cx="99" cy="48" r="14" fill="#fef3c7" stroke="#b45309"/><text x="99" y="52" fill="#b45309">−4</text>
      <circle cx="156" cy="48" r="14" fill="#b45309"/><text x="156" y="52" fill="#fff">+3</text>
    </g>
    <text x="99" y="80" font-size="9.8" fill="#334155" text-anchor="middle">y′(xₙ) ≈ (yₙ₋₂−4yₙ₋₁+3yₙ) / (2h)</text>
  </g>
</svg>
</div>`;

window.PPT_THEORY_DEEP['interp'] = {
  essence: `
    <p><strong>Nội suy là chuyên đề SỐ 1 — xuất hiện ở 12/12 đề thi cuối kỳ!</strong> Bạn có một bảng số liệu chính xác <code>(x₀, y₀), …, (xₙ, yₙ)</code> (từ bảng tra hoặc thí nghiệm ít nhiễu) và muốn ước tính <code>y(x)</code> hoặc <code>y'(x)</code> ở một điểm nằm <em>giữa</em> các mốc. Định lý tồn tại–duy nhất khẳng định: luôn có <strong>DUY NHẤT 1 đa thức <code>Pₙ(x)</code> bậc ≤ n</strong> đi qua đúng tất cả <code>n+1</code> điểm đó!</p>
    <p><strong>Điều giải phóng tư duy nhất:</strong> Lagrange, Newton tiến, Newton lùi đều chỉ là <strong>3 cách viết khác nhau của CÙNG MỘT đa thức</strong>. Đề bắt chọn cách nào thì bạn đi theo cách đó để tính cho gọn và đúng ý chấm điểm!</p>
  `,
  mechanics: `
    <h4>1. Đa thức nội suy Lagrange (Mốc bất kỳ, ít điểm: 3–4 điểm)</h4>
    <p>Ý tưởng thiên tài: dựng <code>n+1</code> "công tắc" <code>lᵢ(x)</code> sao cho <code>lᵢ(xᵢ) = 1</code> và <code>lᵢ(xⱼ) = 0</code> với mọi <code>j ≠ i</code>:</p>
    <div class="eq-line"><code>L(x) = ∑ yᵢ · lᵢ(x), &nbsp; lᵢ(x) = ∏<sub>j≠i</sub> (x − xⱼ) / ∏<sub>j≠i</sub> (xᵢ − xⱼ)</code></div>
    <p>Nhược điểm: mỗi khi thêm 1 mốc mới phải tính lại từ đầu toàn bộ! Vì vậy với bảng 4–7 mốc, người ta dùng <strong>Newton</strong> (thêm mốc chỉ cộng thêm 1 số hạng).</p>

    <h4>2. Newton cách đều (Tiến &amp; Lùi) — Cách lập Bảng sai phân</h4>
    <p>Khi các mốc cách đều <code>xₖ = x₀ + k·h</code>, đổi biến không thứ nguyên <code>t = (x − x₀)/h</code> (tiến) hoặc <code>t = (x − xₙ)/h</code> (lùi) giúp rút gọn hết các mẫu số <code>xᵢ − xⱼ</code> thành giai thừa <code>k!</code>!</p>
    ${SVG_DIFF_TRIANGLE}
    <ul>
      <li><strong>Newton tiến (ưu tiên khi <code>x</code> gần đầu bảng <code>x₀</code>):</strong>
        <div class="eq-line"><code>P(t) = y₀ + (Δy₀/1!)·t + (Δ²y₀/2!)·t(t−1) + … + (Δⁿy₀/n!)·t(t−1)…(t−n+1)</code></div>
      </li>
      <li><strong>Newton lùi (ưu tiên khi <code>x</code> gần cuối bảng <code>xₙ</code>):</strong>
        <div class="eq-line"><code>P(t) = yₙ + (∇yₙ/1!)·t + (∇²yₙ/2!)·t(t+1) + … + (∇ⁿyₙ/n!)·t(t+1)…(t+n−1)</code></div>
      </li>
    </ul>

    <h4>3. Bảng tích S (sơ đồ Horner chuẩn FaMI Rebel Club) — Ví dụ chạy tay nhỏ</h4>
    <p>Thay vì khai triển ngoặc <code>t(t−1)(t−2)…</code> rất dễ sai dấu, ta nhân ma trận <strong><code>p(t) = Dᵀ · S · (tᵐ, …, t, 1)ᵀ</code></strong> với <code>D = (y₀, Δy₀/1!, Δ²y₀/2!, …)ᵀ</code>.</p>
    ${SVG_HORNER_TABLE}
    <p><strong>Ví dụ thật (4 mốc <code>0, 1, 2, 3</code>; <code>y = 0.1, 0.9, 2.1, 3.2</code> — CK 2024.1 Đ1 C3):</strong></p>
    <div class="table-scroll"><table class="ppt-table compact">
      <thead><tr><th>aₙ</th><th>t³</th><th>t²</th><th>t</th><th>1</th><th>Đa thức hàng tương ứng</th></tr></thead>
      <tbody>
        <tr><th>—</th><td class="empty-cell"></td><td class="empty-cell"></td><td class="empty-cell"></td><td>1</td><td class="left"><code>1</code></td></tr>
        <tr><th class="hl-cell">0</th><td class="empty-cell"></td><td class="empty-cell"></td><td>1</td><td>0</td><td class="left"><code>t</code></td></tr>
        <tr><th class="hl-cell">1</th><td class="empty-cell"></td><td>1</td><td>−1</td><td>0</td><td class="left"><code>t(t−1) = t² − t</code></td></tr>
        <tr><th class="hl-cell">2</th><td>1</td><td>−3</td><td>2</td><td>0</td><td class="left"><code>t(t−1)(t−2) = t³ − 3t² + 2t</code></td></tr>
      </tbody>
    </table></div>
    <p>Nhân với <code>D = (0.1, 0.8/1, 0.4/2, −0.5/6)ᵀ = (0.1, 0.8, 0.2, −0.0833333)ᵀ</code> theo từng cột → <code>P(t) = −0.0833333t³ + 0.45t² + 0.4333333t + 0.1</code>! <em>(Dùng mẹo Casio 880: so sánh <code>f(0.37)</code> dạng tích với <code>g(0.37)</code> dạng chính tắc, hiệu = 0 là chắc chắn đúng 100%!)</em></p>

    <h4>4. Newton mốc bất kỳ (Bảng tỷ sai phân TSP)</h4>
    <p>Khi bước lưới KHÔNG đều (ví dụ <code>1.5, 1.8, 2.2, 2.4, 2.7</code> ở CK 2020.1 C2), ta không rút được <code>h</code> mà phải chia cho khoảng cách hai đầu mút:</p>
    <div class="eq-line"><code>f[xᵢ, …, xᵢ₊ₖ] = (f[xᵢ₊₁, …, xᵢ₊ₖ] − f[xᵢ, …, xᵢ₊ₖ₋₁]) / (xᵢ₊ₖ − xᵢ)</code></div>
    <p><em>Chú ý mẫu số là <strong><code>xᵢ₊ₖ − xᵢ</code></strong> (mốc cuối trừ mốc đầu của đúng nhóm phần tử đó!), KHÔNG phải hai mốc liền kề!</em> Sau đó cũng dùng Bảng tích S với <code>aₙ = x₀, x₁, x₂, …</code>.</p>

    <h4>5. Đánh giá sai số nội suy &amp; Đạo hàm số</h4>
    <ul>
      <li><strong>Sai số phần dư nội suy:</strong> Nếu biết <code>|f⁽ⁿ⁺¹⁾(x)| ≤ Mₙ₊₁</code> trên đoạn chứa các mốc và điểm <code>x</code>:
        <div class="eq-line"><code>|Rₙ(x)| = |f(x) − Pₙ(x)| ≤ [Mₙ₊₁ / (n + 1)!] · |ωₙ₊₁(x)|</code> &nbsp; với <code>ωₙ₊₁(x) = (x − x₀)(x − x₁)…(x − xₙ)</code></div>
        Nhìn vào <code>|ωₙ₊₁(x)|</code> sẽ thấy ngay: điểm <code>x</code> nằm càng gần <strong>giữa bảng</strong> sai số càng nhỏ; nội suy càng sát biên hoặc <em>ngoại suy</em> ra ngoài bảng thì sai số phình to cực nhanh!</li>
      <li><strong>Đạo hàm từ đa thức Newton:</strong> Vì <code>t = (x − x₀)/h</code> nên theo quy tắc hàm hợp <code>dt/dx = 1/h</code> ⇒ <strong><code>y'(x) ≈ P'(t) / h</code></strong>!</li>
      <li><strong>Đạo hàm số 3 điểm &amp; trung tâm (bậc O(h²)):</strong> (chứng minh từ Taylor bậc 2 triệt tiêu hạng <code>h²</code>!)</li>
    </ul>
    ${SVG_NUM_DIFF}
  `,
  traps: `<ul>
    <li><strong>Bẫy 1 — Quên chia <code>h</code> khi tính đạo hàm <code>y'(x)</code> từ <code>P(t)</code>:</strong> Tính xong <code>P'(t*)</code> mà dừng luôn là mất nửa điểm! Nhớ <code>y'(x*) ≈ P'(t*) / h</code>.</li>
    <li><strong>Bẫy 2 — Nhầm dấu <code>t</code> trong Newton lùi (CK 2023.1 Đ2):</strong> Với <code>x = 4.5 + 0.3t</code> tại <code>x = 3.7</code> thì <code>t = −8/3 ≈ −2.6666667</code> (số <strong>ÂM</strong>!), và Bảng tích S dùng <code>aₙ = 0, −1, −2, …</code> (nhân <code>t(t+1)(t+2)…</code>).</li>
    <li><strong>Bẫy 3 — Chia nhầm mẫu số ở Tỷ sai phân (TSP):</strong> Ở cột <code>TSP2</code> (3 mốc <code>x₀, x₁, x₂</code>), mẫu số phải là <code>x₂ − x₀</code> (KHÔNG phải <code>x₂ − x₁</code>!).</li>
    <li><strong>Bẫy 4 — Quên kiểm tra tổng 3 hệ số đạo hàm = 0:</strong> Mẹo tự kiểm tra siêu nhanh: <code>−3 + 4 − 1 = 0</code>, <code>−1 + 0 + 1 = 0</code>, <code>+1 − 4 + 3 = 0</code>! Nếu cộng lại ≠ 0 chắc chắn chép nhầm dấu. Và mẫu số LUÔN là <strong><code>2h</code></strong>!</li>
    <li><strong>Bẫy 5 — Dấu trừ của sai phân bậc cao:</strong> Sai số chỉ 1 số âm ở <code>SP2</code> sẽ lan truyền sai hết <code>SP3, SP4, SP5, SP6</code> (tạo thành tam giác Pascal sai!). Hãy dùng <strong>Casio 880 Spreadsheet</strong> để lập <code>SP1..SP4</code>!</li>
  </ul>`,
  summaryHtml: `
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Loại Newton</th><th>Đổi biến</th><th>Lấy trên bảng</th><th>Cột <code>aₙ</code> của Bảng tích S</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Tiến cách đều</strong></td><td><code>t = (x − x₀)/h</code></td><td>Đường chéo chính</td><td><code>0, 1, 2, 3, …</code></td></tr>
        <tr><td class="left"><strong>Lùi cách đều</strong></td><td><code>t = (x − xₙ)/h</code></td><td>Hàng dưới cùng</td><td><code>0, −1, −2, −3, …</code></td></tr>
        <tr><td class="left"><strong>Mốc bất kỳ</strong></td><td>Giữ nguyên <code>x</code></td><td>Đường chéo TSP</td><td><code>x₀, x₁, x₂, …</code></td></tr>
      </tbody>
    </table></div>
    <p><strong>Kiểm chứng bắt buộc trước khi nộp bài:</strong> Sau khi ra chính tắc <code>P(x)</code> hoặc <code>p(t)</code>, thay thử 1 mốc trong bảng (VD <code>t = 1</code> hoặc <code>x = x₁</code>) — nếu không ra đúng <code>y₁</code> thì soi lại dấu ở Bảng sai phân hoặc Bảng tích S!</p>`
};
