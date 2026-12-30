// MI2010 Phương Pháp Tính — Core Numerical Engine (UMD-style: works in browser + Node.js)
// Implements exact HUST / FaMI Rebel Club conventions:
// - Difference tables, Bảng tích S (Horner matrix), Newton Forward/Backward/Lagrange
// - Root finding: Bisection, Secant (Dây cung), Newton-Raphson (Tiếp tuyến), Fixed-Point
// - Linear systems: Jacobi (row/col dominant check, q, lambda, prior & post-hoc errors), Gauss-Seidel
// - Least squares: linearized models (y=ae^{bx}+c, y=ax^b, y=b(x-1)^a, y=ax^2+b/x, y=ax+b/x^2, y=(ax+b)^-1, y=ax^2+b, y=ax^3+b)
// - Quadrature: Trapezoidal, Simpson (plus error bounds & min n)
// - ODE Cauchy: Euler explicit, Euler implicit, Improved Euler (Trapezoidal/Heun), RK4 (1D & 2D system)
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MathEngine = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function fmt(n, digits = 7) {
    if (!Number.isFinite(n)) return 'NaN';
    const clean = Math.abs(n) < Math.pow(10, -(digits + 4)) ? 0 : n;
    return clean.toFixed(digits);
  }

  function fmtTrim(n, digits = 7) {
    if (!Number.isFinite(n)) return 'NaN';
    const s = fmt(n, digits);
    return s.includes('.') ? s.replace(/\.?0+$/, '') || '0' : s;
  }

  // Matrix & Vector Norms
  function normInfVec(v) { return Math.max(...v.map(x => Math.abs(x))); }
  function norm1Vec(v) { return v.reduce((s, x) => s + Math.abs(x), 0); }
  function norm2Vec(v) { return Math.sqrt(v.reduce((s, x) => s + x * x, 0)); }

  function matVec(A, x) {
    return A.map(row => row.reduce((s, a, j) => s + a * x[j], 0));
  }
  function vecAdd(a, b) { return a.map((v, i) => v + b[i]); }
  function vecSub(a, b) { return a.map((v, i) => v - b[i]); }

  // Safe small math parser for Calculator UI (no eval of arbitrary JS!)
  const FUNC_MAP = {
    ln: 'Math.log', log: 'Math.log', log10: 'Math.log10',
    exp: 'Math.exp', sqrt: 'Math.sqrt', cbrt: 'Math.cbrt',
    abs: 'Math.abs', sin: 'Math.sin', cos: 'Math.cos', tan: 'Math.tan',
    pi: 'Math.PI', e: 'Math.E'
  };

  function compileExpr(exprStr, vars = ['x']) {
    let s = String(exprStr || '').trim()
      .replace(/−/g, '-')
      .replace(/×/g, '*')
      .replace(/·/g, '*')
      .replace(/÷/g, '/')
      .replace(/\^/g, '**');
    // Protect log10 identifier before inserting implicit multiplication
    s = s.replace(/(?<![a-zA-Z])log10\s*\(/gi, '__L10__(');
    // Implicit multiplication BEFORE substituting Math.*
    s = s.replace(/(\d)(?=__L10__|(?:ln|log|exp|sqrt|cbrt|abs|sin|cos|tan|pi|e)\b|[xyt(])/gi, '$1*');
    s = s.replace(/(\))(?=\d|[a-zA-Z(])/g, '$1*');
    s = s.replace(/__L10__\(/g, 'Math.log10(');
    s = s.replace(/\b(ln|log|exp|sqrt|cbrt|abs|sin|cos|tan|pi|e)\b/gi, (tok) => FUNC_MAP[tok.toLowerCase()] || tok);
    // Reject unsafe tokens (also allow scientific notation digits & Math.* identifiers only)
    const stripped = s.replace(/Math\.(log10|log|exp|sqrt|cbrt|abs|sin|cos|tan|PI|E)/g, '');
    const allowed = new RegExp(`^[0-9+\\-*/().,\\s${vars.join('')}]+$`);
    if (!allowed.test(stripped)) {
      throw new Error(`Biểu thức chứa ký tự không hợp lệ: "${exprStr}"`);
    }
    return new Function(...vars, `"use strict"; return (${s});`);
  }

  // Numerical derivatives (for Calculator convenience)
  function numDeriv1(f, x, h = 1e-6) {
    return (f(x + h) - f(x - h)) / (2 * h);
  }
  function numDeriv2(f, x, h = 1e-4) {
    return (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
  }
  function numDeriv4(f, x, h = 1e-2) {
    return (f(x + 2 * h) - 4 * f(x + h) + 6 * f(x) - 4 * f(x - h) + f(x - 2 * h)) / Math.pow(h, 4);
  }

  function sampleMaxAbs(fn, a, b, samples = 2000) {
    let mx = -Infinity, mxAt = a;
    let mn = Infinity, mnAt = a;
    for (let i = 0; i <= samples; i++) {
      const x = a + (b - a) * (i / samples);
      const val = Math.abs(fn(x));
      if (!Number.isFinite(val)) continue;
      if (val > mx) { mx = val; mxAt = x; }
      if (val < mn) { mn = val; mnAt = x; }
    }
    return { max: mx, maxAt: mxAt, min: mn, minAt: mnAt };
  }

  // ---------------- 1. Polynomial & Horner Utilities ----------------
  // Product table S (Bảng tích S chuẩn FaMI Rebel Club):
  // Given roots [a_0, a_1, ..., a_{m-1}], computes rows for ∏_{j=0}^{n} (t - a_j)
  // Row n has coeffs of t^m ... t^0 (highest degree on left, matching FaMI table).
  function buildProductTable(roots) {
    const m = roots.length;
    const width = m + 1;
    // Start row before index 0: [0, ..., 0, 1] represents constant 1
    let prev = new Array(width).fill(0);
    prev[width - 1] = 1;
    const rows = [];
    // Include row "-1" (constant 1) at top for display clarity
    for (let n = 0; n < m; n++) {
      const a = roots[n];
      const cur = new Array(width).fill(0);
      // s(n, k) = s(n-1, k+1) - a_n * s(n-1, k)  (with index k from left 0..m)
      for (let k = 0; k < width; k++) {
        const right = k + 1 < width ? prev[k + 1] : 0;
        cur[k] = right - a * prev[k];
      }
      rows.push({ a, coeffs: cur.slice() });
      prev = cur;
    }
    // Also build matrix S matching D^T * S * (t^m, ..., t, 1)^T:
    // Row 0 = [0, ..., 0, 1] (deg 0), row j = coeffs of ∏_{i=0}^{j-1}(t - a_i)
    const S = [];
    const r0 = new Array(width).fill(0);
    r0[width - 1] = 1;
    S.push(r0);
    for (const r of rows) S.push(r.coeffs);
    return { roots, rows, S, width };
  }

  function evalPolyDesc(coeffs, x) {
    let val = 0;
    for (const c of coeffs) val = val * x + c;
    return val;
  }

  function derivPolyDesc(coeffs) {
    const deg = coeffs.length - 1;
    if (deg <= 0) return [0];
    return coeffs.slice(0, deg).map((c, i) => c * (deg - i));
  }

  function polyMultiplyByLinearDesc(coeffs, root) {
    // Multiplies polynomial (desc order) by (x - root)
    const out = new Array(coeffs.length + 1).fill(0);
    for (let i = 0; i < coeffs.length; i++) {
      out[i] += coeffs[i];
      out[i + 1] -= root * coeffs[i];
    }
    return out;
  }

  function polyDivByLinearHorner(coeffs, root) {
    // Synthetic division by (x - root)
    const q = new Array(coeffs.length - 1).fill(0);
    let acc = 0;
    for (let i = 0; i < coeffs.length - 1; i++) {
      acc = acc * root + coeffs[i];
      q[i] = acc;
    }
    const rem = acc * root + coeffs[coeffs.length - 1];
    return { q, rem };
  }

  // ---------------- 2. Lagrange Interpolation ----------------
  function lagrangeInterp(xs, ys) {
    const n = xs.length;
    const total = new Array(n).fill(0);
    const basis = [];
    for (let i = 0; i < n; i++) {
      let poly = [1];
      let denom = 1;
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        poly = polyMultiplyByLinearDesc(poly, xs[j]);
        denom *= (xs[i] - xs[j]);
      }
      const scale = ys[i] / denom;
      const term = poly.map(c => c * scale);
      for (let k = 0; k < n; k++) total[k] += term[k];
      basis.push({ i, xi: xs[i], yi: ys[i], denom, scale, numPoly: poly, termPoly: term });
    }
    return {
      xs, ys, coeffsDesc: total, basis,
      eval: (x) => evalPolyDesc(total, x),
      derivCoeffsDesc: derivPolyDesc(total),
      evalDeriv: (x) => evalPolyDesc(derivPolyDesc(total), x)
    };
  }

  // ---------------- 3. Newton Equispaced (Forward & Backward) ----------------
  function finiteDiffTable(xs, ys) {
    const n = ys.length;
    // Lower-triangular style matching FaMI Rebel Club (SP1..SP_{n-1})
    const cols = [ys.slice()];
    for (let k = 1; k < n; k++) {
      const prev = cols[k - 1];
      const col = new Array(n).fill(null);
      for (let i = k; i < n; i++) {
        col[i] = prev[i] - prev[i - 1];
      }
      cols.push(col);
    }
    return cols; // cols[k][i] = Δ^k y_{i-k}
  }

  function factorial(n) {
    let f = 1;
    for (let i = 2; i <= n; i++) f *= i;
    return f;
  }

  function newtonForwardEqui(xs, ys) {
    const n = xs.length;
    const h = xs[1] - xs[0];
    const diffCols = finiteDiffTable(xs, ys);
    // Diagonal entries: diffCols[k][k] = Δ^k y_0
    const deltas = diffCols.map((col, k) => col[k]);
    const D = deltas.map((d, k) => d / factorial(k));
    // Build product table for roots [0, 1, 2, ..., n-2] (so p(t) uses 1, t, t(t-1), ...)
    const roots = [];
    for (let k = 0; k < n - 1; k++) roots.push(k);
    const prodTable = buildProductTable(roots);
    // coeffsDesc of p(t) = D^T * S
    const coeffsDesc = new Array(n).fill(0);
    for (let j = 0; j < n; j++) {
      for (let c = 0; c < n; c++) {
        coeffsDesc[c] += D[j] * prodTable.S[j][c];
      }
    }
    const derivT = derivPolyDesc(coeffsDesc);
    return {
      mode: 'forward', xs, ys, h, x0: xs[0], diffCols, deltas, D, prodTable,
      coeffsDesc, derivTCoeffs: derivT,
      evalT: (t) => evalPolyDesc(coeffsDesc, t),
      evalX: (x) => evalPolyDesc(coeffsDesc, (x - xs[0]) / h),
      evalDerivX: (x) => evalPolyDesc(derivT, (x - xs[0]) / h) / h,
      evalDerivT: (t) => evalPolyDesc(derivT, t) / h
    };
  }

  function newtonBackwardEqui(xs, ys) {
    const n = xs.length;
    const h = xs[1] - xs[0];
    const diffCols = finiteDiffTable(xs, ys);
    // Bottom row entries: diffCols[k][n-1] = ∇^k y_{n-1}
    const nablas = diffCols.map(col => col[n - 1]);
    const D = nablas.map((d, k) => d / factorial(k));
    // For t = (x - x_{n-1}) / h: products are t, t(t+1), t(t+1)(t+2), ... → roots [0, -1, -2, ...]
    const roots = [];
    for (let k = 0; k < n - 1; k++) roots.push(-k);
    const prodTable = buildProductTable(roots);
    const coeffsDesc = new Array(n).fill(0);
    for (let j = 0; j < n; j++) {
      for (let c = 0; c < n; c++) {
        coeffsDesc[c] += D[j] * prodTable.S[j][c];
      }
    }
    const derivT = derivPolyDesc(coeffsDesc);
    return {
      mode: 'backward', xs, ys, h, x0: xs[n - 1], diffCols, nablas, D, prodTable,
      coeffsDesc, derivTCoeffs: derivT,
      evalT: (t) => evalPolyDesc(coeffsDesc, t),
      evalX: (x) => evalPolyDesc(coeffsDesc, (x - xs[n - 1]) / h),
      evalDerivX: (x) => evalPolyDesc(derivT, (x - xs[n - 1]) / h) / h,
      evalDerivT: (t) => evalPolyDesc(derivT, t) / h
    };
  }

  // Newton Non-Equispaced (Divided Differences)
  function dividedDiffTable(xs, ys) {
    const n = xs.length;
    const cols = [ys.slice()];
    for (let k = 1; k < n; k++) {
      const prev = cols[k - 1];
      const col = new Array(n).fill(null);
      for (let i = k; i < n; i++) {
        col[i] = (prev[i] - prev[i - 1]) / (xs[i] - xs[i - k]);
      }
      cols.push(col);
    }
    return cols;
  }

  function newtonGeneral(xs, ys, mode = 'forward') {
    const n = xs.length;
    const ox = mode === 'backward' ? xs.slice().reverse() : xs.slice();
    const oy = mode === 'backward' ? ys.slice().reverse() : ys.slice();
    const divCols = dividedDiffTable(ox, oy);
    const D = divCols.map((col, k) => col[k]);
    const prodTable = buildProductTable(ox.slice(0, n - 1));
    const coeffsDesc = new Array(n).fill(0);
    for (let j = 0; j < n; j++) {
      for (let c = 0; c < n; c++) coeffsDesc[c] += D[j] * prodTable.S[j][c];
    }
    return {
      mode, xs: ox, ys: oy, divCols, D, prodTable, coeffsDesc,
      eval: (x) => evalPolyDesc(coeffsDesc, x)
    };
  }

  // ---------------- 4. Nonlinear Equations ----------------
  function bisection(f, a, b, opts = {}) {
    const eps = opts.eps ?? null;
    const maxIter = opts.maxIter ?? 40;
    const rows = [];
    let lo = a, hi = b;
    let fa = f(lo), fb = f(hi);
    for (let n = 1; n <= maxIter; n++) {
      const mid = (lo + hi) / 2;
      const fm = f(mid);
      const err = (b - a) / Math.pow(2, n);
      const sign = fm > 0 ? '+' : (fm < 0 ? '-' : '0');
      rows.push({ n, a: lo, b: hi, mid, fm, sign, err });
      if (eps !== null && err <= eps) break;
      if (fm === 0) break;
      if (fa * fm < 0) { hi = mid; fb = fm; }
      else { lo = mid; fa = fm; }
    }
    return { a, b, eps, rows, root: rows[rows.length - 1]?.mid, finalErr: rows[rows.length - 1]?.err };
  }

  function secantChord(f, a, b, d, x0, m1, M1, opts = {}) {
    // Dây cung (False position with fixed endpoint d)
    const eps = opts.eps ?? null;
    const maxIter = opts.maxIter ?? 30;
    const errMode = opts.errMode || 'posthoc'; // 'posthoc' or 'fval'
    const fd = f(d);
    const rows = [];
    let prev = x0;
    for (let k = 0; k < maxIter; k++) {
      const fp = f(prev);
      const next = prev - fp * (prev - d) / (fp - fd);
      const fn = f(next);
      const errPost = ((M1 - m1) / m1) * Math.abs(next - prev);
      const errF = Math.abs(fn) / m1;
      const err = errMode === 'fval' ? errF : errPost;
      rows.push({ k, xPrev: prev, xNext: next, fx: fn, errPost, errF, err });
      prev = next;
      if (eps !== null && err <= eps) break;
    }
    return { a, b, d, x0, m1, M1, rows, root: prev, finalErr: rows[rows.length - 1]?.err };
  }

  function newtonRaphson(f, df, x0, m1, M2, opts = {}) {
    const eps = opts.eps ?? null;
    const maxIter = opts.maxIter ?? 20;
    const errMode = opts.errMode || 'posthoc'; // 'posthoc' or 'fval'
    const rows = [];
    let prev = x0;
    const coeff = M2 / (2 * m1);
    for (let k = 0; k < maxIter; k++) {
      const fp = f(prev);
      const dfp = df(prev);
      const next = prev - fp / dfp;
      const errPost = coeff * Math.pow(next - prev, 2);
      const errF = Math.abs(f(next)) / m1;
      const err = errMode === 'fval' ? errF : errPost;
      rows.push({ k, xPrev: prev, fPrev: fp, dfPrev: dfp, xNext: next, errPost, errF, err });
      prev = next;
      if (eps !== null && err <= eps) break;
    }
    return { x0, m1, M2, coeff, rows, root: prev, finalErr: rows[rows.length - 1]?.err };
  }

  function fixedPoint1D(phi, x0, q, opts = {}) {
    const eps = opts.eps ?? null;
    const maxIter = opts.maxIter ?? 50;
    const rows = [];
    let prev = x0;
    for (let k = 0; k < maxIter; k++) {
      const next = phi(prev);
      const diff = Math.abs(next - prev);
      const errPost = (q / (1 - q)) * diff;
      rows.push({ k, xPrev: prev, xNext: next, diff, errPost });
      prev = next;
      if (eps !== null && errPost <= eps) break;
    }
    const dx1 = rows.length ? rows[0].diff : 0;
    const nPrior = (eps !== null && dx1 > 0 && q > 0 && q < 1)
      ? Math.ceil(Math.log(eps * (1 - q) / dx1) / Math.log(q))
      : null;
    return { x0, q, rows, root: prev, finalErr: rows[rows.length - 1]?.errPost, nPrior };
  }

  // ---------------- 5. Linear Systems (Jacobi / Simple Iteration) ----------------
  function checkDominance(A) {
    const n = A.length;
    const rowChecks = [];
    const colChecks = [];
    let rowDom = true, colDom = true;
    for (let i = 0; i < n; i++) {
      const diag = Math.abs(A[i][i]);
      let rowOff = 0, colOff = 0;
      for (let j = 0; j < n; j++) {
        if (i !== j) {
          rowOff += Math.abs(A[i][j]);
          colOff += Math.abs(A[j][i]);
        }
      }
      const rOk = diag > rowOff;
      const cOk = diag > colOff;
      if (!rOk) rowDom = false;
      if (!cOk) colDom = false;
      rowChecks.push({ i: i + 1, diag, offSum: rowOff, ratio: rowOff / diag, ok: rOk });
      colChecks.push({ j: i + 1, diag, offSum: colOff, ratio: colOff / diag, ok: cOk });
    }
    const qRow = Math.max(...rowChecks.map(r => r.ratio));
    const qCol = Math.max(...colChecks.map(c => c.ratio));
    const diagVals = A.map((r, i) => Math.abs(r[i]));
    const lambdaCol = Math.max(...diagVals) / Math.min(...diagVals);
    return { rowDom, colDom, rowChecks, colChecks, qRow, qCol, lambdaRow: 1, lambdaCol };
  }

  function jacobiSolve(A, b, x0, opts = {}) {
    const n = A.length;
    const mode = opts.mode || 'row'; // 'row' or 'col'
    const eps = opts.eps ?? null;
    const maxIter = opts.maxIter ?? 25;
    const dom = checkDominance(A);
    const T = A.map((row, i) => row.map((_, j) => i === j ? 1 / A[i][i] : 0));
    const B = A.map((row, i) => row.map((v, j) => i === j ? 0 : -v / A[i][i]));
    const d = b.map((v, i) => v / A[i][i]);
    const q = mode === 'row' ? dom.qRow : dom.qCol;
    const lambda = mode === 'row' ? 1 : dom.lambdaCol;
    const postFactor = (lambda * q) / (1 - q);

    const rows = [];
    let xPrev = x0.slice();
    for (let k = 0; k < maxIter; k++) {
      const xNext = vecAdd(matVec(B, xPrev), d);
      const diffVec = vecSub(xNext, xPrev);
      const diffNorm = mode === 'row' ? normInfVec(diffVec) : norm1Vec(diffVec);
      const errPost = postFactor * diffNorm;
      rows.push({ k, xNext, diffNorm, errPost });
      xPrev = xNext;
      if (eps !== null && errPost <= eps) break;
    }
    const x1Diff = rows.length ? rows[0].diffNorm : 0;
    let nPrior = null;
    let nPriorReal = null;
    if (eps !== null && q > 0 && q < 1 && x1Diff > 0) {
      nPriorReal = Math.log((eps * (1 - q)) / (lambda * x1Diff)) / Math.log(q);
      nPrior = Math.ceil(nPriorReal);
    }
    return { A, b, x0, mode, dom, T, B, d, q, lambda, postFactor, rows, xFinal: xPrev, nPrior, nPriorReal };
  }

  function simpleIterLinear(B, d, x0, opts = {}) {
    const mode = opts.mode || 'inf'; // 'inf' or '1'
    const n = B.length;
    let q = 0;
    if (mode === 'inf') {
      q = Math.max(...B.map(r => r.reduce((s, v) => s + Math.abs(v), 0)));
    } else {
      for (let j = 0; j < n; j++) {
        let s = 0;
        for (let i = 0; i < n; i++) s += Math.abs(B[i][j]);
        if (s > q) q = s;
      }
    }
    const maxIter = opts.maxIter ?? 10;
    const postFactor = q / (1 - q);
    const rows = [];
    let prev = x0.slice();
    for (let k = 0; k < maxIter; k++) {
      const next = vecAdd(matVec(B, prev), d);
      const diffVec = vecSub(next, prev);
      const diffNorm = mode === 'inf' ? normInfVec(diffVec) : norm1Vec(diffVec);
      const errPost = postFactor * diffNorm;
      rows.push({ k, xNext: next, diffNorm, errPost });
      prev = next;
    }
    return { B, d, x0, mode, q, postFactor, rows, xFinal: prev };
  }

  // ---------------- 6. Least Squares ----------------
  function leastSquares2(xs, ys, phi1, phi2, transformY = (y) => y, label1 = 'φ₁(x)', label2 = 'φ₂(x)') {
    const n = xs.length;
    const u = xs.map(x => phi1(x));
    const v = xs.map(x => phi2(x));
    const Y = ys.map((y, i) => transformY(y, xs[i]));
    let s11 = 0, s12 = 0, s22 = 0, t1 = 0, t2 = 0;
    const rows = [];
    for (let i = 0; i < n; i++) {
      s11 += u[i] * u[i];
      s12 += u[i] * v[i];
      s22 += v[i] * v[i];
      t1 += u[i] * Y[i];
      t2 += v[i] * Y[i];
      rows.push({ i: i + 1, x: xs[i], y: ys[i], u: u[i], v: v[i], Y: Y[i], u2: u[i]*u[i], uv: u[i]*v[i], v2: v[i]*v[i], uY: u[i]*Y[i], vY: v[i]*Y[i] });
    }
    const det = s11 * s22 - s12 * s12;
    const c1 = (t1 * s22 - s12 * t2) / det;
    const c2 = (s11 * t2 - t1 * s12) / det;
    return { n, label1, label2, rows, s11, s12, s22, t1, t2, det, c1, c2 };
  }

  // ---------------- 7. Numerical Integration ----------------
  function trapezoidal(f, a, b, n) {
    const h = (b - a) / n;
    const pts = [];
    let sumMid = 0;
    for (let i = 0; i <= n; i++) {
      const x = a + i * h;
      const y = f(x);
      pts.push({ i, x, y });
      if (i > 0 && i < n) sumMid += y;
    }
    const I = (h / 2) * (pts[0].y + pts[n].y + 2 * sumMid);
    return { a, b, n, h, pts, sumMid, I };
  }

  function simpson(f, a, b, n) {
    if (n % 2 !== 0) throw new Error('Simpson yêu cầu số đoạn chia n chẵn!');
    const h = (b - a) / n;
    const pts = [];
    let sumOdd = 0, sumEven = 0;
    for (let i = 0; i <= n; i++) {
      const x = a + i * h;
      const y = f(x);
      pts.push({ i, x, y });
      if (i > 0 && i < n) {
        if (i % 2 === 1) sumOdd += y;
        else sumEven += y;
      }
    }
    const I = (h / 3) * (pts[0].y + pts[n].y + 4 * sumOdd + 2 * sumEven);
    return { a, b, n, h, pts, sumOdd, sumEven, I };
  }

  function simpsonFromTable(xs, ys) {
    const n = xs.length - 1;
    if (n % 2 !== 0) throw new Error('Simpson yêu cầu số đoạn chia n chẵn!');
    const h = (xs[n] - xs[0]) / n;
    let sumOdd = 0, sumEven = 0;
    for (let i = 1; i < n; i++) {
      if (i % 2 === 1) sumOdd += ys[i];
      else sumEven += ys[i];
    }
    const I = (h / 3) * (ys[0] + ys[n] + 4 * sumOdd + 2 * sumEven);
    return { h, n, sumOdd, sumEven, I };
  }

  // ---------------- 8. Numerical Differentiation ----------------
  function numDiffTable(xs, ys) {
    const n = xs.length;
    const h = xs[1] - xs[0];
    const results = [];
    for (let i = 0; i < n; i++) {
      const row = { i, x: xs[i], y: ys[i] };
      if (i + 2 < n) row.fwd3 = (-3 * ys[i] + 4 * ys[i + 1] - ys[i + 2]) / (2 * h);
      if (i - 1 >= 0 && i + 1 < n) row.central = (ys[i + 1] - ys[i - 1]) / (2 * h);
      if (i - 2 >= 0) row.bwd3 = (ys[i - 2] - 4 * ys[i - 1] + 3 * ys[i]) / (2 * h);
      results.push(row);
    }
    return { h, results };
  }

  // ---------------- 9. Cauchy ODE Solvers ----------------
  function eulerExplicit1D(f, x0, y0, h, steps) {
    const rows = [];
    let x = x0, y = y0;
    for (let k = 0; k < steps; k++) {
      const fk = f(x, y);
      const yNext = y + h * fk;
      rows.push({ k, x, y, fk, xNext: x + h, yNext });
      x = +(x + h).toFixed(10);
      y = yNext;
    }
    return rows;
  }

  function eulerHeun1D(f, x0, y0, h, steps) {
    const rows = [];
    let x = x0, y = y0;
    for (let k = 0; k < steps; k++) {
      const f1 = f(x, y);
      const yStar = y + h * f1;
      const xNext = +(x + h).toFixed(10);
      const f2 = f(xNext, yStar);
      const yNext = y + (h / 2) * (f1 + f2);
      rows.push({ k, x, y, f1, yStar, f2, xNext, yNext });
      x = xNext; y = yNext;
    }
    return rows;
  }

  function rk4_1D(f, x0, y0, h, steps) {
    const rows = [];
    let x = x0, y = y0;
    for (let k = 0; k < steps; k++) {
      const k1 = h * f(x, y);
      const k2 = h * f(x + h / 2, y + k1 / 2);
      const k3 = h * f(x + h / 2, y + k2 / 2);
      const k4 = h * f(x + h, y + k3);
      const dy = (k1 + 2 * k2 + 2 * k3 + k4) / 6;
      const xNext = +(x + h).toFixed(10);
      const yNext = y + dy;
      rows.push({ k, x, y, k1, k2, k3, k4, dy, xNext, yNext });
      x = xNext; y = yNext;
    }
    return rows;
  }

  function eulerExplicit2D(f, g, t0, x0, y0, h, steps) {
    const rows = [];
    let t = t0, x = x0, y = y0;
    for (let k = 0; k < steps; k++) {
      const fk = f(t, x, y), gk = g(t, x, y);
      const xNext = x + h * fk, yNext = y + h * gk;
      const tNext = +(t + h).toFixed(10);
      rows.push({ k, t, x, y, fk, gk, tNext, xNext, yNext });
      t = tNext; x = xNext; y = yNext;
    }
    return rows;
  }

  function eulerHeun2D(f, g, t0, x0, y0, h, steps) {
    const rows = [];
    let t = t0, x = x0, y = y0;
    for (let k = 0; k < steps; k++) {
      const f1 = f(t, x, y), g1 = g(t, x, y);
      const xStar = x + h * f1, yStar = y + h * g1;
      const tNext = +(t + h).toFixed(10);
      const f2 = f(tNext, xStar, yStar), g2 = g(tNext, xStar, yStar);
      const xNext = x + (h / 2) * (f1 + f2);
      const yNext = y + (h / 2) * (g1 + g2);
      rows.push({ k, t, x, y, f1, g1, xStar, yStar, f2, g2, tNext, xNext, yNext });
      t = tNext; x = xNext; y = yNext;
    }
    return rows;
  }

  function rk4_2D(f, g, t0, x0, y0, h, steps) {
    const rows = [];
    let t = t0, x = x0, y = y0;
    for (let k = 0; k < steps; k++) {
      const k1 = h * f(t, x, y);
      const l1 = h * g(t, x, y);
      const k2 = h * f(t + h / 2, x + k1 / 2, y + l1 / 2);
      const l2 = h * g(t + h / 2, x + k1 / 2, y + l1 / 2);
      const k3 = h * f(t + h / 2, x + k2 / 2, y + l2 / 2);
      const l3 = h * g(t + h / 2, x + k2 / 2, y + l2 / 2);
      const k4 = h * f(t + h, x + k3, y + l3);
      const l4 = h * g(t + h, x + k3, y + l3);
      const dx = (k1 + 2 * k2 + 2 * k3 + k4) / 6;
      const dy = (l1 + 2 * l2 + 2 * l3 + l4) / 6;
      const tNext = +(t + h).toFixed(10);
      const xNext = x + dx, yNext = y + dy;
      rows.push({ k, t, x, y, k1, l1, k2, l2, k3, l3, k4, l4, dx, dy, tNext, xNext, yNext });
      t = tNext; x = xNext; y = yNext;
    }
    return rows;
  }

  // Note: Implicit Euler for linear y'(x) = a(x)*y + b(x):
  // y_{k+1} = (y_k + h*b(x_{k+1})) / (1 - h*a(x_{k+1}))
  // General implicit Euler solver using fixed-point iteration
  function eulerImplicit1D(f, x0, y0, h, steps, solveExact = null) {
    const rows = [];
    let x = x0, y = y0;
    for (let k = 0; k < steps; k++) {
      const xNext = +(x + h).toFixed(10);
      let yNext;
      if (solveExact) {
        yNext = solveExact(xNext, y, h);
      } else {
        // Fixed-point iteration y = y_k + h*f(x_{k+1}, y)
        let cur = y + h * f(x, y);
        for (let it = 0; it < 50; it++) {
          const nxt = y + h * f(xNext, cur);
          if (Math.abs(nxt - cur) < 1e-13) { cur = nxt; break; }
          cur = nxt;
        }
        yNext = cur;
      }
      rows.push({ k, x, y, xNext, yNext });
      x = xNext; y = yNext;
    }
    return rows;
  }

  return {
    fmt, fmtTrim, compileExpr, factorial,
    normInfVec, norm1Vec, norm2Vec, matVec, vecAdd, vecSub,
    numDeriv1, numDeriv2, numDeriv4, sampleMaxAbs,
    buildProductTable, evalPolyDesc, derivPolyDesc, polyMultiplyByLinearDesc, polyDivByLinearHorner,
    lagrangeInterp, finiteDiffTable, dividedDiffTable, newtonForwardEqui, newtonBackwardEqui, newtonGeneral,
    bisection, secantChord, newtonRaphson, fixedPoint1D,
    checkDominance, jacobiSolve, simpleIterLinear,
    leastSquares2,
    trapezoidal, simpson, simpsonFromTable,
    numDiffTable,
    eulerExplicit1D, eulerHeun1D, rk4_1D,
    eulerExplicit2D, eulerHeun2D, rk4_2D, eulerImplicit1D
  };
});
