import { useState, useMemo } from "react";

export default function FastPowerVisualizer() {
  const [baseA, setBaseA] = useState("3");
  const [expB, setExpB] = useState("13");
  const [modM, setModM] = useState("1000000007");

  const a = useMemo(() => {
    const p = parseInt(baseA, 10);
    return isNaN(p) || p < 0 ? 0 : p;
  }, [baseA]);

  const b = useMemo(() => {
    const p = parseInt(expB, 10);
    return isNaN(p) || p < 0 ? 0 : p;
  }, [expB]);

  const m = useMemo(() => {
    const p = parseInt(modM, 10);
    return isNaN(p) || p <= 0 ? 1000000007 : p;
  }, [modM]);

  const trace = useMemo(() => {
    const steps = [];
    let curAns = 1n;
    let curBase = BigInt(a) % BigInt(m);
    let curExp = BigInt(b);
    const bigM = BigInt(m);

    let stepNum = 1;
    while (curExp > 0n) {
      const isOdd = curExp % 2n === 1n;
      const prevAns = curAns;
      const prevBase = curBase;
      const prevExp = curExp;

      if (isOdd) {
        curAns = (curAns * curBase) % bigM;
      }
      curBase = (curBase * curBase) % bigM;
      curExp = curExp / 2n;

      steps.push({
        step: stepNum++,
        exp: Number(prevExp),
        isOdd,
        action: isOdd
          ? `Odd exponent → Multiply ans by base: (${prevAns} × ${prevBase}) % m = ${curAns}`
          : `Even exponent → ans remains ${prevAns}`,
        baseSquare: `Base squared: (${prevBase}²) % m = ${curBase}`,
        ans: Number(curAns),
        nextExp: Number(curExp),
      });
    }

    return { steps, finalAns: Number(curAns) };
  }, [a, b, m]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-blue-700 font-mono font-bold mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            INTERACTIVE SIMULATOR
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Modular Exponentiation &amp; Binary Power (a^b mod m)
          </h3>
        </div>

        <div className="flex gap-2">
          {[
            [3, 13, 1000000007],
            [2, 10, 1000],
            [5, 21, 1000000007],
            [7, 100, 1000000007],
          ].map(([pA, pB, pM]) => (
            <button
              key={`${pA}-${pB}-${pM}`}
              type="button"
              onClick={() => {
                setBaseA(String(pA));
                setExpB(String(pB));
                setModM(String(pM));
              }}
              className="cursor-pointer px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-mono font-bold text-slate-700 transition-colors"
            >
              {pA}^{pB}
            </button>
          ))}
        </div>
      </div>

      {/* Input row */}
      <div className="flex flex-wrap items-center gap-3 mb-5 font-mono text-xs">
        <div className="flex items-center gap-1.5">
          <label className="font-bold text-slate-700">Base (a):</label>
          <input
            type="number"
            min="0"
            value={baseA}
            onChange={(e) => setBaseA(e.target.value)}
            className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <label className="font-bold text-slate-700">Exp (b):</label>
          <input
            type="number"
            min="0"
            value={expB}
            onChange={(e) => setExpB(e.target.value)}
            className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <label className="font-bold text-slate-700">Mod (m):</label>
          <input
            type="number"
            min="1"
            value={modM}
            onChange={(e) => setModM(e.target.value)}
            className="w-32 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5 font-mono">
        <div className="p-3 rounded-lg border border-blue-200 bg-blue-50/70">
          <span className="text-[10px] uppercase text-blue-700 font-bold block">
            Result ({a}^{b} % {m})
          </span>
          <span className="text-base sm:text-lg font-bold text-blue-950">
            {trace.finalAns}
          </span>
        </div>
        <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50/70">
          <span className="text-[10px] uppercase text-emerald-700 font-bold block">
            Binary Exp: {b} in Base-2
          </span>
          <span className="text-sm sm:text-base font-bold text-emerald-950">
            {b.toString(2)}₂ ({b.toString(2).length} bits)
          </span>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <span className="text-[10px] uppercase text-slate-500 font-bold block">
            Multiplications Done
          </span>
          <span className="text-base sm:text-lg font-bold text-slate-800">
            {trace.steps.length} steps (O(log b))
          </span>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <span className="text-[10px] uppercase text-slate-500 font-bold block">
            Standard Naive Cost
          </span>
          <span className="text-base sm:text-lg font-bold text-rose-700">
            {b} steps (O(b))
          </span>
        </div>
      </div>

      {/* Steps Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] tracking-wider">
            <tr>
              <th className="py-2.5 px-3">Step</th>
              <th className="py-2.5 px-3">Current Exp (b)</th>
              <th className="py-2.5 px-3">Parity &amp; Ans Update</th>
              <th className="py-2.5 px-3">Base Squaring</th>
              <th className="py-2.5 px-3">Accumulated Ans</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {trace.steps.map((st) => (
              <tr key={st.step} className="hover:bg-slate-50/60 transition-colors">
                <td className="py-2.5 px-3 font-bold text-blue-700">#{st.step}</td>
                <td className="py-2.5 px-3 font-bold text-slate-900">
                  {st.exp} ({st.isOdd ? "Odd, LSB=1" : "Even, LSB=0"})
                </td>
                <td className="py-2.5 px-3 text-slate-700">{st.action}</td>
                <td className="py-2.5 px-3 text-slate-700">{st.baseSquare}</td>
                <td className="py-2.5 px-3 font-bold text-emerald-800">{st.ans}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
