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

// ---------- SVG CHƯƠNG 4: NỘI SUY & ĐẠO HÀM SỐ (8 sơ đồ quy trình trực quan) ----------
const SVG_INTERP_DECISION = `
<div class="svg-box">
<svg viewBox="0 0 680 236" width="680" height="236" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Sơ đồ quyết định chọn đúng công thức nội suy hoặc đạo hàm số trong 10 giây khi đọc đề thi">
  <defs><marker id="inArr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#1d4ed8"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Bản đồ 10 giây: Đọc đề bài Chương 4 → Chọn đúng công thức ngay không bị rối!</text>

  <!-- Root -->
  <rect x="210" y="34" width="260" height="34" rx="8" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="1.5"/>
  <text x="340" y="55" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">Nhìn khoảng cách các mốc x₀, x₁, …, xₙ</text>

  <!-- Branch arrows from root -->
  <path d="M 270 68 L 270 84 L 122 84 L 122 98" fill="none" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#inArr1)"/>
  <path d="M 340 68 L 340 98" fill="none" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#inArr1)"/>
  <path d="M 410 68 L 410 84 L 558 84 L 558 98" fill="none" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#inArr1)"/>

  <!-- Col 1: Non-uniform -->
  <rect x="18" y="102" width="206" height="122" rx="9" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="121" y="121" font-size="10.8" font-weight="800" fill="#b45309" text-anchor="middle">1. Mốc KHÔNG cách đều</text>
  <text x="121" y="136" font-size="9.2" fill="#64748b" text-anchor="middle">(VD: 1.5, 1.8, 2.2, 2.4, 2.7)</text>
  <rect x="28" y="146" width="186" height="30" rx="6" fill="#fff" stroke="#fde68a"/>
  <text x="121" y="160" font-size="9.6" font-weight="800" fill="#0f172a" text-anchor="middle">Ít mốc (3–4) → Lagrange</text>
  <text x="121" y="172" font-size="8.6" fill="#475569" text-anchor="middle">Dựng công tắc l₀, l₁, l₂ (dễ tính)</text>
  <rect x="28" y="182" width="186" height="32" rx="6" fill="#fef3c7" stroke="#f59e0b"/>
  <text x="121" y="196" font-size="9.6" font-weight="800" fill="#b45309" text-anchor="middle">Nhiều mốc → Newton TSP</text>
  <text x="121" y="209" font-size="8.6" fill="#78350f" text-anchor="middle">Lập Bảng tỷ sai phân + Bảng tích S</text>

  <!-- Col 2: Uniform -->
  <rect x="237" y="102" width="206" height="122" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
  <text x="340" y="121" font-size="10.8" font-weight="800" fill="#1e3a8a" text-anchor="middle">2. Mốc CÁCH ĐỀU (h đều)</text>
  <text x="340" y="136" font-size="9.2" fill="#64748b" text-anchor="middle">(Chiếm ~85% đề thi CK!)</text>
  <rect x="247" y="146" width="186" height="30" rx="6" fill="#dbeafe" stroke="#60a5fa"/>
  <text x="340" y="160" font-size="9.6" font-weight="800" fill="#1e3a8a" text-anchor="middle">Gần đầu x₀ → Newton TIẾN</text>
  <text x="340" y="172" font-size="8.6" fill="#1e40af" text-anchor="middle">t = (x−x₀)/h • lấy đường chéo SP</text>
  <rect x="247" y="182" width="186" height="32" rx="6" fill="#d1fae5" stroke="#34d399"/>
  <text x="340" y="196" font-size="9.6" font-weight="800" fill="#065f46" text-anchor="middle">Gần cuối xₙ → Newton LÙI</text>
  <text x="340" y="209" font-size="8.6" fill="#065f46" text-anchor="middle">t = (x−xₙ)/h &lt; 0 • lấy hàng cuối SP</text>

  <!-- Col 3: Derivative -->
  <rect x="456" y="102" width="206" height="122" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
  <text x="559" y="121" font-size="10.8" font-weight="800" fill="#065f46" text-anchor="middle">3. Đề hỏi đạo hàm y′(x*)</text>
  <text x="559" y="136" font-size="9.2" fill="#64748b" text-anchor="middle">(Xem x* có trùng mốc hay không!)</text>
  <rect x="466" y="146" width="186" height="30" rx="6" fill="#fff" stroke="#a7f3d0"/>
  <text x="559" y="160" font-size="9.6" font-weight="800" fill="#065f46" text-anchor="middle">x* LÀ MỐC → 3 điểm / Trung tâm</text>
  <text x="559" y="172" font-size="8.6" fill="#475569" text-anchor="middle">Đầu: (−3,4,−1) • Giữa: (−1,0,1) ÷ 2h</text>
  <rect x="466" y="182" width="186" height="32" rx="6" fill="#d1fae5" stroke="#047857"/>
  <text x="559" y="196" font-size="9.6" font-weight="800" fill="#065f46" text-anchor="middle">x* GIỮA MỐC → Từ Newton</text>
  <text x="559" y="209" font-size="8.6" fill="#065f46" text-anchor="middle">Đạo hàm P(t) rồi NHỚ CHIA CHO h!</text>
</svg>
</div>`;

