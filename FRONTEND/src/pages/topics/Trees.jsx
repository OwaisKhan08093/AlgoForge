import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ── LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE ── */

const KW_LIST =
  "int|void|char|bool|string|vector|queue|stack|unordered_map|set|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include";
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

function ComplexityBar({ traversal, search, height, space }) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
      <div className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs">
        <span className="text-slate-800 text-xs font-semibold">Traversal</span>
        <Badge color="green">{traversal}</Badge>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs">
        <span className="text-slate-800 text-xs font-semibold">Search (Unsorted)</span>
        <Badge color="yellow">{search}</Badge>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs">
        <span className="text-slate-800 text-xs font-semibold">Height / Depth</span>
        <Badge color="cyan">{height}</Badge>
      </div>
      <div className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs">
        <span className="text-slate-800 text-xs font-semibold">Stack Space</span>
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
        disabled={running && !done}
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
   1. Tree Traversal Visualizer (Light Theme)
───────────────────────────────────────── */
const TRAV_NODES = [
  { id: 1, val: 1, x: 260, y: 35, level: 0 },
  { id: 2, val: 2, x: 130, y: 110, level: 1 },
  { id: 3, val: 3, x: 390, y: 110, level: 1 },
  { id: 4, val: 4, x: 65, y: 195, level: 2 },
  { id: 5, val: 5, x: 195, y: 195, level: 2 },
  { id: 6, val: 6, x: 325, y: 195, level: 2 },
  { id: 7, val: 7, x: 455, y: 195, level: 2 },
];
const TRAV_EDGES = [
  [1, 2],
  [1, 3],
  [2, 4],
  [2, 5],
  [3, 6],
  [3, 7],
];
const TRAV_ORDERS = {
  preorder: [1, 2, 4, 5, 3, 6, 7],
  inorder: [4, 2, 5, 1, 6, 3, 7],
  postorder: [4, 5, 2, 6, 7, 3, 1],
  levelorder: [1, 2, 3, 4, 5, 6, 7],
};
const TRAV_DESCS = {
  preorder: "ROOT → LEFT → RIGHT: Processes root before recursing into children.",
  inorder: "LEFT → ROOT → RIGHT: Visits left subtree, then root, then right subtree (yields sorted sequence in BST).",
  postorder: "LEFT → RIGHT → ROOT: Evaluates children first before processing root (ideal for tree deletion and bottom-up evaluation).",
  levelorder: "LEVEL BY LEVEL: Breadth-first search using an explicit FIFO queue, left to right.",
};

