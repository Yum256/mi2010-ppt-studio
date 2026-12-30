// Sổ tay Lý thuyết hiểu bản chất — Phần 1 (Chuyên đề 1 → 4)
window.PPT_THEORY_DEEP = window.PPT_THEORY_DEEP || {};

const SVG_NEWTON_SECANT = `
<div class="svg-box">
<svg viewBox="0 0 660 220" width="660" height="220" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh hình học Tiếp tuyến Newton và Dây cung">
  <!-- Left: Newton Tangent -->
  <text x="165" y="18" font-size="12" font-weight="800" fill="#1d4ed8" text-anchor="middle">Tiếp tuyến (Newton) — bậc 2</text>
  <line x1="30" y1="168" x2="305" y2="168" stroke="#64748b" stroke-width="1.3"/>
  <line x1="42" y1="30" x2="42" y2="195" stroke="#64748b" stroke-width="1.3"/>
  <path d="M 65 186 Q 175 162 280 42" fill="none" stroke="#0f172a" stroke-width="2.4"/>
  <!-- x* root -->
  <circle cx="132" cy="168" r="4" fill="#047857"/>
  <text x="132" y="185" font-size="10.5" font-weight="700" fill="#047857" text-anchor="middle">x*</text>
  <!-- x0 -->
  <line x1="255" y1="168" x2="255" y2="70" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <circle cx="255" cy="70" r="4" fill="#1d4ed8"/>
  <text x="255" y="185" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">x₀ (f·f″&gt;0)</text>
  <!-- Tangent line -->
  <line x1="272" y1="48" x2="178" y2="168" stroke="#1d4ed8" stroke-width="1.9"/>
  <circle cx="178" cy="168" r="4" fill="#1d4ed8"/>
  <text x="180" y="185" font-size="10.5" font-weight="700" fill="#1d4ed8" text-anchor="middle">x₁</text>
  <!-- Second tangent -->
  <line x1="178" y1="168" x2="178" y2="146" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <line x1="190" y1="138" x2="142" y2="168" stroke="#047857" stroke-width="1.7"/>
  <circle cx="142" cy="168" r="3.5" fill="#047857"/>
  <text x="150" y="159" font-size="9.5" font-weight="700" fill="#047857">x₂</text>
  <rect x="48" y="34" width="160" height="36" rx="6" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="128" y="49" font-size="10" font-weight="700" fill="#1e3a8a" text-anchor="middle">Hội tụ 1 phía về x*</text>
  <text x="128" y="63" font-size="9.5" fill="#334155" text-anchor="middle">Chọn x₀ sao cho f(x₀)f″(x₀) &gt; 0</text>

  <line x1="330" y1="18" x2="330" y2="205" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Right: Secant / Chord -->
  <text x="495" y="18" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">Dây cung (chốt d) — bậc 1</text>
  <line x1="360" y1="168" x2="635" y2="168" stroke="#64748b" stroke-width="1.3"/>
  <line x1="372" y1="30" x2="372" y2="195" stroke="#64748b" stroke-width="1.3"/>
  <path d="M 390 190 Q 505 162 610 42" fill="none" stroke="#0f172a" stroke-width="2.4"/>
  <!-- root -->
  <circle cx="468" cy="168" r="4" fill="#047857"/>
  <text x="468" y="185" font-size="10.5" font-weight="700" fill="#047857" text-anchor="middle">x*</text>
  <!-- d fixed -->
  <line x1="595" y1="168" x2="595" y2="60" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <circle cx="595" cy="60" r="4.5" fill="#b45309"/>
  <text x="595" y="185" font-size="10.5" font-weight="700" fill="#b45309" text-anchor="middle">d (chốt)</text>
  <!-- x0 -->
  <circle cx="395" cy="187" r="4" fill="#047857"/>
  <text x="395" y="160" font-size="10" font-weight="700" fill="#047857" text-anchor="middle">x₀</text>
  <!-- chord 1 -->
  <line x1="395" y1="187" x2="595" y2="60" stroke="#047857" stroke-width="1.7"/>
  <circle cx="425" cy="168" r="3.8" fill="#1d4ed8"/>
  <text x="425" y="185" font-size="10" font-weight="700" fill="#1d4ed8" text-anchor="middle">x₁</text>
  <rect x="380" y="34" width="166" height="36" rx="6" fill="#ecfdf5" stroke="#a7f3d0"/>
  <text x="463" y="49" font-size="10" font-weight="700" fill="#065f46" text-anchor="middle">Chốt d thỏa f(d)f″(d) &gt; 0</text>
  <text x="463" y="63" font-size="9.5" fill="#334155" text-anchor="middle">x₀ là đầu mút còn lại của [a, b]</text>
</svg>
</div>`;

