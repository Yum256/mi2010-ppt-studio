// Sổ tay Lý thuyết hiểu bản chất — Phần 2 (Chương 3: Hệ TT & Jacobi, Chương 4: Nội suy & Đạo hàm số)
window.PPT_THEORY_DEEP = window.PPT_THEORY_DEEP || {};

// ---------- SVG CHƯƠNG 3: HỆ TT & JACOBI (7 sơ đồ quy trình ma trận trực quan) ----------
const SVG_DIAGONAL_DOMINANCE = `
<div class="svg-box">
<svg viewBox="0 0 680 232" width="680" height="232" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="So sánh trực quan kiểm tra chéo trội hàng và chỉ chéo trội cột trên 2 ma trận 3x3 cụ thể">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Nhìn ma trận 3×3 biết ngay: Chéo trội HÀNG (cộng ngang) vs Chéo trội CỘT (cộng dọc)</text>

  <!-- LEFT: Row Dominant (CK 2025.1 D1 C1) -->
  <g transform="translate(18,34)">
    <rect x="0" y="0" width="314" height="184" rx="10" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
    <text x="157" y="20" font-size="11.2" font-weight="800" fill="#1e3a8a" text-anchor="middle">Ví dụ 1: Trội HÀNG (CK 2025.1 Đ1 C1)</text>

    <!-- 3x3 matrix cells -->
    <g transform="translate(14,32)" font-family="'Roboto Mono',monospace" font-size="10.5" text-anchor="middle">
      <!-- Row 1 -->
      <rect x="0" y="0" width="44" height="26" rx="4" fill="#1d4ed8"/><text x="22" y="17" fill="#fff" font-weight="800">4</text>
      <rect x="48" y="0" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="70" y="17" fill="#334155">−0.5</text>
      <rect x="96" y="0" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="118" y="17" fill="#334155">0.2</text>
      <text x="152" y="17" font-size="9.5" fill="#1d4ed8" text-anchor="start" font-weight="700">|4| &gt; 0.7 ✓ (0.175)</text>

      <!-- Row 2 -->
      <rect x="0" y="32" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="22" y="49" fill="#334155">0.5</text>
      <rect x="48" y="32" width="44" height="26" rx="4" fill="#1d4ed8"/><text x="70" y="49" fill="#fff" font-weight="800">7</text>
      <rect x="96" y="32" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="118" y="49" fill="#334155">0.3</text>
      <text x="152" y="49" font-size="9.5" fill="#1d4ed8" text-anchor="start" font-weight="700">|7| &gt; 0.8 ✓ (0.114)</text>

      <!-- Row 3 -->
      <rect x="0" y="64" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="22" y="81" fill="#334155">0.2</text>
      <rect x="48" y="64" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="70" y="81" fill="#334155">0.5</text>
      <rect x="96" y="64" width="44" height="26" rx="4" fill="#1d4ed8"/><text x="118" y="81" fill="#fff" font-weight="800">−7</text>
      <text x="152" y="81" font-size="9.5" fill="#1d4ed8" text-anchor="start" font-weight="700">|−7| &gt; 0.7 ✓ (0.100)</text>
    </g>

    <rect x="14" y="132" width="286" height="40" rx="7" fill="#dbeafe" stroke="#93c5fd"/>
    <text x="157" y="149" font-size="10.2" font-weight="800" fill="#1e3a8a" text-anchor="middle" font-family="'Roboto Mono',monospace">q = max(0.175, 0.114, 0.100) = 0.175 &lt; 1</text>
    <text x="157" y="164" font-size="9.6" fill="#1e40af" text-anchor="middle">Ưu tiên dùng chuẩn hàng ‖·‖∞ ⇒ luôn có λ = 1!</text>
  </g>

  <!-- RIGHT: Column Dominant ONLY -->
  <g transform="translate(348,34)">
    <rect x="0" y="0" width="314" height="184" rx="10" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.5"/>
    <text x="157" y="20" font-size="11.2" font-weight="800" fill="#065f46" text-anchor="middle">Ví dụ 2: CHỈ trội CỘT (hàng 1 trượt!)</text>

    <!-- 3x3 matrix cells -->
    <g transform="translate(14,32)" font-family="'Roboto Mono',monospace" font-size="10.5" text-anchor="middle">
      <!-- Row 1 -->
      <rect x="0" y="0" width="44" height="26" rx="4" fill="#047857"/><text x="22" y="17" fill="#fff" font-weight="800">5</text>
      <rect x="48" y="0" width="44" height="26" rx="4" fill="#fee2e2" stroke="#fca5a5"/><text x="70" y="17" fill="#991b1b">−2</text>
      <rect x="96" y="0" width="44" height="26" rx="4" fill="#fee2e2" stroke="#fca5a5"/><text x="118" y="17" fill="#991b1b">−4</text>
      <text x="150" y="17" font-size="9.3" fill="#b91c1c" text-anchor="start" font-weight="700">|5| &lt; 2+4=6 ✗ Hàng</text>

      <!-- Row 2 -->
      <rect x="0" y="32" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="22" y="49" fill="#334155">1</text>
      <rect x="48" y="32" width="44" height="26" rx="4" fill="#047857"/><text x="70" y="49" fill="#fff" font-weight="800">8</text>
      <rect x="96" y="32" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="118" y="49" fill="#334155">−1</text>
      <text x="150" y="49" font-size="9.3" fill="#065f46" text-anchor="start" font-weight="700">Cột 1: |5|&gt;1+2 (0.60)</text>

      <!-- Row 3 -->
      <rect x="0" y="64" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="22" y="81" fill="#334155">−2</text>
      <rect x="48" y="64" width="44" height="26" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="70" y="81" fill="#334155">1</text>
      <rect x="96" y="64" width="44" height="26" rx="4" fill="#047857"/><text x="118" y="81" fill="#fff" font-weight="800">10</text>
      <text x="150" y="74" font-size="9.3" fill="#065f46" text-anchor="start" font-weight="700">Cột 2: |8|&gt;2+1 (0.375)</text>
      <text x="150" y="88" font-size="9.3" fill="#065f46" text-anchor="start" font-weight="700">Cột 3: |10|&gt;4+1 (0.50)</text>
    </g>

    <rect x="14" y="132" width="286" height="40" rx="7" fill="#d1fae5" stroke="#6ee7b7"/>
    <text x="157" y="149" font-size="10.2" font-weight="800" fill="#065f46" text-anchor="middle" font-family="'Roboto Mono',monospace">q = max(0.60, 0.375, 0.50) = 0.6 &lt; 1</text>
    <text x="157" y="164" font-size="9.6" font-weight="700" fill="#b45309" text-anchor="middle">Dùng chuẩn cột ‖·‖₁ ⇒ BẮT BUỘC λ = 10/5 = 2!</text>
  </g>
</svg>
</div>`;

