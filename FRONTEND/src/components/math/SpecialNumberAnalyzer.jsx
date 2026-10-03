import { useState, useMemo } from "react";

// Helper mathematical functions
function getDigits(n) {
  return Math.abs(n).toString().split("").map(Number);
}

function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

function getPrimeFactors(n) {
  let num = Math.abs(n);
  const factors = [];
  while (num % 2 === 0) {
    factors.push(2);
    num = Math.floor(num / 2);
  }
  for (let i = 3; i * i <= num; i += 2) {
    while (num % i === 0) {
      factors.push(i);
      num = Math.floor(num / i);
    }
  }
  if (num > 1) factors.push(num);
  return factors;
}

function getProperDivisors(n) {
  if (n <= 1) return [];
  const divisors = [1];
  const sqrt = Math.floor(Math.sqrt(n));
  for (let i = 2; i <= sqrt; i++) {
    if (n % i === 0) {
      divisors.push(i);
      if (i * i !== n) {
        divisors.push(Math.floor(n / i));
      }
    }
  }
  divisors.sort((a, b) => a - b);
  return divisors;
}

function checkHappy(n) {
  if (n <= 0) return { isHappy: false, steps: [n] };
  const seen = new Set();
  const steps = [n];
  let curr = n;
  while (curr !== 1 && !seen.has(curr)) {
    seen.add(curr);
    let next = 0;
    let temp = curr;
    while (temp > 0) {
      const d = temp % 10;
      next += d * d;
      temp = Math.floor(temp / 10);
    }
    steps.push(next);
    curr = next;
  }
  return { isHappy: curr === 1, steps };
}

function isPerfectSquare(n) {
  if (n < 0) return false;
  const s = Math.round(Math.sqrt(n));
  return s * s === n;
}

