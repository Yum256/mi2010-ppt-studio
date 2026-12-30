// 15 Authentic Questions from Đề giữa kỳ MI2010 HK 2025.1 — Mã đề 602 (verified via Node.js)
// Supports both single-choice (answer: number) and multi-select (multi: true, answers: number[])
window.PPT_MCQS = (window.PPT_MCQS || []).concat([
  {
    id: 'gk-602-01', topic: 'errors', source: 'GK 2025.1 Mã 602',
    question: 'Làm tròn số a = 43.48724 tới 4 chữ số có nghĩa và xác định sai số tuyệt đối của nó.',
    options: [
      'a = 43.49 ± 2.76 × 10⁻³',
      'a = 43.48 ± 0.7 × 10⁻²',
      'a = 43.48 ± 0.7 × 10⁻³',
      'a = 43.49 ± 2.76 × 10⁻⁴'
    ],
    answer: 0,
    explanation: 'Làm tròn 43.48724 tới 4 chữ số có nghĩa được 43.49 (vì chữ số thứ 5 là 7 ≥ 5).\nSai số tuyệt đối: Δa = |43.49 − 43.48724| = 0.00276 = 2.76 × 10⁻³ → chọn A.'
  },
  {
    id: 'gk-602-02', topic: 'nonlinear', source: 'GK 2025.1 Mã 602',
    question: 'Xác định hệ số co q khi thực hiện giải bằng phương pháp lặp đơn cho phương trình x = (2/3)∛(2x + 4) trên khoảng cách ly nghiệm (1; 2).',
    options: ['q = 0.11111', 'q = 0.12146', 'q = 0.12477', 'q = 0.13461'],
    answer: 3,
    explanation: "φ(x) = (2/3)(2x + 4)^(1/3) ⇒ φ'(x) = (4/9)(2x + 4)^(−2/3) > 0 và nghịch biến trên [1; 2].\nDo đó q = max_{[1,2]} |φ'(x)| = φ'(1) = (4/9)·6^(−2/3) ≈ 0.1346015. Làm tròn lên để đảm bảo cận trên: q = 0.13461 → chọn D."
  },
  {
    id: 'gk-602-03', topic: 'errors', source: 'GK 2025.1 Mã 602',
    question: 'Cho độ dài 3 cạnh hình hộp chữ nhật kèm sai số d = 5 ± 0.2, r = 4 ± 0.04, c = 6 ± 0.12. Tính thể tích V và sai số tương đối δV.',
    options: ['V = 120, δV = 8%', 'V = 120, δV = 7%', 'V = 120, δV = 9%', 'V = 120, δV = 6%'],
    answer: 1,
    explanation: 'V = d·r·c = 5·4·6 = 120.\nSai số tương đối của tích bằng tổng các sai số tương đối:\nδV = Δd/d + Δr/r + Δc/c = 0.2/5 + 0.04/4 + 0.12/6 = 4% + 1% + 2% = 7% → chọn B.'
  },
  {
    id: 'gk-602-04', topic: 'linear', source: 'GK 2025.1 Mã 602',
    question: 'Cho phương trình lặp X = BX + d với B = [[0, 0.125, −0.075], [−0.05, 0, 0.075], [0.1, −0.025, 0]], d = [2, 3, 5]ᵀ và X⁽ⁿ⁻¹⁾ = [4.4920, 9.8240, 15.1560]ᵀ. Tính X⁽ⁿ⁾ và sai số hậu nghiệm theo chuẩn cột ‖·‖₁.',
    options: [
      'X⁽ⁿ⁾ = [2.0913  3.9121  5.2036]ᵀ, ΔX⁽ⁿ⁾ = 1.5829',
      'X⁽ⁿ⁾ = [2.0913  3.9121  5.2036]ᵀ, ΔX⁽ⁿ⁾ = 3.2233',
      'X⁽ⁿ⁾ = [−2.0913  3.9121  5.2036]ᵀ, ΔX⁽ⁿ⁾ = 2.3527',
      'X⁽ⁿ⁾ = [1.3545  3.5752  −5.2036]ᵀ, ΔX⁽ⁿ⁾ = 1.7563'
    ],
    answer: 1,
    explanation: 'X⁽ⁿ⁾ = B·X⁽ⁿ⁻¹⁾ + d = [2.0913, 3.9121, 5.2036]ᵀ.\nChuẩn cột q = ‖B‖₁ = max(0.05+0.1, 0.125+0.025, 0.075+0.075) = 0.15.\n‖X⁽ⁿ⁾ − X⁽ⁿ⁻¹⁾‖₁ = 2.4007 + 5.9119 + 9.9524 = 18.2650.\nΔX⁽ⁿ⁾ = [q/(1−q)]·‖X⁽ⁿ⁾ − X⁽ⁿ⁻¹⁾‖₁ = (0.15/0.85)·18.2650 ≈ 3.22324 → làm tròn lên 3.2233 → chọn B.'
  },
  {
    id: 'gk-602-05', topic: 'errors', source: 'GK 2025.1 Mã 602',
    question: 'Cho véc-tơ cột x = [−1.5  2.5  −2.5]ᵀ, khi đó ‖x‖∞ bằng:',
    options: ['1.5', '6.5', '−1.5', '2.5'],
    answer: 3,
    explanation: 'Chuẩn vô cùng (chuẩn hàng) của véc-tơ là max giá trị tuyệt đối từng phần tử: ‖x‖∞ = max(|−1.5|, |2.5|, |−2.5|) = 2.5 → chọn D.'
  },
  {
    id: 'gk-602-06', topic: 'errors', source: 'GK 2025.1 Mã 602',
    question: 'Cho hàm u(x, y) = e^(2x² − 3y). Xác định sai số tuyệt đối Δu và sai số tương đối δu của u(x₁, y₁) biết mọi chữ số của x₁ = 0.98 và y₁ = 2.152 đều là chữ số đáng tin.',
    options: [
      'Δu = −0.0001941, δu = 0.0181',
      'Δu = 0.0002263, δu = 0.0211',
      'Δu = 0.0002263, δu = 0.0181',
      'Δu = −0.0001941, δu = 0.0211'
    ],
    answer: 1,
    explanation: 'Mọi chữ số đều đáng tin ⇒ Δx₁ = 0.5 × 10⁻² = 0.005, Δy₁ = 0.5 × 10⁻³ = 0.0005.\nSai số tương đối: δu = |∂ln u/∂x|Δx + |∂ln u/∂y|Δy = |4x₁|Δx₁ + |−3|Δy₁ = 3.92(0.005) + 3(0.0005) = 0.0196 + 0.0015 = 0.0211.\nu = e^(2·0.98² − 3·2.152) = e^(−4.5352) ≈ 0.0107248 → Δu = u·δu ≈ 0.0002263. (Bẫy: Δu luôn ≥ 0!) → chọn B.'
  },
  {
    id: 'gk-602-07', topic: 'nonlinear', source: 'GK 2025.1 Mã 602',
    question: 'Cho phương trình 2x³ − 15x + 4ln(x + 0.9) = 0 và khoảng cách ly nghiệm (2, 3). Thực hiện chia đôi 3 lần, ta thu được nghiệm xấp xỉ là:',
    options: [
      'x₃ = 2.4625 ± 0.125',
      'x₃ = 2.5625 ± 0.0625',
      'x₃ = 2.625 ± 0.125',
      'x₃ = 2.625 ± 0.0625'
    ],
    answer: 2,
    explanation: 'f(2) < 0, f(3) > 0.\n• n=1: x₁ = 2.5, f(2.5) = −1.3549 < 0 → khoảng mới (2.5; 3).\n• n=2: x₂ = 2.75, f(2.75) = +5.5227 > 0 → khoảng mới (2.5; 2.75).\n• n=3: x₃ = 2.625.\nSai số theo công thức chia đôi: Δx₃ = (b − a)/2³ = 1/8 = 0.125 (Bẫy: 0.0625 là 1/2⁴!) → chọn C.'
  },
  {
    id: 'gk-602-08', topic: 'nonlinear', source: 'GK 2025.1 Mã 602',
    question: 'Một phương pháp tính được áp dụng để giải phương trình −cos(2x) + e^(−10x) = 0 trên (2, 3), cho kết quả có 8 chữ số đáng tin. Khi đó sai số tuyệt đối tối đa là:',
    options: ['0.5 × 10⁻⁸', '0.5 × 10⁻⁷', '10⁻⁸', '5 × 10⁻⁷'],
    answer: 1,
    explanation: 'Vì x ∈ (2, 3) nên phần nguyên có 1 chữ số (dạng 2.d₁d₂d₃d₄d₅d₆d₇).\nTổng cộng 8 chữ số đáng tin gồm 1 chữ số phần nguyên + 7 chữ số thập phân → chữ số cuối cùng có thứ nguyên 10⁻⁷ ⇒ Δx ≤ 0.5 × 10⁻⁷ → chọn B.\n(Lưu ý phân biệt với cách nói "8 chữ số đáng tin SAU dấu phẩy" → khi đó mới là 0.5 × 10⁻⁸.)'
  },
  {
    id: 'gk-602-09', topic: 'linear', source: 'GK 2025.1 Mã 602',
    question: 'Phần tử khử thứ hai theo phương pháp Gauss-Jordan cho hệ Ax = b với A = [[−6, 3, 3], [2, −5, 1], [4, 2, −9]] là:',
    options: ['22', '−43', '18', '1'],
    answer: 1,
    explanation: 'Chọn phần tử khử toàn phần lớn nhất đầu tiên: |a₃₃| = |−9| = 9 (hàng 3, cột 3).\nTheo quy tắc khử không dùng phân số trong tài liệu HUST (nhân chéo với |a₃₃| = 9 hoặc xét tử số của a₂₂ − a₂₃·a₃₂/a₃₃):\n9·(−5) − (−1)·2 = −45 + 2 = −43 (giá trị thực chia cho 9 là −43/9 ≈ −4.7778, vẫn có trị tuyệt đối lớn nhất trong ma trận con 2×2 còn lại!) → chọn B.'
  },
  {
    id: 'gk-602-10', topic: 'errors', source: 'GK 2025.1 Mã 602',
    question: 'Cho số gần đúng a = 5.6789 và sai số tương đối δa = 0.8%. Sai số tuyệt đối của a là:',
    options: ['−0.0454312', '0.0454312', '0.454312', '−0.454312'],
    answer: 1,
    explanation: 'Sai số tuyệt đối luôn không âm: Δa = |a|·δa = 5.6789 × 0.008 = 0.0454312 → chọn B.'
  },
  {
    id: 'gk-602-11', topic: 'nonlinear', source: 'GK 2025.1 Mã 602', multi: true,
    question: '[Nhiều đáp án] Đối với các phương pháp chia đôi, dây cung, tiếp tuyến, lặp đơn, công thức nào dưới đây là công thức đánh giá SAI SỐ TIÊN NGHIỆM?',
    options: [
      'Δxₙ = (M₂ / 2m₁)·|xₙ − xₙ₋₁|²',
      'Δxₙ = [q / (1 − q)]·|xₙ − xₙ₋₁|',
      'Δxₙ = [qⁿ / (1 − q)]·|x₁ − x₀|',
      'Δxₙ = |f(xₙ)| / m₁',
      'Δxₙ = |b − a| / 2ⁿ'
    ],
    answers: [2, 4],
    explanation: 'Sai số TIÊN NGHIỆM chỉ phụ thuộc thông số ban đầu (n, q, x₀, x₁, a, b) để ước tính số lần lặp TRƯỚC khi tính:\n• Đúng: C (lặp đơn tiên nghiệm) và E (chia đôi).\n• Sai (là HẬU NGHIỆM): A (tiếp tuyến), B (lặp đơn hậu nghiệm), D (công thức mục tiêu chung).'
  },
  {
    id: 'gk-602-12', topic: 'nonlinear', source: 'GK 2025.1 Mã 602', multi: true,
    question: '[Nhiều đáp án] Cho phương trình f(x) = x⁴ − 6x² + 2x + 5 = 0 trên khoảng (1.7, 1.9). Dãy lặp dây cung hội tụ do những điều kiện nào thỏa mãn?',
    options: [
      'Chọn d = 1.9; x₀ = 1.7',
      "f'(x) > 0, f''(x) < 0 ∀x ∈ [1.7, 1.9]",
      'Dãy lặp luôn hội tụ ∀x₀, d ∈ [1.7, 1.9]',
      "f'(x) > 0, f''(x) > 0 ∀x ∈ [1.7, 1.9]",
      '(1.7, 1.9) là khoảng cách ly nghiệm',
      'Chọn d = 1.7; x₀ = 1.9'
    ],
    answers: [0, 3, 4],
    explanation: "Kiểm tra trực tiếp:\n• f(1.7) = −0.5879 < 0, f(1.9) = +0.1721 > 0 → (1.7, 1.9) là KCLN (E đúng).\n• f'(x) = 4x³ − 12x + 2 > 0 trên [1.7, 1.9] (f'(1.7) = 1.252) và f''(x) = 12x² − 12 > 0 (f''(1.7) = 22.68) (D đúng, B sai).\n• Điều kiện Fourier f(d)f''(d) > 0 ⇒ chọn điểm cố định d = 1.9, x₀ = 1.7 (A đúng, F sai)."
  },
  {
    id: 'gk-602-13', topic: 'errors', source: 'GK 2025.1 Mã 602', multi: true,
    question: '[Nhiều đáp án] Cho X* = [−4.1, 2.2, −3.3]ᵀ và xấp xỉ X = [−4, 2, −3]ᵀ. Đánh giá nào đúng về ΔX và δX?',
    options: [
      'δX ước lượng theo ‖·‖₂ là 0.06948',
      'ΔX ước lượng theo ‖·‖₁ là 0.6',
      'ΔX ước lượng theo ‖·‖₁ là 0.3',
      'ΔX ước lượng theo ‖·‖₂ là 0.574',
      'δX ước lượng theo ‖·‖₁ là 0.06667',
      'δX ước lượng theo ‖·‖₂ là 0.0750'
    ],
    answers: [0, 1, 4],
    explanation: 'ΔX = X* − X = [−0.1, 0.2, −0.3]ᵀ.\n• ‖ΔX‖₁ = 0.1 + 0.2 + 0.3 = 0.6 (B đúng, C sai). ‖X‖₁ = 4 + 2 + 3 = 9 ⇒ δ₁ = 0.6 / 9 = 0.06667 (E đúng).\n• ‖ΔX‖₂ = √(0.01 + 0.04 + 0.09) = √0.14 ≈ 0.37417 (D sai). ‖X‖₂ = √29 ≈ 5.38516 ⇒ δ₂ = 0.37417 / 5.38516 ≈ 0.06948 (A đúng, F sai).'
  },
  {
    id: 'gk-602-14', topic: 'nonlinear', source: 'GK 2025.1 Mã 602', multi: true,
    question: '[Nhiều đáp án] Phương trình x = ∛(3x − 1) trên (1; 2) có q = 0.6300, x₀ = 1.6. Điều kiện dừng nào đảm bảo sai số KHÔNG vượt quá 10⁻⁶?',
    options: [
      '|xₙ − xₙ₋₁| ≤ 10⁻⁶',
      '|xₙ − xₙ₋₁| ≤ 6 × 10⁻⁷',
      'xₙ và xₙ₋₁ trùng tới chữ số 10⁻⁶ và chữ số 10⁻⁷ lệch không quá 6',
      'xₙ và xₙ₋₁ trùng nhau tới chữ số có thứ nguyên 10⁻⁷',
      'Lặp đến lần thứ 26'
    ],
    answers: [3, 4],
    explanation: 'Hậu nghiệm: [q/(1−q)]|xₙ − xₙ₋₁| ≤ 10⁻⁶ ⇔ |xₙ − xₙ₋₁| ≤ [(1−0.63)/0.63]·10⁻⁶ = 5.873 × 10⁻⁷.\n• Vì 6×10⁻⁷ > 5.873×10⁻⁷ nên B và C hơi lỏng (không đảm bảo tuyệt đối!).\n• D: trùng tới 10⁻⁷ ⇒ sai khác < 10⁻⁷ ≤ 5.873×10⁻⁷ (ĐÚNG).\n• E: Tiên nghiệm x₁ = ∛3.8 ≈ 1.5605, |x₁−x₀| ≈ 0.0395 ⇒ n ≥ ln(10⁻⁶·0.37/0.0395)/ln(0.63) ≈ 25.03 → n = 26 (ĐÚNG).'
  },
  {
    id: 'gk-602-15', topic: 'nonlinear', source: 'GK 2025.1 Mã 602', multi: true,
    question: '[Nhiều đáp án] Cho phương trình f(x) = 2x² − 6x + 2ln(x + 3) − 9 = 0. Những khoảng nào sau đây chứa duy nhất một nghiệm (đổi dấu f tại hai đầu mút)?',
    options: ['(0; 4)', '(−1; 3)', '(−1; 4)', '(0; 3)'],
    answers: [0, 1],
    explanation: 'Tính giá trị: f(−1) = 2 + 6 + 2ln2 − 9 ≈ +0.386 > 0; f(0) = 2ln3 − 9 ≈ −6.803 < 0; f(3) = 2ln6 − 9 ≈ −5.417 < 0; f(4) = 8 + 2ln7 − 9 ≈ +2.892 > 0.\nHàm có cực tiểu tại x ≈ 1.38 (f ≈ −10.49), do đó có đúng 2 nghiệm: một trong (−1; 0) và một trong (3; 4).\n• (0; 4) chứa đúng 1 nghiệm (A đúng).\n• (−1; 3) chứa đúng 1 nghiệm (B đúng).\n• (−1; 4) chứa 2 nghiệm (C sai); (0; 3) không chứa nghiệm (D sai).'
  }
]);
