import { useState, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ── LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE ── */
const KW_LIST =
  "int|void|char|bool|string|vector|queue|priority_queue|greater|pair|stack|unordered_map|unordered_set|map|set|list|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include|auto|const|static_cast|INT_MAX|INT_MIN|Infinity";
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
    <div className="w-full py-5 border-t border-slate-200 first:border-t-0 first:pt-0 my-4">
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
          <span className="text-slate-500 group-hover:text-slate-950 transition-colors text-xs">
            ↗
          </span>
        </button>
      </div>

      <div className="w-full font-mono text-xs sm:text-[13px] leading-6 select-text overflow-hidden">
        {lines.map((line, idx) => (
          <div
            key={idx}
            className="flex items-start hover:bg-slate-100/70 py-[1px] -mx-2 px-2 rounded transition-colors"
          >
            <span className="text-slate-400 text-xs font-mono select-none w-7 sm:w-8 shrink-0 text-right pr-3 sm:pr-4 pt-0.5 font-medium">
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

/* ── EDITORIAL HELPER COMPONENTS ── */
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

function SectionTitle({ marker, children }) {
  return (
    <div className="mb-6 sm:mb-8">
      {marker && <SectionMarker>{marker}</SectionMarker>}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
        {children}
      </h2>
    </div>
  );
}

function Badge({ color = "blue", children }) {
  const map = {
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    green: "bg-emerald-50 text-emerald-800 border-emerald-300",
    red: "bg-rose-50 text-rose-800 border-rose-200",
    yellow: "bg-amber-50 text-amber-800 border-amber-300",
    purple: "bg-purple-50 text-purple-800 border-purple-200",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold border ${
        map[color] || map.blue
      }`}
    >
      {children}
    </span>
  );
}

function TipBox({ title = "Key Insight", children }) {
  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5 my-5">
      <h4 className="font-mono font-bold text-sm text-blue-900 mb-2 flex items-center gap-2">
        <span>💡</span> {title}
      </h4>
      <div className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
        {children}
      </div>
    </div>
  );
}

function WarningBox({ title = "Common Pitfall", children }) {
  return (
    <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-5 my-5">
      <h4 className="font-mono font-bold text-sm text-rose-900 mb-2 flex items-center gap-2">
        <span>⚠️</span> {title}
      </h4>
      <div className="text-xs sm:text-sm text-rose-950 leading-relaxed font-sans">
        {children}
      </div>
    </div>
  );
}

function FormulaVariables({ vars }) {
  return (
    <div className="mb-3 text-xs sm:text-sm text-slate-600 font-mono space-y-1">
      <span className="font-bold text-slate-900 uppercase tracking-wider block text-[11px] mb-1">
        Variable Definitions:
      </span>
      {vars.map(([sym, def], i) => (
        <div key={i} className="flex items-start gap-2">
          <span className="font-bold text-blue-700 w-16 sm:w-20 shrink-0">{sym}</span>
          <span className="text-slate-400">=</span>
          <span className="text-slate-700">{def}</span>
        </div>
      ))}
    </div>
  );
}

function FormulaDisplay({ vars, formula, explanation }) {
  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs">
      {vars && <FormulaVariables vars={vars} />}
      <div className="my-3 py-3 px-4 bg-slate-50 border border-slate-200 rounded-lg text-center font-mono text-sm sm:text-base font-bold text-blue-900 overflow-x-auto">
        {formula}
      </div>
      {explanation && (
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans mt-3">
          {explanation}
        </p>
      )}
    </div>
  );
}

/* =========================================================================
   1. FIBONACCI INTERACTIVE VISUALIZER
   ========================================================================= */
function FibonacciVisualizer() {
  const [n, setN] = useState(6);
  const [mode, setMode] = useState("memo"); // "memo" | "tab"
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(600);
  const timerRef = useRef(null);

  // Generate real algorithm steps
  const steps = useMemo(() => {
    const s = [];
    if (mode === "memo") {
      const memo = {};
      s.push({
        type: "start",
        k: n,
        memo: {},
        msg: `Initiating Top-Down Memoization for F(${n}). Call stack begins.`,
      });
      const fib = (k) => {
        s.push({
          type: "call",
          k,
          memo: { ...memo },
          msg: `Calling fib(${k}). Checking if F(${k}) is in memo cache.`,
        });
        if (k <= 1) {
          s.push({
            type: "base",
            k,
            val: k,
            memo: { ...memo },
            msg: `Base case reached: F(${k}) = ${k}.`,
          });
          return k;
        }
        if (memo[k] !== undefined) {
          s.push({
            type: "hit",
            k,
            val: memo[k],
            memo: { ...memo },
            msg: `⚡ CACHE HIT! F(${k}) = ${memo[k]} already computed. Skipping recursion!`,
          });
          return memo[k];
        }
        const left = fib(k - 1);
        const right = fib(k - 2);
        const res = left + right;
        memo[k] = res;
        s.push({
          type: "store",
          k,
          val: res,
          memo: { ...memo },
          msg: `Subproblem solved: F(${k}) = F(${k - 1}) + F(${k - 2}) = ${left} + ${right} = ${res}. Storing in cache.`,
        });
        return res;
      };
      const finalAns = fib(n);
      s.push({
        type: "done",
        k: n,
        val: finalAns,
        memo: { ...memo },
        msg: `Execution complete. F(${n}) = ${finalAns}. Total subproblems solved: ${n + 1}.`,
      });
    } else {
      const dp = Array(n + 1).fill(null);
      s.push({
        type: "init",
        curr: -1,
        dp: [...dp],
        msg: `Allocating 1D table dp[0..${n}] with null values.`,
      });
      dp[0] = 0;
      s.push({
        type: "base",
        curr: 0,
        dp: [...dp],
        msg: `Setting base case: dp[0] = 0.`,
      });
      if (n >= 1) {
        dp[1] = 1;
        s.push({
          type: "base",
          curr: 1,
          dp: [...dp],
          msg: `Setting base case: dp[1] = 1.`,
        });
      }
      for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
        s.push({
          type: "fill",
          curr: i,
          dp: [...dp],
          msg: `Computing dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`,
        });
      }
      s.push({
        type: "done",
        curr: n,
        dp: [...dp],
        msg: `Bottom-up tabulation complete. Answer dp[${n}] = ${dp[n]}.`,
      });
    }
    return s;
  }, [n, mode]);

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [n, mode]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, speed, steps.length]);

  const curr = steps[stepIdx] || steps[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs my-6">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-700">Choose N:</span>
            <select
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              disabled={isPlaying}
              className="text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1 text-slate-900 font-bold focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {[3, 4, 5, 6, 7, 8].map((val) => (
                <option key={val} value={val}>
                  n = {val}
                </option>
              ))}
            </select>
          </div>

          <div className="flex rounded-lg border border-slate-300 p-0.5 bg-slate-100">
            <button
              onClick={() => setMode("memo")}
              className={`px-3 py-1 text-xs font-mono font-bold rounded-md transition-all ${
                mode === "memo"
                  ? "bg-white text-blue-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Top-Down (Memo)
            </button>
            <button
              onClick={() => setMode("tab")}
              className={`px-3 py-1 text-xs font-mono font-bold rounded-md transition-all ${
                mode === "tab"
                  ? "bg-white text-blue-700 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Bottom-Up (Tab)
            </button>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
            disabled={stepIdx === 0 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            ← Prev
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1 text-xs font-mono font-bold bg-blue-700 text-white rounded-lg hover:bg-blue-800"
          >
            {isPlaying ? "⏸ Pause" : stepIdx >= steps.length - 1 ? "↺ Replay" : "▶ Play"}
          </button>
          <button
            onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
            disabled={stepIdx >= steps.length - 1 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            Next →
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="px-2.5 py-1 text-xs font-mono font-semibold text-slate-500 hover:text-slate-800"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Visual State Area */}
      <div className="py-6">
        {mode === "tab" ? (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-slate-600 uppercase">
                1D Array State: dp[0..{n}]
              </span>
              <span className="text-xs font-mono text-slate-500">
                Step {stepIdx + 1} of {steps.length}
              </span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-9 gap-2">
              {curr.dp.map((val, idx) => {
                const isCurrent = curr.curr === idx;
                const isDep = curr.curr !== -1 && (idx === curr.curr - 1 || idx === curr.curr - 2);
                return (
                  <div
                    key={idx}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                      isCurrent
                        ? "border-blue-600 bg-blue-50/80 ring-2 ring-blue-500 shadow-xs scale-105"
                        : isDep
                        ? "border-emerald-500 bg-emerald-50/50"
                        : val !== null
                        ? "border-slate-300 bg-slate-50"
                        : "border-dashed border-slate-300 bg-white opacity-50"
                    }`}
                  >
                    <span className="text-[10px] font-mono text-slate-500 mb-1">dp[{idx}]</span>
                    <span
                      className={`text-base font-mono font-bold ${
                        isCurrent
                          ? "text-blue-700"
                          : isDep
                          ? "text-emerald-700"
                          : val !== null
                          ? "text-slate-900"
                          : "text-slate-400"
                      }`}
                    >
                      {val !== null ? val : "—"}
                    </span>
                    {isCurrent && (
                      <span className="text-[9px] font-mono font-bold text-blue-600 uppercase mt-1">
                        Active
                      </span>
                    )}
                    {isDep && (
                      <span className="text-[9px] font-mono font-bold text-emerald-600 uppercase mt-1">
                        Dep
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-bold text-slate-600 uppercase">
                Memoization Cache (Hash Table / Array)
              </span>
              <span className="text-xs font-mono text-slate-500">
                Step {stepIdx + 1} of {steps.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 mb-4">
              {Array.from({ length: n + 1 }, (_, i) => {
                const cachedVal = curr.memo[i];
                const isHit = curr.type === "hit" && curr.k === i;
                const isStoring = curr.type === "store" && curr.k === i;
                return (
                  <div
                    key={i}
                    className={`px-3 py-2 rounded-xl border font-mono text-xs transition-all flex items-center gap-2 ${
                      isHit
                        ? "border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500 scale-105"
                        : isStoring
                        ? "border-blue-600 bg-blue-50 text-blue-900 ring-2 ring-blue-500"
                        : cachedVal !== undefined
                        ? "border-slate-300 bg-slate-50 text-slate-900"
                        : "border-slate-200 bg-white text-slate-400 border-dashed"
                    }`}
                  >
                    <span className="font-bold">F({i})</span>
                    <span>=</span>
                    <span className="font-bold">
                      {cachedVal !== undefined ? cachedVal : "uncomputed"}
                    </span>
                    {isHit && (
                      <span className="text-[10px] bg-emerald-200 text-emerald-800 px-1 rounded font-bold">
                        HIT
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Live Step Explanation Bar */}
        <div
          className={`mt-4 p-3.5 rounded-xl border font-mono text-xs leading-relaxed flex items-center gap-3 ${
            curr.type === "hit"
              ? "border-emerald-300 bg-emerald-50/70 text-emerald-950"
              : curr.type === "store" || curr.type === "fill"
              ? "border-blue-300 bg-blue-50/70 text-blue-950"
              : curr.type === "done"
              ? "border-purple-300 bg-purple-50/70 text-purple-950"
              : "border-slate-200 bg-slate-50 text-slate-800"
          }`}
        >
          <span className="font-bold shrink-0">
            {curr.type === "hit"
              ? "⚡ REUSE:"
              : curr.type === "store" || curr.type === "fill"
              ? "✍ STORE:"
              : curr.type === "base"
              ? "🏁 BASE:"
              : "🔍 STATE:"}
          </span>
          <span>{curr.msg}</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   2. 0/1 KNAPSACK INTERACTIVE VISUALIZER
   ========================================================================= */
function KnapsackVisualizer() {
  const items = useMemo(
    () => [
      { id: 1, name: "Item 1", w: 2, v: 3 },
      { id: 2, name: "Item 2", w: 3, v: 4 },
      { id: 3, name: "Item 3", w: 4, v: 5 },
      { id: 4, name: "Item 4", w: 5, v: 6 },
    ],
    []
  );
  const W = 7; // capacity
  const n = items.length;

  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  // Compute all states
  const steps = useMemo(() => {
    const s = [];
    const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
    s.push({
      dp: dp.map((r) => [...r]),
      i: 0,
      w: 0,
      choice: null,
      msg: "Base row initialized with 0: with 0 items, capacity yields value 0.",
    });

    for (let i = 1; i <= n; i++) {
      const item = items[i - 1];
      for (let w = 0; w <= W; w++) {
        const skipVal = dp[i - 1][w];
        if (item.w <= w) {
          const takeVal = dp[i - 1][w - item.w] + item.v;
          const chosen = Math.max(skipVal, takeVal);
          dp[i][w] = chosen;
          s.push({
            dp: dp.map((r) => [...r]),
            i,
            w,
            choice: takeVal > skipVal ? "take" : "skip",
            skipVal,
            takeVal,
            msg: `Item ${i} (wt=${item.w}, val=${item.v}) vs capacity ${w}: Skip = dp[${
              i - 1
            }][${w}] (${skipVal}) vs Take = dp[${i - 1}][${w - item.w}] + ${
              item.v
            } (${takeVal}). Choice: ${takeVal > skipVal ? "TAKE" : "SKIP"}. dp[${i}][${w}] = ${chosen}.`,
          });
        } else {
          dp[i][w] = skipVal;
          s.push({
            dp: dp.map((r) => [...r]),
            i,
            w,
            choice: "skip",
            skipVal,
            takeVal: null,
            msg: `Item ${i} (wt=${item.w}) > capacity ${w}. Must skip! dp[${i}][${w}] = dp[${
              i - 1
            }][${w}] = ${skipVal}.`,
          });
        }
      }
    }

    // Backtrack selected items
    const selected = [];
    let curW = W;
    for (let i = n; i > 0; i--) {
      if (dp[i][curW] !== dp[i - 1][curW]) {
        selected.push(items[i - 1].id);
        curW -= items[i - 1].w;
      }
    }

    s.push({
      dp: dp.map((r) => [...r]),
      i: n,
      w: W,
      choice: "done",
      selected,
      msg: `Table complete! Optimal knapsack value is ${dp[n][W]}. Backtracking reveals selected items: [${selected
        .reverse()
        .map((x) => "Item " + x)
        .join(", ")}].`,
    });

    return s;
  }, [items, n, W]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 350);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, steps.length]);

  const curr = steps[stepIdx] || steps[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs my-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-blue-700 uppercase">
            Items Available:
          </span>
          <div className="flex flex-wrap gap-2 mt-1">
            {items.map((item) => (
              <span
                key={item.id}
                className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                  curr.selected?.includes(item.id)
                    ? "bg-emerald-100 border-emerald-400 text-emerald-900 font-bold"
                    : "bg-slate-50 border-slate-200 text-slate-700"
                }`}
              >
                #{item.id}: wt={item.w}, val={item.v}
              </span>
            ))}
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-800 font-bold">
              Capacity W = {W}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
            disabled={stepIdx === 0 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            ← Prev
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1 text-xs font-mono font-bold bg-blue-700 text-white rounded-lg hover:bg-blue-800"
          >
            {isPlaying ? "⏸ Pause" : stepIdx >= steps.length - 1 ? "↺ Replay" : "▶ Play"}
          </button>
          <button
            onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
            disabled={stepIdx >= steps.length - 1 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            Next →
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="px-2.5 py-1 text-xs font-mono font-semibold text-slate-500 hover:text-slate-800"
          >
            Reset
          </button>
        </div>
      </div>

      {/* DP Table */}
      <div className="overflow-x-auto my-4">
        <table className="w-full text-center text-xs font-mono border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-slate-700">
              <th className="py-2 px-3 text-left">Item (i)</th>
              {Array.from({ length: W + 1 }, (_, w) => (
                <th key={w} className="py-2 px-2.5 font-bold">
                  w={w}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {curr.dp.map((row, rIdx) => (
              <tr key={rIdx}>
                <td className="py-2 px-3 text-left font-bold text-slate-900 whitespace-nowrap bg-slate-50">
                  {rIdx === 0 ? "0 (None)" : `Item ${rIdx} (wt ${items[rIdx - 1].w})`}
                </td>
                {row.map((val, cIdx) => {
                  const isActive = curr.i === rIdx && curr.w === cIdx;
                  const isSkipDep =
                    curr.i === rIdx && rIdx > 0 && curr.w === cIdx && rIdx - 1 >= 0;
                  return (
                    <td
                      key={cIdx}
                      className={`py-2 px-2.5 transition-colors ${
                        isActive
                          ? "bg-blue-600 text-white font-bold ring-2 ring-blue-600"
                          : rIdx === n && cIdx === W && curr.choice === "done"
                          ? "bg-emerald-100 text-emerald-900 font-extrabold border border-emerald-400"
                          : val > 0
                          ? "text-slate-900 font-medium"
                          : "text-slate-400"
                      }`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs text-slate-800 leading-relaxed">
        <span className="font-bold text-blue-700 mr-2">LOG:</span>
        {curr.msg}
      </div>
    </div>
  );
}

/* =========================================================================
   3. GRID DP (UNIQUE PATHS) INTERACTIVE VISUALIZER
   ========================================================================= */
function GridDPVisualizer() {
  const R = 3;
  const C = 4;
  const [obstacles, setObstacles] = useState(new Set(["1,1"]));
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  const toggleObstacle = (r, c) => {
    if ((r === 0 && c === 0) || (r === R - 1 && c === C - 1)) return;
    const key = `${r},${c}`;
    const next = new Set(obstacles);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setObstacles(next);
    setStepIdx(0);
  };

  const steps = useMemo(() => {
    const s = [];
    const dp = Array.from({ length: R }, () => Array(C).fill(0));

    s.push({
      dp: dp.map((row) => [...row]),
      r: -1,
      c: -1,
      msg: "Grid initialized. Start at (0,0), Target at (2,3). Click any middle cell to toggle obstacles.",
    });

    for (let r = 0; r < R; r++) {
      for (let c = 0; c < C; c++) {
        if (obstacles.has(`${r},${c}`)) {
          dp[r][c] = 0;
          s.push({
            dp: dp.map((row) => [...row]),
            r,
            c,
            type: "obs",
            msg: `Cell (${r},${c}) is blocked by an obstacle. dp[${r}][${c}] = 0 ways.`,
          });
          continue;
        }
        if (r === 0 && c === 0) {
          dp[r][c] = 1;
          s.push({
            dp: dp.map((row) => [...row]),
            r,
            c,
            type: "start",
            msg: `Base case: Starting cell (0,0) has exactly 1 way to be reached.`,
          });
          continue;
        }
        const top = r > 0 ? dp[r - 1][c] : 0;
        const left = c > 0 ? dp[r][c - 1] : 0;
        dp[r][c] = top + left;
        s.push({
          dp: dp.map((row) => [...row]),
          r,
          c,
          top,
          left,
          type: "fill",
          msg: `Cell (${r},${c}): dp[${r}][${c}] = Top (${top}) + Left (${left}) = ${dp[r][c]} ways.`,
        });
      }
    }

    s.push({
      dp: dp.map((row) => [...row]),
      r: R - 1,
      c: C - 1,
      type: "done",
      msg: `Evaluation complete! Total unique paths to bottom-right cell: ${dp[R - 1][C - 1]}.`,
    });

    return s;
  }, [R, C, obstacles]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 400);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, steps.length]);

  const curr = steps[stepIdx] || steps[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs my-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-slate-700 uppercase">
            3x4 Grid Unique Paths (Click Cells to Toggle Obstacles)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
            disabled={stepIdx === 0 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            ← Prev
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1 text-xs font-mono font-bold bg-blue-700 text-white rounded-lg hover:bg-blue-800"
          >
            {isPlaying ? "⏸ Pause" : stepIdx >= steps.length - 1 ? "↺ Replay" : "▶ Play"}
          </button>
          <button
            onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
            disabled={stepIdx >= steps.length - 1 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            Next →
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="px-2.5 py-1 text-xs font-mono font-semibold text-slate-500 hover:text-slate-800"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Grid Canvas */}
      <div className="my-6 grid grid-cols-4 gap-3 max-w-lg mx-auto">
        {Array.from({ length: R }).map((_, r) =>
          Array.from({ length: C }).map((_, c) => {
            const isObs = obstacles.has(`${r},${c}`);
            const isActive = curr.r === r && curr.c === c;
            const isStart = r === 0 && c === 0;
            const isEnd = r === R - 1 && c === C - 1;
            const val = curr.dp[r][c];

            return (
              <div
                key={`${r}-${c}`}
                onClick={() => toggleObstacle(r, c)}
                className={`aspect-square flex flex-col items-center justify-center p-2 rounded-xl border-2 transition-all cursor-pointer select-none ${
                  isObs
                    ? "bg-slate-800 border-slate-900 text-slate-400"
                    : isActive
                    ? "bg-blue-600 border-blue-700 text-white shadow-md scale-105"
                    : isStart
                    ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                    : isEnd
                    ? "bg-purple-50 border-purple-400 text-purple-900"
                    : val > 0
                    ? "bg-slate-50 border-slate-300 text-slate-900"
                    : "bg-white border-slate-200 text-slate-400"
                }`}
              >
                <span className="text-[10px] font-mono opacity-60">
                  ({r},{c})
                </span>
                <span className="text-lg font-mono font-bold mt-0.5">
                  {isObs ? "⛔" : val}
                </span>
                <span className="text-[9px] font-mono uppercase tracking-wider font-semibold">
                  {isStart ? "Start" : isEnd ? "Goal" : isObs ? "Wall" : ""}
                </span>
              </div>
            );
          })
        )}
      </div>

      <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs text-slate-800 leading-relaxed">
        <span className="font-bold text-blue-700 mr-2">STATE:</span>
        {curr.msg}
      </div>
    </div>
  );
}

/* =========================================================================
   4. COIN CHANGE INTERACTIVE VISUALIZER
   ========================================================================= */
function CoinChangeVisualizer() {
  const coins = [1, 2, 5];
  const amount = 8;
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  const steps = useMemo(() => {
    const s = [];
    const INF = 999;
    const dp = Array(amount + 1).fill(INF);
    dp[0] = 0;
    s.push({
      dp: [...dp],
      a: 0,
      coin: null,
      msg: `Base case: dp[0] = 0 (0 coins needed to make amount 0). All other amounts initialized to INF.`,
    });

    for (let a = 1; a <= amount; a++) {
      for (const c of coins) {
        if (c <= a) {
          const prev = dp[a - c];
          const candidate = prev !== INF ? prev + 1 : INF;
          const old = dp[a];
          dp[a] = Math.min(dp[a], candidate);
          s.push({
            dp: [...dp],
            a,
            coin: c,
            candidate,
            depIdx: a - c,
            msg: `Amount ${a}, Coin ${c}: Check dp[${a} - ${c}] = dp[${a - c}] (${
              prev === INF ? "INF" : prev
            }). Candidate = ${
              candidate === INF ? "INF" : candidate
            }. dp[${a}] updated from ${old === INF ? "INF" : old} to ${
              dp[a] === INF ? "INF" : dp[a]
            }.`,
          });
        }
      }
    }

    s.push({
      dp: [...dp],
      a: amount,
      coin: null,
      msg: `Calculation complete! Minimum coins required to make amount ${amount} is dp[${amount}] = ${dp[amount]}.`,
    });

    return s;
  }, [coins, amount]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 350);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, steps.length]);

  const curr = steps[stepIdx] || steps[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs my-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-slate-700 uppercase">
            Coin Change (Min Coins) — Coins: [1, 2, 5], Target: {amount}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
            disabled={stepIdx === 0 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            ← Prev
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1 text-xs font-mono font-bold bg-blue-700 text-white rounded-lg hover:bg-blue-800"
          >
            {isPlaying ? "⏸ Pause" : stepIdx >= steps.length - 1 ? "↺ Replay" : "▶ Play"}
          </button>
          <button
            onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
            disabled={stepIdx >= steps.length - 1 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            Next →
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="px-2.5 py-1 text-xs font-mono font-semibold text-slate-500 hover:text-slate-800"
          >
            Reset
          </button>
        </div>
      </div>

      {/* 1D DP Array Display */}
      <div className="my-5 grid grid-cols-3 sm:grid-cols-9 gap-2">
        {curr.dp.map((val, idx) => {
          const isActive = curr.a === idx;
          const isDep = curr.depIdx === idx;
          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center transition-all ${
                isActive
                  ? "bg-blue-600 text-white border-blue-700 ring-2 ring-blue-500 scale-105"
                  : isDep
                  ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                  : val !== 999
                  ? "bg-slate-50 border-slate-300 text-slate-900"
                  : "bg-white border-dashed border-slate-200 text-slate-400"
              }`}
            >
              <span className="text-[10px] font-mono opacity-60">amt = {idx}</span>
              <span className="text-base font-mono font-bold my-0.5">
                {val === 999 ? "∞" : val}
              </span>
              <span className="text-[9px] font-mono uppercase font-semibold">
                {isActive ? "Testing" : isDep ? "Dep -c" : ""}
              </span>
            </div>
          );
        })}
      </div>

      <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs text-slate-800 leading-relaxed">
        <span className="font-bold text-blue-700 mr-2">STEP:</span>
        {curr.msg}
      </div>
    </div>
  );
}

/* =========================================================================
   5. LCS (LONGEST COMMON SUBSEQUENCE) VISUALIZER
   ========================================================================= */
function LCSVisualizer() {
  const [s1, setS1] = useState("STONE");
  const [s2, setS2] = useState("LONGEST");
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  const m = s1.length;
  const n = s2.length;

  const steps = useMemo(() => {
    const s = [];
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

    s.push({
      dp: dp.map((r) => [...r]),
      i: 0,
      j: 0,
      msg: `Initialized LCS DP matrix of size (${m + 1}) x (${n + 1}) with 0s.`,
    });

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const char1 = s1[i - 1];
        const char2 = s2[j - 1];
        if (char1 === char2) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
          s.push({
            dp: dp.map((r) => [...r]),
            i,
            j,
            match: true,
            msg: `MATCH '${char1}' == '${char2}': Diagonal transition dp[${i - 1}][${
              j - 1
            }] + 1 = ${dp[i][j]}.`,
          });
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
          s.push({
            dp: dp.map((r) => [...r]),
            i,
            j,
            match: false,
            msg: `MISMATCH '${char1}' != '${char2}': Max(Top: ${dp[i - 1][j]}, Left: ${
              dp[i][j - 1]
            }) = ${dp[i][j]}.`,
          });
        }
      }
    }

    // Backtrack LCS String
    let res = "";
    let i = m,
      j = n;
    while (i > 0 && j > 0) {
      if (s1[i - 1] === s2[j - 1]) {
        res = s1[i - 1] + res;
        i--;
        j--;
      } else if (dp[i - 1][j] > dp[i][j - 1]) {
        i--;
      } else {
        j--;
      }
    }

    s.push({
      dp: dp.map((r) => [...r]),
      i: m,
      j: n,
      lcs: res,
      msg: `LCS completed! Length = ${dp[m][n]}. Reconstructed subsequence = "${res}".`,
    });

    return s;
  }, [s1, s2, m, n]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 250);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, steps.length]);

  const curr = steps[stepIdx] || steps[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs my-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <input
            value={s1}
            onChange={(e) => {
              setS1(e.target.value.toUpperCase().slice(0, 6));
              setStepIdx(0);
            }}
            placeholder="String A"
            className="w-24 text-xs font-mono font-bold bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-slate-900"
          />
          <span className="font-mono text-slate-400">vs</span>
          <input
            value={s2}
            onChange={(e) => {
              setS2(e.target.value.toUpperCase().slice(0, 7));
              setStepIdx(0);
            }}
            placeholder="String B"
            className="w-28 text-xs font-mono font-bold bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-slate-900"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
            disabled={stepIdx === 0 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            ← Prev
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1 text-xs font-mono font-bold bg-blue-700 text-white rounded-lg hover:bg-blue-800"
          >
            {isPlaying ? "⏸ Pause" : stepIdx >= steps.length - 1 ? "↺ Replay" : "▶ Play"}
          </button>
          <button
            onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
            disabled={stepIdx >= steps.length - 1 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            Next →
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="px-2.5 py-1 text-xs font-mono font-semibold text-slate-500 hover:text-slate-800"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="overflow-x-auto my-4">
        <table className="w-full text-center text-xs font-mono border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200">
              <th className="py-2 px-2 text-slate-400">∅</th>
              <th className="py-2 px-2 text-slate-400">""</th>
              {s2.split("").map((c, j) => (
                <th key={j} className="py-2 px-2.5 font-bold text-blue-700">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {curr.dp.map((row, rIdx) => (
              <tr key={rIdx}>
                <td className="py-2 px-2 font-bold text-blue-700 bg-slate-50">
                  {rIdx === 0 ? '""' : s1[rIdx - 1]}
                </td>
                {row.map((val, cIdx) => {
                  const isActive = curr.i === rIdx && curr.j === cIdx;
                  return (
                    <td
                      key={cIdx}
                      className={`py-2 px-2.5 transition-colors ${
                        isActive
                          ? curr.match
                            ? "bg-emerald-600 text-white font-bold ring-2 ring-emerald-500"
                            : "bg-blue-600 text-white font-bold ring-2 ring-blue-500"
                          : val > 0
                          ? "text-slate-900 font-semibold"
                          : "text-slate-400"
                      }`}
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs text-slate-800 leading-relaxed">
        <span className="font-bold text-blue-700 mr-2">EVALUATION:</span>
        {curr.msg}
      </div>
    </div>
  );
}

/* =========================================================================
   6. LIS (LONGEST INCREASING SUBSEQUENCE) VISUALIZER
   ========================================================================= */
function LISVisualizer() {
  const arr = useMemo(() => [10, 9, 2, 5, 3, 7, 101, 18], []);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  const steps = useMemo(() => {
    const s = [];
    const n = arr.length;
    const dp = Array(n).fill(1);

    s.push({
      dp: [...dp],
      i: 0,
      j: -1,
      msg: `Initialize dp[0..${n - 1}] = 1 (every individual element forms an IS of length 1).`,
    });

    for (let i = 1; i < n; i++) {
      for (let j = 0; j < i; j++) {
        if (arr[j] < arr[i]) {
          const cand = dp[j] + 1;
          const old = dp[i];
          dp[i] = Math.max(dp[i], cand);
          s.push({
            dp: [...dp],
            i,
            j,
            valid: true,
            msg: `Index i=${i} (val=${arr[i]}) > j=${j} (val=${arr[j]}). dp[${i}] = max(${old}, dp[${j}] + 1) = ${dp[i]}.`,
          });
        } else {
          s.push({
            dp: [...dp],
            i,
            j,
            valid: false,
            msg: `Index i=${i} (val=${arr[i]}) <= j=${j} (val=${arr[j]}). Cannot extend subsequence from j.`,
          });
        }
      }
    }

    const maxLen = Math.max(...dp);
    s.push({
      dp: [...dp],
      i: n - 1,
      j: -1,
      done: true,
      maxLen,
      msg: `LIS computation finished! Maximum value in dp[] is ${maxLen}.`,
    });

    return s;
  }, [arr]);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 350);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, steps.length]);

  const curr = steps[stepIdx] || steps[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs my-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-slate-700 uppercase">
            Array: [{arr.join(", ")}]
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
            disabled={stepIdx === 0 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            ← Prev
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3.5 py-1 text-xs font-mono font-bold bg-blue-700 text-white rounded-lg hover:bg-blue-800"
          >
            {isPlaying ? "⏸ Pause" : stepIdx >= steps.length - 1 ? "↺ Replay" : "▶ Play"}
          </button>
          <button
            onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
            disabled={stepIdx >= steps.length - 1 || isPlaying}
            className="px-2.5 py-1 text-xs font-mono font-bold border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            Next →
          </button>
          <button
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="px-2.5 py-1 text-xs font-mono font-semibold text-slate-500 hover:text-slate-800"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="my-5 grid grid-cols-4 sm:grid-cols-8 gap-2.5">
        {arr.map((val, idx) => {
          const isI = curr.i === idx;
          const isJ = curr.j === idx;
          return (
            <div
              key={idx}
              className={`p-3 rounded-xl border flex flex-col items-center justify-center transition-all ${
                isI
                  ? "bg-blue-600 text-white border-blue-700 ring-2 ring-blue-500 scale-105"
                  : isJ
                  ? curr.valid
                    ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                    : "bg-rose-50 border-rose-300 text-rose-900"
                  : "bg-slate-50 border-slate-200 text-slate-800"
              }`}
            >
              <span className="text-[10px] font-mono opacity-60">arr[{idx}]</span>
              <span className="text-base font-mono font-bold my-0.5">{val}</span>
              <span
                className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded mt-1 ${
                  isI ? "bg-white text-blue-900" : "bg-slate-200 text-slate-800"
                }`}
              >
                dp={curr.dp[idx]}
              </span>
            </div>
          );
        })}
      </div>

      <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs text-slate-800 leading-relaxed">
        <span className="font-bold text-blue-700 mr-2">RECURRENCE:</span>
        {curr.msg}
      </div>
    </div>
  );
}

/* =========================================================================
   C++ CODE STRINGS
   ========================================================================= */
const FIB_CPP = `#include <iostream>
#include <vector>
using namespace std;

// 1. Top-Down Memoization: O(n) time, O(n) space
long long memoFib(int n, vector<long long>& memo) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n]; // cache hit
    return memo[n] = memoFib(n - 1, memo) + memoFib(n - 2, memo);
}

// 2. Bottom-Up Tabulation: O(n) time, O(n) space
long long tabFib(int n) {
    if (n <= 1) return n;
    vector<long long> dp(n + 1);
    dp[0] = 0; dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}

// 3. Space-Optimized: O(n) time, O(1) space
long long optFib(int n) {
    if (n <= 1) return n;
    long long prev2 = 0, prev1 = 1;
    for (int i = 2; i <= n; i++) {
        long long curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`;

const KNAPSACK_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// 0/1 Knapsack: 2D Tabulation - O(nW) Time, O(nW) Space
int knapsack2D(int W, const vector<int>& wt, const vector<int>& val, int n) {
    vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));

    for (int i = 1; i <= n; i++) {
        for (int w = 0; w <= W; w++) {
            // Option 1: Skip item i
            dp[i][w] = dp[i - 1][w];
            // Option 2: Take item i (if weight allows)
            if (wt[i - 1] <= w) {
                dp[i][w] = max(dp[i][w], dp[i - 1][w - wt[i - 1]] + val[i - 1]);
            }
        }
    }
    return dp[n][W];
}

// 0/1 Knapsack: 1D Space-Optimized - O(nW) Time, O(W) Space
// NOTE: Inner capacity loop runs RIGHT TO LEFT to prevent reusing the same item!
int knapsack1D(int W, const vector<int>& wt, const vector<int>& val, int n) {
    vector<int> dp(W + 1, 0);

    for (int i = 0; i < n; i++) {
        for (int w = W; w >= wt[i]; w--) { // Reverse order is mandatory for 0/1
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
        }
    }
    return dp[W];
}`;

const LCS_CPP = `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

// Longest Common Subsequence (LCS) with Backtracking Path Reconstruction
string getLCS(const string& text1, const string& text2) {
    int m = text1.size(), n = text2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (text1[i - 1] == text2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1; // Diagonal match
            } else {
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }

    // Reconstruct solution string
    string lcs = "";
    int i = m, j = n;
    while (i > 0 && j > 0) {
        if (text1[i - 1] == text2[j - 1]) {
            lcs += text1[i - 1];
            i--; j--;
        } else if (dp[i - 1][j] > dp[i][j - 1]) {
            i--;
        } else {
            j--;
        }
    }
    reverse(lcs.begin(), lcs.end());
    return lcs;
}`;

const EDIT_DISTANCE_CPP = `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

// Levenshtein Edit Distance: O(mn) Time, O(mn) Space
int minDistance(string word1, string word2) {
    int m = word1.size(), n = word2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));

    // Base cases: deleting all characters or inserting all characters
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1[i - 1] == word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1]; // No edit cost
            } else {
                dp[i][j] = 1 + min({
                    dp[i - 1][j],    // Delete
                    dp[i][j - 1],    // Insert
                    dp[i - 1][j - 1]  // Replace
                });
            }
        }
    }
    return dp[m][n];
}`;

/* =========================================================================
   EXACTLY 25 COMPREHENSIVE QUIZ QUESTIONS
   ========================================================================= */
const QUIZ_QUESTIONS = [
  {
    question:
      "What are the two foundational conditions required for Dynamic Programming to be applicable?",
    options: [
      "Greedy Choice Property + Disjoint Subproblems",
      "Overlapping Subproblems + Optimal Substructure",
      "Linear Order + Continuous Relaxation",
      "Topological Sorting + Directed Acyclic Graph",
    ],
    answer: "Overlapping Subproblems + Optimal Substructure",
    explanation:
      "DP is defined by: 1) Overlapping Subproblems (the same subproblems are solved repeatedly) and 2) Optimal Substructure (an optimal solution can be constructed from optimal solutions to subproblems).",
  },
  {
    question: "How does Dynamic Programming fundamentally differ from Divide and Conquer?",
    options: [
      "Divide and Conquer stores results in a memo table; DP does not.",
      "Divide and Conquer subproblems are independent/disjoint; DP subproblems overlap repeatedly.",
      "DP only works on sorted arrays; Divide and Conquer works on any data structure.",
      "Divide and Conquer is strictly iterative; DP is strictly recursive.",
    ],
    answer:
      "Divide and Conquer subproblems are independent/disjoint; DP subproblems overlap repeatedly.",
    explanation:
      "Merge Sort (Divide and Conquer) splits arrays into disjoint halves that never share work. In contrast, Fibonacci or Knapsack subproblems recur dozens or millions of times across branches.",
  },
  {
    question: "What is the core distinction between Memoization and Tabulation?",
    options: [
      "Memoization is bottom-up iterative; Tabulation is top-down recursive.",
      "Memoization is top-down recursive with caching; Tabulation is bottom-up iterative table filling.",
      "Memoization always requires O(1) space; Tabulation always requires O(n²) space.",
      "Tabulation cannot solve optimization problems; Memoization can.",
    ],
    answer:
      "Memoization is top-down recursive with caching; Tabulation is bottom-up iterative table filling.",
    explanation:
      "Memoization starts from the target state F(n) and recurses down, caching needed states. Tabulation starts from base cases (0, 1) and iteratively loops upward.",
  },
  {
    question: "What does the term 'DP State' represent?",
    options: [
      "The total execution time of the algorithm.",
      "The minimal set of parameters needed to uniquely describe a subproblem.",
      "The physical memory address of the DP table.",
      "The base case initialization flag.",
    ],
    answer: "The minimal set of parameters needed to uniquely describe a subproblem.",
    explanation:
      "A DP state encapsulates only the essential variables needed to solve the remaining problem (e.g., dp[index][remaining_capacity] for Knapsack).",
  },
  {
    question: "Why does the naive recursive Fibonacci solution have O(2ⁿ) time complexity?",
    options: [
      "Because the recursion stack overflows after 2 calls.",
      "Because subproblems branch exponentially without sharing or caching repeated results.",
      "Because Fibonacci numbers grow faster than 2ⁿ.",
      "Because each step requires binary search.",
    ],
    answer:
      "Because subproblems branch exponentially without sharing or caching repeated results.",
    explanation:
      "Without memoization, the recursion tree doubles at almost every level, computing identical states like F(2) thousands of times.",
  },
  {
    question:
      "In the 0/1 Knapsack problem, what does the state dp[i][w] conventionally denote?",
    options: [
      "The exact weight of item i with value w.",
      "The maximum profit achievable considering the first i items with remaining capacity w.",
      "The minimum capacity required to achieve profit w using i items.",
      "The total number of subsets that sum to capacity w.",
    ],
    answer:
      "The maximum profit achievable considering the first i items with remaining capacity w.",
    explanation:
      "dp[i][w] stores the optimal value achievable using a subset of items 0..i-1 fitting inside capacity w.",
  },
  {
    question:
      "When optimizing 0/1 Knapsack to a 1D array dp[w], why MUST the capacity loop iterate in REVERSE (W down to wt[i])?",
    options: [
      "Because reverse loops are faster on modern CPU architectures.",
      "To prevent using the current item multiple times in the same round.",
      "To avoid integer overflow.",
      "Because C++ arrays cannot be indexed forward in DP.",
    ],
    answer:
      "To prevent using the current item multiple times in the same round.",
    explanation:
      "Traversing right-to-left ensures that dp[w - wt[i]] comes from the previous item's iteration (i - 1), preserving the 0/1 constraint. Forward iteration would create Unbounded Knapsack.",
  },
  {
    question: "How does Unbounded Knapsack differ from 0/1 Knapsack in its transition?",
    options: [
      "Items cannot be taken at all in Unbounded Knapsack.",
      "When taking item i, transition depends on dp[i][w - wt[i]] rather than dp[i - 1][w - wt[i]].",
      "Unbounded Knapsack cannot be solved with dynamic programming.",
      "Unbounded Knapsack only works for powers of 2.",
    ],
    answer:
      "When taking item i, transition depends on dp[i][w - wt[i]] rather than dp[i - 1][w - wt[i]].",
    explanation:
      "Because an item can be reused unlimited times, after choosing item i we remain on item index i with reduced capacity w - wt[i].",
  },
  {
    question:
      "In the Longest Common Subsequence (LCS) problem, what is the transition if text1[i-1] == text2[j-1]?",
    options: [
      "dp[i][j] = dp[i-1][j] + 1",
      "dp[i][j] = dp[i][j-1] + 1",
      "dp[i][j] = dp[i-1][j-1] + 1",
      "dp[i][j] = max(dp[i-1][j], dp[i][j-1])",
    ],
    answer: "dp[i][j] = dp[i-1][j-1] + 1",
    explanation:
      "When characters match, they can be matched together, extending the optimal LCS of prefixes text1[0..i-2] and text2[0..j-2] by 1.",
  },
  {
    question:
      "What is the time complexity of finding the Longest Common Subsequence of strings of length m and n?",
    options: ["O(m + n)", "O(m log n)", "O(m · n)", "O(2^(m+n))"],
    answer: "O(m · n)",
    explanation:
      "The 2D table has (m+1) x (n+1) cells, and each cell is computed in O(1) time using adjacent neighbors.",
  },
  {
    question: "In the standard O(n²) LIS algorithm, what does dp[i] represent?",
    options: [
      "The length of the overall LIS in array[0..i].",
      "The length of the longest increasing subsequence ending strictly at index i.",
      "The number of elements smaller than array[i].",
      "The index of the predecessor of array[i].",
    ],
    answer:
      "The length of the longest increasing subsequence ending strictly at index i.",
    explanation:
      "Defining dp[i] as ending strictly at element i allows the recurrence dp[i] = 1 + max(dp[j]) for all j < i with arr[j] < arr[i].",
  },
  {
    question: "How can LIS length be optimized from O(n²) to O(n log n)?",
    options: [
      "By using a segment tree or patience sorting with binary search (std::lower_bound).",
      "By sorting the input array first.",
      "By using memoized DFS with no cache.",
      "By converting the array into a min-heap.",
    ],
    answer:
      "By using a segment tree or patience sorting with binary search (std::lower_bound).",
    explanation:
      "Patience sorting maintains a 'tails' array of minimal tail elements for each subsequence length, updated via binary search in O(log n) per element.",
  },
  {
    question:
      "What are the three allowable operations and their costs in Levenshtein Edit Distance?",
    options: [
      "Shift, Rotate, Invert (each cost 1)",
      "Insert, Delete, Replace (each cost 1)",
      "Split, Merge, Truncate (each cost 2)",
      "Append, Prepend, Duplicate (each cost 0)",
    ],
    answer: "Insert, Delete, Replace (each cost 1)",
    explanation:
      "Edit distance computes the minimum operations (Insert, Delete, Replace) required to transform word1 into word2.",
  },
  {
    question: "In Coin Change 1 (Minimum Coins to make Amount), how should dp[0] and dp[a] (a > 0) be initialized?",
    options: [
      "dp[0] = INF, all other dp[a] = 0",
      "dp[0] = 0, all other dp[a] = INF (or amount + 1)",
      "All dp[a] = -1",
      "All dp[a] = 1",
    ],
    answer: "dp[0] = 0, all other dp[a] = INF (or amount + 1)",
    explanation:
      "0 coins are needed to produce amount 0. Since we are minimizing, unreachable amounts must start at infinity.",
  },
  {
    question:
      "In Coin Change 2 (Count Number of Combinations), what prevents counting permutations like [1,2] and [2,1] as separate ways?",
    options: [
      "Iterating through coins in the outer loop, and amounts in the inner loop.",
      "Iterating through amounts in the outer loop, and coins in the inner loop.",
      "Dividing the answer by 2 at the end.",
      "Sorting the coin array in descending order.",
    ],
    answer:
      "Iterating through coins in the outer loop, and amounts in the inner loop.",
    explanation:
      "Outer loop over coins ensures each coin denomination is processed in strict order, guaranteeing combinations rather than permutations.",
  },
  {
    question:
      "In a 2D Grid DP problem with obstacles (e.g., Unique Paths II), what is dp[r][c] if cell (r, c) contains a rock/wall?",
    options: ["dp[r][c] = dp[r-1][c] + dp[r][c-1]", "dp[r][c] = 0", "dp[r][c] = -1", "dp[r][c] = INF"],
    answer: "dp[r][c] = 0",
    explanation:
      "An obstacle cell can never be traversed, so the number of valid paths through or reaching that cell is zero.",
  },
  {
    question:
      "What is the standard iteration order in Interval DP (such as Matrix Chain Multiplication)?",
    options: [
      "Random index order",
      "By increasing interval length len = 2 to n, then sliding start index i",
      "From index n-1 down to 0 sequentially",
      "Depth-first search order without memoization",
    ],
    answer:
      "By increasing interval length len = 2 to n, then sliding start index i",
    explanation:
      "Interval DP requires solutions for all sub-intervals of length 1, then length 2, then length 3, ensuring dependencies are precomputed.",
  },
  {
    question:
      "In Matrix Chain Multiplication, what is the cost to multiply matrices with dimensions (p[i-1] x p[k]) and (p[k] x p[j])?",
    options: ["p[i-1] + p[k] + p[j]", "p[i-1] · p[k] · p[j]", "max(p[i-1], p[k], p[j])", "p[i-1] · p[j]"],
    answer: "p[i-1] · p[k] · p[j]",
    explanation:
      "Multiplying an (r x c) matrix by a (c x k) matrix requires exactly r · c · k scalar multiplications.",
  },
  {
    question: "When is a 2D DP table compressible to O(1) or O(W) auxiliary space?",
    options: [
      "Only when the matrix is symmetric.",
      "When the current state dp[i][j] depends solely on the previous row dp[i-1] (or previous constant number of rows).",
      "When the table contains only prime numbers.",
      "Whenever the recurrence uses subtraction.",
    ],
    answer:
      "When the current state dp[i][j] depends solely on the previous row dp[i-1] (or previous constant number of rows).",
    explanation:
      "If state computation only looks back 1 row, we can roll the buffer using 2 rows or a single 1D array with proper traversal direction.",
  },
  {
    question: "In Stock Trading DP with Cooldown, why is a State Machine model effective?",
    options: [
      "Because stock prices follow a linear function.",
      "Because on any given day, the agent can only be in one of distinct states: Hold, Sold (Cooldown), or Rest (Empty).",
      "Because it avoids using dynamic programming altogether.",
      "Because greedy trading is always mathematically optimal.",
    ],
    answer:
      "Because on any given day, the agent can only be in one of distinct states: Hold, Sold (Cooldown), or Rest (Empty).",
    explanation:
      "Modeling mutually exclusive conditions (holding stock, cooldown day, ready to buy) clarifies transitions between discrete states.",
  },
  {
    question: "What is Bitmask DP typically used for?",
    options: [
      "Compressing images.",
      "Representing subsets of visited elements as binary integers when N is small (N ≤ 20).",
      "Replacing floating point operations.",
      "Sorting arrays in O(N).",
    ],
    answer:
      "Representing subsets of visited elements as binary integers when N is small (N ≤ 20).",
    explanation:
      "When tracking visited vertices (e.g. TSP), an integer's bits represent whether each element is in the chosen subset (1 << N states).",
  },
  {
    question: "In Tree DP, how is computation typically structured?",
    options: [
      "Top-down from root to leaves without storing values.",
      "Post-order traversal (bottom-up): children subtrees are computed first, then aggregated at the parent.",
      "Breadth-first search with a FIFO queue.",
      "Sorting the tree nodes by key value.",
    ],
    answer:
      "Post-order traversal (bottom-up): children subtrees are computed first, then aggregated at the parent.",
    explanation:
      "A tree is inherently recursive; solving subproblems on child subtrees provides the optimal substructure needed at the parent node.",
  },
  {
    question: "What is a common pitfall when initializing DP arrays with infinity (INF)?",
    options: [
      "Using 0 instead of false.",
      "Using INT_MAX and then adding a positive cost to it, causing 32-bit signed integer overflow.",
      "Allocating dynamic memory in C++.",
      "Setting array size to n instead of n+1.",
    ],
    answer:
      "Using INT_MAX and then adding a positive cost to it, causing 32-bit signed integer overflow.",
    explanation:
      "If dp[prev] is INT_MAX, then dp[prev] + cost wraps around to a large negative number, producing erroneous minimums.",
  },
  {
    question: "Which of the following problems CANNOT be solved using Dynamic Programming?",
    options: [
      "Longest Path in a General Graph with Arbitrary Cycles",
      "0/1 Knapsack",
      "Edit Distance",
      "Longest Increasing Subsequence",
    ],
    answer: "Longest Path in a General Graph with Arbitrary Cycles",
    explanation:
      "Longest path in a graph with arbitrary cycles is NP-hard and lacks optimal substructure because subpaths cannot reuse visited vertices.",
  },
  {
    question:
      "What is the first step in the 9-Step DP Problem-Solving Framework?",
    options: [
      "Write the final C++ code.",
      "Define the DP state in precise English (what dp[...] represents).",
      "Allocate memory for the DP table.",
      "Calculate time complexity using Master Theorem.",
    ],
    answer: "Define the DP state in precise English (what dp[...] represents).",
    explanation:
      "Before writing recurrence relations or loops, one must explicitly define what information describes a subproblem and what dp[state] stores.",
  },
];

/* =========================================================================
   TOP 18 INTERVIEW QUESTIONS (TWO INDEPENDENT DESKTOP COLUMNS)
   ========================================================================= */
const INTERVIEW_QUESTIONS = [
  {
    num: 1,
    title: "What is Dynamic Programming, and what core problem does it solve?",
    answer:
      "Dynamic Programming is an algorithmic optimization paradigm that solves complex problems by breaking them down into overlapping subproblems, solving each subproblem exactly once, and storing its solution in a table or cache. It transforms exponential-time brute-force recursion (e.g., O(2ⁿ)) into polynomial time (e.g., O(n), O(n²)) by eliminating duplicate computation.",
  },
  {
    num: 2,
    title: "How do you distinguish between Overlapping Subproblems and Optimal Substructure?",
    answer:
      "Optimal Substructure means an optimal solution to the overall problem contains within it optimal solutions to subproblems (e.g., shortest path from A to C via B requires shortest path A to B). Overlapping Subproblems means the recursive execution repeatedly encounters the exact same subproblem calls (e.g., Fibonacci F(3) called by both F(4) and F(5)). Both are strictly mandatory for DP.",
  },
  {
    num: 3,
    title: "Explain Memoization (Top-Down) vs. Tabulation (Bottom-Up) with trade-offs.",
    answer:
      "Memoization is top-down recursion augmented with a cache. It only computes states reachable from the original query, making it intuitive to derive from recursive logic, but incurs call-stack overhead and recursion limit risks. Tabulation is bottom-up iterative table filling. It computes all states in topological dependency order, eliminates call-stack overhead, and readily enables 1D space optimizations.",
  },
  {
    num: 4,
    title: "How do you systematically determine what belongs in a DP state?",
    answer:
      "A DP state must contain the minimal set of variables necessary to make future decisions independent of past choices (the Markovian property). Ask: 'What information do I need at step i to evaluate all allowable transitions?' For example, in 0/1 Knapsack, you need the current item index and remaining capacity; past item choices do not matter.",
  },
  {
    num: 5,
    title: "How do you derive a DP transition relation from problem choices?",
    answer:
      "Identify the choices available at the current state. For example: In 0/1 Knapsack, you can either take or skip the item. In Edit Distance, you can insert, delete, or replace. Formulate the value of the current state as an aggregation (min, max, or sum) of the results of making each choice and transitioning to the resulting smaller subproblems.",
  },
  {
    num: 6,
    title: "Why are base cases essential, and what happens if one is missing or incorrect?",
    answer:
      "Base cases represent the trivial, non-decomposable foundations of the subproblem lattice (e.g., dp[0] = 0, dp[0][w] = 0, empty string distances). Missing or incorrect base cases propagate invalid values throughout the entire table, leading to off-by-one errors, infinite loops, or corrupt minimums.",
  },
  {
    num: 7,
    title: "When can a 2D DP table be optimized to a 1D array?",
    answer:
      "A 2D table dp[i][j] can be compressed to 1D if state (i, j) depends only on values from the immediate previous row (i - 1) or current row (i). If state (i, j) only needs dp[i-1][j] and dp[i-1][j - wt], a single row of size W suffices, provided we iterate in a direction that does not overwrite values before they are consumed.",
  },
  {
    num: 8,
    title: "Why iterate backwards in 1D 0/1 Knapsack, but forward in Unbounded Knapsack?",
    answer:
      "In 0/1 Knapsack, each item can be selected at most once. Iterating capacity w backwards (W down to wt[i]) guarantees that dp[w - wt[i]] contains the value from item i-1 (not yet updated this round). In Unbounded Knapsack, items can be reused, so forward iteration (wt[i] up to W) intentionally allows an item to be accumulated multiple times.",
  },
  {
    num: 9,
    title: "What is the key difference between Subsequence and Substring in DP?",
    answer:
      "A substring consists of strictly contiguous characters of a string. A subsequence is derived by deleting zero or more characters without changing the relative order of the remaining characters (non-contiguous). LCS handles subsequences using diagonal transitions on match and max(left, top) on mismatch.",
  },
  {
    num: 10,
    title: "How does the O(n log n) LIS algorithm work, and why is it not standard DP?",
    answer:
      "The O(n log n) approach maintains an array 'tails' where tails[len - 1] is the smallest ending value of all increasing subsequences of length len found so far. For each element x, std::lower_bound finds the first element ≥ x. If found, it replaces it (enabling shorter tails); if not, x extends the longest sequence. It uses patience sorting rather than full table recurrence.",
  },
  {
    num: 11,
    title: "Explain the Edit Distance (Levenshtein Distance) recurrence relation.",
    answer:
      "Let dp[i][j] be min edits to convert word1[0..i-1] to word2[0..j-1]. If word1[i-1] == word2[j-1], dp[i][j] = dp[i-1][j-1]. Otherwise, dp[i][j] = 1 + min(dp[i-1][j] [delete], dp[i][j-1] [insert], dp[i-1][j-1] [replace]). Base cases: dp[i][0] = i, dp[0][j] = j.",
  },
  {
    num: 12,
    title: "How does Interval DP differ from Linear DP in terms of evaluation order?",
    answer:
      "In Linear DP, loops usually run index i from 0 to n. In Interval DP (like Matrix Chain Multiplication or Burst Balloons), subproblems correspond to continuous subarrays [i, j]. The outer loop MUST iterate over the interval length len (from 2 up to n), and the inner loop tests all possible partition points k (i ≤ k < j), ensuring smaller intervals are fully computed first.",
  },
  {
    num: 13,
    title: "How do you model State-Machine DP for stock trading with cooldown?",
    answer:
      "Define 3 mutually exclusive states for each day i: 1) hold[i] = max(hold[i-1], rest[i-1] - price[i]), 2) sold[i] = hold[i-1] + price[i], 3) rest[i] = max(rest[i-1], sold[i-1]). The cooldown constraint is enforced because entering 'hold' requires coming from 'rest' (not from 'sold' of yesterday).",
  },
  {
    num: 14,
    title: "What is Bitmask DP, and what constraints indicate its usage?",
    answer:
      "Bitmask DP represents a subset of items or visited vertices as an integer whose binary bits are 0 or 1. Typical state: dp[mask][u], meaning 'visited subset of vertices encoded by mask, ending at vertex u'. It is indicated when problem constraints feature N ≤ 20 (since 2²⁰ ≈ 10⁶ states) and asks for optimal subset traversals like TSP.",
  },
  {
    num: 15,
    title: "What is Tree DP, and how does information propagate?",
    answer:
      "Tree DP computes subproblem answers on tree structures using post-order depth-first search. Because a tree has no cycles and every node defines a unique subtree, a node aggregates values returned by its child subtrees to compute its own state (e.g., Tree Diameter, Binary Tree Maximum Path Sum).",
  },
  {
    num: 16,
    title: "How do you reconstruct the actual solution path from a completed DP table?",
    answer:
      "Start at the final answer cell (e.g., dp[n][W] or dp[m][n]) and trace backward. Check which choice generated the current cell's value: if dp[i][w] == dp[i-1][w], the item was skipped; if dp[i][w] == dp[i-1][w - wt[i-1]] + val[i-1], the item was taken. Repeat until reaching the base case.",
  },
  {
    num: 17,
    title: "How do you avoid 32-bit signed integer overflow with INF in DP?",
    answer:
      "Never use INT_MAX directly if the transition adds a positive cost (e.g., dp[u] + w). Adding to INT_MAX overflows into negative values, causing min() to select the invalid negative number. Instead, define INF as 1e9, 0x3f3f3f3f, or 1e18 for 64-bit integers, which safely accommodate additions.",
  },
  {
    num: 18,
    title: "What is the recommended 9-step framework to solve any DP interview problem?",
    answer:
      "1) State definition in words, 2) State dimensions, 3) Identify choices at each state, 4) Derive mathematical transition, 5) Establish base cases, 6) Determine computation order (topological order), 7) Identify location of final answer, 8) Analyze Time and Space complexity, 9) Apply rolling-array space optimization if possible.",
  },
];

/* =========================================================================
   LEETCODE PROBLEMS DATA
   ========================================================================= */
const LEETCODE_DATA = [
  { num: 70, title: "Climbing Stairs", diff: "Easy", tag: "1D DP", slug: "climbing-stairs" },
  { num: 198, title: "House Robber", diff: "Medium", tag: "1D DP", slug: "house-robber" },
  { num: 62, title: "Unique Paths", diff: "Medium", tag: "Grid DP", slug: "unique-paths" },
  { num: 64, title: "Minimum Path Sum", diff: "Medium", tag: "Grid DP", slug: "minimum-path-sum" },
  {
    num: 416,
    title: "Partition Equal Subset Sum",
    diff: "Medium",
    tag: "0/1 Knapsack",
    slug: "partition-equal-subset-sum",
  },
  { num: 322, title: "Coin Change", diff: "Medium", tag: "Unbounded Knapsack", slug: "coin-change" },
  { num: 518, title: "Coin Change II", diff: "Medium", tag: "Combinations DP", slug: "coin-change-ii" },
  {
    num: 300,
    title: "Longest Increasing Subsequence",
    diff: "Medium",
    tag: "LIS",
    slug: "longest-increasing-subsequence",
  },
  {
    num: 1143,
    title: "Longest Common Subsequence",
    diff: "Medium",
    tag: "String DP",
    slug: "longest-common-subsequence",
  },
  { num: 72, title: "Edit Distance", diff: "Medium", tag: "String DP", slug: "edit-distance" },
  {
    num: 516,
    title: "Longest Palindromic Subsequence",
    diff: "Medium",
    tag: "Interval DP",
    slug: "longest-palindromic-subsequence",
  },
  { num: 312, title: "Burst Balloons", diff: "Hard", tag: "Interval DP", slug: "burst-balloons" },
  {
    num: 309,
    title: "Best Time to Buy and Sell Stock with Cooldown",
    diff: "Medium",
    tag: "State Machine",
    slug: "best-time-to-buy-and-sell-stock-with-cooldown",
  },
  { num: 139, title: "Word Break", diff: "Medium", tag: "1D DP", slug: "word-break" },
  { num: 337, title: "House Robber III", diff: "Medium", tag: "Tree DP", slug: "house-robber-iii" },
  {
    num: 847,
    title: "Shortest Path Visiting All Nodes",
    diff: "Hard",
    tag: "Bitmask DP",
    slug: "shortest-path-visiting-all-nodes",
  },
];

/* =========================================================================
   QUICK REVISION NOTES DATA
   ========================================================================= */
const REVISION_DATA = [
  "DP Core Requirements: Must possess both Overlapping Subproblems and Optimal Substructure.",
  "State Definition: Represents the minimal information required to make remaining choices independent of history.",
  "Memoization: Top-down recursion + cache. Solves only reachable subproblems; uses call stack.",
  "Tabulation: Bottom-up iterative table filling. Avoids recursion stack and enables easy space optimization.",
  "0/1 Knapsack Rule: When using a 1D array, iterate capacity W in REVERSE to prevent reusing the same item.",
  "Unbounded Knapsack Rule: Iterate capacity W FORWARD to allow multiple selections of the same item.",
  "LCS Recurrence: If chars match → dp[i-1][j-1] + 1; If mismatch → max(dp[i-1][j], dp[i][j-1]).",
  "LIS Complexity: Standard DP is O(n²); patience sorting + binary search achieves O(n log n).",
  "Edit Distance: Min of Insert (left+1), Delete (top+1), and Replace (diag+1 if mismatch).",
  "Interval DP: Outer loop MUST iterate over interval length (len = 2..n) so smaller ranges are solved first.",
  "State Machine DP: Explicitly model mutually exclusive states (Hold, Sold, Rest) to simplify stock transitions.",
  "Safe INF Constant: Use 1e9 or 0x3f3f3f3f rather than INT_MAX to avoid 32-bit signed overflow when adding edge costs.",
];

/* =========================================================================
   QUIZ COMPONENT
   ========================================================================= */
function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = QUIZ_QUESTIONS[current];

  const handleSelect = (opt) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === q.answer) setScore((prev) => prev + 1);
  };

  const handleNext = () => {
    if (current + 1 < QUIZ_QUESTIONS.length) {
      setCurrent((prev) => prev + 1);
      setSelected(null);
    } else {
      setDone(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    const color = pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-800" : "text-red-700";
    const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖";
    return (
      <div className="text-center py-8 sm:py-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="text-4xl sm:text-5xl mb-3">{emoji}</div>
        <SectionMarker>TEST COMPLETE</SectionMarker>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2 font-mono">
          Quiz Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 font-mono ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {QUIZ_QUESTIONS.length} correct answers
        </p>
        {pct < 80 && (
          <p className="text-slate-700 mb-6 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
            Review the sections above and retake the quiz — aim for 80%+ to master Dynamic Programming!
          </p>
        )}
        <button
          type="button"
          onClick={handleRestart}
          className="cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black font-mono active:scale-[0.98]"
        >
          <span>↻ RESTART QUIZ</span>
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs">
      <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${((current + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-700 text-xs whitespace-nowrap font-mono font-semibold">
          {current + 1} / {QUIZ_QUESTIONS.length}
        </span>
      </div>

      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-blue-700 font-bold tracking-wider uppercase font-mono">
          QUESTION {current + 1}
        </p>
        <span className="text-xs font-mono font-semibold text-slate-500">
          Score: {score} / {QUIZ_QUESTIONS.length}
        </span>
      </div>

      <h3 className="text-base sm:text-lg lg:text-xl text-slate-900 mb-5 leading-relaxed font-bold">
        {q.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        {q.options.map((opt, i) => {
          let style = "border-slate-200 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50/40";
          let badgeStyle = "border-slate-300 bg-slate-100 text-slate-700";

          if (selected !== null) {
            if (opt === q.answer) {
              style = "border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500 font-semibold";
              badgeStyle = "border-emerald-400 bg-emerald-100 text-emerald-900";
            } else if (opt === selected) {
              style = "border-red-400 bg-red-50 text-red-950 ring-1 ring-red-300 font-semibold";
              badgeStyle = "border-red-300 bg-red-100 text-red-900";
            } else {
              style = "border-slate-200 bg-slate-50 text-slate-500 opacity-60";
              badgeStyle = "border-slate-200 bg-transparent text-slate-400";
            }
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => handleSelect(opt)}
              disabled={selected !== null}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 text-xs sm:text-sm font-medium min-h-[50px] ${style} ${selected === null ? "cursor-pointer" : "cursor-default"}`}
            >
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono transition-colors ${badgeStyle}`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 mb-5 font-mono text-xs leading-relaxed">
          <p className="text-slate-800">
            <span className={`font-bold mr-2 ${selected === q.answer ? "text-emerald-700" : "text-red-700"}`}>
              {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
            </span>
            {q.explanation}
          </p>
        </div>
      )}

      {selected !== null && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
          >
            <span>{current + 1 < QUIZ_QUESTIONS.length ? "Next Question →" : "See Results"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   JUMP TO SECTION DATA
   ========================================================================= */
const JUMP_LINKS = [
  ["Overview", "#what-is-dp"],
  ["Why DP?", "#why-dp"],
  ["Fibonacci", "#fibonacci"],
  ["Visualizer", "#fib-visualizer"],
  ["Two Conditions", "#two-conditions"],
  ["Evolution", "#evolution"],
  ["DP State", "#state"],
  ["Recurrence", "#transition"],
  ["Base Cases", "#base-cases"],
  ["Memo vs Tab", "#memo-vs-tab"],
  ["Space Optimization", "#space-optimization"],
  ["9-Step Framework", "#framework"],
  ["1D DP", "#1d-dp"],
  ["Grid DP", "#grid-dp"],
  ["0/1 Knapsack", "#knapsack-section"],
  ["Coin Change", "#coin-change"],
  ["LCS", "#lcs-section"],
  ["LIS", "#lis-section"],
  ["Edit Distance", "#edit-distance"],
  ["Interval DP", "#interval-dp"],
  ["Stock DP", "#stock-dp"],
  ["Tree & Bitmask", "#tree-bitmask"],
  ["Complexity", "#complexity"],
  ["C++ Code", "#cpp-code"],
  ["Common Mistakes", "#common-mistakes"],
  ["Quiz", "#quiz"],
  ["Interview Questions", "#interview"],
  ["LeetCode Problems", "#leetcode"],
  ["Quick Revision", "#revision"],
];

/* =========================================================================
   MAIN COMPONENT: DYNAMIC PROGRAMMING MODULE
   ========================================================================= */
export default function DynamicProgramming() {
  const navigate = useNavigate();
  const [openQIds, setOpenQIds] = useState(new Set(["q-1"]));
  const [activeVisualizerTab, setActiveVisualizerTab] = useState("fib");

  const toggleQuestion = (id) => {
    setOpenQIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── TOP HERO SECTION ── */}
        <header className="mb-10 sm:mb-16">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-700 uppercase tracking-widest">
              <span>ALGORITHM PARADIGM</span>
              <span>•</span>
              <span>CORE OPTIMIZATION FOUNDATION</span>
            </div>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 19
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Dynamic Programming
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-4xl leading-relaxed font-sans">
            Dynamic Programming is the art of solving complex combinatorial and optimization
            problems by decomposing them into overlapping subproblems, computing each unique
            subproblem exactly once, and systematically reusing cached results. Master the
            transition from naive exponential recursion to polynomial-time mastery.
          </p>

          <div className="flex flex-wrap gap-2.5 mt-5">
            <Badge color="blue">Overlapping Subproblems</Badge>
            <Badge color="green">Optimal Substructure</Badge>
            <Badge color="purple">Memoization & Tabulation</Badge>
            <Badge color="yellow">Rolling Space Optimization</Badge>
          </div>

          {/* Quick Jump Navigation */}
          <nav className="w-full pt-4 border-t border-slate-200 mt-6">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2 font-bold">
              Jump Directly To Section:
            </span>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {JUMP_LINKS.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-md border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700 hover:bg-blue-50/30 transition-all duration-100"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        </header>

        {/* ── 01. WHAT IS DYNAMIC PROGRAMMING? ── */}
        <Section id="what-is-dp">
          <SectionTitle marker="01. CONCEPTUAL FOUNDATION">
            What is Dynamic Programming?
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              <strong>Dynamic Programming (DP)</strong> is a mathematical optimization and algorithmic
              technique designed to solve problems containing <em>overlapping subproblems</em> and{" "}
              <em>optimal substructure</em>. Instead of recalculating answers to identical questions
              repeatedly across recursive branches, DP guarantees that every distinct subproblem is
              evaluated once and stored in memory.
            </p>
            <p>
              At its core, any dynamic programming algorithm is built on four pillars:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
                <span className="text-xs font-mono font-bold text-blue-700 block mb-1">
                  1. STATE
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The minimal set of parameters that uniquely captures a subproblem without redundant history.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
                <span className="text-xs font-mono font-bold text-blue-700 block mb-1">
                  2. TRANSITION
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The recurrence relation describing how the current state is computed from previous states.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
                <span className="text-xs font-mono font-bold text-blue-700 block mb-1">
                  3. BASE CASES
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The trivial, non-decomposable subproblems that terminate the recursion and seed tables.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-white shadow-2xs">
                <span className="text-xs font-mono font-bold text-blue-700 block mb-1">
                  4. ORDER
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The topological sequence of evaluation ensuring dependencies are solved before needed.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 02. WHY DYNAMIC PROGRAMMING? ── */}
        <Section id="why-dp">
          <SectionTitle marker="02. MOTIVATION & PROBLEM">
            Why Dynamic Programming?
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              When a problem is formulated recursively, naive tree exploration frequently results in
              disastrous exponential time complexity. Consider the classical progression:
            </p>

            <div className="my-5 p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs sm:text-sm text-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
              <span className="font-bold text-rose-700">Recursive Formulation</span>
              <span>→</span>
              <span className="font-bold text-amber-700">Repeated Subproblems</span>
              <span>→</span>
              <span className="font-bold text-blue-700">Duplicate Computation</span>
              <span>→</span>
              <span className="font-bold text-emerald-700">Memoize / Cache Results</span>
              <span>→</span>
              <span className="font-bold text-purple-700">Polynomial Efficiency</span>
            </div>

            <p>
              By trading a modest amount of memory (space complexity) for computation time, DP
              collapses exponential recursion trees of size 2ⁿ into compact directed acyclic graphs
              (DAGs) of size O(n) or O(n²).
            </p>
          </div>
        </Section>

        {/* ── 03. FIBONACCI — FIRST DP EXAMPLE ── */}
        <Section id="fibonacci">
          <SectionTitle marker="03. INTUITIVE CASE STUDY">
            Fibonacci: The Canonical DP Example
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              The Fibonacci sequence provides the cleanest window into overlapping subproblems. The
              mathematical definition states:
            </p>

            <FormulaDisplay
              vars={[
                ["F(0)", "0 (Base case)"],
                ["F(1)", "1 (Base case)"],
                ["F(n)", "The n-th Fibonacci number for n ≥ 2"],
              ]}
              formula="F(n) = F(n - 1) + F(n - 2)"
              explanation="Each value is strictly the sum of the two preceding values. Evaluating this naively produces an exponential recursion tree."
            />

            <div className="my-6 p-5 rounded-xl border border-slate-200 bg-white">
              <h4 className="text-xs font-mono font-bold text-slate-700 uppercase mb-3">
                Recursion Tree for F(5) Showing Repeated Subtrees:
              </h4>
              <div className="font-mono text-xs sm:text-sm text-slate-800 leading-6 bg-slate-50 p-4 rounded-lg overflow-x-auto whitespace-pre">
{`                   F(5)
                 /      \\
             F(4)        F(3) [DUPLICATE]
            /    \\       /   \\
        F(3)     F(2)   F(2)  F(1)
        /  \\     /  \\   /  \\
     F(2)  F(1) F(1) F(0) F(1) F(0)
     /  \\
   F(1) F(0)

Notice: F(3) is computed 2 times. F(2) is computed 3 times. F(1) is evaluated 5 times!`}
              </div>
            </div>

            <p>
              Memoization eliminates this redundancy: the very first time F(3) is computed, its value is
              written into a hash table or array. Subsequent calls look up F(3) in O(1) time and return
              immediately.
            </p>
          </div>
        </Section>

        {/* ── 04. FIBONACCI INTERACTIVE VISUALIZER ── */}
        <Section id="fib-visualizer">
          <SectionTitle marker="04. LIVE SIMULATION">
            Interactive Fibonacci DP Visualizer
          </SectionTitle>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
            Toggle between Top-Down Memoization and Bottom-Up Tabulation. Watch how cache hits instantly
            prune subproblems in top-down mode, or how the 1D table fills linearly in bottom-up mode.
          </p>

          <FibonacciVisualizer />
        </Section>

        {/* ── 05. THE TWO CONDITIONS OF DP ── */}
        <Section id="two-conditions">
          <SectionTitle marker="05. THEORETICAL CRITERIA">
            The Two Conditions of Dynamic Programming
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 my-4">
            <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-blue-700 font-bold font-mono text-sm">Condition 1:</span>
                <h4 className="font-bold text-slate-900 text-base">Overlapping Subproblems</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                A problem exhibits overlapping subproblems when a recursive decomposition solves the
                exact same subproblem instances repeatedly. Unlike Divide and Conquer (Merge Sort splits
                into disjoint sub-arrays that never share work), DP subproblems intersect continuously.
              </p>
              <div className="mt-3 p-2.5 bg-blue-50/70 border border-blue-200 rounded-lg text-xs font-mono text-blue-900">
                Example: In Knapsack, capacity 5 may be reached through multiple combinations of prior item decisions.
              </div>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-emerald-700 font-bold font-mono text-sm">Condition 2:</span>
                <h4 className="font-bold text-slate-900 text-base">Optimal Substructure</h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                A problem exhibits optimal substructure if an optimal global solution can be constructed
                directly from optimal solutions to its subproblems. If optimizing a subproblem causes a
                conflict or suboptimality in the global context, DP fails.
              </p>
              <div className="mt-3 p-2.5 bg-emerald-50/70 border border-emerald-200 rounded-lg text-xs font-mono text-emerald-900">
                Example: The shortest path from A to C via B is composed of shortest path(A, B) + shortest path(B, C).
              </div>
            </div>
          </div>

          <TipBox title="Distinction Checklist">
            If a problem has optimal substructure but <strong>NO overlapping subproblems</strong>, use{" "}
            <strong>Divide and Conquer</strong> (e.g. Merge Sort). If it has optimal substructure and you can prove a{" "}
            <strong>locally optimal choice</strong> is always globally optimal, use <strong>Greedy</strong> (e.g. Dijkstra).
            If it has both optimal substructure AND overlapping subproblems, use <strong>Dynamic Programming</strong>.
          </TipBox>
        </Section>

        {/* ── 06. RECURSION TO DP EVOLUTION ── */}
        <Section id="evolution">
          <SectionTitle marker="06. PARADIGM EVOLUTION">
            From Pure Recursion to Space Optimization
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Every dynamic programming mastery trajectory follows a standardized 4-tier evolutionary ladder:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
                <span className="text-xs font-mono font-bold text-rose-800 block mb-1">
                  TIER 1: PURE RECURSION
                </span>
                <p className="text-xs text-rose-950 leading-relaxed">
                  Brute-force depth-first search. Explores all paths. Time: O(2ⁿ). Call stack overhead without memoization.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40">
                <span className="text-xs font-mono font-bold text-amber-800 block mb-1">
                  TIER 2: MEMOIZATION
                </span>
                <p className="text-xs text-amber-950 leading-relaxed">
                  Top-down recursion + cache map. Computes only reachable states. Time drops to O(n). Auxiliary stack O(n).
                </p>
              </div>
              <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40">
                <span className="text-xs font-mono font-bold text-blue-800 block mb-1">
                  TIER 3: TABULATION
                </span>
                <p className="text-xs text-blue-950 leading-relaxed">
                  Bottom-up iterative table. Evaluates states sequentially from base cases. Zero recursion stack overhead.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/40">
                <span className="text-xs font-mono font-bold text-emerald-800 block mb-1">
                  TIER 4: SPACE OPTIMIZATION
                </span>
                <p className="text-xs text-emerald-950 leading-relaxed">
                  Notice dependency footprint (e.g. only previous row needed). Compress 2D table to 1D or O(1) registers.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 07. DP STATE ── */}
        <Section id="state">
          <SectionTitle marker="07. FORMAL MODELING">
            Defining the DP State
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              The <strong>DP State</strong> is the minimal set of variables that uniquely describes a
              subproblem. If two execution branches reach the exact same state values, the optimal
              decision from that point forward will be identical.
            </p>
            <div className="overflow-x-auto my-4 rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-xs sm:text-sm font-mono">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-800">
                    <th className="py-2.5 px-4 font-bold">State Syntax</th>
                    <th className="py-2.5 px-4 font-bold text-blue-700">Dimensions</th>
                    <th className="py-2.5 px-4 font-bold">Semantic Meaning</th>
                    <th className="py-2.5 px-4 font-bold">Classic Problems</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2 px-4 font-bold text-slate-900">dp[i]</td>
                    <td className="py-2 px-4 text-blue-700">1D</td>
                    <td className="py-2 px-4">Optimal answer considering elements up to index i</td>
                    <td className="py-2 px-4">Climbing Stairs, House Robber, LIS</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-bold text-slate-900">dp[r][c]</td>
                    <td className="py-2 px-4 text-blue-700">2D</td>
                    <td className="py-2 px-4">Optimal path value reaching coordinate (r, c)</td>
                    <td className="py-2 px-4">Unique Paths, Minimum Path Sum</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-bold text-slate-900">dp[i][w]</td>
                    <td className="py-2 px-4 text-blue-700">2D</td>
                    <td className="py-2 px-4">Best value using first i items with capacity w</td>
                    <td className="py-2 px-4">0/1 Knapsack, Subset Sum</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-bold text-slate-900">dp[i][j]</td>
                    <td className="py-2 px-4 text-blue-700">2D Range</td>
                    <td className="py-2 px-4">Optimal answer for substring/range [i..j]</td>
                    <td className="py-2 px-4">LCS, Edit Distance, Matrix Chain Mult</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-bold text-slate-900">dp[mask][u]</td>
                    <td className="py-2 px-4 text-blue-700">Bitmask</td>
                    <td className="py-2 px-4">Optimal cost having visited subset 'mask' ending at u</td>
                    <td className="py-2 px-4">Traveling Salesperson (TSP)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* ── 08. DP TRANSITION ── */}
        <Section id="transition">
          <SectionTitle marker="08. RECURRENCE FORMULATION">
            DP Transitions & Recurrence Relations
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              The <strong>Transition</strong> is the mathematical equation relating the current state to
              its predecessor subproblems based on the choices available.
            </p>

            <FormulaDisplay
              vars={[
                ["dp[i][w]", "Max value achievable considering items up to i with capacity w"],
                ["dp[i - 1][w]", "Value obtained by skipping item i"],
                ["dp[i - 1][w - wt[i]]", "Value of remaining capacity if we take item i"],
                ["val[i]", "Profit contributed by taking item i"],
              ]}
              formula="dp[i][w] = max( dp[i - 1][w], dp[i - 1][w - wt[i]] + val[i] )"
              explanation="At item i, we make a binary choice: either SKIP (preserve capacity w) or TAKE (consume wt[i] capacity and gain val[i]). The optimal answer is the maximum of the two options."
            />
          </div>
        </Section>

        {/* ── 09. BASE CASES ── */}
        <Section id="base-cases">
          <SectionTitle marker="09. TERMINAL BOUNDARIES">
            The Critical Importance of Base Cases
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Base cases define the boundary conditions of the DP matrix. Every transition formula
              eventually cascades down to base cases. If a base case is incorrect or uninitialized,
              the corruption cascades across the entire table.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs">
                <span className="font-bold text-blue-700 block mb-1">Zero Capacity:</span>
                dp[i][0] = 0 (A knapsack with 0 capacity can carry 0 value).
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs">
                <span className="font-bold text-blue-700 block mb-1">Zero Items:</span>
                dp[0][w] = 0 (With 0 items available, value is 0 regardless of capacity).
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs">
                <span className="font-bold text-blue-700 block mb-1">Empty Strings (Edit Dist):</span>
                dp[i][0] = i, dp[0][j] = j (Converting to empty string requires i deletions).
              </div>
            </div>
          </div>
        </Section>

        {/* ── 10. MEMOIZATION VS TABULATION ── */}
        <Section id="memo-vs-tab">
          <SectionTitle marker="10. COMPARATIVE ARCHITECTURE">
            Memoization vs. Tabulation
          </SectionTitle>
          <div className="overflow-x-auto my-4 rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm font-mono">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200 text-slate-800">
                  <th className="py-2.5 px-4 font-bold">Dimension</th>
                  <th className="py-2.5 px-4 font-bold text-blue-700">Memoization (Top-Down)</th>
                  <th className="py-2.5 px-4 font-bold text-emerald-700">Tabulation (Bottom-Up)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Direction</td>
                  <td className="py-2 px-4 text-blue-700 font-medium">Original target → Base cases</td>
                  <td className="py-2 px-4 text-emerald-700 font-medium">Base cases → Target state</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Control Flow</td>
                  <td className="py-2 px-4">Recursive function calls</td>
                  <td className="py-2 px-4">Iterative nested loops</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Subproblem Coverage</td>
                  <td className="py-2 px-4">Computes ONLY reachable states</td>
                  <td className="py-2 px-4">Computes all table entries in order</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Stack Overhead</td>
                  <td className="py-2 px-4 text-rose-700">O(Depth) recursion call-stack</td>
                  <td className="py-2 px-4 text-emerald-700">O(1) recursion call-stack (None)</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Space Optimization</td>
                  <td className="py-2 px-4">Difficult to reduce auxiliary table</td>
                  <td className="py-2 px-4 text-emerald-700">Straightforward rolling-buffer reduction</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 11. SPACE OPTIMIZATION MECHANICS ── */}
        <Section id="space-optimization">
          <SectionTitle marker="11. MEMORY EFFICIENCY">
            Space Optimization Mechanics (2D to 1D)
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              In many 2D DP problems, computing row i only requires values from row i - 1. Storing the
              entire n × W matrix wastes memory. We can reduce space from O(n · W) down to O(W).
            </p>

            <WarningBox title="The 0/1 Knapsack Reverse Traversal Rule">
              When using a single 1D array <code>dp[w]</code> for 0/1 Knapsack, the capacity loop MUST run
              <strong> from W down to wt[i]</strong>. If you iterate forward from 0 up to W, <code>dp[w - wt[i]]</code>
              will already have been updated by the current item in the current round, allowing an item to be
              selected multiple times!
            </WarningBox>
          </div>
        </Section>

        {/* ── 12. 9-STEP FRAMEWORK ── */}
        <Section id="framework">
          <SectionTitle marker="12. INTERVIEW METHODOLOGY">
            The 9-Step DP Problem-Solving Framework
          </SectionTitle>
          <div className="space-y-3 my-4">
            {[
              ["STEP 1", "Define the state in plain English (e.g., dp[i] is the maximum robbery money up to house i)."],
              ["STEP 2", "Identify the state dimensions (is it linear 1D, grid 2D, or interval [i..j]?)."],
              ["STEP 3", "List all decisions/choices available at the current state (e.g., Rob vs Don't Rob)."],
              ["STEP 4", "Derive the mathematical recurrence relation connecting choices to earlier subproblems."],
              ["STEP 5", "Establish explicit base cases (empty inputs, zero capacities, boundaries)."],
              ["STEP 6", "Determine the computation order so dependencies are resolved before being read."],
              ["STEP 7", "Identify which cell contains the final answer (e.g., dp[n], dp[n][W], max(dp))."],
              ["STEP 8", "Formally verify Time and Space complexity (Total States × Time per Transition)."],
              ["STEP 9", "Optimize auxiliary space using rolling buffers or 1D arrays if dependencies allow."],
            ].map(([step, desc], i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition-colors"
              >
                <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded shrink-0">
                  {step}
                </span>
                <span className="text-xs sm:text-sm text-slate-700 font-sans font-medium">{desc}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 13. 1D DP PATTERNS ── */}
        <Section id="1d-dp">
          <SectionTitle marker="13. PATTERN 1">
            1D Dynamic Programming Patterns
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              In 1D DP, problems progress linearly along an array, string index, or discrete counter.
              The state is described by a single index <code>dp[i]</code>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-3">
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <h4 className="font-mono font-bold text-sm text-slate-900 mb-1">Climbing Stairs (LeetCode #70)</h4>
                <p className="text-xs text-slate-600 mb-2">
                  Ways to reach step i = (ways to step i-1) + (ways to step i-2).
                </p>
                <div className="p-2 bg-slate-50 border border-slate-200 rounded font-mono text-xs text-blue-800">
                  dp[i] = dp[i - 1] + dp[i - 2]
                </div>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <h4 className="font-mono font-bold text-slate-900 text-sm mb-1">House Robber (LeetCode #198)</h4>
                <p className="text-xs text-slate-600 mb-2">
                  Cannot rob two adjacent houses. At house i: rob it (nums[i] + dp[i-2]) or skip (dp[i-1]).
                </p>
                <div className="p-2 bg-slate-50 border border-slate-200 rounded font-mono text-xs text-blue-800">
                  dp[i] = max(dp[i - 1], dp[i - 2] + nums[i])
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 14. 2D GRID DP ── */}
        <Section id="grid-dp">
          <SectionTitle marker="14. PATTERN 2">
            2D Grid Dynamic Programming
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              In grid DP, an entity navigates an M × N matrix typically restricted to moving Down or
              Right. Each state <code>dp[r][c]</code> directly depends on the adjacent top and left cells.
            </p>

            <FormulaDisplay
              vars={[
                ["dp[r][c]", "Unique paths to reach coordinate (r, c)"],
                ["dp[r - 1][c]", "Paths coming from directly above"],
                ["dp[r][c - 1]", "Paths coming from directly left"],
              ]}
              formula="dp[r][c] = (obstacle[r][c] ? 0 : dp[r - 1][c] + dp[r][c - 1])"
              explanation="Because you can only arrive at (r, c) from either the top neighbor or left neighbor, the total number of ways is the sum of ways to reach both predecessors."
            />

            <GridDPVisualizer />
          </div>
        </Section>

        {/* ── 15. 0/1 KNAPSACK DP & VISUALIZER ── */}
        <Section id="knapsack-section">
          <SectionTitle marker="15. PATTERN 3">
            0/1 Knapsack & Unbounded Knapsack
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              The 0/1 Knapsack problem is the benchmark for subset selection under capacity constraints.
              Given N items with weights and values, find the subset fitting capacity W that maximizes value.
            </p>

            <KnapsackVisualizer />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-mono font-bold text-blue-700 block mb-1">
                  0/1 Knapsack (At most 1 of each item)
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Transition: <code>dp[i][w] = max(dp[i-1][w], dp[i-1][w-wt[i]] + val[i])</code>
                  <br />
                  1D Loop: Iterate capacity <strong>W down to wt[i]</strong>.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <span className="text-xs font-mono font-bold text-emerald-700 block mb-1">
                  Unbounded Knapsack (Unlimited reuse of each item)
                </span>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Transition: <code>dp[i][w] = max(dp[i-1][w], dp[i][w-wt[i]] + val[i])</code>
                  <br />
                  1D Loop: Iterate capacity <strong>wt[i] up to W</strong>.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 16. COIN CHANGE DP & VISUALIZER ── */}
        <Section id="coin-change">
          <SectionTitle marker="16. PATTERN 4">
            Coin Change DP (Min Coins vs. Total Combinations)
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Coin change problems illustrate the difference between optimization (minimum coins) and
              counting (number of distinct ways).
            </p>

            <CoinChangeVisualizer />
          </div>
        </Section>

        {/* ── 17. LONGEST COMMON SUBSEQUENCE & VISUALIZER ── */}
        <Section id="lcs-section">
          <SectionTitle marker="17. PATTERN 5">
            Longest Common Subsequence (LCS)
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Given two strings, find the length of the longest subsequence present in both strings in the
              same relative order. Characters do not need to be contiguous.
            </p>

            <FormulaDisplay
              vars={[
                ["s1[i - 1], s2[j - 1]", "Characters at current prefixes"],
                ["dp[i - 1][j - 1] + 1", "Diagonal match transition"],
                ["max(dp[i-1][j], dp[i][j-1])", "Mismatch transition skipping one character"],
              ]}
              formula="dp[i][j] = (s1[i-1] == s2[j-1]) ? (dp[i-1][j-1] + 1) : max(dp[i-1][j], dp[i][j-1])"
              explanation="A character match extends the optimal solution by 1 diagonally. A mismatch forces us to take the best outcome from skipping either s1's character or s2's character."
            />

            <LCSVisualizer />
          </div>
        </Section>

        {/* ── 18. LONGEST INCREASING SUBSEQUENCE & VISUALIZER ── */}
        <Section id="lis-section">
          <SectionTitle marker="18. PATTERN 6">
            Longest Increasing Subsequence (LIS)
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Given an array of integers, find the length of the longest strictly increasing subsequence.
            </p>

            <LISVisualizer />
          </div>
        </Section>

        {/* ── 19. EDIT DISTANCE (LEVENSHTEIN) ── */}
        <Section id="edit-distance">
          <SectionTitle marker="19. PATTERN 7">
            Edit Distance (Levenshtein Distance)
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Compute the minimum number of single-character edits (Insert, Delete, Replace) required
              to transform word1 into word2.
            </p>

            <FormulaDisplay
              vars={[
                ["dp[i - 1][j] + 1", "Delete character from word1"],
                ["dp[i][j - 1] + 1", "Insert character into word1"],
                ["dp[i - 1][j - 1] + 1", "Replace character in word1"],
              ]}
              formula="dp[i][j] = 1 + min({ dp[i-1][j], dp[i][j-1], dp[i-1][j-1] })"
              explanation="If current characters match, cost is 0 and dp[i][j] = dp[i-1][j-1]. Otherwise, choose the minimum among Delete, Insert, and Replace, plus 1."
            />
          </div>
        </Section>

        {/* ── 20. INTERVAL DP & MATRIX CHAIN MULTIPLICATION ── */}
        <Section id="interval-dp">
          <SectionTitle marker="20. PATTERN 8">
            Interval DP & Matrix Chain Multiplication
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              In Interval DP, subproblems represent continuous segments <code>[i, j]</code>. The table
              is populated by increasing interval length, trying every split point k between i and j.
            </p>

            <FormulaDisplay
              vars={[
                ["dp[i][j]", "Min cost to multiply matrix chain from matrix i to matrix j"],
                ["dp[i][k]", "Cost to multiply left parenthesized block"],
                ["dp[k + 1][j]", "Cost to multiply right parenthesized block"],
                ["p[i-1]·p[k]·p[j]", "Cost to multiply resulting two matrices together"],
              ]}
              formula="dp[i][j] = min_{i ≤ k < j} ( dp[i][k] + dp[k + 1][j] + p[i-1] · p[k] · p[j] )"
              explanation="By trying every partition split k from i to j-1, we find the grouping that minimizes total scalar operations."
            />
          </div>
        </Section>

        {/* ── 21. STOCK TRADING & STATE MACHINE DP ── */}
        <Section id="stock-dp">
          <SectionTitle marker="21. PATTERN 9">
            State Machine DP & Stock Trading
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              When an entity can only occupy one of several mutually exclusive operational states on any
              given day (e.g. Holding Stock, In Cooldown, or Empty/Ready), modeling as a Finite State
              Machine produces clean recurrences.
            </p>

            {/* SVG State Machine Diagram */}
            <div className="my-6 p-6 rounded-2xl border border-slate-200 bg-white flex flex-col items-center">
              <span className="text-xs font-mono font-bold text-slate-700 uppercase mb-4">
                State Transition Diagram: Stock with 1-Day Cooldown
              </span>
              <svg viewBox="0 0 600 200" className="w-full max-w-lg">
                {/* States Circles */}
                <circle cx="100" cy="100" r="45" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2.5" />
                <text x="100" y="98" textAnchor="middle" fontWeight="bold" fontSize="13" fill="#1E3A8A">
                  REST
                </text>
                <text x="100" y="114" textAnchor="middle" fontSize="10" fill="#3B82F6">
                  (No Stock)
                </text>

                <circle cx="300" cy="100" r="45" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
                <text x="300" y="98" textAnchor="middle" fontWeight="bold" fontSize="13" fill="#064E3B">
                  HOLD
                </text>
                <text x="300" y="114" textAnchor="middle" fontSize="10" fill="#10B981">
                  (Has Stock)
                </text>

                <circle cx="500" cy="100" r="45" fill="#FFF1F2" stroke="#F43F5E" strokeWidth="2.5" />
                <text x="500" y="98" textAnchor="middle" fontWeight="bold" fontSize="13" fill="#881337">
                  SOLD
                </text>
                <text x="500" y="114" textAnchor="middle" fontSize="10" fill="#F43F5E">
                  (Cooldown)
                </text>

                {/* Transitions */}
                <path d="M 145 90 Q 220 50 255 90" fill="none" stroke="#2563EB" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="200" y="60" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1D4ED8">
                  Buy (-P)
                </text>

                <path d="M 345 90 Q 420 50 455 90" fill="none" stroke="#059669" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="400" y="60" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#047857">
                  Sell (+P)
                </text>

                <path d="M 470 135 Q 300 190 130 135" fill="none" stroke="#9333EA" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="300" y="185" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#7E22CE">
                  Mandatory 1-Day Cooldown
                </text>

                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="3" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 0 L 6 3 L 0 6 z" fill="#475569" />
                  </marker>
                </defs>
              </svg>
            </div>
          </div>
        </Section>

        {/* ── 22. TREE DP & BITMASK DP ── */}
        <Section id="tree-bitmask">
          <SectionTitle marker="22. ADVANCED PATTERNS">
            Tree DP & Bitmask DP Fundamentals
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
            <div className="p-5 rounded-xl border border-slate-200 bg-white">
              <h4 className="font-mono font-bold text-sm text-slate-900 mb-2 flex items-center gap-2">
                <span>🌲</span> Tree DP
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                Since trees have no cycles, DP is performed using post-order DFS. Subproblems computed on
                child subtrees are passed upward and merged at the parent node.
              </p>
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded font-mono text-xs text-blue-900">
                Applications: Subtree Sizes, Binary Tree Maximum Path Sum, House Robber III.
              </div>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-white">
              <h4 className="font-mono font-bold text-sm text-slate-900 mb-2 flex items-center gap-2">
                <span>🔢</span> Bitmask DP
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                When tracking which subset of N items has been visited (where N ≤ 20), an integer mask
                encodes the state. Bit i = 1 means element i is in the subset.
              </p>
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded font-mono text-xs text-purple-900">
                State: dp[mask][u] = cost to visit subset 'mask', ending at node u. Time: O(2ⁿ · n²).
              </div>
            </div>
          </div>
        </Section>

        {/* ── 23. COMPLEXITY ANALYSIS TABLE ── */}
        <Section id="complexity">
          <SectionTitle marker="23. ASYMPTOTIC MATRIX">
            Complexity Analysis for Core DP Patterns
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div className="rounded-xl border border-slate-200 bg-white p-5 my-3">
              <FormulaVariables
                vars={[
                  ["n, m", "Input sizes (number of items, elements, or string lengths)"],
                  ["W", "Capacity constraint in Knapsack or target Amount"],
                ]}
              />

              <div className="overflow-x-auto my-3">
                <table className="w-full text-left text-xs sm:text-sm font-mono">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-slate-800">
                      <th className="py-2.5 px-4 font-bold">DP Pattern</th>
                      <th className="py-2.5 px-4 font-bold text-blue-700">Time Complexity</th>
                      <th className="py-2.5 px-4 font-bold">Table Space</th>
                      <th className="py-2.5 px-4 font-bold text-emerald-700">Space Optimized</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="py-2 px-4 font-semibold text-slate-900">Fibonacci / Climbing Stairs</td>
                      <td className="py-2 px-4 text-blue-700 font-bold">O(n)</td>
                      <td className="py-2 px-4">O(n)</td>
                      <td className="py-2 px-4 text-emerald-700 font-bold">O(1)</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-semibold text-slate-900">0/1 Knapsack</td>
                      <td className="py-2 px-4 text-blue-700 font-bold">O(n · W)</td>
                      <td className="py-2 px-4">O(n · W)</td>
                      <td className="py-2 px-4 text-emerald-700 font-bold">O(W)</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-semibold text-slate-900">Coin Change (Min Coins)</td>
                      <td className="py-2 px-4 text-blue-700 font-bold">O(n · Amount)</td>
                      <td className="py-2 px-4">O(Amount)</td>
                      <td className="py-2 px-4 text-emerald-700 font-bold">O(Amount)</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-semibold text-slate-900">LCS & Edit Distance</td>
                      <td className="py-2 px-4 text-blue-700 font-bold">O(m · n)</td>
                      <td className="py-2 px-4">O(m · n)</td>
                      <td className="py-2 px-4 text-emerald-700 font-bold">O(min(m, n))</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-semibold text-slate-900">LIS (Standard DP)</td>
                      <td className="py-2 px-4 text-blue-700 font-bold">O(n²)</td>
                      <td className="py-2 px-4">O(n)</td>
                      <td className="py-2 px-4 text-emerald-700 font-bold">O(n log n) [Binary Search]</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-semibold text-slate-900">Matrix Chain Mult (Interval)</td>
                      <td className="py-2 px-4 text-blue-700 font-bold">O(n³)</td>
                      <td className="py-2 px-4">O(n²)</td>
                      <td className="py-2 px-4">O(n²)</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-semibold text-slate-900">TSP (Bitmask DP)</td>
                      <td className="py-2 px-4 text-blue-700 font-bold">O(2ⁿ · n²)</td>
                      <td className="py-2 px-4">O(2ⁿ · n)</td>
                      <td className="py-2 px-4">O(2ⁿ · n)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 24. COMPLETE C++ IMPLEMENTATIONS ── */}
        <Section id="cpp-code">
          <SectionTitle marker="24. PRODUCTION IMPLEMENTATIONS">
            Clean C++ Implementations
          </SectionTitle>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
            Production-quality, single-column implementations in modern C++ illustrating memoization,
            tabulation, rolling-array space optimization, and path reconstruction.
          </p>

          <EditorialCode
            title="Fibonacci: Memoization, Tabulation, & O(1) Space Optimization"
            language="C++"
            code={FIB_CPP}
          />

          <EditorialCode
            title="0/1 Knapsack: 2D Matrix vs. 1D Reverse-Iteration Optimization"
            language="C++"
            code={KNAPSACK_CPP}
          />

          <EditorialCode
            title="Longest Common Subsequence (LCS) with Backtracking Path Reconstruction"
            language="C++"
            code={LCS_CPP}
          />

          <EditorialCode
            title="Levenshtein Edit Distance (Insert, Delete, Replace Transitions)"
            language="C++"
            code={EDIT_DISTANCE_CPP}
          />
        </Section>

        {/* ── 25. COMMON DP MISTAKES ── */}
        <Section id="common-mistakes">
          <SectionTitle marker="25. PITFALLS & DEBUGGING">
            Common DP Mistakes to Avoid
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                1. Forward Loop in 1D 0/1 Knapsack
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                Iterating capacity from 0 up to W in 1D 0/1 Knapsack reuses the same item multiple times,
                inadvertently creating an Unbounded Knapsack solution. Always loop backwards.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                2. INT_MAX Overflow
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                Adding cost to INT_MAX causes 32-bit signed wrap-around into negative numbers, corrupting
                min calculations. Use 1e9 or 1e18 instead.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                3. Substring vs. Subsequence Confusion
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                Substrings must be contiguous (resetting to 0 on mismatch). Subsequences are non-contiguous
                (taking max of left and top on mismatch).
              </p>
            </div>

            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                4. Incorrect Interval Loop Order
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                In Interval DP, looping i then j fails because sub-intervals are not yet computed. The outer
                loop MUST be over interval length (len = 2..n).
              </p>
            </div>
          </div>
        </Section>

        {/* ── 26. COMPREHENSIVE 25-QUESTION QUIZ (FIRST IN BOTTOM SEQUENCE) ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">
            Comprehensive 25-Question Quiz
          </SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Test your comprehension across 25 curated questions covering DP fundamentals, overlapping
            subproblems, optimal substructure, 0/1 knapsack, LCS, LIS, coin change, interval DP, and
            space optimization.
          </p>
          <Quiz />
        </Section>

        {/* ── 27. TOP INTERVIEW QUESTIONS (SECOND IN BOTTOM SEQUENCE) ── */}
        <Section id="interview">
          <SectionTitle marker="FAANG & TOP TECH PREPARATION">
            Top Interview Questions
          </SectionTitle>
          {(() => {
            const renderInterviewCard = ({ num, title, answer }) => {
              const qId = `q-${num}`;
              const isOpen = openQIds.has(qId);

              return (
                <div
                  key={qId}
                  onClick={() => toggleQuestion(qId)}
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-150 shadow-2xs block cursor-pointer text-left select-none"
                >
                  <div className="flex items-center justify-between gap-3 w-full">
                    <div className="flex items-center gap-3">
                      <span className="text-blue-700 font-mono text-xs font-bold shrink-0">
                        {String(num).padStart(2, "0")}.
                      </span>
                      <span className="text-slate-900 text-xs sm:text-sm font-semibold group-hover:text-blue-700 transition-colors">
                        {title}
                      </span>
                    </div>
                    <span
                      className={`text-slate-400 text-xs transition-transform duration-200 font-bold shrink-0 ${
                        isOpen ? "rotate-180 text-blue-700" : ""
                      }`}
                    >
                      ▼
                    </span>
                  </div>
                  {isOpen && answer && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                      <p>{answer}</p>
                    </div>
                  )}
                </div>
              );
            };

            return (
              <>
                {/* Mobile: Single sequential column */}
                <div className="flex flex-col gap-3 sm:gap-4 sm:hidden">
                  {INTERVIEW_QUESTIONS.map(renderInterviewCard)}
                </div>

                {/* Desktop: Two independent columns preventing row-height coupling & empty vertical gaps */}
                <div className="hidden sm:grid sm:grid-cols-2 gap-3 sm:gap-4 items-start">
                  <div className="flex flex-col gap-3 sm:gap-4">
                    {INTERVIEW_QUESTIONS.filter((_, idx) => idx % 2 === 0).map(
                      renderInterviewCard
                    )}
                  </div>
                  <div className="flex flex-col gap-3 sm:gap-4">
                    {INTERVIEW_QUESTIONS.filter((_, idx) => idx % 2 === 1).map(
                      renderInterviewCard
                    )}
                  </div>
                </div>
              </>
            );
          })()}
        </Section>

        {/* ── 28. RECOMMENDED LEETCODE PRACTICE (THIRD IN BOTTOM SEQUENCE) ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">
            Recommended LeetCode Practice
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {LEETCODE_DATA.map(({ num, title, diff, tag, slug }) => (
              <a
                key={num}
                href={`https://leetcode.com/problems/${slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white px-4 py-3.5 flex items-center justify-between gap-3 hover:border-blue-400 hover:bg-blue-50/20 hover:shadow-xs transition-all duration-150"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-slate-600 font-mono text-xs w-9 shrink-0 font-semibold">
                    #{num}
                  </span>
                  <span className="text-slate-900 text-xs sm:text-sm font-semibold truncate group-hover:text-blue-700 transition-colors">
                    {title}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] bg-slate-100 border border-slate-300 text-slate-700 px-2 py-0.5 rounded font-mono font-semibold">
                    {tag}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                      diff === "Easy"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                        : diff === "Medium"
                        ? "bg-amber-50 text-amber-800 border-amber-300"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                  >
                    {diff}
                  </span>
                  <span className="text-slate-500 text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700 font-bold">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Section>

        {/* ── 29. QUICK REVISION NOTES (DIRECTLY ABOVE FOOTER) ── */}
        <section
          id="revision"
          className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs"
        >
          <SectionMarker>EXAM READY CHEATSHEET</SectionMarker>
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-6 flex items-center gap-2 font-mono">
            <span>⚡</span> Quick Revision Notes
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {REVISION_DATA.map((note, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 text-slate-900 text-xs sm:text-sm font-medium"
              >
                <span className="text-blue-700 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 30. BOTTOM FOOTER NAVIGATION (FINAL SECTION) ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/bellman-ford"
            onClick={() => navigate("/bellman-ford")}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: BELLMAN-FORD ALGORITHM</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/greedy"
              onClick={() => navigate("/greedy")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: GREEDY ALGORITHMS →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}