const SVG_JACOBI_FLOW = `
<div class="svg-box">
<svg viewBox="0 0 680 206" width="680" height="206" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Quy trình chuyển Ax=b thành dạng lặp x=Bx+d trong Jacobi">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Sơ đồ biến đổi đại số Ax = b → x = Bx + d (tách đường chéo chính T)</text>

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

const SVG_MATRIX_TO_BD = `
<div class="svg-box">
<svg viewBox="0 0 680 226" width="680" height="226" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Minh họa từng ô biến đổi ma trận A và véc-tơ b thành ma trận lặp B và véc-tơ d trên ví dụ CK 2025.1">
  <defs><marker id="linArr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#1d4ed8"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Cầm tay chỉ việc biến đổi từng ô [A | b] → [B | d] (để ý bẫy chia đường chéo ÂM −7!)</text>

  <!-- Left: [A | b] -->
  <text x="116" y="42" font-size="11" font-weight="800" fill="#334155" text-anchor="middle">Hệ gốc [ A | b ]</text>
  <g transform="translate(18,50)" font-family="'Roboto Mono',monospace" font-size="10.2" text-anchor="middle">
    <!-- Row 1 -->
    <rect x="0" y="0" width="44" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/><text x="22" y="18" font-weight="800" fill="#b45309">4</text>
    <rect x="48" y="0" width="44" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="70" y="18" fill="#0f172a">−0.5</text>
    <rect x="96" y="0" width="44" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="118" y="18" fill="#0f172a">0.2</text>
    <line x1="146" y1="0" x2="146" y2="92" stroke="#1d4ed8" stroke-width="1.6" stroke-dasharray="3 2"/>
    <rect x="152" y="0" width="38" height="28" rx="4" fill="#eff6ff" stroke="#93c5fd"/><text x="171" y="18" font-weight="700" fill="#1e3a8a">1</text>

    <!-- Row 2 -->
    <rect x="0" y="32" width="44" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="22" y="50" fill="#0f172a">0.5</text>
    <rect x="48" y="32" width="44" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/><text x="70" y="50" font-weight="800" fill="#b45309">7</text>
    <rect x="96" y="32" width="44" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="118" y="50" fill="#0f172a">0.3</text>
    <rect x="152" y="32" width="38" height="28" rx="4" fill="#eff6ff" stroke="#93c5fd"/><text x="171" y="50" font-weight="700" fill="#1e3a8a">2</text>

    <!-- Row 3 -->
    <rect x="0" y="64" width="44" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="22" y="82" fill="#0f172a">0.2</text>
    <rect x="48" y="64" width="44" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="70" y="82" fill="#0f172a">0.5</text>
    <rect x="96" y="64" width="44" height="28" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><text x="118" y="82" font-weight="800" fill="#b91c1c">−7</text>
    <rect x="152" y="64" width="38" height="28" rx="4" fill="#eff6ff" stroke="#93c5fd"/><text x="171" y="82" font-weight="700" fill="#1e3a8a">3</text>
  </g>

  <!-- Center: 3 transformation rules -->
  <g transform="translate(220,46)">
    <rect x="0" y="0" width="166" height="100" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="83" y="19" font-size="10.2" font-weight="800" fill="#b45309" text-anchor="middle">1. Chéo aᵢᵢ → luôn về 0</text>
    <text x="83" y="42" font-size="10.2" font-weight="800" fill="#dc2626" text-anchor="middle">2. Ngoài chéo: −aᵢⱼ / aᵢᵢ</text>
    <text x="83" y="57" font-size="9.2" fill="#475569" text-anchor="middle">(chia aᵢᵢ và ĐỔI DẤU!)</text>
    <text x="83" y="79" font-size="10.2" font-weight="800" fill="#047857" text-anchor="middle">3. Vế phải dᵢ = bᵢ / aᵢᵢ</text>
    <text x="83" y="93" font-size="9.2" fill="#475569" text-anchor="middle">(chia aᵢᵢ, GIỮ DẤU!)</text>
  </g>
  <line x1="388" y1="96" x2="412" y2="96" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#linArr1)"/>

  <!-- Right: [B | d] -->
  <text x="542" y="42" font-size="11" font-weight="800" fill="#065f46" text-anchor="middle">Dạng lặp [ B = I−TA | d = Tb ]</text>
  <g transform="translate(418,50)" font-family="'Roboto Mono',monospace" font-size="9.6" text-anchor="middle">
    <!-- Row 1 -->
    <rect x="0" y="0" width="58" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/><text x="29" y="18" font-weight="800" fill="#065f46">0</text>
    <rect x="62" y="0" width="58" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="91" y="18" fill="#0f172a">+0.125</text>
    <rect x="124" y="0" width="58" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="153" y="18" fill="#0f172a">−0.05</text>
    <line x1="187" y1="0" x2="187" y2="92" stroke="#047857" stroke-width="1.6" stroke-dasharray="3 2"/>
    <rect x="192" y="0" width="54" height="28" rx="4" fill="#ecfdf5" stroke="#6ee7b7"/><text x="219" y="18" font-weight="700" fill="#065f46">0.25</text>

    <!-- Row 2 -->
    <rect x="0" y="32" width="58" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="29" y="50" fill="#0f172a">−0.0714</text>
    <rect x="62" y="32" width="58" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/><text x="91" y="50" font-weight="800" fill="#065f46">0</text>
    <rect x="124" y="32" width="58" height="28" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="153" y="50" fill="#0f172a">−0.0429</text>
    <rect x="192" y="32" width="54" height="28" rx="4" fill="#ecfdf5" stroke="#6ee7b7"/><text x="219" y="50" font-weight="700" fill="#065f46">0.2857</text>

    <!-- Row 3 (divided by -7!) -->
    <rect x="0" y="64" width="58" height="28" rx="4" fill="#fef2f2" stroke="#fca5a5"/><text x="29" y="82" font-weight="700" fill="#b91c1c">+0.0286</text>
    <rect x="62" y="64" width="58" height="28" rx="4" fill="#fef2f2" stroke="#fca5a5"/><text x="91" y="82" font-weight="700" fill="#b91c1c">+0.0714</text>
    <rect x="124" y="64" width="58" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/><text x="153" y="82" font-weight="800" fill="#065f46">0</text>
    <rect x="192" y="64" width="54" height="28" rx="4" fill="#fef2f2" stroke="#fca5a5"/><text x="219" y="82" font-weight="700" fill="#b91c1c">−0.4286</text>
  </g>

  <!-- Bottom callout explaining row 3 -->
  <rect x="24" y="160" width="632" height="52" rx="9" fill="#fffbeb" stroke="#fde68a" stroke-width="1.4"/>
  <text x="340" y="180" font-size="10.4" font-weight="800" fill="#b45309" text-anchor="middle">Soi kỹ Hàng 3 (đường chéo a₃₃ = −7 ÂM):   0.2x₁ + 0.5x₂ − 7x₃ = 3  ⇒  x₃ = +0.0286x₁ + 0.0714x₂ − 0.4286</text>
  <text x="340" y="199" font-size="9.8" fill="#475569" text-anchor="middle">b₃₁ = −(0.2)/(−7) = +0.0286 (dấu DƯƠNG!)  •  d₃ = 3/(−7) = −0.4286 (dấu ÂM!). Luôn rút thử xᵢ bằng tay để kiểm dấu!</text>
