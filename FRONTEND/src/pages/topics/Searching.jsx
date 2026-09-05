import { useState, useEffect } from "react";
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
    <div className="w-full py-5 border-t border-slate-200 first:border-t-0 first:pt-0">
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
          <span className="text-slate-500 group-hover:text-slate-950 transition-colors text-xs">↗</span>
        </button>
      </div>

      <div className="w-full font-mono text-xs sm:text-[13px] leading-6 select-text overflow-hidden">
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
    <div className={`rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:p-7 shadow-xs ${className}`}>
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
   Interactive Visualizer 1: Linear Search
───────────────────────────────────────── */

function LinearSearchVisualizer() {
  const defaultArr = [8, 3, 15, 6, 2, 19, 7, 11];
  const [target, setTarget] = useState(19);
  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = [];
  let foundIdx = -1;
  for (let i = 0; i < defaultArr.length; i++) {
    const isMatch = defaultArr[i] === target;
    steps.push({
      idx: i,
      val: defaultArr[i],
      match: isMatch,
      status: isMatch
        ? `FOUND ✓: arr[${i}] == ${target}`
        : `CHECKING: arr[${i}] (${defaultArr[i]}) ≠ ${target}`,
      decision: isMatch
        ? `Target ${target} located at index ${i}! Search terminates.`
        : `Element ${defaultArr[i]} is not ${target}. Advance pointer to i = ${i + 1}.`,
      done: isMatch,
    });
    if (isMatch) {
      foundIdx = i;
      break;
    }
  }

  if (foundIdx === -1) {
    steps.push({
      idx: defaultArr.length,
      val: null,
      match: false,
      status: `NOT FOUND ✗: ${target} is not in array`,
      decision: `Reached end of array (i = ${defaultArr.length}). Target ${target} does not exist. Returns -1.`,
      done: true,
    });
  }

  const handleTargetChange = (val) => {
    setPlaying(false);
    setTarget(Number(val));
    setCurr(0);
  };

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setCurr((c) => {
        if (c >= steps.length - 1) {
          setPlaying(false);
          return c;
        }
        return c + 1;
      });
    }, 1500);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const s = steps[Math.min(curr, steps.length - 1)];

  return (
    <EditorialCard className="w-full mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
          Interactive Visualizer
        </span>
        <div className="flex items-center gap-1.5">
          <label className="text-xs font-mono font-bold text-slate-600">Target:</label>
          <select
            value={target}
            onChange={(e) => handleTargetChange(e.target.value)}
            className="text-xs font-mono font-bold bg-white border border-slate-300 rounded px-2 py-0.5 text-slate-800 cursor-pointer shadow-2xs"
          >
            {[...defaultArr, 99].map((v) => (
              <option key={v} value={v}>
                {v} {v === 99 ? "(Not in arr)" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between mb-1">
        <h4 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
          Sequential Scan Execution
        </h4>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
          Step {curr + 1} of {steps.length}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-3">
        {s.decision}
      </p>

      {/* Visualizer Canvas */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 mb-3 overflow-x-auto">
        <div className="flex justify-between gap-1 sm:gap-2 min-w-[320px]">
          {defaultArr.map((val, i) => {
            const isPointer = s.idx === i;
            const isChecked = s.idx > i;
            const isFound = s.done && s.match && s.idx === i;

            let cellBg = "bg-white border-slate-300 text-slate-800";
            if (isFound) {
              cellBg = "bg-emerald-100 border-emerald-500 text-emerald-900 font-extrabold ring-2 ring-emerald-400 scale-105";
            } else if (isPointer) {
              cellBg = "bg-blue-100 border-blue-500 text-blue-900 font-bold ring-2 ring-blue-300 scale-105";
            } else if (isChecked) {
              cellBg = "bg-slate-100 border-slate-200 text-slate-400 line-through opacity-60";
            }

            return (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div className="h-9 flex flex-col items-center justify-end pb-1 transition-all duration-200">
                  {isPointer && (
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono font-extrabold text-blue-700 bg-blue-100 px-1 py-0.2 rounded border border-blue-300 shadow-2xs">
                        i={i}
                      </span>
                      <span className="text-blue-700 font-extrabold text-xs leading-none">↓</span>
                    </div>
                  )}
                </div>

                <div
                  className={`w-full max-w-[42px] aspect-square flex items-center justify-center rounded-lg font-mono text-xs sm:text-sm font-bold border transition-all duration-200 shadow-2xs ${cellBg}`}
                >
                  {val}
                </div>
                <span className="text-[10px] font-mono text-slate-500 mt-1">[{i}]</span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 text-center">
          <span
            className={`inline-block text-xs font-mono font-bold px-3 py-1 rounded border transition-all ${
              s.match
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : s.done
                ? "bg-red-50 text-red-800 border-red-300"
                : "bg-blue-50 text-blue-800 border-blue-200"
            }`}
          >
            {s.status}
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={curr === 0}
            onClick={() => { setPlaying(false); setCurr((c) => Math.max(0, c - 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-mono font-semibold hover:bg-blue-800 cursor-pointer shadow-2xs"
          >
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            type="button"
            disabled={curr === steps.length - 1}
            onClick={() => { setPlaying(false); setCurr((c) => Math.min(steps.length - 1, c + 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            Next →
          </button>
        </div>
        <button
          type="button"
          onClick={() => { setPlaying(false); setCurr(0); }}
          className="text-xs font-mono text-slate-500 hover:text-slate-900 cursor-pointer px-2 py-1"
        >
          ↻ Reset
        </button>
      </div>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   Interactive Visualizer 2: Binary Search
───────────────────────────────────────── */

function BinarySearchVisualizer() {
  const sortedArr = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72];
  const [target, setTarget] = useState(23);
  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = [];
  let l = 0;
  let h = sortedArr.length - 1;
  let stepCount = 1;

  while (l <= h) {
    const m = Math.floor(l + (h - l) / 2);
    const midVal = sortedArr[m];

    if (midVal === target) {
      steps.push({
        low: l,
        high: h,
        mid: m,
        val: midVal,
        stepLabel: `STEP ${stepCount}: TARGET MATCH`,
        status: `FOUND ✓: arr[${m}] == ${target}`,
        decision: `arr[mid] (${midVal}) == target (${target}). Search succeeded at index ${m}!`,
        match: true,
        done: true,
      });
      break;
    } else if (midVal < target) {
      steps.push({
        low: l,
        high: h,
        mid: m,
        val: midVal,
        stepLabel: `STEP ${stepCount}: COMPARE & SHRINK`,
        status: `arr[${m}] (${midVal}) < ${target} → SEARCH RIGHT HALF`,
        decision: `${midVal} < ${target}. Discard left half [${l}..${m}]. Set LOW = mid + 1 = ${m + 1}.`,
        match: false,
        done: false,
      });
      l = m + 1;
    } else {
      steps.push({
        low: l,
        high: h,
        mid: m,
        val: midVal,
        stepLabel: `STEP ${stepCount}: COMPARE & SHRINK`,
        status: `arr[${m}] (${midVal}) > ${target} → SEARCH LEFT HALF`,
        decision: `${midVal} > ${target}. Discard right half [${m}..${h}]. Set HIGH = mid - 1 = ${m - 1}.`,
        match: false,
        done: false,
      });
      h = m - 1;
    }
    stepCount++;
  }

  if (l > h) {
    steps.push({
      low: l,
      high: h,
      mid: -1,
      val: null,
      stepLabel: `TERMINATION: EMPTY INTERVAL`,
      status: `NOT FOUND ✗: ${target} is not in array`,
      decision: `low (${l}) > high (${h}). Search interval is empty. Target ${target} does not exist. Returns -1.`,
      match: false,
      done: true,
    });
  }

  const handleTargetChange = (val) => {
    setPlaying(false);
    setTarget(Number(val));
    setCurr(0);
  };

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setCurr((c) => {
        if (c >= steps.length - 1) {
          setPlaying(false);
          return c;
        }
        return c + 1;
      });
    }, 1800);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const s = steps[Math.min(curr, steps.length - 1)];

  return (
    <EditorialCard className="w-full mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
          Interactive Visualizer
        </span>
        <div className="flex items-center gap-1.5">
          <label className="text-xs font-mono font-bold text-slate-600">Target:</label>
          <select
            value={target}
            onChange={(e) => handleTargetChange(e.target.value)}
            className="text-xs font-mono font-bold bg-white border border-slate-300 rounded px-2 py-0.5 text-slate-800 cursor-pointer shadow-2xs"
          >
            {[...sortedArr, 99].map((v) => (
              <option key={v} value={v}>
                {v} {v === 99 ? "(Not in arr)" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between mb-1">
        <h4 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
          Binary Interval Reduction
        </h4>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
          {s.stepLabel}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-3">
        {s.decision}
      </p>

      {/* Visualizer Canvas */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 mb-3 overflow-x-auto">
        <div className="flex justify-between gap-1 min-w-[340px]">
          {sortedArr.map((val, i) => {
            const isMid = s.mid === i;
            const isLow = s.low === i;
            const isHigh = s.high === i;
            const inRange = i >= s.low && i <= s.high;
            const isFound = s.done && s.match && isMid;

            let cellBg = "bg-white border-slate-300 text-slate-800";
            if (isFound) {
              cellBg = "bg-emerald-100 border-emerald-500 text-emerald-900 font-extrabold ring-2 ring-emerald-400 scale-105";
            } else if (isMid) {
              cellBg = "bg-amber-100 border-amber-500 text-amber-900 font-extrabold ring-2 ring-amber-400 scale-105";
            } else if (inRange) {
              cellBg = "bg-blue-50/70 border-blue-300 text-blue-900";
            } else {
              cellBg = "bg-slate-100 border-slate-200 text-slate-400 line-through opacity-40";
            }

            let pointerBadge = null;
            if (isLow && isHigh && isMid) {
              pointerBadge = <span className="text-[8px] font-mono font-bold text-purple-700 bg-purple-100 px-1 py-0.2 rounded">L=M=H</span>;
            } else if (isLow && isMid) {
              pointerBadge = <span className="text-[9px] font-mono font-bold text-amber-700 bg-amber-100 px-1 py-0.2 rounded">L=MID</span>;
            } else if (isHigh && isMid) {
              pointerBadge = <span className="text-[9px] font-mono font-bold text-amber-700 bg-amber-100 px-1 py-0.2 rounded">MID=H</span>;
            } else if (isMid) {
              pointerBadge = <span className="text-[9px] font-mono font-bold text-amber-700 bg-amber-100 px-1 py-0.2 rounded">MID</span>;
            } else if (isLow) {
              pointerBadge = <span className="text-[9px] font-mono font-bold text-blue-700 bg-blue-100 px-1 py-0.2 rounded">LOW</span>;
            } else if (isHigh) {
              pointerBadge = <span className="text-[9px] font-mono font-bold text-blue-700 bg-blue-100 px-1 py-0.2 rounded">HIGH</span>;
            }

            return (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div className="h-9 flex flex-col items-center justify-end pb-1 transition-all duration-200">
                  {pointerBadge && (
                    <div className="flex flex-col items-center">
                      {pointerBadge}
                      <span className="text-slate-700 font-extrabold text-xs leading-none">↓</span>
                    </div>
                  )}
                </div>

                <div
                  className={`w-full max-w-[38px] aspect-square flex items-center justify-center rounded-lg font-mono text-xs sm:text-sm font-bold border transition-all duration-200 shadow-2xs ${cellBg}`}
                >
                  {val}
                </div>
                <span className="text-[9px] font-mono text-slate-500 mt-1">[{i}]</span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 text-center">
          <span
            className={`inline-block text-xs font-mono font-bold px-3 py-1 rounded border transition-all ${
              s.match
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : s.done
                ? "bg-red-50 text-red-800 border-red-300"
                : "bg-blue-50 text-blue-800 border-blue-200"
            }`}
          >
            {s.status}
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={curr === 0}
            onClick={() => { setPlaying(false); setCurr((c) => Math.max(0, c - 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-mono font-semibold hover:bg-blue-800 cursor-pointer shadow-2xs"
          >
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            type="button"
            disabled={curr === steps.length - 1}
            onClick={() => { setPlaying(false); setCurr((c) => Math.min(steps.length - 1, c + 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            Next →
          </button>
        </div>
        <button
          type="button"
          onClick={() => { setPlaying(false); setCurr(0); }}
          className="text-xs font-mono text-slate-500 hover:text-slate-900 cursor-pointer px-2 py-1"
        >
          ↻ Reset
        </button>
      </div>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   Interactive Visualizer 3: Ternary Search
───────────────────────────────────────── */

function TernarySearchVisualizer() {
  const ternaryArr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
  const [target, setTarget] = useState(11);
  const [curr, setCurr] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = [];
  let l = 0;
  let h = ternaryArr.length - 1;
  let stepCount = 1;

  while (l <= h) {
    const m1 = Math.floor(l + (h - l) / 3);
    const m2 = Math.floor(h - (h - l) / 3);
    const v1 = ternaryArr[m1];
    const v2 = ternaryArr[m2];

    if (v1 === target) {
      steps.push({
        low: l,
        high: h,
        m1,
        m2,
        foundIdx: m1,
        stepLabel: `STEP ${stepCount}: MATCH AT M1`,
        status: `FOUND ✓: arr[m1] (arr[${m1}]) == ${target}`,
        decision: `arr[m1] equals target ${target}! Found at index ${m1}.`,
        match: true,
        done: true,
      });
      break;
    }
    if (v2 === target) {
      steps.push({
        low: l,
        high: h,
        m1,
        m2,
        foundIdx: m2,
        stepLabel: `STEP ${stepCount}: MATCH AT M2`,
        status: `FOUND ✓: arr[m2] (arr[${m2}]) == ${target}`,
        decision: `arr[m2] equals target ${target}! Found at index ${m2}.`,
        match: true,
        done: true,
      });
      break;
    }

    if (target < v1) {
      steps.push({
        low: l,
        high: h,
        m1,
        m2,
        stepLabel: `STEP ${stepCount}: SEARCH LEFT THIRD`,
        status: `${target} < arr[m1] (${v1}) → ELIMINATE RIGHT 2/3`,
        decision: `Target ${target} is smaller than arr[m1] (${v1}). Search left third [${l}..${m1 - 1}].`,
        match: false,
        done: false,
      });
      h = m1 - 1;
    } else if (target > v2) {
      steps.push({
        low: l,
        high: h,
        m1,
        m2,
        stepLabel: `STEP ${stepCount}: SEARCH RIGHT THIRD`,
        status: `${target} > arr[m2] (${v2}) → ELIMINATE LEFT 2/3`,
        decision: `Target ${target} is larger than arr[m2] (${v2}). Search right third [${m2 + 1}..${h}].`,
        match: false,
        done: false,
      });
      l = m2 + 1;
    } else {
      steps.push({
        low: l,
        high: h,
        m1,
        m2,
        stepLabel: `STEP ${stepCount}: SEARCH MIDDLE THIRD`,
        status: `arr[m1] < ${target} < arr[m2] → SEARCH MIDDLE THIRD`,
        decision: `Target ${target} lies between arr[m1] (${v1}) and arr[m2] (${v2}). Search middle third [${m1 + 1}..${m2 - 1}].`,
        match: false,
        done: false,
      });
      l = m1 + 1;
      h = m2 - 1;
    }
    stepCount++;
  }

  if (l > h) {
    steps.push({
      low: l,
      high: h,
      m1: -1,
      m2: -1,
      stepLabel: `TERMINATION: NOT FOUND`,
      status: `NOT FOUND ✗: ${target} is not in array`,
      decision: `Search interval empty (low > high). Target ${target} does not exist. Returns -1.`,
      match: false,
      done: true,
    });
  }

  const handleTargetChange = (val) => {
    setPlaying(false);
    setTarget(Number(val));
    setCurr(0);
  };

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setCurr((c) => {
        if (c >= steps.length - 1) {
          setPlaying(false);
          return c;
        }
        return c + 1;
      });
    }, 1800);
    return () => clearInterval(t);
  }, [playing, steps.length]);

  const s = steps[Math.min(curr, steps.length - 1)];

  return (
    <EditorialCard className="w-full mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
          Interactive Visualizer
        </span>
        <div className="flex items-center gap-1.5">
          <label className="text-xs font-mono font-bold text-slate-600">Target:</label>
          <select
            value={target}
            onChange={(e) => handleTargetChange(e.target.value)}
            className="text-xs font-mono font-bold bg-white border border-slate-300 rounded px-2 py-0.5 text-slate-800 cursor-pointer shadow-2xs"
          >
            {[...ternaryArr, 99].map((v) => (
              <option key={v} value={v}>
                {v} {v === 99 ? "(Not in arr)" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between mb-1">
        <h4 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
          Ternary (3-Way) Division
        </h4>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
          {s.stepLabel}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-3">
        {s.decision}
      </p>

      {/* Visualizer Canvas */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 sm:p-4 mb-3 overflow-x-auto">
        <div className="flex justify-between gap-1 min-w-[340px]">
          {ternaryArr.map((val, i) => {
            const isM1 = s.m1 === i;
            const isM2 = s.m2 === i;
            const isLow = s.low === i;
            const isHigh = s.high === i;
            const inRange = i >= s.low && i <= s.high;
            const isFound = s.done && s.match && s.foundIdx === i;

            let cellBg = "bg-white border-slate-300 text-slate-800";
            if (isFound) {
              cellBg = "bg-emerald-100 border-emerald-500 text-emerald-900 font-extrabold ring-2 ring-emerald-400 scale-105";
            } else if (isM1 || isM2) {
              cellBg = "bg-amber-100 border-amber-500 text-amber-900 font-extrabold ring-2 ring-amber-400 scale-105";
            } else if (inRange) {
              cellBg = "bg-blue-50/70 border-blue-300 text-blue-900";
            } else {
              cellBg = "bg-slate-100 border-slate-200 text-slate-400 line-through opacity-40";
            }

            let pointerBadge = null;
            if (isM1 && isM2) {
              pointerBadge = <span className="text-[8px] font-mono font-bold text-amber-700 bg-amber-100 px-1 py-0.2 rounded">M1=M2</span>;
            } else if (isM1) {
              pointerBadge = <span className="text-[9px] font-mono font-bold text-amber-700 bg-amber-100 px-1 py-0.2 rounded">M1</span>;
            } else if (isM2) {
              pointerBadge = <span className="text-[9px] font-mono font-bold text-amber-700 bg-amber-100 px-1 py-0.2 rounded">M2</span>;
            } else if (isLow) {
              pointerBadge = <span className="text-[9px] font-mono font-bold text-blue-700 bg-blue-100 px-1 py-0.2 rounded">LOW</span>;
            } else if (isHigh) {
              pointerBadge = <span className="text-[9px] font-mono font-bold text-blue-700 bg-blue-100 px-1 py-0.2 rounded">HIGH</span>;
            }

            return (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div className="h-9 flex flex-col items-center justify-end pb-1 transition-all duration-200">
                  {pointerBadge && (
                    <div className="flex flex-col items-center">
                      {pointerBadge}
                      <span className="text-slate-700 font-extrabold text-xs leading-none">↓</span>
                    </div>
                  )}
                </div>

                <div
                  className={`w-full max-w-[38px] aspect-square flex items-center justify-center rounded-lg font-mono text-xs sm:text-sm font-bold border transition-all duration-200 shadow-2xs ${cellBg}`}
                >
                  {val}
                </div>
                <span className="text-[9px] font-mono text-slate-500 mt-1">[{i}]</span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 text-center">
          <span
            className={`inline-block text-xs font-mono font-bold px-3 py-1 rounded border transition-all ${
              s.match
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : s.done
                ? "bg-red-50 text-red-800 border-red-300"
                : "bg-blue-50 text-blue-800 border-blue-200"
            }`}
          >
            {s.status}
          </span>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={curr === 0}
            onClick={() => { setPlaying(false); setCurr((c) => Math.max(0, c - 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className="px-3 py-1.5 rounded-lg bg-blue-700 text-white text-xs font-mono font-semibold hover:bg-blue-800 cursor-pointer shadow-2xs"
          >
            {playing ? "⏸ Pause" : "▶ Play"}
          </button>
          <button
            type="button"
            disabled={curr === steps.length - 1}
            onClick={() => { setPlaying(false); setCurr((c) => Math.min(steps.length - 1, c + 1)); }}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-40 cursor-pointer shadow-2xs"
          >
            Next →
          </button>
        </div>
        <button
          type="button"
          onClick={() => { setPlaying(false); setCurr(0); }}
          className="text-xs font-mono text-slate-500 hover:text-slate-900 cursor-pointer px-2 py-1"
        >
          ↻ Reset
        </button>
      </div>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   Preserved Code Snippets
───────────────────────────────────────── */

const CODE_LINEAR_C = `#include <stdio.h>

int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target)
            return i;  // found at index i
    }
    return -1;  // not found
}

int main() {
    int arr[] = {8, 3, 15, 6, 2, 19, 7, 11};
    int n = 8;
    int target = 19;

    int result = linearSearch(arr, n, target);

    if (result != -1)
        printf("Found at index %d\\n", result);  // Found at index 5
    else
        printf("Not found\\n");

    return 0;
}`;

const CODE_LINEAR_CPP = `#include <iostream>
using namespace std;

int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target)
            return i;
    }
    return -1;
}

int main() {
    int arr[] = {8, 3, 15, 6, 2, 19, 7, 11};
    int n = 8;
    int result = linearSearch(arr, n, 19);
    cout << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;
    return 0;
}`;

const CODE_BINARY_ITERATIVE_C = `#include <stdio.h>

int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;

    while (low <= high) {
        int mid = low + (high - low) / 2;  // safe mid calculation to avoid overflow

        if (arr[mid] == target)
            return mid;
        else if (arr[mid] < target)
            low = mid + 1;   // search right half
        else
            high = mid - 1;  // search left half
    }
    return -1;  // not found
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 45, 56, 72};
    int n = 10;
    int target = 23;

    int result = binarySearch(arr, n, target);

    if (result != -1)
        printf("Found at index %d\\n", result);  // Found at index 5
    else
        printf("Not found\\n");

    return 0;
}`;

const CODE_BINARY_RECURSIVE_C = `#include <stdio.h>

int binarySearchRec(int arr[], int low, int high, int target) {
    if (low > high)
        return -1;  // base case — not found

    int mid = low + (high - low) / 2;

    if (arr[mid] == target)
        return mid;
    else if (arr[mid] < target)
        return binarySearchRec(arr, mid + 1, high, target);  // right half
    else
        return binarySearchRec(arr, low, mid - 1, target);   // left half
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 45, 56, 72};
    int n = 10;

    int result = binarySearchRec(arr, 0, n - 1, 23);
    printf("Found at index %d\\n", result);  // Found at index 5

    return 0;
}`;

const CODE_TERNARY_C = `#include <stdio.h>

int ternarySearch(int arr[], int low, int high, int target) {
    if (low > high)
        return -1;  // not found

    int m1 = low + (high - low) / 3;
    int m2 = high - (high - low) / 3;

    if (arr[m1] == target) return m1;
    if (arr[m2] == target) return m2;

    if (target < arr[m1])
        return ternarySearch(arr, low, m1 - 1, target);      // left third
    else if (target > arr[m2])
        return ternarySearch(arr, m2 + 1, high, target);     // right third
    else
        return ternarySearch(arr, m1 + 1, m2 - 1, target);  // middle third
}

int main() {
    int arr[] = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19};
    int n = 10;
    int target = 11;

    int result = ternarySearch(arr, 0, n - 1, target);

    if (result != -1)
        printf("Found at index %d\\n", result);  // Found at index 5
    else
        printf("Not found\\n");

    return 0;
}`;

/* ─────────────────────────────────────────
   Quiz Component (All 20 Questions Preserved)
───────────────────────────────────────── */

const questions = [
  {
    question: "What is the time complexity of Linear Search in the worst case?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation: "In the worst case, the target is at the last position or not present — we check all n elements.",
  },
  {
    question: "What is the prerequisite for Binary Search?",
    options: ["Array must be sorted", "Array must have unique elements", "Array must be of even size", "Array must be of type int"],
    answer: "Array must be sorted",
    explanation: "Binary Search works by comparing the middle element and eliminating half the array — this only works if the array is sorted.",
  },
  {
    question: "What is the time complexity of Binary Search?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"],
    answer: "O(log n)",
    explanation: "Each step eliminates half the remaining elements — after k steps, n/2^k elements remain. So k = log₂(n) steps at most.",
  },
  {
    question: "Ternary Search divides the array into how many parts?",
    options: ["2", "3", "4", "n"],
    answer: "3",
    explanation: "Ternary Search divides the array into 3 equal parts using two mid points (m1 and m2) and eliminates one-third each step.",
  },
  {
    question: "What is the time complexity of Ternary Search?",
    options: ["O(n)", "O(log₂ n)", "O(log₃ n)", "O(n log n)"],
    answer: "O(log₃ n)",
    explanation: "Each step reduces the search space to 2/3 of its size — giving O(log₃ n) steps, which is actually slower than Binary Search in practice.",
  },
  {
    question: "Which searching algorithm is best for unsorted arrays?",
    options: ["Binary Search", "Ternary Search", "Jump Search", "Linear Search"],
    answer: "Linear Search",
    explanation: "Linear Search works on any array regardless of order. All other efficient search algorithms require sorted data.",
  },
  {
    question: "What is the best case time complexity of Linear Search?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
    answer: "O(1)",
    explanation: "Best case is when the target is at index 0 — found in the very first comparison.",
  },
  {
    question: "Binary Search can be implemented using which approaches?",
    options: ["Only iterative", "Only recursive", "Both iterative and recursive", "Neither"],
    answer: "Both iterative and recursive",
    explanation: "Binary Search has both iterative (O(1) space) and recursive (O(log n) space for call stack) implementations.",
  },
  {
    question: "What happens when low > high in Binary Search?",
    options: ["mid is recalculated", "Target is found", "Search space is empty — element not found", "Array is re-sorted"],
    answer: "Search space is empty — element not found",
    explanation: "When low > high, there are no elements left to check — the target does not exist in the array.",
  },
  {
    question: "Which is faster in practice — Binary Search or Ternary Search?",
    options: ["Ternary Search", "Binary Search", "Both are equal", "Depends on array size"],
    answer: "Binary Search",
    explanation: "Even though Ternary Search reduces the search space more per step, it makes more comparisons per step (2 vs 1). Binary Search is faster in practice.",
  },
  {
    question: "Which Binary Search formula avoids integer overflow?",
    options: ["(low + high) / 2", "low + (high - low) / 2", "high - low / 2", "low / 2 + high"],
    answer: "low + (high - low) / 2",
    explanation: "This formula avoids directly adding low and high, which can overflow for very large integer values.",
  },
  {
    question: "If arr[mid] < target in an ascending array, what should Binary Search do?",
    options: ["Set high = mid - 1", "Set low = mid + 1", "Return mid", "Restart the search"],
    answer: "Set low = mid + 1",
    explanation: "Since the target is larger than arr[mid], only the right half can contain it.",
  },
  {
    question: "If arr[mid] > target in an ascending array, what should Binary Search do?",
    options: ["Set low = mid + 1", "Set high = mid - 1", "Return low", "Search both halves"],
    answer: "Set high = mid - 1",
    explanation: "Since the target is smaller than arr[mid], the search continues only in the left half.",
  },
  {
    question: "How many elements remain after one Binary Search step on an array of 100 elements?",
    options: ["About 99", "About 75", "About 50", "About 10"],
    answer: "About 50",
    explanation: "Binary Search eliminates roughly half of the remaining search space after each step.",
  },
  {
    question: "What is the auxiliary space complexity of iterative Binary Search?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(1)",
    explanation: "The iterative version uses only a few variables such as low, high, and mid.",
  },
  {
    question: "What is the auxiliary space complexity of recursive Binary Search?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(log n)",
    explanation: "Recursive calls use the call stack, whose depth is proportional to log n.",
  },
  {
    question: "Which technique can find the first occurrence of a duplicate value in a sorted array?",
    options: ["Normal Linear Search only", "Modified Binary Search", "Bubble Sort", "DFS"],
    answer: "Modified Binary Search",
    explanation: "After finding the target, continue searching the left half to locate its first occurrence.",
  },
  {
    question: "Which technique can find the last occurrence of a duplicate value in a sorted array?",
    options: ["Modified Binary Search", "Selection Sort", "BFS", "Hashing only"],
    answer: "Modified Binary Search",
    explanation: "After finding the target, continue searching the right half to locate its last occurrence.",
  },
  {
    question: "For a very small unsorted array, which search is usually the simplest choice?",
    options: ["Linear Search", "Binary Search directly", "Ternary Search", "Jump Search"],
    answer: "Linear Search",
    explanation: "Linear Search needs no preprocessing and works directly on unsorted data.",
  },
  {
    question: "What happens to the search space after every Binary Search comparison?",
    options: ["It doubles", "It stays unchanged", "It is reduced roughly by half", "It decreases by exactly one"],
    answer: "It is reduced roughly by half",
    explanation: "Each comparison discards one half of the current search interval.",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = questions[current];

  const choose = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    setSelected(null);
    if (current + 1 < questions.length) setCurrent((c) => c + 1);
    else setDone(true);
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="text-center py-8 bg-white rounded-xl border border-slate-200 p-6">
        <div className="text-5xl mb-3">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Quiz Complete!</h3>
        <p className="text-4xl font-extrabold text-blue-700 mb-2">{pct}%</p>
        <p className="text-slate-600 mb-6 text-sm">
          {score} out of {questions.length} questions answered correctly
        </p>
        <button
          onClick={restart}
          className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2.5 rounded-lg font-mono font-bold text-sm transition-colors cursor-pointer shadow-2xs"
        >
          Restart Quiz ↻
        </button>
      </div>
    );
  }

  return (
    <EditorialCard>
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-mono font-semibold text-slate-500 whitespace-nowrap">
          {current + 1} / {questions.length}
        </span>
      </div>

      <span className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
        Question {current + 1}
      </span>
      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4 leading-snug">
        {q.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
        {q.options.map((opt, i) => {
          let style = "bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300";
          if (selected) {
            if (opt === q.answer) {
              style = "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold ring-2 ring-emerald-300";
            } else if (opt === selected) {
              style = "bg-red-50 border-red-400 text-red-900 ring-2 ring-red-300";
            } else {
              style = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
            }
          }
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(opt)}
              disabled={Boolean(selected)}
              className={`p-3 rounded-lg text-left transition-all border text-xs sm:text-sm font-medium flex items-start gap-2.5 shadow-2xs ${style} ${
                !selected ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span className="font-mono text-slate-500 font-bold shrink-0">
                {String.fromCharCode(65 + i)}.
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 mb-4 text-xs sm:text-sm leading-relaxed">
          <p className="font-bold mb-1">
            {selected === q.answer ? (
              <span className="text-emerald-700">✓ Correct!</span>
            ) : (
              <span className="text-red-700">✗ Incorrect.</span>
            )}
          </p>
          <p className="text-slate-700">{q.explanation}</p>
        </div>
      )}

      {selected && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
            className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg font-mono font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-2xs"
          >
            {current + 1 < questions.length ? "Next Question →" : "See Results"}
          </button>
        </div>
      )}
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   Data Constants (100% Preserved)
───────────────────────────────────────── */

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Linear Search", "#linear"],
  ["Binary Search", "#binary"],
  ["Ternary Search", "#ternary"],
  ["Comparison", "#comparison"],
  ["MCQ Quiz", "#quiz"],
  ["Algorithms", "#algorithms"],
  ["Interview Qs", "#interview"],
  ["LeetCode Practice", "#leetcode"],
];

const ALGORITHMS_DATA = [
  ["Linear Scan", "Examines every element sequentially; ideal for unsorted, arbitrary, or stream data."],
  ["Binary Search", "Divide-and-conquer on sorted arrays with logarithmic O(log n) efficiency."],
  ["Ternary Search", "3-way search division; also applied to unimodal mathematical functions."],
  ["Binary Search on Answer", "Monotonic predicate search space pattern for optimization problems."],
];

const INTERVIEW_QUESTIONS = [
  [
    "01",
    "Find First and Last Position of Element in Sorted Array",
    "Run two modified binary searches — one finding the lower bound (continue searching left on match), one finding the upper bound (continue searching right on match). Runs in O(log n) time.",
    "find-first-and-last-position-of-element-in-sorted-array"
  ],
  [
    "02",
    "Search in Rotated Sorted Array",
    "Compare arr[low] with arr[mid] to determine which half is normally sorted. Check if the target falls within that sorted subarray range, and discard the opposite half in O(log n).",
    "search-in-rotated-sorted-array"
  ],
  [
    "03",
    "Find Minimum in Rotated Sorted Array",
    "Compare arr[mid] with arr[high]. If arr[mid] > arr[high], the rotation inflection point lies in the right half (low = mid + 1); otherwise in the left half (high = mid).",
    "find-minimum-in-rotated-sorted-array"
  ],
  [
    "04",
    "Find Peak Element in Array",
    "Compare arr[mid] with arr[mid + 1]. If arr[mid] < arr[mid + 1], a local peak is guaranteed in the right half; otherwise a peak exists at mid or to the left.",
    "find-peak-element"
  ],
  [
    "05",
    "Search a 2D Matrix (Row-wise & Column-wise Sorted)",
    "Treat the m × n matrix as a virtual 1D array of size m · n. Access values via row = mid / n and col = mid % n to achieve pure O(log(m · n)) binary search.",
    "search-a-2d-matrix"
  ],
  [
    "06",
    "Square Root Calculation using Binary Search",
    "Search the monotonic integer space [1, x]. If mid * mid <= x, record mid as potential candidate and search higher; otherwise search lower.",
    "sqrtx"
  ],
  [
    "07",
    "Find K-th Smallest Element in Sorted Matrix",
    "Perform binary search on value range [matrix[0][0], matrix[n-1][n-1]]. Use a two-pointer crawler in O(n) to count elements <= mid at each binary search step.",
    "kth-smallest-element-in-a-sorted-matrix"
  ],
  [
    "08",
    "Count Occurrences of an Element in Sorted Array",
    "Total count equals (last_occurrence_index - first_occurrence_index + 1). Use binary search to find both boundary indices in O(log n) time without linear scanning.",
    null
  ],
  [
    "09",
    "Find Target in an Infinite Sorted Array",
    "Double the search range exponentially (high = high * 2) until arr[high] >= target, then perform standard binary search within the bounded window [low, high].",
    null
  ],
  [
    "10",
    "Aggressive Cows — Binary Search on Answer Pattern",
    "Search the distance range [1, max_stall - min_stall]. Use a greedy predicate function to check if k cows can be placed with at least 'mid' separation distance.",
    null
  ],
];

const LEETCODE_PROBLEMS = [
  { num: 704, title: "Binary Search", diff: "Easy", tag: "Binary Search", slug: "binary-search" },
  { num: 278, title: "First Bad Version", diff: "Easy", tag: "Binary Search", slug: "first-bad-version" },
  { num: 35, title: "Search Insert Position", diff: "Easy", tag: "Binary Search", slug: "search-insert-position" },
  { num: 33, title: "Search in Rotated Sorted Array", diff: "Medium", tag: "Binary Search", slug: "search-in-rotated-sorted-array" },
  { num: 34, title: "Find First and Last Position", diff: "Medium", tag: "Binary Search", slug: "find-first-and-last-position-of-element-in-sorted-array" },
  { num: 153, title: "Find Minimum in Rotated Sorted Array", diff: "Medium", tag: "Binary Search", slug: "find-minimum-in-rotated-sorted-array" },
  { num: 162, title: "Find Peak Element", diff: "Medium", tag: "Binary Search", slug: "find-peak-element" },
  { num: 74, title: "Search a 2D Matrix", diff: "Medium", tag: "Binary Search", slug: "search-a-2d-matrix" },
  { num: 69, title: "Sqrt(x)", diff: "Easy", tag: "Binary Search", slug: "sqrtx" },
  { num: 4, title: "Median of Two Sorted Arrays", diff: "Hard", tag: "Binary Search", slug: "median-of-two-sorted-arrays" },
];

const REVISION_NOTES = [
  "Linear Search = O(n) — operates on any array regardless of order.",
  "Binary Search = O(log n) — strictly requires sorted elements.",
  "Ternary Search = O(log₃ n) — higher comparison constant (2 comps/step), slower in practice.",
  "Binary Search safe midpoint: mid = low + (high - low) / 2 to avoid integer overflow.",
  "Iterative Binary Search = O(1) space (preferred in interviews).",
  "Recursive Binary Search = O(log n) auxiliary space due to call stack depth.",
  "Termination condition: when low > high, element is guaranteed absent from the array.",
  "Binary Search on Answer — powerful pattern for monotonic predicate functions.",
  "Search in rotated array — pivot element divides array into sorted and unsorted halves.",
  "Always check if array is sorted before choosing between linear and binary search.",
];

const LINEAR_ALGORITHM_STEPS = [
  {
    num: "01",
    title: "Initialize scan pointer",
    desc: "Start inspection from index 0 (i = 0).",
  },
  {
    num: "02",
    title: "Compare current element",
    desc: "Inspect arr[i] against the target value.",
  },
  {
    num: "03",
    title: "Check for equality",
    desc: "If arr[i] == target, element is found. Immediately return index i.",
  },
  {
    num: "04",
    title: "Advance pointer",
    desc: "If arr[i] ≠ target, increment i (i = i + 1) to examine the next consecutive element.",
  },
  {
    num: "05",
    title: "Termination upon exhaustion",
    desc: "If end of array is reached (i == n) without a match, return -1 (target absent).",
  },
];

const LINEAR_ALGORITHM_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(n) worst / O(1) best", note: "Checks each element sequentially" },
  { label: "SPACE COMPLEXITY", value: "O(1)", note: "Constant auxiliary memory" },
];

const BINARY_ALGORITHM_STEPS = [
  {
    num: "01",
    title: "Set initial search boundaries",
    desc: "Set low = 0 and high = n - 1 across the sorted array.",
  },
  {
    num: "02",
    title: "Calculate the middle index",
    desc: "mid = low + (high - low) / 2 to avoid integer overflow.",
  },
  {
    num: "03",
    title: "Compare arr[mid] with target",
    desc: "If arr[mid] == target, the target is found at index mid.",
  },
  {
    num: "04",
    title: "Eliminate one half",
    desc: "If arr[mid] < target, search right half (low = mid + 1). If arr[mid] > target, search left half (high = mid - 1).",
  },
  {
    num: "05",
    title: "Repeat until interval is empty",
    desc: "Continue while low <= high. If low > high, target does not exist; return -1.",
  },
];

const BINARY_ALGORITHM_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(log n)", note: "Eliminates half the search space at each step" },
  { label: "SPACE COMPLEXITY", value: "O(1)", note: "Iterative auxiliary space (O(log n) for recursive call stack)" },
];

const TERNARY_ALGORITHM_STEPS = [
  {
    num: "01",
    title: "Compute two internal midpoints",
    desc: "m1 = low + (high - low) / 3 and m2 = high - (high - low) / 3.",
  },
  {
    num: "02",
    title: "Compare target with midpoints",
    desc: "If arr[m1] == target return m1. If arr[m2] == target return m2.",
  },
  {
    num: "03",
    title: "Search left third",
    desc: "If target < arr[m1], discard middle and right thirds; set high = m1 - 1.",
  },
  {
    num: "04",
    title: "Search right third",
    desc: "If target > arr[m2], discard left and middle thirds; set low = m2 + 1.",
  },
  {
    num: "05",
    title: "Search middle third",
    desc: "Else target lies between m1 and m2; set low = m1 + 1 and high = m2 - 1.",
  },
];

const TERNARY_ALGORITHM_COMPLEXITY = [
  { label: "TIME COMPLEXITY", value: "O(log₃ n)", note: "2 comparisons per step; ~1.26 log₂ n total comparisons" },
  { label: "SPACE COMPLEXITY", value: "O(1)", note: "Iterative auxiliary space" },
];

/* ─────────────────────────────────────────
   Main Searching Page Component
───────────────────────────────────────── */

function Searching() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>ALGORITHMS · SEARCHING</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800 shadow-2xs">
              TOPIC · 03
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Searching Algorithms
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6 font-medium">
            Searching algorithms locate the position of a{" "}
            <span className="text-blue-700 font-bold">target element</span> in a data structure.
            The optimal algorithm strictly depends on whether your data is{" "}
            <span className="text-blue-700 font-bold">sorted or unsorted</span>.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["Linear Search", "O(n)", "yellow"],
              ["Binary Search", "O(log n)", "green"],
              ["Ternary Search", "O(log₃ n)", "yellow"],
              ["Sorted Required", "Binary / Ternary", "red"],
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
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 hover:border-slate-400 text-slate-800 hover:text-slate-950 transition-colors text-xs font-mono font-semibold shadow-2xs"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* ── OVERVIEW SECTION ── */}
        <Section id="overview">
          <SectionTitle marker="FUNDAMENTALS">Overview</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: "Linear Search", tc: "O(n)", sorted: "Not required", best: "O(1)", tag: "Unsorted / Any" },
              { name: "Binary Search", tc: "O(log n)", sorted: "Required", best: "O(1)", tag: "Sorted / Divide & Conquer" },
              { name: "Ternary Search", tc: "O(log₃ n)", sorted: "Required", best: "O(1)", tag: "Sorted / 3-Way Division" },
            ].map(({ name, tc, sorted, best, tag }) => (
              <EditorialCard key={name} className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle>{name}</CardTitle>
                    <Badge color={sorted === "Required" ? "green" : "cyan"}>{sorted}</Badge>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 block mb-3">{tag}</span>
                  <div className="space-y-1.5 text-xs sm:text-sm font-mono border-t border-slate-100 pt-3">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Worst Case</span>
                      <span className="font-bold text-amber-800">{tc}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Best Case</span>
                      <span className="font-bold text-emerald-800">{best}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Sorted?</span>
                      <span className={`font-bold ${sorted === "Required" ? "text-blue-700" : "text-emerald-700"}`}>
                        {sorted}
                      </span>
                    </div>
                  </div>
                </div>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── LINEAR SEARCH SECTION ── */}
        <Section id="linear">
          <SectionTitle marker="BASIC SEARCH">Linear Search</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            The simplest searching algorithm. Start from index 0 and inspect each element sequentially
            until the target is found or the array ends. Works on both{" "}
            <span className="text-blue-700 font-bold">sorted and unsorted</span> arrays without preprocessing.
          </p>

          {/* 1. Code Snippet */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Linear Search</CardTitle>
            <EditorialCode
              title="linearSearch.c"
              language="C"
              code={CODE_LINEAR_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer */}
          <LinearSearchVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Linear Search Works"
            marker="ALGORITHM STEPS"
            steps={LINEAR_ALGORITHM_STEPS}
            complexity={LINEAR_ALGORITHM_COMPLEXITY}
          />

          {/* 4. C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Linear Search</CardTitle>
            <EditorialCode
              title="linearSearch.cpp"
              language="C++"
              code={CODE_LINEAR_CPP}
            />
          </EditorialCard>

          {/* 5. Advantages & Disadvantages */}
          <div className="space-y-4 mb-6">
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-4 sm:p-5 text-slate-800">
              <h4 className="text-sm sm:text-base font-bold text-emerald-900 mb-2 font-mono">
                ✅ Advantages
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold">▸</span>
                  <span>Works directly on unsorted arrays.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold">▸</span>
                  <span>Simple to implement with O(1) auxiliary space.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold">▸</span>
                  <span>Requires no preprocessing or sorted invariants.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-700 font-bold">▸</span>
                  <span>Effective for linked lists and stream processing.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-red-300 bg-red-50/70 p-4 sm:p-5 text-slate-800">
              <h4 className="text-sm sm:text-base font-bold text-red-900 mb-2 font-mono">
                ❌ Disadvantages
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-red-700 font-bold">▸</span>
                  <span>Slow for large arrays — worst case O(n) time.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-700 font-bold">▸</span>
                  <span>Inefficient when data is already sorted.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-700 font-bold">▸</span>
                  <span>Performs unnecessary comparisons across all n elements.</span>
                </li>
              </ul>
            </div>
          </div>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Exam Tip
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li><strong>Best case O(1)</strong>: Target is located at index 0 on the very first comparison.</li>
              <li><strong>Worst case O(n)</strong>: Target is at index n - 1 or completely absent from the array.</li>
              <li><strong>Average case O(n/2) = O(n)</strong>: On average, half the array is scanned.</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── BINARY SEARCH SECTION ── */}
        <Section id="binary">
          <SectionTitle marker="DIVIDE & CONQUER">Binary Search</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Highly efficient logarithmic search on <span className="text-blue-700 font-bold">sorted arrays</span>.
            Compares target with the middle element: if target is smaller, search continues in the left half;
            if larger, search continues in the right half. Eliminates half of the remaining elements at every step.
          </p>

          {/* 1. Iterative C Code */}
          <EditorialCard className="mb-6">
            <CardTitle>Iterative C Code — Binary Search</CardTitle>
            <EditorialCode
              title="binarySearchIterative.c"
              language="C"
              code={CODE_BINARY_ITERATIVE_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer */}
          <BinarySearchVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Binary Search Works"
            marker="ALGORITHM STEPS"
            steps={BINARY_ALGORITHM_STEPS}
            complexity={BINARY_ALGORITHM_COMPLEXITY}
          />

          {/* 4. Integer Overflow Fix Note */}
          <NoteBox>
            <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-2 font-mono">
              ⚠️ Important Note — Integer Overflow Fix
            </h4>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed mb-3">
              Writing <code className="bg-red-100 text-red-800 px-1 py-0.5 rounded font-mono font-bold">mid = (low + high) / 2</code> can cause integer overflow when <code>low + high</code> exceeds 2³¹ - 1.
            </p>
            <p className="text-xs sm:text-sm font-mono font-bold text-blue-900 bg-white p-2.5 rounded-lg border border-amber-300 shadow-2xs">
              mid = low + (high - low) / 2 &nbsp;✓ Mathematically identical &amp; 100% Overflow-Safe
            </p>
          </NoteBox>

          {/* 5. Recursive Binary Search */}
          <EditorialCard className="mb-6">
            <CardTitle>Recursive Binary Search — C Implementation</CardTitle>
            <p className="text-xs sm:text-sm text-slate-700 mb-4 font-medium">
              Divides search range recursively until base condition (<code>low &gt; high</code>) or match is reached.
            </p>
            <EditorialCode
              title="binarySearchRecursive.c"
              language="C"
              code={CODE_BINARY_RECURSIVE_C}
            />
          </EditorialCard>

          {/* 6. Iterative vs Recursive Comparison Table */}
          <EditorialCard className="mb-6">
            <CardTitle>Iterative vs Recursive — Binary Search Comparison</CardTitle>
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full min-w-[500px] text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="text-left p-3 text-slate-900 font-bold font-mono">Feature</th>
                    <th className="text-center p-3 text-blue-700 font-bold font-mono">Iterative</th>
                    <th className="text-center p-3 text-emerald-800 font-bold font-mono">Recursive</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Time Complexity", "O(log n)", "O(log n)"],
                    ["Auxiliary Space", "O(1)", "O(log n) — call stack depth"],
                    ["Implementation", "Uses simple while loop", "Uses recursive function calls"],
                    ["Risk Factor", "None — memory efficient", "Potential stack overflow for huge n"],
                    ["Preference", "Preferred in production", "Preferred for academic elegance"],
                  ].map(([feat, it, rec], i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="p-3 text-slate-900 font-semibold">{feat}</td>
                      <td className="p-3 text-center text-blue-800 font-mono">{it}</td>
                      <td className="p-3 text-center text-emerald-800 font-mono">{rec}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Exam Tip
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>Binary Search <strong>strictly requires sorted input</strong>.</li>
              <li>Maximum comparisons = ⌊log₂(n)⌋ + 1.</li>
              <li>Always choose <strong>Iterative Binary Search</strong> in technical interviews for its O(1) space efficiency.</li>
            </ul>
          </TipBox>
        </Section>

        {/* ── TERNARY SEARCH SECTION ── */}
        <Section id="ternary">
          <SectionTitle marker="DIVIDE & CONQUER">Ternary Search</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Divides the sorted array into <span className="text-blue-700 font-bold">three parts</span> using
            two middle points (<code>m1</code> and <code>m2</code>). Eliminates one-third of the search interval each step.
            Requires a <span className="text-blue-700 font-bold">sorted array</span>.
          </p>

          {/* 1. C Code */}
          <EditorialCard className="mb-6">
            <CardTitle>C Code — Ternary Search</CardTitle>
            <EditorialCode
              title="ternarySearch.c"
              language="C"
              code={CODE_TERNARY_C}
            />
          </EditorialCard>

          {/* 2. Interactive Visualizer */}
          <TernarySearchVisualizer />

          {/* 3. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Ternary Search Works"
            marker="ALGORITHM STEPS"
            steps={TERNARY_ALGORITHM_STEPS}
            complexity={TERNARY_ALGORITHM_COMPLEXITY}
          />

          {/* 4. Binary vs Ternary Comparison */}
          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-3 font-mono">
              Binary vs Ternary — Which is better in practice?
            </h4>
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="bg-white p-3.5 rounded-lg border border-blue-200">
                <p className="text-blue-700 font-bold mb-1.5 font-mono">Binary Search</p>
                <ul className="space-y-1 text-slate-700">
                  <li>• 1 comparison per step</li>
                  <li>• O(log₂ n) comparisons</li>
                  <li>• Faster in practice (cache friendly)</li>
                </ul>
              </div>
              <div className="bg-white p-3.5 rounded-lg border border-blue-200">
                <p className="text-blue-700 font-bold mb-1.5 font-mono">Ternary Search</p>
                <ul className="space-y-1 text-slate-700">
                  <li>• 2 comparisons per step</li>
                  <li>• 2 × O(log₃ n) ≈ 1.26 log₂ n comparisons</li>
                  <li>• More comparisons overall than Binary Search</li>
                </ul>
              </div>
            </div>
            <p className="text-amber-900 mt-3 font-semibold text-xs sm:text-sm">
              ⚠️ Binary Search is preferred over Ternary Search for arrays. Ternary Search is primarily used to find peaks in unimodal functions in calculus.
            </p>
          </TipBox>
        </Section>

        {/* ── COMPLETE COMPARISON TABLE ── */}
        <Section id="comparison">
          <SectionTitle marker="METRICS">Complete Comparison</SectionTitle>
          <EditorialCard>
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full min-w-[560px] text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Algorithm</th>
                    <th className="p-3 text-center font-bold font-mono text-emerald-800">Best Case</th>
                    <th className="p-3 text-center font-bold font-mono text-amber-800">Average Case</th>
                    <th className="p-3 text-center font-bold font-mono text-red-700">Worst Case</th>
                    <th className="p-3 text-center font-bold font-mono text-blue-700">Space</th>
                    <th className="p-3 text-center font-bold font-mono text-slate-900">Sorted?</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Linear Search", "O(1)", "O(n)", "O(n)", "O(1)", "No"],
                    ["Binary Search", "O(1)", "O(log n)", "O(log n)", "O(1)", "Yes"],
                    ["Ternary Search", "O(1)", "O(log₃ n)", "O(log₃ n)", "O(1)", "Yes"],
                  ].map(([algo, best, avg, worst, space, sorted], i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/60">
                      <td className="p-3 font-semibold text-slate-900">{algo}</td>
                      <td className="p-3 text-center font-mono text-emerald-800 font-bold">{best}</td>
                      <td className="p-3 text-center font-mono text-amber-800 font-bold">{avg}</td>
                      <td className="p-3 text-center font-mono text-red-700 font-bold">{worst}</td>
                      <td className="p-3 text-center font-mono text-blue-700 font-bold">{space}</td>
                      <td className="p-3 text-center font-bold">
                        <span className={sorted === "Yes" ? "text-blue-700" : "text-emerald-700"}>
                          {sorted}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>
        </Section>

        {/* ── MCQ QUIZ SECTION ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">Searching MCQ Quiz</SectionTitle>
          <p className="text-slate-700 text-xs sm:text-sm lg:text-base mb-6 font-medium">
            Test your understanding — {questions.length} questions covering Linear Search, Binary Search, and Ternary Search concepts tested in AKTU, GATE, and coding interviews.
          </p>
          <Quiz />
        </Section>

        {/* ── IMPORTANT ALGORITHMS ── */}
        <Section id="algorithms">
          <SectionTitle marker="PATTERNS & PARADIGMS">Important Searching Algorithms</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ALGORITHMS_DATA.map(([name, use]) => (
              <EditorialCard key={name}>
                <p className="text-slate-900 font-bold text-sm mb-1.5 font-mono">{name}</p>
                <p className="text-slate-700 text-xs sm:text-sm font-medium leading-relaxed">{use}</p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── INTERVIEW QUESTIONS SECTION ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {INTERVIEW_QUESTIONS.map(([num, title, , slug]) => {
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
            {LEETCODE_PROBLEMS.map(({ num, title, diff, tag, slug }) => (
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

        {/* ── QUICK REVISION NOTES ── */}
        <section className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs">
          <SectionMarker>FINAL CHEATSHEET</SectionMarker>
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-6 flex items-center gap-2 font-mono">
            <span>⚡</span> Quick Revision Notes
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {REVISION_NOTES.map((note, i) => (
              <div key={i} className="flex items-start gap-2.5 text-slate-900 text-xs sm:text-sm font-medium">
                <span className="text-blue-700 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── BOTTOM NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/strings"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: STRINGS</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/sorting"
              onClick={() => navigate("/sorting")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: SORTING →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default Searching;