const SVG_HORNER_TABLE = `
<div class="svg-box">
<svg viewBox="0 0 660 190" width="660" height="190" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Quy tắc tính Bảng tích S chuẩn FaMI Rebel Club">
  <text x="330" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Quy tắc tính nhanh Bảng tích S (Horner) — Nhân (t − aₙ)</text>
  <!-- Previous row -->
  <rect x="120" y="45" width="90" height="36" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
  <text x="165" y="67" font-size="11.5" font-weight="700" fill="#334155" text-anchor="middle" font-family="'Roboto Mono',monospace">s(n−1, k)</text>
  <rect x="260" y="45" width="110" height="36" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="315" y="67" font-size="11.5" font-weight="700" fill="#1e3a8a" text-anchor="middle" font-family="'Roboto Mono',monospace">s(n−1, k+1)</text>
  <!-- a_n badge -->
  <rect x="30" y="108" width="66" height="36" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
  <text x="63" y="130" font-size="12" font-weight="800" fill="#b45309" text-anchor="middle" font-family="'Roboto Mono',monospace">aₙ</text>
  <!-- Target cell -->
  <rect x="120" y="108" width="90" height="36" rx="6" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
  <text x="165" y="130" font-size="12" font-weight="800" fill="#047857" text-anchor="middle" font-family="'Roboto Mono',monospace">s(n, k)</text>
  <!-- Arrows -->
  <defs><marker id="ha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#1d4ed8"/></marker></defs>
  <line x1="278" y1="81" x2="195" y2="108" stroke="#1d4ed8" stroke-width="1.9" marker-end="url(#ha)"/>
  <text x="255" y="101" font-size="10.5" font-weight="700" fill="#1d4ed8">bê chéo xuống (+)</text>
  <line x1="165" y1="81" x2="165" y2="107" stroke="#b45309" stroke-width="1.9" marker-end="url(#ha)"/>
  <line x1="96" y1="126" x2="119" y2="126" stroke="#b45309" stroke-width="1.9" marker-end="url(#ha)"/>
  <text x="108" y="102" font-size="10" font-weight="700" fill="#b45309" text-anchor="middle">− aₙ ·</text>
  <!-- Formula summary box -->
  <rect x="405" y="45" width="230" height="115" rx="9" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="520" y="68" font-size="11.5" font-weight="800" fill="#0f172a" text-anchor="middle">Công thức ô (n, k)</text>
  <text x="520" y="92" font-size="11.5" font-weight="700" fill="#1d4ed8" text-anchor="middle" font-family="'Roboto Mono',monospace">s(n,k) = s(n−1,k+1) − aₙ·s(n−1,k)</text>
  <text x="520" y="116" font-size="10.5" fill="#475569" text-anchor="middle">Newton tiến: aₙ = 0, 1, 2, 3, …</text>
  <text x="520" y="133" font-size="10.5" fill="#475569" text-anchor="middle">Newton lùi: aₙ = 0, −1, −2, −3, …</text>
  <text x="520" y="150" font-size="10.5" fill="#047857" font-weight="700" text-anchor="middle">p(t) = Dᵀ · S · (tᵐ, …, t, 1)ᵀ</text>
  <text x="200" y="170" font-size="10.5" fill="#475569" text-anchor="middle">Dòng đầu luôn là (…, 0, 1) ứng với hằng số 1; ô ngoài biên coi = 0.</text>
</svg>
</div>`;