</svg>
</div>`;

const SVG_MATRIX_NORMS = `
<div class="svg-box">
<svg viewBox="0 0 680 150" width="680" height="150" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Minh họa trực quan cách cộng hàng (chuẩn vô cùng) và cộng cột (chuẩn 1) của ma trận B">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Cách nhẩm nhanh ‖B‖∞ (tổng HÀNG) vs ‖B‖₁ (tổng CỘT) không bao giờ lẫn!</text>

  <!-- Row norm visual -->
  <g transform="translate(22,40)">
    <rect x="0" y="0" width="144" height="22" rx="4" fill="#dbeafe" stroke="#1d4ed8"/>
    <rect x="0" y="28" width="144" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
    <rect x="0" y="56" width="144" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="72" y="15" font-size="9.6" font-weight="700" fill="#1e3a8a" text-anchor="middle">|b₁₁|+|b₁₂|+|b₁₃| → Σ₁</text>
    <text x="72" y="43" font-size="9.6" fill="#475569" text-anchor="middle">|b₂₁|+|b₂₂|+|b₂₃| → Σ₂</text>
    <text x="72" y="71" font-size="9.6" fill="#475569" text-anchor="middle">|b₃₁|+|b₃₂|+|b₃₃| → Σ₃</text>
    <text x="156" y="34" font-size="11.2" font-weight="800" fill="#1d4ed8">‖B‖∞ = max(Σ₁,Σ₂,Σ₃)</text>
    <text x="156" y="53" font-size="9.8" fill="#334155">Cộng NGANG từng hàng</text>
    <text x="156" y="69" font-size="9.4" fill="#64748b">(mẹo: dấu ∞ nằm ngang!)</text>
  </g>

  <line x1="342" y1="36" x2="342" y2="132" stroke="#cbd5e1" stroke-dasharray="4 4"/>

  <!-- Col norm visual -->
  <g transform="translate(362,40)">
    <rect x="0" y="0" width="36" height="78" rx="4" fill="#d1fae5" stroke="#047857"/>
    <rect x="42" y="0" width="36" height="78" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
    <rect x="84" y="0" width="36" height="78" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/>
    <text x="18" y="43" font-size="10" font-weight="800" fill="#065f46" text-anchor="middle">↓Σ₁</text>
    <text x="60" y="43" font-size="10" fill="#475569" text-anchor="middle">↓Σ₂</text>
    <text x="102" y="43" font-size="10" fill="#475569" text-anchor="middle">↓Σ₃</text>
    <text x="134" y="34" font-size="11.2" font-weight="800" fill="#047857">‖B‖₁ = max(Σ₁,Σ₂,Σ₃)</text>
    <text x="134" y="53" font-size="9.8" fill="#334155">Cộng DỌC từng cột</text>
    <text x="134" y="69" font-size="9.4" fill="#64748b">(mẹo: số 1 dựng đứng!)</text>
  </g>
