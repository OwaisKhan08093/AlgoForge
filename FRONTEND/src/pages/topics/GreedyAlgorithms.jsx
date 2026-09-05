import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* =========================================================================
   1. SYNTAX HIGHLIGHTING & EDITORIAL CODE PREREQUISITES
   ========================================================================= */
const KW_LIST =
  "int|void|char|bool|string|vector|queue|priority_queue|greater|pair|stack|unordered_map|unordered_set|map|set|list|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include|double|float|long|auto|const";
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
    } catch {
      /* ignore clipboard error */
    }
  };

  const lines = code.trim().split("\n");

  return (
    <div className="my-6 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-200 bg-slate-50/80">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <span className="font-mono text-xs font-bold text-slate-800">{title}</span>
          <span className="text-[11px] font-mono text-slate-500">({language})</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-slate-600 hover:text-slate-900 hover:bg-white transition-colors border border-transparent hover:border-slate-200"
        >
          {copied ? (
            <span className="text-emerald-700 font-bold">✓ Copied</span>
          ) : (
            <span>Copy Code</span>
          )}
        </button>
      </div>
      <div className="p-4 sm:p-5 overflow-x-auto bg-[#FAFAF9] font-mono text-xs sm:text-sm leading-relaxed text-slate-900">
        <pre className="m-0">
          <code>
            {lines.map((ln, idx) => (
              <div key={idx} className="table-row">
                <span className="table-cell pr-4 select-none text-slate-400 text-right text-[11px] w-8">
                  {idx + 1}
                </span>
                <span className="table-cell whitespace-pre">{highlightLine(ln)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

/* =========================================================================
   2. EDITORIAL DESIGN PRIMITIVES
   ========================================================================= */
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
  const styles = {
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    green: "bg-emerald-50 border-emerald-200 text-emerald-800",
    amber: "bg-amber-50 border-amber-200 text-amber-800",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
    rose: "bg-rose-50 border-rose-200 text-rose-700",
    slate: "bg-slate-100 border-slate-200 text-slate-700",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-mono font-semibold ${styles[color] || styles.blue}`}
    >
      {children}
    </span>
  );
}

function TipBox({ title = "Key Principle", children }) {
  return (
    <div className="my-5 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 text-xs sm:text-sm leading-relaxed text-slate-800">
      <div className="flex items-center gap-2 mb-2 font-mono font-bold text-emerald-900 text-xs uppercase tracking-wider">
        <span>💡</span>
        <span>{title}</span>
      </div>
      <div>{children}</div>
    </div>
  );
}

function WarningBox({ title = "Greedy Trap Warning", children }) {
  return (
    <div className="my-5 rounded-2xl border border-rose-200 bg-rose-50/50 p-4 sm:p-5 text-xs sm:text-sm leading-relaxed text-slate-800">
      <div className="flex items-center gap-2 mb-2 font-mono font-bold text-rose-900 text-xs uppercase tracking-wider">
        <span>⚠️</span>
        <span>{title}</span>
      </div>
      <div>{children}</div>
    </div>
  );
}

function FormulaDisplay({ vars = [], formula, explanation }) {
  return (
    <div className="my-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs font-sans">
      {vars.length > 0 && (
        <div className="mb-4 pb-4 border-b border-slate-100">
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block mb-2">
            VARIABLE DEFINITIONS:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-700">
            {vars.map(([v, desc], i) => (
              <div key={i} className="flex items-baseline gap-2">
                <span className="font-bold text-blue-700">{v}:</span>
                <span className="text-slate-600">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm sm:text-base font-bold text-slate-900 text-center overflow-x-auto">
        {formula}
      </div>
      {explanation && (
        <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {explanation}
        </p>
      )}
    </div>
  );
}

function FormulaVariables({ vars = [] }) {
  return (
    <div className="mb-3">
      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block mb-2">
        VARIABLES:
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-700">
        {vars.map(([v, desc], i) => (
          <div key={i} className="flex items-baseline gap-2">
            <span className="font-bold text-blue-700">{v}:</span>
            <span className="text-slate-600">{desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   3. INTERACTIVE VISUALIZERS (STEP / PREVIOUS / PLAY / PAUSE / RESET)
   ========================================================================= */

/* ── VISUALIZER 1: ACTIVITY SELECTION ── */
const DEFAULT_ACTIVITIES = [
  { id: "A1", start: 1, finish: 4 },
  { id: "A2", start: 3, finish: 5 },
  { id: "A3", start: 0, finish: 6 },
  { id: "A4", start: 5, finish: 7 },
  { id: "A5", start: 3, finish: 9 },
  { id: "A6", start: 5, finish: 9 },
  { id: "A7", start: 6, finish: 10 },
  { id: "A8", start: 8, finish: 11 },
  { id: "A9", start: 8, finish: 12 },
  { id: "A10", start: 2, finish: 14 },
  { id: "A11", start: 12, finish: 16 },
];

function ActivitySelectionVisualizer() {
  const [activities, setActivities] = useState(DEFAULT_ACTIVITIES);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  // Pre-sort activities by finish time (the Greedy criterion)
  const sorted = [...activities].sort((a, b) => a.finish - b.finish);

  // Compute all states
  const history = useRef([]);
  history.current = (() => {
    const states = [];
    const selected = [];
    let lastFinish = -1;

    // Initial state
    states.push({
      candidateIndex: -1,
      selected: [],
      lastFinish: -1,
      decision: "Initial: Activities sorted ascending by finish time.",
      feasible: null,
    });

    for (let i = 0; i < sorted.length; i++) {
      const act = sorted[i];
      const isCompatible = act.start >= lastFinish;
      if (isCompatible) {
        selected.push(act.id);
        lastFinish = act.finish;
        states.push({
          candidateIndex: i,
          selected: [...selected],
          lastFinish: act.finish,
          decision: `ACCEPT ${act.id}: Start (${act.start}) >= Last Finish (${act.start >= 0 ? lastFinish : 0}). No overlap!`,
          feasible: true,
        });
      } else {
        states.push({
          candidateIndex: i,
          selected: [...selected],
          lastFinish,
          decision: `REJECT ${act.id}: Start (${act.start}) < Last Finish (${lastFinish}). Overlaps with previous choice!`,
          feasible: false,
        });
      }
    }
    return states;
  })();

  const state = history.current[Math.min(currentStep, history.current.length - 1)];

  const stepForward = () => {
    setCurrentStep((prev) => Math.min(prev + 1, history.current.length - 1));
  };
  const stepBackward = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };
  const reset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= history.current.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1300);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="font-mono text-sm font-bold text-slate-900">
            Interactive Timeline: Earliest Finish Time Strategy
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Green = Accepted into optimal schedule, Red = Overlaps (Rejected), Blue = Current candidate.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={stepBackward}
            disabled={currentStep === 0}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-mono font-semibold"
          >
            {isPlaying ? "Pause ❚❚" : "Play ▶"}
          </button>
          <button
            type="button"
            onClick={stepForward}
            disabled={currentStep >= history.current.length - 1}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            Next →
          </button>
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-semibold"
          >
            Reset ↻
          </button>
        </div>
      </div>

      {/* Decision Status Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono">
        <div>
          <span className="text-slate-500 block text-[10px]">CANDIDATE:</span>
          <span className="font-bold text-slate-900">
            {state.candidateIndex >= 0 ? sorted[state.candidateIndex]?.id : "None (Start)"}
          </span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">GREEDY CRITERION:</span>
          <span className="font-bold text-blue-700">Min Finish Time</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">FEASIBLE?</span>
          <span
            className={`font-bold ${
              state.feasible === true
                ? "text-emerald-700"
                : state.feasible === false
                ? "text-rose-700"
                : "text-slate-500"
            }`}
          >
            {state.feasible === true ? "✓ Yes (Compatible)" : state.feasible === false ? "✗ No (Conflict)" : "Pending"}
          </span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">OPTIMAL SET SIZE:</span>
          <span className="font-bold text-emerald-800">{state.selected.length} Activities</span>
        </div>
      </div>

      <div className="p-3 mb-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs font-mono text-blue-950">
        <strong>Action:</strong> {state.decision}
      </div>

      {/* Timeline SVG */}
      <div className="overflow-x-auto py-2">
        <div className="min-w-[640px]">
          {/* Axis Header */}
          <div className="flex items-center text-[10px] font-mono text-slate-400 border-b border-slate-200 pb-1 mb-2">
            <span className="w-16 shrink-0 font-bold text-slate-600">Activity</span>
            <div className="flex-1 flex justify-between px-2">
              {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((t) => (
                <span key={t} className="w-4 text-center">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Activity Bars */}
          <div className="space-y-1.5">
            {sorted.map((act, i) => {
              const isSelected = state.selected.includes(act.id);
              const isCandidate = state.candidateIndex === i;
              const hasBeenEvaluated = i <= state.candidateIndex;
              const isRejected = hasBeenEvaluated && !isSelected;

              let barColor = "bg-slate-200 text-slate-700 border-slate-300";
              if (isSelected) {
                barColor = "bg-emerald-500 text-white border-emerald-600 font-bold shadow-xs";
              } else if (isCandidate) {
                barColor = "bg-blue-600 text-white border-blue-700 font-bold ring-2 ring-blue-300";
              } else if (isRejected) {
                barColor = "bg-rose-100 text-rose-700 border-rose-300 opacity-60 line-through";
              }

              // Timeline total span is 16 units
              const leftPercent = (act.start / 16) * 100;
              const widthPercent = ((act.finish - act.start) / 16) * 100;

              return (
                <div key={act.id} className="flex items-center h-7 text-xs font-mono">
                  <span className="w-16 shrink-0 font-bold text-slate-700 text-[11px]">
                    {act.id} ({act.start}→{act.finish})
                  </span>
                  <div className="flex-1 relative h-full bg-slate-50 rounded-md border border-slate-100">
                    <div
                      className={`absolute top-1 bottom-1 rounded flex items-center justify-center text-[10px] border transition-all duration-300 ${barColor}`}
                      style={{ left: `${leftPercent}%`, width: `${widthPercent}%` }}
                    >
                      {act.id}
                    </div>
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

/* ── VISUALIZER 2: FRACTIONAL KNAPSACK ── */
const DEFAULT_ITEMS = [
  { id: 1, name: "Item A", val: 60, wt: 10 },
  { id: 2, name: "Item B", val: 100, wt: 20 },
  { id: 3, name: "Item C", val: 120, wt: 30 },
  { id: 4, name: "Item D", val: 50, wt: 5 },
];

function FractionalKnapsackVisualizer() {
  const [capacity, setCapacity] = useState(50);
  const [items] = useState(DEFAULT_ITEMS);
  const [currentStep, setCurrentStep] = useState(0);

  // Calculate ratios and sort descending
  const sorted = [...items]
    .map((item) => ({ ...item, ratio: item.val / item.wt }))
    .sort((a, b) => b.ratio - a.ratio);

  // Generate states
  const history = useRef([]);
  history.current = (() => {
    const states = [];
    let remCap = capacity;
    let totalVal = 0;
    const taken = [];

    states.push({
      itemIndex: -1,
      remCap: capacity,
      totalVal: 0,
      fractionTaken: 0,
      takenList: [],
      decision: "Items sorted descending by value/weight ratio (v/w). Knapsack capacity: " + capacity + " kg.",
    });

    for (let i = 0; i < sorted.length; i++) {
      const it = sorted[i];
      if (remCap <= 0) {
        states.push({
          itemIndex: i,
          remCap: 0,
          totalVal,
          fractionTaken: 0,
          takenList: [...taken],
          decision: `SKIP ${it.name}: Knapsack is completely full!`,
        });
      } else if (it.wt <= remCap) {
        remCap -= it.wt;
        totalVal += it.val;
        taken.push({ id: it.id, name: it.name, frac: 1.0, valContributed: it.val, wtUsed: it.wt });
        states.push({
          itemIndex: i,
          remCap,
          totalVal,
          fractionTaken: 1.0,
          takenList: [...taken],
          decision: `TAKE WHOLE ${it.name}: Full weight (${it.wt}kg) fits! Gained +$${it.val}. Remaining cap: ${remCap}kg.`,
        });
      } else {
        const frac = remCap / it.wt;
        const valGain = it.val * frac;
        taken.push({ id: it.id, name: it.name, frac, valContributed: valGain, wtUsed: remCap });
        totalVal += valGain;
        remCap = 0;
        states.push({
          itemIndex: i,
          remCap: 0,
          totalVal,
          fractionTaken: frac,
          takenList: [...taken],
          decision: `TAKE FRACTION OF ${it.name}: Only ${remCap}kg left out of ${it.wt}kg! Took fraction ${(frac * 100).toFixed(1)}%. Gained +$${valGain.toFixed(1)}. Knapsack full!`,
        });
      }
    }
    return states;
  })();

  const state = history.current[Math.min(currentStep, history.current.length - 1)];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="font-mono text-sm font-bold text-slate-900">
            Interactive Fractional Knapsack: Greedy Ratio Selection
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Always commit to the available item with the highest value-to-weight ratio (v/w).
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.max(c - 1, 0))}
            disabled={currentStep === 0}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.min(c + 1, history.current.length - 1))}
            disabled={currentStep >= history.current.length - 1}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-mono font-semibold disabled:opacity-40"
          >
            Next Step →
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(0)}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-semibold"
          >
            Reset ↻
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono">
        <div>
          <span className="text-slate-500 block text-[10px]">TOTAL CAPACITY:</span>
          <span className="font-bold text-slate-900">{capacity} kg</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">REMAINING CAPACITY:</span>
          <span className="font-bold text-blue-700">{state.remCap} kg</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">ACCUMULATED VALUE:</span>
          <span className="font-bold text-emerald-700">${state.totalVal.toFixed(1)}</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">KNAPSACK FILL:</span>
          <span className="font-bold text-purple-700">
            {(((capacity - state.remCap) / capacity) * 100).toFixed(0)}%
          </span>
        </div>
      </div>

      <div className="p-3 mb-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs font-mono text-blue-950">
        <strong>Decision:</strong> {state.decision}
      </div>

      {/* Sorted Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {sorted.map((item, i) => {
          const isCurrent = state.itemIndex === i;
          const entry = state.takenList.find((t) => t.id === item.id);
          const fraction = entry ? entry.frac : 0;

          let cardBorder = "border-slate-200 bg-white";
          if (isCurrent) cardBorder = "border-blue-500 bg-blue-50/30 ring-2 ring-blue-300";
          else if (fraction === 1.0) cardBorder = "border-emerald-400 bg-emerald-50/40";
          else if (fraction > 0) cardBorder = "border-amber-400 bg-amber-50/40";

          return (
            <div key={item.id} className={`p-4 rounded-xl border transition-all ${cardBorder} font-mono text-xs`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-900">{item.name}</span>
                <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-bold">
                  {item.ratio.toFixed(1)} $/kg
                </span>
              </div>
              <div className="space-y-1 text-slate-600 text-[11px] mb-3">
                <div>Value: ${item.val}</div>
                <div>Weight: {item.wt} kg</div>
              </div>

              {/* Progress Bar of Fraction Taken */}
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden mb-1.5">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    fraction === 1.0 ? "bg-emerald-600" : fraction > 0 ? "bg-amber-500" : "bg-transparent"
                  }`}
                  style={{ width: `${fraction * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>Taken: {(fraction * 100).toFixed(0)}%</span>
                <span>+${entry ? entry.valContributed.toFixed(1) : "0"}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── VISUALIZER 3: JOB SEQUENCING WITH DEADLINES ── */
const DEFAULT_JOBS = [
  { id: "J1", deadline: 2, profit: 100 },
  { id: "J2", deadline: 1, profit: 19 },
  { id: "J3", deadline: 2, profit: 27 },
  { id: "J4", deadline: 1, profit: 25 },
  { id: "J5", deadline: 3, profit: 15 },
];

function JobSequencingVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);

  // Sort descending by profit
  const sorted = [...DEFAULT_JOBS].sort((a, b) => b.profit - a.profit);
  const maxDeadline = Math.max(...DEFAULT_JOBS.map((j) => j.deadline));

  const history = useRef([]);
  history.current = (() => {
    const states = [];
    const slots = new Array(maxDeadline + 1).fill(null);
    let totalProfit = 0;

    states.push({
      jobIndex: -1,
      slots: [...slots],
      totalProfit: 0,
      decision: "Jobs sorted by descending profit. Strategy: Place highest profit jobs in the latest possible slot.",
      placed: null,
    });

    for (let i = 0; i < sorted.length; i++) {
      const j = sorted[i];
      let assignedSlot = -1;
      // Greedily find the latest free slot <= deadline
      for (let s = Math.min(maxDeadline, j.deadline); s >= 1; s--) {
        if (slots[s] === null) {
          slots[s] = j.id;
          totalProfit += j.profit;
          assignedSlot = s;
          break;
        }
      }

      if (assignedSlot !== -1) {
        states.push({
          jobIndex: i,
          slots: [...slots],
          totalProfit,
          placed: true,
          decision: `ACCEPT ${j.id} (Profit $${j.profit}): Assigned to slot [${assignedSlot - 1}..${assignedSlot}]. Total profit: $${totalProfit}.`,
        });
      } else {
        states.push({
          jobIndex: i,
          slots: [...slots],
          totalProfit,
          placed: false,
          decision: `REJECT ${j.id} (Profit $${j.profit}): All valid slots up to deadline ${j.deadline} are already occupied!`,
        });
      }
    }
    return states;
  })();

  const state = history.current[Math.min(currentStep, history.current.length - 1)];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="font-mono text-sm font-bold text-slate-900">
            Interactive Job Sequencing: Maximize Profit Under Deadlines
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Sort by profit descending. Place each job in the latest open slot before its deadline.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.max(c - 1, 0))}
            disabled={currentStep === 0}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.min(c + 1, history.current.length - 1))}
            disabled={currentStep >= history.current.length - 1}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-mono font-semibold disabled:opacity-40"
          >
            Next Step →
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(0)}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-semibold"
          >
            Reset ↻
          </button>
        </div>
      </div>

      <div className="p-3 mb-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs font-mono text-blue-950">
        <strong>Step Decision:</strong> {state.decision}
      </div>

      {/* Time Slots Visualization */}
      <div className="mb-6">
        <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-2">
          SCHEDULE TIME SLOTS:
        </span>
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((slotNum) => {
            const occupant = state.slots[slotNum];
            return (
              <div
                key={slotNum}
                className={`p-4 rounded-xl border text-center font-mono ${
                  occupant ? "border-emerald-400 bg-emerald-50 text-emerald-950" : "border-dashed border-slate-300 bg-slate-50 text-slate-400"
                }`}
              >
                <span className="text-[10px] text-slate-500 block mb-1">
                  Time Slot {slotNum - 1} to {slotNum}
                </span>
                <span className="text-base font-bold">
                  {occupant ? `${occupant} Assigned ✓` : "Empty (Free)"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Job Candidate Pool */}
      <div>
        <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-2">
          SORTED JOBS QUEUE (DESCENDING PROFIT):
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
          {sorted.map((job, idx) => {
            const isCurrent = state.jobIndex === idx;
            const isAssigned = state.slots.includes(job.id);
            const isEvaluated = idx <= state.jobIndex;
            const isDropped = isEvaluated && !isAssigned;

            let cardCls = "border-slate-200 bg-white text-slate-700";
            if (isCurrent) cardCls = "border-blue-500 bg-blue-50 ring-2 ring-blue-300";
            else if (isAssigned) cardCls = "border-emerald-300 bg-emerald-50/40 text-emerald-900";
            else if (isDropped) cardCls = "border-rose-200 bg-rose-50/40 text-rose-700 opacity-60 line-through";

            return (
              <div key={job.id} className={`p-3 rounded-xl border ${cardCls}`}>
                <div className="font-bold text-sm mb-1">{job.id}</div>
                <div className="text-[11px]">Profit: ${job.profit}</div>
                <div className="text-[11px] text-slate-500">Deadline: {job.deadline}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── VISUALIZER 4: HUFFMAN CODING ── */
function HuffmanVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);

  // Fixed demo dataset
  const initialNodes = [
    { id: "f", char: "f", freq: 5 },
    { id: "e", char: "e", freq: 9 },
    { id: "c", char: "c", freq: 12 },
    { id: "b", char: "b", freq: 13 },
    { id: "d", char: "d", freq: 16 },
    { id: "a", char: "a", freq: 45 },
  ];

  const steps = [
    {
      action: "Initial Min-Heap: 6 character nodes sorted by frequency: [f:5, e:9, c:12, b:13, d:16, a:45].",
      minA: "f:5",
      minB: "e:9",
      merged: "T1:14",
      activeQueue: ["f:5", "e:9", "c:12", "b:13", "d:16", "a:45"],
      treeVisual: "6 isolated leaves",
    },
    {
      action: "Merge two smallest (f:5 and e:9) → Create internal node T1(14). Re-insert into min-heap.",
      minA: "c:12",
      minB: "b:13",
      merged: "T2:25",
      activeQueue: ["c:12", "b:13", "T1:14", "d:16", "a:45"],
      treeVisual: "T1(14) with children f(0) and e(1)",
    },
    {
      action: "Merge two smallest (c:12 and b:13) → Create internal node T2(25). Re-insert into min-heap.",
      minA: "T1:14",
      minB: "d:16",
      merged: "T3:30",
      activeQueue: ["T1:14", "d:16", "T2:25", "a:45"],
      treeVisual: "T2(25) with children c(0) and b(1)",
    },
    {
      action: "Merge two smallest (T1:14 and d:16) → Create internal node T3(30). Re-insert into min-heap.",
      minA: "T2:25",
      minB: "T3:30",
      merged: "T4:55",
      activeQueue: ["T2:25", "T3:30", "a:45"],
      treeVisual: "T3(30) with left child T1 and right child d",
    },
    {
      action: "Merge two smallest (T2:25 and T3:30) → Create internal node T4(55). Re-insert into min-heap.",
      minA: "a:45",
      minB: "T4:55",
      merged: "Root:100",
      activeQueue: ["a:45", "T4:55"],
      treeVisual: "T4(55) combines T2 and T3 subtrees",
    },
    {
      action: "Final Merge: Combine (a:45 and T4:55) → Tree Complete! Root has total frequency 100.",
      minA: null,
      minB: null,
      merged: "Root:100",
      activeQueue: ["Root:100"],
      treeVisual: "Full Huffman Tree Constructed (Optimal Prefix-Free Codes Generated)",
    },
  ];

  const state = steps[currentStep];

  const CODES = [
    { char: "a", freq: 45, code: "0" },
    { char: "c", freq: 12, code: "100" },
    { char: "b", freq: 13, code: "101" },
    { char: "f", freq: 5, code: "1100" },
    { char: "e", freq: 9, code: "1101" },
    { char: "d", freq: 16, code: "111" },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="font-mono text-sm font-bold text-slate-900">
            Interactive Huffman Coding: Min-Heap Tree Construction
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Greedy principle: The two characters/trees with the lowest frequency must be merged first.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.max(c - 1, 0))}
            disabled={currentStep === 0}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.min(c + 1, steps.length - 1))}
            disabled={currentStep >= steps.length - 1}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-mono font-semibold disabled:opacity-40"
          >
            Next Step →
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(0)}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-semibold"
          >
            Reset ↻
          </button>
        </div>
      </div>

      <div className="p-3 mb-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs font-mono text-blue-950">
        <strong>Step {currentStep + 1} of {steps.length}:</strong> {state.action}
      </div>

      {/* Active Min-Heap Queue */}
      <div className="mb-5">
        <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-2">
          CURRENT MIN-HEAP ACTIVE NODES:
        </span>
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {state.activeQueue.map((item, i) => (
            <span
              key={i}
              className="px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 text-blue-900 font-bold"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Final Code Table (Revealed at end) */}
      <div>
        <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-2">
          HUFFMAN VARIABLE-LENGTH PREFIX CODES:
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 font-mono text-xs">
          {CODES.map((c) => (
            <div
              key={c.char}
              className={`p-3 rounded-xl border text-center ${
                currentStep === steps.length - 1 ? "border-emerald-300 bg-emerald-50 text-emerald-950" : "border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              <div className="font-bold text-sm text-slate-900 mb-0.5">'{c.char}'</div>
              <div className="text-[11px] text-slate-500">Freq: {c.freq}%</div>
              <div className="mt-1.5 px-2 py-0.5 rounded bg-white border border-slate-200 font-bold text-blue-700 text-xs">
                {currentStep === steps.length - 1 ? c.code : "..."}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── VISUALIZER 5: MINIMUM PLATFORMS ── */
function MinimumPlatformsVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);

  // Train timetable
  const arrivals = [900, 940, 950, 1100, 1500, 1800];
  const departures = [910, 1120, 1130, 1200, 1900, 2000];

  // Merge events into chronological order
  const events = [
    { time: 900, type: "ARRIVAL", train: "T1", delta: +1 },
    { time: 910, type: "DEPARTURE", train: "T1", delta: -1 },
    { time: 940, type: "ARRIVAL", train: "T2", delta: +1 },
    { time: 950, type: "ARRIVAL", train: "T3", delta: +1 },
    { time: 1100, type: "ARRIVAL", train: "T4", delta: +1 },
    { time: 1120, type: "DEPARTURE", train: "T2", delta: -1 },
    { time: 1130, type: "DEPARTURE", train: "T3", delta: -1 },
    { time: 1200, type: "DEPARTURE", train: "T4", delta: -1 },
    { time: 1500, type: "ARRIVAL", train: "T5", delta: +1 },
    { time: 1800, type: "ARRIVAL", train: "T6", delta: +1 },
    { time: 1900, type: "DEPARTURE", train: "T5", delta: -1 },
    { time: 2000, type: "DEPARTURE", train: "T6", delta: -1 },
  ];

  // Precompute history
  const history = useRef([]);
  history.current = (() => {
    const states = [];
    let currentPlat = 0;
    let maxPlat = 0;

    states.push({
      eventIndex: -1,
      currentPlat: 0,
      maxPlat: 0,
      decision: "Sorted all arrival and departure times chronologically. Two-pointer sweep initialized.",
    });

    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      currentPlat += ev.delta;
      maxPlat = Math.max(maxPlat, currentPlat);
      states.push({
        eventIndex: i,
        currentPlat,
        maxPlat,
        decision: `At ${ev.time} hrs: ${ev.type} of ${ev.train} (${ev.delta > 0 ? "+1 Platform" : "-1 Platform"}). Active trains in station: ${currentPlat}. Peak required: ${maxPlat}.`,
      });
    }
    return states;
  })();

  const state = history.current[Math.min(currentStep, history.current.length - 1)];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="font-mono text-sm font-bold text-slate-900">
            Interactive Minimum Platforms: Two-Pointer Chronological Sweep
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Arrival increases platforms by 1; Departure frees 1 platform. Max concurrent count is optimal.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.max(c - 1, 0))}
            disabled={currentStep === 0}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.min(c + 1, history.current.length - 1))}
            disabled={currentStep >= history.current.length - 1}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-mono font-semibold disabled:opacity-40"
          >
            Next Event →
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(0)}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-semibold"
          >
            Reset ↻
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono">
        <div>
          <span className="text-slate-500 block text-[10px]">CURRENT TRAINS IN STATION:</span>
          <span className="font-bold text-blue-700 text-base">{state.currentPlat}</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">MAX PLATFORMS NEEDED:</span>
          <span className="font-bold text-emerald-800 text-base">{state.maxPlat}</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">TOTAL EVENTS PROCESSED:</span>
          <span className="font-bold text-slate-800">
            {state.eventIndex + 1} / {events.length}
          </span>
        </div>
      </div>

      <div className="p-3 mb-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs font-mono text-blue-950">
        <strong>Event Log:</strong> {state.decision}
      </div>

      {/* Events Stream */}
      <div className="overflow-x-auto">
        <div className="flex gap-2 min-w-[650px] pb-2 font-mono text-xs">
          {events.map((ev, i) => {
            const isCurrent = state.eventIndex === i;
            const isProcessed = i <= state.eventIndex;

            let badgeStyle = "border-slate-200 bg-slate-50 text-slate-500";
            if (isCurrent) badgeStyle = "border-blue-500 bg-blue-50 text-blue-900 ring-2 ring-blue-300 font-bold";
            else if (isProcessed) {
              badgeStyle = ev.delta > 0 ? "border-emerald-300 bg-emerald-50 text-emerald-900" : "border-amber-300 bg-amber-50 text-amber-900";
            }

            return (
              <div key={i} className={`p-2.5 rounded-xl border shrink-0 text-center min-w-[76px] ${badgeStyle}`}>
                <div className="text-[10px] text-slate-400">{ev.time}</div>
                <div className="font-bold my-0.5">{ev.train}</div>
                <div className="text-[9px] font-bold">
                  {ev.delta > 0 ? "+1 Arr" : "-1 Dep"}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── VISUALIZER 6: JUMP GAME (GREEDY BOUNDARY) ── */
function JumpGameVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);
  const nums = [2, 3, 1, 1, 4];

  // Precompute Jump Game state progression
  const history = useRef([]);
  history.current = (() => {
    const states = [];
    let maxReach = 0;
    let jumps = 0;
    let curEnd = 0;

    states.push({
      i: -1,
      maxReach: 0,
      curEnd: 0,
      jumps: 0,
      decision: "Initial state: Start at index 0. Aim to reach the last index (index 4).",
    });

    for (let i = 0; i < nums.length; i++) {
      if (i > maxReach) {
        states.push({
          i,
          maxReach,
          curEnd,
          jumps,
          decision: `STUCK at index ${i}: Current max reach ${maxReach} < ${i}. Cannot proceed further!`,
          failed: true,
        });
        break;
      }
      maxReach = Math.max(maxReach, i + nums[i]);

      if (i < nums.length - 1 && i === curEnd) {
        jumps++;
        curEnd = maxReach;
        states.push({
          i,
          maxReach,
          curEnd,
          jumps,
          decision: `Index ${i}: Reached current jump boundary. Commit Jump #${jumps}. New horizon expanded to index ${curEnd}.`,
        });
      } else {
        states.push({
          i,
          maxReach,
          curEnd,
          jumps,
          decision: `Index ${i} (jump power ${nums[i]}): Potential reach updated to max(${maxReach}, ${i + nums[i]}) = ${maxReach}.`,
        });
      }
    }
    return states;
  })();

  const state = history.current[Math.min(currentStep, history.current.length - 1)];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="font-mono text-sm font-bold text-slate-900">
            Interactive Jump Game: Greedy Horizon Expansion
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Track current index vs. maximum reachable index. Expand jump horizons greedily.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.max(c - 1, 0))}
            disabled={currentStep === 0}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.min(c + 1, history.current.length - 1))}
            disabled={currentStep >= history.current.length - 1}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-mono font-semibold disabled:opacity-40"
          >
            Next Step →
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(0)}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-semibold"
          >
            Reset ↻
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono">
        <div>
          <span className="text-slate-500 block text-[10px]">CURRENT SCAN INDEX:</span>
          <span className="font-bold text-blue-700">Index {state.i >= 0 ? state.i : "None"}</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">FARTHEST REACHABLE:</span>
          <span className="font-bold text-emerald-700">Index {state.maxReach}</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">JUMPS COMMITTED:</span>
          <span className="font-bold text-purple-700">{state.jumps} Jumps</span>
        </div>
      </div>

      <div className="p-3 mb-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs font-mono text-blue-950">
        <strong>Status:</strong> {state.decision}
      </div>

      {/* Array Display */}
      <div className="grid grid-cols-5 gap-3 font-mono text-center">
        {nums.map((num, idx) => {
          const isCurrent = state.i === idx;
          const isWithinReach = idx <= state.maxReach;
          const isTarget = idx === nums.length - 1;

          let bg = "border-slate-200 bg-slate-50 text-slate-400";
          if (isCurrent) bg = "border-blue-600 bg-blue-50 text-blue-950 ring-2 ring-blue-300 font-bold";
          else if (isWithinReach) bg = "border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold";

          return (
            <div key={idx} className={`p-3.5 rounded-xl border ${bg}`}>
              <span className="text-[10px] text-slate-500 block mb-1">
                Idx {idx} {isTarget ? "(Target)" : ""}
              </span>
              <span className="text-xl font-bold">{num}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── VISUALIZER 7: GAS STATION CIRCUIT ── */
function GasStationVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);

  const gas = [1, 2, 3, 4, 5];
  const cost = [3, 4, 5, 1, 2];

  const history = useRef([]);
  history.current = (() => {
    const states = [];
    let tank = 0;
    let totalSurplus = 0;
    let startStation = 0;

    states.push({
      station: -1,
      tank: 0,
      totalSurplus: 0,
      startStation: 0,
      decision: "Initial: Gas = [1,2,3,4,5], Cost = [3,4,5,1,2]. Starting candidate = Station 0.",
    });

    for (let i = 0; i < gas.length; i++) {
      const diff = gas[i] - cost[i];
      tank += diff;
      totalSurplus += diff;

      if (tank < 0) {
        states.push({
          station: i,
          tank,
          totalSurplus,
          startStation: i + 1,
          decision: `Station ${i}: Gas (${gas[i]}) - Cost (${cost[i]}) = ${diff}. Tank drops to ${tank} (< 0). RESET starting candidate to Station ${i + 1}!`,
        });
        tank = 0;
      } else {
        states.push({
          station: i,
          tank,
          totalSurplus,
          startStation,
          decision: `Station ${i}: Gas (${gas[i]}) - Cost (${cost[i]}) = ${diff > 0 ? "+" + diff : diff}. Tank is ${tank} (>= 0). Valid continuation!`,
        });
      }
    }
    return states;
  })();

  const state = history.current[Math.min(currentStep, history.current.length - 1)];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="font-mono text-sm font-bold text-slate-900">
            Interactive Gas Station: Greedy Starting Station Reset
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Key insight: If station A cannot reach station B, no station between A and B can reach B either.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.max(c - 1, 0))}
            disabled={currentStep === 0}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.min(c + 1, history.current.length - 1))}
            disabled={currentStep >= history.current.length - 1}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-mono font-semibold disabled:opacity-40"
          >
            Next Step →
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(0)}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-semibold"
          >
            Reset ↻
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono">
        <div>
          <span className="text-slate-500 block text-[10px]">CURRENT CANDIDATE START:</span>
          <span className="font-bold text-purple-700 text-base">Station {state.startStation}</span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">CURRENT TANK BALANCE:</span>
          <span className={`font-bold text-base ${state.tank >= 0 ? "text-emerald-700" : "text-rose-700"}`}>
            {state.tank} units
          </span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">TOTAL SURPLUS:</span>
          <span className="font-bold text-slate-800 text-base">{state.totalSurplus} units</span>
        </div>
      </div>

      <div className="p-3 mb-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs font-mono text-blue-950">
        <strong>Observation:</strong> {state.decision}
      </div>

      {/* Stations Circular Grid */}
      <div className="grid grid-cols-5 gap-3 font-mono text-center text-xs">
        {gas.map((g, i) => {
          const c = cost[i];
          const isCurrent = state.station === i;
          const isCandidateStart = state.startStation === i;

          let cardStyle = "border-slate-200 bg-white text-slate-700";
          if (isCurrent) cardStyle = "border-blue-500 bg-blue-50 text-blue-950 ring-2 ring-blue-300 font-bold";
          else if (isCandidateStart) cardStyle = "border-purple-400 bg-purple-50 text-purple-950 font-bold";

          return (
            <div key={i} className={`p-3 rounded-xl border ${cardStyle}`}>
              <div className="font-bold text-sm mb-1">Station {i}</div>
              <div className="text-emerald-700 font-semibold">Gas: +{g}</div>
              <div className="text-rose-700 font-semibold">Cost: -{c}</div>
              <div className="mt-1 pt-1 border-t border-slate-100 text-[10px] text-slate-500">
                Net: {g - c > 0 ? "+" + (g - c) : g - c}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   4. C++ PRODUCTION IMPLEMENTATIONS (EDUCATIONAL EDITORIAL CODE)
   ========================================================================= */
const ACTIVITY_SELECTION_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Activity {
    int id;
    int start;
    int finish;
};

// Greedy choice: sort ascending by finish time
bool compareActivities(const Activity& a, const Activity& b) {
    return a.finish < b.finish;
}

vector<int> selectMaxActivities(vector<Activity>& activities) {
    sort(activities.begin(), activities.end(), compareActivities);
    vector<int> selected;

    if (activities.empty()) return selected;

    // Pick first activity with earliest finish time
    selected.push_back(activities[0].id);
    int lastFinish = activities[0].finish;

    // Iteratively inspect candidates
    for (size_t i = 1; i < activities.size(); ++i) {
        if (activities[i].start >= lastFinish) {
            selected.push_back(activities[i].id);
            lastFinish = activities[i].finish;
        }
    }
    return selected;
}`;

const FRACTIONAL_KNAPSACK_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Item {
    int value;
    int weight;
};

// Greedy criterion: sort descending by value-to-weight ratio
bool compareRatio(const Item& a, const Item& b) {
    double r1 = (double)a.value / a.weight;
    double r2 = (double)b.value / b.weight;
    return r1 > r2;
}

double fractionalKnapsack(int capacity, vector<Item>& items) {
    sort(items.begin(), items.end(), compareRatio);

    double totalValue = 0.0;
    int remainingCapacity = capacity;

    for (const auto& item : items) {
        if (remainingCapacity == 0) break;

        if (item.weight <= remainingCapacity) {
            // Take entire item
            remainingCapacity -= item.weight;
            totalValue += item.value;
        } else {
            // Take fraction of remaining capacity
            totalValue += item.value * ((double)remainingCapacity / item.weight);
            remainingCapacity = 0;
            break;
        }
    }
    return totalValue;
}`;

const JOB_SEQUENCING_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Job {
    char id;
    int deadline;
    int profit;
};

bool compareProfit(const Job& a, const Job& b) {
    return a.profit > b.profit;
}

pair<int, int> jobSequencing(vector<Job>& jobs, int n) {
    sort(jobs.begin(), jobs.end(), compareProfit);

    int maxDeadline = 0;
    for (const auto& j : jobs) maxDeadline = max(maxDeadline, j.deadline);

    vector<int> slot(maxDeadline + 1, -1);
    int jobCount = 0, totalProfit = 0;

    for (int i = 0; i < n; i++) {
        // Find latest available slot from deadline backwards
        for (int s = jobs[i].deadline; s > 0; s--) {
            if (slot[s] == -1) {
                slot[s] = i;
                jobCount++;
                totalProfit += jobs[i].profit;
                break;
            }
        }
    }
    return {jobCount, totalProfit};
}`;

const HUFFMAN_CPP = `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct HuffmanNode {
    char data;
    unsigned freq;
    HuffmanNode *left, *right;
    HuffmanNode(char d, unsigned f) : data(d), freq(f), left(nullptr), right(nullptr) {}
};

struct CompareNode {
    bool operator()(HuffmanNode* l, HuffmanNode* r) {
        return l->freq > r->freq; // Min-heap property
    }
};

HuffmanNode* buildHuffmanTree(const vector<char>& chars, const vector<int>& freqs) {
    priority_queue<HuffmanNode*, vector<HuffmanNode*>, CompareNode> minHeap;

    for (size_t i = 0; i < chars.size(); ++i) {
        minHeap.push(new HuffmanNode(chars[i], freqs[i]));
    }

    while (minHeap.size() > 1) {
        HuffmanNode* left = minHeap.top(); minHeap.pop();
        HuffmanNode* right = minHeap.top(); minHeap.pop();

        HuffmanNode* merged = new HuffmanNode('$', left->freq + right->freq);
        merged->left = left;
        merged->right = right;
        minHeap.push(merged);
    }
    return minHeap.top();
}`;

const MIN_PLATFORMS_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int findPlatform(vector<int>& arr, vector<int>& dep) {
    int n = arr.size();
    sort(arr.begin(), arr.end());
    sort(dep.begin(), dep.end());

    int platformsNeeded = 1, maxPlatforms = 1;
    int i = 1, j = 0;

    while (i < n && j < n) {
        // Train arrives before or when previous train leaves
        if (arr[i] <= dep[j]) {
            platformsNeeded++;
            i++;
        } else {
            platformsNeeded--;
            j++;
        }
        maxPlatforms = max(maxPlatforms, platformsNeeded);
    }
    return maxPlatforms;
}`;

const JUMP_GAME_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Jump Game I: Determine if last index is reachable (LeetCode #55)
bool canJump(const vector<int>& nums) {
    int maxReach = 0;
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        if (i > maxReach) return false;
        maxReach = max(maxReach, i + nums[i]);
        if (maxReach >= n - 1) return true;
    }
    return true;
}

// Jump Game II: Minimum jumps to reach end (LeetCode #45)
int jump(const vector<int>& nums) {
    int jumps = 0, currentEnd = 0, farthest = 0;
    for (size_t i = 0; i < nums.size() - 1; i++) {
        farthest = max(farthest, (int)i + nums[i]);
        if (i == currentEnd) {
            jumps++;
            currentEnd = farthest;
        }
    }
    return jumps;
}`;

const GAS_STATION_CPP = `#include <iostream>
#include <vector>
#include <numeric>
using namespace std;

// Gas Station (LeetCode #134)
int canCompleteCircuit(const vector<int>& gas, const vector<int>& cost) {
    int totalTank = 0;
    int currentTank = 0;
    int startStation = 0;

    for (size_t i = 0; i < gas.size(); i++) {
        int diff = gas[i] - cost[i];
        totalTank += diff;
        currentTank += diff;

        // If tank drops below 0, station cannot start valid circuit
        if (currentTank < 0) {
            startStation = i + 1;
            currentTank = 0;
        }
    }
    // If total gas >= total cost, a valid circuit is mathematically guaranteed
    return (totalTank >= 0) ? startStation : -1;
}`;

/* =========================================================================
   5. QUIZ QUESTIONS (EXACTLY 25 QUESTIONS)
   ========================================================================= */
const QUIZ_QUESTIONS = [
  {
    question: "What is the defining characteristic of a Greedy Algorithm?",
    options: [
      "It makes the locally optimal choice at each step hoping to reach a global optimum",
      "It tests all possible subsets and picks the maximum",
      "It stores all subproblems in a dynamic programming matrix",
      "It backtracks whenever a decision produces suboptimal output",
    ],
    answer: "It makes the locally optimal choice at each step hoping to reach a global optimum",
    explanation:
      "Greedy algorithms build solutions incrementally by committing irreversibly to the immediate best candidate at each decision point.",
  },
  {
    question: "Which two conditions are necessary for a greedy algorithm to guarantee an optimal solution?",
    options: [
      "Greedy-choice property and Optimal substructure",
      "Divide-and-conquer and Memoization",
      "Overlapping subproblems and Polynomial runtime",
      "Topological order and Negative cycle freedom",
    ],
    answer: "Greedy-choice property and Optimal substructure",
    explanation:
      "A greedy algorithm requires that a locally optimal choice is part of a global optimum (Greedy-choice) and remaining subproblems can be solved optimally (Optimal substructure).",
  },
  {
    question: "How does Greedy differ from Dynamic Programming (DP)?",
    options: [
      "Greedy makes an irreversible local choice immediately, while DP solves and compares overlapping subproblems",
      "Greedy is always slower than DP",
      "Greedy requires O(n²) space, while DP requires O(1)",
      "Greedy can solve all DP problems without proof",
    ],
    answer: "Greedy makes an irreversible local choice immediately, while DP solves and compares overlapping subproblems",
    explanation:
      "Greedy commits to a choice without reconsidering past decisions, whereas DP explores multiple possibilities by storing subproblem results in a table.",
  },
  {
    question: "In the Activity Selection Problem, what is the correct greedy criterion to maximize selected activities?",
    options: [
      "Pick activity with the earliest finish time",
      "Pick activity with the shortest duration",
      "Pick activity with the earliest start time",
      "Pick activity with the fewest conflicts",
    ],
    answer: "Pick activity with the earliest finish time",
    explanation:
      "Selecting the earliest finish time leaves the maximum possible remaining time for subsequent compatible activities.",
  },
  {
    question: "What proof technique shows that swapping the greedy choice with an element from an optimal solution never worsens it?",
    options: [
      "Exchange Argument",
      "Proof by Exhaustion",
      "Stays-Ahead Argument",
      "Master Theorem",
    ],
    answer: "Exchange Argument",
    explanation:
      "The Exchange Argument transforms an arbitrary optimal solution into the greedy solution one step at a time without reducing the objective value.",
  },
  {
    question: "Why does the greedy ratio approach work for Fractional Knapsack but FAIL for 0/1 Knapsack?",
    options: [
      "Because items in 0/1 Knapsack cannot be broken, leaving empty capacity that cannot be filled efficiently",
      "Because Fractional Knapsack uses a min-heap",
      "Because 0/1 Knapsack requires negative weights",
      "Because Fractional Knapsack has O(1) time complexity",
    ],
    answer: "Because items in 0/1 Knapsack cannot be broken, leaving empty capacity that cannot be filled efficiently",
    explanation:
      "In 0/1 Knapsack, taking an item with higher ratio may consume space that prevents packing two slightly lower ratio items that sum to greater total value.",
  },
  {
    question: "In Job Sequencing with Deadlines, into which time slot should a job be scheduled greedily?",
    options: [
      "The latest available slot before or at its deadline",
      "The earliest available slot at time 1",
      "The slot with the maximum number of conflicts",
      "Any random empty slot",
    ],
    answer: "The latest available slot before or at its deadline",
    explanation:
      "Scheduling a job as late as possible preserves earlier time slots for other jobs with tighter deadlines.",
  },
  {
    question: "In Huffman Coding, what property describes the codes generated for each character?",
    options: [
      "Prefix-free codes",
      "Fixed-length codes",
      "Postfix-free codes",
      "Palindromic codes",
    ],
    answer: "Prefix-free codes",
    explanation:
      "Huffman codes are prefix-free: no character's binary code is a prefix of another character's code, guaranteeing unambiguous decoding without delimiters.",
  },
  {
    question: "What data structure is used in Huffman Coding to repeatedly extract the two lowest-frequency nodes in O(log n) time?",
    options: [
      "Min-Priority Queue (Min-Heap)",
      "Stack",
      "Hash Table",
      "Circular Queue",
    ],
    answer: "Min-Priority Queue (Min-Heap)",
    explanation:
      "A min-heap permits O(log n) extraction of the two lowest frequency trees and O(log n) insertion of the merged composite node.",
  },
  {
    question: "What is the time complexity of Huffman Coding for n characters?",
    options: ["O(n log n)", "O(n²)", "O(n)", "O(2ⁿ)"],
    answer: "O(n log n)",
    explanation:
      "Building the tree involves n - 1 merges, with each heap operation taking O(log n), yielding an overall O(n log n) runtime.",
  },
  {
    question: "What is the optimal greedy algorithm to find the Minimum Platforms required for trains?",
    options: [
      "Sort arrivals and departures separately, then traverse with two pointers",
      "Check all pairs of trains for overlap in O(n²)",
      "Assign platforms using a 0/1 knapsack matrix",
      "Use Breadth-First Search on a train graph",
    ],
    answer: "Sort arrivals and departures separately, then traverse with two pointers",
    explanation:
      "Sorting both arrays chronologically and incrementing on arrival / decrementing on departure computes the peak simultaneous platform count in O(n log n).",
  },
  {
    question: "In Jump Game (LeetCode #55), what variable does the greedy algorithm track at every index?",
    options: [
      "The maximum index reachable so far",
      "The number of zeroes encountered",
      "The minimum value in the array",
      "The total sum of all previous jumps",
    ],
    answer: "The maximum index reachable so far",
    explanation:
      "At each index i, we verify i <= maxReach and greedily update maxReach = max(maxReach, i + nums[i]).",
  },
  {
    question: "In Jump Game II (LeetCode #45), when does the greedy algorithm increment the jump counter?",
    options: [
      "When the current index reaches the boundary of the current jump horizon (i == currentEnd)",
      "At every single index",
      "Only when reaching a value equal to 0",
      "When maxReach exceeds the array length",
    ],
    answer: "When the current index reaches the boundary of the current jump horizon (i == currentEnd)",
    explanation:
      "We delay committing to a jump until we reach the end of the current jump boundary, at which point we must take a jump and extend to the farthest observed horizon.",
  },
  {
    question: "In the Gas Station problem (LeetCode #134), why is the greedy reset 'start = i + 1' valid when tank < 0?",
    options: [
      "No station between the original start and i could reach i either, because starting tank was >= 0",
      "Because gas stations are sorted in ascending order",
      "Because cost is guaranteed to be 0 at station i + 1",
      "Because tank resets to INT_MAX",
    ],
    answer: "No station between the original start and i could reach i either, because starting tank was >= 0",
    explanation:
      "If station A cannot reach B, any intermediate station K accumulated less or equal gas than starting at A. Thus no station between A and B can reach B either.",
  },
  {
    question: "Which of the following Minimum Spanning Tree (MST) algorithms is greedy?",
    options: [
      "Both Kruskal's and Prim's algorithms",
      "Only Kruskal's algorithm",
      "Only Prim's algorithm",
      "Neither; both use Dynamic Programming",
    ],
    answer: "Both Kruskal's and Prim's algorithms",
    explanation:
      "Kruskal's algorithm greedily adds the lightest edge that does not form a cycle; Prim's algorithm greedily adds the lightest edge connecting the tree to a new vertex.",
  },
  {
    question: "Why does Dijkstra's Algorithm fail when edges have negative weights?",
    options: [
      "Its greedy choice assumes once a node is settled, its shortest distance cannot decrease",
      "Because priority queues cannot hold negative numbers",
      "Because adjacency lists crash on negative weights",
      "Because graphs with negative edges cannot have paths",
    ],
    answer: "Its greedy choice assumes once a node is settled, its shortest distance cannot decrease",
    explanation:
      "Dijkstra permanently finalizes distances upon extraction from the min-heap. A negative edge encountered later could invalidate that finalized distance.",
  },
  {
    question: "Under which condition does the standard Greedy algorithm for Coin Change (largest coin first) guarantee an optimal solution?",
    options: [
      "When the coin denominations form a canonical system (like standard US/Euro currency)",
      "For any arbitrary set of positive coin denominations",
      "Only when denominations are all prime numbers",
      "When coin values are sorted in ascending order",
    ],
    answer: "When the coin denominations form a canonical system (like standard US/Euro currency)",
    explanation:
      "Greedy coin change fails for non-canonical coin systems (e.g., coins {1, 3, 4} for amount 6 yields 4+1+1 = 3 coins, whereas 3+3 = 2 coins is optimal).",
  },
  {
    question: "In the 'Assign Cookies' problem (LeetCode #455), what is the optimal greedy strategy?",
    options: [
      "Sort both children's greed factors and cookie sizes, then satisfy the least greedy child first",
      "Give the largest cookie to the child with smallest greed factor",
      "Distribute cookies in random order",
      "Split cookies into fractional crumbs",
    ],
    answer: "Sort both children's greed factors and cookie sizes, then satisfy the least greedy child first",
    explanation:
      "Matching the smallest possible cookie that satisfies the least greedy child preserves larger cookies for greedier children.",
  },
  {
    question: "In 'Partition Labels' (LeetCode #763), what is the greedy choice used to partition the string?",
    options: [
      "Find the last occurrence index of each character and expand the partition boundary",
      "Split the string into equal halves",
      "Count vowel frequencies",
      "Reverse the string and split on spaces",
    ],
    answer: "Find the last occurrence index of each character and expand the partition boundary",
    explanation:
      "Each partition must extend to the maximum of the last occurrence indices of all characters seen within that partition.",
  },
  {
    question: "In 'Remove K Digits' (LeetCode #402), what greedy condition determines which digit to remove?",
    options: [
      "Remove the first digit that is greater than its immediate next digit",
      "Always remove the largest digit in the entire number",
      "Remove all zeroes first",
      "Remove odd digits first",
    ],
    answer: "Remove the first digit that is greater than its immediate next digit",
    explanation:
      "Higher-order digit positions have greater significance; replacing a larger digit with a smaller succeeding digit produces a smaller overall number.",
  },
  {
    question: "In 'Boats to Save People' (LeetCode #881), where each boat holds at most 2 people under weight limit, what is the greedy choice?",
    options: [
      "Pair the heaviest person with the lightest person if their sum <= limit; otherwise boat the heaviest alone",
      "Pair the two lightest people together first",
      "Put three people in every alternate boat",
      "Sort people in random order and pair adjacent",
    ],
    answer: "Pair the heaviest person with the lightest person if their sum <= limit; otherwise boat the heaviest alone",
    explanation:
      "The heaviest person must board a boat; the only one who can potentially share that boat is the lightest available person.",
  },
  {
    question: "What is the time complexity of the Fractional Knapsack algorithm for n items?",
    options: [
      "O(n log n) due to sorting by ratio",
      "O(n · W) where W is capacity",
      "O(2ⁿ)",
      "O(n²)",
    ],
    answer: "O(n log n) due to sorting by ratio",
    explanation:
      "Sorting n items by ratio takes O(n log n). The subsequent single pass to fill capacity takes O(n), giving O(n log n) total time.",
  },
  {
    question: "What common mistake occurs when attempting to solve 0/1 Knapsack with a greedy algorithm?",
    options: [
      "Assuming high ratio items must be included, leaving unused capacity that results in suboptimal profit",
      "Sorting items in descending order of profit",
      "Using double precision for weights",
      "Failing to handle negative items",
    ],
    answer: "Assuming high ratio items must be included, leaving unused capacity that results in suboptimal profit",
    explanation:
      "Because items cannot be split, a greedy selection can leave capacity that cannot accommodate high-value remaining items, failing to match DP's global optimal solution.",
  },
  {
    question: "What is the 'Stays-Ahead' proof argument for greedy algorithms?",
    options: [
      "Showing that at every step k, the greedy partial solution is at least as good as any competing solution",
      "Proving that the algorithm runs faster than DP",
      "Showing that the number of states is polynomial",
      "Showing that the call stack never overflows",
    ],
    answer: "Showing that at every step k, the greedy partial solution is at least as good as any competing solution",
    explanation:
      "By mathematical induction, proving that the greedy choice remains ahead of or tied with any other feasible partial solution at every step guarantees final optimality.",
  },
  {
    question: "Why does the Traveling Salesperson Problem (TSP) fail when solved with the Nearest Neighbor greedy heuristic?",
    options: [
      "Early greedy choices can force the tour into catastrophic, extremely expensive final return edges",
      "Because TSP graphs cannot have weights",
      "Because Nearest Neighbor requires O(n!) memory",
      "Because TSP is an unweighted graph problem",
    ],
    answer: "Early greedy choices can force the tour into catastrophic, extremely expensive final return edges",
    explanation:
      "Greedily visiting the nearest unvisited city at each step leaves the final unvisited cities far apart, forcing huge penalty edges to complete the cycle.",
  },
];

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
            Review the sections above and retake the quiz — aim for 80%+ to master Greedy Algorithms!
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
   6. TOP INTERVIEW QUESTIONS (ACCORDION)
   ========================================================================= */
const INTERVIEW_QUESTIONS = [
  {
    num: 1,
    title: "What is a greedy algorithm, and how do you prove its correctness?",
    answer:
      "A greedy algorithm makes the locally optimal choice at each step without reconsidering. Correctness is proven using: (1) The Exchange Argument, which shows any hypothetical optimal solution can be converted to include the greedy choice without loss of quality, or (2) The Stays-Ahead Argument, proving that after k steps, the greedy partial solution is at least as good as any competitor.",
  },
  {
    num: 2,
    title: "Why does the Greedy ratio strategy fail for 0/1 Knapsack?",
    answer:
      "Because items cannot be fractionally divided. Taking an item with a high value-to-weight ratio may consume capacity while leaving a gap too small for another high-value item. Dynamic Programming is needed because it considers the combinatorial choice of taking vs. skipping each whole item.",
  },
  {
    num: 3,
    title: "Explain the Activity Selection Problem and why sorting by finish time works.",
    answer:
      "Given n activities with start and finish times, we want to maximize the count of non-overlapping activities. Sorting by finish time ensures we free up the timeline as early as possible for subsequent candidates. By mathematical induction, picking the earliest finishing compatible activity always leaves maximum remaining time.",
  },
  {
    num: 4,
    title: "How does Job Sequencing with Deadlines achieve maximum profit?",
    answer:
      "Sort jobs by descending profit. For each job, schedule it in the latest possible open slot before or on its deadline. This greedy choice reserves earlier slots for jobs with tighter deadlines, maximizing both feasibility and total profit in O(n²), or O(n log n) using Disjoint Set Union (DSU).",
  },
  {
    num: 5,
    title: "Why is Huffman Coding optimal for lossless data compression?",
    answer:
      "Huffman repeatedly merges the two lowest-frequency trees using a min-heap, placing high-frequency characters closer to the root (shorter binary codes) and low-frequency characters deeper in the tree (longer codes). The resulting tree is strictly prefix-free and minimizes the weighted path length Σ(freq_i × depth_i).",
  },
  {
    num: 6,
    title: "How does the Minimum Platforms algorithm work in O(n log n)?",
    answer:
      "Sort arrival and departure times separately. Use two pointers i and j. If arrival[i] <= departure[j], a new train has arrived before an existing train left, requiring an additional platform (count++). Otherwise, a train departed (count--). The maximum count reached across the sweep is the minimum platforms required.",
  },
  {
    num: 7,
    title: "Explain the Greedy insight in Jump Game (LeetCode #55).",
    answer:
      "Maintain a single variable `maxReach = 0`. Iterate through indices. If i > maxReach, index i is unreachable, returning false immediately. Otherwise, update `maxReach = max(maxReach, i + nums[i])`. If maxReach >= n - 1, the end is reachable. It runs in optimal O(n) time and O(1) space.",
  },
  {
    num: 8,
    title: "How does the Gas Station problem (LeetCode #134) use Greedy reset?",
    answer:
      "If the sum of all gas is less than the sum of all cost, the trip is impossible (-1). Otherwise, an answer is guaranteed. We maintain `tank += gas[i] - cost[i]`. If tank drops below 0 at station i, no station between start and i can complete the circuit because starting at any of them would yield an even smaller tank. We reset `start = i + 1` and `tank = 0`.",
  },
  {
    num: 9,
    title: "Compare Greedy vs Dynamic Programming across decision philosophy.",
    answer:
      "Greedy makes a single, irreversible local decision per step based on current data and never revises it. Dynamic Programming evaluates multiple candidate transitions per state, stores subproblem answers in memory, and constructs the global optimum by comparing all valid sub-path combinations.",
  },
  {
    num: 10,
    title: "Why are Prim's and Kruskal's MST algorithms considered greedy?",
    answer:
      "Both rely on the Cut Property of minimum spanning trees. Kruskal's algorithm greedily chooses the overall cheapest edge across the graph that does not form a cycle. Prim's algorithm greedily chooses the cheapest edge connecting the growing tree to an external vertex. Both greedy choices are guaranteed safe by the Cut Property.",
  },
];

/* =========================================================================
   7. LEETCODE PROBLEMS
   ========================================================================= */
const LEETCODE_DATA = [
  { num: 55, title: "Jump Game", diff: "Medium", tag: "Greedy Reach", slug: "jump-game" },
  { num: 45, title: "Jump Game II", diff: "Medium", tag: "Horizon Expansion", slug: "jump-game-ii" },
  { num: 134, title: "Gas Station", diff: "Medium", tag: "Circular Greedy", slug: "gas-station" },
  { num: 435, title: "Non-overlapping Intervals", diff: "Medium", tag: "Intervals", slug: "non-overlapping-intervals" },
  { num: 452, title: "Minimum Arrows to Burst Balloons", diff: "Medium", tag: "Intervals", slug: "minimum-number-of-arrows-to-burst-balloons" },
  { num: 763, title: "Partition Labels", diff: "Medium", tag: "Last Index", slug: "partition-labels" },
  { num: 135, title: "Candy", diff: "Hard", tag: "Two-Pass Greedy", slug: "candy" },
  { num: 455, title: "Assign Cookies", diff: "Easy", tag: "Two Pointers", slug: "assign-cookies" },
  { num: 402, title: "Remove K Digits", diff: "Medium", tag: "Monotonic Greedy", slug: "remove-k-digits" },
  { num: 881, title: "Boats to Save People", diff: "Medium", tag: "Two Pointers", slug: "boats-to-save-people" },
  { num: 621, title: "Task Scheduler", diff: "Medium", tag: "Frequency Bucket", slug: "task-scheduler" },
  { num: 860, title: "Lemonade Change", diff: "Easy", tag: "Greedy Cashier", slug: "lemonade-change" },
];

/* =========================================================================
   8. QUICK REVISION CHEATSHEET DATA
   ========================================================================= */
const REVISION_DATA = [
  "Greedy = Make the locally optimal choice at every decision point; never look back or reconsider.",
  "Two Prerequisites: (1) Greedy-Choice Property (local opt in global opt) + (2) Optimal Substructure.",
  "Correctness Proofs: Use Exchange Argument (swap without loss) or Stays-Ahead induction.",
  "Activity Selection: Sort by earliest FINISH time -> O(n log n). Leaves maximum room for remaining tasks.",
  "Fractional Knapsack: Sort by value/weight ratio (v/w) descending -> O(n log n). Greedy works because items divide.",
  "0/1 Knapsack Warning: Greedy ratio FAILS because items cannot be split. Dynamic Programming is required.",
  "Job Sequencing: Sort by profit descending. Place each job in latest available slot <= deadline.",
  "Huffman Coding: Merge two lowest-frequency nodes in min-heap -> O(n log n). Generates optimal prefix-free codes.",
  "Minimum Platforms: Sort arrival and departure separately; sweep chronologically with two pointers O(n log n).",
  "Jump Game: Track maxReach = max(maxReach, i + nums[i]). Fails if i > maxReach. Runs in O(n) time, O(1) space.",
  "Gas Station: If total gas < total cost, return -1. Reset candidate start to i+1 whenever running tank drops < 0.",
  "Dijkstra's is greedy: Fails on negative edge weights because settlement assumptions are permanently finalized.",
];

/* =========================================================================
   9. JUMP TO SECTION NAVIGATION LINKS
   ========================================================================= */
const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Greedy vs DP", "#greedy-vs-dp"],
  ["Greedy Choice", "#greedy-choice"],
  ["Optimal Substructure", "#optimal-substructure"],
  ["Proof Techniques", "#proofs"],
  ["Recognition", "#recognition"],
  ["10-Step Framework", "#framework"],
  ["Activity Selection", "#activity-selection"],
  ["Fractional Knapsack", "#fractional-knapsack"],
  ["0/1 Knapsack Warning", "#knapsack-warning"],
  ["Job Sequencing", "#job-sequencing"],
  ["Huffman Coding", "#huffman-coding"],
  ["Minimum Platforms", "#minimum-platforms"],
  ["Interval Patterns", "#interval-patterns"],
  ["Array & String Patterns", "#array-string-patterns"],
  ["Jump Game Visualizer", "#jump-game-vis"],
  ["Gas Station Visualizer", "#gas-station-vis"],
  ["MST & Shortest Paths", "#mst-dijkstra"],
  ["Master Comparison", "#comparison-table"],
  ["When Greedy Fails", "#when-greedy-fails"],
  ["Common Mistakes", "#common-mistakes"],
  ["C++ Code", "#cpp-code"],
  ["Complexity", "#complexity"],
  ["Quiz", "#quiz"],
  ["Interview Questions", "#interview"],
  ["LeetCode Problems", "#leetcode"],
  ["Quick Revision", "#revision"],
];

/* =========================================================================
   10. MAIN COMPONENT: GREEDY ALGORITHMS MODULE
   ========================================================================= */
export default function GreedyAlgorithms() {
  const navigate = useNavigate();
  const [openQIds, setOpenQIds] = useState(new Set(["q-1"]));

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
              <span>LOCALLY OPTIMAL CHOICES</span>
            </div>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 20
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Greedy Algorithms
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-4xl leading-relaxed font-sans">
            A greedy algorithm constructs a solution step-by-step by committing to the locally best
            feasible choice at each decision point. When supported by the greedy-choice property and
            optimal substructure, these immediate, irreversible decisions yield globally optimal
            polynomial solutions.
          </p>

          <div className="flex flex-wrap gap-2.5 mt-5">
            <Badge color="blue">Greedy-Choice Property</Badge>
            <Badge color="green">Optimal Substructure</Badge>
            <Badge color="purple">Exchange Argument</Badge>
            <Badge color="amber">Single-Pass Irreversible</Badge>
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

        {/* ── 01. OVERVIEW & FUNDAMENTALS ── */}
        <Section id="overview">
          <SectionTitle marker="01. CONCEPTUAL FOUNDATION">
            What is a Greedy Algorithm?
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              A <strong>Greedy Algorithm</strong> solves optimization problems by building an answer piece
              by piece. At every step, it evaluates candidate options and picks the one that appears best
              at that immediate moment, without evaluating future cascading implications or backtracking
              on previous choices.
            </p>
            <p>
              Consider a simple intuitive cashier dispensing change with denominations of $25¢, $10¢, $5¢,
              and $1¢. To make 36¢ using minimum coins, the cashier greedily hands over the largest coin
              that does not exceed 36¢ ($25¢, leaving 11¢), then the next largest ($10¢, leaving 1¢), and
              finally $1¢. Total coins: 3. For canonical currency, this local greediness produces a provably
              global optimum.
            </p>
            <div className="my-5 p-4 rounded-xl border border-slate-200 bg-white font-mono text-xs sm:text-sm text-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
              <span className="font-bold text-blue-700">1. Inspect Candidates</span>
              <span>→</span>
              <span className="font-bold text-emerald-700">2. Pick Best Local Choice</span>
              <span>→</span>
              <span className="font-bold text-purple-700">3. Check Feasibility</span>
              <span>→</span>
              <span className="font-bold text-amber-800">4. Irreversibly Commit</span>
              <span>→</span>
              <span className="font-bold text-rose-700">5. Reduce Problem</span>
            </div>
          </div>
        </Section>

        {/* ── 02. GREEDY VS DYNAMIC PROGRAMMING ── */}
        <Section id="greedy-vs-dp">
          <SectionTitle marker="02. PARADIGM COMPARISON">
            Greedy vs. Dynamic Programming
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Both Greedy and Dynamic Programming solve optimization problems with optimal substructure,
              but their decision philosophies diverge fundamentally:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
              <div className="p-5 rounded-2xl border border-blue-200 bg-blue-50/40 font-sans">
                <span className="text-xs font-mono font-bold text-blue-800 uppercase block mb-1">
                  GREEDY ALGORITHM
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-blue-950 mt-3 list-disc pl-4">
                  <li>Makes a single, irrevocable choice at each step.</li>
                  <li>Never reconsiders or revisits past decisions.</li>
                  <li>Does not store states or table entries; operates top-down.</li>
                  <li>Fast and lightweight, typically O(n log n) or O(n).</li>
                  <li>Requires a rigorous mathematical proof of correctness.</li>
                </ul>
              </div>

              <div className="p-5 rounded-2xl border border-purple-200 bg-purple-50/40 font-sans">
                <span className="text-xs font-mono font-bold text-purple-800 uppercase block mb-1">
                  DYNAMIC PROGRAMMING
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-purple-950 mt-3 list-disc pl-4">
                  <li>Evaluates multiple candidate choices per state.</li>
                  <li>Stores overlapping subproblem solutions in memory.</li>
                  <li>Combines sub-solutions bottom-up (or top-down memoization).</li>
                  <li>Guarantees optimality across all valid sub-paths.</li>
                  <li>Essential when local greediness cannot be proven optimal.</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 03. GREEDY CHOICE PROPERTY ── */}
        <Section id="greedy-choice">
          <SectionTitle marker="03. CORE PROPERTY 1">
            The Greedy-Choice Property
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              The <strong>Greedy-Choice Property</strong> states that a globally optimal solution can be
              arrived at by making a locally optimal choice. When considering which option to select,
              we choose the candidate that appears best under the greedy metric, commit to it, and solve
              the remaining subproblem.
            </p>
            <TipBox title="Why Greedy Choice Must Be Proven">
              Just because a choice feels intuitive or 'obviously best' does NOT make it optimal! For
              example, in 0/1 Knapsack, picking the item with the highest value-to-weight ratio feels
              greedy and smart, but fails completely. You must always verify the greedy choice property
              using a proof technique.
            </TipBox>
          </div>
        </Section>

        {/* ── 04. OPTIMAL SUBSTRUCTURE ── */}
        <Section id="optimal-substructure">
          <SectionTitle marker="04. CORE PROPERTY 2">
            Optimal Substructure
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              A problem exhibits <strong>Optimal Substructure</strong> if an optimal solution to the
              overall problem contains optimal solutions to its subproblems.
            </p>
            <p>
              In greedy algorithms, after making the greedy choice, the remaining subproblem is smaller
              but of the exact same structure. If we combine our greedy choice with the optimal solution
              to the remaining subproblem, we achieve the global optimum.
            </p>
          </div>
        </Section>

        {/* ── 05. PROOF TECHNIQUES ── */}
        <Section id="proofs">
          <SectionTitle marker="05. MATHEMATICAL RIGOR">
            Greedy Correctness Proof Techniques
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Because greedy algorithms are deceptively prone to heuristic traps, interviewers expect
              you to outline one of two formal proof paradigms:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
              <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs font-sans">
                <span className="font-mono text-xs font-bold text-blue-700 block mb-1">
                  1. THE EXCHANGE ARGUMENT
                </span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                  Assume there exists an optimal solution <em>O</em> that differs from the greedy
                  solution <em>G</em>. Identify the first choice where they diverge. Show that swapping
                  the choice in <em>O</em> with the greedy choice from <em>G</em> results in a solution
                  that is at least as good as <em>O</em>. Repeating this exchange converts <em>O</em> into{" "}
                  <em>G</em> without loss of quality.
                </p>
                <div className="p-2.5 rounded bg-blue-50 border border-blue-200 text-xs font-mono text-blue-900">
                  Used for: Activity Selection, Fractional Knapsack, Job Sequencing.
                </div>
              </div>

              <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-2xs font-sans">
                <span className="font-mono text-xs font-bold text-emerald-700 block mb-1">
                  2. THE STAYS-AHEAD ARGUMENT
                </span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                  Define a measurable progress metric (e.g. finish time or total capacity used). Using
                  mathematical induction on step <em>k</em>, prove that the greedy algorithm is at
                  least as advanced as any competing partial solution. Because greedy stays ahead at
                  every step, its final output cannot be beaten.
                </p>
                <div className="p-2.5 rounded bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-900">
                  Used for: Minimum Platforms, Interval Scheduling, Jump Game.
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 06. HOW TO RECOGNIZE GREEDY PROBLEMS ── */}
        <Section id="recognition">
          <SectionTitle marker="06. PATTERN RECOGNITION">
            How to Recognize a Greedy Problem
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              In interviews, look for these architectural signals that strongly hint at a greedy approach:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-4 font-mono text-xs">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-blue-700 block mb-1">Extreme Adjectives</span>
                "Maximum number of non-overlapping", "Minimum platforms", "Earliest completion".
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-blue-700 block mb-1">Sortable Candidates</span>
                Elements have natural sort keys (finish times, ratios, deadlines, weights).
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-blue-700 block mb-1">Irreversible Decision</span>
                Once an item or activity is assigned, future steps never require revoking it.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 07. 10-STEP FRAMEWORK ── */}
        <Section id="framework">
          <SectionTitle marker="07. INTERVIEW METHODOLOGY">
            The 10-Step Greedy Problem-Solving Framework
          </SectionTitle>
          <div className="space-y-2.5 my-4">
            {[
              ["STEP 1", "Identify the objective (maximize profit, minimize count, reduce total latency)."],
              ["STEP 2", "Identify the candidate pool (activities, items, characters, train intervals)."],
              ["STEP 3", "Define the candidate greedy criterion (earliest finish, highest ratio, largest profit)."],
              ["STEP 4", "Formulate a sort or priority queue order based on your criterion."],
              ["STEP 5", "Verify feasibility constraints at each decision (no overlap, capacity >= 0)."],
              ["STEP 6", "Make the locally optimal choice and irrevocably commit to it."],
              ["STEP 7", "Reduce the remaining problem size by updating state variables."],
              ["STEP 8", "Iterate until all candidates or resources are exhausted."],
              ["STEP 9", "Confirm correctness via Exchange or Stays-Ahead reasoning."],
              ["STEP 10", "Analyze time complexity (typically dominated by O(n log n) sorting)."],
            ].map(([st, desc], i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 bg-white hover:border-blue-300 transition-colors"
              >
                <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-1 rounded shrink-0">
                  {st}
                </span>
                <span className="text-xs sm:text-sm text-slate-700 font-sans font-medium">{desc}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 08. ACTIVITY SELECTION ── */}
        <Section id="activity-selection">
          <SectionTitle marker="08. CLASSIC ALGORITHM 1">
            Activity Selection Problem
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Given <em>n</em> activities with start times <code>s[i]</code> and finish times{" "}
              <code>f[i]</code>, select the maximum number of mutually compatible activities that can be
              executed on a single shared resource.
            </p>
            <p>
              <strong>Greedy Criterion:</strong> Sort all activities by ascending finish time. Pick the
              activity with the earliest finish time. Then inspect candidates sequentially, accepting
              any activity whose start time is greater than or equal to the last chosen activity's finish time.
            </p>
            <ActivitySelectionVisualizer />
          </div>
        </Section>

        {/* ── 09. FRACTIONAL KNAPSACK ── */}
        <Section id="fractional-knapsack">
          <SectionTitle marker="09. CLASSIC ALGORITHM 2">
            Fractional Knapsack Problem
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Unlike the 0/1 Knapsack problem where items must be taken whole or left behind, in{" "}
              <strong>Fractional Knapsack</strong> we can divide items into any continuous fractional amount.
            </p>

            <FormulaDisplay
              vars={[
                ["v[i]", "Total value of item i"],
                ["w[i]", "Total weight of item i"],
                ["r[i] = v[i] / w[i]", "Value density / ratio of profit per unit weight"],
              ]}
              formula="r[i] = v[i] / w[i]"
              explanation="By sorting items descending by ratio r[i], we consume capacity with the highest profit density first. If the knapsack cannot fit the full item, we take the exact remaining fraction."
            />

            <FractionalKnapsackVisualizer />
          </div>
        </Section>

        {/* ── 10. 0/1 KNAPSACK WARNING ── */}
        <Section id="knapsack-warning">
          <SectionTitle marker="10. CRITICAL COUNTEREXAMPLE">
            The 0/1 Knapsack Greedy Trap
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <WarningBox title="Why Greedy Ratio Fails for 0/1 Knapsack">
              Consider a knapsack of capacity <strong>W = 50</strong> and three items:
              <br />
              • Item 1: Value $60, Weight 10 (Ratio = 6.0 $/kg)
              <br />
              • Item 2: Value $100, Weight 20 (Ratio = 5.0 $/kg)
              <br />
              • Item 3: Value $120, Weight 30 (Ratio = 4.0 $/kg)
              <br /><br />
              <strong>Greedy Choice (Ratio):</strong> Takes Item 1 ($60, 10kg), then Item 2 ($100, 20kg). Remaining capacity = 20kg. Item 3 (30kg) does not fit! Total Value = <strong>$160</strong>.
              <br /><br />
              <strong>Optimal Solution (DP):</strong> Takes Item 2 ($100, 20kg) + Item 3 ($120, 30kg) = 50kg exactly! Total Value = <strong>$220</strong>!
              <br /><br />
              Greedy leaves 20kg of wasted capacity that cannot be filled, producing an inferior result.
            </WarningBox>
          </div>
        </Section>

        {/* ── 11. JOB SEQUENCING WITH DEADLINES ── */}
        <Section id="job-sequencing">
          <SectionTitle marker="11. CLASSIC ALGORITHM 3">
            Job Sequencing with Deadlines
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Each job takes 1 unit of time to complete, has an integer deadline <em>d</em>, and earns a
              profit <em>p</em> if completed on or before its deadline. Only one job can be executed at
              any unit time slot.
            </p>
            <p>
              <strong>Greedy Strategy:</strong> Sort jobs by descending profit. For each job, schedule it
              in the <em>latest possible open slot</em> before its deadline. This leaves earlier slots free
              for other jobs with more restrictive deadlines.
            </p>
            <JobSequencingVisualizer />
          </div>
        </Section>

        {/* ── 12. HUFFMAN CODING ── */}
        <Section id="huffman-coding">
          <SectionTitle marker="12. CLASSIC ALGORITHM 4">
            Huffman Coding & Data Compression
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Huffman coding is a greedy lossless data compression algorithm. Instead of using fixed 8-bit
              ASCII codes for all characters, it assigns shorter bit strings to frequent characters and
              longer bit strings to rare characters.
            </p>
            <HuffmanVisualizer />
          </div>
        </Section>

        {/* ── 13. MINIMUM PLATFORMS ── */}
        <Section id="minimum-platforms">
          <SectionTitle marker="13. CLASSIC ALGORITHM 5">
            Minimum Platforms Problem
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Given arrival and departure schedules for trains, find the minimum number of platforms
              required at the railway station so that no train is forced to wait.
            </p>
            <MinimumPlatformsVisualizer />
          </div>
        </Section>

        {/* ── 14. INTERVAL PATTERNS ── */}
        <Section id="interval-patterns">
          <SectionTitle marker="14. ALGORITHMIC PATTERNS">
            Interval Greedy Patterns
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Interval problems frequently utilize greedy strategies, but the sorting dimension dictates
              correctness:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4 font-mono text-xs">
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-blue-700 block mb-1">Earliest Finish Time</span>
                Use for: Max non-overlapping intervals (LeetCode #435). Frees resource earliest.
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-emerald-700 block mb-1">Earliest Start Time</span>
                Use for: Minimum arrows to burst balloons (LeetCode #452), Merge Intervals.
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-purple-700 block mb-1">Interval Partitioning</span>
                Use for: Meeting Rooms II (Min conference rooms needed). Uses Min-Heap on end times.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 15. ARRAY & STRING GREEDY PATTERNS ── */}
        <Section id="array-string-patterns">
          <SectionTitle marker="15. CORE PATTERNS">
            Array & String Greedy Patterns
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Many of the most popular interview questions exploit local invariants on arrays:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-3 font-sans text-xs sm:text-sm">
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <h4 className="font-mono font-bold text-slate-900 mb-1">Candy (LeetCode #135)</h4>
                <p className="text-slate-600">
                  Two-pass greedy: Left-to-right pass ensures higher rated children get more than left neighbor.
                  Right-to-left pass ensures higher rated children get more than right neighbor. Take max.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <h4 className="font-mono font-bold text-slate-900 mb-1">Remove K Digits (LeetCode #402)</h4>
                <p className="text-slate-600">
                  Monotonic stack greedy: Whenever current digit is smaller than the previous digit, pop the
                  previous digit. Higher-order digits have the greatest weight on value.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <h4 className="font-mono font-bold text-slate-900 mb-1">Partition Labels (LeetCode #763)</h4>
                <p className="text-slate-600">
                  Record last occurrence index of each character. Greedily expand current boundary to the
                  maximum last occurrence of all characters seen so far.
                </p>
              </div>
              <div className="p-4 rounded-xl border border-slate-200 bg-white">
                <h4 className="font-mono font-bold text-slate-900 mb-1">Boats to Save People (LeetCode #881)</h4>
                <p className="text-slate-600">
                  Sort weights. Two pointers: pair heaviest person with lightest person if sum fits;
                  otherwise heaviest must take boat alone.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 16. JUMP GAME VISUALIZER ── */}
        <Section id="jump-game-vis">
          <SectionTitle marker="16. LIVE SIMULATION">
            Interactive Jump Game Simulator
          </SectionTitle>
          <JumpGameVisualizer />
        </Section>

        {/* ── 17. GAS STATION VISUALIZER ── */}
        <Section id="gas-station-vis">
          <SectionTitle marker="17. LIVE SIMULATION">
            Interactive Gas Station Circuit Simulator
          </SectionTitle>
          <GasStationVisualizer />
        </Section>

        {/* ── 18. MST & SHORTEST PATHS CONNECTION ── */}
        <Section id="mst-dijkstra">
          <SectionTitle marker="18. GRAPH CONNECTIONS">
            Greedy in Graphs: MST & Shortest Paths
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Two of computer science's most famous graph algorithms are greedy at their core:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
              <div className="p-5 rounded-2xl border border-slate-200 bg-white">
                <h4 className="font-mono font-bold text-sm text-slate-900 mb-2">Minimum Spanning Trees</h4>
                <p className="text-xs sm:text-sm text-slate-600 mb-4">
                  Kruskal's sorts edges by weight and greedily merges components via DSU. Prim's grows a tree
                  by greedily picking the lightest edge crossing the cut.
                </p>
                <Link
                  to="/mst"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-blue-700 hover:text-blue-900"
                >
                  Explore Dedicated MST Module →
                </Link>
              </div>
              <div className="p-5 rounded-2xl border border-slate-200 bg-white">
                <h4 className="font-mono font-bold text-sm text-slate-900 mb-2">Dijkstra's Algorithm</h4>
                <p className="text-xs sm:text-sm text-slate-600 mb-4">
                  Greedily extracts the closest unsettled vertex from a min-heap. Correctness strictly requires
                  non-negative edge weights so settled distances never decrease.
                </p>
                <Link
                  to="/dijkstra"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-blue-700 hover:text-blue-900"
                >
                  Explore Dedicated Dijkstra Module →
                </Link>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 19. MASTER COMPARISON TABLE ── */}
        <Section id="comparison-table">
          <SectionTitle marker="19. COMPREHENSIVE MATRIX">
            Greedy vs. Dynamic Programming Master Comparison
          </SectionTitle>
          <div className="overflow-x-auto my-4 rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm font-mono">
              <thead>
                <tr className="bg-slate-100 border-b border-slate-200 text-slate-800">
                  <th className="py-2.5 px-4 font-bold">Feature</th>
                  <th className="py-2.5 px-4 font-bold text-blue-700">Greedy Approach</th>
                  <th className="py-2.5 px-4 font-bold text-purple-700">Dynamic Programming</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Decision Commitment</td>
                  <td className="py-2 px-4 text-blue-700 font-medium">Irrevocable immediate commitment</td>
                  <td className="py-2 px-4 text-purple-700 font-medium">Compares multiple candidate paths</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Subproblem Overlap</td>
                  <td className="py-2 px-4">Does not require subproblem sharing</td>
                  <td className="py-2 px-4">Requires extensive subproblem overlap</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Memory Usage</td>
                  <td className="py-2 px-4 text-emerald-700 font-bold">O(1) to O(n)</td>
                  <td className="py-2 px-4">O(n) to O(n²) table space</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Proof Requirement</td>
                  <td className="py-2 px-4 text-rose-700">Crucial (Exchange / Stays-Ahead)</td>
                  <td className="py-2 px-4 text-emerald-700">Standard mathematical recurrence</td>
                </tr>
                <tr>
                  <td className="py-2 px-4 font-semibold text-slate-900">Knapsack Variant</td>
                  <td className="py-2 px-4">Fractional Knapsack (Optimal)</td>
                  <td className="py-2 px-4">0/1 Knapsack (Optimal)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 20. WHEN GREEDY FAILS ── */}
        <Section id="when-greedy-fails">
          <SectionTitle marker="20. LIMITATIONS & FAILURE MODES">
            When Greedy Algorithms Fail
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Greedy heuristics fail whenever a locally attractive choice prevents reaching a globally
              superior future state:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/50">
                <span className="font-bold text-rose-900 block mb-1">0/1 Knapsack</span>
                High ratio item consumes capacity, blocking two slightly lower items with higher sum.
              </div>
              <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/50">
                <span className="font-bold text-rose-900 block mb-1">Non-Canonical Coin Change</span>
                Coins &#123;1, 3, 4&#125; for 6 cents: Greedy picks 4+1+1 (3 coins). Optimal is 3+3 (2 coins).
              </div>
              <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/50">
                <span className="font-bold text-rose-900 block mb-1">Traveling Salesperson</span>
                Nearest neighbor greedy leaves distant isolated cities, causing massive return penalties.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 21. COMMON MISTAKES ── */}
        <Section id="common-mistakes">
          <SectionTitle marker="21. PITFALLS TO AVOID">
            Common Greedy Mistakes
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                1. Assuming Intuition Equals Proof
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                Picking the largest or smallest element without proving the exchange argument is the #1 reason
                interview candidates fail greedy problems.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                2. Sorting by the Wrong Dimension
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                In Activity Selection, sorting by start time or duration fails. You must sort by finish time to
                free the resource as early as possible.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                3. Negative Edge Blindness
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                Applying Dijkstra's algorithm to graphs with negative weights produces wrong results because settled
                nodes cannot be updated.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                4. Forgetting Integer Division
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                In Fractional Knapsack in C++, calculating <code>val / wt</code> with integer variables truncates
                decimal fractions to 0. Always cast to <code>double</code>.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 22. C++ IMPLEMENTATIONS ── */}
        <Section id="cpp-code">
          <SectionTitle marker="22. PRODUCTION CODE">
            Clean C++ Implementations
          </SectionTitle>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
            Production-quality, single-column implementations in modern C++ illustrating exact greedy sorting
            comparators, priority queues, and two-pointer sweeps.
          </p>

          <EditorialCode
            title="Activity Selection (Earliest Finish Time Comparator)"
            language="C++"
            code={ACTIVITY_SELECTION_CPP}
          />

          <EditorialCode
            title="Fractional Knapsack (Value-to-Weight Ratio Sort)"
            language="C++"
            code={FRACTIONAL_KNAPSACK_CPP}
          />

          <EditorialCode
            title="Job Sequencing with Deadlines (Latest Free Slot Allocation)"
            language="C++"
            code={JOB_SEQUENCING_CPP}
          />

          <EditorialCode
            title="Huffman Coding (Min-Heap Priority Queue Merge)"
            language="C++"
            code={HUFFMAN_CPP}
          />

          <EditorialCode
            title="Minimum Platforms (Chronological Two-Pointer Sweep)"
            language="C++"
            code={MIN_PLATFORMS_CPP}
          />

          <EditorialCode
            title="Jump Game I & Jump Game II (Greedy Range Expansion)"
            language="C++"
            code={JUMP_GAME_CPP}
          />

          <EditorialCode
            title="Gas Station Circular Circuit (Greedy Reset)"
            language="C++"
            code={GAS_STATION_CPP}
          />
        </Section>

        {/* ── 23. COMPLEXITY ANALYSIS TABLE ── */}
        <Section id="complexity">
          <SectionTitle marker="23. ASYMPTOTIC MATRIX">
            Complexity Analysis for Core Greedy Algorithms
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <FormulaVariables
              vars={[
                ["n", "Number of elements, activities, jobs, or stations"],
                ["W", "Knapsack weight capacity constraint"],
              ]}
            />
            <div className="overflow-x-auto my-3 rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-xs sm:text-sm font-mono">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-800">
                    <th className="py-2.5 px-4 font-bold">Algorithm</th>
                    <th className="py-2.5 px-4 font-bold text-blue-700">Time Complexity</th>
                    <th className="py-2.5 px-4 font-bold text-emerald-700">Space Complexity</th>
                    <th className="py-2.5 px-4 font-bold">Bottleneck Operation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Activity Selection</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(n log n)</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">O(1) aux</td>
                    <td className="py-2 px-4">Sorting by finish time</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Fractional Knapsack</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(n log n)</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">O(1) aux</td>
                    <td className="py-2 px-4">Sorting by v/w ratio</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Job Sequencing</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(n² or n log n)</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">O(max_deadline)</td>
                    <td className="py-2 px-4">Slot backward search / DSU</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Huffman Coding</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(n log n)</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">O(n)</td>
                    <td className="py-2 px-4">Min-Heap extraction and merge</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Minimum Platforms</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(n log n)</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">O(1) aux</td>
                    <td className="py-2 px-4">Sorting arrivals and departures</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Jump Game I & II</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(n)</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">O(1)</td>
                    <td className="py-2 px-4">Single linear scan</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Gas Station</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(n)</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">O(1)</td>
                    <td className="py-2 px-4">Single linear scan</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* ── 24. COMPREHENSIVE 25-QUESTION QUIZ (FIRST IN BOTTOM SEQUENCE) ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">
            Comprehensive 25-Question Quiz
          </SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium font-sans">
            Test your comprehension across 25 curated questions covering greedy choice properties, optimal substructure,
            Activity Selection, Fractional Knapsack, Job Sequencing, Huffman Coding, Minimum Platforms, Jump Game,
            Gas Station, and proof methodologies.
          </p>
          <Quiz />
        </Section>

        {/* ── 25. TOP INTERVIEW QUESTIONS (SECOND IN BOTTOM SEQUENCE) ── */}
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

                {/* Desktop: Two independent columns preventing row-height coupling */}
                <div className="hidden sm:grid sm:grid-cols-2 gap-3 sm:gap-4 items-start">
                  <div className="flex flex-col gap-3 sm:gap-4">
                    {INTERVIEW_QUESTIONS.filter((_, idx) => idx % 2 === 0).map(renderInterviewCard)}
                  </div>
                  <div className="flex flex-col gap-3 sm:gap-4">
                    {INTERVIEW_QUESTIONS.filter((_, idx) => idx % 2 === 1).map(renderInterviewCard)}
                  </div>
                </div>
              </>
            );
          })()}
        </Section>

        {/* ── 26. RECOMMENDED LEETCODE PRACTICE (THIRD IN BOTTOM SEQUENCE) ── */}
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

        {/* ── 27. QUICK REVISION NOTES (DIRECTLY ABOVE FOOTER) ── */}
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

        {/* ── 28. BOTTOM FOOTER NAVIGATION (FINAL SECTION) ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/dynamic-programming"
            onClick={() => navigate("/dynamic-programming")}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: DYNAMIC PROGRAMMING</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/trie"
              onClick={() => navigate("/trie")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: TRIE →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}