import { useState } from "react";

export default function BitwiseWorkbench() {
  const [val, setVal] = useState(42); // 00101010 in binary
  const [kBit, setKBit] = useState(3);

  const bits = Array.from({ length: 8 }, (_, i) => {
    const bitIndex = 7 - i;
    return (val >> bitIndex) & 1;
  });

  const toggleBit = (bitIndex) => {
    setVal((prev) => prev ^ (1 << bitIndex));
  };

  const isPowerOfTwo = val > 0 && (val & (val - 1)) === 0;

  // Brian Kernighan steps
  const kernighanSteps = [];
  let tempVal = val;
  let count = 0;
  while (tempVal > 0) {
    const nextVal = tempVal & (tempVal - 1);
    kernighanSteps.push({
      step: ++count,
      before: tempVal,
      beforeBin: tempVal.toString(2).padStart(8, "0"),
      after: nextVal,
      afterBin: nextVal.toString(2).padStart(8, "0"),
    });
    tempVal = nextVal;
  }

  const isKthSet = (val & (1 << kBit)) !== 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-blue-700 font-mono font-bold mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            INTERACTIVE SIMULATOR
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Bitwise Mathematics &amp; Binary Workbench
          </h3>
        </div>

        {/* Presets */}
        <div className="flex items-center gap-1.5 font-mono text-xs">
          <span className="text-slate-500 font-bold">Presets:</span>
          {[
            { label: "42", num: 42 },
            { label: "16 (2⁴)", num: 16 },
            { label: "255 (All 1s)", num: 255 },
            { label: "7 (0111)", num: 7 },
            { label: "128 (2⁷)", num: 128 },
          ].map(({ label, num }) => (
            <button
              key={label}
              type="button"
              onClick={() => setVal(num)}
              className="cursor-pointer px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 8-Bit Visual Array */}
      <div className="mb-6 p-4 rounded-xl border border-slate-200 bg-slate-50">
        <div className="text-xs font-mono font-bold text-slate-700 mb-3 flex items-center justify-between">
          <span>Click any cell to toggle bit:</span>
          <span className="text-blue-700 font-mono">
            Decimal: <strong className="text-slate-900 text-sm">{val}</strong> (0x
            {val.toString(16).toUpperCase().padStart(2, "0")})
          </span>
        </div>

        <div className="grid grid-cols-8 gap-1.5 sm:gap-2 text-center font-mono">
          {bits.map((b, i) => {
            const bitIndex = 7 - i;
            const placeValue = 1 << bitIndex;
            return (
              <div key={bitIndex} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => toggleBit(bitIndex)}
                  className={`w-full aspect-square rounded-lg border font-bold text-sm sm:text-lg flex items-center justify-center transition-all cursor-pointer shadow-2xs ${
                    b === 1
                      ? "bg-blue-600 text-white border-blue-700 ring-2 ring-blue-400/30 scale-102"
                      : "bg-white text-slate-400 border-slate-300 hover:border-slate-400"
                  }`}
                >
                  {b}
                </button>
                <span className="text-[10px] text-slate-500 font-semibold mt-1">
                  2^{bitIndex}
                </span>
                <span className="text-[9px] text-slate-400 font-mono">
                  ({placeValue})
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bit Manipulation Operations & Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5 font-mono text-xs">
        {/* Left: Shifts & Math Operators */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
          <span className="font-bold text-slate-900 uppercase block mb-1">
            Fundamental Shifts &amp; Parity
          </span>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setVal((prev) => (prev << 1) & 255)}
              className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 font-bold text-slate-800 transition-colors"
            >
              n &lt;&lt; 1 (×2) → {(val << 1) & 255}
            </button>
            <button
              type="button"
              onClick={() => setVal((prev) => prev >> 1)}
              className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 font-bold text-slate-800 transition-colors"
            >
              n &gt;&gt; 1 (÷2) → {val >> 1}
            </button>
            <button
              type="button"
              onClick={() => setVal((prev) => ~prev & 255)}
              className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 font-bold text-slate-800 transition-colors"
            >
              ~n (NOT) → {~val & 255}
            </button>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-1.5 text-slate-700">
            <div>
              Parity Check (<code className="text-blue-800 font-bold">n &amp; 1</code>):{" "}
              <span
                className={`font-bold ${
                  (val & 1) === 1 ? "text-amber-800" : "text-emerald-800"
                }`}
              >
                {(val & 1) === 1 ? "1 (Odd Number)" : "0 (Even Number)"}
              </span>
            </div>
            <div>
              Power of 2 Check (
              <code className="text-blue-800 font-bold">n &gt; 0 &amp;&amp; (n &amp; (n - 1)) == 0</code>):{" "}
              <span
                className={`font-bold ${
                  isPowerOfTwo ? "text-emerald-800" : "text-rose-800"
                }`}
              >
                {isPowerOfTwo ? "TRUE (Single Bit Set)" : "FALSE"}
              </span>
            </div>
          </div>
        </div>

        {/* Right: k-th bit operations */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900 uppercase">
              k-th Bit Toolkit
            </span>
            <div className="flex items-center gap-1">
              <label className="text-slate-600 font-bold">k =</label>
              <select
                value={kBit}
                onChange={(e) => setKBit(parseInt(e.target.value, 10))}
                className="rounded border border-slate-300 bg-white px-2 py-0.5 font-bold"
              >
                {[0, 1, 2, 3, 4, 5, 6, 7].map((b) => (
                  <option key={b} value={b}>
                    Bit {b} (2^{b})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5 text-slate-700">
            <div>
              Check bit (<code className="text-blue-800">n &amp; (1 &lt;&lt; {kBit})</code>):{" "}
              <strong className={isKthSet ? "text-emerald-800" : "text-slate-600"}>
                {isKthSet ? "Bit is SET (1)" : "Bit is CLEAR (0)"}
              </strong>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => setVal((prev) => prev | (1 << kBit))}
              className="cursor-pointer px-2.5 py-1 rounded bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 font-bold"
            >
              Set Bit (n | (1&lt;&lt;k))
            </button>
            <button
              type="button"
              onClick={() => setVal((prev) => prev & ~(1 << kBit))}
              className="cursor-pointer px-2.5 py-1 rounded bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-bold"
            >
              Clear Bit (n &amp; ~(1&lt;&lt;k))
            </button>
            <button
              type="button"
              onClick={() => setVal((prev) => prev ^ (1 << kBit))}
              className="cursor-pointer px-2.5 py-1 rounded bg-purple-50 hover:bg-purple-100 text-purple-800 border border-purple-200 font-bold"
            >
              Toggle Bit (n ^ (1&lt;&lt;k))
            </button>
          </div>
        </div>
      </div>

      {/* Brian Kernighan Step-by-Step Set Bit Counter */}
      <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-slate-900">
            Brian Kernighan Set Bits Counter (O(set bits) time):
          </span>
          <span className="font-bold text-blue-800 bg-blue-100 px-2 py-0.5 rounded">
            Total Set Bits = {kernighanSteps.length}
          </span>
        </div>

        {kernighanSteps.length === 0 ? (
          <p className="text-slate-500 italic">No set bits (value is 0).</p>
        ) : (
          <div className="space-y-1.5 mt-2">
            {kernighanSteps.map((st) => (
              <div
                key={st.step}
                className="flex flex-wrap items-center gap-2 p-2 rounded bg-white border border-slate-200 text-[11px]"
              >
                <span className="font-bold text-blue-700">Step #{st.step}:</span>
                <span className="text-slate-700">
                  <code>{st.beforeBin}</code> ({st.before}) &amp;{" "}
                  <code>{(st.before - 1).toString(2).padStart(8, "0")}</code> ({st.before - 1}) →
                </span>
                <span className="font-bold text-emerald-800">
                  <code>{st.afterBin}</code> ({st.after}) [cleared rightmost set bit]
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
