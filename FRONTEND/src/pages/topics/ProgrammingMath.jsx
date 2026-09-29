import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

// Interactive Educational Visualizers
import PrimeFactorVisualizer from "../../components/math/PrimeFactorVisualizer";
import EuclideanGcdVisualizer from "../../components/math/EuclideanGcdVisualizer";
import LoopGrowthVisualizer from "../../components/math/LoopGrowthVisualizer";
import BitwiseWorkbench from "../../components/math/BitwiseWorkbench";
import FastPowerVisualizer from "../../components/math/FastPowerVisualizer";
import CoordinateGeometryVisualizer from "../../components/math/CoordinateGeometryVisualizer";

/* ──────────────────────────────────────────────────────────
   LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE
────────────────────────────────────────────────────────── */

const KW_LIST =
  "int|long|long long|void|char|bool|string|vector|size_t|for|while|do|if|else|return|using|namespace|NULL|nullptr|true|false|sizeof|printf|scanf|cout|cin|endl|struct|class|auto";
const KW = new RegExp(`^(?:${KW_LIST})$`);
const TOKEN_SPLIT = new RegExp(
  `(#include\\s*<[^>]+>|"[^"]*"|'[^']*'|\\b(?:${KW_LIST}|\\d+)\\b)`,
  "g"
);

function highlightTokens(text) {
  if (!text) return null;
  return text.split(TOKEN_SPLIT).map((p, i) => {
    if (!p) return null;
    const c = p[0];
    const cls =
      c === "#"
        ? "text-blue-700 font-semibold"
        : c === '"' || c === "'"
        ? "text-emerald-700 font-semibold"
        : /\d/.test(c)
        ? "text-amber-800 font-semibold"
        : KW.test(p)
        ? "text-blue-700 font-semibold"
        : "text-slate-900";
    return (
      <span key={i} className={cls}>
        {p}
      </span>
    );
  });
}

function highlightLine(line) {
  if (!line) return "\u00A0";
  const c = line.indexOf("//");
  if (c !== -1) {
    return (
      <>
        {highlightTokens(line.slice(0, c))}
        <span className="text-slate-500 italic font-medium">{line.slice(c)}</span>
      </>
    );
  }
  return highlightTokens(line);
}