const SVG_LAGRANGE_BASIS = `
<div class="svg-box">
<svg viewBox="0 0 680 228" width="680" height="228" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Đồ thị 3 đa thức cơ bản Lagrange l₀(x), l₁(x), l₂(x) hoạt động như 3 công tắc bật 1 tại đúng mốc của nó và tắt 0 tại mọi mốc khác">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Ý tưởng thiên tài của Lagrange: Dựng các "công tắc" lᵢ(x) bật = 1 tại xᵢ và tắt = 0 tại xⱼ khác</text>

  <!-- Left panel: Plotted curves on [2, 4] for nodes 2, 2.75, 4 -->
  <rect x="18" y="34" width="314" height="182" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <!-- y=1 dashed ref -->
  <line x1="36" y1="56" x2="314" y2="56" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <text x="32" y="60" font-size="9.5" font-weight="700" fill="#475569" text-anchor="end">1</text>
  <!-- y=0 axis -->
  <line x1="36" y1="148" x2="314" y2="148" stroke="#64748b" stroke-width="1.4"/>
  <text x="32" y="152" font-size="9.5" font-weight="700" fill="#475569" text-anchor="end">0</text>
  <!-- vertical node guides -->
  <line x1="42" y1="50" x2="42" y2="180" stroke="#e2e8f0" stroke-dasharray="3 3"/>
  <line x1="139.5" y1="50" x2="139.5" y2="180" stroke="#e2e8f0" stroke-dasharray="3 3"/>
  <line x1="302" y1="50" x2="302" y2="180" stroke="#e2e8f0" stroke-dasharray="3 3"/>

  <!-- Exact computed polylines for l0, l1, l2 -->
  <polyline points="42,56 55,72.3 68,87.3 81,101.1 94,113.7 107,125 120,135.1 133,144 146,151.7 159,158.1 172,163.3 185,167.3 198,170.1 211,171.6 224,171.9 237,171 250,168.9 263,165.5 276,160.9 289,155.1 302,148" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <polyline points="42,148 55,129.4 68,112.7 81,98 94,85.2 107,74.4 120,65.6 133,58.7 146,53.8 159,50.8 172,49.9 185,50.8 198,53.8 211,58.7 224,65.6 237,74.4 250,85.2 263,98 276,112.7 289,129.4 302,148" fill="none" stroke="#047857" stroke-width="2.2"/>
  <polyline points="42,148 55,150.4 68,152 81,153 94,153.2 107,152.6 120,151.3 133,149.3 146,146.5 159,143 172,138.8 185,133.8 198,128.1 211,121.7 224,114.5 237,106.6 250,98 263,88.6 276,78.4 289,67.6 302,56" fill="none" stroke="#d97706" stroke-width="2.2"/>

  <!-- Highlight 1 and 0 dots -->
  <circle cx="42" cy="56" r="4.5" fill="#1d4ed8"/>
  <circle cx="139.5" cy="56" r="4.5" fill="#047857"/>
  <circle cx="302" cy="56" r="4.5" fill="#d97706"/>
  <circle cx="42" cy="148" r="3" fill="#475569"/>
  <circle cx="139.5" cy="148" r="3" fill="#475569"/>
  <circle cx="302" cy="148" r="3" fill="#475569"/>

  <!-- Curve labels -->
  <text x="64" y="72" font-size="10.2" font-weight="800" fill="#1d4ed8">l₀(x)</text>
  <text x="172" y="45" font-size="10.2" font-weight="800" fill="#047857" text-anchor="middle">l₁(x)</text>
  <text x="278" y="72" font-size="10.2" font-weight="800" fill="#b45309" text-anchor="end">l₂(x)</text>

  <!-- Node X labels -->
  <g font-family="'Roboto Mono',monospace" font-size="9.6" font-weight="700" text-anchor="middle" fill="#334155">
    <text x="48" y="196">x₀=2</text>
    <text x="140" y="196">x₁=2.75</text>
    <text x="298" y="196">x₂=4</text>
  </g>
  <text x="175" y="210" font-size="9.1" fill="#64748b" text-anchor="middle">Tại x=x₀: L(x₀)=y₀·1+y₁·0+y₂·0 = y₀ ✓</text>

  <!-- Right panel: How to write l_i(x) in 3 seconds -->
  <rect x="348" y="34" width="314" height="182" rx="9" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1.5"/>
  <text x="505" y="54" font-size="11.2" font-weight="800" fill="#1e3a8a" text-anchor="middle">Cách viết lᵢ(x) KHÔNG CẦN HỌC THUỘC</text>

  <rect x="362" y="64" width="286" height="44" rx="7" fill="#fff" stroke="#93c5fd"/>
  <text x="505" y="81" font-size="9.8" font-weight="800" fill="#1d4ed8" text-anchor="middle">• TỬ SỐ: Nhân tất cả (x − xⱼ) TRỪ (x − xᵢ)!</text>
  <text x="505" y="98" font-size="9.8" font-weight="800" fill="#047857" text-anchor="middle">• MẪU SỐ: Copy y hệt tử, thay chữ x → xᵢ!</text>

  <text x="505" y="126" font-size="10.2" font-weight="800" fill="#334155" text-anchor="middle">Áp dụng cho CK 2021.2 C1 (x = 2, 2.75, 4):</text>
  <g font-family="'Roboto Mono',monospace" font-size="9.5" fill="#0f172a">
    <text x="364" y="146"><tspan fill="#1d4ed8" font-weight="800">l₀(x)</tspan> = (x−2.75)(x−4) / [(2−2.75)(2−4)]</text>
    <text x="364" y="166"><tspan fill="#047857" font-weight="800">l₁(x)</tspan> = (x−2)(x−4) / [(2.75−2)(2.75−4)]</text>
    <text x="364" y="186"><tspan fill="#b45309" font-weight="800">l₂(x)</tspan> = (x−2)(x−2.75) / [(4−2)(4−2.75)]</text>
  </g>
  <text x="505" y="206" font-size="9.6" font-weight="800" fill="#1e3a8a" text-anchor="middle">⇒ L(x) = y₀·l₀(x) + y₁·l₁(x) + y₂·l₂(x)</text>
</svg>
</div>`;

const SVG_DIFF_TRIANGLE = `
<div class="svg-box">
<svg viewBox="0 0 680 226" width="680" height="226" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Bảng sai phân hạ tam giác có mũi tên phép trừ rõ ràng và chỉ rõ đường chéo Newton tiến cùng hàng cuối Newton lùi">
  <defs><marker id="inArr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#b45309"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Cách lập Bảng sai phân: Mỗi ô = (ô ngay trái) − (ô chéo trên-trái) • Tiến = CHÉO • Lùi = HÀNG CUỐI</text>

  <!-- Headers -->
  <g font-family="'Roboto Mono',monospace" font-size="11" font-weight="800" text-anchor="middle" fill="#334155">
    <rect x="26" y="34" width="54" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="53" y="50">xₖ</text>
    <rect x="86" y="34" width="76" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="124" y="50">yₖ</text>
    <rect x="172" y="34" width="78" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="211" y="50">SP1 (Δ)</text>
    <rect x="260" y="34" width="78" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="299" y="50">SP2 (Δ²)</text>
    <rect x="348" y="34" width="78" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="387" y="50">SP3 (Δ³)</text>
  </g>

  <!-- Rows (CK 2024.1 D1 C3: [0,1,2,3], [0.1,0.9,2.1,3.2]) -->
  <g font-family="'Roboto Mono',monospace" font-size="11" text-anchor="middle">
    <!-- Row 0 -->
    <rect x="26" y="64" width="54" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="53" y="82" font-weight="700">0</text>
    <rect x="86" y="64" width="76" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="124" y="82" font-weight="800" fill="#1e3a8a">0.1</text>

    <!-- Row 1 -->
    <rect x="26" y="98" width="54" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="53" y="116" font-weight="700">1</text>
    <rect x="86" y="98" width="76" height="28" rx="4" fill="#ffffff" stroke="#dce5f0"/><text x="124" y="116">0.9</text>
    <rect x="172" y="98" width="78" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="211" y="116" font-weight="800" fill="#1e3a8a">0.8</text>

    <!-- Row 2 -->
    <rect x="26" y="132" width="54" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="53" y="150" font-weight="700">2</text>
    <rect x="86" y="132" width="76" height="28" rx="4" fill="#ffffff" stroke="#dce5f0"/><text x="124" y="150">2.1</text>
    <rect x="172" y="132" width="78" height="28" rx="4" fill="#ffffff" stroke="#dce5f0"/><text x="211" y="150">1.2</text>
    <rect x="260" y="132" width="78" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="299" y="150" font-weight="800" fill="#1e3a8a">0.4</text>

    <!-- Row 3 -->
    <rect x="26" y="166" width="54" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="53" y="184" font-weight="700">3</text>
    <rect x="86" y="166" width="76" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="2"/><text x="124" y="184" font-weight="800" fill="#065f46">3.2</text>
    <rect x="172" y="166" width="78" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="2"/><text x="211" y="184" font-weight="800" fill="#065f46">1.1</text>
    <rect x="260" y="166" width="78" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="2"/><text x="299" y="184" font-weight="800" fill="#065f46">−0.1</text>
    <rect x="348" y="166" width="78" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/><text x="387" y="184" font-weight="800" fill="#b45309">−0.5</text>
  </g>

  <!-- Subtraction visual arrows showing 1.2 - 0.8 = 0.4 -->
  <line x1="250" y1="115" x2="258" y2="136" stroke="#b45309" stroke-width="1.6" marker-end="url(#inArr2)"/>
  <line x1="250" y1="146" x2="258" y2="146" stroke="#b45309" stroke-width="1.6" marker-end="url(#inArr2)"/>

  <!-- Right legend cards -->
  <rect x="446" y="38" width="216" height="72" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
  <text x="554" y="57" font-size="11" font-weight="800" fill="#1e3a8a" text-anchor="middle">Newton TIẾN (từ x₀ = 0)</text>
  <text x="554" y="75" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">Δᵏy₀: 0.1, 0.8, 0.4, −0.5</text>
  <text x="554" y="94" font-size="9.3" fill="#475569" text-anchor="middle">Lấy ĐƯỜNG CHÉO (ô xanh + vàng)</text>

  <rect x="446" y="122" width="216" height="72" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
  <text x="554" y="141" font-size="11" font-weight="800" fill="#065f46" text-anchor="middle">Newton LÙI (từ x₃ = 3)</text>
  <text x="554" y="159" font-size="10.2" font-family="'Roboto Mono',monospace" fill="#0f172a" text-anchor="middle">∇ᵏy₃: 3.2, 1.1, −0.1, −0.5</text>
  <text x="554" y="178" font-size="9.3" fill="#475569" text-anchor="middle">Lấy HÀNG CUỐI (ô lục + vàng)</text>

  <text x="340" y="216" font-size="9.9" fill="#475569" text-anchor="middle">Kiểm tra mũi tên cam: 0.4 = 1.2 − 0.8 (ô dưới trừ ô trên!). Tương tự: −0.1 = 1.1 − 1.2;  −0.5 = (−0.1) − 0.4.</text>
</svg>
</div>`;

