// 30 High-Yield Final Exam Conceptual & Trap MCQs covering ALL 7 MI2010 Topics
window.PPT_MCQS = (window.PPT_MCQS || []).concat([
  // --- ERRORS ---
  {
    id: 'ck-err-01', topic: 'errors', source: 'Tổng hợp bẫy CK',
    question: 'Trong câu "tính gần đúng đạt 4 chữ số đáng tin sau dấu phẩy", ngưỡng sai số tuyệt đối ε cần dùng là:',
    options: ['ε = 10⁻⁴', 'ε = 0.5 × 10⁻⁴', 'ε = 0.5 × 10⁻⁵', 'ε = 0.5 × 10⁻³'],
    answer: 1,
    explanation: 'Quy tắc chữ số đáng tin: chữ số có hàng 10⁻ˢ đáng tin nếu Δ ≤ 0.5 × 10⁻ˢ. "4 chữ số đáng tin sau dấu phẩy" → s = 4 ⇒ ε = 0.5 × 10⁻⁴.'
  },
  {
    id: 'ck-err-02', topic: 'errors', source: 'Tổng hợp bẫy CK',
    question: 'Khi tính sai số diện tích hình tròn nội tiếp hình vuông cạnh a = 20 ± 0.1 cm với π = 3.14, vì sao thực tế phép tính diện tích hình vuông chính xác hơn?',
    options: [
      'Vì S_v lớn hơn S_c nên sai số nhỏ hơn',
      'Vì π là số vô tỉ nên xấp xỉ π = 3.14 cộng thêm sai số (a²/4)Δπ vào ΔS_c',
      'Vì bán kính hình tròn r = a nên ΔS_c gấp đôi ΔS_v',
      'Vì đạo hàm của a² nhỏ hơn đạo hàm của (π/4)a²'
    ],
    answer: 1,
    explanation: 'Nếu bỏ qua Δπ thì δS_v = δS_c = 1%. Nhưng trên thực tế π là số vô tỉ → luôn tồn tại Δπ > 0 (với π ≈ 3.14 thì Δπ ≈ 0.0015927), làm δS_c tăng lên ≈ 1.05% > 1%.'
  },
  {
    id: 'ck-err-03', topic: 'errors', source: 'Tổng hợp bẫy CK',
    question: 'Khi tính tổng A = x₁ + x₂ + x₃ + x₄ với yêu cầu ΔA ≤ 10⁻⁵, theo nguyên tắc phân bổ đều sai số, mỗi số hạng xᵢ cần làm tròn tới sai số tối đa:',
    options: ['Δxᵢ ≤ 10⁻⁵', 'Δxᵢ ≤ 2.5 × 10⁻⁶', 'Δxᵢ ≤ 10⁻⁶', 'Δxᵢ ≤ 5 × 10⁻⁷'],
    answer: 1,
    explanation: 'Vì ΔA ≤ Δx₁ + Δx₂ + Δx₃ + Δx₄, phân bổ đều 4 số hạng cho Δxᵢ ≤ 10⁻⁵ / 4 = 2.5 × 10⁻⁶ (làm tròn 6 chữ số sau dấu phẩy sẽ cho Δxᵢ ≤ 0.5×10⁻⁶, tổng ≤ 2×10⁻⁶ < 10⁻⁵).'
  },
  {
    id: 'ck-err-04', topic: 'errors', source: 'Tổng hợp bẫy CK',
    question: 'Công thức sai số tuyệt đối của hàm nhiều biến z = x² cos(y) là:',
    options: [
      'Δz = 2x cos(y)·Δx − x² sin(y)·Δy',
      'Δz = |2x cos(y)|·Δx + |x² sin(y)|·Δy',
      'Δz = |2x cos(y)·Δx − x² sin(y)·Δy|',
      'Δz = (2x cos y + x² sin y)·(Δx + Δy)'
    ],
    answer: 1,
    explanation: 'Công thức cận trên sai số tuyệt đối luôn lấy tổng giá trị tuyệt đối từng số hạng: Δz = |∂z/∂x|·Δx + |∂z/∂y|·Δy. Lưu ý góc y luôn tính theo RADIAN!'
  },
  // --- NONLINEAR ---
  {
    id: 'ck-nl-01', topic: 'nonlinear', source: 'Tổng hợp bẫy CK',
    question: 'Trong phương pháp tiếp tuyến (Newton) trên [a; b], điều kiện chọn điểm xuất phát x₀ theo Fourier là:',
    options: ['f(x₀)·f′(x₀) > 0', 'f(x₀)·f″(x₀) > 0', 'f′(x₀)·f″(x₀) > 0', 'f(x₀)·f″(x₀) < 0'],
    answer: 1,
    explanation: 'Chọn x₀ sao cho f(x₀) và f″(x₀) CÙNG DẤU (f(x₀)·f″(x₀) > 0) để dãy xₙ hội tụ đơn điệu về nghiệm và không nhảy ra ngoài khoảng [a; b].'
  },
  {
    id: 'ck-nl-02', topic: 'nonlinear', source: 'Tổng hợp bẫy CK',
    question: 'Tốc độ hội tụ của phương pháp tiếp tuyến (Newton) đối với nghiệm đơn là:',
    options: ['Tuyến tính (bậc 1)', 'Bậc 2 (toàn phương)', 'Bậc 3', 'Siêu chậm O(1/n)'],
    answer: 1,
    explanation: 'Công thức hậu nghiệm |xₙ − x*| ≤ (M₂/2m₁)|xₙ − xₙ₋₁|² cho thấy sai số bình phương ở mỗi bước — hội tụ bậc 2 (số chữ số đúng xấp xỉ tăng gấp đôi sau mỗi lần lặp!).'
  },
  {
    id: 'ck-nl-03', topic: 'nonlinear', source: 'Tổng hợp bẫy CK',
    question: 'Trong phương pháp dây cung trên [a; b], với f′(x) > 0 và f″(x) < 0, f(a) < 0, f(b) > 0, ta chọn:',
    options: ['d = b, x₀ = a', 'd = a, x₀ = b', 'Tùy ý chọn a hoặc b làm d', 'Không hội tụ được'],
    answer: 1,
    explanation: 'Điểm cố định d thỏa f(d)·f″(d) > 0. Ở đây f(a) < 0 và f″(a) < 0 ⇒ f(a)·f″(a) > 0 → chọn d = a, x₀ = b!'
  },
  {
    id: 'ck-nl-04', topic: 'nonlinear', source: 'Tổng hợp bẫy CK',
    question: 'Với f(x) = 2x² − 3ln x − 4 trên [1.5; 2], f″(x) = 4 + 3/x². Giá trị M₂ = max|f″(x)| đạt tại:',
    options: ['x = 2 (vì là đầu mút phải)', 'x = 1.5 (vì f″ nghịch biến trên [1.5; 2])', 'x = 1.75 (trung điểm)', 'x = 0'],
    answer: 1,
    explanation: 'Hàm 4 + 3/x² có x² ở mẫu nên giảm khi x tăng! Do đó max đạt tại x = 1.5: M₂ = 4 + 3/2.25 = 16/3 (chính là bài Câu 1 đề CK 2025.2!).'
  },
  {
    id: 'ck-nl-05', topic: 'nonlinear', source: 'Tổng hợp bẫy CK',
    question: 'Trong phương pháp lặp đơn x = φ(x) trên [a; b], khi nào khẳng định được dãy lặp hội tụ duy nhất về nghiệm x*?',
    options: [
      'Chỉ cần φ(a) = a',
      'φ([a; b]) ⊂ [a; b] và q = max_{[a,b]}|φ′(x)| < 1',
      'φ′(x) > 0 trên [a; b]',
      'φ(a)·φ(b) < 0'
    ],
    answer: 1,
    explanation: 'Định lý ánh xạ co Banach đòi hỏi 2 điều kiện: (1) φ ánh xạ [a; b] vào chính nó, và (2) |φ′(x)| ≤ q < 1 trên [a; b].'
  },
  // --- LINEAR ---
  {
    id: 'ck-lin-01', topic: 'linear', source: 'Tổng hợp bẫy CK',
    question: 'Trong phương pháp Jacobi cho ma trận chéo trội hàng A, cặp giá trị (q, λ) trong công thức sai số ‖xₙ − x*‖∞ ≤ [λq/(1−q)]‖xₙ − xₙ₋₁‖∞ là:',
    options: [
      'q = max_i (∑_{j≠i}|aᵢⱼ|/|aᵢᵢ|),  λ = 1',
      'q = max_j (∑_{i≠j}|aᵢⱼ|/|aⱼⱼ|),  λ = max|aᵢᵢ|/min|aᵢᵢ|',
      'q = ‖A‖∞,  λ = 1',
      'q = max_i |aᵢᵢ|,  λ = min_i |aᵢᵢ|'
    ],
    answer: 0,
    explanation: 'Với Jacobi chéo trội hàng (chuẩn ∞): B = I − TA, q = ‖B‖∞ = max_i (∑_{j≠i}|aᵢⱼ|/|aᵢᵢ|) < 1 và λ = 1. (Đáp án B là trường hợp chéo trội CỘT chuẩn 1!)'
  },
  {
    id: 'ck-lin-02', topic: 'linear', source: 'Tổng hợp bẫy CK',
    question: 'Khi ma trận A chỉ chéo trội CỘT (không chéo trội hàng), đánh giá sai số Jacobi theo chuẩn ‖·‖₁ có hệ số λ bằng:',
    options: ['λ = 1', 'λ = max_i |aᵢᵢ| / min_i |aᵢᵢ|', 'λ = q / (1 − q)', 'λ = ‖T‖₁'],
    answer: 1,
    explanation: 'Chuẩn ‖x‖₁ trên biến đổi T⁻¹ cho hệ số điều kiện đường chéo λ = max_i |aᵢᵢ| / min_i |aᵢᵢ| ≥ 1 (rất hay bị thí sinh quên khi làm chéo trội cột!).'
  },
  {
    id: 'ck-lin-03', topic: 'linear', source: 'Tổng hợp bẫy CK',
    question: 'Trong công thức sai số tiên nghiệm Jacobi: [λ·qⁿ / (1−q)]·‖x₁ − x₀‖ ≤ ε, nếu giải ra n ≥ 11.1658 thì chọn:',
    options: ['n = 11 (làm tròn gần nhất)', 'n = 12 (làm tròn LÊN)', 'n = 10', 'n = 13'],
    answer: 1,
    explanation: 'Bất phương trình n ≥ 11.1658 chỉ được thỏa bởi các số tự nhiên từ 12 trở lên → bắt buộc lấy ceil(11.1658) = 12.'
  },
  {
    id: 'ck-lin-04', topic: 'linear', source: 'Tổng hợp bẫy CK',
    question: 'Cho ma trận A chéo trội hàng cỡ n và T = diag(1/a₁₁, …, 1/aₙₙ). Công thức lặp tìm ma trận nghịch đảo A⁻¹ (CK 2018.1) là:',
    options: [
      'X_{k+1} = (I − TA)X_k + T, X₀ = T',
      'X_{k+1} = (I + TA)X_k − T, X₀ = 0',
      'X_{k+1} = TAX_k + I, X₀ = I',
      'X_{k+1} = X_k − TA, X₀ = T'
    ],
    answer: 0,
    explanation: 'Viết TA = I − G với G = I − TA có ‖G‖∞ < 1. Khi đó X = GX + T hội tụ về (I − G)⁻¹T = A⁻¹.'
  },
  // --- INTERPOLATION ---
  {
    id: 'ck-int-01', topic: 'interp', source: 'Tổng hợp bẫy CK',
    question: 'Trong Bảng tích S (Horner) của FaMI Rebel Club, công thức truy hồi tính ô dòng n cột k (hệ số cột đầu là aₙ) là:',
    options: [
      's(n, k) = s(n−1, k+1) + aₙ·s(n−1, k)',
      's(n, k) = s(n−1, k+1) − aₙ·s(n−1, k)',
      's(n, k) = s(n−1, k) − aₙ·s(n−1, k−1)',
      's(n, k) = aₙ·s(n−1, k+1) − s(n−1, k)'
    ],
    answer: 1,
    explanation: 'Nhân đa thức với (t − aₙ) đẩy mọi bậc lên 1 (lấy ô trên-phải s(n−1, k+1)) rồi trừ đi aₙ nhân chính bậc đó (s(n−1, k)).'
  },
  {
    id: 'ck-int-02', topic: 'interp', source: 'Tổng hợp bẫy CK',
    question: 'Đa thức nội suy Newton tiến cách đều lấy các hệ số sai phân ở vị trí nào trong bảng sai phân hạ tam giác (SP1, SP2, …)?',
    options: ['Cột cuối cùng', 'Hàng dưới cùng', 'Đường chéo chính (y₀, Δy₀, Δ²y₀, …)', 'Hàng trên cùng'],
    answer: 2,
    explanation: 'Newton tiến xuất phát từ x₀ dùng đường chéo chính (y₀, Δy₀, Δ²y₀, …). Ngược lại, Newton lùi xuất phát từ xₙ dùng HÀNG DƯỚI CÙNG (yₙ, ∇yₙ, ∇²yₙ, …)!'
  },
  {
    id: 'ck-int-03', topic: 'interp', source: 'Tổng hợp bẫy CK',
    question: 'Sau khi lập đa thức P(t) theo biến t = (x − x₀)/h, công thức tính đạo hàm y′(x) từ P′(t) là:',
    options: ["y'(x) ≈ P'(t)", "y'(x) ≈ h·P'(t)", "y'(x) ≈ P'(t) / h", "y'(x) ≈ P'(t) / h²"],
    answer: 2,
    explanation: "Theo quy tắc đạo hàm hàm hợp: dt/dx = 1/h ⇒ y'(x) ≈ dP/dx = P'(t)·(dt/dx) = P'(t) / h. Quên chia h là lỗi mất điểm rất phổ biến!"
  },
  {
    id: 'ck-int-04', topic: 'interp', source: 'Tổng hợp bẫy CK',
    question: 'Khi nào nên ưu tiên chọn đa thức nội suy Newton LÙI thay vì Newton tiến?',
    options: [
      'Khi điểm cần tính x nằm gần đầu bảng (gần x₀)',
      'Khi điểm cần tính x nằm gần cuối bảng (gần xₙ)',
      'Khi các mốc không cách đều',
      'Khi số lượng mốc lớn hơn 5'
    ],
    answer: 1,
    explanation: 'Newton lùi khai triển từ xₙ với t = (x − xₙ)/h ∈ (−1, 0), giúp các số hạng bậc cao nhỏ nhất khi x gần xₙ (sai số phần dư nhỏ & dễ tính).'
  },
  {
    id: 'ck-int-05', topic: 'interp', source: 'Tổng hợp bẫy CK',
    question: 'Công thức đạo hàm 3 điểm cận trái tại x₀ với bước lưới đều h là:',
    options: [
      '(y₁ − y₀) / h',
      '(−3y₀ + 4y₁ − y₂) / (2h)',
      '(y₀ − 4y₁ + 3y₂) / (2h)',
      '(y₂ − y₀) / (2h)'
    ],
    answer: 1,
    explanation: 'Cận trái dùng (−3, +4, −1)/(2h); trung tâm dùng (−1, 0, +1)/(2h); cận phải dùng (+1, −4, +3)/(2h). Cả 3 đều có độ chính xác bậc O(h²)!'
  },
  // --- LEAST SQUARES ---
  {
    id: 'ck-lsq-01', topic: 'lsq', source: 'Tổng hợp bẫy CK',
    question: 'Trong đề CK 2019.1, cần tìm y = ae^(bx) nhưng TOÀN BỘ giá trị yᵢ trong bảng đều ÂM (yᵢ < 0). Cách tuyến tính hóa đúng là:',
    options: [
      'Đặt Y = ln|y| rồi kết luận a = e^A (dương)',
      'Đặt Y = ln(−y) = ln(−a) + bx = A + bx, sau đó trả lại a = −e^A (âm)',
      'Không tồn tại hàm thực nghiệm vì ln không nhận số âm',
      'Cộng thêm hằng số lớn cho y dương rồi lấy ln'
    ],
    answer: 1,
    explanation: 'Vì e^(bx) > 0 mà y < 0 nên bắt buộc a < 0. Nhân (−1) hai vế được −y = (−a)e^(bx) > 0 → ln(−y) = ln(−a) + bx → a = −e^A!'
  },
  {
    id: 'ck-lsq-02', topic: 'lsq', source: 'Tổng hợp bẫy CK',
    question: 'Để tuyến tính hóa hàm thực nghiệm y = (ax + b)⁻¹ (CK 2023.2 Đề 1), ta biến đổi thành:',
    options: ['Y = ln y = −ax − b', 'Y = 1/y = ax + b', 'Y = y·x = a + bx', 'Y = √y = ax + b'],
    answer: 1,
    explanation: 'Nghịch đảo 2 vế cho 1/y = ax + b — là hàm tuyến tính trực tiếp theo (x, 1) với Y = 1/y!'
  },
  {
    id: 'ck-lsq-03', topic: 'lsq', source: 'Tổng hợp bẫy CK',
    question: 'Với hàm y = ae^(bx) + 0.5 (CK 2025.1 Đề 1), phép đặt Y đúng trước khi giải hệ phương trình chuẩn là:',
    options: ['Y = ln(y) − 0.5', 'Y = ln(y + 0.5)', 'Y = ln(y − 0.5)', 'Y = ln(y) / 0.5'],
    answer: 2,
    explanation: 'Phải chuyển hằng số +0.5 sang vế trái trước (y − 0.5 = ae^(bx)) rồi mới lấy logarit tự nhiên hai vế: Y = ln(y − 0.5) = ln a + bx.'
  },
  {
    id: 'ck-lsq-04', topic: 'lsq', source: 'Tổng hợp bẫy CK',
    question: 'Đường thực nghiệm tìm bởi phương pháp bình phương tối thiểu có bắt buộc đi qua mọi điểm (xᵢ, yᵢ) trong bảng không?',
    options: [
      'Có, giống đa thức nội suy',
      'Không, nó chỉ cực tiểu hóa tổng bình phương độ lệch ∑(f(xᵢ) − yᵢ)²',
      'Chỉ khi n ≥ 5',
      'Chỉ khi dữ liệu cách đều'
    ],
    answer: 1,
    explanation: 'Phân biệt rõ: Nội suy đi QUA chính xác mọi điểm (khi số liệu chính xác); Bình phương tối thiểu (xấp xỉ) chỉ làm nhỏ nhất tổng bình phương sai lệch (dùng cho số liệu thực nghiệm có nhiễu!).'
  },
  // --- INTEGRAL ---
  {
    id: 'ck-intg-01', topic: 'integral', source: 'Tổng hợp bẫy CK',
    question: 'Điều kiện bắt buộc để áp dụng công thức Simpson trên n đoạn chia bằng nhau là:',
    options: ['n là số nguyên tố', 'n là số nguyên dương CHẴN', 'n ≥ 10', 'f(x) luôn dương'],
    answer: 1,
    explanation: 'Simpson ghép từng cặp 2 đoạn liên tiếp để xấp xỉ bằng 1 parabol bậc 2, nên số đoạn chia n BẮT BUỘC phải là số chẵn (n = 2m).'
  },
  {
    id: 'ck-intg-02', topic: 'integral', source: 'Tổng hợp bẫy CK',
    question: 'Trong công thức đánh giá sai số của Hình thang và Simpson, bậc của bước lưới h lần lượt là:',
    options: ['O(h) và O(h²)', 'O(h²) và O(h⁴)', 'O(h²) và O(h³)', 'O(h³) và O(h⁴)'],
    answer: 1,
    explanation: 'Hình thang: ΔI ≤ M₂(b−a)h²/12 → bậc O(h²). Simpson: ΔI ≤ M₄(b−a)h⁴/180 → bậc O(h⁴) (mẫu số 12 và 180 rất hay thi!).'
  },
  {
    id: 'ck-intg-03', topic: 'integral', source: 'Tổng hợp bẫy CK',
    question: 'Công thức Simpson với n = 6 đoạn (y₀, y₁, …, y₆) nhân hệ số 4 cho nhóm giá trị nào?',
    options: ['y₀, y₂, y₄, y₆', 'y₁, y₃, y₅ (chỉ số LẺ)', 'y₂, y₄ (chỉ số chẵn trong)', 'y₁, y₂, y₃, y₄, y₅'],
    answer: 1,
    explanation: 'I ≈ (h/3)[y₀ + y₆ + 4(y₁ + y₃ + y₅) + 2(y₂ + y₄)]. Hai mút hệ số 1, chỉ số LẺ hệ số 4, chỉ số CHẴN bên trong hệ số 2.'
  },
  // --- ODE ---
  {
    id: 'ck-ode-01', topic: 'ode', source: 'Tổng hợp bẫy CK',
    question: 'Để giải phương trình vi phân cấp 2 y″ = g(x, y, y′) bằng Euler hoặc RK4, bước đầu tiên là:',
    options: [
      'Tích phân trực tiếp 2 lần bằng Simpson',
      'Đặt ẩn phụ z = y′ để chuyển thành hệ 2 PT bậc 1: y′ = z, z′ = g(x, y, z)',
      'Đổi biến t = x/h',
      'Lấy đạo hàm thêm 1 lần'
    ],
    answer: 1,
    explanation: 'Mọi bài toán Cauchy bậc 2 đều được quy về hệ bậc 1 (y′, z′) với kᵢ ứng với y và lᵢ ứng với z = y′.'
  },
  {
    id: 'ck-ode-02', topic: 'ode', source: 'Tổng hợp bẫy CK',
    question: 'Sai số toàn cục của Euler hiện, Euler cải tiến (hình thang) và RK4 lần lượt có bậc:',
    options: ['O(h), O(h²), O(h⁴)', 'O(h²), O(h³), O(h⁴)', 'O(h), O(h³), O(h⁵)', 'O(h), O(h²), O(h³)'],
    answer: 0,
    explanation: 'Euler hiện: bậc 1 O(h); Euler cải tiến (Heun / hình thang): bậc 2 O(h²); Runge-Kutta cổ điển RK4: bậc 4 O(h⁴)!'
  },
  {
    id: 'ck-ode-03', topic: 'ode', source: 'Tổng hợp bẫy CK',
    question: 'Công thức Euler ẩn áp dụng cho y′(x) = f(x, y) là:',
    options: [
      'y_{k+1} = y_k + h·f(x_k, y_k)',
      'y_{k+1} = y_k + h·f(x_{k+1}, y_{k+1})',
      'y_{k+1} = y_k + (h/2)[f(x_k, y_k) + f(x_{k+1}, y_k*)]',
      'y_{k+1} = y_k + h·f(x_k + h/2, y_k)'
    ],
    answer: 1,
    explanation: 'Euler ẩn đánh giá f tại điểm mới (x_{k+1}, y_{k+1}) nên cần giải phương trình ẩn tìm y_{k+1} (như CK 2023.2: y′ = x(y+1)).'
  },
  {
    id: 'ck-ode-04', topic: 'ode', source: 'Tổng hợp bẫy CK',
    question: 'Trong công thức RK4: y_{k+1} = y_k + (1/6)(k₁ + 2k₂ + 2k₃ + k₄), biểu thức đúng của k₂ là:',
    options: [
      'k₂ = h·f(x_k + h, y_k + k₁)',
      'k₂ = h·f(x_k + h/2, y_k + k₁/2)',
      'k₂ = h·f(x_k + h/2, y_k + k₁)',
      'k₂ = (h/2)·f(x_k + h/2, y_k + k₁/2)'
    ],
    answer: 1,
    explanation: 'Cả k₁, k₂, k₃, k₄ đều nhân đủ h ở ngoài! k₂ và k₃ lấy ở điểm giữa x_k + h/2 với bước thử y_k + k₁/2 và y_k + k₂/2.'
  },
  {
    id: 'ck-ode-05', topic: 'ode', source: 'Tổng hợp bẫy CK',
    question: 'Trong công thức Euler cải tiến (hình thang) cho hệ x′ = f(t,x,y), y′ = g(t,x,y), bước hiệu chỉnh x_{k+1} dùng:',
    options: [
      'x_{k+1} = x_k + h·f(t_{k+1}, x_k*, y_k*)',
      'x_{k+1} = x_k + (h/2)·[f(t_k, x_k, y_k) + f(t_{k+1}, x_k*, y_k*)]',
      'x_{k+1} = x_k + (h/2)·[f(t_k, x_k, y_k) + f(t_k, x_k*, y_k*)]',
      'x_{k+1} = (x_k + x_k*)/2'
    ],
    answer: 1,
    explanation: 'Trung bình độ dốc tại đầu đoạn (t_k, x_k, y_k) và độ dốc dự báo tại cuối đoạn (t_{k+1}, x_k*, y_k*) — nhớ phải dùng t_{k+1}, KHÔNG giữ t_k!'
  }
]);