const SVG_JACOBI_CONTRACTION = `
<div class="svg-box">
<svg viewBox="0 0 660 140" width="660" height="140" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh Jacobi chéo trội hàng và chéo trội cột">
  <rect x="20" y="20" width="295" height="102" rx="10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="167" y="42" font-size="12" font-weight="800" fill="#1e3a8a" text-anchor="middle">Chéo trội HÀNG (chuẩn ‖·‖∞)</text>
  <text x="167" y="64" font-size="10.8" fill="#0f172a" text-anchor="middle" font-family="'Roboto Mono',monospace">|aᵢᵢ| &gt; ∑<tspan dy="3" font-size="8.2">j≠i</tspan><tspan dy="-3"> |aᵢⱼ|  ∀i</tspan></text>
  <text x="167" y="85" font-size="10.8" font-weight="700" fill="#1d4ed8" text-anchor="middle" font-family="'Roboto Mono',monospace">q = max<tspan dy="3" font-size="8.2">i</tspan><tspan dy="-3"> (∑|aᵢⱼ| / |aᵢᵢ|)</tspan></text>
  <text x="167" y="106" font-size="11" font-weight="800" fill="#047857" text-anchor="middle">λ = 1  (luôn gọn hơn → ưu tiên chọn!)</text>

  <rect x="345" y="20" width="295" height="102" rx="10" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
  <text x="492" y="42" font-size="12" font-weight="800" fill="#065f46" text-anchor="middle">Chéo trội CỘT (chuẩn ‖·‖₁)</text>
  <text x="492" y="64" font-size="10.8" fill="#0f172a" text-anchor="middle" font-family="'Roboto Mono',monospace">|aⱼⱼ| &gt; ∑<tspan dy="3" font-size="8.2">i≠j</tspan><tspan dy="-3"> |aᵢⱼ|  ∀j</tspan></text>
  <text x="492" y="85" font-size="10.8" font-weight="700" fill="#047857" text-anchor="middle" font-family="'Roboto Mono',monospace">q = max<tspan dy="3" font-size="8.2">j</tspan><tspan dy="-3"> (∑|aᵢⱼ| / |aⱼⱼ|)</tspan></text>
  <text x="492" y="106" font-size="11" font-weight="800" fill="#b45309" text-anchor="middle">λ = max|aᵢᵢ| / min|aᵢᵢ| ≥ 1</text>
</svg>
</div>`;

