import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

// Interactive Educational Visualizers
import PrimeFactorVisualizer from "../../components/math/PrimeFactorVisualizer";
import EuclideanGcdVisualizer from "../../components/math/EuclideanGcdVisualizer";
import LoopGrowthVisualizer from "../../components/math/LoopGrowthVisualizer";
import BitwiseWorkbench from "../../components/math/BitwiseWorkbench";
import FastPowerVisualizer from "../../components/math/FastPowerVisualizer";
import CoordinateGeometryVisualizer from "../../components/math/CoordinateGeometryVisualizer";
import SpecialNumberAnalyzer from "../../components/math/SpecialNumberAnalyzer";

/* ──────────────────────────────────────────────────────────
   SYNTAX HIGHLIGHTING & EDITORIAL CODE BLOCK
────────────────────────────────────────────────────────── */

const KW_LIST =
  "int|long|long long|double|float|void|char|bool|string|vector|size_t|for|while|do|if|else|return|using|namespace|NULL|nullptr|true|false|sizeof|printf|scanf|cout|cin|endl|struct|class|auto|const|unordered_map|unordered_set|queue|stack|pair";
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

function EditorialCode({ title, language = "C++", code }) {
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
    <div className="w-full py-5 border-t border-slate-200 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between gap-4 pb-3 mb-2">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="text-[11px] sm:text-xs font-mono text-blue-700 uppercase tracking-wider font-bold">
            {language}
          </span>
          <span className="text-slate-400 text-xs">/</span>
          <h4 className="text-xs sm:text-sm lg:text-base font-bold text-slate-900 tracking-tight font-mono">
            {title}
          </h4>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="group inline-flex items-center gap-1.5 text-xs font-mono text-slate-700 hover:text-slate-950 transition-colors cursor-pointer border-b border-slate-300 hover:border-slate-900 pb-0.5 font-medium"
        >
          <span>{copied ? "✓ Copied" : "Copy"}</span>
          <span className="text-slate-500 group-hover:text-slate-950 transition-colors text-xs">↗</span>
        </button>
      </div>

      <div className="w-full font-mono text-xs sm:text-[13px] leading-6 select-text overflow-hidden">
        {lines.map((line, idx) => (
          <div
            key={idx}
            className="flex items-start hover:bg-slate-100/70 py-[1px] -mx-2 px-2 rounded transition-colors"
          >
            <span className="text-slate-500 text-xs font-mono select-none w-7 sm:w-8 shrink-0 text-right pr-3 sm:pr-4 pt-0.5 font-medium">
              {String(idx + 1).padStart(2, "0")}
            </span>
            <span className="text-slate-900 whitespace-pre-wrap break-words flex-1 font-mono">
              {highlightLine(line)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   TYPOGRAPHIC SECTION PRIMITIVES (CLEAN UNBOXED FLOW)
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

function SectionHeading({ children, subtitle }) {
  return (
    <div className="mb-6 sm:mb-8">
      {subtitle && <SectionMarker>{subtitle}</SectionMarker>}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
        {children}
      </h2>
    </div>
  );
}

function SubsectionHeading({ children }) {
  return (
    <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-mono mt-8 mb-3">
      {children}
    </h3>
  );
}

function Complexity({ time, space }) {
  return (
    <div className="my-2 text-xs font-mono text-slate-700">
      <strong>Time:</strong> <code className="text-blue-900 font-bold">{time}</code>
      {space && (
        <>
          <span className="mx-2 text-slate-300">·</span>
          <strong>Space:</strong> <code className="text-slate-900 font-bold">{space}</code>
        </>
      )}
    </div>
  );
}

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Think Before Code", "#think-system"],
  ["1. Number Fundamentals", "#number-fundamentals"],
  ["2. Special Number Types", "#special-numbers"],
  ["3. Digit Mathematics", "#digit-math"],
  ["4. Divisibility & Factors", "#divisibility"],
  ["5. Prime Mathematics", "#primes"],
  ["6. GCD & LCM", "#gcd-lcm"],
  ["7. Sequences & Progressions", "#sequences"],
  ["8. Factorials & Trailing Zeros", "#factorials"],
  ["9. Counting & Combinatorics", "#combinatorics"],
  ["10. Mathematics of Loops", "#loops-math"],
  ["11. Modular Arithmetic", "#modular-math"],
  ["12. Binary Exponentiation", "#bin-exp"],
  ["13. Bitwise Mathematics", "#bitwise-math"],
  ["14. Geometry for DSA", "#geometry"],
  ["15. Recurrences", "#recurrences"],
  ["16. Math Behind DSA", "#dsa-connections"],
  ["17. Programming Tricks", "#math-tricks"],
  ["18. Interactive Classifier", "#interactive-analyzer"],
  ["20. Practice Challenges", "#practice"],
  ["22. Common Pitfalls", "#common-mistakes"],
  ["23. One-Page Cheat Sheet", "#final-cheat-sheet"],
];

/* ──────────────────────────────────────────────────────────
   MAIN PROGRAMMING MATHEMATICS TOPIC PAGE
────────────────────────────────────────────────────────── */

export default function ProgrammingMath() {
  const navigate = useNavigate();
  const [cheatFilter, setCheatFilter] = useState("all");
  const [cheatSearch, setCheatSearch] = useState("");

  const [hint1, setHint1] = useState(false);
  const [sol1, setSol1] = useState(false);

  const [hint2, setHint2] = useState(false);
  const [sol2, setSol2] = useState(false);

  const [hint3, setHint3] = useState(false);
  const [sol3, setSol3] = useState(false);

  const specialNumberCheatData = [
    { type: "Prime", cat: "Prime", recognition: "Exactly 2 divisors (1 and n)", ex: "2, 3, 5, 17", comp: "O(√n)", note: "0 and 1 are NOT prime. 2 is only even prime." },
    { type: "Composite", cat: "Prime", recognition: "More than 2 positive divisors", ex: "4, 6, 8, 9, 12", comp: "O(√n)", note: "All non-prime positive integers > 1." },
    { type: "Co-Prime", cat: "Prime", recognition: "gcd(a, b) == 1", ex: "(8, 9), (14, 15)", comp: "O(log min(a,b))", note: "Neither number needs to be prime individually!" },
    { type: "Twin Prime", cat: "Prime", recognition: "Prime pair with difference 2", ex: "(3,5), (11,13), (17,19)", comp: "O(√n)", note: "Consecutive odd prime numbers." },
    { type: "Cousin Prime", cat: "Prime", recognition: "Prime pair with difference 4", ex: "(3,7), (7,11), (13,17)", comp: "O(√n)", note: "Prime pairs with difference 4." },
    { type: "Sexy Prime", cat: "Prime", recognition: "Prime pair with difference 6", ex: "(5,11), (7,13), (11,17)", comp: "O(√n)", note: "Prime pairs with difference 6." },
    { type: "Emirp Number", cat: "Prime", recognition: "Prime whose reverse is different prime", ex: "13 ➔ 31, 17 ➔ 71", comp: "O(√n)", note: "Prime backwards and forwards." },
    { type: "Circular Prime", cat: "Prime", recognition: "All cyclic digit rotations are prime", ex: "197 (197, 971, 719)", comp: "O(k · √n)", note: "Test primality for all k digit rotations." },
    { type: "Mersenne Number", cat: "Prime", recognition: "2^p - 1 (Mersenne Prime if prime)", ex: "3, 7, 31, 127", comp: "O(p)", note: "Connected to even perfect numbers via 2^(p-1)(2^p - 1)." },
    { type: "Fermat Number", cat: "Prime", recognition: "2^(2^n) + 1", ex: "3, 5, 17, 257, 65537", comp: "O(2^n)", note: "Fermat primes." },
    { type: "Sophie Germain Prime", cat: "Prime", recognition: "p and 2p + 1 are both prime", ex: "2, 3, 5, 11, 23", comp: "O(√p)", note: "Used in cryptography." },
    { type: "Palindrome", cat: "Digit", recognition: "n == reverse(n)", ex: "121, 1331, 1221", comp: "O(log₁₀ n)", note: "Reverse half to prevent 32-bit integer overflow." },
    { type: "Armstrong / Narcissistic", cat: "Digit", recognition: "Sum of d^k == n for k digits", ex: "153, 370, 371, 9474", comp: "O(k)", note: "153 = 1³ + 5³ + 3³." },
    { type: "Disarium Number", cat: "Digit", recognition: "Sum of d_i^i == n (positional power)", ex: "135 (1¹ + 3² + 5³ = 135)", comp: "O(k)", note: "Digit powered to its 1-based index." },
    { type: "Harshad / Niven", cat: "Digit", recognition: "n % digitSum(n) == 0", ex: "18 (18 % 9 == 0), 24", comp: "O(log₁₀ n)", note: "Cleanly divisible by sum of its digits." },
    { type: "Automorphic", cat: "Digit", recognition: "n² ends with n", ex: "5 (25), 6 (36), 76 (5776)", comp: "O(log₁₀ n)", note: "Modulo 10^k matches n." },
    { type: "Neon Number", cat: "Digit", recognition: "digitSum(n²) == n", ex: "9 (9²=81, 8+1=9)", comp: "O(log₁₀ n)", note: "Digit sum of square equals original." },
    { type: "Spy Number", cat: "Digit", recognition: "digitSum(n) == digitProduct(n)", ex: "1124 (Sum=8, Prod=8)", comp: "O(log₁₀ n)", note: "Sum and product of digits match." },
    { type: "Happy Number", cat: "Digit", recognition: "Repeated square-digit-sum reaches 1", ex: "19 ➔ 82 ➔ 68 ➔ 100 ➔ 1", comp: "O(log n)", note: "Uses Floyd's Cycle Detection (Tortoise and Hare)." },
    { type: "Sad / Unhappy Number", cat: "Digit", recognition: "Repeated square-digit-sum falls into cycle", ex: "4 ➔ 16 ➔ 37 ➔ 58...", comp: "O(log n)", note: "Cycle detection." },
    { type: "Magic Number", cat: "Digit", recognition: "Repeated digit sum (digital root) == 1", ex: "19, 28, 55, 1234", comp: "O(1) / O(log n)", note: "n % 9 == 1." },
    { type: "Perfect Number", cat: "Divisor", recognition: "Sum of proper divisors == n", ex: "6 (1+2+3), 28, 496", comp: "O(√n)", note: "Even perfect numbers follow 2^(p-1)(2^p - 1)." },
    { type: "Abundant Number", cat: "Divisor", recognition: "Sum of proper divisors > n", ex: "12 (1+2+3+4+6 = 16 > 12)", comp: "O(√n)", note: "Abundance = divisorSum - n." },
    { type: "Deficient Number", cat: "Divisor", recognition: "Sum of proper divisors < n", ex: "8 (1+2+4 = 7 < 8)", comp: "O(√n)", note: "All prime numbers are deficient." },
    { type: "Almost Perfect Number", cat: "Divisor", recognition: "Proper divisors sum to n - 1", ex: "Powers of 2 (1, 2, 4, 8, 16)", comp: "O(√n)", note: "2^k - 1 divisor sum." },
    { type: "Amicable Numbers", cat: "Divisor", recognition: "divisorSum(a)=b and divisorSum(b)=a", ex: "220 and 284", comp: "O(√a + √b)", note: "Mutual divisor sum pairs." },
    { type: "Sociable Numbers", cat: "Divisor", recognition: "Divisor-sum cycles of length > 2", ex: "12496 ➔ 14288 ➔ ...", comp: "O(k · √n)", note: "Divisor cycles." },
    { type: "Powerful Number", cat: "Power", recognition: "Every prime factor p has p² | n", ex: "16, 27, 36, 72, 108", comp: "O(√n)", note: "Prime factor exponents all ≥ 2." },
    { type: "Achilles Number", cat: "Power", recognition: "Powerful but not a perfect power", ex: "72 (2³·3²), 108 (2²·3³)", comp: "O(√n)", note: "Powerful non-perfect power." },
    { type: "Triangular Number", cat: "Sequence", recognition: "n = k(k+1)/2 (8n+1 is perfect square)", ex: "1, 3, 6, 10, 15, 21", comp: "O(1)", note: "Prefix sums of natural numbers." },
    { type: "Pentagonal Number", cat: "Sequence", recognition: "n = k(3k-1)/2", ex: "1, 5, 12, 22, 35", comp: "O(1)", note: "24n + 1 is a square." },
    { type: "Hexagonal Number", cat: "Sequence", recognition: "n = k(2k-1)", ex: "1, 6, 15, 28, 45", comp: "O(1)", note: "8n + 1 is a square." },
    { type: "Fibonacci Number", cat: "Sequence", recognition: "F(n) = F(n-1) + F(n-2)", ex: "0, 1, 1, 2, 3, 5, 8, 13", comp: "O(1) test / O(log n)", note: "Tested via 5n² ± 4 being a square." },
    { type: "Catalan Number", cat: "Combinatorics", recognition: "C_n = 1/(n+1) · (2n choose n)", ex: "1, 1, 2, 5, 14, 42, 132", comp: "O(n)", note: "Valid parentheses, BST structures, Dyck paths." },
    { type: "Bell Numbers", cat: "Combinatorics", recognition: "Counts partitions of a set of n elements", ex: "1, 1, 2, 5, 15, 52", comp: "O(n²)", note: "Set partitions." },
    { type: "Kaprekar Number", cat: "Other", recognition: "n² splits into 2 parts summing to n", ex: "45 (45²=2025, 20+25=45)", comp: "O(log₁₀ n)", note: "Split index can be any position with right part > 0." },
    { type: "Smith Number", cat: "Other", recognition: "Composite with digit sum == prime factor digit sum", ex: "4 (4=2+2), 22 (4=2+1+1)", comp: "O(√n)", note: "Break down into prime factors with multiplicity." },
    { type: "Self Number", cat: "Other", recognition: "Cannot be generated by m + digitSum(m)", ex: "1, 3, 5, 7, 9, 20, 31", comp: "O(n)", note: "Columbian numbers." },
    { type: "Keith Number", cat: "Other", recognition: "Digit-generated recurrence reaches n", ex: "14, 19, 28, 47, 61, 75", comp: "O(k)", note: "Digit recurrence." },
  ];

  const filteredCheatData = useMemo(() => {
    return specialNumberCheatData.filter((item) => {
      const matchesCat = cheatFilter === "all" || item.cat.toLowerCase() === cheatFilter.toLowerCase();
      const matchesSearch =
        cheatSearch === "" ||
        item.type.toLowerCase().includes(cheatSearch.toLowerCase()) ||
        item.recognition.toLowerCase().includes(cheatSearch.toLowerCase()) ||
        item.note.toLowerCase().includes(cheatSearch.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [cheatFilter, cheatSearch]);

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HEADER / HERO AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>FOUNDATIONAL LOGIC · CORE</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 00
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Programming Mathematics
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            Turn mathematical patterns into programming logic. Learn the mathematical ideas behind common programming problems, recognize patterns, derive algorithms, and convert mathematical reasoning into efficient code.
          </p>

          {/* JUMP TO NAVIGATION */}
          <div className="pt-6 border-t border-slate-200">
            <div className="text-slate-600 uppercase tracking-wider text-xs font-mono font-bold mb-3">
              JUMP TO:
            </div>
            <div className="flex flex-wrap items-center gap-2 max-w-full">
              {JUMP_LINKS.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 hover:border-slate-400 text-slate-800 hover:text-slate-950 transition-colors text-xs font-mono font-semibold shadow-2xs"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* ── OVERVIEW & PIPELINE ── */}
        <Section id="overview">
          <SectionHeading subtitle="Philosophy">The Math-to-Code Pipeline</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            The goal is not to memorize disconnected mathematical formulas, but to understand how
            mathematics helps you think before writing code. Every efficient algorithm is a formalized
            mathematical observation derived through this deductive sequence:
          </p>

          <div className="my-6 text-xs sm:text-sm font-mono space-y-2 text-slate-800 leading-relaxed">
            <div><strong>1. Mathematical Concept:</strong> Identify parity, divisors, bits, progressions, or invariants.</div>
            <div><strong>2. Pattern Recognition:</strong> Observe repeating cycles, symmetry, factor pairs, or logarithmic reductions.</div>
            <div><strong>3. Logical Invariant:</strong> Formulate the condition that remains unconditionally true throughout computation.</div>
            <div><strong>4. Algorithm:</strong> Define state transitions, loop termination bounds, and base cases.</div>
            <div><strong>5. Clean Code:</strong> Write overflow-safe, robust C++ implementation with minimal runtime complexity.</div>
          </div>
        </Section>

        {/* ── SECTION 21: THINK BEFORE CODE FRAMEWORK ── */}
        <Section id="think-system">
          <SectionHeading subtitle="Deductive Framework · Section 21">10-Step Deductive Thinking Framework</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-6">
            When approaching an algorithmic math problem in interviews or contests, apply this structured sequence:
          </p>

          <div className="space-y-4 text-sm text-slate-800">
            <div>
              <div className="font-bold font-mono text-xs uppercase text-slate-500 mb-0.5">1. Problem Statement</div>
              <p>Determine if integer <code className="font-mono">n</code> is Prime in <code className="font-mono">O(√n)</code> without checking all <code className="font-mono">n - 1</code> potential divisors.</p>
            </div>

            <div>
              <div className="font-bold font-mono text-xs uppercase text-slate-500 mb-0.5">2. What Do We Know?</div>
              <p>A prime number <code className="font-mono">n &gt; 1</code> has exactly two positive divisors: 1 and <code className="font-mono">n</code>.</p>
            </div>

            <div>
              <div className="font-bold font-mono text-xs uppercase text-slate-500 mb-0.5">3. Mathematical Relationship</div>
              <p>
                If <code className="font-mono">n</code> is composite, it factors as <code className="font-mono">n = a × b</code>.
                If both <code className="font-mono">a &gt; √n</code> and <code className="font-mono">b &gt; √n</code>, their product <code className="font-mono">a × b &gt; n</code>, which is impossible. Therefore, at least one factor must satisfy <code className="font-mono font-bold">a ≤ √n</code>.
              </p>
            </div>

            <div>
              <div className="font-bold font-mono text-xs uppercase text-slate-500 mb-0.5">4. Pattern Recognition</div>
              <p>
                For <code className="font-mono">n = 36</code>, factor pairs are (1,36), (2,18), (3,12), (4,9), and (6,6). All pairs repeat in reverse after <code className="font-mono">√36 = 6</code>. Testing divisors up to <code className="font-mono">⌊√n⌋</code> checks all possible factors.
              </p>
            </div>

            <div>
              <div className="font-bold font-mono text-xs uppercase text-slate-500 mb-0.5">5. Logical Invariant</div>
              <p>
                If no integer in the range <code className="font-mono">[2, ⌊√n⌋]</code> divides <code className="font-mono">n</code>, then no integer in <code className="font-mono">[⌊√n⌋ + 1, n - 1]</code> can divide <code className="font-mono">n</code>.
              </p>
            </div>

            <div>
              <div className="font-bold font-mono text-xs uppercase text-slate-500 mb-0.5">6. Algorithmic Steps</div>
              <ol className="list-decimal list-inside space-y-1 text-slate-700 text-xs sm:text-sm">
                <li>If <code className="font-mono">n ≤ 1</code>, return <code className="font-mono">false</code>.</li>
                <li>If <code className="font-mono">n ≤ 3</code>, return <code className="font-mono">true</code>.</li>
                <li>If <code className="font-mono">n % 2 == 0</code> or <code className="font-mono">n % 3 == 0</code>, return <code className="font-mono">false</code>.</li>
                <li>Loop <code className="font-mono">i</code> from 5 to <code className="font-mono">√n</code> with step <code className="font-mono">i += 6</code>, checking both <code className="font-mono">i</code> and <code className="font-mono">i + 2</code> (6k ± 1 rule).</li>
                <li>If no divisor divides <code className="font-mono">n</code>, return <code className="font-mono">true</code>.</li>
              </ol>
            </div>

            <EditorialCode
              title="6k ± 1 Prime Primality Check"
              language="C++"
              code={`bool isPrime(long long n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 == 0 || n % 3 == 0) return false;

    // 6k ± 1 optimization: all primes > 3 are of the form 6k ± 1
    for (long long i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0) return false;
    }
    return true;
}`}
            />

            <div>
              <div className="font-bold font-mono text-xs uppercase text-slate-500 mb-0.5">8. Step-by-Step Dry Run</div>
              <div className="text-xs font-mono text-slate-700">
                For n = 37: 37 &gt; 3, 37%2 ≠ 0, 37%3 ≠ 0. Loop checks i = 5 (37%5 ≠ 0) and i = 7 (37%7 ≠ 0). Loop ends at i = 11 &gt; √37. Returns true in 1 step!
              </div>
            </div>

            <Complexity time="O(√n / 6) ≈ O(√n)" space="O(1)" />

            <div className="text-xs text-slate-600">
              <strong>10. Common Mistake:</strong> Treating 0 or 1 as prime, or writing <code className="font-mono">i &lt;= sqrt(n)</code> inside the loop condition which recomputes floating-point square root on every iteration.
            </div>
          </div>
        </Section>

        {/* ── SECTION 1: NUMBER FUNDAMENTALS ── */}
        <Section id="number-fundamentals">
          <SectionHeading subtitle="Section 1">Number Fundamentals for Programmers</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-6">
            Choosing the correct numerical representation and understanding domain boundaries prevents
            silent overflow and truncation bugs.
          </p>

          <div className="space-y-6 text-sm text-slate-800">
            <div>
              <h4 className="font-bold font-mono text-slate-900">Natural Numbers (ℕ)</h4>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                1, 2, 3, 4, ... Used for 1-based indexing, element counts, permutations, and array sizing. In C++: <code className="font-mono">unsigned int</code> or <code className="font-mono">size_t</code>.
              </p>
            </div>

            <div>
              <h4 className="font-bold font-mono text-slate-900">Whole Numbers (𝕎)</h4>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                0, 1, 2, 3, ... Used for 0-based array indexing, base cases in recursion/dynamic programming, and empty state representations. Zero represents the additive identity.
              </p>
            </div>

            <div>
              <h4 className="font-bold font-mono text-slate-900">Integers (ℤ)</h4>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                ..., -3, -2, -1, 0, 1, 2, 3, ... Used for signed displacements, deltas, and coordinate grids. In C++: <code className="font-mono">int</code> (32-bit: -2.14×10⁹ to 2.14×10⁹) and <code className="font-mono">long long</code> (64-bit: up to ~9.22×10¹⁸).
              </p>
            </div>

            <div>
              <h4 className="font-bold font-mono text-slate-900">Rational Numbers (ℚ)</h4>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                Numbers expressible as <code className="font-mono">p / q</code> with <code className="font-mono">q ≠ 0</code>. In competitive programming, avoid floating-point inaccuracies by cross-multiplying: <code className="font-mono">a/b == c/d ⟺ a*d == b*c</code>.
              </p>
            </div>

            <div>
              <h4 className="font-bold font-mono text-slate-900">Irrational Numbers (𝕀)</h4>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                Non-repeating decimals such as <code className="font-mono">√2, √3, π</code>. Always compare floating-point values with an epsilon tolerance: <code className="font-mono">std::abs(a - b) &lt; 1e-9</code>.
              </p>
            </div>

            <div>
              <h4 className="font-bold font-mono text-slate-900">Real Numbers (ℝ) &amp; Complex Numbers (ℂ)</h4>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                Real numbers combine rational and irrational sets. Complex numbers (<code className="font-mono">a + b·i</code>) are used in Fast Fourier Transform (FFT) for $O(n \log n)$ polynomial multiplication.
              </p>
            </div>
          </div>

          <SubsectionHeading>Number Classification Reference</SubsectionHeading>
          <div className="overflow-x-auto my-4 border border-slate-200 rounded">
            <table className="w-full text-left font-mono text-xs bg-white">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-2.5 px-3">Classification</th>
                  <th className="py-2.5 px-3">Definition &amp; Example</th>
                  <th className="py-2.5 px-3">Mathematical Test</th>
                  <th className="py-2.5 px-3">Programming Expression (C++)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Even Number</td>
                  <td className="py-2 px-3">Divisible by 2 (e.g. 0, 2, -4)</td>
                  <td className="py-2 px-3">n = 2k</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">(n &amp; 1) == 0</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Odd Number</td>
                  <td className="py-2 px-3">Leaves remainder 1 mod 2 (e.g. 1, -3)</td>
                  <td className="py-2 px-3">n = 2k + 1</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">(n &amp; 1) != 0</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Prime Number</td>
                  <td className="py-2 px-3">Exactly 2 positive divisors (e.g. 2, 3, 5, 17)</td>
                  <td className="py-2 px-3">Divisors: &#123;1, n&#125;</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">isPrime(n) in O(√n)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Composite Number</td>
                  <td className="py-2 px-3">&gt; 2 positive divisors (e.g. 4, 6, 8, 9)</td>
                  <td className="py-2 px-3">n = a × b</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">n &gt; 1 &amp;&amp; !isPrime(n)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Co-Prime Pair</td>
                  <td className="py-2 px-3">No common factor other than 1 (e.g. 8, 9)</td>
                  <td className="py-2 px-3">gcd(a, b) = 1</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">std::gcd(a, b) == 1</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Perfect Square</td>
                  <td className="py-2 px-3">Product of integer with itself (0, 1, 4, 25)</td>
                  <td className="py-2 px-3">n = k²</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">long long r = round(sqrt(n)); r*r == n;</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Perfect Cube</td>
                  <td className="py-2 px-3">Product of integer 3 times (0, 1, 8, 27)</td>
                  <td className="py-2 px-3">n = k³</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">long long r = round(cbrt(n)); r*r*r == n;</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Power of 2</td>
                  <td className="py-2 px-3">1, 2, 4, 8, 16, 32, ...</td>
                  <td className="py-2 px-3">n = 2^k</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">n &gt; 0 &amp;&amp; (n &amp; (n - 1)) == 0</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Power of 3</td>
                  <td className="py-2 px-3">1, 3, 9, 27, 81, ...</td>
                  <td className="py-2 px-3">n = 3^k</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">n &gt; 0 &amp;&amp; 1162261467 % n == 0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── SECTION 2: SPECIAL NUMBER TYPES ── */}
        <Section id="special-numbers">
          <SectionHeading subtitle="Section 2">Special Number Types: Comprehensive Reference Handbook</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-8">
            Special numbers are not mere mathematical curiosities; each type embodies a core algorithmic archetype:
            digit manipulation, cycle detection via pointer tracking, divisor-pair enumeration up to √n, or prime factorization invariants.
          </p>

          {/* ────────────────────────────────────────────────────────
              2.1 DIGIT-BASED SPECIAL NUMBERS
          ──────────────────────────────────────────────────────── */}
          <div className="mb-12">
            <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider text-blue-700 mb-4 pb-2 border-b border-blue-200">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              2.1 Digit-Based Special Numbers
            </div>

            <div className="space-y-10">
              {/* 1.1 Palindrome */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">1.1 Palindrome Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A number that remains identical when its decimal digits are read in reverse order.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Mathematical Condition:</strong> <code className="text-blue-900 font-bold">reverse(n) == n</code></div>
                  <div><strong>Valid Examples:</strong> 121, 1331, 1221, 7</div>
                  <div><strong>Non-Example:</strong> 123 (reverse is 321 ≠ 123)</div>
                </div>

                <div className="text-xs text-slate-700 leading-relaxed mb-3 space-y-1">
                  <div><strong>Step-by-Step Dry Run for 121:</strong></div>
                  <div className="font-mono bg-white p-2.5 rounded border border-slate-200">
                    Step 1: digit = 121 % 10 = 1 ➔ rev = 0·10 + 1 = 1, n = 12<br />
                    Step 2: digit = 12 % 10 = 2 ➔ rev = 1·10 + 2 = 12, n = 1<br />
                    Step 3: digit = 1 % 10 = 1 ➔ rev = 12·10 + 1 = 121, n = 0<br />
                    Comparison: 121 == 121 ➔ <strong>true</strong>
                  </div>
                </div>

                <p className="text-xs text-slate-700 mb-2">
                  <strong>Programming Trick:</strong> In interview questions (e.g. LeetCode 9), reverse only the lower half of digits by checking <code className="font-mono">while (x &gt; rev)</code>. This completely prevents 32-bit signed integer overflow without requiring 64-bit storage.
                </p>

                <EditorialCode
                  title="Palindrome Check (Half-Reversal Algorithm)"
                  language="C++"
                  code={`bool isPalindrome(int x) {
    // Negative numbers and non-zero multiples of 10 cannot be palindromes
    if (x < 0 || (x % 10 == 0 && x != 0)) return false;

    int rev = 0;
    while (x > rev) {
        rev = rev * 10 + (x % 10);
        x /= 10;
    }
    // For even digit lengths: x == rev; for odd digit lengths: x == rev / 10
    return x == rev || x == rev / 10;
}`}
                />
                <Complexity time="O(log₁₀ n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 1.2 Armstrong */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">1.2 Armstrong / Narcissistic Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A k-digit integer where the sum of each of its digits raised to the power of k (the total number of digits) equals the original integer.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>General Formula:</strong> <code className="text-blue-900 font-bold">n = ∑ (d_i)^k</code>, where k = ⌊log₁₀(n)⌋ + 1</div>
                  <div><strong>3-Digit Example (153):</strong> 1³ + 5³ + 3³ = 1 + 125 + 27 = <strong>153</strong></div>
                  <div><strong>4-Digit Example (1634):</strong> 1⁴ + 6⁴ + 3⁴ + 4⁴ = 1 + 1296 + 81 + 256 = <strong>1634</strong></div>
                </div>

                <div className="text-xs text-slate-700 leading-relaxed mb-3">
                  <strong>Algorithm &amp; Dry Run (153):</strong> First count total digits (k = 3). Next, extract digits iteratively: 3³=27, 5³=125, 1³=1. Sum = 27 + 125 + 1 = 153.
                </div>

                <p className="text-xs text-slate-700 mb-2">
                  <strong>Common Beginner Trap:</strong> Hardcoding the exponent to 3 (i.e. <code className="font-mono">d * d * d</code>). A 4-digit Armstrong number requires power 4, a 5-digit requires power 5. Always compute k dynamically.
                </p>

                <EditorialCode
                  title="Armstrong Number (General k-Digit Dynamic Power)"
                  language="C++"
                  code={`bool isArmstrong(int n) {
    if (n < 0) return false;
    int temp = n, k = 0;
    while (temp > 0) { k++; temp /= 10; }
    
    temp = n;
    long long sum = 0;
    while (temp > 0) {
        int d = temp % 10;
        long long p = 1;
        for (int i = 0; i < k; i++) p *= d;
        sum += p;
        temp /= 10;
    }
    return sum == n;
}`}
                />
                <Complexity time="O(log₁₀ n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 1.3 Disarium */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">1.3 Disarium Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A number where the sum of its decimal digits powered by their respective 1-based positions (from left to right) equals the number itself.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Formula:</strong> <code className="text-blue-900 font-bold">n = d₁¹ + d₂² + d₃³ + ... + dₖᵏ</code></div>
                  <div><strong>Example (135):</strong> 1¹ + 3² + 5³ = 1 + 9 + 125 = <strong>135</strong></div>
                  <div><strong>Example (175):</strong> 1¹ + 7² + 5³ = 1 + 49 + 125 = <strong>175</strong></div>
                  <div><strong>Difference from Armstrong:</strong> Armstrong uses a fixed power k for all digits; Disarium powers each digit by its positional index.</div>
                </div>

                <EditorialCode
                  title="Disarium Number Check"
                  language="C++"
                  code={`bool isDisarium(int n) {
    if (n < 0) return false;
    string s = to_string(n);
    long long sum = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        int d = s[i] - '0';
        long long p = 1;
        for (int j = 0; j <= i; j++) p *= d; // power is (i + 1)
        sum += p;
    }
    return sum == n;
}`}
                />
                <Complexity time="O(log₁₀ n)" space="O(log₁₀ n)" />
              </div>

              <hr className="border-slate-200" />

              {/* 1.4 Harshad */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">1.4 Harshad / Niven Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> An integer that is evenly divisible by the sum of its own decimal digits (meaning the remainder is 0).
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Condition:</strong> <code className="text-blue-900 font-bold">n % digitSum(n) == 0</code></div>
                  <div><strong>Example (18):</strong> Digit sum = 1 + 8 = 9 ➔ 18 % 9 == 0 ➔ <strong>Harshad</strong></div>
                  <div><strong>Example (21):</strong> Digit sum = 2 + 1 = 3 ➔ 21 % 3 == 0 ➔ <strong>Harshad</strong></div>
                  <div><strong>Non-Example (19):</strong> Digit sum = 1 + 9 = 10 ➔ 19 % 10 = 9 ≠ 0 ➔ <strong>Not Harshad</strong></div>
                </div>

                <EditorialCode
                  title="Harshad (Niven) Number Verification"
                  language="C++"
                  code={`bool isHarshad(int n) {
    if (n <= 0) return false;
    int temp = n, sum = 0;
    while (temp > 0) {
        sum += temp % 10;
        temp /= 10;
    }
    return (n % sum == 0);
}`}
                />
                <Complexity time="O(log₁₀ n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 1.5 Automorphic */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">1.5 Automorphic Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A number whose square ends with the exact digits of the number itself.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Modular Condition:</strong> <code className="text-blue-900 font-bold">n² % 10^(digits(n)) == n</code></div>
                  <div><strong>Example 1:</strong> 5² = 25 ➔ ends in <strong>5</strong></div>
                  <div><strong>Example 2:</strong> 25² = 625 ➔ ends in <strong>25</strong></div>
                  <div><strong>Example 3:</strong> 76² = 5776 ➔ ends in <strong>76</strong></div>
                </div>

                <EditorialCode
                  title="Automorphic Number Check"
                  language="C++"
                  code={`bool isAutomorphic(long long n) {
    if (n < 0) return false;
    long long sq = n * n;
    long long mod = 1;
    long long temp = n;
    while (temp > 0) {
        mod *= 10;
        temp /= 10;
    }
    return (sq % mod) == n;
}`}
                />
                <Complexity time="O(log₁₀ n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 1.6 Neon */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">1.6 Neon Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A number where the sum of the digits of its square is equal to the original number.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Condition:</strong> <code className="text-blue-900 font-bold">digitSum(n²) == n</code></div>
                  <div><strong>Example (9):</strong> 9² = 81 ➔ 8 + 1 = <strong>9</strong> (Neon)</div>
                  <div><strong>Example (0 &amp; 1):</strong> 0² = 0 ➔ 0; 1² = 1 ➔ 1</div>
                  <div><strong>Note:</strong> In base 10, only 0, 1, and 9 are Neon numbers.</div>
                </div>

                <EditorialCode
                  title="Neon Number Check"
                  language="C++"
                  code={`bool isNeon(int n) {
    long long sq = (long long)n * n;
    int sum = 0;
    while (sq > 0) {
        sum += sq % 10;
        sq /= 10;
    }
    return sum == n;
}`}
                />
                <Complexity time="O(log₁₀(n²)) = O(log₁₀ n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 1.7 Spy */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">1.7 Spy Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A number where the sum of its decimal digits equals the product of its decimal digits.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Condition:</strong> <code className="text-blue-900 font-bold">∑ d_i == ∏ d_i</code></div>
                  <div><strong>Example (1124):</strong> Sum = 1+1+2+4 = 8 | Product = 1×1×2×4 = <strong>8</strong> (Match)</div>
                  <div><strong>Example (123):</strong> Sum = 1+2+3 = 6 | Product = 1×2×3 = <strong>6</strong> (Match)</div>
                  <div><strong>Edge Case:</strong> Any integer containing digit 0 will have product 0, so it can only be Spy if its sum is also 0 (n = 0).</div>
                </div>

                <EditorialCode
                  title="Spy Number Check"
                  language="C++"
                  code={`bool isSpy(int n) {
    if (n < 0) return false;
    long long sum = 0, prod = 1;
    int temp = n;
    while (temp > 0) {
        int d = temp % 10;
        sum += d;
        prod *= d;
        temp /= 10;
    }
    return sum == prod;
}`}
                />
                <Complexity time="O(log₁₀ n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 1.8 Happy Number */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">1.8 Happy Number (Floyd's Cycle Detection)</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> Starting with any positive integer, replace the number by the sum of the squares of its digits, and repeat the process until the number equals 1 (where it stays), or it loops endlessly in a cycle which does not include 1. Those numbers for which this process ends in 1 are <strong>Happy</strong>.
                </p>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Dry Run for 19 (Happy):</strong></div>
                  <div>1² + 9² = 1 + 81 = 82</div>
                  <div>8² + 2² = 64 + 4 = 68</div>
                  <div>6² + 8² = 36 + 64 = 100</div>
                  <div>1² + 0² + 0² = <strong>1 (Happy!)</strong></div>
                  <div className="pt-2 text-slate-600"><strong>Unhappy Cycle (e.g. 4):</strong> 4 ➔ 16 ➔ 37 ➔ 58 ➔ 89 ➔ 145 ➔ 42 ➔ 20 ➔ 4 (trapped in cycle).</div>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed mb-2">
                  <strong>The DSA Connection — Floyd's Tortoise &amp; Hare:</strong> This is a classic cycle detection problem identical to detecting a loop in a Linked List. Instead of maintaining a hash set of seen numbers ($O(k)$ memory), we maintain two pointers: a <code className="font-mono">slow</code> pointer that takes 1 step and a <code className="font-mono">fast</code> pointer that takes 2 steps. If there is a cycle, <code className="font-mono">fast</code> will inevitably catch <code className="font-mono">slow</code> in $O(1)$ auxiliary space.
                </p>

                <EditorialCode
                  title="Happy Number via Floyd's Cycle Finding Algorithm"
                  language="C++"
                  code={`int getNextSquareSum(int n) {
    int sum = 0;
    while (n > 0) {
        int d = n % 10;
        sum += d * d;
        n /= 10;
    }
    return sum;
}

bool isHappy(int n) {
    int slow = n;
    int fast = getNextSquareSum(n);
    while (fast != 1 && slow != fast) {
        slow = getNextSquareSum(slow);
        fast = getNextSquareSum(getNextSquareSum(fast));
    }
    return fast == 1;
}`}
                />
                <Complexity time="O(log n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 1.9 Magic Number */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">1.9 Magic Number (Digital Root)</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A number whose recursive sum of digits (digital root) ultimately reduces to 1.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Example (1729):</strong> 1+7+2+9 = 19 ➔ 1+9 = 10 ➔ 1+0 = <strong>1 (Magic)</strong></div>
                  <div><strong>Example (19):</strong> 1+9 = 10 ➔ 1+0 = <strong>1 (Magic)</strong></div>
                  <div><strong>Critical Distinction:</strong> A <em>Magic Number</em> computes the direct sum of digits ($\sum d_i$); a <em>Happy Number</em> computes the sum of the squares of digits ($\sum d_i^2$). They are mathematically distinct.</div>
                  <div><strong>O(1) Modulo Trick:</strong> The digital root of any positive number in base 10 equals <code className="font-mono">1 + (n - 1) % 9</code>. Thus, <code className="font-mono">n</code> is Magic if and only if <code className="font-mono">n % 9 == 1</code>.</div>
                </div>

                <EditorialCode
                  title="Magic Number Check (O(1) Digital Root Formula)"
                  language="C++"
                  code={`bool isMagic(int n) {
    if (n <= 0) return false;
    // O(1) digital root formula:
    return (n % 9 == 1);
}`}
                />
                <Complexity time="O(1)" space="O(1)" />
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────────────────
              2.2 DIVISOR-BASED SPECIAL NUMBERS
          ──────────────────────────────────────────────────────── */}
          <div className="mb-12">
            <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider text-emerald-700 mb-4 pb-2 border-b border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              2.2 Divisor-Based Special Numbers
            </div>

            <div className="space-y-10">
              {/* 2.1 Perfect Number */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">2.1 Perfect Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A positive integer that is equal to the sum of its proper positive divisors (excluding the number itself).
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Condition:</strong> <code className="text-emerald-900 font-bold">sumProperDivisors(n) == n</code></div>
                  <div><strong>Example 1 (6):</strong> Proper divisors: 1, 2, 3 ➔ 1 + 2 + 3 = <strong>6</strong></div>
                  <div><strong>Example 2 (28):</strong> Proper divisors: 1, 2, 4, 7, 14 ➔ 1 + 2 + 4 + 7 + 14 = <strong>28</strong></div>
                  <div><strong>Other Known Values:</strong> 496, 8128, 33550336</div>
                </div>

                <p className="text-xs text-slate-700 mb-2">
                  <strong>O(√n) Divisor-Pair Traversal:</strong> If <code className="font-mono">i</code> divides <code className="font-mono">n</code>, then <code className="font-mono">n / i</code> is also a divisor. Iterating only up to <code className="font-mono">i * i &lt;= n</code> adds both divisors at once, avoiding an $O(n)$ linear scan.
                </p>

                <EditorialCode
                  title="Sum of Proper Divisors & Perfect Number Check"
                  language="C++"
                  code={`long long sumProperDivisors(long long n) {
    if (n <= 1) return 0;
    long long sum = 1; // 1 is always a proper divisor
    for (long long i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            sum += i;
            if (i * i != n) {
                sum += (n / i);
            }
        }
    }
    return sum;
}

bool isPerfect(long long n) {
    return n > 1 && sumProperDivisors(n) == n;
}`}
                />
                <Complexity time="O(√n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 2.2 Abundant & 2.3 Deficient */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">2.2 Abundant Number</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    A number where the sum of proper divisors strictly exceeds <code className="font-mono">n</code>.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Condition:</strong> sumProperDivisors(n) &gt; n</div>
                    <div><strong>Example (12):</strong> 1+2+3+4+6 = 16 &gt; 12</div>
                    <div><strong>Abundance:</strong> 16 - 12 = 4</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">2.3 Deficient Number</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    A number where the sum of proper divisors is strictly less than <code className="font-mono">n</code>.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Condition:</strong> sumProperDivisors(n) &lt; n</div>
                    <div><strong>Example (8):</strong> 1+2+4 = 7 &lt; 8</div>
                    <div><strong>Note:</strong> All prime numbers are deficient (proper divisor sum is always 1).</div>
                  </div>
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* 2.4 Almost Perfect */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">2.4 Almost Perfect Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A positive integer whose sum of proper divisors equals exactly <code className="font-mono">n - 1</code>.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Condition:</strong> <code className="text-emerald-900 font-bold">sumProperDivisors(n) == n - 1</code></div>
                  <div><strong>Known Examples:</strong> Powers of 2 (1, 2, 4, 8, 16, 32, 64...)</div>
                  <div><strong>Mathematical Proof:</strong> Divisors of 2^k are 1, 2, 4, ..., 2^(k-1). Geometric series sum = 2^k - 1 = n - 1.</div>
                </div>
                <Complexity time="O(√n) or O(1) via (n & (n-1)) == 0" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 2.5 Amicable & 2.6 Sociable */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">2.5 Amicable Numbers &amp; 2.6 Sociable Numbers</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Amicable Pair:</strong> Two distinct integers where the proper divisors of each sum to the other.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Classic Pair: (220, 284)</strong></div>
                  <div>Proper divisors of 220: 1, 2, 4, 5, 10, 11, 20, 22, 44, 55, 110 ➔ <strong>Sum = 284</strong></div>
                  <div>Proper divisors of 284: 1, 2, 4, 71, 142 ➔ <strong>Sum = 220</strong></div>
                  <div className="pt-2"><strong>Sociable Numbers (Divisor-Sum Cycles):</strong> Generalization of amicable pairs into longer cycles: <code className="font-mono">a ➔ b ➔ c ➔ ... ➔ a</code> (e.g. the 5-cycle starting at 12496).</div>
                </div>

                <EditorialCode
                  title="Amicable Pair Check"
                  language="C++"
                  code={`bool areAmicable(long long a, long long b) {
    if (a == b || a <= 1 || b <= 1) return false;
    return sumProperDivisors(a) == b && sumProperDivisors(b) == a;
}`}
                />
                <Complexity time="O(√a + √b)" space="O(1)" />
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────────────────
              2.3 PRIME-RELATED SPECIAL NUMBERS
          ──────────────────────────────────────────────────────── */}
          <div className="mb-12">
            <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider text-amber-700 mb-4 pb-2 border-b border-amber-200">
              <span className="w-2 h-2 rounded-full bg-amber-600" />
              2.3 Prime-Related Special Numbers
            </div>

            <div className="space-y-10">
              {/* 3.1 Prime & 3.2 Composite */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">3.1 Prime vs 3.2 Composite Numbers</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Prime Number:</strong> An integer greater than 1 that has exactly two positive divisors: 1 and itself (e.g. 2, 3, 5, 7, 11, 13...).
                  <strong> Composite Number:</strong> An integer greater than 1 with more than two positive divisors (e.g. 4, 6, 8, 9, 10...).
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Why 0 and 1 are NOT Prime:</strong> 1 has only 1 positive divisor; 0 has infinitely many divisors. By definition, primes require exactly 2 positive divisors.</div>
                  <div><strong>6k ± 1 Optimization:</strong> All primes greater than 3 can be written in the form <code className="font-mono">6k ± 1</code> (since 6k, 6k+2, 6k+4 are divisible by 2 and 6k+3 is divisible by 3).</div>
                </div>

                <EditorialCode
                  title="Prime Check with 6k ± 1 Optimization in O(√n)"
                  language="C++"
                  code={`bool isPrime(long long n) {
    if (n <= 1) return false;
    if (n <= 3) return true; // 2 and 3 are prime
    if (n % 2 == 0 || n % 3 == 0) return false;

    for (long long i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0)
            return false;
    }
    return true;
}`}
                />
                <Complexity time="O(√n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 3.3 Co-Prime */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">3.3 Co-Prime (Relatively Prime) Numbers</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> Two integers <code className="font-mono">a</code> and <code className="font-mono">b</code> are co-prime if their greatest common divisor equals 1: <code className="font-mono font-bold">gcd(a, b) == 1</code>.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Crucial DSA Trap:</strong> Co-prime does <em>NOT</em> mean either number is prime!</div>
                  <div><strong>Example:</strong> 8 and 15 are both composite (8 = 2³, 15 = 3×5), but <code className="font-mono">gcd(8, 15) == 1</code>. Thus, (8, 15) are co-prime.</div>
                </div>
                <Complexity time="O(log(min(a, b)))" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 3.4 Twin, 3.5 Cousin, 3.6 Sexy */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">3.4 Twin, 3.5 Cousin &amp; 3.6 Sexy Primes</h3>
                <div className="grid md:grid-cols-3 gap-4 mt-3">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs">
                    <div className="font-bold text-slate-900 font-mono mb-1">Twin Primes (Δ = 2)</div>
                    <div className="text-slate-700 mb-2">Prime pairs differing by exactly 2: <code className="font-mono">|p - q| = 2</code>.</div>
                    <div className="font-mono text-slate-900 font-semibold">(3, 5), (5, 7), (11, 13), (17, 19), (29, 31)</div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs">
                    <div className="font-bold text-slate-900 font-mono mb-1">Cousin Primes (Δ = 4)</div>
                    <div className="text-slate-700 mb-2">Prime pairs differing by exactly 4: <code className="font-mono">|p - q| = 4</code>.</div>
                    <div className="font-mono text-slate-900 font-semibold">(3, 7), (7, 11), (13, 17), (19, 23), (37, 41)</div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs">
                    <div className="font-bold text-slate-900 font-mono mb-1">Sexy Primes (Δ = 6)</div>
                    <div className="text-slate-700 mb-2">Prime pairs differing by exactly 6 (from Latin sex = 6).</div>
                    <div className="font-mono text-slate-900 font-semibold">(5, 11), (7, 13), (11, 17), (13, 19), (17, 23)</div>
                  </div>
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* 3.7 Emirp & 3.8 Circular Prime */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">3.7 Emirp Number</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    A prime number whose reversed decimal digits produce a <strong>different</strong> prime number ("prime" spelled backwards).
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Example:</strong> 13 is prime ➔ reverse is 31 (prime)</div>
                    <div><strong>Example:</strong> 17 ➔ 71, 79 ➔ 97, 107 ➔ 701</div>
                    <div><strong>Palindromic Primes Excluded:</strong> 131 is prime and reverses to 131, but because 131 == 131, it is classified as a palindromic prime, not an Emirp.</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">3.8 Circular Prime</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    A prime number that remains prime under every cyclic rotation of its digits.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Example (197):</strong></div>
                    <div>Rotation 1: 197 (Prime)</div>
                    <div>Rotation 2: 971 (Prime)</div>
                    <div>Rotation 3: 719 (Prime)</div>
                    <div>All rotations prime ➔ <strong>Circular Prime</strong></div>
                  </div>
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* 3.9 Mersenne & 3.10 Sophie Germain */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">3.9 Mersenne Prime</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    A prime number of the form <code className="font-mono">M_p = 2^p - 1</code>, where the exponent <code className="font-mono">p</code> is itself a prime.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Example (p = 3):</strong> 2³ - 1 = <strong>7</strong> (Prime)</div>
                    <div><strong>Example (p = 7):</strong> 2⁷ - 1 = <strong>127</strong> (Prime)</div>
                    <div><strong>Caution:</strong> Prime p does not guarantee M_p is prime (e.g. 2¹¹ - 1 = 2047 = 23 × 89).</div>
                    <div><strong>Euclid-Euler Theorem:</strong> Every even perfect number is generated by <code className="font-mono">2^(p-1)(2^p - 1)</code>.</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">3.10 Sophie Germain Prime</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    A prime number <code className="font-mono">p</code> such that <code className="font-mono">2p + 1</code> is also prime. The number <code className="font-mono">2p + 1</code> is called a <em>safe prime</em>.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Example (p = 11):</strong> 2(11) + 1 = <strong>23</strong> (Both prime)</div>
                    <div><strong>Example (p = 23):</strong> 2(23) + 1 = <strong>47</strong> (Both prime)</div>
                    <div><strong>Cryptography Relevance:</strong> Used in RSA and Diffie-Hellman to resist Pollard's p - 1 factorization attacks.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────────────────
              2.4 POWER-BASED SPECIAL NUMBERS
          ──────────────────────────────────────────────────────── */}
          <div className="mb-12">
            <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider text-purple-700 mb-4 pb-2 border-b border-purple-200">
              <span className="w-2 h-2 rounded-full bg-purple-600" />
              2.4 Power-Based Special Numbers
            </div>

            <div className="space-y-10">
              {/* 4.1 Perfect Square & 4.2 Perfect Cube */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">4.1 Perfect Square</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    An integer that can be expressed as the square of an integer: <code className="font-mono">n = k²</code>.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Examples:</strong> 0, 1, 4, 9, 16, 25, 36, 49, 64...</div>
                    <div><strong>Safe Verification in C++:</strong></div>
                    <div><code className="font-mono">long long r = round(sqrt(n)); return r * r == n;</code></div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">4.2 Perfect Cube</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    An integer that can be expressed as the cube of an integer: <code className="font-mono">n = k³</code>.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Examples:</strong> 0, 1, 8, 27, 64, 125, 216...</div>
                    <div><strong>Safe Verification in C++:</strong></div>
                    <div><code className="font-mono">long long r = round(cbrt(n)); return r * r * r == n;</code></div>
                  </div>
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* 4.3 Powerful & 4.4 Achilles */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">4.3 Powerful Number</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    A positive integer <code className="font-mono">n</code> such that for every prime factor <code className="font-mono">p</code> of <code className="font-mono">n</code>, <code className="font-mono">p²</code> also divides <code className="font-mono">n</code> (meaning all prime exponents in prime factorization are ≥ 2).
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Example (36):</strong> 2² × 3² ➔ Exponents (2, 2) ≥ 2 ➔ <strong>Powerful</strong></div>
                    <div><strong>Example (72):</strong> 2³ × 3² ➔ Exponents (3, 2) ≥ 2 ➔ <strong>Powerful</strong></div>
                    <div><strong>Non-Example (12):</strong> 2² × 3¹ ➔ Exponent of 3 is 1 &lt; 2 ➔ <strong>Not Powerful</strong></div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">4.4 Achilles Number</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    A number that is <strong>Powerful</strong> but is <strong>NOT a Perfect Power</strong> (i.e. cannot be expressed as <code className="font-mono">m^k</code> with integer k &gt; 1).
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Example (72):</strong> 72 = 2³ × 3². Powerful because exponents are ≥ 2. GCD of exponents is <code className="font-mono">gcd(3, 2) = 1</code>, so 72 is not a perfect power ➔ <strong>Achilles!</strong></div>
                    <div><strong>Example (108):</strong> 108 = 2² × 3³ (Achilles)</div>
                    <div><strong>Non-Example (36):</strong> 36 = 6² (is a perfect power, so not Achilles).</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────────────────
              2.5 COMBINATORIAL & SEQUENCE NUMBERS
          ──────────────────────────────────────────────────────── */}
          <div className="mb-12">
            <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider text-rose-700 mb-4 pb-2 border-b border-rose-200">
              <span className="w-2 h-2 rounded-full bg-rose-600" />
              2.5 Combinatorial &amp; Sequence Numbers
            </div>

            <div className="space-y-10">
              {/* 5.1 Triangular */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">5.1 Triangular Numbers</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> The number of dots that can form an equilateral triangle. Represents the sum of the first n natural numbers: <code className="font-mono font-bold">T_n = n(n + 1) / 2</code>.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Sequence:</strong> 1, 3, 6, 10, 15, 21, 28, 36, 45, 55...</div>
                  <div><strong>Algorithmic Connection:</strong> The total execution count of nested dependent loops <code className="font-mono">for (int i=1; i&lt;=n; i++) for (int j=1; j&lt;=i; j++)</code> is exactly the n-th triangular number <code className="font-mono">T_n = O(n²)</code>.</div>
                  <div><strong>O(1) Primality Test:</strong> An integer x is triangular if and only if <code className="font-mono">8x + 1</code> is a perfect square.</div>
                </div>
                <Complexity time="O(1)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* 5.2 Catalan & 5.3 Bell */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">5.2 Catalan Numbers</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    A sequence of natural numbers appearing in recursive counting problems: <code className="font-mono font-bold">C_n = (1 / (n + 1)) × C(2n, n)</code>.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Values:</strong> 1, 1, 2, 5, 14, 42, 132, 429...</div>
                    <div><strong>Key DSA Applications:</strong></div>
                    <div>• Number of valid matched parenthesis expressions of length 2n</div>
                    <div>• Number of structurally unique Binary Search Trees (BSTs) with n keys</div>
                    <div>• Number of non-crossing chords joining 2n points on a circle</div>
                    <div>• Number of Dyck paths of length 2n</div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-mono text-slate-900 mb-2">5.3 Bell Numbers</h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                    <code className="font-mono">B_n</code> counts the total number of ways to partition a set of <code className="font-mono">n</code> distinct elements into non-empty subsets.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2.5 text-xs font-mono text-slate-800 space-y-1">
                    <div><strong>Values:</strong> B₀=1, B₁=1, B₂=2, B₃=5, B₄=15, B₅=52...</div>
                    <div><strong>Example for {'{a, b, c}'} (B₃ = 5):</strong></div>
                    <div>1. {'{a, b, c}'}</div>
                    <div>2. {'{a}'}, {'{b, c}'}</div>
                    <div>3. {'{b}'}, {'{a, c}'}</div>
                    <div>4. {'{c}'}, {'{a, b}'}</div>
                    <div>5. {'{a}'}, {'{b}'}, {'{c}'}</div>
                    <div><strong>Recurrence:</strong> <code className="font-mono">B_(n+1) = ∑ C(n, k) · B_k</code></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────────────────
              2.6 OTHER IMPORTANT SPECIAL NUMBERS
          ──────────────────────────────────────────────────────── */}
          <div className="mb-12">
            <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-4 pb-2 border-b border-slate-200">
              <span className="w-2 h-2 rounded-full bg-slate-600" />
              2.6 Other Special Number Classes
            </div>

            <div className="space-y-10">
              {/* Kaprekar */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">Kaprekar Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A positive integer whose square in base 10 can be split into two parts that add up to the original integer (where the right part cannot be zero).
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Example 1 (45):</strong> 45² = 2025 ➔ Split into 20 and 25 ➔ 20 + 25 = <strong>45 (Kaprekar!)</strong></div>
                  <div><strong>Example 2 (297):</strong> 297² = 88209 ➔ Split into 88 and 209 ➔ 88 + 209 = <strong>297 (Kaprekar!)</strong></div>
                  <div><strong>Example 3 (9):</strong> 9² = 81 ➔ 8 + 1 = 9 (Kaprekar)</div>
                </div>

                <EditorialCode
                  title="Kaprekar Number Verification"
                  language="C++"
                  code={`bool isKaprekar(long long n) {
    if (n == 1) return true;
    if (n <= 3) return false;
    long long sq = n * n;
    long long mod = 10;
    while (mod < sq) {
        long long right = sq % mod;
        long long left = sq / mod;
        if (right > 0 && left + right == n) return true;
        mod *= 10;
    }
    return false;
}`}
                />
                <Complexity time="O(log₁₀(n²)) = O(log₁₀ n)" space="O(1)" />
              </div>

              <hr className="border-slate-200" />

              {/* Smith */}
              <div>
                <h3 className="text-xl font-bold font-mono text-slate-900 mb-2">Smith Number</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                  <strong>Definition:</strong> A composite number whose digit sum is equal to the sum of the digits of its prime factors (counted with multiplicity).
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs font-mono text-slate-800 mb-3 space-y-1">
                  <div><strong>Example (4):</strong> Digit sum = 4 | Prime factors = 2 × 2 ➔ Sum of factor digits = 2 + 2 = <strong>4 (Smith!)</strong></div>
                  <div><strong>Example (22):</strong> Digit sum = 2 + 2 = 4 | Prime factors = 2 × 11 ➔ Sum of factor digits = 2 + (1 + 1) = <strong>4 (Smith!)</strong></div>
                  <div><strong>Example (666):</strong> 6+6+6 = 18 | Factors: 2 × 3 × 3 × 37 ➔ 2 + 3 + 3 + (3 + 7) = <strong>18 (Smith!)</strong></div>
                  <div><strong>Constraint:</strong> Primes are explicitly excluded; only composite numbers qualify.</div>
                </div>

                <EditorialCode
                  title="Smith Number Verification"
                  language="C++"
                  code={`int digitSum(long long n) {
    int sum = 0;
    while (n > 0) { sum += n % 10; n /= 10; }
    return sum;
}

bool isSmith(long long n) {
    if (n <= 3) return false;
    long long temp = n;
    int factorDigitSum = 0;
    int numFactors = 0;

    for (long long i = 2; i * i <= temp; i++) {
        while (temp % i == 0) {
            factorDigitSum += digitSum(i);
            numFactors++;
            temp /= i;
        }
    }
    if (temp > 1) {
        if (temp == n) return false; // Number is prime, not composite
        factorDigitSum += digitSum(temp);
        numFactors++;
    }
    return (numFactors > 1) && (digitSum(n) == factorDigitSum);
}`}
                />
                <Complexity time="O(√n)" space="O(1)" />
              </div>
            </div>
          </div>

          {/* ────────────────────────────────────────────────────────
              2.7 SPECIAL NUMBERS COMPARISON REFERENCE TABLE
          ──────────────────────────────────────────────────────── */}
          <div className="mb-12">
            <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-4 pb-2 border-b border-slate-200">
              <span className="w-2 h-2 rounded-full bg-slate-600" />
              2.7 Special Numbers Master Comparison Reference
            </div>

            <div className="w-full overflow-x-auto my-4 border border-slate-200 rounded-lg">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-100 border-b border-slate-200 text-slate-900 font-bold">
                  <tr>
                    <th className="py-2.5 px-3">Number Type</th>
                    <th className="py-2.5 px-3">Main Mathematical Condition</th>
                    <th className="py-2.5 px-3">Canonical Example</th>
                    <th className="py-2.5 px-3">Core Programming Technique</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Palindrome</td>
                    <td className="py-2 px-3">reverse(n) == n</td>
                    <td className="py-2 px-3">121, 1331</td>
                    <td className="py-2 px-3 text-blue-800">Half-reversal loop O(log₁₀ n)</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Armstrong</td>
                    <td className="py-2 px-3">n = ∑ (digit_i)^k</td>
                    <td className="py-2 px-3">153 (1³+5³+3³=153)</td>
                    <td className="py-2 px-3 text-blue-800">Digit extraction + dynamic power</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Disarium</td>
                    <td className="py-2 px-3">n = ∑ (digit_i)^i</td>
                    <td className="py-2 px-3">135 (1¹+3²+5³=135)</td>
                    <td className="py-2 px-3 text-blue-800">Positional digit exponentiation</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Harshad (Niven)</td>
                    <td className="py-2 px-3">n % digitSum(n) == 0</td>
                    <td className="py-2 px-3">18 (18 % 9 == 0)</td>
                    <td className="py-2 px-3 text-blue-800">Digit sum accumulation</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Automorphic</td>
                    <td className="py-2 px-3">n² % 10^k == n</td>
                    <td className="py-2 px-3">25 (25²=625)</td>
                    <td className="py-2 px-3 text-blue-800">Modular suffix comparison</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Neon</td>
                    <td className="py-2 px-3">digitSum(n²) == n</td>
                    <td className="py-2 px-3">9 (9²=81 ➔ 8+1=9)</td>
                    <td className="py-2 px-3 text-blue-800">Square digit extraction</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Spy</td>
                    <td className="py-2 px-3">∑ digit_i == ∏ digit_i</td>
                    <td className="py-2 px-3">1124 (Sum=8, Prod=8)</td>
                    <td className="py-2 px-3 text-blue-800">Simultaneous sum and product tracking</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Happy</td>
                    <td className="py-2 px-3">Recursive sum of squared digits reaches 1</td>
                    <td className="py-2 px-3">19 ➔ 82 ➔ 68 ➔ 100 ➔ 1</td>
                    <td className="py-2 px-3 text-blue-800">Floyd's slow/fast pointer cycle detection</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Magic</td>
                    <td className="py-2 px-3">Digital root == 1 (n % 9 == 1)</td>
                    <td className="py-2 px-3">1729 ➔ 19 ➔ 10 ➔ 1</td>
                    <td className="py-2 px-3 text-blue-800">O(1) modulo arithmetic</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Perfect</td>
                    <td className="py-2 px-3">sumProperDivisors(n) == n</td>
                    <td className="py-2 px-3">6, 28, 496</td>
                    <td className="py-2 px-3 text-blue-800">O(√n) divisor-pair traversal</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Abundant / Deficient</td>
                    <td className="py-2 px-3">Divisor sum &gt; n (Abundant) or &lt; n (Deficient)</td>
                    <td className="py-2 px-3">12 (Abundant), 8 (Deficient)</td>
                    <td className="py-2 px-3 text-blue-800">Proper divisor accumulation</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Amicable Pair</td>
                    <td className="py-2 px-3">sumDiv(a) == b and sumDiv(b) == a</td>
                    <td className="py-2 px-3">220 and 284</td>
                    <td className="py-2 px-3 text-blue-800">Cross divisor-sum comparison</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Co-Prime</td>
                    <td className="py-2 px-3">gcd(a, b) == 1</td>
                    <td className="py-2 px-3">8 and 15</td>
                    <td className="py-2 px-3 text-blue-800">Euclidean algorithm O(log(min(a,b)))</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Emirp</td>
                    <td className="py-2 px-3">Prime whose reverse is a different prime</td>
                    <td className="py-2 px-3">13 ➔ 31</td>
                    <td className="py-2 px-3 text-blue-800">Prime check + integer reversal</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Circular Prime</td>
                    <td className="py-2 px-3">All cyclic digit rotations are prime</td>
                    <td className="py-2 px-3">197 ➔ 971 ➔ 719</td>
                    <td className="py-2 px-3 text-blue-800">String/Integer rotation + Sieve lookup</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Powerful</td>
                    <td className="py-2 px-3">p | n ➔ p² | n for all prime factors</td>
                    <td className="py-2 px-3">36, 72, 108</td>
                    <td className="py-2 px-3 text-blue-800">Prime factorization with multiplicity test</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Achilles</td>
                    <td className="py-2 px-3">Powerful but gcd of factor powers is 1</td>
                    <td className="py-2 px-3">72 (2³·3²), 108 (2²·3³)</td>
                    <td className="py-2 px-3 text-blue-800">Exponent GCD validation</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Triangular</td>
                    <td className="py-2 px-3">n = k(k + 1) / 2</td>
                    <td className="py-2 px-3">1, 3, 6, 10, 15...</td>
                    <td className="py-2 px-3 text-blue-800">8n + 1 perfect square test</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Catalan</td>
                    <td className="py-2 px-3">C_n = (1/(n+1)) × C(2n, n)</td>
                    <td className="py-2 px-3">1, 1, 2, 5, 14, 42</td>
                    <td className="py-2 px-3 text-blue-800">Dynamic Programming / Combinatorics</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Kaprekar</td>
                    <td className="py-2 px-3">n² splits into 2 parts summing to n</td>
                    <td className="py-2 px-3">45 (45²=2025 ➔ 20+25=45)</td>
                    <td className="py-2 px-3 text-blue-800">Square partition search</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 font-bold text-slate-900">Smith</td>
                    <td className="py-2 px-3">digitSum(n) == primeFactorDigitSum(n)</td>
                    <td className="py-2 px-3">4 (2+2), 22 (2+1+1)</td>
                    <td className="py-2 px-3 text-blue-800">Trial division + digit sum accumulation</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* ────────────────────────────────────────────────────────
              2.8 SPECIAL NUMBER PROBLEM-SOLVING PATTERN
          ──────────────────────────────────────────────────────── */}
          <div>
            <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-wider text-slate-700 mb-4 pb-2 border-b border-slate-200">
              <span className="w-2 h-2 rounded-full bg-slate-600" />
              2.8 Special Number Problem-Solving Meta-Pattern
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-xs sm:text-sm text-slate-800 leading-relaxed font-mono">
              <div className="font-bold text-slate-900 mb-3 text-sm">Every Special Number problem reduces to this 5-step classification pipeline:</div>
              <div className="space-y-2 text-slate-700">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center shrink-0">1</span>
                  <span><strong>Input Integer (n):</strong> Handle negative values, zero, and single-digit edge cases first.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center shrink-0">2</span>
                  <span><strong>Extract Primitives:</strong> Decompose <code className="font-mono">n</code> into decimal digits (via <code className="font-mono">% 10</code>) or prime factor pairs (via <code className="font-mono">O(√n)</code> trial division).</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center shrink-0">3</span>
                  <span><strong>Compute Target Invariant:</strong> Accumulate sums, products, exponents, or pointer state transitions.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center shrink-0">4</span>
                  <span><strong>Compare Against Mathematical Invariant:</strong> Verify equivalence, divisibility, parity, or cycle convergence.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center shrink-0">5</span>
                  <span><strong>Return Classification Result:</strong> Ensure boolean response or enumerated class matches in O(log n) or O(√n) time.</span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ── SECTION 3: DIGIT MATHEMATICS ── */}
        <Section id="digit-math">
          <SectionHeading subtitle="Section 3">Digit Mathematics &amp; Positional Systems</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            Any base-10 integer <code className="font-mono">N</code> is a polynomial: <code className="font-mono">N = dₖ·10ᵏ + ... + d₁·10¹ + d₀·10⁰</code>.
          </p>

          <div className="space-y-3 text-xs sm:text-sm text-slate-700 mb-4">
            <div><strong>Digit Extraction:</strong> Rightmost digit is <code className="font-mono">n % 10</code>; division <code className="font-mono">n /= 10</code> removes it.</div>
            <div><strong>Digit Count in O(1):</strong> For <code className="font-mono">n &gt; 0</code>: <code className="font-mono font-bold">⌊log₁₀(n)⌋ + 1</code>.</div>
            <div><strong>Digit Sum &amp; Product:</strong> Accumulated iteratively via <code className="font-mono">sum += n % 10</code> and <code className="font-mono">prod *= n % 10</code>.</div>
            <div><strong>Leading Zero Problem:</strong> Pure numeric reversal drops trailing zeroes (120 becomes 21). Use strings if leading zeroes must be preserved.</div>
            <div><strong>32-Bit Overflow Protection:</strong> Check <code className="font-mono">rev &gt; INT_MAX / 10</code> before multiplying by 10.</div>
          </div>

          <EditorialCode
            title="Safe Integer Reversal with 32-bit Overflow Guards"
            language="C++"
            code={`int reverseInteger(int x) {
    int rev = 0;
    while (x != 0) {
        int pop = x % 10;
        x /= 10;
        if (rev > INT_MAX / 10 || (rev == INT_MAX / 10 && pop > 7)) return 0;
        if (rev < INT_MIN / 10 || (rev == INT_MIN / 10 && pop < -8)) return 0;
        rev = rev * 10 + pop;
    }
    return rev;
}`}
          />
        </Section>

        {/* ── SECTION 4: DIVISIBILITY & FACTORS ── */}
        <Section id="divisibility">
          <SectionHeading subtitle="Section 4">Divisibility, Factors &amp; Divisor Pairs</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            Divisors occur in complementary pairs <code className="font-mono">(d, n/d)</code>.
            Because <code className="font-mono">d × (n/d) = n</code>, both factors cannot simultaneously exceed <code className="font-mono">√n</code>.
          </p>

          <PrimeFactorVisualizer />

          <div className="space-y-2 text-xs sm:text-sm text-slate-700 my-4">
            <div><strong>Divisibility Rules:</strong> 3 and 9 (sum of digits); 4 and 8 (last 2 or 3 digits); 11 (alternating digit sum).</div>
            <div><strong>Number of Divisors Formula:</strong> For prime factorization n = p₁^(e₁) · p₂^(e₂) ..., total divisors d(n) = ∏ (e_i + 1).</div>
            <div><strong>Sum of Divisors Formula:</strong> σ(n) = ∏ [(p_i^(e_i+1) - 1) / (p_i - 1)].</div>
          </div>

          <EditorialCode
            title="Divisor Extraction in O(√n)"
            language="C++"
            code={`vector<long long> getAllDivisors(long long n) {
    vector<long long> divisors;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            divisors.push_back(i);
            if (i * i != n) divisors.push_back(n / i);
        }
    }
    sort(divisors.begin(), divisors.end());
    return divisors;
}`}
          />
        </Section>

        {/* ── SECTION 5: PRIME MATHEMATICS ── */}
        <Section id="primes">
          <SectionHeading subtitle="Section 5">Prime Mathematics: Sieve of Eratosthenes &amp; SPF</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            Trial division takes O(√n) per number. Sieve of Eratosthenes finds all primes up to N in O(N log log N) total time.
            Smallest Prime Factor (SPF) enables factorization queries in O(log n). Segmented Sieve handles ranges [L, R] with R - L ≤ 10⁶ and R ≤ 10¹².
          </p>

          <EditorialCode
            title="Sieve of Eratosthenes & Smallest Prime Factor (SPF)"
            language="C++"
            code={`const int MAXN = 1000000;
int spf[MAXN + 1];

void sieveSPF() {
    for (int i = 1; i <= MAXN; i++) spf[i] = i;
    for (int i = 2; i * i <= MAXN; i++) {
        if (spf[i] == i) {
            for (int j = i * i; j <= MAXN; j += i) {
                if (spf[j] == j) spf[j] = i;
            }
        }
    }
}

vector<int> getPrimeFactorization(int n) {
    vector<int> factors;
    while (n > 1) {
        factors.push_back(spf[n]);
        n /= spf[n];
    }
    return factors;
}`}
          />
        </Section>

        {/* ── SECTION 6: GCD & LCM ── */}
        <Section id="gcd-lcm">
          <SectionHeading subtitle="Section 6">GCD (Euclidean Algorithm) &amp; Overflow-Safe LCM</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            Euclid's observation: <code className="font-mono font-bold">gcd(a, b) = gcd(b, a % b)</code> runs in <code className="font-mono">O(log(min(a, b)))</code> time.
            Always divide before multiplying to prevent 64-bit integer overflow: <code className="font-mono font-bold">lcm(a, b) = (a / gcd(a, b)) * b</code>.
          </p>

          <EuclideanGcdVisualizer />

          <EditorialCode
            title="Extended Euclidean Algorithm (Bézout Identity: ax + by = gcd(a, b))"
            language="C++"
            code={`long long extGcd(long long a, long long b, long long &x, long long &y) {
    if (b == 0) { x = 1; y = 0; return a; }
    long long x1, y1;
    long long d = extGcd(b, a % b, x1, y1);
    x = y1;
    y = x1 - y1 * (a / b);
    return d;
}

long long safeLCM(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    return (a / std::gcd(a, b)) * b;
}`}
          />
        </Section>

        {/* ── SECTION 7: SEQUENCES & PROGRESSIONS ── */}
        <Section id="sequences">
          <SectionHeading subtitle="Section 7">Arithmetic &amp; Geometric Progressions</SectionHeading>
          
          <div className="space-y-4 text-xs sm:text-sm text-slate-700">
            <div>
              <strong className="text-slate-900 font-mono">Arithmetic Progression (AP):</strong> <code className="font-mono">a_n = a + (n - 1)d</code>. Sum: <code className="font-mono">S_n = (n/2)[2a + (n-1)d]</code>. Sum 1 to n: <code className="font-mono">n(n+1)/2</code>.
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Geometric Progression (GP):</strong> <code className="font-mono">a_n = a·r^(n-1)</code>. Finite Sum (r ≠ 1): <code className="font-mono">S_n = a(rⁿ - 1)/(r - 1)</code>. Special case r = 1: <code className="font-mono">S_n = n·a</code>.
            </div>
          </div>
        </Section>

        {/* ── SECTION 8: FACTORIAL & TRAILING ZEROS ── */}
        <Section id="factorials">
          <SectionHeading subtitle="Section 8">Factorials &amp; Trailing Zeros (Legendre's Formula)</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            Factorial growth: $n! = n \times (n - 1)!$. Trailing zeroes in $n!$ are produced by factors of 10 = 2 × 5.
            Since 2 is more abundant, count factors of 5 via Legendre's Formula: <code className="font-mono font-bold">count = ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ...</code>
          </p>

          <EditorialCode
            title="Trailing Zeros in n! in O(log₅ n)"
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

        {/* ── SECTION 9: COUNTING & COMBINATORICS ── */}
        <Section id="combinatorics">
          <SectionHeading subtitle="Section 9">Counting, Combinatorics &amp; Contribution Technique</SectionHeading>
          
          <div className="space-y-3 text-xs sm:text-sm text-slate-700">
            <div><strong>Rule of Sum &amp; Product:</strong> Sum for mutually exclusive choices; Product for independent sequential stages.</div>
            <div><strong>Permutations vs Combinations:</strong> P(n, r) = n! / (n - r)!, C(n, r) = n! / [r!(n - r)!].</div>
            <div><strong>Total Subarrays:</strong> <code className="font-mono">n(n + 1) / 2</code> contiguous subarray choices.</div>
            <div><strong>Element Contribution Technique:</strong> Element at index <code className="font-mono">i</code> appears in exactly <code className="font-mono font-bold text-slate-900">(i + 1) × (n - i)</code> subarrays.</div>
            <div><strong>Total Subsequences / Subsets:</strong> <code className="font-mono">2ⁿ</code> (each element has 2 choices: include or exclude).</div>
            <div><strong>Pigeonhole Principle:</strong> If n + 1 items are placed into n slots, at least one slot contains ≥ 2 items.</div>
          </div>

          <EditorialCode
            title="Combinations nCr in O(r) Time Without Factorial Overflow"
            language="C++"
            code={`long long nCr(int n, int r) {
    if (r < 0 || r > n) return 0;
    if (r == 0 || r == n) return 1;
    if (r > n / 2) r = n - r;
    long long res = 1;
    for (int i = 1; i <= r; i++) {
        res = res * (n - r + i) / i;
    }
    return res;
}`}
          />
        </Section>

        {/* ── SECTION 10: MATHEMATICS OF LOOPS ── */}
        <Section id="loops-math">
          <SectionHeading subtitle="Section 10">Mathematics Behind Loops &amp; Asymptotic Growth</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            A loop is a discrete summation. Asymptotic Big-O is the closed-form evaluation as $n \to \infty$.
          </p>

          <LoopGrowthVisualizer />

          <div className="overflow-x-auto my-6 border border-slate-200 rounded">
            <table className="w-full text-left font-mono text-xs bg-white">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-2.5 px-3">Loop Pattern</th>
                  <th className="py-2.5 px-3">Mathematical Summation</th>
                  <th className="py-2.5 px-3">Closed Form</th>
                  <th className="py-2.5 px-3">Complexity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">for (i=0; i&lt;n; i++)</td>
                  <td className="py-2 px-3">∑_{"{i=1}"}^n 1</td>
                  <td className="py-2 px-3">n</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">O(n)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">for (i=1; i&lt;=n; i*=2)</td>
                  <td className="py-2 px-3">2^k ≤ n ⟹ k = log₂(n)</td>
                  <td className="py-2 px-3">⌊log₂(n)⌋ + 1</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">O(log n)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">for (i=1; i*i&lt;=n; i++)</td>
                  <td className="py-2 px-3">i ≤ √n</td>
                  <td className="py-2 px-3">⌊√n⌋</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">O(√n)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Nested dependent j ≤ i</td>
                  <td className="py-2 px-3">∑_{"{i=1}"}^n i = 1 + 2 + ... + n</td>
                  <td className="py-2 px-3">n(n + 1) / 2</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">O(n²)</td>
                </tr>
                <tr className="hover:bg-slate-50/60">
                  <td className="py-2 px-3 font-bold text-slate-900">Harmonic Sieve j += i</td>
                  <td className="py-2 px-3">∑_{"{i=1}"}^n (n / i) = n · H_n</td>
                  <td className="py-2 px-3">n · ln(n)</td>
                  <td className="py-2 px-3 text-blue-900 font-bold">O(n log n)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── SECTION 11 & 12: MODULAR ARITHMETIC & BINARY EXPONENTIATION ── */}
        <Section id="modular-math">
          <SectionHeading subtitle="Section 11 & 12">Modular Arithmetic &amp; Binary Exponentiation</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            Answers in competitive programming are often taken modulo <code className="font-mono">10⁹ + 7</code> to avoid integer overflow.
          </p>

          <FastPowerVisualizer />

          <div className="space-y-2 text-xs font-mono text-slate-800 my-4">
            <div><strong>Modular Addition:</strong> <code>(a + b) % m = ((a % m) + (b % m)) % m</code></div>
            <div><strong>Safe Positive Modulo:</strong> <code>(a - b) % m = ((a % m) - (b % m) + m) % m</code></div>
            <div><strong>Modular Multiplication:</strong> <code>(a * b) % m = ((a % m) * (b % m)) % m</code></div>
          </div>

          <EditorialCode
            title="Fast Modular Exponentiation in O(log exp) & Fermat's Modular Inverse"
            language="C++"
            code={`long long powerMod(long long base, long long exp, long long mod = 1000000007) {
    long long res = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return res;
}

// Modular Inverse via Fermat's Little Theorem (for prime mod): a^(mod-2) % mod
long long modInverse(long long a, long long mod = 1000000007) {
    return powerMod(a, mod - 2, mod);
}`}
          />
        </Section>

        {/* ── SECTION 13: BITWISE MATHEMATICS ── */}
        <Section id="bitwise-math">
          <SectionHeading subtitle="Section 13">Bitwise Mathematics &amp; Manipulation</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            Bitwise operations execute in single CPU cycles.
          </p>

          <BitwiseWorkbench />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono text-slate-800 my-4">
            <div>
              <div className="font-bold text-slate-900 mb-1">XOR Identities</div>
              <ul className="space-y-1 text-slate-700">
                <li><code>x ^ 0 = x</code></li>
                <li><code>x ^ x = 0</code></li>
                <li><code>x ^ y = y ^ x</code></li>
              </ul>
            </div>
            <div>
              <div className="font-bold text-slate-900 mb-1">Standard Bit Operations</div>
              <ul className="space-y-1 text-slate-700">
                <li>Check k-th bit: <code>(n &amp; (1 &lt;&lt; k)) != 0</code></li>
                <li>Set k-th bit: <code>n | (1 &lt;&lt; k)</code></li>
                <li>Clear lowest set bit: <code>n &amp; (n - 1)</code></li>
                <li>Extract lowest set bit: <code>n &amp; (-n)</code></li>
              </ul>
            </div>
          </div>

          <EditorialCode
            title="Brian Kernighan's Set Bit Counter in O(set bits)"
            language="C++"
            code={`int countSetBits(int n) {
    int count = 0;
    while (n > 0) {
        n &= (n - 1); // Clears the lowest set bit
        count++;
    }
    return count;
}`}
          />
        </Section>

        {/* ── SECTION 14: GEOMETRY FOR PROGRAMMERS ── */}
        <Section id="geometry">
          <SectionHeading subtitle="Section 14">Computational Geometry for DSA</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            Avoid floating-point imprecision and division by zero using integer 2D cross-products.
          </p>

          <CoordinateGeometryVisualizer />

          <div className="space-y-2 text-xs sm:text-sm text-slate-700 my-4">
            <div><strong>Euclidean Distance:</strong> √((x₂ - x₁)² + (y₂ - y₁)²).</div>
            <div><strong>Manhattan Distance:</strong> |x₂ - x₁| + |y₂ - y₁|.</div>
            <div><strong>Midpoint:</strong> ((x₁ + x₂)/2, (y₁ + y₂)/2).</div>
            <div><strong>Cross Product:</strong> For orientation, clockwise, counter-clockwise, and collinearity.</div>
          </div>

          <EditorialCode
            title="Cross Product Collinearity & Shoelace Polygon Area"
            language="C++"
            code={`struct Point {
    long long x, y;
};

// Check if 3 points are collinear without division
bool areCollinear(Point p1, Point p2, Point p3) {
    return (p2.y - p1.y) * (p3.x - p2.x) == (p3.y - p2.y) * (p2.x - p1.x);
}

// Shoelace Formula for Area of 2D Polygon
double polygonArea(const vector<Point>& pts) {
    int n = pts.size();
    if (n < 3) return 0.0;
    long long area2 = 0;
    for (int i = 0; i < n; i++) {
        int next = (i + 1) % n;
        area2 += (pts[i].x * pts[next].y) - (pts[next].x * pts[i].y);
    }
    return 0.5 * std::abs(area2);
}`}
          />
        </Section>

        {/* ── SECTION 15: RECURRENCES ── */}
        <Section id="recurrences">
          <SectionHeading subtitle="Section 15">Recurrence Relations &amp; Complexity</SectionHeading>
          
          <div className="space-y-4 text-xs sm:text-sm text-slate-700">
            <div>
              <strong className="text-slate-900 font-mono">Binary Search:</strong> <code className="font-mono">T(n) = T(n/2) + O(1) ➔ O(log n)</code>
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Merge Sort:</strong> <code className="font-mono">T(n) = 2T(n/2) + O(n) ➔ O(n log n)</code>
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Tower of Hanoi:</strong> <code className="font-mono">T(n) = 2T(n-1) + O(1) ➔ O(2ⁿ)</code>
            </div>
          </div>
        </Section>

        {/* ── SECTION 16: DSA MATHEMATICAL CONNECTIONS ── */}
        <Section id="dsa-connections">
          <SectionHeading subtitle="Section 16">Mathematics Behind DSA Structures</SectionHeading>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-xs sm:text-sm text-slate-700">
            <div>
              <strong className="text-slate-900 font-mono">Arrays:</strong> Prefix sums, index arithmetic, and element contribution <code className="font-mono">(i+1)(n-i)</code>.
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Strings:</strong> Polynomial rolling hashing (<code className="font-mono">∑ s[i]·p^i mod m</code>) and frequency vectors.
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Linked Lists:</strong> Cycle detection via Floyd's Tortoise and Hare (relative velocity difference Δv = 1).
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Stacks:</strong> Catalan numbers, valid balanced parentheses.
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Queues:</strong> Circular ring buffer indexing: <code className="font-mono">(i + 1) % capacity</code>.
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Trees:</strong> Height, levels, binary tree node counts.
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Heaps:</strong> 0-indexed complete binary tree: <code className="font-mono">parent = ⌊(i-1)/2⌋, left = 2i+1, right = 2i+2</code>.
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Graphs:</strong> Handshaking Lemma: <code className="font-mono">∑ degree(v) = 2E</code>, shortest paths.
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Dynamic Programming:</strong> Recurrence relations, DAG state transitions.
            </div>
            <div>
              <strong className="text-slate-900 font-mono">Backtracking:</strong> Powerset state space: <code className="font-mono">2ⁿ</code>.
            </div>
          </div>
        </Section>

        {/* ── SECTION 17: PROGRAMMING TRICKS ── */}
        <Section id="math-tricks">
          <SectionHeading subtitle="Section 17">Programming Math Quick Reference</SectionHeading>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3 font-mono text-xs text-slate-800">
            <div><strong>Even / Odd:</strong> <code>n &amp; 1 == 0</code></div>
            <div><strong>Power of 2:</strong> <code>n &gt; 0 &amp;&amp; (n &amp; (n - 1)) == 0</code></div>
            <div><strong>Lowest Set Bit:</strong> <code>n &amp; (-n)</code></div>
            <div><strong>Clear Lowest Bit:</strong> <code>n &amp; (n - 1)</code></div>
            <div><strong>Total Subarrays:</strong> <code>n * (n + 1) / 2</code></div>
            <div><strong>Total Subsets:</strong> <code>1 &lt;&lt; n</code></div>
            <div><strong>Triangular Number:</strong> <code>n * (n + 1) / 2</code></div>
            <div><strong>GCD:</strong> Euclidean algorithm</div>
            <div><strong>Safe LCM:</strong> <code>(a / gcd(a, b)) * b</code></div>
            <div><strong>Sum 1...n:</strong> <code>n * (n + 1) / 2</code></div>
            <div><strong>Sum Squares:</strong> <code>n * (n + 1) * (2n + 1) / 6</code></div>
            <div><strong>Sum Cubes:</strong> <code>(n * (n + 1) / 2)²</code></div>
            <div><strong>Digit Count:</strong> <code>floor(log10(n)) + 1</code></div>
            <div><strong>Trailing Zeros:</strong> Count factors of 5</div>
          </div>
        </Section>

        {/* ── SECTION 17: SPECIAL NUMBER CHEAT SHEET TABLE ── */}
        <Section id="cheat-sheet-table">
          <SectionHeading subtitle="Special Numbers Table">Special Number Master Reference Table</SectionHeading>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-1 font-mono text-xs">
              {["all", "digit", "divisor", "prime", "power", "sequence", "other"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCheatFilter(cat)}
                  className={`cursor-pointer px-2.5 py-1 rounded uppercase text-[11px] font-bold transition-colors ${
                    cheatFilter === cat
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={cheatSearch}
              onChange={(e) => setCheatSearch(e.target.value)}
              placeholder="Search table..."
              className="w-full sm:w-56 px-3 py-1 rounded border border-slate-300 font-mono text-xs focus:outline-none focus:border-slate-900 bg-white"
            />
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded">
            <table className="w-full text-left font-mono text-xs bg-white">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-2.5 px-3">Type</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Recognition Rule</th>
                  <th className="py-2.5 px-3">Examples</th>
                  <th className="py-2.5 px-3">Complexity</th>
                  <th className="py-2.5 px-3">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredCheatData.map((row) => (
                  <tr key={row.type} className="hover:bg-slate-50/60">
                    <td className="py-2.5 px-3 font-bold text-slate-900 whitespace-nowrap">{row.type}</td>
                    <td className="py-2.5 px-3 text-slate-500 text-[11px]">{row.cat}</td>
                    <td className="py-2.5 px-3 font-semibold text-blue-900">{row.recognition}</td>
                    <td className="py-2.5 px-3 text-slate-800">{row.ex}</td>
                    <td className="py-2.5 px-3 text-slate-500">{row.comp}</td>
                    <td className="py-2.5 px-3 font-sans text-xs">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── SECTION 18: INTERACTIVE SPECIAL NUMBER CLASSIFIER ── */}
        <Section id="interactive-analyzer">
          <SectionHeading subtitle="Section 18 & 19">Interactive Number Classifier</SectionHeading>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl mb-4">
            Test any integer against all mathematical number classifications with step-by-step arithmetic proofs:
          </p>

          <SpecialNumberAnalyzer />
        </Section>

        {/* ── SECTION 20: PRACTICE CHALLENGES ── */}
        <Section id="practice">
          <SectionHeading subtitle="Section 20">Practice Problems</SectionHeading>

          <div className="space-y-8 text-sm text-slate-800">
            {/* Question 1 */}
            <div>
              <div className="flex items-center gap-2 mb-1 font-mono text-xs">
                <span className="font-bold text-slate-900">1. Power of Two Check</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 font-semibold">Foundation</span>
              </div>
              <p className="text-slate-700 text-xs sm:text-sm">
                Given an integer <code className="font-mono">n</code>, return true if <code className="font-mono">n == 2^k</code> for some integer <code className="font-mono">k &gt;= 0</code>.
              </p>
              <div className="flex items-center gap-3 mt-2 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setHint1(!hint1)}
                  className="cursor-pointer text-blue-700 hover:text-blue-900 underline"
                >
                  {hint1 ? "Hide Hint" : "View Hint"}
                </button>
                <button
                  type="button"
                  onClick={() => setSol1(!sol1)}
                  className="cursor-pointer text-slate-700 hover:text-slate-900 underline"
                >
                  {sol1 ? "Hide Solution" : "View Solution"}
                </button>
              </div>
              {hint1 && (
                <div className="mt-2 text-xs font-mono text-slate-700 bg-slate-50 p-2 rounded border border-slate-200">
                  Hint: A power of two in binary has exactly one bit set. Subtracting 1 flips all bits up to that set bit.
                </div>
              )}
              {sol1 && (
                <EditorialCode
                  title="Power of Two Solution"
                  language="C++"
                  code={`bool isPowerOfTwo(int n) {
    return n > 0 && (n & (n - 1)) == 0;
}`}
                />
              )}
            </div>

            <hr className="border-slate-200" />

            {/* Question 2 */}
            <div>
              <div className="flex items-center gap-2 mb-1 font-mono text-xs">
                <span className="font-bold text-slate-900">2. Subarray Sum Divisible by K</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 font-semibold">Logic Building</span>
              </div>
              <p className="text-slate-700 text-xs sm:text-sm">
                Count the total number of non-empty continuous subarrays whose sum is divisible by <code className="font-mono">k</code>.
              </p>
              <div className="flex items-center gap-3 mt-2 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setHint2(!hint2)}
                  className="cursor-pointer text-blue-700 hover:text-blue-900 underline"
                >
                  {hint2 ? "Hide Hint" : "View Hint"}
                </button>
                <button
                  type="button"
                  onClick={() => setSol2(!sol2)}
                  className="cursor-pointer text-slate-700 hover:text-slate-900 underline"
                >
                  {sol2 ? "Hide Solution" : "View Solution"}
                </button>
              </div>
              {hint2 && (
                <div className="mt-2 text-xs font-mono text-slate-700 bg-slate-50 p-2 rounded border border-slate-200">
                  Hint: (Prefix[R] - Prefix[L-1]) % k == 0 ⟺ Prefix[R] % k == Prefix[L-1] % k. Count prefix remainders using safe positive modulo.
                </div>
              )}
              {sol2 && (
                <EditorialCode
                  title="Subarray Sum Divisible by K Solution"
                  language="C++"
                  code={`int subarraysDivByK(vector<int>& nums, int k) {
    unordered_map<int, int> remainderFreq;
    remainderFreq[0] = 1;
    int prefixSum = 0, count = 0;
    for (int x : nums) {
        prefixSum += x;
        int rem = (prefixSum % k + k) % k;
        if (remainderFreq.count(rem)) count += remainderFreq[rem];
        remainderFreq[rem]++;
    }
    return count;
}`}
                />
              )}
            </div>

            <hr className="border-slate-200" />

            {/* Question 3 */}
            <div>
              <div className="flex items-center gap-2 mb-1 font-mono text-xs">
                <span className="font-bold text-slate-900">3. Count Total Set Bits from 1 to N</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 font-semibold">Challenge</span>
              </div>
              <p className="text-slate-700 text-xs sm:text-sm">
                Compute the total number of set bits (1s) across all integers from 1 to n in <code className="font-mono">O(log n)</code> time.
              </p>
              <div className="flex items-center gap-3 mt-2 font-mono text-xs">
                <button
                  type="button"
                  onClick={() => setHint3(!hint3)}
                  className="cursor-pointer text-blue-700 hover:text-blue-900 underline"
                >
                  {hint3 ? "Hide Hint" : "View Hint"}
                </button>
                <button
                  type="button"
                  onClick={() => setSol3(!sol3)}
                  className="cursor-pointer text-slate-700 hover:text-slate-900 underline"
                >
                  {sol3 ? "Hide Solution" : "View Solution"}
                </button>
              </div>
              {hint3 && (
                <div className="mt-2 text-xs font-mono text-slate-700 bg-slate-50 p-2 rounded border border-slate-200">
                  Hint: For each bit position i (value 2^i), bits alternate in blocks of 2^(i+1). Count the full alternating blocks plus the remainder.
                </div>
              )}
              {sol3 && (
                <EditorialCode
                  title="Count Total Set Bits Solution in O(log n)"
                  language="C++"
                  code={`int countTotalSetBits(int n) {
    int totalBits = 0, i = 0;
    while ((1LL << i) <= n) {
        long long blockLength = 1LL << (i + 1);
        long long fullBlocks = (n + 1) / blockLength;
        totalBits += fullBlocks * (1LL << i);
        long long rem = (n + 1) % blockLength;
        if (rem > (1LL << i)) totalBits += rem - (1LL << i);
        i++;
    }
    return totalBits;
}`}
                />
              )}
            </div>
          </div>
        </Section>

        {/* ── SECTION 22: COMMON PITFALLS ── */}
        <Section id="common-mistakes">
          <SectionHeading subtitle="Section 22">Common Programming Mathematics Pitfalls</SectionHeading>
          
          <div className="space-y-3 text-xs sm:text-sm text-slate-700">
            <div><strong>1. Negative Integer Modulo:</strong> In C++, <code className="font-mono">-7 % 3 == -1</code>. Use <code className="font-mono">((n % m) + m) % m</code> to guarantee non-negative remainder.</div>
            <div><strong>2. Integer Division Truncation:</strong> <code className="font-mono">(a + b) / 2</code> truncates decimal before float assignment. Use <code className="font-mono">a + (b - a) / 2.0</code>.</div>
            <div><strong>3. 32-Bit Multiplication Overflow:</strong> <code className="font-mono">long long sq = n * n</code> multiplies as 32-bit before widening. Use <code className="font-mono">long long sq = (long long)n * n</code>.</div>
            <div><strong>4. Sqrt in Loop Conditions:</strong> <code className="font-mono">for (int i=2; i &lt;= sqrt(n); i++)</code> calls float sqrt every step. Use integer comparison <code className="font-mono">i * i &lt;= n</code>.</div>
            <div><strong>5. Multiplying Before Dividing in LCM:</strong> <code className="font-mono">(a * b) / gcd(a, b)</code> overflows. Divide first: <code className="font-mono">(a / gcd(a, b)) * b</code>.</div>
            <div><strong>6. Treating 0 and 1 as Prime:</strong> Always guard <code className="font-mono">if (n &lt;= 1) return false;</code>.</div>
            <div><strong>7. Confusing Factors and Multiples:</strong> Factors divide n; multiples are divisible by n.</div>
            <div><strong>8. Confusing Subsequences and Subarrays:</strong> Subarrays are contiguous (n(n+1)/2); subsequences preserve order but need not be contiguous (2ⁿ).</div>
            <div><strong>9. Assuming All Co-Primes Are Prime:</strong> Co-prime only means gcd(a, b) = 1 (e.g. 8 and 9 are both composite).</div>
            <div><strong>10. Floating Point for Integer Operations:</strong> Use integer arithmetic whenever possible to avoid binary floating-point rounding errors.</div>
            <div><strong>11. i * i Overflow in Prime Loops:</strong> When checking large 64-bit primes up to 10¹⁸, <code className="font-mono">i * i</code> can overflow standard integers. Use <code className="font-mono">i &lt;= n / i</code> or <code className="font-mono">unsigned long long</code>.</div>
            <div><strong>12. Incorrect Power of 2 Checks:</strong> Forgetting <code className="font-mono">n &gt; 0</code> leads to <code className="font-mono">0 &amp; -1 == 0</code> wrongly returning true.</div>
          </div>
        </Section>

        {/* ── SECTION 23: FINAL ONE-PAGE CHEAT SHEET ── */}
        <Section id="final-cheat-sheet">
          <SectionHeading subtitle="Section 23">One-Page Programming Mathematics Cheat Sheet</SectionHeading>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 font-mono text-xs text-slate-800">
            <div>
              <div className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-[11px]">Number Theory</div>
              <ul className="space-y-1 text-slate-700">
                <li>Prime: Exactly 2 divisors</li>
                <li>Trial Prime: Scan to <code>⌊√n⌋</code></li>
                <li>GCD: <code>gcd(b, a % b)</code></li>
                <li>LCM: <code>(a / gcd(a,b)) * b</code></li>
                <li>Trailing Zeros: <code>∑ ⌊n / 5ᵏ⌋</code></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-[11px]">Counting &amp; Series</div>
              <ul className="space-y-1 text-slate-700">
                <li>Subarrays: <code>n(n + 1) / 2</code></li>
                <li>Contribution: <code>(i + 1)(n - i)</code></li>
                <li>Subsets: <code>2ⁿ</code></li>
                <li>Catalan: <code>1/(n+1) · C(2n,n)</code></li>
                <li>Sum 1..n: <code>n(n + 1) / 2</code></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-[11px]">Bit Manipulation</div>
              <ul className="space-y-1 text-slate-700">
                <li>Power of 2: <code>n &gt; 0 &amp;&amp; (n &amp; (n-1)) == 0</code></li>
                <li>Lowest bit: <code>n &amp; (-n)</code></li>
                <li>Clear lowest: <code>n &amp; (n - 1)</code></li>
                <li>Kernighan: <code>O(set bits)</code></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-[11px]">Modular Arithmetic</div>
              <ul className="space-y-1 text-slate-700">
                <li>Add: <code>(a + b) % m</code></li>
                <li>Positive Sub: <code>(a - b + m) % m</code></li>
                <li>Mul: <code>(a * b) % m</code></li>
                <li>Power: <code>O(log exp)</code></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-[11px]">Geometry</div>
              <ul className="space-y-1 text-slate-700">
                <li>Euclidean: <code>√(dx² + dy²)</code></li>
                <li>Manhattan: <code>|dx| + |dy|</code></li>
                <li>Collinear: Cross product == 0</li>
                <li>Shoelace: <code>0.5 · |∑ cross|</code></li>
              </ul>
            </div>

            <div>
              <div className="font-bold text-slate-900 border-b border-slate-200 pb-1 mb-2 uppercase text-[11px]">Loop Summations</div>
              <ul className="space-y-1 text-slate-700">
                <li>Linear: <code>∑ 1 ➔ O(n)</code></li>
                <li>Binary: <code>2^k ≤ n ➔ O(log n)</code></li>
                <li>Harmonic: <code>∑ (n/i) ➔ O(n log n)</code></li>
                <li>Nested: <code>∑ i ➔ O(n²)</code></li>
              </ul>
            </div>
          </div>
        </Section>

        {/* ── BOTTOM NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/roadmap"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← Back to Roadmap</span>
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
