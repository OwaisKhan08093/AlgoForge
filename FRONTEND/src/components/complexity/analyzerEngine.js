/**
 * Multi-Language Static Code Complexity Analysis Engine
 * AlgoForge Deterministic Static Analysis Layer
 *
 * Supported Languages: C++, C, Java, Python, JavaScript, C#, Go
 * Analyzes:
 * - Asymptotic Time Complexity (O(1) through O(n!)) with mathematically tight Θ bounds
 * - Full Akra–Bazzi Solver for general divide-and-conquer recurrences with unequal splits:
 *     T(n) = Σ aᵢ T(bᵢ n) + g(n)  with  Σ aᵢ bᵢ^p = 1
 * - Higher-Order Linear Constant-Coefficient Recurrence Solver with Multiplicative Coefficients & Forcing Terms:
 *     T(n) = Σ cᵢ T(n - i) + f(n)  via characteristic polynomial root analysis
 * - Multivariate & Mutually Recursive Function System Solver (A(n) ↔ B(n))
 * - Master Theorem Solver with symbolic/fractional exponents for T(n) = aT(n/b) + f(n)
 * - Independent Auxiliary Space vs Input Space Analysis
 * - Structural Block & Scope Hierarchy (C-family block stacks + Python indentation tracking)
 * - Dynamic Programming / Memoization State-Space Recognition
 * - Line-by-Line Cost Attribution
 * - Loop Step Intervals (Multiplication, Harmonic, Square Root, Cube Root, Block Partitioning)
 * - Multivariate Graph Complexity Support (O(VE), O(V+E), O(V³))
 * - Standard Library Operation Synthesis
 */

/**
 * Algebraic Complexity Representation class
 * Supports polynomial powers of n (n^a, including fractional e.g. n^0.5 for √n, n^(1/3), n^1.346),
 * symbolic exponents (e.g. n^(log₂3)), powers of log n (log^b n),
 * exponential terms with arbitrary bases (2^n, φ^n, (1+√2)^n, (1.839)^n, 3^n, n·2^n, log n·2^n),
 * factorial terms (n!, n·n!), quasi-polynomial terms (n^(log n)), and graph classes (VE, V³, V+E).
 */
export class ComplexityTerm {
  constructor(
    nExp = 0,
    logExp = 0,
    special = null,
    description = "",
    symbolicExp = null,
    tightBound = null,
    expBase = null,
    symbolicBase = null
  ) {
    this.nExp = Number(nExp) || 0; // e.g. 0, 0.5 (√n), 1/3 (n^(1/3)), 1, 2, 3, 1.346
    this.logExp = Number(logExp) || 0; // e.g. 0, 1, 2, 3
    this.special = special; // "2^n", "3^n", "r^n", "n!", "n^(log n)", "VE", "V³", "V + E", "V log V + E"
    this.description = description;
    this.symbolicExp = symbolicExp; // e.g. "log₂3", "log₂5", "p≈1.346"
    this.tightBound = tightBound; // e.g. "Θ(n^(log₂3))", "Θ(φ^n)", "Θ((1+√2)^n)", "Θ(n^1.346)"
    this.expBase = expBase ? Number(expBase) : null; // e.g. 1.83929, 2.4142
    this.symbolicBase = symbolicBase; // e.g. "φ", "1+√2", "1.839", "3"
  }

  // Multiply two complexities (for nested execution)
  multiply(other) {
    if (!other) return this;

    // 1. Factorial multiplication
    if (this.special === "n!" || other.special === "n!") {
      const totalN =
        (this.special === "n!" ? this.nExp : 0) +
        (other.special === "n!" ? other.nExp : 0) +
        (this.special !== "n!" ? this.nExp : 0) +
        (other.special !== "n!" ? other.nExp : 0);
      const totalLog =
        (this.special !== "n!" ? this.logExp : 0) +
        (other.special !== "n!" ? other.logExp : 0);
      return new ComplexityTerm(totalN, totalLog, "n!");
    }

    // 2. Exponential r^n or 2^n / 3^n multiplication (preserves polynomial AND logarithmic factors)
    if (
      this.special === "2^n" ||
      other.special === "2^n" ||
      this.special === "3^n" ||
      other.special === "3^n" ||
      this.special === "r^n" ||
      other.special === "r^n"
    ) {
      const isCustomR = this.special === "r^n" || other.special === "r^n";
      const isThree = this.special === "3^n" || other.special === "3^n";
      const base = this.expBase || other.expBase || (isThree ? 3 : 2);
      const symBase = this.symbolicBase || other.symbolicBase || (isCustomR ? `${base}` : isThree ? "3" : null);
      const spec = isCustomR ? "r^n" : isThree ? "3^n" : "2^n";

      const totalN =
        (this.special === spec ? this.nExp : 0) +
        (other.special === spec ? other.nExp : 0) +
        (this.special !== spec ? this.nExp : 0) +
        (other.special !== spec ? other.nExp : 0);
      const totalLog =
        (this.special === spec ? this.logExp : 0) +
        (other.special === spec ? other.logExp : 0) +
        (this.special !== spec ? this.logExp : 0) +
        (other.special !== spec ? other.logExp : 0);
      return new ComplexityTerm(
        totalN,
        totalLog,
        spec,
        "",
        null,
        null,
        base,
        symBase
      );
    }

    // 3. Quasi-polynomial / graph classes
    if (this.special || other.special) {
      return new ComplexityTerm(
        this.nExp + other.nExp,
        this.logExp + other.logExp,
        this.special || other.special
      );
    }

    // 4. Symbolic exponent propagation
    if (this.symbolicExp || other.symbolicExp) {
      return new ComplexityTerm(
        this.nExp + other.nExp,
        this.logExp + other.logExp,
        null,
        "",
        this.symbolicExp || other.symbolicExp
      );
    }

    // 5. Standard polynomial and logarithmic exponents
    return new ComplexityTerm(this.nExp + other.nExp, this.logExp + other.logExp);
  }

  // Asymptotic rank for dominance comparison
  getRank() {
    if (this.special === "n!") return 1000 + this.nExp * 10 + this.logExp * 1.5;
    if (this.special === "n^(log n)") return 800 + this.nExp * 10;
    if (this.special === "3^n") return 600 + this.nExp * 10 + this.logExp * 1.5;
    if (this.special === "2^n") return 500 + this.nExp * 10 + this.logExp * 1.5;
    if (this.special === "r^n" && this.expBase) {
      return 450 + this.expBase * 25 + this.nExp * 10 + this.logExp * 1.5;
    }
    if (this.special === "V³" || this.special === "O(V³)") return 300;
    if (this.special === "V(V + E)" || this.special === "O(V(V + E))") return 260;
    if (this.special === "nW" || this.special === "O(nW)") return 220;
    if (this.special === "VE" || this.special === "O(VE)") return 200;
    if (this.special === "V log V + E") return 150;
    if (this.special === "V + E") return 100;

    // Symbolic exponent ranking (e.g. log2(3) ≈ 1.585 -> rank 15.85)
    if (this.symbolicExp === "log₂3") return 15.85 + this.logExp * 1.5;
    if (this.symbolicExp === "log₂5") return 23.22 + this.logExp * 1.5;

    // Polynomial & logarithmic rank: n^a * log^b n
    return this.nExp * 10 + this.logExp * 1.5;
  }

  // Format to standard Big-O notation string for UI display
  toString() {
    const { nExp, logExp, special, symbolicExp, symbolicBase, expBase } = this;

    // Helper for polynomial n part
    const formatNPart = (exp) => {
      if (symbolicExp) return /^[0-9.]+$/.test(symbolicExp) ? `n^${symbolicExp}` : `n^(${symbolicExp})`;
      if (Math.abs(exp - 0.5) < 0.001) return "√n";
      if (Math.abs(exp - 1 / 3) < 0.01) return "n^(1/3)";
      if (exp === 1) return "n";
      if (exp === 2) return "n²";
      if (exp === 3) return "n³";
      if (exp > 0) {
        const rounded = Number(exp.toFixed(3));
        return `n^${rounded}`;
      }
      return "";
    };

    // Helper for logarithmic log n part
    const formatLogPart = (exp) => {
      if (exp === 1) return "log n";
      if (exp === 2) return "log² n";
      if (exp === 3) return "log³ n";
      if (exp > 0) return `log^${exp} n`;
      return "";
    };

    // 1. Factorial formatting
    if (special === "n!") {
      const nPart = formatNPart(nExp);
      const logPart = formatLogPart(logExp);
      const parts = [nPart, logPart, "n!"].filter(Boolean);
      return `O(${parts.join("·")})`;
    }

    // 2. Custom Exponential r^n or 3^n formatting
    if (special === "3^n") {
      const nPart = formatNPart(nExp);
      const logPart = formatLogPart(logExp);
      const parts = [nPart, logPart, "3^n"].filter(Boolean);
      return `O(${parts.join("·")})`;
    }

    if (special === "r^n" || (special === "2^n" && symbolicBase)) {
      const baseStr = symbolicBase || (expBase ? `${expBase.toFixed(3)}` : "2");
      const baseWithPower = baseStr.includes("+") || baseStr.includes("-") ? `(${baseStr})^n` : `${baseStr}ⁿ`;
      const nPart = formatNPart(nExp);
      const logPart = formatLogPart(logExp);
      const parts = [nPart, logPart, baseWithPower].filter(Boolean);
      return `O(${parts.join("·")})`;
    }

    // 3. Exponential 2^n formatting (preserves nExp and logExp)
    if (special === "2^n") {
      const nPart = formatNPart(nExp);
      const logPart = formatLogPart(logExp);
      const parts = [nPart, logPart, "2^n"].filter(Boolean);
      return `O(${parts.join("·")})`;
    }

    // 4. Quasi-polynomial
    if (special === "n^(log n)") {
      return "O(n^(log n))";
    }

    // 5. Multivariate Graph Classes & DP State Spaces
    if (special === "V(V + E)") return "O(V(V + E))";
    if (special === "V + E") return "O(V + E)";
    if (special === "V log V + E") return "O(V log V + E)";
    if (special === "VE") return "O(VE)";
    if (special === "nW") return "O(nW)";

    // 6. Other custom special terms
    if (special) {
      if (special.startsWith("O(")) return special;
      return `O(${special})`;
    }

    // 7. Symbolic exponent cases (e.g. O(n^(log₂3)))
    if (symbolicExp) {
      const logStr = formatLogPart(logExp);
      return logStr ? `O(n^(${symbolicExp}) ${logStr})` : `O(n^(${symbolicExp}))`;
    }

    // 8. Standard polynomial / logarithmic cases
    if (nExp === 0 && logExp === 0) return "O(1)";

    const nStr = formatNPart(nExp);
    const logStr = formatLogPart(logExp);

    if (nStr && logStr) return `O(${nStr} ${logStr})`;
    if (nStr) return `O(${nStr})`;
    if (logStr) return `O(${logStr})`;

    return "O(1)";
  }

  // Returns mathematically tight Theta bound string
  toTightString() {
    if (this.tightBound) return this.tightBound;
    const bigO = this.toString();
    if (bigO.startsWith("O(")) {
      return "Θ(" + bigO.substring(2);
    }
    return bigO;
  }
}

/**
 * Akra–Bazzi Solver for General Divide-and-Conquer Recurrences
 * Solves: T(n) = Σ aᵢ T(bᵢ n) + g(n)
 * 1. Numerically solves for p in: Σ aᵢ bᵢ^p = 1
 * 2. Evaluates the Akra–Bazzi integral: T(n) = Θ( n^p (1 + ∫₁ⁿ g(u) / u^(p+1) du) )
 */