</svg>
</div>`;

const SVG_JACOBI_ITER_LOOP = `
<div class="svg-box">
<svg viewBox="0 0 680 226" width="680" height="226" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Sơ đồ vòng lặp Jacobi chạy từng bước x(0) đến x(1), tính khoảng cách và kiểm tra điều kiện dừng hậu nghiệm">
  <defs><marker id="linArr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#047857"/></marker>
  <marker id="linArrBack" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#b45309"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Vòng lặp Jacobi chạy thực tế 1 vòng (k = 0 → k = 1, đề CK 2025.1 Đ1 C1)</text>

  <!-- Step 1: x^(0) -->
  <rect x="16" y="42" width="108" height="84" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="70" y="61" font-size="10.6" font-weight="800" fill="#1e3a8a" text-anchor="middle">1. Nạp x⁽⁰⁾</text>
  <text x="70" y="81" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">[  1.0 ]</text>
  <text x="70" y="96" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">[ −1.0 ]</text>
  <text x="70" y="111" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">[  0.0 ]</text>

  <line x1="124" y1="84" x2="142" y2="84" stroke="#047857" stroke-width="2" marker-end="url(#linArr2)"/>

  <!-- Step 2: B*x + d -->
  <rect x="146" y="42" width="188" height="84" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.6"/>
  <text x="240" y="61" font-size="10.6" font-weight="800" fill="#065f46" text-anchor="middle">2. Nhân x⁽¹⁾ = B·x⁽⁰⁾ + d</text>
  <text x="240" y="79" font-size="9" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">x₁ = −0.125 + 0.250 = 0.125</text>
  <text x="240" y="95" font-size="9" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">x₂ = −0.071 + 0.286 = 0.214</text>
  <text x="240" y="111" font-size="9" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">x₃ = 0.029−0.071−0.429=−0.471</text>

  <line x1="334" y1="84" x2="352" y2="84" stroke="#047857" stroke-width="2" marker-end="url(#linArr2)"/>

  <!-- Step 3: Norm diff -->
  <rect x="356" y="42" width="150" height="84" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.6"/>
  <text x="431" y="61" font-size="10.6" font-weight="800" fill="#b45309" text-anchor="middle">3. Đo bước nhảy</text>
  <text x="431" y="79" font-size="9.4" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">x⁽¹⁾−x⁽⁰⁾ = [−0.875,</text>
  <text x="431" y="94" font-size="9.4" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">  +1.2143, −0.4714]ᵀ</text>
  <text x="431" y="113" font-size="10" font-weight="800" fill="#b45309" text-anchor="middle" font-family="'Roboto Mono',monospace">‖·‖∞ = 1.2143</text>

  <line x1="506" y1="84" x2="524" y2="84" stroke="#047857" stroke-width="2" marker-end="url(#linArr2)"/>

  <!-- Step 4: Stopping check -->
  <rect x="528" y="42" width="136" height="84" rx="9" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.6"/>
  <text x="596" y="62" font-size="10.6" font-weight="800" fill="#fff" text-anchor="middle">4. Hậu nghiệm</text>
  <text x="596" y="80" font-size="9.4" font-family="'Roboto Mono',monospace" fill="#dbeafe" text-anchor="middle">Δx₁ = 0.2121×1.214</text>
  <text x="596" y="96" font-size="10.2" font-weight="800" fill="#fef08a" text-anchor="middle" font-family="'Roboto Mono',monospace">= 0.2576 ≤ ε ?</text>
  <text x="596" y="114" font-size="9.2" fill="#bbf7d0" text-anchor="middle">ĐẠT → Chốt nghiệm!</text>

  <!-- Loop back arrow (Not yet) -->
  <path d="M 596 126 L 596 154 L 70 154 L 70 130" fill="none" stroke="#b45309" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#linArrBack)"/>
  <rect x="206" y="141" width="268" height="24" rx="12" fill="#fffbeb" stroke="#f59e0b"/>
  <text x="340" y="157" font-size="9.8" font-weight="800" fill="#b45309" text-anchor="middle">CHƯA ĐẠT → Gán x⁽ᵏ⁾ ← x⁽ᵏ⁺¹⁾ rồi lặp tiếp!</text>

  <!-- Convergence preview strip -->
  <rect x="28" y="178" width="624" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="200" font-size="10.1" font-family="'Roboto Mono',monospace" fill="#334155" text-anchor="middle">Sai số co cực nhanh: k=1: 0.2576 → k=2: 0.0372 → k=3: 0.00322 → k=4: 0.000518 → k=5: <tspan fill="#047857" font-weight="800">0.000045</tspan>!</text>