function EditorialCode({ title, language = "C++", code, highlightLineNum = null }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    try {
      navigator.clipboard?.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const lines = code.trim().split("\n");

  return (
    <div className="w-full min-w-0 py-5 border-t border-slate-200/90 first:border-t-0 first:pt-0 my-3">
      <div className="flex items-center justify-between gap-4 pb-2.5 mb-1.5 flex-wrap sm:flex-nowrap">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <span className="text-[11px] sm:text-xs font-mono text-blue-700 uppercase tracking-wider font-bold shrink-0">
            {language}
          </span>
          <span className="text-slate-400 text-xs shrink-0">/</span>
          <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-mono truncate">
            {title}
          </h4>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="group inline-flex items-center gap-1.5 text-xs font-mono text-slate-700 hover:text-slate-950 transition-colors cursor-pointer border-b border-slate-300 hover:border-slate-900 pb-0.5 font-medium shrink-0"
        >
          <span>{copied ? "✓ Copied" : "Copy"}</span>
          <span className="text-slate-500 group-hover:text-slate-950 transition-colors text-xs">↗</span>
        </button>
      </div>

      <div className="w-full min-w-0 font-mono text-xs sm:text-[13px] leading-6 select-text overflow-x-auto">
        {lines.map((line, idx) => {
          const isHighlighted = highlightLineNum === idx + 1;
          return (
            <div
              key={idx}
              className={`flex items-start py-[1px] -mx-2 px-2 rounded transition-colors ${
                isHighlighted
                  ? "bg-blue-50 border-l-2 border-blue-600 font-semibold text-blue-950"
                  : "hover:bg-slate-100/70"
              }`}
            >
              <span
                className={`text-xs font-mono select-none w-7 sm:w-8 shrink-0 text-right pr-3 sm:pr-4 pt-0.5 font-medium ${
                  isHighlighted ? "text-blue-700 font-bold" : "text-slate-400"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-slate-900 whitespace-pre-wrap break-words flex-1 font-mono">
                {highlightLine(line)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   LIGHT THEME PRIMITIVES & EDITORIAL HELPERS (EXACT SYSTEM)
────────────────────────────────────────────────────────── */

function SectionMarker({ children }) {
  return (
    <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-slate-600 mb-2.5 font-mono font-bold">
      <span className="h-px w-8 bg-slate-400" />
      {children}
    </div>
  );
}

function Section({ children, id, className = "" }) {
  return (
    <section
      id={id}
      className={`w-full py-10 sm:py-14 border-t border-slate-200/90 first:border-t-0 first:pt-0 scroll-mt-20 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({ children, marker }) {
  return (
    <div className="mb-6 sm:mb-8">
      {marker && <SectionMarker>{marker}</SectionMarker>}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
        {children}
      </h2>
    </div>
  );
}

function NoteBox({ children }) {
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 sm:p-5 mb-5 text-amber-950 shadow-2xs leading-relaxed text-xs sm:text-sm">
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="rounded-xl border border-blue-300 bg-blue-50/80 p-4 sm:p-5 mb-5 text-blue-950 shadow-2xs leading-relaxed text-xs sm:text-sm">
      {children}
    </div>
  );
}

function Badge({ children, color = "cyan" }) {
  const colors = {
    cyan: "bg-blue-50 text-blue-700 border-blue-200",
    yellow: "bg-amber-50 text-amber-800 border-amber-300",
    green: "bg-emerald-50 text-emerald-800 border-emerald-300",
    red: "bg-red-50 text-red-700 border-red-200",
  };
  return (
    <span
      className={`text-[10px] sm:text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border ${
        colors[color] || colors.cyan
      }`}
    >
      {children}
    </span>
  );
}

function ThinkStepBox({ problem, know, relation, pattern, logic, complexity }) {
  return (
    <div className="my-6 rounded-xl border border-blue-200 bg-blue-50/30 p-5 sm:p-6 font-mono text-xs sm:text-sm">
      <div className="flex items-center gap-2 text-[10px] tracking-widest uppercase text-blue-800 font-bold mb-4 pb-2 border-b border-blue-200">
        <span>💡 THINK BEFORE CODE FRAMEWORK</span>
      </div>

      <div className="space-y-4">
        <div>
          <span className="text-[11px] font-bold text-blue-900 uppercase block mb-1">
            1. Problem Statement
          </span>
          <p className="text-slate-800 font-sans text-xs sm:text-sm">{problem}</p>
        </div>

        <div>
          <span className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
            2. What Do We Know?
          </span>
          <p className="text-slate-800 font-sans text-xs sm:text-sm">{know}</p>
        </div>

        <div>
          <span className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
            3. Mathematical Relationship
          </span>
          <p className="text-slate-800 font-sans text-xs sm:text-sm">{relation}</p>
        </div>

        <div>
          <span className="text-[11px] font-bold text-slate-700 uppercase block mb-1">
            4. Observe the Pattern
          </span>
          <p className="text-slate-800 font-sans text-xs sm:text-sm">{pattern}</p>
        </div>

        <div>
          <span className="text-[11px] font-bold text-emerald-900 uppercase block mb-1">
            5. Form The Logic
          </span>
          <p className="text-slate-800 font-sans text-xs sm:text-sm">{logic}</p>
        </div>

        {complexity && (
          <div className="pt-3 border-t border-blue-200 text-xs text-blue-950">
            <strong>Complexity:</strong> {complexity}
          </div>
        )}
      </div>
    </div>
  );
}

function PracticeCard({ level, title, desc, hint, code }) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const badgeColor =
    level === "Foundation"
      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
      : level === "Logic Building"
      ? "bg-amber-100 text-amber-800 border-amber-300"
      : "bg-rose-100 text-rose-800 border-rose-300";

  return (
    <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50/60 my-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h4 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
          {title}
        </h4>
        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${badgeColor}`}>
          {level}
        </span>
      </div>

      <p className="text-xs sm:text-sm text-slate-700 mb-4 leading-relaxed font-sans">
        {desc}
      </p>

      <div className="flex items-center gap-3 font-mono text-xs">
        <button
          type="button"
          onClick={() => setShowHint(!showHint)}
          className="cursor-pointer text-blue-700 hover:text-blue-900 font-semibold underline underline-offset-2"
        >
          {showHint ? "Hide Hint" : "View Hint"}
        </button>
        <span className="text-slate-300">•</span>
        <button
          type="button"
          onClick={() => setShowSolution(!showSolution)}
          className="cursor-pointer text-slate-700 hover:text-slate-950 font-semibold underline underline-offset-2"
        >
          {showSolution ? "Hide Solution" : "View C++ Solution"}
        </button>
      </div>

      {showHint && (
        <div className="mt-3 p-3 rounded-lg bg-blue-50 border border-blue-200 text-xs font-mono text-blue-900">
          <strong>💡 Hint:</strong> {hint}
        </div>
      )}

      {showSolution && (
        <div className="mt-3">
          <EditorialCode title={`${title} Solution`} language="C++" code={code} />
        </div>
      )}
    </div>
  );
}

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Think Before Code", "#think-system"],
  ["1. Number & Digit Logic", "#number-logic"],
  ["2. Patterns & Sequences", "#patterns"],
  ["3. Counting & Combinatorics", "#combinatorics"],
  ["4. Loops & Asymptotics", "#loops-math"],
  ["5. Modular Mathematics", "#modular-math"],
  ["6. Bitwise Mathematics", "#bitwise-math"],
  ["7. Geometry for DSA", "#geometry"],
  ["8. Recurrence Relations", "#recurrences"],
  ["Practice Problems", "#practice"],
];

/* ──────────────────────────────────────────────────────────
   MAIN PROGRAMMING MATHEMATICS TOPIC COMPONENT
────────────────────────────────────────────────────────── */

export default function ProgrammingMath() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40 min-w-0">
        {/* ── HERO / HEADER AREA (EXACT TOPIC PAGE MATCH) ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>FOUNDATIONAL LOGIC · PROGRAMMING MATHEMATICS</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 00
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Programming Mathematics
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            Build the mathematical thinking behind programming logic. Transform raw problems into{" "}
            <span className="text-blue-700 font-bold">algorithmic invariants</span> through pattern
            recognition and formal derivation.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["Primes & Factors", "O(√n)", "cyan"],
              ["Euclidean GCD", "O(log min(a,b))", "yellow"],
              ["Binary Power", "O(log b)", "green"],
              ["Bit Shifts & XOR", "O(1)", "cyan"],
              ["Loop Asymptotics", "O(1) to O(n²)", "red"],
              ["Shoelace Geometry", "O(1)", "cyan"],
            ].map(([op, tc, c]) => (
              <div
                key={op}
                className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs"
              >
                <span className="text-slate-800 text-xs font-semibold">{op}</span>
                <Badge color={c}>{tc}</Badge>
              </div>
            ))}
          </div>

          {/* JUMP TO NAVIGATION (NATURALLY WRAPPING, NO HORIZONTAL SCROLLBAR) */}
          <nav aria-label="Topic navigation" className="pt-6 border-t border-slate-200">
            <div className="text-slate-600 uppercase tracking-wider text-xs font-mono font-bold mb-3 flex items-center gap-2">
              <span>JUMP TO:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 max-w-full">
              {JUMP_LINKS.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 hover:border-slate-400 text-slate-800 hover:text-slate-950 transition-colors text-xs font-mono font-semibold shadow-2xs whitespace-nowrap active:scale-[0.98]"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        </header>

        {/* ── OVERVIEW & PHILOSOPHY ── */}
        <Section id="overview">
          <SectionTitle marker="FOUNDATION">The Math-to-Code Pipeline</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            Most beginners struggle with Data Structures and Algorithms not because code syntax is hard,
            but because they try to write code before discovering the mathematical pattern. Every efficient
            algorithm is simply a formalized mathematical observation.
          </p>

          <div className="p-5 sm:p-6 lg:p-7 rounded-xl bg-white border border-slate-200 my-6 shadow-xs max-w-5xl">
            <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-4">
              The 5-Step Logic Transformation
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5 text-center font-mono text-xs">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-[10px] text-slate-400 block mb-1">STEP 1</span>
                <span className="font-bold text-slate-900">Math Concept</span>
              </div>
              <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                <span className="text-[10px] text-blue-600 block mb-1">STEP 2</span>
                <span className="font-bold text-blue-900">Pattern Discovery</span>
              </div>
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                <span className="text-[10px] text-emerald-600 block mb-1">STEP 3</span>
                <span className="font-bold text-emerald-900">Logical Invariant</span>
              </div>
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
                <span className="text-[10px] text-amber-600 block mb-1">STEP 4</span>
                <span className="font-bold text-amber-900">Algorithm</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900 text-white">
                <span className="text-[10px] text-slate-400 block mb-1">STEP 5</span>
                <span className="font-bold text-white">Optimized Code</span>
              </div>
            </div>
          </div>
        </Section>

        {/* ── THINK BEFORE CODE SYSTEM ── */}
        <Section id="think-system">
          <SectionTitle marker="SYSTEM">"Think Before Code" Framework</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-4">
            Whenever you encounter an unfamiliar problem in interviews or problem solving, follow this
            strict deductive sequence:
          </p>

          <ThinkStepBox
            problem="Determine if integer n is Prime without checking all n-1 divisors."
            know="A prime number n has exactly 2 positive divisors: 1 and n."
            relation="If n = a × b, both a and b cannot be strictly greater than √n (if both > √n, their product a × b > n, which is a contradiction). Thus, the smaller factor MUST be ≤ √n."
            pattern="For n = 36: factor pairs are (1,36), (2,18), (3,12), (4,9), (6,6). All pairs repeat in reverse after √36 = 6."
            logic="Iterate i from 2 up to ⌊√n⌋. If n % i == 0, immediately return false. If no divisor is found by √n, n is prime."
            complexity="Time: O(√n) iterations vs O(n) naive. Space: O(1)."
          />
        </Section>

        {/* ── CATEGORY A: NUMBER & DIGIT LOGIC ── */}
        <Section id="number-logic">
          <SectionTitle marker="CATEGORY 1">Number &amp; Digit Logic</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            Understanding integer representation, digit extraction, division properties, and parity
            forms the bedrock of all algorithmic reasoning.
          </p>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-mono mb-2">
                1.1 Parity (Even / Odd) — Bitwise vs Modulo
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                Mathematically, an integer <code className="font-mono">n</code> is even if{" "}
                <code className="font-mono">n = 2k</code> (remainder 0 when divided by 2). In base-2
                binary representation, the Least Significant Bit (LSB) corresponds to{" "}
                <code className="font-mono">2⁰ = 1</code>. All higher bit positions are multiples of 2.
                Therefore, <code className="font-mono">(n &amp; 1) == 0</code> is direct mathematical
                parity checking.
              </p>
              <NoteBox>
                <strong>Negative Modulo Gotcha:</strong> In C/C++, <code className="font-mono">-3 % 2</code>{" "}
                evaluates to <code className="font-mono">-1</code>, not <code className="font-mono">1</code>.
                Checking <code className="font-mono">n % 2 == 1</code> will fail for negative odd numbers!
                Use <code className="font-mono">n % 2 != 0</code> or <code className="font-mono">(n &amp; 1) != 0</code>.
              </NoteBox>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-mono mb-2">
                1.2 Divisors &amp; Prime Checking in O(√n)
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                Divisors always occur in complementary pairs <code className="font-mono">(d, n/d)</code>.
                Testing trial division up to <code className="font-mono">√n</code> reduces the search
                space from 1,000,000 operations down to just 1,000 operations for <code className="font-mono">n = 10⁶</code>.
              </p>

              <PrimeFactorVisualizer />

              <EditorialCode
                title="Prime Check & Divisors Extraction in O(√n)"
                language="C++"
                code={`bool isPrime(long long n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;
    
    // Step by 6 (every prime > 3 is of form 6k ± 1)
    for (long long i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}

vector<long long> getDivisors(long long n) {
    vector<long long> divisors;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            divisors.push_back(i);
            if (i * i != n) {
                divisors.push_back(n / i); // Paired divisor
            }
        }
    }
    return divisors;
}`}
              />
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-mono mb-2">
                1.3 Greatest Common Divisor (Euclid) &amp; LCM
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                Euclid observed that if <code className="font-mono">d</code> divides both{" "}
                <code className="font-mono">a</code> and <code className="font-mono">b</code>, then{" "}
                <code className="font-mono">d</code> must also divide the remainder{" "}
                <code className="font-mono">a - q·b = a % b</code>. Hence,{" "}
                <code className="font-mono font-bold">gcd(a, b) = gcd(b, a % b)</code>.
              </p>

              <EuclideanGcdVisualizer />

              <EditorialCode
                title="Euclidean GCD & Overflow-Safe LCM"
                language="C++"
                code={`long long gcd(long long a, long long b) {
    while (b != 0) {
        long long rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}

long long lcm(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    // Divide FIRST to avoid 64-bit integer overflow before multiplication!
    return (a / gcd(a, b)) * b;
}`}
              />
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-mono mb-2">
                1.4 Digit Extraction, Reversal &amp; Palindromes
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                Any base-10 number is a polynomial:{" "}
                <code className="font-mono">N = dₖ·10ᵏ + ... + d₁·10¹ + d₀·10⁰</code>.
                Extracting the rightmost digit is <code className="font-mono">n % 10</code>, and stripping it
                is <code className="font-mono">n / 10</code>. Reversing builds the polynomial in opposite order.
              </p>

              <EditorialCode
                title="Reverse Integer with 32-bit Overflow Protection"
                language="C++"
                code={`int reverseInteger(int x) {
    int rev = 0;
    while (x != 0) {
        int pop = x % 10;
        x /= 10;
        
        // Prevent INT_MAX (2147483647) and INT_MIN (-2147483648) overflow
        if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && pop > 7)) return 0;
        if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && pop < -8)) return 0;
        
        rev = rev * 10 + pop;
    }
    return rev;
}

bool isPalindromeNumber(int x) {
    if (x < 0 || (x % 10 == 0 && x != 0)) return false;
    int revertedHalf = 0;
    while (x > revertedHalf) {
        revertedHalf = revertedHalf * 10 + (x % 10);
        x /= 10;
    }
    // For odd length numbers: x == revertedHalf / 10
    return x == revertedHalf || x == revertedHalf / 10;
}`}
              />
            </div>
          </div>
        </Section>

        {/* ── CATEGORY B: MATHEMATICAL PATTERNS ── */}
        <Section id="patterns">
          <SectionTitle marker="CATEGORY 2">Mathematical Patterns &amp; Progressions</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            Recognizing algebraic and geometric series allows you to replace $O(n)$ loops with
            instantaneous $O(1)$ closed-form mathematical equations.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <h4 className="text-xs sm:text-sm font-bold font-mono text-slate-900 mb-2 uppercase">
                Arithmetic Progression (AP)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mb-3">
                Constant difference <code className="font-mono">d</code> between consecutive terms.
              </p>
              <div className="space-y-1.5 text-xs font-mono bg-slate-50 p-3 rounded-lg border border-slate-200 text-slate-800">
                <div>N-th term: <strong className="text-blue-800">a_n = a + (n - 1)d</strong></div>
                <div>Sum: <strong className="text-emerald-800">S_n = (n/2) · [2a + (n - 1)d]</strong></div>
                <div>First N sum: <strong className="text-amber-800">1+2+...+n = n(n+1)/2</strong></div>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <h4 className="text-xs sm:text-sm font-bold font-mono text-slate-900 mb-2 uppercase">
                Geometric Progression (GP)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mb-3">
                Constant multiplier ratio <code className="font-mono">r</code> between terms.
              </p>
              <div className="space-y-1.5 text-xs font-mono bg-slate-50 p-3 rounded-lg border border-slate-200 text-slate-800">
                <div>N-th term: <strong className="text-blue-800">a_n = a · r^(n-1)</strong></div>
                <div>Finite Sum: <strong className="text-emerald-800">S_n = a(r^n - 1) / (r - 1)</strong></div>
                <div>Powers of 2: <strong className="text-amber-800">1+2+4+...+2^k = 2^(k+1) - 1</strong></div>
              </div>
            </div>
          </div>

          <TipBox>
            <strong>Legendre's Formula (Trailing Zeros in Factorial):</strong> The number of trailing zeros
            in <code className="font-mono">n!</code> is determined by how many factors of 5 it contains.
            Compute in <code className="font-mono">O(log₅ n)</code> via:{" "}
            <code className="font-mono font-bold">count = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...</code>
          </TipBox>

          <EditorialCode
            title="Trailing Zeros in Factorial (Legendre's Formula)"
            language="C++"
            code={`int trailingZeroes(int n) {
    int count = 0;
    while (n >= 5) {
        count += n / 5;
        n /= 5;
    }
    return count;
}`}
          />
        </Section>

        {/* ── CATEGORY C: COUNTING & COMBINATORICS ── */}
        <Section id="combinatorics">
          <SectionTitle marker="CATEGORY 3">Counting &amp; Combinatorics</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            Combinatorics provides the exact counting tools needed for sliding window, dynamic programming,
            and subarray contribution techniques.
          </p>

          <div className="p-5 sm:p-6 rounded-xl border border-slate-200 bg-white space-y-4 mb-6 text-xs sm:text-sm shadow-2xs max-w-5xl">
            <h4 className="font-bold font-mono text-slate-900 uppercase">
              Subarrays vs Subsequences Counting Formulas
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 rounded-lg bg-blue-50/60 border border-blue-200">
                <span className="font-bold text-blue-900 block mb-1">
                  Subarrays (Contiguous Elements):
                </span>
                <p className="text-slate-700 mb-2 font-sans text-xs">
                  Chosen by picking a start index <code className="font-mono">L</code> and end index{" "}
                  <code className="font-mono">R</code> (<code className="font-mono">0 ≤ L ≤ R &lt; n</code>).
                </p>
                <div className="font-bold text-blue-950 bg-white p-2 rounded border border-blue-200 mb-2">
                  Total Subarrays = n(n + 1) / 2 = O(n²)
                </div>
                <div className="text-slate-600 font-sans text-xs leading-relaxed">
                  <strong>Contribution Technique:</strong> Element at index <code className="font-mono">i</code>{" "}
                  appears in exactly <code className="font-mono">(i + 1) × (n - i)</code> subarrays!
                </div>
              </div>

              <div className="p-4 rounded-lg bg-emerald-50/60 border border-emerald-200">
                <span className="font-bold text-emerald-900 block mb-1">
                  Subsequences (Order Preserved, Non-Contiguous):
                </span>
                <p className="text-slate-700 mb-2 font-sans text-xs">
                  Every element has 2 independent choices: either INCLUDE or EXCLUDE.
                </p>
                <div className="font-bold text-emerald-950 bg-white p-2 rounded border border-emerald-200 mb-2">
                  Total Subsets/Subsequences = 2ⁿ (2ⁿ - 1 non-empty)
                </div>
                <div className="text-slate-600 font-sans text-xs leading-relaxed">
                  <strong>Combinations formula:</strong> Exactly <code className="font-mono">C(n, k)</code>{" "}
                  subsequences of exact length <code className="font-mono">k</code>.
                </div>
              </div>
            </div>
          </div>

          <EditorialCode
            title="Combinations nCr in O(r) Time Without Factorial Overflow"
            language="C++"
            code={`long long nCr(int n, int r) {
    if (r < 0 || r > n) return 0;
    if (r == 0 || r == n) return 1;
    if (r > n / 2) r = n - r; // Symmetry: C(n, r) == C(n, n - r)

    long long res = 1;
    for (int i = 1; i <= r; i++) {
        res = res * (n - r + i) / i; // Multiply and divide step by step
    }
    return res;
}`}
          />
        </Section>

        {/* ── CATEGORY D: MATHEMATICS BEHIND LOOPS ── */}
        <Section id="loops-math">
          <SectionTitle marker="CATEGORY 4">Mathematics Behind Loops &amp; Asymptotic Growth</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            A loop is nothing more than a discrete mathematical summation. Asymptotic growth (Big-O) is
            the closed-form evaluation of that summation as $n \to \infty$.
          </p>

          <LoopGrowthVisualizer />

          <div className="overflow-x-auto rounded-lg border border-slate-200 my-6">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-2.5 px-3">Loop Pattern</th>
                  <th className="py-2.5 px-3">Mathematical Summation / Equation</th>
                  <th className="py-2.5 px-3">Closed Form Evaluation</th>
                  <th className="py-2.5 px-3">Big-O Complexity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">i++ from 0 to n</td>
                  <td className="py-2 px-3 text-slate-700">∑_{"{i=1}"}^n 1</td>
                  <td className="py-2 px-3 font-semibold text-blue-800">n</td>
                  <td className="py-2 px-3 font-bold text-emerald-700">O(n)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">i *= 2 from 1 to n</td>
                  <td className="py-2 px-3 text-slate-700">2^k ≤ n ⟹ k = log₂(n)</td>
                  <td className="py-2 px-3 font-semibold text-blue-800">⌊log₂(n)⌋ + 1</td>
                  <td className="py-2 px-3 font-bold text-emerald-700">O(log n)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">i * i ≤ n</td>
                  <td className="py-2 px-3 text-slate-700">i ≤ √n</td>
                  <td className="py-2 px-3 font-semibold text-blue-800">⌊√n⌋</td>
                  <td className="py-2 px-3 font-bold text-emerald-700">O(√n)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Nested dependent j ≤ i</td>
                  <td className="py-2 px-3 text-slate-700">∑_{"{i=1}"}^n i = 1 + 2 + ... + n</td>
                  <td className="py-2 px-3 font-semibold text-blue-800">n(n + 1) / 2 = 0.5n² + 0.5n</td>
                  <td className="py-2 px-3 font-bold text-rose-700">O(n²)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Harmonic Sieve j += i</td>
                  <td className="py-2 px-3 text-slate-700">∑_{"{i=1}"}^n (n / i) = n · H_n</td>
                  <td className="py-2 px-3 font-semibold text-blue-800">n · ln(n) + γ·n</td>
                  <td className="py-2 px-3 font-bold text-amber-700">O(n log n)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── CATEGORY E: MODULAR MATHEMATICS ── */}
        <Section id="modular-math">
          <SectionTitle marker="CATEGORY 5">Modular Mathematics &amp; Fast Power</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            Competitive programming and algorithmic interview problems often require answers modulo{" "}
            <code className="font-mono">10⁹ + 7</code> to prevent integer overflow while preserving algebraic ring structure.
          </p>

          <FastPowerVisualizer />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-6 font-mono text-xs">
            <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <span className="font-bold text-blue-800 block mb-1">Modular Addition:</span>
              <code>(a + b) % m = ((a % m) + (b % m)) % m</code>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <span className="font-bold text-amber-800 block mb-1">Modular Subtraction:</span>
              <code>(a - b) % m = ((a % m) - (b % m) + m) % m</code>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <span className="font-bold text-emerald-800 block mb-1">Modular Multiplication:</span>
              <code>(a * b) % m = ((a % m) * (b % m)) % m</code>
            </div>
          </div>

          <EditorialCode
            title="Fast Modular Exponentiation (Binary Power) in O(log b)"
            language="C++"
            code={`long long powerMod(long long base, long long exp, long long mod) {
    long long res = 1;
    base = base % mod;
    
    while (exp > 0) {
        // If exp is odd, multiply base with result
        if (exp & 1) {
            res = (res * base) % mod;
        }
        // exp must be even now; square the base
        base = (base * base) % mod;
        exp >>= 1; // exp = exp / 2
    }
    return res;
}`}
          />
        </Section>

        {/* ── CATEGORY F: BITWISE MATHEMATICS ── */}
        <Section id="bitwise-math">
          <SectionTitle marker="CATEGORY 6">Bitwise Mathematics &amp; Manipulation</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            Computers operate natively on 32-bit and 64-bit binary words. Bitwise operations execute in
            a single CPU cycle and provide elegant $O(1)$ solutions to state tracking and subset logic.
          </p>

          <BitwiseWorkbench />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-6 font-mono text-xs">
            <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs">
              <h4 className="font-bold text-slate-900 uppercase">Core Properties of XOR (⊕)</h4>
              <ul className="space-y-1.5 text-slate-700 list-disc list-inside">
                <li><code>x ^ 0 = x</code> (Identity property)</li>
                <li><code>x ^ x = 0</code> (Self-inverse / cancellation)</li>
                <li><code>x ^ y = y ^ x</code> (Commutative)</li>
                <li><code>(x ^ y) ^ z = x ^ (y ^ z)</code> (Associative)</li>
              </ul>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs">
              <h4 className="font-bold text-slate-900 uppercase">Bit Manipulation Cheatsheet</h4>
              <ul className="space-y-1.5 text-slate-700 list-disc list-inside">
                <li>Check k-th bit: <code>(n &amp; (1 &lt;&lt; k)) != 0</code></li>
                <li>Set k-th bit: <code>n | (1 &lt;&lt; k)</code></li>
                <li>Clear k-th bit: <code>n &amp; ~(1 &lt;&lt; k)</code></li>
                <li>Toggle k-th bit: <code>n ^ (1 &lt;&lt; k)</code></li>
                <li>Extract lowest set bit: <code>n &amp; (-n)</code></li>
                <li>Clear lowest set bit: <code>n &amp; (n - 1)</code></li>
              </ul>
            </div>
          </div>

          <EditorialCode
            title="Single Number & Kernighan's Set Bit Counter"
            language="C++"
            code={`// Find element appearing once while all other elements appear twice
int findSingleNumber(const vector<int>& nums) {
    int xorSum = 0;
    for (int x : nums) {
        xorSum ^= x; // All pairs cancel out to 0!
    }
    return xorSum;
}

// Brian Kernighan's Algorithm to count set bits in O(set bits) time
int countSetBits(int n) {
    int count = 0;
    while (n > 0) {
        n &= (n - 1); // Clears the lowest set bit
        count++;
    }
    return count;
}`}
          />
        </Section>

        {/* ── CATEGORY G: GEOMETRY FOR PROGRAMMING ── */}
        <Section id="geometry">
          <SectionTitle marker="CATEGORY 7">Geometry for Programming</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            Geometry in DSA is focused on computational robustness: avoiding floating-point precision
            issues and division by zero using integer cross-products and coordinate distance metrics.
          </p>

          <CoordinateGeometryVisualizer />

          <EditorialCode
            title="Cross Product Collinearity & Shoelace Triangle Area"
            language="C++"
            code={`struct Point {
    long long x, y;
};

// Returns true if P1, P2, P3 lie on the exact same straight line
// Avoids division by zero (m = dy/dx) via Cross-Multiplication!
bool areCollinear(Point p1, Point p2, Point p3) {
    return (p2.y - p1.y) * (p3.x - p2.x) == (p3.y - p2.y) * (p2.x - p1.x);
}

// Shoelace Formula for Area of Triangle formed by 3 2D points
double triangleArea(Point p1, Point p2, Point p3) {
    long long cross = p1.x * (p2.y - p3.y) + 
                      p2.x * (p3.y - p1.y) + 
                      p3.x * (p1.y - p2.y);
    return 0.5 * std::abs(cross);
}`}
          />
        </Section>

        {/* ── CATEGORY H: SEQUENCES & RECURRENCES ── */}
        <Section id="recurrences">
          <SectionTitle marker="CATEGORY 8">Sequences &amp; Recurrences</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            A recurrence relation defines an algorithmic runtime or sequence in terms of smaller subproblems.
            Understanding recurrences directly prepares you for Recursion, Divide &amp; Conquer, and Dynamic Programming.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-6 font-mono text-xs">
            <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs">
              <span className="font-bold text-blue-900 block uppercase">
                Binary Search Recurrence:
              </span>
              <p className="text-slate-700 font-sans text-xs">
                T(n) = T(n / 2) + O(1)
              </p>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 font-bold text-blue-950">
                Solution: T(n) = O(log n)
              </div>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-2 shadow-2xs">
              <span className="font-bold text-emerald-900 block uppercase">
                Merge Sort Recurrence:
              </span>
              <p className="text-slate-700 font-sans text-xs">
                T(n) = 2T(n / 2) + O(n)
              </p>
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 font-bold text-emerald-950">
                Solution: T(n) = O(n log n)
              </div>
            </div>
          </div>

          <EditorialCode
            title="Fast Fibonacci via O(n) Iteration & Recurrence Relation"
            language="C++"
            code={`// Recurrence: F(n) = F(n-1) + F(n-2) with F(0)=0, F(1)=1
long long fibonacci(int n) {
    if (n <= 1) return n;
    long long prev2 = 0;
    long long prev1 = 1;
    long long curr = 0;

    for (int i = 2; i <= n; i++) {
        curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return curr;
}`}
          />
        </Section>

        {/* ── PRACTICE CHALLENGES ── */}
        <Section id="practice">
          <SectionTitle marker="PRACTICE">Progressive Practice System</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl mb-6">
            Test and reinforce your mathematical problem-solving skills across foundation, logic building,
            and challenge tiers.
          </p>

          <PracticeCard
            level="Foundation"
            title="Check if a Number is a Power of Two"
            desc="Given an integer n, return true if it is a power of two (i.e. n == 2^k for some integer k). Otherwise return false."
            hint="A power of two in binary has exactly one bit set. What happens when you compute n & (n - 1)?"
            code={`bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}`}
          />

          <PracticeCard
            level="Logic Building"
            title="Count the Total Number of Subarrays Having Sum Divisible by K"
            desc="Given an integer array nums and an integer k, find the total number of non-empty continuous subarrays whose sum is divisible by k."
            hint="Let prefix sum be P[j]. We want (P[j] - P[i]) % k == 0 ⟹ P[j] % k == P[i] % k. Count frequency of prefix remainders using a hash map or frequency array!"
            code={`int subarraysDivByK(vector<int>& nums, int k) {
    unordered_map<int, int> remainderFreq;
    remainderFreq[0] = 1; // Base: empty prefix sum
    
    int prefixSum = 0;
    int count = 0;
    
    for (int x : nums) {
        prefixSum += x;
        int rem = (prefixSum % k + k) % k; // Safe positive modulo
        if (remainderFreq.count(rem)) {
            count += remainderFreq[rem];
        }
        remainderFreq[rem]++;
    }
    return count;
}`}
          />

          <PracticeCard
            level="Challenge"
            title="Count Total Set Bits from 1 to N"
            desc="Given a positive integer n, count the total number of set bits (1s) in the binary representations of all numbers from 1 to n."
            hint="For each bit position i (value 2^i), the bit alternates between 0 and 1 in blocks of size 2^i. Count complete pairs of 2^(i+1) and partial remainder blocks!"
            code={`int countSetBitsUpToN(int n) {
    int totalBits = 0;
    int i = 0;
    while ((1 << i) <= n) {
        int blockLength = 1 << (i + 1);
        int fullBlocks = (n + 1) / blockLength;
        totalBits += fullBlocks * (1 << i);
        
        int remainder = (n + 1) % blockLength;
        if (remainder > (1 << i)) {
            totalBits += remainder - (1 << i);
        }
        i++;
    }
    return totalBits;
}`}
          />
        </Section>

        {/* ── FOOTER NAVIGATION (EXACT TOPIC PAGE MATCH) ── */}
        <footer className="w-full pt-10 pb-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/roadmap"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← ROADMAP</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/arrays"
              onClick={() => navigate("/arrays")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: ARRAYS →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
