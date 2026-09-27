

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ──────────────────────────────────────────────────────────
   LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE
────────────────────────────────────────────────────────── */

const KW_LIST =
  "int|void|char|bool|string|vector|size_t|for|while|do|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|struct|class|typedef|public|private";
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

function EditorialCode({ title, language = "C", code, highlightLineNum = null }) {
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
    <div className="w-full py-5 border-t border-slate-200/90 first:border-t-0 first:pt-0 my-3">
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
        {lines.map((line, idx) => {
          const isHighlighted = highlightLineNum === idx + 1;
          return (
            <div
              key={idx}
              className={`flex items-start py-[1px] -mx-2 px-2 rounded transition-colors ${
                isHighlighted
                  ? "bg-blue-50 border-l-2 border-blue-600 font-semibold text-blue-950"
                  : "hover:bg-slate-100/70"
              }`}
            >
              <span
                className={`text-xs font-mono select-none w-7 sm:w-8 shrink-0 text-right pr-3 sm:pr-4 pt-0.5 font-medium ${
                  isHighlighted ? "text-blue-700 font-bold" : "text-slate-400"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="text-slate-900 whitespace-pre-wrap break-words flex-1 font-mono">
                {highlightLine(line)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   EDITORIAL TYPOGRAPHIC PRIMITIVES (NO EXCESSIVE BOXES)
────────────────────────────────────────────────────────── */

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

function NoteBox({ children }) {
  return (
    <div className="border-l-2 border-amber-500 bg-amber-50/50 py-3.5 px-4 sm:px-5 my-5 text-amber-950 text-xs sm:text-sm leading-relaxed">
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="border-l-2 border-blue-500 bg-blue-50/50 py-3.5 px-4 sm:px-5 my-5 text-blue-950 text-xs sm:text-sm leading-relaxed">
      {children}
    </div>
  );
}

function EditorialAlgorithmSteps({ title, marker = "HOW IT WORKS", steps, complexity }) {
  return (
    <div className="w-full py-6 sm:py-8 my-6 border-t border-b border-slate-200/90">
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

/* ──────────────────────────────────────────────────────────
   LARGE RECURSION VISUAL DIAGRAM (CALLS GO DOWN / RETURNS GO UP)
────────────────────────────────────────────────────────── */

function RecursionDescentAndReturnDiagram() {
  return (
    <div className="w-full my-6 py-6 border-t border-b border-slate-200/90 select-none">
      <div className="flex items-center justify-between gap-4 pb-3 mb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-slate-700 font-bold tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-blue-600" />
          <span>VISUAL REPRESENTATION — CALLS GO DOWN (↓) / RETURNS COME UP (↑)</span>
        </div>
        <span className="text-[11px] font-mono text-slate-400">
          factorial(4) Execution Trace
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-stretch w-full font-mono text-xs">
        {/* Left Column: CALL DESCENT */}
        <div className="space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1.5 mb-2">
            <span>📥 CALL PHASE (STACK PUSH)</span>
          </div>

          <div className="p-3 rounded-xl border border-blue-200 bg-white flex items-center justify-between text-slate-900 shadow-2xs">
            <span className="font-bold text-blue-900">factorial(4)</span>
            <span className="text-slate-400 text-[11px]">invoked by main</span>
          </div>

          <div className="flex justify-center text-blue-600 font-bold text-xs">
            ↓ calls factorial(3)
          </div>

          <div className="p-3 rounded-xl border border-blue-200 bg-white flex items-center justify-between text-slate-900 shadow-2xs">
            <span className="font-bold text-blue-900">factorial(3)</span>
            <span className="text-slate-400 text-[11px]">waits on child</span>
          </div>

          <div className="flex justify-center text-blue-600 font-bold text-xs">
            ↓ calls factorial(2)
          </div>

          <div className="p-3 rounded-xl border border-blue-200 bg-white flex items-center justify-between text-slate-900 shadow-2xs">
            <span className="font-bold text-blue-900">factorial(2)</span>
            <span className="text-slate-400 text-[11px]">waits on child</span>
          </div>

          <div className="flex justify-center text-blue-600 font-bold text-xs">
            ↓ calls factorial(1)
          </div>

          <div className="p-3 rounded-xl border border-blue-200 bg-white flex items-center justify-between text-slate-900 shadow-2xs">
            <span className="font-bold text-blue-900">factorial(1)</span>
            <span className="text-slate-400 text-[11px]">reaches stopping rule</span>
          </div>
        </div>

        {/* Right Column: RETURN ASCENT */}
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-purple-700 flex items-center gap-1.5 mb-2">
            <span>📤 RETURN PHASE (STACK UNWIND)</span>
          </div>

          <div className="p-3 rounded-xl border-2 border-purple-500 bg-white flex items-center justify-between text-purple-950 font-bold shadow-2xs">
            <span>returns 4 × 6 = 24</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-purple-100 text-purple-900">
              FINAL RESULT
            </span>
          </div>

          <div className="flex justify-center text-purple-600 font-bold text-xs">
            ↑ unwinds to factorial(4)
          </div>

          <div className="p-3 rounded-xl border border-purple-200 bg-white flex items-center justify-between text-slate-900 shadow-2xs">
            <span>returns 3 × 2 = 6</span>
            <span className="text-slate-400 text-[11px]">unwinds to caller</span>
          </div>

          <div className="flex justify-center text-purple-600 font-bold text-xs">
            ↑ unwinds to factorial(3)
          </div>

          <div className="p-3 rounded-xl border border-purple-200 bg-white flex items-center justify-between text-slate-900 shadow-2xs">
            <span>returns 2 × 1 = 2</span>
            <span className="text-slate-400 text-[11px]">unwinds to caller</span>
          </div>

          <div className="flex justify-center text-purple-600 font-bold text-xs">
            ↑ unwinds to factorial(2)
          </div>

          <div className="p-3 rounded-xl border border-purple-200 bg-white flex items-center justify-between text-slate-900 shadow-2xs">
            <span>returns base value 1</span>
            <span className="text-slate-400 text-[11px]">unwinds to caller</span>
          </div>
        </div>
      </div>

      {/* Central Terminating Base Case Anchor */}
      <div className="mt-6 pt-3 w-full max-w-xl mx-auto text-center">
        <div className="p-3 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-950 font-mono text-xs font-bold flex items-center justify-between shadow-2xs">
          <span>🎯 BASE CASE : if (n &lt;= 1) return 1;</span>
          <span className="text-[10px] uppercase bg-emerald-200/80 text-emerald-900 px-2 py-0.5 rounded">
            Halts Recursion
          </span>
        </div>
        <span className="text-[11px] text-slate-500 mt-1 block font-sans">
          Without the base case, the function never terminates and triggers a Stack Overflow.
        </span>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   CENTERPIECE RECURSION VISUALIZER (AUTHENTIC CALL STACK)
────────────────────────────────────────────────────────── */

function buildFactorialSteps(n) {
  const steps = [];
  const currentStack = [];

  // Phase 1: Calls down
  for (let i = n; i >= 1; i--) {
    const isBase = i === 1;
    currentStack.push({
      n: i,
      frameId: `frame-${i}`,
      callText: `factorial(${i})`,
      expr: isBase ? "returns 1" : `${i} × factorial(${i - 1})`,
      status: isBase ? "BASE CASE" : "WAITING",
      param: `n = ${i}`,
      retVal: isBase ? "1" : "pending...",
    });

    steps.push({
      stepNumber: steps.length + 1,
      phase: isBase ? "base" : "call",
      activeCall: `factorial(${i})`,
      action: isBase
        ? `Base case verified: n = ${i} <= 1. Halts recursion and prepares to return 1.`
        : `Calling factorial(${i}): n > 1. Pausing frame to compute subproblem factorial(${i - 1}).`,
      codeLine: isBase ? 2 : 4,
      stack: JSON.parse(JSON.stringify(currentStack)),
      stackDepth: currentStack.length,
      currentN: i,
      returnValue: isBase ? 1 : null,
      flowDirection: isBase ? "halt" : "down",
    });
  }

  // Phase 2: Returns unwinding
  let accumulated = 1;
  for (let i = 1; i <= n; i++) {
    if (i === 1) {
      const popped = currentStack.pop();
      steps.push({
        stepNumber: steps.length + 1,
        phase: "return",
        activeCall: `factorial(1)`,
        action: `Base frame factorial(1) returns 1 and is POPPED off the call stack. Unwinding back to caller.`,
        codeLine: 2,
        stack: JSON.parse(JSON.stringify(currentStack)),
        stackDepth: currentStack.length,
        currentN: 1,
        poppedFrame: popped,
        returnValue: 1,
        flowDirection: "up",
      });
    } else {
      accumulated = accumulated * i;
      const returningFrame = currentStack[currentStack.length - 1];
      if (returningFrame) {
        returningFrame.status = "COMPUTING";
        returningFrame.retVal = String(accumulated);
      }
      const popped = currentStack.pop();
      const isFinal = currentStack.length === 0;

      steps.push({
        stepNumber: steps.length + 1,
        phase: isFinal ? "complete" : "return",
        activeCall: `factorial(${i})`,
        action: isFinal
          ? `Final frame factorial(${i}) completes calculation: ${i} × ${accumulated / i} = ${accumulated}. Returned to caller!`
          : `Frame factorial(${i}) resumes: computes ${i} × ${accumulated / i} = ${accumulated}. Returns ${accumulated} and pops.`,
        codeLine: 3,
        stack: JSON.parse(JSON.stringify(currentStack)),
        stackDepth: currentStack.length,
        currentN: i,
        poppedFrame: popped,
        returnValue: accumulated,
        flowDirection: "up",
      });
    }
  }

  return steps;
}

function RecursionVisualizer() {
  const [n, setN] = useState(4);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const timerRef = useRef(null);

  const steps = useMemo(() => buildFactorialSteps(n), [n]);

  useEffect(() => {
    setIsPlaying(false);
    clearTimeout(timerRef.current);
    setStepIdx(0);
  }, [n]);

  useEffect(() => {
    if (!isPlaying) {
      clearTimeout(timerRef.current);
      return;
    }
    if (stepIdx >= steps.length - 1) {
      setIsPlaying(false);
      clearTimeout(timerRef.current);
      return;
    }
    timerRef.current = setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, speed);
    return () => clearTimeout(timerRef.current);
  }, [isPlaying, stepIdx, steps.length, speed]);

  const currentStep = steps[stepIdx] || steps[0];
  const maxStep = steps.length - 1;

  const handlePrev = () => {
    setIsPlaying(false);
    setStepIdx((s) => Math.max(0, s - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepIdx((s) => Math.min(maxStep, s + 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    clearTimeout(timerRef.current);
    setStepIdx(0);
  };

  const togglePlay = () => {
    if (stepIdx >= maxStep) {
      setStepIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((p) => !p);
    }
  };

  return (
    <div className="w-full my-6 py-6 border-t border-b border-slate-200/90">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-200/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
            <h3 className="text-sm sm:text-base font-mono font-bold uppercase tracking-wider text-slate-900">
              FACTORIAL CALL STACK &amp; UNWINDING ENGINE
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real call-stack frames grow downward on invocation and unwind upward on return.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono text-slate-500 font-semibold">Select n:</span>
          {[3, 4, 5].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setN(val)}
              className={`w-8 h-8 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                n === val
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {val}
            </button>
          ))}
        </div>
      </div>

      {/* Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl mb-5">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            ↺ Reset
          </button>
          <button
            type="button"
            onClick={handlePrev}
            disabled={stepIdx === 0}
            className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="px-3 sm:px-4 py-1.5 rounded-lg text-xs font-mono font-bold bg-slate-900 text-white hover:bg-black transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>{isPlaying ? "⏸ Pause" : stepIdx >= maxStep ? "↺ Replay" : "▶ Play"}</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={stepIdx >= maxStep}
            className="px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            Next →
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs font-mono text-slate-500">
            <span>Speed:</span>
            {[
              { label: "1x", val: 1200 },
              { label: "1.5x", val: 800 },
              { label: "2x", val: 450 },
            ].map(({ label, val }) => (
              <button
                key={label}
                type="button"
                onClick={() => setSpeed(val)}
                className={`px-2 py-0.5 rounded text-[11px] font-mono cursor-pointer ${
                  speed === val
                    ? "bg-slate-900 text-white font-bold"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono text-slate-600 font-semibold px-2.5 py-1 bg-white border border-slate-200 rounded-md">
            Step {stepIdx + 1} / {steps.length}
          </div>
        </div>
      </div>

      {/* State Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 p-3 rounded-xl bg-slate-900 text-white font-mono text-xs">
        <div>
          <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Current Call</span>
          <span className="font-bold text-blue-300 text-sm">{currentStep.activeCall}</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Phase</span>
          <span
            className={`font-bold text-xs uppercase px-2 py-0.5 rounded inline-block mt-0.5 ${
              currentStep.phase === "base"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                : currentStep.phase === "return" || currentStep.phase === "complete"
                ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                : "bg-blue-500/20 text-blue-300 border border-blue-500/40"
            }`}
          >
            {currentStep.phase === "base"
              ? "🎯 Base Case"
              : currentStep.phase === "return"
              ? "📤 Return Unwind ↑"
              : currentStep.phase === "complete"
              ? "✓ Completed"
              : "📥 Recursive Call ↓"}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Stack Depth</span>
          <span className="font-bold text-amber-300 text-sm">
            {currentStep.stackDepth} frame{currentStep.stackDepth !== 1 ? "s" : ""}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 block uppercase tracking-wider">Return Value</span>
          <span className="font-bold text-emerald-400 text-sm">
            {currentStep.returnValue !== null ? currentStep.returnValue : "waiting..."}
          </span>
        </div>
      </div>

      {/* Narration */}
      <div className="p-3 mb-5 rounded-lg bg-blue-50/70 border-l-3 border-blue-600 text-xs sm:text-sm text-blue-950 font-medium leading-relaxed">
        <span className="font-bold font-mono uppercase text-blue-800 mr-2">Action:</span>
        {currentStep.action}
      </div>

      {/* Main Visualizer Body: Code Sync (Left) vs Real Stack Frames (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Code Sync (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-2 font-mono">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                ACTIVE CODE TRACE
              </span>
              <span className="text-[11px] text-blue-700 font-semibold">factorial.c</span>
            </div>

            <div className="font-mono text-xs leading-6 bg-white p-3 rounded-lg border border-slate-200 space-y-1 select-none">
              <div
                className={`px-2 py-0.5 rounded transition-colors ${
                  currentStep.codeLine === 1 ? "bg-blue-100 font-bold text-blue-950" : "text-slate-700"
                }`}
              >
                <span className="text-slate-400 mr-2">01</span>int factorial(int n) &#123;
              </div>
              <div
                className={`px-2 py-0.5 rounded transition-colors ${
                  currentStep.codeLine === 2
                    ? "bg-emerald-100 text-emerald-950 font-bold border-l-2 border-emerald-600"
                    : "text-slate-700"
                }`}
              >
                <span className="text-slate-400 mr-2">02</span>&nbsp;&nbsp;if (n &lt;= 1) return 1;
              </div>
              <div
                className={`px-2 py-0.5 rounded transition-colors ${
                  currentStep.codeLine === 3
                    ? "bg-purple-100 text-purple-950 font-bold border-l-2 border-purple-600"
                    : "text-slate-700"
                }`}
              >
                <span className="text-slate-400 mr-2">03</span>&nbsp;&nbsp;return n *
              </div>
              <div
                className={`px-2 py-0.5 rounded transition-colors ${
                  currentStep.codeLine === 4
                    ? "bg-blue-100 text-blue-950 font-bold border-l-2 border-blue-600"
                    : "text-slate-700"
                }`}
              >
                <span className="text-slate-400 mr-2">04</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;factorial(n - 1);
              </div>
              <div className="px-2 py-0.5 text-slate-700">
                <span className="text-slate-400 mr-2">05</span>&#125;
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
              Vector of Execution
            </span>
            <div className="flex items-center gap-3">
              <div
                className={`p-2 rounded-lg text-xs font-mono font-bold flex items-center gap-2 flex-1 ${
                  currentStep.flowDirection === "down"
                    ? "bg-blue-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                <span>📥</span>
                <span>CALL DOWN (↓)</span>
              </div>
              <div
                className={`p-2 rounded-lg text-xs font-mono font-bold flex items-center gap-2 flex-1 ${
                  currentStep.flowDirection === "up"
                    ? "bg-purple-600 text-white shadow-xs"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                <span>📤</span>
                <span>RETURN UP (↑)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Authentic Stack Frames (7 cols) */}
        <div className="lg:col-span-7">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
                  CALL STACK (LIFO MEMORY)
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold">
                  Stack Pointer: SP
                </span>
              </div>
              <span className="text-xs font-mono text-slate-500">
                Frames: {currentStep.stack.length}
              </span>
            </div>

            {/* Semantic Stack Frames Container */}
            <div className="flex flex-col-reverse gap-2.5 p-3 bg-slate-100/80 rounded-xl border border-dashed border-slate-300 min-h-[260px] justify-start">
              {currentStep.stack.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-slate-400 text-xs font-mono">
                  <span>Stack Empty — Recursion Finished</span>
                  <span className="text-emerald-700 font-bold mt-1 text-sm">
                    Final Result = {currentStep.returnValue}
                  </span>
                </div>
              ) : (
                currentStep.stack.map((frame, idx) => {
                  const isTopFrame = idx === currentStep.stack.length - 1;
                  const isBaseFrame = frame.n === 1;

                  return (
                    <div
                      key={frame.frameId}
                      className={`p-3 rounded-lg border transition-all duration-300 ${
                        isTopFrame
                          ? isBaseFrame
                            ? "bg-emerald-50 border-2 border-emerald-500 shadow-sm"
                            : "bg-blue-50 border-2 border-blue-500 shadow-sm"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-xs sm:text-sm text-slate-900">
                            {frame.callText}
                          </span>
                          {isTopFrame && (
                            <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 rounded bg-blue-600 text-white font-bold">
                              TOP (SP)
                            </span>
                          )}
                          {isBaseFrame && (
                            <span className="text-[10px] font-mono uppercase px-1.5 py-0.2 rounded bg-emerald-600 text-white font-bold">
                              BASE CASE
                            </span>
                          )}
                        </div>

                        <span className="text-[11px] font-mono text-slate-500">
                          Frame #{idx + 1}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs font-mono mt-1.5 pt-1.5 border-t border-slate-100 text-slate-600">
                        <div>
                          <span className="text-slate-400">Parameter: </span>
                          <span className="font-bold text-slate-800">{frame.param}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-slate-400">Status: </span>
                          <span
                            className={`font-semibold ${
                              isBaseFrame
                                ? "text-emerald-700"
                                : frame.retVal !== "pending..."
                                ? "text-purple-700"
                                : "text-amber-700"
                            }`}
                          >
                            {isBaseFrame
                              ? "Return 1"
                              : frame.retVal !== "pending..."
                              ? `Returns ${frame.retVal}`
                              : `Waiting for fact(${frame.n - 1})`}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="mt-2 text-center text-[10px] font-mono text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
              <span className="h-px w-10 bg-slate-300" />
              <span>STACK BASE (main function activation record)</span>
              <span className="h-px w-10 bg-slate-300" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   FIBONACCI SVG TREE (FOR TREE RECURSION DEEP DIVE)
────────────────────────────────────────────────────────── */

const FIB_NW = 54, FIB_NH = 24, FIB_VGAP = 32, FIB_HGAP = 6;

function buildFibTree(val, callCount) {
  const isDup = (callCount[`fib(${val})`] || 0) > 1;
  if (val <= 1) return { val, label: `fib(${val})`, isBase: true, isDup, children: [] };
  return {
    val,
    label: `fib(${val})`,
    isBase: false,
    isDup,
    children: [buildFibTree(val - 1, callCount), buildFibTree(val - 2, callCount)],
  };
}

function measureFibTree(node) {
  if (!node.children.length) {
    node.w = FIB_NW;
    return;
  }
  node.children.forEach(measureFibTree);
  const total =
    node.children.reduce((s, c) => s + c.w, 0) + FIB_HGAP * (node.children.length - 1);
  node.w = Math.max(FIB_NW, total);
}

function positionFibTree(node, x, y) {
  node.x = x;
  node.y = y;
  if (!node.children.length) return;
  let cx = x - node.w / 2;
  node.children.forEach((child) => {
    positionFibTree(child, cx + child.w / 2, y + FIB_NH + FIB_VGAP);
    cx += child.w + FIB_HGAP;
  });
}

function flatFibTree(node, arr = []) {
  arr.push(node);
  node.children.forEach((c) => flatFibTree(c, arr));
  return arr;
}

function FibTreeSVG({ n }) {
  const callCount = {};
  function countCalls(v) {
    callCount[`fib(${v})`] = (callCount[`fib(${v})`] || 0) + 1;
    if (v <= 1) return;
    countCalls(v - 1);
    countCalls(v - 2);
  }
  countCalls(n);

  const root = buildFibTree(n, callCount);
  measureFibTree(root);

  const PAD = 20;
  const svgW = root.w + PAD * 2;
  positionFibTree(root, root.w / 2 + PAD, PAD);

  const allNodes = flatFibTree(root);
  const maxY = Math.max(...allNodes.map((nd) => nd.y));
  const svgH = maxY + FIB_NH + PAD + 10;

  const edges = [];
  allNodes.forEach((nd) => {
    nd.children.forEach((ch) => {
      edges.push({
        x1: nd.x,
        y1: nd.y + FIB_NH,
        x2: ch.x,
        y2: ch.y,
      });
    });
  });

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      width="100%"
      height="auto"
      preserveAspectRatio="xMidYMin meet"
      className="block max-w-full overflow-hidden select-none"
    >
      {edges.map((e, i) => (
        <line
          key={i}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          stroke="#94a3b8"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}

      {allNodes.map((nd, i) => {
        const rx = nd.x - FIB_NW / 2;
        const ry = nd.y;
        const fill = nd.isBase ? "#ecfdf5" : nd.isDup ? "#fff1f2" : "#f0f9ff";
        const stroke = nd.isBase ? "#10b981" : nd.isDup ? "#f43f5e" : "#0284c7";
        const text = nd.isBase ? "#065f46" : nd.isDup ? "#9f1239" : "#0369a1";

        return (
          <g key={i}>
            <rect
              x={rx}
              y={ry}
              width={FIB_NW}
              height={FIB_NH}
              rx="6"
              ry="6"
              fill={fill}
              stroke={stroke}
              strokeWidth="1.5"
            />
            <text
              x={nd.x}
              y={ry + FIB_NH / 2 + 4}
              textAnchor="middle"
              fontSize="6"
              fontFamily="monospace"
              fontWeight="700"
              fill={text}
            >
              {nd.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function FibVisualizer() {
  const [n, setN] = useState(4);

  const callCount = {};
  function countCalls(v) {
    callCount[`fib(${v})`] = (callCount[`fib(${v})`] || 0) + 1;
    if (v <= 1) return;
    countCalls(v - 1);
    countCalls(v - 2);
  }
  countCalls(n);

  const totalCalls = Object.values(callCount).reduce((a, b) => a + b, 0);
  const dupCalls = Object.entries(callCount)
    .filter(([, v]) => v > 1)
    .reduce((a, [, v]) => a + (v - 1), 0);

  return (
    <div className="w-full my-5 py-4 border-t border-b border-slate-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-3">
        <div>
          <h4 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900">
            FIBONACCI RECURSION TREE &amp; REDUNDANCY MAP
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Notice how subproblems (e.g. fib(2)) are repeatedly recomputed across independent branches.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500 font-semibold">n =</span>
          {[3, 4, 5].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setN(val)}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                n === val
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {val}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 p-3 bg-slate-50 border border-slate-200 rounded-xl mb-4 text-xs font-mono">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-sky-50 border border-sky-600" />
            <span className="text-slate-700">Unique call</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-rose-50 border border-rose-500" />
            <span className="text-rose-900 font-semibold">Duplicate (wasted!)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-50 border border-emerald-500" />
            <span className="text-emerald-900 font-semibold">Base case</span>
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div>
            <span className="text-slate-400 text-[10px] block uppercase">Total Invocations</span>
            <span className="font-bold text-slate-900 text-sm">{totalCalls}</span>
          </div>
          <div>
            <span className="text-slate-400 text-[10px] block uppercase">Redundant Calls</span>
            <span className="font-bold text-rose-600 text-sm">{dupCalls}</span>
          </div>
        </div>
      </div>

      <div className="w-full bg-slate-50/70 p-3 sm:p-5 rounded-xl border border-slate-200 flex justify-center overflow-x-auto">
        <div className="w-full max-w-4xl flex justify-center">
          <FibTreeSVG n={n} />
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   TOWER OF HANOI — LIGHT EDITORIAL VISUALIZER & RECURSION TREE
────────────────────────────────────────────────────────── */

// ── Constants ────────────────────────────────────────────
const HANOI_DISK_COLORS = {
  1: { bg: "bg-sky-400", border: "border-sky-600", text: "text-sky-950" },
  2: { bg: "bg-amber-400", border: "border-amber-600", text: "text-amber-950" },
  3: { bg: "bg-emerald-400", border: "border-emerald-600", text: "text-emerald-950" },
  4: { bg: "bg-purple-400", border: "border-purple-600", text: "text-purple-950" },
  5: { bg: "bg-rose-400", border: "border-rose-600", text: "text-rose-950" },
};
const PEG_NAMES = [
  { key: "A", role: "Source" },
  { key: "B", role: "Auxiliary" },
  { key: "C", role: "Destination" },
];

// ── Algorithm — generates moves and builds pure recursion tree ──────────
function generateMoves(n, src, aux, dest, moves = [], parent = null) {
  const node = {
    label: `hanoi(${n},${src},${aux},${dest})`,
    children: [],
    isBase: n === 1,
    moveNum: null,
  };
  if (parent) parent.children.push(node);
  if (n === 1) {
    const moveNum = moves.length + 1; // 1-based
    moves.push({ disk: 1, from: src, to: dest });
    node.moveNum = moveNum;
    node.moveLabel = `${src}→${dest}`;
    return { moves, node };
  }
  generateMoves(n - 1, src, dest, aux, moves, node);
  const moveNum = moves.length + 1;
  moves.push({ disk: n, from: src, to: dest });
  node.moveNum = moveNum;
  node.moveLabel = `D${n}: ${src}→${dest}`;
  generateMoves(n - 1, aux, src, dest, moves, node);
  return { moves, node };
}

/* ═══════════════════════════════════════════════════════════
   HANOI RECURSIVE CALL TREE — Pure SVG layout engine
   Each node shows:
     • function call label (top)
     • move number badge + direction (bottom, below node)
   Edges connect exact bottom-centre → top-centre of children.
═══════════════════════════════════════════════════════════ */

const TOH_NW = 78; // node width
const TOH_NH = 22; // node height
const TOH_BADGE_H = 15; // height of move badge below each node
const TOH_VGAP = 38; // vertical gap between node bottom and child top
const TOH_HGAP = 6; // horizontal gap between sibling subtrees

function measureHanoiTree(node) {
  if (!node.children || !node.children.length) {
    node.tw = TOH_NW;
    return;
  }
  node.children.forEach(measureHanoiTree);
  const total =
    node.children.reduce((s, c) => s + c.tw, 0) +
    TOH_HGAP * (node.children.length - 1);
  node.tw = Math.max(TOH_NW, total);
}

function positionHanoiTree(node, x, y) {
  node.x = x;
  node.y = y;
  if (!node.children || !node.children.length) return;
  let cx = x - node.tw / 2;
  node.children.forEach((child) => {
    positionHanoiTree(child, cx + child.tw / 2, y + TOH_NH + TOH_VGAP);
    cx += child.tw + TOH_HGAP;
  });
}

function flatHanoiTree(node, arr = []) {
  arr.push(node);
  if (node.children) {
    node.children.forEach((c) => flatHanoiTree(c, arr));
  }
  return arr;
}

function HanoiRecursiveTree({ root, activeMove = 0 }) {
  if (!root) return null;

  // Deep clone so layout mutations don't affect live state
  const clone = JSON.parse(JSON.stringify(root));
  measureHanoiTree(clone);

  const PAD = 24;
  const svgW = clone.tw + PAD * 2;
  positionHanoiTree(clone, clone.tw / 2 + PAD, PAD);

  const flat = flatHanoiTree(clone);
  const maxY = Math.max(...flat.map((n) => n.y));
  const svgH = maxY + TOH_NH + TOH_BADGE_H + PAD + 20;

  // Edges: parent bottom-centre → child top-centre
  const edges = [];
  flat.forEach((n) => {
    (n.children || []).forEach((c) => {
      edges.push({
        x1: n.x,
        y1: n.y + TOH_NH,
        x2: c.x,
        y2: c.y,
        childMoveNum: c.moveNum,
      });
    });
  });

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      width="100%"
      height="auto"
      preserveAspectRatio="xMidYMin meet"
      style={{ display: "block", maxWidth: "100%", overflow: "visible" }}
    >
      {/* ── Edges (draw first, behind nodes) ── */}
      {edges.map((e, i) => {
        const isEdgeActive = activeMove > 0 && e.childMoveNum === activeMove;
        const isEdgeDone = activeMove > 0 && e.childMoveNum != null && e.childMoveNum < activeMove;
        return (
          <line
            key={i}
            x1={e.x1}
            y1={e.y1}
            x2={e.x2}
            y2={e.y2}
            stroke={isEdgeActive ? "#2563eb" : isEdgeDone ? "#10b981" : "#cbd5e1"}
            strokeWidth={isEdgeActive ? "2.2" : "1.4"}
            strokeLinecap="round"
          />
        );
      })}

      {/* ── Nodes + move badges ── */}
      {flat.map((n, i) => {
        const rx = n.x - TOH_NW / 2;
        const ry = n.y;

        const isActive = activeMove > 0 && n.moveNum === activeMove;
        const isCompleted = activeMove > 0 && n.moveNum != null && n.moveNum < activeMove;

        // Light editorial theme node fill/stroke
        let nodeFill = "#ffffff";
        let nodeStroke = "#cbd5e1";
        let labelColor = "#0f172a";

        if (isActive) {
          nodeFill = "#eff6ff"; // light blue highlight
          nodeStroke = "#2563eb"; // royal blue border
          labelColor = "#1d4ed8";
        } else if (isCompleted) {
          nodeFill = "#f0fdf4"; // light emerald highlight
          nodeStroke = "#4ade80"; // emerald border
          labelColor = "#15803d";
        } else if (n.isBase) {
          nodeFill = "#f0fdf4"; // base case light green
          nodeStroke = "#86efac";
          labelColor = "#166534";
        }

        const badgeY = ry + TOH_NH + 6;
        const badgeW = 68;
        const badgeH = 14;
        const badgeRX = n.x - badgeW / 2;

        return (
          <g key={i}>
            {/* Active glow pulse ring */}
            {isActive && (
              <rect
                x={rx - 3}
                y={ry - 3}
                width={TOH_NW + 6}
                height={TOH_NH + 6}
                rx="9"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="1.8"
                strokeDasharray="4 2"
              />
            )}

            {/* Node rectangle */}
            <rect
              x={rx}
              y={ry}
              width={TOH_NW}
              height={TOH_NH}
              rx="6"
              fill={nodeFill}
              stroke={nodeStroke}
              strokeWidth={isActive ? "2" : "1.4"}
            />
            {/* Call label */}
            <text
              x={n.x}
              y={ry + TOH_NH / 2 + 4}
              textAnchor="middle"
              fontSize="6.2"
              fontFamily="monospace"
              fontWeight={isActive ? "800" : "700"}
              fill={labelColor}
            >
              {n.label}
            </text>

            {/* Move-number badge */}
            {n.moveNum != null && (
              <g>
                <rect
                  x={badgeRX}
                  y={badgeY}
                  width={badgeW}
                  height={badgeH}
                  rx="4"
                  fill={isActive ? "#dbeafe" : isCompleted ? "#dcfce7" : "#f8fafc"}
                  stroke={isActive ? "#3b82f6" : isCompleted ? "#22c55e" : "#e2e8f0"}
                  strokeWidth={isActive ? "1.5" : "1"}
                />
                {/* Move # circle on left */}
                <circle
                  cx={badgeRX + 9}
                  cy={badgeY + badgeH / 2}
                  r="5"
                  fill={isActive ? "#2563eb" : isCompleted ? "#16a34a" : "#64748b"}
                />
                <text
                  x={badgeRX + 9}
                  y={badgeY + badgeH / 2 + 3.8}
                  textAnchor="middle"
                  fontSize="5.5"
                  fontFamily="monospace"
                  fontWeight="900"
                  fill="#ffffff"
                >
                  {isCompleted ? "✓" : n.moveNum}
                </text>
                {/* Move direction label */}
                <text
                  x={badgeRX + 40}
                  y={badgeY + badgeH / 2 + 3.8}
                  textAnchor="middle"
                  fontSize="5.5"
                  fontFamily="monospace"
                  fontWeight="700"
                  fill={isActive ? "#1d4ed8" : isCompleted ? "#15803d" : "#334155"}
                >
                  {n.moveLabel}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ── Disk bar ─────────────────────────────────────────────
function DiskBar({ diskNum, totalDisks }) {
  const minW = 28, maxW = 94;
  const widthPct = minW + ((diskNum - 1) / Math.max(totalDisks - 1, 1)) * (maxW - minW);
  const col = HANOI_DISK_COLORS[diskNum] || HANOI_DISK_COLORS[1];
  return (
    <div className="flex items-center justify-center w-full">
      <div
        className={`h-5 sm:h-5.5 rounded-md ${col.bg} border ${col.border} flex items-center justify-center font-mono font-bold text-xs ${col.text} shadow-xs transition-all duration-300`}
        style={{ width: `${widthPct}%`, minWidth: 28 }}
      >
        <span className="select-none">{diskNum}</span>
      </div>
    </div>
  );
}

// ── Peg component ────────────────────────────────────────
function HanoiPeg({ name, role, disks, totalDisks, isActive }) {
  return (
    <div className="flex flex-col items-center flex-1 min-w-0">
      <div className="mb-2 text-center">
        <span
          className={`text-xs font-mono font-bold tracking-wider block transition-colors ${
            isActive ? "text-blue-700" : "text-slate-800"
          }`}
        >
          Peg {name}
        </span>
        <span
          className={`text-[10px] font-mono block transition-colors ${
            isActive ? "text-blue-600 font-semibold" : "text-slate-500"
          }`}
        >
          {role}
        </span>
      </div>

      <div className="relative flex flex-col-reverse items-center w-full h-[145px] sm:h-[175px]">
        {/* Vertical pole */}
        <div
          className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-[130px] sm:h-[155px] rounded-t-full z-0 transition-colors ${
            isActive ? "bg-blue-300" : "bg-slate-300"
          }`}
        />

        {/* Peg base */}
        <div
          className={`absolute bottom-0 w-5/6 h-2.5 rounded-full z-10 shadow-xs transition-colors ${
            isActive ? "bg-blue-400" : "bg-slate-400"
          }`}
        />

        {disks.map((d, idx) => (
          <div
            key={d}
            className="absolute w-full flex items-center justify-center z-20"
            style={{
              bottom: 8 + idx * 24,
              transition: "bottom 0.4s cubic-bezier(.4,0,.2,1)",
            }}
          >
            <DiskBar diskNum={d} totalDisks={totalDisks} />
          </div>
        ))}
      </div>
      <div className="mt-2 text-[11px] font-mono text-slate-500 font-medium">
        {disks.length} disk{disks.length !== 1 ? "s" : ""}
      </div>
    </div>
  );
}

// ── Live call stack ──────────────────────────────────────
function HanoiCallStack({ stack }) {
  return (
    <div className="space-y-1.5">
      {stack.length === 0 ? (
        <div className="text-slate-400 italic text-xs font-mono py-3 text-center">
          Stack empty — press Next or Auto Play
        </div>
      ) : (
        [...stack].reverse().map((frame, i) => (
          <div
            key={i}
            className={`p-2 rounded-lg text-xs font-mono flex items-center justify-between border transition-all ${
              i === 0
                ? "bg-blue-50 border-blue-300 text-blue-950 font-bold shadow-2xs"
                : "bg-slate-50 border-slate-200 text-slate-600"
            }`}
          >
            <span>{frame.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                i === 0 ? "bg-blue-200 text-blue-900" : "bg-slate-200 text-slate-600"
              }`}
            >
              {i === 0 ? "active" : `frame ${frame.depth}`}
            </span>
          </div>
        ))
      )}
    </div>
  );
}

// ── Main Hanoi Visualizer ────────────────────────────────
function TowerOfHanoiVisualizer() {
  const [numDisks, setNumDisks] = useState(3);
  const [speed, setSpeed] = useState(1);
  const [moves, setMoves] = useState([]);
  const [treeRoot, setTreeRoot] = useState(null);
  const [currentMoveIdx, setCurrentMoveIdx] = useState(-1);
  const [pegs, setPegs] = useState({ A: [], B: [], C: [] });
  const [isPlaying, setIsPlaying] = useState(false);
  const [animState, setAnimState] = useState(null);
  const [callStack, setCallStack] = useState([]);
  const moveListRef = useRef(null);
  const autoPlayRef = useRef(null);

  const initPegs = useCallback((n) => {
    const p = { A: [], B: [], C: [] };
    for (let d = n; d >= 1; d--) p["A"].push(d);
    return p;
  }, []);

  const reset = useCallback(() => {
    clearTimeout(autoPlayRef.current);
    setIsPlaying(false);
    setCurrentMoveIdx(-1);
    setAnimState(null);
    setCallStack([]);
    setPegs(initPegs(numDisks));
    const { moves: m, node: root } = generateMoves(numDisks, "A", "B", "C");
    setMoves(m);
    setTreeRoot(root);
  }, [numDisks, initPegs]);

  useEffect(() => {
    reset();
  }, [reset]);

  const applyMove = useCallback(
    (idx, currentPegs) => {
      if (idx < 0 || idx >= moves.length) return currentPegs;
      const { disk, from, to } = moves[idx];
      const next = { A: [...currentPegs.A], B: [...currentPegs.B], C: [...currentPegs.C] };
      next[from] = next[from].filter((d) => d !== disk);
      next[to] = [...next[to], disk];
      return next;
    },
    [moves]
  );

  const stepForward = useCallback(() => {
    const nextIdx = currentMoveIdx + 1;
    if (nextIdx >= moves.length) {
      setIsPlaying(false);
      return;
    }
    const move = moves[nextIdx];
    const duration = Math.round(750 / speed);
    const p1 = Math.round(duration * 0.3);
    const p2 = Math.round(duration * 0.4);
    const p3 = Math.round(duration * 0.3);

    setAnimState({ disk: move.disk, from: move.from, to: move.to, phase: "lift" });
    setCallStack((prev) => [
      { label: `move(disk ${move.disk}: ${move.from}→${move.to})`, depth: nextIdx + 1 },
      ...prev.slice(0, 4),
    ]);

    setTimeout(() => {
      setAnimState((s) => s && { ...s, phase: "move" });
      setTimeout(() => {
        setAnimState((s) => s && { ...s, phase: "drop" });
        setPegs((p) => applyMove(nextIdx, p));
        setCurrentMoveIdx(nextIdx);
        setTimeout(() => {
          setAnimState(null);
          setCallStack((prev) => prev.slice(1));
        }, p3);
      }, p2);
    }, p1);
  }, [currentMoveIdx, moves, applyMove, speed]);

  const stepBackward = useCallback(() => {
    if (currentMoveIdx < 0 || animState) return;
    const prevIdx = currentMoveIdx - 1;
    let p = initPegs(numDisks);
    for (let i = 0; i <= prevIdx; i++) {
      p = applyMove(i, p);
    }
    setPegs(p);
    setCurrentMoveIdx(prevIdx);
    setCallStack((prev) => prev.slice(1));
  }, [currentMoveIdx, animState, initPegs, numDisks, applyMove]);

  useEffect(() => {
    if (!isPlaying) {
      clearTimeout(autoPlayRef.current);
      return;
    }
    if (currentMoveIdx >= moves.length - 1) {
      setIsPlaying(false);
      return;
    }
    const delay = Math.round(900 / speed);
    autoPlayRef.current = setTimeout(() => stepForward(), delay);
    return () => clearTimeout(autoPlayRef.current);
  }, [isPlaying, currentMoveIdx, moves.length, stepForward, speed]);

  useEffect(() => {
    if (moveListRef.current && currentMoveIdx >= 0) {
      const el = moveListRef.current.querySelector(`[data-idx="${currentMoveIdx}"]`);
      el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [currentMoveIdx]);

  const totalMoves = Math.pow(2, numDisks) - 1;
  const remaining = Math.max(0, totalMoves - (currentMoveIdx + 1));
  const nextMove = moves[currentMoveIdx + 1];
  const activePegs = animState ? new Set([animState.from, animState.to]) : new Set();

  return (
    <div className="w-full my-6 space-y-4 sm:space-y-5">
      {/* ── Controls Toolbar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4 bg-white border border-slate-200 rounded-xl shadow-2xs">
        <div className="flex flex-wrap items-center gap-4">
          {/* Disks Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-500 font-semibold">Disks:</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNumDisks(n)}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg font-mono text-xs font-bold transition-all cursor-pointer ${
                    numDisks === n
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/80"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Speed Selector */}
          <div className="flex items-center gap-1.5 pl-3 border-l border-slate-200">
            <span className="text-xs font-mono text-slate-500 font-semibold">Speed:</span>
            {[
              { label: "0.5x", val: 0.5 },
              { label: "1x", val: 1 },
              { label: "2x", val: 2 },
            ].map(({ label, val }) => (
              <button
                key={label}
                type="button"
                onClick={() => setSpeed(val)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold transition-all cursor-pointer ${
                  speed === val
                    ? "bg-blue-50 text-blue-700 border border-blue-300 shadow-2xs"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Operation Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 ml-auto">
          <button
            type="button"
            onClick={reset}
            className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer flex items-center gap-1"
          >
            <span>↺</span> Reset
          </button>
          <button
            type="button"
            onClick={stepBackward}
            disabled={isPlaying || currentMoveIdx < 0 || animState}
            className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 disabled:opacity-40 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer flex items-center gap-1"
          >
            <span>⏮</span> Prev
          </button>
          <button
            type="button"
            onClick={stepForward}
            disabled={isPlaying || currentMoveIdx >= moves.length - 1 || animState}
            className="px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer flex items-center gap-1"
          >
            <span>⏭</span> Next
          </button>
          <button
            type="button"
            onClick={() => {
              if (currentMoveIdx >= moves.length - 1) {
                reset();
                setIsPlaying(true);
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            disabled={animState}
            className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-slate-900 hover:bg-black disabled:opacity-40 text-white font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer flex items-center gap-1.5"
          >
            <span>{isPlaying ? "⏸" : "▶"}</span>
            {isPlaying ? "Pause" : currentMoveIdx >= moves.length - 1 ? "Replay" : "Auto Play"}
          </button>
        </div>
      </div>

      {/* ── Progress Bar ── */}
      <div className="flex items-center gap-3 text-xs font-mono px-1">
        <span className="text-slate-500">
          Move <strong>{currentMoveIdx + 1}</strong> of <strong>{totalMoves}</strong> (2^{numDisks} − 1)
        </span>
        <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{
              width: `${totalMoves > 0 ? ((currentMoveIdx + 1) / totalMoves) * 100 : 0}%`,
            }}
          />
        </div>
        <span className="text-slate-600 font-semibold">
          {totalMoves > 0 ? Math.round(((currentMoveIdx + 1) / totalMoves) * 100) : 0}%
        </span>
      </div>

      {/* ── Towers Display Stage ── */}
      <div className="p-4 sm:p-6 bg-slate-50/70 border border-slate-200 rounded-xl">
        <div className="grid grid-cols-3 gap-3 sm:gap-8 max-w-2xl mx-auto">
          {PEG_NAMES.map(({ key, role }) => (
            <HanoiPeg
              key={key}
              name={key}
              role={role}
              disks={pegs[key]}
              totalDisks={numDisks}
              isActive={activePegs.has(key)}
            />
          ))}
        </div>
      </div>

      {/* ── Currently Moving Banner ── */}
      <div
        className={`p-3 rounded-lg border text-xs sm:text-sm font-mono leading-relaxed transition-all ${
          animState
            ? animState.phase === "lift"
              ? "bg-amber-50/90 border-amber-300 text-amber-950"
              : animState.phase === "move"
              ? "bg-blue-50/90 border-blue-300 text-blue-950"
              : "bg-emerald-50/90 border-emerald-300 text-emerald-950"
            : currentMoveIdx >= moves.length - 1 && moves.length > 0
            ? "bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold"
            : "bg-blue-50/70 border-blue-200 text-blue-950"
        }`}
      >
        {animState || nextMove ? (
          (() => {
            const m = animState || nextMove;
            const col = HANOI_DISK_COLORS[m.disk] || HANOI_DISK_COLORS[1];
            return (
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-500 uppercase text-[11px] tracking-wider">
                    {animState ? "In Motion:" : "Next:"}
                  </span>
                  <div className="flex items-center gap-1.5 font-bold">
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 rounded ${col.bg} border ${col.border} ${col.text} text-[11px] shadow-2xs`}
                    >
                      {m.disk}
                    </span>
                    <span>Disk {m.disk}</span>
                  </div>
                  <span className="text-slate-400">·</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-700">Peg {m.from}</span>
                    <span className="text-blue-600 font-bold">→</span>
                    <span className="text-blue-700 font-bold">Peg {m.to}</span>
                  </div>
                </div>

                {animState && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      animState.phase === "lift"
                        ? "bg-amber-200/80 text-amber-950"
                        : animState.phase === "move"
                        ? "bg-blue-200/80 text-blue-950"
                        : "bg-emerald-200/80 text-emerald-950"
                    }`}
                  >
                    {animState.phase === "lift"
                      ? "⬆ Lifting"
                      : animState.phase === "move"
                      ? "→ Moving"
                      : "⬇ Placing"}
                  </span>
                )}
              </div>
            );
          })()
        ) : currentMoveIdx >= moves.length - 1 && moves.length > 0 ? (
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 font-bold text-base">✓</span>
            <span>All {numDisks} disks successfully transferred to Destination Peg C!</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-slate-600">
            <span className="text-blue-600 font-bold">ℹ</span>
            <span>Press Next or Auto Play to execute recursive disk moves step-by-step.</span>
          </div>
        )}
      </div>

      {/* ── Diagnostics: Live Call Stack & Move History ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left: Active Call Stack & Invariants */}
        <div className="space-y-4">
          <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-800">
                ACTIVE CALL STACK
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                Depth: {callStack.length}
              </span>
            </div>
            <HanoiCallStack stack={callStack} />
          </div>

          <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-800 block mb-2">
              RECURSIVE INVARIANTS
            </span>
            <div className="space-y-1.5 text-xs text-slate-600 font-mono">
              <div className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">1.</span>
                <span>Move top n−1 disks from Source to Aux (using Dest).</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">2.</span>
                <span>Move bottom disk n directly from Source to Dest.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">3.</span>
                <span>Move n−1 disks from Aux to Dest (using Source).</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Statistics & Move History */}
        <div className="space-y-4">
          <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-800 block mb-2.5">
              EXECUTION STATISTICS
            </span>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                <div className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Disks</div>
                <div className="text-sm font-mono font-bold text-slate-900">{numDisks}</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                <div className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Total</div>
                <div className="text-sm font-mono font-bold text-blue-700">{totalMoves}</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                <div className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Done</div>
                <div className="text-sm font-mono font-bold text-emerald-700">{currentMoveIdx + 1}</div>
              </div>
              <div className="p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                <div className="text-[10px] font-mono text-slate-500 uppercase font-semibold">Left</div>
                <div className="text-sm font-mono font-bold text-amber-700">{remaining}</div>
              </div>
            </div>
            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Recurrence Formula:</span>
              <span className="text-slate-900 font-bold">2^{numDisks} − 1 = {totalMoves} moves</span>
            </div>
          </div>

          <div className="p-3.5 bg-white border border-slate-200 rounded-xl shadow-2xs">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-800">
                MOVE LOG
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                {currentMoveIdx + 1} / {moves.length}
              </span>
            </div>
            <div
              ref={moveListRef}
              className="space-y-1 max-h-[190px] overflow-y-auto pr-1"
            >
              {moves.map((m, i) => {
                const state =
                  i < currentMoveIdx ? "done" : i === currentMoveIdx ? "current" : "pending";
                const col = HANOI_DISK_COLORS[m.disk] || HANOI_DISK_COLORS[1];
                return (
                  <div
                    key={i}
                    data-idx={i}
                    className={`flex items-center gap-2 px-2 py-1 rounded text-xs font-mono transition-all ${
                      state === "done"
                        ? "bg-emerald-50/70 text-emerald-900 border border-emerald-200/60"
                        : state === "current"
                        ? "bg-blue-50 text-blue-900 border border-blue-300 font-bold shadow-2xs"
                        : "text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <span className="w-5 text-right text-slate-400 font-semibold shrink-0">
                      {i + 1}.
                    </span>
                    <span
                      className={`inline-block w-2.5 h-2.5 rounded-xs ${col.bg} border ${col.border} shrink-0`}
                    />
                    <span>Disk {m.disk}</span>
                    <span className="text-slate-400">·</span>
                    <span>Peg {m.from}</span>
                    <span className={state === "current" ? "text-blue-700 font-bold" : "text-slate-400"}>
                      →
                    </span>
                    <span className={state === "current" ? "text-blue-700 font-bold" : ""}>
                      Peg {m.to}
                    </span>
                    {state === "done" && <span className="ml-auto text-emerald-600 font-bold">✓</span>}
                    {state === "current" && <span className="ml-auto text-blue-700 font-bold">▶</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Visual Recursion Tree (Light Editorial Theme) ── */}
      <div className="p-4 sm:p-6 bg-white border border-slate-200 rounded-xl shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
          <div>
            <h3 className="text-xs sm:text-sm font-mono font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
              <span>VISUAL RECURSION TREE</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
                Synchronized
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-mono">
              Divide-and-conquer subproblems for hanoi({numDisks}, A, B, C) — synchronized to disk movements.
            </p>
          </div>

          {/* Tree Legend */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
            <span className="flex items-center gap-1.5 text-blue-900 font-semibold">
              <span className="w-2.5 h-2.5 rounded-xs bg-blue-50 border-2 border-blue-600 inline-block" />
              Active Call
            </span>
            <span className="flex items-center gap-1.5 text-emerald-800">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-50 border border-emerald-500 inline-block" />
              Completed (✓)
            </span>
            <span className="flex items-center gap-1.5 text-slate-600">
              <span className="w-2.5 h-2.5 rounded-xs bg-white border border-slate-300 inline-block" />
              Pending Call
            </span>
            <span className="flex items-center gap-1.5 text-emerald-700">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-50/80 border border-emerald-300 inline-block" />
              Base (n=1)
            </span>
          </div>
        </div>

        {/* Tree SVG Container with smooth horizontal overflow handling for n=4, 5 */}
        <div className="w-full max-w-full overflow-x-auto py-2 flex justify-center">
          <div
            className="w-full flex justify-center"
            style={{
              minWidth: numDisks >= 4 ? `${Math.min(numDisks === 4 ? 720 : 1380, 1400)}px` : "100%",
            }}
          >
            <HanoiRecursiveTree root={treeRoot} activeMove={currentMoveIdx + 1} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   QUIZ COMPONENT — 30 AKTU / GATE QUESTIONS
────────────────────────────────────────────────────────── */

const questions = [
  {
    question: "What is the base case in recursion?",
    options: [
      "The first recursive call",
      "The condition that stops recursion",
      "The function that calls another function",
      "The deepest call on the stack",
    ],
    answer: "The condition that stops recursion",
    explanation:
      "The base case is the condition under which the function stops calling itself — without it, recursion is infinite and causes a stack overflow.",
  },
  {
    question: "What happens if a recursive function has no base case?",
    options: [
      "It returns 0",
      "It returns null",
      "Stack overflow occurs",
      "It runs exactly once",
    ],
    answer: "Stack overflow occurs",
    explanation:
      "Without a base case, the function keeps calling itself indefinitely, exhausting the call stack memory, causing a stack overflow (segmentation fault in C).",
  },
  {
    question: "Which of the following is NOT a required component of a correct recursive function?",
    options: [
      "Base case",
      "Recursive case",
      "Reduction towards base case",
      "A loop inside the function",
    ],
    answer: "A loop inside the function",
    explanation:
      "A recursive function needs a base case, a recursive case, and progress toward the base case. Loops are NOT required — they are an iterative concept.",
  },
  {
    question: "In head recursion, processing happens:",
    options: [
      "Before the recursive call",
      "After the recursive call (on the way back up)",
      "During the call",
      "At the base case",
    ],
    answer: "After the recursive call (on the way back up)",
    explanation:
      "Head recursion makes the recursive call first, then processes. So the actual work happens during the unwinding/return phase — on the way back up the call stack.",
  },
  {
    question: "In tail recursion, the recursive call is:",
    options: [
      "The first statement",
      "Inside a loop",
      "The very last operation before returning",
      "Inside an if-else block",
    ],
    answer: "The very last operation before returning",
    explanation:
      "Tail recursion means no pending operation after the recursive call. This allows the compiler to optimize it into a loop (Tail Call Optimization) — O(1) stack space.",
  },
  {
    question: "Which recursion type is most compiler-friendly for optimization (TCO)?",
    options: ["Head Recursion", "Tree Recursion", "Nested Recursion", "Tail Recursion"],
    answer: "Tail Recursion",
    explanation:
      "Tail Call Optimization (TCO) lets the compiler reuse the current stack frame for a tail recursive call — converting recursion to iteration with O(1) space.",
  },
  {
    question: "Tree recursion means a function:",
    options: [
      "Only works on tree data structures",
      "Makes more than one recursive call per invocation",
      "Has a tree as a parameter",
      "Is tail recursive",
    ],
    answer: "Makes more than one recursive call per invocation",
    explanation:
      "Tree recursion occurs when a function calls itself more than once per invocation, creating a tree-shaped call pattern. Fibonacci is the classic example.",
  },
  {
    question: "In indirect (mutual) recursion, function A calls function B, and:",
    options: ["B calls C which calls A", "B returns immediately", "B calls A back", "A calls itself too"],
    answer: "B calls A back",
    explanation:
      "In indirect recursion, A calls B and B calls back A — they alternate until a base case is reached. This is also called mutual recursion.",
  },
  {
    question: "What is the space complexity of a normal recursive factorial(n)?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation:
      "Each call to factorial(n) adds a frame to the call stack. For factorial(n), there are n frames before hitting the base case — O(n) stack space.",
  },
  {
    question: "What is the time complexity of naive recursive Fibonacci?",
    options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n log n)"],
    answer: "O(2ⁿ)",
    explanation:
      "Each call to fib(n) makes two more calls — creating an exponential tree of calls. Total calls ≈ 2ⁿ.",
  },
  {
    question: "What is the time complexity of Fibonacci with memoization?",
    options: ["O(2ⁿ)", "O(n²)", "O(n log n)", "O(n)"],
    answer: "O(n)",
    explanation:
      "With memoization, each unique sub-problem fib(0)…fib(n) is computed exactly once. Total unique calls = n+1 → O(n) time.",
  },
  {
    question: "What is the space complexity of tail-recursive factorial after TCO by the compiler?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
    answer: "O(1)",
    explanation:
      "After Tail Call Optimization, the compiler reuses a single stack frame for each tail call — constant O(1) stack space, equivalent to a loop.",
  },
  {
    question: "What is the time complexity of recursive binary search?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    answer: "O(log n)",
    explanation:
      "Each recursive call halves the search space, so the depth of recursion is log₂(n). Time complexity = O(log n).",
  },
  {
    question: "What is the space complexity of recursive binary search on an array of n elements?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(log n)",
    explanation:
      "Each recursive call adds one frame to the call stack. The maximum recursion depth is log₂(n) (halving each time), so space = O(log n).",
  },
  {
    question: "What is the minimum number of moves to solve Tower of Hanoi for n=4 disks?",
    options: ["7", "15", "8", "16"],
    answer: "15",
    explanation: "Minimum moves = 2ⁿ − 1 = 2⁴ − 1 = 16 − 1 = 15.",
  },
  {
    question: "What is the time complexity of the Tower of Hanoi algorithm for n disks?",
    options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n log n)"],
    answer: "O(2ⁿ)",
    explanation: "T(n) = 2T(n−1) + 1 solves to T(n) = 2ⁿ − 1, so time complexity = O(2ⁿ).",
  },
  {
    question: "What is the space complexity (recursion depth) of Tower of Hanoi for n disks?",
    options: ["O(2ⁿ)", "O(n²)", "O(n)", "O(log n)"],
    answer: "O(n)",
    explanation:
      "The maximum depth of the call stack is n — one level for each disk — so space complexity = O(n).",
  },
  {
    question: "In Tower of Hanoi, which disk is moved in the base case (n=1)?",
    options: [
      "The largest disk",
      "The bottom disk",
      "The topmost/smallest disk",
      "Any random disk",
    ],
    answer: "The topmost/smallest disk",
    explanation:
      "The base case moves the topmost (smallest remaining) disk directly from source to destination. Only the TOP disk of a peg can ever be moved.",
  },
  {
    question: "How many total recursive FUNCTION CALLS are made by hanoi(n, A, C, B)?",
    options: ["2ⁿ − 1", "2ⁿ", "2ⁿ⁺¹ − 1", "n²"],
    answer: "2ⁿ⁺¹ − 1",
    explanation:
      "Total calls = 2ⁿ⁺¹ − 1. Disk moves = 2ⁿ − 1. These are different: the total includes all recursive calls including the base cases.",
  },
  {
    question: "If Tower of Hanoi with 64 disks is solved at 1 move per second, approximate time needed:",
    options: [
      "~585 million years",
      "~585 billion years",
      "~5.8 billion years",
      "~58 trillion years",
    ],
    answer: "~585 billion years",
    explanation:
      "2⁶⁴ − 1 ≈ 1.84 × 10¹⁹ seconds ≈ 585 billion years. This is a famous illustration of exponential growth.",
  },
  {
    question: "Memoization in recursion means:",
    options: [
      "Using memory addresses",
      "Caching results of subproblems to avoid recomputation",
      "Writing recursive code in memory",
      "Allocating stack space manually",
    ],
    answer: "Caching results of subproblems to avoid recomputation",
    explanation:
      "Memoization stores results of function calls. If the same call occurs again, the cached result is returned — reduces fib from O(2ⁿ) to O(n).",
  },
  {
    question: "Memoization is the technique used in which paradigm?",
    options: [
      "Greedy",
      "Top-down Dynamic Programming",
      "Bottom-up Dynamic Programming",
      "Divide and Conquer",
    ],
    answer: "Top-down Dynamic Programming",
    explanation:
      "Memoization = top-down DP. It starts from the original problem, recurses down, and caches results. Bottom-up DP (tabulation) fills a table iteratively.",
  },
  {
    question: "The overlapping subproblems property is seen in which classic recursion example?",
    options: ["Binary Search", "Factorial", "Fibonacci", "Sum of Digits"],
    answer: "Fibonacci",
    explanation:
      "Fibonacci has overlapping subproblems — fib(3) is computed multiple times when computing fib(5) naively. This makes it a candidate for memoization/DP.",
  },
  {
    question: "The recurrence T(n) = T(n−1) + O(1) solves to:",
    options: ["O(log n)", "O(n)", "O(n²)", "O(2ⁿ)"],
    answer: "O(n)",
    explanation:
      "T(n) = T(n−1) + c, unrolled: T(n) = c×n + T(0) = O(n). This is the complexity of linear recursion like factorial.",
  },
  {
    question: "The recurrence T(n) = 2T(n/2) + O(n) solves to (Master Theorem):",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
    answer: "O(n log n)",
    explanation:
      "By Master Theorem Case 2: a=2, b=2, f(n)=O(n), log_b(a)=1 = degree of f(n) → T(n) = O(n log n). This is merge sort's complexity.",
  },
  {
    question: "The recurrence T(n) = T(n/2) + O(1) solves to (Master Theorem):",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(log n)",
    explanation:
      "By Master Theorem Case 2: a=1, b=2, f(n)=O(1), log_b(a)=0 = degree of f(n) → T(n) = O(log n). This is binary search's complexity.",
  },
  {
    question: "What does the accumulator parameter do in tail-recursive factorial factTail(n, acc)?",
    options: [
      "Acts as a loop counter",
      "Tracks stack depth",
      "Carries the partial result so no pending computation remains",
      "Stores the base case value",
    ],
    answer: "Carries the partial result so no pending computation remains",
    explanation:
      "The accumulator carries the running result forward, so after the recursive call there is nothing left to compute — enabling TCO and O(1) space.",
  },
  {
    question: "Which of the following problems has NO simpler iterative solution than its recursive one?",
    options: ["Factorial", "Fibonacci", "Tower of Hanoi", "Binary Search"],
    answer: "Tower of Hanoi",
    explanation:
      "Tower of Hanoi's recursive solution is elegantly simple. An equivalent iterative solution requires an explicit stack and is far more complex to implement.",
  },
  {
    question: "For the McCarthy 91 function, what does mcCarthy91(99) return?",
    options: ["89", "90", "91", "99"],
    answer: "91",
    explanation:
      "The McCarthy 91 function returns 91 for all n ≤ 100, regardless of the input. It is a classic example of nested recursion.",
  },
  {
    question: "What causes a stack overflow in recursion?",
    options: [
      "Too many return statements",
      "Missing or wrong base case",
      "Using a loop inside a function",
      "Using global variables",
    ],
    answer: "Missing or wrong base case",
    explanation:
      "Without a correct base case, recursion never terminates. The call stack keeps growing until it exceeds its memory limit — causing a stack overflow.",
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
    const color =
      pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-700" : "text-rose-700";

    return (
      <div className="text-center py-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="text-5xl mb-3">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
        <h3 className="text-2xl font-bold text-slate-900 mb-1 font-mono">Quiz Complete!</h3>
        <p className={`text-4xl font-extrabold mb-1 font-mono ${color}`}>{pct}%</p>
        <p className="text-slate-600 mb-6 text-sm font-mono">
          {score} / {questions.length} questions answered correctly
        </p>
        <button
          type="button"
          onClick={restart}
          className="bg-slate-900 hover:bg-black text-white px-6 py-2.5 rounded-xl font-bold text-sm font-mono transition-all cursor-pointer"
        >
          ↺ Restart Quiz
        </button>
      </div>
    );
  }

  const categories = [
    "Basics", "Basics", "Basics", "Basics", "Basics", "Basics", "Basics", "Basics",
    "Complexity", "Complexity", "Complexity", "Complexity", "Complexity", "Complexity",
    "Hanoi", "Hanoi", "Hanoi", "Hanoi", "Hanoi", "Hanoi",
    "Memoization", "Memoization", "Memoization",
    "Recurrence", "Recurrence", "Recurrence", "Recurrence",
    "AKTU/GATE", "AKTU/GATE", "AKTU/GATE",
  ];
  const cat = categories[current] || "Basics";

  return (
    <div className="w-full bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-500 font-mono text-xs whitespace-nowrap">
          {current + 1} / {questions.length}
        </span>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
          Question {current + 1}
        </span>
        <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
          {cat}
        </span>
      </div>

      <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-4 leading-relaxed">
        {q.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
        {q.options.map((opt, i) => {
          let style =
            "bg-slate-50 hover:bg-slate-100/80 border-slate-200 text-slate-800";
          if (selected) {
            if (opt === q.answer)
              style = "bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold";
            else if (opt === selected)
              style = "bg-rose-50 border-rose-500 text-rose-950 font-semibold";
            else style = "bg-slate-50/50 border-slate-200 text-slate-400 opacity-60";
          }
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(opt)}
              disabled={!!selected}
              className={`p-3 rounded-xl text-left transition-all text-xs font-medium border ${style} ${
                !selected ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span className="text-slate-500 mr-2 font-mono font-bold">
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl mb-4 text-xs text-slate-700 leading-relaxed">
          <span
            className={`font-bold mr-2 ${
              selected === q.answer ? "text-emerald-700" : "text-rose-700"
            }`}
          >
            {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
          </span>
          {q.explanation}
        </div>
      )}

      {selected && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
            className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
          >
            <span>{current + 1 < questions.length ? "Next Question →" : "See Results 🏆"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   CURATED DATASETS: INTERVIEW, LEETCODE, REVISION
────────────────────────────────────────────────────────── */

const RECURSION_INTERVIEW_QUESTIONS = [
  { num: 1, question: "Implement Tower of Hanoi for n disks and print all moves in sequence", slug: null },
  { num: 2, question: "Compute nth Fibonacci number using recursion vs top-down memoization", slug: "fibonacci-number" },
  { num: 3, question: "Check whether a given string is a palindrome using two-pointer recursion", slug: "valid-palindrome" },
  { num: 4, question: "Generate all permutations of a string or array using recursion & backtracking", slug: "permutations" },
  { num: 5, question: "Generate all subsets (Power Set) of a set of unique integers", slug: "subsets" },
  { num: 6, question: "Solve the classic N-Queens puzzle using recursive row-by-row placement", slug: "n-queens" },
  { num: 7, question: "Implement the Flood Fill algorithm (recursive 4-directional matrix coloring)", slug: "flood-fill" },
  { num: 8, question: "Find all unique paths from top-left to bottom-right of an m×n grid", slug: "unique-paths" },
  { num: 9, question: "Implement Merge Sort and Quick Sort algorithms recursively", slug: "sort-an-array" },
  { num: 10, question: "Explain how to convert any recursive function to iteration using an explicit stack", slug: null },
  { num: 11, question: "Compute the Greatest Common Divisor (GCD) using the Euclidean recursive algorithm", slug: null },
  { num: 12, question: "Count the number of ways to climb n stairs taking 1 or 2 steps at a time", slug: "climbing-stairs" },
  { num: 13, question: "Solve the Rat in a Maze puzzle using recursive backtracking exploration", slug: null },
  { num: 14, question: "Implement recursive pre-order, in-order, and post-order binary tree traversals", slug: "binary-tree-inorder-traversal" },
  { num: 15, question: "Generate all combinations of well-formed parentheses for n pairs", slug: "generate-parentheses" },
];

const RECURSION_LEETCODE_PROBLEMS = [
  { num: 509, title: "Fibonacci Number", diff: "Easy", tag: "Recursion / Memo", slug: "fibonacci-number" },
  { num: 344, title: "Reverse String", diff: "Easy", tag: "Two Pointer / Recursion", slug: "reverse-string" },
  { num: 206, title: "Reverse Linked List", diff: "Easy", tag: "Recursion", slug: "reverse-linked-list" },
  { num: 21, title: "Merge Two Sorted Lists", diff: "Easy", tag: "Recursion", slug: "merge-two-sorted-lists" },
  { num: 104, title: "Maximum Depth of Binary Tree", diff: "Easy", tag: "Tree Recursion", slug: "maximum-depth-of-binary-tree" },
  { num: 50, title: "Pow(x, n)", diff: "Medium", tag: "Fast Power / Recursion", slug: "powx-n" },
  { num: 78, title: "Subsets", diff: "Medium", tag: "Backtracking", slug: "subsets" },
  { num: 46, title: "Permutations", diff: "Medium", tag: "Backtracking", slug: "permutations" },
  { num: 779, title: "K-th Symbol in Grammar", diff: "Medium", tag: "Recursion", slug: "k-th-symbol-in-grammar" },
  { num: 241, title: "Different Ways to Add Parentheses", diff: "Medium", tag: "Divide & Conquer", slug: "different-ways-to-add-parentheses" },
  { num: 22, title: "Generate Parentheses", diff: "Medium", tag: "Backtracking", slug: "generate-parentheses" },
  { num: 70, title: "Climbing Stairs", diff: "Easy", tag: "Recursion / DP", slug: "climbing-stairs" },
  { num: 39, title: "Combination Sum", diff: "Medium", tag: "Backtracking", slug: "combination-sum" },
  { num: 98, title: "Validate Binary Search Tree", diff: "Medium", tag: "Tree Recursion", slug: "validate-binary-search-tree" },
  { num: 51, title: "N-Queens", diff: "Hard", tag: "Backtracking", slug: "n-queens" },
];

const RECURSION_REVISION_DATA = [
  "Every valid recursive function MUST possess an explicit Base Case to halt execution and avoid Stack Overflow.",
  "Tail Recursion: recursive call is the absolute last statement — compilers perform TCO to run in O(1) stack space.",
  "Head Recursion: recursive call is executed first — all computation and output occurs during stack unwinding.",
  "Tree Recursion: function invokes itself multiple times per call — naive Fibonacci incurs an exponential O(2ⁿ) tree.",
  "Tower of Hanoi requires exactly 2ⁿ − 1 moves, runs in O(2ⁿ) time, and consumes O(n) recursion stack depth.",
  "Tower of Hanoi Rule: ONLY the TOP disk of any peg can ever be moved at any single instant.",
  "Top-Down Memoization caches intermediate subproblem solutions, converting O(2ⁿ) Fibonacci trees into linear O(n).",
  "Linear recursion T(n) = T(n−1) + O(1) yields O(n) runtime and O(n) auxiliary call stack allocation.",
  "Generating all subsets of an n-element collection yields 2ⁿ combinations via include/exclude decisions.",
  "Stack Equivalence: any recursive routine can be converted to an iterative loop using an explicit Stack structure.",
];

/* ──────────────────────────────────────────────────────────
   MAIN RECURSION PAGE COMPONENT (EXACT MATCHED STRUCTURE)
────────────────────────────────────────────────────────── */

export default function Recursion() {
  const navigate = useNavigate();

  return (
    <div className="recursion-page min-h-screen bg-[#FAFAF9] text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── TOPIC HEADER ── */}
        <header className="mb-10 sm:mb-14 border-b border-slate-200/90 pb-8 sm:pb-12">
          <SectionMarker>TOPIC 08 / CORE CS PARADIGMS</SectionMarker>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-4 sm:mb-6">
            Recursion
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed max-w-4xl mb-6">
            A foundational computational paradigm where a function solves complex problems by delegating smaller subproblems to copies of itself. Every recursive solution is governed by two fundamental laws: a strictly reached <span className="text-emerald-700 font-bold">Base Case</span> that halts execution, and a <span className="text-blue-700 font-bold">Recursive Case</span> that reduces input size toward it.
          </p>

          {/* Real World Mental Models */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mt-4">
            {[
              {
                emoji: "🪆",
                title: "Matryoshka Dolls",
                desc: "Each opened doll reveals a smaller clone until the solid core base case.",
              },
              {
                emoji: "🪞",
                title: "Facing Mirrors",
                desc: "Infinite reflections until natural boundary limits absorb the light beam.",
              },
              {
                emoji: "📁",
                title: "File Systems",
                desc: "Directories containing subdirectories; recursion naturally traverses trees.",
              },
              {
                emoji: "🔢",
                title: "Math Induction",
                desc: "Verify for P(0) base case, then prove P(k) → P(k+1) recursive step.",
              },
            ].map(({ emoji, title, desc }) => (
              <div
                key={title}
                className="p-3 bg-white border border-slate-200/90 rounded-xl space-y-1 shadow-2xs"
              >
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-900">
                  <span>{emoji}</span>
                  <span>{title}</span>
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </header>

        {/* ── 1. INTRODUCTION / DEFINITION ── */}
        <Section id="definition">
          <SectionTitle marker="FOUNDATIONS">Definition &amp; Core Mechanics</SectionTitle>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            Recursion is a problem-solving technique where a function solves a task by reducing it to a smaller instance of the same problem. The function calls itself repeatedly until it satisfies a terminating condition known as the <strong>base case</strong>.
          </p>

          {/* Small Inline Notation */}
          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            <span className="text-blue-700 font-bold">solve(n)</span> → solve(n - 1) → solve(n - 2) → ... → <span className="text-emerald-700 font-bold">BASE CASE</span> → return 1 → return 2 → <span className="text-purple-700 font-bold">return RESULT</span>
          </div>

          {/* Large Deep Dive Data-Structure Visual Diagram */}
          <RecursionDescentAndReturnDiagram />

          <EditorialCode
            title="Canonical Structure of a Recursive Function"
            language="C"
            code={`void recursiveFunction(int n) {
    // 1. BASE CASE — must exist to stop recursion
    if (n <= 0) {
        printf("Base case reached\\n");
        return;
    }

    // 2. WORK ON THE WAY DOWN (Descent)
    printf("Calling with n = %d\\n", n);

    // 3. RECURSIVE CALL — smaller subproblem
    recursiveFunction(n - 1);

    // 4. WORK ON THE WAY UP (Unwinding)
    printf("Unwinding after returning n = %d\\n", n);
}`}
          />

          <NoteBox>
            <strong className="font-mono text-amber-900 block mb-1">Stack Overflow Hazard:</strong>
            Each recursive call allocates a new activation frame on the thread call stack. If the base case is omitted, incorrect, or unreachable, recursion expands infinitely until the memory limit is exhausted, causing a fatal <strong>Stack Overflow</strong> error.
          </NoteBox>
        </Section>

        {/* ── 2. DEEP DIVE SECTIONS (TYPES OF RECURSION) ── */}

        {/* Deep Dive 01: Direct Recursion */}
        <Section id="direct">
          <SectionTitle marker="DEEP DIVE 01">1. Direct Recursion</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            A function explicitly invokes itself within its own body. This is the canonical form of recursion, generating a linear chain of function activation records.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            <span className="text-blue-700 font-bold">factorial(4)</span> → 4 × factorial(3) → 3 × factorial(2) → 2 × factorial(1) → <span className="text-emerald-700 font-bold">returns 1</span>
          </div>

          <EditorialCode
            title="Linear Direct Recursion: Factorial"
            language="C"
            code={`int factorial(int n) {
    if (n <= 1) return 1;          // Base case
    return n * factorial(n - 1);    // Direct recursive call to itself
}`}
          />
        </Section>

        {/* Deep Dive 02: Indirect Recursion */}
        <Section id="indirect">
          <SectionTitle marker="DEEP DIVE 02">2. Indirect (Mutual) Recursion</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            Function A calls Function B, and Function B calls back Function A. Neither calls itself directly, but together they form an alternating cyclic loop until a base case halts execution.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            <span className="text-blue-700 font-bold">isEven(4)</span> ⇄ isOdd(3) ⇄ isEven(2) ⇄ isOdd(1) ⇄ <span className="text-emerald-700 font-bold">isEven(0) = true</span>
          </div>

          <EditorialCode
            title="Mutual Indirect Recursion: Parity Verification"
            language="C"
            code={`bool isOdd(int n); // Forward declaration

bool isEven(int n) {
    if (n == 0) return true;   // Base case
    return isOdd(n - 1);       // Calls isOdd — indirect!
}

bool isOdd(int n) {
    if (n == 0) return false;  // Base case
    return isEven(n - 1);      // Calls back isEven — indirect!
}`}
          />
        </Section>

        {/* Deep Dive 03: Tail Recursion */}
        <Section id="tail">
          <SectionTitle marker="DEEP DIVE 03">3. Tail Recursion &amp; Optimization (TCO)</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            The recursive call is the <strong>very last operation</strong> executed. An accumulator carries the running state, leaving zero pending arithmetic upon return. Modern compilers can reuse a single stack frame, eliminating stack overflow and running in O(1) space.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            factTail(4, 1) → factTail(3, 4) → factTail(2, 12) → factTail(1, 24) → <span className="text-emerald-700 font-bold">returns 24 (O(1) stack frames via TCO)</span>
          </div>

          <EditorialCode
            title="Tail Recursive Factorial with Running Accumulator"
            language="C"
            code={`// Normal recursion: O(n) stack space (multiplication pending after return)
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1); // pending n * operation!
}

// Tail recursion: O(1) stack space with TCO (no operations pending)
int factTail(int n, int accumulator) {
    if (n <= 1) return accumulator;
    return factTail(n - 1, n * accumulator); // Last statement is the call!
}`}
          />

          <TipBox>
            <strong className="font-mono text-blue-900 block mb-1">Tail Call Optimization (TCO):</strong>
            Because no operations remain to be executed after <code>factTail</code> returns, the compiler converts the call into an in-place jump instruction, recycling the caller’s frame and matching the performance of a <code>while</code> loop.
          </TipBox>
        </Section>

        {/* Deep Dive 04: Head Recursion */}
        <Section id="head">
          <SectionTitle marker="DEEP DIVE 04">4. Head Recursion</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            The recursive call is placed at the <strong>head</strong> of the function before any local operations. All meaningful computation (such as printing or accumulation) is deferred until the child call returns during stack unwinding.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            Call order: 5 → 4 → 3 → 2 → 1 → 0 (base) &nbsp;|&nbsp; Output order on unwinding: <span className="text-blue-700 font-bold">1 &nbsp; 2 &nbsp; 3 &nbsp; 4 &nbsp; 5</span>
          </div>

          <EditorialCode
            title="Head Recursion: Forward Number Printing"
            language="C"
            code={`void printForward(int n) {
    if (n <= 0) return;         // Base case
    printForward(n - 1);        // 1. Recursive call FIRST (dives to depth)
    printf("%d ", n);           // 2. Printing executes on the way BACK UP!
}`}
          />
        </Section>

        {/* Deep Dive 05: Tree Recursion */}
        <Section id="tree">
          <SectionTitle marker="DEEP DIVE 05">5. Tree (Branching) Recursion</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            The function executes <strong>two or more</strong> recursive calls per frame. This generates an exponential branching call tree where duplicate subproblems overlap repeatedly.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            fib(n) = fib(n - 1) + fib(n - 2) &nbsp;|&nbsp; Branching factor = 2 &nbsp;|&nbsp; Time Complexity = <span className="text-rose-700 font-bold">O(2ⁿ)</span>
          </div>

          {/* Interactive SVG Tree Visualizer */}
          <FibVisualizer />

          <EditorialCode
            title="Tree Recursion: Naive Fibonacci"
            language="C"
            code={`int fibonacci(int n) {
    if (n <= 1) return n;                    // Base cases: fib(0)=0, fib(1)=1
    return fibonacci(n - 1) + fibonacci(n - 2); // 2 recursive calls per frame!
}`}
          />
        </Section>

        {/* Deep Dive 06: Nested Recursion */}
        <Section id="nested">
          <SectionTitle marker="DEEP DIVE 06">6. Nested Recursion</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            A recursive call is passed as an argument to another recursive call: <code>f(f(n + 11))</code>. Famous in theoretical computer science for testing stack mechanics.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            mcCarthy91(n) = n - 10 if n &gt; 100, else <span className="text-blue-700 font-bold">mcCarthy91(mcCarthy91(n + 11))</span> &nbsp;|&nbsp; returns 91 for all n ≤ 100
          </div>

          <EditorialCode
            title="Nested Recursion: McCarthy 91 Function"
            language="C"
            code={`int mcCarthy91(int n) {
    if (n > 100) return n - 10;
    return mcCarthy91(mcCarthy91(n + 11)); // Nested: outer call waits on inner
}`}
          />
        </Section>

        {/* Deep Dive 07: Tower of Hanoi */}
        <Section id="hanoi">
          <SectionTitle marker="DEEP DIVE 07">7. Tower of Hanoi (Divide &amp; Conquer)</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            The classic recursive puzzle: transfer n disks from Source Peg A to Destination Peg C using Auxiliary Peg B, governed by the mechanical invariant that a larger disk may never sit atop a smaller disk.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            Move n-1 disks A→B &nbsp;|&nbsp; Move disk n A→C &nbsp;|&nbsp; Move n-1 disks B→C &nbsp;|&nbsp; Minimum moves = <span className="text-blue-700 font-bold">2ⁿ − 1</span>
          </div>

          <TowerOfHanoiVisualizer />

          <div className="space-y-4 mt-6">
            <EditorialCode
              title="Tower of Hanoi Implementation in C"
              language="C"
              code={`#include <stdio.h>

void towerOfHanoi(int n, char from_peg, char to_peg, char aux_peg) {
    if (n == 1) {
        printf("Move disk 1 from %c to %c\\n", from_peg, to_peg);
        return;
    }
    // 1. Move top n-1 disks from Source to Aux
    towerOfHanoi(n - 1, from_peg, aux_peg, to_peg);

    // 2. Move largest disk n from Source to Dest
    printf("Move disk %d from %c to %c\\n", n, from_peg, to_peg);

    // 3. Move n-1 disks from Aux to Dest
    towerOfHanoi(n - 1, aux_peg, to_peg, from_peg);
}`}
            />

            <EditorialCode
              title="Tower of Hanoi Object-Oriented Implementation in C++"
              language="C++"
              code={`#include <iostream>
#include <cmath>
using namespace std;

class TowerOfHanoi {
    int moveCount = 0;
public:
    void solve(int n, const string& src,
               const string& aux,
               const string& dest,
               int depth = 0) {
        string indent(depth * 2, ' ');
        if (n == 1) {
            cout << indent << "Move " << ++moveCount
                 << ": Disk 1  [" << src << "] --> [" << dest << "]\\n";
            return;
        }
        // Subproblem 1: Move n-1 disks from src to aux
        solve(n - 1, src, dest, aux, depth + 1);

        // Core move: Move disk n from src to dest
        cout << indent << "Move " << ++moveCount
             << ": Disk " << n << "  [" << src << "] --> [" << dest << "]\\n";

        // Subproblem 2: Move n-1 disks from aux to dest
        solve(n - 1, aux, src, dest, depth + 1);
    }
    int getMoveCount() const { return moveCount; }
};

int main() {
    int n = 3;
    TowerOfHanoi solver;
    cout << "Tower of Hanoi — " << n << " disks\\n";
    cout << "Minimum moves: " << (int(pow(2, n)) - 1) << "\\n\\n";
    solver.solve(n, "A", "B", "C");
    cout << "\\nTotal moves: " << solver.getMoveCount() << "\\n";
    return 0;
}`}
            />
          </div>
        </Section>

        {/* ── 3. CODE / CANONICAL EXAMPLES ── */}
        <Section id="examples">
          <SectionTitle marker="CODE &amp; TEMPLATES">Canonical Recursion Examples</SectionTitle>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-6">
            Fundamental recursive patterns and algorithms commonly encountered in competitive programming and systems design.
          </p>

          <div className="space-y-6">
            <EditorialCode
              title="Binary Exponentiation: Fast Power O(log n)"
              language="C"
              code={`long long fastPow(long long base, int exp) {
    if (exp == 0) return 1;                  // Base case: x^0 = 1
    long long half = fastPow(base, exp / 2); // Compute subproblem once

    if (exp % 2 == 0) {
        return half * half;                  // Even: (x^(n/2))^2
    } else {
        return base * half * half;           // Odd: x * (x^(n/2))^2
    }
}`}
            />

            <EditorialCode
              title="Recursive Sum of Digits"
              language="C"
              code={`int sumDigits(int n) {
    if (n == 0) return 0;                    // Base case
    return (n % 10) + sumDigits(n / 10);     // Last digit + recursive tail
}`}
            />

            <EditorialCode
              title="Recursive Binary Search in C"
              language="C"
              code={`int binarySearch(int arr[], int low, int high, int target) {
    if (low > high) return -1; // Base case: search space exhausted

    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid; // Found!

    if (arr[mid] > target)
        return binarySearch(arr, low, mid - 1, target);  // Search left half
    return binarySearch(arr, mid + 1, high, target);     // Search right half
}`}
            />

            <EditorialCode
              title="Generate All Subsets (Include / Exclude Backtracking)"
              language="C"
              code={`void generateSubsets(int arr[], int n, int subset[], int subLen, int idx) {
    if (idx == n) {
        // Base case: processed all elements, print current subset
        printf("{ ");
        for (int i = 0; i < subLen; i++) printf("%d ", subset[i]);
        printf("}\\n");
        return;
    }

    // CHOICE 1: INCLUDE arr[idx]
    subset[subLen] = arr[idx];
    generateSubsets(arr, n, subset, subLen + 1, idx + 1);

    // CHOICE 2: EXCLUDE arr[idx] (Backtrack)
    generateSubsets(arr, n, subset, subLen, idx + 1);
}`}
            />
          </div>
        </Section>

        {/* ── 4. INTERACTIVE VISUALIZER ── */}
        <Section id="visualizer">
          <SectionTitle marker="INTERACTIVE VISUALIZER">
            Interactive Call Stack Engine
          </SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            Step through function calls, watch the call stack grow as deeper calls are invoked, hit the base case, and witness the stack unwind as return values propagate upward.
          </p>

          <RecursionVisualizer />
        </Section>

        {/* ── 5. ALGORITHM / HOW IT WORKS ── */}
        <Section id="algorithm">
          <EditorialAlgorithmSteps
            title="The Lifecycle of a Recursive Function"
            marker="HOW IT WORKS"
            steps={[
              {
                num: "01",
                title: "Call the Function",
                desc: "The caller invokes the function with argument n. An activation record (stack frame) containing parameters, local variables, and return address is pushed onto the thread call stack.",
              },
              {
                num: "02",
                title: "Check the Base Case",
                desc: "The function tests whether the terminating criteria is met. If true, it returns immediately without further recursive calls.",
              },
              {
                num: "03",
                title: "Make the Recursive Call",
                desc: "If the base condition is false, the function calls itself on a strictly smaller argument (e.g. n - 1, n / 2). The current frame pauses, awaiting the child frame's result.",
              },
              {
                num: "04",
                title: "Reach the Base Case",
                desc: "Successive calls push new frames deeper into memory until the base case condition is finally satisfied. This marks the peak stack depth.",
              },
              {
                num: "05",
                title: "Unwind the Call Stack",
                desc: "The base case returns its concrete value. Each paused caller awakens, completes any deferred arithmetic, and delivers its result upward, popping frames one by one.",
              },
            ]}
            complexity={[
              {
                label: "Time Complexity",
                value: "O(n)",
                note: "n invocations for linear recursion (e.g. factorial)",
              },
              {
                label: "Auxiliary Space",
                value: "O(n)",
                note: "Call stack depth proportional to recursion depth",
              },
              {
                label: "Stack Frame Size",
                value: "~48 - 128 Bytes",
                note: "Per activation record (registers + params + ret addr)",
              },
            ]}
          />
        </Section>

        {/* ── 6. COMPLEXITY & RECURRENCE RELATIONS ── */}
        <Section id="complexity">
          <SectionTitle marker="COMPLEXITY ANALYSIS">
            Recurrence Relations &amp; Master Theorem
          </SectionTitle>

          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-6">
            The runtime of recursive algorithms is represented by mathematical recurrence relations. Master Theorem provides asymptotic bounds for divide-and-conquer recurrences of the form:
            <code className="mx-2 px-2 py-0.5 rounded bg-slate-100 font-mono text-xs font-bold text-blue-900">
              T(n) = a·T(n/b) + f(n)
            </code>
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            {[
              {
                rec: "T(n) = T(n - 1) + O(1)",
                sol: "O(n)",
                example: "Linear recursion (Factorial, Count)",
              },
              {
                rec: "T(n) = 2T(n/2) + O(n)",
                sol: "O(n log n)",
                example: "Merge Sort, Divide & Conquer",
              },
              {
                rec: "T(n) = T(n/2) + O(1)",
                sol: "O(log n)",
                example: "Binary Search, Fast Power",
              },
              {
                rec: "T(n) = 2T(n - 1) + O(1)",
                sol: "O(2ⁿ)",
                example: "Tower of Hanoi, Naive Fibonacci",
              },
            ].map(({ rec, sol, example }) => (
              <div
                key={rec}
                className="p-4 bg-white border border-slate-200 rounded-xl space-y-1 shadow-2xs"
              >
                <span className="text-[10px] font-mono uppercase text-slate-400 block">
                  {example}
                </span>
                <span className="text-sm font-mono font-bold text-slate-900 block">{rec}</span>
                <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs font-mono">
                  <span className="text-slate-500">Solved Bound:</span>
                  <span className="font-bold text-blue-700">{sol}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Recursion vs Iteration Comparative Table */}
          <div className="w-full max-w-full min-w-0 overflow-x-auto my-6 border border-slate-200 rounded-xl bg-white">
            <table className="w-full text-xs sm:text-sm border-collapse font-sans text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-mono text-slate-700">
                  <th className="p-3 sm:p-4 font-bold">Dimension</th>
                  <th className="p-3 sm:p-4 font-bold text-blue-700">Recursion</th>
                  <th className="p-3 sm:p-4 font-bold text-slate-900">Iteration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  [
                    "Execution Speed",
                    "Slightly slower due to stack push/pop overhead",
                    "Faster; executes simple CPU jumps/loops",
                  ],
                  [
                    "Auxiliary Memory",
                    "O(depth) call stack memory",
                    "O(1) in typical loops",
                  ],
                  [
                    "Stack Overflow Risk",
                    "Yes; deep recursion exhausts stack",
                    "No; limited only by physical heap/RAM",
                  ],
                  [
                    "Code Expressiveness",
                    "Natural and elegant for trees, graphs, and D&C",
                    "Can be complex and verbose for tree traversals",
                  ],
                  [
                    "Termination Logic",
                    "Explicit Base Case",
                    "Loop continuation test (e.g. i < n)",
                  ],
                ].map(([dim, rec, it], idx) => (
                  <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                    <td className="p-3 sm:p-4 font-mono font-semibold text-slate-800">
                      {dim}
                    </td>
                    <td className="p-3 sm:p-4 text-slate-700">{rec}</td>
                    <td className="p-3 sm:p-4 text-slate-600">{it}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 7. COMMON MISTAKES ── */}
        <Section id="mistakes">
          <SectionTitle marker="DEFENSIVE PROGRAMMING">
            Common Mistakes in Recursion
          </SectionTitle>

          <div className="space-y-6">
            {[
              {
                title: "1. Missing Base Case (Infinite Recursion)",
                desc: "Omitting the base case causes execution to descend forever until memory limit is exhausted.",
                wrong: `int factorial(int n) {\n    return n * factorial(n - 1); // Runs forever → Stack Overflow!\n}`,
                right: `int factorial(int n) {\n    if (n <= 1) return 1;        // ✓ Base case halts execution\n    return n * factorial(n - 1);\n}`,
              },
              {
                title: "2. Failure to Shrink the Problem Size",
                desc: "Calling the function with the same argument n leads to an endless loop with identical stack frames.",
                wrong: `void countdown(int n) {\n    if (n <= 0) return;\n    countdown(n); // BUG: n never decreases!\n}`,
                right: `void countdown(int n) {\n    if (n <= 0) return;\n    countdown(n - 1); // ✓ Input strictly decrements toward 0\n}`,
              },
            ].map(({ title, desc, wrong, right }) => (
              <div
                key={title}
                className="p-4 sm:p-5 bg-white border border-slate-200 rounded-2xl shadow-xs"
              >
                <h4 className="font-mono font-bold text-sm sm:text-base text-slate-900 mb-1">
                  {title}
                </h4>
                <p className="text-xs text-slate-600 mb-4">{desc}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 bg-rose-50/50 border border-rose-200 rounded-xl">
                    <span className="text-[10px] font-mono font-bold uppercase text-rose-800 block mb-1">
                      ❌ Incorrect Code
                    </span>
                    <pre className="font-mono text-xs text-rose-950 overflow-x-auto leading-5">
                      {wrong}
                    </pre>
                  </div>
                  <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-xl">
                    <span className="text-[10px] font-mono font-bold uppercase text-emerald-800 block mb-1">
                      ✓ Corrected Code
                    </span>
                    <pre className="font-mono text-xs text-emerald-950 overflow-x-auto leading-5">
                      {right}
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 8. MCQ QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="EXAM PREPARATION">
            Recursion MCQ Simulator (30 Questions)
          </SectionTitle>
          <p className="text-xs sm:text-sm text-slate-600 mb-4">
            Curated from previous AKTU examinations and GATE CS entrance questions covering recursion fundamentals, call stack limits, Tower of Hanoi recurrence, and time-space complexities.
          </p>
          <Quiz />
        </Section>

        {/* ── 9. INTERVIEW QUESTIONS (EXACT 2-COLUMN DESKTOP GRID) ── */}
        <Section id="interview">
          <SectionTitle marker="TECHNICAL INTERVIEWS">Frequently Asked Interview Questions</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-2xl">
            Frequently asked in technical interviews at top engineering teams.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {RECURSION_INTERVIEW_QUESTIONS.map(({ num, question, slug }) => {
              const content = (
                <div className="flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-blue-700 select-none pt-0.5 w-6 shrink-0">
                    {String(num).padStart(2, "0")}.
                  </span>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                      {question}
                    </p>
                    {slug && (
                      <span className="text-[11px] font-mono text-slate-500 mt-1 inline-block">
                        LeetCode Practice ↗
                      </span>
                    )}
                  </div>
                </div>
              );

              return slug ? (
                <a
                  key={num}
                  href={`https://leetcode.com/problems/${slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-150 block shadow-2xs"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={num}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </Section>

        {/* ── 10. RECOMMENDED LEETCODE TARGETS (EXACT 2-COLUMN DESKTOP GRID) ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Problems</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {RECURSION_LEETCODE_PROBLEMS.map(({ num, title, diff, tag, slug }) => (
              <a
                key={num}
                href={`https://leetcode.com/problems/${slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-3 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-3 flex-wrap sm:flex-nowrap hover:border-blue-400 hover:bg-blue-50/20 hover:shadow-xs transition-all duration-150 cursor-pointer shadow-2xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-slate-600 font-mono text-xs w-9 shrink-0 font-semibold">
                    #{num}
                  </span>
                  <span className="text-slate-900 text-xs sm:text-sm font-semibold truncate group-hover:text-blue-700 transition-colors">
                    {title}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0 flex-wrap sm:flex-nowrap">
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

        {/* ── 11. QUICK REVISION CHEATSHEET (EXACT BLUE BANNER) ── */}
        <section className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs">
          <SectionMarker>FINAL CHEATSHEET</SectionMarker>
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-6 flex items-center gap-2 font-mono">
            <span>⚡</span> Quick Revision Notes
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {RECURSION_REVISION_DATA.map((note, i) => (
              <div key={i} className="flex items-start gap-2.5 text-slate-900 text-xs sm:text-sm font-medium">
                <span className="text-blue-700 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 12. FOOTER NAVIGATION ── */}
        <footer className="w-full pt-10 pb-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/linked-list"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: LINKED LIST</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/backtracking"
              onClick={() => navigate("/backtracking")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: BACKTRACKING →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