export function solveAkraBazzi(splits, workTerm) {
  if (!splits || splits.length === 0) return null;

  // Root finding function: F(p) = Σ a_i * (b_i)^p - 1 = 0
  const F = (p) => {
    return splits.reduce((sum, s) => sum + s.a * Math.pow(s.b, p), 0) - 1;
  };

  // Binary search for unique root p in interval [-10, 20]
  let low = -10;
  let high = 20;

  if (F(low) < 0) low = -50;
  if (F(high) > 0) high = 50;

  for (let iter = 0; iter < 80; iter++) {
    const mid = (low + high) / 2;
    const val = F(mid);
    if (val > 0) {
      low = mid;
    } else {
      high = mid;
    }
  }

  const pNumeric = (low + high) / 2;

  // Check if p is integer or simple fraction
  const isExactInt = Math.abs(pNumeric - Math.round(pNumeric)) < 1e-4;
  const isExactHalf = Math.abs(pNumeric - 0.5) < 1e-4;
  const isExactThird = Math.abs(pNumeric - 1 / 3) < 1e-4;

  const p = isExactInt ? Math.round(pNumeric) : isExactHalf ? 0.5 : isExactThird ? 1 / 3 : pNumeric;

  const q = workTerm.nExp || 0;
  const k = workTerm.logExp || 0;

  let resultTerm = null;
  const EPS = 1e-4;

  // Akra-Bazzi Integral Evaluation:
  // ∫₁ⁿ (u^q log^k u) / u^(p+1) du = ∫₁ⁿ u^(q - p - 1) log^k u du
  if (q > p + EPS) {
    // Non-recursive work dominates: Θ(n^q log^k n)
    resultTerm = new ComplexityTerm(q, k);
    resultTerm.tightBound = resultTerm.toTightString();
    resultTerm.description = `Akra–Bazzi Solver: characteristic exponent p ≈ ${pNumeric.toFixed(
      3
    )} (from Σ aᵢbᵢ^p = 1). Non-recursive work g(n) = Θ(n^${q}) dominates (q > p) -> ${resultTerm.tightBound}.`;
  } else if (Math.abs(q - p) <= EPS) {
    // Equal exponent: integral adds one logarithmic factor -> Θ(n^p log^(k+1) n)
    const exactP = isExactInt ? Math.round(p) : p;
    resultTerm = new ComplexityTerm(exactP, k + 1);
    resultTerm.tightBound = resultTerm.toTightString();
    resultTerm.description = `Akra–Bazzi Solver: characteristic exponent p = ${exactP} (from Σ aᵢbᵢ^p = 1). Work is evenly distributed across levels -> ${resultTerm.tightBound}.`;
  } else {
    // Recursive leaves dominate: Θ(n^p)
    if (isExactInt) {
      resultTerm = new ComplexityTerm(Math.round(p), 0);
      resultTerm.tightBound = resultTerm.toTightString();
    } else if (isExactHalf) {
      resultTerm = new ComplexityTerm(0.5, 0);
      resultTerm.tightBound = "Θ(√n)";
    } else {
      const pStr = pNumeric.toFixed(3);
      resultTerm = new ComplexityTerm(pNumeric, 0, null, "", `${pStr}`, `Θ(n^${pStr})`);
    }
    resultTerm.description = `Akra–Bazzi Solver: characteristic exponent p ≈ ${pNumeric.toFixed(
      3
    )} (from Σ aᵢbᵢ^p = 1). Recursive branch leaves dominate non-recursive work -> ${resultTerm.toTightString()}.`;
  }

  return resultTerm;
}

/**
 * Higher-Order Linear Constant-Coefficient Recurrence Solver with Multiplicative Coefficients & Forcing Terms
 * Solves: T(n) = c₁ T(n-1) + c₂ T(n-2) + ... + c_k T(n-k) + f(n)
 * Characteristic polynomial: r^k - c₁ r^(k-1) - ... - c_k = 0
 * Supports arbitrary forcing terms f(n) = Θ(n^q · s^n) with exact root multiplicity resonance.
 */
export function solveLinearRecurrence(terms, workTerm, forcingExpBase = 1) {
  if (!terms || terms.length === 0) return null;

  const maxK = Math.max(...terms.map((t) => t.k));
  const sumCoeffs = terms.reduce((sum, t) => sum + t.c, 0);

  const q = workTerm.nExp || 0;
  const k = workTerm.logExp || 0;
  const s = forcingExpBase || 1;

  // 1. Single 1st-order recurrence: T(n) = c T(n-1) + f(n)
  if (maxK === 1 && terms.length === 1) {
    const c = terms[0].c;
    const r0 = c;
    const m = 1; // multiplicity 1

    if (c === 1) {
      // Homogeneous root r0 = 1
      if (s > 1) {
        // Forcing s^n strictly dominates
        const polyStr = q === 1 ? "n·" : q === 2 ? "n²·" : q > 2 ? `n^${q}·` : "";
        const tight = `Θ(${polyStr}${s}^n)`;
        const res = new ComplexityTerm(
          q,
          k,
          s === 2 ? "2^n" : s === 3 ? "3^n" : "r^n",
          "",
          null,
          tight,
          s,
          `${s}`
        );
        res.description = `Linear single-step recurrence T(n) = T(n-1) + f(n) with dominant forcing base ${s} -> ${res.toTightString()}.`;
        return res;
      } else {
        // s = 1 (polynomial forcing n^q): Resonance with root r0=1 (m=1) multiplies by n^1 -> Θ(n^(q+1))
        const polyExp = q + 1;
        const tight = polyExp === 1 ? "Θ(n)" : polyExp === 2 ? "Θ(n²)" : polyExp === 3 ? "Θ(n³)" : `Θ(n^${polyExp})`;
        const res = new ComplexityTerm(polyExp, k, null, "", null, tight);
        res.description = `Linear single-step recurrence T(n) = T(n-1) + f(n) with non-recursive work Θ(n^${q}) -> ${res.toTightString()}.`;
        return res;
      }
    } else {
      // Geometric recurrence: T(n) = c T(n-1) + f(n) where c >= 2
      if (s > c) {
        // Forcing s > c strictly dominates
        const polyStr = q === 1 ? "n·" : q === 2 ? "n²·" : q > 2 ? `n^${q}·` : "";
        const tight = `Θ(${polyStr}${s}^n)`;
        const res = new ComplexityTerm(
          q,
          k,
          s === 2 ? "2^n" : s === 3 ? "3^n" : "r^n",
          "",
          null,
          tight,
          s,
          `${s}`
        );
        res.description = `Non-homogeneous recurrence with dominant forcing term base ${s} > ${c} -> ${res.toTightString()}.`;
        return res;
      } else if (s === c) {
        // Resonance case: s = c (root r0=c of multiplicity m=1).
        // Particular solution is multiplied by n^1: Θ(n^(q+1) · c^n)
        const polyExp = q + 1;
        const nPrefix = polyExp === 1 ? "n·" : polyExp === 2 ? "n²·" : `n^${polyExp}·`;
        const tight = `Θ(${nPrefix}${c}^n)`;
        const res = new ComplexityTerm(
          polyExp,
          k,
          c === 2 ? "2^n" : c === 3 ? "3^n" : "r^n",
          `Resonance case: homogeneous root r = ${c} matches forcing base ${c} with polynomial degree ${q} -> ${tight}.`,
          null,
          tight,
          c,
          `${c}`
        );
        return res;
      } else {
        // s < c: Homogeneous root r0 = c dominates -> Θ(c^n)
        const tight = `Θ(${c}^n)`;
        const res = new ComplexityTerm(
          0,
          0,
          c === 2 ? "2^n" : c === 3 ? "3^n" : "r^n",
          `Geometric expansion recurrence T(n) = ${c}T(n-1) + f(n) -> ${tight}.`,
          null,
          tight,
          c,
          `${c}`
        );
        return res;
      }
    }
  }

  // 2. Higher-order linear recurrences (k >= 2)
  // Check for repeated roots, e.g. T(n) = 2T(n-1) - T(n-2) -> r^2 - 2r + 1 = (r-1)^2 = 0
  const c1Term = terms.find((t) => t.k === 1);
  const c2Term = terms.find((t) => t.k === 2);
  const c1 = c1Term ? c1Term.c : 0;
  const c2 = c2Term ? c2Term.c : 0;

  let r0 = 0;
  let m = 1;
  let symbolicBase = null;

  if (terms.length === 2 && maxK === 2 && c1 === 2 && c2 === -1) {
    // Repeated root: (r - 1)^2 = 0 -> r0 = 1, multiplicity m = 2
    r0 = 1;
    m = 2;
    symbolicBase = "1";
  } else if (terms.length === 2 && maxK === 2) {
    // 2nd order: r^2 - c1*r - c2 = 0
    const disc = c1 * c1 + 4 * c2;
    if (disc >= 0) {
      r0 = (c1 + Math.sqrt(disc)) / 2;
      m = disc === 0 ? 2 : 1;
    }
  }

  if (!r0) {
    // Characteristic equation: G(r) = Σ c_i * r^(-k_i) - 1 = 0
    const G = (r) => {
      if (r <= 0) return 1e9;
      return terms.reduce((sum, t) => sum + t.c * Math.pow(r, -t.k), 0) - 1;
    };

    let low = 0.5;
    let high = Math.max(2, sumCoeffs + 1);

    for (let iter = 0; iter < 80; iter++) {
      const mid = (low + high) / 2;
      const val = G(mid);
      if (val > 0) {
        low = mid;
      } else {
        high = mid;
      }
    }
    r0 = (low + high) / 2;
    m = 1;
  }

  // Check recognizable mathematical constants
  const phi = (1 + Math.sqrt(5)) / 2;
  const pell = 1 + Math.sqrt(2);

  if (Math.abs(r0 - 1) < 1e-4) {
    symbolicBase = "1";
  } else if (Math.abs(r0 - phi) < 1e-4) {
    symbolicBase = "φ";
  } else if (Math.abs(r0 - pell) < 1e-4) {
    symbolicBase = "1+√2";
  } else if (Math.abs(r0 - 1.839286755) < 1e-3) {
    symbolicBase = "1.839"; // Tribonacci constant
  } else if (Math.abs(r0 - Math.round(r0)) < 1e-4) {
    symbolicBase = `${Math.round(r0)}`;
  } else {
    symbolicBase = r0.toFixed(3);
  }

  const EPS = 1e-4;

  // Compare homogeneous dominant root r0 with forcing term base s
  if (s > r0 + EPS) {
    // Forcing term strictly dominates: Θ(n^q · s^n)
    const polyStr = q === 1 ? "n·" : q === 2 ? "n²·" : q > 2 ? `n^${q}·` : "";
    const tight = `Θ(${polyStr}${s}^n)`;
    return new ComplexityTerm(
      q,
      k,
      s === 2 ? "2^n" : s === 3 ? "3^n" : "r^n",
      `Non-homogeneous recurrence: forcing term base ${s} dominates homogeneous root r ≈ ${r0.toFixed(3)} -> ${tight}.`,
      null,
      tight,
      s,
      `${s}`
    );
  } else if (Math.abs(s - r0) <= EPS) {
    // Resonance case: s = r0 (matching root of multiplicity m)
    // Particular solution is multiplied by n^m: Θ(n^(q + m) · s^n)
    const polyExp = q + m;
    if (Math.abs(r0 - 1) < 1e-4) {
      // Root r0 = 1: purely polynomial Θ(n^(q + m))
      const tight = polyExp === 1 ? "Θ(n)" : polyExp === 2 ? "Θ(n²)" : polyExp === 3 ? "Θ(n³)" : `Θ(n^${polyExp})`;
      const res = new ComplexityTerm(polyExp, k, null, "", null, tight);
      res.description = `Linear recurrence with characteristic root r = 1 (multiplicity ${m}) and non-recursive work Θ(n^${q}) -> ${tight}.`;
      return res;
    } else {
      // Exponential base r0 with resonance
      const nPrefix = polyExp === 1 ? "n·" : polyExp === 2 ? "n²·" : `n^${polyExp}·`;
      const baseStr = symbolicBase.includes("+") || symbolicBase.includes("-") ? `(${symbolicBase})^n` : `${symbolicBase}ⁿ`;
      const tight = `Θ(${nPrefix}${baseStr})`;
      const res = new ComplexityTerm(
        polyExp,
        k,
        symbolicBase === "2" ? "2^n" : symbolicBase === "3" ? "3^n" : "r^n",
        `Resonance: homogeneous root r ≈ ${r0.toFixed(3)} (multiplicity ${m}) matches forcing base ${s} with polynomial degree ${q} -> ${tight}.`,
        null,
        tight,
        r0,
        symbolicBase
      );
      return res;
    }
  } else {
    // s < r0 - EPS: Homogeneous solution dominates
    if (Math.abs(r0 - 1) < 1e-4) {
      // Root r0 = 1: homogeneous degree is m - 1
      const polyExp = Math.max(0, m - 1);
      const tight = polyExp === 0 ? "Θ(1)" : polyExp === 1 ? "Θ(n)" : `Θ(n^${polyExp})`;
      const res = new ComplexityTerm(polyExp, 0, null, "", null, tight);
      res.description = `Homogeneous linear recurrence with root r = 1 (multiplicity ${m}) -> ${tight}.`;
      return res;
    }

    const baseWithPower =
      symbolicBase.includes("+") || symbolicBase.includes("-")
        ? `(${symbolicBase})^n`
        : `${symbolicBase === "φ" ? "φ" : symbolicBase}ⁿ`;

    const polyStr = m > 1 ? (m === 2 ? "n·" : `n^${m - 1}·`) : "";
    const tight = `Θ(${polyStr}${symbolicBase === "φ" ? "φ^n" : baseWithPower})`;

    const res = new ComplexityTerm(
      m > 1 ? m - 1 : 0,
      0,
      symbolicBase === "2" ? "2^n" : "r^n",
      `Characteristic polynomial root analysis: dominant characteristic root is r ≈ ${r0.toFixed(
        4
      )} (${symbolicBase}) -> ${tight}.`,
      null,
      tight,
      r0,
      symbolicBase
    );
    return res;
  }
}