</svg>
</div>`;

const SVG_MATRIX_INVERSE_ITER = `
<div class="svg-box">
<svg viewBox="0 0 680 212" width="680" height="212" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Quy trình lặp chuỗi Neumann tìm ma trận nghịch đảo A^-1 kèm ví dụ ma trận 2x2 cụ thể">
  <defs><marker id="linArr3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#047857"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Quy trình lặp tìm A⁻¹ (CK 2018.1 C6) — Chạy trực tiếp trên ma trận A = [[4, −1], [−1, 4]]</text>

  <!-- Step 1: A -> T, G -->
  <rect x="18" y="38" width="144" height="106" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="90" y="57" font-size="10.8" font-weight="800" fill="#1e3a8a" text-anchor="middle">1. Tách T &amp; G = I−TA</text>
  <text x="90" y="76" font-size="9.6" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">T = diag(0.25, 0.25)</text>
  <text x="90" y="95" font-size="9.6" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">G = [  0    0.25 ]</text>
  <text x="90" y="109" font-size="9.6" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">    [ 0.25    0  ]</text>
  <text x="90" y="131" font-size="9.5" font-weight="800" fill="#047857" text-anchor="middle">q = ‖G‖∞ = 0.25 &lt; 1 ✓</text>

  <line x1="162" y1="91" x2="180" y2="91" stroke="#047857" stroke-width="2" marker-end="url(#linArr3)"/>

  <!-- Step 2: X0 -->
  <rect x="184" y="38" width="128" height="106" rx="9" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>
  <text x="248" y="57" font-size="10.8" font-weight="800" fill="#334155" text-anchor="middle">2. Khởi tạo X₀ = T</text>
  <text x="248" y="83" font-size="9.8" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">[ 0.25    0   ]</text>
  <text x="248" y="100" font-size="9.8" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">[  0    0.25  ]</text>
  <text x="248" y="128" font-size="9.2" fill="#64748b" text-anchor="middle">Xấp xỉ bậc 0 của A⁻¹</text>

  <line x1="312" y1="91" x2="330" y2="91" stroke="#047857" stroke-width="2" marker-end="url(#linArr3)"/>

  <!-- Step 3: X1 = G*X0 + T -->
  <rect x="334" y="38" width="150" height="106" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>
  <text x="409" y="57" font-size="10.8" font-weight="800" fill="#b45309" text-anchor="middle">3. X₁ = G·X₀ + T</text>
  <text x="409" y="81" font-size="9.6" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">[ 0.2500  0.0625 ]</text>
  <text x="409" y="98" font-size="9.6" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">[ 0.0625  0.2500 ]</text>
  <text x="409" y="124" font-size="9.3" font-weight="700" fill="#b45309" text-anchor="middle">Δ₁ ≤ (0.25/0.75)·0.0625</text>
  <text x="409" y="137" font-size="9.3" font-weight="800" fill="#b45309" text-anchor="middle">= 0.0208</text>

  <line x1="484" y1="91" x2="502" y2="91" stroke="#047857" stroke-width="2" marker-end="url(#linArr3)"/>

  <!-- Step 4: X2 -> A^-1 -->
  <rect x="506" y="38" width="156" height="106" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.7"/>
  <text x="584" y="57" font-size="10.8" font-weight="800" fill="#065f46" text-anchor="middle">4. X₂ = G·X₁ + T → A⁻¹</text>
  <text x="584" y="81" font-size="9.6" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">[ 0.2656  0.0625 ]</text>
  <text x="584" y="98" font-size="9.6" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">[ 0.0625  0.2656 ]</text>
  <text x="584" y="121" font-size="9.3" font-weight="800" fill="#047857" text-anchor="middle">A⁻¹ thật = (1/15)[[4,1],[1,4]]</text>
  <text x="584" y="135" font-size="9.3" font-family="'Roboto Mono',monospace" fill="#065f46" text-anchor="middle">≈ [[0.2667, 0.0667], …]</text>

  <!-- Bottom formula -->
  <rect x="24" y="160" width="632" height="40" rx="8" fill="#eff6ff" stroke="#bfdbfe"/>
  <text x="340" y="177" font-size="10.2" font-weight="800" fill="#1e3a8a" text-anchor="middle">Bản chất: TA = I − G  ⇒  A⁻¹ = (I − G)⁻¹·T = (I + G + G² + G³ + …)·T  (chuỗi Neumann hội tụ khi ‖G‖∞ &lt; 1!)</text>
  <text x="340" y="193" font-size="9.5" fill="#475569" text-anchor="middle">Giống hệt Jacobi nhưng thay véc-tơ d thành ma trận chéo T và ẩn là ma trận X cỡ n×n!</text>
