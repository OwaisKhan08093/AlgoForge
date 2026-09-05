import { useState, useEffect, useRef, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ── LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE ── */

const KW_LIST =
  "int|void|char|bool|string|vector|stack|deque|size_t|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|struct|class|public|private";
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
    <div className={`w-full max-w-full min-w-0 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:p-7 shadow-2xs ${className}`}>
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
    <span
      className={`text-[10px] sm:text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border ${
        colors[color] || colors.cyan
      }`}
    >
      {children}
    </span>
  );
}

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
   1. LIVE INTERACTIVE VERTICAL STACK VISUALIZER
   (With real animated Push, Pop, Peek, Array sync & Step History)
───────────────────────────────────────── */

function StackVisualizer() {
  const MAX_SIZE = 6;
  const [stack, setStack] = useState(["10", "20", "30"]);
  const [inputVal, setInputVal] = useState("40");
  const [message, setMessage] = useState("Stack initialized with 3 elements. LIFO: Last In, First Out.");
  const [statusType, setStatusType] = useState("info"); // info, success, error, warning
  const [animatingOp, setAnimatingOp] = useState(null); // 'push' | 'pop' | 'peek' | null
  const [animatingVal, setAnimatingVal] = useState(null);
  const [peekIdx, setPeekIdx] = useState(null);
  const [stepHistory, setStepHistory] = useState([
    { op: "INIT", val: "30", topIdx: 2, desc: "Initial stack state: [10, 20, 30]" }
  ]);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const playTimerRef = useRef(null);

  // Clear peek highlight
  useEffect(() => {
    if (peekIdx !== null) {
      const t = setTimeout(() => setPeekIdx(null), 1500);
      return () => clearTimeout(t);
    }
  }, [peekIdx]);

  // Handle Push
  const handlePush = (customVal) => {
    const val = (customVal !== undefined ? customVal : inputVal).trim();
    if (!val) {
      setMessage("Please enter an element value to push.");
      setStatusType("warning");
      return;
    }
    if (stack.length >= MAX_SIZE) {
      setMessage(`OVERFLOW: Stack capacity reached (${MAX_SIZE}/${MAX_SIZE}). Cannot push "${val}".`);
      setStatusType("error");
      return;
    }

    setAnimatingOp("push");
    setAnimatingVal(val);
    setMessage(`1. Value "${val}" approaches stack top.`);
    setStatusType("info");

    setTimeout(() => {
      setStack((prev) => {
        const next = [...prev, val];
        const newStep = {
          op: "PUSH",
          val,
          topIdx: next.length - 1,
          desc: `PUSH(${val}) → ${val} placed at index ${next.length - 1}. TOP pointer updated.`
        };
        setStepHistory((hist) => [...hist, newStep]);
        setCurrentStepIdx((prevIdx) => prevIdx + 1);
        return next;
      });
      setAnimatingOp(null);
      setAnimatingVal(null);
      setMessage(`PUSH → "${val}" placed on TOP. (TOP = ${stack.length})`);
      setStatusType("success");
      // Pick next default input value
      setInputVal(String((parseInt(val, 10) || 40) + 10));
    }, 450);
  };

  // Handle Pop
  const handlePop = () => {
    if (stack.length === 0) {
      setMessage("UNDERFLOW: Cannot pop from an empty stack (TOP = -1).");
      setStatusType("error");
      return;
    }

    const topVal = stack[stack.length - 1];
    setAnimatingOp("pop");
    setAnimatingVal(topVal);
    setMessage(`1. TOP element "${topVal}" is being removed.`);
    setStatusType("info");

    setTimeout(() => {
      setStack((prev) => {
        const next = prev.slice(0, -1);
        const newStep = {
          op: "POP",
          val: topVal,
          topIdx: next.length - 1,
          desc: `POP() → Removed "${topVal}". TOP pointer moved down to ${next.length > 0 ? next.length - 1 : "NULL (-1)"}.`
        };
        setStepHistory((hist) => [...hist, newStep]);
        setCurrentStepIdx((prevIdx) => prevIdx + 1);
        return next;
      });
      setAnimatingOp(null);
      setAnimatingVal(null);
      setMessage(`POP → "${topVal}" removed from stack.`);
      setStatusType("success");
    }, 400);
  };

  // Handle Peek
  const handlePeek = () => {
    if (stack.length === 0) {
      setMessage("STACK EMPTY: Nothing to peek at (TOP = -1).");
      setStatusType("error");
      return;
    }
    const topIdx = stack.length - 1;
    const topVal = stack[topIdx];
    setPeekIdx(topIdx);
    setMessage(`PEEK → Current TOP element is "${topVal}" at index ${topIdx} (element remains in stack).`);
    setStatusType("info");

    const newStep = {
      op: "PEEK",
      val: topVal,
      topIdx,
      desc: `PEEK() → Inspected top element "${topVal}" without modification.`
    };
    setStepHistory((hist) => [...hist, newStep]);
    setCurrentStepIdx((prevIdx) => prevIdx + 1);
  };

  // Reset Stack
  const handleReset = () => {
    setStack(["10", "20", "30"]);
    setInputVal("40");
    setAnimatingOp(null);
    setAnimatingVal(null);
    setPeekIdx(null);
    setMessage("Stack reset to default state [10, 20, 30].");
    setStatusType("info");
    const initial = [{ op: "INIT", val: "30", topIdx: 2, desc: "Reset stack state to [10, 20, 30]" }];
    setStepHistory(initial);
    setCurrentStepIdx(0);
    setIsPlaying(false);
    if (playTimerRef.current) clearInterval(playTimerRef.current);
  };

  // Preset Auto-play Demo Sequence
  const demoOps = [
    { type: "push", val: "40" },
    { type: "push", val: "50" },
    { type: "peek" },
    { type: "pop" },
    { type: "push", val: "60" },
    { type: "pop" },
    { type: "pop" },
  ];
  const [demoIdx, setDemoIdx] = useState(0);

  const stepNextDemo = () => {
    if (demoIdx >= demoOps.length) {
      setIsPlaying(false);
      return;
    }
    const action = demoOps[demoIdx];
    if (action.type === "push") handlePush(action.val);
    else if (action.type === "pop") handlePop();
    else if (action.type === "peek") handlePeek();
    setDemoIdx((d) => d + 1);
  };

  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = setInterval(() => {
        setDemoIdx((d) => {
          if (d >= demoOps.length) {
            setIsPlaying(false);
            clearInterval(playTimerRef.current);
            return 0;
          }
          const action = demoOps[d];
          if (action.type === "push") handlePush(action.val);
          else if (action.type === "pop") handlePop();
          else if (action.type === "peek") handlePeek();
          return d + 1;
        });
      }, 1200);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying]);

  const topIndex = stack.length - 1;
  const currentStep = stepHistory[currentStepIdx] || stepHistory[stepHistory.length - 1];

  return (
    <EditorialCard className="mb-6 overflow-hidden">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 block mb-0.5">
            INTERACTIVE ALGORITHM LAB
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono flex items-center gap-2">
            <span>Stack — Live Visualizer</span>
            <span className="text-xs font-mono font-normal text-slate-500">
              (LIFO Principle)
            </span>
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500 font-medium">
            Capacity:
          </span>
          <span
            className={`font-mono text-xs font-bold px-2 py-0.5 rounded border ${
              stack.length >= MAX_SIZE
                ? "bg-red-50 text-red-700 border-red-300"
                : stack.length === 0
                ? "bg-amber-50 text-amber-800 border-amber-300"
                : "bg-blue-50 text-blue-700 border-blue-200"
            }`}
          >
            {stack.length} / {MAX_SIZE}
          </span>
        </div>
      </div>

      {/* Main Visualizer Body — Vertical Stack & Array Sync */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-2">
        {/* Left / Center: Vertical Stack Container */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center p-4 sm:p-6 bg-slate-50/70 rounded-xl border border-slate-200">
          <div className="text-[11px] font-mono uppercase text-slate-500 tracking-wider font-bold mb-3 flex items-center gap-2">
            <span>Vertical Stack Representation</span>
          </div>

          {/* TOP Pointer Arrow indicator */}
          <div className="h-8 flex items-center justify-center font-mono text-xs font-bold text-blue-700 transition-all">
            {animatingOp === "push" ? (
              <span className="animate-bounce text-blue-700 font-bold bg-blue-100 px-2 py-0.5 rounded border border-blue-300">
                ↓ PUSHING [{animatingVal}]
              </span>
            ) : animatingOp === "pop" ? (
              <span className="animate-pulse text-red-700 font-bold bg-red-100 px-2 py-0.5 rounded border border-red-300">
                ↑ POPPING [{animatingVal}]
              </span>
            ) : stack.length > 0 ? (
              <span className="flex items-center gap-1.5 text-blue-700">
                <span>TOP</span>
                <span className="text-base leading-none">↓</span>
                <span className="text-[10px] text-slate-500">(index {topIndex})</span>
              </span>
            ) : (
              <span className="text-slate-400 italic font-mono text-xs">
                TOP = NULL (-1)
              </span>
            )}
          </div>

          {/* U-Shaped Vertical Tube Container */}
          <div className="relative w-36 sm:w-44 min-h-[220px] sm:min-h-[250px] border-l-4 border-r-4 border-b-4 border-slate-800 rounded-b-2xl bg-white shadow-inner flex flex-col-reverse justify-start p-2 gap-1.5">
            {stack.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-3">
                <span className="text-xs font-mono font-bold text-slate-400 mb-1">
                  EMPTY STACK
                </span>
                <span className="text-[10px] text-slate-400">
                  top = -1 (Underflow on pop)
                </span>
              </div>
            ) : (
              stack.map((val, idx) => {
                const isTop = idx === topIndex;
                const isPeeked = peekIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`relative w-full h-9 sm:h-10 rounded-lg flex items-center justify-between px-3 font-mono font-bold text-xs sm:text-sm border transition-all duration-200 ${
                      isPeeked
                        ? "bg-amber-100 border-amber-500 text-amber-950 ring-2 ring-amber-400 scale-[1.02]"
                        : isTop
                        ? "bg-blue-50 border-blue-600 text-blue-900 ring-1 ring-blue-400"
                        : "bg-white border-slate-300 text-slate-800"
                    }`}
                  >
                    <span className="text-[10px] text-slate-400 select-none">
                      [{idx}]
                    </span>
                    <span className="text-sm font-extrabold">{val}</span>
                    <span className="text-[10px] font-bold">
                      {isPeeked ? (
                        <span className="text-amber-700">PEEK</span>
                      ) : isTop ? (
                        <span className="text-blue-700">TOP</span>
                      ) : (
                        <span className="text-slate-300">•</span>
                      )}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          {/* BOTTOM Base Indicator */}
          <div className="mt-2 text-center">
            <span className="text-[11px] font-mono text-slate-600 font-bold uppercase tracking-wider">
              ▲ BOTTOM (Index 0)
            </span>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">
              Closed base — elements only enter/exit from top
            </p>
          </div>
        </div>

        {/* Right: Controls & Stack ↕ Array Mapping */}
        <div className="lg:col-span-6 space-y-4">
          {/* Operations Input Row */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider block">
              Stack Operations:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handlePush()}
                placeholder="Value"
                maxLength={6}
                className="w-28 sm:w-32 px-3 py-2 text-xs sm:text-sm font-mono font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
              />
              <button
                type="button"
                onClick={() => handlePush()}
                disabled={animatingOp !== null || stack.length >= MAX_SIZE}
                className="flex-1 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-40 disabled:hover:bg-blue-700 text-white font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>+ Push({inputVal || "x"})</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={handlePop}
                disabled={animatingOp !== null || stack.length === 0}
                className="px-3 py-2 rounded-lg bg-white hover:bg-red-50 hover:text-red-700 hover:border-red-300 border border-slate-200 disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-slate-700 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
              >
                - Pop()
              </button>
              <button
                type="button"
                onClick={handlePeek}
                disabled={animatingOp !== null || stack.length === 0}
                className="px-3 py-2 rounded-lg bg-white hover:bg-amber-50 hover:text-amber-800 hover:border-amber-300 border border-slate-200 disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-slate-700 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
              >
                ⊙ Peek()
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
              >
                ↻ Reset
              </button>
            </div>
          </div>

          {/* Synchronized Stack ↕ Array Representation */}
          <div className="p-3.5 bg-slate-50/70 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono font-bold uppercase text-slate-700 tracking-wider">
                Synchronized Array View (arr[MAX])
              </span>
              <span className="text-[10px] font-mono text-blue-700 font-bold">
                top = {topIndex}
              </span>
            </div>
            <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pb-1">
              {Array.from({ length: MAX_SIZE }).map((_, idx) => {
                const hasItem = idx < stack.length;
                const isTop = idx === topIndex;
                return (
                  <div key={idx} className="flex-1 min-w-[38px] text-center">
                    <div
                      className={`h-9 flex items-center justify-center font-mono text-xs font-bold rounded border transition-colors ${
                        isTop
                          ? "bg-blue-600 text-white border-blue-700 shadow-xs"
                          : hasItem
                          ? "bg-white text-slate-800 border-slate-300"
                          : "bg-slate-100 text-slate-400 border-dashed border-slate-300"
                      }`}
                    >
                      {hasItem ? stack[idx] : "—"}
                    </div>
                    <div className="text-[10px] font-mono mt-1 text-slate-500">
                      {idx}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200 text-[10px] font-mono text-slate-500">
              <span>arr[0] = base</span>
              <span>arr[top] = current top</span>
              <span>arr[{MAX_SIZE - 1}] = limit</span>
            </div>
          </div>

          {/* Status Message Alert */}
          <div
            className={`p-3 rounded-lg border text-xs sm:text-sm font-mono leading-relaxed transition-all ${
              statusType === "error"
                ? "bg-red-50 border-red-300 text-red-900"
                : statusType === "success"
                ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                : statusType === "warning"
                ? "bg-amber-50 border-amber-300 text-amber-900"
                : "bg-blue-50/70 border-blue-200 text-blue-950"
            }`}
          >
            <span className="font-bold mr-1.5">
              {statusType === "error" ? "⚠" : statusType === "success" ? "✓" : "ℹ"}
            </span>
            <span>{message}</span>
          </div>

          {/* Step History & Automation Controls */}
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-mono font-semibold text-slate-600">
              Step {stepHistory.length} · {currentStep.op}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={stepNextDemo}
                disabled={isPlaying}
                className="px-2.5 py-1 text-xs font-mono font-bold bg-white border border-slate-200 rounded hover:bg-slate-50 text-slate-700 cursor-pointer shadow-2xs"
              >
                Next Demo Step →
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-3 py-1 text-xs font-mono font-bold rounded border shadow-2xs cursor-pointer ${
                  isPlaying
                    ? "bg-amber-600 text-white border-amber-700"
                    : "bg-slate-900 text-white border-slate-900 hover:bg-black"
                }`}
              >
                {isPlaying ? "⏸ Pause" : "▶ Auto Demo"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   2. LINKED LIST STACK VISUALIZER (Requirement 11)
───────────────────────────────────────── */

function LinkedListStackVisualizer() {
  const [nodes, setNodes] = useState(["30", "20", "10"]);
  const [inputVal, setInputVal] = useState("40");
  const [msg, setMsg] = useState("Linked List stack: TOP points directly to the head node.");
  const [animating, setAnimating] = useState(false);

  const handlePush = () => {
    const val = inputVal.trim();
    if (!val) return;
    setAnimating(true);
    setMsg(`1. Allocating newNode(${val}) with newNode->next = TOP.`);
    setTimeout(() => {
      setNodes((prev) => [val, ...prev]);
      setMsg(`2. TOP updated to point to new node "${val}".`);
      setAnimating(false);
      setInputVal(String((parseInt(val, 10) || 40) + 10));
    }, 400);
  };

  const handlePop = () => {
    if (nodes.length === 0) {
      setMsg("UNDERFLOW: Cannot pop from empty linked list stack (TOP == NULL).");
      return;
    }
    const popped = nodes[0];
    setAnimating(true);
    setMsg(`1. Extracting top node data "${popped}" and shifting TOP = TOP->next.`);
    setTimeout(() => {
      setNodes((prev) => prev.slice(1));
      setMsg(`2. Freed node "${popped}". New TOP = ${nodes[1] ? `"${nodes[1]}"` : "NULL"}.`);
      setAnimating(false);
    }, 350);
  };

  const handleReset = () => {
    setNodes(["30", "20", "10"]);
    setInputVal("40");
    setMsg("Linked List stack reset to default [30 -> 20 -> 10 -> NULL].");
  };

  return (
    <EditorialCard className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 block mb-0.5">
            NODE & POINTER VISUALIZER
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Linked-List-Based Stack (Head = TOP)
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-20 sm:w-24 px-2.5 py-1 text-xs font-mono font-semibold bg-white border border-slate-300 rounded"
            placeholder="Val"
          />
          <button
            type="button"
            onClick={handlePush}
            disabled={animating}
            className="px-3 py-1 bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white rounded font-mono text-xs font-bold cursor-pointer"
          >
            + Push
          </button>
          <button
            type="button"
            onClick={handlePop}
            disabled={animating || nodes.length === 0}
            className="px-3 py-1 bg-white hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-200 rounded font-mono text-xs font-bold cursor-pointer"
          >
            - Pop
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded font-mono text-xs font-bold cursor-pointer"
          >
            ↻
          </button>
        </div>
      </div>

      {/* Nodes Chain Visualization */}
      <div className="p-4 sm:p-6 bg-slate-50/70 rounded-xl border border-slate-200 overflow-x-auto">
        <div className="flex items-center gap-3 min-w-max">
          {/* TOP Pointer indicator */}
          <div className="flex flex-col items-center justify-center pr-2">
            <span className="text-xs font-mono font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded border border-blue-300">
              TOP
            </span>
            <span className="text-blue-700 text-base">↓</span>
          </div>

          {nodes.length === 0 ? (
            <div className="flex items-center gap-2 text-slate-400 font-mono text-xs font-bold">
              <span>NULL</span>
              <span className="text-[10px] text-slate-500 font-normal">
                (Empty Stack — no nodes allocated)
              </span>
            </div>
          ) : (
            nodes.map((val, idx) => (
              <div key={idx} className="flex items-center gap-2">
                {/* Node Box with [data | next] partition */}
                <div
                  className={`flex rounded-lg border shadow-2xs overflow-hidden transition-all duration-200 ${
                    idx === 0
                      ? "border-blue-600 bg-white ring-1 ring-blue-400"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  <div className="px-3 py-2 font-mono text-sm font-extrabold text-slate-900 border-r border-slate-200 bg-slate-50/50">
                    {val}
                  </div>
                  <div className="px-2.5 py-2 font-mono text-[10px] font-semibold text-slate-500 bg-white flex items-center">
                    next
                  </div>
                </div>

                {/* Arrow to next node */}
                <span className="text-slate-400 font-mono text-sm font-bold">
                  →
                </span>
              </div>
            ))
          )}

          {nodes.length > 0 && (
            <div className="px-2.5 py-1.5 rounded border border-dashed border-slate-300 text-slate-400 font-mono text-xs font-bold bg-white">
              NULL
            </div>
          )}
        </div>
      </div>

      <p className="text-xs font-mono text-slate-600 mt-3">{msg}</p>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   3. BALANCED PARENTHESES SIMULATOR
───────────────────────────────────────── */

function BalancedParenthesesSimulator() {
  const [expr, setExpr] = useState("{(a+b)*[c-d]}");
  const [trace, setTrace] = useState([]);
  const [isSimulated, setIsSimulated] = useState(false);

  const runSimulation = (inputStr) => {
    const s = inputStr !== undefined ? inputStr : expr;
    const steps = [];
    const stack = [];
    let balanced = true;

    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (ch === "(" || ch === "{" || ch === "[") {
        stack.push(ch);
        steps.push({
          char: ch,
          action: "Push opening",
          stack: [...stack],
          valid: true,
          note: `Found opening '${ch}' → pushed onto stack.`
        });
      } else if (ch === ")" || ch === "}" || ch === "]") {
        if (stack.length === 0) {
          balanced = false;
          steps.push({
            char: ch,
            action: "Unmatched closing",
            stack: [],
            valid: false,
            note: `Error: Found '${ch}' but stack is empty.`
          });
          break;
        }
        const top = stack.pop();
        const matches =
          (top === "(" && ch === ")") ||
          (top === "{" && ch === "}") ||
          (top === "[" && ch === "]");
        if (!matches) {
          balanced = false;
          steps.push({
            char: ch,
            action: "Mismatched pair",
            stack: [...stack],
            valid: false,
            note: `Mismatch: '${ch}' does not close top '${top}'.`
          });
          break;
        } else {
          steps.push({
            char: ch,
            action: "Match & Pop",
            stack: [...stack],
            valid: true,
            note: `Matched '${top}' with '${ch}' → popped.`
          });
        }
      }
    }

    if (balanced && stack.length > 0) {
      balanced = false;
      steps.push({
        char: "END",
        action: "Unclosed bracket",
        stack: [...stack],
        valid: false,
        note: `Error: Expression ended but ${stack.length} opening bracket(s) remain unclosed.`
      });
    }

    setTrace({ steps, balanced });
    setIsSimulated(true);
  };

  useEffect(() => {
    runSimulation(expr);
  }, []);

  return (
    <EditorialCard className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 block mb-0.5">
            CLASSIC STACK ALGORITHM
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Balanced Parentheses — Interactive Validator
          </h3>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <input
          type="text"
          value={expr}
          onChange={(e) => {
            setExpr(e.target.value);
            setIsSimulated(false);
          }}
          className="flex-1 min-w-[200px] px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="Enter expression..."
        />
        <button
          type="button"
          onClick={() => runSimulation()}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
        >
          Check Parentheses
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {[
          "{(a+b)*[c-d]}",
          "[(])",
          "{{[[(())]]}}",
          "((())",
          "}{",
        ].map((sample) => (
          <button
            key={sample}
            type="button"
            onClick={() => {
              setExpr(sample);
              runSimulation(sample);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer shadow-2xs"
          >
            {sample}
          </button>
        ))}
      </div>

      {isSimulated && trace && (
        <div>
          <div
            className={`p-3 rounded-lg border mb-4 font-mono text-xs sm:text-sm flex items-center justify-between ${
              trace.balanced
                ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                : "bg-red-50 border-red-300 text-red-900"
            }`}
          >
            <span className="font-bold">
              {trace.balanced
                ? "✓ BALANCED EXPRESSION"
                : "✗ UNBALANCED EXPRESSION"}
            </span>
            <span className="text-xs">
              {trace.balanced
                ? "All brackets matched and stack is empty."
                : "Bracket mismatch or unclosed elements detected."}
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full text-xs font-mono border-collapse min-w-[500px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-left">
                  <th className="p-2 font-bold text-slate-700">#</th>
                  <th className="p-2 font-bold text-slate-700">Token</th>
                  <th className="p-2 font-bold text-slate-700">Action</th>
                  <th className="p-2 font-bold text-slate-700">Stack</th>
                  <th className="p-2 font-bold text-slate-700">Explanation</th>
                </tr>
              </thead>
              <tbody>
                {trace.steps.map((st, i) => (
                  <tr
                    key={i}
                    className={`border-b border-slate-100 ${
                      !st.valid ? "bg-red-50/50" : "hover:bg-slate-50/70"
                    }`}
                  >
                    <td className="p-2 text-slate-500">{i + 1}</td>
                    <td className="p-2 font-bold text-blue-700">{st.char}</td>
                    <td className="p-2">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                          st.action.startsWith("Push")
                            ? "bg-blue-100 text-blue-800"
                            : st.action.startsWith("Match")
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {st.action}
                      </span>
                    </td>
                    <td className="p-2 text-amber-800 font-bold">
                      [{st.stack.join(", ")}]
                    </td>
                    <td className="p-2 text-slate-600">{st.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   4. EXPRESSION ENGINE & VISUALIZERS (100% PRESERVED LOGIC)
───────────────────────────────────────── */

const PRECEDENCE = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
const isOperand = (ch) => /[a-zA-Z0-9]/.test(ch);
const isOperator = (ch) => ch in PRECEDENCE;
const isOpenParen = (ch) => ch === "(" || ch === "[" || ch === "{";
const isCloseParen = (ch) => ch === ")" || ch === "]" || ch === "}";

function tokenise(expr) {
  const tokens = [];
  let num = "";
  for (const ch of expr.replace(/\s+/g, "")) {
    if (/\d/.test(ch)) {
      num += ch;
    } else {
      if (num) {
        tokens.push(num);
        num = "";
      }
      tokens.push(ch);
    }
  }
  if (num) tokens.push(num);
  return tokens;
}

function tokeniseSpaced(expr) {
  return expr.trim().split(/\s+/).filter(Boolean);
}

function infixToPostfix(expr) {
  const tokens = tokenise(expr);
  const stack = [];
  const output = [];
  const steps = [];

  for (const tok of tokens) {
    if (/^[a-zA-Z0-9]+$/.test(tok)) {
      output.push(tok);
      steps.push({
        token: tok,
        action: "Output",
        stack: [...stack],
        output: [...output],
        note: `Operand "${tok}" → directly to output queue`
      });
    } else if (isOpenParen(tok)) {
      stack.push(tok);
      steps.push({
        token: tok,
        action: "Push",
        stack: [...stack],
        output: [...output],
        note: `'(' pushed to operator stack`
      });
    } else if (isCloseParen(tok)) {
      while (stack.length && !isOpenParen(stack[stack.length - 1])) {
        output.push(stack.pop());
      }
      stack.pop(); // discard '('
      steps.push({
        token: tok,
        action: "Pop until (",
        stack: [...stack],
        output: [...output],
        note: `')' encountered → pop operators until matching '('`
      });
    } else if (isOperator(tok)) {
      while (
        stack.length &&
        isOperator(stack[stack.length - 1]) &&
        ((tok !== "^" && PRECEDENCE[stack[stack.length - 1]] >= PRECEDENCE[tok]) ||
          (tok === "^" && PRECEDENCE[stack[stack.length - 1]] > PRECEDENCE[tok]))
      ) {
        output.push(stack.pop());
      }
      stack.push(tok);
      steps.push({
        token: tok,
        action: "Push",
        stack: [...stack],
        output: [...output],
        note: `Operator "${tok}" → popped higher/equal precedence, then pushed`
      });
    }
  }
  while (stack.length) {
    output.push(stack.pop());
  }
  steps.push({
    token: "END",
    action: "Flush",
    stack: [],
    output: [...output],
    note: `End of expression → pop all remaining operators`
  });
  return { result: output.join(" "), steps };
}

function infixToPrefix(expr) {
  const reversed = expr
    .replace(/\s+/g, "")
    .split("")
    .reverse()
    .join("")
    .replace(/\(|\)/g, (c) => (c === "(" ? ")" : "("))
    .replace(/\[|\]/g, (c) => (c === "[" ? "]" : "["))
    .replace(/\{|\}/g, (c) => (c === "{" ? "}" : "{"));

  const { result } = infixToPostfix(reversed);
  const prefix = result.split(" ").reverse().join(" ");

  const steps = [];
  const stack = [];
  const revTokens = tokenise(reversed);
  const output = [];

  steps.push({
    token: "—",
    action: "Reverse",
    stack: [],
    output: [],
    note: `Step 1: Invert expression to "${reversed}"`
  });
  for (const tok of revTokens) {
    if (/^[a-zA-Z0-9]+$/.test(tok)) {
      output.push(tok);
      steps.push({
        token: tok,
        action: "Output",
        stack: [...stack],
        output: [...output],
        note: `Operand "${tok}" → output`
      });
    } else if (isOpenParen(tok)) {
      stack.push(tok);
      steps.push({
        token: tok,
        action: "Push",
        stack: [...stack],
        output: [...output],
        note: `Push '('`
      });
    } else if (isCloseParen(tok)) {
      while (stack.length && !isOpenParen(stack[stack.length - 1]))
        output.push(stack.pop());
      stack.pop();
      steps.push({
        token: tok,
        action: "Pop until (",
        stack: [...stack],
        output: [...output],
        note: `Pop operators until '('`
      });
    } else if (isOperator(tok)) {
      while (
        stack.length &&
        isOperator(stack[stack.length - 1]) &&
        PRECEDENCE[stack[stack.length - 1]] > PRECEDENCE[tok]
      )
        output.push(stack.pop());
      stack.push(tok);
      steps.push({
        token: tok,
        action: "Push",
        stack: [...stack],
        output: [...output],
        note: `Push operator "${tok}"`
      });
    }
  }
  while (stack.length) output.push(stack.pop());
  steps.push({
    token: "END",
    action: "Flush+Reverse",
    stack: [],
    output: output.reverse(),
    note: `Step 4: Reverse postfix result to obtain Prefix: "${prefix}"`
  });
  return { result: prefix, steps };
}

function postfixToInfix(expr) {
  const tokens = tokenise(expr);
  const stack = [];
  const steps = [];
  for (const tok of tokens) {
    if (/^[a-zA-Z0-9]+$/.test(tok)) {
      stack.push(tok);
      steps.push({
        token: tok,
        action: "Push",
        stack: [...stack],
        note: `Operand "${tok}" → push onto operand stack`
      });
    } else if (isOperator(tok)) {
      const b = stack.pop(),
        a = stack.pop();
      const combined = `(${a}${tok}${b})`;
      stack.push(combined);
      steps.push({
        token: tok,
        action: "Combine",
        stack: [...stack],
        note: `Operator "${tok}" → pop "${a}" and "${b}" → push "(${a}${tok}${b})"`
      });
    }
  }
  return { result: stack[0] || "", steps };
}

function prefixToInfix(expr) {
  const tokens = tokenise(expr).reverse();
  const stack = [];
  const steps = [];
  for (const tok of tokens) {
    if (/^[a-zA-Z0-9]+$/.test(tok)) {
      stack.push(tok);
      steps.push({
        token: tok,
        action: "Push",
        stack: [...stack],
        note: `Operand "${tok}" → push onto stack`
      });
    } else if (isOperator(tok)) {
      const a = stack.pop(),
        b = stack.pop();
      const combined = `(${a}${tok}${b})`;
      stack.push(combined);
      steps.push({
        token: tok,
        action: "Combine",
        stack: [...stack],
        note: `Operator "${tok}" → pop "${a}" and "${b}" → push "(${a}${tok}${b})"`
      });
    }
  }
  return { result: stack[0] || "", steps };
}

function evaluatePostfix(expr) {
  const tokens = tokeniseSpaced(expr);
  const stack = [];
  const steps = [];
  for (const tok of tokens) {
    if (/^-?\d+(\.\d+)?$/.test(tok)) {
      stack.push(parseFloat(tok));
      steps.push({
        token: tok,
        action: "Push",
        stack: [...stack],
        note: `Number ${tok} → push to operand stack`
      });
    } else if (isOperator(tok)) {
      const b = stack.pop(),
        a = stack.pop();
      let res;
      if (tok === "+") res = a + b;
      else if (tok === "-") res = a - b;
      else if (tok === "*") res = a * b;
      else if (tok === "/") res = a / b;
      else if (tok === "^") res = Math.pow(a, b);
      stack.push(res);
      steps.push({
        token: tok,
        action: "Evaluate",
        stack: [...stack],
        note: `Apply "${tok}": ${a} ${tok} ${b} = ${res}`
      });
    }
  }
  return { result: stack[0] ?? "Error", steps };
}

function evaluatePrefix(expr) {
  const tokens = tokeniseSpaced(expr).reverse();
  const stack = [];
  const steps = [];
  for (const tok of tokens) {
    if (/^-?\d+(\.\d+)?$/.test(tok)) {
      stack.push(parseFloat(tok));
      steps.push({
        token: tok,
        action: "Push",
        stack: [...stack],
        note: `Number ${tok} → push to operand stack`
      });
    } else if (isOperator(tok)) {
      const a = stack.pop(),
        b = stack.pop();
      let res;
      if (tok === "+") res = a + b;
      else if (tok === "-") res = a - b;
      else if (tok === "*") res = a * b;
      else if (tok === "/") res = a / b;
      else if (tok === "^") res = Math.pow(a, b);
      stack.push(res);
      steps.push({
        token: tok,
        action: "Evaluate",
        stack: [...stack],
        note: `Apply "${tok}": ${a} ${tok} ${b} = ${res}`
      });
    }
  }
  return { result: stack[0] ?? "Error", steps };
}

/* ── Light Trace Table ── */
function StepTable({ steps, hasOutput = true }) {
  if (!steps || steps.length === 0) return null;
  return (
    <div className="overflow-x-auto mt-4">
      <table className="w-full text-xs font-mono border-collapse min-w-[500px]">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-left">
            <th className="p-2 font-bold text-slate-700">#</th>
            <th className="p-2 font-bold text-slate-700">Token</th>
            <th className="p-2 font-bold text-slate-700">Action</th>
            <th className="p-2 font-bold text-slate-700">Operator Stack</th>
            {hasOutput && <th className="p-2 font-bold text-slate-700">Output</th>}
            <th className="p-2 font-bold text-slate-700">Note</th>
          </tr>
        </thead>
        <tbody>
          {steps.map((s, i) => (
            <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/70">
              <td className="p-2 text-slate-500">{i + 1}</td>
              <td className="p-2 font-bold text-blue-700">{s.token}</td>
              <td className="p-2">
                <span
                  className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                    s.action === "Output"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : s.action === "Push"
                      ? "bg-blue-50 text-blue-800 border border-blue-200"
                      : s.action.startsWith("Pop")
                      ? "bg-red-50 text-red-800 border border-red-200"
                      : "bg-amber-50 text-amber-800 border border-amber-200"
                  }`}
                >
                  {s.action}
                </span>
              </td>
              <td className="p-2 text-amber-900 font-bold">
                [{(s.stack || []).join(", ")}]
              </td>
              {hasOutput && (
                <td className="p-2 text-emerald-800 font-bold">
                  {s.output ? s.output.join(" ") : ""}
                </td>
              )}
              <td className="p-2 text-slate-600">{s.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Light Infix to Postfix Visualizer ── */
function InfixPostfixVisualizer() {
  const [input, setInput] = useState("A+B*C");
  const [stepIdx, setStepIdx] = useState(0);
  const [ran, setRan] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const examples = [
    { label: "Basic", expr: "A+B*C" },
    { label: "Parens", expr: "(A+B)*C" },
    { label: "Mixed", expr: "A*(B+C)-D/E" },
    { label: "Power", expr: "A^B+C*D" },
  ];

  function run(customExpr) {
    const target = customExpr !== undefined ? customExpr : input;
    try {
      const res = infixToPostfix(target.trim());
      setData(res);
      setStepIdx(0);
      setRan(true);
      setError("");
    } catch {
      setError("Invalid expression. Use operands A-Z, 0-9 and operators + - * / ^.");
      setRan(false);
    }
  }

  const step = data ? data.steps[stepIdx] : null;

  return (
    <EditorialCard className="mb-6">
      <CardTitle>Infix → Postfix Conversion (Shunting-Yard)</CardTitle>
      <div className="flex flex-wrap gap-2 mb-3">
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setRan(false);
          }}
          className="flex-1 min-w-[200px] px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="e.g. (A+B)*C"
        />
        <button
          type="button"
          onClick={() => run()}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
        >
          Convert
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {examples.map((ex) => (
          <button
            key={ex.label}
            type="button"
            onClick={() => {
              setInput(ex.expr);
              run(ex.expr);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer shadow-2xs"
          >
            {ex.label}: {ex.expr}
          </button>
        ))}
      </div>

      {error && <p className="text-red-700 text-xs font-mono mb-3">{error}</p>}

      {ran && data && (
        <>
          <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl mb-4 flex items-center justify-between flex-wrap gap-3">
            <div>
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">
                Infix Expression
              </span>
              <span className="font-mono text-sm font-bold text-slate-900">
                {input}
              </span>
            </div>
            <span className="text-blue-700 font-bold">→</span>
            <div>
              <span className="text-[10px] font-mono text-blue-700 uppercase tracking-wider block">
                Postfix Output
              </span>
              <span className="font-mono text-sm font-extrabold text-blue-800">
                {data.result}
              </span>
            </div>
          </div>

          {step && (
            <div className="p-4 bg-slate-50/70 rounded-xl border border-slate-200 mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-slate-700">
                  Step {stepIdx + 1} / {data.steps.length} · Token:{" "}
                  <span className="text-blue-700">"{step.token}"</span>
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                    disabled={stepIdx === 0}
                    className="px-2.5 py-1 rounded bg-white border border-slate-300 disabled:opacity-40 text-xs font-mono font-bold cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setStepIdx((s) => Math.min(data.steps.length - 1, s + 1))}
                    disabled={stepIdx === data.steps.length - 1}
                    className="px-2.5 py-1 rounded bg-blue-700 text-white disabled:opacity-40 text-xs font-mono font-bold cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 mb-2">
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">
                    Operator Stack (Vertical)
                  </span>
                  <div className="font-mono text-xs font-bold text-amber-800">
                    {step.stack.length === 0 ? "— empty —" : `[${step.stack.join(", ")}]`}
                  </div>
                </div>
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">
                    Output String
                  </span>
                  <div className="font-mono text-xs font-bold text-emerald-800">
                    {step.output.length === 0 ? "—" : step.output.join(" ")}
                  </div>
                </div>
              </div>
              <p className="text-xs font-mono text-slate-600 italic mt-2">
                Action: {step.note}
              </p>
            </div>
          )}

          <details className="mt-2">
            <summary className="cursor-pointer text-xs font-mono font-bold text-blue-700 hover:text-blue-900 select-none">
              ▼ View Complete Conversion Trace Table
            </summary>
            <StepTable steps={data.steps} hasOutput={true} />
          </details>
        </>
      )}
    </EditorialCard>
  );
}

/* ── Light Expression Evaluation Visualizer ── */
function EvaluationVisualizer() {
  const [mode, setMode] = useState("postfix");
  const [input, setInput] = useState("3 4 2 * +");
  const [stepIdx, setStepIdx] = useState(0);
  const [ran, setRan] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const examples = {
    postfix: [
      { label: "2 + 3", expr: "2 3 +" },
      { label: "3 + 4 * 2", expr: "3 4 2 * +" },
      { label: "(2 + 3) * (4 - 1)", expr: "2 3 + 4 1 - *" },
      { label: "2 ^ 3 + 4", expr: "2 3 ^ 4 +" },
    ],
    prefix: [
      { label: "2 + 3", expr: "+ 2 3" },
      { label: "3 + 4 * 2", expr: "+ 3 * 4 2" },
      { label: "(2 + 3) * (4 - 1)", expr: "* + 2 3 - 4 1" },
    ],
  };

  function run(customExpr) {
    const exprToUse = customExpr !== undefined ? customExpr : input;
    try {
      const res = mode === "postfix" ? evaluatePostfix(exprToUse) : evaluatePrefix(exprToUse);
      setData(res);
      setStepIdx(0);
      setRan(true);
      setError("");
    } catch {
      setError("Invalid expression. Ensure operands and operators are space-separated.");
      setRan(false);
    }
  }

  const step = data ? data.steps[stepIdx] : null;

  return (
    <EditorialCard className="mb-6">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 flex-wrap gap-2">
        <CardTitle>Arithmetic Expression Evaluation</CardTitle>
        <div className="flex gap-1">
          {["postfix", "prefix"].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setInput(examples[m][1].expr);
                setRan(false);
              }}
              className={`px-2.5 py-1 rounded text-xs font-mono font-bold capitalize transition-colors ${
                mode === m
                  ? "bg-blue-700 text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setRan(false);
          }}
          className="flex-1 min-w-[200px] px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
          placeholder={mode === "postfix" ? "e.g. 3 4 2 * +" : "e.g. + 3 * 4 2"}
        />
        <button
          type="button"
          onClick={() => run()}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
        >
          Evaluate
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {examples[mode].map((ex) => (
          <button
            key={ex.expr}
            type="button"
            onClick={() => {
              setInput(ex.expr);
              run(ex.expr);
            }}
            className="text-[11px] font-mono px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer shadow-2xs"
          >
            {ex.label}
          </button>
        ))}
      </div>

      {error && <p className="text-red-700 text-xs font-mono mb-3">{error}</p>}

      {ran && data && (
        <>
          <div className="p-3.5 bg-emerald-50/80 border border-emerald-200 rounded-xl mb-4 flex items-center justify-between flex-wrap gap-3">
            <div>
              <span className="text-[10px] font-mono text-emerald-800 uppercase tracking-wider block">
                {mode} expression
              </span>
              <span className="font-mono text-sm font-bold text-slate-900">
                {input}
              </span>
            </div>
            <span className="text-emerald-800 font-bold text-lg">=</span>
            <div>
              <span className="text-[10px] font-mono text-emerald-800 uppercase tracking-wider block">
                Result
              </span>
              <span className="font-mono text-lg font-extrabold text-emerald-900">
                {data.result}
              </span>
            </div>
          </div>

          {step && (
            <div className="p-4 bg-slate-50/70 rounded-xl border border-slate-200 mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-slate-700">
                  Step {stepIdx + 1} / {data.steps.length} · Token: "{step.token}"
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
                    disabled={stepIdx === 0}
                    className="px-2.5 py-1 rounded bg-white border border-slate-300 disabled:opacity-40 text-xs font-mono font-bold cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setStepIdx((s) => Math.min(data.steps.length - 1, s + 1))}
                    disabled={stepIdx === data.steps.length - 1}
                    className="px-2.5 py-1 rounded bg-blue-700 text-white disabled:opacity-40 text-xs font-mono font-bold cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>

              <div className="p-2.5 bg-white rounded-lg border border-slate-200 mb-2">
                <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">
                  Operand Stack (Numbers)
                </span>
                <div className="font-mono text-xs font-bold text-blue-700">
                  [{step.stack.join(", ")}]
                </div>
              </div>
              <p className="text-xs font-mono text-slate-600 italic">
                {step.note}
              </p>
            </div>
          )}

          <details className="mt-2">
            <summary className="cursor-pointer text-xs font-mono font-bold text-blue-700 hover:text-blue-900 select-none">
              ▼ View Full Step Table
            </summary>
            <StepTable steps={data.steps} hasOutput={false} />
          </details>
        </>
      )}
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   5. MCQ QUIZ COMPONENT (24 QUESTIONS PRESERVED)
───────────────────────────────────────── */

const STACK_QUIZ_QUESTIONS = [
  {
    question: "What ordering principle does a Stack follow?",
    options: ["FIFO (First In First Out)", "LIFO (Last In First Out)", "Random Order", "Priority Order"],
    answer: "LIFO (Last In First Out)",
    explanation: "A Stack follows LIFO — the last element pushed onto the stack is the first one to be popped off, like a stack of cafeteria trays."
  },
  {
    question: "What is the time complexity of the Push operation on a stack?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
    answer: "O(1)",
    explanation: "Push only adds an element at the top — whether array-based (write + increment index) or linked-list based (new head node) — both are strictly constant time."
  },
  {
    question: "What is the time complexity of the Pop operation on a stack?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
    answer: "O(1)",
    explanation: "Pop only removes the top element — a constant-time O(1) operation regardless of how many elements are below it."
  },
  {
    question: "What happens when you try to Push onto a stack that has reached its maximum capacity?",
    options: ["Stack Underflow", "Stack Overflow", "Segmentation fault always", "Nothing, it auto-resizes"],
    answer: "Stack Overflow",
    explanation: "Attempting to push onto a full, fixed-size stack causes a Stack Overflow error."
  },
  {
    question: "What happens when you try to Pop from an empty stack?",
    options: ["Stack Overflow", "Stack Underflow", "It returns 0 silently", "Stack doubles in size"],
    answer: "Stack Underflow",
    explanation: "Popping from an empty stack is called Stack Underflow — there are no elements left to remove."
  },
  {
    question: "Which operation lets you view the top element WITHOUT removing it?",
    options: ["Pop", "Push", "Peek (or Top)", "isEmpty"],
    answer: "Peek (or Top)",
    explanation: "Peek (or top) returns the value at the top of the stack while keeping the stack unchanged."
  },
  {
    question: "Which real-world data structure naturally models a stack?",
    options: ["A queue at a ticket counter", "A stack of plates", "A circular roundabout", "A phone book"],
    answer: "A stack of plates",
    explanation: "You can only place or remove a plate from the top — a textbook physical analogy for LIFO behavior."
  },
  {
    question: "Which built-in mechanism in programming languages is itself implemented using a stack?",
    options: ["The heap (dynamic memory)", "The function call stack (for recursion)", "Hash tables", "Linked lists"],
    answer: "The function call stack (for recursion)",
    explanation: "Each function call pushes a new stack frame; returning pops that frame — which is why infinite recursion causes a real Stack Overflow."
  },
  {
    question: "What is the main disadvantage of implementing a stack using a fixed-size array?",
    options: [
      "Push and Pop become O(n)",
      "The stack has a maximum capacity and can overflow",
      "It cannot store integers",
      "It requires more memory than a linked list always"
    ],
    answer: "The stack has a maximum capacity and can overflow",
    explanation: "An array-based stack has a predetermined upper bound; attempting to push beyond that causes an overflow."
  },
  {
    question: "What is an advantage of implementing a stack using a linked list instead of an array?",
    options: [
      "Push and Pop are faster (O(1) vs O(n))",
      "No fixed size limit — it can grow dynamically without resizing",
      "It uses less memory per element",
      "It allows random access to any element in O(1)"
    ],
    answer: "No fixed size limit — it can grow dynamically without resizing",
    explanation: "A linked list stack allocates a new node on each push, growing and shrinking dynamically without fixed bounds."
  },
  {
    question: "In a linked-list implementation of a stack, where does Push insert the new node?",
    options: ["At the end (tail) of the list", "At the beginning (head) of the list", "In the middle", "In sorted order"],
    answer: "At the beginning (head) of the list",
    explanation: "Inserting and deleting at the head keeps both Push and Pop strictly O(1) without requiring list traversal."
  },
  {
    question: "Which classic problem is most efficiently solved using a stack?",
    options: ["Finding the shortest path in a graph", "Checking for balanced parentheses in an expression", "Sorting an array", "Finding the median of a dataset"],
    answer: "Checking for balanced parentheses in an expression",
    explanation: "Pushing opening brackets and popping matching closing brackets verifies balanced nesting in linear O(n) time."
  },
  {
    question: "Which graph/tree traversal algorithm commonly uses a stack?",
    options: ["Breadth-First Search (BFS)", "Depth-First Search (DFS)", "Dijkstra's Algorithm", "Binary Search"],
    answer: "Depth-First Search (DFS)",
    explanation: "DFS explores as deep as possible before backtracking — exactly the LIFO mechanism provided by a stack."
  },
  {
    question: "Which algorithm converts Infix to Postfix expressions using a stack?",
    options: ["Shunting-yard algorithm (operator stack)", "Dijkstra's shortest path", "Binary search", "Merge sort"],
    answer: "Shunting-yard algorithm (operator stack)",
    explanation: "Edsger Dijkstra's Shunting-yard algorithm uses an operator stack to produce postfix output based on operator precedence."
  },
  {
    question: "How is a Postfix expression like \"2 3 4 * +\" evaluated using a stack?",
    options: [
      "Push all operators first, then numbers",
      "Push operands; when an operator is seen, pop the top two operands, apply it, and push the result back",
      "Use two separate stacks for numbers and operators always",
      "Postfix expressions cannot be evaluated with a stack"
    ],
    answer: "Push operands; when an operator is seen, pop the top two operands, apply it, and push the result back",
    explanation: "Left-to-right evaluation pushes numbers: 2, 3, 4. Operator '*' pops 4 and 3 → 12. Operator '+' pops 12 and 2 → 14."
  },
  {
    question: "Which everyday software feature is implemented using a stack?",
    options: ["Browser's Back button history", "Auto-complete suggestions", "Spell checker", "File compression"],
    answer: "Browser's Back button history",
    explanation: "Visited URLs are pushed onto a navigation stack; clicking 'Back' pops the most recent page."
  },
  {
    question: "Undo functionality in text editors (Ctrl+Z) is typically implemented using:",
    options: ["A queue", "A stack of previous states/actions", "A hash map", "A binary search tree"],
    answer: "A stack of previous states/actions",
    explanation: "Each user command/state is pushed onto an undo stack; Ctrl+Z pops and reverses the most recent command."
  },
  {
    question: "What is the space complexity of a stack holding n elements?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(n)",
    explanation: "Storing n elements requires memory directly proportional to n, resulting in O(n) space complexity."
  },
  {
    question: "Can you access the 3rd element from the bottom of a stack directly?",
    options: ["Yes, in O(1) using indexing", "No — only the top element is accessible at any time", "Yes, but only in linked-list stacks", "Yes, using binary search"],
    answer: "No — only the top element is accessible at any time",
    explanation: "The Stack ADT intentionally restricts access strictly to the top element. Reaching deeper elements requires popping elements above them."
  },
  {
    question: "In C++, which header provides the built-in stack container?",
    options: ["<vector>", "<stack>", "<queue>", "<list>"],
    answer: "<stack>",
    explanation: "The C++ STL standard header is <stack>, providing std::stack with push(), pop(), top(), empty(), and size()."
  },
  {
    question: "By default, what underlying container does C++'s std::stack use?",
    options: ["std::vector", "std::list", "std::deque", "std::array"],
    answer: "std::deque",
    explanation: "std::stack is a container adaptor that defaults to std::deque for its underlying memory storage."
  },
  {
    question: "Which of these is NOT a standard stack operation?",
    options: ["Push", "Pop", "Peek/Top", "Enqueue"],
    answer: "Enqueue",
    explanation: "Enqueue is a Queue operation (FIFO). Stacks use Push, Pop, and Peek/Top (LIFO)."
  },
  {
    question: "What does isEmpty() typically check in an array-based stack implementation?",
    options: ["If the top index is at -1", "If all elements are zero", "If the stack is sorted", "If push() was ever called"],
    answer: "If the top index is at -1",
    explanation: "Array stacks initialize top = -1 to denote an empty stack; isEmpty() checks if top == -1."
  },
  {
    question: "Which of the following problems is commonly solved with a 'Monotonic Stack' technique?",
    options: ["Finding the Next Greater Element for each array element", "Sorting an array", "Finding the median of a stream", "Binary search on a rotated array"],
    answer: "Finding the Next Greater Element for each array element",
    explanation: "A monotonic stack maintains elements in sorted order to find the next/previous greater/smaller elements in linear O(n) time."
  }
];

function StackQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = STACK_QUIZ_QUESTIONS[current];

  const choose = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    setSelected(null);
    if (current + 1 < STACK_QUIZ_QUESTIONS.length) {
      setCurrent((c) => c + 1);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / STACK_QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="text-center py-8 bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
        <div className="text-5xl mb-3">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-2 font-mono">
          Quiz Complete!
        </h3>
        <p className="text-4xl font-extrabold text-blue-700 mb-2 font-mono">{pct}%</p>
        <p className="text-slate-600 mb-6 text-sm">
          {score} out of {STACK_QUIZ_QUESTIONS.length} questions answered correctly
        </p>
        <button
          type="button"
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
            style={{ width: `${((current + 1) / STACK_QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-mono font-semibold text-slate-500 whitespace-nowrap">
          {current + 1} / {STACK_QUIZ_QUESTIONS.length}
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
            {current + 1 < STACK_QUIZ_QUESTIONS.length ? "Next Question →" : "See Results"}
          </button>
        </div>
      )}
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   6. PRESERVED DATA ARRAYS
───────────────────────────────────────── */

const STACK_INTERVIEW_QUESTIONS = [
  ["01", "Implement a Stack that supports getMin() in O(1) Time", "min-stack"],
  ["02", "Check for Balanced Parentheses in an Expression", "valid-parentheses"],
  ["03", "Evaluate a Postfix (Reverse Polish) Expression", "evaluate-reverse-polish-notation"],
  ["04", "Convert an Infix Expression to Postfix using Shunting-Yard", null],
  ["05", "Convert an Infix Expression to Prefix using Reverse Algorithm", null],
  ["06", "Convert Postfix to Infix and Prefix to Infix", null],
  ["07", "Implement a Queue using Two Stacks", "implement-queue-using-stacks"],
  ["08", "Sort a Stack using Only Stack Operations (Recursion)", null],
  ["09", "Find the Next Greater Element for Every Array Element", "next-greater-element-i"],
  ["10", "Reverse a String or Linked List using an Explicit Stack", null],
  ["11", "Daily Temperatures — Monotonic Decreasing Stack", "daily-temperatures"],
  ["12", "Largest Rectangular Area in a Histogram", "largest-rectangle-in-histogram"],
];

const STACK_LEETCODE_PROBLEMS = [
  { num: 20,   title: "Valid Parentheses",                       diff: "Easy",   tag: "Stack",            slug: "valid-parentheses" },
  { num: 155,  title: "Min Stack",                               diff: "Medium", tag: "Design",           slug: "min-stack" },
  { num: 232,  title: "Implement Queue using Stacks",             diff: "Easy",   tag: "Design / Queue",   slug: "implement-queue-using-stacks" },
  { num: 225,  title: "Implement Stack using Queues",             diff: "Easy",   tag: "Design / Stack",   slug: "implement-stack-using-queues" },
  { num: 150,  title: "Evaluate Reverse Polish Notation",         diff: "Medium", tag: "Postfix Eval",     slug: "evaluate-reverse-polish-notation" },
  { num: 224,  title: "Basic Calculator",                         diff: "Hard",   tag: "Infix / Recursion",slug: "basic-calculator" },
  { num: 227,  title: "Basic Calculator II",                      diff: "Medium", tag: "Infix Evaluation", slug: "basic-calculator-ii" },
  { num: 739,  title: "Daily Temperatures",                       diff: "Medium", tag: "Monotonic Stack",  slug: "daily-temperatures" },
  { num: 84,   title: "Largest Rectangle in Histogram",           diff: "Hard",   tag: "Monotonic Stack",  slug: "largest-rectangle-in-histogram" },
  { num: 42,   title: "Trapping Rain Water",                      diff: "Hard",   tag: "Two Pointer / Stk",slug: "trapping-rain-water" },
  { num: 394,  title: "Decode String",                            diff: "Medium", tag: "Stack / Recursion",slug: "decode-string" },
  { num: 1047, title: "Remove All Adjacent Duplicates in String", diff: "Easy",   tag: "Stack",            slug: "remove-all-adjacent-duplicates-in-string" },
];

const REVISION_DATA = [
  "Stack follows LIFO (Last In, First Out) ordering strictly.",
  "Push, Pop, and Peek/Top operations execute in O(1) constant time.",
  "Space complexity is O(n) auxiliary space for storing n items.",
  "Array-based implementation uses fixed bounds and can Overflow.",
  "Linked-list stack allocates dynamic nodes and never Overflows.",
  "Attempting to pop from an empty stack triggers Underflow (top == -1).",
  "Shunting-Yard algorithm reorders infix to postfix using operator stack.",
  "Infix to Prefix: reverse infix, swap brackets, apply postfix, reverse.",
  "Postfix and Prefix require zero parentheses; order is baked in.",
  "C++ STL provides std::stack<T> container adaptor (std::deque base).",
  "Call stack powers recursion; unbounded recursion causes Stack Overflow.",
  "Parentheses matching, browser back button, undo/redo all use stack.",
  "Monotonic stack finds Next Greater / Smaller element in O(n) total time.",
  "Direct random index access is disallowed — only TOP is reachable."
];

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Visualizer", "#visualizer"],
  ["Array Stack", "#array-impl"],
  ["Linked List Stack", "#linkedlist-impl"],
  ["STL Stack", "#stl"],
  ["Applications", "#applications"],
  ["Balanced Parens", "#balanced"],
  ["Expressions", "#expressions"],
  ["Decision Guide", "#when"],
  ["Quiz", "#quiz"],
  ["Interview Qs", "#interview"],
  ["LeetCode", "#leetcode"],
];

/* ── EDITORIAL STEPS & COMPLEXITIES ── */
const PUSH_STEPS = [
  { num: "01", title: "Check for Stack Overflow", desc: "Verify whether the stack has free capacity (top < MAX - 1 for array-based implementation)." },
  { num: "02", title: "Increment TOP Pointer", desc: "Increment top index (top = top + 1) to point to the next available position." },
  { num: "03", title: "Write Element to TOP", desc: "Store the new value at stack[top] (or allocate new node at head in linked list)." },
  { num: "04", title: "Update LIFO State", desc: "The newly inserted element is now the first candidate for subsequent Pop or Peek operations." }
];

const POP_STEPS = [
  { num: "01", title: "Check for Stack Underflow", desc: "Verify whether the stack contains elements (top >= 0 or head != NULL)." },
  { num: "02", title: "Read Value at TOP", desc: "Access the element currently positioned at stack[top]." },
  { num: "03", title: "Decrement TOP Pointer", desc: "Decrement top index (top = top - 1) or advance head to head->next." },
  { num: "04", title: "Return Element", desc: "Return the popped value to the caller and release node memory if applicable." }
];

const STACK_COMPLEXITY = [
  { label: "PUSH", value: "O(1)", note: "Constant time insertion" },
  { label: "POP", value: "O(1)", note: "Constant time removal" },
  { label: "PEEK / TOP", value: "O(1)", note: "Inspect without deletion" },
  { label: "SPACE", value: "O(n)", note: "Linear memory for n items" },
];

/* ── PRESERVED C & C++ CODE STRINGS ── */

const CODE_ARRAY_C = `#include <stdio.h>
#define MAX 100

int stack[MAX];
int top = -1;  // empty stack

int isEmpty() { return top == -1; }
int isFull()  { return top == MAX - 1; }

void push(int val) {
    if (isFull()) { 
        printf("Stack Overflow!\\n"); 
        return; 
    }
    stack[++top] = val;   // increment top, then insert
}

int pop() {
    if (isEmpty()) { 
        printf("Stack Underflow!\\n"); 
        return -1; 
    }
    return stack[top--];  // return value, then decrement top
}

int peek() {
    if (isEmpty()) { 
        printf("Stack is empty!\\n"); 
        return -1; 
    }
    return stack[top];
}

int main() {
    push(10); push(20); push(30);
    printf("Top element: %d\\n", peek());  // 30
    printf("Popped: %d\\n", pop());         // 30
    printf("Popped: %d\\n", pop());         // 20
    printf("Top element: %d\\n", peek());  // 10
    return 0;
}`;

const CODE_ARRAY_CPP = `#include <iostream>
using namespace std;
#define MAX 100

class Stack {
    int arr[MAX];
    int top;
public:
    Stack() { top = -1; }
    bool isEmpty() { return top == -1; }
    bool isFull()  { return top == MAX - 1; }
    
    void push(int val) {
        if (isFull()) { 
            cout << "Stack Overflow!" << endl; 
            return; 
        }
        arr[++top] = val;
    }
    
    int pop() {
        if (isEmpty()) { 
            cout << "Stack Underflow!" << endl; 
            return -1; 
        }
        return arr[top--];
    }
    
    int peek() { 
        return isEmpty() ? -1 : arr[top]; 
    }
};

int main() {
    Stack s;
    s.push(10); s.push(20); s.push(30);
    cout << "Top: " << s.peek() << endl;  // 30
    cout << "Pop: " << s.pop()  << endl;  // 30
    cout << "Pop: " << s.pop()  << endl;  // 20
    return 0;
}`;

const CODE_LL_C = `#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* top = NULL;

int isEmpty() { return top == NULL; }

void push(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = top;   // new node points to old top
    top = newNode;         // new node becomes the top
}

int pop() {
    if (isEmpty()) { 
        printf("Stack Underflow!\\n"); 
        return -1; 
    }
    struct Node* temp = top;
    int val = temp->data;
    top = top->next;       // move top pointer down
    free(temp);
    return val;
}

int peek() { 
    return isEmpty() ? -1 : top->data; 
}

int main() {
    push(10); push(20); push(30);
    printf("Top: %d\\n", peek());  // 30
    printf("Pop: %d\\n", pop());   // 30
    printf("Pop: %d\\n", pop());   // 20
    return 0;
}`;

const CODE_LL_CPP = `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

class Stack {
    Node* top;
public:
    Stack() : top(nullptr) {}
    
    bool isEmpty() { return top == nullptr; }
    
    void push(int val) {
        Node* newNode = new Node(val);
        newNode->next = top;
        top = newNode;
    }
    
    int pop() {
        if (isEmpty()) { 
            cout << "Stack Underflow!" << endl; 
            return -1; 
        }
        Node* temp = top;
        int val = temp->data;
        top = top->next;
        delete temp;
        return val;
    }
    
    int peek() { 
        return isEmpty() ? -1 : top->data; 
    }
};

int main() {
    Stack s;
    s.push(10); s.push(20); s.push(30);
    cout << "Top: " << s.peek() << endl;  // 30
    cout << "Pop: " << s.pop()  << endl;  // 30
    cout << "Pop: " << s.pop()  << endl;  // 20
    return 0;
}`;

const CODE_STL_CPP = `#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<int> s;  // Uses std::deque internally by default

    s.push(10);
    s.push(20);
    s.push(30);

    cout << "Top:   " << s.top()  << endl;  // 30
    s.pop();
    cout << "Top:   " << s.top()  << endl;  // 20
    cout << "Size:  " << s.size() << endl;  // 2
    cout << "Empty? " << (s.empty() ? "Yes" : "No") << endl; // No

    return 0;
}`;

const CODE_PARENS_CPP = `#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool isMatching(char open, char close) {
    return (open == '(' && close == ')') ||
           (open == '{' && close == '}') ||
           (open == '[' && close == ']');
}

bool isBalanced(string expr) {
    stack<char> st;
    for (char ch : expr) {
        if (ch == '(' || ch == '{' || ch == '[') {
            st.push(ch);
        } else if (ch == ')' || ch == '}' || ch == ']') {
            if (st.empty() || !isMatching(st.top(), ch))
                return false;
            st.pop();
        }
    }
    return st.empty();
}

int main() {
    cout << isBalanced("{(a+b)*[c-d]}") << endl;  // 1 (true)
    cout << isBalanced("[(])")          << endl;  // 0 (false)
    return 0;
}`;

const CODE_EXPR_CONV_CPP = `#include <iostream>
#include <stack>
#include <string>
#include <algorithm>
using namespace std;

int prec(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

bool isOp(char c) { return string("+-*/^").find(c) != string::npos; }

// Infix -> Postfix (Shunting-Yard)
string infixToPostfix(string expr) {
    stack<char> st;
    string result;
    for (char c : expr) {
        if (isalnum(c)) {
            result += c;
        } else if (c == '(') {
            st.push(c);
        } else if (c == ')') {
            while (!st.empty() && st.top() != '(') {
                result += st.top(); st.pop();
            }
            st.pop();
        } else if (isOp(c)) {
            while (!st.empty() && st.top() != '(' &&
                   ((c != '^' && prec(st.top()) >= prec(c)) ||
                    (c == '^' && prec(st.top()) >  prec(c))))
            {
                result += st.top(); st.pop();
            }
            st.push(c);
        }
    }
    while (!st.empty()) { result += st.top(); st.pop(); }
    return result;
}

int main() {
    cout << "A+B*C   -> " << infixToPostfix("A+B*C") << endl;    // ABC*+
    cout << "(A+B)*C -> " << infixToPostfix("(A+B)*C") << endl;  // AB+C*
    return 0;
}`;

/* ─────────────────────────────────────────
   MAIN STACK PAGE COMPONENT
───────────────────────────────────────── */

function Stack() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>DATA STRUCTURES · LINEAR</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800 shadow-2xs">
              TOPIC · 05
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Stack Data Structure
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6 font-medium">
            A Stack is a linear data structure adhering strictly to the{" "}
            <span className="text-blue-700 font-bold">LIFO (Last In, First Out)</span> operational discipline.
            Elements are inserted and removed exclusively from a single endpoint known as the{" "}
            <span className="text-blue-700 font-bold">TOP</span>. It powers runtime call stacks,
            expression evaluation engines, syntax parsers, and recursive backtracking across systems engineering.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["Push Operation", "O(1)", "green"],
              ["Pop Operation", "O(1)", "green"],
              ["Peek / Top", "O(1)", "cyan"],
              ["Auxiliary Space", "O(n)", "yellow"],
              ["Operational Order", "LIFO Discipline", "cyan"],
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

        {/* ── 1. OVERVIEW & LIFO CONCEPT ── */}
        <Section id="overview">
          <SectionTitle marker="FOUNDATIONAL ARCHITECTURE">1. What is a Stack? (LIFO Discipline)</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Unlike arbitrary arrays that support random index access, a stack enforces a single-ended access invariant:
            the <span className="text-blue-700 font-bold">most recently pushed item</span> is guaranteed to be the{" "}
            <span className="text-blue-700 font-bold">first item extracted</span>. All lower elements remain inaccessible
            until every item residing above them has been popped.
          </p>

          {/* LIFO Architectural Diagram */}
          <div className="p-5 sm:p-7 bg-white rounded-xl border border-slate-200 shadow-2xs mb-6">
            <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-4">
              LIFO Concept Architecture
            </div>
            <div className="w-full max-w-full min-w-0 overflow-x-auto">
              <div className="flex flex-col items-center justify-center space-y-2 font-mono text-xs sm:text-sm min-w-max pb-2">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded font-bold">
                  [LAST IN]
                </span>
                <span className="text-slate-400 font-bold">──────▶</span>
                <span className="px-4 py-1.5 bg-blue-700 text-white font-extrabold rounded-md shadow-xs">
                  TOP ELEMENT
                </span>
                <span className="text-slate-400 font-bold">──────▶</span>
                <span className="px-3 py-1 bg-blue-50 text-blue-800 border border-blue-300 rounded font-bold">
                  [FIRST OUT]
                </span>
              </div>
              <div className="text-slate-400 text-base">│</div>
              <div className="w-48 sm:w-64 border-2 border-slate-300 rounded-lg p-2 space-y-1.5 bg-slate-50/60 text-center">
                <div className="p-2 bg-blue-100/70 border border-blue-300 text-blue-900 rounded font-bold">
                  Value 30 (TOP)
                </div>
                <div className="p-2 bg-white border border-slate-200 text-slate-700 rounded font-medium">
                  Value 20
                </div>
                <div className="p-2 bg-white border border-slate-200 text-slate-700 rounded font-medium">
                  Value 10 (BOTTOM)
                </div>
              </div>
              <div className="text-[11px] text-slate-500 font-sans mt-2">
                Bottom elements can never be accessed without popping items stacked above them.
              </div>
            </div>
            </div>
          </div>

          {/* Core Operations Reference Table */}
          <EditorialCard className="mb-6">
            <CardTitle>Standard Stack Operations Reference</CardTitle>
            <div className="w-full overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse min-w-[580px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Operation</th>
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Description</th>
                    <th className="p-3 text-center font-bold font-mono text-emerald-800">Time</th>
                    <th className="p-3 text-center font-bold font-mono text-blue-800">Space</th>
                    <th className="p-3 text-left font-bold font-mono text-slate-700">Boundary Condition</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["push(val)", "Appends element onto the top of the stack", "O(1)", "O(1)", "Stack Overflow if capacity full"],
                    ["pop()", "Removes and returns current top element", "O(1)", "O(1)", "Stack Underflow if stack empty"],
                    ["peek() / top()", "Inspects top element without removal", "O(1)", "O(1)", "Error / Sentinel if stack empty"],
                    ["isEmpty()", "Checks whether element count equals zero", "O(1)", "O(1)", "Returns true if top == -1 / NULL"],
                    ["isFull()", "Checks if array capacity is reached", "O(1)", "O(1)", "Applicable only to bounded arrays"],
                    ["size()", "Returns current number of active elements", "O(1)", "O(1)", "Computed via top + 1 or counter"],
                  ].map(([op, desc, time, space, cond], idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/70">
                      <td className="p-3 font-mono font-bold text-blue-700">{op}</td>
                      <td className="p-3 text-slate-800 font-medium">{desc}</td>
                      <td className="p-3 text-center font-mono font-bold text-emerald-800">{time}</td>
                      <td className="p-3 text-center font-mono font-bold text-blue-800">{space}</td>
                      <td className="p-3 text-slate-600 text-xs font-mono">{cond}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>

          {/* Underflow & Overflow Alerts */}
          <div className="grid sm:grid-cols-2 gap-4">
            <NoteBox>
              <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-1.5 font-mono">
                ⚠️ Stack Overflow Condition
              </h4>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Occurs when attempting to perform a <code className="font-bold">push()</code> on a fixed-size stack
                whose capacity has already been exhausted (<code>top == MAX - 1</code>). Unchecked pushes overwrite memory or trigger fatal segmentation faults.
              </p>
            </NoteBox>

            <NoteBox>
              <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-1.5 font-mono">
                ⚠️ Stack Underflow Condition
              </h4>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Occurs when attempting to invoke <code className="font-bold">pop()</code> or <code className="font-bold">peek()</code> on an empty stack
                (<code>top == -1</code> or <code>head == NULL</code>). Software must check <code>isEmpty()</code> prior to popping.
              </p>
            </NoteBox>
          </div>
        </Section>

        {/* ── 2. INTERACTIVE VISUALIZER SECTION ── */}
        <Section id="visualizer">
          <SectionTitle marker="INTERACTIVE ALGORITHM LAB">2. Stack Operations Visualizer</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Test genuine <span className="text-blue-700 font-bold">Push</span>,{" "}
            <span className="text-blue-700 font-bold">Pop</span>, and{" "}
            <span className="text-blue-700 font-bold">Peek</span> operations in real-time. Notice how the{" "}
            <code>TOP</code> pointer shifts vertically and mirrors perfectly onto the synchronized underlying array.
          </p>

          {/* 1. Interactive Visualizer Component */}
          <StackVisualizer />

          {/* 2. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Push & Pop Operations Work"
            marker="ALGORITHM STEPS"
            steps={[...PUSH_STEPS, ...POP_STEPS]}
            complexity={STACK_COMPLEXITY}
          />
        </Section>

        {/* ── 3. ARRAY-BASED IMPLEMENTATION ── */}
        <Section id="array-impl">
          <SectionTitle marker="CONTIGUOUS MEMORY">3. Array-Based Implementation</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            The simplest and most cache-efficient representation: allocates a fixed contiguous buffer of size{" "}
            <code>MAX</code> and tracks a single integer variable <span className="text-blue-700 font-bold">top</span>.
            When empty, <code>top = -1</code>.
          </p>

          {/* 1. C Code */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Array-Based Stack</CardTitle>
            <EditorialCode
              title="stack_array.c"
              language="C"
              code={CODE_ARRAY_C}
            />
          </EditorialCard>

          {/* 2. C++ Class Code */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Stack Class (Encapsulated)</CardTitle>
            <EditorialCode
              title="StackArray.cpp"
              language="C++"
              code={CODE_ARRAY_CPP}
            />
          </EditorialCard>

          {/* 3. Deep Dive Note */}
          <NoteBox>
            <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-2 font-mono">
              💡 Why <code className="bg-amber-100 px-1 py-0.5 rounded">stack[++top]</code> and not <code className="bg-amber-100 px-1 py-0.5 rounded">stack[top++]</code>?
            </h4>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              The prefix increment <code className="font-bold font-mono">++top</code> advances the top index
              <em> before</em> using it to index the array, correctly targeting the next free position. Using postfix{" "}
              <code className="font-bold font-mono text-red-800">top++</code> would overwrite the current top element
              before moving the index. Conversely, <code className="font-bold font-mono">stack[top--]</code> reads the
              valid element first and decrements the index afterward.
            </p>
          </NoteBox>
        </Section>

        {/* ── 4. LINKED LIST IMPLEMENTATION ── */}
        <Section id="linkedlist-impl">
          <SectionTitle marker="DYNAMIC MEMORY">4. Linked-List-Based Implementation</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            When stack capacity cannot be predicted in advance, dynamic node allocation avoids fixed-size overflow.
            The list's <span className="text-blue-700 font-bold">head pointer</span> acts as the <code>TOP</code>.
            Push inserts at head; pop deletes from head. Both remain strictly <code>O(1)</code>.
          </p>

          {/* 1. Dedicated Linked-List Visualizer */}
          <LinkedListStackVisualizer />

          {/* 2. C Code */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Linked List Stack</CardTitle>
            <EditorialCode
              title="stack_linkedlist.c"
              language="C"
              code={CODE_LL_C}
            />
          </EditorialCard>

          {/* 3. C++ Code */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Linked List Stack (RAII)</CardTitle>
            <EditorialCode
              title="StackLinkedList.cpp"
              language="C++"
              code={CODE_LL_CPP}
            />
          </EditorialCard>

          {/* 4. Trade-offs Comparison */}
          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-3 font-mono">
              ⚖️ Array vs Linked List Stack — Trade-off Analysis
            </h4>
            <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="bg-white p-3.5 rounded-lg border border-blue-200">
                <p className="text-blue-700 font-bold mb-1.5 font-mono">Array-Based Stack</p>
                <ul className="space-y-1 text-slate-700 font-medium">
                  <li>• Maximum cache locality (contiguous memory)</li>
                  <li>• Zero pointer memory overhead per element</li>
                  <li>• Fixed capacity limit (Stack Overflow risk)</li>
                  <li>• Fastest practical execution for small/bounded sets</li>
                </ul>
              </div>
              <div className="bg-white p-3.5 rounded-lg border border-blue-200">
                <p className="text-blue-700 font-bold mb-1.5 font-mono">Linked-List-Based Stack</p>
                <ul className="space-y-1 text-slate-700 font-medium">
                  <li>• Truly dynamic: zero risk of overflow until OS memory limit</li>
                  <li>• Extra pointer memory overhead (4–8 bytes per node)</li>
                  <li>• Scattered heap allocations reduce cache efficiency</li>
                  <li>• Slower heap allocation (malloc/new) overhead per push</li>
                </ul>
              </div>
            </div>
          </TipBox>
        </Section>

        {/* ── 5. C++ STL STACK ── */}
        <Section id="stl">
          <SectionTitle marker="STANDARD LIBRARY">5. C++ STL Stack (std::stack)</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            In competitive programming and production C++, the standard container adaptor{" "}
            <code>std::stack</code> from <code>&lt;stack&gt;</code> wraps an underlying sequence container
            (defaulting to <code>std::deque</code>).
          </p>

          <EditorialCard className="mb-6">
            <CardTitle>C++ Code — std::stack Usage</CardTitle>
            <EditorialCode
              title="stl_stack_example.cpp"
              language="C++"
              code={CODE_STL_CPP}
            />
          </EditorialCard>
        </Section>

        {/* ── 6. REAL-WORLD APPLICATIONS ── */}
        <Section id="applications">
          <SectionTitle marker="SYSTEM ENGINEERING">6. Real-World Stack Applications</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Because a stack automatically reverses order and manages nesting, it forms the foundation of key computing components:
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
            {[
              {
                title: "Call Stack & Recursion",
                desc: "Allocates activation records (stack frames) for function calls, tracking return addresses and local scope."
              },
              {
                title: "Undo / Redo Buffers",
                desc: "Editor commands are pushed onto an undo stack; Ctrl+Z pops and reverses the most recent operation."
              },
              {
                title: "Browser History",
                desc: "Visited URLs are pushed onto a navigation stack; clicking the Back button pops the last visited page."
              },
              {
                title: "Parentheses Matching",
                desc: "Compilers and linters verify well-formed nested brackets and HTML/XML tag closures using an operand stack."
              },
              {
                title: "Expression Evaluation",
                desc: "Virtual machines (JVM, PostScript) evaluate bytecode and Reverse Polish expressions directly on an evaluation stack."
              },
              {
                title: "Infix to Postfix",
                desc: "Dijkstra's Shunting-Yard algorithm uses an operator stack to linearize mathematical precedence."
              },
              {
                title: "Depth-First Search",
                desc: "Traverses down graph branches to dead ends before backtracking, either iteratively or through recursive frames."
              },
              {
                title: "Backtracking Engines",
                desc: "Solvers for N-Queens, Sudoku, and maze pathfinding utilize stacks to save state checkpoints and backtrack on dead ends."
              },
            ].map(({ title, desc }) => (
              <EditorialCard key={title} className="p-4 sm:p-5">
                <h4 className="font-mono text-xs sm:text-sm font-bold text-blue-700 mb-1.5">
                  {title}
                </h4>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                  {desc}
                </p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── 7. BALANCED PARENTHESES ── */}
        <Section id="balanced">
          <SectionTitle marker="ALGORITHMIC PATTERN">7. Balanced Parentheses Validation</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Checking whether opening delimiters <code>(</code>, <code>&#123;</code>, <code>[</code> match their corresponding
            closing counterparts in correct nested order is an O(n) classic interview benchmark.
          </p>

          {/* Interactive Simulator */}
          <BalancedParenthesesSimulator />

          {/* C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — Balanced Parentheses Check</CardTitle>
            <EditorialCode
              title="isBalanced.cpp"
              language="C++"
              code={CODE_PARENS_CPP}
            />
          </EditorialCard>

          <NoteBox>
            <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-1.5 font-mono">
              💡 Two Ways This Check Fails
            </h4>
            <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
              <li>1. <strong>Unmatched Closing:</strong> A closing delimiter appears when the stack is empty or does not match top.</li>
              <li>2. <strong>Unclosed Opening:</strong> The string finishes scanning but the stack remains non-empty.</li>
            </ul>
          </NoteBox>
        </Section>

        {/* ── 8. EXPRESSION NOTATIONS & EVALUATION ── */}
        <Section id="expressions">
          <SectionTitle marker="COMPILER DESIGN">8. Expression Notations & Conversions</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Arithmetic expressions exist in three distinct notations. A stack is the universal tool for converting
            human-readable infix to unambiguous postfix/prefix forms and computing their numeric values without parsing ambiguity.
          </p>

          {/* Comparison Table */}
          <EditorialCard className="mb-6">
            <CardTitle>Expression Notations Comparison</CardTitle>
            <div className="w-full overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse min-w-[550px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Notation</th>
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Operator Position</th>
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Example</th>
                    <th className="p-3 text-left font-bold font-mono text-slate-700">Evaluation Characteristics</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Infix", "Between operands (A + B)", "(A + B) * C", "Natural for humans; requires operator precedence & parentheses."],
                    ["Postfix (RPN)", "After operands (A B +)", "A B + C *", "Zero parentheses needed; straightforward single-pass stack evaluation."],
                    ["Prefix (Polish)", "Before operands (+ A B)", "* + A B C", "Zero parentheses needed; evaluated right-to-left using stack."],
                  ].map(([notat, pos, ex, charac], idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/70">
                      <td className="p-3 font-mono font-bold text-blue-700">{notat}</td>
                      <td className="p-3 font-mono text-slate-800">{pos}</td>
                      <td className="p-3 font-mono text-amber-800 font-bold">{ex}</td>
                      <td className="p-3 text-slate-700 font-medium">{charac}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>

          {/* Interactive Infix to Postfix Visualizer */}
          <InfixPostfixVisualizer />

          {/* Interactive Expression Evaluation Visualizer */}
          <EvaluationVisualizer />

          {/* C++ Code for Conversions */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Code — Shunting-Yard Infix to Postfix</CardTitle>
            <EditorialCode
              title="infixToPostfix.cpp"
              language="C++"
              code={CODE_EXPR_CONV_CPP}
            />
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 Why No Precedence is Needed During Postfix Evaluation?
            </h4>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              Operator precedence and parenthetical grouping are fully resolved at <em>conversion time</em> by the
              Shunting-Yard algorithm. In the resulting postfix string, operands and operators already appear in their
              exact order of execution. The evaluator merely pushes operands and executes operators as they appear.
            </p>
          </TipBox>
        </Section>

        {/* ── 9. DECISION GUIDE ── */}
        <Section id="when">
          <SectionTitle marker="ENGINEERING DECISION MATRIX">9. When to Use a Stack?</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {[
              { cond: "Reversing processing sequence", use: "Stack", reason: "LIFO naturally inverts insertion order upon retrieval." },
              { cond: "Undo / redo tracking", use: "Stack", reason: "The most recently performed operation must be reversed first." },
              { cond: "Matching nested delimiters", use: "Stack", reason: "Innermost opened scope must be matched and closed first." },
              { cond: "Evaluating postfix / prefix bytecode", use: "Stack", reason: "Operands combine sequentially without precedence checks." },
              { cond: "FIFO queue ordering required", use: "Queue (not Stack)", reason: "Stack is the wrong tool when earliest arrival must be serviced first." },
              { cond: "Graph DFS or backtracking", use: "Stack", reason: "Explore deepest unexplored branch first, backtrack on failure." },
              { cond: "Arbitrary random index lookup", use: "Array / Vector", reason: "Stack restricts access exclusively to top element." },
              { cond: "Simulating recursion iteratively", use: "Stack", reason: "An explicit stack faithfully replicates the compiler call stack." },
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

        {/* ── 10. MCQ QUIZ SECTION ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">10. Stack MCQ Knowledge Quiz</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Test your understanding across {STACK_QUIZ_QUESTIONS.length} questions covering time complexities, boundary states, delimiter matching, and expression conversions.
          </p>
          <StackQuiz />
        </Section>

        {/* ── 11. INTERVIEW QUESTIONS SECTION (2 COLUMNS DESKTOP) ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">11. Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {STACK_INTERVIEW_QUESTIONS.map(([num, title, slug]) => {
              const content = (
                <div className="flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-700 font-mono text-xs font-bold shrink-0">
                      {num}.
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

        {/* ── 12. LEETCODE PROBLEMS SECTION (2 COLUMNS DESKTOP) ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">12. Recommended LeetCode Problems</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {STACK_LEETCODE_PROBLEMS.map(({ num, title, diff, tag, slug }) => (
              <a
                key={num}
                href={`https://leetcode.com/problems/${slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-3 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-3 flex-wrap sm:flex-nowrap hover:border-blue-400 hover:bg-blue-50/20 hover:shadow-xs transition-all duration-150 cursor-pointer"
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

        {/* ── 13. QUICK REVISION NOTES (MATCHING FINALIZED PAGES) ── */}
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

        {/* ── 14. FOOTER NAVIGATION ── */}
        <footer className="w-full pt-10 pb-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/sorting"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: SORTING</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/queue"
              onClick={() => navigate("/queue")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: QUEUE →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default Stack;