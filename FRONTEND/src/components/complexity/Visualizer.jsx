import { useState } from "react";

export default function Visualizer({
  visualType = "quadratic",
  timeComplexity = "O(n²)",
  spaceComplexity = "O(1)",
}) {
  const [nVal, setNVal] = useState(4);

  // Compute metrics for current n
  const getOpCount = (type, n) => {
    if (timeComplexity === "O(n² log n)") {
      return Math.round(n * n * Math.log2(n));
    }
    if (timeComplexity.includes("log²")) {
      return Math.max(1, Math.round(Math.pow(Math.log2(n), 2)));
    }
    switch (type) {
      case "constant":
        return 1;
      case "logarithmic":
        return Math.ceil(Math.log2(n));
      case "linear":
        return n;
      case "nlogn":
        return Math.round(n * Math.log2(n));
      case "quadratic":
        return n * n;
      case "cubic":
        return n * n * n;
      case "exponential":
        return Math.pow(2, Math.min(n, 10));
      default:
        return n * n;
    }
  };

  const currentOps = getOpCount(visualType, nVal);

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 p-4 sm:p-6 lg:p-7 shadow-xs">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200">
        <div>
          <span className="text-[10px] sm:text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
            DYNAMIC COMPLEXITY VISUALIZER
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            {timeComplexity} Behavior &amp; Scale
          </h3>
        </div>

        {/* Interactive N slider */}
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-lg">
          <label className="text-xs font-mono font-bold text-slate-700 select-none">
            Input Size (n): <span className="text-blue-700 font-bold">{nVal}</span>
          </label>
          <input
            type="range"
            min="2"
            max="8"
            value={nVal}
            onChange={(e) => setNVal(parseInt(e.target.value))}
            className="w-24 sm:w-28 accent-blue-600 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
            ≈ {currentOps} ops
          </span>
        </div>
      </div>

      {/* Main Visualization Viewport */}
      <div className="w-full bg-slate-50/70 border border-slate-200 rounded-xl p-4 sm:p-6 flex flex-col items-center justify-center min-h-[220px]">
        {visualType === "constant" && (
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-50 border-2 border-emerald-500 text-emerald-700 font-mono text-xl font-bold mb-3 shadow-xs">
              1
            </div>
            <p className="text-xs font-mono font-semibold text-slate-700">
              1 Constant Elementary Step
            </p>
            <p className="text-[11px] text-slate-500 mt-1 max-w-xs mx-auto">
              Execution takes exactly O(1) time regardless of input size (n = {nVal} → 1 step).
            </p>
          </div>
        )}

        {visualType === "logarithmic" && (
          <div className="w-full max-w-md flex flex-col items-center py-2">
            <div className="text-xs font-mono font-bold text-slate-600 mb-3">
              Halving Step Tree [log₂(n) levels]:
            </div>
            <div className="flex flex-col items-center gap-1.5 w-full">
              {(() => {
                const steps = [];
                let curr = nVal * 4;
                while (curr >= 1) {
                  steps.push(curr);
                  if (curr === 1) break;
                  curr = Math.floor(curr / 2);
                }
                return steps.map((val, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-slate-400 w-12 text-right">
                      Step {idx + 1}:
                    </span>
                    <div
                      className="h-6 rounded-md bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center px-3 transition-all duration-300"
                      style={{
                        width: `${Math.max(60, (val / (nVal * 4)) * 260)}px`,
                      }}
                    >
                      n = {val}
                    </div>
                    {idx < steps.length - 1 && (
                      <span className="text-slate-400 text-xs">÷ 2</span>
                    )}
                  </div>
                ));
              })()}
            </div>
            <div className="mt-3 text-[11px] font-mono text-slate-500 text-center">
              Total Steps = ⌈log₂({nVal * 4})⌲ = {Math.ceil(Math.log2(nVal * 4))} operations
            </div>
          </div>
        )}

        {visualType === "linear" && (
          <div className="w-full max-w-lg flex flex-col items-center py-3">
            <div className="text-xs font-mono font-bold text-slate-600 mb-3">
              Sequential Linear Passes [n = {nVal}]:
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-full">
              {Array.from({ length: nVal }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-10 h-10 rounded-lg bg-blue-50 border-2 border-blue-500 text-blue-800 font-mono text-xs font-bold flex flex-col items-center justify-center shadow-2xs hover:bg-blue-100 transition-all"
                >
                  <span className="text-[9px] text-blue-500">i={idx}</span>
                  <span>●</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] font-mono text-slate-500 mt-4 text-center">
              Visits each of the {nVal} items exactly once → Total = {nVal} ops.
            </p>
          </div>
        )}

        {visualType === "quadratic" && (
          <div className="flex flex-col items-center py-2">
            <div className="text-xs font-mono font-bold text-slate-600 mb-3">
              {nVal} × {nVal} Operations Matrix (Total = {nVal * nVal} ops):
            </div>
            <div
              className="grid gap-1.5 p-3 bg-white rounded-xl border border-slate-200 shadow-2xs"
              style={{
                gridTemplateColumns: `repeat(${nVal}, minmax(0, 1fr))`,
              }}
            >
              {Array.from({ length: nVal * nVal }).map((_, idx) => {
                const row = Math.floor(idx / nVal);
                const col = idx % nVal;
                return (
                  <div
                    key={idx}
                    title={`i=${row}, j=${col}`}
                    className="w-6 h-6 sm:w-8 sm:h-8 rounded bg-amber-50 border border-amber-400 text-amber-900 font-mono text-[9px] sm:text-[10px] font-bold flex items-center justify-center hover:bg-amber-400 hover:text-white transition-colors cursor-pointer"
                  >
                    ●
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] font-mono text-slate-500 mt-3 text-center">
              Outer loop {nVal} iterations × Inner loop {nVal} iterations = {nVal * nVal} total steps.
            </p>
          </div>
        )}

        {visualType === "nlogn" && (
          <div className="w-full max-w-md flex flex-col items-center py-2">
            <div className="text-xs font-mono font-bold text-slate-600 mb-3">
              Divide &amp; Conquer Levels [log₂(n) = {Math.ceil(Math.log2(nVal))} levels × {nVal} items]:
            </div>
            <div className="space-y-2 w-full">
              {Array.from({ length: Math.max(2, Math.ceil(Math.log2(nVal)) + 1) }).map(
                (_, level) => (
                  <div key={level} className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-slate-400 w-16">
                      Level {level}:
                    </span>
                    <div className="flex-1 flex gap-1 justify-center">
                      {Array.from({ length: Math.pow(2, level) }).map((_, block) => (
                        <div
                          key={block}
                          className="h-6 rounded bg-purple-100 border border-purple-400 text-purple-900 font-mono text-[10px] font-bold flex items-center justify-center px-2 flex-1"
                        >
                          n/{Math.pow(2, level)}
                        </div>
                      ))}
                    </div>
                    <span className="text-[10px] font-mono font-bold text-purple-700 w-12 text-right">
                      O(n) work
                    </span>
                  </div>
                )
              )}
            </div>
            <p className="text-[11px] font-mono text-slate-500 mt-3 text-center">
              Total Operations ≈ n × log₂(n) = {Math.round(nVal * Math.log2(nVal))} ops.
            </p>
          </div>
        )}

        {visualType === "cubic" && (
          <div className="flex flex-col items-center py-2">
            <div className="text-xs font-mono font-bold text-slate-600 mb-3">
              3D Cube Iteration Space ({nVal} × {nVal} × {nVal} = {nVal * nVal * nVal} ops):
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {Array.from({ length: Math.min(nVal, 3) }).map((_, k) => (
                <div
                  key={k}
                  className="p-2 bg-white rounded-lg border border-red-200 shadow-2xs text-center"
                >
                  <span className="text-[9px] font-mono text-red-600 block mb-1">
                    Layer k={k}
                  </span>
                  <div
                    className="grid gap-1"
                    style={{
                      gridTemplateColumns: `repeat(${nVal}, minmax(0, 1fr))`,
                    }}
                  >
                    {Array.from({ length: nVal * nVal }).map((_, idx) => (
                      <div
                        key={idx}
                        className="w-4 h-4 rounded bg-red-100 border border-red-300"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[11px] font-mono text-slate-500 mt-3 text-center">
              Triple nested loops: {nVal}³ = {nVal * nVal * nVal} steps.
            </p>
          </div>
        )}

        {visualType === "exponential" && (
          <div className="w-full max-w-md flex flex-col items-center py-2">
            <div className="text-xs font-mono font-bold text-slate-600 mb-3">
              Recursive Binary Branching Tree [2ⁿ Nodes]:
            </div>
            <div className="space-y-2 w-full flex flex-col items-center">
              {[0, 1, 2, 3].map((level) => (
                <div key={level} className="flex items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400 w-16 text-right">
                    Depth {level}:
                  </span>
                  <div className="flex gap-1.5 justify-center">
                    {Array.from({ length: Math.pow(2, level) }).map((_, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 rounded-full bg-rose-500 text-white font-mono text-[9px] font-bold flex items-center justify-center shadow-2xs"
                      >
                        f
                      </div>
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-rose-600 w-16">
                    {Math.pow(2, level)} calls
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11px] font-mono text-slate-500 mt-3 text-center">
              Number of subproblems doubles at every recursive step: 2⁴ = 16 calls.
            </p>
          </div>
        )}
      </div>

      {/* Auxiliary Space Bar */}
      <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="text-slate-500">Auxiliary Memory:</span>
          <span className="font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-300">
            {spaceComplexity}
          </span>
        </div>
        <div className="text-slate-500 text-[11px]">
          Scales smoothly across 320px to 4K displays
        </div>
      </div>
    </div>
  );
}