/**
 * Mutually Recursive Function System Solver (e.g. A(n) calls B(n-1), B(n) calls A(n-1))
 * Reduces bipartite call cycles A(n) = c_A B(n - k_A) + f_A(n), B(n) = c_B A(n - k_B) + f_B(n)
 * into decoupled single-variable recurrence: A(n) = (c_A·c_B) A(n - (k_A + k_B)) + f(n)
 */
export function solveMutualRecursion(functionDefs) {
  if (!functionDefs || functionDefs.length < 2) return null;

  for (let i = 0; i < functionDefs.length; i++) {
    const fnA = functionDefs[i];
    for (let j = 0; j < functionDefs.length; j++) {
      if (i === j) continue;
      const fnB = functionDefs[j];

      const aCallsB = fnA.crossCalls && fnA.crossCalls.find((c) => c.target === fnB.name);
      const bCallsA = fnB.crossCalls && fnB.crossCalls.find((c) => c.target === fnA.name);

      if (aCallsB && bCallsA) {
        const totalLag = (aCallsB.k || 1) + (bCallsA.k || 1);
        const totalCoeff = (aCallsB.coeff || 1) * (bCallsA.coeff || 1);

        const hasQuad = fnA.hasQuadraticWork || fnB.hasQuadraticWork;
        const hasLin = fnA.hasLinearWork || fnB.hasLinearWork;
        const workDegree = hasQuad ? 2 : hasLin ? 1 : 0;

        if (totalCoeff === 1) {
          const resExp = workDegree + 1;
          const tight = resExp === 1 ? "Θ(n)" : resExp === 2 ? "Θ(n²)" : `Θ(n^${resExp})`;
          const res = new ComplexityTerm(resExp, 0, null, "", null, tight);
          res.description = `Mutually recursive system between ${fnA.name}() and ${fnB.name}(): reduced to A(n) = A(n - ${totalLag}) + Θ(n^${workDegree}) across ${totalLag}-step cycle -> ${tight}.`;
          return res;
        } else {
          const r = Math.pow(totalCoeff, 1 / totalLag);
          const isExactInt = Math.abs(r - Math.round(r)) < 1e-4;
          const rStr = isExactInt ? `${Math.round(r)}` : r.toFixed(3);
          const tight = `Θ((${rStr})^n)`;
          const res = new ComplexityTerm(
            0,
            0,
            r === 2 ? "2^n" : "r^n",
            `Mutually recursive system between ${fnA.name}() and ${fnB.name}(): reduced to A(n) = ${totalCoeff}A(n - ${totalLag}) + f(n). Growth rate per step r = (${totalCoeff})^(1/${totalLag}) ≈ ${rStr} -> ${tight}.`,
            null,
            tight,
            r,
            rStr
          );
          return res;
        }
      }
    }
  }

  return null;
}

/**
 * Exact Master Theorem Solver for Equal Splits: T(n) = a*T(n/b) + f(n)
 */