window.PPT_THEORY_DEEP['errors'] = {
  essence: `<p>Mọi số thực trên máy tính hay bảng đo đều là số gần đúng. Khi ta làm phép toán, sai số không biến mất mà <strong>cộng dồn</strong> hoặc <strong>nhân lên theo đạo hàm</strong>. Nhiệm vụ của chương này là trả lời đúng 2 câu: <em>"Kết quả lệch tối đa bao nhiêu?"</em> (tính thuận: <code>Δu, δu</code>) và <em>"Cần giữ mỗi số hạng chính xác đến đâu để tổng đạt ε?"</em> (tính ngược: phân phối sai số).</p>`,
  mechanics: `
    <h4>1. Sai số tuyệt đối, tương đối &amp; chữ số đáng tin</h4>
    <ul>
      <li><strong>Sai số tuyệt đối:</strong> <code>Δa ≥ |a* − a|</code> (luôn <strong>không âm</strong>!). <strong>Sai số tương đối:</strong> <code>δa = Δa / |a|</code>.</li>
      <li><strong>Chữ số đáng tin (vị trí 10<sup>−s</sup>):</strong> Đáng tin nếu <code>Δa ≤ 0.5 × 10<sup>−s</sup></code> (chú ý chữ số 0 đứng đầu bên trái KHÔNG tính là chữ số có nghĩa).</li>
      <li><strong>Phân biệt cụm từ hay bẫy:</strong> "4 chữ số đáng tin <em>sau dấu phẩy</em>" ⇒ <code>ε = 0.5×10⁻⁴</code>. "8 chữ số đáng tin" cho số <code>x ∈ (2,3)</code> (có 1 chữ số phần nguyên) ⇒ chỉ có 7 chữ số sau dấu phẩy ⇒ <code>ε = 0.5×10⁻⁷</code>!</li>
    </ul>
    <h4>2. Công thức lan truyền sai số &amp; hàm nhiều biến</h4>
    <ul>
      <li><strong>Tổng/hiệu:</strong> <code>Δ(x ± y) = Δx + Δy</code> (luôn CỘNG sai số, kể cả phép trừ!).</li>
      <li><strong>Tích/thương:</strong> <code>δ(x·y) = δ(x/y) = δx + δy</code>. Lũy thừa: <code>δ(xⁿ) = |n|·δx</code>.</li>
      <li><strong>Hàm tổng quát u(x₁,…,xₙ):</strong> <code>Δu = ∑ |∂u/∂xᵢ|·Δxᵢ</code> và <code>δu = ∑ |∂(ln|u|)/∂xᵢ|·Δxᵢ</code>.</li>
    </ul>
    <h4>3. Chuẩn véc-tơ (rất hay thi GK &amp; Jacobi)</h4>
    <ul>
      <li><code>‖x‖₁ = ∑|xᵢ|</code> (chuẩn cột / Manhattan) • <code>‖x‖₂ = √(∑xᵢ²)</code> (Euclid) • <code>‖x‖∞ = max|xᵢ|</code> (chuẩn hàng / Chebyshev).</li>
    </ul>`,
  traps: `<ul>
    <li><strong>Bẫy góc Radian:</strong> Trong bài <code>z = x² cos(y)</code> (CK 2024.2), <code>y = 0.2</code> là <strong>Radian</strong>, quên chuyển máy tính sang Rad là sai sạch!</li>
    <li><strong>Bẫy π = 3.14 (CK 2025.2):</strong> Khi cố định <code>π = 3.14</code> thì <code>δS_v = δS_c = 1%</code>, nhưng vì π vô tỉ nên luôn phát sinh <code>(a²/4)Δπ</code> → <strong>hình vuông chính xác hơn</strong>!</li>
    <li><strong>Bẫy phân phối sai số tổng (CK 2024.1):</strong> Có 4 số hạng cần <code>ΔA ≤ 10⁻⁵</code> → mỗi số hạng phải giữ <code>Δxᵢ ≤ 2.5×10⁻⁶</code> (làm tròn 6 chữ số thập phân).</li>
  </ul>`,
  summaryHtml: `<table class="ppt-table full-width"><thead><tr><th class="left">Đại lượng</th><th>Công thức vàng</th></tr></thead><tbody>
    <tr><td class="left">Sai số tuyệt đối hàm <code>u(x,y)</code></td><td><code>Δu = |uₓ|Δx + |uᵧ|Δy</code></td></tr>
    <tr><td class="left">Tích <code>V = d·r·c</code></td><td><code>δV = δd + δr + δc</code></td></tr>
    <tr><td class="left">Ngưỡng <code>k</code> chữ số đáng tin sau phẩy</td><td><code>ε = 0.5 × 10⁻ᵏ</code></td></tr>
    <tr><td class="left">Chuẩn véc-tơ <code>x</code></td><td><code>‖x‖₁ = ∑|xᵢ|, ‖x‖∞ = max|xᵢ|</code></td></tr>
  </tbody></table>`
};

