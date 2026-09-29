import { useState, useMemo } from "react";

export default function PrimeFactorVisualizer() {
  const [numInput, setNumInput] = useState("36");
  const [activeTab, setActiveTab] = useState("factors"); // "factors" | "prime"

  const n = useMemo(() => {
    const parsed = parseInt(numInput, 10);
    if (isNaN(parsed) || parsed < 1) return 1;
    if (parsed > 10000) return 10000;
    return parsed;
  }, [numInput]);

  const sqrtN = Math.floor(Math.sqrt(n));

  // Compute factor pairs
  const factorData = useMemo(() => {
    const pairs = [];
    let stepsChecked = 0;
    for (let i = 1; i <= sqrtN; i++) {
      stepsChecked++;
      if (n % i === 0) {
        pairs.push({
          d1: i,
          d2: Math.floor(n / i),
          isSquare: i === n / i,
        });
      }
    }
    const allDivisors = [];
    pairs.forEach(({ d1, d2, isSquare }) => {
      allDivisors.push(d1);
      if (!isSquare) allDivisors.push(d2);
    });
    allDivisors.sort((a, b) => a - b);

    const isPrime = n > 1 && allDivisors.length === 2;

    return { pairs, allDivisors, stepsChecked, isPrime };
  }, [n, sqrtN]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-blue-700 font-mono font-bold mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            INTERACTIVE SIMULATOR
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            O(√n) Factor &amp; Prime Explorer
          </h3>
        </div>

        {/* Tab Controls */}
        <div className="flex rounded-lg bg-slate-100 p-0.5 font-mono text-xs">
          <button
            type="button"
            onClick={() => setActiveTab("factors")}
            className={`cursor-pointer px-3 py-1.5 rounded-md font-bold transition-all ${
              activeTab === "factors"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Factor Pairs
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("prime")}
            className={`cursor-pointer px-3 py-1.5 rounded-md font-bold transition-all ${
              activeTab === "prime"
                ? "bg-white text-slate-900 shadow-2xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Prime Test
          </button>
        </div>
      </div>

      {/* Input controls */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <label className="text-xs font-mono font-bold text-slate-700">
          Target Number (n):
        </label>
        <input
          type="number"
          min="1"
          max="10000"
          value={numInput}
          onChange={(e) => setNumInput(e.target.value)}
          className="w-24 sm:w-28 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm font-mono font-bold text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
        />
        <div className="flex gap-1.5">
          {[12, 36, 49, 97, 100, 360].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setNumInput(String(preset))}
              className="cursor-pointer px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-mono font-bold text-slate-700 transition-colors"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Mathematical Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-5">
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
            Square Root (√n)
          </span>
          <span className="text-sm sm:text-base font-mono font-bold text-blue-700">
            √{n} ≈ {Math.sqrt(n).toFixed(2)} (Floor: {sqrtN})
          </span>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
            Steps to Check
          </span>
          <span className="text-sm sm:text-base font-mono font-bold text-emerald-700">
            {sqrtN} steps (vs {n} in O(n))
          </span>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
            Total Divisors
          </span>
          <span className="text-sm sm:text-base font-mono font-bold text-slate-900">
            {factorData.allDivisors.length} divisors
          </span>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
            Classification
          </span>
          <span
            className={`text-sm sm:text-base font-mono font-bold ${
              factorData.isPrime ? "text-emerald-700" : "text-amber-700"
            }`}
          >
            {n === 1 ? "Unit (Neither)" : factorData.isPrime ? "Prime Number" : "Composite"}
          </span>
        </div>
      </div>

      {/* Main Visual Content */}
      {activeTab === "factors" ? (
        <div>
          <div className="text-xs font-mono font-bold text-slate-700 mb-2">
            Factor Pairs Discovered Up To √{n} ({sqrtN}):
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 mb-4">
            {factorData.pairs.map(({ d1, d2, isSquare }, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-lg border border-blue-200 bg-blue-50/60 font-mono text-xs"
              >
                <span className="font-bold text-blue-900">
                  {d1} × {d2} = {n}
                </span>
                <span className="text-[11px] text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded font-semibold">
                  {isSquare ? "Square Pair" : `Pair #${idx + 1}`}
                </span>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono">
            <span className="font-bold text-slate-800 block mb-1">
              All Sorted Divisors of {n}:
            </span>
            <div className="flex flex-wrap gap-1.5 mt-1.5">
              {factorData.allDivisors.map((d) => (
                <span
                  key={d}
                  className={`px-2 py-1 rounded font-bold ${
                    d <= sqrtN
                      ? "bg-blue-100 text-blue-800 border border-blue-300"
                      : "bg-emerald-100 text-emerald-800 border border-emerald-300"
                  }`}
                >
                  {d} {d <= sqrtN ? "(d ≤ √n)" : "(n/d partner)"}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm font-mono leading-relaxed">
            <h4 className="font-bold text-slate-900 mb-2">
              Why do we only loop up to √{n} ({sqrtN})?
            </h4>
            <p className="text-slate-700 mb-2">
              If {n} has a divisor greater than √{n} (e.g. d &gt; {sqrtN}), it{" "}
              <strong>must</strong> have a corresponding paired divisor smaller than √{n}{" "}
              (n / d &lt; {sqrtN}).
            </p>
            <p className="text-slate-700">
              {factorData.isPrime ? (
                <span className="text-emerald-800 font-bold bg-emerald-50 px-2 py-1 rounded border border-emerald-300 inline-block">
                  ✓ Verified: No divisor found in range [2, {sqrtN}]. Hence, {n} is strictly PRIME.
                </span>
              ) : n === 1 ? (
                <span className="text-amber-800 font-bold bg-amber-50 px-2 py-1 rounded border border-amber-300 inline-block">
                  ⚠ Note: 1 has only one positive divisor (itself), so it is not prime by definition.
                </span>
              ) : (
                <span className="text-rose-800 font-bold bg-rose-50 px-2 py-1 rounded border border-rose-300 inline-block">
                  ✗ Composite: First non-trivial divisor found is {factorData.allDivisors[1]}, paired with {n / factorData.allDivisors[1]}.
                </span>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