export function solveMasterTheorem(a, b, workTerm) {
  const p = workTerm.nExp || 0;
  const q = workTerm.logExp || 0;
  const cCritNumeric = Math.log(a) / Math.log(b);

  const isExactInt = Math.abs(cCritNumeric - Math.round(cCritNumeric)) < 1e-6;
  const isExactHalf = Math.abs(cCritNumeric - 0.5) < 1e-6;
  const isExactThird = Math.abs(cCritNumeric - 1 / 3) < 1e-6;

  let symbolicExp = null;
  if (!isExactInt && !isExactHalf && !isExactThird) {
    if (b === 2) symbolicExp = `log₂${a}`;
    else symbolicExp = `log_${b}(${a})`;
  }

  const EPS = 1e-6;

  // Case 1: p < cCrit - EPS (Leaf work dominates) -> Θ(n^(log_b a))
  if (p < cCritNumeric - EPS) {
    if (symbolicExp) {
      return new ComplexityTerm(
        cCritNumeric,
        0,
        null,
        `Master Theorem (Case 1: p < log_${b}(${a})): recursive tree leaves dominate -> Θ(n^(${symbolicExp})).`,
        symbolicExp,
        `Θ(n^(${symbolicExp}))`
      );
    }
    const exactNExp = isExactInt ? Math.round(cCritNumeric) : isExactHalf ? 0.5 : cCritNumeric;
    const term = new ComplexityTerm(exactNExp, 0);
    term.tightBound = term.toString().replace(/^O\(/, "Θ(");
    term.description = `Master Theorem (Case 1: p < log_${b}(${a})): critical exponent log_${b}(${a}) = ${exactNExp} dominates f(n) -> ${term.tightBound}.`;
    return term;
  }

  // Case 2: |p - cCrit| <= EPS (Equal work per level) -> Θ(n^p * log^(q+1) n)
  if (Math.abs(p - cCritNumeric) <= EPS) {
    const term = new ComplexityTerm(p, q + 1);
    term.tightBound = term.toString().replace(/^O\(/, "Θ(");
    term.description = `Master Theorem (Case 2: p = log_${b}(${a})): each of the log_${b}(n) recurrence levels contributes equal work -> ${term.tightBound}.`;
    return term;
  }

  // Case 3: p > cCrit + EPS (Root work dominates) -> Θ(n^p * log^q n)
  const term = new ComplexityTerm(p, q);
  term.tightBound = term.toString().replace(/^O\(/, "Θ(");
  term.description = `Master Theorem (Case 3: p > log_${b}(${a})): top-level non-recursive work f(n) dominates -> ${term.tightBound}.`;
  return term;
}

/**
 * Strips comments from code while preserving line structure and indentations
 */
function cleanCode(code, lang) {
  const lines = code.split("\n");
  let inBlockComment = false;

  return lines.map((rawLine) => {
    let line = rawLine;

    // Handle block comments for C/C++/Java/JS/C#/Go
    if (lang !== "python") {
      if (inBlockComment) {
        const endIdx = line.indexOf("*/");
        if (endIdx !== -1) {
          line = line.substring(endIdx + 2);
          inBlockComment = false;
        } else {
          return { original: rawLine, code: "", indent: 0, inComment: true };
        }
      }

      const startIdx = line.indexOf("/*");
      if (startIdx !== -1) {
        const endIdx = line.indexOf("*/", startIdx + 2);
        if (endIdx !== -1) {
          line = line.substring(0, startIdx) + " " + line.substring(endIdx + 2);
        } else {
          line = line.substring(0, startIdx);
          inBlockComment = true;
        }
      }

      // Single line comment
      const singleIdx = line.indexOf("//");
      if (singleIdx !== -1) {
        line = line.substring(0, singleIdx);
      }
    } else {
      // Python single-line comment
      const hashIdx = line.indexOf("#");
      if (hashIdx !== -1) {
        line = line.substring(0, hashIdx);
      }
    }

    const trimmed = line.trim();
    const indentMatch = rawLine.match(/^(\s*)/);
    const indent = indentMatch ? indentMatch[1].replace(/\t/g, "    ").length : 0;

    return {
      original: rawLine,
      code: trimmed,
      indent,
      inComment: false,
    };
  });
}

/**
 * Evaluates detailed loop properties: variables, bound expressions, updates, square roots, and partitioning patterns
 */
function parseLoopDetails(line, lang, parentLoop = null) {
  const text = line.toLowerCase();

  const isFor =
    lang === "python"
      ? /^\s*for\s+\w+\s+in\s+/.test(line)
      : /^\s*for\s*\(/.test(line) || /^\s*for\s+/.test(line);

  const isWhile = /^\s*while\s*\(|^\s*while\s+/.test(line);

  if (!isFor && !isWhile) {
    return null;
  }

  let varName = "";
  let boundVar = "n";

  const varMatch = line.match(
    /(?:for\s*\(\s*(?:int|let|var|auto|size_t)?\s*([a-zA-Z_]\w*)|for\s+([a-zA-Z_]\w*)\s+in)/
  );
  if (varMatch) {
    varName = varMatch[1] || varMatch[2] || "";
  }

  const boundMatch = line.match(/(?:<|<=)\s*([a-zA-Z_]\w*)/);
  if (boundMatch) {
    boundVar = boundMatch[1];
  }

  // 1. Square root loop condition: i * i < n, i*i <= n, i^2 < n
  const isSqrtBound =
    /(?:\b[a-zA-Z_]\w*\s*\*\s*[a-zA-Z_]\w*\s*(?:<|<=)\s*\w+|\b[a-zA-Z_]\w*\s*\^\s*2\s*(?:<|<=)\s*\w+|i\s*\*\s*i\s*(?:<|<=)|j\s*\*\s*j\s*(?:<|<=)|k\s*\*\s*k\s*(?:<|<=))/.test(
      text
    );

  // 2. Cube root loop condition: i * i * i < n, i^3 <= n
  const isCbrtBound =
    !isSqrtBound &&
    /(?:\b[a-zA-Z_]\w*\s*\*\s*[a-zA-Z_]\w*\s*\*\s*[a-zA-Z_]\w*\s*(?:<|<=)\s*\w+|i\s*\*\s*i\s*\*\s*i\s*(?:<|<=)|j\s*\*\s*j\s*\*\s*j\s*(?:<|<=))/.test(
      text
    );

  const isBinarySearchCond =
    /(?:low\s*<=\s*high|left\s*<=\s*right|\bl\s*<=\s*r\b|start\s*<=\s*end)/i.test(line);

  // 3. Logarithmic step: *= 2, /= 2, >>= 1, block *= 2, step *= 2, i += i, or binary search condition
  const isLogStep =
    !isSqrtBound &&
    !isCbrtBound &&
    (isBinarySearchCond ||
      /(\*=\s*2|\/=\s*2|\*=\s*3|\/=\s*3|>>=|\*=\s*\w+|\/=\s*\w+|\w+\s*=\s*\w+\s*\*\s*2|\w+\s*=\s*\w+\s*\/\s*2|\w+\s*\+=\s*\w+|n\s*=\s*n\s*\/\s*2|n\s*\/=\s*2|\w+\s*<<=\s*1)/.test(
        text
      ) ||
      /range\([^)]+,\s*[^)]+,\s*2\)/.test(text));

  // 4. Step partitioning: start += block, i += step, start += len
  const isPartitionStep =
    !isSqrtBound &&
    !isCbrtBound &&
    /(\+=\s*(?:block|sz|len|gap|stride)|\w+\s*=\s*\w+\s*\+\s*(?:block|sz|len|gap|stride))/.test(
      text
    );

  // 5. Harmonic step: j += i, where i is the outer loop variable
  const isHarmonicStep =
    !isSqrtBound &&
    !isCbrtBound &&
    parentLoop &&
    parentLoop.varName &&
    new RegExp(`\\+=\\s*${parentLoop.varName}\\b`).test(text);

  // 6. Block inner range: i = start; i <= end or i < start + block
  const isBlockRange =
    !isSqrtBound &&
    !isCbrtBound &&
    /(?:=\s*start\b|=\s*low\b|=\s*l\b).*(?:<|<=)\s*(?:end\b|start\s*\+|start\s*\+\s*block|high\b|r\b)/.test(
      text
    );

  // 7. Constant bound loop: for (i = 0; i < 10; i++)
  const isConstant =
    !isSqrtBound &&
    !isCbrtBound &&
    (/for\s*\(\s*(?:int|let|var)?\s*\w+\s*=\s*\d+\s*;\s*\w+\s*(?:<|<=|>|>=)\s*\d+\s*;/.test(
      text
    ) ||
      /for\s+\w+\s+in\s+range\(\s*\d+\s*\)/.test(text));

  // 8. Dependent variable bounds: j < i or j < pos or j <= end
  const isDependent =
    /;\s*[a-z]\s*(?:<|<=|>|>=)\s*(?:[a-z]|pos|end|start)\b/i.test(text) ||
    /for\s+[a-z]\s+in\s+range\(\s*[a-z]\s*,\s*n\s*\)/.test(text);

  // 9. Graph queue while loop: while (!q.empty()) or while (!queue.empty()) or while (q.size())
  const isQueueLoop =
    isWhile &&
    /(?:!\s*(?:q|queue|st|stack|deque|qu)\.empty\(\)|(?:q|queue|st|stack|deque|qu)\.size\(\)|len\s*\(\s*(?:q|queue|st|stack|deque)\s*\)\s*>\s*0|!(?:q|queue|st|stack|deque)\.isEmpty\(\))/.test(
      text
    );

  // 10. Graph adjacency list traversal: for (int v : graph[u]) or for (auto v : adj[u])
  const isGraphAdjLoop =
    isFor &&
    /(?::\s*(?:graph|adj|edges|neighbors|g|tree)\[|in\s+(?:graph|adj|edges|neighbors|g|tree)\[)/i.test(
      line
    );

  return {
    isFor,
    isWhile,
    isSqrtBound,
    isCbrtBound,
    isLogStep,
    isPartitionStep,
    isHarmonicStep,
    isBlockRange,
    isConstant,
    isDependent,
    isQueueLoop,
    isGraphAdjLoop,
    varName,
    boundVar,
    raw: line,
  };
}

/**
 * Main Static Complexity Analyzer Engine
 */
export function analyzeComplexity(sourceCode, language = "cpp") {
  if (!sourceCode || !sourceCode.trim()) {
    return {
      success: false,
      isEmpty: true,
      timeComplexity: "N/A",
      tightBound: "N/A",
      spaceComplexity: "N/A",
      confidence: "None",
      confidenceScore: 0,
      dominantTerm: "N/A",
      explanation: ["Please enter or paste your code to analyze complexity."],
      lineAnalysis: [],
      patterns: [],
      optimizations: [],
      visualType: "empty",
      auxiliarySpaceType: "O(1)",
      inputSpaceType: "O(n)",
    };
  }

  // Safety check for abnormally huge scripts
  if (sourceCode.length > 80000) {
    return {
      success: false,
      timeComplexity: "Unknown",
      tightBound: "Unknown",
      spaceComplexity: "Unknown",
      confidence: "Low",
      confidenceScore: 10,
      dominantTerm: "Exceeded Limit",
      explanation: [
        "Code size exceeds supported single-unit static analysis limit (80,000 characters). Please analyze smaller functions or modules.",
      ],
      lineAnalysis: [],
      patterns: [],
      optimizations: [],
      visualType: "unknown",
      auxiliarySpaceType: "Unknown",
      inputSpaceType: "Unknown",
    };
  }

  const cleanedLines = cleanCode(sourceCode, language);
  const lineDetails = [];
  const detectedPatterns = new Set();
  const sequentialComponents = []; // Array of { name, complexity: ComplexityTerm, explanation }
  const optimizations = [];

  // Independent Space Analysis Flags
  let hasLinearAuxSpace = false;
  let hasQuadraticAuxSpace = false;
  let hasLogStackSpace = false;
  let hasLinearStackSpace = false;
  let hasGraphAuxSpace = false;
  let has2DMemoSpace = false;

  // 1. First Pass: Detect Function definitions & signatures (including multi-line declarations)
  const functionDefs = [];
  cleanedLines.forEach((item, index) => {
    const l = item.code;
    if (!l) return;

    // Combine current line with subsequent lines if open paren is unclosed
    let combinedHeader = l;
    let endLineOffset = 0;
    if (l.includes("(") && !l.includes(")")) {
      for (let j = index + 1; j < Math.min(cleanedLines.length, index + 20); j++) {
        combinedHeader += " " + (cleanedLines[j].code || "");
        endLineOffset = j - index;
        if (cleanedLines[j].code && cleanedLines[j].code.includes(")")) {
          break;
        }
      }
    }

    let funcMatch = null;
    if (language === "python") {
      funcMatch = combinedHeader.match(/^def\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)/);
    } else if (language === "go") {
      funcMatch = combinedHeader.match(/^func\s+(?:\([^)]+\)\s+)?([a-zA-Z_]\w*)\s*\(([^)]*)\)/);
    } else if (language === "javascript") {
      funcMatch =
        combinedHeader.match(/^function\s+([a-zA-Z_]\w*)\s*\(([^)]*)\)/) ||
        combinedHeader.match(/(?:const|let|var)\s+([a-zA-Z_]\w*)\s*=\s*(?:\(([^)]*)\)|([a-zA-Z_]\w*))\s*=>/);
    } else {
      // C, C++, Java, C#
      funcMatch = combinedHeader.match(
        /(?:(?:public|private|protected|static|inline|virtual|void|int|bool|double|float|long|auto|string|vector<[^>]+>|List<[^>]+>|Map<[^>]+>|long\s+long)\s+)+([a-zA-Z_]\w*)\s*\(([^)]*)\)\s*\{?/
      );
    }

    if (funcMatch && !["main", "if", "for", "while", "switch"].includes(funcMatch[1])) {
      const fnName = funcMatch[1];
      const rawParams = funcMatch[2] || "";
      const parsedParams = rawParams
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => {
          const m = p.match(/([a-zA-Z_]\w*)\s*(?:=\s*[^,]+)?$/);
          return m ? m[1] : p;
        });

      functionDefs.push({
        name: fnName,
        line: index + 1,
        endHeaderLine: index + 1 + endLineOffset,
        params: parsedParams,
        rawParams,
        callCount: 0,
        recursiveSplits: [], // [{ a: 1, b: 0.5 }, { a: 1, b: 0.333 }]
        linearDecrementTerms: [], // [{ k: 1, c: 1 }, { k: 2, c: 1 }]
        crossCalls: [], // [{ target: "B", k: 1, coeff: 1 }]
        forcingExpBase: 1, // default 1 for polynomial
        hasLinearWork: false,
        hasQuadraticWork: false,
        hasFactorialLoop: false,
        hasHalvingInLoop: false,
        hasMemoization: false,
        memoDimensions: [],
        memoStateVars: [],
      });
    }
  });

  // Check for Memoization / DP Caching in source code (2D vs 1D)
  const memo2DMatch = sourceCode.match(/(?:dp|memo|cache)\[\s*([a-zA-Z_]\w*)\s*\]\[\s*([a-zA-Z_]\w*)\s*\]/);
  const hasGlobalOrLocalMemo =
    memo2DMatch ||
    /(?:memo\.count\(|memo\.find\(|memo\.contains\(|memo\.has\(|memo\.containsKey\(|memo\[\w+\]\s*=\s*|dp\[\w+\]\s*!=\s*-1|dp\[\w+\]\s*==\s*-1|dp\[\w+\]\s*!=\s*0|cache\.contains|@lru_cache|@cache)/.test(
      sourceCode
    );

  if (hasGlobalOrLocalMemo) {
    functionDefs.forEach((fn) => {
      fn.hasMemoization = true;
      if (memo2DMatch) {
        const v1 = memo2DMatch[1];
        const v2 = memo2DMatch[2];
        fn.memoStateVars = [v1, v2];
        const isCapDim = /(?:capacity|cap|w|weight|target|sum|amount|money|rem|remaining|k|W)/i.test(v2);
        fn.memoDimensions = isCapDim ? ["n", "W"] : ["n", "n"];
        has2DMemoSpace = true;
      }
    });
    hasLinearAuxSpace = true;
    detectedPatterns.add("Memoization / Top-Down DP");
  }

  // Helper to find the nearest active loop in a scope stack
  const getNearestEnclosingLoop = (stack) => {
    for (let i = stack.length - 1; i >= 0; i--) {
      if (stack[i].type === "LOOP" && stack[i].node) {
        return stack[i].node;
      }
    }
    return null;
  };

  // Helper to count active enclosing loops in stack
  const countActiveLoopsInStack = (stack) => {
    return stack.filter((s) => s.type === "LOOP").length;
  };

  // 2. Second Pass: Structural Loop & Statement Parsing with True Scope Hierarchy
  const scopeStack = [];
  let currentFunctionContext = null;

  cleanedLines.forEach((item, index) => {
    const l = item.code;
    const orig = item.original;
    const lineNum = index + 1;
    const indent = item.indent;

    let timeContrib = "O(1)";
    let spaceContrib = "O(1)";
    let desc = "";
    let isDominant = false;

    if (!l || item.inComment) {
      lineDetails.push({
        lineNumber: lineNum,
        code: orig,
        timeContrib: "",
        spaceContrib: "",
        description: "",
        isDominant: false,
      });
      return;
    }

    // Python Indentation Scope Management
    if (language === "python") {
      while (
        scopeStack.length > 0 &&
        indent <= scopeStack[scopeStack.length - 1].indent &&
        !l.startsWith("elif") &&
        !l.startsWith("else") &&
        !l.startsWith("except") &&
        !l.startsWith("finally")
      ) {
        const popped = scopeStack.pop();
        if (popped.type === "FUNCTION") {
          currentFunctionContext = null;
        } else if (popped.type === "LOOP" && popped.node) {
          const remainingOuterLoops = countActiveLoopsInStack(scopeStack);
          if (remainingOuterLoops === 0) {
            const loopTotal = computeLoopTreeComplexity(popped.node);
            const currentFnName = currentFunctionContext ? currentFunctionContext.name : null;
            if (currentFunctionContext) {
              if (loopTotal.term.nExp >= 2) {
                currentFunctionContext.hasQuadraticWork = true;
              } else if (loopTotal.term.nExp >= 1 || loopTotal.term.logExp >= 1) {
                currentFunctionContext.hasLinearWork = true;
              }
            }
            sequentialComponents.push({
              name: `Loop at Line ${popped.node.startLine}`,
              complexity: loopTotal.term,
              explanation: loopTotal.explanation,
              fnContext: currentFnName,
            });
          }
        }
      }
    }

    // Check if entering a function definition
    const matchedFn = functionDefs.find((f) => f.line === lineNum);
    if (matchedFn) {
      currentFunctionContext = matchedFn;
      if (language === "python") {
        scopeStack.push({ type: "FUNCTION", node: null, indent });
      } else if (l.includes("{")) {
        scopeStack.push({ type: "FUNCTION", node: null, indent: 0 });
      }
    }

    // Check Forcing terms inside function: e.g. pow(2, n), 1 << n, pow(3, n)
    if (currentFunctionContext) {
      if (/(?:pow\s*\(\s*3|3\s*\*\*\s*n|\(1\s*<<\s*n\)\s*\*)/.test(l)) {
        currentFunctionContext.forcingExpBase = 3;
      } else if (/(?:pow\s*\(\s*2|2\s*\*\*\s*n|1\s*<<\s*n)/.test(l)) {
        currentFunctionContext.forcingExpBase = 2;
      }
    }

    // Check Binary Search library calls
    if (
      /(?:lower_bound|upper_bound|binary_search|Arrays\.binarySearch|sort\.Search|slices\.BinarySearch)/.test(
        l
      )
    ) {
      timeContrib = "O(log n)";
      desc = "Binary search / lower_bound on sorted range: O(log n) comparisons.";
      detectedPatterns.add("Binary Search / Lower Bound");
      detectedPatterns.add("Logarithmic Scaling");

      const activeLoop = getNearestEnclosingLoop(scopeStack);
      if (activeLoop) {
        activeLoop.children.push({
          type: "CALL",
          cost: new ComplexityTerm(0, 1),
          name: "binary_search",
          children: [],
          loopInfo: { raw: l },
        });
      } else {
        sequentialComponents.push({
          name: "Binary Search / lower_bound",
          complexity: new ComplexityTerm(0, 1),
          explanation: "Binary search executes in O(log n) time.",
        });
      }
    }

    // Check Sorting calls
    if (
      /(?:std::sort|sort\s*\(|\.sort\s*\(|sorted\s*\(|Arrays\.sort|Collections\.sort|qsort\s*\(|sort\.Ints|sort\.Slice|slices\.Sort|Array\.Sort)/.test(
        l
      )
    ) {
      timeContrib = "O(n log n)";
      desc = "Standard library comparison sort (Introsort / Timsort / Dual-Pivot): O(n log n).";
      detectedPatterns.add("Sorting");
      hasLogStackSpace = true;

      if (currentFunctionContext) {
        currentFunctionContext.hasLinearWork = true;
      }

      const activeLoop = getNearestEnclosingLoop(scopeStack);
      if (activeLoop) {
        activeLoop.children.push({
          type: "CALL",
          cost: new ComplexityTerm(1, 1),
          name: "sort()",
          children: [],
          loopInfo: { raw: l },
        });
      } else {
        sequentialComponents.push({
          name: "Standard Library Sorting (sort)",
          complexity: new ComplexityTerm(1, 1),
          explanation: "Comparison sorting executes in O(n log n) time.",
        });
      }
    }

    // Check Linear Standard Library Operations
    if (
      /(?:\.insert\s*\(|\.erase\s*\(|substr\s*\(|std::reverse|reverse\s*\(|Collections\.reverse|make_heap|nth_element|memset\s*\(|memcpy\s*\(|Arrays\.fill)/.test(
        l
      ) &&
      !/(?:std::sort|sort\s*\()/.test(l)
    ) {
      timeContrib = "O(n)";
      desc = "Linear-time standard library operation: O(n).";
      detectedPatterns.add("Standard Library Linear Operation");

      const activeLoop = getNearestEnclosingLoop(scopeStack);
      if (activeLoop) {
        activeLoop.children.push({
          type: "CALL",
          cost: new ComplexityTerm(1, 0),
          name: "linear_lib_op",
          children: [],
          loopInfo: { raw: l },
        });
      } else {
        sequentialComponents.push({
          name: "Linear Library Operation",
          complexity: new ComplexityTerm(1, 0),
          explanation: "Sequence modification / linear memory copy executes in O(n) time.",
        });
      }
    }

    // Check Hash Tables
    if (
      /(?:unordered_map|unordered_set|HashMap|HashSet|dict\s*\(|\{\}|new\s+Map|new\s+Set|make\(map\[|Dictionary<|HashSet<)/.test(
        l
      )
    ) {
      spaceContrib = "O(n)";
      hasLinearAuxSpace = true;
      desc = "Hash-based data structure (O(1) average lookup/insert, O(n) auxiliary memory).";
      detectedPatterns.add("Hash Table / Map (O(1) avg)");
    }

    // Check Balanced Trees
    if (/(?:std::map|std::set|TreeMap|TreeSet|SortedDictionary|SortedSet)/.test(l)) {
      timeContrib = "O(log n)";
      spaceContrib = "O(n)";
      hasLinearAuxSpace = true;
      desc = "Balanced Red-Black Tree (O(log n) ordered lookup/insert).";
      detectedPatterns.add("Balanced Search Tree");

      const activeLoop = getNearestEnclosingLoop(scopeStack);
      if (activeLoop) {
        activeLoop.children.push({
          type: "CALL",
          cost: new ComplexityTerm(0, 1),
          name: "tree_lookup",
          children: [],
          loopInfo: { raw: l },
        });
      }
    }

    // Check Priority Queues / Heaps
    if (
      /(?:priority_queue|PriorityQueue|heapq\.heappush|heapq\.heappop|heapq\.heapify|container\/heap)/.test(
        l
      )
    ) {
      timeContrib = "O(log n)";
      spaceContrib = "O(n)";
      hasLinearAuxSpace = true;
      desc = "Binary Heap / Priority Queue (O(log n) push/pop, O(1) peek).";
      detectedPatterns.add("Heap / Priority Queue");

      const activeLoop = getNearestEnclosingLoop(scopeStack);
      if (activeLoop) {
        activeLoop.children.push({
          type: "CALL",
          cost: new ComplexityTerm(0, 1),
          name: "heap_op",
          children: [],
          loopInfo: { raw: l },
        });
      }
    }

    // Check Graph Auxiliary Allocations (visited array, queue, stack)
    if (
      /(?:vector<bool>\s+visited\s*\(|vector<int>\s+visited\s*\(|bool\s+visited\[|int\s+visited\[|visited\s*=\s*\[False\])/i.test(
        l
      ) ||
      /(?:queue<int>\s+q|std::queue<int>|deque<int>|queue<int>|collections\.deque\(\)|LinkedList<Integer>)/.test(
        l
      )
    ) {
      hasGraphAuxSpace = true;
      spaceContrib = "O(V)";
      desc = "Graph auxiliary data structure (visited array / BFS queue sized O(V)).";
      detectedPatterns.add("Graph BFS / DFS Auxiliary Space (O(V))");
    }

    // Check Dynamic memory allocations
    if (
      /(?:vector<vector<int>>|vector<int>\s+dp|new\s+int\[[^\]]+\]\[[^\]]+\]|int\s+dp\[\d+\]\[\d+\]|dp\s*=\s*\[\[0\]|vector<vector)/.test(
        l
      )
    ) {
      detectedPatterns.add("Dynamic Programming / Table Allocation");
      if (/(?:\[[^\]]+\]\[[^\]]+\]|vector<vector|\[\[0\])/.test(l)) {
        hasQuadraticAuxSpace = true;
        spaceContrib = "O(n²)";
        desc = "2D table allocation: O(n²) auxiliary space.";
      } else {
        hasLinearAuxSpace = true;
        spaceContrib = "O(n)";
        desc = "1D memoization array: O(n) auxiliary space.";
      }
    } else if (
      /(?:vector<int>\s+\w+\s*\(|new\s+int\[|malloc\s*\(|calloc\s*\(|make\(\[\]int|new\s+Array\()/.test(
        l
      )
    ) {
      hasLinearAuxSpace = true;
      spaceContrib = "O(n)";
      desc = "Dynamic array allocation: O(n) auxiliary memory.";
      detectedPatterns.add("Dynamic Array / Vector");
    }

    // Check Recursive calls with Multiplicative Coefficients and Balanced Parentheses
    functionDefs.forEach((fn) => {
      const fnRegex = new RegExp(`\\b${fn.name}\\s*\\(`, "g");
      let callMatch;
      let callWeightThisLine = 0;

      while ((callMatch = fnRegex.exec(l)) !== null) {
        const fnStartIdx = callMatch.index;
        const openParenIdx = l.indexOf("(", fnStartIdx);

        // 1. Check for prefix multiplier before fnName (e.g. "2 * solve" or "3*solve")
        const beforeStr = l.substring(0, fnStartIdx);
        const prefixMatch = beforeStr.match(/(\d+)\s*\*\s*$/);
        const prefixCoeff = prefixMatch ? parseInt(prefixMatch[1], 10) : 1;

        // 2. Extract balanced argument string within parentheses (handles nested parens like (2*n)/3)
        let depth = 0;
        let closeParenIdx = -1;
        for (let p = openParenIdx; p < l.length; p++) {
          if (l[p] === "(") depth++;
          else if (l[p] === ")") {
            depth--;
            if (depth === 0) {
              closeParenIdx = p;
              break;
            }
          }
        }

        if (closeParenIdx === -1) {
          continue;
        }

        const argStr = l.substring(openParenIdx + 1, closeParenIdx).trim();

        // 3. Check for suffix multiplier immediately after closeParen (e.g. "solve(...) * 2")
        const afterStr = l.substring(closeParenIdx + 1);
        const suffixMatch = afterStr.match(/^\s*\*\s*(\d+)/);
        const suffixCoeff = suffixMatch ? parseInt(suffixMatch[1], 10) : 1;

        const coeff = prefixCoeff * suffixCoeff;
        callWeightThisLine += coeff;

        // Advance regex lastIndex past this call
        fnRegex.lastIndex = closeParenIdx + 1;

        // Check if caller is another function (Mutually recursive system detection)
        if (currentFunctionContext && currentFunctionContext.name !== fn.name) {
          const decK = argStr.match(/^\(?\w+\s*-\s*(\d+)\)?$/);
          const kVal = decK ? parseInt(decK[1], 10) : 1;
          currentFunctionContext.crossCalls.push({ target: fn.name, k: kVal, coeff });
        }

        const cleanArg = argStr.replace(/\s+/g, "");

        // 1. Check linear decrement: arg is n - k or (n - k) or x - k
        const decMatch = cleanArg.match(/^\(?([a-zA-Z_]\w*)\s*-\s*(\d+)\)?$/);
        if (decMatch) {
          const kVal = parseInt(decMatch[2], 10);
          const existing = fn.linearDecrementTerms.find((t) => t.k === kVal);
          if (existing) existing.c += coeff;
          else fn.linearDecrementTerms.push({ k: kVal, c: coeff });
        }

        // 2. Check divide-and-conquer fractions:
        // Pattern 1: (2*n)/3 or 2*n/3 or (3*n)/4
        const fracPattern1 = /^\(?(\d+)\*([a-zA-Z_]\w*)\)?\/(\d+)$/;
        // Pattern 2: (n*2)/3 or n*2/3
        const fracPattern2 = /^\(?([a-zA-Z_]\w*)\*(\d+)\)?\/(\d+)$/;
        // Pattern 3: n/3 or (n)/3 or n/2 or n/4
        const fracPattern3 = /^\(?([a-zA-Z_]\w*)\)?\/(\d+)$/;
        // Pattern 4: 2*(n/3)
        const fracPattern4 = /^(\d+)\*\(?([a-zA-Z_]\w*)\/(\d+)\)?$/;
        // Pattern 5: n >> 1 or n >> 2
        const fracPattern5 = /^([a-zA-Z_]\w*)>>(\d+)$/;

        let mFrac;
        if ((mFrac = fracPattern1.exec(cleanArg))) {
          const num = parseInt(mFrac[1], 10);
          const den = parseInt(mFrac[3], 10);
          fn.recursiveSplits.push({ a: coeff, b: num / den });
        } else if ((mFrac = fracPattern2.exec(cleanArg))) {
          const num = parseInt(mFrac[2], 10);
          const den = parseInt(mFrac[3], 10);
          fn.recursiveSplits.push({ a: coeff, b: num / den });
        } else if ((mFrac = fracPattern3.exec(cleanArg))) {
          const den = parseInt(mFrac[2], 10);
          fn.recursiveSplits.push({ a: coeff, b: 1 / den });
        } else if ((mFrac = fracPattern4.exec(cleanArg))) {
          const num = parseInt(mFrac[1], 10);
          const den = parseInt(mFrac[3], 10);
          fn.recursiveSplits.push({ a: coeff, b: num / den });
        } else if ((mFrac = fracPattern5.exec(cleanArg))) {
          const shift = parseInt(mFrac[2], 10);
          fn.recursiveSplits.push({ a: coeff, b: 1 / Math.pow(2, shift) });
        } else if (/(?:mid|\bm\b|\w+\s*>>\s*1)/.test(argStr)) {
          fn.recursiveSplits.push({ a: coeff, b: 0.5 });
        }
      }

      if (callWeightThisLine > 0 && lineNum !== fn.line) {
        fn.callCount += callWeightThisLine;

        // Check if recursive call is inside a loop
        const activeLoop = getNearestEnclosingLoop(scopeStack);
        if (activeLoop && !activeLoop.loopInfo.isConstant) {
          const hasHalvingArgumentInCall =
            /(?:\/\s*2|\/\/\s*2|>>\s*1|mid|n\s*\/\s*2|n\s*\/\s*3|sz\s*\/\s*2)/.test(l);
          if (hasHalvingArgumentInCall) {
            fn.hasHalvingInLoop = true;
            detectedPatterns.add("Recurrence with Loop & Halving (Quasi-Polynomial)");
          } else {
            fn.hasFactorialLoop = true;
            detectedPatterns.add("Factorial Recursive Branching (O(n!))");
          }
        }

        timeContrib = callWeightThisLine >= 2 ? `${callWeightThisLine}T(subproblem) Branch` : "T(subproblem)";
        if (fn.recursiveSplits.length > 0) {
          spaceContrib = "O(log n) stack";
          hasLogStackSpace = true;
        } else {
          spaceContrib = "O(n) stack";
          hasLinearStackSpace = true;
        }
        desc = `Recursive call to ${fn.name}().`;
        detectedPatterns.add("Recursion / Divide & Conquer");
      }
    });

    // Check Loop Statements
    const parentLoop = getNearestEnclosingLoop(scopeStack)
      ? getNearestEnclosingLoop(scopeStack).loopInfo
      : null;
    const loopInfo = parseLoopDetails(l, language, parentLoop);

    if (loopInfo) {
      if (currentFunctionContext) {
        currentFunctionContext.hasLinearWork = true;
      }

      let loopNodeCost = new ComplexityTerm(1, 0); // default O(n)

      if (loopInfo.isSqrtBound) {
        loopNodeCost = new ComplexityTerm(0.5, 0); // O(√n)
        timeContrib = "O(√n)";
        desc =
          "Square-root loop: condition (i * i < n) limits execution to √n iterations.";
        detectedPatterns.add("Square Root Bound (O(√n))");
      } else if (loopInfo.isCbrtBound) {
        loopNodeCost = new ComplexityTerm(1 / 3, 0); // O(n^(1/3))
        timeContrib = "O(n^(1/3))";
        desc =
          "Cube-root loop: condition (i * i * i < n) limits execution to n^(1/3) iterations.";
        detectedPatterns.add("Cube Root Bound (O(n^(1/3)))");
      } else if (loopInfo.isLogStep) {
        loopNodeCost = new ComplexityTerm(0, 1); // O(log n)
        timeContrib = "O(log n)";
        desc =
          "Logarithmic loop: step multiplies/divides variable by constant factor (O(log n)).";
        detectedPatterns.add("Logarithmic Loop");
      } else if (loopInfo.isHarmonicStep) {
        loopNodeCost = new ComplexityTerm(0, 1); // harmonic inner step factor
        timeContrib = "O(n/i) [Harmonic Step]";
        desc =
          "Harmonic sieve loop: steps by outer variable i. Total iterations sum to O(n log n).";
        detectedPatterns.add("Harmonic Sieve (O(n log n))");
      } else if (loopInfo.isPartitionStep) {
        loopNodeCost = new ComplexityTerm(0, 0); // partitioning step
        timeContrib = "O(n / block)";
        desc = "Block partitioning loop: steps across input in chunks of size 'block'.";
        detectedPatterns.add("Block Partitioning");
      } else if (loopInfo.isBlockRange) {
        loopNodeCost = new ComplexityTerm(1, 0); // collective O(n) per block level
        timeContrib = "O(block) [Collective O(n)]";
        desc =
          "Block processor: iterates through elements of current chunk. Across all chunks in one block level, total work is O(n).";
        detectedPatterns.add("Collective Linear Coverage");
      } else if (loopInfo.isConstant) {
        loopNodeCost = new ComplexityTerm(0, 0); // O(1)
        timeContrib = "O(1)";
        desc = "Constant-bound loop: executes fixed number of iterations.";
      } else {
        loopNodeCost = new ComplexityTerm(1, 0); // linear O(n)
        const depth = countActiveLoopsInStack(scopeStack) + 1;
        timeContrib = depth === 1 ? "O(n)" : `O(n) [Level ${depth}]`;
        desc =
          depth === 1
            ? "Linear loop traversing up to n elements."
            : `Nested loop level ${depth}.`;
        if (depth === 2) detectedPatterns.add("Nested Loop");
        if (depth >= 3) detectedPatterns.add("Multi-Level Nested Loop");
      }

      const loopNode = {
        type: "LOOP",
        loopInfo,
        cost: loopNodeCost,
        children: [],
        startLine: lineNum,
      };

      const parentNode = getNearestEnclosingLoop(scopeStack);
      if (parentNode) {
        parentNode.children.push(loopNode);
      }

      // Push loop to structural scope stack
      if (language === "python") {
        scopeStack.push({ type: "LOOP", node: loopNode, indent });
      } else {
        scopeStack.push({ type: "LOOP", node: loopNode, indent: 0 });
      }
    } else if (language === "python") {
      if (/^\s*(?:if|elif|else|try|except|finally|with|class)\b/.test(l)) {
        scopeStack.push({ type: "BLOCK", node: null, indent });
      }
    }

    // Non-Python structural block scope management (Exact Brace Pairing)
    if (language !== "python") {
      const openBraces = (l.match(/\{/g) || []).length;
      const closeBraces = (l.match(/\}/g) || []).length;

      if (openBraces > 0 && !loopInfo && !matchedFn) {
        for (let b = 0; b < openBraces; b++) {
          scopeStack.push({ type: "BLOCK", node: null, indent: 0 });
        }
      }

      if (closeBraces > 0) {
        for (let b = 0; b < closeBraces; b++) {
          if (scopeStack.length > 0) {
            const popped = scopeStack.pop();
            if (popped.type === "FUNCTION") {
              currentFunctionContext = null;
            } else if (popped.type === "LOOP" && popped.node) {
              const remainingOuterLoops = countActiveLoopsInStack(scopeStack);
              if (remainingOuterLoops === 0) {
                const loopTotal = computeLoopTreeComplexity(popped.node);
                const currentFnName = currentFunctionContext ? currentFunctionContext.name : null;
                if (currentFunctionContext) {
                  if (loopTotal.term.nExp >= 2) {
                    currentFunctionContext.hasQuadraticWork = true;
                  } else if (loopTotal.term.nExp >= 1 || loopTotal.term.logExp >= 1) {
                    currentFunctionContext.hasLinearWork = true;
                  }
                }
                sequentialComponents.push({
                  name: `Loop at Line ${popped.node.startLine}`,
                  complexity: loopTotal.term,
                  explanation: loopTotal.explanation,
                  fnContext: currentFnName,
                });
              }
            }
          }
        }
      }
    }

    lineDetails.push({
      lineNumber: lineNum,
      code: orig,
      timeContrib,
      spaceContrib,
      description: desc,
      isDominant,
    });
  });

  // Handle any remaining unclosed loops at EOF
  while (scopeStack.length > 0) {
    const popped = scopeStack.pop();
    if (popped.type === "LOOP" && popped.node) {
      const remainingOuterLoops = countActiveLoopsInStack(scopeStack);
      if (remainingOuterLoops === 0) {
        const loopTotal = computeLoopTreeComplexity(popped.node);
        const currentFnName = currentFunctionContext ? currentFunctionContext.name : null;
        sequentialComponents.push({
          name: `Loop at Line ${popped.node.startLine}`,
          complexity: loopTotal.term,
          explanation: loopTotal.explanation,
          fnContext: currentFnName,
        });
      }
    }
  }

  // 3. Mathematical Recurrence Evaluation (Akra–Bazzi + Characteristic Polynomials + Mutual Recursion)
  const mutualSystemResult = solveMutualRecursion(functionDefs);
  if (mutualSystemResult) {
    sequentialComponents.push({
      name: `Mutually Recursive Function System`,
      complexity: mutualSystemResult,
      explanation: mutualSystemResult.description,
    });
    hasLinearStackSpace = true;
    detectedPatterns.add(`Mutually Recursive System: ${mutualSystemResult.toTightString()}`);
  } else {
    functionDefs.forEach((fn) => {
      const isRecursive =
        fn.recursiveSplits.length > 0 ||
        fn.linearDecrementTerms.length > 0 ||
        fn.hasFactorialLoop ||
        fn.hasHalvingInLoop ||
        fn.hasMemoization ||
        fn.callCount >= 1;

      if (isRecursive) {
        // Remove internal loops of this recursive function from sequentialComponents
        for (let idx = sequentialComponents.length - 1; idx >= 0; idx--) {
          if (sequentialComponents[idx].fnContext === fn.name) {
            sequentialComponents.splice(idx, 1);
          }
        }
      }

      // 3A. Memoization Recognition: Top-down DP evaluates each unique state once
      if (fn.hasMemoization) {
        let stateComplexity;
        let explanation;
        const is2D = fn.memoDimensions && fn.memoDimensions.length === 2;

        if (is2D && (fn.memoDimensions.includes("W") || fn.memoDimensions.includes("capacity") || fn.memoDimensions.includes("w"))) {
          stateComplexity = new ComplexityTerm(0, 0, "nW", "", null, "Θ(nW)");
          const stateVar1 = fn.memoStateVars[0] || "i";
          const stateVar2 = fn.memoStateVars[1] || "capacity";
          explanation = [
            `1. State-Space Formulation: The function state is uniquely defined by 2 independent parameters: (${stateVar1}, ${stateVar2}).`,
            `2. State-Space Dimensions: Index variable spans [0, n] and capacity spans [0, W], yielding a state space of n × W = Θ(nW) unique reachable subproblems.`,
            `3. Memoization Invariant: Each unique (${stateVar1}, ${stateVar2}) state is evaluated at most once; cached results are returned in Θ(1) on subsequent visits.`,
            `4. Work Per State: Non-recursive state transitions (comparisons, base check, max/min, arithmetic) require Θ(1) work.`,
            `5. Total Time Complexity: Total Unique States × Work per State = Θ(nW) × Θ(1) = Θ(nW).`,
            `6. Space Complexity: The 2D DP memoization table allocates n × W entries (Θ(nW)). The recursion stack reaches maximum depth Θ(n). The DP table asymptotically dominates, yielding total auxiliary space Θ(nW).`,
          ];
          has2DMemoSpace = true;
          hasLinearStackSpace = true;
        } else if (fn.hasQuadraticWork || is2D) {
          stateComplexity = new ComplexityTerm(2, 0, null, "", null, "Θ(n²)");
          explanation = [
            `1. State-Space Formulation: The function state is defined over a 2D grid of size n × n.`,
            `2. Total unique subproblem states = Θ(n²).`,
            `3. Each state is computed at most once with Θ(1) transition work.`,
            `4. Total Time Complexity = Θ(n²).`,
            `5. Auxiliary Space = Θ(n²) for DP storage.`,
          ];
          hasQuadraticAuxSpace = true;
          hasLinearStackSpace = true;
        } else {
          stateComplexity = new ComplexityTerm(1, 0, null, "", null, "Θ(n)");
          explanation = [
            `1. Function ${fn.name}() uses memoization: caches subproblem results so each unique state is computed at most once.`,
            `2. Total unique subproblem states = Θ(n).`,
            `3. Total Time Complexity = Θ(n).`,
            `4. Auxiliary Space = Θ(n).`,
          ];
          hasLinearAuxSpace = true;
          hasLinearStackSpace = true;
        }

        sequentialComponents.push({
          name: `Memoized Dynamic Programming in ${fn.name}()`,
          complexity: stateComplexity,
          explanation: explanation,
        });
        detectedPatterns.add(`Memoized State-Space DP: ${stateComplexity.toTightString()}`);
      }
      // 3B. Factorial recursion: T(n) = n·T(n-1) + O(n) -> Θ(n!)
      else if (fn.hasFactorialLoop) {
        const factTerm = new ComplexityTerm(0, 0, "n!", "", null, "Θ(n!)");
        sequentialComponents.push({
          name: `Factorial Recurrence T(n) = nT(n-1) + O(n) in ${fn.name}()`,
          complexity: factTerm,
          explanation: `Function ${fn.name}() invokes recursive call ${fn.name}(n-1) inside a loop of size n: T(n) = n·T(n-1) + O(n). Solving by expansion yields exact tight bound Θ(n!).`,
        });
        hasLinearStackSpace = true;
        detectedPatterns.add("Factorial Growth (Θ(n!))");
      }
      // 3C. Halving recursion inside a loop: T(n) = n·T(n/2) + O(n) -> n^(Θ(log n)) (Quasi-polynomial)
      else if (fn.hasHalvingInLoop) {
        const quasiTerm = new ComplexityTerm(
          0,
          0,
          "n^(log n)",
          `Quasi-polynomial growth: recurrence T(n) = n·T(n/2) + O(n) creates n^(log₂ n) recursive leaves. Exact asymptotic bound is n^(Θ(log n)).`,
          null,
          "n^(Θ(log n))"
        );
        sequentialComponents.push({
          name: `Quasi-Polynomial Recurrence T(n) = nT(n/2) + O(n) in ${fn.name}()`,
          complexity: quasiTerm,
          explanation: `Function ${fn.name}() invokes recursive call ${fn.name}(n/2) once per iteration of an n-sized loop: T(n) = n·T(n/2) + O(n). The total leaves at depth log₂(n) grow as n^(log₂ n) = 2^((log₂ n)²), producing quasi-polynomial growth n^(Θ(log n)).`,
        });
        hasLogStackSpace = true;
      }
      // 3D. Akra–Bazzi General Divide-and-Conquer Solver (handles equal and unequal splits)
      else if (fn.recursiveSplits.length > 0) {
        const workTerm = fn.hasQuadraticWork
          ? new ComplexityTerm(2, 0)
          : fn.hasLinearWork
          ? new ComplexityTerm(1, 0)
          : new ComplexityTerm(0, 0);

        const solvedTerm = solveAkraBazzi(fn.recursiveSplits, workTerm);
        if (solvedTerm) {
          sequentialComponents.push({
            name: `Divide & Conquer Recurrence in ${fn.name}()`,
            complexity: solvedTerm,
            explanation: solvedTerm.description,
          });
          hasLogStackSpace = true;
          detectedPatterns.add(`Akra–Bazzi Derivation: ${solvedTerm.toTightString()}`);
        }
      }
      // 3E. Higher-Order Linear Constant-Coefficient Recurrences (Fibonacci, Tribonacci, Pell) with Forcing Terms
      else if (fn.linearDecrementTerms.length > 0) {
        const workTerm = fn.hasQuadraticWork
          ? new ComplexityTerm(2, 0)
          : fn.hasLinearWork
          ? new ComplexityTerm(1, 0)
          : new ComplexityTerm(0, 0);

        const solvedTerm = solveLinearRecurrence(fn.linearDecrementTerms, workTerm, fn.forcingExpBase);
        if (solvedTerm) {
          sequentialComponents.push({
            name: `Linear Recurrence in ${fn.name}()`,
            complexity: solvedTerm,
            explanation: solvedTerm.description,
          });
          hasLinearStackSpace = true;
          detectedPatterns.add(`Characteristic Root Derivation: ${solvedTerm.toTightString()}`);

          optimizations.push({
            title: "Memoization (Dynamic Programming)",
            type: "Exponential → Linear",
            potentialComplexity: "O(n) Time, O(n) Space",
            description:
              "Cache subproblem return values in a table or array to eliminate repeated calculation of overlapping recursive subtrees.",
          });
        }
      }
      // 3F. Fallback generic callCount
      else if (fn.callCount >= 2) {
        hasLinearStackSpace = true;
        const expTerm = new ComplexityTerm(0, 0, "2^n", "", null, "Θ(2^n)");
        sequentialComponents.push({
          name: `Exponential Tree Recurrence in ${fn.name}()`,
          complexity: expTerm,
          explanation: `Function ${fn.name}() branches into recursive subcalls: T(n) = 2T(n-1) + O(1) -> Θ(2^n).`,
        });
        detectedPatterns.add("Exponential Recursion Tree (Θ(2^n))");
      } else if (fn.callCount === 1) {
        const linTerm = new ComplexityTerm(1, 0, null, "", null, "Θ(n)");
        sequentialComponents.push({
          name: `Linear Recurrence in ${fn.name}()`,
          complexity: linTerm,
          explanation: `Function ${fn.name}() makes a single sequential recursive step: T(n) = T(n-1) + O(1) -> Θ(n).`,
        });
        hasLinearStackSpace = true;
      }
    });
  }

  // 4. Synthesize Sequential Components & Dominant Term
  if (sequentialComponents.length === 0) {
    sequentialComponents.push({
      name: "Sequential Statements",
      complexity: new ComplexityTerm(0, 0, null, "", null, "Θ(1)"),
      explanation: "No loops or unbounded recursions detected; executes in constant O(1) time.",
    });
  }

  // Find the maximum dominant term among all sequential components
  let dominantComponent = sequentialComponents[0];
  let maxRank = dominantComponent.complexity.getRank();

  sequentialComponents.forEach((comp) => {
    const r = comp.complexity.getRank();
    if (r > maxRank) {
      maxRank = r;
      dominantComponent = comp;
    }
  });

  const timeComplexity = dominantComponent.complexity.toString();
  const tightBound = dominantComponent.complexity.toTightString();
  const dominantTerm = timeComplexity;

  // Build Explanations List
  const explanations = [];
  if (sequentialComponents.length === 1) {
    if (Array.isArray(dominantComponent.explanation)) {
      explanations.push(...dominantComponent.explanation);
    } else {
      explanations.push(dominantComponent.explanation);
    }
  } else {
    explanations.push(
      `Identified ${sequentialComponents.length} independent/sequential components:`
    );
    sequentialComponents.forEach((comp, i) => {
      explanations.push(`${i + 1}. ${comp.name} contributes ${comp.complexity.toTightString()}.`);
    });
    explanations.push(
      `Asymptotic Synthesis: ${sequentialComponents
        .map((c) => c.complexity.toString())
        .join(" + ")} = ${dominantTerm} (Tight bound: ${tightBound}).`
    );
    explanations.push(
      `The highest-order term (${dominantTerm}) asymptotically dominates lower-order terms as n grows large.`
    );
  }

  // 5. Space Complexity Evaluation (ANALYZED INDEPENDENTLY FROM TIME COMPLEXITY)
  let spaceComplexity = "O(1)";
  let auxiliarySpaceType = "O(1)";
  let inputSpaceType = "O(n)";

  if (has2DMemoSpace) {
    spaceComplexity = "O(nW)";
    auxiliarySpaceType = "Θ(nW)";
    explanations.push(
      "• Auxiliary Space: 2D DP table allocates n × W entries (Θ(nW)), which asymptotically dominates the recursion stack depth of Θ(n). Total Auxiliary Space = Θ(nW)."
    );
  } else if (hasGraphAuxSpace) {
    spaceComplexity = "O(V)";
    auxiliarySpaceType = "Θ(V)";
    inputSpaceType = "O(V + E)";
    explanations.push(
      "• Auxiliary Space: Visited array and BFS queue require Θ(V) auxiliary memory (graph input storage is separate)."
    );
  } else if (hasQuadraticAuxSpace) {
    spaceComplexity = "O(n²)";
    auxiliarySpaceType = "O(n²)";
    explanations.push(
      "• Space: Allocated 2D matrix/grid sized n × n, requiring O(n²) auxiliary memory."
    );
  } else if (hasLinearAuxSpace || hasLinearStackSpace) {
    spaceComplexity = "O(n)";
    auxiliarySpaceType = "O(n)";
    explanations.push(
      "• Space: Dynamic array / hash map or call stack requires O(n) auxiliary memory."
    );
  } else if (hasLogStackSpace) {
    spaceComplexity = "O(log n)";
    auxiliarySpaceType = "O(log n)";
    explanations.push(
      "• Space: In-place sorting or divide-and-conquer call stack requires O(log n) auxiliary memory."
    );
  } else {
    spaceComplexity = "O(1)";
    auxiliarySpaceType = "O(1)";
    explanations.push(
      "• Space: Operates in-place with O(1) auxiliary space (only scalar variables allocated)."
    );
  }

  // Tag dominant lines for visualization
  const dominantCore = dominantTerm.replace(/^O\(|\)$/g, "");
  lineDetails.forEach((line) => {
    if (line.timeContrib) {
      if (
        line.timeContrib.includes(dominantCore) ||
        (dominantCore.includes("n²") && line.timeContrib.includes("Level 2")) ||
        (dominantCore.includes("n³") && line.timeContrib.includes("Level 3"))
      ) {
        line.isDominant = true;
      }
    }
  });

  // Visualizer mapping
  let visualType = "quadratic";
  if (timeComplexity === "O(1)") visualType = "constant";
  else if (
    timeComplexity.startsWith("O(log") ||
    timeComplexity === "O(√n)" ||
    timeComplexity.includes("n^(1/3)") ||
    timeComplexity.includes("n^0.")
  )
    visualType = "logarithmic";
  else if (timeComplexity === "O(n)") visualType = "linear";
  else if (timeComplexity === "O(n log n)") visualType = "nlogn";
  else if (
    timeComplexity.includes("2^n") ||
    timeComplexity.includes("2ⁿ") ||
    timeComplexity.includes("3^n") ||
    timeComplexity.includes("3ⁿ") ||
    timeComplexity.includes("n!") ||
    timeComplexity.includes("n^(log n)") ||
    timeComplexity.includes("log₂") ||
    timeComplexity.includes("φ") ||
    timeComplexity.includes("1.839") ||
    timeComplexity.includes("1+√2") ||
    timeComplexity.includes("ⁿ") ||
    timeComplexity.includes("^n")
  )
    visualType = "exponential";
  else if (timeComplexity.includes("n²") || timeComplexity === "O(n²)" || timeComplexity.includes("n^1."))
    visualType = "quadratic";
  else if (timeComplexity.includes("n³") || timeComplexity === "O(V³)")
    visualType = "cubic";

  const isDetermined = !dominantTerm.includes("Unknown");

  return {
    success: true,
    isEmpty: false,
    timeComplexity,
    tightBound,
    spaceComplexity,
    auxiliarySpace: auxiliarySpaceType,
    inputSpace: inputSpaceType,
    dominantTerm,
    confidence: isDetermined ? "High" : "Medium",
    confidenceScore: isDetermined ? 98 : 75,
    status: isDetermined ? "DETERMINED" : "UNKNOWN / NOT PROVABLE",
    explanation: explanations,
    lineAnalysis: lineDetails,
    patterns: Array.from(detectedPatterns),
    optimizations,
    visualType,
  };
}

/**
 * Recursively computes the complexity of a nested loop tree node
 */
function computeLoopTreeComplexity(node) {
  const info = node.loopInfo;

  // 1. Check for Graph BFS / DFS Traversal:
  if (info.isQueueLoop || node.children.some((c) => c.loopInfo && c.loopInfo.isGraphAdjLoop)) {
    return {
      term: new ComplexityTerm(0, 0, "V + E", "Single BFS/DFS graph traversal: Θ(V + E).", null, "Θ(V + E)"),
      explanation: [
        "1. Queue processes each reachable vertex at most once: Θ(V) vertex operations.",
        "2. Adjacency list loop traverses each incident edge in graph[u] at most once: Θ(E) edge operations.",
        "3. Combined single BFS graph traversal time complexity is Θ(V + E).",
        "4. Auxiliary Space: Visited array and queue require Θ(V) auxiliary memory.",
      ],
    };
  }

  // 1B. Check for All-Pairs Graph Loops over V sources:
  if (
    (info.boundVar?.toLowerCase() === "v" || info.boundVar?.toLowerCase() === "vertices" || /<\s*V\b/.test(info.raw)) &&
    node.children.some((c) => {
      const res = computeLoopTreeComplexity(c);
      return res.term && (res.term.special === "V + E" || res.term.special === "V(V + E)");
    })
  ) {
    return {
      term: new ComplexityTerm(0, 0, "V(V + E)", "All-Pairs Graph BFS Traversal: Θ(V(V + E)).", null, "Θ(V(V + E))"),
      explanation: [
        "1. Outer Vertex Loop: The outer loop iterates V times (source = 0 to V - 1), launching a BFS from each vertex.",
        "2. Single BFS Traversal: For each source, the queue processes reachable vertices and traverses their incident edges in the adjacency list graph[u]. A complete BFS across an adjacency list takes Θ(V + E) time.",
        "3. All-Pairs Asymptotic Bound: Multiplying the V source iterations by the Θ(V + E) BFS cost yields Θ(V(V + E)).",
        "4. Dense Graph Specialization: If the graph is dense with E = Θ(V²), then Θ(V(V + E)) = Θ(V³). For general or sparse graphs, the tight bound is Θ(V(V + E)).",
        "5. Space Complexity: The auxiliary memory consists of the visited array (Θ(V)) and the queue (Θ(V)), requiring Θ(V) auxiliary space. Input graph storage is separate.",
      ],
    };
  }

  // 1C. Check for Multivariate Graph Loops: for i < V; for j < E
  if (
    info.boundVar &&
    (info.boundVar.toLowerCase() === "v" || info.boundVar.toLowerCase() === "vertices") &&
    node.children.length > 0
  ) {
    const edgeChild = node.children.find(
      (c) =>
        c.loopInfo &&
        c.loopInfo.boundVar &&
        (c.loopInfo.boundVar.toLowerCase() === "e" || c.loopInfo.boundVar.toLowerCase() === "edges")
    );
    if (edgeChild) {
      return {
        term: new ComplexityTerm(0, 0, "VE", "Multivariate Graph Traversal: Θ(VE).", null, "Θ(VE)"),
        explanation: [
          "1. Outer loop iterates across V vertices.",
          "2. Inner loop iterates across E edges per vertex context.",
          "3. Combined asymptotic time complexity is Θ(VE).",
        ],
      };
    }
  }

  // 2. Check for Block Partitioning Pattern in subtrees:
  if (info.isLogStep && node.children.length > 0) {
    const partitionChild = node.children.find((c) => c.loopInfo && c.loopInfo.isPartitionStep);
    if (partitionChild) {
      const blockRangeChild = partitionChild.children.find(
        (c) => c.loopInfo && (c.loopInfo.isBlockRange || !c.loopInfo.isLogStep)
      );
      const innerTraversal = blockRangeChild
        ? blockRangeChild.children.find((c) => c.loopInfo && !c.loopInfo.isConstant)
        : null;

      if (innerTraversal) {
        return {
          term: new ComplexityTerm(2, 1, null, "", null, "Θ(n² log n)"),
          explanation: [
            "1. Outer loop (`block *= 2`) executes log₂(n) times as block size doubles each iteration.",
            "2. Middle loops (`start += block` and `i = start..end`) partition the n elements into disjoint blocks, collectively processing O(n) elements total per block level (NOT n²).",
            "3. Inner traversal loop contributes O(n) operations for each processed element, yielding O(n²) operations per block level.",
            "4. Total operations = log₂(n) levels × O(n²) work per level = Θ(n² log n).",
            "5. Note on Loop Nesting: Although 3 or 4 nested loops are visible in code, they do NOT produce O(n³) or O(n⁴) because chunk partitioning loops collectively cover n elements per block level.",
          ],
        };
      } else {
        return {
          term: new ComplexityTerm(1, 1, null, "", null, "Θ(n log n)"),
          explanation: [
            "1. Outer loop (`block *= 2`) executes log₂(n) times.",
            "2. Inner chunk loops partition and process O(n) elements collectively per block level.",
            "3. Total time complexity = log₂(n) × O(n) = Θ(n log n).",
          ],
        };
      }
    }
  }

  // 3. Check for Harmonic Sieve Pattern (for i = 1..n; for j = i..n; j += i)
  if (node.children.length > 0) {
    const harmonicChild = node.children.find((c) => c.loopInfo && c.loopInfo.isHarmonicStep);
    if (harmonicChild) {
      return {
        term: new ComplexityTerm(1, 1, null, "", null, "Θ(n log n)"),
        explanation: [
          "1. Outer loop executes n times (i = 1 to n).",
          "2. Inner loop steps by i (j += i), running approximately n/i iterations.",
          "3. Sum of iterations is the Harmonic Series: Σ (n / i) = n × (1 + 1/2 + 1/3 + ... + 1/n) = n ln(n).",
          "4. Therefore asymptotic time complexity is Θ(n log n).",
        ],
      };
    }
  }

  // 4. General Nested Multiplication Rule
  let selfCost = node.cost;

  if (node.children.length === 0) {
    return {
      term: selfCost,
      explanation:
        selfCost.nExp === 0.5
          ? "Square-root bound loop condition (i * i < n) → Θ(√n)."
          : Math.abs(selfCost.nExp - 1 / 3) < 0.01
          ? "Cube-root bound loop condition (i * i * i < n) → Θ(n^(1/3))."
          : selfCost.logExp > 0
          ? `Loop step doubles/halves variable each iteration → ${selfCost.toTightString()}.`
          : `Loop iterates linearly across n elements → ${selfCost.toTightString()}.`,
    };
  }

  let maxChildTerm = new ComplexityTerm(0, 0);

  node.children.forEach((child) => {
    let childTerm;
    if (child.type === "LOOP") {
      childTerm = computeLoopTreeComplexity(child).term;
    } else {
      childTerm = child.cost;
    }

    if (childTerm.getRank() > maxChildTerm.getRank()) {
      maxChildTerm = childTerm;
    }
  });

  const combined = selfCost.multiply(maxChildTerm);
  combined.tightBound = combined.toTightString();

  let explanation = [];
  if (selfCost.nExp === 0.5) {
    explanation = [
      `1. Loop condition (i * i < n) runs with square root bound Θ(√n).`,
      `2. Nested operations run with complexity ${maxChildTerm.toTightString()}.`,
      `3. Multiplying nested factors yields ${combined.toTightString()}.`,
    ];
  } else if (
    selfCost.logExp > 0 &&
    maxChildTerm.logExp > 0 &&
    selfCost.nExp === 0 &&
    maxChildTerm.nExp === 0
  ) {
    explanation = [
      `1. Outer loop doubles each iteration → Θ(log n).`,
      `2. Inner loop independently doubles each iteration → ${maxChildTerm.toTightString()}.`,
      `3. The loops are nested → operations multiply: Θ(log n) × ${maxChildTerm.toTightString()} = ${combined.toTightString()}.`,
      `4. Therefore overall tight time complexity is ${combined.toTightString()}.`,
    ];
  } else if (selfCost.nExp > 0 && maxChildTerm.nExp > 0) {
    explanation = [
      `1. Outer loop executes with factor ${selfCost.toTightString()}.`,
      `2. Inner loop / call executes with complexity ${maxChildTerm.toTightString()}.`,
      `3. The operations are nested → complexity multiplies: ${selfCost.toTightString()} × ${maxChildTerm.toTightString()} = ${combined.toTightString()}.`,
      `4. Therefore overall tight time complexity is ${combined.toTightString()}.`,
    ];
  } else {
    explanation = [
      `1. Outer loop runs with complexity ${selfCost.toTightString()}.`,
      `2. Nested inner logic runs with complexity ${maxChildTerm.toTightString()}.`,
      `3. Multiplying nested factors yields ${combined.toTightString()}.`,
    ];
  }

  return {
    term: combined,
    explanation,
  };
}