window.PPT_THEORY_DEEP['nonlinear'] = {
  essence: `<p>Không phải phương trình nào cũng giải được bằng công thức nghiệm (<code>x⁵ − x − 1 = 0</code>, <code>2x² − 3ln x − 4 = 0</code>). Bốn phương pháp số đều xoay quanh một ý tưởng: <strong>nhốt nghiệm trong một khoảng [a; b] có f(a)·f(b) &lt; 0 và f đơn điệu</strong>, rồi co dần khoảng đó bằng đường cắt ngang (Chia đôi), dây nối 2 đầu (Dây cung), đường tiếp tuyến (Newton), hoặc điểm bất động (Lặp đơn).</p>`,
  mechanics: `${SVG_NEWTON_SECANT}
    <h4>1. So sánh 4 phương pháp &amp; công thức sai số</h4>
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Phương pháp</th><th>Công thức lặp</th><th>Điều kiện chọn</th><th>Đánh giá sai số</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Chia đôi</strong></td><td><code>c = (a+b)/2</code></td><td><code>f(a)f(b)&lt;0</code></td><td><code>Δₙ = (b−a)/2ⁿ</code> <em>(tiên nghiệm)</em></td></tr>
        <tr><td class="left"><strong>Dây cung</strong></td><td><code>x<sub>k+1</sub> = x<sub>k</sub> − f(x<sub>k</sub>)(x<sub>k</sub>−d)/(f(x<sub>k</sub>)−f(d))</code></td><td><code>f', f''</code> không đổi dấu; <code>f(d)f''(d)&gt;0</code></td><td><code>|f(xₙ)|/m₁</code> hoặc <code>[(M₁−m₁)/m₁]|xₙ−xₙ₋₁|</code></td></tr>
        <tr><td class="left"><strong>Tiếp tuyến (Newton)</strong></td><td><code>x<sub>k+1</sub> = x<sub>k</sub> − f(x<sub>k</sub>)/f'(x<sub>k</sub>)</code></td><td><code>f', f''</code> không đổi dấu; <code>f(x₀)f''(x₀)&gt;0</code></td><td><code>[M₂/(2m₁)]|xₙ−xₙ₋₁|²</code> <em>(bậc 2!)</em></td></tr>
        <tr><td class="left"><strong>Lặp đơn</strong></td><td><code>x<sub>k+1</sub> = φ(x<sub>k</sub>)</code></td><td><code>φ([a,b])⊂[a,b]</code>, <code>q=max|φ'|&lt;1</code></td><td>Tiên: <code>[qⁿ/(1−q)]|x₁−x₀|</code> • Hậu: <code>[q/(1−q)]|xₙ−xₙ₋₁|</code></td></tr>
      </tbody>
    </table></div>`,
  traps: `<ul>
    <li><strong>Bẫy m₁, M₁, M₂:</strong> <code>m₁ = min|f'|</code>, <code>M₁ = max|f'|</code>, <code>M₂ = max|f''|</code>. Đừng mặc định đạt ở <code>b</code>! Ví dụ <code>f''(x) = 4 + 3/x²</code> nghịch biến nên <code>M₂</code> đạt ở <code>a = 1.5</code> (đề CK 2025.2!).</li>
    <li><strong>Bẫy chốt d vs x₀:</strong> Dây cung chọn <strong>d</strong> thỏa <code>f(d)f''(d) &gt; 0</code>; Tiếp tuyến chọn <strong>x₀</strong> thỏa <code>f(x₀)f''(x₀) &gt; 0</code>. Chọn ngược dễ trượt sai phía!</li>
    <li><strong>Bẫy tiên nghiệm vs hậu nghiệm (GK 2025.1 C11):</strong> Tiên nghiệm = chỉ phụ thuộc số liệu ban đầu (<code>|b−a|/2ⁿ</code> và <code>[qⁿ/(1−q)]|x₁−x₀|</code>).</li>
  </ul>`,
  summaryHtml: `<p><strong>Mẹo 30 giây kiểm tra dấu:</strong> Vẽ nhanh bảng dấu <code>f(a), f(b), f', f''</code> trên <code>[a,b]</code> → đánh dấu đầu mút có <code>f</code> cùng dấu <code>f''</code>: đầu mút đó chính là <strong>x₀</strong> (nếu làm Tiếp tuyến) hoặc <strong>d</strong> (nếu làm Dây cung)!</p>`
};