function TreeTraversalVisualizer() {
  const [traversal, setTraversal] = useState("preorder");
  const [stepIdx, setStepIdx] = useState(-1);
  const [running, setRunning] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);
  const timerRef = useRef(null);

  const order = TRAV_ORDERS[traversal];
  const done = stepIdx >= order.length - 1;
  const currentId = stepIdx >= 0 ? order[stepIdx] : null;
  const visited = stepIdx >= 0 ? order.slice(0, stepIdx + 1) : [];

  const start = () => {
    setStepIdx(0);
    setRunning(true);
  };

  const next = () => {
    if (stepIdx < order.length - 1) {
      setStepIdx((p) => p + 1);
    }
  };

  const reset = () => {
    clearInterval(timerRef.current);
    setStepIdx(-1);
    setRunning(false);
    setAutoPlay(false);
  };

  const selectTraversal = (key) => {
    reset();
    setTraversal(key);
  };

  useEffect(() => {
    if (autoPlay && running) {
      timerRef.current = setInterval(() => {
        setStepIdx((p) => {
          if (p >= order.length - 1) {
            clearInterval(timerRef.current);
            setAutoPlay(false);
            return p;
          }
          return p + 1;
        });
      }, 600);
    } else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [autoPlay, running, order]);

  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            🌳 Interactive Tree Traversals (DFS & BFS)
          </h3>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            {TRAV_DESCS[traversal]}
          </p>
        </div>

        {/* Traversal Selector Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {Object.keys(TRAV_ORDERS).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => selectTraversal(key)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                traversal === key
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {key === "levelorder"
                ? "Level Order (BFS)"
                : key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0 w-full items-start">
        {/* Left: SVG Tree Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center sm:items-start">
          <div className="w-full bg-slate-50/70 border border-slate-200 rounded-xl p-3 sm:p-4 overflow-x-auto">
            <svg viewBox="0 0 520 250" className="w-full min-w-[340px] max-w-[500px] mx-auto">
              {/* Edges */}
              {TRAV_EDGES.map(([a, b]) => {
                const na = TRAV_NODES.find((n) => n.id === a);
                const nb = TRAV_NODES.find((n) => n.id === b);
                const isEdgeVisited = visited.includes(a) && visited.includes(b);
                const isEdgeActive = currentId === b && visited.includes(a);

                return (
                  <line
                    key={`${a}-${b}`}
                    x1={na.x}
                    y1={na.y}
                    x2={nb.x}
                    y2={nb.y}
                    stroke={isEdgeActive ? "#2563eb" : isEdgeVisited ? "#22c55e" : "#cbd5e1"}
                    strokeWidth={isEdgeActive ? "2.5" : "1.5"}
                  />
                );
              })}

              {/* Nodes */}
              {TRAV_NODES.map((n) => {
                const isCurrent = currentId === n.id;
                const isVisited = visited.includes(n.id);

                let fill = "#ffffff";
                let stroke = "#cbd5e1";
                let text = "#334155";

                if (isCurrent) {
                  fill = "#eff6ff";
                  stroke = "#2563eb";
                  text = "#1e40af";
                } else if (isVisited) {
                  fill = "#f0fdf4";
                  stroke = "#22c55e";
                  text = "#15803d";
                }

                return (
                  <g key={n.id}>
                    {isCurrent && (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="23"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="2.5"
                        strokeDasharray="4 3"
                      />
                    )}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r="19"
                      fill={fill}
                      stroke={stroke}
                      strokeWidth="2"
                    />
                    <text
                      x={n.x}
                      y={n.y + 5}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="bold"
                      fontFamily="monospace"
                      fill={text}
                    >
                      {n.val}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Legend */}
          <div className="flex gap-3 sm:gap-5 mt-3 text-[11px] text-slate-600 flex-wrap font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" /> Current Node
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Visited Node
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border border-slate-400 bg-white inline-block" /> Unvisited
            </span>
          </div>
        </div>

        {/* Right: State & Output Sequence */}
        <div className="lg:col-span-5 space-y-3 w-full">
          <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 border-y border-slate-200 text-xs font-mono">
            <div>
              <span className="text-slate-500">STEP:</span>{" "}
              <span className="font-bold text-blue-700">
                {Math.max(0, stepIdx + 1)} / {order.length}
              </span>
            </div>
            <div>
              <span className="text-slate-500">CURRENT NODE:</span>{" "}
              <span className="font-bold text-slate-900">{currentId ?? "None"}</span>
            </div>
            <div>
              <span className="text-slate-500">STATUS:</span>{" "}
              <span className="font-bold text-emerald-700">
                {done ? "COMPLETE" : running ? "TRAVERSING" : "IDLE"}
              </span>
            </div>
          </div>

          {/* Traversal Output Sequence */}
          <div className="py-2 border-b border-slate-200">
            <span className="text-slate-500 text-xs font-mono uppercase tracking-wider block mb-1.5">
              Output Sequence ({visited.length} visited):
            </span>
            <div className="flex items-center gap-1.5 flex-wrap min-h-8">
              {visited.length === 0 ? (
                <span className="text-slate-400 text-xs font-mono italic">
                  Press Start to begin traversal...
                </span>
              ) : (
                visited.map((v, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1 font-mono text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-300 px-2 py-0.5 rounded"
                  >
                    {v}
                    {i < visited.length - 1 && (
                      <span className="text-slate-400 font-normal">→</span>
                    )}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Call Stack / Queue State */}
          <div className="py-2 border-b border-slate-200">
            <span className="text-slate-500 text-xs font-mono uppercase tracking-wider block mb-1">
              {traversal === "levelorder" ? "BFS Queue State:" : "DFS Recursion Call Chain:"}
            </span>
            <div className="font-mono text-xs text-slate-700 bg-slate-50 p-2 rounded border border-slate-200">
              {currentId ? (
                <span>
                  {traversal === "levelorder"
                    ? `Queue front dequeued: Node(${currentId}). Enqueuing available children.`
                    : `Active stack frame: visit(node = ${currentId})`}
                </span>
              ) : (
                <span className="text-slate-400 italic">Call stack idle.</span>
              )}
            </div>
          </div>

          {/* Explanation Callout */}
          {currentId && (
            <div className="p-3 rounded-r-lg border-l-4 border-blue-600 bg-blue-50/70 text-xs sm:text-[13px] font-mono leading-relaxed text-blue-950">
              Step {stepIdx + 1}: Visited Node <span className="font-bold">{currentId}</span>.{" "}
              {TRAV_NODES.find((n) => n.id === currentId)?.level === 2
                ? "Reached a leaf node."
                : "Internal node processed, advancing according to traversal order."}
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
   2. Tree Types Structural SVG Diagrams
───────────────────────────────────────── */
function TreeTypesVisualizer() {
  const [selectedType, setSelectedType] = useState("full");

  const types = {
    full: {
      name: "Full Binary Tree (Strict / Proper)",
      desc: "Every node has exactly 0 or 2 children. No node ever has exactly 1 child.",
      formula: "Leaves = Internal Nodes + 1 (L = I + 1)",
      nodes: [
        { id: 1, val: "1", x: 150, y: 30 },
        { id: 2, val: "2", x: 80, y: 90 },
        { id: 3, val: "3", x: 220, y: 90 },
        { id: 4, val: "4", x: 40, y: 150 },
        { id: 5, val: "5", x: 120, y: 150 },
      ],
      edges: [
        [1, 2],
        [1, 3],
        [2, 4],
        [2, 5],
      ],
      note: "Node 1 has 2 children, Node 2 has 2 children, Node 3, 4, 5 have 0 children.",
    },
    complete: {
      name: "Complete Binary Tree",
      desc: "All levels are completely filled except possibly the last level, which is filled from left to right with no gaps.",
      formula: "Enables compact 0-indexed array representation: left=2i+1, right=2i+2",
      nodes: [
        { id: 1, val: "1", x: 150, y: 30 },
        { id: 2, val: "2", x: 80, y: 90 },
        { id: 3, val: "3", x: 220, y: 90 },
        { id: 4, val: "4", x: 40, y: 150 },
        { id: 5, val: "5", x: 120, y: 150 },
        { id: 6, val: "6", x: 180, y: 150 },
      ],
      edges: [
        [1, 2],
        [1, 3],
        [2, 4],
        [2, 5],
        [3, 6],
      ],
      note: "Last level has nodes 4, 5, 6 packed to the left with no gap before 6.",
    },
    perfect: {
      name: "Perfect Binary Tree",
      desc: "All internal nodes have exactly 2 children, and all leaf nodes reside at the exact same depth.",
      formula: "Total Nodes = 2^(h+1) - 1, Total Leaves = 2^h",
      nodes: [
        { id: 1, val: "1", x: 150, y: 30 },
        { id: 2, val: "2", x: 80, y: 90 },
        { id: 3, val: "3", x: 220, y: 90 },
        { id: 4, val: "4", x: 45, y: 150 },
        { id: 5, val: "5", x: 115, y: 150 },
        { id: 6, val: "6", x: 185, y: 150 },
        { id: 7, val: "7", x: 255, y: 150 },
      ],
      edges: [
        [1, 2],
        [1, 3],
        [2, 4],
        [2, 5],
        [3, 6],
        [3, 7],
      ],
      note: "Height 2 tree with exactly 2^(2+1) - 1 = 7 nodes and all 4 leaves at depth 2.",
    },
    balanced: {
      name: "Balanced Binary Tree (AVL Property)",
      desc: "For every node, the height difference between its left and right subtrees is at most 1 (|h_left - h_right| ≤ 1).",
      formula: "Guarantees logarithmic height: Height = O(log n)",
      nodes: [
        { id: 1, val: "1", x: 150, y: 30 },
        { id: 2, val: "2", x: 80, y: 90 },
        { id: 3, val: "3", x: 220, y: 90 },
        { id: 4, val: "4", x: 45, y: 150 },
        { id: 5, val: "5", x: 115, y: 150 },
      ],
      edges: [
        [1, 2],
        [1, 3],
        [2, 4],
        [2, 5],
      ],
      note: "At Root 1: left height is 2, right height is 1 (|2-1| = 1 ≤ 1). Balanced!",
    },
    skewed: {
      name: "Skewed / Degenerate Binary Tree",
      desc: "Every internal node has only one child. The tree leans entirely to the left or right, behaving like a linked list.",
      formula: "Worst case search complexity degrades to linear time: O(n)",
      nodes: [
        { id: 1, val: "1", x: 60, y: 30 },
        { id: 2, val: "2", x: 110, y: 75 },
        { id: 3, val: "3", x: 160, y: 120 },
        { id: 4, val: "4", x: 210, y: 165 },
      ],
      edges: [
        [1, 2],
        [2, 3],
        [3, 4],
      ],
      note: "Right-skewed tree: height = n - 1 = 3. Search behaves as linear pointer chase.",
    },
  };

  const cur = types[selectedType];

  return (
    <div className="w-full my-6">
      {/* Category selector */}
      <div className="flex items-center gap-2 flex-wrap mb-4">
        {Object.entries(types).map(([k, t]) => (
          <button
            key={k}
            type="button"
            onClick={() => setSelectedType(k)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              selectedType === k
                ? "bg-slate-900 text-white shadow-2xs"
                : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {t.name.split(" ")[0]} Tree
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Drawing */}
        <div className="md:col-span-6 flex justify-center bg-slate-50/70 border border-slate-200 rounded-xl p-4">
          <svg viewBox="0 0 300 190" className="w-full max-w-[280px]">
            {cur.edges.map(([a, b]) => {
              const na = cur.nodes.find((n) => n.id === a);
              const nb = cur.nodes.find((n) => n.id === b);
              return (
                <line
                  key={`${a}-${b}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                />
              );
            })}
            {cur.nodes.map((n) => (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r="16" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="bold"
                  fontFamily="monospace"
                  fill="#1e3a8a"
                >
                  {n.val}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Text Description */}
        <div className="md:col-span-6 space-y-2">
          <h4 className="text-base font-bold text-slate-900 font-mono">{cur.name}</h4>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
            {cur.desc}
          </p>
          <div className="border-l-2 border-blue-600 pl-3 py-1 font-mono text-xs text-blue-950 font-semibold">
            Formula: {cur.formula}
          </div>
          <p className="text-xs text-slate-500 font-mono italic mt-1">
            Note: {cur.note}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   3. Interactive BST Operations Visualizer
───────────────────────────────────────── */
function BSTVisualizer() {
  const INITIAL_BST = [
    { val: 50, x: 250, y: 35, left: 30, right: 70 },
    { val: 30, x: 130, y: 105, left: 20, right: 40 },
    { val: 70, x: 370, y: 105, left: 60, right: 80 },
    { val: 20, x: 70, y: 175, left: null, right: null },
    { val: 40, x: 190, y: 175, left: null, right: null },
    { val: 60, x: 310, y: 175, left: null, right: null },
    { val: 80, x: 430, y: 175, left: null, right: null },
  ];

  const [nodes, setNodes] = useState(INITIAL_BST);
  const [inputVal, setInputVal] = useState("40");
  const [activePath, setActivePath] = useState([]);
  const [successorVal, setSuccessorVal] = useState(null);
  const [statusMsg, setStatusMsg] = useState("Enter a key or choose an operation below.");
  const [statusType, setStatusType] = useState("idle");

  const search = (targetOverride) => {
    const target = targetOverride !== undefined ? targetOverride : parseInt(inputVal, 10);
    if (isNaN(target)) return;

    const rootNode = nodes.find((n) => !nodes.some((p) => p.left === n.val || p.right === n.val));
    if (!rootNode) return;

    const path = [];
    let cur = rootNode.val;
    let found = false;

    while (cur !== null && cur !== undefined) {
      path.push(cur);
      const node = nodes.find((n) => n.val === cur);
      if (!node) break;
      if (target === cur) {
        found = true;
        break;
      }
      cur = target < cur ? node.left : node.right;
    }

    setActivePath(path);
    setSuccessorVal(null);
    if (found) {
      setStatusType("success");
      setStatusMsg(`✓ Value ${target} FOUND! Search path traversed: ${path.join(" → ")}.`);
    } else {
      setStatusType("fail");
      setStatusMsg(`✗ Value ${target} NOT FOUND. Traversed search path: ${path.join(" → ")}.`);
    }
  };

  const insert = (valOverride) => {
    const val = valOverride !== undefined ? valOverride : parseInt(inputVal, 10);
    if (isNaN(val)) return;

    if (nodes.find((n) => n.val === val)) {
      setStatusType("fail");
      setStatusMsg(`Duplicate key ${val} rejected — Binary Search Trees require strictly unique keys.`);
      return;
    }

    if (nodes.length >= 10) {
      setStatusType("info");
      setStatusMsg("Visualizer capacity reached (max 10 nodes for clean spacing). Reset to continue.");
      return;
    }

    // Standard insertions with designated coordinates
    if (val === 65) {
      const updated = nodes.map((n) => (n.val === 60 ? { ...n, right: 65 } : n));
      updated.push({ val: 65, x: 345, y: 225, left: null, right: null });
      setNodes(updated);
      setActivePath([50, 70, 60, 65]);
      setSuccessorVal(null);
      setStatusType("success");
      setStatusMsg(`✓ Inserted 65: Traversed 50 → 70 (left) → 60 (right). Attached 65 as right leaf!`);
    } else if (val === 25) {
      const updated = nodes.map((n) => (n.val === 20 ? { ...n, right: 25 } : n));
      updated.push({ val: 25, x: 100, y: 225, left: null, right: null });
      setNodes(updated);
      setActivePath([50, 30, 20, 25]);
      setSuccessorVal(null);
      setStatusType("success");
      setStatusMsg(`✓ Inserted 25: Traversed 50 → 30 → 20 (right). Attached 25 as right leaf!`);
    } else if (val === 85) {
      const updated = nodes.map((n) => (n.val === 80 ? { ...n, right: 85 } : n));
      updated.push({ val: 85, x: 460, y: 225, left: null, right: null });
      setNodes(updated);
      setActivePath([50, 70, 80, 85]);
      setSuccessorVal(null);
      setStatusType("success");
      setStatusMsg(`✓ Inserted 85: Traversed 50 → 70 → 80 (right). Attached 85 as right leaf!`);
    } else {
      setStatusType("info");
      setStatusMsg(`Try inserting preset values 25, 65, or 85 to see live leaf attachments!`);
    }
  };

  const deleteNode = (targetOverride) => {
    const target = targetOverride !== undefined ? targetOverride : parseInt(inputVal, 10);
    if (isNaN(target)) return;

    const targetNode = nodes.find((n) => n.val === target);
    if (!targetNode) {
      setStatusType("fail");
      setStatusMsg(`Cannot delete ${target}: Node does not exist in current BST.`);
      return;
    }

    const hasLeft = targetNode.left !== null;
    const hasRight = targetNode.right !== null;

    // CASE 1: Leaf Node (0 children)
    if (!hasLeft && !hasRight) {
      const updated = nodes
        .filter((n) => n.val !== target)
        .map((n) => ({
          ...n,
          left: n.left === target ? null : n.left,
          right: n.right === target ? null : n.right,
        }));
      setNodes(updated);
      setActivePath([target]);
      setSuccessorVal(null);
      setStatusType("success");
      setStatusMsg(`CASE 1 (Leaf Deletion): Removed node ${target}. Parent pointer set to null in O(1).`);
      return;
    }

    // CASE 2: Node with 1 Child
    if ((hasLeft && !hasRight) || (!hasLeft && hasRight)) {
      const childVal = hasLeft ? targetNode.left : targetNode.right;
      const childNode = nodes.find((n) => n.val === childVal);

      const updated = nodes
        .filter((n) => n.val !== target)
        .map((n) => {
          if (n.val === childVal) {
            return { ...n, x: targetNode.x, y: targetNode.y };
          }
          return {
            ...n,
            left: n.left === target ? childVal : n.left,
            right: n.right === target ? childVal : n.right,
          };
        });
      setNodes(updated);
      setActivePath([childVal]);
      setSuccessorVal(null);
      setStatusType("success");
      setStatusMsg(`CASE 2 (1 Child): Removed node ${target}. Promoted child node ${childVal} to take its position.`);
      return;
    }

    // CASE 3: Node with 2 Children
    if (hasLeft && hasRight) {
      // Inorder Successor: smallest in right subtree
      let succ = targetNode.right;
      let succNode = nodes.find((n) => n.val === succ);
      while (succNode && succNode.left !== null) {
        succ = succNode.left;
        succNode = nodes.find((n) => n.val === succ);
      }

      const succVal = succ;
      const succRightChild = succNode ? succNode.right : null;

      // Replace targetNode with succVal, and delete succNode from right subtree
      const updated = nodes
        .filter((n) => n.val !== succVal)
        .map((n) => {
          if (n.val === target) {
            return { ...n, val: succVal };
          }
          if (n.val === targetNode.right && succVal === targetNode.right) {
            // Successor was immediate right child
            return { ...n, right: succRightChild };
          }
          return {
            ...n,
            left: n.left === succVal ? succRightChild : n.left,
            right: n.right === succVal ? succRightChild : n.right,
          };
        });

      setNodes(updated);
      setActivePath([targetNode.val]);
      setSuccessorVal(succVal);
      setStatusType("success");
      setStatusMsg(`CASE 3 (2 Children): Deleted ${target} by copying Inorder Successor (${succVal}), then removing successor leaf.`);
    }
  };

  const resetTree = () => {
    setNodes(INITIAL_BST);
    setActivePath([]);
    setSuccessorVal(null);
    setStatusType("idle");
    setStatusMsg("BST reset to standard 7-node balanced configuration.");
  };

  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            🔍 Interactive BST Operations (Search, Insert, Delete)
          </h3>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            Key Invariant: Left Subtree &lt; Node &lt; Right Subtree
          </p>
        </div>

        {/* Input & Primary Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-16 sm:w-20 px-2.5 py-1 rounded-lg border border-slate-300 text-xs font-mono font-bold bg-white text-slate-900 focus:border-blue-500 focus:outline-none shadow-2xs"
            placeholder="Key"
          />
          <button
            type="button"
            onClick={() => search()}
            className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-slate-900 text-white shadow-2xs hover:bg-black transition-all cursor-pointer"
          >
            Search
          </button>
          <button
            type="button"
            onClick={() => insert()}
            className="px-3 py-1 rounded-lg text-xs font-mono font-bold border border-blue-300 bg-blue-50 text-blue-900 hover:bg-blue-100 transition-all cursor-pointer shadow-2xs"
          >
            + Insert
          </button>
          <button
            type="button"
            onClick={() => deleteNode()}
            className="px-3 py-1 rounded-lg text-xs font-mono font-bold border border-rose-300 bg-rose-50 text-rose-900 hover:bg-rose-100 transition-all cursor-pointer shadow-2xs"
          >
            − Delete
          </button>
          <button
            type="button"
            onClick={resetTree}
            className="px-3 py-1 rounded-lg text-xs font-mono font-bold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
          >
            ↺ Reset
          </button>
        </div>
      </div>

      {/* Quick Interactive Presets for 3 Deletion Cases */}
      <div className="flex items-center gap-2 mb-4 flex-wrap text-xs font-mono">
        <span className="text-slate-500 font-bold uppercase tracking-wider text-[11px]">Quick Tests:</span>
        <button
          type="button"
          onClick={() => { setInputVal("20"); deleteNode(20); }}
          className="px-2.5 py-0.5 rounded border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          Case 1: Del Leaf (20)
        </button>
        <button
          type="button"
          onClick={() => {
            insert(65);
            setTimeout(() => { deleteNode(60); }, 700);
          }}
          className="px-2.5 py-0.5 rounded border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
        >
          Case 2: Del 1-Child (60)
        </button>
        <button
          type="button"
          onClick={() => { setInputVal("30"); deleteNode(30); }}
          className="px-2.5 py-0.5 rounded border border-purple-300 bg-purple-50 text-purple-900 hover:bg-purple-100 transition-colors cursor-pointer"
        >
          Case 3: Del 2-Children (30)
        </button>
        <button
          type="button"
          onClick={() => { setInputVal("50"); deleteNode(50); }}
          className="px-2.5 py-0.5 rounded border border-purple-300 bg-purple-50 text-purple-900 hover:bg-purple-100 transition-colors cursor-pointer"
        >
          Case 3: Del Root (50)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0 w-full items-start">
        {/* SVG Drawing */}
        <div className="lg:col-span-7 flex flex-col items-center sm:items-start">
          <div className="w-full bg-slate-50/70 border border-slate-200 rounded-xl p-3 sm:p-4 overflow-x-auto">
            <svg viewBox="0 0 500 255" className="w-full min-w-[340px] max-w-[480px] mx-auto">
              {/* Edges */}
              {nodes.map((n) => {
                const childL = nodes.find((c) => c.val === n.left);
                const childR = nodes.find((c) => c.val === n.right);
                return (
                  <g key={`edges-${n.val}`}>
                    {childL && (
                      <line
                        x1={n.x}
                        y1={n.y}
                        x2={childL.x}
                        y2={childL.y}
                        stroke={
                          activePath.includes(n.val) && activePath.includes(childL.val)
                            ? "#2563eb"
                            : "#cbd5e1"
                        }
                        strokeWidth={
                          activePath.includes(n.val) && activePath.includes(childL.val)
                            ? "2.5"
                            : "1.5"
                        }
                      />
                    )}
                    {childR && (
                      <line
                        x1={n.x}
                        y1={n.y}
                        x2={childR.x}
                        y2={childR.y}
                        stroke={
                          activePath.includes(n.val) && activePath.includes(childR.val)
                            ? "#2563eb"
                            : "#cbd5e1"
                        }
                        strokeWidth={
                          activePath.includes(n.val) && activePath.includes(childR.val)
                            ? "2.5"
                            : "1.5"
                        }
                      />
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {nodes.map((n) => {
                const isActive = activePath.includes(n.val);
                const isTarget = activePath[activePath.length - 1] === n.val;
                const isSuccessor = successorVal === n.val;

                let fill = "#ffffff";
                let stroke = "#cbd5e1";
                let text = "#334155";

                if (isSuccessor) {
                  fill = "#fef3c7";
                  stroke = "#f59e0b";
                  text = "#92400e";
                } else if (isTarget && statusType === "success") {
                  fill = "#f0fdf4";
                  stroke = "#22c55e";
                  text = "#15803d";
                } else if (isActive) {
                  fill = "#eff6ff";
                  stroke = "#2563eb";
                  text = "#1e40af";
                }

                return (
                  <g key={n.val}>
                    {isActive && (
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r="22"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="2"
                        strokeDasharray="3 3"
                      />
                    )}
                    <circle cx={n.x} cy={n.y} r="18" fill={fill} stroke={stroke} strokeWidth="2" />
                    <text
                      x={n.x}
                      y={n.y + 5}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="bold"
                      fontFamily="monospace"
                      fill={text}
                    >
                      {n.val}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Operation Readout & Details */}
        <div className="lg:col-span-5 space-y-3">
          <div className="border-y border-slate-200 py-2.5 text-xs font-mono flex items-center justify-between">
            <span className="text-slate-500">TOTAL NODES:</span>
            <span className="font-bold text-slate-900">{nodes.length}</span>
            <span className="text-slate-500">SEARCH TIME:</span>
            <span className="font-bold text-blue-700">O(h) → O(log n)</span>
          </div>

          <div
            className={`p-3 rounded-r-lg border-l-4 text-xs sm:text-[13px] font-mono leading-relaxed ${
              statusType === "success"
                ? "border-emerald-600 bg-emerald-50/70 text-emerald-950"
                : statusType === "fail"
                ? "border-rose-600 bg-rose-50/70 text-rose-950"
                : "border-blue-600 bg-blue-50/70 text-blue-950"
            }`}
          >
            {statusMsg}
          </div>

          {/* Three Deletion Cases Summary */}
          <div className="border-t border-slate-200 pt-3 text-xs space-y-2">
            <p className="font-mono font-bold text-slate-800 uppercase tracking-wider">
              BST Deletion Cases:
            </p>
            <div className="border-l-2 border-slate-400 pl-3">
              <span className="font-bold text-slate-900">Case 1: Leaf Node</span> — Remove node and set parent pointer to null (O(1)).
            </div>
            <div className="border-l-2 border-amber-500 pl-3">
              <span className="font-bold text-slate-900">Case 2: Node with 1 Child</span> — Bypass node by pointing parent directly to the single child.
            </div>
            <div className="border-l-2 border-purple-600 pl-3">
              <span className="font-bold text-slate-900">Case 3: Node with 2 Children</span> — Replace node value with its Inorder Successor (min of right subtree), then delete successor.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   4. Tree Height, Depth & Diameter Visualizer
───────────────────────────────────────── */
function HeightDepthVisualizer() {
  const [hoveredNode, setHoveredNode] = useState(null);

  const treeNodes = [
    { id: 1, val: 1, x: 250, y: 35, level: 0, depth: 0, height: 2 },
    { id: 2, val: 2, x: 130, y: 110, level: 1, depth: 1, height: 1 },
    { id: 3, val: 3, x: 370, y: 110, level: 1, depth: 1, height: 1 },
    { id: 4, val: 4, x: 70, y: 185, level: 2, depth: 2, height: 0 },
    { id: 5, val: 5, x: 190, y: 185, level: 2, depth: 2, height: 0 },
    { id: 6, val: 6, x: 310, y: 185, level: 2, depth: 2, height: 0 },
    { id: 7, val: 7, x: 430, y: 185, level: 2, depth: 2, height: 0 },
  ];

  const edges = [
    [1, 2],
    [1, 3],
    [2, 4],
    [2, 5],
    [3, 6],
    [3, 7],
  ];

  const sel = hoveredNode ? treeNodes.find((n) => n.id === hoveredNode) : treeNodes[0];

  return (
    <div className="w-full my-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG with Level Lines */}
        <div className="md:col-span-7 bg-slate-50/70 border border-slate-200 rounded-xl p-4 overflow-x-auto">
          <svg viewBox="0 0 500 220" className="w-full min-w-[340px] max-w-[480px] mx-auto">
            {/* Horizontal Level Guides */}
            <line x1="10" y1="35" x2="490" y2="35" stroke="#e2e8f0" strokeDasharray="3 3" />
            <text x="15" y="30" fill="#94a3b8" fontSize="9" fontFamily="monospace">
              Level 0 (Depth 0)
            </text>

            <line x1="10" y1="110" x2="490" y2="110" stroke="#e2e8f0" strokeDasharray="3 3" />
            <text x="15" y="105" fill="#94a3b8" fontSize="9" fontFamily="monospace">
              Level 1 (Depth 1)
            </text>

            <line x1="10" y1="185" x2="490" y2="185" stroke="#e2e8f0" strokeDasharray="3 3" />
            <text x="15" y="180" fill="#94a3b8" fontSize="9" fontFamily="monospace">
              Level 2 (Depth 2)
            </text>

            {/* Edges */}
            {edges.map(([a, b]) => {
              const na = treeNodes.find((n) => n.id === a);
              const nb = treeNodes.find((n) => n.id === b);
              return (
                <line
                  key={`${a}-${b}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke="#cbd5e1"
                  strokeWidth="1.5"
                />
              );
            })}

            {/* Nodes */}
            {treeNodes.map((n) => (
              <g
                key={n.id}
                onMouseEnter={() => setHoveredNode(n.id)}
                className="cursor-pointer"
              >
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="18"
                  fill={sel?.id === n.id ? "#eff6ff" : "#ffffff"}
                  stroke={sel?.id === n.id ? "#2563eb" : "#94a3b8"}
                  strokeWidth={sel?.id === n.id ? "2.5" : "1.5"}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="bold"
                  fontFamily="monospace"
                  fill="#1e293b"
                >
                  {n.val}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Node Metrics Inspection Card */}
        <div className="md:col-span-5 space-y-2">
          <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-500">
            Hover Node to Inspect Metrics:
          </h4>
          <div className="border-l-2 border-blue-600 pl-4 py-1 space-y-1 text-xs sm:text-sm font-mono">
            <p>
              Node Value: <span className="font-bold text-blue-700">{sel.val}</span>
            </p>
            <p>
              Depth (Edges from Root): <span className="font-bold text-slate-900">{sel.depth}</span>
            </p>
            <p>
              Height (Edges to Deepest Leaf):{" "}
              <span className="font-bold text-slate-900">{sel.height}</span>
            </p>
            <p>
              Level: <span className="font-bold text-slate-900">{sel.level}</span>
            </p>
          </div>
          <p className="text-xs text-slate-500 font-mono mt-2">
            Key Invariant: Tree Height = Height(Root) = 2.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   5. Tree Diameter & Lowest Common Ancestor (LCA)
───────────────────────────────────────── */
function LCADiameterVisualizer() {
  const [mode, setMode] = useState("diameter");

  // Diameter path: 4 → 2 → 1 → 3 → 7 (edges = 4, nodes = 5)
  const diameterNodes = [4, 2, 1, 3, 7];
  // LCA of (4, 5) = 2; LCA of (4, 7) = 1
  const lcaCase = { a: 4, b: 7, lca: 1 };

  const nodes = [
    { id: 1, val: 1, x: 250, y: 35 },
    { id: 2, val: 2, x: 130, y: 110 },
    { id: 3, val: 3, x: 370, y: 110 },
    { id: 4, val: 4, x: 70, y: 185 },
    { id: 5, val: 5, x: 190, y: 185 },
    { id: 6, val: 6, x: 310, y: 185 },
    { id: 7, val: 7, x: 430, y: 185 },
  ];
  const edges = [
    [1, 2],
    [1, 3],
    [2, 4],
    [2, 5],
    [3, 6],
    [3, 7],
  ];

  return (
    <div className="w-full my-6">
      <div className="flex items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setMode("diameter")}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
            mode === "diameter"
              ? "bg-slate-900 text-white shadow-2xs"
              : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
          }`}
        >
          Tree Diameter Path
        </button>
        <button
          type="button"
          onClick={() => setMode("lca")}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
            mode === "lca"
              ? "bg-slate-900 text-white shadow-2xs"
              : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
          }`}
        >
          Lowest Common Ancestor (LCA)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 bg-slate-50/70 border border-slate-200 rounded-xl p-4 overflow-x-auto">
          <svg viewBox="0 0 500 220" className="w-full min-w-[340px] max-w-[480px] mx-auto">
            {edges.map(([a, b]) => {
              const na = nodes.find((n) => n.id === a);
              const nb = nodes.find((n) => n.id === b);
              const isHighlightEdge =
                mode === "diameter"
                  ? (a === 1 && b === 2) ||
                    (a === 1 && b === 3) ||
                    (a === 2 && b === 4) ||
                    (a === 3 && b === 7)
                  : (a === 1 && b === 2) ||
                    (a === 2 && b === 4) ||
                    (a === 1 && b === 3) ||
                    (a === 3 && b === 7);

              return (
                <line
                  key={`${a}-${b}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke={isHighlightEdge ? (mode === "diameter" ? "#f59e0b" : "#2563eb") : "#cbd5e1"}
                  strokeWidth={isHighlightEdge ? "2.5" : "1.5"}
                />
              );
            })}

            {nodes.map((n) => {
              let fill = "#ffffff";
              let stroke = "#94a3b8";
              let text = "#1e293b";

              if (mode === "diameter" && diameterNodes.includes(n.id)) {
                fill = "#fef3c7";
                stroke = "#d97706";
                text = "#92400e";
              } else if (mode === "lca") {
                if (n.id === lcaCase.lca) {
                  fill = "#f0fdf4";
                  stroke = "#16a34a";
                  text = "#15803d";
                } else if (n.id === lcaCase.a || n.id === lcaCase.b) {
                  fill = "#eff6ff";
                  stroke = "#2563eb";
                  text = "#1e40af";
                }
              }

              return (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="18" fill={fill} stroke={stroke} strokeWidth="2" />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="bold"
                    fontFamily="monospace"
                    fill={text}
                  >
                    {n.val}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="md:col-span-5 space-y-2">
          {mode === "diameter" ? (
            <>
              <h4 className="text-base font-bold text-slate-900 font-mono">
                Diameter = Longest Path (4 Edges)
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Path: <span className="font-mono font-bold text-amber-800">4 → 2 → 1 → 3 → 7</span>.
                Notice that diameter is the distance between the two farthest nodes in the tree.
              </p>
              <div className="border-l-2 border-amber-500 pl-3 py-1 text-xs font-mono text-amber-950 font-semibold">
                Single-pass O(n) formula: diameter = max(left_height + right_height + 2)
              </div>
            </>
          ) : (
            <>
              <h4 className="text-base font-bold text-slate-900 font-mono">
                LCA(4, 7) = Node 1
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Ancestors of 4: [4, 2, 1]. Ancestors of 7: [7, 3, 1]. The deepest common ancestor
                shared by both nodes is <span className="font-mono font-bold text-emerald-700">Node 1</span>.
              </p>
              <div className="border-l-2 border-emerald-600 pl-3 py-1 text-xs font-mono text-emerald-950 font-semibold">
                LCA rule: If root matches p or q, or p and q lie in opposite subtrees, root is the LCA.
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   6. Tree Construction Visualizer (Light Theme)
───────────────────────────────────────── */
function TreeConstructionVisualizer() {
  const STEPS = [
    {
      step: 1,
      title: "Root is Preorder[0] = 1",
      preRem: "[2, 4, 5, 3, 6, 7]",
      inRem: "[4, 2, 5]  |  1  |  [6, 3, 7]",
      desc: "First element of preorder is always the root. We locate '1' in inorder: left subtree consists of {4, 2, 5}, right subtree consists of {6, 3, 7}.",
      nodes: [{ id: 1, val: 1, x: 250, y: 35, active: true }],
      edges: [],
    },
    {
      step: 2,
      title: "Left Child of 1 is Preorder[1] = 2",
      preRem: "[4, 5, 3, 6, 7]",
      inRem: "[4]  |  2  |  [5]",
      desc: "Next preorder element for left range is '2'. In inorder range [4, 2, 5], '2' splits into left child {4} and right child {5}.",
      nodes: [
        { id: 1, val: 1, x: 250, y: 35, active: false },
        { id: 2, val: 2, x: 130, y: 110, active: true },
      ],
      edges: [[1, 2]],
    },
    {
      step: 3,
      title: "Attach Leaves 4 and 5 to Node 2",
      preRem: "[3, 6, 7]",
      inRem: "[6, 3, 7] for right subtree",
      desc: "'4' and '5' are single-element ranges in inorder, terminating their recursion as leaves of Node 2.",
      nodes: [
        { id: 1, val: 1, x: 250, y: 35, active: false },
        { id: 2, val: 2, x: 130, y: 110, active: false },
        { id: 4, val: 4, x: 70, y: 185, active: true },
        { id: 5, val: 5, x: 190, y: 185, active: true },
      ],
      edges: [
        [1, 2],
        [2, 4],
        [2, 5],
      ],
    },
    {
      step: 4,
      title: "Right Subtree of 1: Root is 3",
      preRem: "[6, 7]",
      inRem: "[6]  |  3  |  [7]",
      desc: "Advancing preorder for right subtree gives '3'. In inorder range [6, 3, 7], '3' partitions into left child {6} and right child {7}.",
      nodes: [
        { id: 1, val: 1, x: 250, y: 35, active: false },
        { id: 2, val: 2, x: 130, y: 110, active: false },
        { id: 4, val: 4, x: 70, y: 185, active: false },
        { id: 5, val: 5, x: 190, y: 185, active: false },
        { id: 3, val: 3, x: 370, y: 110, active: true },
      ],
      edges: [
        [1, 2],
        [2, 4],
        [2, 5],
        [1, 3],
      ],
    },
    {
      step: 5,
      title: "Attach Leaves 6 and 7 to Node 3",
      preRem: "[] (Exhausted)",
      inRem: "[] (All placed)",
      desc: "'6' and '7' are placed as children of Node 3. Full unique binary tree reconstructed successfully!",
      nodes: [
        { id: 1, val: 1, x: 250, y: 35, active: false },
        { id: 2, val: 2, x: 130, y: 110, active: false },
        { id: 4, val: 4, x: 70, y: 185, active: false },
        { id: 5, val: 5, x: 190, y: 185, active: false },
        { id: 3, val: 3, x: 370, y: 110, active: false },
        { id: 6, val: 6, x: 310, y: 185, active: true },
        { id: 7, val: 7, x: 430, y: 185, active: true },
      ],
      edges: [
        [1, 2],
        [2, 4],
        [2, 5],
        [1, 3],
        [3, 6],
        [3, 7],
      ],
    },
  ];

  const [step, setStep] = useState(0);
  const cur = STEPS[step];

  return (
    <div className="w-full my-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* SVG Reconstructed Tree */}
        <div className="md:col-span-7 bg-slate-50/70 border border-slate-200 rounded-xl p-4 overflow-x-auto">
          <svg viewBox="0 0 500 220" className="w-full min-w-[340px] max-w-[480px] mx-auto">
            {cur.edges.map(([a, b]) => {
              const na = cur.nodes.find((n) => n.id === a);
              const nb = cur.nodes.find((n) => n.id === b);
              return (
                <line
                  key={`${a}-${b}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                />
              );
            })}
            {cur.nodes.map((n) => (
              <g key={n.id}>
                {n.active && (
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="22"
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeDasharray="3 3"
                  />
                )}
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="18"
                  fill={n.active ? "#eff6ff" : "#ffffff"}
                  stroke={n.active ? "#2563eb" : "#94a3b8"}
                  strokeWidth="2"
                />
                <text
                  x={n.x}
                  y={n.y + 5}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="bold"
                  fontFamily="monospace"
                  fill="#1e293b"
                >
                  {n.val}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Step details & controls */}
        <div className="md:col-span-5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2 text-xs font-mono">
            <span className="font-bold text-blue-700">STEP 0{cur.step} / 05</span>
            <span className="text-slate-500 font-semibold">{cur.title}</span>
          </div>

          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed">{cur.desc}</p>

          <div className="bg-slate-100 p-2.5 rounded border border-slate-200 text-xs font-mono space-y-1">
            <p>
              <span className="text-slate-500">Preorder remaining:</span> {cur.preRem}
            </p>
            <p>
              <span className="text-slate-500">Inorder partition:</span> {cur.inRem}
            </p>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setStep((p) => Math.max(0, p - 1))}
              disabled={step === 0}
              className="px-3 py-1 rounded-lg border border-slate-300 text-xs font-mono font-bold bg-white text-slate-800 disabled:opacity-40 cursor-pointer"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => setStep((p) => Math.min(STEPS.length - 1, p + 1))}
              disabled={step === STEPS.length - 1}
              className="px-3 py-1 rounded-lg border border-slate-300 text-xs font-mono font-bold bg-slate-900 text-white disabled:opacity-40 cursor-pointer"
            >
              Next →
            </button>
            <button
              type="button"
              onClick={() => setStep(0)}
              className="px-3 py-1 rounded-lg border border-slate-300 text-xs font-mono font-bold bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   7. AVL Tree Visualizer (Interactive Rotations)
───────────────────────────────────────── */
function AVLVisualizer() {
  const [rotationType, setRotationType] = useState("LL");
  const [step, setStep] = useState(0);

  const ROTATIONS = {
    LL: {
      name: "LL Rotation (Right Rotation)",
      cause: "Insertion into Left Subtree of Left Child.",
      steps: [
        {
          title: "Imbalance Created (BF = +2 at Node 30)",
          desc: "Key 10 inserted into left of 20 (left of 30). Node 30 has left height 2, right height 0. Balance Factor = +2 violates AVL invariant (|BF| ≤ 1).",
          bf: { 30: "+2", 20: "+1", 10: "0" },
          nodes: [
            { val: 30, x: 280, y: 35, status: "violating", bf: "+2" },
            { val: 20, x: 190, y: 105, status: "pivot", bf: "+1" },
            { val: 10, x: 110, y: 175, status: "inserted", bf: "0" },
          ],
          edges: [
            [30, 20],
            [20, 10],
          ],
        },
        {
          title: "Applying Right Rotation on Node 30",
          desc: "Pivot is Node 20. Node 20 is pulled UP to become new root. Node 30 rotates DOWN to become 20's right child.",
          bf: { 30: "rot", 20: "pivot", 10: "0" },
          nodes: [
            { val: 30, x: 330, y: 85, status: "moving", bf: "down" },
            { val: 20, x: 250, y: 55, status: "pivot", bf: "up" },
            { val: 10, x: 150, y: 145, status: "normal", bf: "0" },
          ],
          edges: [
            [20, 10],
            [20, 30],
          ],
        },
        {
          title: "Rebalanced State (All |BF| ≤ 1)",
          desc: "Node 20 is now root. Left child is 10, right child is 30. All balance factors are 0. AVL balance restored in O(1) time!",
          bf: { 20: "0", 10: "0", 30: "0" },
          nodes: [
            { val: 20, x: 250, y: 40, status: "balanced", bf: "0" },
            { val: 10, x: 150, y: 125, status: "balanced", bf: "0" },
            { val: 30, x: 350, y: 125, status: "balanced", bf: "0" },
          ],
          edges: [
            [20, 10],
            [20, 30],
          ],
        },
      ],
    },
    RR: {
      name: "RR Rotation (Left Rotation)",
      cause: "Insertion into Right Subtree of Right Child.",
      steps: [
        {
          title: "Imbalance Created (BF = -2 at Node 10)",
          desc: "Key 30 inserted into right of 20 (right of 10). Node 10 has left height 0, right height 2. Balance Factor = -2 violates AVL invariant.",
          bf: { 10: "-2", 20: "-1", 30: "0" },
          nodes: [
            { val: 10, x: 180, y: 35, status: "violating", bf: "-2" },
            { val: 20, x: 270, y: 105, status: "pivot", bf: "-1" },
            { val: 30, x: 360, y: 175, status: "inserted", bf: "0" },
          ],
          edges: [
            [10, 20],
            [20, 30],
          ],
        },
        {
          title: "Applying Left Rotation on Node 10",
          desc: "Pivot is Node 20. Node 20 is pulled UP to become new root. Node 10 rotates DOWN to become 20's left child.",
          bf: { 10: "rot", 20: "pivot", 30: "0" },
          nodes: [
            { val: 10, x: 150, y: 85, status: "moving", bf: "down" },
            { val: 20, x: 250, y: 55, status: "pivot", bf: "up" },
            { val: 30, x: 350, y: 145, status: "normal", bf: "0" },
          ],
          edges: [
            [20, 10],
            [20, 30],
          ],
        },
        {
          title: "Rebalanced State (All |BF| ≤ 1)",
          desc: "Node 20 is root with children 10 and 30. Height is 2. Perfectly balanced AVL tree!",
          bf: { 20: "0", 10: "0", 30: "0" },
          nodes: [
            { val: 20, x: 250, y: 40, status: "balanced", bf: "0" },
            { val: 10, x: 150, y: 125, status: "balanced", bf: "0" },
            { val: 30, x: 350, y: 125, status: "balanced", bf: "0" },
          ],
          edges: [
            [20, 10],
            [20, 30],
          ],
        },
      ],
    },
    LR: {
      name: "LR Rotation (Left-Right Double Rotation)",
      cause: "Insertion into Right Subtree of Left Child.",
      steps: [
        {
          title: "Imbalance Created (BF = +2 at Node 30, BF = -1 at Node 10)",
          desc: "Key 20 inserted into right of 10. Node 30 has left-leaning imbalance with a right-leaning child (LR shape). Single rotation cannot resolve this.",
          bf: { 30: "+2", 10: "-1", 20: "0" },
          nodes: [
            { val: 30, x: 280, y: 35, status: "violating", bf: "+2" },
            { val: 10, x: 180, y: 105, status: "pivot", bf: "-1" },
            { val: 20, x: 250, y: 175, status: "inserted", bf: "0" },
          ],
          edges: [
            [30, 10],
            [10, 20],
          ],
        },
        {
          title: "Step 1: Left-Rotate Left Child (Node 10)",
          desc: "Left-rotate around Node 10. Node 20 ascends to become 30's left child, pushing 10 to 20's left. Converts LR case into standard LL case!",
          bf: { 30: "+2", 20: "+1", 10: "0" },
          nodes: [
            { val: 30, x: 280, y: 35, status: "violating", bf: "+2" },
            { val: 20, x: 190, y: 105, status: "pivot", bf: "+1" },
            { val: 10, x: 110, y: 175, status: "normal", bf: "0" },
          ],
          edges: [
            [30, 20],
            [20, 10],
          ],
        },
        {
          title: "Step 2: Right-Rotate Parent (Node 30)",
          desc: "Right-rotate around Node 30. Node 20 becomes new root with children 10 and 30. All balance factors restored to 0!",
          bf: { 20: "0", 10: "0", 30: "0" },
          nodes: [
            { val: 20, x: 250, y: 40, status: "balanced", bf: "0" },
            { val: 10, x: 150, y: 125, status: "balanced", bf: "0" },
            { val: 30, x: 350, y: 125, status: "balanced", bf: "0" },
          ],
          edges: [
            [20, 10],
            [20, 30],
          ],
        },
      ],
    },
    RL: {
      name: "RL Rotation (Right-Left Double Rotation)",
      cause: "Insertion into Left Subtree of Right Child.",
      steps: [
        {
          title: "Imbalance Created (BF = -2 at Node 10, BF = +1 at Node 30)",
          desc: "Key 20 inserted into left of 30. Node 10 has right-leaning imbalance with a left-leaning child (RL shape).",
          bf: { 10: "-2", 30: "+1", 20: "0" },
          nodes: [
            { val: 10, x: 180, y: 35, status: "violating", bf: "-2" },
            { val: 30, x: 280, y: 105, status: "pivot", bf: "+1" },
            { val: 20, x: 210, y: 175, status: "inserted", bf: "0" },
          ],
          edges: [
            [10, 30],
            [30, 20],
          ],
        },
        {
          title: "Step 1: Right-Rotate Right Child (Node 30)",
          desc: "Right-rotate around Node 30. Node 20 ascends to become 10's right child, pushing 30 to 20's right. Converts RL into standard RR case!",
          bf: { 10: "-2", 20: "-1", 30: "0" },
          nodes: [
            { val: 10, x: 180, y: 35, status: "violating", bf: "-2" },
            { val: 20, x: 270, y: 105, status: "pivot", bf: "-1" },
            { val: 30, x: 360, y: 175, status: "normal", bf: "0" },
          ],
          edges: [
            [10, 20],
            [20, 30],
          ],
        },
        {
          title: "Step 2: Left-Rotate Parent (Node 10)",
          desc: "Left-rotate around Node 10. Node 20 becomes new root with children 10 and 30. Perfectly balanced AVL tree!",
          bf: { 20: "0", 10: "0", 30: "0" },
          nodes: [
            { val: 20, x: 250, y: 40, status: "balanced", bf: "0" },
            { val: 10, x: 150, y: 125, status: "balanced", bf: "0" },
            { val: 30, x: 350, y: 125, status: "balanced", bf: "0" },
          ],
          edges: [
            [20, 10],
            [20, 30],
          ],
        },
      ],
    },
  };

  const currentRotation = ROTATIONS[rotationType];
  const curStep = currentRotation.steps[step];

  const handleSelectRotation = (type) => {
    setRotationType(type);
    setStep(0);
  };

  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            ⚖️ AVL Tree Rotations Workbench
          </h3>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            Balance Factor (BF) = Height(Left) − Height(Right) ∈ {"{-1, 0, 1}"}
          </p>
        </div>

        {/* 4 Rotation Tabs */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {["LL", "RR", "LR", "RL"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => handleSelectRotation(type)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                rotationType === type
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {type} Rotation
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* SVG Rebalancing Canvas */}
        <div className="lg:col-span-7 bg-slate-50/70 border border-slate-200 rounded-xl p-4 overflow-x-auto">
          <svg viewBox="0 0 500 230" className="w-full min-w-[340px] max-w-[480px] mx-auto">
            {/* Edges */}
            {curStep.edges.map(([a, b]) => {
              const na = curStep.nodes.find((n) => n.val === a);
              const nb = curStep.nodes.find((n) => n.val === b);
              if (!na || !nb) return null;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke="#94a3b8"
                  strokeWidth="2"
                />
              );
            })}

            {/* Nodes */}
            {curStep.nodes.map((n) => {
              let stroke = "#94a3b8";
              let fill = "#ffffff";
              let text = "#1e293b";

              if (n.status === "violating") {
                stroke = "#e11d48";
                fill = "#ffe4e6";
                text = "#9f1239";
              } else if (n.status === "pivot") {
                stroke = "#d97706";
                fill = "#fef3c7";
                text = "#92400e";
              } else if (n.status === "balanced") {
                stroke = "#16a34a";
                fill = "#dcfce7";
                text = "#15803d";
              } else if (n.status === "inserted") {
                stroke = "#2563eb";
                fill = "#eff6ff";
                text = "#1e40af";
              }

              return (
                <g key={n.val}>
                  {n.status === "violating" && (
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r="24"
                      fill="none"
                      stroke="#f43f5e"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />
                  )}
                  <circle cx={n.x} cy={n.y} r="19" fill={fill} stroke={stroke} strokeWidth="2.5" />
                  <text
                    x={n.x}
                    y={n.y + 5}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fontFamily="monospace"
                    fill={text}
                  >
                    {n.val}
                  </text>
                  <text
                    x={n.x + 24}
                    y={n.y - 4}
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="monospace"
                    fill={n.status === "violating" ? "#e11d48" : "#475569"}
                  >
                    BF:{n.bf}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* SVG Legend */}
          <div className="flex items-center gap-4 mt-3 text-[11px] font-mono font-medium text-slate-600 flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-200 border border-rose-600 inline-block" /> Violating Node (|BF|&gt;1)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-200 border border-amber-600 inline-block" /> Pivot
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-200 border border-emerald-600 inline-block" /> Balanced (|BF|≤1)
            </span>
          </div>
        </div>

        {/* Step Details & Interactive Controls */}
        <div className="lg:col-span-5 space-y-3.5">
          <div className="border-b border-slate-200 pb-2.5">
            <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
              {currentRotation.name}
            </span>
            <h4 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
              {curStep.title}
            </h4>
          </div>

          <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed font-medium">
            {curStep.desc}
          </p>

          <div className="border-l-2 border-blue-600 pl-3 py-1 bg-blue-50/50 text-xs font-mono text-blue-950">
            <span className="font-bold">Cause: </span>
            {currentRotation.cause}
          </div>

          {/* Step Navigator */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setStep((p) => Math.max(0, p - 1))}
              disabled={step === 0}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold bg-white text-slate-800 disabled:opacity-40 cursor-pointer shadow-2xs"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => setStep((p) => Math.min(currentRotation.steps.length - 1, p + 1))}
              disabled={step === currentRotation.steps.length - 1}
              className="px-3.5 py-1.5 rounded-lg border border-slate-900 text-xs font-mono font-bold bg-slate-900 text-white disabled:opacity-40 cursor-pointer shadow-2xs hover:bg-black"
            >
              Next Step →
            </button>
            <button
              type="button"
              onClick={() => setStep(0)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono font-bold bg-white text-slate-700 hover:bg-slate-50 cursor-pointer shadow-2xs"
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
   8. B-Tree Multiway Visualizer (Interactive)
───────────────────────────────────────── */
function BTreeVisualizer() {
  const [activeKey, setActiveKey] = useState(null);
  const [searchLog, setSearchLog] = useState("Click a key to trace multiway branching search.");
  const [splitStep, setSplitStep] = useState(0);
  const [mode, setMode] = useState("search"); // 'search' | 'split'

  const handleSearch = (target) => {
    setActiveKey(target);
    if (target === 30) {
      setSearchLog(`Key 30 compared against Root [30] → EQUAL! Found at root in 1 disk I/O.`);
    } else if (target === 10 || target === 20) {
      setSearchLog(`Key ${target} < 30 → Follow left child pointer to [10 | 20]. Found in 2 disk I/O operations.`);
    } else if (target === 40 || target === 50) {
      setSearchLog(`Key ${target} > 30 → Follow right child pointer to [40 | 50]. Found in 2 disk I/O operations.`);
    } else {
      setSearchLog(`Key ${target} not found after checking root [30] and matching child node.`);
    }
  };

  return (
    <div className="w-full my-6">
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            📚 B-Tree Multiway Search &amp; Node Splitting
          </h3>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            Order t = 2 (2-3-4 Tree): Max keys per node = 2t−1 = 3, Max children = 2t = 4.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode("search")}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              mode === "search"
                ? "bg-slate-900 text-white shadow-2xs"
                : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            Multiway Search
          </button>
          <button
            type="button"
            onClick={() => setMode("split")}
            className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
              mode === "split"
                ? "bg-slate-900 text-white shadow-2xs"
                : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
            }`}
          >
            Node Splitting Demo
          </button>
        </div>
      </div>

      {mode === "search" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* SVG Multiway B-Tree */}
          <div className="lg:col-span-7 bg-slate-50/70 border border-slate-200 rounded-xl p-4 overflow-x-auto">
            <svg viewBox="0 0 500 190" className="w-full min-w-[340px] max-w-[480px] mx-auto">
              {/* Edges from Root */}
              <line
                x1="250"
                y1="45"
                x2="120"
                y2="120"
                stroke={activeKey !== null && activeKey < 30 ? "#2563eb" : "#94a3b8"}
                strokeWidth={activeKey !== null && activeKey < 30 ? "2.5" : "1.5"}
              />
              <line
                x1="250"
                y1="45"
                x2="380"
                y2="120"
                stroke={activeKey !== null && activeKey > 30 ? "#2563eb" : "#94a3b8"}
                strokeWidth={activeKey !== null && activeKey > 30 ? "2.5" : "1.5"}
              />

              {/* Root Node [ 30 ] */}
              <rect
                x="220"
                y="20"
                width="60"
                height="30"
                rx="6"
                fill={activeKey === 30 ? "#dbeafe" : "#ffffff"}
                stroke={activeKey === 30 ? "#2563eb" : "#64748b"}
                strokeWidth={activeKey === 30 ? "2.5" : "1.5"}
              />
              <text
                x="250"
                y="40"
                textAnchor="middle"
                fontSize="13"
                fontFamily="monospace"
                fontWeight="bold"
                fill={activeKey === 30 ? "#1d4ed8" : "#1e293b"}
              >
                30
              </text>

              {/* Left Child [ 10 | 20 ] */}
              <g>
                <rect
                  x="70"
                  y="120"
                  width="100"
                  height="30"
                  rx="6"
                  fill={activeKey !== null && activeKey < 30 ? "#eff6ff" : "#ffffff"}
                  stroke={activeKey !== null && activeKey < 30 ? "#2563eb" : "#64748b"}
                  strokeWidth="1.5"
                />
                <line x1="120" y1="120" x2="120" y2="150" stroke="#cbd5e1" strokeWidth="1" />
                <text
                  x="95"
                  y="140"
                  textAnchor="middle"
                  fontSize="13"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill={activeKey === 10 ? "#1d4ed8" : "#1e293b"}
                >
                  10
                </text>
                <text
                  x="145"
                  y="140"
                  textAnchor="middle"
                  fontSize="13"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill={activeKey === 20 ? "#1d4ed8" : "#1e293b"}
                >
                  20
                </text>
              </g>

              {/* Right Child [ 40 | 50 ] */}
              <g>
                <rect
                  x="330"
                  y="120"
                  width="100"
                  height="30"
                  rx="6"
                  fill={activeKey !== null && activeKey > 30 ? "#eff6ff" : "#ffffff"}
                  stroke={activeKey !== null && activeKey > 30 ? "#2563eb" : "#64748b"}
                  strokeWidth="1.5"
                />
                <line x1="380" y1="120" x2="380" y2="150" stroke="#cbd5e1" strokeWidth="1" />
                <text
                  x="355"
                  y="140"
                  textAnchor="middle"
                  fontSize="13"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill={activeKey === 40 ? "#1d4ed8" : "#1e293b"}
                >
                  40
                </text>
                <text
                  x="405"
                  y="140"
                  textAnchor="middle"
                  fontSize="13"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill={activeKey === 50 ? "#1d4ed8" : "#1e293b"}
                >
                  50
                </text>
              </g>
            </svg>
          </div>

          {/* Search Controls & Details */}
          <div className="lg:col-span-5 space-y-3 font-mono text-xs">
            <span className="text-slate-500 font-bold uppercase tracking-wider block">
              Test Multiway Search Keys:
            </span>
            <div className="flex items-center gap-2 flex-wrap">
              {[10, 20, 30, 40, 50, 45].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleSearch(k)}
                  className={`px-3 py-1 rounded-lg border font-bold transition-all cursor-pointer ${
                    activeKey === k
                      ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                      : "bg-white border-slate-300 text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  Find {k}
                </button>
              ))}
            </div>

            <div className="p-3 rounded-r-lg border-l-4 border-blue-600 bg-blue-50/70 text-slate-900 leading-relaxed">
              {searchLog}
            </div>

            <p className="text-slate-500 text-[11px] leading-relaxed">
              In secondary storage, every node corresponds to a disk block (page). Multiway fanout ensures lookups complete in O(log_t n) disk accesses!
            </p>
          </div>
        </div>
      ) : (
        /* Mode 2: Node Splitting Demo */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 bg-slate-50/70 border border-slate-200 rounded-xl p-4 overflow-x-auto">
            <svg viewBox="0 0 500 190" className="w-full min-w-[340px] max-w-[480px] mx-auto">
              {splitStep === 0 && (
                <g>
                  <text x="250" y="50" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#64748b">
                    Full Leaf Node (Capacity: 3 keys)
                  </text>
                  <rect x="160" y="80" width="180" height="36" rx="6" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
                  <line x1="220" y1="80" x2="220" y2="116" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1="280" y1="80" x2="280" y2="116" stroke="#cbd5e1" strokeWidth="1" />
                  <text x="190" y="103" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="bold">10</text>
                  <text x="250" y="103" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="bold">20</text>
                  <text x="310" y="103" textAnchor="middle" fontSize="14" fontFamily="monospace" fontWeight="bold">25</text>
                </g>
              )}

              {splitStep === 1 && (
                <g>
                  <text x="250" y="45" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#e11d48" fontWeight="bold">
                    Overflow: Inserted Key 15 (4 keys &gt; 2t−1)
                  </text>
                  <rect x="130" y="80" width="240" height="36" rx="6" fill="#ffe4e6" stroke="#e11d48" strokeWidth="2" strokeDasharray="4 2" />
                  <text x="160" y="103" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold">10</text>
                  <text x="220" y="103" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold" fill="#2563eb">15 (new)</text>
                  <text x="280" y="103" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold" fill="#d97706">20 (med)</text>
                  <text x="340" y="103" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold">25</text>
                </g>
              )}

              {splitStep === 2 && (
                <g>
                  {/* Edges */}
                  <line x1="250" y1="55" x2="160" y2="120" stroke="#16a34a" strokeWidth="2" />
                  <line x1="250" y1="55" x2="340" y2="120" stroke="#16a34a" strokeWidth="2" />

                  {/* Promoted Median [ 20 ] */}
                  <rect x="220" y="25" width="60" height="30" rx="6" fill="#dcfce7" stroke="#16a34a" strokeWidth="2" />
                  <text x="250" y="45" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold" fill="#15803d">20</text>

                  {/* Left split node [ 10 | 15 ] */}
                  <rect x="110" y="120" width="100" height="30" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                  <text x="135" y="140" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold">10</text>
                  <text x="185" y="140" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold">15</text>

                  {/* Right split node [ 25 ] */}
                  <rect x="310" y="120" width="60" height="30" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="1.5" />
                  <text x="340" y="140" textAnchor="middle" fontSize="13" fontFamily="monospace" fontWeight="bold">25</text>
                </g>
              )}
            </svg>
          </div>

          {/* Splitting Steps */}
          <div className="lg:col-span-5 space-y-3 font-mono text-xs">
            <h4 className="font-bold text-slate-900 uppercase">
              {splitStep === 0 && "1. Full Node at Capacity (3 Keys)"}
              {splitStep === 1 && "2. Key 15 Added → Overflow Triggered"}
              {splitStep === 2 && "3. Median Promoted Upwards to Parent"}
            </h4>

            <p className="text-slate-700 leading-relaxed">
              {splitStep === 0 && "Node currently contains 3 keys [10, 20, 25], which is the maximum permitted for order t = 2 (2t−1 = 3)."}
              {splitStep === 1 && "Inserting 15 exceeds capacity (4 keys). The node must split at the median key (20) to maintain B-Tree balance invariants."}
              {splitStep === 2 && "Median key 20 ascends to the parent node. The remaining keys divide into left [10, 15] and right [25] children. Tree grows in height strictly from the root!"}
            </p>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSplitStep((p) => Math.max(0, p - 1))}
                disabled={splitStep === 0}
                className="px-3 py-1.5 rounded-lg border border-slate-300 font-bold bg-white text-slate-800 disabled:opacity-40 cursor-pointer shadow-2xs"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() => setSplitStep((p) => Math.min(2, p + 1))}
                disabled={splitStep === 2}
                className="px-3.5 py-1.5 rounded-lg border border-slate-900 font-bold bg-slate-900 text-white disabled:opacity-40 cursor-pointer shadow-2xs hover:bg-black"
              >
                Next Step →
              </button>
              <button
                type="button"
                onClick={() => setSplitStep(0)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 font-bold bg-white text-slate-700 hover:bg-slate-50 cursor-pointer shadow-2xs"
              >
                ↺ Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   9. Tree Formulas & Reference Sheet
───────────────────────────────────────── */
function FormulaVariables({ vars }) {
  return (
    <div className="rounded-lg bg-slate-50 border-l-2 border-slate-400 px-3.5 py-2.5 mb-4 text-xs font-mono text-slate-700">
      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
        Variables in this section:
      </span>
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {vars.map(([sym, desc]) => (
          <span key={sym} className="inline-flex items-center gap-1">
            <strong className="text-slate-900">{sym}</strong> = <span>{desc}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function TreeFormulaSheet() {
  return (
    <div className="w-full space-y-10 my-6">
      {/* ── CONVENTIONS CALLOUT ── */}
      <div className="border-l-2 border-blue-600 bg-blue-50/50 p-4 sm:p-5 rounded-r-xl">
        <span className="text-blue-700 font-mono text-[11px] font-bold uppercase tracking-wider block mb-1">
          STANDARD FORMULA CONVENTIONS USED ACROSS ALL EXAMS
        </span>
        <div className="text-xs sm:text-sm text-slate-800 space-y-1 font-medium leading-relaxed">
          <p>
            • <strong className="font-mono text-slate-900">Level &amp; Depth:</strong> Root is at{" "}
            <span className="font-mono font-bold text-blue-700">Depth 0</span> (Level 0). Depth of node{" "}
            <code className="font-mono font-bold">u</code> is the count of edges from the root to <code className="font-mono font-bold">u</code>.
          </p>
          <p>
            • <strong className="font-mono text-slate-900">Height:</strong> Measured in{" "}
            <span className="font-mono font-bold text-blue-700">edges</span> on the longest downward path to a leaf. Height of leaf ={" "}
            <span className="font-mono font-bold">0</span>; Height of single-node root tree ={" "}
            <span className="font-mono font-bold">0</span>; Height of empty tree ={" "}
            <span className="font-mono font-bold">-1</span>.
          </p>
          <p>
            • <strong className="font-mono text-slate-900">Height of Tree:</strong> Defined as{" "}
            <code className="font-mono font-bold">Height(Root) = max(depth of all leaves)</code>.
          </p>
        </div>
      </div>

      {/* ── A. GENERAL TREE FORMULAS ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION A</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            General Tree Properties &amp; Formulas
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          A tree is a connected, undirected acyclic graph. Every node except the root has exactly one parent.
        </p>

        <FormulaVariables
          vars={[
            ["N", "total number of vertices / nodes in the tree"],
            ["E", "total number of undirected edges"],
            ["deg(v)", "degree of vertex v (number of incident edges)"],
          ]}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <div className="border-l-2 border-blue-600 pl-3.5 py-2 bg-white border border-slate-200/80 rounded-r-lg p-3">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
              Edge Count Formula
            </span>
            <p className="font-mono text-sm font-bold text-blue-700 mb-1">E = N - 1</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Every node except the single root has exactly 1 incoming parent edge.
            </p>
          </div>

          <div className="border-l-2 border-blue-600 pl-3.5 py-2 bg-white border border-slate-200/80 rounded-r-lg p-3">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
              Node Count from Edges
            </span>
            <p className="font-mono text-sm font-bold text-blue-700 mb-1">N = E + 1</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Knowing the edge count E allows immediate calculation of total vertices.
            </p>
          </div>

          <div className="border-l-2 border-emerald-600 pl-3.5 py-2 bg-white border border-slate-200/80 rounded-r-lg p-3">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
              Sum of Degrees (Handshaking)
            </span>
            <p className="font-mono text-sm font-bold text-emerald-800 mb-1">Σ deg(v) = 2(N - 1)</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Each undirected edge connects two endpoints, so sum of degrees is 2E.
            </p>
          </div>

          <div className="border-l-2 border-purple-600 pl-3.5 py-2 bg-white border border-slate-200/80 rounded-r-lg p-3">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
              Unique Path Invariant
            </span>
            <p className="font-mono text-xs font-bold text-purple-900 mb-1">Unique Simple Path</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Between any two vertices u and v, there is exactly one simple path (no cycles).
            </p>
          </div>

          <div className="border-l-2 border-rose-600 pl-3.5 py-2 bg-white border border-slate-200/80 rounded-r-lg p-3">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
              Edge Removal Cut
            </span>
            <p className="font-mono text-xs font-bold text-rose-800 mb-1">T - e = 2 Components</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Removing any single edge disconnects the tree into exactly two disjoint subtrees.
            </p>
          </div>

          <div className="border-l-2 border-amber-600 pl-3.5 py-2 bg-white border border-slate-200/80 rounded-r-lg p-3">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
              Edge Addition Cycle
            </span>
            <p className="font-mono text-xs font-bold text-amber-900 mb-1">T + e = Exactly 1 Cycle</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Adding an edge between any two non-adjacent vertices creates exactly one cycle.
            </p>
          </div>
        </div>
      </div>

      {/* ── B. ROOTED BINARY TREE BOUNDS ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION B</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Rooted Binary Tree Bounds (Height &amp; Levels)
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Mathematical relationships constraining binary tree capacity, depth, and height.
        </p>

        <FormulaVariables
          vars={[
            ["N", "total number of nodes"],
            ["H", "height of binary tree in edges (leaf has H = 0)"],
            ["L", "level index (root is at Level 0)"],
          ]}
        />

        <div className="w-full max-w-full min-w-0 overflow-x-auto border-t border-b border-slate-200 my-3">
          <table className="w-full min-w-[640px] text-xs sm:text-sm border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-100/70">
                <th className="py-2.5 px-3 font-mono font-bold text-slate-900">Metric / Property</th>
                <th className="py-2.5 px-3 font-mono font-bold text-blue-700">Formula</th>
                <th className="py-2.5 px-3 font-mono font-bold text-slate-700">Short Meaning / Derivation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono text-xs">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Max nodes at level L</td>
                <td className="py-2.5 px-3 font-bold text-blue-700">2^L</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Level 0 has 2⁰=1 node, Level 1 has 2, Level 2 has 4, etc.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Max nodes for height H</td>
                <td className="py-2.5 px-3 font-bold text-blue-700">2^(H+1) - 1</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Sum of geometric series 1 + 2 + 4 + ... + 2^H.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Min nodes for height H</td>
                <td className="py-2.5 px-3 font-bold text-blue-700">H + 1</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Occurs in a degenerate / skewed chain with 1 node per level.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Max height for N nodes</td>
                <td className="py-2.5 px-3 font-bold text-rose-700">N - 1</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Linear chain (left-skewed or right-skewed tree).</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Min height for N nodes</td>
                <td className="py-2.5 px-3 font-bold text-emerald-700">⌈log₂(N + 1)⌉ - 1 = ⌊log₂ N⌋</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Achieved when all levels are maximally packed (balanced).</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Max leaves for N nodes</td>
                <td className="py-2.5 px-3 font-bold text-blue-700">⌈N / 2⌉</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Achieved when all internal nodes have 2 children.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── C. BINARY TREE DEGREE INVARIANTS ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION C</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Binary Tree Child-Degree Invariants
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Invariants classifying nodes by their individual child counts (0, 1, or 2 children).
        </p>

        <FormulaVariables
          vars={[
            ["N", "total number of nodes"],
            ["n0", "number of leaf nodes (0 children)"],
            ["n1", "number of nodes with 1 child"],
            ["n2", "number of nodes with 2 children"],
          ]}
        />

        <div className="grid sm:grid-cols-2 gap-3.5 my-3">
          <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
            <span className="text-[11px] font-mono text-purple-700 uppercase tracking-wider block mb-1 font-bold">
              Fundamental Degree Invariant
            </span>
            <p className="font-mono text-base font-bold text-purple-900 mb-1">n0 = n2 + 1</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> In any non-empty binary tree, the number of leaves (n0) is always exactly one more than the number of nodes with two children (n2).
            </p>
          </div>

          <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-1 font-bold">
              Total Node Decomposition
            </span>
            <p className="font-mono text-base font-bold text-slate-900 mb-1">N = n0 + n1 + n2</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Every node in a binary tree has either 0, 1, or 2 children.
            </p>
          </div>

          <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
            <span className="text-[11px] font-mono text-blue-700 uppercase tracking-wider block mb-1 font-bold">
              N Expressed via Leaves (n0)
            </span>
            <p className="font-mono text-base font-bold text-blue-700 mb-1">N = 2n0 + n1 - 1</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Derived by substituting n2 = n0 - 1 into the total node equation.
            </p>
          </div>

          <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
            <span className="text-[11px] font-mono text-blue-700 uppercase tracking-wider block mb-1 font-bold">
              N Expressed via 2-Child Nodes (n2)
            </span>
            <p className="font-mono text-base font-bold text-blue-700 mb-1">N = 2n2 + n1 + 1</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Derived by substituting n0 = n2 + 1 into the total node equation.
            </p>
          </div>
        </div>
      </div>

      {/* ── D & E. FULL & PERFECT BINARY TREES ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION D &amp; E</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Full (Strict) &amp; Perfect Binary Tree Formulas
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Specialized formulas for strictly branched trees and fully saturated trees.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 my-2">
          {/* Full / Strict Binary Tree */}
          <div className="border border-slate-200 bg-white rounded-xl p-4 sm:p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-mono font-bold text-sm text-slate-900 uppercase tracking-wider">
                Full / Strict Binary Tree
              </h4>
              <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded font-bold">
                n1 = 0
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-3">
              Every node has either 0 or 2 children (no node ever has 1 child).
            </p>

            <FormulaVariables
              vars={[
                ["N", "total nodes"],
                ["I", "internal nodes (2 children)"],
                ["L", "leaf nodes (0 children)"],
              ]}
            />

            <div className="space-y-2 font-mono text-xs border-t border-slate-100 pt-3">
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Leaves vs Internal Nodes:</span>
                <span className="font-bold text-blue-700 text-sm">L = I + 1</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Nodes from I:</span>
                <span className="font-bold text-slate-900 text-sm">N = 2I + 1</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Nodes from L:</span>
                <span className="font-bold text-slate-900 text-sm">N = 2L - 1</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Internal Nodes from N:</span>
                <span className="font-bold text-slate-900 text-sm">I = (N - 1) / 2</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">Leaf Nodes from N:</span>
                <span className="font-bold text-slate-900 text-sm">L = (N + 1) / 2</span>
              </div>
            </div>
          </div>

          {/* Perfect Binary Tree */}
          <div className="border border-slate-200 bg-white rounded-xl p-4 sm:p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-mono font-bold text-sm text-slate-900 uppercase tracking-wider">
                Perfect Binary Tree
              </h4>
              <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded font-bold">
                All Levels Saturated
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-3">
              All internal nodes have 2 children, and all leaves reside at the exact same depth H.
            </p>

            <FormulaVariables
              vars={[
                ["N", "total nodes"],
                ["H", "height measured in edges"],
                ["L", "leaf count"],
                ["I", "internal nodes"],
                ["E", "total edges"],
              ]}
            />

            <div className="space-y-2 font-mono text-xs border-t border-slate-100 pt-3">
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Nodes (N):</span>
                <span className="font-bold text-emerald-700 text-sm">N = 2^(H+1) - 1</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Leaves (L):</span>
                <span className="font-bold text-emerald-700 text-sm">L = 2^H</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Internal Nodes (I):</span>
                <span className="font-bold text-slate-900 text-sm">I = 2^H - 1 = L - 1</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Nodes from Leaves:</span>
                <span className="font-bold text-slate-900 text-sm">N = 2L - 1</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">Total Edges (E):</span>
                <span className="font-bold text-slate-900 text-sm">E = 2^(H+1) - 2 = N - 1</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── F & L. COMPLETE BINARY TREE & HEAP INDEXING ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION F &amp; L</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Complete Binary Tree &amp; Heap Indexing
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          A Complete Binary Tree fills every level completely except possibly the last, packed from left to right.
          Height is <span className="font-mono font-bold text-blue-700">H = ⌊log₂ N⌋</span>. It maps directly into flat arrays without pointer overhead.
        </p>

        <FormulaVariables
          vars={[
            ["N", "total elements stored in array"],
            ["H", "tree height in edges (H = ⌊log₂ N⌋)"],
            ["i", "array index of the current node"],
          ]}
        />

        <div className="grid sm:grid-cols-2 gap-4 my-3">
          <div className="border-l-2 border-blue-600 pl-4 py-2 bg-slate-50/70 border border-slate-200 rounded-r-xl">
            <h4 className="font-mono font-bold text-xs uppercase text-blue-700 mb-1">
              0-Based Indexing (C++, Java, Python: i ∈ [0, N-1])
            </h4>
            <p className="text-xs text-slate-600 mb-2 font-mono">Variables: i = 0-based node index</p>
            <div className="space-y-1.5 font-mono text-xs text-slate-900">
              <p>• Parent(i) = <span className="font-bold text-blue-700">⌊(i - 1) / 2⌋</span> (for i &gt; 0)</p>
              <p>• LeftChild(i) = <span className="font-bold text-blue-700">2i + 1</span> (valid if 2i + 1 &lt; N)</p>
              <p>• RightChild(i) = <span className="font-bold text-blue-700">2i + 2</span> (valid if 2i + 2 &lt; N)</p>
              <p>• First Leaf Index = <span className="font-bold">⌊N / 2⌋</span></p>
              <p>• Last Internal Node Index = <span className="font-bold">⌊N / 2⌋ - 1</span></p>
            </div>
          </div>

          <div className="border-l-2 border-emerald-600 pl-4 py-2 bg-slate-50/70 border border-slate-200 rounded-r-xl">
            <h4 className="font-mono font-bold text-xs uppercase text-emerald-800 mb-1">
              1-Based Indexing (GATE, Exam Standard: i ∈ [1, N])
            </h4>
            <p className="text-xs text-slate-600 mb-2 font-mono">Variables: i = 1-based node index</p>
            <div className="space-y-1.5 font-mono text-xs text-slate-900">
              <p>• Parent(i) = <span className="font-bold text-emerald-800">⌊i / 2⌋</span> (for i &gt; 1)</p>
              <p>• LeftChild(i) = <span className="font-bold text-emerald-800">2i</span> (valid if 2i ≤ N)</p>
              <p>• RightChild(i) = <span className="font-bold text-emerald-800">2i + 1</span> (valid if 2i + 1 ≤ N)</p>
              <p>• First Leaf Index = <span className="font-bold">⌊N / 2⌋ + 1</span></p>
              <p>• Last Internal Node Index = <span className="font-bold">⌊N / 2⌋</span></p>
            </div>
          </div>
        </div>

        {/* Heap Operations Complexity */}
        <div className="border-l-2 border-amber-500 pl-4 py-2.5 my-3 bg-amber-50/50 rounded-r-xl text-xs font-mono">
          <span className="font-bold uppercase tracking-wider text-amber-900 block mb-1">
            Binary Heap Asymptotic Bounds (N Elements):
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-slate-800">
            <div>Build Heap: <span className="font-bold text-emerald-800">O(N)</span></div>
            <div>Peek: <span className="font-bold text-emerald-800">O(1)</span></div>
            <div>Insert: <span className="font-bold text-blue-700">O(log N)</span></div>
            <div>Extract: <span className="font-bold text-blue-700">O(log N)</span></div>
            <div>Heapify: <span className="font-bold text-blue-700">O(log N)</span></div>
            <div>Heap Sort: <span className="font-bold text-purple-700">O(N log N)</span></div>
          </div>
        </div>
      </div>

      {/* ── G & H. SKEWED VS BALANCED TREES ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION G &amp; H</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Skewed vs Balanced Trees (Complexity Asymptotics)
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Asymptotic behavior comparison between worst-case degenerate trees and balanced trees.
        </p>

        <FormulaVariables
          vars={[
            ["N", "total number of nodes"],
            ["H", "height in edges"],
            ["hL, hR", "height of left and right subtrees"],
          ]}
        />

        <div className="grid sm:grid-cols-2 gap-4 my-2">
          <div className="border-l-2 border-rose-600 pl-3.5 py-2.5 bg-white border border-slate-200 rounded-r-lg">
            <span className="font-mono text-xs font-bold text-rose-800 uppercase tracking-wider block mb-1">
              Skewed / Degenerate Binary Tree
            </span>
            <div className="text-xs font-mono text-slate-800 space-y-1.5">
              <p>• <strong className="text-slate-900">Height:</strong> <span className="font-bold text-rose-700">H = N - 1</span></p>
              <p>• <strong className="text-slate-900">Internal Nodes:</strong> Every internal node has exactly 1 child (n1 = N - 1, n2 = 0).</p>
              <p>• <strong className="text-slate-900">Search / Insert / Delete:</strong> Degrades to linear <span className="font-bold text-rose-700">O(N)</span> (linked-list behaviour).</p>
            </div>
          </div>

          <div className="border-l-2 border-emerald-600 pl-3.5 py-2.5 bg-white border border-slate-200 rounded-r-lg">
            <span className="font-mono text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">
              Balanced Binary Tree (Property / Complexity)
            </span>
            <div className="text-xs font-mono text-slate-800 space-y-1.5">
              <p>• <strong className="text-slate-900">Height:</strong> <span className="font-bold text-emerald-700">H ≈ O(log N)</span></p>
              <p>• <strong className="text-slate-900">Invariant:</strong> Subtree heights differ by at most 1 (|hL - hR| ≤ 1).</p>
              <p>• <strong className="text-slate-900">Search / Insert / Delete:</strong> Logarithmic bound guaranteed <span className="font-bold text-emerald-700">O(log N)</span>.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── I. m-ARY GENERALIZED TREE FORMULAS ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION I</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            m-Ary (Multiway) Tree Formulas
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          In an <span className="font-mono font-bold">m-ary tree</span>, every node has at most <span className="font-mono font-bold">m</span> children. In a full m-ary tree, every node has either 0 or m children.
        </p>

        <FormulaVariables
          vars={[
            ["m", "maximum branching factor (max children per node, m ≥ 2)"],
            ["H", "height measured in edges"],
            ["L", "level index (or total leaf count in full trees)"],
            ["I", "number of internal nodes"],
            ["N", "total nodes in the tree"],
          ]}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono my-2">
          <div className="border border-slate-200 bg-white p-3.5 rounded-lg">
            <span className="text-slate-500 block text-[11px] mb-1">Max nodes at level L:</span>
            <span className="font-bold text-blue-700 text-sm block mb-1">m^L</span>
            <span className="text-[11px] text-slate-600 font-sans block">Capacity multiplies by m at each level.</span>
          </div>
          <div className="border border-slate-200 bg-white p-3.5 rounded-lg">
            <span className="text-slate-500 block text-[11px] mb-1">Max nodes of height H:</span>
            <span className="font-bold text-blue-700 text-sm block mb-1">(m^(H+1) - 1) / (m - 1)</span>
            <span className="text-[11px] text-slate-600 font-sans block">Sum of geometric progression for m &gt; 1.</span>
          </div>
          <div className="border border-slate-200 bg-white p-3.5 rounded-lg">
            <span className="text-slate-500 block text-[11px] mb-1">Full m-ary Leaves (L):</span>
            <span className="font-bold text-emerald-700 text-sm block mb-1">L = (m - 1)I + 1</span>
            <span className="text-[11px] text-slate-600 font-sans block">For m = 2, reduces to L = I + 1.</span>
          </div>
          <div className="border border-slate-200 bg-white p-3.5 rounded-lg">
            <span className="text-slate-500 block text-[11px] mb-1">Full m-ary Total Nodes:</span>
            <span className="font-bold text-slate-900 text-sm block mb-1">N = mI + 1 = I + L</span>
            <span className="text-[11px] text-slate-600 font-sans block">Root plus m children per internal node.</span>
          </div>
        </div>
      </div>

      {/* ── J & K. BST & AVL SELF-BALANCING FORMULAS ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION J &amp; K</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            BST &amp; AVL Self-Balancing Formulas
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Ordering constraints, balance factor definitions, and height-node recurrences.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 my-2">
          {/* BST */}
          <div className="border-l-2 border-blue-600 pl-3.5 py-2 bg-white border border-slate-200 rounded-r-lg">
            <h4 className="font-mono font-bold text-xs text-slate-900 uppercase tracking-wider mb-2">
              Binary Search Tree (BST)
            </h4>
            <FormulaVariables
              vars={[
                ["N", "total nodes / keys in BST"],
                ["H", "height in edges (best: O(log N), worst: N - 1)"],
              ]}
            />
            <div className="text-xs font-mono space-y-1.5 text-slate-800">
              <p>• <strong className="text-slate-900">Invariant:</strong> <span className="font-bold text-blue-700">Left Subtree &lt; Node &lt; Right Subtree</span></p>
              <p>• <strong className="text-slate-900">Inorder Traversal:</strong> Produces sorted sequence in <span className="font-bold">O(N)</span> time.</p>
              <p>• <strong className="text-slate-900">Balanced Height:</strong> Best/Average = <span className="font-bold text-emerald-700">O(log N)</span>; Worst = <span className="font-bold text-rose-700">N - 1</span>.</p>
              <p>• <strong className="text-slate-900">Operations:</strong> Search / Insert / Delete = Average <span className="font-bold text-emerald-700">O(log N)</span>; Worst <span className="font-bold text-rose-700">O(N)</span>.</p>
            </div>
          </div>

          {/* AVL */}
          <div className="border-l-2 border-emerald-600 pl-3.5 py-2 bg-white border border-slate-200 rounded-r-lg">
            <h4 className="font-mono font-bold text-xs text-emerald-950 uppercase tracking-wider mb-2">
              AVL Self-Balancing Tree
            </h4>
            <FormulaVariables
              vars={[
                ["BF", "balance factor of a node"],
                ["hL, hR", "heights of left and right subtrees"],
                ["H", "height of AVL tree in edges"],
                ["N(H)", "minimum nodes in an AVL tree of height H"],
              ]}
            />
            <div className="text-xs font-mono space-y-1.5 text-slate-800">
              <p>• <strong className="text-slate-900">Balance Factor:</strong> <span className="font-bold text-emerald-700">BF = hL - hR</span></p>
              <p>• <strong className="text-slate-900">Valid AVL Range:</strong> <span className="font-bold text-emerald-700">BF ∈ [-1, 0, +1]</span></p>
              <p>• <strong className="text-slate-900">Min Nodes Recurrence:</strong> <span className="font-bold text-blue-700">N(H) = N(H-1) + N(H-2) + 1</span></p>
              <p className="text-slate-500 pl-2">Base: N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12</p>
              <p>• <strong className="text-slate-900">Strict Height:</strong> <span className="font-bold">H &lt; 1.44 log₂(N + 2) = O(log N)</span></p>
              <p>• <strong className="text-slate-900">Rotations:</strong> LL → Right; RR → Left; LR → Left + Right; RL → Right + Left.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── M, N, O. TRAVERSALS, DIAMETER & LEAF REFERENCE ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION M, N &amp; O</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Traversals, Diameter &amp; Node Definitions
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Algorithmic visit orders, metric definitions, and topological classifications.
        </p>

        <FormulaVariables
          vars={[
            ["N", "total nodes in tree"],
            ["H", "tree height in edges"],
            ["W", "maximum level width (max nodes on any single level)"],
            ["lh, rh", "height of left and right subtrees of a node"],
          ]}
        />

        <div className="grid sm:grid-cols-3 gap-4 text-xs font-mono my-2">
          <div className="border border-slate-200 bg-white p-3.5 rounded-lg space-y-1.5">
            <h4 className="font-bold text-slate-900 uppercase text-[11px] mb-1">Tree Traversals</h4>
            <p>• <span className="text-blue-700 font-bold">Preorder:</span> Root → Left → Right</p>
            <p>• <span className="text-blue-700 font-bold">Inorder:</span> Left → Root → Right</p>
            <p>• <span className="text-blue-700 font-bold">Postorder:</span> Left → Right → Root</p>
            <p>• <span className="text-blue-700 font-bold">Level Order:</span> Breadth-first (queue)</p>
            <p className="text-slate-500 pt-1 text-[11px]">Time = O(N), Space = O(H) stack / O(W) queue</p>
          </div>

          <div className="border border-slate-200 bg-white p-3.5 rounded-lg space-y-1.5">
            <h4 className="font-bold text-slate-900 uppercase text-[11px] mb-1">Tree Diameter</h4>
            <p>• Longest simple path between any two nodes in the tree.</p>
            <p>• Measured in <span className="font-bold text-blue-700">edges</span> (or nodes = edges + 1).</p>
            <p>• Maximum Diameter = <span className="font-bold text-rose-700">N - 1 edges</span> (linear chain).</p>
            <p>• Formula: <code className="font-bold">Diam(u) = lh + rh + 2</code></p>
          </div>

          <div className="border border-slate-200 bg-white p-3.5 rounded-lg space-y-1.5">
            <h4 className="font-bold text-slate-900 uppercase text-[11px] mb-1">Node Classifications</h4>
            <p>• <span className="text-emerald-700 font-bold">Leaf Node:</span> Degree = 0 (no children).</p>
            <p>• <span className="text-blue-700 font-bold">Internal Node:</span> Degree ≥ 1 (at least 1 child).</p>
            <p>• In full binary tree: <span className="font-bold text-blue-700">Leaves = Internal + 1</span>.</p>
            <p>• Forest: Disjoint set of zero or more trees.</p>
          </div>
        </div>
      </div>

      {/* ── P. QUICK EXAM FORMULA TABLE ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-blue-700 font-mono text-xs font-bold">SECTION P</span>
            <span className="text-slate-300">/</span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
              ⚡ Most Important Tree Formulas (Quick Exam Cheat Sheet)
            </h3>
          </div>
          <span className="text-[11px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-300 px-2 py-0.5 rounded">
            AKTU / GATE / Coding Interviews
          </span>
        </div>

        <FormulaVariables
          vars={[
            ["N", "total nodes"],
            ["E", "edges"],
            ["H", "height in edges"],
            ["L", "leaves"],
            ["I", "internal nodes"],
            ["i", "array index"],
            ["BF", "balance factor"],
          ]}
        />

        <div className="w-full max-w-full min-w-0 overflow-x-auto border-t border-b border-slate-200 my-2">
          <table className="w-full min-w-[700px] text-xs sm:text-sm border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-100/70">
                <th className="py-2.5 px-3 font-mono font-bold text-slate-900">Concept / Topic</th>
                <th className="py-2.5 px-3 font-mono font-bold text-blue-700">Primary Formula</th>
                <th className="py-2.5 px-3 font-mono font-bold text-slate-700">Quick Exam Tip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono text-xs">
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Edges in any Tree</td>
                <td className="py-2 px-3 font-bold text-blue-700">E = N - 1</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Always holds regardless of tree shape or degree.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Max nodes at level L</td>
                <td className="py-2 px-3 font-bold text-blue-700">2^L</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Root is at Level 0 (2⁰ = 1).</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Max nodes for height H</td>
                <td className="py-2 px-3 font-bold text-blue-700">2^(H+1) - 1</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Height measured in edges (H=0 → 1 node; H=3 → 15 nodes).</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Min nodes for height H</td>
                <td className="py-2 px-3 font-bold text-blue-700">H + 1</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Occurs in a skewed / degenerate linear chain.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Perfect tree total nodes</td>
                <td className="py-2 px-3 font-bold text-emerald-700">N = 2^(H+1) - 1 = 2L - 1</td>
                <td className="py-2 px-3 text-slate-600 font-sans">All levels 0 to H are completely saturated.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Perfect tree leaves</td>
                <td className="py-2 px-3 font-bold text-emerald-700">L = 2^H</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Leaves comprise more than half the total nodes (L = (N+1)/2).</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Full binary tree leaves</td>
                <td className="py-2 px-3 font-bold text-blue-700">L = I + 1</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Total nodes N = 2I + 1 = 2L - 1.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Complete binary tree height</td>
                <td className="py-2 px-3 font-bold text-blue-700">H = ⌊log₂ N⌋</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Guarantees logarithmic height without balancing operations.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">0-based Heap Parent / Children</td>
                <td className="py-2 px-3 font-bold text-purple-700">Parent = ⌊(i-1)/2⌋, Left = 2i+1, Right = 2i+2</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Array indices 0 to N-1 (C++, Python, Java).</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">1-based Heap Parent / Children</td>
                <td className="py-2 px-3 font-bold text-purple-700">Parent = ⌊i/2⌋, Left = 2i, Right = 2i+1</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Traditional GATE / algorithm textbook format.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">AVL Balance Factor</td>
                <td className="py-2 px-3 font-bold text-emerald-700">BF = height(L) - height(R) ∈ [-1, 0, +1]</td>
                <td className="py-2 px-3 text-slate-600 font-sans">|BF| &gt; 1 triggers rotation (LL, RR, LR, RL).</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">AVL Min Nodes Recurrence</td>
                <td className="py-2 px-3 font-bold text-emerald-700">N(H) = N(H-1) + N(H-2) + 1</td>
                <td className="py-2 px-3 text-slate-600 font-sans">N(0)=1, N(1)=2, N(2)=4, N(3)=7, N(4)=12.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Full m-ary tree leaves</td>
                <td className="py-2 px-3 font-bold text-blue-700">L = (m - 1)I + 1</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Total nodes N = mI + 1. For m=2, L = I + 1.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Tree Maximum Diameter</td>
                <td className="py-2 px-3 font-bold text-rose-700">N - 1 edges</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Occurs when tree forms a single simple path graph.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   10. MCQ Quiz Data & Component (25 Questions)
───────────────────────────────────────── */
const questions = [
  {
    question: "How many edges does an undirected tree with n vertices contain?",
    options: ["n", "n - 1", "n + 1", "2n"],
    answer: "n - 1",
    explanation:
      "A tree with n vertices is a connected acyclic graph and always contains exactly n - 1 edges.",
  },
  {
    question: "Which traversal of a Binary Search Tree (BST) produces elements in strictly sorted order?",
    options: ["Preorder", "Inorder", "Postorder", "Level Order"],
    answer: "Inorder",
    explanation:
      "Inorder visits Left Subtree (< root), then Root, then Right Subtree (> root), naturally producing sorted ascending order.",
  },
  {
    question: "What is the maximum number of nodes in a binary tree of height h (where a root-only tree has height 0)?",
    options: ["2^h", "2^(h+1) - 1", "2^h - 1", "2h"],
    answer: "2^(h+1) - 1",
    explanation:
      "A perfect binary tree of height h has 1 + 2 + 4 + ... + 2^h = 2^(h+1) - 1 total nodes.",
  },
  {
    question: "In a complete binary tree stored in an array at index i (0-indexed), where is the left child located?",
    options: ["2i", "2i + 1", "2i + 2", "i / 2"],
    answer: "2i + 1",
    explanation:
      "In 0-indexed array representation: left child = 2i + 1, right child = 2i + 2, and parent = (i - 1) / 2.",
  },
  {
    question: "Why is Inorder traversal strictly required along with Preorder or Postorder to reconstruct a unique binary tree?",
    options: [
      "It determines the height",
      "It uniquely splits elements into left and right subtrees",
      "It provides the leaf count",
      "It identifies the root node",
    ],
    answer: "It uniquely splits elements into left and right subtrees",
    explanation:
      "Preorder/Postorder identifies the root, but only Inorder tells you which elements lie to the left vs right of that root.",
  },
  {
    question: "What is the valid range for the Balance Factor in an AVL Tree?",
    options: ["{-2, -1, 0, 1, 2}", "{-1, 0, 1}", "{0, 1}", "{-1, 1}"],
    answer: "{-1, 0, 1}",
    explanation:
      "An AVL tree requires that balance factor = height(left) - height(right) must remain in {-1, 0, 1} for every node.",
  },
  {
    question: "What rotation fixes an LR imbalance in an AVL tree?",
    options: [
      "Single Left Rotation",
      "Single Right Rotation",
      "Left rotate left child, then Right rotate node",
      "Right rotate right child, then Left rotate node",
    ],
    answer: "Left rotate left child, then Right rotate node",
    explanation:
      "An LR violation requires a double rotation: first Left-rotate the left child to convert it to an LL case, then Right-rotate the parent.",
  },
  {
    question: "What is the worst-case search time complexity in an unbalanced Binary Search Tree?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(n)",
    explanation:
      "When keys are inserted in sorted order, a standard BST degenerates into a skewed tree (linked list) with O(n) height.",
  },
  {
    question: "What data structure is used to implement Level Order traversal iteratively?",
    options: ["Stack", "Queue", "Priority Queue", "Deque"],
    answer: "Queue",
    explanation:
      "Level order traversal visits nodes breadth-first, level by level, using a FIFO queue.",
  },
  {
    question: "In a B-Tree of order t, all leaf nodes must reside at:",
    options: [
      "Any depth",
      "The exact same depth",
      "Depth 1 or 2",
      "Depth proportional to t",
    ],
    answer: "The exact same depth",
    explanation:
      "A defining property of B-Trees is that all leaves stay perfectly at the exact same depth, maintained through node splitting and merging.",
  },
  {
    question: "If an undirected tree has 15 vertices, what is the sum of the degrees of all vertices?",
    options: ["14", "15", "28", "30"],
    answer: "28",
    explanation:
      "By the Handshaking Lemma, sum of degrees = 2 * E = 2 * (N - 1) = 2 * (15 - 1) = 28.",
  },
  {
    question: "A full (strict) binary tree contains 14 internal nodes. How many leaf nodes does it contain?",
    options: ["13", "14", "15", "28"],
    answer: "15",
    explanation:
      "For any full binary tree, the number of leaves L is related to internal nodes I by L = I + 1 = 14 + 1 = 15.",
  },
  {
    question: "How many leaves does a perfect binary tree of height 4 have (assuming root is at height 0)?",
    options: ["8", "15", "16", "31"],
    answer: "16",
    explanation:
      "In a perfect binary tree of height H, the number of leaves is 2^H = 2^4 = 16.",
  },
  {
    question: "In a complete binary tree stored using 1-based array indexing, at which index is the parent of node i located?",
    options: ["(i - 1) / 2", "floor(i / 2)", "2i", "2i - 1"],
    answer: "floor(i / 2)",
    explanation:
      "In 1-based indexing: Parent(i) = floor(i / 2), LeftChild(i) = 2i, and RightChild(i) = 2i + 1.",
  },
  {
    question: "A perfect binary tree contains 63 nodes. What is its height measured in edges?",
    options: ["4", "5", "6", "7"],
    answer: "5",
    explanation:
      "For a perfect binary tree, N = 2^(H+1) - 1. So 63 = 2^(H+1) - 1 => 2^(H+1) = 64 = 2^6 => H = 5 edges.",
  },
  {
    question: "In any non-empty binary tree, let n0 be the number of leaf nodes and n2 be the number of nodes with 2 children. Which equation always holds?",
    options: ["n0 = n2", "n0 = n2 + 1", "n0 = 2 * n2", "n2 = n0 + 1"],
    answer: "n0 = n2 + 1",
    explanation:
      "In any binary tree, equating edges from degree count and parent pointers yields the fundamental invariant n0 = n2 + 1.",
  },
  {
    question: "What is the maximum possible diameter (measured in edges) of a tree containing N nodes?",
    options: ["N / 2", "log2(N)", "N - 1", "N"],
    answer: "N - 1",
    explanation:
      "When the tree is a simple linear chain (path graph), the longest path connects the two endpoint leaves with N - 1 edges.",
  },
  {
    question: "What is the minimum number of nodes in an AVL tree of height 3 (measuring height in edges, where H=0 has 1 node, H=1 has 2 nodes)?",
    options: ["5", "6", "7", "8"],
    answer: "7",
    explanation:
      "The recurrence for minimum nodes is N(H) = N(H-1) + N(H-2) + 1. Here N(0)=1, N(1)=2, N(2)=2+1+1=4, N(3)=4+2+1=7.",
  },
  {
    question: "A full 3-ary (ternary) tree has 6 internal nodes. How many leaf nodes does it have?",
    options: ["12", "13", "18", "19"],
    answer: "13",
    explanation:
      "For a full m-ary tree: Leaves L = (m - 1) * I + 1. For m = 3, I = 6: L = (3 - 1) * 6 + 1 = 12 + 1 = 13.",
  },
  {
    question: "What is the height of a binary heap containing N elements (measured in edges)?",
    options: ["ceil(log2 N)", "floor(log2 N)", "N / 2", "2 * log2 N"],
    answer: "floor(log2 N)",
    explanation:
      "A binary heap is a complete binary tree; its height in edges is given by floor(log2 N).",
  },
  {
    question: "When deleting a node with two children from a Binary Search Tree, what replaces its value?",
    options: [
      "Its parent node",
      "Its Inorder Successor or Inorder Predecessor",
      "Its left child directly",
      "The deepest right leaf",
    ],
    answer: "Its Inorder Successor or Inorder Predecessor",
    explanation:
      "Replacing with either the Inorder Successor (min in right subtree) or Inorder Predecessor (max in left subtree) preserves the BST ordering invariant.",
  },
  {
    question: "What is the maximum number of leaf nodes possible in a binary tree containing N nodes?",
    options: ["floor(N / 2)", "ceil(N / 2)", "N - 1", "2^(N - 1)"],
    answer: "ceil(N / 2)",
    explanation:
      "A binary tree has the maximum number of leaves when all internal nodes have 2 children, yielding L = ceil(N / 2) leaves.",
  },
  {
    question: "What happens when an edge is added between any two non-adjacent vertices of an existing tree?",
    options: [
      "The tree height doubles",
      "It creates exactly one cycle",
      "It disconnects the tree",
      "The tree becomes a directed graph",
    ],
    answer: "It creates exactly one cycle",
    explanation:
      "A tree is minimally connected and acyclic. Between any two vertices there is already a unique simple path; adding an edge closes exactly one cycle.",
  },
  {
    question: "A complete binary tree contains 100 nodes. What is its height measured in edges?",
    options: ["5", "6", "7", "8"],
    answer: "6",
    explanation:
      "Height H = floor(log2 N) = floor(log2 100). Since 2^6 = 64 <= 100 < 128 = 2^7, the height is 6.",
  },
  {
    question: "What is the time complexity to build a binary heap of N elements from an arbitrary array using Floyd's bottom-up algorithm?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    answer: "O(N)",
    explanation:
      "Bottom-up heap construction sums node heights: Sigma (h / 2^h) converges to a constant, completing in linear O(N) time.",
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
            Review the sections above and retake the quiz — aim for 80%+ to master Trees!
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
            className="cursor-pointer inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white transition-all duration-150 hover:bg-black font-mono active:scale-[0.98]"
          >
            <span>{current + 1 === questions.length ? "Finish Quiz →" : "Next Question →"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   10. Curated C++ Code Examples
───────────────────────────────────────── */
const CODE_CPP_TRAVERSALS = `#include <iostream>
#include <vector>
#include <stack>
#include <queue>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};

// 1. RECURSIVE PREORDER: Root -> Left -> Right
void preorder(Node* root) {
    if (!root) return;
    cout << root->data << " ";
    preorder(root->left);
    preorder(root->right);
}

// 2. RECURSIVE INORDER: Left -> Root -> Right
void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    cout << root->data << " ";
    inorder(root->right);
}

// 3. RECURSIVE POSTORDER: Left -> Right -> Root
void postorder(Node* root) {
    if (!root) return;
    postorder(root->left);
    postorder(root->right);
    cout << root->data << " ";
}

// 4. ITERATIVE LEVEL ORDER (BFS) USING QUEUE
void levelOrder(Node* root) {
    if (!root) return;
    queue<Node*> q;
    q.push(root);

    while (!q.empty()) {
        int levelSize = q.size();
        for (int i = 0; i < levelSize; i++) {
            Node* curr = q.front();
            q.pop();
            cout << curr->data << " ";
            if (curr->left)  q.push(curr->left);
            if (curr->right) q.push(curr->right);
        }
        cout << "\\n"; // Next level
    }
}`;

const CODE_CPP_HEIGHT_DIAMETER = `#include <iostream>
#include <algorithm>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};

// Compute height of binary tree: O(n) time, O(h) space
int height(Node* root) {
    if (!root) return -1; // -1 for edges, 0 for nodes
    return 1 + max(height(root->left), height(root->right));
}

// Efficient single-pass Diameter computation: O(n) time
int maxDiameter = 0;
int calculateDiameter(Node* root) {
    if (!root) return -1;
    int lh = calculateDiameter(root->left);
    int rh = calculateDiameter(root->right);

    // Longest path passing through current node
    maxDiameter = max(maxDiameter, lh + rh + 2);

    return 1 + max(lh, rh);
}

// Lowest Common Ancestor (LCA) in Binary Tree
Node* lowestCommonAncestor(Node* root, Node* p, Node* q) {
    if (!root || root == p || root == q) return root;

    Node* left  = lowestCommonAncestor(root->left, p, q);
    Node* right = lowestCommonAncestor(root->right, p, q);

    if (left && right) return root; // p and q in opposite subtrees
    return left ? left : right;     // both in same subtree
}`;

const CODE_CPP_BST = `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};

// 1. BST SEARCH: O(h) time
Node* bstSearch(Node* root, int key) {
    if (!root || root->data == key) return root;
    if (key < root->data) return bstSearch(root->left, key);
    return bstSearch(root->right, key);
}

// 2. BST INSERTION: O(h) time
Node* bstInsert(Node* root, int key) {
    if (!root) return new Node(key);
    if (key < root->data) root->left = bstInsert(root->left, key);
    else if (key > root->data) root->right = bstInsert(root->right, key);
    return root;
}

// Find minimum value node in subtree (Inorder Successor helper)
Node* findMin(Node* node) {
    while (node && node->left) node = node->left;
    return node;
}

// 3. BST DELETION (All 3 cases): O(h) time
Node* bstDelete(Node* root, int key) {
    if (!root) return nullptr;

    if (key < root->data)      root->left  = bstDelete(root->left, key);
    else if (key > root->data) root->right = bstDelete(root->right, key);
    else {
        // Case 1: Leaf node
        if (!root->left && !root->right) {
            delete root;
            return nullptr;
        }
        // Case 2: One child
        else if (!root->left) {
            Node* temp = root->right;
            delete root;
            return temp;
        } else if (!root->right) {
            Node* temp = root->left;
            delete root;
            return temp;
        }
        // Case 3: Two children
        else {
            Node* succ = findMin(root->right); // Inorder successor
            root->data = succ->data;
            root->right = bstDelete(root->right, succ->data);
        }
    }
    return root;
}`;

const CODE_CPP_CONSTRUCTION = `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class Solution {
    unordered_map<int, int> inMap; // Maps value -> index in Inorder array
    int preIndex = 0;

    TreeNode* build(const vector<int>& preorder, int inStart, int inEnd) {
        if (inStart > inEnd) return nullptr;

        // Current root is determined by preorder index
        int rootVal = preorder[preIndex++];
        TreeNode* root = new TreeNode(rootVal);

        // Partition left and right subtrees based on root position in inorder traversal
        int inIndex = inMap[rootVal];

        // Recurse on Left Subtree, then Right Subtree
        root->left  = build(preorder, inStart, inIndex - 1);
        root->right = build(preorder, inIndex + 1, inEnd);

        return root;
    }

public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        inMap.clear();
        preIndex = 0;
        // Hash map achieves O(1) partition boundary lookup
        for (int i = 0; i < inorder.size(); ++i) {
            inMap[inorder[i]] = i;
        }
        return build(preorder, 0, inorder.size() - 1);
    }
};`;

const CODE_CPP_AVL = `#include <iostream>
#include <algorithm>
using namespace std;

struct AVLNode {
    int key, height;
    AVLNode *left, *right;
    AVLNode(int k) : key(k), height(1), left(nullptr), right(nullptr) {}
};

int height(AVLNode* n) { return n ? n->height : 0; }
int getBF(AVLNode* n)  { return n ? height(n->left) - height(n->right) : 0; }
void updateH(AVLNode* n){ if(n) n->height = 1 + max(height(n->left), height(n->right)); }

// RIGHT ROTATION (LL Fix)
AVLNode* rotateRight(AVLNode* y) {
    AVLNode* x = y->left;
    AVLNode* T2 = x->right;
    x->right = y;
    y->left = T2;
    updateH(y);
    updateH(x);
    return x; // new root
}

// LEFT ROTATION (RR Fix)
AVLNode* rotateLeft(AVLNode* x) {
    AVLNode* y = x->right;
    AVLNode* T2 = y->left;
    y->left = x;
    x->right = T2;
    updateH(x);
    updateH(y);
    return y; // new root
}

// AVL INSERTION WITH BALANCING: O(log n)
AVLNode* insertAVL(AVLNode* node, int key) {
    if (!node) return new AVLNode(key);
    if (key < node->key)      node->left  = insertAVL(node->left, key);
    else if (key > node->key) node->right = insertAVL(node->right, key);
    else return node; // no duplicate keys

    updateH(node);
    int balance = getBF(node);

    // LL Case
    if (balance > 1 && key < node->left->key) return rotateRight(node);
    // RR Case
    if (balance < -1 && key > node->right->key) return rotateLeft(node);
    // LR Case
    if (balance > 1 && key > node->left->key) {
        node->left = rotateLeft(node->left);
        return rotateRight(node);
    }
    // RL Case
    if (balance < -1 && key < node->right->key) {
        node->right = rotateRight(node->right);
        return rotateLeft(node);
    }
    return node;
}`;

/* ── NAVIGATION & LEETCODE DATA ── */
const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Terminology", "#terminology"],
  ["Types", "#types"],
  ["Representation", "#representation"],
  ["Traversals", "#traversals"],
  ["Height/LCA", "#height-depth"],
  ["BST", "#bst"],
  ["AVL Tree", "#avl"],
  ["Construction", "#construction"],
  ["B-Tree", "#btree"],
  ["Applications", "#applications"],
  ["Complexity", "#complexity"],
  ["Formulas", "#formulas"],
  ["Quiz", "#quiz"],
  ["Interview", "#interview"],
  ["LeetCode", "#leetcode"],
];

const INTERVIEW_DATA = [
  [1, "Implement Preorder, Inorder, and Postorder traversal iteratively and recursively", null],
  [2, "Find maximum depth / height of a binary tree", "maximum-depth-of-binary-tree"],
  [3, "Find diameter of a binary tree in single pass", "diameter-of-binary-tree"],
  [4, "Lowest Common Ancestor of a Binary Tree", "lowest-common-ancestor-of-a-binary-tree"],
  [5, "Construct Binary Tree from Preorder and Inorder Traversal", "construct-binary-tree-from-preorder-and-inorder-traversal"],
  [6, "Validate Binary Search Tree", "validate-binary-search-tree"],
  [7, "Delete node in a BST (covering all 3 cases)", "delete-node-in-a-bst"],
  [8, "Invert / Mirror a Binary Tree", "invert-binary-tree"],
  [9, "Binary Tree Level Order Traversal (BFS)", "binary-tree-level-order-traversal"],
  [10, "Binary Tree Maximum Path Sum", "binary-tree-maximum-path-sum"],
];

const LEETCODE_DATA = [
  { num: 104, title: "Maximum Depth of Binary Tree", diff: "Easy", tag: "DFS / Height", slug: "maximum-depth-of-binary-tree" },
  { num: 226, title: "Invert Binary Tree", diff: "Easy", tag: "DFS / BFS", slug: "invert-binary-tree" },
  { num: 101, title: "Symmetric Tree", diff: "Easy", tag: "DFS", slug: "symmetric-tree" },
  { num: 102, title: "Binary Tree Level Order Traversal", diff: "Medium", tag: "BFS / Queue", slug: "binary-tree-level-order-traversal" },
  { num: 98, title: "Validate Binary Search Tree", diff: "Medium", tag: "BST / Inorder", slug: "validate-binary-search-tree" },
  { num: 236, title: "Lowest Common Ancestor of Binary Tree", diff: "Medium", tag: "DFS", slug: "lowest-common-ancestor-of-a-binary-tree" },
  { num: 543, title: "Diameter of Binary Tree", diff: "Easy", tag: "DFS / Postorder", slug: "diameter-of-binary-tree" },
  { num: 105, title: "Construct BT from Preorder and Inorder", diff: "Medium", tag: "Construction", slug: "construct-binary-tree-from-preorder-and-inorder-traversal" },
  { num: 450, title: "Delete Node in a BST", diff: "Medium", tag: "BST / Recursion", slug: "delete-node-in-a-bst" },
  { num: 124, title: "Binary Tree Maximum Path Sum", diff: "Hard", tag: "DFS / Postorder", slug: "binary-tree-maximum-path-sum" },
];

const REVISION_DATA = [
  "Tree Definition: Connected acyclic graph with n nodes and exactly n-1 edges.",
  "Preorder: Root → Left → Right | Serialization / Copying.",
  "Inorder: Left → Root → Right | Yields sorted array in a BST.",
  "Postorder: Left → Right → Root | Bottom-up evaluation / Tree deletion.",
  "Level Order: Breadth-first traversal using a FIFO queue level-by-level.",
  "Array Mapping (Complete BT): Left = 2i + 1, Right = 2i + 2, Parent = (i - 1) / 2.",
  "Full BT: Every node has 0 or 2 children (never 1). Leaf count L = Internal + 1.",
  "Complete BT: All levels full except possibly last, filled strictly left to right.",
  "Perfect BT: All internal nodes have 2 children, all leaves at same depth (2^(h+1) - 1 nodes).",
  "Tree Construction: Inorder is ALWAYS required to uniquely partition subtrees.",
  "AVL Tree: Balance Factor = LeftHeight - RightHeight ∈ [-1, 0, +1]. Violations fixed via LL, RR, LR, RL.",
  "B-Tree (Order t): All leaves at exact same depth; minimizes disk block I/O for database indexes.",
];

/* ─────────────────────────────────────────
   MAIN TREES PAGE COMPONENT (LIGHT / EDITORIAL THEME)
───────────────────────────────────────── */
export default function Tree() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header id="overview" className="w-full pb-10 sm:pb-12 border-b border-slate-200 scroll-mt-20">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>DATA STRUCTURES · NON-LINEAR HIERARCHICAL</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 10
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Trees
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            A Tree is a hierarchical, non-linear data structure consisting of{" "}
            <span className="text-blue-700 font-bold">nodes connected by directed edges</span>,
            emanating from a single <span className="text-blue-700 font-bold">root</span>. Unlike
            linear structures (arrays and linked lists), trees branch out to represent natural
            hierarchies such as file systems, DOM elements, database indexes, and decision spaces.
          </p>

          <div className="border-l-2 border-blue-600 pl-4 py-1.5 mb-6 max-w-3xl">
            <span className="text-blue-700 uppercase tracking-wider text-[11px] font-mono block font-bold mb-0.5">
              Core Identity Formula
            </span>
            <p className="font-mono text-xs sm:text-sm text-slate-900 font-semibold">
              Tree = Connected Acyclic Graph (N Nodes, N - 1 Edges, Unique Path Between Any Pair)
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
            {[
              ["Traversal", "O(n) DFS / BFS", "green"],
              ["BST Search", "O(h) → O(log n)", "cyan"],
              ["Tree Height", "O(n) Unbalanced / O(log n) Balanced", "yellow"],
              ["Key Property", "Hierarchical Branching", "red"],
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
              "🌲 Binary Trees",
              "🔍 Tree Traversals",
              "📐 Height & Depth",
              "↔️ Diameter & LCA",
              "⚖️ BST Operations",
              "🔄 AVL Self-Balancing",
              "🏗️ Tree Construction",
              "📚 B-Tree Storage",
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

        {/* ── 1. WHAT IS A TREE & TERMINOLOGY ── */}
        <Section id="terminology">
          <SectionTitle marker="FOUNDATION">Tree Fundamentals &amp; Terminology</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            A tree organizes data hierarchically rather than linearly. Every node except the root has
            exactly one parent, and there are no cycles. Understanding formal tree vocabulary is
            vital for solving technical interview and examination problems.
          </p>

          {/* Terminology Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 my-6">
            {[
              ["Root", "Topmost node of the tree with no incoming edges / parent.", "border-blue-600"],
              ["Parent & Child", "Connected adjacent nodes where the upper node is parent and lower is child.", "border-blue-600"],
              ["Sibling", "Nodes that share the exact same parent node.", "border-slate-400"],
              ["Leaf / External Node", "A node with zero children (degree = 0).", "border-emerald-600"],
              ["Internal Node", "A node with at least one child node.", "border-amber-600"],
              ["Edge & Path", "Edge is link between nodes; Path is sequence of consecutive edges.", "border-slate-400"],
              ["Ancestor & Descendant", "Ancestors are nodes on path to root; Descendants are nodes in subtrees.", "border-purple-600"],
              ["Subtree", "A tree formed by any node and all of its descendants.", "border-purple-600"],
              ["Depth vs Height", "Depth = edges from Root to node; Height = edges from node to deepest leaf.", "border-blue-600"],
              ["Degree", "Degree of node = count of its children; Degree of tree = maximum node degree.", "border-amber-600"],
              ["Tree Size", "Total count of all nodes present in the tree.", "border-emerald-600"],
              ["Forest", "A set of disjoint (zero or more) independent trees.", "border-slate-400"],
            ].map(([term, desc, border]) => (
              <div key={term} className={`border-l-2 ${border} pl-3 py-1.5`}>
                <p className="font-mono font-bold text-xs uppercase tracking-wider text-slate-900 mb-0.5">
                  {term}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">{desc}</p>
              </div>
            ))}
          </div>

          <HeightDepthVisualizer />
        </Section>

        {/* ── 2. TYPES OF BINARY TREES ── */}
        <Section id="types">
          <SectionTitle marker="CLASSIFICATION">Types of Binary Trees</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            A Binary Tree restricts every node to at most 2 children (commonly designated{" "}
            <code className="font-mono text-blue-700 bg-blue-50 px-1 py-0.5 rounded font-bold">left</code> and{" "}
            <code className="font-mono text-blue-700 bg-blue-50 px-1 py-0.5 rounded font-bold">right</code>).
            Specific structural properties define special binary tree categories:
          </p>

          <TreeTypesVisualizer />

          <TipBox>
            <h4 className="text-sm font-bold text-blue-950 font-mono mb-1.5">
              💡 Essential Binary Tree Formulas
            </h4>
            <ul className="text-xs sm:text-sm text-blue-900 space-y-1 font-medium">
              <li>
                ▸ In any full binary tree with L leaves and I internal nodes:{" "}
                <span className="font-mono font-bold">L = I + 1</span>.
              </li>
              <li>
                ▸ A perfect binary tree of height h contains exactly{" "}
                <span className="font-mono font-bold">2^(h+1) - 1 nodes</span> and{" "}
                <span className="font-mono font-bold">2^h leaves</span>.
              </li>
              <li>
                ▸ Minimum height of a binary tree with n nodes:{" "}
                <span className="font-mono font-bold">h_min = ⌊log₂(n)⌋</span>.
              </li>
              <li>
                ▸ Maximum height of a binary tree with n nodes (skewed):{" "}
                <span className="font-mono font-bold">h_max = n - 1</span>.
              </li>
            </ul>
          </TipBox>
        </Section>

        {/* ── 3. TREE REPRESENTATION ── */}
        <Section id="representation">
          <SectionTitle marker="MEMORY LAYOUT">Tree Representation: Linked vs Array</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Trees are typically implemented via <span className="font-bold text-blue-700">dynamically allocated node structures</span> with left and right pointers. However, complete binary trees can be compactly stored in a flat array without pointer overhead.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 my-6">
            <div className="border-l-2 border-blue-600 pl-4 py-1 min-w-0">
              <h4 className="font-mono font-bold text-xs uppercase tracking-wider text-blue-700 mb-1">
                Linked Node Representation
              </h4>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium mb-2">
                Ideal for general and dynamically growing trees (BST, AVL, arbitrary shapes).
              </p>
              <pre className="overflow-x-auto text-xs font-mono bg-slate-100 p-2.5 rounded border border-slate-200 text-slate-900">
{`struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int v) : data(v), left(nullptr), right(nullptr) {}
};`}
              </pre>
            </div>

            <div className="border-l-2 border-emerald-600 pl-4 py-1 min-w-0">
              <h4 className="font-mono font-bold text-xs uppercase tracking-wider text-emerald-800 mb-1">
                Array-Based Representation
              </h4>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium mb-2">
                Ideal for Complete Binary Trees &amp; Binary Heaps (zero pointer memory overhead).
              </p>
              <div className="text-xs font-mono bg-slate-100 p-2.5 rounded border border-slate-200 text-slate-900 space-y-1">
                <p>• Node Index: <span className="font-bold text-blue-700">i</span></p>
                <p>• Left Child: <span className="font-bold text-blue-700">2i + 1</span></p>
                <p>• Right Child: <span className="font-bold text-blue-700">2i + 2</span></p>
                <p>• Parent: <span className="font-bold text-blue-700">(i - 1) / 2</span></p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 4. TREE TRAVERSALS ── */}
        <Section id="traversals">
          <SectionTitle marker="ALGORITHMS · CORE">Tree Traversals: DFS &amp; BFS</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Traversal is the systematic process of visiting every node in the tree exactly once.
            Depth-First Search (DFS) explores subtrees down to leaves before backtracking, while
            Breadth-First Search (BFS) explores horizontally level by level.
          </p>

          <ComplexityBar
            traversal="O(n)"
            search="O(n)"
            height="O(n)"
            space="O(h) Stack"
          />

          <TreeTraversalVisualizer />

          {/* Code for Traversals */}
          <EditorialCode
            title="C++ — Tree Traversals (Recursive & Iterative)"
            language="C++"
            code={CODE_CPP_TRAVERSALS}
          />
        </Section>

        {/* ── 5. HEIGHT, DIAMETER & LCA ── */}
        <Section id="height-depth">
          <SectionTitle marker="METRICS">Height, Diameter &amp; Lowest Common Ancestor</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Key tree metrics frequently evaluated in interviews and examinations:
          </p>

          <LCADiameterVisualizer />

          <EditorialCode
            title="C++ — Height, Diameter & LCA Calculations"
            language="C++"
            code={CODE_CPP_HEIGHT_DIAMETER}
          />
        </Section>

        {/* ── 6. BINARY SEARCH TREE (BST) ── */}
        <Section id="bst">
          <SectionTitle marker="ORDERED STRUCTURE">Binary Search Tree (BST)</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            A Binary Search Tree enforces the fundamental ordering constraint: every node in the left subtree
            has key &lt; root, and every node in the right subtree has key &gt; root. This invariant
            enables binary search in logarithmic <span className="font-mono font-bold text-blue-700">O(h)</span> time.
          </p>

          <BSTVisualizer />

          <EditorialCode
            title="C++ — BST Search, Insert & Deletion (All 3 Cases)"
            language="C++"
            code={CODE_CPP_BST}
          />
        </Section>

        {/* ── 7. AVL TREE (SELF-BALANCING) ── */}
        <Section id="avl">
          <SectionTitle marker="SELF-BALANCING">AVL Tree &amp; Tree Rotations</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Standard BSTs degrade to <span className="font-mono text-rose-700 font-bold">O(n)</span> search
            when keys are inserted in sorted order. An AVL Tree (Adelson-Velsky and Landis) guarantees
            strictly balanced height by enforcing that every node's balance factor stays in [-1, 0, +1],
            triggering localized tree rotations when violations occur.
          </p>

          <AVLVisualizer />

          <EditorialCode
            title="C++ — AVL Rotations & Rebalancing"
            language="C++"
            code={CODE_CPP_AVL}
          />
        </Section>

        {/* ── 8. TREE RECONSTRUCTION FROM TRAVERSALS ── */}
        <Section id="construction">
          <SectionTitle marker="RECONSTRUCTION">Reconstructing Binary Tree from Traversals</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Given two traversal sequences, a unique binary tree can be reconstructed if and only if
            one of the sequences is <span className="font-bold text-blue-700">Inorder</span>. Inorder is
            required because it uniquely separates elements into left and right subtrees around the root.
          </p>

          <div className="w-full overflow-x-auto my-4 border-t border-b border-slate-200">
            <table className="w-full min-w-[500px] text-xs sm:text-sm border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-100/70">
                  <th className="py-2.5 px-3 font-mono font-bold text-slate-900">Traversal Pair</th>
                  <th className="py-2.5 px-3 font-mono font-bold text-blue-800 text-center">Unique Tree?</th>
                  <th className="py-2.5 px-3 font-mono font-bold text-slate-700">Algorithmic Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Preorder + Inorder</td>
                  <td className="py-2.5 px-3 text-center font-bold text-emerald-700 font-mono">✓ YES</td>
                  <td className="py-2.5 px-3 text-slate-600">Preorder[0] is root; Inorder partitions left/right subtrees.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Postorder + Inorder</td>
                  <td className="py-2.5 px-3 text-center font-bold text-emerald-700 font-mono">✓ YES</td>
                  <td className="py-2.5 px-3 text-slate-600">Postorder[last] is root; Inorder partitions subtrees.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Level Order + Inorder</td>
                  <td className="py-2.5 px-3 text-center font-bold text-emerald-700 font-mono">✓ YES</td>
                  <td className="py-2.5 px-3 text-slate-600">First level-order element in range is root; Inorder partitions.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Preorder + Postorder</td>
                  <td className="py-2.5 px-3 text-center font-bold text-rose-700 font-mono">✗ AMBIGUOUS</td>
                  <td className="py-2.5 px-3 text-slate-600">Ambiguous when a node has only 1 child (cannot distinguish left vs right).</td>
                </tr>
              </tbody>
            </table>
          </div>

          <TreeConstructionVisualizer />

          <EditorialCode
            title="C++ — Construct Binary Tree from Preorder & Inorder (O(n) Hash Map)"
            language="C++"
            code={CODE_CPP_CONSTRUCTION}
          />
        </Section>

        {/* ── 9. B-TREE (MULTIWAY SEARCH TREE) ── */}
        <Section id="btree">
          <SectionTitle marker="SYSTEMS & DISK">B-Tree (Multiway Search Tree)</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Binary trees are suboptimal for disk storage because their large height requires many random
            disk reads. A <span className="font-bold text-blue-700">B-Tree of order t</span> is a self-balancing
            multiway tree where nodes hold up to <span className="font-mono font-bold">2t - 1 keys</span>, minimizing
            I/O operations in databases and file systems.
          </p>

          <BTreeVisualizer />
        </Section>

        {/* ── 10. REAL-WORLD APPLICATIONS ── */}
        <Section id="applications">
          <SectionTitle marker="APPLICATIONS">When to Use Which Tree?</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 my-4">
            {[
              ["Generic Tree", "Hierarchical data (OS file system directory structures, HTML DOM tree)."],
              ["Binary Search Tree", "In-memory dynamic search, insertion, and sorted range iteration."],
              ["AVL Tree", "Read-heavy ordered datasets requiring strict O(log n) worst-case lookups."],
              ["B-Tree / B+ Tree", "Disk-based database indexes (MySQL InnoDB, SQLite, PostgreSQL)."],
            ].map(([name, use]) => (
              <div key={name} className="border-l-2 border-blue-600 pl-3 py-1">
                <p className="font-mono font-bold text-xs uppercase tracking-wider text-slate-900 mb-1">
                  {name}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">{use}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 11. COMPLEXITY ANALYSIS SUMMARY ── */}
        <Section id="complexity">
          <SectionTitle marker="TIME & SPACE">Complexity Analysis Summary</SectionTitle>
          <p className="text-slate-700 text-sm mb-4 leading-relaxed font-medium">
            Rigorous comparison of asymptotic upper bounds and auxiliary memory across fundamental tree structures and operations.
          </p>

          <div className="w-full max-w-full min-w-0 overflow-x-auto my-4 border-t border-b border-slate-200">
            <table className="w-full min-w-[680px] text-xs sm:text-sm border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-100/70">
                  <th className="py-3 px-3 text-slate-900 font-bold font-mono">Data Structure / Operation</th>
                  <th className="py-3 px-3 text-center text-emerald-800 font-bold font-mono">Best Time</th>
                  <th className="py-3 px-3 text-center text-blue-800 font-bold font-mono">Average Time</th>
                  <th className="py-3 px-3 text-center text-rose-800 font-bold font-mono">Worst Time</th>
                  <th className="py-3 px-3 text-center text-purple-800 font-bold font-mono">Aux Space</th>
                  <th className="py-3 px-3 text-slate-700 font-bold font-mono">Key Invariant / Guarantee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {[
                  ["Binary Tree Traversals (DFS / BFS)", "O(n)", "O(n)", "O(n)", "O(h) / O(w)", "Every node visited once; recursion stack O(h) or queue O(w)"],
                  ["Binary Search Tree (Search)", "O(1)", "O(log n)", "O(n)", "O(h)", "Degrades to O(n) if keys inserted in sorted order (skewed)"],
                  ["Binary Search Tree (Insert / Delete)", "O(1)", "O(log n)", "O(n)", "O(h)", "Follows single search path; 3 deletion cases (leaf, 1-child, successor)"],
                  ["AVL Tree (Self-Balancing BST)", "O(1)", "O(log n)", "O(log n)", "O(log n)", "Strict height bound |h_L - h_R| ≤ 1; at most 2 rotations per insert"],
                  ["Red-Black Tree", "O(1)", "O(log n)", "O(log n)", "O(log n)", "Relaxed balancing (height ≤ 2 log(n+1)); faster inserts than AVL"],
                  ["B-Tree (Multiway, Order t)", "O(1)", "O(log_t n)", "O(log_t n)", "O(t log_t n)", "Minimizes random disk I/O; all leaf nodes reside at same depth"],
                  ["Height & Depth Computation", "O(n)", "O(n)", "O(n)", "O(h)", "Bottom-up postorder traversal evaluating subtree maximum heights"],
                  ["Lowest Common Ancestor (LCA)", "O(1)", "O(n)", "O(n)", "O(h)", "O(log n) in BST via split check; O(n) in arbitrary binary trees"],
                  ["Reconstruct from Pre + Inorder", "O(n)", "O(n)", "O(n)", "O(n)", "O(1) inorder partition boundary lookup with hash map"],
                ].map(([structOp, best, avg, worst, space, note], idx) => (
                  <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors">
                    <td className="py-2.5 px-3 font-semibold text-slate-900">{structOp}</td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-emerald-700">{best}</td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-blue-700">{avg}</td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-rose-700">{worst}</td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-purple-700">{space}</td>
                    <td className="py-2.5 px-3 text-slate-600 text-xs">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 12. TREE FORMULA SHEET ── */}
        <Section id="formulas">
          <SectionTitle marker="EXAM REFERENCE & QUICK LOOKUP">Tree Formulas &amp; Quick Reference</SectionTitle>
          <p className="text-slate-700 text-sm mb-6 leading-relaxed font-medium">
            A comprehensive, rigorous compilation of all theoretical equations, height bounds, array index formulas,
            and complexity invariants across general trees, binary trees, heaps, and self-balancing structures.
          </p>
          <TreeFormulaSheet />
        </Section>

        {/* ── 13. MCQ QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">Tree MCQ Quiz</SectionTitle>
          <p className="text-slate-700 text-sm mb-6 leading-relaxed font-medium">
            Test your comprehension — {questions.length} questions covering tree terminology, traversals,
            height calculations, BST properties, AVL rotations, and B-Tree invariants.
          </p>
          <Quiz />
        </Section>

        {/* ── 12. INTERVIEW QUESTIONS ── */}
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

        {/* ── 13. RECOMMENDED LEETCODE PROBLEMS ── */}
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

        {/* ── 14. QUICK REVISION NOTES ── */}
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

        {/* ── 15. BOTTOM NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/backtracking"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: BACKTRACKING</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/bst"
              onClick={() => navigate("/bst")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: BST DEEP DIVE →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}