export default function SpecialNumberAnalyzer() {
  const [inputVal, setInputVal] = useState("153");
  const [expandedProperty, setExpandedProperty] = useState(null);

  const num = useMemo(() => {
    const parsed = parseInt(inputVal, 10);
    if (isNaN(parsed)) return 0;
    // Cap at reasonable integer limit for smooth interactive calculation
    if (parsed > 10000000) return 10000000;
    if (parsed < -10000000) return -10000000;
    return parsed;
  }, [inputVal]);

  const analysis = useMemo(() => {
    const absN = Math.abs(num);
    const digits = getDigits(absN);
    const k = digits.length;

    // 1. Parity & Sign
    const isPositive = num > 0;
    const isNegative = num < 0;
    const isZero = num === 0;
    const isEven = num % 2 === 0;
    const isOdd = !isEven;

    // 2. Primality & Divisors
    const primeCheck = isPrime(absN);
    const isComp = absN > 1 && !primeCheck;
    const properDivisors = getProperDivisors(absN);
    const properDivisorSum = properDivisors.reduce((acc, d) => acc + d, 0);

    const isPerfect = absN > 1 && properDivisorSum === absN;
    const isAbundant = absN > 1 && properDivisorSum > absN;
    const isDeficient = absN > 1 && properDivisorSum < absN;

    // 3. Palindrome
    const revDigits = [...digits].reverse();
    const revNum = parseInt(revDigits.join(""), 10);
    const isPal = num >= 0 && revNum === num;

    // 4. Armstrong / Narcissistic
    const armstrongSum = digits.reduce((sum, d) => sum + Math.pow(d, k), 0);
    const isArmstrong = num >= 0 && armstrongSum === num;

    // 5. Disarium Number (sum of d_i^i)
    const disariumSum = digits.reduce((sum, d, idx) => sum + Math.pow(d, idx + 1), 0);
    const isDisarium = num >= 0 && disariumSum === num;

    // 6. Harshad / Niven
    const digitSum = digits.reduce((sum, d) => sum + d, 0);
    const digitProd = digits.reduce((prod, d) => prod * d, 1);
    const isHarshad = digitSum > 0 && absN % digitSum === 0;

    // 7. Automorphic (square ends in num)
    const sq = absN * absN;
    const sqStr = sq.toString();
    const numStr = absN.toString();
    const isAutomorphic = num >= 0 && sqStr.endsWith(numStr);

    // 8. Neon Number (digit sum of sq == num)
    const sqDigits = getDigits(sq);
    const sqDigitSum = sqDigits.reduce((sum, d) => sum + d, 0);
    const isNeon = num >= 0 && sqDigitSum === num;

    // 9. Spy Number (digit sum == digit product)
    const isSpy = num >= 0 && digitSum === digitProd;

    // 10. Happy Number
    const happyResult = checkHappy(absN);

    // 11. Powers & Squares
    const isSquare = isPerfectSquare(absN);
    const cubeRoot = Math.round(Math.cbrt(absN));
    const isCube = cubeRoot * cubeRoot * cubeRoot === absN;
    const isPower2 = absN > 0 && (absN & (absN - 1)) === 0;

    // 12. Powerful Number (every prime factor p has p^2 dividing absN)
    const primeFactors = getPrimeFactors(absN);
    let isPowerful = absN >= 1;
    if (absN <= 1) isPowerful = false;
    else {
      const uniquePrimes = [...new Set(primeFactors)];
      for (const p of uniquePrimes) {
        if (absN % (p * p) !== 0) {
          isPowerful = false;
          break;
        }
      }
    }

    // 13. Triangular Number (8n + 1 is a square)
    const isTriangular = absN > 0 && isPerfectSquare(8 * absN + 1);

    // 14. Fibonacci Number (5n^2 + 4 or 5n^2 - 4 is a square)
    const isFib =
      absN >= 0 &&
      (isPerfectSquare(5 * absN * absN + 4) || isPerfectSquare(5 * absN * absN - 4));

    // 15. Kaprekar Number
    let isKaprekar = false;
    let kaprekarSplit = null;
    if (absN === 1) {
      isKaprekar = true;
      kaprekarSplit = { l: 0, r: 1 };
    } else if (absN > 1) {
      const sqVal = absN * absN;
      const s = sqVal.toString();
      for (let splitIdx = 1; splitIdx < s.length; splitIdx++) {
        const leftPart = parseInt(s.slice(0, splitIdx), 10) || 0;
        const rightPart = parseInt(s.slice(splitIdx), 10) || 0;
        if (rightPart > 0 && leftPart + rightPart === absN) {
          isKaprekar = true;
          kaprekarSplit = { l: leftPart, r: rightPart, sq: sqVal };
          break;
        }
      }
    }

    // 16. Smith Number (composite, digit sum == sum of digits of prime factors)
    let isSmith = false;
    let primeFactorDigitSum = 0;
    if (isComp) {
      primeFactors.forEach((pf) => {
        getDigits(pf).forEach((d) => {
          primeFactorDigitSum += d;
        });
      });
      isSmith = digitSum === primeFactorDigitSum;
    }

    return {
      num,
      absN,
      digits,
      k,
      isPositive,
      isNegative,
      isZero,
      isEven,
      isOdd,
      primeCheck,
      isComp,
      properDivisors,
      properDivisorSum,
      isPerfect,
      isAbundant,
      isDeficient,
      isPal,
      revNum,
      isArmstrong,
      armstrongSum,
      isDisarium,
      disariumSum,
      isHarshad,
      digitSum,
      digitProd,
      isAutomorphic,
      sq,
      isNeon,
      sqDigitSum,
      isSpy,
      happyResult,
      isSquare,
      isCube,
      isPower2,
      isPowerful,
      primeFactors,
      isTriangular,
      isFib,
      isKaprekar,
      kaprekarSplit,
      isSmith,
      primeFactorDigitSum,
    };
  }, [num]);

  // Construct property cards list
  const properties = [
    {
      id: "armstrong",
      name: "Armstrong / Narcissistic",
      match: analysis.isArmstrong,
      tag: "Digit-Based",
      why: (
        <div>
          <p className="mb-2">
            For a <strong className="text-blue-700">{analysis.k}-digit</strong> number, sum of each
            digit raised to power {analysis.k}:
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            {analysis.digits.map((d) => `${d}^${analysis.k}`).join(" + ")} ={" "}
            {analysis.digits.map((d) => Math.pow(d, analysis.k)).join(" + ")} ={" "}
            <strong className="text-blue-900">{analysis.armstrongSum}</strong>
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isArmstrong
              ? `Result ${analysis.armstrongSum} equals original ${analysis.num}. Thus, it is an Armstrong number!`
              : `Result ${analysis.armstrongSum} does not equal ${analysis.num}.`}
          </p>
        </div>
      ),
    },
    {
      id: "palindrome",
      name: "Palindrome Number",
      match: analysis.isPal,
      tag: "Digit-Based",
      why: (
        <div>
          <p className="mb-2">Reading digits forwards vs backwards:</p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Original: <strong className="text-blue-700">{analysis.absN}</strong> | Reversed:{" "}
            <strong className="text-emerald-700">{analysis.revNum}</strong>
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isPal
              ? `The number is identical forwards and backwards.`
              : `Original and reversed numbers differ.`}
          </p>
        </div>
      ),
    },
    {
      id: "prime",
      name: "Prime Number",
      match: analysis.primeCheck,
      tag: "Prime-Related",
      why: (
        <div>
          <p className="mb-2">
            A prime number has exactly 2 positive divisors (1 and itself):
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Divisors of {analysis.absN}: [{analysis.properDivisors.join(", ")}, {analysis.absN}]
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.primeCheck
              ? `${analysis.absN} has no factors other than 1 and ${analysis.absN}.`
              : `${analysis.absN} has multiple divisors or is ≤ 1.`}
          </p>
        </div>
      ),
    },
    {
      id: "harshad",
      name: "Harshad / Niven Number",
      match: analysis.isHarshad,
      tag: "Digit-Based",
      why: (
        <div>
          <p className="mb-2">
            Divisible by the sum of its digits:
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Digit Sum = {analysis.digits.join(" + ")} = {analysis.digitSum}
            <br />
            {analysis.absN} % {analysis.digitSum} = {analysis.digitSum > 0 ? analysis.absN % analysis.digitSum : 0}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isHarshad
              ? `${analysis.absN} is cleanly divisible by its digit sum (${analysis.digitSum}).`
              : `${analysis.absN} leaves remainder when divided by ${analysis.digitSum}.`}
          </p>
        </div>
      ),
    },
    {
      id: "happy",
      name: "Happy Number",
      match: analysis.happyResult.isHappy,
      tag: "Digit-Based",
      why: (
        <div>
          <p className="mb-2">
            Repeatedly replacing number by sum of squared digits:
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Sequence: {analysis.happyResult.steps.join(" ➔ ")}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.happyResult.isHappy
              ? `The sequence reached 1! (Connected to Floyd's Cycle Detection).`
              : `The sequence fell into a non-1 loop (Unhappy/Sad number).`}
          </p>
        </div>
      ),
    },
    {
      id: "automorphic",
      name: "Automorphic Number",
      match: analysis.isAutomorphic,
      tag: "Digit-Based",
      why: (
        <div>
          <p className="mb-2">Square ends with the original number:</p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            {analysis.absN}² = {analysis.sq}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isAutomorphic
              ? `${analysis.sq} ends with ${analysis.absN}.`
              : `${analysis.sq} does not end with ${analysis.absN}.`}
          </p>
        </div>
      ),
    },
    {
      id: "perfect",
      name: "Perfect Number",
      match: analysis.isPerfect,
      tag: "Divisor-Based",
      why: (
        <div>
          <p className="mb-2">Sum of proper divisors equals the number:</p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Proper Divisors: [{analysis.properDivisors.join(", ")}]
            <br />
            Sum = {analysis.properDivisors.join(" + ") || "0"} = {analysis.properDivisorSum}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isPerfect
              ? `Divisor sum equals ${analysis.absN} (Perfect Number).`
              : analysis.isAbundant
              ? `Divisor sum (${analysis.properDivisorSum}) > ${analysis.absN} (Abundant Number).`
              : `Divisor sum (${analysis.properDivisorSum}) < ${analysis.absN} (Deficient Number).`}
          </p>
        </div>
      ),
    },
    {
      id: "disarium",
      name: "Disarium Number",
      match: analysis.isDisarium,
      tag: "Digit-Based",
      why: (
        <div>
          <p className="mb-2">
            Sum of digits powered to their respective 1-based positions:
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            {analysis.digits.map((d, i) => `${d}^${i + 1}`).join(" + ")} ={" "}
            {analysis.digits.map((d, i) => Math.pow(d, i + 1)).join(" + ")} ={" "}
            <strong className="text-blue-900">{analysis.disariumSum}</strong>
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isDisarium
              ? `Positional sum equals ${analysis.num}.`
              : `Positional sum (${analysis.disariumSum}) ≠ ${analysis.num}.`}
          </p>
        </div>
      ),
    },
    {
      id: "spy",
      name: "Spy Number",
      match: analysis.isSpy,
      tag: "Digit-Based",
      why: (
        <div>
          <p className="mb-2">Digit Sum equals Digit Product:</p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Sum: {analysis.digits.join(" + ")} = {analysis.digitSum}
            <br />
            Product: {analysis.digits.join(" × ")} = {analysis.digitProd}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isSpy
              ? `Sum (${analysis.digitSum}) == Product (${analysis.digitProd}).`
              : `Sum (${analysis.digitSum}) ≠ Product (${analysis.digitProd}).`}
          </p>
        </div>
      ),
    },
    {
      id: "neon",
      name: "Neon Number",
      match: analysis.isNeon,
      tag: "Digit-Based",
      why: (
        <div>
          <p className="mb-2">Digit sum of square equals the original number:</p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            {analysis.absN}² = {analysis.sq} ➔ Digit Sum = {analysis.sqDigitSum}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isNeon
              ? `Sum of digits of ${analysis.sq} equals ${analysis.absN}.`
              : `Sum of digits of ${analysis.sq} (${analysis.sqDigitSum}) ≠ ${analysis.absN}.`}
          </p>
        </div>
      ),
    },
    {
      id: "power2",
      name: "Power of 2",
      match: analysis.isPower2,
      tag: "Power-Based",
      why: (
        <div>
          <p className="mb-2">
            In binary, a power of 2 has exactly 1 set bit: <code className="font-mono">n &amp; (n - 1) == 0</code>
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Binary of {analysis.absN}: {analysis.absN.toString(2)}
            <br />
            {analysis.absN} &amp; ({analysis.absN} - 1) = {analysis.absN & (analysis.absN - 1)}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isPower2
              ? `${analysis.absN} is a power of 2 (2^${Math.round(Math.log2(analysis.absN))}).`
              : `${analysis.absN} has multiple bits set or is ≤ 0.`}
          </p>
        </div>
      ),
    },
    {
      id: "triangular",
      name: "Triangular Number",
      match: analysis.isTriangular,
      tag: "Sequence-Based",
      why: (
        <div>
          <p className="mb-2">
            Can be formed by sum of first k natural numbers <code className="font-mono">k(k + 1)/2</code>:
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Test: 8n + 1 = 8({analysis.absN}) + 1 = {8 * analysis.absN + 1}
            <br />
            √({8 * analysis.absN + 1}) = {Math.sqrt(8 * analysis.absN + 1).toFixed(3)}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isTriangular
              ? `${8 * analysis.absN + 1} is a perfect square. Thus, ${analysis.absN} is Triangular!`
              : `8n + 1 is not a perfect square.`}
          </p>
        </div>
      ),
    },
    {
      id: "fibonacci",
      name: "Fibonacci Number",
      match: analysis.isFib,
      tag: "Sequence-Based",
      why: (
        <div>
          <p className="mb-2">
            Belongs to Fibonacci sequence (5n² ± 4 is a perfect square):
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            5n² + 4 = {5 * analysis.absN * analysis.absN + 4} | 5n² - 4 = {5 * analysis.absN * analysis.absN - 4}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isFib
              ? `At least one test evaluates to a perfect square.`
              : `Neither 5n²+4 nor 5n²-4 is a perfect square.`}
          </p>
        </div>
      ),
    },
    {
      id: "kaprekar",
      name: "Kaprekar Number",
      match: analysis.isKaprekar,
      tag: "Other Special",
      why: (
        <div>
          <p className="mb-2">
            Square can be split into two non-zero parts that sum to original number:
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            {analysis.absN}² = {analysis.sq}
            {analysis.kaprekarSplit && (
              <>
                <br />
                Split: {analysis.kaprekarSplit.l} + {analysis.kaprekarSplit.r} ={" "}
                {analysis.kaprekarSplit.l + analysis.kaprekarSplit.r}
              </>
            )}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isKaprekar
              ? `Split parts sum up exactly to ${analysis.absN}.`
              : `No valid partition of ${analysis.sq} sums to ${analysis.absN}.`}
          </p>
        </div>
      ),
    },
    {
      id: "smith",
      name: "Smith Number",
      match: analysis.isSmith,
      tag: "Other Special",
      why: (
        <div>
          <p className="mb-2">
            Composite number whose digit sum equals sum of digits of its prime factors:
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Prime Factorization: {analysis.primeFactors.join(" × ") || "None"}
            <br />
            Number Digit Sum = {analysis.digitSum} | Factors Digit Sum = {analysis.primeFactorDigitSum}
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isSmith
              ? `Both digit sums match (${analysis.digitSum}).`
              : `Digit sums do not match or number is not composite.`}
          </p>
        </div>
      ),
    },
    {
      id: "powerful",
      name: "Powerful Number",
      match: analysis.isPowerful,
      tag: "Power-Based",
      why: (
        <div>
          <p className="mb-2">
            Every prime factor <code className="font-mono">p</code> divides <code className="font-mono">n</code> with exponent ≥ 2 (<code className="font-mono">p² | n</code>):
          </p>
          <div className="font-mono bg-white p-2.5 rounded border border-slate-200 text-xs text-slate-800">
            Prime Factors: [{analysis.primeFactors.join(", ")}]
          </div>
          <p className="mt-2 text-slate-600">
            {analysis.isPowerful
              ? `Every prime factor's square divides ${analysis.absN}.`
              : `Contains prime factor(s) with multiplicity 1.`}
          </p>
        </div>
      ),
    },
  ];

  const presets = [
    { label: "153 (Armstrong)", val: "153" },
    { label: "28 (Perfect)", val: "28" },
    { label: "19 (Happy)", val: "19" },
    { label: "121 (Palindrome)", val: "121" },
    { label: "45 (Kaprekar)", val: "45" },
    { label: "135 (Disarium)", val: "135" },
    { label: "76 (Automorphic)", val: "76" },
    { label: "9 (Neon)", val: "9" },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-blue-700 font-mono font-bold mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            INTERACTIVE ENGINE · SECTION 18
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            "What Kind of Number Is This?" — Dynamic Classifier
          </h3>
        </div>

        {/* Input field */}
        <div className="flex items-center gap-2">
          <label htmlFor="num-analyzer-input" className="text-xs font-mono font-bold text-slate-600">
            Enter n:
          </label>
          <input
            id="num-analyzer-input"
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-28 sm:w-36 px-3 py-1.5 rounded-lg border border-slate-300 font-mono text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 text-center"
            placeholder="e.g. 153"
          />
        </div>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-1.5 mb-6 font-mono text-xs">
        <span className="text-slate-500 font-bold mr-1">Quick Test:</span>
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setInputVal(p.val)}
            className={`cursor-pointer px-2.5 py-1 rounded-md border text-[11px] font-semibold transition-colors ${
              inputVal === p.val
                ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Quick Summary Pill Bar */}
      <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 mb-6 flex flex-wrap items-center gap-2 font-mono text-xs">
        <span className="text-slate-500 font-bold">Fast Properties:</span>
        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-800">
          {analysis.isPositive ? "Positive" : analysis.isNegative ? "Negative" : "Zero"}
        </span>
        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-800">
          {analysis.isEven ? "Even (2k)" : "Odd (2k+1)"}
        </span>
        <span
          className={`px-2 py-0.5 rounded border font-semibold ${
            analysis.primeCheck
              ? "bg-emerald-50 text-emerald-800 border-emerald-300"
              : analysis.isComp
              ? "bg-blue-50 text-blue-800 border-blue-200"
              : "bg-slate-100 text-slate-600 border-slate-300"
          }`}
        >
          {analysis.primeCheck ? "Prime" : analysis.isComp ? "Composite" : "Neither Prime/Composite"}
        </span>
        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-800">
          Digits: {analysis.k}
        </span>
        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-semibold text-slate-800">
          Digit Sum: {analysis.digitSum}
        </span>
      </div>

      {/* Grid of Tested Properties */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {properties.map((prop) => {
          const isExpanded = expandedProperty === prop.id;
          return (
            <div
              key={prop.id}
              className={`rounded-xl border transition-all p-4 ${
                prop.match
                  ? "bg-emerald-50/40 border-emerald-300/80 shadow-2xs"
                  : "bg-slate-50/50 border-slate-200/80"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-5 w-5 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                      prop.match
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-200 text-slate-500"
                    }`}
                  >
                    {prop.match ? "✓" : "✗"}
                  </span>
                  <h4 className="font-mono font-bold text-sm text-slate-900">{prop.name}</h4>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                  {prop.tag}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 mt-3 pt-2 border-t border-slate-200/60 font-mono text-xs">
                <span className={`font-semibold ${prop.match ? "text-emerald-800" : "text-slate-500"}`}>
                  {prop.match ? "Condition Satisfied" : "Does Not Satisfy"}
                </span>
                <button
                  type="button"
                  onClick={() => setExpandedProperty(isExpanded ? null : prop.id)}
                  className="cursor-pointer text-blue-700 hover:text-blue-900 font-bold underline underline-offset-2 text-xs"
                >
                  {isExpanded ? "Hide Proof ▲" : "Why? Show Proof ▼"}
                </button>
              </div>

              {isExpanded && (
                <div className="mt-3 p-3 rounded-lg bg-white border border-slate-200 font-sans text-xs text-slate-800 shadow-2xs animate-fadeIn">
                  {prop.why}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