window.PPT_THEORY_DEEP['linear'] = {
  essence: `<p>Khi hệ <code>Ax = b</code> có đường chéo chính đủ lớn (<strong>chéo trội</strong>), ta rút <code>xᵢ</code> từ phương trình thứ <code>i</code> để biến thành <code>x = Bx + d</code>. Vì <code>B</code> là ma trận co (chuẩn <code>q &lt; 1</code>), mỗi lần lặp khoảng cách tới nghiệm thật co ít nhất theo hệ số <code>q</code>.</p>`,
  mechanics: `${SVG_JACOBI_CONTRACTION}
    <h4>Quy trình giải chuẩn FaMI Rebel Club (CK 2025.2 Câu 2)</h4>
    <ol>
      <li><strong>Kiểm tra chéo trội</strong> từng hàng (<code>|aᵢᵢ| &gt; ∑<sub>j≠i</sub>|aᵢⱼ|</code>) và từng cột (<code>|aⱼⱼ| &gt; ∑<sub>i≠j</sub>|aᵢⱼ|</code>). Nếu được cả hai, <strong>luôn ưu tiên chéo trội hàng</strong> vì <code>λ = 1</code>!</li>
      <li><strong>Lập T, B, d:</strong> <code>T = diag(1/a₁₁, …, 1/aₙₙ)</code>, <code>B = I − TA</code> (đường chéo chính toàn số 0!), <code>d = Tb</code>.</li>
      <li><strong>Sai số hậu nghiệm:</strong> <code>‖xₙ − x*‖ ≤ [λq/(1−q)]·‖xₙ − xₙ₋₁‖</code>.</li>
      <li><strong>Sai số tiên nghiệm (tìm n):</strong> <code>[λqⁿ/(1−q)]·‖x₁ − x₀‖ ≤ ε</code> → giải <code>n ≥ ln(ε(1−q)/(λ‖x₁−x₀‖)) / ln(q)</code> và <strong>làm tròn LÊN</strong>!</li>
    </ol>
    <h4>Nghịch đảo ma trận lặp (CK 2018.1)</h4>
    <p>Nếu <code>A</code> chéo trội hàng, đặt <code>X₀ = T = diag(1/aᵢᵢ)</code> rồi lặp <code>X<sub>k+1</sub> = (I − TA)X<sub>k</sub> + T</code>.</p>`,
  traps: `<ul>
    <li><strong>Quên dấu âm trong <code>B = I − TA</code>:</strong> Với <code>j ≠ i</code>, <code>bᵢⱼ = −aᵢⱼ / aᵢᵢ</code>. Nếu <code>aᵢᵢ &lt; 0</code> thì hai dấu âm triệt tiêu!</li>
    <li><strong>Dùng sai chuẩn khi chéo trội cột:</strong> Chéo trội cột bắt buộc dùng chuẩn <code>‖·‖₁</code> (tổng trị tuyệt đối <em>theo cột</em>) và NHÂN thêm <code>λ = max|aᵢᵢ|/min|aᵢᵢ|</code>.</li>
    <li><strong>Làm tròn số lần lặp:</strong> Ra <code>11.16</code> phải kết luận <strong>n = 12</strong>, tuyệt đối không làm tròn xuống 11!</li>
  </ul>`,
  summaryHtml: `<p>Chéo trội hàng → <code>q = ‖B‖∞, λ = 1</code>. Chéo trội cột → <code>q = max<sub>j</sub>(∑<sub>i≠j</sub>|aᵢⱼ|/|aⱼⱼ|), λ = max|aᵢᵢ|/min|aᵢᵢ|</code>. Tiên nghiệm luôn dùng <code>‖x₁ − x₀‖</code> (bước lặp ĐẦU TIÊN).</p>`
};