const SVG_HORNER_TABLE = `
<div class="svg-box">
<svg viewBox="0 0 680 198" width="680" height="198" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Quy tắc tính Bảng tích S chuẩn FaMI Rebel Club">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Bước A — Quy tắc điền từng ô Bảng tích S (Horner) khi nhân thêm (t − aₙ)</text>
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
  <text x="200" y="178" font-size="10.1" fill="#475569" text-anchor="middle">VD nhân (t − 1) vào [1, 0]: ô t² = 1 − 1·0 = 1; ô t¹ = 0 − 1·1 = −1; ô 1 = 0 ⇒ t² − t!</text>
</svg>
</div>`;

const SVG_DTS_DOT_PRODUCT = `
<div class="svg-box">
<svg viewBox="0 0 680 232" width="680" height="232" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Minh họa trực quan phép nhân véc-tơ hệ số D với từng cột của Bảng tích S để thu được đa thức chính tắc P(t)">
  <defs><marker id="inArr3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#047857"/></marker></defs>
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Bước B — Hiểu ngay phép nhân Dᵀ · S: Nhân cột D với TỪNG CỘT của S rồi cộng dọc!</text>

  <!-- Left: Vector D -->
  <text x="96" y="42" font-size="10.5" font-weight="800" fill="#b45309" text-anchor="middle">Cột D = Δᵏy₀ / k!</text>
  <g transform="translate(24,50)" font-family="'Roboto Mono',monospace" font-size="10.2" text-anchor="middle">
    <rect x="0" y="0" width="144" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="72" y="16" font-weight="700" fill="#92400e">0.1 / 0! = 0.1</text>
    <rect x="0" y="28" width="144" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="72" y="44" font-weight="700" fill="#92400e">0.8 / 1! = 0.8</text>
    <rect x="0" y="56" width="144" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="72" y="72" font-weight="700" fill="#92400e">0.4 / 2! = 0.2</text>
    <rect x="0" y="84" width="144" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="72" y="100" font-weight="700" fill="#92400e">−0.5/3! = −0.0833</text>
  </g>

  <text x="184" y="108" font-size="18" font-weight="800" fill="#1d4ed8" text-anchor="middle">×</text>

  <!-- Center: S Matrix (4 cols: t^3, t^2, t, 1) -->
  <g transform="translate(202,32)" font-family="'Roboto Mono',monospace" font-size="10.5" text-anchor="middle">
    <text x="48" y="10" font-weight="800" fill="#1e3a8a">cột t³</text>
    <text x="148" y="10" font-weight="800" fill="#1e3a8a">cột t²</text>
    <text x="248" y="10" font-weight="800" fill="#1e3a8a">cột t¹</text>
    <text x="348" y="10" font-weight="800" fill="#1e3a8a">cột 1</text>

    <!-- Row 0 (1) -->
    <rect x="4" y="18" width="88" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><text x="48" y="34" fill="#94a3b8">0</text>
    <rect x="104" y="18" width="88" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><text x="148" y="34" fill="#94a3b8">0</text>
    <rect x="204" y="18" width="88" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><text x="248" y="34" fill="#94a3b8">0</text>
    <rect x="304" y="18" width="88" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><text x="348" y="34" font-weight="800" fill="#1e3a8a">1</text>

    <!-- Row 1 (t) -->
    <rect x="4" y="46" width="88" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><text x="48" y="62" fill="#94a3b8">0</text>
    <rect x="104" y="46" width="88" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><text x="148" y="62" fill="#94a3b8">0</text>
    <rect x="204" y="46" width="88" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><text x="248" y="62" font-weight="800" fill="#1e3a8a">1</text>
    <rect x="304" y="46" width="88" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><text x="348" y="62" fill="#94a3b8">0</text>

    <!-- Row 2 (t^2 - t) -->
    <rect x="4" y="74" width="88" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><text x="48" y="90" fill="#94a3b8">0</text>
    <rect x="104" y="74" width="88" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><text x="148" y="90" font-weight="800" fill="#1e3a8a">1</text>
    <rect x="204" y="74" width="88" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><text x="248" y="90" font-weight="800" fill="#1e3a8a">−1</text>
    <rect x="304" y="74" width="88" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><text x="348" y="90" fill="#94a3b8">0</text>

    <!-- Row 3 (t^3 - 3t^2 + 2t) -->
    <rect x="4" y="102" width="88" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><text x="48" y="118" font-weight="800" fill="#1e3a8a">1</text>
    <rect x="104" y="102" width="88" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><text x="148" y="118" font-weight="800" fill="#1e3a8a">−3</text>
    <rect x="204" y="102" width="88" height="24" rx="4" fill="#dbeafe" stroke="#1d4ed8"/><text x="248" y="118" font-weight="800" fill="#1e3a8a">2</text>
    <rect x="304" y="102" width="88" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1"/><text x="348" y="118" fill="#94a3b8">0</text>

    <!-- Down arrows -->
    <line x1="48" y1="128" x2="48" y2="146" stroke="#047857" stroke-width="1.8" marker-end="url(#inArr3)"/>
    <line x1="148" y1="128" x2="148" y2="146" stroke="#047857" stroke-width="1.8" marker-end="url(#inArr3)"/>
    <line x1="248" y1="128" x2="248" y2="146" stroke="#047857" stroke-width="1.8" marker-end="url(#inArr3)"/>
    <line x1="348" y1="128" x2="348" y2="146" stroke="#047857" stroke-width="1.8" marker-end="url(#inArr3)"/>

    <!-- Final coefficients -->
    <rect x="4" y="150" width="88" height="36" rx="6" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/>
    <text x="48" y="165" font-size="9.5" font-weight="800" fill="#065f46">−0.0833·t³</text>
    <text x="48" y="179" font-size="8.2" fill="#065f46">(−0.0833·1)</text>

    <rect x="104" y="150" width="88" height="36" rx="6" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/>
    <text x="148" y="165" font-size="9.5" font-weight="800" fill="#065f46">+ 0.45·t²</text>
    <text x="148" y="179" font-size="8.2" fill="#065f46">(0.2 + 0.25)</text>

    <rect x="204" y="150" width="88" height="36" rx="6" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/>
    <text x="248" y="165" font-size="9.5" font-weight="800" fill="#065f46">+ 0.4333·t</text>
    <text x="248" y="179" font-size="8.2" fill="#065f46">(0.8−0.2−0.167)</text>

    <rect x="304" y="150" width="88" height="36" rx="6" fill="#d1fae5" stroke="#047857" stroke-width="1.6"/>
    <text x="348" y="165" font-size="9.5" font-weight="800" fill="#065f46">+ 0.1</text>
    <text x="348" y="179" font-size="8.2" fill="#065f46">(0.1·1)</text>
  </g>

  <text x="96" y="198" font-size="9.2" fill="#475569" text-anchor="middle">Từng hàng D nhân</text>
  <text x="96" y="211" font-size="9.2" fill="#475569" text-anchor="middle">hàng tương ứng của S</text>
</svg>
</div>`;

