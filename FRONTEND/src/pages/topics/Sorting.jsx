import { useState, useEffect, useRef, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ── LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE ── */

const KW_LIST = "int|void|char|bool|string|vector|size_t|for|while|if|else|return|using|namespace|NULL|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl";
const KW = new RegExp(`^(?:${KW_LIST})$`);
const TOKEN_SPLIT = new RegExp(`(#include\\s*<[^>]+>|"[^"]*"|'[^']*'|\\b(?:${KW_LIST}|\\d+)\\b)`, "g");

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
    return <span key={i} className={cls}>{p}</span>;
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

function EditorialCode({ title, language = "C", code }) {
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
    <div className="w-full py-4 border-t border-slate-200 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between gap-4 pb-2.5 mb-1.5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="text-[11px] sm:text-xs font-mono text-blue-700 uppercase tracking-wider font-bold">
            {language}
          </span>
          <span className="text-slate-400 text-xs">/</span>
          <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-mono">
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

      <div className="w-full font-mono text-xs sm:text-[13px] leading-6 select-text overflow-x-auto">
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

/* ── LIGHT THEME EDITORIAL PRIMITIVES ── */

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

function SectionTitle({ children, marker }) {
  return (
    <div className="mb-6 sm:mb-8">
      {marker && <SectionMarker>{marker}</SectionMarker>}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
        {children}
      </h2>
    </div>
  );
}

function EditorialCard({ children, className = "" }) {
  return (
    <div className={`rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:p-7 shadow-2xs ${className}`}>
      {children}
    </div>
  );
}

function CardTitle({ children }) {
  return (
    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-900 mb-3 flex items-center justify-between font-mono">
      {children}
    </h3>
  );
}

function NoteBox({ children }) {
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 sm:p-5 mb-5 text-amber-950 shadow-2xs">
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="rounded-xl border border-blue-300 bg-blue-50/80 p-4 sm:p-5 mb-5 text-blue-950 shadow-2xs">
      {children}
    </div>
  );
}

function Badge({ children, color = "cyan" }) {
  const colors = {
    cyan: "bg-blue-50 text-blue-700 border-blue-200",
    yellow: "bg-amber-50 text-amber-800 border-amber-300",
    green: "bg-emerald-50 text-emerald-800 border-emerald-300",
    red: "bg-red-50 text-red-700 border-red-200",
  };
  return (
    <span className={`text-[10px] sm:text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border ${colors[color] || colors.cyan}`}>
      {children}
    </span>
  );
}

/* ── EDITORIAL / DOCUMENTATION STYLE ALGORITHM STEPS ── */

function EditorialAlgorithmSteps({ title, marker = "HOW IT WORKS", steps, complexity }) {
  return (
    <div className="w-full py-6 sm:py-7 my-2 border-t border-b border-slate-200/90">
      {marker && (
        <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-slate-500 mb-2 font-mono font-bold">
          <span className="h-px w-6 bg-slate-300" />
          {marker}
        </div>
      )}
      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6 font-mono tracking-tight uppercase">
        {title}
      </h3>

      <div className="space-y-4 mb-7">
        {steps.map(({ num, title: stepTitle, desc }, idx) => (
          <div key={idx} className="flex items-start gap-4 sm:gap-6 group">
            <span className="text-sm sm:text-base font-mono font-bold text-blue-700 select-none shrink-0 pt-0.5 w-6 sm:w-7">
              {num}
            </span>
            <div className="flex-1 pb-3.5 border-b border-slate-100 last:border-b-0">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                {stepTitle}
              </h4>
              {desc && (
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {desc}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {complexity && (
        <div className="pt-5 border-t border-slate-200/90 flex flex-wrap gap-8 sm:gap-14">
          {complexity.map(({ label, value, note }, idx) => (
            <div key={idx} className="space-y-1">
              <span className="text-[10px] font-mono tracking-widest uppercase text-slate-500 font-bold block">
                {label}
              </span>
              <span className="text-sm sm:text-base font-mono font-bold text-slate-900 block">
                {value}
              </span>
              {note && (
                <span className="text-[11px] text-slate-500 font-sans block">
                  {note}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   SHARED VISUALIZER CONTROLS TOOLBAR
───────────────────────────────────────── */

function SortControlsToolbar({
  currentStep,
  totalSteps,
  isPlaying,
  onPrev,
  onNext,
  onPlay,
  onReset,
  speed,
  onSpeedChange,
}) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
      <div className="flex items-center gap-1.5 flex-wrap">
        <button
          type="button"
          onClick={onPrev}
          disabled={currentStep === 0}
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
        >
          ← Prev
        </button>
        <button
          type="button"
          onClick={onPlay}
          className="px-4 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer flex items-center gap-1.5"
        >
          <span>{isPlaying ? "⏸ Pause" : currentStep >= totalSteps - 1 ? "↺ Replay" : "▶ Play"}</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={currentStep === totalSteps - 1}
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
        >
          Next →
        </button>
        <button
          type="button"
          onClick={onReset}
          className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
        >
          ↺ Reset
        </button>
      </div>

      <div className="flex items-center gap-1.5 self-end sm:self-center">
        <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">Speed:</span>
        {[
          { label: "1x", val: 800 },
          { label: "1.5x", val: 500 },
          { label: "2x", val: 300 },
        ].map(({ label, val }) => (
          <button
            key={label}
            type="button"
            onClick={() => onSpeedChange(val)}
            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border transition-colors cursor-pointer ${
              speed === val
                ? "bg-blue-700 text-white border-blue-700"
                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   1. BUBBLE SORT VISUALIZER
───────────────────────────────────────── */

function generateDetailedBubbleSortSteps(initial = [8, 3, 5, 1, 6]) {
  const steps = [];
  const a = [...initial];
  const n = a.length;
  const sorted = [];

  steps.push({
    arr: [...a],
    pass: 0,
    comparing: [],
    swapping: [],
    sorted: [],
    decision: "Initial array state. Bubble Sort examines adjacent pairs (j, j+1) and swaps out-of-order elements.",
    op: "START",
  });

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      const isGreater = a[j] > a[j + 1];
      steps.push({
        arr: [...a],
        pass: i + 1,
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        decision: `Comparing arr[${j}] (${a[j]}) and arr[${j + 1}] (${a[j + 1]}): ${
          isGreater ? `${a[j]} > ${a[j + 1]} → SWAP required.` : `${a[j]} ≤ ${a[j + 1]} → In order, no swap.`
        }`,
        op: "COMPARE",
      });

      if (isGreater) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
        steps.push({
          arr: [...a],
          pass: i + 1,
          comparing: [],
          swapping: [j, j + 1],
          sorted: [...sorted],
          decision: `Swapped arr[${j}] and arr[${j + 1}]. Larger value ${a[j + 1]} moves right.`,
          op: "SWAP",
        });
      }
    }

    const lockedIdx = n - 1 - i;
    sorted.unshift(lockedIdx);
    steps.push({
      arr: [...a],
      pass: i + 1,
      comparing: [],
      swapping: [],
      sorted: [...sorted],
      decision: `Pass ${i + 1} complete: Element ${a[lockedIdx]} bubbled to permanent sorted position at index ${lockedIdx}.`,
      op: "PASS_DONE",
    });

    if (!swapped) {
      steps.push({
        arr: [...a],
        pass: i + 1,
        comparing: [],
        swapping: [],
        sorted: [...Array(n).keys()],
        decision: "Zero swaps occurred in this pass → Array is already sorted (swapped flag optimization).",
        op: "EARLY_EXIT",
      });
      return steps;
    }
  }

  sorted.unshift(0);
  steps.push({
    arr: [...a],
    pass: n - 1,
    comparing: [],
    swapping: [],
    sorted: [...Array(n).keys()],
    decision: "Bubble Sort complete! All elements placed in sorted order.",
    op: "COMPLETE",
  });
  return steps;
}

function BubbleSortVisualizer() {
  const steps = useMemo(() => generateDetailedBubbleSortSteps(), []);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const step = steps[currentStep] || steps[0];

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      if (currentStep < steps.length - 1) {
        timer = setTimeout(() => setCurrentStep((s) => s + 1), speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed]);

  return (
    <EditorialCard className="w-full mb-6">
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            Interactive Visualizer · Bubble Sort
          </span>
          <span className="text-slate-400 text-xs font-mono">/</span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Step {String(currentStep + 1).padStart(2, "0")} of {String(steps.length).padStart(2, "0")}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          {step.pass > 0 && (
            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-bold">
              Pass {step.pass} of {step.arr.length - 1}
            </span>
          )}
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 uppercase font-bold">
            {step.op.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Decision Banner */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 mb-4 text-xs sm:text-sm text-slate-800 font-mono flex items-start gap-2.5 shadow-2xs">
        <span className="text-blue-700 font-bold shrink-0">▸</span>
        <span className="leading-snug font-medium flex-1">{step.decision}</span>
      </div>

      {/* Array Canvas */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 mb-4 overflow-x-auto shadow-2xs">
        <div className="flex justify-start sm:justify-center gap-2 sm:gap-3 min-w-[300px] max-w-lg mx-auto items-end pt-5 pb-2">
          {step.arr.map((val, i) => {
            const isComparing = step.comparing.includes(i);
            const isSwapping = step.swapping.includes(i);
            const isSorted = step.sorted.includes(i);
            const pointer = isSwapping ? "⇄ swap" : isComparing ? (i === step.comparing[0] ? "j" : "j+1") : null;

            let cellBg = "bg-slate-50 border-slate-300 text-slate-900";
            if (isSorted) {
              cellBg = "bg-emerald-50 border-emerald-500 text-emerald-900 font-extrabold ring-2 ring-emerald-400";
            } else if (isSwapping) {
              cellBg = "bg-red-100 border-red-500 text-red-900 font-extrabold ring-2 ring-red-400 scale-105";
            } else if (isComparing) {
              cellBg = "bg-amber-100 border-amber-500 text-amber-900 font-extrabold ring-2 ring-amber-400 scale-105";
            }

            return (
              <div key={i} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[56px] relative">
                <div className="h-6 flex flex-col items-center justify-end w-full">
                  {pointer && (
                    <div className="flex flex-col items-center animate-fade-in">
                      <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border uppercase whitespace-nowrap ${
                        isSwapping ? "bg-red-100 text-red-900 border-red-300" : "bg-amber-100 text-amber-900 border-amber-300"
                      }`}>
                        {pointer}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-slate-600 leading-none">↓</span>
                    </div>
                  )}
                  {isSorted && !pointer && (
                    <span className="text-[9px] font-mono font-bold text-emerald-700">✓ locked</span>
                  )}
                </div>

                <div className={`w-full h-10 sm:h-12 flex items-center justify-center rounded-lg border font-mono font-bold text-xs sm:text-base transition-all duration-200 shadow-2xs ${cellBg}`}>
                  {val}
                </div>

                <span className="text-[10px] font-mono text-slate-500 font-semibold mt-0.5">
                  [{i}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <SortControlsToolbar
        currentStep={currentStep}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onPrev={() => { setIsPlaying(false); if (currentStep > 0) setCurrentStep((s) => s - 1); }}
        onNext={() => { setIsPlaying(false); if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1); }}
        onPlay={() => {
          if (currentStep >= steps.length - 1) {
            setCurrentStep(0);
            setIsPlaying(true);
          } else {
            setIsPlaying(!isPlaying);
          }
        }}
        onReset={() => { setIsPlaying(false); setCurrentStep(0); }}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   2. SELECTION SORT VISUALIZER
───────────────────────────────────────── */

function generateDetailedSelectionSortSteps(initial = [7, 4, 9, 2, 5]) {
  const steps = [];
  const a = [...initial];
  const n = a.length;
  const sortedIndices = [];

  steps.push({
    arr: [...a],
    i: 0,
    minIdx: 0,
    scanIdx: null,
    comparing: [],
    swapping: [],
    sorted: [],
    op: "START",
    decision: "Initial array state. Selection Sort scans the unsorted suffix to identify the absolute minimum element.",
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      arr: [...a],
      i,
      minIdx,
      scanIdx: i,
      comparing: [i],
      swapping: [],
      sorted: [...sortedIndices],
      op: "INIT_MIN",
      decision: `Pass ${i + 1}: Target slot index ${i}. Initialized candidate minimum = arr[${i}] (${a[i]}).`,
    });

    for (let j = i + 1; j < n; j++) {
      const isSmaller = a[j] < a[minIdx];
      steps.push({
        arr: [...a],
        i,
        minIdx,
        scanIdx: j,
        comparing: [minIdx, j],
        swapping: [],
        sorted: [...sortedIndices],
        op: "SCAN",
        decision: `Inspecting arr[${j}] (${a[j]}) vs current minimum arr[${minIdx}] (${a[minIdx]}): ${
          isSmaller ? `Found smaller minimum: ${a[j]} < ${a[minIdx]}!` : `arr[${j}] is not smaller.`
        }`,
      });

      if (isSmaller) {
        minIdx = j;
        steps.push({
          arr: [...a],
          i,
          minIdx,
          scanIdx: j,
          comparing: [],
          swapping: [],
          sorted: [...sortedIndices],
          op: "NEW_MIN",
          decision: `Updated candidate minimum to index ${minIdx} (value ${a[minIdx]}).`,
        });
      }
    }

    if (minIdx !== i) {
      steps.push({
        arr: [...a],
        i,
        minIdx,
        scanIdx: null,
        comparing: [],
        swapping: [i, minIdx],
        sorted: [...sortedIndices],
        op: "SWAP_PREP",
        decision: `Scan complete. Swapping absolute minimum arr[${minIdx}] (${a[minIdx]}) with first unsorted element arr[${i}] (${a[i]}).`,
      });
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
    }

    sortedIndices.push(i);
    steps.push({
      arr: [...a],
      i: i + 1,
      minIdx: i,
      scanIdx: null,
      comparing: [],
      swapping: [],
      sorted: [...sortedIndices],
      op: "LOCKED",
      decision: `Index ${i} (value ${a[i]}) locked into Sorted Prefix. Total swaps this pass: ${minIdx !== i ? "1" : "0 (already at target)"}.`,
    });
  }

  sortedIndices.push(n - 1);
  steps.push({
    arr: [...a],
    i: n,
    minIdx: n - 1,
    scanIdx: null,
    comparing: [],
    swapping: [],
    sorted: [...Array(n).keys()],
    op: "COMPLETE",
    decision: "Selection Sort complete! Array is sorted with at most n - 1 memory writes.",
  });
  return steps;
}

function SelectionSortVisualizer() {
  const steps = useMemo(() => generateDetailedSelectionSortSteps(), []);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const step = steps[currentStep] || steps[0];

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      if (currentStep < steps.length - 1) {
        timer = setTimeout(() => setCurrentStep((s) => s + 1), speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed]);

  return (
    <EditorialCard className="w-full mb-6">
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            Interactive Visualizer · Selection Sort
          </span>
          <span className="text-slate-400 text-xs font-mono">/</span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Step {String(currentStep + 1).padStart(2, "0")} of {String(steps.length).padStart(2, "0")}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-800 border border-purple-200 font-bold">
            Min: arr[{step.minIdx}] ({step.arr[step.minIdx]})
          </span>
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 uppercase font-bold">
            {step.op.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Decision Banner */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 mb-4 text-xs sm:text-sm text-slate-800 font-mono flex items-start gap-2.5 shadow-2xs">
        <span className="text-blue-700 font-bold shrink-0">▸</span>
        <span className="leading-snug font-medium flex-1">{step.decision}</span>
      </div>

      {/* Array Canvas */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 mb-4 overflow-x-auto shadow-2xs">
        <div className="flex justify-start sm:justify-center gap-2 sm:gap-3 min-w-[300px] max-w-lg mx-auto items-end pt-5 pb-2">
          {step.arr.map((val, idx) => {
            const isSorted = step.sorted.includes(idx);
            const isTarget = idx === step.i && !isSorted;
            const isMin = idx === step.minIdx && !isSorted;
            const isScanning = idx === step.scanIdx;
            const isSwapping = step.swapping.includes(idx);

            let pointer = null;
            if (isSwapping) pointer = "⇄ swap";
            else if (isMin) pointer = "★ MIN";
            else if (isScanning) pointer = "scan";
            else if (isTarget) pointer = "target";

            let cellBg = "bg-slate-50 border-slate-300 text-slate-900";
            if (isSorted) {
              cellBg = "bg-emerald-50 border-emerald-500 text-emerald-900 font-extrabold ring-2 ring-emerald-400";
            } else if (isSwapping) {
              cellBg = "bg-red-100 border-red-500 text-red-900 font-extrabold ring-2 ring-red-400 scale-105";
            } else if (isMin) {
              cellBg = "bg-purple-100 border-purple-500 text-purple-900 font-extrabold ring-2 ring-purple-400";
            } else if (isScanning) {
              cellBg = "bg-amber-100 border-amber-500 text-amber-900 font-extrabold ring-2 ring-amber-400";
            } else if (isTarget) {
              cellBg = "bg-blue-100 border-blue-500 text-blue-900 font-bold";
            }

            return (
              <div key={idx} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[56px] relative">
                <div className="h-6 flex flex-col items-center justify-end w-full">
                  {pointer && (
                    <div className="flex flex-col items-center animate-fade-in">
                      <span className={`text-[8px] sm:text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border uppercase whitespace-nowrap ${
                        isMin ? "bg-purple-100 text-purple-900 border-purple-300" :
                        isScanning ? "bg-amber-100 text-amber-900 border-amber-300" :
                        isSwapping ? "bg-red-100 text-red-900 border-red-300" :
                        "bg-blue-100 text-blue-900 border-blue-300"
                      }`}>
                        {pointer}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-slate-600 leading-none">↓</span>
                    </div>
                  )}
                  {isSorted && !pointer && (
                    <span className="text-[9px] font-mono font-bold text-emerald-700">✓ sorted</span>
                  )}
                </div>

                <div className={`w-full h-10 sm:h-12 flex items-center justify-center rounded-lg border font-mono font-bold text-xs sm:text-base transition-all duration-200 shadow-2xs ${cellBg}`}>
                  {val}
                </div>

                <span className="text-[10px] font-mono text-slate-500 font-semibold mt-0.5">
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <SortControlsToolbar
        currentStep={currentStep}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onPrev={() => { setIsPlaying(false); if (currentStep > 0) setCurrentStep((s) => s - 1); }}
        onNext={() => { setIsPlaying(false); if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1); }}
        onPlay={() => {
          if (currentStep >= steps.length - 1) {
            setCurrentStep(0);
            setIsPlaying(true);
          } else {
            setIsPlaying(!isPlaying);
          }
        }}
        onReset={() => { setIsPlaying(false); setCurrentStep(0); }}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   3. INSERTION SORT VISUALIZER
───────────────────────────────────────── */

function generateDetailedInsertionSortSteps(initial = [5, 2, 4, 6, 1, 3]) {
  const steps = [];
  const a = [...initial];
  const n = a.length;

  steps.push({
    arr: [...a],
    key: null,
    vacancy: null,
    sortedCount: 1,
    comparing: null,
    shifted: [],
    op: "START",
    decision: `Initial array state. arr[0] (${a[0]}) is trivially a sorted prefix of length 1.`,
  });

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let vacancy = i;

    steps.push({
      arr: [...a],
      key,
      vacancy: i,
      sortedCount: i,
      comparing: null,
      shifted: [],
      op: "EXTRACT_KEY",
      decision: `Pass ${i}: Extracted key = ${key} from index ${i}. Creating vacancy slot at index ${i}.`,
    });

    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      steps.push({
        arr: [...a],
        key,
        vacancy,
        sortedCount: i,
        comparing: j,
        shifted: [],
        op: "COMPARE_KEY",
        decision: `Comparing sorted element arr[${j}] (${a[j]}) > key (${key}): YES → Must shift ${a[j]} rightwards.`,
      });

      a[j + 1] = a[j];
      vacancy = j;

      steps.push({
        arr: [...a],
        key,
        vacancy: j,
        sortedCount: i,
        comparing: null,
        shifted: [j + 1],
        op: "SHIFT_RIGHT",
        decision: `Shifted value ${a[j + 1]} right into index ${j + 1}. Vacancy slot moves left to index ${j}.`,
      });

      j--;
    }

    if (j >= 0) {
      steps.push({
        arr: [...a],
        key,
        vacancy,
        sortedCount: i,
        comparing: j,
        shifted: [],
        op: "STOP_SHIFT",
        decision: `arr[${j}] (${a[j]}) ≤ key (${key}): Correct insertion position located at vacancy index ${vacancy}.`,
      });
    }

    a[vacancy] = key;
    steps.push({
      arr: [...a],
      key: null,
      vacancy: null,
      sortedCount: i + 1,
      comparing: null,
      shifted: [],
      op: "INSERT_KEY",
      decision: `Inserted key (${key}) into vacant slot at index ${vacancy}. Sorted prefix expanded to [0..${i}].`,
    });
  }

  steps.push({
    arr: [...a],
    key: null,
    vacancy: null,
    sortedCount: n,
    comparing: null,
    shifted: [],
    op: "COMPLETE",
    decision: "Insertion Sort complete! All items inserted into their proper relative positions in O(n²) worst / O(n) best time.",
  });
  return steps;
}

function InsertionSortVisualizer() {
  const steps = useMemo(() => generateDetailedInsertionSortSteps(), []);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const step = steps[currentStep] || steps[0];

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      if (currentStep < steps.length - 1) {
        timer = setTimeout(() => setCurrentStep((s) => s + 1), speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed]);

  return (
    <EditorialCard className="w-full mb-6">
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            Interactive Visualizer · Insertion Sort
          </span>
          <span className="text-slate-400 text-xs font-mono">/</span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Step {String(currentStep + 1).padStart(2, "0")} of {String(steps.length).padStart(2, "0")}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-bold">
            Sorted Prefix: [0..{Math.max(0, step.sortedCount - 1)}]
          </span>
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 uppercase font-bold">
            {step.op.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Extracted Key Widget */}
      {step.key !== null && (
        <div className="rounded-lg border border-blue-300 bg-blue-50/70 p-2.5 mb-3 flex items-center justify-between gap-2 text-xs font-mono animate-fade-in shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="text-blue-900 font-bold">EXTRACTED KEY:</span>
            <span className="h-7 px-2.5 flex items-center justify-center rounded bg-blue-700 text-white font-bold text-sm shadow-2xs">
              {step.key}
            </span>
          </div>
          <span className="text-slate-600 text-[11px] font-semibold">
            Scanning leftward to locate correct insertion slot ↓
          </span>
        </div>
      )}

      {/* Decision Banner */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 mb-4 text-xs sm:text-sm text-slate-800 font-mono flex items-start gap-2.5 shadow-2xs">
        <span className="text-blue-700 font-bold shrink-0">▸</span>
        <span className="leading-snug font-medium flex-1">{step.decision}</span>
      </div>

      {/* Array Canvas */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 mb-4 overflow-x-auto shadow-2xs">
        <div className="flex justify-start sm:justify-center gap-2 sm:gap-3 min-w-[320px] max-w-lg mx-auto items-end pt-5 pb-2">
          {step.arr.map((val, idx) => {
            const isVacancy = idx === step.vacancy;
            const isComparing = idx === step.comparing;
            const isShifted = step.shifted.includes(idx);
            const isSortedPrefix = idx < step.sortedCount && !isVacancy;

            let pointer = null;
            if (isVacancy) pointer = "vacancy";
            else if (isShifted) pointer = "→ shift";
            else if (isComparing) pointer = "compare";

            let cellBg = "bg-slate-50 border-slate-300 text-slate-900";
            if (isVacancy) {
              cellBg = "bg-amber-50/60 border-dashed border-amber-400 text-amber-800 ring-2 ring-amber-300";
            } else if (isShifted) {
              cellBg = "bg-amber-100 border-amber-500 text-amber-900 font-extrabold ring-2 ring-amber-400";
            } else if (isComparing) {
              cellBg = "bg-blue-100 border-blue-500 text-blue-900 font-extrabold ring-2 ring-blue-400";
            } else if (isSortedPrefix) {
              cellBg = "bg-emerald-50 border-emerald-500 text-emerald-900 font-extrabold";
            }

            return (
              <div key={idx} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[56px] relative">
                <div className="h-6 flex flex-col items-center justify-end w-full">
                  {pointer && (
                    <div className="flex flex-col items-center animate-fade-in">
                      <span className={`text-[8px] sm:text-[9px] font-mono font-bold px-1 py-0.2 rounded border uppercase whitespace-nowrap ${
                        isVacancy ? "bg-amber-100 text-amber-900 border-amber-300" :
                        isShifted ? "bg-amber-100 text-amber-900 border-amber-300" :
                        "bg-blue-100 text-blue-900 border-blue-300"
                      }`}>
                        {pointer}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-slate-600 leading-none">↓</span>
                    </div>
                  )}
                  {isSortedPrefix && !pointer && (
                    <span className="text-[9px] font-mono font-bold text-emerald-700">✓ sorted</span>
                  )}
                </div>

                <div className={`w-full h-10 sm:h-12 flex items-center justify-center rounded-lg border font-mono font-bold text-xs sm:text-base transition-all duration-200 shadow-2xs ${cellBg}`}>
                  {isVacancy ? "·" : val}
                </div>

                <span className="text-[10px] font-mono text-slate-500 font-semibold mt-0.5">
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <SortControlsToolbar
        currentStep={currentStep}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onPrev={() => { setIsPlaying(false); if (currentStep > 0) setCurrentStep((s) => s - 1); }}
        onNext={() => { setIsPlaying(false); if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1); }}
        onPlay={() => {
          if (currentStep >= steps.length - 1) {
            setCurrentStep(0);
            setIsPlaying(true);
          } else {
            setIsPlaying(!isPlaying);
          }
        }}
        onReset={() => { setIsPlaying(false); setCurrentStep(0); }}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   4. QUICK SORT VISUALIZER
───────────────────────────────────────── */

function generateDetailedQuickSortSteps(initial = [7, 2, 9, 4, 3, 8]) {
  const steps = [];
  const a = [...initial];
  const n = a.length;
  const sortedIdx = new Set();

  steps.push({
    arr: [...a],
    partition: [0, n - 1],
    pivotIdx: n - 1,
    iPtr: null,
    jPtr: null,
    comparing: [],
    swapping: [],
    sorted: [],
    op: "START",
    decision: "Initial array state. Quick Sort selects a pivot element and partitions array in place.",
  });

  function partition(low, high) {
    const pivot = a[high];
    let i = low - 1;

    steps.push({
      arr: [...a],
      partition: [low, high],
      pivotIdx: high,
      iPtr: i >= low ? i : null,
      jPtr: low,
      comparing: [],
      swapping: [],
      sorted: Array.from(sortedIdx),
      op: "PIVOT_CHOSEN",
      decision: `Active partition range [${low}..${high}]. Selected pivot = arr[${high}] (${pivot}). Boundary pointer i initialized to ${i}.`,
    });

    for (let j = low; j < high; j++) {
      const isSmaller = a[j] <= pivot;
      steps.push({
        arr: [...a],
        partition: [low, high],
        pivotIdx: high,
        iPtr: i >= low ? i : null,
        jPtr: j,
        comparing: [j, high],
        swapping: [],
        sorted: Array.from(sortedIdx),
        op: "COMPARE_PIVOT",
        decision: `Inspecting arr[${j}] (${a[j]}) ≤ pivot (${pivot}): ${
          isSmaller ? `YES (${a[j]} ≤ ${pivot}) → Advance boundary i and swap arr[i], arr[j].` : `NO (${a[j]} > ${pivot}) → Stays in right partition.`
        }`,
      });

      if (isSmaller) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
        steps.push({
          arr: [...a],
          partition: [low, high],
          pivotIdx: high,
          iPtr: i,
          jPtr: j,
          comparing: [],
          swapping: [i, j],
          sorted: Array.from(sortedIdx),
          op: "SWAP_LEFT",
          decision: `Swapped arr[${i}] (${a[i]}) and arr[${j}] (${a[j]}). Smaller element moved into left partition.`,
        });
      }
    }

    [a[i + 1], a[high]] = [a[high], a[i + 1]];
    const pi = i + 1;
    sortedIdx.add(pi);

    steps.push({
      arr: [...a],
      partition: [low, high],
      pivotIdx: pi,
      iPtr: null,
      jPtr: null,
      comparing: [],
      swapping: [pi, high],
      sorted: Array.from(sortedIdx),
      op: "PIVOT_PLACED",
      decision: `Partition complete! Swapped pivot (${pivot}) to final sorted index ${pi}. All elements to the left are ≤ ${pivot}, right are > ${pivot}.`,
    });

    return pi;
  }

  function qs(low, high) {
    if (low < high) {
      const pi = partition(low, high);
      qs(low, pi - 1);
      qs(pi + 1, high);
    } else if (low === high) {
      sortedIdx.add(low);
    }
  }

  qs(0, n - 1);

  steps.push({
    arr: [...a],
    partition: [0, n - 1],
    pivotIdx: null,
    iPtr: null,
    jPtr: null,
    comparing: [],
    swapping: [],
    sorted: [...Array(n).keys()],
    op: "COMPLETE",
    decision: "Quick Sort complete! Subarrays partitioned recursively with high cache locality.",
  });
  return steps;
}

function QuickSortVisualizer() {
  const steps = useMemo(() => generateDetailedQuickSortSteps(), []);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const step = steps[currentStep] || steps[0];

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      if (currentStep < steps.length - 1) {
        timer = setTimeout(() => setCurrentStep((s) => s + 1), speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed]);

  return (
    <EditorialCard className="w-full mb-6">
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            Interactive Visualizer · Quick Sort
          </span>
          <span className="text-slate-400 text-xs font-mono">/</span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Step {String(currentStep + 1).padStart(2, "0")} of {String(steps.length).padStart(2, "0")}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-800 border border-purple-200 font-bold">
            Partition: [{step.partition[0]}..{step.partition[1]}]
          </span>
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 uppercase font-bold">
            {step.op.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Decision Banner */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 mb-4 text-xs sm:text-sm text-slate-800 font-mono flex items-start gap-2.5 shadow-2xs">
        <span className="text-blue-700 font-bold shrink-0">▸</span>
        <span className="leading-snug font-medium flex-1">{step.decision}</span>
      </div>

      {/* Array Canvas */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 mb-4 overflow-x-auto shadow-2xs">
        <div className="flex justify-start sm:justify-center gap-2 sm:gap-3 min-w-[320px] max-w-lg mx-auto items-end pt-5 pb-2">
          {step.arr.map((val, idx) => {
            const isInPartition = idx >= step.partition[0] && idx <= step.partition[1];
            const isPivot = idx === step.pivotIdx;
            const isIPtr = idx === step.iPtr;
            const isJPtr = idx === step.jPtr;
            const isSwapping = step.swapping.includes(idx);
            const isFixed = step.sorted.includes(idx);

            let pointer = null;
            if (isPivot && isFixed) pointer = "PIVOT ✓";
            else if (isPivot) pointer = "👑 PIVOT";
            else if (isSwapping) pointer = "⇄ swap";
            else if (isJPtr) pointer = "j (scan)";
            else if (isIPtr) pointer = "i (≤ piv)";

            let cellBg = "bg-slate-50 border-slate-300 text-slate-900";
            if (isFixed) {
              cellBg = "bg-emerald-50 border-emerald-500 text-emerald-900 font-extrabold ring-2 ring-emerald-400";
            } else if (isSwapping) {
              cellBg = "bg-red-100 border-red-500 text-red-900 font-extrabold ring-2 ring-red-400 scale-105";
            } else if (isPivot) {
              cellBg = "bg-purple-100 border-purple-500 text-purple-900 font-extrabold ring-2 ring-purple-400";
            } else if (isJPtr) {
              cellBg = "bg-amber-100 border-amber-500 text-amber-900 font-extrabold ring-2 ring-amber-400";
            } else if (isIPtr) {
              cellBg = "bg-blue-100 border-blue-500 text-blue-900 font-bold";
            } else if (!isInPartition) {
              cellBg = "bg-slate-50/50 border-slate-200 text-slate-400 opacity-60";
            }

            return (
              <div key={idx} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[56px] relative">
                <div className="h-6 flex flex-col items-center justify-end w-full">
                  {pointer && (
                    <div className="flex flex-col items-center animate-fade-in">
                      <span className={`text-[8px] sm:text-[9px] font-mono font-bold px-1 py-0.2 rounded border uppercase whitespace-nowrap ${
                        isFixed ? "bg-emerald-100 text-emerald-900 border-emerald-300" :
                        isPivot ? "bg-purple-100 text-purple-900 border-purple-300" :
                        isSwapping ? "bg-red-100 text-red-900 border-red-300" :
                        isJPtr ? "bg-amber-100 text-amber-900 border-amber-300" :
                        "bg-blue-100 text-blue-900 border-blue-300"
                      }`}>
                        {pointer}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-slate-600 leading-none">↓</span>
                    </div>
                  )}
                  {isFixed && !pointer && (
                    <span className="text-[9px] font-mono font-bold text-emerald-700">✓ locked</span>
                  )}
                </div>

                <div className={`w-full h-10 sm:h-12 flex items-center justify-center rounded-lg border font-mono font-bold text-xs sm:text-base transition-all duration-200 shadow-2xs ${cellBg}`}>
                  {val}
                </div>

                <span className="text-[10px] font-mono text-slate-500 font-semibold mt-0.5">
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <SortControlsToolbar
        currentStep={currentStep}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onPrev={() => { setIsPlaying(false); if (currentStep > 0) setCurrentStep((s) => s - 1); }}
        onNext={() => { setIsPlaying(false); if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1); }}
        onPlay={() => {
          if (currentStep >= steps.length - 1) {
            setCurrentStep(0);
            setIsPlaying(true);
          } else {
            setIsPlaying(!isPlaying);
          }
        }}
        onReset={() => { setIsPlaying(false); setCurrentStep(0); }}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   5. MERGE SORT VISUALIZER
───────────────────────────────────────── */

function generateDetailedMergeSortSteps(initial = [8, 3, 5, 1, 7, 2]) {
  const steps = [];
  const a = [...initial];
  const n = a.length;

  steps.push({
    arr: [...a],
    activeRange: [0, n - 1],
    leftBuffer: null,
    rightBuffer: null,
    ptrL: null,
    ptrR: null,
    writeIdx: null,
    op: "START",
    decision: "Initial array state. Merge Sort divides array recursively and merges sorted halves.",
  });

  function merge(left, mid, right) {
    const L = a.slice(left, mid + 1);
    const R = a.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    steps.push({
      arr: [...a],
      activeRange: [left, right],
      leftBuffer: [...L],
      rightBuffer: [...R],
      ptrL: 0,
      ptrR: 0,
      writeIdx: left,
      op: "MERGE_INIT",
      decision: `Merging range [${left}..${right}]: Left half L=[${L.join(", ")}], Right half R=[${R.join(", ")}].`,
    });

    while (i < L.length && j < R.length) {
      const takeLeft = L[i] <= R[j];
      steps.push({
        arr: [...a],
        activeRange: [left, right],
        leftBuffer: [...L],
        rightBuffer: [...R],
        ptrL: i,
        ptrR: j,
        writeIdx: k,
        op: "COMPARE_BUFFERS",
        decision: `Comparing buffer heads: L[${i}] (${L[i]}) vs R[${j}] (${R[j]}): ${
          takeLeft ? `L[${i}] (${L[i]}) is smaller → Write to merged slot arr[${k}].` : `R[${j}] (${R[j]}) is smaller → Write to merged slot arr[${k}].`
        }`,
      });

      if (takeLeft) {
        a[k] = L[i];
        i++;
      } else {
        a[k] = R[j];
        j++;
      }

      steps.push({
        arr: [...a],
        activeRange: [left, right],
        leftBuffer: [...L],
        rightBuffer: [...R],
        ptrL: i < L.length ? i : null,
        ptrR: j < R.length ? j : null,
        writeIdx: k,
        op: "WRITE",
        decision: `Written ${a[k]} into merged array index ${k}.`,
      });
      k++;
    }

    while (i < L.length) {
      a[k] = L[i];
      steps.push({
        arr: [...a],
        activeRange: [left, right],
        leftBuffer: [...L],
        rightBuffer: [...R],
        ptrL: i,
        ptrR: null,
        writeIdx: k,
        op: "FLUSH_LEFT",
        decision: `Flushed remaining item L[${i}] (${L[i]}) to merged index ${k}.`,
      });
      i++;
      k++;
    }

    while (j < R.length) {
      a[k] = R[j];
      steps.push({
        arr: [...a],
        activeRange: [left, right],
        leftBuffer: [...L],
        rightBuffer: [...R],
        ptrL: null,
        ptrR: j,
        writeIdx: k,
        op: "FLUSH_RIGHT",
        decision: `Flushed remaining item R[${j}] (${R[j]}) to merged index ${k}.`,
      });
      j++;
      k++;
    }

    steps.push({
      arr: [...a],
      activeRange: [left, right],
      leftBuffer: null,
      rightBuffer: null,
      ptrL: null,
      ptrR: null,
      writeIdx: null,
      op: "MERGE_DONE",
      decision: `Subarray [${left}..${right}] successfully merged and sorted: [${a.slice(left, right + 1).join(", ")}].`,
    });
  }

  function ms(left, right) {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      ms(left, mid);
      ms(mid + 1, right);
      merge(left, mid, right);
    }
  }

  ms(0, n - 1);

  steps.push({
    arr: [...a],
    activeRange: [0, n - 1],
    leftBuffer: null,
    rightBuffer: null,
    ptrL: null,
    ptrR: null,
    writeIdx: null,
    op: "COMPLETE",
    decision: "Merge Sort complete! Subarrays conquered and merged in guaranteed O(n log n) time.",
  });

  return steps;
}

function MergeSortVisualizer() {
  const steps = useMemo(() => generateDetailedMergeSortSteps(), []);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const step = steps[currentStep] || steps[0];

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      if (currentStep < steps.length - 1) {
        timer = setTimeout(() => setCurrentStep((s) => s + 1), speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed]);

  return (
    <EditorialCard className="w-full mb-6">
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            Interactive Visualizer · Merge Sort
          </span>
          <span className="text-slate-400 text-xs font-mono">/</span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Step {String(currentStep + 1).padStart(2, "0")} of {String(steps.length).padStart(2, "0")}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-bold">
            Merging: [{step.activeRange[0]}..{step.activeRange[1]}]
          </span>
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 uppercase font-bold">
            {step.op.replace("_", " ")}
          </span>
        </div>
      </div>

      {/* Subarray Buffers Display */}
      {step.leftBuffer && step.rightBuffer && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3 animate-fade-in font-mono">
          <div className="rounded-lg border border-blue-200 bg-blue-50/60 p-3 shadow-2xs">
            <div className="flex items-center justify-between gap-2 mb-2 text-xs font-bold text-blue-900">
              <span>Left Subarray Buffer (L)</span>
              <span>Ptr: {step.ptrL !== null ? `[${step.ptrL}]` : "done"}</span>
            </div>
            <div className="flex items-center gap-2">
              {step.leftBuffer.map((val, idx) => (
                <div
                  key={idx}
                  className={`h-9 px-3 flex items-center justify-center rounded border font-bold text-xs ${
                    idx === step.ptrL
                      ? "bg-blue-600 text-white border-blue-700 ring-2 ring-blue-400 scale-105"
                      : idx < (step.ptrL ?? step.leftBuffer.length)
                      ? "bg-slate-100 text-slate-400 border-slate-200"
                      : "bg-white text-slate-800 border-slate-300"
                  }`}
                >
                  {val}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-purple-200 bg-purple-50/60 p-3 shadow-2xs">
            <div className="flex items-center justify-between gap-2 mb-2 text-xs font-bold text-purple-900">
              <span>Right Subarray Buffer (R)</span>
              <span>Ptr: {step.ptrR !== null ? `[${step.ptrR}]` : "done"}</span>
            </div>
            <div className="flex items-center gap-2">
              {step.rightBuffer.map((val, idx) => (
                <div
                  key={idx}
                  className={`h-9 px-3 flex items-center justify-center rounded border font-bold text-xs ${
                    idx === step.ptrR
                      ? "bg-purple-600 text-white border-purple-700 ring-2 ring-purple-400 scale-105"
                      : idx < (step.ptrR ?? step.rightBuffer.length)
                      ? "bg-slate-100 text-slate-400 border-slate-200"
                      : "bg-white text-slate-800 border-slate-300"
                  }`}
                >
                  {val}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Decision Banner */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 mb-4 text-xs sm:text-sm text-slate-800 font-mono flex items-start gap-2.5 shadow-2xs">
        <span className="text-blue-700 font-bold shrink-0">▸</span>
        <span className="leading-snug font-medium flex-1">{step.decision}</span>
      </div>

      {/* Main Array Canvas */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 mb-4 overflow-x-auto shadow-2xs">
        <div className="flex justify-start sm:justify-center gap-2 sm:gap-3 min-w-[320px] max-w-lg mx-auto items-end pt-5 pb-2">
          {step.arr.map((val, idx) => {
            const isInRange = idx >= step.activeRange[0] && idx <= step.activeRange[1];
            const isWritten = idx === step.writeIdx;

            let pointer = null;
            if (isWritten) pointer = "write";

            let cellBg = "bg-slate-50 border-slate-300 text-slate-900";
            if (isWritten) {
              cellBg = "bg-emerald-100 border-emerald-500 text-emerald-900 font-extrabold ring-2 ring-emerald-400 scale-105";
            } else if (isInRange) {
              cellBg = "bg-blue-50 border-blue-400 text-blue-900 font-bold";
            } else {
              cellBg = "bg-slate-50/50 border-slate-200 text-slate-400 opacity-60";
            }

            return (
              <div key={idx} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[56px] relative">
                <div className="h-6 flex flex-col items-center justify-end w-full">
                  {pointer && (
                    <div className="flex flex-col items-center animate-fade-in">
                      <span className="text-[8px] sm:text-[9px] font-mono font-bold px-1 py-0.2 rounded border uppercase whitespace-nowrap bg-emerald-100 text-emerald-900 border-emerald-300">
                        {pointer}
                      </span>
                      <span className="text-[9px] font-mono font-bold text-slate-600 leading-none">↓</span>
                    </div>
                  )}
                </div>

                <div className={`w-full h-10 sm:h-12 flex items-center justify-center rounded-lg border font-mono font-bold text-xs sm:text-base transition-all duration-200 shadow-2xs ${cellBg}`}>
                  {val}
                </div>

                <span className="text-[10px] font-mono text-slate-500 font-semibold mt-0.5">
                  [{idx}]
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <SortControlsToolbar
        currentStep={currentStep}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onPrev={() => { setIsPlaying(false); if (currentStep > 0) setCurrentStep((s) => s - 1); }}
        onNext={() => { setIsPlaying(false); if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1); }}
        onPlay={() => {
          if (currentStep >= steps.length - 1) {
            setCurrentStep(0);
            setIsPlaying(true);
          } else {
            setIsPlaying(!isPlaying);
          }
        }}
        onReset={() => { setIsPlaying(false); setCurrentStep(0); }}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </EditorialCard>
  );
}

const HEAP_PRESETS = [
  { label: "[4, 10, 3, 5, 1]", arr: [4, 10, 3, 5, 1] },
  { label: "[12, 11, 13, 5, 6, 7]", arr: [12, 11, 13, 5, 6, 7] },
  { label: "[9, 4, 7, 1, 2, 6, 5]", arr: [9, 4, 7, 1, 2, 6, 5] },
];

const TREE_COORDS = [
  { x: 230, y: 36 },   // 0 (root)
  { x: 125, y: 95 },   // 1 (left)
  { x: 335, y: 95 },   // 2 (right)
  { x: 70,  y: 158 },  // 3 (left-left)
  { x: 175, y: 158 },  // 4 (left-right)
  { x: 285, y: 158 },  // 5 (right-left)
  { x: 390, y: 158 },  // 6 (right-right)
];

function generateCompleteHeapSortSteps(initial = [4, 10, 3, 5, 1]) {
  const steps = [];
  const a = [...initial];
  const n = a.length;
  const sorted = [];

  steps.push({
    arr: [...a],
    heapSize: n,
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: {},
    phase: "PHASE 1 · BUILD MAX HEAP",
    op: "START",
    decision: `Initial unsorted array and corresponding binary tree. Build Max Heap starts bottom-up from last non-leaf node at index ⌊${n}/2⌋ - 1 = ${Math.floor(n / 2) - 1}.`,
  });

  function heapify(size, i, phaseName) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;

    const comps = [i];
    if (l < size) comps.push(l);
    if (r < size) comps.push(r);

    const ptrs = { [i]: "parent" };
    if (l < size) ptrs[l] = "L";
    if (r < size) ptrs[r] = "R";

    steps.push({
      arr: [...a],
      heapSize: size,
      comparing: comps,
      swapping: [],
      sorted: [...sorted],
      pointers: ptrs,
      phase: phaseName,
      op: "HEAPIFY_CHECK",
      decision: `Inspecting node arr[${i}] (value ${a[i]}). Left child = ${l < size ? `arr[${l}] (${a[l]})` : "none"}, Right child = ${r < size ? `arr[${r}] (${a[r]})` : "none"}.`,
    });

    if (l < size && a[l] > a[largest]) largest = l;
    if (r < size && a[r] > a[largest]) largest = r;

    if (largest !== i) {
      steps.push({
        arr: [...a],
        heapSize: size,
        comparing: [i, largest],
        swapping: [],
        sorted: [...sorted],
        pointers: { [i]: "parent", [largest]: "largest" },
        phase: phaseName,
        op: "LARGEST_FOUND",
        decision: `Child arr[${largest}] (${a[largest]}) > parent arr[${i}] (${a[i]}) → Largest is arr[${largest}]. Swap required.`,
      });

      [a[i], a[largest]] = [a[largest], a[i]];

      steps.push({
        arr: [...a],
        heapSize: size,
        comparing: [],
        swapping: [i, largest],
        sorted: [...sorted],
        pointers: { [i]: "swapped", [largest]: "swapped" },
        phase: phaseName,
        op: "HEAPIFY_SWAP",
        decision: `Swapped: node ${a[i]} moves to index ${i}; node ${a[largest]} moves to index ${largest}. Trickling down subtree...`,
      });

      heapify(size, largest, phaseName);
    } else {
      steps.push({
        arr: [...a],
        heapSize: size,
        comparing: comps,
        swapping: [],
        sorted: [...sorted],
        pointers: { [i]: "valid" },
        phase: phaseName,
        op: "MAX_HEAP_VALID",
        decision: `Node arr[${i}] (${a[i]}) satisfies Max Heap condition (≥ all children). No swap needed.`,
      });
    }
  }

  // Phase 1: Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i, "PHASE 1 · BUILD MAX HEAP");
  }

  steps.push({
    arr: [...a],
    heapSize: n,
    comparing: [],
    swapping: [],
    sorted: [],
    pointers: { 0: "MAX ROOT" },
    phase: "PHASE 1 · MAX HEAP READY ✓",
    op: "MAX_HEAP_READY",
    decision: `Max Heap construction complete! Every parent is ≥ its children. Root arr[0] = ${a[0]} holds the global maximum.`,
  });

  // Phase 2: Extraction loop
  for (let i = n - 1; i > 0; i--) {
    steps.push({
      arr: [...a],
      heapSize: i + 1,
      comparing: [0, i],
      swapping: [],
      sorted: [...sorted],
      pointers: { 0: "MAX ROOT", [i]: "LAST HEAP" },
      phase: "PHASE 2 · EXTRACT MAXIMUM",
      op: "EXTRACT_PREP",
      decision: `Extracting maximum value ${a[0]} at root. Swap root with last active heap element arr[${i}] (${a[i]}).`,
    });

    [a[0], a[i]] = [a[i], a[0]];
    sorted.unshift(i);

    steps.push({
      arr: [...a],
      heapSize: i,
      comparing: [],
      swapping: [0, i],
      sorted: [...sorted],
      pointers: { 0: "NEW ROOT", [i]: "SORTED" },
      phase: "PHASE 2 · ROOT EXTRACTED",
      op: "ROOT_SWAPPED",
      decision: `Maximum value ${a[i]} moved to sorted index ${i}. Active heap size reduced to ${i}.`,
    });

    heapify(i, 0, "PHASE 3 · HEAPIFY ROOT");
  }

  sorted.unshift(0);
  steps.push({
    arr: [...a],
    heapSize: 0,
    comparing: [],
    swapping: [],
    sorted: [...Array(n).keys()],
    pointers: {},
    phase: "COMPLETE · FULLY SORTED ✓",
    op: "COMPLETE",
    decision: `Heap Sort Complete! Entire array is sorted in ascending order: [${a.join(", ")}].`,
  });

  return steps;
}

function HeapSortTreeVisualizer() {
  const [selectedPreset, setSelectedPreset] = useState(0);
  const currentArray = HEAP_PRESETS[selectedPreset].arr;

  const steps = useMemo(() => generateCompleteHeapSortSteps(currentArray), [currentArray]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const step = steps[currentStep] || steps[0];
  const n = step.arr.length;

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      if (currentStep < steps.length - 1) {
        timer = setTimeout(() => {
          setCurrentStep((s) => s + 1);
        }, speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed]);

  const handleNext = () => {
    setIsPlaying(false);
    if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const handlePresetChange = (idx) => {
    setIsPlaying(false);
    setSelectedPreset(idx);
    setCurrentStep(0);
  };

  const togglePlay = () => {
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const pillColors = {
    parent: "bg-blue-100 text-blue-900 border-blue-300",
    L: "bg-indigo-100 text-indigo-900 border-indigo-300",
    R: "bg-purple-100 text-purple-900 border-purple-300",
    largest: "bg-purple-100 text-purple-900 border-purple-300",
    swapped: "bg-red-100 text-red-900 border-red-300",
    "MAX ROOT": "bg-amber-100 text-amber-900 border-amber-300",
    "LAST HEAP": "bg-slate-200 text-slate-900 border-slate-300",
    "NEW ROOT": "bg-blue-100 text-blue-900 border-blue-300",
    SORTED: "bg-emerald-100 text-emerald-900 border-emerald-300",
    valid: "bg-emerald-100 text-emerald-900 border-emerald-300",
  };

  return (
    <EditorialCard className="w-full mb-6">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            Interactive Visualizer · Heap Sort &amp; Max Heap
          </span>
          <span className="text-slate-400 text-xs font-mono">/</span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Step {String(currentStep + 1).padStart(2, "0")} of {String(steps.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase ${
            step.phase.includes("COMPLETE")
              ? "bg-emerald-50 text-emerald-800 border-emerald-300"
              : step.phase.includes("EXTRACT")
              ? "bg-amber-50 text-amber-800 border-amber-300"
              : step.phase.includes("HEAPIFY")
              ? "bg-cyan-50 text-cyan-800 border-cyan-300"
              : "bg-blue-50 text-blue-800 border-blue-200"
          }`}>
            {step.phase}
          </span>
        </div>
      </div>

      {/* Preset Selector & Formula Helper */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3 mb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs font-mono">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-slate-600 font-bold text-[11px] uppercase">Presets:</span>
          {HEAP_PRESETS.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handlePresetChange(idx)}
              className={`px-2 py-1 rounded text-[11px] font-bold border transition-colors cursor-pointer ${
                selectedPreset === idx
                  ? "bg-blue-700 text-white border-blue-700 shadow-2xs"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-600 flex-wrap">
          <span>Parent: <code className="text-blue-700 font-bold font-mono">⌊(i-1)/2⌋</code></span>
          <span>•</span>
          <span>Left: <code className="text-blue-700 font-bold font-mono">2i+1</code></span>
          <span>•</span>
          <span>Right: <code className="text-blue-700 font-bold font-mono">2i+2</code></span>
        </div>
      </div>

      {/* Decision / Action Banner */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 mb-4 text-xs sm:text-sm text-slate-800 font-mono flex items-start gap-2.5 shadow-2xs">
        <span className="text-blue-700 font-bold shrink-0">▸</span>
        <span className="leading-snug font-medium flex-1">{step.decision}</span>
      </div>

      {/* ── DUAL REPRESENTATION CONTAINER ── */}
      <div className="grid grid-cols-1 gap-4 mb-4">
        {/* VIEW 1: ARRAY REPRESENTATION */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-100 flex-wrap">
            <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <span>📊</span> A. Array Representation (Memory Buffer)
            </span>
            <div className="flex items-center gap-2 text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-bold">
                Active Heap: [0..{Math.max(0, step.heapSize - 1)}]
              </span>
              {step.heapSize < n && (
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                  Sorted: [{step.heapSize}..{n - 1}]
                </span>
              )}
            </div>
          </div>

          <div className="overflow-x-auto pt-2 pb-1">
            <div className="flex justify-start sm:justify-center gap-1.5 sm:gap-2.5 min-w-[320px] max-w-xl mx-auto items-end">
              {step.arr.map((val, i) => {
                const isInActiveHeap = i < step.heapSize;
                const isSorted = !isInActiveHeap || step.sorted.includes(i);
                const isComparing = step.comparing.includes(i);
                const isSwapping = step.swapping.includes(i);
                const pointer = step.pointers[i];

                let cellBg = "bg-slate-50 border-slate-300 text-slate-900";
                if (isSorted && !isInActiveHeap) {
                  cellBg = "bg-emerald-50 border-emerald-500 text-emerald-900 font-extrabold ring-2 ring-emerald-400";
                } else if (isSwapping) {
                  cellBg = "bg-red-100 border-red-500 text-red-900 font-extrabold ring-2 ring-red-400 scale-105";
                } else if (isComparing) {
                  cellBg = "bg-amber-100 border-amber-500 text-amber-900 font-extrabold ring-2 ring-amber-400 scale-105";
                } else if (pointer === "largest") {
                  cellBg = "bg-purple-100 border-purple-500 text-purple-900 font-extrabold ring-2 ring-purple-400";
                } else if (pointer === "parent" || pointer === "MAX ROOT" || pointer === "NEW ROOT") {
                  cellBg = "bg-blue-100 border-blue-500 text-blue-900 font-bold";
                }

                return (
                  <div key={i} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[56px] relative">
                    {/* Top Pointer Indicator */}
                    <div className="h-6 flex flex-col items-center justify-end w-full">
                      {pointer ? (
                        <div className="flex flex-col items-center animate-fade-in">
                          <span className={`text-[8px] sm:text-[9px] font-mono font-bold px-1 py-0.2 rounded border uppercase whitespace-nowrap ${pillColors[pointer] || "bg-slate-100 text-slate-800 border-slate-300"}`}>
                            {pointer}
                          </span>
                          <span className="text-[9px] font-mono font-bold text-slate-600 leading-none">↓</span>
                        </div>
                      ) : isSorted && !isInActiveHeap ? (
                        <span className="text-[8px] font-mono font-bold text-emerald-700">✓ lock</span>
                      ) : null}
                    </div>

                    {/* Array Box */}
                    <div
                      className={`w-full h-10 sm:h-12 flex items-center justify-center rounded-lg border font-mono font-bold text-xs sm:text-base transition-all duration-200 shadow-2xs ${cellBg}`}
                    >
                      {val}
                    </div>

                    {/* Index label */}
                    <span className="text-[10px] font-mono text-slate-500 font-semibold mt-0.5">
                      [{i}]
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* VIEW 2: COMPLETE BINARY TREE SVG */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-100 flex-wrap">
            <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <span>🌳</span> B. Complete Binary Tree Representation
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              Synchronized with array level-by-level
            </span>
          </div>

          <div className="w-full flex justify-center overflow-x-auto py-2">
            <svg
              viewBox="0 0 460 200"
              className="w-full max-w-[460px] h-[190px] sm:h-[210px] overflow-visible select-none"
            >
              {/* Draw Edges */}
              {step.arr.map((_, k) => {
                if (k === 0 || k >= TREE_COORDS.length) return null;
                const parentIdx = Math.floor((k - 1) / 2);
                const parentCoord = TREE_COORDS[parentIdx];
                const childCoord = TREE_COORDS[k];
                const isChildActive = k < step.heapSize;

                return (
                  <line
                    key={`edge-${k}`}
                    x1={parentCoord.x}
                    y1={parentCoord.y}
                    x2={childCoord.x}
                    y2={childCoord.y}
                    stroke={isChildActive ? "#64748b" : "#cbd5e1"}
                    strokeWidth={isChildActive ? 2.5 : 1.5}
                    strokeDasharray={isChildActive ? "none" : "4 4"}
                    className="transition-colors duration-200"
                  />
                );
              })}

              {/* Draw Nodes */}
              {step.arr.map((val, k) => {
                if (k >= TREE_COORDS.length) return null;
                const coord = TREE_COORDS[k];
                const isInActiveHeap = k < step.heapSize;
                const isSorted = !isInActiveHeap || step.sorted.includes(k);
                const isComparing = step.comparing.includes(k);
                const isSwapping = step.swapping.includes(k);
                const pointer = step.pointers[k];

                let nodeFill = "#ffffff";
                let nodeStroke = "#64748b";
                let strokeWidth = 2;
                let strokeDash = "none";

                if (isSorted && !isInActiveHeap) {
                  nodeFill = "#ecfdf5";
                  nodeStroke = "#10b981";
                  strokeDash = "3 3";
                } else if (isSwapping) {
                  nodeFill = "#fee2e2";
                  nodeStroke = "#ef4444";
                  strokeWidth = 3;
                } else if (isComparing) {
                  nodeFill = "#fef3c7";
                  nodeStroke = "#f59e0b";
                  strokeWidth = 3;
                } else if (pointer === "largest") {
                  nodeFill = "#f3e8ff";
                  nodeStroke = "#a855f7";
                  strokeWidth = 3;
                } else if (pointer === "parent" || pointer === "MAX ROOT" || pointer === "NEW ROOT") {
                  nodeFill = "#dbeafe";
                  nodeStroke = "#3b82f6";
                  strokeWidth = 3;
                }

                return (
                  <g key={`node-${k}`} className="transition-all duration-200">
                    {/* Circle Node */}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={18}
                      fill={nodeFill}
                      stroke={nodeStroke}
                      strokeWidth={strokeWidth}
                      strokeDasharray={strokeDash}
                      className="shadow-sm"
                    />

                    {/* Value inside circle */}
                    <text
                      x={coord.x}
                      y={coord.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isSorted && !isInActiveHeap ? "#047857" : "#0f172a"}
                      fontSize="13"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {val}
                    </text>

                    {/* Index label below */}
                    <text
                      x={coord.x}
                      y={coord.y + 27}
                      textAnchor="middle"
                      fill={isSorted && !isInActiveHeap ? "#059669" : "#64748b"}
                      fontSize="9"
                      fontWeight="600"
                      fontFamily="monospace"
                    >
                      {isSorted && !isInActiveHeap ? "✓ sorted" : `[${k}]`}
                    </text>

                    {/* Top Pointer Badge */}
                    {pointer && isInActiveHeap && (
                      <g>
                        <rect
                          x={coord.x - 22}
                          y={coord.y - 35}
                          width={44}
                          height={14}
                          rx={3}
                          fill="#1e293b"
                        />
                        <text
                          x={coord.x}
                          y={coord.y - 26}
                          textAnchor="middle"
                          fill="#ffffff"
                          fontSize="8"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          {pointer.length > 7 ? pointer.slice(0, 7) : pointer}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>

      {/* Playback Controls Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="px-4 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer flex items-center gap-1.5"
          >
            <span>{isPlaying ? "⏸ Pause" : currentStep >= steps.length - 1 ? "↺ Replay" : "▶ Play"}</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={currentStep === steps.length - 1}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
          >
            Next →
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
          >
            ↺ Reset
          </button>
        </div>

        {/* Speed Selector */}
        <div className="flex items-center gap-1.5 self-end sm:self-center">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase">Speed:</span>
          {[
            { label: "1x", val: 800 },
            { label: "1.5x", val: 500 },
            { label: "2x", val: 300 },
          ].map(({ label, val }) => (
            <button
              key={label}
              type="button"
              onClick={() => setSpeed(val)}
              className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border transition-colors cursor-pointer ${
                speed === val
                  ? "bg-blue-700 text-white border-blue-700"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   6. COUNTING SORT VISUALIZER
───────────────────────────────────────── */

function generateDetailedCountingSortSteps(initial = [4, 2, 2, 8, 3]) {
  const steps = [];
  const a = [...initial];
  const n = a.length;
  const maxVal = Math.max(...a);
  const count = new Array(maxVal + 1).fill(0);
  const output = new Array(n).fill(null);

  steps.push({
    input: [...a],
    count: [...count],
    output: [...output],
    phase: "PHASE 1 · COUNT FREQUENCIES",
    activeInput: null,
    activeCount: null,
    activeOutput: null,
    decision: `Initial input [${a.join(", ")}]. Range max = ${maxVal}. Allocated count frequency table of size ${maxVal + 1}.`,
  });

  // Phase 1: Count occurrences
  for (let i = 0; i < n; i++) {
    const val = a[i];
    count[val]++;
    steps.push({
      input: [...a],
      count: [...count],
      output: [...output],
      phase: "PHASE 1 · COUNT FREQUENCIES",
      activeInput: i,
      activeCount: val,
      activeOutput: null,
      decision: `Read input arr[${i}] = ${val}. Incrementing count[${val}] to ${count[val]}.`,
    });
  }

  // Phase 2: Prefix sums
  steps.push({
    input: [...a],
    count: [...count],
    output: [...output],
    phase: "PHASE 2 · CUMULATIVE PREFIX SUMS",
    activeInput: null,
    activeCount: null,
    activeOutput: null,
    decision: "Frequency count complete. Now computing prefix sums so count[x] stores the exact output ending boundary for value x.",
  });

  for (let i = 1; i <= maxVal; i++) {
    count[i] += count[i - 1];
    steps.push({
      input: [...a],
      count: [...count],
      output: [...output],
      phase: "PHASE 2 · CUMULATIVE PREFIX SUMS",
      activeInput: null,
      activeCount: i,
      activeOutput: null,
      decision: `count[${i}] += count[${i - 1}] → ${count[i]}. Elements ≤ ${i} occupy slots up to index ${count[i] - 1}.`,
    });
  }

  // Phase 3: Build output right-to-left
  steps.push({
    input: [...a],
    count: [...count],
    output: [...output],
    phase: "PHASE 3 · BUILD OUTPUT (STABLE RIGHT-TO-LEFT)",
    activeInput: null,
    activeCount: null,
    activeOutput: null,
    decision: "Traversing input array in reverse (n-1 down to 0) to ensure stability (equal keys preserve original ordering).",
  });

  for (let i = n - 1; i >= 0; i--) {
    const val = a[i];
    const targetPos = count[val] - 1;
    output[targetPos] = val;
    count[val]--;

    steps.push({
      input: [...a],
      count: [...count],
      output: [...output],
      phase: "PHASE 3 · BUILD OUTPUT (STABLE RIGHT-TO-LEFT)",
      activeInput: i,
      activeCount: val,
      activeOutput: targetPos,
      decision: `Scanning input[${i}] = ${val}. Output slot is count[${val}] - 1 = ${targetPos}. Placed ${val} into output[${targetPos}]; decremented count[${val}].`,
    });
  }

  steps.push({
    input: [...output],
    count: [...count],
    output: [...output],
    phase: "COMPLETE · SORTED OUTPUT ✓",
    activeInput: null,
    activeCount: null,
    activeOutput: null,
    decision: `Counting Sort Complete! Output [${output.join(", ")}] constructed in linear O(n + k) time.`,
  });

  return steps;
}

function CountingSortVisualizer() {
  const steps = useMemo(() => generateDetailedCountingSortSteps(), []);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const step = steps[currentStep] || steps[0];

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      if (currentStep < steps.length - 1) {
        timer = setTimeout(() => setCurrentStep((s) => s + 1), speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed]);

  return (
    <EditorialCard className="w-full mb-6">
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            Interactive Visualizer · Counting Sort
          </span>
          <span className="text-slate-400 text-xs font-mono">/</span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Step {String(currentStep + 1).padStart(2, "0")} of {String(steps.length).padStart(2, "0")}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-mono text-xs font-bold">
          {step.phase}
        </span>
      </div>

      {/* Decision Banner */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 mb-4 text-xs sm:text-sm text-slate-800 font-mono flex items-start gap-2.5 shadow-2xs">
        <span className="text-blue-700 font-bold shrink-0">▸</span>
        <span className="leading-snug font-medium flex-1">{step.decision}</span>
      </div>

      {/* 3 Synchronized Arrays */}
      <div className="space-y-4 mb-4">
        {/* 1. Input Array */}
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <span className="text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider block mb-2">
            1. Input Array
          </span>
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {step.input.map((val, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[48px]">
                <span className="text-[9px] font-mono text-slate-500 font-bold">
                  {idx === step.activeInput ? "↓ scan" : ""}
                </span>
                <div className={`w-full h-10 flex items-center justify-center rounded-lg border font-mono font-bold text-sm ${
                  idx === step.activeInput
                    ? "bg-blue-600 text-white border-blue-700 ring-2 ring-blue-300 scale-105"
                    : "bg-slate-50 text-slate-900 border-slate-300"
                }`}>
                  {val}
                </div>
                <span className="text-[9px] font-mono text-slate-400">[{idx}]</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Frequency / Count Array */}
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <span className="text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider block mb-2">
            2. Count Array (Frequencies &amp; Prefix Sums)
          </span>
          <div className="flex items-center gap-1.5 overflow-x-auto py-1">
            {step.count.map((countVal, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[42px]">
                <span className="text-[9px] font-mono text-slate-500 font-bold">
                  {idx === step.activeCount ? "★" : ""}
                </span>
                <div className={`w-full h-9 flex items-center justify-center rounded-lg border font-mono font-bold text-xs ${
                  idx === step.activeCount
                    ? "bg-amber-100 text-amber-900 border-amber-500 ring-2 ring-amber-300 scale-105"
                    : "bg-slate-50 text-slate-800 border-slate-200"
                }`}>
                  {countVal}
                </div>
                <span className="text-[9px] font-mono text-slate-500 font-semibold">[{idx}]</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Output Array */}
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
          <span className="text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider block mb-2">
            3. Output Array (Stably Built)
          </span>
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {step.output.map((outVal, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[48px]">
                <span className="text-[9px] font-mono text-emerald-700 font-bold">
                  {idx === step.activeOutput ? "✓ placed" : ""}
                </span>
                <div className={`w-full h-10 flex items-center justify-center rounded-lg border font-mono font-bold text-sm ${
                  idx === step.activeOutput
                    ? "bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-300 scale-105"
                    : outVal !== null
                    ? "bg-emerald-50 text-emerald-900 border-emerald-400"
                    : "bg-slate-50 border-dashed border-slate-300 text-slate-400"
                }`}>
                  {outVal !== null ? outVal : "·"}
                </div>
                <span className="text-[9px] font-mono text-slate-400">[{idx}]</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SortControlsToolbar
        currentStep={currentStep}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onPrev={() => { setIsPlaying(false); if (currentStep > 0) setCurrentStep((s) => s - 1); }}
        onNext={() => { setIsPlaying(false); if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1); }}
        onPlay={() => {
          if (currentStep >= steps.length - 1) {
            setCurrentStep(0);
            setIsPlaying(true);
          } else {
            setIsPlaying(!isPlaying);
          }
        }}
        onReset={() => { setIsPlaying(false); setCurrentStep(0); }}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   7. RADIX SORT VISUALIZER
───────────────────────────────────────── */

function generateDetailedRadixSortSteps(initial = [170, 45, 75, 90, 802, 24, 2, 66]) {
  const steps = [];
  let a = [...initial];
  const n = a.length;
  const maxVal = Math.max(...a);

  steps.push({
    arr: [...a],
    exp: 1,
    digitName: "ONES DIGIT",
    buckets: Array.from({ length: 10 }, () => []),
    activeItem: null,
    activeBucket: null,
    phase: "PASS 1 · ONES DIGIT (exp = 1)",
    decision: `Initial multi-digit array. Maximum value = ${maxVal} (up to 3 digits). Processing digit-by-digit from LSD (Ones) to MSD (Hundreds).`,
  });

  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    const digitName = exp === 1 ? "ONES DIGIT" : exp === 10 ? "TENS DIGIT" : "HUNDREDS DIGIT";
    const buckets = Array.from({ length: 10 }, () => []);

    for (let i = 0; i < n; i++) {
      const num = a[i];
      const digit = Math.floor(num / exp) % 10;
      buckets[digit].push(num);

      steps.push({
        arr: [...a],
        exp,
        digitName,
        buckets: buckets.map((b) => [...b]),
        activeItem: i,
        activeBucket: digit,
        phase: `PASS FOR ${digitName} (exp = ${exp})`,
        decision: `Value ${num}: ${digitName.toLowerCase()} is ${digit} → Deposited into Bucket [${digit}].`,
      });
    }

    const newArr = [];
    for (let b = 0; b < 10; b++) {
      for (const val of buckets[b]) {
        newArr.push(val);
      }
    }
    a = [...newArr];

    steps.push({
      arr: [...a],
      exp,
      digitName,
      buckets: buckets.map((b) => [...b]),
      activeItem: null,
      activeBucket: null,
      phase: `REASSEMBLED AFTER ${digitName}`,
      decision: `Collected numbers in order from buckets 0..9. Array is now stably sorted by ${digitName.toLowerCase()}: [${a.join(", ")}].`,
    });
  }

  steps.push({
    arr: [...a],
    exp: null,
    digitName: "COMPLETE",
    buckets: Array.from({ length: 10 }, () => []),
    activeItem: null,
    activeBucket: null,
    phase: "COMPLETE · FULLY SORTED ✓",
    decision: `Radix Sort complete! Array ordered in O(d · (n + b)) linear time across all digit places: [${a.join(", ")}].`,
  });

  return steps;
}

function RadixSortVisualizer() {
  const steps = useMemo(() => generateDetailedRadixSortSteps(), []);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  const step = steps[currentStep] || steps[0];

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      if (currentStep < steps.length - 1) {
        timer = setTimeout(() => setCurrentStep((s) => s + 1), speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, steps.length, speed]);

  return (
    <EditorialCard className="w-full mb-6">
      <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            Interactive Visualizer · Radix Sort (LSD)
          </span>
          <span className="text-slate-400 text-xs font-mono">/</span>
          <span className="text-xs font-mono font-bold text-slate-700">
            Step {String(currentStep + 1).padStart(2, "0")} of {String(steps.length).padStart(2, "0")}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-mono text-xs font-bold">
          {step.phase}
        </span>
      </div>

      {/* Decision Banner */}
      <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5 mb-4 text-xs sm:text-sm text-slate-800 font-mono flex items-start gap-2.5 shadow-2xs">
        <span className="text-blue-700 font-bold shrink-0">▸</span>
        <span className="leading-snug font-medium flex-1">{step.decision}</span>
      </div>

      {/* Array Canvas with Active Digit Highlight */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 mb-4 shadow-2xs">
        <span className="text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider block mb-2">
          Current Array State (Active digit highlighted)
        </span>
        <div className="flex items-center gap-2 overflow-x-auto py-2">
          {step.arr.map((val, idx) => {
            const strVal = String(val);
            const digit = step.exp ? Math.floor(val / step.exp) % 10 : null;
            const isActiveItem = idx === step.activeItem;

            return (
              <div key={idx} className="flex flex-col items-center gap-1 min-w-0 flex-1 max-w-[56px]">
                <span className="text-[9px] font-mono text-blue-700 font-bold">
                  {isActiveItem ? "↓ deposit" : ""}
                </span>
                <div className={`w-full h-11 flex items-center justify-center rounded-lg border font-mono font-bold text-xs sm:text-sm ${
                  isActiveItem
                    ? "bg-blue-600 text-white border-blue-700 ring-2 ring-blue-300 scale-105"
                    : "bg-slate-50 text-slate-900 border-slate-300"
                }`}>
                  {step.exp ? (
                    <span>
                      {strVal.slice(0, -Math.log10(step.exp) - 1)}
                      <span className="text-amber-500 font-black underline underline-offset-2">
                        {digit}
                      </span>
                      {strVal.slice(-Math.log10(step.exp) || strVal.length)}
                    </span>
                  ) : (
                    strVal
                  )}
                </div>
                <span className="text-[9px] font-mono text-slate-400">[{idx}]</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 10 Digit Buckets (0 to 9) */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 mb-4 shadow-2xs">
        <span className="text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider block mb-2">
          Digit Buckets [0..9]
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-1.5">
          {step.buckets.map((items, b) => {
            const isActiveBucket = b === step.activeBucket;
            return (
              <div
                key={b}
                className={`rounded-lg border p-1.5 flex flex-col min-h-[64px] font-mono text-xs transition-all ${
                  isActiveBucket
                    ? "bg-amber-100 border-amber-500 ring-2 ring-amber-300 scale-105"
                    : "bg-white border-slate-200"
                }`}
              >
                <span className="text-[10px] font-bold text-slate-500 pb-1 border-b border-slate-100">
                  B[{b}]
                </span>
                <div className="flex-1 flex flex-col justify-end gap-1 pt-1">
                  {items.map((it, i) => (
                    <span key={i} className="text-[11px] font-bold text-slate-900 bg-slate-100 px-1 py-0.5 rounded text-center">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SortControlsToolbar
        currentStep={currentStep}
        totalSteps={steps.length}
        isPlaying={isPlaying}
        onPrev={() => { setIsPlaying(false); if (currentStep > 0) setCurrentStep((s) => s - 1); }}
        onNext={() => { setIsPlaying(false); if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1); }}
        onPlay={() => {
          if (currentStep >= steps.length - 1) {
            setCurrentStep(0);
            setIsPlaying(true);
          } else {
            setIsPlaying(!isPlaying);
          }
        }}
        onReset={() => { setIsPlaying(false); setCurrentStep(0); }}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   CODE SNIPPETS
───────────────────────────────────────── */

const CODE_BUBBLE_C = `#include <stdio.h>

void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;  // optimisation flag

        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = 1;
            }
        }

        // if no swap occurred, array is already sorted
        if (swapped == 0) break;
    }
}`;

const CODE_BUBBLE_CPP = `#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`;

const CODE_SELECTION_C = `#include <stdio.h>

void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx])
                minIdx = j;
        }

        // swap minimum with first unsorted element
        if (minIdx != i) {
            int temp = arr[i];
            arr[i] = arr[minIdx];
            arr[minIdx] = temp;
        }
    }
}`;

const CODE_SELECTION_CPP = `#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx != i) swap(arr[i], arr[minIdx]);
    }
}`;

const CODE_INSERTION_C = `#include <stdio.h>

void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        // shift elements greater than key to the right
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;
    }
}`;

const CODE_INSERTION_CPP = `#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`;

const CODE_QUICK_C = `#include <stdio.h>

void swap(int* a, int* b) {
    int temp = *a; *a = *b; *b = temp;
}

// Lomuto partition scheme — pivot = last element
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;

    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`;

const CODE_QUICK_CPP = `#include <iostream>
#include <vector>
using namespace std;

int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`;

const CODE_MERGE_C = `#include <stdio.h>
#include <stdlib.h>

void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    int* L = (int*)malloc(n1 * sizeof(int));
    int* R = (int*)malloc(n2 * sizeof(int));

    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else              arr[k++] = R[j++];
    }

    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];

    free(L);
    free(R);
}

void mergeSort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}`;

const CODE_MERGE_CPP = `#include <iostream>
#include <vector>
using namespace std;

void merge(vector<int>& arr, int left, int mid, int right) {
    vector<int> L(arr.begin() + left, arr.begin() + mid + 1);
    vector<int> R(arr.begin() + mid + 1, arr.begin() + right + 1);

    int i = 0, j = 0, k = left;
    while (i < L.size() && j < R.size()) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else              arr[k++] = R[j++];
    }
    while (i < L.size()) arr[k++] = L[i++];
    while (j < R.size()) arr[k++] = R[j++];
}

void mergeSort(vector<int>& arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}`;

const CODE_HEAP_C = `#include <stdio.h>

void swap(int* a, int* b) {
    int temp = *a; *a = *b; *b = temp;
}

void heapify(int arr[], int n, int i) {
    int largest = i;
    int left    = 2 * i + 1;
    int right   = 2 * i + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;

    if (largest != i) {
        swap(&arr[i], &arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    // Phase 1: Build max heap (bottom-up)
    for (int i = n / 2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Phase 2: Extract maximum one by one
    for (int i = n - 1; i > 0; i--) {
        swap(&arr[0], &arr[i]);
        heapify(arr, i, 0);
    }
}`;

const CODE_HEAP_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void heapify(vector<int>& arr, int n, int i) {
    int largest = i;
    int l = 2 * i + 1, r = 2 * i + 2;
    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;
    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}
`;

const CODE_COUNTING_C = `#include <stdio.h>
#include <stdlib.h>

void countingSort(int arr[], int n) {
    int max = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i] > max) max = arr[i];

    int* count = (int*)calloc(max + 1, sizeof(int));
    for (int i = 0; i < n; i++) count[arr[i]]++;

    for (int i = 1; i <= max; i++) count[i] += count[i - 1];

    int* output = (int*)malloc(n * sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }

    for (int i = 0; i < n; i++) arr[i] = output[i];

    free(count);
    free(output);
}`;

const CODE_COUNTING_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void countingSort(vector<int>& arr) {
    int max = *max_element(arr.begin(), arr.end());
    int n = arr.size();

    vector<int> count(max + 1, 0);
    for (int x : arr) count[x]++;

    for (int i = 1; i <= max; i++) count[i] += count[i - 1];

    vector<int> output(n);
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }

    arr = output;
}`;

const CODE_RADIX_C = `#include <stdio.h>
#include <stdlib.h>

int getMax(int arr[], int n) {
    int max = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i] > max) max = arr[i];
    return max;
}

void countSortByDigit(int arr[], int n, int exp) {
    int* output = (int*)malloc(n * sizeof(int));
    int count[10] = {0};

    for (int i = 0; i < n; i++) count[(arr[i] / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];

    for (int i = n - 1; i >= 0; i--) {
        int digit = (arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }

    for (int i = 0; i < n; i++) arr[i] = output[i];
    free(output);
}

void radixSort(int arr[], int n) {
    int max = getMax(arr, n);
    for (int exp = 1; max / exp > 0; exp *= 10)
        countSortByDigit(arr, n, exp);
}`;

const CODE_RADIX_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void countSortByDigit(vector<int>& arr, int exp) {
    int n = arr.size();
    vector<int> output(n);
    int count[10] = {0};

    for (int x : arr) count[(x / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];

    for (int i = n - 1; i >= 0; i--) {
        int d = (arr[i] / exp) % 10;
        output[count[d] - 1] = arr[i];
        count[d]--;
    }
    arr = output;
}

void radixSort(vector<int>& arr) {
    int maxVal = *max_element(arr.begin(), arr.end());
    for (int exp = 1; maxVal / exp > 0; exp *= 10)
        countSortByDigit(arr, exp);
}`;

/* ─────────────────────────────────────────
   ALGORITHM STEPS DATA
───────────────────────────────────────── */

const BUBBLE_STEPS = [
  { num: "01", title: "Scan adjacent pairs", desc: "Start at index 0 and compare neighboring elements arr[j] and arr[j + 1]." },
  { num: "02", title: "Swap if out of order", desc: "If arr[j] > arr[j + 1], swap them so the larger element bubbles towards the right." },
  { num: "03", title: "Complete pass boundary", desc: "After pass i, the largest unsorted element settles in its permanent position at index n - 1 - i." },
  { num: "04", title: "Check swapped flag", desc: "If an entire pass completes with zero swaps, the array is already sorted; terminate early." },
];

const BUBBLE_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(n²) worst / O(n) best", note: "Best case O(n) achieved with swapped flag optimization" },
  { label: "SPACE COMPLEXITY", value: "O(1)", note: "In-place memory with constant auxiliary variables" },
  { label: "STABILITY", value: "Stable", note: "Equal elements are never swapped across each other" },
];

const SELECTION_STEPS = [
  { num: "01", title: "Initialize minimum index", desc: "Assume the current starting position i contains the minimum unsorted value (minIdx = i)." },
  { num: "02", title: "Linear scan for true minimum", desc: "Inspect index j from i + 1 to n - 1. Whenever arr[j] < arr[minIdx], update minIdx = j." },
  { num: "03", title: "Perform single swap", desc: "Swap arr[i] with arr[minIdx] to place the absolute minimum at the front of unsorted portion." },
  { num: "04", title: "Advance boundary", desc: "Increment i and repeat for the remaining n - 1 elements (always performs exactly ≤ n - 1 swaps)." },
];

const SELECTION_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(n²) in all cases", note: "Always inspects every unsorted element regardless of initial order" },
  { label: "SPACE COMPLEXITY", value: "O(1)", note: "In-place memory; optimal when write operations are expensive" },
  { label: "STABILITY", value: "Not Stable", note: "Long-range swaps can jump equal elements past each other" },
];

const INSERTION_STEPS = [
  { num: "01", title: "Select key element", desc: "Iterate from i = 1 to n - 1, picking key = arr[i] to insert into sorted prefix arr[0..i-1]." },
  { num: "02", title: "Compare leftwards", desc: "Compare key against elements arr[j] moving backwards from j = i - 1." },
  { num: "03", title: "Shift larger elements right", desc: "While j >= 0 and arr[j] > key, copy arr[j] into arr[j + 1] to create vacancy." },
  { num: "04", title: "Drop key into position", desc: "Insert key into the correct vacant slot arr[j + 1] and advance to next index." },
];

const INSERTION_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(n²) worst / O(n) best", note: "Runs in linear O(n) time on nearly-sorted arrays" },
  { label: "SPACE COMPLEXITY", value: "O(1)", note: "In-place online algorithm that sorts streaming inputs" },
  { label: "STABILITY", value: "Stable", note: "Only strictly greater elements are shifted" },
];

const QUICK_STEPS = [
  { num: "01", title: "Select pivot element", desc: "Choose a pivot (e.g. last element in Lomuto partition scheme or median-of-three)." },
  { num: "02", title: "Partition array", desc: "Rearrange subarray so all elements <= pivot move to the left and elements > pivot move to right." },
  { num: "03", title: "Place pivot at split index", desc: "Swap pivot into index pi between partitions; pivot is now in its final sorted position." },
  { num: "04", title: "Recursive divide & conquer", desc: "Recursively call Quick Sort on left partition [low..pi-1] and right partition [pi+1..high]." },
];

const QUICK_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(n log n) avg / O(n²) worst", note: "Worst case on sorted arrays with bad pivot; O(n log n) expected" },
  { label: "SPACE COMPLEXITY", value: "O(log n) call stack", note: "In-place array rearrangement with logarithmic recursion depth" },
  { label: "STABILITY", value: "Not Stable", note: "Partitioning swaps can reorder identical elements" },
];

const MERGE_STEPS = [
  { num: "01", title: "Divide into halves", desc: "Compute midpoint mid = left + (right - left) / 2 to divide array into equal subproblems." },
  { num: "02", title: "Conquer recursively", desc: "Recursively sort left half [left..mid] and right half [mid+1..right]." },
  { num: "03", title: "Two-pointer merge buffer", desc: "Merge the two sorted subarrays into a temporary buffer comparing front elements." },
  { num: "04", title: "Copy back to original", desc: "Write merged sorted elements back into original array range [left..right]." },
];

const MERGE_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(n log n) in all cases", note: "Guaranteed upper bound with zero worst-case degradation" },
  { label: "SPACE COMPLEXITY", value: "O(n) auxiliary", note: "Requires temporary memory buffer during merge phase" },
  { label: "STABILITY", value: "Stable", note: "Prefers left subarray element on equality (L[i] <= R[j])" },
];

const HEAP_STEPS = [
  { num: "01", title: "Build a Max Heap", desc: "Rearrange the array bottom-up from last non-leaf index ⌊n/2⌋ - 1 down to 0 so every parent node is greater than or equal to its children." },
  { num: "02", title: "Identify Global Maximum", desc: "By the Max Heap invariant, the largest element of the active heap is always situated at root index 0." },
  { num: "03", title: "Move Maximum to Sorted Portion", desc: "Swap root arr[0] with the last element in the active heap (arr[heapSize - 1])." },
  { num: "04", title: "Reduce Active Heap Boundary", desc: "Decrement the active heap size by 1 so the extracted maximum remains permanently fixed in the sorted section." },
  { num: "05", title: "Heapify Root", desc: "Call heapify on root (index 0) to trickle down the new root and restore the Max Heap property." },
  { num: "06", title: "Repeat Until Sorted", desc: "Repeat steps 02–05 until active heap size decreases to 1. The entire array is now sorted in ascending order." },
];

const HEAP_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(n log n) in all cases", note: "O(n) heap build + n extractions at O(log n) each" },
  { label: "SPACE COMPLEXITY", value: "O(1)", note: "In-place heap transformation without auxiliary buffers" },
  { label: "STABILITY", value: "Not Stable", note: "Tree parent-child swaps alter equal element ordering" },
];

const COUNTING_STEPS = [
  { num: "01", title: "Find maximum value", desc: "Determine range max to allocate frequency count array of size max + 1." },
  { num: "02", title: "Count frequencies", desc: "Iterate through input array and increment count[arr[i]] for each occurrence." },
  { num: "03", title: "Compute prefix sums", desc: "Transform count[i] += count[i - 1] so each entry indicates output ending index." },
  { num: "04", title: "Build output right-to-left", desc: "Traverse input in reverse to place items into output array, preserving stability." },
];

const COUNTING_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(n + k)", note: "Linear time when range k = max - min + 1 is proportional to n" },
  { label: "SPACE COMPLEXITY", value: "O(k) count + O(n) output", note: "Requires auxiliary count table and output array" },
  { label: "STABILITY", value: "Stable", note: "Reverse traversal guarantees first occurrence stays first" },
];

const RADIX_STEPS = [
  { num: "01", title: "Determine max digits", desc: "Find max element to establish total digit positions d (units, tens, hundreds...)." },
  { num: "02", title: "Initialize digit exponent", desc: "Start with exp = 1 for the least significant digit (LSD)." },
  { num: "03", title: "Stable counting sub-sort", desc: "Run stable Counting Sort on array keyed on (arr[i] / exp) % 10." },
  { num: "04", title: "Multiply exponent & repeat", desc: "Multiply exp *= 10 and repeat until all digit places have been processed." },
];

const RADIX_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(d · (n + b)) ≈ O(nk)", note: "d passes over base b; linear time for fixed-width integers" },
  { label: "SPACE COMPLEXITY", value: "O(n + b)", note: "Memory for counting sort buckets and output buffer" },
  { label: "STABILITY", value: "Stable", note: "Relies on stable subroutine to build sorted order incrementally" },
];

/* ─────────────────────────────────────────
   MCQ QUESTIONS & COMPACT QUIZ COMPONENT
───────────────────────────────────────── */

const QUIZ_QUESTIONS = [
  {
    question: "What is the worst case time complexity of Bubble Sort?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    answer: "O(n²)",
    explanation: "Bubble Sort has two nested loops each running up to n times — giving O(n²) comparisons in the worst case (reverse sorted array).",
  },
  {
    question: "Which sorting algorithm is best for nearly sorted arrays?",
    options: ["Quick Sort", "Merge Sort", "Insertion Sort", "Selection Sort"],
    answer: "Insertion Sort",
    explanation: "Insertion Sort is O(n) on nearly sorted arrays since very few shifts are needed — it is the only comparison sort with O(n) best case.",
  },
  {
    question: "What is the best case time complexity of Quick Sort?",
    options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
    answer: "O(n log n)",
    explanation: "Best case occurs when pivot always divides the array into two equal halves, giving a balanced recursion tree of depth log n.",
  },
  {
    question: "Which sorting algorithm is stable?",
    options: ["Quick Sort", "Heap Sort", "Selection Sort", "Merge Sort"],
    answer: "Merge Sort",
    explanation: "Merge Sort is stable — equal elements maintain their original relative order. Quick Sort and Heap Sort are NOT stable.",
  },
  {
    question: "What is the space complexity of Merge Sort?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation: "Merge Sort requires O(n) auxiliary space for the temporary arrays used during the merge step.",
  },
  {
    question: "What is the worst case time complexity of Quick Sort?",
    options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
    answer: "O(n²)",
    explanation: "Worst case occurs when pivot is always the smallest or largest element (sorted/reverse-sorted array with last-element pivot).",
  },
  {
    question: "Counting Sort is most efficient when:",
    options: [
      "Elements are large integers",
      "Range of elements (k) is small compared to n",
      "Array is nearly sorted",
      "Array has many duplicates",
    ],
    answer: "Range of elements (k) is small compared to n",
    explanation: "Counting Sort is O(n + k). When k = O(n), it runs in linear O(n) time — faster than any comparison-based sort.",
  },
  {
    question: "What is the time complexity of Heap Sort?",
    options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
    answer: "O(n log n)",
    explanation: "Building the max heap takes O(n). Each of the n extractions requires O(log n) heapify. Total: O(n) + O(n log n) = O(n log n).",
  },
  {
    question: "Radix Sort processes digits from:",
    options: [
      "Most significant to least significant",
      "Least significant to most significant",
      "Random order",
      "Middle digit outward",
    ],
    answer: "Least significant to most significant",
    explanation: "LSD Radix Sort starts from the rightmost (least significant) digit and moves left, using a stable sort at each pass.",
  },
  {
    question: "Which sort has O(1) auxiliary space and O(n log n) guaranteed time?",
    options: ["Merge Sort", "Counting Sort", "Quick Sort", "Heap Sort"],
    answer: "Heap Sort",
    explanation: "Heap Sort is in-place (O(1) space) and always O(n log n). Merge Sort uses O(n) space. Quick Sort degrades to O(n²) in worst case.",
  },
  {
    question: "What is the theoretical lower bound for any comparison-based sorting algorithm?",
    options: ["O(n)", "O(log n)", "Ω(n log n)", "O(n²)"],
    answer: "Ω(n log n)",
    explanation: "Comparison sorts cannot beat Ω(n log n) in the worst case — proven via decision-tree height on n! permutations.",
  },
  {
    question: "Which sorting algorithm is an 'online' algorithm, sorting data as it arrives?",
    options: ["Quick Sort", "Heap Sort", "Insertion Sort", "Counting Sort"],
    answer: "Insertion Sort",
    explanation: "Insertion Sort can insert each new arriving item into the already sorted prefix without requiring the full dataset upfront.",
  },
];

function QuizComponent() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = QUIZ_QUESTIONS[current];
  const choose = (opt) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    setSelected(null);
    if (current + 1 < QUIZ_QUESTIONS.length) setCurrent((c) => c + 1);
    else setDone(true);
  };
  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <EditorialCard className="text-center py-6">
        <div className="text-4xl mb-2">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1 font-mono">Quiz Complete!</h3>
        <p className={`text-3xl sm:text-4xl font-extrabold mb-1.5 font-mono ${pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-700" : "text-red-700"}`}>
          {pct}%
        </p>
        <p className="text-slate-600 mb-5 text-xs sm:text-sm font-medium">
          {score} of {QUIZ_QUESTIONS.length} questions answered correctly
        </p>
        <button
          type="button"
          onClick={restart}
          className="cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
        >
          <span>↻ RESTART QUIZ</span>
        </button>
      </EditorialCard>
    );
  }

  return (
    <EditorialCard className="w-full">
      {/* Progress header */}
      <div className="flex items-center gap-3 mb-3.5">
        <div className="flex-1 bg-slate-100 rounded-full h-1.5">
          <div
            className="bg-blue-700 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-600 text-xs font-mono font-bold shrink-0">
          {current + 1} / {QUIZ_QUESTIONS.length}
        </span>
      </div>

      {/* Question Header & Title */}
      <p className="text-[11px] text-blue-700 font-mono font-bold tracking-widest uppercase mb-1">
        Question {current + 1}
      </p>
      <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-4 leading-snug">
        {q.question}
      </h3>

      {/* Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2">
        {q.options.map((opt, i) => {
          let style = "border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/20 text-slate-800";
          if (selected !== null) {
            if (opt === q.answer) {
              style = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
            } else if (opt === selected) {
              style = "border-red-400 bg-red-50 text-red-900";
            } else {
              style = "border-slate-200 bg-slate-50/70 text-slate-400";
            }
          }
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(opt)}
              className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all flex items-start gap-2.5 ${style} ${selected === null ? "cursor-pointer" : "cursor-default"}`}
            >
              <span className="text-slate-500 font-mono font-bold shrink-0">
                {String.fromCharCode(65 + i)}.
              </span>
              <span className="flex-1">{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Result / Explanation immediately followed by Next Question Button */}
      {selected !== null && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col gap-3">
          <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <span className={`font-bold mr-2 ${selected === q.answer ? "text-emerald-700" : "text-red-700"}`}>
              {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
            </span>
            {q.explanation}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={next}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
            >
              <span>{current + 1 < QUIZ_QUESTIONS.length ? "Next Question →" : "See Results"}</span>
            </button>
          </div>
        </div>
      )}
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   REVISION NOTES DATA
───────────────────────────────────────── */

const REVISION_DATA = [
  "Bubble Sort = O(n²) worst, O(n) best with swapped flag, Stable, O(1) space",
  "Selection Sort = O(n²) in all cases, NOT stable, O(1) space, at most n - 1 swaps",
  "Insertion Sort = O(n²) worst, O(n) best, Stable, O(1) space, online algorithm",
  "Quick Sort = O(n log n) average, O(n²) worst, NOT stable, O(log n) call stack",
  "Merge Sort = O(n log n) guaranteed, Stable, O(n) space, optimal for linked lists",
  "Heap Sort = O(n log n) guaranteed, NOT stable, O(1) space, in-place priority queue",
  "Counting Sort = O(n + k) linear, Stable, O(k) space, bounded discrete integers only",
  "Radix Sort = O(d · (n + b)) linear, Stable, O(n + b) space, non-comparison digit sort",
  "Stable Sorts: Bubble, Insertion, Merge, Counting, Radix",
  "In-Place Sorts (O(1) auxiliary): Bubble, Selection, Insertion, Quick, Heap",
  "Comparison Lower Bound: Any comparison sort requires at least Ω(n log n) operations",
  "External Sorting: Merge Sort is the standard algorithm for disk-resident massive files",
];

/* ─────────────────────────────────────────
   INTERVIEW & LEETCODE DATA
───────────────────────────────────────── */

const SORTING_INTERVIEW_QUESTIONS = [
  [1, "Sort an Array of 0s, 1s, and 2s (Dutch National Flag)", "sort-colors"],
  [2, "Kth Largest Element in an Array (QuickSelect / Heap)", "kth-largest-element-in-an-array"],
  [3, "Sort Characters / Elements By Frequency", "sort-characters-by-frequency"],
  [4, "Merge Sorted Array (In-Place Without Extra Space)", "merge-sorted-array"],
  [5, "Count Inversions in an Array using Merge Sort", null],
  [6, "Sort a Nearly Sorted (K-Sorted) Array Efficiently", null],
  [7, "Merge K Sorted Lists / Arrays", "merge-k-sorted-lists"],
  [8, "Minimum Number of Swaps Required to Sort an Array", null],
  [9, "Sort an Array of Strings by Custom Length / Order", "custom-sort-string"],
  [10, "Largest Number Formable from Array Digits", "largest-number"],
];

const SORTING_LEETCODE_PROBLEMS = [
  { num: 912, title: "Sort an Array", diff: "Medium", tag: "Merge / Quick Sort", slug: "sort-an-array" },
  { num: 75,  title: "Sort Colors (Dutch National Flag)", diff: "Medium", tag: "Two Pointer", slug: "sort-colors" },
  { num: 215, title: "Kth Largest Element in Array", diff: "Medium", tag: "QuickSelect / Heap", slug: "kth-largest-element-in-an-array" },
  { num: 347, title: "Top K Frequent Elements", diff: "Medium", tag: "Counting / Heap", slug: "top-k-frequent-elements" },
  { num: 56,  title: "Merge Intervals", diff: "Medium", tag: "Sorting Intervals", slug: "merge-intervals" },
  { num: 148, title: "Sort List", diff: "Medium", tag: "Merge Sort on LL", slug: "sort-list" },
  { num: 315, title: "Count of Smaller Numbers After Self", diff: "Hard", tag: "Merge Sort", slug: "count-of-smaller-numbers-after-self" },
  { num: 493, title: "Reverse Pairs", diff: "Hard", tag: "Merge Sort", slug: "reverse-pairs" },
  { num: 179, title: "Largest Number", diff: "Medium", tag: "Custom Sort", slug: "largest-number" },
  { num: 164, title: "Maximum Gap", diff: "Hard", tag: "Radix / Bucket Sort", slug: "maximum-gap" },
];

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Bubble Sort", "#bubble"],
  ["Selection Sort", "#selection"],
  ["Insertion Sort", "#insertion"],
  ["Quick Sort", "#quick"],
  ["Merge Sort", "#merge"],
  ["Heap Sort", "#heap"],
  ["Counting Sort", "#counting"],
  ["Radix Sort", "#radix"],
  ["Decision Guide", "#when"],
  ["Quiz", "#quiz"],
  ["Interview Questions", "#interview"],
  ["LeetCode", "#leetcode"],
];

/* ─────────────────────────────────────────
   MAIN PAGE COMPONENT
───────────────────────────────────────── */

function Sorting() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>ALGORITHMS · SORTING</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800 shadow-2xs">
              TOPIC · 04
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Sorting Algorithms
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6 font-medium">
            Sorting rearranges elements into a specified sequence — ascending or descending.
            It is among the most fundamental computational operations in computer science, powering
            search indexing, database query planners, graphics pipelines, and operating systems.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["Comparison Lower Bound", "Ω(n log n)", "yellow"],
              ["Fastest In Practice", "Quick Sort", "green"],
              ["Guaranteed Stable", "Merge Sort", "cyan"],
              ["In-Place O(n log n)", "Heap Sort", "green"],
              ["Non-Comparison Linear", "Counting / Radix", "cyan"],
            ].map(([op, tc, c]) => (
              <div
                key={op}
                className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs"
              >
                <span className="text-slate-800 text-xs font-semibold">{op}</span>
                <Badge color={c}>{tc}</Badge>
              </div>
            ))}
          </div>

          {/* Jump To Navigation */}
          <div className="pt-6 border-t border-slate-200">
            <div className="text-slate-600 uppercase tracking-wider text-xs font-mono font-bold mb-3">
              JUMP TO:
            </div>
            <div className="flex flex-wrap items-center gap-2 max-w-full">
              {JUMP_LINKS.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-xs font-mono px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800 hover:border-blue-500 hover:text-blue-700 transition-colors shadow-2xs font-semibold"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* ── OVERVIEW / COMPARISON TABLE SECTION ── */}
        <Section id="overview">
          <SectionTitle marker="TAXONOMY & METRICS">All Sorting Algorithms — At a Glance</SectionTitle>
          <EditorialCard className="mb-6">
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full min-w-[620px] text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Algorithm</th>
                    <th className="p-3 text-center font-bold font-mono text-emerald-800">Best Case</th>
                    <th className="p-3 text-center font-bold font-mono text-amber-800">Average Case</th>
                    <th className="p-3 text-center font-bold font-mono text-red-800">Worst Case</th>
                    <th className="p-3 text-center font-bold font-mono text-blue-800">Space</th>
                    <th className="p-3 text-center font-bold font-mono text-slate-900">Stable?</th>
                    <th className="p-3 text-center font-bold font-mono text-slate-900">In-Place?</th>
                    <th className="p-3 text-left font-bold font-mono text-slate-700">Type</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Bubble Sort",    "O(n)",       "O(n²)",      "O(n²)",      "O(1)",    "Yes", "Yes", "Comparison"],
                    ["Selection Sort", "O(n²)",      "O(n²)",      "O(n²)",      "O(1)",    "No",  "Yes", "Comparison"],
                    ["Insertion Sort", "O(n)",       "O(n²)",      "O(n²)",      "O(1)",    "Yes", "Yes", "Comparison"],
                    ["Quick Sort",     "O(n log n)", "O(n log n)", "O(n²)",      "O(log n)","No",  "Yes", "Divide & Conquer"],
                    ["Merge Sort",     "O(n log n)", "O(n log n)", "O(n log n)", "O(n)",    "Yes", "No",  "Divide & Conquer"],
                    ["Heap Sort",      "O(n log n)", "O(n log n)", "O(n log n)", "O(1)",    "No",  "Yes", "Comparison (Heap)"],
                    ["Counting Sort",  "O(n + k)",   "O(n + k)",   "O(n + k)",   "O(k)",    "Yes", "No",  "Non-comparison"],
                    ["Radix Sort",     "O(d·(n+b))", "O(d·(n+b))", "O(d·(n+b))", "O(n+b)",  "Yes", "No",  "Non-comparison"],
                  ].map(([algo, best, avg, worst, space, stable, inPlace, type], i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/60 transition-colors">
                      <td className="p-3 font-semibold text-slate-900">{algo}</td>
                      <td className="p-3 text-center font-mono text-emerald-800 font-bold">{best}</td>
                      <td className="p-3 text-center font-mono text-amber-800 font-bold">{avg}</td>
                      <td className="p-3 text-center font-mono text-red-800 font-bold">{worst}</td>
                      <td className="p-3 text-center font-mono text-blue-800 font-bold">{space}</td>
                      <td className="p-3 text-center font-semibold">
                        <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${stable === "Yes" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>
                          {stable}
                        </span>
                      </td>
                      <td className="p-3 text-center font-semibold">
                        <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${inPlace === "Yes" ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"}`}>
                          {inPlace}
                        </span>
                      </td>
                      <td className="p-3 text-slate-600 text-xs font-mono">{type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900 mb-2 font-mono flex items-center gap-2">
                <span className="text-emerald-700">✓</span> Stable Sorting Algorithms
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                A sorting algorithm is <span className="font-bold text-slate-900">stable</span> if two elements with equal keys appear in the same relative order in the sorted output as they did in the input.
              </p>
              <p className="mt-2 text-xs font-mono text-emerald-800 font-bold">
                Stable: Bubble, Insertion, Merge, Counting, Radix
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs">
              <h3 className="text-sm font-bold text-slate-900 mb-2 font-mono flex items-center gap-2">
                <span className="text-blue-700">📦</span> In-Place Sorting Algorithms
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                An algorithm is <span className="font-bold text-slate-900">in-place</span> if it modifies the input array without allocating extra auxiliary memory proportional to the input size (auxiliary space is O(1) or O(log n) call stack).
              </p>
              <p className="mt-2 text-xs font-mono text-blue-800 font-bold">
                In-Place: Bubble, Selection, Insertion, Quick, Heap
              </p>
            </div>
          </div>
        </Section>

        {/* ── 1. BUBBLE SORT SECTION ── */}
        <Section id="bubble">
          <SectionTitle marker="ELEMENTARY SORT">1. Bubble Sort</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            The simplest comparison-based sorting algorithm. Repeatedly iterates through the array and{" "}
            <span className="text-blue-700 font-bold">swaps adjacent elements</span> that are out of order.
            After each complete pass, the largest unsorted element "bubbles up" to its correct position at the end.
          </p>

          {/* 1. Code Snippet */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Bubble Sort</CardTitle>
            <EditorialCode
              title="bubbleSort.c"
              language="C"
              code={CODE_BUBBLE_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer with real step tracking */}
          <BubbleSortVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Bubble Sort Works"
            marker="ALGORITHM STEPS"
            steps={BUBBLE_STEPS}
            complexity={BUBBLE_COMPLEXITY}
          />

          {/* 4. C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Bubble Sort</CardTitle>
            <EditorialCode
              title="bubbleSort.cpp"
              language="C++"
              code={CODE_BUBBLE_CPP}
            />
          </EditorialCard>

          {/* 5. Exam Notes & Tip Box */}
          <NoteBox>
            <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-2 font-mono">
              💡 Why is Best Case O(n)?
            </h4>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              With the <code className="bg-amber-100 px-1 py-0.5 rounded font-mono font-bold">swapped</code> flag optimization: if no swaps occur across an entire pass, the array is already in sorted order and execution terminates immediately. On an already sorted array, exactly 1 pass is performed → O(n) time. Without this flag, Bubble Sort always runs in O(n²).
            </p>
          </NoteBox>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Key Takeaways
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>After pass <code>i</code>, the last <code>i</code> elements are in their permanent sorted positions.</li>
              <li>Maximum comparisons = <code>n(n - 1) / 2</code>.</li>
              <li>Maximum swaps = <code>n(n - 1) / 2</code> (reverse sorted array).</li>
              <li>Stable sort: adjacent equal elements are never swapped.</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── 2. SELECTION SORT SECTION ── */}
        <Section id="selection">
          <SectionTitle marker="ELEMENTARY SORT">2. Selection Sort</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Partitions the array into a sorted prefix and unsorted suffix. In each iteration, it finds the{" "}
            <span className="text-blue-700 font-bold">absolute minimum element</span> in the unsorted suffix and swaps it with the first unsorted element.
            Performs at most <code>n - 1</code> swaps across the entire sort.
          </p>

          {/* 1. Code Snippet */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Selection Sort</CardTitle>
            <EditorialCode
              title="selectionSort.c"
              language="C"
              code={CODE_SELECTION_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer with real step tracking */}
          <SelectionSortVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Selection Sort Works"
            marker="ALGORITHM STEPS"
            steps={SELECTION_STEPS}
            complexity={SELECTION_COMPLEXITY}
          />

          {/* 4. C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Selection Sort</CardTitle>
            <EditorialCode
              title="selectionSort.cpp"
              language="C++"
              code={CODE_SELECTION_CPP}
            />
          </EditorialCard>

          {/* 5. Exam Notes & Tip Box */}
          <NoteBox>
            <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-2 font-mono">
              ⚠️ Why is Selection Sort NOT Stable?
            </h4>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              Consider array <code>[5a, 3, 5b, 2, 1]</code>. In the first pass, the minimum element <code>1</code> is swapped with <code>5a</code>, giving <code>[1, 3, 5b, 2, 5a]</code>.
              Now <code>5b</code> appears before <code>5a</code>, changing their relative order.
            </p>
          </NoteBox>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Key Takeaways
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>Always runs in <code>O(n²)</code> comparisons — no early exit optimization possible.</li>
              <li>Performs minimum number of memory writes among O(n²) sorts (at most <code>n - 1</code> swaps).</li>
              <li>Well-suited when memory write operations are significantly more expensive than reads (e.g. Flash EEPROM).</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── 3. INSERTION SORT SECTION ── */}
        <Section id="insertion">
          <SectionTitle marker="ELEMENTARY SORT">3. Insertion Sort</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Builds the sorted array <span className="text-blue-700 font-bold">one item at a time</span>, similar to how playing cards are arranged in hand.
            Takes the next key element and shifts all larger elements in the sorted prefix to the right until the correct insertion position is found.
          </p>

          {/* 1. Code Snippet */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Insertion Sort</CardTitle>
            <EditorialCode
              title="insertionSort.c"
              language="C"
              code={CODE_INSERTION_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer with real shift tracking */}
          <InsertionSortVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Insertion Sort Works"
            marker="ALGORITHM STEPS"
            steps={INSERTION_STEPS}
            complexity={INSERTION_COMPLEXITY}
          />

          {/* 4. C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Insertion Sort</CardTitle>
            <EditorialCode
              title="insertionSort.cpp"
              language="C++"
              code={CODE_INSERTION_CPP}
            />
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Key Takeaways
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>Best case <code>O(n)</code> on already sorted or nearly-sorted arrays.</li>
              <li>Online sorting algorithm: can process elements in real time as they arrive from a data stream.</li>
              <li>Number of shifts performed is exactly equal to the number of inversions in the array.</li>
              <li>Used inside modern hybrid algorithms (e.g. Timsort and Introsort) for small partitions (<code>n &lt; 16..32</code>).</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── 4. QUICK SORT SECTION ── */}
        <Section id="quick">
          <SectionTitle marker="DIVIDE & CONQUER">4. Quick Sort</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            A highly efficient <span className="text-blue-700 font-bold">Divide and Conquer</span> algorithm.
            Chooses a <span className="text-blue-700 font-bold">pivot</span> element and partitions the array such that all elements smaller than the pivot move to the left,
            and all greater elements move to the right. Recursively sorts both partitions.
          </p>

          {/* 1. Code Snippet */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Quick Sort (Lomuto Partition)</CardTitle>
            <EditorialCode
              title="quickSort.c"
              language="C"
              code={CODE_QUICK_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer with real pivot and partition tracking */}
          <QuickSortVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Quick Sort Works"
            marker="ALGORITHM STEPS"
            steps={QUICK_STEPS}
            complexity={QUICK_COMPLEXITY}
          />

          {/* 4. C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Quick Sort</CardTitle>
            <EditorialCode
              title="quickSort.cpp"
              language="C++"
              code={CODE_QUICK_CPP}
            />
          </EditorialCard>

          {/* 5. Pivot Selection Strategies */}
          <EditorialCard className="mb-6">
            <CardTitle>Pivot Selection Strategies</CardTitle>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
              {[
                { title: "Last Element (Lomuto)", desc: "Simplest scheme. Degrades to O(n²) on already-sorted arrays.", color: "border-red-200 bg-red-50/50" },
                { title: "Random Pivot", desc: "Selects random index in [low..high]. Prevents worst-case degradation in practice.", color: "border-blue-200 bg-blue-50/50" },
                { title: "Median of Three", desc: "Takes median of low, mid, high. Standard production technique in C++ std::sort.", color: "border-emerald-200 bg-emerald-50/50" },
              ].map(({ title, desc, color }) => (
                <div key={title} className={`border rounded-xl p-3.5 ${color}`}>
                  <p className="font-bold text-slate-900 font-mono mb-1">{title}</p>
                  <p className="text-slate-700 leading-relaxed font-medium">{desc}</p>
                </div>
              ))}
            </div>
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Key Takeaways
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>Fastest comparison sort in practice due to exceptional hardware CPU cache locality.</li>
              <li>Space complexity is <code>O(log n)</code> on average for recursion call stack; worst case <code>O(n)</code>.</li>
              <li>Degrades to <code>O(n²)</code> when partitions are extremely unbalanced (e.g. sorted input with last-element pivot).</li>
              <li>Preferred for contiguous arrays; Merge Sort is preferred for linked lists.</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── 5. MERGE SORT SECTION ── */}
        <Section id="merge">
          <SectionTitle marker="DIVIDE & CONQUER">5. Merge Sort</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            A canonical <span className="text-blue-700 font-bold">Divide and Conquer</span> algorithm that recursively splits the array in half,
            sorts each half independently, and <span className="text-blue-700 font-bold">merges the two sorted halves</span> together.
            Guarantees <code>O(n log n)</code> time complexity in all cases.
          </p>

          {/* 1. Code Snippet */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Merge Sort</CardTitle>
            <EditorialCode
              title="mergeSort.c"
              language="C"
              code={CODE_MERGE_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer with real merge buffer tracking */}
          <MergeSortVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Merge Sort Works"
            marker="ALGORITHM STEPS"
            steps={MERGE_STEPS}
            complexity={MERGE_COMPLEXITY}
          />

          {/* 4. C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Merge Sort</CardTitle>
            <EditorialCode
              title="mergeSort.cpp"
              language="C++"
              code={CODE_MERGE_CPP}
            />
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Key Takeaways
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>Guaranteed <code>O(n log n)</code> in best, average, and worst cases — zero worst-case degradation.</li>
              <li>Stable sorting algorithm — preserves original relative order of equal values.</li>
              <li>Main drawback is <code>O(n)</code> auxiliary space required for temporary merge buffers.</li>
              <li>Standard algorithm for linked list sorting (doesn't require random index access) and external sorting of massive disk-resident files.</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── 6. HEAP SORT SECTION ── */}
        <Section id="heap">
          <SectionTitle marker="TREE-BASED SORT">6. Heap Sort</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Utilizes a <span className="text-blue-700 font-bold">Max Heap</span> binary tree structure mapped onto an array.
            Phase 1 converts the unsorted array into a max heap in <code>O(n)</code> time.
            Phase 2 repeatedly extracts the maximum root element to the end of the array in <code>O(n log n)</code> time with <code>O(1)</code> auxiliary space.
          </p>

          {/* 1. Code Snippet */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Heap Sort</CardTitle>
            <EditorialCode
              title="heapSort.c"
              language="C"
              code={CODE_HEAP_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer with real dual Array & Binary Tree tracking */}
          <HeapSortTreeVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Heap Sort Works"
            marker="ALGORITHM STEPS"
            steps={HEAP_STEPS}
            complexity={HEAP_COMPLEXITY}
          />

          {/* 4. C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Heap Sort</CardTitle>
            <EditorialCode
              title="heapSort.cpp"
              language="C++"
              code={CODE_HEAP_CPP}
            />
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Key Takeaways
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>Building a max heap bottom-up takes <code>O(n)</code> time; each extraction takes <code>O(log n)</code> time.</li>
              <li>The only guaranteed <code>O(n log n)</code> comparison sort that is also strictly in-place with <code>O(1)</code> space.</li>
              <li>Heap Sort is NOT stable due to parent-child tree swaps.</li>
              <li>Generally slower than Quick Sort in practice due to non-contiguous memory access and poor CPU cache behavior.</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── 7. COUNTING SORT SECTION ── */}
        <Section id="counting">
          <SectionTitle marker="NON-COMPARISON SORT">7. Counting Sort</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            A <span className="text-blue-700 font-bold">non-comparison</span> integer sorting algorithm.
            Instead of comparing elements, it counts the occurrences of each discrete value, computes cumulative prefix sums,
            and writes each value directly to its calculated output position in linear <code>O(n + k)</code> time.
          </p>

          {/* 1. Code Snippet */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Counting Sort</CardTitle>
            <EditorialCode
              title="countingSort.c"
              language="C"
              code={CODE_COUNTING_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer with real count table and output tracking */}
          <CountingSortVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Counting Sort Works"
            marker="ALGORITHM STEPS"
            steps={COUNTING_STEPS}
            complexity={COUNTING_COMPLEXITY}
          />

          {/* 3. C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Counting Sort</CardTitle>
            <EditorialCode
              title="countingSort.cpp"
              language="C++"
              code={CODE_COUNTING_CPP}
            />
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Key Takeaways
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>Runs in linear <code>O(n + k)</code> time, bypassing the <code>Ω(n log n)</code> comparison lower bound.</li>
              <li>Stable sort: traversing input in reverse order when building output guarantees stability.</li>
              <li>Limited to discrete non-negative integer ranges; inefficient when range <code>k &gt;&gt; n</code>.</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── 8. RADIX SORT SECTION ── */}
        <Section id="radix">
          <SectionTitle marker="NON-COMPARISON SORT">8. Radix Sort</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            A <span className="text-blue-700 font-bold">non-comparison</span> sorting algorithm that sorts keys digit-by-digit
            from the <span className="text-blue-700 font-bold">least significant digit (LSD)</span> to the most significant digit (MSD).
            Employs a stable Counting Sort subroutine on each digit pass to build the complete sorted array in <code>O(d · (n + b))</code> time.
          </p>

          {/* 1. Code Snippet */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Radix Sort (LSD)</CardTitle>
            <EditorialCode
              title="radixSort.c"
              language="C"
              code={CODE_RADIX_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer with real digit buckets and LSD tracking */}
          <RadixSortVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Radix Sort Works"
            marker="ALGORITHM STEPS"
            steps={RADIX_STEPS}
            complexity={RADIX_COMPLEXITY}
          />

          {/* 3. C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Radix Sort (LSD)</CardTitle>
            <EditorialCode
              title="radixSort.cpp"
              language="C++"
              code={CODE_RADIX_CPP}
            />
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Key Takeaways
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>Runs in <code>O(d · (n + b))</code> where <code>d</code> is maximum number of digits and <code>b</code> is base (e.g. base 10 or 256).</li>
              <li>When keys have fixed length (<code>d = O(1)</code>), Radix Sort executes in strict linear <code>O(n)</code> time.</li>
              <li>Must use a stable sorting algorithm (Counting Sort) as its intermediate digit subroutine.</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── DECISION GUIDE: WHEN TO USE WHICH SORT ── */}
        <Section id="when">
          <SectionTitle marker="PRACTICAL ENGINEERING">When to Use Which Sort?</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {[
              { cond: "Small array (n < 20)", use: "Insertion Sort", reason: "Minimal overhead, zero extra memory, fastest for tiny arrays." },
              { cond: "Nearly-sorted data", use: "Insertion Sort", reason: "Runs in O(n) best-case time with minimal shifts." },
              { cond: "General purpose array sorting", use: "Quick Sort / Introsort", reason: "Fastest practical execution with high cache locality." },
              { cond: "Guaranteed O(n log n) with stability", use: "Merge Sort", reason: "Zero worst-case degradation and preserves equal key ordering." },
              { cond: "Strictly limited memory with O(n log n)", use: "Heap Sort", reason: "In-place memory O(1) with guaranteed O(n log n) upper bound." },
              { cond: "Small bounded integer range (k ≈ n)", use: "Counting Sort", reason: "Bypasses comparison lower bound in strict O(n + k) linear time." },
              { cond: "Fixed-width keys (integers, strings)", use: "Radix Sort", reason: "Linear O(nk) multi-pass sort across digit boundaries." },
              { cond: "Linked List sorting", use: "Merge Sort", reason: "Operates sequentially without requiring random index access." },
            ].map(({ cond, use, reason }) => (
              <EditorialCard key={cond}>
                <p className="text-xs font-mono font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Scenario: {cond}
                </p>
                <p className="text-sm font-bold text-blue-700 font-mono mb-1.5">
                  → Use {use}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  {reason}
                </p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── MCQ QUIZ SECTION ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">Sorting Algorithms MCQ Quiz</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Test your understanding of time complexities, stability guarantees, in-place behavior, and algorithmic trade-offs.
          </p>
          <QuizComponent />
        </Section>

        {/* ── INTERVIEW QUESTIONS SECTION ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {SORTING_INTERVIEW_QUESTIONS.map(([num, title, slug]) => {
              const content = (
                <div className="flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-700 font-mono text-xs font-bold shrink-0">
                      {String(num).padStart(2, "0")}.
                    </span>
                    <span className="text-slate-900 text-xs sm:text-sm font-semibold group-hover:text-blue-700 transition-colors">
                      {title}
                    </span>
                  </div>
                  {slug && (
                    <span className="text-slate-500 text-xs font-mono group-hover:text-blue-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 font-bold">
                      ↗
                    </span>
                  )}
                </div>
              );

              return slug ? (
                <a
                  key={num}
                  href={`https://leetcode.com/problems/${slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-150 shadow-2xs block"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={num}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-2xs"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </Section>

        {/* ── LEETCODE PROBLEMS SECTION ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Problems</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {SORTING_LEETCODE_PROBLEMS.map(({ num, title, diff, tag, slug }) => (
              <a
                key={num}
                href={`https://leetcode.com/problems/${slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white px-4 py-3.5 flex items-center justify-between gap-3 hover:border-blue-400 hover:bg-blue-50/20 hover:shadow-xs transition-all duration-150 cursor-pointer"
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
                  <span className="hidden sm:inline-block text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    {tag}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                      diff === "Easy"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : diff === "Medium"
                        ? "bg-amber-50 text-amber-800 border-amber-300"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                  >
                    {diff}
                  </span>
                  <span className="text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all text-xs font-mono font-bold">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Section>

        {/* ── QUICK REVISION NOTES ── */}
        <section className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs">
          <SectionMarker>FINAL CHEATSHEET</SectionMarker>
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-6 flex items-center gap-2 font-mono">
            <span>⚡</span> Quick Revision Notes
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {REVISION_DATA.map((note, i) => (
              <div key={i} className="flex items-start gap-2.5 text-slate-900 text-xs sm:text-sm font-medium">
                <span className="text-blue-700 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── FOOTER NAVIGATION MATCHING ARRAYS ── */}
        <footer className="w-full pt-10 pb-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/searching"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: SEARCHING</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/stack"
              onClick={() => navigate("/stack")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: STACK →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default Sorting;