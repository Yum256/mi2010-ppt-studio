// Manifest 19 đề thi cuối kỳ MI2010/MI2110 (2018.1 → 2025.2)
window.PPT_EXAMS = [
  { id: '2025.2-d1', term: '2025.2', paper: 'Đề 1', code: 'MI2010', date: '06/07/2026', note: 'Có ảnh lời giải mẫu FaMI Rebel Club', isSample: true, topics: ['nonlinear','linear','interp','integral','ode','errors'] },
  { id: '2025.1-d1', term: '2025.1', paper: 'Đề 1', code: 'MI2010', note: '5 câu × 2đ', topics: ['linear','interp','lsq','integral','ode'] },
  { id: '2025.1-d2', term: '2025.1', paper: 'Đề 2', code: 'MI2010', note: '5 câu × 2đ', topics: ['linear','interp','lsq','integral','ode'] },
  { id: '2024.2-d1', term: '2024.2', paper: 'Đề 1', code: 'MI2010', note: '5 câu (1-3-2-2-2)', topics: ['errors','interp','lsq','integral','ode'] },
  { id: '2024.1-d1', term: '2024.1', paper: 'Đề 1', code: 'MI2010', note: '5 câu × 2đ', topics: ['nonlinear','linear','interp','integral','errors'] },
  { id: '2024.1-d2', term: '2024.1', paper: 'Đề 2', code: 'MI2010', note: '5 câu × 2đ', topics: ['nonlinear','linear','interp','integral','errors'] },
  { id: '2023.2-d1', term: '2023.2', paper: 'Đề 1', code: 'MI2010', note: '6 câu (có Euler ẩn)', topics: ['nonlinear','lsq','interp','integral','ode'] },
  { id: '2023.2-d2', term: '2023.2', paper: 'Đề 2', code: 'MI2010', note: '6 câu (có Euler ẩn)', topics: ['nonlinear','lsq','interp','integral','ode'] },
  { id: '2023.1-d1', term: '2023.1', paper: 'Đề 1', code: 'MI2010', note: '5 câu × 2đ', topics: ['lsq','interp','nonlinear','ode','linear'] },
  { id: '2023.1-d2', term: '2023.1', paper: 'Đề 2', code: 'MI2010', note: '5 câu × 2đ (Newton lùi)', topics: ['lsq','interp','nonlinear','ode','linear'] },
  { id: '2022.2-d1', term: '2022.2', paper: 'Đề I', code: 'MI2010', note: '5 câu × 2đ', topics: ['lsq','interp','integral','ode','nonlinear'] },
  { id: '2022.1',    term: '2022.1', paper: 'Đề chính', code: 'MI2110', note: '6 câu (có lặp đơn)', topics: ['nonlinear','lsq','interp','integral','ode'] },
  { id: '2021.2',    term: '2021.2', paper: 'Đề chính', code: 'MI2110', note: '5 câu × 2đ', topics: ['interp','lsq','nonlinear','integral','ode'] },
  { id: '2020.1-d1', term: '2020.1', paper: 'Đề I', code: 'MI2010', note: '5 câu × 2đ', topics: ['lsq','interp','linear','ode','integral'] },
  { id: '2020.1-d2', term: '2020.1', paper: 'Đề II', code: 'MI2010', note: '5 câu × 2đ', topics: ['lsq','interp','linear','ode','integral'] },
  { id: '2019.1-d1', term: '2019.1', paper: 'Đề I', code: 'MI2010', note: '6 câu (bẫy y < 0)', topics: ['nonlinear','lsq','interp','integral','ode'] },
  { id: '2019.1-d2', term: '2019.1', paper: 'Đề II', code: 'MI2010', note: '6 câu (bẫy y < 0)', topics: ['nonlinear','lsq','interp','integral','ode'] },
  { id: '2018.1-d1', term: '2018.1', paper: 'Đề I', code: 'MI2010', note: '6 câu (nghịch đảo lặp)', topics: ['interp','lsq','nonlinear','integral','ode','linear'] },
  { id: '2018.1-d2', term: '2018.1', paper: 'Đề II', code: 'MI2010', note: '6 câu (nghịch đảo lặp)', topics: ['interp','lsq','nonlinear','integral','ode','linear'] }
];

window.PPT_FREQ_MATRIX = [
  { topic: 'interp',   name: 'Nội suy & Đạo hàm số',     count: 19, total: 19, highlight: '100% đề CK (Newton tiến/lùi + Bảng tích S, Lagrange, đạo hàm 3 điểm)' },
  { topic: 'ode',      name: 'Bài toán Cauchy (ODE)',    count: 17, total: 19, highlight: 'RK4 (1D/2D), Euler cải tiến (hình thang), Euler hiện & Euler ẩn' },
  { topic: 'lsq',      name: 'Bình phương tối thiểu',    count: 15, total: 19, highlight: 'ae^(bx)±c, ax^b, b(x−1)^a, ax²+b/x, (ax+b)⁻¹ — hay có bẫy y < 0' },
  { topic: 'integral', name: 'Tích phân số',             count: 15, total: 19, highlight: 'Hình thang & Simpson + tìm n tối thiểu (M₂, M₄)' },
  { topic: 'nonlinear',name: 'PT phi tuyến f(x) = 0',    count: 14, total: 19, highlight: 'Tiếp tuyến Newton, Dây cung, Chia đôi, Lặp đơn & sơ đồ khối' },
  { topic: 'linear',   name: 'Hệ TT & Jacobi',           count: 11, total: 19, highlight: 'Jacobi chéo trội hàng/cột (q, λ, n tiên nghiệm, hậu nghiệm)' },
  { topic: 'errors',   name: 'Sai số & Chuẩn véc-tơ',    count: 4,  total: 19, highlight: 'Đề mới 2024–2025 quay lại (Δz hàm nhiều biến, phân phối sai số, ΔS)' }
];