const SVG_TSP_TABLE = `
<div class="svg-box">
<svg viewBox="0 0 680 232" width="680" height="232" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Bảng tỷ sai phân (TSP) cho mốc không cách đều của CK 2020.1 chỉ rõ mẫu số x_{i+k} - x_i theo độ dài nhịp">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Bảng Tỷ sai phân (TSP — mốc KHÔNG cách đều): Bí quyết nhìn đúng mẫu số xᵢ₊ₖ − xᵢ!</text>

  <!-- Span brackets on left showing denominator jump! -->
  <g font-family="'Roboto Mono',monospace" font-size="9.2" font-weight="800">
    <!-- TSP3 bracket: x0 (y=78) to x3 (y=180) -->
    <path d="M 38 78 L 24 78 L 24 180 L 38 180" fill="none" stroke="#b45309" stroke-width="1.8"/>
    <text x="18" y="132" fill="#b45309" text-anchor="middle" transform="rotate(-90 18 132)">x₃−x₀ = 0.9</text>
    <!-- TSP2 bracket: x0 (y=78) to x2 (y=146) -->
    <path d="M 62 78 L 50 78 L 50 146 L 62 146" fill="none" stroke="#047857" stroke-width="1.8"/>
    <text x="45" y="114" fill="#047857" text-anchor="middle" transform="rotate(-90 45 114)">0.7</text>
  </g>

  <!-- Table headers -->
  <g font-family="'Roboto Mono',monospace" font-size="10.5" font-weight="800" text-anchor="middle" fill="#334155">
    <rect x="68" y="34" width="54" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="95" y="50">xᵢ</text>
    <rect x="128" y="34" width="68" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="162" y="50">yᵢ</text>
    <rect x="202" y="34" width="84" height="24" rx="4" fill="#eff4fa" stroke="#c4d1e2"/><text x="244" y="50">TSP1 (nhảy 1)</text>
    <rect x="292" y="34" width="94" height="24" rx="4" fill="#ecfdf5" stroke="#6ee7b7"/><text x="339" y="50" fill="#065f46">TSP2 (nhảy 2)</text>
    <rect x="392" y="34" width="94" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="439" y="50" fill="#b45309">TSP3 (nhảy 3)</text>
  </g>

  <!-- Rows: CK 2020.1 D1 C2 first 4 nodes -->
  <g font-family="'Roboto Mono',monospace" font-size="10.5" text-anchor="middle">
    <!-- Row 0 -->
    <rect x="68" y="64" width="54" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="95" y="82" font-weight="700">1.5</text>
    <rect x="128" y="64" width="68" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="162" y="82" font-weight="800" fill="#1e3a8a">15.93</text>

    <!-- Row 1 -->
    <rect x="68" y="98" width="54" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="95" y="116" font-weight="700">1.8</text>
    <rect x="128" y="98" width="68" height="28" rx="4" fill="#fff" stroke="#dce5f0"/><text x="162" y="116">16.17</text>
    <rect x="202" y="98" width="84" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><text x="244" y="116" font-weight="800" fill="#1e3a8a">0.8000</text>

    <!-- Row 2 -->
    <rect x="68" y="132" width="54" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="95" y="150" font-weight="700">2.2</text>
    <rect x="128" y="132" width="68" height="28" rx="4" fill="#fff" stroke="#dce5f0"/><text x="162" y="150">16.53</text>
    <rect x="202" y="132" width="84" height="28" rx="4" fill="#fff" stroke="#dce5f0"/><text x="244" y="150">0.9000</text>
    <rect x="292" y="132" width="94" height="28" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="2"/><text x="339" y="150" font-weight="800" fill="#065f46">0.1429</text>

    <!-- Row 3 -->
    <rect x="68" y="166" width="54" height="28" rx="4" fill="#f8fafc" stroke="#dce5f0"/><text x="95" y="184" font-weight="700">2.4</text>
    <rect x="128" y="166" width="68" height="28" rx="4" fill="#fff" stroke="#dce5f0"/><text x="162" y="184">17.05</text>
    <rect x="202" y="166" width="84" height="28" rx="4" fill="#fff" stroke="#dce5f0"/><text x="244" y="184">2.6000</text>
    <rect x="292" y="166" width="94" height="28" rx="4" fill="#fff" stroke="#dce5f0"/><text x="339" y="184">2.8333</text>
    <rect x="392" y="166" width="94" height="28" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><text x="439" y="184" font-weight="800" fill="#b45309">2.9894</text>
  </g>

  <!-- Right side: concrete formulas for each diagonal cell -->
  <rect x="500" y="34" width="166" height="160" rx="9" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="583" y="54" font-size="10.4" font-weight="800" fill="#1e3a8a" text-anchor="middle">Cách tính đường chéo</text>
  <text x="510" y="75" font-size="9.2" font-weight="800" fill="#1d4ed8">TSP1 (hàng 1):</text>
  <text x="510" y="90" font-size="8.9" font-family="'Roboto Mono',monospace" fill="#334155">(16.17−15.93)/(1.8−1.5)</text>
  <text x="510" y="112" font-size="9.2" font-weight="800" fill="#047857">TSP2 (nhảy 2 mốc!):</text>
  <text x="510" y="127" font-size="8.9" font-family="'Roboto Mono',monospace" fill="#065f46">(0.9−0.8)/(2.2−1.5)=0.1429</text>
  <text x="510" y="149" font-size="9.2" font-weight="800" fill="#b45309">TSP3 (nhảy 3 mốc!):</text>
  <text x="510" y="164" font-size="8.9" font-family="'Roboto Mono',monospace" fill="#92400e">(2.833−0.143)/(2.4−1.5)</text>
  <text x="510" y="180" font-size="8.9" font-family="'Roboto Mono',monospace" font-weight="800" fill="#b45309">= 2.9894 (KHÔNG chia 3!)</text>

  <text x="340" y="218" font-size="9.8" fill="#475569" text-anchor="middle">Lưu ý sống còn: Khác với cách đều, hệ số TSP ĐÃ CHỨA chia khoảng cách rồi ⇒ KHÔNG chia thêm cho k! khi viết đa thức!</text>
</svg>
</div>`;

const SVG_INTERP_ERROR_OMEGA = `
<div class="svg-box">
<svg viewBox="0 0 680 212" width="680" height="212" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Đồ thị hàm |ω₄(x)| = |x(x-1)(x-2)(x-3)| cho thấy sai số nội suy nhỏ nhất ở giữa bảng và bùng nổ khi ngoại suy ngoài bảng">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Nhìn đồ thị |ω₄(x)| = |x(x−1)(x−2)(x−3)| hiểu ngay: Vì sao GIỮA BẢNG chính xác nhất?</text>

  <!-- Shaded zones -->
  <!-- Left extrapolation red zone -->
  <rect x="56" y="38" width="47.3" height="124" fill="#fee2e2" fill-opacity="0.55"/>
  <!-- Outer interpolation amber zones -->
  <rect x="103.3" y="38" width="157.8" height="124" fill="#fef3c7" fill-opacity="0.32"/>
  <rect x="418.9" y="38" width="157.8" height="124" fill="#fef3c7" fill-opacity="0.32"/>
  <!-- Center interpolation emerald zone -->
  <rect x="261.1" y="38" width="157.8" height="124" fill="#d1fae5" fill-opacity="0.45"/>
  <!-- Right extrapolation red zone -->
  <rect x="576.7" y="38" width="47.3" height="124" fill="#fee2e2" fill-opacity="0.55"/>

  <!-- Horizontal guides -->
  <line x1="56" y1="104" x2="624" y2="104" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <line x1="56" y1="129.4" x2="624" y2="129.4" stroke="#6ee7b7" stroke-dasharray="4 3"/>
  <line x1="56" y1="162" x2="628" y2="162" stroke="#64748b" stroke-width="1.5"/>

  <!-- Exact |omega4(x)| polyline -->
  <polyline points="56,46 63.9,46 71.8,64 79.7,94.2 87.6,120.5 95.4,143 103.3,162 111.2,146.2 119.1,133.2 127,123 134.9,115.2 142.8,109.7 150.7,106.1 158.6,104.3 166.4,104.1 174.3,105.3 182.2,107.6 190.1,111 198,115.2 205.9,120.1 213.8,125.6 221.7,131.4 229.6,137.5 237.4,143.7 245.3,149.9 253.2,156.1 261.1,162 269,156.4 276.9,151.1 284.8,146.3 292.7,142 300.6,138.2 308.4,135.1 316.3,132.6 324.2,130.8 332.1,129.7 340,129.4 347.9,129.7 355.8,130.8 363.7,132.6 371.6,135.1 379.4,138.2 387.3,142 395.2,146.3 403.1,151.1 411,156.4 418.9,162 426.8,156.1 434.7,149.9 442.6,143.7 450.4,137.5 458.3,131.4 466.2,125.6 474.1,120.1 482,115.2 489.9,111 497.8,107.6 505.7,105.3 513.6,104.1 521.4,104.3 529.3,106.1 537.2,109.7 545.1,115.2 553,123 560.9,133.2 568.8,146.2 576.7,162 584.6,143 592.4,120.5 600.3,94.2 608.2,64 616.1,46 624,46" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>

  <!-- Zero dots at nodes -->
  <g fill="#0f172a">
    <circle cx="103.3" cy="162" r="4"/><circle cx="261.1" cy="162" r="4"/>
    <circle cx="418.9" cy="162" r="4"/><circle cx="576.7" cy="162" r="4"/>
  </g>
  <circle cx="340" cy="129.4" r="4.5" fill="#047857"/>

  <!-- Labels -->
  <text x="50" y="108" font-size="9.2" font-family="'Roboto Mono',monospace" fill="#b45309" text-anchor="end">1.00</text>
  <text x="50" y="133" font-size="9.2" font-family="'Roboto Mono',monospace" fill="#047857" text-anchor="end">0.56</text>
  <text x="50" y="165" font-size="9.2" font-family="'Roboto Mono',monospace" fill="#475569" text-anchor="end">0</text>

  <text x="340" y="64" font-size="10.4" font-weight="800" fill="#065f46" text-anchor="middle">Vùng GIỮA [1; 2]</text>
  <text x="340" y="80" font-size="9.4" fill="#065f46" text-anchor="middle">max |ω₄| = 0.5625 (NHỎ NHẤT!)</text>
  <text x="182" y="80" font-size="9.4" font-weight="700" fill="#b45309" text-anchor="middle">Cận biên: max = 1.0</text>
  <text x="498" y="80" font-size="9.4" font-weight="700" fill="#b45309" text-anchor="middle">Cận biên: max = 1.0</text>
  <text x="72" y="138" font-size="8.6" font-weight="800" fill="#b91c1c" text-anchor="middle">Ngoại</text>
  <text x="72" y="150" font-size="8.6" font-weight="800" fill="#b91c1c" text-anchor="middle">suy!</text>
  <text x="608" y="138" font-size="8.6" font-weight="800" fill="#b91c1c" text-anchor="middle">Ngoại</text>
  <text x="608" y="150" font-size="8.6" font-weight="800" fill="#b91c1c" text-anchor="middle">suy!</text>

  <g font-family="'Roboto Mono',monospace" font-size="10" font-weight="700" fill="#334155" text-anchor="middle">
    <text x="103.3" y="178">x₀=0</text>
    <text x="261.1" y="178">x₁=1</text>
    <text x="340" y="178" fill="#047857">1.5</text>
    <text x="418.9" y="178">x₂=2</text>
    <text x="576.7" y="178">x₃=3</text>
  </g>
  <text x="340" y="201" font-size="9.8" fill="#475569" text-anchor="middle">|R₃(x)| ≤ (M₄/4!)·|ω₄(x)|: Tại các mốc sai số = 0; ở giữa [1;2] sai số bé nhất; ra ngoài [0;3] sai số phóng vọt!</text>
</svg>
</div>`;

