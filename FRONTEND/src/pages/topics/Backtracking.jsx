import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ── LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE ── */

const KW_LIST =
  "int|void|char|bool|string|vector|size_t|for|while|if|else|return|using|namespace|NULL|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include|stdbool";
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
    <div className="w-full pt-4 pb-2 border-t border-slate-200 first:border-t-0 first:pt-0 my-4">
      <div className="flex items-center justify-between gap-4 pb-2.5 mb-1.5">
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

/* ── LIGHT THEME PRIMITIVES & EDITORIAL HELPERS ── */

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

function NoteBox({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-amber-300 bg-amber-50/80 p-4 sm:p-5 mb-5 text-amber-950 shadow-2xs ${className}`}
    >
      {children}
    </div>
  );
}

function TipBox({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-blue-300 bg-blue-50/80 p-4 sm:p-5 mb-5 text-blue-950 shadow-2xs ${className}`}
    >
      {children}
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-3 text-slate-800 text-sm sm:text-base leading-relaxed"
        >
          <span className="text-blue-700 font-bold mt-1 shrink-0 text-xs">▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Badge({ children, color = "cyan" }) {
  const colors = {
    cyan: "bg-blue-50 text-blue-700 border-blue-200",
    yellow: "bg-amber-50 text-amber-800 border-amber-300",
    green: "bg-emerald-50 text-emerald-800 border-emerald-300",
    red: "bg-rose-50 text-rose-700 border-rose-200",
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

function ComplexityBar({ best, average, worst, space }) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
      <div className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs">
        <span className="text-slate-800 text-xs font-semibold">Best</span>
        <Badge color="green">{best}</Badge>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs">
        <span className="text-slate-800 text-xs font-semibold">Average</span>
        <Badge color="yellow">{average}</Badge>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs">
        <span className="text-slate-800 text-xs font-semibold">Worst</span>
        <Badge color="red">{worst}</Badge>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs">
        <span className="text-slate-800 text-xs font-semibold">Space</span>
        <Badge color="cyan">{space}</Badge>
      </div>
    </div>
  );
}

function VisualizerButtons({ onStart, onNext, onAuto, onPause, onReset, running, done, autoPlay }) {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-4 mt-3 border-t border-slate-200">
      <button
        type="button"
        onClick={onStart}
        disabled={running}
        className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs sm:text-sm font-semibold text-white shadow-2xs transition-all hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed font-mono active:scale-[0.98]"
      >
        ▶ Start
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!running || autoPlay || done}
        className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all hover:border-slate-400 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-mono active:scale-[0.98]"
      >
        ❯ Next Step
      </button>
      <button
        type="button"
        onClick={onAuto}
        disabled={!running || done || autoPlay}
        className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-xl border border-blue-300 bg-blue-50/70 px-4 text-xs sm:text-sm font-semibold text-blue-900 shadow-2xs transition-all hover:bg-blue-100 disabled:opacity-40 disabled:cursor-not-allowed font-mono active:scale-[0.98]"
      >
        ⏵ Auto Play
      </button>
      <button
        type="button"
        onClick={onPause}
        disabled={!autoPlay}
        className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50/70 px-4 text-xs sm:text-sm font-semibold text-amber-900 shadow-2xs transition-all hover:bg-amber-100 disabled:opacity-40 disabled:cursor-not-allowed font-mono active:scale-[0.98]"
      >
        ⏸ Pause
      </button>
      <button
        type="button"
        onClick={onReset}
        className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs sm:text-sm font-semibold text-slate-700 shadow-2xs transition-all hover:border-slate-400 hover:bg-slate-100 font-mono active:scale-[0.98]"
      >
        ↺ Reset
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────
   0. Backtracking Conceptual Paradigm Flow
───────────────────────────────────────── */
function BacktrackingParadigmFlow() {
  const steps = [
    {
      id: "choice",
      title: "1. CHOICE",
      desc: "Select a candidate from available choices and mutate state representation (e.g. sol[r][c] = 1, place Queen).",
      border: "border-blue-600",
      accent: "text-blue-700",
    },
    {
      id: "explore",
      title: "2. EXPLORE",
      desc: "Make a recursive call with updated state to advance forward to the next decision level / subproblem.",
      border: "border-amber-600",
      accent: "text-amber-800",
    },
    {
      id: "check",
      title: "3. CONSTRAINT CHECK",
      desc: "Evaluate partial candidate: is it safe, feasible, and compliant with all boundary and problem constraints?",
      border: "border-purple-600",
      accent: "text-purple-800",
    },
    {
      id: "valid",
      title: "4. VALID? (BRANCH)",
      desc: "YES → Continue exploring deeper children. NO → Dead end reached! Immediately cut branch (Prune).",
      border: "border-emerald-600",
      accent: "text-emerald-800",
    },
    {
      id: "backtrack",
      title: "5. BACKTRACK & UNDO",
      desc: "CRITICAL: Revert mutated state (sol[r][c] = 0, remove queen). Return to parent frame clean.",
      border: "border-rose-600",
      accent: "text-rose-700",
    },
    {
      id: "next",
      title: "6. TRY NEXT CHOICE",
      desc: "Loop advances to next candidate sibling choice. If no choices remain, backtrack to parent caller.",
      border: "border-slate-500",
      accent: "text-slate-800",
    },
  ];

  return (
    <div className="w-full my-6">
      <h3 className="text-xs font-mono font-bold tracking-wider uppercase text-slate-500 mb-4">
        THE BACKTRACKING EXECUTION CYCLE
      </h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {steps.map((s, idx) => (
          <div
            key={s.id}
            className={`border-l-2 ${s.border} pl-4 py-1.5`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className={`text-xs font-mono font-bold tracking-wider ${s.accent}`}>
                {s.title}
              </span>
              <span className="text-[10px] font-mono text-slate-500 font-semibold">
                0{idx + 1}
              </span>
            </div>
            <p className="text-xs sm:text-[13px] leading-relaxed text-slate-700 font-medium">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   0B. Interactive Decision-Tree Visualizer
───────────────────────────────────────── */
const DECISION_TREE_STEPS = [
  {
    activeNode: "root",
    phase: "START",
    path: [],
    sum: 0,
    stack: ["main()"],
    deadNodes: [],
    solNodes: [],
    desc: "State space tree search initialized. Target sum is 6 from candidate pool {1, 2, 3, 5, 6}.",
  },
  {
    activeNode: "n1",
    phase: "CHOOSE",
    path: [1],
    sum: 1,
    stack: ["main()", "solve([1])"],
    deadNodes: [],
    solNodes: [],
    desc: "1. CHOOSE: Candidate 1 picked. Mutate state vector → path = [1], current sum = 1.",
  },
  {
    activeNode: "n1_2",
    phase: "EXPLORE",
    path: [1, 2],
    sum: 3,
    stack: ["main()", "solve([1])", "solve([1,2])"],
    deadNodes: [],
    solNodes: [],
    desc: "2. EXPLORE: Recurse deeper. Pick candidate 2 → path = [1, 2], current sum = 3.",
  },
  {
    activeNode: "n1_2_5",
    phase: "EXPLORE",
    path: [1, 2, 5],
    sum: 8,
    stack: ["main()", "solve([1])", "solve([1,2])", "solve([1,2,5])"],
    deadNodes: [],
    solNodes: [],
    desc: "3. EXPLORE: Branch deeper. Pick candidate 5 → path = [1, 2, 5], current sum = 8.",
  },
  {
    activeNode: "n1_2_5",
    phase: "CONSTRAINT CHECK",
    path: [1, 2, 5],
    sum: 8,
    stack: ["main()", "solve([1])", "solve([1,2])", "solve([1,2,5])"],
    deadNodes: ["n1_2_5"],
    solNodes: [],
    desc: "4. CONSTRAINT VIOLATION: Current sum 8 exceeds target 6! Dead end hit — pruning subtree.",
  },
  {
    activeNode: "n1_2",
    phase: "BACKTRACK & UNDO",
    path: [1, 2],
    sum: 3,
    stack: ["main()", "solve([1])", "solve([1,2])"],
    deadNodes: ["n1_2_5"],
    solNodes: [],
    desc: "5. BACKTRACK & UNDO: Pop stack frame, undo choice 5 (path.pop()). State restored to [1, 2].",
  },
  {
    activeNode: "n1_2_3",
    phase: "TRY NEXT SIBLING",
    path: [1, 2, 3],
    sum: 6,
    stack: ["main()", "solve([1])", "solve([1,2])", "solve([1,2,3])"],
    deadNodes: ["n1_2_5"],
    solNodes: [],
    desc: "6. NEXT CHOICE: Candidate loop advances to sibling 3 → path = [1, 2, 3], current sum = 6.",
  },
  {
    activeNode: "n1_2_3",
    phase: "SOLUTION FOUND",
    path: [1, 2, 3],
    sum: 6,
    stack: ["main()", "solve([1])", "solve([1,2])", "solve([1,2,3])"],
    deadNodes: ["n1_2_5"],
    solNodes: ["n1_2_3"],
    desc: "7. GOAL REACHED: Sum matches target 6! Solution [1, 2, 3] recorded to results set ✓.",
  },
  {
    activeNode: "n1_2",
    phase: "BACKTRACK & UNDO",
    path: [1, 2],
    sum: 3,
    stack: ["main()", "solve([1])", "solve([1,2])"],
    deadNodes: ["n1_2_5"],
    solNodes: ["n1_2_3"],
    desc: "8. BACKTRACK: Unchoose candidate 3 (path.pop()), return to caller solve([1,2]).",
  },
  {
    activeNode: "n1",
    phase: "BACKTRACK & UNDO",
    path: [1],
    sum: 1,
    stack: ["main()", "solve([1])"],
    deadNodes: ["n1_2_5"],
    solNodes: ["n1_2_3"],
    desc: "9. BACKTRACK: Subtree under 2 exhausted. Unchoose 2 (path.pop()) → state restored to [1].",
  },
  {
    activeNode: "n1_6",
    phase: "TRY NEXT SIBLING",
    path: [1, 6],
    sum: 7,
    stack: ["main()", "solve([1])", "solve([1,6])"],
    deadNodes: ["n1_2_5"],
    solNodes: ["n1_2_3"],
    desc: "10. NEXT CHOICE: Pick candidate 6 → path = [1, 6], current sum = 7.",
  },
  {
    activeNode: "n1_6",
    phase: "CONSTRAINT CHECK",
    path: [1, 6],
    sum: 7,
    stack: ["main()", "solve([1])", "solve([1,6])"],
    deadNodes: ["n1_2_5", "n1_6"],
    solNodes: ["n1_2_3"],
    desc: "11. CONSTRAINT VIOLATION: Sum 7 > target 6! Node (+6) marked dead end ✗ — pruning subtree.",
  },
  {
    activeNode: "n1",
    phase: "BACKTRACK & UNDO",
    path: [1],
    sum: 1,
    stack: ["main()", "solve([1])"],
    deadNodes: ["n1_2_5", "n1_6"],
    solNodes: ["n1_2_3"],
    desc: "12. BACKTRACK: Unchoose candidate 6. State restored to [1].",
  },
  {
    activeNode: "root",
    phase: "BACKTRACK & UNDO",
    path: [],
    sum: 0,
    stack: ["main()"],
    deadNodes: ["n1_2_5", "n1_6"],
    solNodes: ["n1_2_3"],
    desc: "13. BACKTRACK: Subtree starting with 1 complete. Unchoose 1 → state restored to Root [].",
  },
  {
    activeNode: "n5",
    phase: "CHOOSE SIBLING",
    path: [5],
    sum: 5,
    stack: ["main()", "solve([5])"],
    deadNodes: ["n1_2_5", "n1_6"],
    solNodes: ["n1_2_3"],
    desc: "14. ROOT SIBLING: Explore alternate initial candidate 5 → path = [5], sum = 5.",
  },
  {
    activeNode: "n5_1",
    phase: "EXPLORE",
    path: [5, 1],
    sum: 6,
    stack: ["main()", "solve([5])", "solve([5,1])"],
    deadNodes: ["n1_2_5", "n1_6"],
    solNodes: ["n1_2_3"],
    desc: "15. EXPLORE: Recurse deeper with candidate 1 → path = [5, 1], sum = 6.",
  },
  {
    activeNode: "n5_1",
    phase: "SOLUTION FOUND",
    path: [5, 1],
    sum: 6,
    stack: ["main()", "solve([5])", "solve([5,1])"],
    deadNodes: ["n1_2_5", "n1_6"],
    solNodes: ["n1_2_3", "n5_1"],
    desc: "16. GOAL REACHED: Sum 6 matches target! Second valid solution [5, 1] found and recorded ✓.",
  },
  {
    activeNode: "root",
    phase: "COMPLETE",
    path: [],
    sum: 0,
    stack: ["main()"],
    deadNodes: ["n1_2_5", "n1_6"],
    solNodes: ["n1_2_3", "n5_1"],
    desc: "17. SEARCH TERMINATED: Exhaustive state space exploration completed! All branches evaluated or pruned.",
  },
];

function BacktrackingDecisionTreeVisualizer() {
  const [stepIdx, setStepIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const timerRef = useRef(null);

  const cur = DECISION_TREE_STEPS[stepIdx];
  const done = stepIdx >= DECISION_TREE_STEPS.length - 1;

  const start = () => {
    setStepIdx(0);
    setRunning(true);
  };

  const next = () => {
    if (stepIdx < DECISION_TREE_STEPS.length - 1) {
      setStepIdx((p) => p + 1);
    }
  };

  const reset = () => {
    clearInterval(timerRef.current);
    setStepIdx(0);
    setRunning(false);
    setAutoPlay(false);
  };

  useEffect(() => {
    if (autoPlay && running) {
      timerRef.current = setInterval(() => {
        setStepIdx((p) => {
          if (p >= DECISION_TREE_STEPS.length - 1) {
            clearInterval(timerRef.current);
            setAutoPlay(false);
            return p;
          }
          return p + 1;
        });
      }, 700);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [autoPlay, running]);

  const getNodeColor = (id) => {
    if (cur.solNodes.includes(id)) {
      return {
        fill: "#f0fdf4",
        stroke: "#22c55e",
        text: "#15803d",
        ring: cur.activeNode === id ? "#16a34a" : null,
      };
    }
    if (cur.deadNodes.includes(id)) {
      return {
        fill: "#fef2f2",
        stroke: "#ef4444",
        text: "#b91c1c",
        ring: cur.activeNode === id ? "#dc2626" : null,
      };
    }
    if (cur.activeNode === id) {
      return {
        fill: "#eff6ff",
        stroke: "#2563eb",
        text: "#1e40af",
        ring: "#3b82f6",
      };
    }
    return {
      fill: "#ffffff",
      stroke: "#cbd5e1",
      text: "#475569",
      ring: null,
    };
  };

  const isEdgeActive = (parent, child) => {
    return cur.stack.some((f) => f.includes(child)) || cur.activeNode === child;
  };

  const solutions = [
    cur.solNodes.includes("n1_2_3") ? "[1, 2, 3]" : null,
    cur.solNodes.includes("n5_1") ? "[5, 1]" : null,
  ].filter(Boolean);

  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            🌲 Interactive State Space Tree (Target Sum = 6)
          </h3>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            Demonstrates Choice → Exploration → Dead End Pruning → Backtrack & Undo
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-600 font-medium">Phase:</span>
          <span
            className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border ${
              cur.phase.includes("SOLUTION")
                ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                : cur.phase.includes("VIOLATION") || cur.phase.includes("DEAD")
                ? "bg-rose-50 text-rose-800 border-rose-300"
                : cur.phase.includes("BACKTRACK")
                ? "bg-amber-50 text-amber-800 border-amber-300"
                : "bg-blue-50 text-blue-800 border-blue-300"
            }`}
          >
            {cur.phase}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0 w-full items-start">
        {/* Left: Interactive SVG Decision Tree */}
        <div className="lg:col-span-7 flex flex-col items-center sm:items-start">
          <div className="w-full max-w-full min-w-0 bg-slate-50/70 border border-slate-200 rounded-xl p-3 sm:p-4 overflow-x-auto">
            <svg viewBox="0 0 460 270" className="w-full min-w-[280px] sm:min-w-[340px] max-w-[500px] mx-auto" preserveAspectRatio="xMidYMid meet">
              {/* Edges */}
              <line
                x1="230"
                y1="38"
                x2="135"
                y2="78"
                stroke={isEdgeActive("root", "n1") ? "#3b82f6" : "#cbd5e1"}
                strokeWidth={isEdgeActive("root", "n1") ? "2.5" : "1.5"}
                strokeDasharray={cur.deadNodes.includes("n1") ? "4 4" : "none"}
              />
              <line
                x1="230"
                y1="38"
                x2="325"
                y2="78"
                stroke={isEdgeActive("root", "n5") ? "#3b82f6" : "#cbd5e1"}
                strokeWidth={isEdgeActive("root", "n5") ? "2.5" : "1.5"}
              />

              <line
                x1="135"
                y1="106"
                x2="80"
                y2="148"
                stroke={isEdgeActive("n1", "n1_2") ? "#3b82f6" : "#cbd5e1"}
                strokeWidth={isEdgeActive("n1", "n1_2") ? "2.5" : "1.5"}
              />
              <line
                x1="135"
                y1="106"
                x2="190"
                y2="148"
                stroke={isEdgeActive("n1", "n1_6") ? "#3b82f6" : "#cbd5e1"}
                strokeWidth={isEdgeActive("n1", "n1_6") ? "2.5" : "1.5"}
              />

              <line
                x1="80"
                y1="176"
                x2="45"
                y2="218"
                stroke={cur.deadNodes.includes("n1_2_5") ? "#ef4444" : isEdgeActive("n1_2", "n1_2_5") ? "#3b82f6" : "#cbd5e1"}
                strokeWidth={isEdgeActive("n1_2", "n1_2_5") ? "2.5" : "1.5"}
                strokeDasharray={cur.deadNodes.includes("n1_2_5") ? "3 3" : "none"}
              />
              <line
                x1="80"
                y1="176"
                x2="115"
                y2="218"
                stroke={cur.solNodes.includes("n1_2_3") ? "#22c55e" : isEdgeActive("n1_2", "n1_2_3") ? "#3b82f6" : "#cbd5e1"}
                strokeWidth={isEdgeActive("n1_2", "n1_2_3") ? "2.5" : "1.5"}
              />

              <line
                x1="325"
                y1="106"
                x2="325"
                y2="148"
                stroke={cur.solNodes.includes("n5_1") ? "#22c55e" : isEdgeActive("n5", "n5_1") ? "#3b82f6" : "#cbd5e1"}
                strokeWidth={isEdgeActive("n5", "n5_1") ? "2.5" : "1.5"}
              />

              {/* Edge labels (choice taken) */}
              <text x="175" y="55" fill="#64748b" fontSize="9" fontFamily="monospace" fontWeight="bold">+1</text>
              <text x="280" y="55" fill="#64748b" fontSize="9" fontFamily="monospace" fontWeight="bold">+5</text>
              <text x="96" y="128" fill="#64748b" fontSize="8" fontFamily="monospace" fontWeight="bold">+2</text>
              <text x="170" y="128" fill="#64748b" fontSize="8" fontFamily="monospace" fontWeight="bold">+6</text>
              <text x="50" y="198" fill="#ef4444" fontSize="8" fontFamily="monospace" fontWeight="bold">+5</text>
              <text x="105" y="198" fill="#15803d" fontSize="8" fontFamily="monospace" fontWeight="bold">+3</text>
              <text x="332" y="128" fill="#15803d" fontSize="8" fontFamily="monospace" fontWeight="bold">+1</text>

              {/* Nodes */}
              {(() => {
                const c = getNodeColor("root");
                return (
                  <g>
                    {c.ring && <rect x="193" y="8" width="74" height="30" rx="6" fill="none" stroke={c.ring} strokeWidth="2.5" />}
                    <rect x="195" y="10" width="70" height="26" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
                    <text x="230" y="27" textAnchor="middle" fill={c.text} fontSize="10" fontFamily="monospace" fontWeight="bold">
                      Start [ ]
                    </text>
                  </g>
                );
              })()}

              {(() => {
                const c = getNodeColor("n1");
                return (
                  <g>
                    {c.ring && <rect x="98" y="76" width="74" height="32" rx="6" fill="none" stroke={c.ring} strokeWidth="2.5" />}
                    <rect x="100" y="78" width="70" height="28" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
                    <text x="135" y="95" textAnchor="middle" fill={c.text} fontSize="9" fontFamily="monospace" fontWeight="bold">
                      [1] Σ:1
                    </text>
                  </g>
                );
              })()}

              {(() => {
                const c = getNodeColor("n5");
                return (
                  <g>
                    {c.ring && <rect x="288" y="76" width="74" height="32" rx="6" fill="none" stroke={c.ring} strokeWidth="2.5" />}
                    <rect x="290" y="78" width="70" height="28" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
                    <text x="325" y="95" textAnchor="middle" fill={c.text} fontSize="9" fontFamily="monospace" fontWeight="bold">
                      [5] Σ:5
                    </text>
                  </g>
                );
              })()}

              {(() => {
                const c = getNodeColor("n1_2");
                return (
                  <g>
                    {c.ring && <rect x="43" y="146" width="74" height="32" rx="6" fill="none" stroke={c.ring} strokeWidth="2.5" />}
                    <rect x="45" y="148" width="70" height="28" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
                    <text x="80" y="165" textAnchor="middle" fill={c.text} fontSize="9" fontFamily="monospace" fontWeight="bold">
                      [1,2] Σ:3
                    </text>
                  </g>
                );
              })()}

              {(() => {
                const c = getNodeColor("n1_6");
                return (
                  <g>
                    {c.ring && <rect x="153" y="146" width="74" height="32" rx="6" fill="none" stroke={c.ring} strokeWidth="2.5" />}
                    <rect x="155" y="148" width="70" height="28" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
                    <text x="190" y="165" textAnchor="middle" fill={c.text} fontSize="9" fontFamily="monospace" fontWeight="bold">
                      {cur.deadNodes.includes("n1_6") ? "✗ [1,6] Σ:7" : "[1,6] Σ:7"}
                    </text>
                  </g>
                );
              })()}

              {(() => {
                const c = getNodeColor("n5_1");
                return (
                  <g>
                    {c.ring && <rect x="288" y="146" width="74" height="32" rx="6" fill="none" stroke={c.ring} strokeWidth="2.5" />}
                    <rect x="290" y="148" width="70" height="28" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
                    <text x="325" y="165" textAnchor="middle" fill={c.text} fontSize="9" fontFamily="monospace" fontWeight="bold">
                      {cur.solNodes.includes("n5_1") ? "✓ [5,1] Σ:6" : "[5,1] Σ:6"}
                    </text>
                  </g>
                );
              })()}

              {(() => {
                const c = getNodeColor("n1_2_5");
                return (
                  <g>
                    {c.ring && <rect x="8" y="216" width="74" height="32" rx="6" fill="none" stroke={c.ring} strokeWidth="2.5" />}
                    <rect x="10" y="218" width="70" height="28" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
                    <text x="45" y="235" textAnchor="middle" fill={c.text} fontSize="8" fontFamily="monospace" fontWeight="bold">
                      {cur.deadNodes.includes("n1_2_5") ? "✗ [1,2,5] Σ:8" : "[1,2,5] Σ:8"}
                    </text>
                  </g>
                );
              })()}

              {(() => {
                const c = getNodeColor("n1_2_3");
                return (
                  <g>
                    {c.ring && <rect x="83" y="216" width="74" height="32" rx="6" fill="none" stroke={c.ring} strokeWidth="2.5" />}
                    <rect x="85" y="218" width="70" height="28" rx="5" fill={c.fill} stroke={c.stroke} strokeWidth="1.5" />
                    <text x="120" y="235" textAnchor="middle" fill={c.text} fontSize="8" fontFamily="monospace" fontWeight="bold">
                      {cur.solNodes.includes("n1_2_3") ? "✓ [1,2,3] Σ:6" : "[1,2,3] Σ:6"}
                    </text>
                  </g>
                );
              })()}
            </svg>
          </div>

          <div className="flex gap-3 sm:gap-5 mt-3 text-[11px] text-slate-600 flex-wrap font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-blue-600 inline-block" /> Active Node
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block" /> Solution ✓
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded bg-rose-500 inline-block" /> Pruned / Dead End ✗
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded border border-slate-400 bg-white inline-block" /> Unexplored
            </span>
          </div>
        </div>

        {/* Right: State Readout & Recursion Stack */}
        <div className="lg:col-span-5 space-y-3 w-full">
          <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 border-y border-slate-200 text-xs font-mono">
            <div>
              <span className="text-slate-500">STEP:</span>{" "}
              <span className="font-bold text-blue-700">{stepIdx + 1} / {DECISION_TREE_STEPS.length}</span>
            </div>
            <div>
              <span className="text-slate-500">RECURSION DEPTH:</span>{" "}
              <span className="font-bold text-slate-900">{cur.stack.length - 1}</span>
            </div>
            <div>
              <span className="text-slate-500">CURRENT SUM:</span>{" "}
              <span
                className={`font-bold ${
                  cur.sum === 6
                    ? "text-emerald-700"
                    : cur.sum > 6
                    ? "text-rose-700"
                    : "text-blue-700"
                }`}
              >
                {cur.sum} / 6
              </span>
            </div>
          </div>

          <div className="py-2 border-b border-slate-200">
            <span className="text-slate-500 text-xs font-mono uppercase tracking-wider block mb-1">
              Candidate Path Vector (Mutable State):
            </span>
            <div className="flex items-center gap-1.5 font-mono text-sm">
              <span className="text-slate-500">[</span>
              {cur.path.length === 0 ? (
                <span className="text-slate-400 italic text-xs">empty</span>
              ) : (
                cur.path.map((item, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-blue-100 text-blue-900 font-bold border border-blue-300 text-xs"
                  >
                    {item}
                  </span>
                ))
              )}
              <span className="text-slate-500">]</span>
            </div>
          </div>

          <div className="py-2 border-b border-slate-200">
            <span className="text-slate-500 text-xs font-mono uppercase tracking-wider block mb-1.5">
              Call Stack Frames (Depth First):
            </span>
            <div className="flex flex-col-reverse gap-1 font-mono text-xs max-h-32 overflow-y-auto">
              {cur.stack.map((frame, i) => (
                <div
                  key={i}
                  className={`px-2.5 py-1 rounded border flex items-center justify-between ${
                    i === cur.stack.length - 1
                      ? "bg-blue-50 border-blue-300 text-blue-950 font-bold"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  <span>{frame}</span>
                  <span className="text-[10px] text-slate-500">depth {i}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="py-2 border-b border-slate-200">
            <span className="text-slate-500 text-xs font-mono uppercase tracking-wider block mb-1">
              Discovered Valid Solutions:
            </span>
            <div className="flex items-center gap-2 flex-wrap min-h-7">
              {solutions.length === 0 ? (
                <span className="text-slate-400 text-xs font-mono italic">
                  Searching for combinations summing to 6...
                </span>
              ) : (
                solutions.map((sol, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-300 font-mono text-xs font-bold"
                  >
                    ✓ {sol}
                  </span>
                ))
              )}
            </div>
          </div>

          <div
            className={`p-3 rounded-r-lg border-l-4 text-xs sm:text-[13px] font-mono leading-relaxed ${
              cur.phase.includes("SOLUTION")
                ? "border-emerald-600 bg-emerald-50/70 text-emerald-950"
                : cur.phase.includes("VIOLATION") || cur.phase.includes("DEAD")
                ? "border-rose-600 bg-rose-50/70 text-rose-950"
                : cur.phase.includes("BACKTRACK")
                ? "border-amber-600 bg-amber-50/70 text-amber-950 font-semibold"
                : "border-blue-600 bg-blue-50/70 text-blue-950"
            }`}
          >
            {cur.desc}
          </div>
        </div>
      </div>

      <VisualizerButtons
        onStart={start}
        onNext={next}
        onAuto={() => setAutoPlay(true)}
        onPause={() => setAutoPlay(false)}
        onReset={reset}
        running={running}
        done={done}
        autoPlay={autoPlay}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   1. Rat in a Maze Visualizer
───────────────────────────────────────── */
const MAZE4 = [
  [1, 0, 0, 0],
  [1, 1, 0, 1],
  [0, 1, 0, 0],
  [0, 1, 1, 1],
];
const MAZE5 = [
  [1, 0, 0, 0, 0],
  [1, 1, 0, 1, 0],
  [0, 1, 0, 0, 0],
  [0, 1, 1, 1, 0],
  [0, 0, 0, 1, 1],
];

function generateMazeSteps(maze) {
  const n = maze.length;
  const steps = [];
  const path = Array.from({ length: n }, () => Array(n).fill(0));
  const visited = Array.from({ length: n }, () => Array(n).fill(false));

  function solve(r, c) {
    if (r < 0 || c < 0 || r >= n || c >= n || maze[r][c] === 0 || visited[r][c]) {
      steps.push({
        r,
        c,
        type: "dead",
        path: JSON.parse(JSON.stringify(path)),
        visited: JSON.parse(JSON.stringify(visited)),
      });
      return false;
    }
    visited[r][c] = true;
    path[r][c] = 1;
    steps.push({
      r,
      c,
      type: "visit",
      path: JSON.parse(JSON.stringify(path)),
      visited: JSON.parse(JSON.stringify(visited)),
    });

    if (r === n - 1 && c === n - 1) {
      steps.push({
        r,
        c,
        type: "solved",
        path: JSON.parse(JSON.stringify(path)),
        visited: JSON.parse(JSON.stringify(visited)),
      });
      return true;
    }
    if (solve(r + 1, c) || solve(r, c + 1)) return true;

    path[r][c] = 0;
    steps.push({
      r,
      c,
      type: "backtrack",
      path: JSON.parse(JSON.stringify(path)),
      visited: JSON.parse(JSON.stringify(visited)),
    });
    return false;
  }
  solve(0, 0);
  return steps;
}

function RatMazeVisualizer() {
  const [size, setSize] = useState(4);
  const maze = size === 4 ? MAZE4 : MAZE5;
  const n = maze.length;
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [running, setRunning] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef(null);

  const reset = () => {
    clearInterval(timerRef.current);
    setSteps([]);
    setStepIdx(-1);
    setRunning(false);
    setAutoPlay(false);
    setDone(false);
  };
  const start = () => {
    const s = generateMazeSteps(maze);
    setSteps(s);
    setStepIdx(0);
    setRunning(true);
    setDone(false);
  };
  const next = () => {
    if (stepIdx < steps.length - 1) {
      const ns = stepIdx + 1;
      setStepIdx(ns);
      if (ns === steps.length - 1) setDone(true);
    }
  };

  useEffect(() => {
    if (autoPlay && running) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            clearInterval(timerRef.current);
            setAutoPlay(false);
            setDone(true);
            return prev;
          }
          return prev + 1;
        });
      }, 300);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [autoPlay, running, steps]);

  const cur = stepIdx >= 0 && steps[stepIdx] ? steps[stepIdx] : null;
  const pathGrid = cur ? cur.path : Array.from({ length: n }, () => Array(n).fill(0));
  const visitedGrid = cur ? cur.visited : Array.from({ length: n }, () => Array(n).fill(false));

  const backtracks = steps.slice(0, stepIdx + 1).filter((s) => s.type === "backtrack").length;
  const visitedCount = steps.slice(0, stepIdx + 1).filter((s) => s.type === "visit").length;

  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
          🐭 Interactive Maze Exploration
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-slate-600 text-xs font-mono font-semibold">Grid:</span>
          {[4, 5].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSize(s);
                reset();
              }}
              className={`px-3 py-1 rounded-lg font-mono font-bold text-xs transition-all cursor-pointer ${
                size === s
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {s} × {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0 w-full items-start">
        {/* Maze Grid Display */}
        <div className="lg:col-span-6 flex flex-col items-center sm:items-start">
          <div
            className="inline-grid gap-1.5 p-3 rounded-xl bg-slate-100 border border-slate-300 shadow-2xs"
            style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
          >
            {maze.map((row, r) =>
              row.map((cell, c) => {
                const isPath = pathGrid[r] && pathGrid[r][c];
                const isVisited = visitedGrid[r] && visitedGrid[r][c];
                const isCurrent = cur && cur.r === r && cur.c === c;
                const isBacktrack = cur && cur.type === "backtrack" && cur.r === r && cur.c === c;
                const isSolved = cur && cur.type === "solved";

                let bg =
                  cell === 0
                    ? "bg-slate-200 border-slate-300 text-slate-500"
                    : "bg-white border-slate-200 text-slate-800";

                if (isPath && isSolved) bg = "bg-emerald-200 border-emerald-500 text-emerald-950 font-bold";
                else if (isCurrent && !isBacktrack)
                  bg = "bg-blue-100 border-blue-500 text-blue-900 ring-2 ring-blue-400 font-bold";
                else if (isBacktrack)
                  bg = "bg-rose-100 border-rose-500 text-rose-800 ring-2 ring-rose-400 font-bold";
                else if (isPath) bg = "bg-emerald-100 border-emerald-500 text-emerald-800 font-bold";
                else if (isVisited) bg = "bg-slate-100 border-slate-300 text-slate-600";

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`w-10 h-10 min-[380px]:w-11 min-[380px]:h-11 sm:w-13 sm:h-13 rounded-lg border flex items-center justify-center font-mono text-xs sm:text-sm transition-all duration-150 ${bg}`}
                  >
                    {r === 0 && c === 0 ? "🐭" : r === n - 1 && c === n - 1 ? "🧀" : cell === 0 ? "█" : ""}
                  </div>
                );
              })
            )}
          </div>

          <div className="flex gap-2.5 sm:gap-4 mt-3 text-[11px] sm:text-xs text-slate-600 flex-wrap font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-500 inline-block" /> Current Head
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-600 inline-block" /> Valid Path
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-500 inline-block" /> Backtrack / Undo
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-300 inline-block" /> Blocked
            </span>
          </div>
        </div>

        {/* State Information */}
        <div className="lg:col-span-6 space-y-3 w-full">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3 border-y border-slate-200 text-xs font-mono">
            <div>
              <span className="text-slate-500 font-medium">STEP:</span>{" "}
              <span className="font-bold text-blue-700">{Math.max(0, stepIdx + 1)} / {steps.length}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">BACKTRACKS (UNDO):</span>{" "}
              <span className="font-bold text-rose-700">{backtracks}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">VISITED:</span>{" "}
              <span className="font-bold text-amber-800">{visitedCount}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">STATE:</span>{" "}
              <span
                className={`font-bold ${
                  cur?.type === "solved"
                    ? "text-emerald-700"
                    : cur?.type === "backtrack"
                    ? "text-rose-700"
                    : "text-slate-900"
                }`}
              >
                {cur ? cur.type.toUpperCase() : "IDLE"}
              </span>
            </div>
          </div>

          {cur && (
            <div
              className={`py-3 px-4 rounded-r-lg border-l-4 my-2 text-xs sm:text-sm font-mono ${
                cur.type === "solved"
                  ? "border-emerald-600 bg-emerald-50/70 text-emerald-950"
                  : cur.type === "backtrack"
                  ? "border-rose-600 bg-rose-50/70 text-rose-950"
                  : "border-blue-600 bg-blue-50/70 text-blue-950"
              }`}
            >
              <p className="text-[11px] text-slate-500 font-semibold mb-0.5 uppercase tracking-wider">
                Position ({cur.r}, {cur.c}) · {cur.type === "backtrack" ? "BACKTRACKING" : cur.type === "solved" ? "COMPLETED" : "EXPLORING"}
              </p>
              <p className="font-bold">
                {cur.type === "visit"
                  ? "▶ CHOICE MADE: Advancing forward into candidate cell"
                  : cur.type === "backtrack"
                  ? "↩ BACKTRACK & UNDO: Hit dead end — unmarking cell (sol[r][c] = 0) and returning to caller"
                  : cur.type === "solved"
                  ? "✓ DESTINATION REACHED: Full valid path established!"
                  : "✗ Dead end hit"}
              </p>
            </div>
          )}

          {done && cur?.type === "solved" && (
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/80 p-4 text-center">
              <p className="text-emerald-900 font-bold text-base">🎉 Maze Path Successfully Found!</p>
              <p className="text-emerald-800 text-xs mt-1 font-mono">
                Exploration finished with {backtracks} backtracks and {visitedCount} cells evaluated.
              </p>
            </div>
          )}
        </div>
      </div>

      <VisualizerButtons
        onStart={start}
        onNext={next}
        onAuto={() => setAutoPlay(true)}
        onPause={() => setAutoPlay(false)}
        onReset={reset}
        running={running}
        done={done}
        autoPlay={autoPlay}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   2. N Queens Visualizer
───────────────────────────────────────── */
function generateNQueensSteps(n) {
  const steps = [];
  const board = Array.from({ length: n }, () => Array(n).fill(0));

  function isSafe(row, col) {
    for (let i = 0; i < row; i++) if (board[i][col]) return false;
    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--)
      if (board[i][j]) return false;
    for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++)
      if (board[i][j]) return false;
    return true;
  }

  let solutions = 0;
  let backtracks = 0;

  function solve(row) {
    if (row === n) {
      solutions++;
      steps.push({
        type: "solved",
        board: JSON.parse(JSON.stringify(board)),
        row,
        col: -1,
        solutions,
        backtracks,
      });
      return;
    }

    for (let col = 0; col < n; col++) {
      steps.push({
        type: "try",
        board: JSON.parse(JSON.stringify(board)),
        row,
        col,
        solutions,
        backtracks,
      });

      if (isSafe(row, col)) {
        board[row][col] = 1;
        steps.push({
          type: "place",
          board: JSON.parse(JSON.stringify(board)),
          row,
          col,
          solutions,
          backtracks,
        });

        solve(row + 1);

        board[row][col] = 0;
        backtracks++;
        steps.push({
          type: "remove",
          board: JSON.parse(JSON.stringify(board)),
          row,
          col,
          solutions,
          backtracks,
        });
      } else {
        steps.push({
          type: "conflict",
          board: JSON.parse(JSON.stringify(board)),
          row,
          col,
          solutions,
          backtracks,
        });
      }
    }
  }
  solve(0);
  return steps;
}

function NQueensVisualizer() {
  const [n, setN] = useState(4);
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [running, setRunning] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef(null);

  const reset = () => {
    clearInterval(timerRef.current);
    setSteps([]);
    setStepIdx(-1);
    setRunning(false);
    setAutoPlay(false);
    setDone(false);
  };
  const start = () => {
    const s = generateNQueensSteps(n);
    setSteps(s);
    setStepIdx(0);
    setRunning(true);
    setDone(false);
  };
  const next = () => {
    if (stepIdx < steps.length - 1) {
      const ns = stepIdx + 1;
      setStepIdx(ns);
      if (ns === steps.length - 1) setDone(true);
    }
  };

  useEffect(() => {
    if (autoPlay && running) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            clearInterval(timerRef.current);
            setAutoPlay(false);
            setDone(true);
            return prev;
          }
          return prev + 1;
        });
      }, 220);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [autoPlay, running, steps]);

  const cur = stepIdx >= 0 && steps[stepIdx] ? steps[stepIdx] : null;
  const board = cur ? cur.board : Array.from({ length: n }, () => Array(n).fill(0));

  function getCellColor(r, c) {
    if (!cur) return (r + c) % 2 === 0 ? "bg-amber-50" : "bg-amber-100/70";
    if (board[r][c] === 1) return "bg-emerald-100 border-emerald-400 text-emerald-950 font-bold";
    if (cur.row === r && cur.col === c) {
      if (cur.type === "conflict") return "bg-rose-200 border-rose-400 text-rose-900";
      if (cur.type === "try") return "bg-blue-100 border-blue-400 text-blue-900";
    }
    return (r + c) % 2 === 0 ? "bg-amber-50" : "bg-amber-100/70";
  }

  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
          ♛ Interactive Chessboard Constraint Satisfaction
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-slate-600 text-xs font-mono font-semibold">Board:</span>
          {[4, 5, 6, 8].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setN(s);
                reset();
              }}
              className={`px-3 py-1 rounded-lg font-mono font-bold text-xs transition-all cursor-pointer ${
                n === s
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {s} × {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0 w-full items-start">
        <div className="lg:col-span-6 flex flex-col items-center sm:items-start">
          <div
            className="inline-grid gap-0.5 p-2 rounded-xl bg-slate-100 border border-slate-300 shadow-2xs"
            style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
          >
            {board.map((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`flex items-center justify-center text-lg sm:text-xl font-bold border border-amber-200/80 transition-all duration-150 rounded-xs ${getCellColor(
                    r,
                    c
                  )}`}
                  style={{
                    width: `${Math.min(48, 220 / n)}px`,
                    height: `${Math.min(48, 220 / n)}px`,
                  }}
                >
                  {cell === 1 ? "♛" : ""}
                </div>
              ))
            )}
          </div>

          <div className="flex gap-2.5 sm:gap-4 mt-3 text-[11px] sm:text-xs text-slate-600 flex-wrap font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Placed Queen
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-400 inline-block" /> Validating Position
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-500 inline-block" /> Constraint Conflict
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3 w-full">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3 border-y border-slate-200 text-xs font-mono">
            <div>
              <span className="text-slate-500 font-medium">STEP:</span>{" "}
              <span className="font-bold text-blue-700">{Math.max(0, stepIdx + 1)} / {steps.length}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">SOLUTIONS:</span>{" "}
              <span className="font-bold text-emerald-700">{cur?.solutions ?? 0}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">BACKTRACKS (UNDO):</span>{" "}
              <span className="font-bold text-rose-700">{cur?.backtracks ?? 0}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">ACTIVE ROW:</span>{" "}
              <span className="font-bold text-amber-800">{cur ? cur.row + 1 : 0}</span>
            </div>
          </div>

          {cur && (
            <div
              className={`py-3 px-4 rounded-r-lg border-l-4 my-2 text-xs sm:text-sm font-mono ${
                cur.type === "place" || cur.type === "solved"
                  ? "border-emerald-600 bg-emerald-50/70 text-emerald-950"
                  : cur.type === "conflict" || cur.type === "remove"
                  ? "border-rose-600 bg-rose-50/70 text-rose-950"
                  : "border-blue-600 bg-blue-50/70 text-blue-950"
              }`}
            >
              <p className="text-[11px] text-slate-500 font-semibold mb-0.5 uppercase tracking-wider">
                Row {cur.row + 1}, Col {cur.col + 1}
              </p>
              <p className="font-bold">
                {cur.type === "place"
                  ? `✓ SAFE: Queen placed at (${cur.row + 1}, ${cur.col + 1})`
                  : cur.type === "conflict"
                  ? `✗ CONFLICT: Position attacked along column or diagonal — pruning`
                  : cur.type === "remove"
                  ? `↩ UNCHOOSE: Removing queen from (${cur.row + 1}, ${cur.col + 1}) & backtracking`
                  : cur.type === "solved"
                  ? `🎉 Solution #${cur.solutions} successfully found!`
                  : `? Trying candidate column ${cur.col + 1}`}
              </p>
            </div>
          )}
        </div>
      </div>

      <VisualizerButtons
        onStart={start}
        onNext={next}
        onAuto={() => setAutoPlay(true)}
        onPause={() => setAutoPlay(false)}
        onReset={reset}
        running={running}
        done={done}
        autoPlay={autoPlay}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   3. Sudoku Visualizer
───────────────────────────────────────── */
const SUDOKU_PUZZLE = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9],
];

function generateSudokuSteps(puzzle) {
  const board = puzzle.map((r) => [...r]);
  const steps = [];
  let backtracks = 0;

  function isValid(r, c, num) {
    for (let i = 0; i < 9; i++) if (board[r][i] === num || board[i][c] === num) return false;
    const br = Math.floor(r / 3) * 3,
      bc = Math.floor(c / 3) * 3;
    for (let i = br; i < br + 3; i++)
      for (let j = bc; j < bc + 3; j++) if (board[i][j] === num) return false;
    return true;
  }

  function solve() {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === 0) {
          for (let num = 1; num <= 9; num++) {
            steps.push({
              board: board.map((row) => [...row]),
              r,
              c,
              num,
              type: "try",
              backtracks,
            });
            if (isValid(r, c, num)) {
              board[r][c] = num;
              steps.push({
                board: board.map((row) => [...row]),
                r,
                c,
                num,
                type: "place",
                backtracks,
              });
              if (solve()) return true;
              board[r][c] = 0;
              backtracks++;
              steps.push({
                board: board.map((row) => [...row]),
                r,
                c,
                num,
                type: "backtrack",
                backtracks,
              });
            }
          }
          return false;
        }
      }
    }
    steps.push({
      board: board.map((row) => [...row]),
      r: -1,
      c: -1,
      num: 0,
      type: "solved",
      backtracks,
    });
    return true;
  }
  solve();
  return steps;
}

function SudokuVisualizer() {
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [running, setRunning] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const [done, setDone] = useState(false);
  const timerRef = useRef(null);
  const fixed = SUDOKU_PUZZLE.map((r) => r.map((c) => c !== 0));

  const reset = () => {
    clearInterval(timerRef.current);
    setSteps([]);
    setStepIdx(-1);
    setRunning(false);
    setAutoPlay(false);
    setDone(false);
  };
  const start = () => {
    const s = generateSudokuSteps(SUDOKU_PUZZLE);
    setSteps(s);
    setStepIdx(0);
    setRunning(true);
    setDone(false);
  };
  const next = () => {
    if (stepIdx < steps.length - 1) {
      const ns = stepIdx + 1;
      setStepIdx(ns);
      if (ns === steps.length - 1) setDone(true);
    }
  };

  useEffect(() => {
    if (autoPlay && running) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            clearInterval(timerRef.current);
            setAutoPlay(false);
            setDone(true);
            return prev;
          }
          return prev + 1;
        });
      }, 50);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [autoPlay, running, steps]);

  const cur = stepIdx >= 0 && steps[stepIdx] ? steps[stepIdx] : null;
  const board = cur ? cur.board : SUDOKU_PUZZLE.map((r) => [...r]);

  function getCellStyle(r, c) {
    if (fixed[r][c]) return "bg-slate-100 text-slate-900 font-extrabold";
    if (!cur) return "bg-white text-slate-700";
    if (cur.r === r && cur.c === c) {
      if (cur.type === "place") return "bg-emerald-100 text-emerald-800 font-bold";
      if (cur.type === "try") return "bg-blue-100 text-blue-900 font-bold";
      if (cur.type === "backtrack") return "bg-rose-100 text-rose-800 font-bold";
    }
    if (board[r][c] !== 0 && !fixed[r][c]) return "bg-blue-50/70 text-blue-800 font-semibold";
    return "bg-white text-slate-700";
  }

  return (
    <div className="w-full my-6">
      <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono mb-4">
        🔢 Interactive 9×9 Sudoku Constraint Propagation
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0 w-full items-start">
        <div className="lg:col-span-6 flex flex-col items-center sm:items-start">
          <div className="inline-grid gap-0 border-2 border-slate-800 bg-slate-800 rounded-lg overflow-hidden shadow-2xs">
            {board.map((row, r) => (
              <div key={r} className="flex">
                {row.map((cell, c) => (
                  <div
                    key={c}
                    className={`w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 sm:w-9 sm:h-9 flex items-center justify-center text-xs sm:text-sm font-mono transition-all duration-75 ${getCellStyle(
                      r,
                      c
                    )}
                    ${c % 3 === 2 && c < 8 ? "border-r-2 border-slate-800" : "border-r border-slate-200"}
                    ${r % 3 === 2 && r < 8 ? "border-b-2 border-slate-800" : "border-b border-slate-200"}`}
                  >
                    {cell !== 0 ? cell : ""}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="flex gap-2.5 sm:gap-4 mt-3 text-[11px] sm:text-xs text-slate-600 flex-wrap font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-200 border border-slate-400 inline-block" /> Initial Given
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-300 inline-block" /> Testing Digit
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-400 inline-block" /> Valid Placement
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-400 inline-block" /> Backtrack & Reset
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3 w-full">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-3 border-y border-slate-200 text-xs font-mono">
            <div>
              <span className="text-slate-500 font-medium">STEP:</span>{" "}
              <span className="font-bold text-blue-700">{Math.max(0, stepIdx + 1)} / {steps.length}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">BACKTRACKS (UNDO):</span>{" "}
              <span className="font-bold text-rose-700">{cur?.backtracks ?? 0}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">CANDIDATE:</span>{" "}
              <span className="font-bold text-amber-800">{cur?.num || "-"}</span>
            </div>
            <div>
              <span className="text-slate-500 font-medium">STATUS:</span>{" "}
              <span
                className={`font-bold ${
                  cur?.type === "solved"
                    ? "text-emerald-700"
                    : cur?.type === "backtrack"
                    ? "text-rose-700"
                    : "text-slate-900"
                }`}
              >
                {cur?.type?.toUpperCase() ?? "IDLE"}
              </span>
            </div>
          </div>

          {cur && (
            <div
              className={`py-3 px-4 rounded-r-lg border-l-4 my-2 text-xs sm:text-sm font-mono ${
                cur.type === "place" || cur.type === "solved"
                  ? "border-emerald-600 bg-emerald-50/70 text-emerald-950"
                  : cur.type === "backtrack"
                  ? "border-rose-600 bg-rose-50/70 text-rose-950"
                  : "border-blue-600 bg-blue-50/70 text-blue-950"
              }`}
            >
              <p className="text-[11px] text-slate-500 font-semibold mb-0.5 uppercase tracking-wider">
                Cell ({cur.r + 1}, {cur.c + 1})
              </p>
              <p className="font-bold">
                {cur.type === "place"
                  ? `✓ Placed digit ${cur.num} into row ${cur.r + 1}, col ${cur.c + 1}`
                  : cur.type === "backtrack"
                  ? `↩ Conflict encountered — resetting cell (${cur.r + 1}, ${cur.c + 1}) back to 0`
                  : cur.type === "solved"
                  ? "🎉 Complete Sudoku solution found!"
                  : `? Testing candidate digit ${cur.num} in empty cell`}
              </p>
            </div>
          )}
        </div>
      </div>

      <VisualizerButtons
        onStart={start}
        onNext={next}
        onAuto={() => setAutoPlay(true)}
        onPause={() => setAutoPlay(false)}
        onReset={reset}
        running={running}
        done={done}
        autoPlay={autoPlay}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   4. Subsets Visualizer
───────────────────────────────────────── */
function SubsetsVisualizer() {
  const [arr] = useState([1, 2, 3]);
  const [subsets, setSubsets] = useState([]);
  const [current, setCurrent] = useState([]);
  const [step, setStep] = useState(0);
  const stepsRef = useRef([]);

  const generateSteps = () => {
    const steps = [];
    function bt(idx, path) {
      steps.push({ path: [...path], idx, type: "add" });
      for (let i = idx; i < arr.length; i++) {
        path.push(arr[i]);
        bt(i + 1, path);
        path.pop();
        steps.push({ path: [...path], idx: i, type: "back" });
      }
    }
    bt(0, []);
    return steps;
  };

  const start = () => {
    const s = generateSteps();
    stepsRef.current = s;
    setStep(0);
    setSubsets([]);
    setCurrent([]);
  };

  const next = () => {
    if (step >= stepsRef.current.length) return;
    const s = stepsRef.current[step];
    if (s.type === "add")
      setSubsets((prev) => {
        const key = JSON.stringify(s.path);
        if (!prev.find((p) => JSON.stringify(p) === key)) return [...prev, s.path];
        return prev;
      });
    setCurrent(s.path);
    setStep((p) => p + 1);
  };

  const reset = () => {
    stepsRef.current = [];
    setStep(0);
    setSubsets([]);
    setCurrent([]);
  };

  return (
    <div className="w-full my-6">
      <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono mb-4">
        ⊆ Binary Decision Tree (Include / Exclude)
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0 w-full items-start">
        {/* SVG Decision Tree in Crisp Light Theme */}
        <div className="lg:col-span-6">
          <p className="text-slate-600 text-xs sm:text-sm mb-1.5 font-mono">
            Input Set: <span className="font-bold text-slate-900">[{arr.join(", ")}]</span>
          </p>
          <p className="text-slate-600 text-xs sm:text-sm mb-3 font-mono">
            Active Exploration Path:{" "}
            <span className="font-bold text-blue-700 font-mono">
              [{current.join(", ")}]
            </span>
          </p>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl overflow-x-auto shadow-2xs">
            <svg viewBox="0 0 300 280" className="w-full max-w-[320px] sm:max-w-sm mx-auto">
              {/* Root */}
              <rect x="110" y="5" width="80" height="28" rx="6" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
              <text x="150" y="23" textAnchor="middle" fill="#0f172a" fontSize="11" fontFamily="monospace" fontWeight="bold">
                [ ]
              </text>
              {/* Level 1 */}
              <line x1="150" y1="33" x2="75" y2="68" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="150" y1="33" x2="225" y2="68" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="100" y="56" fill="#2563eb" fontSize="9" fontWeight="bold">
                +1
              </text>
              <text x="195" y="56" fill="#64748b" fontSize="9" fontWeight="bold">
                skip
              </text>

              <rect x="35" y="68" width="80" height="28" rx="6" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
              <text x="75" y="86" textAnchor="middle" fill="#1e3a8a" fontSize="11" fontFamily="monospace" fontWeight="bold">
                [1]
              </text>
              <rect x="185" y="68" width="80" height="28" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="225" y="86" textAnchor="middle" fill="#475569" fontSize="11" fontFamily="monospace" fontWeight="bold">
                [ ]
              </text>

              {/* Level 2 */}
              <line x1="75" y1="96" x2="40" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="75" y1="96" x2="110" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="225" y1="96" x2="190" y2="130" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="225" y1="96" x2="260" y2="130" stroke="#94a3b8" strokeWidth="1.5" />

              <text x="48" y="120" fill="#2563eb" fontSize="8" fontWeight="bold">+2</text>
              <text x="102" y="120" fill="#64748b" fontSize="8" fontWeight="bold">skip</text>
              <text x="195" y="120" fill="#2563eb" fontSize="8" fontWeight="bold">+2</text>
              <text x="252" y="120" fill="#64748b" fontSize="8" fontWeight="bold">skip</text>

              {[
                { x: 5, y: 130, label: "[1,2]" },
                { x: 80, y: 130, label: "[1]" },
                { x: 155, y: 130, label: "[2]" },
                { x: 230, y: 130, label: "[ ]" },
              ].map(({ x, y, label }, i) => (
                <g key={i}>
                  <rect x={x} y={y} width="70" height="26" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
                  <text x={x + 35} y={y + 17} textAnchor="middle" fill="#0f172a" fontSize="10" fontFamily="monospace" fontWeight="bold">
                    {label}
                  </text>
                </g>
              ))}

              {/* Level 3 Leaves */}
              {[
                { x: 5, lx: 20, label: "[1,2,3]", px: 40, py: 156 },
                { x: 45, lx: 60, label: "[1,2]", px: 80, py: 156 },
                { x: 87, lx: 102, label: "[1,3]", px: 120, py: 156 },
                { x: 130, lx: 145, label: "[1]", px: 155, py: 156 },
                { x: 155, lx: 170, label: "[2,3]", px: 190, py: 156 },
                { x: 197, lx: 212, label: "[2]", px: 225, py: 156 },
                { x: 222, lx: 237, label: "[3]", px: 260, py: 156 },
                { x: 260, lx: 275, label: "[ ]", px: 265, py: 156 },
              ].map(({ x, lx, label, px, py }, i) => (
                <g key={i}>
                  <line x1={px} y1={py} x2={lx} y2={py + 34} stroke="#cbd5e1" strokeWidth="1" />
                  <rect x={x} y={py + 34} width={label.length * 7 + 8} height="24" rx="5" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1.5" />
                  <text x={lx} y={py + 50} textAnchor="middle" fill="#15803d" fontSize="9" fontFamily="monospace" fontWeight="bold">
                    {label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Subsets Collection */}
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-slate-200">
            <span className="text-slate-700 text-xs sm:text-sm font-semibold">
              Discovered Subsets ({subsets.length} / 8):
            </span>
            <span className="text-[11px] font-mono text-slate-500 font-bold">2³ = 8 TOTAL</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {subsets.map((s, i) => (
              <div
                key={i}
                className="rounded-lg px-3 py-2 font-mono text-xs text-emerald-800 bg-emerald-50 border border-emerald-300 text-center font-bold shadow-2xs"
              >
                [{s.join(", ")}]
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={start}
              className="cursor-pointer inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-black font-mono active:scale-[0.98]"
            >
              ▶ Start
            </button>
            <button
              type="button"
              onClick={next}
              disabled={stepsRef.current.length === 0 || step >= stepsRef.current.length}
              className="cursor-pointer inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 shadow-2xs transition-all hover:border-slate-400 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-mono active:scale-[0.98]"
            >
              ❯ Next Step
            </button>
            <button
              type="button"
              onClick={reset}
              className="cursor-pointer inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 shadow-2xs transition-all hover:border-slate-400 hover:bg-slate-100 font-mono active:scale-[0.98]"
            >
              ↺ Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   5. Permutations Visualizer
───────────────────────────────────────── */
function PermutationsVisualizer() {
  const [input] = useState("ABC");
  const [perms, setPerms] = useState([]);
  const [current, setCurrent] = useState([]);
  const stepsRef = useRef([]);
  const [step, setStep] = useState(0);

  const generateSteps = () => {
    const steps = [];
    const arr = input.split("");
    function bt(start) {
      if (start === arr.length) {
        steps.push({ arr: [...arr], type: "result", swap: null });
        return;
      }
      for (let i = start; i < arr.length; i++) {
        steps.push({ arr: [...arr], type: "swap", swap: [start, i] });
        [arr[start], arr[i]] = [arr[i], arr[start]];
        bt(start + 1);
        [arr[start], arr[i]] = [arr[i], arr[start]];
        steps.push({ arr: [...arr], type: "unswap", swap: [start, i] });
      }
    }
    bt(0);
    return steps;
  };

  const start = () => {
    const s = generateSteps();
    stepsRef.current = s;
    setStep(0);
    setPerms([]);
    setCurrent([]);
  };

  const next = () => {
    if (step >= stepsRef.current.length) return;
    const s = stepsRef.current[step];
    setCurrent(s.arr);
    if (s.type === "result") setPerms((prev) => [...prev, s.arr.join("")]);
    setStep((p) => p + 1);
  };

  const reset = () => {
    stepsRef.current = [];
    setStep(0);
    setPerms([]);
    setCurrent([]);
  };

  return (
    <div className="w-full my-6">
      <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono mb-4">
        🔄 Swap & Backtrack Permutations Trace
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0 w-full items-start">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-slate-600 text-xs sm:text-sm font-mono">
            Source String: <span className="font-bold text-slate-900">{input}</span>
          </p>

          <div className="flex gap-2.5">
            {(current.length ? current : input.split("")).map((ch, i) => (
              <div
                key={i}
                className="w-12 h-12 rounded-xl bg-white border-2 border-slate-300 flex items-center justify-center font-mono font-extrabold text-slate-900 text-lg shadow-2xs"
              >
                {ch}
              </div>
            ))}
          </div>

          <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
            Total unique permutations: <span className="font-mono font-bold text-blue-700">3! = 6</span>.
            At each recursive depth, an element is swapped forward, the suffix is explored, and then swapped back (unchoose).
          </p>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={start}
              className="cursor-pointer inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-semibold text-white shadow-2xs transition-all hover:bg-black font-mono active:scale-[0.98]"
            >
              ▶ Start
            </button>
            <button
              type="button"
              onClick={next}
              disabled={stepsRef.current.length === 0 || step >= stepsRef.current.length}
              className="cursor-pointer inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 shadow-2xs transition-all hover:border-slate-400 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed font-mono active:scale-[0.98]"
            >
              ❯ Next Step
            </button>
            <button
              type="button"
              onClick={reset}
              className="cursor-pointer inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-700 shadow-2xs transition-all hover:border-slate-400 hover:bg-slate-100 font-mono active:scale-[0.98]"
            >
              ↺ Reset
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-slate-200">
            <span className="text-slate-700 text-xs sm:text-sm font-semibold">
              Generated Permutations ({perms.length} / 6):
            </span>
            <span className="text-[11px] font-mono text-slate-500 font-bold">3! = 6 TOTAL</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {perms.map((p, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-lg py-2 font-mono text-sm font-bold text-slate-900 text-center shadow-2xs"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   6. Curated Code Strings
───────────────────────────────────────── */
const CODE_GENERIC_TEMPLATE = `void backtrack(State current, Choices choices) {

    // BASE CASE — solution found or constraints satisfied
    if (isSolution(current)) {
        recordSolution(current);
        return;
    }

    // Try each candidate choice
    for each choice in choices(current) {

        if (isValid(current, choice)) {

            // 1. CHOOSE — apply choice, mutate current state
            applyChoice(current, choice);

            // 2. EXPLORE — recurse forward with updated state
            backtrack(current, choices);

            // 3. UNCHOOSE — undo choice, restore previous state
            undoChoice(current, choice);
        }
    }
}`;

const CODE_MAZE_ALL_PATHS = `#include <stdio.h>

#define N 4
int maze[N][N] = {
    {1,0,0,0},
    {1,1,0,1},
    {0,1,0,0},
    {0,1,1,1}
};
int sol[N][N] = {0};

int isSafe(int r, int c) {
    return r>=0 && c>=0 && r<N && c<N && maze[r][c]==1 && sol[r][c]==0;
}

void solveMaze(int r, int c) {
    // BASE CASE — reached destination
    if (r == N-1 && c == N-1) {
        sol[r][c] = 1;
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++)
                printf("%d ", sol[i][j]);
            printf("\\n");
        }
        printf("\\n");
        sol[r][c] = 0; // backtrack to find alternate paths
        return;
    }

    if (!isSafe(r, c)) return;

    // CHOOSE
    sol[r][c] = 1;

    // EXPLORE — try moving right and down
    solveMaze(r+1, c);
    solveMaze(r, c+1);

    // UNCHOOSE — backtrack
    sol[r][c] = 0;
}

int main() {
    solveMaze(0, 0);
    return 0;
}`;

const CODE_RAT_IN_MAZE = `#include <stdio.h>
#define N 4

int maze[N][N] = {
    {1,0,0,0},
    {1,1,0,1},
    {0,1,0,0},
    {0,1,1,1}
};
int sol[N][N] = {0};

int isSafe(int r, int c) {
    return (r >= 0 && r < N && c >= 0 && c < N &&
            maze[r][c] == 1 && sol[r][c] == 0);
}

int solveMaze(int r, int c) {
    if (r == N-1 && c == N-1 && maze[r][c] == 1) {
        sol[r][c] = 1;
        return 1;  // single solution found
    }

    if (isSafe(r, c)) {
        sol[r][c] = 1;  // CHOOSE

        if (solveMaze(r+1, c)) return 1;  // move down
        if (solveMaze(r, c+1)) return 1;  // move right

        sol[r][c] = 0;  // UNCHOOSE — backtrack!
        return 0;
    }
    return 0;
}

void printSol() {
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++)
            printf("%d ", sol[i][j]);
        printf("\\n");
    }
}

int main() {
    if (solveMaze(0, 0)) printSol();
    else printf("No solution exists\\n");
    return 0;
}`;

const CODE_NQUEENS = `#include <stdio.h>
#define N 8

int board[N][N] = {0};

int isSafe(int row, int col) {
    // Check column above
    for (int i = 0; i < row; i++)
        if (board[i][col]) return 0;

    // Check upper-left diagonal
    for (int i=row-1, j=col-1; i>=0 && j>=0; i--, j--)
        if (board[i][j]) return 0;

    // Check upper-right diagonal
    for (int i=row-1, j=col+1; i>=0 && j<N; i--, j++)
        if (board[i][j]) return 0;

    return 1;  // safe!
}

int solutions = 0;

void solveNQueens(int row) {
    if (row == N) {
        solutions++;
        return;
    }

    for (int col = 0; col < N; col++) {
        if (isSafe(row, col)) {
            board[row][col] = 1;      // CHOOSE — place queen

            solveNQueens(row + 1);    // EXPLORE

            board[row][col] = 0;      // UNCHOOSE — remove queen
        }
    }
}

int main() {
    solveNQueens(0);
    printf("Total solutions for %d-Queens: %d\\n", N, solutions);
    return 0;
}`;

const CODE_SUDOKU = `#include <stdio.h>
#define N 9

int board[N][N] = {
    {5,3,0,0,7,0,0,0,0}, {6,0,0,1,9,5,0,0,0},
    {0,9,8,0,0,0,0,6,0}, {8,0,0,0,6,0,0,0,3},
    {4,0,0,8,0,3,0,0,1}, {7,0,0,0,2,0,0,0,6},
    {0,6,0,0,0,0,2,8,0}, {0,0,0,4,1,9,0,0,5},
    {0,0,0,0,8,0,0,7,9}
};

int isValid(int r, int c, int num) {
    for (int i = 0; i < N; i++)
        if (board[r][i] == num || board[i][c] == num) return 0;

    int br = (r/3)*3, bc = (c/3)*3;
    for (int i = br; i < br+3; i++)
        for (int j = bc; j < bc+3; j++)
            if (board[i][j] == num) return 0;

    return 1;
}

int solveSudoku() {
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            if (board[r][c] == 0) {
                for (int num = 1; num <= 9; num++) {
                    if (isValid(r, c, num)) {
                        board[r][c] = num;       // CHOOSE

                        if (solveSudoku()) return 1;  // EXPLORE

                        board[r][c] = 0;         // UNCHOOSE
                    }
                }
                return 0;  // backtrack
            }
        }
    }
    return 1;  // all cells filled
}

int main() {
    if (solveSudoku()) {
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++)
                printf("%d ", board[i][j]);
            printf("\\n");
        }
    }
    return 0;
}`;

const CODE_SUBSETS = `#include <stdio.h>

void subsets(int arr[], int n, int subset[], int subLen, int idx) {
    if (idx == n) {
        printf("{ ");
        for (int i = 0; i < subLen; i++)
            printf("%d ", subset[i]);
        printf("}\\n");
        return;
    }

    // CHOICE 1: INCLUDE arr[idx]
    subset[subLen] = arr[idx];
    subsets(arr, n, subset, subLen + 1, idx + 1);

    // CHOICE 2: EXCLUDE arr[idx]
    subsets(arr, n, subset, subLen, idx + 1);
}

int main() {
    int arr[] = {1, 2, 3};
    int subset[10];
    subsets(arr, 3, subset, 0, 0);
    return 0;
}`;

const CODE_PERMUTATIONS = `#include <stdio.h>
#include <string.h>

void swap(char* a, char* b) { char t = *a; *a = *b; *b = t; }

void permute(char arr[], int start, int n) {
    if (start == n) {
        printf("%s\\n", arr);
        return;
    }

    for (int i = start; i < n; i++) {
        swap(&arr[start], &arr[i]);   // CHOOSE
        permute(arr, start + 1, n);   // EXPLORE
        swap(&arr[start], &arr[i]);   // UNCHOOSE
    }
}

int main() {
    char arr[] = "ABC";
    permute(arr, 0, strlen(arr));
    return 0;
}`;

const CODE_COMBINATION_SUM = `#include <stdio.h>

int candidates[] = {2, 3, 6, 7};
int n = 4;
int target = 7;
int current[100];
int depth = 0;

void combinationSum(int start, int remaining) {
    if (remaining == 0) {
        printf("[ ");
        for (int i = 0; i < depth; i++) printf("%d ", current[i]);
        printf("]\\n");
        return;
    }

    for (int i = start; i < n; i++) {
        if (candidates[i] > remaining) continue;  // PRUNE

        current[depth++] = candidates[i];               // CHOOSE
        combinationSum(i, remaining - candidates[i]);    // EXPLORE (allow reuse)
        depth--;                                        // UNCHOOSE
    }
}

int main() {
    combinationSum(0, target);
    return 0;
}`;

const CODE_WORD_SEARCH = `#include <stdio.h>
#include <string.h>
#include <stdbool.h>

#define ROWS 4
#define COLS 4

char board[ROWS][COLS] = {
    {'A','B','C','E'},
    {'S','F','C','S'},
    {'A','D','E','E'},
    {'A','B','C','E'}
};
bool visited[ROWS][COLS] = {false};

int dr[] = {-1, 1, 0, 0};
int dc[] = {0, 0, -1, 1};

bool dfs(int r, int c, char* word, int idx) {
    if (idx == strlen(word)) return true;

    if (r<0||r>=ROWS||c<0||c>=COLS||visited[r][c]||board[r][c]!=word[idx])
        return false;

    visited[r][c] = true;  // CHOOSE

    for (int d = 0; d < 4; d++) {
        if (dfs(r+dr[d], c+dc[d], word, idx+1)) {
            visited[r][c] = false;
            return true;
        }
    }

    visited[r][c] = false;  // UNCHOOSE
    return false;
}

bool wordSearch(char* word) {
    for (int r = 0; r < ROWS; r++)
        for (int c = 0; c < COLS; c++)
            if (dfs(r, c, word, 0)) return true;
    return false;
}

int main() {
    printf("ABCCED: %s\\n", wordSearch("ABCCED") ? "Found" : "Not found");
    return 0;
}`;

const CODE_GRAPH_COLORING = `#include <stdio.h>
#define V 4
#define m 3  // number of colors

int graph[V][V] = {
    {0,1,1,1},
    {1,0,1,0},
    {1,1,0,1},
    {1,0,1,0}
};
int color[V] = {0};
char* colorNames[] = {"Red", "Green", "Blue"};

int isSafe(int vertex, int c) {
    for (int i = 0; i < V; i++)
        if (graph[vertex][i] && color[i] == c) return 0;
    return 1;
}

int graphColor(int vertex) {
    if (vertex == V) {
        for (int i = 0; i < V; i++)
            printf("Vertex %d: %s\\n", i+1, colorNames[color[i]-1]);
        return 1;
    }

    for (int c = 1; c <= m; c++) {
        if (isSafe(vertex, c)) {
            color[vertex] = c;          // CHOOSE

            if (graphColor(vertex + 1)) // EXPLORE
                return 1;

            color[vertex] = 0;          // UNCHOOSE
        }
    }
    return 0;
}

int main() {
    if (!graphColor(0))
        printf("No solution with %d colors\\n", m);
    return 0;
}`;

const CODE_KNIGHTS_TOUR = `#include <stdio.h>
#define N 5

int board[N][N];
int dx[] = {2,1,-1,-2,-2,-1,1,2};
int dy[] = {1,2,2,1,-1,-2,-2,-1};

int isSafe(int x, int y) {
    return x>=0 && y>=0 && x<N && y<N && board[x][y]==-1;
}

int knightTour(int x, int y, int moveNum) {
    if (moveNum == N*N) return 1;

    for (int i = 0; i < 8; i++) {
        int nx = x + dx[i];
        int ny = y + dy[i];

        if (isSafe(nx, ny)) {
            board[nx][ny] = moveNum; // CHOOSE

            if (knightTour(nx, ny, moveNum+1)) return 1; // EXPLORE

            board[nx][ny] = -1;      // UNCHOOSE
        }
    }
    return 0;
}

int main() {
    for (int i=0; i<N; i++) for (int j=0; j<N; j++) board[i][j]=-1;
    board[0][0] = 0;

    if (knightTour(0, 0, 1)) {
        for (int i=0; i<N; i++) {
            for (int j=0; j<N; j++) printf("%3d", board[i][j]);
            printf("\\n");
        }
    } else printf("No solution\\n");
    return 0;
}`;

/* ─────────────────────────────────────────
   7. Quiz Dataset & Component
───────────────────────────────────────── */
const questions = [
  {
    question: "What is the key difference between Recursion and Backtracking?",
    options: [
      "Backtracking uses loops",
      "Backtracking undoes choices when they lead to dead ends",
      "Recursion is faster",
      "Backtracking doesn't use a call stack",
    ],
    answer: "Backtracking undoes choices when they lead to dead ends",
    explanation:
      "Backtracking = Recursion + Choice + Undo. When a path doesn't lead to a valid solution, we undo the last choice (backtrack) and attempt an alternate branch.",
  },
  {
    question: "What is the time complexity of generating all subsets of n elements?",
    options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n!)"],
    answer: "O(2ⁿ)",
    explanation:
      "Each element has 2 choices — include or exclude. With n elements, the total number of subsets is 2ⁿ.",
  },
  {
    question: "What is the minimum number of queens that can attack a 4×4 board with exactly 2 solutions?",
    options: ["2", "3", "4", "5"],
    answer: "4",
    explanation:
      "The 4-Queens problem has exactly 2 non-attacking solutions for placing 4 queens on a 4×4 board.",
  },
  {
    question: "In backtracking, 'pruning' means:",
    options: [
      "Cutting tree branches",
      "Skipping paths that cannot lead to a solution",
      "Removing duplicate results",
      "Sorting the candidates",
    ],
    answer: "Skipping paths that cannot lead to a solution",
    explanation:
      "Pruning is the optimization of cutting off exploration of a subtree as soon as constraint violations prove no solution can be formed.",
  },
  {
    question: "What is the time complexity of generating all permutations of n elements?",
    options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n!)"],
    answer: "O(n!)",
    explanation:
      "There are n! permutations of n distinct elements. Position 1 has n choices, position 2 has n-1 choices, etc., yielding n! total leaves.",
  },
  {
    question: "The 'state space tree' in backtracking represents:",
    options: [
      "A binary tree",
      "All possible choices and their outcomes at each decision point",
      "The call stack",
      "Memory layout",
    ],
    answer: "All possible choices and their outcomes at each decision point",
    explanation:
      "The state space tree maps all potential decisions as branches. Backtracking explores this tree using depth-first search with pruning.",
  },
  {
    question: "What is the worst case time complexity of solving Sudoku by backtracking?",
    options: ["O(9!)", "O(9⁸¹)", "O(9^81)", "O(81!)"],
    answer: "O(9^81)",
    explanation:
      "In the theoretical worst case, each of the 81 cells could branch across 9 digits → O(9^81). Pruning reduces this radically in practice.",
  },
  {
    question: "Which of these is NOT a backtracking problem?",
    options: ["N-Queens", "Sudoku", "Binary Search", "Rat in a Maze"],
    answer: "Binary Search",
    explanation:
      "Binary Search is a divide-and-conquer search that eliminates half the space per iteration without branching and unchoosing.",
  },
  {
    question: "In the Rat in a Maze problem, backtracking occurs when:",
    options: [
      "The rat reaches the exit",
      "All cells are visited",
      "No valid move exists from current position",
      "The maze is unsolvable",
    ],
    answer: "No valid move exists from current position",
    explanation:
      "When the rat gets stuck (all adjacent cells are blocked, visited, or out of bounds), it undoes its step and attempts alternate paths.",
  },
  {
    question: "What does 'unchoose' mean in the backtracking template?",
    options: [
      "Delete the variable",
      "Mark cell as unvisited",
      "Undo the last choice to restore previous state",
      "Skip to next iteration",
    ],
    answer: "Undo the last choice to restore previous state",
    explanation:
      "The fundamental backtracking invariant is Choose → Explore → Unchoose. 'Unchoose' reverts state mutations so sibling branches remain unaffected.",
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
      pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-800" : "text-rose-700";
    return (
      <div className="text-center py-8 sm:py-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="text-4xl sm:text-5xl mb-3">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
        <SectionMarker>TEST COMPLETE</SectionMarker>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2">
          Assessment Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {questions.length} correct answers
        </p>
        {pct < 80 && (
          <p className="text-slate-700 mb-6 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
            Review the sections above and retake the quiz — aim for 80%+ to master Backtracking!
          </p>
        )}
        <button
          type="button"
          onClick={restart}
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
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-700 text-xs whitespace-nowrap font-mono font-semibold">
          {current + 1} / {questions.length}
        </span>
      </div>

      <p className="text-xs text-blue-700 font-bold mb-2 tracking-wider uppercase font-mono">
        QUESTION {current + 1}
      </p>
      <h3 className="text-base sm:text-lg lg:text-xl text-slate-900 mb-5 leading-relaxed font-bold">
        {q.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        {q.options.map((opt, i) => {
          let style = "border-slate-200 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50/40";
          let badgeStyle = "border-slate-300 bg-slate-100 text-slate-700";

          if (selected) {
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
              onClick={() => choose(opt)}
              disabled={!!selected}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 text-xs sm:text-sm font-medium min-h-[50px] ${style} ${
                !selected ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono transition-colors ${badgeStyle}`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 mb-5 font-mono text-xs leading-relaxed">
          <p className="text-slate-800">
            <span
              className={`font-bold mr-2 ${
                selected === q.answer ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
            </span>
            {q.explanation}
          </p>
        </div>
      )}

      {selected && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
            className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black font-mono active:scale-[0.98]"
          >
            <span>{current + 1 < questions.length ? "Next Question →" : "See Results 🏆"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   8. Interview, LeetCode & Revision Datasets
───────────────────────────────────────── */
const JUMP_LINKS = [
  ["Core Concept", "#what"],
  ["Paradigm Loop", "#loop"],
  ["Template", "#template"],
  ["Rat in Maze", "#maze"],
  ["N-Queens", "#nqueens"],
  ["Sudoku", "#sudoku"],
  ["Subsets", "#subsets"],
  ["Permutations", "#permutations"],
  ["Combination Sum", "#combsum"],
  ["Word Search", "#wordsearch"],
  ["Graph Coloring", "#coloring"],
  ["Knight's Tour", "#knights"],
  ["Complexity", "#complexity"],
  ["Vs Recursion", "#vs"],
  ["Pitfalls", "#mistakes"],
  ["Quiz", "#quiz"],
  ["Interview", "#interview"],
  ["LeetCode", "#leetcode"],
];

const INTERVIEW_DATA = [
  [1, "Solve N-Queens and print all non-attacking placements", "n-queens"],
  [2, "Solve 9×9 Sudoku using backtracking", "sudoku-solver"],
  [3, "Find all paths in a maze (Rat in a Maze)", null],
  [4, "Generate all subsets / Power Set of an array", "subsets"],
  [5, "Generate all permutations of a string or array", "permutations"],
  [6, "Combination Sum — find all combinations that sum to target", "combination-sum"],
  [7, "Word Search — find string in 2D character matrix", "word-search"],
  [8, "Generate all valid parentheses combinations for n pairs", "generate-parentheses"],
  [9, "Solve the graph m-coloring problem", null],
  [10, "Find Hamiltonian path / Knight's Tour on a chessboard", null],
];

const LEETCODE_DATA = [
  { num: 78, title: "Subsets", diff: "Medium", tag: "Backtracking", slug: "subsets" },
  { num: 46, title: "Permutations", diff: "Medium", tag: "Backtracking", slug: "permutations" },
  { num: 39, title: "Combination Sum", diff: "Medium", tag: "Backtracking", slug: "combination-sum" },
  { num: 79, title: "Word Search", diff: "Medium", tag: "DFS + Backtracking", slug: "word-search" },
  { num: 51, title: "N-Queens", diff: "Hard", tag: "Backtracking", slug: "n-queens" },
  { num: 131, title: "Palindrome Partitioning", diff: "Medium", tag: "Backtracking", slug: "palindrome-partitioning" },
  { num: 93, title: "Restore IP Addresses", diff: "Medium", tag: "Backtracking", slug: "restore-ip-addresses" },
  { num: 17, title: "Letter Combinations of a Phone Number", diff: "Medium", tag: "Backtracking", slug: "letter-combinations-of-a-phone-number" },
  { num: 22, title: "Generate Parentheses", diff: "Medium", tag: "Backtracking", slug: "generate-parentheses" },
  { num: 40, title: "Combination Sum II", diff: "Medium", tag: "Backtracking", slug: "combination-sum-ii" },
];

const REVISION_DATA = [
  "Backtracking = Recursion + Choice + Undo",
  "Standard Template: Choose → Explore → Unchoose (always revert state)",
  "Pruning: stop exploring immediately when a partial state violates constraints",
  "State Space Tree: all decisions form a tree — explored via DFS with backtracking",
  "N-Queens: O(n!), 4×4 → 2 solutions, 8×8 → 92 solutions",
  "Subsets: O(2ⁿ) — binary choice to include or exclude each element",
  "Permutations: O(n!) — swap to current position, recurse, swap back",
  "Sudoku: O(9^m) where m is the count of empty cells",
  "Rat in Maze: sol[r][c] = 0 is the critical UNCHOOSE step to prevent contamination",
  "Word Search: mark cell visited before DFS, unmark after to allow alternate words",
  "Graph Coloring: try colors 1..m, verify adjacent vertex safety, backtrack on conflict",
  "Knight's Tour: 8 possible L-shaped moves; O(8^(n²)) worst case",
];

const MISTAKES_DATA = [
  {
    title: "1. Forgetting the Unchoose (Undo) Step",
    wrong: `// WRONG — path never cleared!
void solve(int r, int c) {
    if (!isSafe(r,c)) return;
    sol[r][c] = 1;      // CHOOSE
    solve(r+1, c);
    solve(r, c+1);
    // BUG: Missing sol[r][c] = 0;
}`,
    right: `// CORRECT — always undo choice upon returning!
void solve(int r, int c) {
    if (!isSafe(r,c)) return;
    sol[r][c] = 1;      // CHOOSE
    solve(r+1, c);
    solve(r, c+1);
    sol[r][c] = 0;      // UNCHOOSE (critical!)
}`,
  },
  {
    title: "2. Missing Base Case → Stack Overflow",
    wrong: `// WRONG — no base case condition!
void permute(char arr[], int start, int n) {
    // Missing if (start == n)
    for (int i = start; i < n; i++) {
        swap(&arr[start], &arr[i]);
        permute(arr, start+1, n); // recurses endlessly!
        swap(&arr[start], &arr[i]);
    }
}`,
    right: `// CORRECT — base case terminates recursion!
void permute(char arr[], int start, int n) {
    if (start == n) {
        printf("%s\\n", arr); // Base case terminates!
        return;
    }
    for (int i = start; i < n; i++) {
        swap(&arr[start], &arr[i]);
        permute(arr, start+1, n);
        swap(&arr[start], &arr[i]);
    }
}`,
  },
  {
    title: "3. Neglecting Visited Cell State Marking",
    wrong: `// WRONG — revisits already traversed cells!
bool dfs(int r, int c, char* word, int idx) {
    if (idx == len) return true;
    if (outOfBounds(r,c) || board[r][c] != word[idx]) return false;
    // Missing: visited[r][c] = true;
    return dfs(r+1,c,word,idx+1) || dfs(r,c+1,word,idx+1);
}`,
    right: `// CORRECT — mark before exploring, unmark on backtrack!
bool dfs(int r, int c, char* word, int idx) {
    if (idx == len) return true;
    if (outOfBounds(r,c) || visited[r][c] || board[r][c] != word[idx]) return false;
    visited[r][c] = true;  // CHOOSE
    bool found = dfs(r+1,c,word,idx+1) || dfs(r,c+1,word,idx+1);
    visited[r][c] = false; // UNCHOOSE
    return found;
}`,
  },
];

/* ─────────────────────────────────────────
   9. MAIN COMPONENT (LIGHT EDITORIAL THEME)
───────────────────────────────────────── */
export default function Backtracking() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>ALGORITHMS · SYSTEMATIC SEARCH</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 09
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Backtracking
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            Backtracking is an algorithmic paradigm that builds candidate solutions incrementally,
            abandoning a candidate (<span className="text-rose-700 font-bold">"backtracking"</span>)
            as soon as it is determined that the candidate cannot possibly lead to a valid solution.
          </p>

          <div className="border-l-2 border-blue-600 pl-4 py-1.5 mb-6 max-w-3xl">
            <span className="text-blue-700 uppercase tracking-wider text-[11px] font-mono block font-bold mb-0.5">
              Core Identity Formula
            </span>
            <p className="font-mono text-xs sm:text-sm text-slate-900 font-semibold">
              Backtracking = Recursion + Systematic Choice + State Restoration (Undo)
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
            {[
              ["Paradigm", "Depth-First Search + Pruning", "cyan"],
              ["Time Range", "O(2ⁿ) to O(n!)", "yellow"],
              ["Space", "O(depth) Recursion Stack", "green"],
              ["Key Invariant", "Always Unchoose (Undo)", "red"],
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

          <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-700 mb-6">
            {[
              "🐭 Maze Solving",
              "♛ N-Queens",
              "🔢 Sudoku Solver",
              "⊆ Subsets Generation",
              "🔄 Permutations",
              "➕ Combination Sum",
              "🔍 Word Search",
              "🎨 Graph Coloring",
              "♞ Knight's Tour",
            ].map((topic) => (
              <span
                key={topic}
                className="px-3 py-1 rounded-md bg-white border border-slate-200 shadow-2xs font-mono"
              >
                {topic}
              </span>
            ))}
          </div>

          {/* JUMP TO NAVIGATION */}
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

        {/* ── 1. WHAT IS BACKTRACKING ── */}
        <Section id="what">
          <SectionTitle marker="FOUNDATION">What is Backtracking?</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            Backtracking is an algorithmic technique that builds a solution{" "}
            <span className="text-blue-700 font-bold">incrementally</span>, one step at a time, and{" "}
            <span className="text-rose-700 font-bold">abandons</span> a path as soon as it
            determines the path cannot lead to a valid solution. It then{" "}
            <span className="text-blue-700 font-bold">backtracks</span> to the previous step and
            tries a different option. It is essentially a{" "}
            <span className="text-blue-700 font-bold">depth-first search</span> through all possible
            solutions in the state space tree with branch pruning.
          </p>

          {/* Three Invariable Steps — Clean Editorial Timeline */}
          <div className="grid sm:grid-cols-3 gap-4 my-8">
            <div className="border-l-2 border-blue-600 pl-4 py-1">
              <p className="font-mono font-bold text-xs uppercase tracking-wider text-blue-700 mb-1">
                1. Choose
              </p>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Select an available valid candidate option and mutate the state representation.
              </p>
            </div>
            <div className="border-l-2 border-amber-600 pl-4 py-1">
              <p className="font-mono font-bold text-xs uppercase tracking-wider text-amber-800 mb-1">
                2. Explore
              </p>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Recursively investigate consequences of this choice on subsequent subproblems.
              </p>
            </div>
            <div className="border-l-2 border-rose-600 pl-4 py-1">
              <p className="font-mono font-bold text-xs uppercase tracking-wider text-rose-700 mb-1">
                3. Unchoose (Undo)
              </p>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Undo the choice and restore state to exactly what it was prior to exploration.
              </p>
            </div>
          </div>

          {/* Interactive Decision Tree Visualization — Visual Identity of Backtracking */}
          <BacktrackingDecisionTreeVisualizer />

          {/* The Paradigm Execution Flow */}
          <div id="loop">
            <BacktrackingParadigmFlow />
          </div>

          <NoteBox>
            <h3 className="text-sm sm:text-base font-bold text-amber-950 mb-1.5 font-mono">
              💡 When to use Backtracking?
            </h3>
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed font-medium">
              Use backtracking when you need to find <span className="font-bold">all solutions</span> or{" "}
              <span className="font-bold">one valid configuration</span> among exponentially many
              possibilities, and where a partial solution can be evaluated immediately to determine
              if it can be extended. If partial constraints fail —{" "}
              <span className="font-bold">prune</span> that subtree instantly.
            </p>
          </NoteBox>
        </Section>

        {/* ── 2. GENERIC BACKTRACKING TEMPLATE ── */}
        <Section id="template">
          <SectionTitle marker="FRAMEWORK">Generic Backtracking Template</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Virtually every backtracking problem follows an identical skeleton. The algorithm inspects base
            termination conditions, enumerates candidate choices, validates safety, mutates state, recurses,
            and restores state upon returning.
          </p>
          <div className="w-full space-y-6">
            <EditorialCode
              title="Generic Backtracking Template (C / Pseudo)"
              language="C"
              code={CODE_GENERIC_TEMPLATE}
            />

            <EditorialCode
              title="Concrete Exploration — Finding All Paths in a Maze"
              language="C"
              code={CODE_MAZE_ALL_PATHS}
            />
          </div>
        </Section>

        {/* ── 3. RAT IN A MAZE ── */}
        <Section id="maze">
          <SectionTitle marker="ALGORITHM · 01">🐭 Rat in a Maze</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            A rat starts at source position <span className="font-mono font-bold">(0, 0)</span> and
            must navigate to destination <span className="font-mono font-bold">(N-1, N-1)</span>. It
            can advance <span className="text-blue-700 font-bold">Right or Down</span>. Cells with
            value 1 are passable, while 0 represents an obstacle. If a path reaches a dead end, the
            algorithm backtracks by unmarking the path cell.
          </p>
          <ComplexityBar
            best="O(2^(n²))"
            average="O(2^(n²))"
            worst="O(2^(n²))"
            space="O(n²)"
          />

          <RatMazeVisualizer />

          <EditorialCode
            title="C Code — Rat in a Maze (Single Path Solution)"
            language="C"
            code={CODE_RAT_IN_MAZE}
          />

          <TipBox>
            <h3 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
              💡 AKTU / GATE Key Points — Maze Backtracking
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-blue-900 font-medium">
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold">▸</span>
                <span>Time Complexity: O(2^(n²)) — each passable cell has 2 exploration directions in the worst case.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold">▸</span>
                <span>Space Complexity: O(n²) for the path matrix + O(n) maximum recursion stack frames.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold">▸</span>
                <span>The UNCHOOSE step <code className="font-mono font-bold text-blue-950">sol[r][c] = 0</code> is essential — omitting it contaminates subsequent alternate path attempts.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-700 font-bold">▸</span>
                <span>Can be generalized to all 4 cardinal directions (Up, Down, Left, Right) using an explicit visited array.</span>
              </li>
            </ul>
          </TipBox>
        </Section>

        {/* ── 4. N QUEENS ── */}
        <Section id="nqueens">
          <SectionTitle marker="ALGORITHM · 02">♛ N-Queens Problem</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Place N non-attacking queens on an N×N chessboard so that no two queens share the same{" "}
            <span className="text-blue-700 font-bold">row, column, or diagonal</span>. Because each
            row must have exactly one queen, we place one queen per row, checking safety on upper
            columns and diagonals before advancing.
          </p>
          <ComplexityBar best="O(n!)" average="O(n!)" worst="O(n!)" space="O(n)" />

          <NQueensVisualizer />

          <EditorialCode
            title="C Code — N-Queens Placement"
            language="C"
            code={CODE_NQUEENS}
          />

          <div className="my-6">
            <h4 className="text-xs sm:text-sm font-mono font-bold text-slate-800 uppercase tracking-wider mb-3">
              N-Queens Solutions Count Reference
            </h4>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {[
                [4, 2],
                [5, 10],
                [6, 4],
                [7, 40],
                [8, 92],
                [9, 352],
              ].map(([nVal, solCount]) => (
                <div key={nVal} className="border-b border-slate-200 pb-2">
                  <p className="text-slate-500 font-mono text-[11px] font-semibold">N = {nVal}</p>
                  <p className="text-blue-700 font-mono font-bold text-sm sm:text-base mt-0.5">{solCount} sols</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* ── 5. SUDOKU SOLVER ── */}
        <Section id="sudoku">
          <SectionTitle marker="ALGORITHM · 03">🔢 Sudoku Solver</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Populate a 9×9 matrix such that every row, column, and 3×3 subgrid contains digits 1
            through 9 with no repetition. At each empty cell, candidates 1–9 are tested; if valid,
            recursion continues. If no candidate succeeds, the algorithm backtracks to change
            previous assignments.
          </p>
          <ComplexityBar best="O(1)" average="O(9^m)" worst="O(9^81)" space="O(81)" />

          <SudokuVisualizer />

          <EditorialCode
            title="C Code — 9×9 Sudoku Solver"
            language="C"
            code={CODE_SUDOKU}
          />
        </Section>

        {/* ── 6. SUBSETS GENERATION ── */}
        <Section id="subsets">
          <SectionTitle marker="ALGORITHM · 04">⊆ Subsets Generation (Power Set)</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Generate all 2ⁿ subsets of an array of distinct integers via the include/exclude
            branching decision. At element index <code className="font-mono">idx</code>, branch 1
            includes <code className="font-mono">arr[idx]</code>, while branch 2 excludes it.
          </p>
          <ComplexityBar best="O(2ⁿ)" average="O(2ⁿ)" worst="O(2ⁿ)" space="O(n)" />

          <SubsetsVisualizer />

          <EditorialCode
            title="C Code — All Subsets (Include / Exclude)"
            language="C"
            code={CODE_SUBSETS}
          />
        </Section>

        {/* ── 7. PERMUTATIONS ── */}
        <Section id="permutations">
          <SectionTitle marker="ALGORITHM · 05">🔄 Permutations Generation</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Generate all n! distinct permutations of an array of size n by swapping candidates into
            each index position. After exploring the recursive subtree, swap back to preserve array
            order for remaining siblings.
          </p>
          <ComplexityBar best="O(n!)" average="O(n!)" worst="O(n!)" space="O(n)" />

          <PermutationsVisualizer />

          <EditorialCode
            title="C Code — In-Place Permutations via Swapping"
            language="C"
            code={CODE_PERMUTATIONS}
          />
        </Section>

        {/* ── 8. COMBINATION SUM ── */}
        <Section id="combsum">
          <SectionTitle marker="ALGORITHM · 06">➕ Combination Sum</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Find all distinct combinations of integers from candidates that sum to a target value.
            Candidates may be used repeatedly. The key pruning optimization occurs when a candidate
            value exceeds the remaining target remainder.
          </p>
          <ComplexityBar
            best="O(2^target)"
            average="O(2^target)"
            worst="O(2^target)"
            space="O(target)"
          />

          <EditorialCode
            title="C Code — Combination Sum"
            language="C"
            code={CODE_COMBINATION_SUM}
          />
        </Section>

        {/* ── 9. WORD SEARCH ── */}
        <Section id="wordsearch">
          <SectionTitle marker="ALGORITHM · 07">🔍 Word Search in 2D Grid</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Given an m×n grid of characters and a word, check if the string can be constructed from
            adjacent letters (up, down, left, right). Each cell may only be used once per path,
            necessitating visited marking and backtrack unmarking.
          </p>
          <ComplexityBar
            best="O(m×n×4^L)"
            average="O(m×n×4^L)"
            worst="O(m×n×4^L)"
            space="O(L)"
          />

          <EditorialCode
            title="C Code — 2D Grid Word Search (DFS + Backtracking)"
            language="C"
            code={CODE_WORD_SEARCH}
          />
        </Section>

        {/* ── 10. GRAPH COLORING ── */}
        <Section id="coloring">
          <SectionTitle marker="ALGORITHM · 08">🎨 Graph m-Coloring Problem</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Assign at most m colors to vertices of a graph such that no two adjacent vertices share
            the same color. Classic backtracking: assign color c to vertex v, verify conflict-free
            adjacency, and explore next vertex.
          </p>
          <ComplexityBar best="O(m^V)" average="O(m^V)" worst="O(m^V)" space="O(V)" />

          <EditorialCode
            title="C Code — Graph Coloring (m-Coloring)"
            language="C"
            code={CODE_GRAPH_COLORING}
          />
        </Section>

        {/* ── 11. KNIGHT'S TOUR ── */}
        <Section id="knights">
          <SectionTitle marker="ALGORITHM · 09">♞ Knight's Tour</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            A knight moves across an N×N chessboard such that every square is visited exactly once.
            Because a knight has 8 possible moves, the decision space branches up to 8^(N²), making
            heuristic pruning (Warnsdorff's algorithm) essential for practical large boards.
          </p>
          <ComplexityBar best="O(8^(n²))" average="O(8^(n²))" worst="O(8^(n²))" space="O(n²)" />

          <EditorialCode
            title="C Code — Knight's Tour (5×5 Board)"
            language="C"
            code={CODE_KNIGHTS_TOUR}
          />
        </Section>

        {/* ── 12. COMPLEXITY ANALYSIS TABLE ── */}
        <Section id="complexity">
          <SectionTitle marker="TIME & SPACE">Complexity Analysis Summary</SectionTitle>
          <p className="text-slate-700 text-sm mb-4 leading-relaxed font-medium">
            Summary of combinatorial upper bounds and required recursion stack depth across standard backtracking problems.
          </p>
          <div className="w-full max-w-full min-w-0 overflow-x-auto my-4 border-t border-b border-slate-200">
            <table className="w-full min-w-[560px] text-xs sm:text-sm border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-100/70">
                  <th className="py-3 px-3 text-slate-900 font-bold font-mono">Problem</th>
                  <th className="py-3 px-3 text-center text-rose-800 font-bold font-mono">Time Complexity</th>
                  <th className="py-3 px-3 text-center text-blue-800 font-bold font-mono">Space Complexity</th>
                  <th className="py-3 px-3 text-slate-700 font-bold font-mono">Solution Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {[
                  ["N-Queens", "O(n!)", "O(n)", "92 valid configurations for n=8"],
                  ["Sudoku", "O(9^81)", "O(81)", "Unique solution or proven impossible"],
                  ["Subsets", "O(2ⁿ)", "O(n)", "2ⁿ total subsets generated"],
                  ["Permutations", "O(n!)", "O(n)", "n! unique permutations"],
                  ["Combination Sum", "O(2^target)", "O(target)", "Dependent on minimum candidate element"],
                  ["Rat in Maze", "O(2^(n²))", "O(n²)", "Finds single path or enumerates all"],
                  ["Word Search", "O(m×n×4^L)", "O(L)", "L = string length to match"],
                  ["Knight's Tour", "O(8^(n²))", "O(n²)", "Always ≥ 1 solution for n ≥ 5"],
                  ["Graph Coloring", "O(m^V)", "O(V)", "NP-complete decision for m ≥ 3"],
                ].map(([prob, time, space, note], i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-3 px-3 text-slate-900 font-semibold">{prob}</td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-rose-700">{time}</td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-blue-700">{space}</td>
                    <td className="py-3 px-3 text-slate-600">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 13. RECURSION VS BACKTRACKING ── */}
        <Section id="vs">
          <SectionTitle marker="COMPARATIVE PARADIGMS">Recursion vs Backtracking</SectionTitle>
          <div className="w-full max-w-full min-w-0 overflow-x-auto my-4 border-t border-b border-slate-200">
            <table className="w-full min-w-[560px] text-xs sm:text-sm border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-100/70">
                  <th className="py-3 px-3 text-slate-900 font-bold font-mono">Aspect</th>
                  <th className="py-3 px-3 text-amber-800 font-bold font-mono">Standard Recursion</th>
                  <th className="py-3 px-3 text-emerald-800 font-bold font-mono">Backtracking</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {[
                  [
                    "Primary Goal",
                    "Solve problem by dividing into smaller subproblems",
                    "Find all or one valid solution among many combinatorial candidates",
                  ],
                  [
                    "State Restoration (Undo)",
                    "Not required — returns result directly up stack",
                    "MANDATORY — unchoose step resets state for alternate branches",
                  ],
                  [
                    "Decision Graph",
                    "Linear call chain or tree of subproblems",
                    "Combinatorial state space tree traversed via DFS",
                  ],
                  [
                    "Pruning",
                    "Rarely used",
                    "Essential — cuts branches immediately when constraints fail",
                  ],
                  [
                    "Classic Problems",
                    "Factorial, Fibonacci, Merge Sort, Quick Sort",
                    "N-Queens, Sudoku, Maze, Subsets, Permutations",
                  ],
                  [
                    "Typical Complexity",
                    "Polynomial or linearithmic: O(n), O(n log n)",
                    "Exponential or factorial: O(2ⁿ), O(n!) worst case",
                  ],
                ].map(([asp, rec, bt], i) => (
                  <tr
                    key={i}
                    className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-3 px-3 text-slate-900 font-semibold">{asp}</td>
                    <td className="py-3 px-3 text-slate-700">{rec}</td>
                    <td className="py-3 px-3 text-slate-700">{bt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 14. COMMON MISTAKES ── */}
        <Section id="mistakes">
          <SectionTitle marker="DEBUGGING">Common Implementation Pitfalls</SectionTitle>
          <div className="space-y-8 my-6">
            {MISTAKES_DATA.map(({ title, wrong, right }) => (
              <div key={title} className="pb-6 border-b border-slate-200 last:border-b-0">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-3 font-mono flex items-center gap-2">
                  <span className="text-rose-600 text-xs">⚠️</span> {title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border-l-2 border-rose-500 pl-4 py-1">
                    <p className="text-xs font-mono font-bold text-rose-800 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                      <span>✗</span> Incorrect Pattern
                    </p>
                    <pre className="font-mono text-xs leading-relaxed text-slate-900 whitespace-pre-wrap select-text">
                      {wrong}
                    </pre>
                  </div>
                  <div className="border-l-2 border-emerald-600 pl-4 py-1">
                    <p className="text-xs font-mono font-bold text-emerald-800 mb-2 uppercase tracking-wider flex items-center gap-1.5">
                      <span>✓</span> Correct Pattern
                    </p>
                    <pre className="font-mono text-xs leading-relaxed text-slate-900 whitespace-pre-wrap select-text">
                      {right}
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 15. MCQ QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">Backtracking MCQ Quiz</SectionTitle>
          <p className="text-slate-700 text-sm mb-6 leading-relaxed font-medium">
            Test your comprehension — {questions.length} questions covering pruning principles,
            state space trees, complexity bounds, and core templates.
          </p>
          <Quiz />
        </Section>

        {/* ── 16. IMPORTANT INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {INTERVIEW_DATA.map(([num, title, slug]) => {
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

        {/* ── 17. RECOMMENDED LEETCODE PROBLEMS ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Problems</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {LEETCODE_DATA.map(({ num, title, diff, tag, slug }) => (
              <a
                key={num}
                href={`https://leetcode.com/problems/${slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white px-3 sm:px-4 py-3 sm:py-3.5 flex items-center justify-between gap-2 sm:gap-3 flex-wrap sm:flex-nowrap hover:border-blue-400 hover:bg-blue-50/20 hover:shadow-xs transition-all duration-150"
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

        {/* ── 18. QUICK REVISION NOTES ── */}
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

        {/* ── 19. BOTTOM NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/recursion"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: RECURSION</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/trees"
              onClick={() => navigate("/trees")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: TREES →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}