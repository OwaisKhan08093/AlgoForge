import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   1. SYNTAX HIGHLIGHTING & EDITORIAL CODE
───────────────────────────────────────── */
const KW_LIST =
  "int|void|char|bool|string|vector|queue|priority_queue|greater|pair|stack|unordered_map|unordered_set|map|set|list|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include|auto|const|static_cast|INT_MAX|Infinity";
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

/* ─────────────────────────────────────────
   2. EDITORIAL PRIMITIVES & HELPERS
───────────────────────────────────────── */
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
      className={`w-full py-8 sm:py-10 border-b border-slate-200 scroll-mt-20 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({ marker, children }) {
  return (
    <div className="mb-4 sm:mb-6">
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
    cyan: "bg-cyan-50 text-cyan-800 border-cyan-200",
  };
  return (
    <span
      className={`inline-flex items-center font-mono font-bold px-2 py-0.5 rounded text-[11px] border ${
        map[color] || map.blue
      }`}
    >
      {children}
    </span>
  );
}

function FormulaVariables({ vars }) {
  return (
    <div className="rounded-lg bg-slate-50 border-l-2 border-slate-400 px-3.5 py-2.5 mb-4 text-xs font-mono text-slate-700">
      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
        Variables in this formula:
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

/* ─────────────────────────────────────────
   3. FLOYD-WARSHALL VISUALIZER ENGINE
───────────────────────────────────────── */
const FW_INF = 999;
const FW_NODES = ["A", "B", "C", "D"];
const FW_N = 4;

const INITIAL_FW_GRAPH = [
  [0, 3, FW_INF, 7],
  [8, 0, 2, FW_INF],
  [5, FW_INF, 0, 1],
  [2, FW_INF, FW_INF, 0],
];

function cloneMat(m) {
  return m.map((r) => [...r]);
}

function generateFloydWarshallSteps() {
  const steps = [];
  let dist = cloneMat(INITIAL_FW_GRAPH);
  let next = Array.from({ length: FW_N }, (_, i) =>
    Array.from({ length: FW_N }, (_, j) => (INITIAL_FW_GRAPH[i][j] < FW_INF && i !== j ? j : null))
  );

  steps.push({
    k: -1,
    i: -1,
    j: -1,
    dist: cloneMat(dist),
    next: next.map((r) => [...r]),
    updated: false,
    candidate: null,
    phase: "init",
    desc: "Initialization: Direct edge weights recorded in distance matrix. Diagonal is 0. Unconnected pairs set to ∞.",
  });

  for (let k = 0; k < FW_N; k++) {
    for (let i = 0; i < FW_N; i++) {
      for (let j = 0; j < FW_N; j++) {
        if (i === j) continue;
        const d_ik = dist[i][k];
        const d_kj = dist[k][j];
        const currentVal = dist[i][j];
        const candidate = d_ik < FW_INF && d_kj < FW_INF ? d_ik + d_kj : FW_INF;
        const isBetter = candidate < currentVal;

        if (isBetter) {
          dist[i][j] = candidate;
          next[i][j] = next[i][k];
        }

        steps.push({
          k,
          i,
          j,
          dist: cloneMat(dist),
          next: next.map((r) => [...r]),
          updated: isBetter,
          candidate,
          phase: isBetter ? "update" : "check",
          desc: isBetter
            ? `Relaxation: dist[${FW_NODES[i]}][${FW_NODES[k]}] (${d_ik}) + dist[${FW_NODES[k]}][${FW_NODES[j]}] (${d_kj}) = ${candidate} < current (${currentVal === FW_INF ? "∞" : currentVal}). Matrix cell updated!`
            : `Evaluated: dist[${FW_NODES[i]}][${FW_NODES[k]}] (${d_ik >= FW_INF ? "∞" : d_ik}) + dist[${FW_NODES[k]}][${FW_NODES[j]}] (${d_kj >= FW_INF ? "∞" : d_kj}) = ${candidate >= FW_INF ? "∞" : candidate} >= current (${currentVal === FW_INF ? "∞" : currentVal}). No change.`,
        });
      }
    }
  }

  steps.push({
    k: FW_N,
    i: -1,
    j: -1,
    dist: cloneMat(dist),
    next: next.map((r) => [...r]),
    updated: false,
    candidate: null,
    phase: "complete",
    desc: "All-Pairs Shortest Paths Complete: All 4 vertices have served as intermediate bridges. dist[i][j] now stores global shortest paths!",
  });

  return steps;
}

const FW_STEPS = generateFloydWarshallSteps();

function getFWPath(next, src, dst) {
  if (src === dst) return [src];
  if (!next[src] || next[src][dst] === null) return [];
  const path = [src];
  let cur = src;
  let guard = 0;
  while (cur !== dst && guard < 10) {
    cur = next[cur][dst];
    if (cur === null) return [];
    path.push(cur);
    guard++;
  }
  return path;
}

function FloydWarshallVisualizer() {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(600);
  const [querySrc, setQuerySrc] = useState(0);
  const [queryDst, setQueryDst] = useState(3);
  const timerRef = useRef(null);

  const step = FW_STEPS[stepIdx];

  useEffect(() => {
    if (isPlaying) {
      if (stepIdx < FW_STEPS.length - 1) {
        timerRef.current = setTimeout(() => {
          setStepIdx((s) => s + 1);
        }, speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timerRef.current);
  }, [isPlaying, stepIdx, speed]);

  const handlePlayPause = () => {
    if (stepIdx >= FW_STEPS.length - 1) {
      setStepIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    clearTimeout(timerRef.current);
    setStepIdx(0);
  };

  const pathResult = getFWPath(step.next, querySrc, queryDst);
  const pathCost = step.dist[querySrc][queryDst];

  // SVG Node coordinates
  const NODE_COORDS = [
    { x: 120, y: 70 }, // A
    { x: 380, y: 70 }, // B
    { x: 380, y: 230 }, // C
    { x: 120, y: 230 }, // D
  ];

  const GRAPH_EDGES = [
    { from: 0, to: 1, w: 3, curve: 18 },
    { from: 0, to: 3, w: 7, curve: 18 },
    { from: 1, to: 0, w: 8, curve: 18 },
    { from: 1, to: 2, w: 2, curve: 18 },
    { from: 2, to: 0, w: 5, curve: 18 },
    { from: 2, to: 3, w: 1, curve: 18 },
    { from: 3, to: 0, w: 2, curve: 18 },
  ];

  const isEdgeInPath = (u, v) => {
    for (let idx = 0; idx < pathResult.length - 1; idx++) {
      if (pathResult[idx] === u && pathResult[idx + 1] === v) return true;
    }
    return false;
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 lg:p-7 shadow-xs">
      <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200 flex-wrap">
        <div>
          <span className="text-xs font-mono font-bold text-blue-700 tracking-wider uppercase block">
            Algorithm Simulation
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Interactive Floyd-Warshall Matrix &amp; Graph Engine
          </h3>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200 font-semibold">
            Step {stepIdx + 1} / {FW_STEPS.length}
          </span>
          {step.k >= 0 && step.k < FW_N && (
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-blue-50 text-blue-800 border border-blue-200 font-bold">
              Intermediate k = {FW_NODES[step.k]}
            </span>
          )}
        </div>
      </div>

      {/* Decision Banner */}
      <div
        className={`rounded-xl border p-3.5 mb-5 text-xs sm:text-sm font-mono leading-relaxed transition-all ${
          step.updated
            ? "border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold"
            : step.phase === "complete"
            ? "border-blue-300 bg-blue-50 text-blue-950 font-bold"
            : "border-slate-200 bg-slate-50 text-slate-800"
        }`}
      >
        <div className="flex items-start gap-2.5">
          <span className="text-blue-700 font-bold shrink-0">▸</span>
          <div className="flex-1">
            <span className="block mb-0.5 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
              {step.phase === "update"
                ? "Relaxation Successful"
                : step.phase === "complete"
                ? "Execution Finalized"
                : "Evaluation Step"}
            </span>
            <p>{step.desc}</p>
          </div>
        </div>
      </div>

      {/* Dual Panel: SVG Graph + Distance Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
        {/* Left: SVG Graph (5 cols) */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
              Network Topology
            </span>
            <span className="text-[11px] font-mono text-slate-500">4 Vertices · 7 Edges</span>
          </div>

          <svg viewBox="0 0 500 300" className="w-full h-auto select-none">
            <defs>
              <marker
                id="fw-arrow"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L8,4 L0,7 Z" fill="#64748b" />
              </marker>
              <marker
                id="fw-arrow-active"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L8,4 L0,7 Z" fill="#2563eb" />
              </marker>
              <marker
                id="fw-arrow-path"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L8,4 L0,7 Z" fill="#059669" />
              </marker>
            </defs>

            {/* Edges */}
            {GRAPH_EDGES.map((ed, idx) => {
              const p1 = NODE_COORDS[ed.from];
              const p2 = NODE_COORDS[ed.to];
              const dx = p2.x - p1.x;
              const dy = p2.y - p1.y;
              const len = Math.sqrt(dx * dx + dy * dy) || 1;
              const mx = (p1.x + p2.x) / 2;
              const my = (p1.y + p2.y) / 2;
              const cx = mx - (dy / len) * ed.curve;
              const cy = my + (dx / len) * ed.curve;

              const isCandidate =
                (step.i === ed.from && step.k === ed.to) ||
                (step.k === ed.from && step.j === ed.to);
              const inSelectedPath = isEdgeInPath(ed.from, ed.to);

              let stroke = "#94a3b8";
              let marker = "url(#fw-arrow)";
              let strokeWidth = 1.8;

              if (inSelectedPath) {
                stroke = "#059669";
                marker = "url(#fw-arrow-path)";
                strokeWidth = 3.5;
              } else if (isCandidate) {
                stroke = "#2563eb";
                marker = "url(#fw-arrow-active)";
                strokeWidth = 3;
              }

              const labelX = (mx + cx) / 2;
              const labelY = (my + cy) / 2;

              return (
                <g key={idx}>
                  <path
                    d={`M ${p1.x} ${p1.y} Q ${cx} ${cy} ${p2.x} ${p2.y}`}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    markerEnd={marker}
                    className="transition-all duration-300"
                  />
                  <rect
                    x={labelX - 10}
                    y={labelY - 9}
                    width={20}
                    height={18}
                    rx="4"
                    fill="#ffffff"
                    stroke="#cbd5e1"
                    strokeWidth="1"
                  />
                  <text
                    x={labelX}
                    y={labelY + 4}
                    textAnchor="middle"
                    className="text-[11px] font-mono font-bold fill-slate-800"
                  >
                    {ed.w}
                  </text>
                </g>
              );
            })}

            {/* Vertices */}
            {NODE_COORDS.map((pt, i) => {
              const isK = step.k === i;
              const isI = step.i === i;
              const isJ = step.j === i;
              const isInPath = pathResult.includes(i);

              let fill = "#ffffff";
              let stroke = "#475569";
              let textFill = "#0f172a";

              if (isK) {
                fill = "#eff6ff";
                stroke = "#2563eb";
                textFill = "#1d4ed8";
              } else if (isI) {
                fill = "#fefce8";
                stroke = "#ca8a04";
                textFill = "#854d0e";
              } else if (isJ) {
                fill = "#fdf2f8";
                stroke = "#db2777";
                textFill = "#9d174d";
              }

              if (isInPath) {
                stroke = "#059669";
              }

              return (
                <g key={i}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="24"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isK || isI || isJ || isInPath ? "3.5" : "2"}
                    className="transition-all duration-200"
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 5}
                    textAnchor="middle"
                    className="text-sm font-bold font-mono"
                    fill={textFill}
                  >
                    {FW_NODES[i]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right: Distance Matrix (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
              Distance Matrix dist[i][j]
            </span>
            <div className="flex items-center gap-3 text-[11px] font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-amber-100 border border-amber-500" />
                Source i
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-blue-100 border border-blue-500" />
                Pivot k
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-pink-100 border border-pink-500" />
                Dest j
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-emerald-200 border border-emerald-500" />
                Updated
              </span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-mono text-xs text-slate-600 font-bold">
                  <th className="p-3 text-slate-400">i \ j</th>
                  {FW_NODES.map((col, idx) => (
                    <th
                      key={col}
                      className={`p-3 ${
                        step.k === idx ? "bg-blue-50 text-blue-700 font-black" : ""
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {step.dist.map((row, i) => (
                  <tr key={i} className="border-b border-slate-100 last:border-b-0 font-mono">
                    <td
                      className={`p-3 font-bold text-xs ${
                        step.k === i ? "bg-blue-50 text-blue-700" : "text-slate-500 bg-slate-50/50"
                      }`}
                    >
                      {FW_NODES[i]}
                    </td>
                    {row.map((val, j) => {
                      const isSelf = i === j;
                      const isTarget = step.i === i && step.j === j;
                      const isIK = step.i === i && step.k === j;
                      const isKJ = step.k === i && step.j === j;
                      const wasUpdated = step.updated && isTarget;

                      let cellCls = "bg-white text-slate-800";
                      if (isSelf) cellCls = "bg-slate-50/60 text-slate-400 font-semibold";
                      if (isIK) cellCls = "bg-amber-100 text-amber-950 font-bold border border-amber-400";
                      if (isKJ) cellCls = "bg-blue-100 text-blue-950 font-bold border border-blue-400";
                      if (isTarget)
                        cellCls = wasUpdated
                          ? "bg-emerald-200 text-emerald-950 font-black scale-105 shadow-xs border border-emerald-500"
                          : "bg-pink-100 text-pink-950 font-bold border border-pink-400";

                      return (
                        <td key={j} className="p-2">
                          <div
                            className={`h-9 sm:h-10 flex items-center justify-center rounded-lg text-xs sm:text-sm transition-all duration-150 ${cellCls}`}
                          >
                            {val >= FW_INF ? "∞" : val}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive Path Query */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs font-mono space-y-2.5">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <span className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                Query Shortest Path from Matrix:
              </span>
              <div className="flex items-center gap-2">
                <label className="text-slate-600 font-semibold">From:</label>
                <select
                  value={querySrc}
                  onChange={(e) => setQuerySrc(Number(e.target.value))}
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-slate-900"
                >
                  {FW_NODES.map((lbl, idx) => (
                    <option key={idx} value={idx}>
                      {lbl}
                    </option>
                  ))}
                </select>
                <label className="text-slate-600 font-semibold ml-2">To:</label>
                <select
                  value={queryDst}
                  onChange={(e) => setQueryDst(Number(e.target.value))}
                  className="rounded border border-slate-300 bg-white px-2 py-1 text-xs font-bold text-slate-900"
                >
                  {FW_NODES.map((lbl, idx) => (
                    <option key={idx} value={idx}>
                      {lbl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <span className="text-slate-500">Reconstructed Route: </span>
                <strong className="text-emerald-700 text-sm">
                  {pathCost >= FW_INF
                    ? "Unreachable"
                    : pathResult.map((n) => FW_NODES[n]).join(" → ")}
                </strong>
              </div>
              <div>
                <span className="text-slate-500">Optimal Cost: </span>
                <strong className="text-slate-900 text-sm">
                  {pathCost >= FW_INF ? "∞" : pathCost}
                </strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Toolbar */}
      <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200 flex-wrap">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayPause}
            className="cursor-pointer inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white transition-all hover:bg-black font-mono shadow-xs"
          >
            <span>{isPlaying ? "⏸ Pause" : stepIdx >= FW_STEPS.length - 1 ? "↺ Replay" : "▶ Play"}</span>
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            disabled={stepIdx === 0 || isPlaying}
            className="cursor-pointer inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 disabled:opacity-40 font-mono"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.min(FW_STEPS.length - 1, s + 1))}
            disabled={stepIdx === FW_STEPS.length - 1 || isPlaying}
            className="cursor-pointer inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 disabled:opacity-40 font-mono"
          >
            Next →
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 font-mono"
          >
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-600">
          <span>Speed:</span>
          {[
            ["Slow", 900],
            ["Normal", 550],
            ["Fast", 250],
          ].map(([label, sp]) => (
            <button
              key={label}
              type="button"
              onClick={() => setSpeed(sp)}
              className={`px-2.5 py-1 rounded border text-xs font-semibold cursor-pointer ${
                speed === sp
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   4. WARSHALL'S ALGORITHM VISUALIZER ENGINE
───────────────────────────────────────── */
const WARSHALL_NODES = ["A", "B", "C", "D"];
const WARSHALL_N = 4;

// Initial directed graph for Transitive Closure:
// A -> B, B -> C, C -> D, D -> A (disconnected without cycles, let's use:
// A -> B, B -> C, C -> D (linear chain where transitive reachability spreads cleanly!)
const INITIAL_WARSHALL_GRAPH = [
  [1, 1, 0, 0], // A -> A, A -> B
  [0, 1, 1, 0], // B -> B, B -> C
  [0, 0, 1, 1], // C -> C, C -> D
  [0, 0, 0, 1], // D -> D
];

function generateWarshallSteps() {
  const steps = [];
  let reach = cloneMat(INITIAL_WARSHALL_GRAPH);

  steps.push({
    k: -1,
    i: -1,
    j: -1,
    reach: cloneMat(reach),
    newlyReached: false,
    desc: "Initialization: reach[i][j] = 1 for direct directed edges and diagonal reach[i][i] = 1. 0 indicates no direct connection.",
  });

  for (let k = 0; k < WARSHALL_N; k++) {
    for (let i = 0; i < WARSHALL_N; i++) {
      for (let j = 0; j < WARSHALL_N; j++) {
        if (i === j) continue;
        const currentVal = reach[i][j];
        const pathViaK = reach[i][k] === 1 && reach[k][j] === 1;
        const becomesReachable = currentVal === 0 && pathViaK;

        if (becomesReachable) {
          reach[i][j] = 1;
        }

        steps.push({
          k,
          i,
          j,
          reach: cloneMat(reach),
          newlyReached: becomesReachable,
          pathViaK,
          desc: becomesReachable
            ? `Transitive Closure Update: reach[${WARSHALL_NODES[i]}][${WARSHALL_NODES[k]}] (1) AND reach[${WARSHALL_NODES[k]}][${WARSHALL_NODES[j]}] (1) is TRUE! Therefore ${WARSHALL_NODES[i]} can reach ${WARSHALL_NODES[j]}. reach[${WARSHALL_NODES[i]}][${WARSHALL_NODES[j]}] becomes 1.`
            : `Boolean Check: reach[${WARSHALL_NODES[i]}][${WARSHALL_NODES[k]}] AND reach[${WARSHALL_NODES[k]}][${WARSHALL_NODES[j]}] = ${
                pathViaK ? "1" : "0"
              }. Current reach[${WARSHALL_NODES[i]}][${WARSHALL_NODES[j]}] is already ${currentVal}. No new connection.`,
        });
      }
    }
  }

  steps.push({
    k: WARSHALL_N,
    i: -1,
    j: -1,
    reach: cloneMat(reach),
    newlyReached: false,
    desc: "Transitive Closure Complete: The matrix now represents full pair-wise reachability across the graph.",
  });

  return steps;
}

const WARSHALL_STEPS = generateWarshallSteps();

function WarshallVisualizer() {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(600);
  const timerRef = useRef(null);

  const step = WARSHALL_STEPS[stepIdx];

  useEffect(() => {
    if (isPlaying) {
      if (stepIdx < WARSHALL_STEPS.length - 1) {
        timerRef.current = setTimeout(() => {
          setStepIdx((s) => s + 1);
        }, speed);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timerRef.current);
  }, [isPlaying, stepIdx, speed]);

  const handlePlayPause = () => {
    if (stepIdx >= WARSHALL_STEPS.length - 1) {
      setStepIdx(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    clearTimeout(timerRef.current);
    setStepIdx(0);
  };

  // Node coords for Warshall directed chain
  const W_COORDS = [
    { x: 70, y: 150 }, // A
    { x: 190, y: 150 }, // B
    { x: 310, y: 150 }, // C
    { x: 430, y: 150 }, // D
  ];

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 lg:p-7 shadow-xs">
      <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200 flex-wrap">
        <div>
          <span className="text-xs font-mono font-bold text-purple-700 tracking-wider uppercase block">
            Reachability &amp; Transitive Closure
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Interactive Warshall Boolean Matrix Engine
          </h3>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200 font-semibold">
            Step {stepIdx + 1} / {WARSHALL_STEPS.length}
          </span>
          {step.k >= 0 && step.k < WARSHALL_N && (
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-purple-50 text-purple-800 border border-purple-200 font-bold">
              Intermediate k = {WARSHALL_NODES[step.k]}
            </span>
          )}
        </div>
      </div>

      {/* Decision Banner */}
      <div
        className={`rounded-xl border p-3.5 mb-5 text-xs sm:text-sm font-mono leading-relaxed transition-all ${
          step.newlyReached
            ? "border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold"
            : "border-slate-200 bg-slate-50 text-slate-800"
        }`}
      >
        <div className="flex items-start gap-2.5">
          <span className="text-purple-700 font-bold shrink-0">▸</span>
          <div className="flex-1">
            <span className="block mb-0.5 text-[11px] uppercase tracking-wider text-slate-500 font-bold">
              {step.newlyReached ? "New Transitive Path Discovered (0 → 1)" : "Boolean Evaluation"}
            </span>
            <p>{step.desc}</p>
          </div>
        </div>
      </div>

      {/* Panels: Graph View + Boolean Reachability Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-6">
        {/* Graph (5 cols) */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-slate-50/50 p-3 sm:p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
              Reachability Graph
            </span>
            <span className="text-[11px] font-mono text-slate-500">A → B → C → D</span>
          </div>

          <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
            <defs>
              <marker id="w-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,1 L8,4 L0,7 Z" fill="#475569" />
              </marker>
              <marker
                id="w-arrow-transitive"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L8,4 L0,7 Z" fill="#7c3aed" />
              </marker>
            </defs>

            {/* Direct Edges (horizontal) */}
            {[
              [0, 1],
              [1, 2],
              [2, 3],
            ].map(([u, v], idx) => {
              const p1 = W_COORDS[u];
              const p2 = W_COORDS[v];
              return (
                <line
                  key={idx}
                  x1={p1.x + 22}
                  y1={p1.y}
                  x2={p2.x - 22}
                  y2={p2.y}
                  stroke="#475569"
                  strokeWidth="2.5"
                  markerEnd="url(#w-arrow)"
                />
              );
            })}

            {/* Transitive Paths Discovered: Curves */}
            {step.reach[0][2] === 1 && (
              <path
                d={`M ${W_COORDS[0].x} ${W_COORDS[0].y - 22} Q 190 70 ${W_COORDS[2].x} ${
                  W_COORDS[2].y - 22
                }`}
                fill="none"
                stroke="#7c3aed"
                strokeWidth="2.5"
                strokeDasharray="4 3"
                markerEnd="url(#w-arrow-transitive)"
              />
            )}
            {step.reach[1][3] === 1 && (
              <path
                d={`M ${W_COORDS[1].x} ${W_COORDS[1].y + 22} Q 310 220 ${W_COORDS[3].x} ${
                  W_COORDS[3].y + 22
                }`}
                fill="none"
                stroke="#7c3aed"
                strokeWidth="2.5"
                strokeDasharray="4 3"
                markerEnd="url(#w-arrow-transitive)"
              />
            )}
            {step.reach[0][3] === 1 && (
              <path
                d={`M ${W_COORDS[0].x} ${W_COORDS[0].y - 22} Q 250 30 ${W_COORDS[3].x} ${
                  W_COORDS[3].y - 22
                }`}
                fill="none"
                stroke="#059669"
                strokeWidth="3"
                strokeDasharray="5 4"
                markerEnd="url(#w-arrow-transitive)"
              />
            )}

            {/* Nodes */}
            {W_COORDS.map((pt, i) => {
              const isK = step.k === i;
              const isI = step.i === i;
              const isJ = step.j === i;

              let fill = "#ffffff";
              let stroke = "#475569";
              let textFill = "#0f172a";

              if (isK) {
                fill = "#f5f3ff";
                stroke = "#7c3aed";
                textFill = "#6d28d9";
              } else if (isI) {
                fill = "#fefce8";
                stroke = "#ca8a04";
                textFill = "#854d0e";
              } else if (isJ) {
                fill = "#fdf2f8";
                stroke = "#db2777";
                textFill = "#9d174d";
              }

              return (
                <g key={i}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="22"
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={isK || isI || isJ ? "3.5" : "2"}
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 5}
                    textAnchor="middle"
                    className="text-sm font-bold font-mono"
                    fill={textFill}
                  >
                    {WARSHALL_NODES[i]}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="pt-2 border-t border-slate-200 text-[11px] font-mono text-slate-500 flex items-center justify-between">
            <span>Solid: Direct Edge</span>
            <span className="text-purple-700 font-bold">Dashed: Transitive Path</span>
          </div>
        </div>

        {/* Matrix (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
              Boolean Transitive Closure Matrix reach[i][j]
            </span>
            <div className="flex items-center gap-3 text-[11px] font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-purple-100 border border-purple-500" />
                Pivot k
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-emerald-200 border border-emerald-500" />
                1 (Reachable)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-slate-100 border border-slate-300" />
                0 (No Path)
              </span>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-center border-collapse font-mono">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-600 font-bold">
                  <th className="p-3 text-slate-400">i \ j</th>
                  {WARSHALL_NODES.map((col, idx) => (
                    <th
                      key={col}
                      className={`p-3 ${
                        step.k === idx ? "bg-purple-50 text-purple-800 font-black" : ""
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {step.reach.map((row, i) => (
                  <tr key={i} className="border-b border-slate-100 last:border-b-0">
                    <td
                      className={`p-3 font-bold text-xs ${
                        step.k === i ? "bg-purple-50 text-purple-800" : "text-slate-500 bg-slate-50/50"
                      }`}
                    >
                      {WARSHALL_NODES[i]}
                    </td>
                    {row.map((val, j) => {
                      const isTarget = step.i === i && step.j === j;
                      const isNewlyDiscovered = step.newlyReached && isTarget;

                      let cellStyle =
                        val === 1
                          ? "bg-emerald-50 text-emerald-900 border-emerald-200 font-bold"
                          : "bg-white text-slate-400 border-slate-200";

                      if (isTarget) {
                        cellStyle = isNewlyDiscovered
                          ? "bg-emerald-300 text-emerald-950 font-black scale-105 border-emerald-600 shadow-xs"
                          : "bg-purple-100 text-purple-950 font-bold border-purple-400";
                      }

                      return (
                        <td key={j} className="p-2">
                          <div
                            className={`h-9 sm:h-10 flex items-center justify-center rounded-lg text-xs sm:text-sm border transition-all ${cellStyle}`}
                          >
                            {val}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-purple-100 bg-purple-50/50 p-3.5 text-xs font-mono text-purple-950">
            <span className="font-bold block mb-1">Warshall Recurrence Trace:</span>
            <code>
              reach[i][j] = reach[i][j] || (reach[i][k] &amp;&amp; reach[k][j])
            </code>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200 flex-wrap">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePlayPause}
            className="cursor-pointer inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white transition-all hover:bg-black font-mono shadow-xs"
          >
            <span>
              {isPlaying
                ? "⏸ Pause"
                : stepIdx >= WARSHALL_STEPS.length - 1
                ? "↺ Replay"
                : "▶ Play"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            disabled={stepIdx === 0 || isPlaying}
            className="cursor-pointer inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 disabled:opacity-40 font-mono"
          >
            ← Prev
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((s) => Math.min(WARSHALL_STEPS.length - 1, s + 1))}
            disabled={stepIdx === WARSHALL_STEPS.length - 1 || isPlaying}
            className="cursor-pointer inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 disabled:opacity-40 font-mono"
          >
            Next →
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer inline-flex h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 transition-all hover:bg-slate-50 font-mono"
          >
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-600">
          <span>Speed:</span>
          {[
            ["Slow", 900],
            ["Normal", 550],
            ["Fast", 250],
          ].map(([label, sp]) => (
            <button
              key={label}
              type="button"
              onClick={() => setSpeed(sp)}
              className={`px-2.5 py-1 rounded border text-xs font-semibold cursor-pointer ${
                speed === sp
                  ? "bg-purple-700 text-white border-purple-700"
                  : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   5. C++ IMPLEMENTATIONS
───────────────────────────────────────── */
const CODE_FLOYD_WARSHALL_CPP = `#include <iostream>
#include <vector>
#include <string>
using namespace std;

// Safe infinity constant to avoid arithmetic overflow during addition
const int INF = 1e9;

class FloydWarshall {
    int V;
    vector<vector<int>> dist;
    vector<vector<int>> nxt;   // For shortest path reconstruction
    vector<string> nodeNames;

public:
    FloydWarshall(int vertices, const vector<vector<int>>& graph, const vector<string>& names)
        : V(vertices), dist(graph), nxt(vertices, vector<int>(vertices, -1)), nodeNames(names) {

        // Initialize next-hop matrix for direct edges
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (i != j && graph[i][j] < INF) {
                    nxt[i][j] = j;
                }
            }
        }
    }

    // O(V³) Dynamic Programming core
    void compute() {
        for (int k = 0; k < V; k++) {          // k: intermediate vertex
            for (int i = 0; i < V; i++) {      // i: source vertex
                for (int j = 0; j < V; j++) {  // j: destination vertex
                    // Guard against INF overflow
                    if (dist[i][k] != INF && dist[k][j] != INF) {
                        if (dist[i][k] + dist[k][j] < dist[i][j]) {
                            dist[i][j] = dist[i][k] + dist[k][j];
                            nxt[i][j]  = nxt[i][k]; // Update next step on path
                        }
                    }
                }
            }
        }
    }

    // Negative cycle detection: if dist[i][i] < 0, a negative cycle exists
    bool hasNegativeCycle() const {
        for (int i = 0; i < V; i++) {
            if (dist[i][i] < 0) return true;
        }
        return false;
    }

    // Reconstruct full path from source to destination
    string reconstructPath(int src, int dst) const {
        if (dist[src][dst] >= INF || nxt[src][dst] == -1) return "No path";
        string path = nodeNames[src];
        int cur = src;
        while (cur != dst) {
            cur = nxt[cur][dst];
            path += " -> " + nodeNames[cur];
        }
        return path;
    }

    void printMatrix() const {
        cout << "All-Pairs Shortest Path Distance Matrix:\\n";
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][j] >= INF) cout << "  INF";
                else cout << "  " << dist[i][j];
            }
            cout << "\\n";
        }
    }
};

int main() {
    int V = 4;
    vector<string> names = {"A", "B", "C", "D"};
    vector<vector<int>> graph = {
        {   0,     3,   INF,     7 },
        {   8,     0,     2,   INF },
        {   5,   INF,     0,     1 },
        {   2,   INF,   INF,     0 }
    };

    FloydWarshall fw(V, graph, names);
    fw.compute();

    if (fw.hasNegativeCycle()) {
        cout << "Graph contains a negative weight cycle!\\n";
    } else {
        fw.printMatrix();
        cout << "\\nShortest path A -> D: " << fw.reconstructPath(0, 3) << "\\n";
    }
    return 0;
}`;

const CODE_WARSHALL_CPP = `#include <iostream>
#include <vector>
#include <string>
using namespace std;

// Warshall's Algorithm for Transitive Closure
class Warshall {
    int V;
    vector<vector<bool>> reach; // Boolean reachability matrix

public:
    Warshall(int vertices, const vector<vector<bool>>& adj)
        : V(vertices), reach(adj) {
        // Self-reachability convention: reach[i][i] = true
        for (int i = 0; i < V; i++) reach[i][i] = true;
    }

    // O(V³) Transitive Closure using bitwise Boolean operations
    void computeTransitiveClosure() {
        for (int k = 0; k < V; k++) {          // k: intermediate vertex
            for (int i = 0; i < V; i++) {      // i: source vertex
                for (int j = 0; j < V; j++) {  // j: destination vertex
                    reach[i][j] = reach[i][j] || (reach[i][k] && reach[k][j]);
                }
            }
        }
    }

    void printClosure() const {
        cout << "Transitive Closure (Reachability Matrix):\\n";
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                cout << (reach[i][j] ? " 1" : " 0");
            }
            cout << "\\n";
        }
    }
};

int main() {
    int V = 4;
    // Graph: A -> B, B -> C, C -> D
    vector<vector<bool>> adj = {
        { 1, 1, 0, 0 },
        { 0, 1, 1, 0 },
        { 0, 0, 1, 1 },
        { 0, 0, 0, 1 }
    };

    Warshall w(V, adj);
    w.computeTransitiveClosure();
    w.printClosure();
    return 0;
}`;

/* ─────────────────────────────────────────
   6. 25 CURATED QUIZ QUESTIONS
───────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    q: "What fundamental computational problem does the Floyd-Warshall algorithm solve?",
    options: [
      "Single-Source Shortest Path (SSSP)",
      "All-Pairs Shortest Paths (APSP)",
      "Minimum Spanning Tree (MST)",
      "Topological Sorting of a DAG",
    ],
    answer: 1,
    explanation:
      "Floyd-Warshall computes the shortest path between EVERY pair of vertices (i, j) in a weighted graph, solving the All-Pairs Shortest Path problem in a single execution.",
  },
  {
    q: "What fundamental computational problem does Warshall's algorithm solve?",
    options: [
      "Transitive Closure (Reachability)",
      "Maximum Network Flow",
      "Biconnected Components",
      "Single-Source Longest Path",
    ],
    answer: 0,
    explanation:
      "Warshall's algorithm determines whether there exists a directed path from vertex i to vertex j for all pairs, producing the boolean Transitive Closure matrix.",
  },
  {
    q: "What is the time complexity of the Floyd-Warshall algorithm on a graph with V vertices?",
    options: ["O(V²)", "O(V³)", "O(V · E)", "O((V + E) log V)"],
    answer: 1,
    explanation:
      "Floyd-Warshall consists of three nested loops each iterating V times over intermediate k, source i, and destination j, yielding strict O(V³) time complexity.",
  },
  {
    q: "What is the primary operational difference between the recurrence relations of Floyd-Warshall and Warshall?",
    options: [
      "Floyd-Warshall uses min and addition; Warshall uses boolean OR and AND",
      "Floyd-Warshall is greedy; Warshall is dynamic programming",
      "Floyd-Warshall uses BFS; Warshall uses DFS",
      "Floyd-Warshall runs in O(V²); Warshall runs in O(V³)",
    ],
    answer: 0,
    explanation:
      "Floyd-Warshall evaluates numeric distances via dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]). Warshall evaluates boolean reachability via reach[i][j] = reach[i][j] || (reach[i][k] && reach[k][j]).",
  },
  {
    q: "Why MUST the intermediate vertex loop (k) be the outermost loop in Floyd-Warshall?",
    options: [
      "To optimize CPU cache locality",
      "Because subproblem D^(k)[i][j] strictly requires that all paths through vertices {0...k-1} are already finalized",
      "To prevent division by zero",
      "Loop order does not matter; any permutation yields identical results",
    ],
    answer: 1,
    explanation:
      "Dynamic programming states build bottom-up: state k depends on state k - 1. If k is inside i and j, paths using combinations of intermediate nodes will be missed, corrupting the invariant.",
  },
  {
    q: "Can Floyd-Warshall handle directed graphs containing negative edge weights?",
    options: [
      "No, like Dijkstra it requires non-negative weights",
      "Yes, as long as there are no reachable negative-weight cycles",
      "Yes, even if negative cycles are present",
      "Only if all edge weights are negative",
    ],
    answer: 1,
    explanation:
      "Floyd-Warshall handles negative edge weights correctly. However, if a negative-weight cycle is reachable, shortest path distance is undefined (-∞).",
  },
  {
    q: "How does Floyd-Warshall detect the presence of a negative-weight cycle?",
    options: [
      "If any diagonal entry dist[i][i] becomes negative after completion",
      "If any off-diagonal value dist[i][j] equals infinity",
      "If the algorithm exceeds V³ operations",
      "If an edge relaxation produces zero",
    ],
    answer: 0,
    explanation:
      "A vertex can only have dist[i][i] < 0 if a path from i back to i has negative total weight, which confirms a negative cycle reachable from i.",
  },
  {
    q: "What initial value is placed in dist[i][i] on the diagonal prior to running Floyd-Warshall?",
    options: ["Infinity (∞)", "Zero (0)", "-1", "Degree of vertex i"],
    answer: 1,
    explanation:
      "The distance from any vertex to itself with zero intermediate edges is 0. dist[i][i] is initialized to 0.",
  },
  {
    q: "What initial value is assigned to dist[i][j] when no direct edge exists between i and j (i != j)?",
    options: ["0", "Infinity (∞)", "-1", "INT_MIN"],
    answer: 1,
    explanation:
      "When no direct edge connects i to j, the tentative distance is infinity (∞), indicating that no path is currently known.",
  },
  {
    q: "Why is using INT_MAX directly as infinity dangerous in C/C++ implementations of Floyd-Warshall?",
    options: [
      "INT_MAX cannot be printed by cout",
      "Adding any positive weight to INT_MAX causes signed integer overflow into negative numbers",
      "INT_MAX is not supported in C++11",
      "The compiler optimizes out loops containing INT_MAX",
    ],
    answer: 1,
    explanation:
      "In C++, computing INT_MAX + weight causes undefined signed integer overflow, resulting in a large negative number that falsely triggers relaxation updates.",
  },
  {
    q: "In-place update of dist[i][j] without copying the entire matrix for each k iteration is correct because:",
    options: [
      "Row k and column k values do not change during iteration k (dist[i][k] + dist[k][k] = dist[i][k])",
      "Hardware registers automatically cache row k",
      "All graphs are symmetric",
      "Dynamic programming forbids matrix allocation",
    ],
    answer: 0,
    explanation:
      "Because dist[k][k] = 0, dist[i][k] and dist[k][j] cannot be improved during step k, ensuring in-place updates never overwrite values needed by other cells in that pass.",
  },
  {
    q: "How is the actual shortest path sequence reconstructed in Floyd-Warshall?",
    options: [
      "By running BFS backwards from the destination",
      "By maintaining a next[i][j] matrix updated to next[i][k] whenever dist[i][j] is relaxed",
      "By storing the full path string in each matrix cell",
      "Path reconstruction is impossible with Floyd-Warshall",
    ],
    answer: 1,
    explanation:
      "Setting next[i][j] = next[i][k] on relaxation tracks the first hop from i on the path to j. Chaining next hops reconstructs the full path in O(path length).",
  },
  {
    q: "What is the space complexity of Floyd-Warshall?",
    options: ["O(V)", "O(V²)", "O(V + E)", "O(V³)"],
    answer: 1,
    explanation:
      "Floyd-Warshall maintains a V × V distance matrix (and optionally a V × V next-hop matrix), requiring O(V²) auxiliary memory.",
  },
  {
    q: "In Warshall's algorithm, what does reach[i][j] = 1 signify in the output matrix?",
    options: [
      "Edge (i, j) exists directly with weight 1",
      "Vertex j is reachable from vertex i via a path of zero or more directed edges",
      "Vertex i and j belong to the same Minimum Spanning Tree",
      "The shortest path from i to j has length 1",
    ],
    answer: 1,
    explanation:
      "In the Transitive Closure, reach[i][j] = 1 indicates connectivity: there exists a directed path of length ≥ 0 from i to j.",
  },
  {
    q: "How does running Dijkstra V times compare to Floyd-Warshall on a sparse graph with non-negative weights?",
    options: [
      "Dijkstra V times is O(V(V + E) log V), which is asymptotically faster than Floyd-Warshall's O(V³)",
      "Floyd-Warshall is always faster regardless of density",
      "Dijkstra cannot be run multiple times",
      "Both have identical time complexity on all graphs",
    ],
    answer: 0,
    explanation:
      "When E << V² (sparse graph), running Dijkstra V times takes O(V · E log V), which is significantly faster than O(V³). Floyd-Warshall excels on dense graphs (E ≈ V²).",
  },
  {
    q: "What is the graph diameter, and how can it be computed using Floyd-Warshall?",
    options: [
      "The sum of all edge weights in the graph",
      "The maximum value among all finite shortest paths dist[i][j] in the finalized matrix",
      "The number of vertices with degree > 2",
      "The length of the longest simple cycle",
    ],
    answer: 1,
    explanation:
      "The diameter of a graph is the greatest shortest-path distance between any pair of reachable vertices. It is found by taking max(dist[i][j]) across all reachable pairs.",
  },
  {
    q: "What happens if you run Floyd-Warshall on an unweighted, undirected graph?",
    options: [
      "The algorithm fails to converge",
      "It correctly finds the minimum number of edge hops between all pairs",
      "It runs in O(V) time",
      "It produces an MST",
    ],
    answer: 1,
    explanation:
      "By setting direct edge weights to 1, Floyd-Warshall computes the minimum edge-hop distance between every pair of nodes.",
  },
  {
    q: "How does Bellman-Ford compare to Floyd-Warshall?",
    options: [
      "Bellman-Ford is Single-Source O(V · E); Floyd-Warshall is All-Pairs O(V³)",
      "Bellman-Ford cannot detect negative cycles; Floyd-Warshall can",
      "Bellman-Ford requires non-negative weights; Floyd-Warshall does not",
      "Both solve All-Pairs Shortest Paths in O(V³)",
    ],
    answer: 0,
    explanation:
      "Bellman-Ford solves SSSP in O(V · E) and detects negative cycles. Floyd-Warshall solves APSP in O(V³) and also detects negative cycles.",
  },
  {
    q: "In Warshall's algorithm, what does the expression `reach[i][k] && reach[k][j]` evaluate?",
    options: [
      "Whether node k is disconnected from both i and j",
      "Whether there is an established path from i to k AND an established path from k to j",
      "Whether edge (i, k) is heavier than edge (k, j)",
      "Whether k has maximum in-degree",
    ],
    answer: 1,
    explanation:
      "By the definition of path concatenation, if i can reach intermediate k and k can reach j, then a valid transitive path exists from i to j through k.",
  },
  {
    q: "What is the effect of setting safe INF = 1e9 in C++ Floyd-Warshall instead of 99999?",
    options: [
      "1e9 allows edge weight sums up to ~1 billion without overflow while remaining within standard 32-bit signed int limits",
      "1e9 forces the algorithm into 64-bit mode",
      "1e9 converts integers to floating point doubles",
      "1e9 causes compilation errors",
    ],
    answer: 0,
    explanation:
      "1e9 (10⁹) fits comfortably within signed 32-bit int (~2.14 × 10⁹). Adding path costs under ~10⁸ never overflows.",
  },
  {
    q: "Which real-world application relies heavily on Transitive Closure (Warshall's algorithm)?",
    options: [
      "Garbage collection reachability and software package dependency resolution",
      "Sorting an array of floating point numbers",
      "Hashing passwords using SHA-256",
      "Balancing an AVL tree",
    ],
    answer: 0,
    explanation:
      "Package managers (npm, pip) and memory runtimes check if module/object A depends on or can reach module/object B via transitive dependency closures.",
  },
  {
    q: "If a graph has 5 vertices, how many total scalar comparisons are evaluated in Floyd-Warshall's core loops?",
    options: ["25", "60", "125", "625"],
    answer: 2,
    explanation:
      "The triple loop executes V × V × V = 5 × 5 × 5 = 125 total iterations.",
  },
  {
    q: "What is the relation between Floyd's cycle detection algorithm and the Floyd-Warshall algorithm?",
    options: [
      "They are identical algorithms",
      "Floyd's cycle detection is Tortoise and Hare on linked lists; Floyd-Warshall is an APSP matrix algorithm on graphs",
      "Floyd-Warshall is a sub-routine of cycle detection",
      "Warshall invented the linked list pointer algorithm",
    ],
    answer: 1,
    explanation:
      "Robert Floyd co-invented both, but they are completely different algorithms: Tortoise & Hare finds cycle periods in pointers; Floyd-Warshall solves all-pairs shortest paths on graphs.",
  },
  {
    q: "What is the result of applying Warshall's algorithm to an adjacency matrix where all diagonal values reach[i][i] are initialized to 0?",
    options: [
      "It determines whether there exists a non-trivial directed cycle from i back to i",
      "The algorithm enters an infinite loop",
      "All entries become 0",
      "It converts the graph into an MST",
    ],
    answer: 0,
    explanation:
      "If reach[i][i] is initialized to 0 (instead of 1), reach[i][i] becomes 1 only if there exists a directed path from i to i of length ≥ 1, effectively testing for cycles containing i.",
  },
  {
    q: "Why is Floyd-Warshall classified as a Dynamic Programming algorithm?",
    options: [
      "It uses memoization with a hash table",
      "It breaks all-pairs shortest paths into overlapping subproblems indexed by allowed intermediate vertex subsets {0...k}",
      "It always makes greedy local choices without backtracking",
      "It operates exclusively on directed acyclic graphs",
    ],
    answer: 1,
    explanation:
      "Floyd-Warshall defines subproblem D^(k)[i][j] as the shortest path from i to j using only intermediate nodes from {0...k}. Solutions build upon previously computed optimal subproblems.",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = QUIZ_QUESTIONS[current];

  const handlePick = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.answer) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 < QUIZ_QUESTIONS.length) {
      setCurrent((c) => c + 1);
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
    return (
      <div className="py-6 text-center">
        <span className="text-xs font-mono font-bold tracking-wider text-blue-700 uppercase block mb-2">
          Assessment Complete
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 font-mono">
          Your Score: {score} / {QUIZ_QUESTIONS.length} ({pct}%)
        </h3>
        <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
          {pct >= 80
            ? "Outstanding! You have mastered Floyd-Warshall All-Pairs Shortest Paths, Warshall's Transitive Closure, boolean logic, and dynamic programming invariants."
            : pct >= 50
            ? "Solid effort! Review intermediate vertex relaxation, negative cycle checks, and boolean reachability to solidify your understanding."
            : "Keep practicing! Review the interactive visualizers, step engine walkthroughs, and code implementations above."}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-black font-mono"
        >
          <span>↺ Retake Assessment Quiz</span>
        </button>
      </div>
    );
  }

  return (
    <div className="py-2">
      {/* Quiz Header */}
      <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-slate-200 flex-wrap font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-blue-700">Question {current + 1}</span>
          <span className="text-slate-400">of {QUIZ_QUESTIONS.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge color="blue">Score: {score}</Badge>
        </div>
      </div>

      <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-4 leading-snug">
        {q.q}
      </h4>

      {/* Options */}
      <div className="grid sm:grid-cols-2 gap-2.5 mb-5">
        {q.options.map((opt, i) => {
          let style = "border-slate-200 bg-white hover:border-slate-300 text-slate-800";
          let badgeStyle = "border-slate-300 bg-slate-100 text-slate-700";

          if (selected !== null) {
            if (i === q.answer) {
              style = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
              badgeStyle = "border-emerald-400 bg-emerald-100 text-emerald-900";
            } else if (i === selected) {
              style = "border-red-400 bg-red-50 text-red-950 font-semibold";
              badgeStyle = "border-red-300 bg-red-100 text-red-900";
            } else {
              style = "border-slate-200 bg-slate-50 text-slate-400 opacity-60";
              badgeStyle = "border-slate-200 bg-transparent text-slate-400";
            }
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => handlePick(i)}
              disabled={selected !== null}
              className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all text-xs sm:text-sm font-medium ${style} ${
                selected === null ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded border text-xs font-bold font-mono ${badgeStyle}`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Explanation Callout */}
      {selected !== null && (
        <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 mb-4 text-xs sm:text-sm leading-relaxed text-slate-800">
          <span className="font-bold text-blue-950 block mb-0.5 font-mono uppercase tracking-wider text-[11px]">
            {selected === q.answer ? "✓ Correct Analysis" : "✕ Explanation"}
          </span>
          <p>{q.explanation}</p>
        </div>
      )}

      {selected !== null && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="cursor-pointer inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 text-xs font-semibold text-white transition-all hover:bg-black font-mono"
          >
            <span>
              {current + 1 === QUIZ_QUESTIONS.length ? "Finish Quiz →" : "Next Question →"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   7. INTERVIEW QUESTIONS & LEETCODE DATA
───────────────────────────────────────── */
const INTERVIEW_QUESTIONS = [
  {
    num: 1,
    title: "What is Floyd-Warshall and what fundamental problem does it solve?",
    answer:
      "Floyd-Warshall is a dynamic programming algorithm that finds the shortest paths between all pairs of vertices in a weighted graph (directed or undirected) in O(V³) time and O(V²) space.",
  },
  {
    num: 2,
    title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance",
    slug: "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance",
    isLeetCode: true,
  },
  {
    num: 3,
    title: "What is Warshall's Algorithm and what is Transitive Closure?",
    answer:
      "Warshall's algorithm computes the Transitive Closure of a directed graph: a boolean matrix where reach[i][j] = 1 if there exists any path from i to j (length ≥ 0), and 0 otherwise. It uses boolean OR and AND operations in O(V³) time.",
  },
  {
    num: 4,
    title: "Course Schedule IV (Transitive Reachability in DAG)",
    slug: "course-schedule-iv",
    isLeetCode: true,
  },
  {
    num: 5,
    title: "Why MUST the intermediate vertex loop k be the outermost loop in Floyd-Warshall?",
    answer:
      "The dynamic programming subproblem dist^(k)[i][j] represents the shortest path using only vertices from the set {0, 1, ..., k} as intermediate nodes. Computing state k requires that state k - 1 is completely finalized for all (i, j) pairs. If k were inside, intermediate combinations would be skipped.",
  },
  {
    num: 6,
    title: "Network Delay Time",
    slug: "network-delay-time",
    isLeetCode: true,
  },
  {
    num: 7,
    title: "How does Floyd-Warshall detect negative-weight cycles?",
    answer:
      "After the algorithm finishes, check the main diagonal. If dist[i][i] < 0 for any vertex i, a negative-weight cycle exists because a path from i back to i has negative total cost.",
  },
  {
    num: 8,
    title: "Evaluate Division (All-Pairs Path Formulation)",
    slug: "evaluate-division",
    isLeetCode: true,
  },
  {
    num: 9,
    title: "Why is in-place matrix updating safe in Floyd-Warshall?",
    answer:
      "Because dist[k][k] = 0, the entries in row k (dist[k][j]) and column k (dist[i][k]) do not change during iteration k: dist[i][k] + dist[k][k] = dist[i][k]. Therefore, updating cells in-place never corrupts values needed by other cells in the same pass.",
  },
  {
    num: 10,
    title: "Minimum Cost to Convert String I",
    slug: "minimum-cost-to-convert-string-i",
    isLeetCode: true,
  },
  {
    num: 11,
    title: "How do you reconstruct the actual shortest path using the next[][] matrix?",
    answer:
      "Initialize next[i][j] = j if edge (i, j) exists. When relaxing via k, update next[i][j] = next[i][k]. To reconstruct the path from u to v, follow next[u][v] repeatedly until reaching v.",
  },
  {
    num: 12,
    title: "Cheapest Flights Within K Stops",
    slug: "cheapest-flights-within-k-stops",
    isLeetCode: true,
  },
];

const LEETCODE_DATA = [
  {
    num: 1334,
    title: "Find the City With Smallest Number of Neighbors at a Threshold",
    diff: "Medium",
    tag: "Floyd-Warshall APSP",
    slug: "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance",
  },
  {
    num: 1462,
    title: "Course Schedule IV",
    diff: "Medium",
    tag: "Warshall Transitive Closure",
    slug: "course-schedule-iv",
  },
  {
    num: 743,
    title: "Network Delay Time",
    diff: "Medium",
    tag: "Shortest Paths / APSP",
    slug: "network-delay-time",
  },
  {
    num: 399,
    title: "Evaluate Division",
    diff: "Medium",
    tag: "Graph Path Multiplication",
    slug: "evaluate-division",
  },
  {
    num: 2976,
    title: "Minimum Cost to Convert String I",
    diff: "Medium",
    tag: "Floyd-Warshall 26x26",
    slug: "minimum-cost-to-convert-string-i",
  },
  {
    num: 787,
    title: "Cheapest Flights Within K Stops",
    diff: "Medium",
    tag: "Constrained Shortest Path",
    slug: "cheapest-flights-within-k-stops",
  },
];

const REVISION_DATA = [
  "Floyd-Warshall: All-Pairs Shortest Path (APSP) algorithm using dynamic programming.",
  "Time Complexity: O(V³) with 3 nested loops; Space Complexity: O(V²) for distance matrix.",
  "Recurrence: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).",
  "Outermost Loop k: Essential to ensure subproblem D^(k) builds correctly on D^(k-1).",
  "Initialization: dist[i][i] = 0; dist[i][j] = weight(i, j) if edge exists; else safe INF.",
  "Negative Edges: Fully supported; Dijkstra cannot handle negative edge weights.",
  "Negative Cycles: Detected if any diagonal cell dist[i][i] < 0 after completion.",
  "In-Place Safety: Row k and column k remain invariant during pass k since dist[k][k] = 0.",
  "Path Reconstruction: Maintain next[i][j] = next[i][k] upon relaxation; chain next-hops.",
  "Warshall's Algorithm: Computes Transitive Closure (reachability matrix) in O(V³).",
  "Warshall Recurrence: reach[i][j] = reach[i][j] || (reach[i][k] && reach[k][j]).",
  "Transitive Closure: Answers 'Can vertex i reach vertex j?' via any path.",
  "Floyd vs Warshall: Floyd finds shortest distance (min/+); Warshall finds reachability (OR/AND).",
  "Floyd vs Dijkstra: Floyd is O(V³) for dense all-pairs; V × Dijkstra is O(V(V+E) log V) for sparse graphs.",
  "Floyd vs Bellman-Ford: Floyd is All-Pairs O(V³); Bellman-Ford is Single-Source O(V · E).",
];

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Connection", "#connection"],
  ["Fundamentals", "#fundamentals"],
  ["Recurrence", "#recurrence"],
  ["Floyd Visualizer", "#floyd-visualizer"],
  ["Walkthrough", "#walkthrough"],
  ["Negative Cycles", "#negative-cycles"],
  ["C++ Floyd", "#cpp-code"],
  ["Warshall Algorithm", "#warshall"],
  ["Warshall Visualizer", "#warshall-visualizer"],
  ["Comparison", "#comparison"],
  ["Applications", "#applications"],
  ["Common Mistakes", "#mistakes"],
  ["Quiz", "#quiz"],
  ["Interview Questions", "#interview"],
  ["LeetCode Problems", "#leetcode"],
  ["Quick Revision", "#revision"],
];

/* ─────────────────────────────────────────
   8. MAIN FLOYD-WARSHALL COMPONENT
───────────────────────────────────────── */
export default function FloydWarshall() {
  const navigate = useNavigate();
  const [openQId, setOpenQId] = useState(null);

  const toggleQuestion = (id) => {
    setOpenQId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header id="overview" className="w-full pb-8 sm:pb-10 border-b border-slate-200 scroll-mt-20">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <SectionMarker>GRAPH ALGORITHMS · ALL-PAIRS SHORTEST PATHS &amp; REACHABILITY</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 17
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-4">
            Floyd-Warshall &amp; Warshall's Algorithm
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed mb-6">
            The <span className="text-blue-700 font-bold">Floyd-Warshall</span> algorithm is the definitive
            dynamic-programming method for finding the shortest paths between{" "}
            <span className="text-slate-900 font-bold">every pair of vertices</span> in a weighted graph.
            Alongside it, <span className="text-purple-700 font-bold">Warshall's Algorithm</span> solves the
            fundamental <span className="text-slate-900 font-bold">Transitive Closure</span> problem,
            determining whether any directed path exists between all vertex pairs using boolean matrix logic.
          </p>

          <div className="border-l-2 border-blue-600 pl-4 py-1.5 mb-6">
            <span className="text-blue-700 uppercase tracking-wider text-[11px] font-mono block font-bold mb-0.5">
              Core Algorithmic Identities
            </span>
            <p className="font-mono text-xs sm:text-sm text-slate-900 font-semibold">
              Floyd-Warshall: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) | O(V³) Time, O(V²) Space
              <br />
              Warshall: reach[i][j] = reach[i][j] || (reach[i][k] &amp;&amp; reach[k][j]) | Transitive Closure
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
            {[
              ["Problem 1", "All-Pairs Shortest Path (Floyd)", "blue"],
              ["Problem 2", "Transitive Closure (Warshall)", "purple"],
              ["Time Complexity", "O(V³) Triple Nested Loop", "yellow"],
              ["Space Complexity", "O(V²) Matrix State", "green"],
              ["Negative Weights", "Supported (Detects Negative Cycles)", "cyan"],
            ].map(([op, tc, c]) => (
              <div
                key={op}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 shadow-2xs"
              >
                <span className="text-[11px] font-mono text-slate-600 font-semibold">{op}:</span>
                <Badge color={c}>{tc}</Badge>
              </div>
            ))}
          </div>

          {/* Quick Jump Navigation */}
          <nav className="w-full pt-4 border-t border-slate-200">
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

        {/* ── 01. CONNECTION & DISTINCTION ── */}
        <Section id="connection">
          <SectionTitle marker="FOUNDATIONAL ARCHITECTURE">
            01. The Connection &amp; Distinction: Floyd-Warshall vs. Warshall
          </SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Floyd-Warshall and Warshall are deeply related dynamic programming algorithms published in 1962.
              While they share the exact same structural paradigm—iterating through all possible intermediate
              vertices <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">k</code> to
              improve connections between <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">i</code> and{" "}
              <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">j</code>—they solve
              distinct mathematical problems:
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 sm:p-5 rounded-xl border border-blue-200 bg-blue-50/40">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-800 block mb-1">
                  1. Floyd-Warshall Algorithm
                </span>
                <h4 className="text-base font-bold text-slate-900 mb-2 font-mono">
                  All-Pairs Shortest Paths (APSP)
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  <li>• Computes exact shortest-path numeric distances between every pair of vertices.</li>
                  <li>• Operates on weighted directed or undirected graphs.</li>
                  <li>• Handles negative edge weights correctly.</li>
                  <li>• Detects negative-weight cycles via diagonal check <code className="font-mono font-semibold">dist[i][i] &lt; 0</code>.</li>
                  <li>• Uses numeric operations: <code className="font-mono font-bold text-blue-700">min()</code> and <code className="font-mono font-bold text-blue-700">addition (+)</code>.</li>
                </ul>
              </div>

              <div className="p-4 sm:p-5 rounded-xl border border-purple-200 bg-purple-50/40">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-800 block mb-1">
                  2. Warshall's Algorithm
                </span>
                <h4 className="text-base font-bold text-slate-900 mb-2 font-mono">
                  Transitive Closure (Reachability)
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                  <li>• Computes boolean reachability: answers "Can vertex i reach vertex j?".</li>
                  <li>• Operates on directed or unweighted graphs.</li>
                  <li>• Produces a binary matrix of <code className="font-mono font-semibold">1</code>s (reachable) and <code className="font-mono font-semibold">0</code>s (unreachable).</li>
                  <li>• Fundamental for compiler data flow, garbage collection, and dependency resolution.</li>
                  <li>• Uses boolean logic: <code className="font-mono font-bold text-purple-700">OR (||)</code> and <code className="font-mono font-bold text-purple-700">AND (&amp;&amp;)</code>.</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 02. FLOYD-WARSHALL FUNDAMENTALS ── */}
        <Section id="fundamentals">
          <SectionTitle marker="ALL-PAIRS SHORTEST PATHS">
            02. Floyd-Warshall Fundamentals
          </SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              In graph theory, shortest-path algorithms are categorized by their query scope:
            </p>

            <div className="grid sm:grid-cols-3 gap-3.5 my-3">
              <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-1 font-bold">
                  Single-Source (SSSP)
                </span>
                <p className="font-mono text-sm font-bold text-blue-700 mb-1">Dijkstra / Bellman-Ford</p>
                <p className="text-xs text-slate-600">
                  Computes shortest paths from one fixed root source to all V nodes.
                </p>
              </div>

              <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-1 font-bold">
                  All-Pairs (APSP)
                </span>
                <p className="font-mono text-sm font-bold text-emerald-700 mb-1">Floyd-Warshall</p>
                <p className="text-xs text-slate-600">
                  Computes a full V × V matrix containing shortest paths between all pairs simultaneously.
                </p>
              </div>

              <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-1 font-bold">
                  Sparse All-Pairs
                </span>
                <p className="font-mono text-sm font-bold text-purple-700 mb-1">Johnson's Algorithm</p>
                <p className="text-xs text-slate-600">
                  Reweights edges using Bellman-Ford, then runs Dijkstra V times in O(V² log V + VE).
                </p>
              </div>
            </div>

            <h4 className="text-base sm:text-lg font-bold text-slate-900 pt-2 font-mono">
              Initial Graph Representation (Distance Matrix D⁰)
            </h4>
            <p>
              Floyd-Warshall represents the input graph as a 2D matrix <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">dist[V][V]</code>.
              Before any intermediate nodes are explored, only direct edges are known:
            </p>

            <div className="space-y-1.5 text-xs sm:text-sm font-mono bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p>• <strong className="text-slate-900">dist[i][i] = 0</strong> : Distance from any vertex to itself with 0 edges is 0.</p>
              <p>• <strong className="text-slate-900">dist[i][j] = weight(i, j)</strong> : Assigned if a direct directed edge exists from i to j.</p>
              <p>• <strong className="text-slate-900">dist[i][j] = ∞ (INF)</strong> : Assigned if no direct edge connects i to j.</p>
            </div>
          </div>
        </Section>

        {/* ── 03. FLOYD-WARSHALL RECURRENCE & DP IDEA ── */}
        <Section id="recurrence">
          <SectionTitle marker="DYNAMIC PROGRAMMING FORMULATION">
            03. The Core Floyd-Warshall Recurrence
          </SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              The central question asked at every step of Floyd-Warshall is:
            </p>
            <blockquote className="border-l-2 border-blue-600 pl-4 py-1 text-slate-900 font-medium italic">
              "Can the known distance from vertex i to vertex j be shortened if we allow vertex k as an intermediate stepping stone?"
            </blockquote>

            <FormulaVariables
              vars={[
                ["i", "Source vertex index"],
                ["j", "Destination vertex index"],
                ["k", "Currently allowed intermediate pivot vertex"],
                ["dist[i][j]", "Shortest known distance from i to j"],
                ["dist[i][k]", "Shortest known distance from i to intermediate k"],
                ["dist[k][j]", "Shortest known distance from intermediate k to j"],
              ]}
            />

            <div className="p-4 rounded-xl border border-slate-200 bg-white font-mono text-sm sm:text-base font-bold text-slate-900">
              dist[i][j] = min( dist[i][j], dist[i][k] + dist[k][j] )
            </div>

            <p>
              In plain language: the new shortest path from <code className="font-mono font-bold text-blue-700">i</code> to{" "}
              <code className="font-mono font-bold text-blue-700">j</code> is either the existing path that does not use{" "}
              <code className="font-mono font-bold text-blue-700">k</code>, OR the two-segment path formed by traversing from{" "}
              <code className="font-mono font-bold text-blue-700">i → k</code> and then from{" "}
              <code className="font-mono font-bold text-blue-700">k → j</code>, whichever is smaller.
            </p>

            <h4 className="text-base sm:text-lg font-bold text-slate-900 pt-2 font-mono">
              The Progression of Intermediate Sets
            </h4>
            <div className="grid sm:grid-cols-4 gap-2.5 text-xs font-mono">
              <div className="p-3 rounded-lg border border-slate-200 bg-white">
                <span className="text-slate-400 font-bold block mb-1">STAGE k = -1</span>
                <span>Only direct edges allowed (no intermediates).</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-white">
                <span className="text-blue-700 font-bold block mb-1">STAGE k = 0</span>
                <span>Paths may use node {`{A}`} as intermediate.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-white">
                <span className="text-blue-700 font-bold block mb-1">STAGE k = 1</span>
                <span>Paths may use nodes {`{A, B}`} as intermediates.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-white">
                <span className="text-emerald-700 font-bold block mb-1">STAGE k = V - 1</span>
                <span>Paths may use ANY vertex. Global optimum achieved.</span>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 04. INTERACTIVE FLOYD-WARSHALL VISUALIZER ── */}
        <Section id="floyd-visualizer">
          <SectionTitle marker="LIVE INTERACTIVE ENGINE">
            04. Interactive Floyd-Warshall Visualizer
          </SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 font-medium">
            Step through the real Floyd-Warshall algorithm. Watch the distance matrix update in real time
            as each intermediate pivot <code className="font-mono font-bold text-blue-700">k</code> is tested across all{" "}
            <code className="font-mono font-bold text-blue-700">(i, j)</code> pairs. The topology graph and matrix are synchronized:
          </p>
          <FloydWarshallVisualizer />
        </Section>

        {/* ── 05. STEP-BY-STEP WALKTHROUGH ── */}
        <Section id="walkthrough">
          <SectionTitle marker="MATHEMATICAL TRACE">
            05. Step-by-Step Matrix Evolution Walkthrough
          </SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Consider our 4-node network with vertices <code className="font-mono font-bold">A, B, C, D</code>.
              Here is how each round of intermediate vertex <code className="font-mono font-bold text-blue-700">k</code> transforms the matrix:
            </p>

            <div className="space-y-3 font-mono text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <strong className="text-blue-700 block mb-1">ROUND 0 · k = A</strong>
                <p className="text-slate-600 mb-2 font-sans">
                  Node A is allowed as intermediate bridge. Paths like D → A (2) + A → B (3) = 5 improve dist[D][B] from ∞ to 5!
                </p>
                <p className="text-slate-800">
                  D → B updated: <span className="line-through text-slate-400">∞</span> → <strong className="text-emerald-700">5</strong> via A
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <strong className="text-blue-700 block mb-1">ROUND 1 · k = B</strong>
                <p className="text-slate-600 mb-2 font-sans">
                  Node B is allowed as intermediate bridge. Path A → B (3) + B → C (2) = 5 improves dist[A][C] from ∞ to 5!
                </p>
                <p className="text-slate-800">
                  A → C updated: <span className="line-through text-slate-400">∞</span> → <strong className="text-emerald-700">5</strong> via B
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <strong className="text-blue-700 block mb-1">ROUND 2 · k = C</strong>
                <p className="text-slate-600 mb-2 font-sans">
                  Node C is allowed as intermediate bridge. A → C (5) + C → D (1) = 6 improves dist[A][D] from direct edge 7 to 6!
                </p>
                <p className="text-slate-800">
                  A → D updated: <span className="line-through text-slate-400">7</span> → <strong className="text-emerald-700">6</strong> via C | B → D updated: <span className="line-through text-slate-400">∞</span> → <strong className="text-emerald-700">3</strong> via C
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <strong className="text-emerald-800 block mb-1">ROUND 3 · k = D (FINAL CLOSURE)</strong>
                <p className="text-slate-600 mb-2 font-sans">
                  Node D is allowed as intermediate bridge. B → D (3) + D → A (2) = 5 improves dist[B][A] from direct edge 8 to 5!
                </p>
                <p className="text-slate-800">
                  B → A updated: <span className="line-through text-slate-400">8</span> → <strong className="text-emerald-700">5</strong> via D | C → A updated: <span className="line-through text-slate-400">5</span> → <strong className="text-emerald-700">3</strong> via D
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 06. NEGATIVE WEIGHTS & NEGATIVE CYCLE DETECTION ── */}
        <Section id="negative-cycles">
          <SectionTitle marker="ROBUSTNESS & CYCLE DETECTION">
            06. Handling Negative Weights &amp; Negative Cycle Detection
          </SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              A major advantage of Floyd-Warshall over Dijkstra is its ability to handle negative edge weights.
              However, if a graph contains a <span className="text-rose-700 font-bold">negative-weight cycle</span>, shortest
              path distances become mathematically undefined (-∞) because traversing the cycle infinitely reduces the total path cost.
            </p>

            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-800 block mb-1">
                Negative Cycle Invariant
              </span>
              <p className="text-xs sm:text-sm text-slate-900 font-medium leading-relaxed">
                After Floyd-Warshall runs to completion, a negative cycle exists if and only if:
              </p>
              <div className="my-2 p-2.5 rounded bg-white border border-rose-300 font-mono font-bold text-rose-800 text-sm">
                dist[i][i] &lt; 0 for any vertex i
              </div>
              <p className="text-xs text-slate-700">
                <strong>Why?</strong> The distance from i to i is initialized to 0. It can only become negative if
                a path from i leads into a cycle whose total weight sum is negative and returns back to i.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 07. C++ IMPLEMENTATION ── */}
        <Section id="cpp-code">
          <SectionTitle marker="SOURCE IMPLEMENTATION">
            07. C++ Implementation — Floyd-Warshall with Path Reconstruction
          </SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-3">
            Production-grade class-based implementation in C++ featuring safe overflow guards,
            O(V³) dynamic programming triple loop, negative cycle verification, and O(L) next-hop path reconstruction:
          </p>
          <EditorialCode
            title="FloydWarshall.cpp"
            language="C++"
            code={CODE_FLOYD_WARSHALL_CPP}
          />
        </Section>

        {/* ── 08. WARSHALL'S ALGORITHM ── */}
        <Section id="warshall">
          <SectionTitle marker="REACHABILITY &amp; TRANSITIVE CLOSURE">
            08. Warshall's Algorithm — Transitive Closure
          </SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              In many computer science problems, we do not care about edge weights or numerical shortest distances.
              Instead, we only need to answer a boolean reachability question:
            </p>
            <blockquote className="border-l-2 border-purple-600 pl-4 py-1 text-slate-900 font-medium italic">
              "Is vertex j reachable from vertex i through any sequence of directed edges?"
            </blockquote>
            <p>
              The matrix answering this for all pairs is called the <strong className="text-slate-900">Transitive Closure</strong>.
              Stephen Warshall formulated this algorithm in 1962 using boolean matrix algebra.
            </p>

            <FormulaVariables
              vars={[
                ["i", "Source vertex index"],
                ["j", "Destination vertex index"],
                ["k", "Intermediate stepping stone vertex"],
                ["reach[i][j]", "1 if j is reachable from i; 0 if not reachable"],
              ]}
            />

            <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40 font-mono text-sm sm:text-base font-bold text-purple-950">
              reach[i][j] = reach[i][j] || ( reach[i][k] &amp;&amp; reach[k][j] )
            </div>

            <p>
              In plain language: <code className="font-mono font-bold text-purple-800">i</code> can reach{" "}
              <code className="font-mono font-bold text-purple-800">j</code> if it can ALREADY reach{" "}
              <code className="font-mono font-bold text-purple-800">j</code>, OR if{" "}
              <code className="font-mono font-bold text-purple-800">i</code> can reach{" "}
              <code className="font-mono font-bold text-purple-800">k</code> AND{" "}
              <code className="font-mono font-bold text-purple-800">k</code> can reach{" "}
              <code className="font-mono font-bold text-purple-800">j</code>.
            </p>
          </div>
        </Section>

        {/* ── 09. WARSHALL VISUALIZER ── */}
        <Section id="warshall-visualizer">
          <SectionTitle marker="BOOLEAN MATRIX SIMULATOR">
            09. Interactive Warshall Visualizer
          </SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 font-medium">
            Explore how Transitive Closure spreads across a directed chain. Watch how indirect reachability
            (e.g., A can reach C through B, and A can reach D through C) is discovered and marked with boolean 1s:
          </p>
          <WarshallVisualizer />

          <div className="mt-6">
            <EditorialCode
              title="WarshallTransitiveClosure.cpp"
              language="C++"
              code={CODE_WARSHALL_CPP}
            />
          </div>
        </Section>

        {/* ── 10. COMPREHENSIVE ALGORITHM COMPARISON ── */}
        <Section id="comparison">
          <SectionTitle marker="ALGORITHMIC TAXONOMY">
            10. Floyd-Warshall vs. Warshall vs. Dijkstra vs. Bellman-Ford
          </SectionTitle>
          <div className="overflow-x-auto my-4 border border-slate-200 rounded-xl bg-white">
            <table className="w-full text-xs sm:text-sm border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-mono text-slate-800">
                  <th className="p-3">Algorithm</th>
                  <th className="p-3">Scope</th>
                  <th className="p-3">Negative Weights?</th>
                  <th className="p-3">Cycle Detection?</th>
                  <th className="p-3">Time Complexity</th>
                  <th className="p-3">Space</th>
                  <th className="p-3">Best Used When</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-xs">
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-blue-700">Floyd-Warshall</td>
                  <td className="p-3 text-slate-800">All-Pairs (APSP)</td>
                  <td className="p-3 text-emerald-700 font-bold">✓ Supported</td>
                  <td className="p-3 text-emerald-700 font-bold">✓ Detects (dist[i][i] &lt; 0)</td>
                  <td className="p-3 text-amber-700 font-bold">O(V³)</td>
                  <td className="p-3 text-slate-700">O(V²)</td>
                  <td className="p-3 text-slate-600 font-sans">Dense graphs, all-pairs distance lookups, small V (≤ 400).</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-purple-700">Warshall</td>
                  <td className="p-3 text-slate-800">All-Pairs (Reach)</td>
                  <td className="p-3 text-slate-500">Unweighted/Boolean</td>
                  <td className="p-3 text-slate-500">N/A (Reachability)</td>
                  <td className="p-3 text-amber-700 font-bold">O(V³)</td>
                  <td className="p-3 text-slate-700">O(V²)</td>
                  <td className="p-3 text-slate-600 font-sans">Transitive closure, package dependency graphs, compiler dataflow.</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-900">Dijkstra</td>
                  <td className="p-3 text-slate-800">Single-Source (SSSP)</td>
                  <td className="p-3 text-rose-700 font-bold">✕ Fails</td>
                  <td className="p-3 text-rose-700 font-bold">✕ Cannot Detect</td>
                  <td className="p-3 text-emerald-700 font-bold">O((V + E) log V)</td>
                  <td className="p-3 text-slate-700">O(V + E)</td>
                  <td className="p-3 text-slate-600 font-sans">Sparse graphs with non-negative weights; GPS navigation.</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="p-3 font-bold text-slate-900">Bellman-Ford</td>
                  <td className="p-3 text-slate-800">Single-Source (SSSP)</td>
                  <td className="p-3 text-emerald-700 font-bold">✓ Supported</td>
                  <td className="p-3 text-emerald-700 font-bold">✓ Detects (Pass V)</td>
                  <td className="p-3 text-amber-700 font-bold">O(V · E)</td>
                  <td className="p-3 text-slate-700">O(V)</td>
                  <td className="p-3 text-slate-600 font-sans">Single-source paths with negative weights or cycle validation.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 11. REAL-WORLD APPLICATIONS ── */}
        <Section id="applications">
          <SectionTitle marker="INDUSTRY SYSTEMS">
            11. Real-World Applications
          </SectionTitle>
          <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
              <span className="font-mono font-bold text-blue-700 uppercase block mb-1">
                Network Routing &amp; Transit Tables (Floyd)
              </span>
              <p>
                Telecommunication systems and airline networks precalculate the shortest communication latency or airfares
                between all city pairs into an in-memory O(1) lookup table.
              </p>
            </div>
            <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
              <span className="font-mono font-bold text-blue-700 uppercase block mb-1">
                Financial Currency Arbitrage (Floyd)
              </span>
              <p>
                Taking negative logarithms of currency exchange rates maps conversion multiplication into addition.
                A negative cycle detected by Floyd-Warshall directly reveals an arbitrage profit loop!
              </p>
            </div>
            <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
              <span className="font-mono font-bold text-purple-700 uppercase block mb-1">
                Package Dependency Resolution (Warshall)
              </span>
              <p>
                Package managers like npm, Cargo, and pip use Transitive Closure to verify if package A indirectly
                depends on package B, preventing circular dependencies and pruning redundant downloads.
              </p>
            </div>
            <div className="border border-slate-200 bg-white p-4 rounded-xl shadow-2xs">
              <span className="font-mono font-bold text-purple-700 uppercase block mb-1">
                Access Control &amp; Garbage Collection (Warshall)
              </span>
              <p>
                Object runtimes (JVM, V8) trace reachability from root references to heap objects.
                Unreachable objects (reach[root][obj] = 0) are safely reclaimed by the garbage collector.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 12. COMMON MISTAKES & EXAM PITFALLS ── */}
        <Section id="mistakes">
          <SectionTitle marker="EXAM &amp; INTERVIEW WARNINGS">
            12. Common Implementation Mistakes &amp; Pitfalls
          </SectionTitle>
          <div className="space-y-3 text-slate-700 text-xs sm:text-sm">
            <div>
              <span className="font-mono font-bold text-slate-900">01. Permuting Loop Order:</span> Placing{" "}
              <code>i</code> or <code>j</code> outside <code>k</code> breaks the dynamic programming state progression.
              <code>k</code> MUST be the outermost loop.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">02. Unsafe Integer Overflow on INT_MAX:</span>{" "}
              Computing <code>dist[i][k] + dist[k][j]</code> without checking if either is <code>INF</code> overflows
              signed integers into negative numbers, corrupting the matrix.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">03. Forgetting Diagonal Initialization:</span>{" "}
              Omitting <code>dist[i][i] = 0</code> causes paths through self-loops to compute incorrect positive values.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">04. Confusing Warshall with Floyd-Warshall:</span>{" "}
              Warshall uses boolean algebra (<code className="font-mono">||</code> and <code className="font-mono">&amp;&amp;</code>);
              Floyd-Warshall uses numerical operations (<code className="font-mono">min</code> and <code className="font-mono">+</code>).
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">05. Failing to Check for Negative Cycles:</span>{" "}
              Assuming all values in <code>dist[][]</code> are valid without checking if any <code>dist[i][i] &lt; 0</code>.
            </div>
          </div>
        </Section>

        {/* ── 13. COMPREHENSIVE 25-QUESTION QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">13. Comprehensive 25-Question Quiz</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Test your comprehension across 25 curated questions covering all-pairs shortest paths,
            intermediate vertex relaxation, negative cycle detection, Warshall's transitive closure,
            and algorithmic complexity tradeoffs.
          </p>
          <Quiz />
        </Section>

        {/* ── 14. TOP INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="FAANG &amp; TOP TECH PREPARATION">14. Top Interview Questions</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {INTERVIEW_QUESTIONS.map(({ num, title, answer, isLeetCode, slug }) => {
              const qId = `q-${num}`;
              const isOpen = openQId === qId;

              return isLeetCode ? (
                <a
                  key={qId}
                  href={`https://leetcode.com/problems/${slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-150 shadow-2xs block select-none"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-blue-700 font-mono text-xs font-bold shrink-0">
                        {String(num).padStart(2, "0")}.
                      </span>
                      <span className="text-slate-900 text-xs sm:text-sm font-semibold group-hover:text-blue-700 transition-colors">
                        {title}
                      </span>
                    </div>
                    <span className="text-slate-400 text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-700 font-bold shrink-0">
                      ↗
                    </span>
                  </div>
                </a>
              ) : (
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
                  </div>
                  {isOpen && answer && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-100 text-xs text-slate-600 leading-relaxed font-sans">
                      <p>{answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Section>

        {/* ── 15. RECOMMENDED LEETCODE PROBLEMS ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">15. Recommended LeetCode Problems</SectionTitle>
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

        {/* ── 16. QUICK REVISION NOTES ── */}
        <section id="revision" className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs">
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

        {/* ── 17. BOTTOM FOOTER NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/dijkstra"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: DIJKSTRA'S ALGORITHM</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/bellman-ford"
              onClick={() => navigate("/bellman-ford")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: BELLMAN-FORD ALGORITHM →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}