const SVG_NUM_DIFF = `
<div class="svg-box">
<svg viewBox="0 0 680 218" width="680" height="218" font-family="Inter, 'Segoe UI', system-ui, sans-serif" role="img" aria-label="Bản đồ 5 mốc lưới chọn đúng công thức đạo hàm bậc O(h^2): cận trái cho x0, trung tâm cho các điểm trong và cận phải cho x4">
  <text x="340" y="20" font-size="12.5" font-weight="800" fill="#1e3a8a" text-anchor="middle">Bản đồ 5 mốc lưới (CK 2023.2 C5): Nút nào dùng công thức đạo hàm O(h²) nào? (Tất cả chia 2h!)</text>

  <!-- 5-node grid line at top -->
  <line x1="74" y1="54" x2="606" y2="54" stroke="#94a3b8" stroke-width="2"/>
  <g font-family="'Roboto Mono',monospace" font-size="10" font-weight="800" text-anchor="middle">
    <circle cx="94" cy="54" r="11" fill="#1d4ed8"/><text x="94" y="58" fill="#fff">x₀</text>
    <text x="94" y="78" font-size="8.8" fill="#1d4ed8">Cận TRÁI</text>

    <circle cx="217" cy="54" r="11" fill="#047857"/><text x="217" y="58" fill="#fff">x₁</text>
    <circle cx="340" cy="54" r="11" fill="#047857"/><text x="340" y="58" fill="#fff">x₂</text>
    <circle cx="463" cy="54" r="11" fill="#047857"/><text x="463" y="58" fill="#fff">x₃</text>
    <text x="340" y="78" font-size="8.8" fill="#065f46">3 điểm trong → đều dùng TRUNG TÂM</text>

    <circle cx="586" cy="54" r="11" fill="#b45309"/><text x="586" y="58" fill="#fff">x₄</text>
    <text x="586" y="78" font-size="8.8" fill="#b45309">Cận PHẢI</text>
  </g>

  <!-- 3 cards below -->
  <g transform="translate(20,94)">
    <rect x="0" y="0" width="200" height="104" rx="9" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
    <text x="100" y="20" font-size="10.8" font-weight="800" fill="#1e3a8a" text-anchor="middle">3 điểm cận TRÁI (tại x₀)</text>
    <g font-family="'Roboto Mono',monospace" font-size="12" font-weight="800" text-anchor="middle">
      <circle cx="42" cy="48" r="14" fill="#1d4ed8"/><text x="42" y="52" fill="#fff">−3</text>
      <circle cx="100" cy="48" r="14" fill="#dbeafe" stroke="#1d4ed8"/><text x="100" y="52" fill="#1e3a8a">+4</text>
      <circle cx="158" cy="48" r="14" fill="#dbeafe" stroke="#1d4ed8"/><text x="158" y="52" fill="#1e3a8a">−1</text>
    </g>
    <text x="100" y="80" font-size="9.5" fill="#334155" text-anchor="middle" font-family="'Roboto Mono',monospace">(−3y₀+4y₁−y₂)/(2h)</text>
    <text x="100" y="95" font-size="8.8" fill="#64748b" text-anchor="middle">Dùng x₀, x₁, x₂ (tổng = 0)</text>
  </g>

  <g transform="translate(240,94)">
    <rect x="0" y="0" width="200" height="104" rx="9" fill="#ecfdf5" stroke="#047857" stroke-width="1.5"/>
    <text x="100" y="20" font-size="10.8" font-weight="800" fill="#065f46" text-anchor="middle">TRUNG TÂM (tại x₁, x₂, x₃)</text>
    <g font-family="'Roboto Mono',monospace" font-size="12" font-weight="800" text-anchor="middle">
      <circle cx="42" cy="48" r="14" fill="#d1fae5" stroke="#047857"/><text x="42" y="52" fill="#065f46">−1</text>
      <circle cx="100" cy="48" r="14" fill="#047857"/><text x="100" y="52" fill="#fff">0</text>
      <circle cx="158" cy="48" r="14" fill="#d1fae5" stroke="#047857"/><text x="158" y="52" fill="#065f46">+1</text>
    </g>
    <text x="100" y="80" font-size="9.5" fill="#334155" text-anchor="middle" font-family="'Roboto Mono',monospace">(yᵢ₊₁ − yᵢ₋₁)/(2h)</text>
    <text x="100" y="95" font-size="8.8" fill="#64748b" text-anchor="middle">Hai nút kề hai bên (tổng = 0)</text>
  </g>

  <g transform="translate(460,94)">
    <rect x="0" y="0" width="200" height="104" rx="9" fill="#fffbeb" stroke="#b45309" stroke-width="1.5"/>
    <text x="100" y="20" font-size="10.8" font-weight="800" fill="#b45309" text-anchor="middle">3 điểm cận PHẢI (tại x₄)</text>
    <g font-family="'Roboto Mono',monospace" font-size="12" font-weight="800" text-anchor="middle">
      <circle cx="42" cy="48" r="14" fill="#fef3c7" stroke="#b45309"/><text x="42" y="52" fill="#b45309">+1</text>
      <circle cx="100" cy="48" r="14" fill="#fef3c7" stroke="#b45309"/><text x="100" y="52" fill="#b45309">−4</text>
      <circle cx="158" cy="48" r="14" fill="#b45309"/><text x="158" y="52" fill="#fff">+3</text>
    </g>
    <text x="100" y="80" font-size="9.5" fill="#334155" text-anchor="middle" font-family="'Roboto Mono',monospace">(yₙ₋₂−4yₙ₋₁+3yₙ)/(2h)</text>
    <text x="100" y="95" font-size="8.8" fill="#64748b" text-anchor="middle">Dùng xₙ₋₂, xₙ₋₁, xₙ (tổng = 0)</text>
  </g>
</svg>
</div>`;