window.PPT_THEORY_DEEP['interp'] = {
  essence: `<p>Xuất hiện ở <strong>12/12 đề thi cuối kỳ!</strong> Cho trước <code>n+1</code> cặp điểm chính xác <code>(xᵢ, yᵢ)</code>, tồn tại <strong>duy nhất</strong> một đa thức bậc ≤ <code>n</code> đi qua tất cả các điểm đó. Dù viết bằng Lagrange, Newton tiến hay Newton lùi thì <strong>rút gọn về chính tắc đều ra CÙNG MỘT đa thức</strong> — khác nhau chỉ ở cách tính cho nhanh!</p>`,
  mechanics: `${SVG_HORNER_TABLE}
    <h4>1. Chọn công thức nào cho từng bài?</h4>
    <ul>
      <li><strong>Mốc bất kỳ, ít điểm:</strong> Lagrange (tính 1 giá trị) hoặc Newton tỷ sai phân + Bảng tích Horner.</li>
      <li><strong>Mốc cách đều (<code>xᵢ = x₀ + ih</code>), x gần đầu bảng:</strong> <strong>Newton tiến</strong> dùng đường chéo chính <code>(y₀, Δy₀, Δ²y₀, …)</code>, đổi biến <code>t = (x − x₀)/h</code>, bảng tích <code>aₙ = 0, 1, 2, …</code>.</li>
      <li><strong>Mốc cách đều, x gần cuối bảng:</strong> <strong>Newton lùi</strong> dùng hàng dưới cùng <code>(yₙ, ∇yₙ, ∇²yₙ, …)</code>, đổi biến <code>t = (x − xₙ)/h</code>, bảng tích <code>aₙ = 0, −1, −2, …</code>.</li>
    </ul>
    <h4>2. Đạo hàm số bậc O(h²) (xuất hiện CK 2023.2, 2024.2)</h4>
    <ul>
      <li><strong>3 điểm cận trái:</strong> <code>y'(x₀) ≈ (−3y₀ + 4y₁ − y₂) / (2h)</code></li>
      <li><strong>Sai phân trung tâm:</strong> <code>y'(xᵢ) ≈ (yᵢ₊₁ − yᵢ₋₁) / (2h)</code></li>
      <li><strong>3 điểm cận phải:</strong> <code>y'(xₙ) ≈ (yₙ₋₂ − 4yₙ₋₁ + 3yₙ) / (2h)</code></li>
    </ul>`,
  traps: `<ul>
    <li><strong>Quên chia <code>h</code> khi lấy đạo hàm từ <code>P(t)</code>:</strong> <code>y'(x) ≈ P'(t) / h</code> (vì <code>t = (x − x₀)/h</code>!).</li>
    <li><strong>Quên mẫu số <code>2h</code> trong đạo hàm 3 điểm:</strong> Rất hay nhầm chia <code>h</code> thay vì <code>2h</code>.</li>
    <li><strong>Dấu trừ trong Newton lùi:</strong> Trong đề CK 2023.1 Đề II, <code>x = 4.5 + 0.3t</code> thì tại <code>x = 3.7</code>, <code>t = −8/3</code> là <strong>số âm</strong>, và bảng tích dùng <code>aₙ = 0, −1, −2, …</code> (tức nhân với <code>t(t+1)(t+2)…</code>)!</li>
  </ul>`,
  summaryHtml: `<table class="ppt-table full-width"><thead><tr><th class="left">Loại</th><th>Vị trí lấy trong bảng sai phân</th><th><code>aₙ</code> trong bảng tích S</th></tr></thead><tbody>
    <tr><td class="left">Newton tiến cách đều</td><td>Đường chéo chính</td><td><code>0, 1, 2, 3, …</code></td></tr>
    <tr><td class="left">Newton lùi cách đều</td><td>Hàng cuối cùng</td><td><code>0, −1, −2, −3, …</code></td></tr>
    <tr><td class="left">Newton mốc bất kỳ</td><td>Đường chéo TSP</td><td><code>x₀, x₁, x₂, …</code></td></tr>
  </tbody></table>`
};