</svg>
</div>`;

const SVG_GAUSS_JORDAN_PIVOT = `
<div class="svg-box">
<svg viewBox="0 0 680 248" width="680" height="248" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Quy trình chọn phần tử khử toàn phần Gauss-Jordan trên ma trận 3x3 của GK 2025.1 C9 và so sánh với khử Gauss">
  <defs><marker id="linArr4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#1d4ed8"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Quy trình Gauss–Jordan khử toàn phần trên ma trận thật (GK 2025.1 Câu 9)</text>

  <!-- Stage 1: Pick max pivot = -9 at (3,3) -->
  <g transform="translate(18,34)">
    <rect x="0" y="0" width="204" height="126" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
    <text x="102" y="19" font-size="10.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Bước 1: Tìm max|aᵢⱼ| toàn ma trận</text>
    <g transform="translate(24,28)" font-family="'Roboto Mono',monospace" font-size="10.5" text-anchor="middle">
      <rect x="0" y="0" width="48" height="24" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="24" y="16">−6</text>
      <rect x="52" y="0" width="48" height="24" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="76" y="16">3</text>
      <rect x="104" y="0" width="48" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="128" y="16">3</text>

      <rect x="0" y="28" width="48" height="24" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="24" y="44">2</text>
      <rect x="52" y="28" width="48" height="24" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="76" y="44">−5</text>
      <rect x="104" y="28" width="48" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="128" y="44">1</text>

      <rect x="0" y="56" width="48" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="24" y="72">4</text>
      <rect x="52" y="56" width="48" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="76" y="72">2</text>
      <rect x="104" y="56" width="48" height="24" rx="4" fill="#b45309" stroke="#78350f" stroke-width="1.8"/><text x="128" y="72" fill="#fff" font-weight="800">−9</text>
    </g>
    <text x="102" y="119" font-size="9.2" font-weight="700" fill="#b45309" text-anchor="middle">Trụ 1 = −9 (hàng 3, cột 3 → KHÓA!)</text>
  </g>

  <line x1="224" y1="97" x2="244" y2="97" stroke="#1d4ed8" stroke-width="2" marker-end="url(#linArr4)"/>

  <!-- Stage 2: Eliminate col 3 above -> pick pivot 2 = -43/9 -->
  <g transform="translate(248,34)">
    <rect x="0" y="0" width="218" height="126" rx="9" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
    <text x="109" y="19" font-size="10.5" font-weight="800" fill="#065f46" text-anchor="middle">Bước 2: Khử CẢ TRÊN cột 3 về 0</text>
    <g transform="translate(22,28)" font-family="'Roboto Mono',monospace" font-size="10" text-anchor="middle">
      <rect x="0" y="0" width="54" height="24" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="27" y="16">−42/9</text>
      <rect x="58" y="0" width="54" height="24" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="85" y="16">33/9</text>
      <rect x="116" y="0" width="54" height="24" rx="4" fill="#e2e8f0" stroke="#94a3b8"/><text x="143" y="16" fill="#64748b">0</text>

      <rect x="0" y="28" width="54" height="24" rx="4" fill="#fff" stroke="#cbd5e1"/><text x="27" y="44">22/9</text>
      <rect x="58" y="28" width="54" height="24" rx="4" fill="#047857" stroke="#064e3b" stroke-width="1.8"/><text x="85" y="44" fill="#fff" font-weight="800">−43/9</text>
      <rect x="116" y="28" width="54" height="24" rx="4" fill="#e2e8f0" stroke="#94a3b8"/><text x="143" y="44" fill="#64748b">0</text>

      <rect x="0" y="56" width="54" height="24" rx="4" fill="#e2e8f0" stroke="#94a3b8"/><text x="27" y="72" fill="#64748b">4</text>
      <rect x="58" y="56" width="54" height="24" rx="4" fill="#e2e8f0" stroke="#94a3b8"/><text x="85" y="72" fill="#64748b">2</text>
      <rect x="116" y="56" width="54" height="24" rx="4" fill="#e2e8f0" stroke="#94a3b8"/><text x="143" y="72" fill="#64748b">−9</text>
    </g>
    <text x="109" y="119" font-size="9.2" font-weight="800" fill="#065f46" text-anchor="middle">Quét 2×2 còn lại → Trụ 2 = −43/9!</text>
  </g>

  <line x1="468" y1="97" x2="488" y2="97" stroke="#1d4ed8" stroke-width="2" marker-end="url(#linArr4)"/>

  <!-- Stage 3: Gauss vs Gauss-Jordan target shape -->
  <g transform="translate(492,34)">
    <rect x="0" y="0" width="170" height="126" rx="9" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <text x="85" y="19" font-size="10.4" font-weight="800" fill="#1e3a8a" text-anchor="middle">Đích cuối của khử</text>
    <!-- Mini Gauss triangle -->
    <text x="45" y="42" font-size="9.2" font-weight="800" fill="#475569" text-anchor="middle">Khử Gauss</text>
    <g transform="translate(14,48)" font-family="'Roboto Mono',monospace" font-size="9.5" text-anchor="middle">
      <rect x="0" y="0" width="62" height="50" rx="5" fill="#fff" stroke="#94a3b8"/>
      <text x="31" y="15" fill="#1d4ed8" font-weight="700">★ ★ ★</text>
      <text x="31" y="30" fill="#1d4ed8" font-weight="700">0 ★ ★</text>
      <text x="31" y="45" fill="#1d4ed8" font-weight="700">0 0 ★</text>
    </g>
    <text x="45" y="114" font-size="8.6" fill="#475569" text-anchor="middle">Phải thế ngược</text>

    <!-- Mini Gauss-Jordan identity -->
    <text x="125" y="42" font-size="9.2" font-weight="800" fill="#065f46" text-anchor="middle">Gauss–Jordan</text>
    <g transform="translate(94,48)" font-family="'Roboto Mono',monospace" font-size="9.5" text-anchor="middle">
      <rect x="0" y="0" width="62" height="50" rx="5" fill="#d1fae5" stroke="#047857"/>
      <text x="31" y="15" fill="#065f46" font-weight="800">1 0 0</text>
      <text x="31" y="30" fill="#065f46" font-weight="800">0 1 0</text>
      <text x="31" y="45" fill="#065f46" font-weight="800">0 0 1</text>
    </g>
    <text x="125" y="114" font-size="8.6" font-weight="700" fill="#065f46" text-anchor="middle">Đọc thẳng x!</text>
  </g>

  <!-- Formula explanation footer -->
  <rect x="18" y="174" width="644" height="62" rx="9" fill="#fffbeb" stroke="#fde68a"/>
  <text x="340" y="194" font-size="10.2" font-weight="800" fill="#b45309" text-anchor="middle">Công thức khử từng ô (khi trụ ở hàng p, cột q):   a′ᵢⱼ = aᵢⱼ − (aᵢq / aₚq) · aₚⱼ</text>
  <text x="340" y="212" font-size="9.7" font-family="'Roboto Mono',monospace" fill="#334155" text-anchor="middle">Kiểm tra ô (2,2): −5 − (1 / −9)·2 = −5 + 2/9 = −43/9   •   ô (1,1): −6 − (3 / −9)·4 = −6 + 12/9 = −42/9</text>
  <text x="340" y="228" font-size="9.4" fill="#475569" text-anchor="middle">Lý do chọn max|aᵢⱼ| toàn phần: mẫu số aₚq càng lớn ⇒ sai số làm tròn khi chia càng NHỎ, không bao giờ chia cho 0!</text>
