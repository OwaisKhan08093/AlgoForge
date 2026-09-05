import { useState, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ── LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE ── */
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

/* ── BELLMAN-FORD VISUALIZER ENGINE & PRESETS ── */
const GRAPH_PRESETS = {
  standard: {
    name: "Standard SSSP (Negative Edge, No Cycles)",
    description: "5 vertices with a negative edge B → C (-3). Shows convergence in 2 rounds with early termination.",
    vertices: ["A", "B", "C", "D", "E"],
    positions: {
      A: { x: 70, y: 150 },
      B: { x: 230, y: 70 },
      C: { x: 230, y: 230 },
      D: { x: 390, y: 70 },
      E: { x: 470, y: 180 },
    },
    edges: [
      { u: "A", v: "B", w: 4 },
      { u: "A", v: "C", w: 5 },
      { u: "B", v: "C", w: -3 },
      { u: "B", v: "D", w: 2 },
      { u: "C", v: "E", w: 6 },
      { u: "D", v: "E", w: 1 },
    ],
    defaultSource: "A",
  },
  negativeCycle: {
    name: "Negative Weight Cycle Detection",
    description: "Vertices B → C → D form a cycle of total weight (2 + (-6) + 1 = -3). Detected during the V-th iteration.",
    vertices: ["A", "B", "C", "D", "E"],
    positions: {
      A: { x: 70, y: 150 },
      B: { x: 210, y: 80 },
      C: { x: 350, y: 80 },
      D: { x: 280, y: 220 },
      E: { x: 470, y: 150 },
    },
    edges: [
      { u: "A", v: "B", w: 3 },
      { u: "B", v: "C", w: 2 },
      { u: "C", v: "D", w: -6 },
      { u: "D", v: "B", w: 1 },
      { u: "C", v: "E", w: 4 },
    ],
    defaultSource: "A",
  },
  linearChain: {
    name: "Worst-Case Edge Order (V - 1 Iterations Required)",
    description: "Linear chain where edges are inspected in reverse order, requiring all V - 1 passes to propagate.",
    vertices: ["A", "B", "C", "D"],
    positions: {
      A: { x: 80, y: 150 },
      B: { x: 200, y: 150 },
      C: { x: 320, y: 150 },
      D: { x: 440, y: 150 },
    },
    edges: [
      { u: "C", v: "D", w: 2 },
      { u: "B", v: "C", w: 3 },
      { u: "A", v: "B", w: 1 },
    ],
    defaultSource: "A",
  },
};

const INF_VAL = 999999;

function generateBellmanFordSteps(presetKey, sourceVertex) {
  const config = GRAPH_PRESETS[presetKey];
  const { vertices, edges } = config;
  const V = vertices.length;

  const steps = [];
  const dist = {};
  const parent = {};

  vertices.forEach((v) => {
    dist[v] = INF_VAL;
    parent[v] = null;
  });
  dist[sourceVertex] = 0;

  // Step 0: Initialization
  steps.push({
    iteration: 0,
    roundLabel: "Initialization",
    edgeIdx: -1,
    activeEdge: null,
    dist: { ...dist },
    parent: { ...parent },
    candidate: null,
    decision: `Initialized distance to source vertex ${sourceVertex} = 0, and all other vertices = ∞.`,
    isRelaxed: false,
    hasNegativeCycle: false,
    negCycleEdge: null,
    earlyTerminated: false,
  });

  let negCycleDetected = false;
  let negCycleEdge = null;

  // Relax edges up to V - 1 rounds
  for (let iter = 1; iter <= V - 1; iter++) {
    let updatedInRound = false;

    for (let e = 0; e < edges.length; e++) {
      const { u, v, w } = edges[e];
      const distU = dist[u];
      const distV = dist[v];

      let candidate = null;
      let decision = "";
      let isRelaxed = false;

      if (distU === INF_VAL) {
        decision = `Edge ${u} → ${v} (w = ${w}) skipped: dist[${u}] is ∞ (unreachable from source so far).`;
      } else {
        candidate = distU + w;
        if (candidate < distV) {
          dist[v] = candidate;
          parent[v] = u;
          updatedInRound = true;
          isRelaxed = true;
          decision = `RELAXED ${u} → ${v} (w = ${w}): dist[${v}] updated from ${distV === INF_VAL ? "∞" : distV} to ${candidate}. Predecessor parent[${v}] = ${u}.`;
        } else {
          decision = `No change on ${u} → ${v} (w = ${w}): candidate ${distU} + (${w}) = ${candidate} is not shorter than current dist[${v}] = ${distV}.`;
        }
      }

      steps.push({
        iteration: iter,
        roundLabel: `Iteration ${iter} of ${V - 1}`,
        edgeIdx: e,
        activeEdge: { u, v, w },
        dist: { ...dist },
        parent: { ...parent },
        candidate,
        decision,
        isRelaxed,
        hasNegativeCycle: false,
        negCycleEdge: null,
        earlyTerminated: false,
      });
    }

    // Early termination optimization check
    if (!updatedInRound) {
      steps.push({
        iteration: iter,
        roundLabel: `Iteration ${iter} of ${V - 1} (Early Convergence)`,
        edgeIdx: -1,
        activeEdge: null,
        dist: { ...dist },
        parent: { ...parent },
        candidate: null,
        decision: `EARLY TERMINATION: No distances were updated during iteration ${iter}. All simple shortest paths have converged optimal!`,
        isRelaxed: false,
        hasNegativeCycle: false,
        negCycleEdge: null,
        earlyTerminated: true,
      });
      break;
    }
  }

  // Iteration V: Negative Cycle Verification Pass
  steps.push({
    iteration: V,
    roundLabel: "Iteration V (Negative Cycle Check)",
    edgeIdx: -1,
    activeEdge: null,
    dist: { ...dist },
    parent: { ...parent },
    candidate: null,
    decision: "Beginning final verification pass: checking if any edge can STILL be relaxed after V - 1 rounds.",
    isRelaxed: false,
    hasNegativeCycle: false,
    negCycleEdge: null,
    earlyTerminated: false,
  });

  for (let e = 0; e < edges.length; e++) {
    const { u, v, w } = edges[e];
    const distU = dist[u];
    const distV = dist[v];

    if (distU !== INF_VAL && distU + w < distV) {
      negCycleDetected = true;
      negCycleEdge = { u, v, w };
      steps.push({
        iteration: V,
        roundLabel: "Iteration V (Negative Cycle Check)",
        edgeIdx: e,
        activeEdge: { u, v, w },
        dist: { ...dist },
        parent: { ...parent },
        candidate: distU + w,
        decision: `NEGATIVE CYCLE DETECTED! Edge ${u} → ${v} (w = ${w}) can still be relaxed: ${distU} + (${w}) = ${distU + w} < dist[${v}] (${distV}). A reachable negative-weight cycle exists!`,
        isRelaxed: true,
        hasNegativeCycle: true,
        negCycleEdge: { u, v, w },
        earlyTerminated: false,
      });
      break;
    } else {
      steps.push({
        iteration: V,
        roundLabel: "Iteration V (Negative Cycle Check)",
        edgeIdx: e,
        activeEdge: { u, v, w },
        dist: { ...dist },
        parent: { ...parent },
        candidate: distU === INF_VAL ? null : distU + w,
        decision: `Checked edge ${u} → ${v}: stable. Distance cannot be improved.`,
        isRelaxed: false,
        hasNegativeCycle: false,
        negCycleEdge: null,
        earlyTerminated: false,
      });
    }
  }

  if (!negCycleDetected) {
    steps.push({
      iteration: V,
      roundLabel: "Algorithm Complete",
      edgeIdx: -1,
      activeEdge: null,
      dist: { ...dist },
      parent: { ...parent },
      candidate: null,
      decision: `Verification complete: NO negative cycles reachable from source ${sourceVertex}. All final shortest path distances are valid.`,
      isRelaxed: false,
      hasNegativeCycle: false,
      negCycleEdge: null,
      earlyTerminated: false,
    });
  }

  return steps;
}

function BellmanFordVisualizer() {
  const [presetKey, setPresetKey] = useState("standard");
  const [sourceNode, setSourceNode] = useState("A");
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1200);
  const [selectedDest, setSelectedDest] = useState("E");

  const config = GRAPH_PRESETS[presetKey];
  const { vertices, positions, edges } = config;

  const steps = useMemo(() => {
    return generateBellmanFordSteps(presetKey, sourceNode);
  }, [presetKey, sourceNode]);

  const currentStep = steps[stepIdx] || steps[0];

  useEffect(() => {
    let timer = null;
    if (isPlaying) {
      timer = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }
    return () => clearInterval(timer);
  }, [isPlaying, steps.length, speed]);

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  const handleStepForward = () => {
    setIsPlaying(false);
    setStepIdx((p) => Math.min(steps.length - 1, p + 1));
  };

  const handleStepBack = () => {
    setIsPlaying(false);
    setStepIdx((p) => Math.max(0, p - 1));
  };

  const reconstructedPath = useMemo(() => {
    if (!currentStep.parent) return null;
    if (currentStep.dist[selectedDest] === INF_VAL) return null;

    const path = [];
    let curr = selectedDest;
    const visited = new Set();

    while (curr !== null) {
      if (visited.has(curr)) break;
      visited.add(curr);
      path.unshift(curr);
      if (curr === sourceNode) break;
      curr = currentStep.parent[curr];
    }

    if (path[0] !== sourceNode) return null;
    return path;
  }, [currentStep, selectedDest, sourceNode]);

  return (
    <div className="w-full my-6 rounded-2xl border border-slate-300 bg-white p-4 sm:p-6 lg:p-8 shadow-xs">
      {/* Top Controls Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
              Interactive Bellman-Ford Engine
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-mono">
            {config.name}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            {config.description}
          </p>
        </div>

        {/* Preset & Source Selectors */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono font-semibold text-slate-600">Scenario:</span>
            <select
              value={presetKey}
              onChange={(e) => {
                setPresetKey(e.target.value);
                setSourceNode("A");
                setSelectedDest(e.target.value === "linearChain" ? "D" : "E");
                setStepIdx(0);
                setIsPlaying(false);
              }}
              className="text-xs font-mono font-medium bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="standard">Standard (with Negative Edge)</option>
              <option value="negativeCycle">Negative Cycle Detection</option>
              <option value="linearChain">Worst-Case Linear Chain</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono font-semibold text-slate-600">Source:</span>
            <select
              value={sourceNode}
              onChange={(e) => {
                setSourceNode(e.target.value);
                setStepIdx(0);
                setIsPlaying(false);
              }}
              className="text-xs font-mono font-medium bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-slate-900 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              {vertices.map((v) => (
                <option key={v} value={v}>
                  Vertex {v}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Visualizer Workspace: SVG Graph & Distance Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 items-start">
        {/* SVG Graph Canvas (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center bg-slate-50/70 rounded-xl border border-slate-200 p-4 relative overflow-hidden">
          <div className="w-full flex items-center justify-between text-xs font-mono text-slate-500 mb-2 pb-1 border-b border-slate-200/60">
            <span>DIRECTED WEIGHTED GRAPH</span>
            <span className="font-semibold text-slate-700">
              {currentStep.roundLabel}
            </span>
          </div>

          <svg
            viewBox="0 0 540 300"
            className="w-full h-auto max-h-[320px] select-none"
          >
            <defs>
              <marker
                id="arrow-default"
                viewBox="0 0 10 10"
                refX="22"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#64748b" />
              </marker>
              <marker
                id="arrow-active"
                viewBox="0 0 10 10"
                refX="22"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#2563eb" />
              </marker>
              <marker
                id="arrow-relaxed"
                viewBox="0 0 10 10"
                refX="22"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#059669" />
              </marker>
              <marker
                id="arrow-negcycle"
                viewBox="0 0 10 10"
                refX="22"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 9 5 L 0 9 z" fill="#dc2626" />
              </marker>
            </defs>

            {/* Edges */}
            {edges.map((edge, i) => {
              const uPos = positions[edge.u];
              const vPos = positions[edge.v];
              if (!uPos || !vPos) return null;

              const isActive =
                currentStep.activeEdge &&
                currentStep.activeEdge.u === edge.u &&
                currentStep.activeEdge.v === edge.v;

              const isNegCycleEdge =
                currentStep.hasNegativeCycle &&
                currentStep.negCycleEdge &&
                currentStep.negCycleEdge.u === edge.u &&
                currentStep.negCycleEdge.v === edge.v;

              const isRelaxed = isActive && currentStep.isRelaxed;

              const midX = (uPos.x + vPos.x) / 2;
              const midY = (uPos.y + vPos.y) / 2;

              let strokeColor = "#94a3b8";
              let marker = "url(#arrow-default)";
              let strokeWidth = 2;

              if (isNegCycleEdge) {
                strokeColor = "#dc2626";
                marker = "url(#arrow-negcycle)";
                strokeWidth = 4;
              } else if (isRelaxed) {
                strokeColor = "#059669";
                marker = "url(#arrow-relaxed)";
                strokeWidth = 3.5;
              } else if (isActive) {
                strokeColor = "#2563eb";
                marker = "url(#arrow-active)";
                strokeWidth = 3;
              }

              return (
                <g key={`edge-${edge.u}-${edge.v}-${i}`}>
                  <line
                    x1={uPos.x}
                    y1={uPos.y}
                    x2={vPos.x}
                    y2={vPos.y}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeDasharray={isNegCycleEdge ? "6 3" : undefined}
                    markerEnd={marker}
                    className="transition-all duration-300"
                  />
                  <rect
                    x={midX - 14}
                    y={midY - 11}
                    width={28}
                    height={18}
                    rx={5}
                    fill={
                      isNegCycleEdge
                        ? "#fee2e2"
                        : isRelaxed
                        ? "#d1fae5"
                        : isActive
                        ? "#dbeafe"
                        : "#ffffff"
                    }
                    stroke={
                      isNegCycleEdge
                        ? "#dc2626"
                        : isRelaxed
                        ? "#059669"
                        : isActive
                        ? "#2563eb"
                        : "#cbd5e1"
                    }
                    strokeWidth={1.5}
                  />
                  <text
                    x={midX}
                    y={midY + 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={`font-mono text-[11px] font-bold ${
                      edge.w < 0
                        ? "fill-rose-700"
                        : isNegCycleEdge
                        ? "fill-rose-800"
                        : isRelaxed
                        ? "fill-emerald-800"
                        : isActive
                        ? "fill-blue-900"
                        : "fill-slate-700"
                    }`}
                  >
                    {edge.w}
                  </text>
                </g>
              );
            })}

            {/* Vertices */}
            {vertices.map((v) => {
              const pos = positions[v];
              if (!pos) return null;

              const isSource = v === sourceNode;
              const isU =
                currentStep.activeEdge && currentStep.activeEdge.u === v;
              const isV =
                currentStep.activeEdge && currentStep.activeEdge.v === v;
              const currentDist = currentStep.dist[v];

              let circleFill = "#ffffff";
              let circleStroke = "#94a3b8";

              if (currentStep.hasNegativeCycle) {
                circleFill = "#fef2f2";
                circleStroke = "#dc2626";
              } else if (isV && currentStep.isRelaxed) {
                circleFill = "#ecfdf5";
                circleStroke = "#059669";
              } else if (isV) {
                circleFill = "#eff6ff";
                circleStroke = "#2563eb";
              } else if (isU) {
                circleFill = "#fffbeb";
                circleStroke = "#d97706";
              } else if (isSource) {
                circleFill = "#f0fdf4";
                circleStroke = "#16a34a";
              }

              return (
                <g key={`vertex-${v}`} className="cursor-pointer">
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={20}
                    fill={circleFill}
                    stroke={circleStroke}
                    strokeWidth={isSource || isU || isV ? 2.5 : 1.8}
                    className="transition-all duration-200"
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="font-mono text-sm font-bold fill-slate-900 select-none"
                  >
                    {v}
                  </text>

                  {/* Distance badge above vertex */}
                  <g transform={`translate(${pos.x}, ${pos.y - 28})`}>
                    <rect
                      x={-22}
                      y={-9}
                      width={44}
                      height={18}
                      rx={4}
                      fill="#0f172a"
                      className="opacity-90"
                    />
                    <text
                      x={0}
                      y={2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="font-mono text-[10px] font-bold fill-white select-none"
                    >
                      {currentDist === INF_VAL ? "∞" : currentDist}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>

          {/* Graph Legend */}
          <div className="w-full flex items-center justify-center gap-4 flex-wrap text-[11px] font-mono text-slate-600 mt-3 pt-2 border-t border-slate-200/60">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
              <span>Source (d=0)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              <span>Inspecting (u)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
              <span>Target (v)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block" />
              <span>Neg Cycle</span>
            </div>
          </div>
        </div>

        {/* Live Distance Table & Edge Inspection (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Edge State Inspector */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-4 font-mono">
            <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-slate-200">
              <span className="font-bold text-slate-700">CURRENT EDGE INSPECTION</span>
              <span className="px-2 py-0.5 rounded text-[11px] bg-white border border-slate-300 font-bold text-slate-900">
                Round {currentStep.iteration}
              </span>
            </div>

            {currentStep.activeEdge ? (
              <div className="pt-3 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Active Edge:</span>
                  <span className="font-bold text-slate-900 text-sm">
                    {currentStep.activeEdge.u} → {currentStep.activeEdge.v} (weight = {currentStep.activeEdge.w})
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-600">dist[{currentStep.activeEdge.u}]:</span>
                  <span className="font-bold text-slate-900">
                    {currentStep.dist[currentStep.activeEdge.u] === INF_VAL
                      ? "∞"
                      : currentStep.dist[currentStep.activeEdge.u]}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-600">dist[{currentStep.activeEdge.v}]:</span>
                  <span className="font-bold text-slate-900">
                    {currentStep.dist[currentStep.activeEdge.v] === INF_VAL
                      ? "∞"
                      : currentStep.dist[currentStep.activeEdge.v]}
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200/80 pt-1.5">
                  <span className="text-slate-600">Candidate (dist[u] + w):</span>
                  <span className="font-bold text-blue-700">
                    {currentStep.candidate === null ? "N/A (dist[u] is ∞)" : currentStep.candidate}
                  </span>
                </div>
              </div>
            ) : (
              <div className="py-4 text-center text-xs text-slate-500 italic">
                {currentStep.roundLabel}
              </div>
            )}

            {/* Decision Banner */}
            <div
              className={`mt-3 p-2.5 rounded-lg border text-xs font-mono font-medium ${
                currentStep.hasNegativeCycle
                  ? "bg-rose-50 border-rose-300 text-rose-800"
                  : currentStep.isRelaxed
                  ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                  : "bg-white border-slate-200 text-slate-800"
              }`}
            >
              <div className="font-bold mb-0.5">
                {currentStep.hasNegativeCycle
                  ? "⚠️ NEGATIVE CYCLE DETECTED"
                  : currentStep.isRelaxed
                  ? "✓ DISTANCE RELAXED"
                  : "• STATUS"}
              </div>
              <p className="text-[11px] leading-relaxed">{currentStep.decision}</p>
            </div>
          </div>

          {/* Distance Table */}
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
            <div className="bg-slate-100/80 px-4 py-2 border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-700">
                DISTANCE TABLE (SSSP)
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                Source: {sourceNode}
              </span>
            </div>

            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-200 text-slate-600 bg-slate-50/50">
                  <th className="py-2 px-3 font-semibold">Vertex</th>
                  <th className="py-2 px-3 font-semibold">Shortest Distance</th>
                  <th className="py-2 px-3 font-semibold">Parent / Prev</th>
                  <th className="py-2 px-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {vertices.map((v) => {
                  const d = currentStep.dist[v];
                  const p = currentStep.parent[v];
                  const isTargetV =
                    currentStep.activeEdge && currentStep.activeEdge.v === v;

                  return (
                    <tr
                      key={`row-${v}`}
                      className={`transition-colors ${
                        isTargetV && currentStep.isRelaxed
                          ? "bg-emerald-50/70"
                          : isTargetV
                          ? "bg-blue-50/60"
                          : "hover:bg-slate-50/40"
                      }`}
                    >
                      <td className="py-2 px-3 font-bold text-slate-900">
                        {v} {v === sourceNode && <span className="text-[10px] text-emerald-700 font-semibold">(src)</span>}
                      </td>
                      <td className="py-2 px-3 font-bold text-slate-800">
                        {d === INF_VAL ? "∞" : d}
                      </td>
                      <td className="py-2 px-3 text-slate-600">
                        {p ? p : v === sourceNode ? "—" : "null"}
                      </td>
                      <td className="py-2 px-3">
                        {v === sourceNode ? (
                          <Badge color="green">Source</Badge>
                        ) : d === INF_VAL ? (
                          <Badge color="yellow">Unreached</Badge>
                        ) : (
                          <Badge color="blue">Reached</Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Interactive Path Query Row */}
      <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/80 rounded-xl p-3.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-700">
            Query Shortest Path to:
          </span>
          <select
            value={selectedDest}
            onChange={(e) => setSelectedDest(e.target.value)}
            className="text-xs font-mono bg-white border border-slate-300 rounded px-2 py-1 text-slate-900 font-bold"
          >
            {vertices.map((v) => (
              <option key={`dest-${v}`} value={v}>
                Vertex {v}
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs font-mono">
          {currentStep.dist[selectedDest] === INF_VAL ? (
            <span className="text-amber-700 font-medium">
              Vertex {selectedDest} is currently unreachable from {sourceNode}.
            </span>
          ) : reconstructedPath ? (
            <span className="text-slate-900 font-medium">
              Path: <strong className="text-blue-700">{reconstructedPath.join(" → ")}</strong>{" "}
              (Total Distance = <strong>{currentStep.dist[selectedDest]}</strong>)
            </span>
          ) : (
            <span className="text-slate-500">Path not finalized.</span>
          )}
        </div>
      </div>

      {/* Playback Controls & Progress Bar */}
      <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Step Info */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-600 font-medium">
            Step <strong className="text-slate-900">{stepIdx + 1}</strong> of{" "}
            <strong>{steps.length}</strong>
          </span>
          <span className="text-slate-300">|</span>
          <span className="text-xs font-mono font-semibold text-blue-700">
            {currentStep.roundLabel}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={handleStepBack}
            disabled={stepIdx === 0}
            className="cursor-pointer px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            ← Prev Step
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            className="cursor-pointer px-4 py-1.5 text-xs font-mono font-bold rounded-lg bg-slate-900 text-white hover:bg-black transition-all"
          >
            {isPlaying ? "Pause ❚❚" : "Play ▶"}
          </button>

          <button
            type="button"
            onClick={handleStepForward}
            disabled={stepIdx === steps.length - 1}
            className="cursor-pointer px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Next Step →
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer px-3 py-1.5 text-xs font-mono font-semibold rounded-lg border border-slate-300 bg-white text-slate-600 hover:bg-slate-50 transition-all ml-1"
          >
            Reset
          </button>
        </div>

        {/* Speed Slider */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-slate-500">Speed:</span>
          <input
            type="range"
            min="400"
            max="2200"
            step="200"
            value={2600 - speed}
            onChange={(e) => setSpeed(2600 - Number(e.target.value))}
            className="w-20 h-1.5 accent-blue-600 bg-slate-200 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
}

/* ── C++ CODE IMPLEMENTATION ── */
const BELLMAN_FORD_CPP = `
#include <iostream>
#include <vector>
#include <climits>
#include <algorithm>
using namespace std;

// Representation of a directed weighted edge
struct Edge {
    int u;      // Source vertex
    int v;      // Destination vertex
    int weight; // Edge weight (can be negative!)
};

// Safe Infinity constant (prevents arithmetic overflow when adding weight)
const int INF = 1e9;

class BellmanFord {
public:
    int V; // Number of vertices
    vector<Edge> edges;

    BellmanFord(int vertices) : V(vertices) {}

    void addEdge(int u, int v, int weight) {
        edges.push_back({u, v, weight});
    }

    /**
     * Executes the Bellman-Ford algorithm from a given source vertex.
     * Returns false if a reachable negative-weight cycle is detected.
     */
    bool computeShortestPaths(int src, vector<int>& dist, vector<int>& parent) {
        dist.assign(V, INF);
        parent.assign(V, -1);

        dist[src] = 0;

        // Step 1: Relax all edges (V - 1) times
        for (int round = 1; round <= V - 1; ++round) {
            bool anyUpdate = false;

            for (const auto& edge : edges) {
                // Guard condition: never relax from an unreachable vertex
                if (dist[edge.u] != INF && dist[edge.u] + edge.weight < dist[edge.v]) {
                    dist[edge.v] = dist[edge.u] + edge.weight;
                    parent[edge.v] = edge.u;
                    anyUpdate = true;
                }
            }

            // Early termination optimization: if no distance changed, stop
            if (!anyUpdate) {
                break;
            }
        }

        // Step 2: Extra iteration to check for reachable negative-weight cycles
        for (const auto& edge : edges) {
            if (dist[edge.u] != INF && dist[edge.u] + edge.weight < dist[edge.v]) {
                // A distance can STILL decrease => negative cycle exists!
                return false; 
            }
        }

        return true;
    }

    /**
     * Reconstructs the shortest path from source to target vertex.
     */
    vector<int> getPath(int target, const vector<int>& parent) {
        vector<int> path;
        for (int curr = target; curr != -1; curr = parent[curr]) {
            path.push_back(curr);
        }
        reverse(path.begin(), path.end());
        return path;
    }
};

int main() {
    int V = 5;
    BellmanFord bf(V);

    // Add directed edges: {u, v, weight}
    bf.addEdge(0, 1, 4);  // A -> B = 4
    bf.addEdge(0, 2, 5);  // A -> C = 5
    bf.addEdge(1, 2, -3); // B -> C = -3 (Negative edge!)
    bf.addEdge(1, 3, 2);  // B -> D = 2
    bf.addEdge(2, 4, 6);  // C -> E = 6
    bf.addEdge(3, 4, 1);  // D -> E = 1

    vector<int> dist;
    vector<int> parent;
    int source = 0;

    if (!bf.computeShortestPaths(source, dist, parent)) {
        cout << "Graph contains a negative weight cycle reachable from source!" << endl;
    } else {
        cout << "Vertex distances from source " << source << ":" << endl;
        for (int i = 0; i < V; ++i) {
            cout << "To " << i << " : ";
            if (dist[i] == INF) cout << "INF";
            else cout << dist[i];
            cout << endl;
        }

        // Print path to node 4 (E)
        vector<int> path = bf.getPath(4, parent);
        cout << "Path to 4: ";
        for (int node : path) cout << node << " ";
        cout << "(Cost: " << dist[4] << ")" << endl;
    }

    return 0;
}
`;

/* ── 25-QUESTION QUIZ DATA ── */
const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What fundamental graph problem does the Bellman-Ford algorithm solve?",
    options: [
      "All-Pairs Shortest Paths (APSP)",
      "Single-Source Shortest Paths (SSSP)",
      "Minimum Spanning Tree (MST)",
      "Topological Sorting on DAGs",
    ],
    correct: 1,
    explanation:
      "Bellman-Ford solves the Single-Source Shortest Path (SSSP) problem, finding the minimum distance from one designated source vertex to all other reachable vertices.",
  },
  {
    id: 2,
    question: "What is the primary operational advantage of Bellman-Ford over Dijkstra's algorithm?",
    options: [
      "Bellman-Ford has faster asymptotic time complexity",
      "Bellman-Ford handles negative edge weights and detects negative cycles",
      "Bellman-Ford uses less memory than Dijkstra",
      "Bellman-Ford only requires an adjacency matrix",
    ],
    correct: 1,
    explanation:
      "Unlike Dijkstra's algorithm which assumes non-negative weights due to its greedy nature, Bellman-Ford works with negative edge weights and reliably detects reachable negative cycles.",
  },
  {
    id: 3,
    question: "Why does Dijkstra's algorithm fail when a graph has negative edge weights?",
    options: [
      "It causes priority queues to throw runtime errors",
      "Once Dijkstra settles a vertex distance, it greedily never revisits it; a negative edge could later offer a cheaper path",
      "Dijkstra cannot represent directed edges",
      "Dijkstra only works on unweighted graphs",
    ],
    correct: 1,
    explanation:
      "Dijkstra greedily finalizes the shortest distance to a vertex the moment it is extracted from the min-heap. A negative edge explored later could reduce this distance, violating the greedy assumption.",
  },
  {
    id: 4,
    question: "In a graph with V vertices, why does Bellman-Ford perform relaxation across all edges exactly (V - 1) times?",
    options: [
      "Because every graph has V - 1 edges",
      "Because a simple shortest path without cycles can contain at most V - 1 edges",
      "Because of the handshaking lemma",
      "Because V - 1 is the diameter of an undirected tree",
    ],
    correct: 1,
    explanation:
      "A simple path (visiting each vertex at most once) in a graph of V vertices contains at most V - 1 edges. Each round of edge relaxation extends the shortest path by at least one edge.",
  },
  {
    id: 5,
    question: "What is the standard relaxation condition for a directed edge from u to v with weight w?",
    options: [
      "dist[v] = dist[u] + w",
      "dist[v] = min(dist[v], dist[u] + w) provided dist[u] != INF",
      "dist[u] = min(dist[u], dist[v] + w)",
      "dist[v] = max(dist[v], dist[u] - w)",
    ],
    correct: 1,
    explanation:
      "The relaxation formula is dist[v] = min(dist[v], dist[u] + w). We must also verify that dist[u] is not infinite so we do not relax through an unreachable vertex or cause arithmetic overflow.",
  },
  {
    id: 6,
    question: "How does Bellman-Ford detect a reachable negative-weight cycle?",
    options: [
      "By checking if dist[source] becomes negative during iteration 1",
      "By running a V-th iteration: if any edge u → v can STILL be relaxed, a negative cycle exists",
      "By verifying if any edge has a negative weight in the initial edge list",
      "By running Depth-First Search before the algorithm starts",
    ],
    correct: 1,
    explanation:
      "If after V - 1 full relaxation rounds an edge can STILL decrease in distance during the V-th round, it means the path can be reduced infinitely by traversing a negative-weight cycle.",
  },
  {
    id: 7,
    question: "What is the time complexity of the standard Bellman-Ford algorithm on a graph with V vertices and E edges?",
    options: ["O(V + E)", "O((V + E) log V)", "O(V · E)", "O(V³)"],
    correct: 2,
    explanation:
      "The algorithm executes V - 1 outer rounds, each iterating through all E edges. Hence, the overall time complexity is O(V · E).",
  },
  {
    id: 8,
    question: "What is the space complexity of Bellman-Ford when using an edge list representation?",
    options: ["O(V²)", "O(V)", "O(V · E)", "O(1)"],
    correct: 1,
    explanation:
      "Bellman-Ford only requires an auxiliary distance array dist[] of size V and a predecessor array parent[] of size V. The auxiliary space complexity is O(V).",
  },
  {
    id: 9,
    question: "What data structure is naturally most convenient and cache-friendly for Bellman-Ford?",
    options: [
      "An Adjacency Matrix",
      "A Simple Edge List (array or vector of Edge {u, v, weight})",
      "A Priority Queue / Min-Heap",
      "A Disjoint Set Union (DSU)",
    ],
    correct: 1,
    explanation:
      "Because Bellman-Ford simply scans all edges repeatedly without needing neighbor lookups for specific vertices, a flat array/vector of edges is the most direct and cache-friendly representation.",
  },
  {
    id: 10,
    question: "What is the early termination optimization in Bellman-Ford?",
    options: [
      "Stopping if dist[target] is reached",
      "Stopping if an entire iteration over all edges produces NO distance updates",
      "Stopping after V / 2 iterations",
      "Skipping all edges with positive weights",
    ],
    correct: 1,
    explanation:
      "If a complete round over all E edges occurs without modifying any entry in dist[], the distances have converged to their optimal values early, and the loop can terminate immediately.",
  },
  {
    id: 11,
    question: "What is the best-case time complexity of Bellman-Ford when early termination is implemented?",
    options: ["O(1)", "O(E)", "O(V)", "O(V log V)"],
    correct: 1,
    explanation:
      "If the edges happen to be ordered perfectly such that all shortest paths are resolved in round 1, round 2 will make zero updates and trigger early termination, taking O(E) total time.",
  },
  {
    id: 12,
    question: "Can Bellman-Ford detect a negative-weight cycle that is UNREACHABLE from the source vertex?",
    options: [
      "Yes, it detects all negative cycles anywhere in the graph",
      "No, because dist[u] remains infinity for all vertices in that disconnected component, so its edges are never relaxed",
      "Yes, but only if the graph is undirected",
      "Yes, if early termination is disabled",
    ],
    correct: 1,
    explanation:
      "Bellman-Ford only updates vertices reachable from the chosen source (where dist[u] != INF). An unreachable component with a negative cycle does not affect the source distances and is not detected.",
  },
  {
    id: 13,
    question: "How is an undirected graph with negative edges handled by Bellman-Ford?",
    options: [
      "It handles it normally without any issues",
      "Every negative undirected edge u — v is effectively two directed edges u → v and v → u, immediately creating a 2-cycle of negative weight",
      "It automatically converts negative edges to positive edges",
      "It runs in O(V) time",
    ],
    correct: 1,
    explanation:
      "In an undirected graph, an edge (u, v, -w) allows ping-ponging back and forth: u → v → u with cost -2w < 0. Thus, any negative edge in an undirected graph constitutes an immediate negative cycle.",
  },
  {
    id: 14,
    question: "Why must we check 'dist[u] != INF' before computing 'dist[u] + weight' in C++?",
    options: [
      "To avoid runtime syntax errors",
      "To prevent arithmetic integer overflow if INF is chosen near INT_MAX (e.g. INT_MAX + negative weight or positive weight)",
      "Because negative weights cannot be added to positive numbers",
      "It is an optional aesthetic check with no practical effect",
    ],
    correct: 1,
    explanation:
      "If INF is set to INT_MAX, adding a positive weight results in integer overflow (wrapping around to negative numbers), erroneously appearing as a tiny distance.",
  },
  {
    id: 15,
    question: "How do we reconstruct the shortest path from the source to a target vertex v after Bellman-Ford completes?",
    options: [
      "By re-running Bellman-Ford in reverse",
      "By following parent pointers backwards from target v: curr = parent[curr] until source, then reversing the path",
      "By sorting all edges by weight",
      "By checking which edges were relaxed during iteration 1",
    ],
    correct: 1,
    explanation:
      "Each relaxation sets parent[v] = u. Tracing parent pointers backward from target v to source and reversing gives the exact reconstructed path.",
  },
  {
    id: 16,
    question: "In what real-world networking protocol is the Bellman-Ford algorithm fundamentally used?",
    options: [
      "Border Gateway Protocol (BGP)",
      "Routing Information Protocol (RIP) via the Distributed Distance-Vector algorithm",
      "Open Shortest Path First (OSPF)",
      "Address Resolution Protocol (ARP)",
    ],
    correct: 1,
    explanation:
      "RIP (Routing Information Protocol) is based on the distributed Bellman-Ford (Distance-Vector) algorithm, where routers iteratively exchange distance vectors with immediate neighbors.",
  },
  {
    id: 17,
    question: "How can Bellman-Ford be used to identify foreign exchange currency arbitrage opportunities?",
    options: [
      "By taking the negative logarithm of currency exchange rates: product of rates > 1 becomes a negative cycle in the sum",
      "By running Dijkstra on the currency exchange rates",
      "By finding the minimum spanning tree of exchange rates",
      "Arbitrage detection cannot be mapped to shortest paths",
    ],
    correct: 0,
    explanation:
      "Arbitrage seeks a sequence of conversions where r1 · r2 · ... · rk > 1. Taking negative logarithms: -log(r1) - log(r2) ... < 0. This converts product maximization into finding a negative weight cycle!",
  },
  {
    id: 18,
    question: "What is the relationship between Bellman-Ford and Floyd-Warshall?",
    options: [
      "They solve the identical problem in identical time complexity",
      "Bellman-Ford is Single-Source O(V · E), whereas Floyd-Warshall is All-Pairs O(V³)",
      "Bellman-Ford cannot handle negative edges while Floyd-Warshall can",
      "Floyd-Warshall is greedy while Bellman-Ford is divide-and-conquer",
    ],
    correct: 1,
    explanation:
      "Bellman-Ford computes shortest paths from one source in O(V · E) time. Floyd-Warshall computes shortest paths between every pair of vertices in O(V³) time.",
  },
  {
    id: 19,
    question: "In a complete directed graph where E ≈ V², what is the worst-case time complexity of Bellman-Ford?",
    options: ["O(V)", "O(V²)", "O(V³)", "O(V⁴)"],
    correct: 2,
    explanation:
      "Since E = O(V²) in a dense/complete graph, O(V · E) becomes O(V · V²) = O(V³), which matches Floyd-Warshall.",
  },
  {
    id: 20,
    question: "What is the Shortest Path Faster Algorithm (SPFA)?",
    options: [
      "A completely different MST algorithm",
      "A queue-based optimization of Bellman-Ford that only relaxes edges originating from vertices whose distances changed",
      "A renamed version of Dijkstra's algorithm",
      "An unweighted BFS algorithm",
    ],
    correct: 1,
    explanation:
      "SPFA is an improvement on Bellman-Ford that uses a FIFO queue to track candidate vertices whose distances have improved, avoiding scanning all edges blindly in every iteration.",
  },
  {
    id: 21,
    question: "If a graph is a Directed Acyclic Graph (DAG), how can we find shortest paths faster than Bellman-Ford?",
    options: [
      "By using Kruskal's algorithm",
      "By Topologically Sorting the vertices and relaxing edges in topological order in O(V + E) time",
      "DAGs cannot have shortest paths",
      "By running Bellman-Ford with V = 1",
    ],
    correct: 1,
    explanation:
      "Because a DAG has no cycles (and thus cannot have negative cycles), relaxing edges once in topological order computes shortest paths in optimal O(V + E) time.",
  },
  {
    id: 22,
    question: "What happens to the shortest path value between two vertices if a reachable negative cycle lies on the route?",
    options: [
      "The shortest path cost is 0",
      "The shortest path is mathematically undefined (or -∞) because cycling infinitely decreases the total cost",
      "The algorithm returns the cost of traversing the cycle once",
      "The path length defaults to INT_MAX",
    ],
    correct: 1,
    explanation:
      "If a negative cycle is reachable, an entity can loop around the cycle infinitely to make the path distance arbitrarily negative (-∞). Hence, no minimum exists.",
  },
  {
    id: 23,
    question: "If all edge weights in a graph are positive and the graph is sparse (E << V²), which algorithm is preferred?",
    options: [
      "Bellman-Ford, because it has no overhead",
      "Dijkstra with Min-Heap, because O((V + E) log V) is significantly faster than O(V · E)",
      "Floyd-Warshall, because it is matrix-based",
      "Breadth-First Search",
    ],
    correct: 1,
    explanation:
      "For positive weights on sparse graphs, Dijkstra's O((V + E) log V) vastly outperforms Bellman-Ford's O(V · E). Bellman-Ford is primarily chosen when negative weights might be present.",
  },
  {
    id: 24,
    question: "If vertex A is source, edge A → B has weight 5, and B → C has weight -2, what is dist[C] after iteration 1 if edges are processed in order (A → B), then (B → C)?",
    options: ["∞", "5", "3", "-2"],
    correct: 2,
    explanation:
      "First edge A → B relaxes dist[B] to 0 + 5 = 5. Next, edge B → C relaxes dist[C] to 5 + (-2) = 3 in the very same round!",
  },
  {
    id: 25,
    question: "What would happen in question 24 if edges were processed in REVERSE order: (B → C) first, then (A → B)?",
    options: [
      "dist[C] would still become 3 in iteration 1",
      "dist[C] would remain ∞ after iteration 1, and would only become 3 in iteration 2",
      "The algorithm would crash with an overflow error",
      "dist[B] would become -2",
    ],
    correct: 1,
    explanation:
      "When (B → C) is processed first, dist[B] is still ∞, so the edge is skipped. Then (A → B) sets dist[B] = 5. Vertex C must wait until iteration 2 to be relaxed to 3! This illustrates why up to V - 1 iterations may be needed.",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = QUIZ_QUESTIONS[current];

  const handlePick = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (current + 1 < QUIZ_QUESTIONS.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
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
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2">
          Quiz Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {QUIZ_QUESTIONS.length} correct answers
        </p>
        {pct < 80 && (
          <p className="text-slate-700 mb-6 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
            Review the sections above and retake the quiz — aim for 80%+ to master the Bellman-Ford algorithm!
          </p>
        )}
        <button
          type="button"
          onClick={restart}
          className="cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
        >
          <span>↻ RESTART QUIZ</span>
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
        {q.question}
      </h4>

      {/* Options in 2-column grid matching finalized design */}
      <div className="grid sm:grid-cols-2 gap-2.5 mb-5">
        {q.options.map((opt, i) => {
          let style = "border-slate-200 bg-white hover:border-slate-300 text-slate-800";
          let badgeStyle = "border-slate-300 bg-slate-100 text-slate-700";

          if (selected !== null) {
            if (i === q.correct) {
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
            {selected === q.correct ? "✓ Correct Analysis" : "✕ Explanation"}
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
            <span>{current + 1 === QUIZ_QUESTIONS.length ? "Finish Quiz →" : "Next Question →"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ── 12 INTERVIEW QUESTIONS DATA ── */
const INTERVIEW_QUESTIONS = [
  {
    num: 1,
    title: "What is the Bellman-Ford algorithm and what problem does it solve?",
    answer:
      "Bellman-Ford is a dynamic programming graph algorithm that solves the Single-Source Shortest Path (SSSP) problem on directed weighted graphs. Given a designated source vertex, it computes the shortest path distance to all other vertices. Its hallmark capability is handling graphs with negative edge weights and detecting reachable negative-weight cycles.",
  },
  {
    num: 2,
    title: "Why can Bellman-Ford handle negative edges while Dijkstra's algorithm cannot?",
    answer:
      "Dijkstra relies on a greedy premise: once a vertex distance is finalized (extracted from the priority queue), it will never be revised because subsequent edge traversals are assumed to only increase or preserve path length. Negative edges violate this greedy monotonicity. Bellman-Ford avoids irreversible greedy choices by systematically relaxing all edges V - 1 times, allowing distance updates to propagate correctly regardless of edge sign.",
  },
  {
    num: 3,
    title: "Why are exactly V - 1 iterations needed to guarantee shortest paths?",
    answer:
      "In any graph of V vertices, a simple path (a path that does not visit any vertex more than once) contains at most V - 1 edges. Iteration k guarantees that the shortest paths using at most k edges have been found. Therefore, after V - 1 iterations, shortest paths of any possible simple length have been discovered.",
  },
  {
    num: 4,
    title: "How does Bellman-Ford detect a negative weight cycle?",
    answer:
      "After completing V - 1 rounds of relaxation, the algorithm performs a V-th iteration over all edges. If for any edge (u, v, w) the condition dist[u] + w < dist[v] holds, it implies that the path length can still be reduced. This can only happen if vertex v is part of or reachable from a negative-weight cycle.",
  },
  {
    num: 5,
    title: "Can Bellman-Ford detect an unreachable negative weight cycle?",
    answer:
      "No. Bellman-Ford only updates vertices that are reachable from the source (vertices where dist[u] != INF). If a negative cycle exists in an isolated component disconnected from the source, dist[u] remains infinite, so its edges are skipped during relaxation and the cycle remains undetected.",
  },
  {
    num: 6,
    title: "What is the early termination optimization in Bellman-Ford?",
    answer:
      "In each outer loop iteration from 1 to V - 1, a boolean flag 'updated' is maintained. If an entire pass over all E edges finishes without modifying any entry in the dist[] array, the distances have already reached their global optimum. The algorithm terminates immediately, achieving an O(E) best-case time complexity.",
  },
  {
    num: 7,
    title: "Why is an edge list preferable to an adjacency list for Bellman-Ford?",
    answer:
      "Bellman-Ford does not need to explore neighbors of a specific node; it simply repeats a sequential scan over all E edges. Storing edges in a contiguous array/vector of struct Edge { int u, v, weight; } provides superior CPU cache locality and simpler iteration than traversing an adjacency list or matrix.",
  },
  {
    num: 8,
    title: "What happens if an undirected graph contains a negative edge?",
    answer:
      "In an undirected graph, an edge between u and v with negative weight -w can be traversed in both directions: u → v and v → u. This immediately forms a 2-vertex cycle with total weight -2w < 0. Consequently, any negative edge in an undirected graph produces an infinite negative cycle.",
  },
  {
    num: 9,
    title: "How does Bellman-Ford compare with Floyd-Warshall?",
    answer:
      "Bellman-Ford is a Single-Source algorithm running in O(V · E) time with O(V) space. Floyd-Warshall is an All-Pairs algorithm running in O(V³) time with O(V²) space. On sparse graphs, running Bellman-Ford V times takes O(V² · E), which is faster than Floyd-Warshall if E << V².",
  },
  {
    num: 10,
    title: "Why is safe infinity handling critical when implementing Bellman-Ford in C++?",
    answer:
      "If INF is set to INT_MAX (2,147,483,647), computing dist[u] + weight will overflow if weight > 0, producing a negative number. This false negative value would cause incorrect relaxation. In C++, we must guard with 'if (dist[u] != INF)' or define INF as a safe large value such as 1e9.",
  },
  {
    num: 11,
    title: "How can Bellman-Ford be used to detect currency arbitrage?",
    answer:
      "Currency conversion rates are multiplicative: r1 · r2 · ... · rk > 1 represents arbitrage. Taking the negative logarithm converts this into an additive problem: -log(r1) - log(r2) - ... < 0. Searching for a negative-weight cycle in this transformed graph directly uncovers profitable risk-free arbitrage opportunities.",
  },
  {
    num: 12,
    title: "How does the Shortest Path Faster Algorithm (SPFA) improve upon Bellman-Ford?",
    answer:
      "SPFA maintains a FIFO queue of vertices whose distances were updated in the previous round. Only outgoing edges from these updated vertices are relaxed, rather than blindly scanning all E edges. In practice, SPFA often runs in O(E) average time, although its worst-case remains O(V · E).",
  },
];

/* ── LEETCODE PROBLEMS DATA ── */
const LEETCODE_DATA = [
  {
    num: 743,
    title: "Network Delay Time",
    diff: "Medium",
    tag: "SSSP / Shortest Path",
    slug: "network-delay-time",
  },
  {
    num: 787,
    title: "Cheapest Flights Within K Stops",
    diff: "Medium",
    tag: "K Iterations Bellman-Ford",
    slug: "cheapest-flights-within-k-stops",
  },
  {
    num: 1514,
    title: "Path with Maximum Probability",
    diff: "Medium",
    tag: "Modified Edge Relaxation",
    slug: "path-with-maximum-probability",
  },
  {
    num: 1334,
    title: "Find the City With the Smallest Number of Neighbors",
    diff: "Medium",
    tag: "All-Pairs / Threshold",
    slug: "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance",
  },
];

/* ── QUICK REVISION DATA ── */
const REVISION_DATA = [
  "Paradigm: Dynamic Programming (Bottom-Up Edge Relaxation).",
  "Problem Type: Single-Source Shortest Path (SSSP).",
  "Negative Edges: Fully supported (unlike Dijkstra).",
  "Negative Cycles: Reliably detected if reachable from source.",
  "Relaxation Condition: dist[v] = min(dist[v], dist[u] + w).",
  "Safe Infinity Guard: Verify dist[u] != INF before computing candidate.",
  "Total Iterations: Exactly V - 1 rounds for complete convergence.",
  "Extra Iteration: Round V checks for negative-weight cycle.",
  "Early Termination: Stop if an entire round yields zero updates.",
  "Time Complexity: O(V · E) worst case; O(E) best case with early stopping.",
  "Space Complexity: O(V) auxiliary space for dist[] and parent[].",
  "Graph Representation: Flat Edge List (array of structs) is optimal.",
  "Path Reconstruction: Follow parent[] pointers backward to source and reverse.",
  "Undirected Graph Rule: Any negative edge creates an immediate 2-cycle.",
  "Real-World Usage: Distance-Vector routing (RIP) & Currency Arbitrage.",
];

/* ─────────────────────────────────────────
   MAIN BELLMAN-FORD COMPONENT
───────────────────────────────────────── */
export default function BellmanFord() {
  const navigate = useNavigate();
  const [openQIds, setOpenQIds] = useState(new Set());

  const toggleQuestion = (id) => {
    setOpenQIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>GRAPH ALGORITHMS · SHORTEST PATHS</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 18
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            The Bellman-Ford Algorithm
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            Single-source shortest path discovery on directed weighted graphs with{" "}
            <span className="text-blue-700 font-bold">negative edge weights</span>,
            cycle detection, and dynamic edge-relaxation mechanics.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["Class", "SSSP", "blue"],
              ["Time Complexity", "O(V · E)", "yellow"],
              ["Best Time", "O(E)", "green"],
              ["Auxiliary Space", "O(V)", "blue"],
              ["Negative Edges", "Supported", "green"],
              ["Cycle Detection", "Reachable Neg Cycles", "red"],
            ].map(([label, val, c]) => (
              <div
                key={label}
                className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs"
              >
                <span className="text-slate-800 text-xs font-semibold">{label}</span>
                <Badge color={c}>{val}</Badge>
              </div>
            ))}
          </div>
        </header>

        {/* ── 01. WHAT IS BELLMAN-FORD? ── */}
        <Section id="overview">
          <SectionTitle marker="01. ALGORITHM FOUNDATION">
            What is the Bellman-Ford Algorithm?
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              The <strong>Bellman-Ford algorithm</strong> is a dynamic programming algorithm that
              computes the shortest paths from a single source vertex to all other reachable vertices
              in a weighted directed graph. Formulated independently by Richard Bellman and Lester Ford Jr.
              in 1958, it addresses a fundamental challenge in graph theory:
            </p>
            <div className="border-l-4 border-blue-600 pl-4 py-2 bg-blue-50/50 rounded-r-lg font-mono text-xs sm:text-sm text-slate-800">
              "Given a weighted graph with possible negative edge weights and a designated source vertex s,
              find the minimum distance from s to every vertex v, or determine that a reachable negative-weight cycle makes shortest paths undefined."
            </div>
            <p>
              While greedy algorithms such as Dijkstra's algorithm run faster on graphs with non-negative
              weights, they fail completely when negative edges are present. Bellman-Ford provides a
              reliable, robust framework that correctly resolves shortest paths with negative edges
              and reports negative cycles.
            </p>
          </div>
        </Section>

        {/* ── 02. WHY DIJKSTRA FAILS ON NEGATIVE EDGES ── */}
        <Section id="dijkstra-comparison">
          <SectionTitle marker="02. ALGORITHMIC FAILURE ANALYSIS">
            Why Dijkstra's Algorithm Fails on Negative Edges
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              Dijkstra's algorithm is fundamentally <strong>greedy</strong>. Once a vertex is extracted
              from the min-heap priority queue, Dijkstra marks it as <em>finalized (settled)</em>,
              assuming its shortest path distance can never decrease again.
            </p>
            <p>
              This greedy assumption holds true <strong>only when all edge weights are non-negative</strong> (w ≥ 0),
              because traversing any further edge can only increase or maintain the accumulated path length.
            </p>

            <div className="rounded-xl border border-slate-200 bg-white p-5 my-4">
              <h4 className="font-mono font-bold text-sm text-slate-900 mb-2">
                Concrete Counterexample:
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-mono mb-3">
                Consider vertices A (source), B, and C with edges:
                <br />
                A → B (weight = 4)
                <br />
                A → C (weight = 5)
                <br />
                B → C (weight = -3)
              </p>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">1.</span>
                  <span>
                    Dijkstra explores A: sets dist[B] = 4, dist[C] = 5.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">2.</span>
                  <span>
                    Dijkstra extracts the minimum unvisited vertex, which is <strong>B (cost 4)</strong>. It then finalizes B.
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">3.</span>
                  <span>
                    Dijkstra extracts <strong>C (cost 5)</strong> and finalizes C with distance 5.
                  </span>
                </div>
                <div className="flex items-start gap-2 text-emerald-800 font-semibold bg-emerald-50 p-2 rounded">
                  <span>
                    ✓ The true shortest path to C is A → B → C with cost 4 + (-3) = 1. Dijkstra missed it because it irreversibly finalized C!
                  </span>
                </div>
              </div>
            </div>

            <p>
              Because Bellman-Ford does not make irreversible greedy choices, it systematically revisits
              and updates distances across multiple rounds, correctly discovering path A → B → C.
            </p>
          </div>
        </Section>

        {/* ── 03. EDGE RELAXATION ── */}
        <Section id="relaxation">
          <SectionTitle marker="03. CORE MATHEMATICAL MECHANISM">
            Edge Relaxation
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              The fundamental primitive of Bellman-Ford is <strong>edge relaxation</strong>.
              Relaxing an edge means testing whether reaching destination v through source u yields
              a shorter total distance than the current best-known path to v.
            </p>

            <div className="rounded-xl border border-slate-300 bg-white p-6 my-4 shadow-2xs">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-2">
                Variable Definitions:
              </span>
              <ul className="text-xs sm:text-sm font-mono text-slate-700 space-y-1 mb-4">
                <li>• <strong>u</strong> = Tail / Source vertex of the directed edge</li>
                <li>• <strong>v</strong> = Head / Destination vertex of the directed edge</li>
                <li>• <strong>w(u, v)</strong> = Weight of the directed edge u → v</li>
                <li>• <strong>dist[u]</strong> = Current shortest known distance from source to u</li>
                <li>• <strong>dist[v]</strong> = Current shortest known distance from source to v</li>
              </ul>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 font-mono text-sm sm:text-base text-slate-900 font-bold text-center">
                dist[v] = min(dist[v], dist[u] + w(u, v))
              </div>

              <div className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <strong>Plain English:</strong> If vertex u is reachable from the source (dist[u] ≠ ∞)
                and the path through u followed by edge u → v is shorter than our current path to v,
                we update dist[v] to dist[u] + w(u, v) and record parent[v] = u.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 04. WHY V - 1 ITERATIONS? ── */}
        <Section id="v-minus-one">
          <SectionTitle marker="04. CONVERGENCE GUARANTEE">
            Why Exactly (V - 1) Iterations?
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              One of the most frequently asked questions in algorithm design is why Bellman-Ford
              runs its relaxation loop <strong>V - 1 times</strong>.
            </p>

            <div className="rounded-xl border border-slate-200 bg-white p-5 my-4 space-y-3">
              <h4 className="font-mono font-bold text-sm text-slate-900">
                The Maximum Simple Path Principle:
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Let V be the number of vertices in the graph. A <strong>simple path</strong> is a path
                that does not contain any repeated vertices.
              </p>
              <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-lg font-mono text-xs sm:text-sm text-blue-950">
                Maximum edges in any simple path = V − 1
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                For example, in a graph of 4 vertices (A, B, C, D), the longest simple path is
                A → B → C → D, which consists of exactly 3 edges (4 − 1 = 3).
              </p>
            </div>

            <p>
              In iteration 1, Bellman-Ford guarantees finding the shortest path among all paths using
              at most 1 edge. In iteration 2, it guarantees shortest paths using at most 2 edges.
              By induction, after <strong>V - 1 iterations</strong>, all shortest paths using up to
              V - 1 edges are guaranteed to be optimal.
            </p>
          </div>
        </Section>

        {/* ── 05. INTERACTIVE VISUALIZER ── */}
        <Section id="visualizer">
          <SectionTitle marker="05. REAL-TIME SIMULATION">
            Interactive Bellman-Ford Visualizer
          </SectionTitle>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
            Step through the execution of Bellman-Ford on custom scenarios. Observe edge-by-edge
            relaxation, live distance updates, early termination, and negative cycle detection.
          </p>

          <BellmanFordVisualizer />
        </Section>

        {/* ── 06. NEGATIVE CYCLE DETECTION ── */}
        <Section id="negative-cycle">
          <SectionTitle marker="06. CYCLE VERIFICATION">
            Detecting Negative-Weight Cycles (The V-th Iteration)
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              A <strong>negative-weight cycle</strong> is a directed cycle whose edge weights sum to a
              negative value (e.g., A → B (+1), B → C (-3), C → A (+1) = total -1).
            </p>
            <p>
              If such a cycle is reachable from the source vertex, an entity can traverse the cycle
              indefinitely, reducing the accumulated path distance without bound (-∞). In this case,
              shortest paths are mathematically undefined.
            </p>

            <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-5 my-4">
              <h4 className="font-mono font-bold text-sm text-rose-900 mb-2">
                The Negative Cycle Detection Rule:
              </h4>
              <p className="text-xs sm:text-sm text-rose-950 font-mono leading-relaxed">
                After completing V - 1 rounds of relaxation, perform ONE additional pass over all edges.
                If ANY edge u → v satisfies:
              </p>
              <div className="my-2 p-2.5 bg-white border border-rose-300 rounded font-mono text-sm font-bold text-rose-800 text-center">
                dist[u] + w(u, v) &lt; dist[v]
              </div>
              <p className="text-xs sm:text-sm text-rose-900 leading-relaxed">
                Then a reachable negative-weight cycle MUST exist. The algorithm immediately flags
                the graph and halts.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 07. COMPLEXITY ANALYSIS ── */}
        <Section id="complexity">
          <SectionTitle marker="07. PERFORMANCE BENCHMARKS">
            Complexity Analysis
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div className="rounded-xl border border-slate-200 bg-white p-6 my-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-3">
                Variable Definitions:
              </span>
              <p className="text-xs sm:text-sm font-mono text-slate-700 mb-4">
                • V = Total number of vertices in graph
                <br />• E = Total number of directed edges in graph
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <h5 className="font-mono font-bold text-xs uppercase text-slate-500 mb-1">
                    Time Complexity
                  </h5>
                  <div className="text-xl font-bold font-mono text-slate-900 mb-2">
                    O(V · E)
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    The outer loop runs V - 1 times, and each iteration scans every edge E.
                    The extra negative-cycle pass takes O(E). Total: O(V · E).
                    <br />
                    <em>Best Case (Early Termination):</em> O(E).
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <h5 className="font-mono font-bold text-xs uppercase text-slate-500 mb-1">
                    Auxiliary Space Complexity
                  </h5>
                  <div className="text-xl font-bold font-mono text-slate-900 mb-2">
                    O(V)
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Requires a distance array dist[V] and predecessor array parent[V].
                    Storing the edge list takes O(E).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 08. COMPLETE C++ IMPLEMENTATION ── */}
        <Section id="cpp-code">
          <SectionTitle marker="08. PRODUCTION CODE">
            Complete C++ Implementation
          </SectionTitle>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
            Production-grade C++ implementation using an edge list, safe infinity checks,
            early termination, path reconstruction, and negative cycle detection.
          </p>

          <EditorialCode
            title="Bellman-Ford Algorithm with Early Stop & Path Reconstruction"
            language="C++"
            code={BELLMAN_FORD_CPP}
          />
        </Section>

        {/* ── 09. ALGORITHMIC COMPARISONS ── */}
        <Section id="comparisons">
          <SectionTitle marker="09. COMPARATIVE MATRIX">
            Bellman-Ford vs. Dijkstra vs. Floyd-Warshall
          </SectionTitle>
          <div className="overflow-x-auto my-4 rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-xs sm:text-sm font-mono">
              <thead>
                <tr className="bg-slate-100/70 border-b border-slate-200 text-slate-800">
                  <th className="py-3 px-4 font-bold">Feature</th>
                  <th className="py-3 px-4 font-bold text-blue-700">Bellman-Ford</th>
                  <th className="py-3 px-4 font-bold text-slate-900">Dijkstra</th>
                  <th className="py-3 px-4 font-bold text-slate-900">Floyd-Warshall</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">Problem Type</td>
                  <td className="py-2.5 px-4 text-blue-700 font-bold">Single-Source (SSSP)</td>
                  <td className="py-2.5 px-4">Single-Source (SSSP)</td>
                  <td className="py-2.5 px-4">All-Pairs (APSP)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">Time Complexity</td>
                  <td className="py-2.5 px-4 text-blue-700 font-bold">O(V · E)</td>
                  <td className="py-2.5 px-4">O((V + E) log V)</td>
                  <td className="py-2.5 px-4">O(V³)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">Auxiliary Space</td>
                  <td className="py-2.5 px-4 text-blue-700 font-bold">O(V)</td>
                  <td className="py-2.5 px-4">O(V)</td>
                  <td className="py-2.5 px-4">O(V²)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">Negative Edges</td>
                  <td className="py-2.5 px-4 text-emerald-700 font-bold">✓ Supported</td>
                  <td className="py-2.5 px-4 text-rose-700 font-bold">✗ Fails</td>
                  <td className="py-2.5 px-4 text-emerald-700 font-bold">✓ Supported</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">Negative Cycle Detection</td>
                  <td className="py-2.5 px-4 text-emerald-700 font-bold">✓ Yes (V-th pass)</td>
                  <td className="py-2.5 px-4 text-rose-700 font-bold">✗ No</td>
                  <td className="py-2.5 px-4 text-emerald-700 font-bold">✓ Yes (dist[i][i] &lt; 0)</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">Primary Representation</td>
                  <td className="py-2.5 px-4 text-blue-700 font-bold">Flat Edge List</td>
                  <td className="py-2.5 px-4">Adjacency List + Min-Heap</td>
                  <td className="py-2.5 px-4">Distance Matrix 2D</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 10. REAL-WORLD APPLICATIONS ── */}
        <Section id="applications">
          <SectionTitle marker="10. PRACTICAL ENGINEERING">
            Real-World Applications
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
            <div className="p-4.5 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <h4 className="font-mono font-bold text-sm text-slate-900 mb-1.5 flex items-center gap-2">
                <span>🌐</span> Distance-Vector Routing (RIP)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                The Routing Information Protocol (RIP) uses a distributed form of Bellman-Ford.
                Each router periodically shares its routing table with direct neighbors to iteratively
                compute optimal hops.
              </p>
            </div>

            <div className="p-4.5 rounded-xl border border-slate-200 bg-white shadow-2xs">
              <h4 className="font-mono font-bold text-sm text-slate-900 mb-1.5 flex items-center gap-2">
                <span>📈</span> Currency Arbitrage Detection
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Financial markets model currency conversions as directed edges. Taking negative logarithms
                of exchange rates converts product maximization into negative-cycle detection,
                identifying risk-free profit loops.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 11. COMPREHENSIVE 25-QUESTION QUIZ (FIRST IN BOTTOM SEQUENCE) ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">Comprehensive 25-Question Quiz</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Test your comprehension across 25 curated questions covering single-source shortest paths, negative edge constraints, relaxation mechanics, time and space complexity, and negative cycle detection.
          </p>
          <Quiz />
        </Section>

        {/* ── 12. TOP INTERVIEW QUESTIONS (SECOND IN BOTTOM SEQUENCE) ── */}
        <Section id="interview">
          <SectionTitle marker="FAANG & TOP TECH PREPARATION">Top Interview Questions</SectionTitle>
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

        {/* ── 13. RECOMMENDED LEETCODE PRACTICE (THIRD IN BOTTOM SEQUENCE) ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Problems</SectionTitle>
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

        {/* ── 14. QUICK REVISION NOTES (DIRECTLY ABOVE FOOTER) ── */}
        <section
          id="revision"
          className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs"
        >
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

        {/* ── 15. BOTTOM FOOTER NAVIGATION (FINAL SECTION) ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/floyd-warshall"
            onClick={() => navigate("/floyd-warshall")}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: FLOYD-WARSHALL ALGORITHM</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/dynamic-programming"
              onClick={() => navigate("/dynamic-programming")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: DYNAMIC PROGRAMMING →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
