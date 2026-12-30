// Auto-generated & verified interactive numerical drills
window.PPT_DRILLS = [
  {
    "id": "dr-20252-c1",
    "topic": "nonlinear",
    "difficulty": "Trọng tâm 2025.2",
    "source": "CK 2025.2 Đề 1 Câu 1",
    "title": "Điền bảng lặp Tiếp tuyến: 2x² − 3ln x − 4 = 0",
    "description": "Cho khoảng cách ly nghiệm (1.5; 2.0), f'(x) = 4x − 3/x > 0, f''(x) = 4 + 3/x² > 0. Tìm x₀, m₁, M₂, hệ số M₂/(2m₁) và 2 bước lặp Newton.",
    "formulaHint": "Chọn x₀ thỏa f(x₀)·f''(x₀) > 0. Hậu nghiệm: Δxₙ = [M₂/(2m₁)]·|xₙ − xₙ₋₁|².",
    "trap": "M₂ = max|f''| đạt tại x = 1.5 (vì 4 + 3/x² nghịch biến!), KHÔNG phải tại x = 2.",
    "fields": [
      {
        "label": "Điểm xuất phát x₀",
        "placeholder": "1.5 hoặc 2",
        "value": 2,
        "tol": 0.000001
      },
      {
        "label": "m₁ = min |f'(x)|",
        "placeholder": "số thực",
        "value": 4,
        "tol": 0.00001
      },
      {
        "label": "M₂ = max |f''(x)|",
        "placeholder": "VD: 5.3333333",
        "value": 5.333333333333333,
        "tol": 0.0001
      },
      {
        "label": "Hệ số M₂/(2m₁)",
        "placeholder": "VD: 0.6666667",
        "value": 0.6666666666666666,
        "tol": 0.0001
      },
      {
        "label": "k=0: x₁",
        "placeholder": "7 chữ số",
        "value": 1.704529467950744,
        "tol": 0.000005
      },
      {
        "label": "k=0: Δx₁",
        "placeholder": "7 chữ số",
        "value": 0.05820189020631365,
        "tol": 0.000005
      },
      {
        "label": "k=1: x₂",
        "placeholder": "7 chữ số",
        "value": 1.6628193287726207,
        "tol": 0.000005
      },
      {
        "label": "k=1: Δx₂",
        "placeholder": "7 chữ số",
        "value": 0.0011598238068389363,
        "tol": 0.000005
      }
    ]
  },
  {
    "id": "dr-20252-c2",
    "topic": "linear",
    "difficulty": "Trọng tâm 2025.2",
    "source": "CK 2025.2 Đề 1 Câu 2",
    "title": "Điền thông số & bảng lặp Jacobi 4×4",
    "description": "Với ma trận A = [[10,-1,2,1],[1,20,-1,2],[2,3,20,1],[-1,2,3,10]], b = [1,4,6,4]ᵀ, x⁽⁰⁾ = [0.1,0.2,0.3,0.4]ᵀ (chéo trội hàng).",
    "formulaHint": "q = max_i (∑_{j≠i} |a_ij| / |a_ii|); λ = 1; n ≥ ln(ε(1−q)/‖x₁−x₀‖∞) / ln(q).",
    "trap": "Ở hàng 4, ∑|a₄ⱼ| = 1+2+3 = 6 → q = 6/10 = 0.6. Đừng quên làm tròn LÊN n = 12!",
    "fields": [
      {
        "label": "Hệ số co q",
        "placeholder": "0.x",
        "value": 0.6,
        "tol": 0.000001
      },
      {
        "label": "Hệ số hậu nghiệm λq/(1−q)",
        "placeholder": "số thực",
        "value": 1.5,
        "tol": 0.000001
      },
      {
        "label": "x₁[1]",
        "placeholder": "x₁ thành phần 1",
        "value": 0.020000000000000004,
        "tol": 0.00001
      },
      {
        "label": "x₁[2]",
        "placeholder": "x₁ thành phần 2",
        "value": 0.17,
        "tol": 0.00001
      },
      {
        "label": "‖x₁ − x₀‖∞",
        "placeholder": "số thực",
        "value": 0.12,
        "tol": 0.00001
      },
      {
        "label": "Δx₁ (hậu nghiệm)",
        "placeholder": "số thực",
        "value": 0.17999999999999997,
        "tol": 0.00001
      },
      {
        "label": "Δx₂ (hậu nghiệm)",
        "placeholder": "số thực",
        "value": 0.03149999999999999,
        "tol": 0.00001
      },
      {
        "label": "Số bước n tối thiểu (ε=10⁻³)",
        "placeholder": "số nguyên",
        "value": 12,
        "tol": 1e-9
      }
    ]
  },
  {
    "id": "dr-20252-c3",
    "topic": "interp",
    "difficulty": "Trọng tâm 2025.2",
    "source": "CK 2025.2 Đề 1 Câu 3",
    "title": "Đường chéo sai phân Newton tiến & tích phân Simpson",
    "description": "Cho bảng x = [1, 1.5, 2, 2.5, 3, 3.5, 4], y = [0, 0.811, 1.386, 1.833, 2.198, 2.506, 2.772]. Điền đường chéo sai phân tiến Δᵏy₀, f(1.8) và Simpson.",
    "formulaHint": "t = (x − x₀)/h = (1.8 − 1)/0.5 = 1.6. Simpson: (h/3)[y₀ + y₆ + 4(lẻ) + 2(chẵn)].",
    "trap": "Cẩn thận dấu âm ở SP2, SP4, SP6! SP6 = 0.011 − 0.041 = −0.030 (không phải −0.032).",
    "fields": [
      {
        "label": "SP1 đầu (Δy₀)",
        "placeholder": "số thực",
        "value": 0.811,
        "tol": 0.0001
      },
      {
        "label": "SP2 đầu (Δ²y₀)",
        "placeholder": "số thực",
        "value": -0.2360000000000002,
        "tol": 0.0001
      },
      {
        "label": "SP3 đầu (Δ³y₀)",
        "placeholder": "số thực",
        "value": 0.10800000000000043,
        "tol": 0.0001
      },
      {
        "label": "SP4 đầu (Δ⁴y₀)",
        "placeholder": "số thực",
        "value": -0.06200000000000072,
        "tol": 0.0001
      },
      {
        "label": "SP5 đầu (Δ⁵y₀)",
        "placeholder": "số thực",
        "value": 0.041000000000000925,
        "tol": 0.0001
      },
      {
        "label": "SP6 đầu (Δ⁶y₀)",
        "placeholder": "số thực",
        "value": -0.030000000000000693,
        "tol": 0.0001
      },
      {
        "label": "f(1.8) ≈ p(1.6)",
        "placeholder": "7 chữ số",
        "value": 1.175395584,
        "tol": 0.00005
      },
      {
        "label": "Simpson I (6 đoạn)",
        "placeholder": "số thực",
        "value": 5.09,
        "tol": 0.0001
      }
    ]
  },
  {
    "id": "dr-20252-c4",
    "topic": "ode",
    "difficulty": "Trọng tâm 2025.2",
    "source": "CK 2025.2 Đề 1 Câu 4",
    "title": "Bảng Euler hiện & Hình thang cho hệ (x′, y′)",
    "description": "Hệ x' = t+x+y, y' = xy+2x+1 với x(1)=2, y(1)=−2, h=0.1. Tính x, y tại t = 1.1 và t = 1.2.",
    "formulaHint": "Dự báo x* = x_k + h·f(t_k, x_k, y_k). Hiệu chỉnh: x_{k+1} = x_k + (h/2)[f_k + f(t_{k+1}, x*, y*)].",
    "trap": "Khi tính f(t_{k+1}, x*, y*), phải thay t_{k+1} = 1.1 (ở bước 0) và 1.2 (ở bước 1), KHÔNG giữ t_k cũ!",
    "fields": [
      {
        "label": "Euler hiện: x(1.1)",
        "placeholder": "số thực",
        "value": 2.1,
        "tol": 0.00001
      },
      {
        "label": "Euler hiện: y(1.1)",
        "placeholder": "số thực",
        "value": -1.9,
        "tol": 0.00001
      },
      {
        "label": "Euler hiện: x(1.2)",
        "placeholder": "số thực",
        "value": 2.23,
        "tol": 0.00001
      },
      {
        "label": "Euler hiện: y(1.2)",
        "placeholder": "số thực",
        "value": -1.779,
        "tol": 0.00001
      },
      {
        "label": "Hình thang: x₁ (t=1.1)",
        "placeholder": "số thực",
        "value": 2.115,
        "tol": 0.00001
      },
      {
        "label": "Hình thang: y₁ (t=1.1)",
        "placeholder": "số thực",
        "value": -1.8895,
        "tol": 0.00001
      },
      {
        "label": "Hình thang: x₂ (t=1.2)",
        "placeholder": "7 chữ số",
        "value": 2.2653460375,
        "tol": 0.000005
      },
      {
        "label": "Hình thang: y₂ (t=1.2)",
        "placeholder": "7 chữ số",
        "value": -1.751532814791875,
        "tol": 0.000005
      }
    ]
  },
  {
    "id": "dr-20252-c5",
    "topic": "errors",
    "difficulty": "Cơ bản",
    "source": "CK 2025.2 Đề 1 Câu 5",
    "title": "Sai số diện tích hình vuông & hình tròn nội tiếp",
    "description": "Hình vuông cạnh a = 20 ± 0.1 cm, hình tròn nội tiếp đường kính a, quy ước π = 3.14.",
    "formulaHint": "S_v = a², ΔS_v = 2|a|Δa. S_c = (π/4)a², ΔS_c = (π/2)|a|Δa.",
    "trap": "Đường kính hình tròn là a (KHÔNG phải bán kính là a!). Bán kính r = a/2.",
    "fields": [
      {
        "label": "S_v (cm²)",
        "placeholder": "số thực",
        "value": 400,
        "tol": 0.000001
      },
      {
        "label": "ΔS_v (cm²)",
        "placeholder": "số thực",
        "value": 4,
        "tol": 0.000001
      },
      {
        "label": "δS_v (%)",
        "placeholder": "số %",
        "value": 1,
        "tol": 0.000001
      },
      {
        "label": "S_c (cm²)",
        "placeholder": "số thực",
        "value": 314,
        "tol": 0.000001
      },
      {
        "label": "ΔS_c bỏ qua Δπ (cm²)",
        "placeholder": "số thực",
        "value": 3.14,
        "tol": 0.0001
      },
      {
        "label": "δS_c bỏ qua Δπ (%)",
        "placeholder": "số %",
        "value": 1,
        "tol": 0.0001
      }
    ]
  },
  {
    "id": "dr-20251-lsq",
    "topic": "lsq",
    "difficulty": "Trung bình",
    "source": "CK 2025.1 Đề 1 Câu 3",
    "title": "Hệ chuẩn bình phương tối thiểu: y = ae^(bx) + 0.5",
    "description": "Bảng: x=[1, 1.1, 1.2, 1.3, 1.4, 1.5], y=[3.7, 4.0, 4.4, 4.8, 5.4, 5.8]. Đặt Y = ln(y − 0.5) = A + bx.",
    "formulaHint": "Hệ chuẩn: nA + (∑x)b = ∑Y; (∑x)A + (∑x²)b = ∑xY. Sau đó a = e^A.",
    "trap": "Đừng quên trừ 0.5 TRƯỚC khi lấy ln, và nhớ lấy exp(A) để ra a!",
    "fields": [
      {
        "label": "∑x",
        "placeholder": "số thực",
        "value": 7.5,
        "tol": 0.0001
      },
      {
        "label": "∑x²",
        "placeholder": "số thực",
        "value": 9.55,
        "tol": 0.0001
      },
      {
        "label": "∑ln(y−0.5)",
        "placeholder": "số thực",
        "value": 8.492447379810823,
        "tol": 0.001
      },
      {
        "label": "∑x·ln(y−0.5)",
        "placeholder": "số thực",
        "value": 10.797050986423006,
        "tol": 0.001
      },
      {
        "label": "Hệ số A = ln a",
        "placeholder": "số thực",
        "value": 0.11903817049603087,
        "tol": 0.001
      },
      {
        "label": "a = e^A",
        "placeholder": "số thực",
        "value": 1.1264129132074117,
        "tol": 0.001
      },
      {
        "label": "b",
        "placeholder": "số thực",
        "value": 1.037095780911302,
        "tol": 0.001
      }
    ]
  },
  {
    "id": "dr-20251-simp",
    "topic": "integral",
    "difficulty": "Trung bình",
    "source": "CK 2025.1 Đề 1 Câu 4",
    "title": "Bảng Simpson & sai số: I = ∫₀¹ x²eˣ dx (h = 0.25)",
    "description": "Tính các giá trị y₀..y₄, giá trị gần đúng I và sai số trên [0,1] với h = 0.25.",
    "formulaHint": "I ≈ (h/3)[y₀ + y₄ + 4(y₁+y₃) + 2y₂]. ΔI ≤ M₄(b−a)h⁴/180.",
    "trap": "Nhớ hệ số 4 cho chỉ số LẺ (y₁, y₃) và 2 cho chỉ số CHẴN (y₂). (x²eˣ)⁽⁴⁾ = (x²+8x+12)eˣ.",
    "fields": [
      {
        "label": "y₁ = f(0.25)",
        "placeholder": "số thực",
        "value": 0.08025158854298384,
        "tol": 0.0001
      },
      {
        "label": "y₂ = f(0.50)",
        "placeholder": "số thực",
        "value": 0.41218031767503205,
        "tol": 0.0001
      },
      {
        "label": "y₃ = f(0.75)",
        "placeholder": "số thực",
        "value": 1.1908125093446296,
        "tol": 0.0001
      },
      {
        "label": "y₄ = f(1.00)",
        "placeholder": "số thực",
        "value": 2.718281828459045,
        "tol": 0.0001
      },
      {
        "label": "I (Simpson)",
        "placeholder": "số thực",
        "value": 0.7189082379466303,
        "tol": 0.0001
      },
      {
        "label": "M₄ = 21e",
        "placeholder": "số thực",
        "value": 57.08391839763995,
        "tol": 0.001
      },
      {
        "label": "Sai số ΔI",
        "placeholder": "số thực",
        "value": 0.0012388003124487836,
        "tol": 0.00001
      }
    ]
  },
  {
    "id": "dr-20232-diff",
    "topic": "interp",
    "difficulty": "Trung bình",
    "source": "CK 2023.2 Đề 1 Câu 5",
    "title": "Đạo hàm số: Trung tâm & 3 điểm biên",
    "description": "Bảng: x=[2.0, 2.2, 2.4, 2.6, 2.8], y=[29.5562, 43.6811, 63.4935, 91.0149, 128.9260].",
    "formulaHint": "Cận trái: (−3y₀+4y₁−y₂)/(2h). Trung tâm: (y_{i+1}−y_{i−1})/(2h). Cận phải: (y₂−4y₃+3y₄)/(2h).",
    "trap": "Mẫu số LUÔN là 2h (= 0.4), KHÔNG phải h (= 0.2)!",
    "fields": [
      {
        "label": "y'(2.0) — 3 điểm trái",
        "placeholder": "số thực",
        "value": 56.40574999999997,
        "tol": 0.001
      },
      {
        "label": "y'(2.2) — trung tâm",
        "placeholder": "số thực",
        "value": 84.84324999999991,
        "tol": 0.001
      },
      {
        "label": "y'(2.4) — trung tâm",
        "placeholder": "số thực",
        "value": 118.33449999999989,
        "tol": 0.001
      },
      {
        "label": "y'(2.6) — trung tâm",
        "placeholder": "số thực",
        "value": 163.58124999999984,
        "tol": 0.001
      },
      {
        "label": "y'(2.8) — 3 điểm phải",
        "placeholder": "số thực",
        "value": 215.5297499999997,
        "tol": 0.001
      }
    ]
  },
  {
    "id": "dr-20241-sec",
    "topic": "nonlinear",
    "difficulty": "Trung bình",
    "source": "CK 2024.1 Đề 1 Câu 1",
    "title": "Dây cung: x⁵ − x − 1 = 0 trên [1, 1.2]",
    "description": "Xác định m₁, M₁, điểm cố định d, điểm đầu x₀ và 2 bước đầu x₁, x₂.",
    "formulaHint": "f(1)=-1<0, f(1.2)>0, f''>0 → f(d)f''(d)>0 cho d=1.2, x₀=1. x_{k+1} = x_k − f(x_k)(x_k−d)/(f(x_k)−f(d)).",
    "trap": "Đừng nhầm chốt d với điểm đầu x₀! Nếu chọn ngược (d=1), dãy hội tụ vẫn đơn điệu nhưng sai phía Fourier.",
    "fields": [
      {
        "label": "Chốt cố định d",
        "placeholder": "1 hoặc 1.2",
        "value": 1.2,
        "tol": 0.000001
      },
      {
        "label": "Điểm đầu x₀",
        "placeholder": "1 hoặc 1.2",
        "value": 1,
        "tol": 0.000001
      },
      {
        "label": "m₁ = min |f'|",
        "placeholder": "số thực",
        "value": 4,
        "tol": 0.0001
      },
      {
        "label": "M₁ = max |f'|",
        "placeholder": "số thực",
        "value": 9.367999999999999,
        "tol": 0.001
      },
      {
        "label": "x₁",
        "placeholder": "7 chữ số",
        "value": 1.1552409339294585,
        "tol": 0.0001
      },
      {
        "label": "x₂",
        "placeholder": "7 chữ số",
        "value": 1.1665633675214904,
        "tol": 0.0001
      }
    ]
  },
  {
    "id": "dr-20242-rk4",
    "topic": "ode",
    "difficulty": "Nâng cao",
    "source": "CK 2024.2 Đề 1 Câu 5",
    "title": "Bước 1 RK4 hệ 2 PT: y″ = y′x + 2x + 1",
    "description": "Đặt z = y′, y(1)=1, z(1)=0, h=0.2. Tính k₁, l₁, k₂, l₂, k₃, l₃, k₄, l₄ và y(1.2).",
    "formulaHint": "k₁ = h·z; l₁ = h·g(x,y,z). Bước giữa dùng x+h/2, y+k₁/2, z+l₁/2.",
    "trap": "Hệ số 1/6·(k₁+2k₂+2k₃+k₄) áp dụng cho CẢ k và l. Ở bài này k₁ = 0.2·0 = 0 nhưng l₁ ≠ 0!",
    "fields": [
      {
        "label": "k₁",
        "placeholder": "số thực",
        "value": 0,
        "tol": 0.00001
      },
      {
        "label": "l₁",
        "placeholder": "số thực",
        "value": 0.6000000000000001,
        "tol": 0.00001
      },
      {
        "label": "k₂",
        "placeholder": "số thực",
        "value": 0.06000000000000001,
        "tol": 0.00001
      },
      {
        "label": "l₂",
        "placeholder": "số thực",
        "value": 0.7060000000000001,
        "tol": 0.00001
      },
      {
        "label": "k₃",
        "placeholder": "số thực",
        "value": 0.07060000000000001,
        "tol": 0.00001
      },
      {
        "label": "l₃",
        "placeholder": "số thực",
        "value": 0.7176600000000001,
        "tol": 0.00001
      },
      {
        "label": "k₄",
        "placeholder": "số thực",
        "value": 0.14353200000000002,
        "tol": 0.00001
      },
      {
        "label": "y(1.2)",
        "placeholder": "số thực",
        "value": 1.0674553333333334,
        "tol": 0.0001
      }
    ]
  },
  {
    "id": "dr-20232-imp",
    "topic": "ode",
    "difficulty": "Trung bình",
    "source": "CK 2023.2 Đề 1 Câu 6a",
    "title": "Euler ẩn: y′ = x(y + 1), y(1) = 3, h = 0.1",
    "description": "Biến đổi công thức Euler ẩn y_{k+1} = y_k + h·x_{k+1}(y_{k+1}+1) để giải y(1.1) và y(1.2).",
    "formulaHint": "y_{k+1} = (y_k + h·x_{k+1}) / (1 − h·x_{k+1}).",
    "trap": "Dùng x_{k+1} (= 1.1 ở bước đầu, 1.2 ở bước sau), KHÔNG dùng x_k!",
    "fields": [
      {
        "label": "y(1.1) — Euler ẩn",
        "placeholder": "7 chữ số",
        "value": 3.49438202247191,
        "tol": 0.0001
      },
      {
        "label": "y(1.2) — Euler ẩn",
        "placeholder": "7 chữ số",
        "value": 4.107252298263534,
        "tol": 0.0001
      }
    ]
  },
  {
    "id": "dr-20222-nmin",
    "topic": "integral",
    "difficulty": "Trung bình",
    "source": "CK 2022.2 Đề I Câu 3",
    "title": "Tìm M₂ & số đoạn n tối thiểu (7 chữ số đáng tin)",
    "description": "Tích phân ∫₋₁⁰ 1.5e^{−(x+1)²} dx bằng hình thang, đạt 7 chữ số đáng tin sau dấu phẩy (Δ ≤ 0.5×10⁻⁷).",
    "formulaHint": "f''(x) = 3(2(x+1)² − 1)e^{−(x+1)²}. Giải M₂(b−a)³/(12n²) ≤ 0.5×10⁻⁷.",
    "trap": "7 chữ số đáng tin sau dấu phẩy nghĩa là ε = 0.5×10⁻⁷ (KHÔNG phải 10⁻⁷)!",
    "fields": [
      {
        "label": "M₂ = max |f''(x)|",
        "placeholder": "số thực",
        "value": 3,
        "tol": 0.0001
      },
      {
        "label": "ΔI khi n = 10",
        "placeholder": "số thực",
        "value": 0.0025,
        "tol": 0.00001
      },
      {
        "label": "n tối thiểu (ε = 0.5×10⁻⁷)",
        "placeholder": "số nguyên",
        "value": 2237,
        "tol": 1e-9
      }
    ]
  },
  {
    "id": "dr-20191-neg",
    "topic": "lsq",
    "difficulty": "Bẫy đề thi",
    "source": "CK 2019.1 Đề I Câu 2",
    "title": "Bẫy dấu âm: y = ae^(bx) với y < 0",
    "description": "Toàn bộ yᵢ < 0 nên phải đặt ln(−y) = ln(−a) + bx! Điền A, a (có dấu âm!) và b.",
    "formulaHint": "A = ln(−a) → a = −e^A.",
    "trap": "Đáp số a PHẢI mang dấu âm! Quên dấu trừ là mất nửa số điểm.",
    "fields": [
      {
        "label": "A = ln(−a)",
        "placeholder": "số thực",
        "value": -1.8236516458011571,
        "tol": 0.001
      },
      {
        "label": "a = −e^A",
        "placeholder": "số âm!",
        "value": -0.16143516923465484,
        "tol": 0.001
      },
      {
        "label": "b",
        "placeholder": "số thực",
        "value": 1.6042290110186452,
        "tol": 0.001
      }
    ]
  },
  {
    "id": "dr-20242-err",
    "topic": "errors",
    "difficulty": "Cơ bản",
    "source": "CK 2024.2 Đề 1 Câu 1",
    "title": "Sai số hàm 2 biến: z = x²cos(y)",
    "description": "Với x = 0.5 ± 0.01, y = 0.2 ± 0.02 (radian), tính các đạo hàm riêng và sai số tuyệt đối Δz.",
    "formulaHint": "Δz = |∂z/∂x|·Δx + |∂z/∂y|·Δy (y luôn dùng radian!).",
    "trap": "Để máy tính ở chế độ Radian (R) khi bấm cos(0.2) và sin(0.2)!",
    "fields": [
      {
        "label": "|∂z/∂x| = |2x cos y|",
        "placeholder": "số thực",
        "value": 0.9800665778412416,
        "tol": 0.0001
      },
      {
        "label": "|∂z/∂y| = |x² sin y|",
        "placeholder": "số thực",
        "value": 0.049667332698765304,
        "tol": 0.0001
      },
      {
        "label": "Δz",
        "placeholder": "7 chữ số",
        "value": 0.010794012432387722,
        "tol": 0.00001
      }
    ]
  }
];