window.PPT_THEORY_DEEP['interp'] = {
  essence: `
    <p><strong>Nội suy là chuyên đề SỐ 1 — xuất hiện ở 12/12 đề thi cuối kỳ (chắc chắn 2–3 điểm!).</strong> Giả sử bạn có một bảng giá trị đo chính xác gồm <code>n + 1</code> điểm <code>(x₀, y₀), (x₁, y₁), …, (xₙ, yₙ)</code> nhưng <em>không biết công thức hàm <code>y = f(x)</code></em> (hoặc hàm quá phức tạp). Làm sao ước tính <code>f(x*)</code> hay đạo hàm <code>f'(x*)</code> tại một điểm <code>x*</code> bất kỳ?</p>
    <p><strong>Ý tưởng cốt lõi:</strong> Thay <code>f(x)</code> bằng một <strong>đa thức <code>Pₙ(x)</code> bậc ≤ n</strong> đi qua ĐÚNG tất cả <code>n + 1</code> điểm đó (<code>Pₙ(xᵢ) = yᵢ</code> với mọi <code>i</code>). Định lý tồn tại–duy nhất chứng minh: <em>luôn tồn tại DUY NHẤT 1 đa thức như vậy!</em></p>
    <p><strong>Điều quan trọng nhất giúp bạn hết rối:</strong> <em>Lagrange</em>, <em>Newton tiến</em>, <em>Newton lùi</em>, và <em>Newton mốc bất kỳ</em> đều cho ra <strong>CÙNG MỘT ĐA THỨC DUY NHẤT</strong> — chúng chỉ là 4 cách viết khác nhau để tính cho nhanh tùy vào cấu trúc bảng số liệu!</p>
    ${SVG_INTERP_DECISION}
  `,
  mechanics: `
    <h4>1. Đa thức nội suy Lagrange — Bản chất "công tắc" &amp; Ví dụ chạy tay (CK 2021.2 C1)</h4>
    <p>Làm sao dựng một đa thức đi qua 3 điểm <code>(x₀, y₀), (x₁, y₁), (x₂, y₂)</code> mà không cần giải hệ phương trình 3×3? Lagrange nghĩ ra mẹo cực thông minh: dựng 3 đa thức cơ bản ("công tắc") <code>l₀(x), l₁(x), l₂(x)</code> sao cho mỗi công tắc chỉ <strong>bật <code>= 1</code> tại đúng mốc của nó và tắt <code>= 0</code> tại tất cả các mốc còn lại</strong>!</p>
    ${SVG_LAGRANGE_BASIS}
    <p><strong>Ví dụ chạy tay đầy đủ (CK 2021.2 C1):</strong> Tìm đa thức Lagrange của <code>f(x) = 2/x</code> qua 3 mốc <code>x₀ = 2 (y₀ = 1)</code>, <code>x₁ = 2.75 (y₁ = 8/11 ≈ 0.7272727)</code>, <code>x₂ = 4 (y₂ = 0.5)</code>, rồi tính <code>f(2.5), f'(2.5)</code>:</p>
    <div class="step-calc">
      • <strong>Số hạng 0:</strong> <code>y₀·l₀(x) = 1 · (x − 2.75)(x − 4) / [(2 − 2.75)(2 − 4)] = (x² − 6.75x + 11) / 1.5 = 0.6666667x² − 4.5x + 7.3333333</code><br>
      • <strong>Số hạng 1:</strong> <code>y₁·l₁(x) = (8/11) · (x − 2)(x − 4) / [(0.75)(−1.25)] = −0.7757576(x² − 6x + 8) = −0.7757576x² + 4.6545455x − 6.2060606</code><br>
      • <strong>Số hạng 2:</strong> <code>y₂·l₂(x) = 0.5 · (x − 2)(x − 2.75) / [(2)(1.25)] = 0.2(x² − 4.75x + 5.5) = 0.2x² − 0.95x + 1.1</code><br>
      ⇒ <strong>Cộng 3 dòng theo từng bậc:</strong> <code>L(x) = <strong>0.0909091x² − 0.7954545x + 2.2272727</strong></code><br>
      ⇒ <code>L(2.5) = <strong>0.8068182</strong></code> (giá trị đúng <code>2/2.5 = 0.8</code>) &nbsp;|&nbsp; <code>L'(x) = 0.1818182x − 0.7954545 ⇒ L'(2.5) = <strong>−0.3409091</strong></code> (đúng <code>−0.32</code>).
    </div>
    <p><em>Nhược điểm của Lagrange:</em> Khi bảng có 5–7 mốc (như CK 2025.2 Đ1 C3), khai triển 7 tích bậc 6 cực kỳ tốn công và dễ sai; hơn nữa thêm 1 mốc mới là phải bỏ hết làm lại từ đầu! Đó là lý do đề thi dùng <strong>Newton</strong>.</p>

    <h4>2. Newton cách đều (Tiến &amp; Lùi) — Cách lập Bảng sai phân từ con số 0</h4>
    <p>Khi các mốc cách đều <code>xₖ = x₀ + k·h</code>, ta lập <strong>Bảng sai phân</strong> bằng một quy tắc duy nhất: <em>mỗi cột mới bằng <strong>ô ngay bên trái trừ ô chéo trên-trái</strong></em> (tức số dưới trừ số trên!). Nhờ đổi biến không thứ nguyên <code>t = (x − x₀)/h</code> (tiến) hoặc <code>t = (x − xₙ)/h</code> (lùi), mọi mẫu số đều rút gọn thành giai thừa <code>1!, 2!, 3!, …</code> cực đẹp!</p>
    ${SVG_DIFF_TRIANGLE}
    <ul>
      <li><strong>Công thức Newton TIẾN (chọn khi <code>x*</code> gần đầu bảng <code>x₀</code>, đặt <code>x = x₀ + h·t ⇒ t = (x − x₀)/h &gt; 0</code>):</strong>
        <div class="eq-line"><code>P(t) = y₀ + (Δy₀/1!)·t + (Δ²y₀/2!)·t(t − 1) + … + (Δⁿy₀/n!)·t(t − 1)…(t − n + 1)</code></div>
      </li>
      <li><strong>Công thức Newton LÙI (chọn khi <code>x*</code> gần cuối bảng <code>xₙ</code>, đặt <code>x = xₙ + h·t ⇒ t = (x − xₙ)/h &lt; 0</code>):</strong>
        <div class="eq-line"><code>P(t) = yₙ + (∇yₙ/1!)·t + (∇²yₙ/2!)·t(t + 1) + … + (∇ⁿyₙ/n!)·t(t + 1)…(t + n − 1)</code></div>
        <em>Mẹo nhớ dấu:</em> Tiến bắt đầu từ <code>x₀</code> đi về bên phải nên nhân các ngoặc <strong>trừ</strong> <code>t(t−1)(t−2)…</code>; Lùi bắt đầu từ <code>xₙ</code> đi ngược về bên trái nên nhân các ngoặc <strong>cộng</strong> <code>t(t+1)(t+2)…</code>!
      </li>
    </ul>

    <h4>3. Biến đổi về dạng chính tắc siêu nhanh bằng Bảng tích S (Horner chuẩn FaMI)</h4>
    <p>Nếu đề chỉ bảo tính <code>P(t*)</code>, bạn có thể thay thẳng <code>t*</code> vào dạng tích. Nhưng hầu hết đề HUST yêu cầu <strong>viết đa thức dạng chính tắc <code>aₙtⁿ + … + a₁t + a₀</code></strong> (hoặc tính cả đạo hàm <code>P'(t)</code>). Khai triển tay <code>t(t−1)(t−2)(t−3)(t−4)</code> rất dễ nhầm dấu — nên ta làm đúng <strong>2 bước gọn gàng</strong>:</p>
    ${SVG_HORNER_TABLE}
    ${SVG_DTS_DOT_PRODUCT}
    <p><strong>Ví dụ chạy tay đầy đủ (1) — Newton TIẾN (CK 2024.1 Đ1 C3):</strong> Từ bảng 4 mốc <code>x = 0, 1, 2, 3</code>; <code>y = 0.1, 0.9, 2.1, 3.2</code> (<code>h = 1 ⇒ t = x</code>) ở 2 hình trên:</p>
    <ol>
      <li>Đọc đường chéo chính Bảng sai phân: <code>0.1, 0.8, 0.4, −0.5</code> ⇒ chia <code>k!</code> được <code>D = (0.1, 0.8, 0.2, −0.0833333)ᵀ</code>.</li>
      <li>Lập Bảng tích <code>S</code> (4 dòng ứng với <code>1</code>, <code>t</code>, <code>t(t−1)</code>, <code>t(t−1)(t−2)</code>) rồi nhân từng cột với <code>D</code> (như Bước B ở trên):
        <div class="step-calc emerald">P(t) = <strong>−0.0833333t³ + 0.45t² + 0.4333333t + 0.1</strong> &nbsp;⇒&nbsp; P(1.5) = <strong>1.4812500</strong></div>
      </li>
      <li>Kiểm chứng 3 giây: thay <code>t = 1</code> → <code>−0.0833333 + 0.45 + 0.4333333 + 0.1 = 0.9000000 = y₁</code> ✓ (chắc chắn đúng 100%!).</li>
    </ol>

    <p><strong>Ví dụ chạy tay (2) — Newton LÙI &amp; Đạo hàm (CK 2023.1 Đ2 C2):</strong> Cho 6 mốc <code>x = 3, 3.3, 3.6, 3.9, 4.2, 4.5</code> (<code>h = 0.3</code>), yêu cầu viết Newton lùi từ <code>x₅ = 4.5</code> và tính <code>y(3.7), y'(3.7)</code>:</p>
    <div class="step-calc">
      • <strong>Đổi biến:</strong> <code>x = 4.5 + 0.3t ⇒ t = (3.7 − 4.5)/0.3 = <strong>−2.6666667</strong></code> (chú ý <strong><code>t &lt; 0</code></strong>!)<br>
      • <strong>Đọc hàng cuối Bảng sai phân:</strong> <code>2.7089, 1, −0.1662, −1.2173, −1.6443, −1.335</code> ⇒ chia <code>0!..5!</code> được <code>D = (2.7089, 1, −0.0831, −0.2028833, −0.0685125, −0.011125)ᵀ</code>.<br>
      • <strong>Bảng tích S Newton lùi</strong> dùng cột <code>aₙ = <strong>0, −1, −2, −3, −4</strong></code> (vì nhân <code>t(t+1)(t+2)(t+3)(t+4)</code>!) ⇒ <code>P(t) = −0.011125t⁵ − 0.1797625t⁴ − 1.0033333t³ − 2.0016375t² − 0.1669417t + 2.7089</code>.<br>
      • <strong>Thế <code>t = −2.6666667</code>:</strong> <code>y(3.7) ≈ P(t) = <strong>0.3563527</strong></code>; &nbsp; <code>P'(t) = −0.0735071</code> ⇒ <strong><code>y'(3.7) ≈ P'(t)/h = −0.0735071 / 0.3 = −0.2450237</code></strong>!
    </div>

    <h4>4. Newton mốc BẤT KỲ — Cách lập Bảng Tỷ sai phân (TSP) (CK 2020.1 Đ1 C2)</h4>
    <p>Khi bước nhảy giữa các mốc <code>xᵢ</code> <strong>không bằng nhau</strong> (ví dụ <code>1.5, 1.8, 2.2, 2.4</code> cách nhau <code>0.3, 0.4, 0.2</code>), ta không thể đặt <code>t = (x − x₀)/h</code>. Thay vào đó, ở mỗi bước trừ hai ô cạnh nhau ta <strong>chia ngay cho khoảng cách giữa mốc cuối và mốc đầu</strong> tạo ra nhóm đó:</p>
    <div class="eq-line"><code>f[xᵢ, …, xᵢ₊ₖ] = ( f[xᵢ₊₁, …, xᵢ₊ₖ] − f[xᵢ, …, xᵢ₊ₖ₋₁] ) / ( xᵢ₊ₖ − xᵢ )</code></div>
    ${SVG_TSP_TABLE}
    <p>Sau khi có đường chéo chính <code>D = (15.93, 0.8000, 0.142857, 2.989418)ᵀ</code>, viết thẳng đa thức (<strong>KHÔNG chia thêm <code>k!</code></strong> vì đã chia <code>(xᵢ₊ₖ − xᵢ)</code> ngay trong bảng rồi!):</p>
    <div class="step-calc emerald">
      P(x) = 15.93 + 0.8(x − 1.5) + 0.142857(x − 1.5)(x − 1.8) + 2.989418(x − 1.5)(x − 1.8)(x − 2.2)<br>
      ⇒ Bảng tích S với <code>aₙ = 1.5, 1.8, 2.2</code> cho chính tắc: <code>P(x) = 2.989418x³ − 16.298942x² + 30.103175x − 2.641429</code> &nbsp;|&nbsp; <code>P(1.95) = <strong>16.249196</strong></code>.
    </div>

    <h4>5. Đánh giá sai số nội suy &amp; Tại sao ngoại suy rất nguy hiểm?</h4>
    <p>Nếu hàm gốc <code>f(x)</code> có đạo hàm cấp <code>n + 1</code> bị chặn <code>|f⁽ⁿ⁺¹⁾(x)| ≤ Mₙ₊₁</code> trên đoạn chứa tất cả các mốc và điểm <code>x</code>, thì sai số khi thay <code>f(x)</code> bằng đa thức nội suy <code>Pₙ(x)</code> thỏa:</p>
    <div class="eq-line"><code>|Rₙ(x)| = |f(x) − Pₙ(x)| ≤ [ Mₙ₊₁ / (n + 1)! ] · |(x − x₀)(x − x₁)…(x − xₙ)| = [Mₙ₊₁/(n+1)!] · |ωₙ₊₁(x)|</code></div>
    ${SVG_INTERP_ERROR_OMEGA}
    <p><strong>Ví dụ đánh giá sai số (CK 2024.1 Đ1 C3b):</strong> Biết <code>|f⁽⁴⁾(x)| ≤ 1</code> trên <code>[0; 3]</code>, đánh giá sai số tại <code>x = 1.5</code> (với 4 mốc <code>0, 1, 2, 3</code> → <code>n = 3, n + 1 = 4</code>):</p>
    <div class="step-calc">
      <code>|ω₄(1.5)| = |(1.5 − 0)(1.5 − 1)(1.5 − 2)(1.5 − 3)| = 1.5 × 0.5 × 0.5 × 1.5 = <strong>0.5625</strong></code><br>
      ⇒ <code>|R₃(1.5)| ≤ (1 / 4!) × 0.5625 = 0.5625 / 24 = <strong>0.0234375</strong></code>.
    </div>

    <h4>6. Đạo hàm số — 2 cách tính &amp; Nguồn gốc công thức 3 điểm O(h²)</h4>
    <p>Trong đề thi HUST có đúng <strong>2 tình huống</strong> hỏi tính đạo hàm gần đúng:</p>
    <ul>
      <li><strong>Tình huống A — Tính <code>y'(x*)</code> tại điểm nằm GIỮA các mốc (như <code>y'(1.8)</code>, <code>y'(3.7)</code>):</strong> Lấy đạo hàm đa thức Newton <code>P(t)</code> theo biến <code>t</code>, thế <code>t*</code> rồi <strong>chia cho bước lưới <code>h</code></strong> (quy tắc hàm hợp <code>dP/dx = (dP/dt)·(dt/dx) = P'(t)/h</code>).</li>
      <li><strong>Tình huống B — Tính <code>y'(xᵢ)</code> ngay tại các MỐC cách đều (CK 2023.2 C5, CK 2024.2 C2a):</strong> Dùng 3 công thức bậc <code>O(h²)</code> suy trực tiếp từ khai triển Taylor (triệt tiêu sạch số hạng <code>h²</code>!):
        <div class="step-calc">
          • <strong>Trung tâm (điểm trong):</strong> <code>y(xᵢ+h) − y(xᵢ−h) = [yᵢ + hyᵢ' + (h²/2)yᵢ'' + …] − [yᵢ − hyᵢ' + (h²/2)yᵢ'' − …] = 2h·yᵢ' + O(h³)</code><br>
          &nbsp;&nbsp;⇒ <strong><code>y'(xᵢ) ≈ (yᵢ₊₁ − yᵢ₋₁) / (2h)</code></strong> (sai số <code>O(h²)</code> — gọn và chính xác hơn nhiều so với <code>(yᵢ₊₁ − yᵢ)/h</code> bậc <code>O(h)</code>!)<br>
          • <strong>3 điểm cận trái (biên đầu <code>x₀</code>):</strong> Lấy <code>4·y(x₀+h) − y(x₀+2h) − 3y₀</code> để khử <code>h²y₀''</code> (vì <code>4·(h²/2) − (4h²/2) = 0</code>!)<br>
          &nbsp;&nbsp;⇒ <strong><code>y'(x₀) ≈ (−3y₀ + 4y₁ − y₂) / (2h)</code></strong> &nbsp;|&nbsp; Đổi ngược <code>h → −h</code> ra ngay <strong>cận phải: <code>y'(xₙ) ≈ (yₙ₋₂ − 4yₙ₋₁ + 3yₙ) / (2h)</code></strong>!
        </div>
      </li>
    </ul>
    ${SVG_NUM_DIFF}
    <p><strong>Ví dụ chạy tay (CK 2023.2 Đ1 C5):</strong> Cho 5 mốc <code>x = 2, 2.2, 2.4, 2.6, 2.8</code> (<code>h = 0.2 ⇒ 2h = 0.4</code>), <code>y = [29.5562, 43.6811, 63.4935, 91.0149, 128.926]</code>:</p>
    <div class="step-calc emerald">
      • <strong>Biên trái <code>x₀ = 2</code> (3 điểm cận trái):</strong> <code>y'(2) ≈ [−3(29.5562) + 4(43.6811) − 63.4935] / 0.4 = <strong>56.40575</strong></code><br>
      • <strong>Điểm trong <code>x₁ = 2.2</code> (Trung tâm):</strong> <code>y'(2.2) ≈ (63.4935 − 29.5562) / 0.4 = <strong>84.84325</strong></code><br>
      • <strong>Biên phải <code>x₄ = 2.8</code> (3 điểm cận phải):</strong> <code>y'(2.8) ≈ [63.4935 − 4(91.0149) + 3(128.926)] / 0.4 = <strong>215.52975</strong></code>
    </div>
  `,
  traps: `<ul>
    <li><strong>Bẫy 1 — Quên chia <code>h</code> khi tính đạo hàm <code>y'(x)</code> từ <code>P(t)</code>:</strong> Tính xong <code>P'(t*)</code> mà dừng luôn là mất nửa điểm! Nhớ <code>y'(x*) ≈ P'(t*) / h</code> (VD với <code>h = 0.3</code> ở CK 2023.1, quên chia <code>0.3</code> là lệch gấp 3.33 lần!).</li>
    <li><strong>Bẫy 2 — Nhầm dấu <code>t</code> và dấu cột <code>aₙ</code> trong Newton lùi (CK 2023.1 Đ2):</strong> Với <code>x = 4.5 + 0.3t</code> tại <code>x = 3.7</code> thì <code>t = −8/3 ≈ −2.6666667</code> (số <strong>ÂM</strong>!), và Bảng tích S dùng <code>aₙ = 0, −1, −2, …</code> (để nhân <code>t(t+1)(t+2)…</code> chứ KHÔNG phải <code>t(t−1)</code>!).</li>
    <li><strong>Bẫy 3 — Chia nhầm mẫu số ở Bảng Tỷ sai phân (TSP) hoặc chia thừa thêm <code>k!</code>:</strong> Ở cột <code>TSP2</code> (3 mốc <code>x₀, x₁, x₂</code>), mẫu số phải là <code>x₂ − x₀</code> (nhảy 2 mốc, KHÔNG phải <code>x₂ − x₁</code>!), và khi lập đa thức từ TSP tuyệt đối <strong>KHÔNG chia thêm <code>k!</code></strong>!</li>
    <li><strong>Bẫy 4 — Quên kiểm tra tổng 3 hệ số đạo hàm = 0 &amp; mẫu số <code>2h</code>:</strong> Tự soát trong 2 giây: <code>−3 + 4 − 1 = 0</code>, <code>−1 + 0 + 1 = 0</code>, <code>+1 − 4 + 3 = 0</code>! Cộng lại khác 0 là chắc chắn chép nhầm dấu. Và cả 3 công thức đều chia cho <strong><code>2h</code></strong> (KHÔNG phải <code>h</code>)!</li>
    <li><strong>Bẫy 5 — Sai 1 số ở cột <code>SP1/SP2</code> làm hỏng cả tam giác sai phân:</strong> Chỉ sai 1 dấu trừ ở <code>SP2</code> sẽ lan theo hình tam giác xuống toàn bộ <code>SP3..SP6</code>! Hãy dùng <strong>Casio 880 Spreadsheet</strong> để lập <code>SP1..SP4</code> rồi đối chiếu lại!</li>
    <li><strong>Bẫy 6 — Tính sai bậc <code>n + 1</code> trong sai số nội suy:</strong> Nếu bảng có <strong>4 mốc</strong> (<code>x₀, x₁, x₂, x₃</code>) thì đa thức bậc <code>n = 3</code> ⇒ phải dùng đạo hàm cấp <strong><code>4</code></strong> (<code>M₄ / 4!</code>) và tích 4 nhân tử <code>(x−x₀)(x−x₁)(x−x₂)(x−x₃)</code>!</li>
  </ul>`,
  summaryHtml: `
    <div class="table-scroll"><table class="ppt-table full-width">
      <thead><tr><th class="left">Loại Newton</th><th>Đổi biến</th><th>Lấy trên bảng</th><th>Chia <code>k!</code>?</th><th>Cột <code>aₙ</code> của Bảng tích S</th></tr></thead>
      <tbody>
        <tr><td class="left"><strong>Tiến cách đều</strong></td><td><code>t = (x − x₀)/h</code></td><td>Đường chéo chính SP</td><td><strong>Có</strong> (<code>Δᵏy₀/k!</code>)</td><td><code>0, 1, 2, 3, …</code></td></tr>
        <tr><td class="left"><strong>Lùi cách đều</strong></td><td><code>t = (x − xₙ)/h</code></td><td>Hàng cuối cùng SP</td><td><strong>Có</strong> (<code>∇ᵏyₙ/k!</code>)</td><td><code>0, −1, −2, −3, …</code></td></tr>
        <tr><td class="left"><strong>Mốc bất kỳ (TSP)</strong></td><td>Giữ nguyên <code>x</code></td><td>Đường chéo chính TSP</td><td><strong>KHÔNG!</strong></td><td><code>x₀, x₁, x₂, …</code></td></tr>
      </tbody>
    </table></div>
    <p><strong>Quy trình 5 bước ăn trọn 2–3đ Chương 4:</strong> (1) Soi mốc cách đều hay không để chọn đúng nhánh trên Bản đồ 10 giây → (2) Lập bảng SP (hoặc TSP), soát kỹ dấu từng ô (ô dưới trừ ô trên!) → (3) Lập cột <code>D</code> &amp; Bảng tích <code>S</code>, nhân dọc từng cột ra dạng chính tắc → (4) <strong>Thử thay ngược 1 mốc (VD <code>t = 1</code> hoặc <code>x = x₁</code>)</strong> vào đa thức vừa tìm: phải khớp đúng <code>y₁</code>! → (5) Nếu tính đạo hàm từ <code>P(t)</code>, nhớ chia <strong><code>h</code></strong>; nếu tính tại mốc, dùng đúng Cận trái/Trung tâm/Cận phải chia <strong><code>2h</code></strong>.</p>`
};
