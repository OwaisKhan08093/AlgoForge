import { useState, useMemo } from "react";

export default function EuclideanGcdVisualizer() {
  const [valA, setValA] = useState("48");
  const [valB, setValB] = useState("18");

  const a = useMemo(() => {
    const p = parseInt(valA, 10);
    return isNaN(p) || p < 1 ? 1 : p;
  }, [valA]);

  const b = useMemo(() => {
    const p = parseInt(valB, 10);
    return isNaN(p) || p < 0 ? 0 : p;
  }, [valB]);

  const steps = useMemo(() => {
    const res = [];
    let curA = a;
    let curB = b;

    let stepNum = 1;
    while (curB !== 0) {
      const q = Math.floor(curA / curB);
      const r = curA % curB;
      res.push({
        step: stepNum++,
        a: curA,
        b: curB,
        q,
        r,
        equation: `${curA} = (${curB} × ${q}) + ${r}`,
        next: `gcd(${curA}, ${curB}) → gcd(${curB}, ${r})`,
      });
      curA = curB;
      curB = r;
    }

    const gcd = curA;
    const lcm = b > 0 ? (a / gcd) * b : 0;

    return { steps: res, gcd, lcm };
  }, [a, b]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-blue-700 font-mono font-bold mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            INTERACTIVE SIMULATOR
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Euclidean GCD &amp; LCM Step Tracer
          </h3>
        </div>

        <div className="flex gap-2">
          {[
            [48, 18],
            [252, 105],
            [1071, 462],
            [89, 55], // Consecutive Fibonacci (worst case for Euclid)
          ].map(([pA, pB]) => (
            <button
              key={`${pA}-${pB}`}
              type="button"
              onClick={() => {
                setValA(String(pA));
                setValB(String(pB));
              }}
              className="cursor-pointer px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-mono font-bold text-slate-700 transition-colors"
            >
              {pA}, {pB}
            </button>
          ))}
        </div>
      </div>

      {/* Inputs */}
      <div className="flex flex-wrap items-center gap-3 mb-5 font-mono text-xs">
        <div className="flex items-center gap-1.5">
          <label className="font-bold text-slate-700">a =</label>
          <input
            type="number"
            min="1"
            max="100000"
            value={valA}
            onChange={(e) => setValA(e.target.value)}
            className="w-20 sm:w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>
        <div className="flex items-center gap-1.5">
          <label className="font-bold text-slate-700">b =</label>
          <input
            type="number"
            min="0"
            max="100000"
            value={valB}
            onChange={(e) => setValB(e.target.value)}
            className="w-20 sm:w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-bold text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Summary Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
        <div className="p-3 rounded-lg border border-blue-200 bg-blue-50/70">
          <span className="text-[10px] font-mono uppercase text-blue-700 font-bold block">
            GCD(a, b)
          </span>
          <span className="text-base sm:text-lg font-mono font-bold text-blue-950">
            {steps.gcd}
          </span>
        </div>
        <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50/70">
          <span className="text-[10px] font-mono uppercase text-emerald-700 font-bold block">
            LCM(a, b)
          </span>
          <span className="text-base sm:text-lg font-mono font-bold text-emerald-950">
            {steps.lcm.toLocaleString()}
          </span>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
            Total Steps
          </span>
          <span className="text-base sm:text-lg font-mono font-bold text-slate-800">
            {steps.steps.length} iterations
          </span>
        </div>
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
            Time Complexity
          </span>
          <span className="text-base sm:text-lg font-mono font-bold text-slate-800">
            O(log(min(a, b)))
          </span>
        </div>
      </div>

      {/* Step by step table */}
      <div className="overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left font-mono text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] tracking-wider">
            <tr>
              <th className="py-2.5 px-3">Step</th>
              <th className="py-2.5 px-3">Division Equation</th>
              <th className="py-2.5 px-3">Remainder (r)</th>
              <th className="py-2.5 px-3">State Transformation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {steps.steps.map((st) => (
              <tr key={st.step} className="hover:bg-slate-50/60 transition-colors">
                <td className="py-2.5 px-3 font-bold text-blue-700">#{st.step}</td>
                <td className="py-2.5 px-3 font-semibold text-slate-900">{st.equation}</td>
                <td className="py-2.5 px-3 font-bold text-amber-700">
                  {st.r === 0 ? "0 (TERMINATION)" : st.r}
                </td>
                <td className="py-2.5 px-3 text-slate-700">{st.next}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
        <span className="font-bold text-slate-900">Mathematical Identity:</span>{" "}
        <code className="text-blue-800 font-bold">a × b = GCD(a, b) × LCM(a, b)</code>.
        To avoid 32-bit integer overflow in code, compute as{" "}
        <code className="text-emerald-800 font-bold">(a / GCD(a, b)) * b</code>.
      </div>
    </div>
  );
}