</svg>
</div>`;

window.PPT_THEORY_DEEP['linear'] = {
  essence: `
    <p><strong>Tại sao phải lặp thay vì bấm Gauss khử thẳng?</strong> Với hệ cỡ nhỏ 3×3 hay 4×4, Gauss cho nghiệm chính xác ngay. Nhưng trong thực tế mô phỏng (kết cấu, mạch điện, khí động học), ma trận <code>A</code> có hàng triệu ẩn và rất thưa (99% là số 0). Khử Gauss làm ma trận bị <em>điền đầy</em> và tích tụ sai số làm tròn khổng lồ. Phương pháp lặp <strong>Jacobi</strong> chỉ giữ lại phép nhân ma trận–véc-tơ <code>Bx + d</code>, cực kỳ nhanh và ổn định nếu <code>A</code> đủ "lớn trên đường chéo".</p>
    <p><strong>Trực giác 1 câu:</strong> Mỗi phương trình thứ <code>i</code> bị phần tử đường chéo <code>aᵢᵢ</code> "áp đảo" toàn bộ các phần tử còn lại cộng lại → ta rút <code>xᵢ</code> theo các biến kia; sai số sau mỗi vòng lặp tự động co lại ít nhất theo tỉ lệ <code>q &lt; 1</code>.</p>
  `,
  mechanics: `
    <h4>1. Bước đầu tiên: Soi ma trận có Chéo trội HÀNG hay Chéo trội CỘT?</h4>
    <p>Trước khi viết bất kỳ công thức lặp nào, bạn phải kiểm tra điều kiện đủ để Jacobi hội tụ: <strong>phần tử trên đường chéo chính phải lớn hơn chặt tổng trị tuyệt đối tất cả phần tử còn lại trên cùng hàng (hoặc cùng cột)</strong>. Nhìn trực tiếp trên 2 ma trận thật dưới đây:</p>
    ${SVG_DIAGONAL_DOMINANCE}

    <h4>2. Quy trình biến đổi Ax = b sang dạng lặp Jacobi x = Bx + d</h4>
    ${SVG_JACOBI_FLOW}
    <p>Để không bao giờ nhầm dấu (đặc biệt khi đường chéo <code>aᵢᵢ &lt; 0</code> như <code>a₃₃ = −7</code> trong CK 2025.1!), hãy nhìn đúng đường đi của từng ô từ <code>[A | b]</code> sang <code>[B | d]</code>:</p>
    ${SVG_MATRIX_TO_BD}
    <div class="step-calc">
      • Đường chéo chính của <code>B</code>: &nbsp; <strong>b<sub>ii</sub> = 0</strong> (mọi <code>i</code> — nhớ kiểm tra ngay điều này!)<br>
      • Ngoài đường chéo (<code>j ≠ i</code>): &nbsp; <strong>b<sub>ij</sub> = −a<sub>ij</sub> / a<sub>ii</sub></strong> (nhớ đảo dấu!)<br>
      • Véc-tơ tự do: &nbsp; <strong>d<sub>i</sub> = b<sub>i</sub> / a<sub>ii</sub></strong> (GIỮ nguyên dấu của <code>b<sub>i</sub></code>!)
    </div>

    <h4>3. Mẹo nhớ không bao giờ lẫn ‖B‖∞ (hàng) và ‖B‖₁ (cột)</h4>
    ${SVG_MATRIX_NORMS}
    <p><strong>Tại sao chéo trội cột phải nhân thêm <code>λ = max|aᵢᵢ| / min|aᵢᵢ|</code>?</strong> Vì khi đặt <code>y = D·x</code> (nhân từng hàng với <code>aᵢᵢ</code>), phép lặp trong biến <code>y</code> có ma trận co đúng bằng <code>‖I − AT‖₁ = q<sub>cột</sub> &lt; 1</code>! Lúc đổi ngược về <code>x = D⁻¹·y</code>, sai số giữa <code>y</code> và <code>x</code> chênh nhau tối đa đúng bằng tỉ lệ giữa phần tử đường chéo lớn nhất và nhỏ nhất — chính là <code>λ</code>!</p>

    <h4>4. Vòng lặp chạy tay từng bước &amp; Ví dụ đầy đủ 5 vòng (CK 2025.1 Đ1 C1)</h4>
    <p>Mỗi bước lặp gồm đúng 4 thao tác khép kín: <strong>nạp <code>x⁽ᵏ⁾</code> → nhân <code>Bx⁽ᵏ⁾ + d</code> → đo <code>‖x⁽ᵏ⁺¹⁾ − x⁽ᵏ⁾‖</code> → kiểm tra hậu nghiệm</strong>:</p>
    ${SVG_JACOBI_ITER_LOOP}
    <div class="table-scroll"><table class="ppt-table compact">
      <thead><tr><th>Bước k</th><th>x₁⁽ᵏ⁾</th><th>x₂⁽ᵏ⁾</th><th>x₃⁽ᵏ⁾</th><th>‖x⁽ᵏ⁾ − x⁽ᵏ⁻¹⁾‖∞</th><th>Sai số hậu nghiệm Δxₖ</th></tr></thead>
      <tbody>
        <tr><td>0</td><td>1.0000000</td><td>−1.0000000</td><td>0.0000000</td><td class="muted-cell">—</td><td class="muted-cell">—</td></tr>
        <tr><td>1</td><td>0.1250000</td><td>0.2142857</td><td>−0.4714286</td><td>1.2142857</td><td>0.2575758</td></tr>
        <tr><td>2</td><td>0.3003571</td><td>0.2969898</td><td>−0.4096939</td><td>0.1753571</td><td>0.0371970</td></tr>
        <tr><td>3</td><td>0.3076084</td><td>0.2818185</td><td>−0.3987762</td><td>0.0151713</td><td>0.0032182</td></tr>
        <tr><td>4</td><td>0.3051661</td><td>0.2808327</td><td>−0.3996527</td><td>0.0024423</td><td>0.0005181</td></tr>
        <tr class="sum-row"><td>5</td><td>0.3050867</td><td>0.2810447</td><td>−0.3997929</td><td>0.0002120</td><td>0.0000450</td></tr>
      </tbody>
    </table></div>
    <p><em>Hệ số hậu nghiệm: <code>λq/(1 − q) = 0.175 / 0.825 = 0.2121212</code>. Nhìn bảng thấy rõ: mỗi bước lặp sai số giảm khoảng 6–8 lần (tương ứng <code>q = 0.175</code>)!</em></p>

    <h4>5. Hai công thức đánh giá sai số (Hậu nghiệm &amp; Tiên nghiệm)</h4>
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

    <h4>6. Dạng lặp đơn tổng quát <code>x = Bx + d</code> (CK 2020.1 Câu 3)</h4>
    <p>Nếu đề đã cho sẵn <code>B, d</code> (không bắt tách từ <code>A</code>), chỉ cần kiểm tra <code>q = ‖B‖∞ &lt; 1</code> (hoặc <code>‖B‖₁ &lt; 1</code>) — khi đó <strong>luôn có <code>λ = 1</code></strong>, lặp thẳng <code>xₖ₊₁ = Bxₖ + d</code> và đánh giá <code>‖xₙ − x*‖ ≤ [q/(1−q)]·‖xₙ − xₙ₋₁‖</code>.</p>

    <h4>7. Quy trình lặp tìm ma trận nghịch đảo A⁻¹ (CK 2018.1 Câu 6)</h4>
    <p>Cũng dùng đúng ý tưởng tách đường chéo <code>T = diag(1/a₁₁, …, 1/aₙₙ)</code> và <code>G = I − TA</code> như Jacobi, nhưng bây giờ ta lặp trên <strong>cả ma trận <code>X</code> cỡ <code>n × n</code></strong> theo chuỗi Neumann:</p>
    ${SVG_MATRIX_INVERSE_ITER}
    <div class="step-calc">
      • Công thức lặp: &nbsp; <strong>X₀ = T; &nbsp; Xₖ₊₁ = (I − TA)Xₖ + T = GXₖ + T</strong><br>
      • Hậu nghiệm: &nbsp; <code>‖Xₖ − A⁻¹‖∞ ≤ [q / (1 − q)] · ‖Xₖ − Xₖ₋₁‖∞</code> &nbsp; (với <code>q = ‖G‖∞ &lt; 1</code>)
    </div>

    <h4>8. Quy trình Gauss–Jordan &amp; Chọn phần tử khử toàn phần (GK 2025.1 C9)</h4>
    <p>Khác với khử Gauss cổ điển (chỉ khử <em>phía dưới</em> đường chéo thành tam giác trên rồi phải thế ngược), <strong>Gauss–Jordan</strong> khử sạch <em>cả trên lẫn dưới</em> cột chứa phần tử trụ để đưa <code>[A | b]</code> thẳng về <code>[I | x]</code>. Khi chọn <strong>phần tử khử toàn phần</strong>, ở mỗi bước ta quét toàn bộ phần ma trận chưa khóa để chọn <code>|aᵢⱼ|</code> lớn nhất:</p>
    ${SVG_GAUSS_JORDAN_PIVOT}
  `,
  traps: `<ul>
    <li><strong>Bẫy 1 — Quên <code>λ</code> khi làm chéo trội cột!</strong> Với ma trận vừa trội hàng vừa trội cột (như CK 2025.2 C2), <strong>luôn chọn chéo trội hàng</strong> để được <code>λ = 1</code> gọn nhẹ nhất!</li>
    <li><strong>Bẫy 2 — Sai dấu khi lập <code>B = I − TA</code> lúc đường chéo <code>aᵢᵢ &lt; 0</code>!</strong> Nhìn hàng 3 của CK 2025.1 (<code>a₃₃ = −7</code>): <code>b₃₁ = −(0.2)/(−7) = +0.0286</code> (DƯƠNG!), còn <code>d₃ = 3/(−7) = −0.4286</code> (ÂM!).</li>
    <li><strong>Bẫy 3 — Làm tròn xuống số bước <code>n</code>:</strong> Giải ra <code>n ≥ 11.1658</code> mà ghi <code>n = 11</code> là sai (bước 11 chưa đạt <code>10⁻³</code>!). Bắt buộc lấy <strong><code>n = 12</code></strong>.</li>
    <li><strong>Bẫy 4 — Dùng nhầm <code>‖x₂ − x₁‖</code> trong công thức tiên nghiệm:</strong> Công thức tiên nghiệm luôn dùng <strong><code>‖x₁ − x₀‖</code></strong> (hiệu ở bước ĐẦU TIÊN)!</li>
    <li><strong>Bẫy 5 — Nhầm chuẩn <code>‖·‖∞</code> với <code>‖·‖₁</code>:</strong> <code>‖·‖∞</code> là <em>tổng hàng / max thành phần véc-tơ</em> (chữ ∞ nằm ngang!). <code>‖·‖₁</code> là <em>tổng cột / tổng trị tuyệt đối véc-tơ</em> (số 1 đứng dọc!).</li>
    <li><strong>Bẫy 6 — Chọn lại hàng/cột đã khóa trong Gauss–Jordan toàn phần:</strong> Sau khi chọn trụ <code>−9</code> ở <code>(3,3)</code>, cả hàng 3 lẫn cột 3 đều bị khóa — bước 2 chỉ được quét trong ma trận con <code>2×2</code> còn lại!</li>
  </ul>`,
  summaryHtml: `<p><strong>Quy trình 5 bước Jacobi ăn trọn 2đ:</strong> (1) Viết đủ từng bất đẳng thức kiểm tra chéo trội hàng/cột → (2) Chọn chéo trội hàng (ưu tiên) → ghi rõ <code>T, B = I − TA, d = Tb, q, λ</code> (soát kỹ dấu hàng có <code>aᵢᵢ &lt; 0</code>!) → (3) Viết công thức hậu nghiệm <code>(*)</code> → (4) Bấm <strong>Casio 880 Matrix 4×4</strong> tính <code>x₁, x₂, …</code> và <code>MatAns − x_cũ</code>, ghi đủ từng thành phần vào bảng → (5) Nếu hỏi <code>n</code>, thế <code>‖x₁ − x₀‖</code> vào tiên nghiệm và làm tròn <strong>LÊN</strong>!</p>`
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
