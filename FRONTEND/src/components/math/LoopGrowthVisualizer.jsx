import { useState, useMemo } from "react";

const LOOP_PATTERNS = [
  {
    id: "log",
    name: "Logarithmic: i *= 2",
    complexity: "O(log n)",
    code: `for (int i = 1; i <= n; i *= 2) {
    // operations
}`,
    calcSteps: (n) => Math.floor(Math.log2(n)) + 1,
    formula: "⌊log₂(n)⌋ + 1",
    growthType: "Extremely Fast / Scalable",
  },
  {
    id: "sqrt",
    name: "Square Root: i * i <= n",
    complexity: "O(√n)",
    code: `for (int i = 1; i * i <= n; i++) {
    // operations
}`,
    calcSteps: (n) => Math.floor(Math.sqrt(n)),
    formula: "⌊√n⌋",
    growthType: "Sub-linear Growth",
  },
  {
    id: "linear",
    name: "Linear: i++",
    complexity: "O(n)",
    code: `for (int i = 1; i <= n; i++) {
    // operations
}`,
    calcSteps: (n) => n,
    formula: "n",
    growthType: "Proportional Growth",
  },
  {
    id: "nlogn",
    name: "Harmonic Series: j += i",
    complexity: "O(n log n)",
    code: `for (int i = 1; i <= n; i++) {
    for (int j = i; j <= n; j += i) {
        // operations
    }
}`,
    calcSteps: (n) => {
      let count = 0;
      for (let i = 1; i <= n; i++) {
        count += Math.floor(n / i);
      }
      return count;
    },
    formula: "n · H_n ≈ n · ln(n)",
    growthType: "Linearithmic",
  },
  {
    id: "quad",
    name: "Dependent Nested: j <= i",
    complexity: "O(n²)",
    code: `for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= i; j++) {
        // operations
    }
}`,
    calcSteps: (n) => (n * (n + 1)) / 2,
    formula: "n(n + 1) / 2 = 0.5n² + 0.5n",
    growthType: "Quadratic Growth",
  },
];

export default function LoopGrowthVisualizer() {
  const [selectedLoop, setSelectedLoop] = useState("log");
  const [inputN, setInputN] = useState(16);

  const currentPattern = useMemo(
    () => LOOP_PATTERNS.find((p) => p.id === selectedLoop) || LOOP_PATTERNS[0],
    [selectedLoop]
  );

  const allMetrics = useMemo(() => {
    return LOOP_PATTERNS.map((pattern) => ({
      ...pattern,
      steps: pattern.calcSteps(inputN),
    }));
  }, [inputN]);

  const maxSteps = Math.max(...allMetrics.map((m) => m.steps));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-blue-700 font-mono font-bold mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            INTERACTIVE SIMULATOR
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Mathematics of Loop Growth &amp; Complexity
          </h3>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <label className="text-slate-600 font-bold">Input Size (n):</label>
          <span className="font-bold text-blue-700 w-8">{inputN}</span>
          <input
            type="range"
            min="2"
            max="128"
            value={inputN}
            onChange={(e) => setInputN(parseInt(e.target.value, 10))}
            className="w-28 accent-blue-600 cursor-pointer"
          />
        </div>
      </div>

      {/* Pattern Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-5">
        {LOOP_PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedLoop(p.id)}
            className={`cursor-pointer p-2.5 rounded-lg border text-left font-mono transition-all ${
              selectedLoop === p.id
                ? "border-blue-600 bg-blue-50/70 shadow-2xs"
                : "border-slate-200 bg-slate-50/60 hover:bg-slate-100"
            }`}
          >
            <span
              className={`text-xs font-bold block ${
                selectedLoop === p.id ? "text-blue-900" : "text-slate-900"
              }`}
            >
              {p.complexity}
            </span>
            <span className="text-[11px] text-slate-500 line-clamp-1">
              {p.name.split(":")[0]}
            </span>
          </button>
        ))}
      </div>

      {/* Pattern Detail & Step Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        {/* Left: Code & Formula */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-slate-900 uppercase">
              {currentPattern.name}
            </span>
            <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[11px]">
              {currentPattern.complexity}
            </span>
          </div>

          <pre className="p-2.5 rounded bg-white border border-slate-200 text-slate-800 mb-3 overflow-x-auto">
            {currentPattern.code}
          </pre>

          <div className="space-y-1.5 text-slate-700">
            <div>
              <span className="text-slate-500 font-medium">Mathematical Formula:</span>{" "}
              <span className="font-bold text-blue-900">{currentPattern.formula}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">For n = {inputN}:</span>{" "}
              <span className="font-bold text-emerald-800">
                {currentPattern.calcSteps(inputN)} total operations executed
              </span>
            </div>
          </div>
        </div>

        {/* Right: Comparative Bar Chart */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs flex flex-col justify-between">
          <span className="font-bold text-slate-900 mb-3 block">
            Comparative Step Count (at n = {inputN}):
          </span>

          <div className="space-y-2.5">
            {allMetrics.map((m) => {
              const widthPct = Math.max(3, Math.round((m.steps / maxSteps) * 100));
              const isSelected = m.id === selectedLoop;
              return (
                <div key={m.id} className="space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span
                      className={`font-bold ${
                        isSelected ? "text-blue-700" : "text-slate-700"
                      }`}
                    >
                      {m.complexity} ({m.name.split(":")[0]})
                    </span>
                    <span className="font-bold text-slate-900">
                      {m.steps} steps
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isSelected ? "bg-blue-600" : "bg-slate-400"
                      }`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
