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

function edgeKey(u, v, directed = false) {
  if (directed) return `${u}->${v}`;
  return `${Math.min(u, v)}-${Math.max(u, v)}`;
}

/* ─────────────────────────────────────────
   3. INTERACTIVE DIJKSTRA VISUALIZER ENGINE
───────────────────────────────────────── */
const PRESET_NODES = [
  { id: 0, label: "A", x: 80, y: 70 },
  { id: 1, label: "B", x: 230, y: 50 },
  { id: 2, label: "C", x: 380, y: 70 },
  { id: 3, label: "D", x: 130, y: 190 },
  { id: 4, label: "E", x: 280, y: 200 },
  { id: 5, label: "F", x: 430, y: 180 },
];

const PRESET_EDGES = [
  { u: 0, v: 1, w: 4 },
  { u: 0, v: 3, w: 2 },
  { u: 1, v: 2, w: 5 },
  { u: 1, v: 3, w: 1 },
  { u: 1, v: 4, w: 6 },
  { u: 2, v: 4, w: 3 },
  { u: 2, v: 5, w: 2 },
  { u: 3, v: 4, w: 3 },
  { u: 4, v: 5, w: 4 },
];

function DijkstraVisualizer() {
  const [nodes, setNodes] = useState(PRESET_NODES);
  const [edges, setEdges] = useState(PRESET_EDGES);
  const [isDirected, setIsDirected] = useState(false);
  const [sourceNode, setSourceNode] = useState(0);
  const [destNode, setDestNode] = useState(5);

  // Graph manipulation states
  const [newU, setNewU] = useState(0);
  const [newV, setNewV] = useState(1);
  const [newWeight, setNewWeight] = useState(3);

  // Playback states
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1200);
  const timerRef = useRef(null);

  // Generate complete Dijkstra execution trace
  const steps = [];
  const V = nodes.length;
  const nodeIds = nodes.map((n) => n.id);

  // Adjacency structure
  const adj = {};
  nodeIds.forEach((id) => (adj[id] = []));
  edges.forEach(({ u, v, w }) => {
    if (adj[u] !== undefined && adj[v] !== undefined) {
      adj[u].push({ to: v, w });
      if (!isDirected) {
        adj[v].push({ to: u, w });
      }
    }
  });

  const dist = {};
  const prev = {};
  const finalized = new Set();
  nodeIds.forEach((id) => {
    dist[id] = Infinity;
    prev[id] = null;
  });

  if (nodeIds.includes(sourceNode)) {
    dist[sourceNode] = 0;
  }

  // Priority queue mock (storing {d, u})
  let pq = nodeIds.includes(sourceNode) ? [{ d: 0, u: sourceNode }] : [];

  steps.push({
    current: null,
    examiningEdge: null,
    candidateDist: null,
    relaxed: false,
    finalized: new Set(finalized),
    dist: { ...dist },
    prev: { ...prev },
    pq: [...pq],
    message: `Initialized Dijkstra from source ${nodes.find((n) => n.id === sourceNode)?.label ?? sourceNode}. Set dist[${nodes.find((n) => n.id === sourceNode)?.label}] = 0, all other distances = ∞.`,
    done: false,
  });

  while (pq.length > 0) {
    pq.sort((a, b) => a.d - b.d);
    const top = pq.shift();
    const { d, u } = top;

    // Check stale entry
    if (d > dist[u]) {
      steps.push({
        current: u,
        examiningEdge: null,
        candidateDist: null,
        relaxed: false,
        finalized: new Set(finalized),
        dist: { ...dist },
        prev: { ...prev },
        pq: [...pq],
        message: `Popped stale entry for vertex ${nodes.find((n) => n.id === u)?.label} with distance ${d} > dist[${nodes.find((n) => n.id === u)?.label}] (${dist[u]}). Skipping.`,
        done: false,
      });
      continue;
    }

    // Finalize u
    finalized.add(u);
    const uLabel = nodes.find((n) => n.id === u)?.label ?? u;

    steps.push({
      current: u,
      examiningEdge: null,
      candidateDist: null,
      relaxed: false,
      finalized: new Set(finalized),
      dist: { ...dist },
      prev: { ...prev },
      pq: [...pq],
      message: `Extracted vertex ${uLabel} with minimum distance ${dist[u]}. Vertex ${uLabel} is now finalized!`,
      done: false,
    });

    // Inspect neighbors
    const neighbors = adj[u] || [];
    for (const { to: v, w } of neighbors) {
      const vLabel = nodes.find((n) => n.id === v)?.label ?? v;
      const candidate = dist[u] + w;
      const canRelax = candidate < dist[v];

      steps.push({
        current: u,
        examiningEdge: { u, v, w },
        candidateDist: candidate,
        relaxed: canRelax,
        finalized: new Set(finalized),
        dist: { ...dist },
        prev: { ...prev },
        pq: [...pq],
        message: `Inspecting edge (${uLabel} → ${vLabel}, w=${w}). Candidate distance = dist[${uLabel}] (${dist[u]}) + ${w} = ${candidate}. Current dist[${vLabel}] = ${dist[v] === Infinity ? "∞" : dist[v]}. ${
          canRelax
            ? `Relaxation successful! Updating dist[${vLabel}] = ${candidate}.`
            : `No update needed (${candidate} ≥ ${dist[v] === Infinity ? "∞" : dist[v]}).`
        }`,
        done: false,
      });

      if (canRelax) {
        dist[v] = candidate;
        prev[v] = u;
        pq.push({ d: candidate, u: v });

        steps.push({
          current: u,
          examiningEdge: { u, v, w },
          candidateDist: candidate,
          relaxed: true,
          finalized: new Set(finalized),
          dist: { ...dist },
          prev: { ...prev },
          pq: [...pq],
          message: `Pushed updated pair (${candidate}, ${vLabel}) into priority queue. Predecessor prev[${vLabel}] set to ${uLabel}.`,
          done: false,
        });
      }
    }
  }

  steps.push({
    current: null,
    examiningEdge: null,
    candidateDist: null,
    relaxed: false,
    finalized: new Set(finalized),
    dist: { ...dist },
    prev: { ...prev },
    pq: [],
    message: `✓ Dijkstra execution complete! All reachable vertices from source ${nodes.find((n) => n.id === sourceNode)?.label ?? sourceNode} have been processed with optimal shortest paths.`,
    done: true,
  });

  const curr = steps[Math.min(stepIdx, steps.length - 1)];

  // Auto-play timer
  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev >= steps.length - 1) {
            setPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }
    return () => clearInterval(timerRef.current);
  }, [playing, steps.length, speed]);

  const resetAlgorithm = () => {
    setPlaying(false);
    setStepIdx(0);
  };

  const handleSourceChange = (id) => {
    setSourceNode(id);
    resetAlgorithm();
  };

  // Shortest path reconstruction
  function reconstructPath(destId) {
    const path = [];
    let cur = destId;
    while (cur !== null && cur !== undefined) {
      path.unshift(cur);
      cur = curr.prev[cur];
      if (path.length > nodes.length + 1) break; // cycle protection
    }
    return path;
  }

  const activePath = reconstructPath(destNode);
  const pathCost = curr.dist[destNode];
  const isPathValid =
    activePath.length > 0 && activePath[0] === sourceNode && pathCost !== Infinity;

  // Graph editor handlers
  const addVertex = () => {
    if (nodes.length >= 8) return;
    const nextId = Math.max(...nodes.map((n) => n.id), 0) + 1;
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const label = alphabet[nextId % alphabet.length];
    const newPositions = [
      { x: 180, y: 130 },
      { x: 330, y: 140 },
      { x: 230, y: 240 },
    ];
    const pos = newPositions[nodes.length % newPositions.length];
    setNodes([...nodes, { id: nextId, label, x: pos.x, y: pos.y }]);
    resetAlgorithm();
  };

  const removeVertex = () => {
    if (nodes.length <= 3) return;
    const target = nodes[nodes.length - 1];
    setNodes(nodes.slice(0, -1));
    setEdges(edges.filter((e) => e.u !== target.id && e.v !== target.id));
    if (sourceNode === target.id) setSourceNode(nodes[0].id);
    if (destNode === target.id) setDestNode(nodes[0].id);
    resetAlgorithm();
  };

  const addEdge = () => {
    if (newU === newV) return;
    const exists = edges.some(
      (e) =>
        (e.u === newU && e.v === newV) ||
        (!isDirected && e.u === newV && e.v === newU)
    );
    if (exists) return;
    setEdges([...edges, { u: newU, v: newV, w: Math.max(1, newWeight) }]);
    resetAlgorithm();
  };

  const removeEdge = (u, v) => {
    setEdges(
      edges.filter(
        (e) =>
          !(
            (e.u === u && e.v === v) ||
            (!isDirected && e.u === v && e.v === u)
          )
      )
    );
    resetAlgorithm();
  };

  const resetGraph = () => {
    setNodes(PRESET_NODES);
    setEdges(PRESET_EDGES);
    setIsDirected(false);
    setSourceNode(0);
    setDestNode(5);
    resetAlgorithm();
  };

  return (
    <div className="space-y-4">
      {/* Interactive Graph Builder & Parameter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono">
        {/* Source & Destination selectors */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-slate-700">Source:</span>
            <select
              value={sourceNode}
              onChange={(e) => handleSourceChange(Number(e.target.value))}
              className="bg-white border border-slate-300 rounded px-2 py-0.5 font-bold text-blue-700"
            >
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label}
                </option>
              ))}
            </select>
          </div>

          <span className="text-slate-300">|</span>

          <div className="flex items-center gap-1.5">
            <span className="font-bold text-slate-700">Target Path:</span>
            <select
              value={destNode}
              onChange={(e) => setDestNode(Number(e.target.value))}
              className="bg-white border border-slate-300 rounded px-2 py-0.5 font-bold text-emerald-700"
            >
              {nodes.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label}
                </option>
              ))}
            </select>
          </div>

          <span className="text-slate-300">|</span>

          <label className="inline-flex items-center gap-1.5 cursor-pointer font-bold text-slate-700 select-none">
            <input
              type="checkbox"
              checked={isDirected}
              onChange={(e) => {
                setIsDirected(e.target.checked);
                resetAlgorithm();
              }}
              className="rounded text-blue-600 focus:ring-0"
            />
            <span>Directed Graph</span>
          </label>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
            disabled={stepIdx === 0}
            className="cursor-pointer px-2.5 py-1 bg-white border border-slate-300 rounded font-bold hover:bg-slate-100 disabled:opacity-40"
          >
            ◀ Prev
          </button>
          <button
            type="button"
            onClick={() => setPlaying(!playing)}
            className={`cursor-pointer px-3 py-1 rounded font-bold text-white transition ${
              playing ? "bg-amber-600 hover:bg-amber-700" : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            {playing ? "⏸ Pause" : "▶ Auto Run"}
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
            disabled={stepIdx === steps.length - 1}
            className="cursor-pointer px-2.5 py-1 bg-white border border-slate-300 rounded font-bold hover:bg-slate-100 disabled:opacity-40"
          >
            Next ▶
          </button>
          <button
            type="button"
            onClick={resetAlgorithm}
            className="cursor-pointer px-2.5 py-1 bg-slate-200 text-slate-700 rounded font-bold hover:bg-slate-300"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Graph Manipulation Controls */}
      <div className="flex flex-wrap items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={addVertex}
            disabled={nodes.length >= 8}
            className="cursor-pointer px-2 py-0.5 bg-white border border-slate-300 hover:bg-slate-100 rounded font-bold disabled:opacity-40"
          >
            + Node
          </button>
          <button
            type="button"
            onClick={removeVertex}
            disabled={nodes.length <= 3}
            className="cursor-pointer px-2 py-0.5 bg-white border border-slate-300 hover:bg-slate-100 rounded font-bold disabled:opacity-40"
          >
            − Node
          </button>
        </div>

        <span className="text-slate-300">|</span>

        {/* Add Edge */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span>Edge:</span>
          <select
            value={newU}
            onChange={(e) => setNewU(Number(e.target.value))}
            className="bg-white border border-slate-300 rounded px-1.5 py-0.5"
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
          <span>{isDirected ? "→" : "↔"}</span>
          <select
            value={newV}
            onChange={(e) => setNewV(Number(e.target.value))}
            className="bg-white border border-slate-300 rounded px-1.5 py-0.5"
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
          <span>w:</span>
          <input
            type="number"
            min={1}
            max={25}
            value={newWeight}
            onChange={(e) => setNewWeight(Math.max(1, Number(e.target.value)))}
            className="w-12 bg-white border border-slate-300 rounded px-1.5 py-0.5 text-center"
          />
          <button
            type="button"
            onClick={addEdge}
            className="cursor-pointer px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-300 hover:bg-blue-100 rounded font-bold"
          >
            + Add Edge
          </button>
        </div>

        <button
          type="button"
          onClick={resetGraph}
          className="cursor-pointer ml-auto px-2 py-0.5 bg-slate-200 text-slate-700 hover:bg-slate-300 rounded font-bold"
        >
          Preset Graph
        </button>
      </div>

      {/* Main Visualizer Area */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-4 items-start">
        {/* SVG Graph Canvas */}
        <div className="bg-slate-900 rounded-xl p-3 flex justify-center items-center shadow-inner">
          <svg viewBox="0 0 520 280" className="w-full h-auto select-none max-h-[340px]">
            <defs>
              <marker
                id="arrowhead"
                viewBox="0 0 10 10"
                refX="20"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8" />
              </marker>
              <marker
                id="arrowhead-active"
                viewBox="0 0 10 10"
                refX="20"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#f59e0b" />
              </marker>
              <marker
                id="arrowhead-path"
                viewBox="0 0 10 10"
                refX="20"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981" />
              </marker>
            </defs>

            {/* Edges */}
            {edges.map((e) => {
              const uNode = nodes.find((n) => n.id === e.u);
              const vNode = nodes.find((n) => n.id === e.v);
              if (!uNode || !vNode) return null;

              const isExamining =
                curr.examiningEdge &&
                ((curr.examiningEdge.u === e.u && curr.examiningEdge.v === e.v) ||
                  (!isDirected &&
                    curr.examiningEdge.u === e.v &&
                    curr.examiningEdge.v === e.u));

              // Check if edge is part of reconstructed shortest path
              let isPathEdge = false;
              if (isPathValid) {
                for (let i = 0; i < activePath.length - 1; i++) {
                  if (
                    (activePath[i] === e.u && activePath[i + 1] === e.v) ||
                    (!isDirected &&
                      activePath[i] === e.v &&
                      activePath[i + 1] === e.u)
                  ) {
                    isPathEdge = true;
                    break;
                  }
                }
              }

              const midX = (uNode.x + vNode.x) / 2;
              const midY = (uNode.y + vNode.y) / 2;

              let strokeColor = "#334155";
              if (isPathEdge) strokeColor = "#10b981";
              else if (isExamining) strokeColor = "#f59e0b";

              return (
                <g key={`${e.u}-${e.v}`}>
                  <line
                    x1={uNode.x}
                    y1={uNode.y}
                    x2={vNode.x}
                    y2={vNode.y}
                    stroke={strokeColor}
                    strokeWidth={isPathEdge ? 3.5 : isExamining ? 3 : 1.5}
                    markerEnd={
                      isDirected
                        ? isPathEdge
                          ? "url(#arrowhead-path)"
                          : isExamining
                          ? "url(#arrowhead-active)"
                          : "url(#arrowhead)"
                        : undefined
                    }
                    className="transition-all duration-300"
                  />
                  <rect
                    x={midX - 10}
                    y={midY - 9}
                    width={20}
                    height={18}
                    rx={3}
                    fill="#0f172a"
                    stroke={strokeColor}
                    strokeWidth={1}
                  />
                  <text
                    x={midX}
                    y={midY + 4}
                    textAnchor="middle"
                    fill={isPathEdge ? "#34d399" : isExamining ? "#fbbf24" : "#94a3b8"}
                    fontSize={11}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {e.w}
                  </text>
                </g>
              );
            })}

            {/* Nodes */}
            {nodes.map((n) => {
              const isSource = n.id === sourceNode;
              const isCurrent = curr.current === n.id;
              const isFinalized = curr.finalized.has(n.id);
              const isExaminedNeighbor =
                curr.examiningEdge && curr.examiningEdge.v === n.id;
              const inPath = isPathValid && activePath.includes(n.id);

              let fillColor = "#1e293b";
              let strokeColor = "#475569";

              if (isCurrent) {
                fillColor = "#854d0e";
                strokeColor = "#facc15";
              } else if (inPath) {
                fillColor = "#065f46";
                strokeColor = "#34d399";
              } else if (isFinalized) {
                fillColor = "#064e3b";
                strokeColor = "#10b981";
              } else if (isExaminedNeighbor) {
                fillColor = "#581c87";
                strokeColor = "#c084fc";
              } else if (isSource) {
                fillColor = "#1e3a8a";
                strokeColor = "#60a5fa";
              }

              const dVal = curr.dist[n.id];
              const dText = dVal === Infinity ? "∞" : dVal;

              return (
                <g key={n.id} className="cursor-pointer" onClick={() => handleSourceChange(n.id)}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={20}
                    fill={fillColor}
                    stroke={strokeColor}
                    strokeWidth={isCurrent || inPath ? 3 : 2}
                    className="transition-all duration-300"
                  />
                  <text
                    x={n.x}
                    y={n.y - 2}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize={13}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {n.label}
                  </text>
                  {/* Distance badge below node */}
                  <rect
                    x={n.x - 14}
                    y={n.y + 7}
                    width={28}
                    height={14}
                    rx={3}
                    fill="#0f172a"
                    stroke={strokeColor}
                    strokeWidth={1}
                  />
                  <text
                    x={n.x}
                    y={n.y + 17}
                    textAnchor="middle"
                    fill={isFinalized ? "#34d399" : "#fbbf24"}
                    fontSize={9}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    d={dText}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* State Panel: Distance Table & Priority Queue */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="font-bold text-slate-800">
              Step {stepIdx + 1} / {steps.length}
            </span>
            <span className="font-bold text-blue-700">
              Source: {nodes.find((n) => n.id === sourceNode)?.label}
            </span>
          </div>

          <p className="text-slate-800 font-sans leading-relaxed text-xs bg-white p-2.5 rounded border border-slate-200">
            {curr.message}
          </p>

          {/* Distance Table */}
          <div>
            <span className="text-slate-600 font-bold block mb-1.5">Distance Array State:</span>
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-center text-[11px]">
                <thead className="bg-slate-100 text-slate-600">
                  <tr>
                    <th className="p-1.5 border-b border-slate-200">Node</th>
                    <th className="p-1.5 border-b border-slate-200">dist[]</th>
                    <th className="p-1.5 border-b border-slate-200">prev[]</th>
                    <th className="p-1.5 border-b border-slate-200">Finalized?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {nodes.map((n) => {
                    const dVal = curr.dist[n.id];
                    const pVal = curr.prev[n.id];
                    const pLabel = pVal !== null ? nodes.find((x) => x.id === pVal)?.label : "—";
                    const isFin = curr.finalized.has(n.id);
                    const isCur = curr.current === n.id;

                    return (
                      <tr
                        key={n.id}
                        className={
                          isCur
                            ? "bg-amber-50/70 font-bold"
                            : isFin
                            ? "bg-emerald-50/50"
                            : "bg-white"
                        }
                      >
                        <td className="p-1.5 font-bold text-slate-900">{n.label}</td>
                        <td className="p-1.5 font-mono text-blue-700 font-bold">
                          {dVal === Infinity ? "∞" : dVal}
                        </td>
                        <td className="p-1.5 text-slate-600">{pLabel}</td>
                        <td className="p-1.5">
                          {isFin ? (
                            <span className="text-emerald-700 font-bold">✓ Yes</span>
                          ) : (
                            <span className="text-slate-400">No</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Priority Queue State */}
          <div>
            <span className="text-slate-600 font-bold block mb-1">
              Priority Queue Min-Heap (dist, vertex):
            </span>
            <div className="flex flex-wrap gap-1.5 min-h-7 items-center">
              {curr.pq.length === 0 ? (
                <span className="text-slate-400 italic text-[11px]">[ Empty PQ ]</span>
              ) : (
                curr.pq.map((item, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] ${
                      idx === 0
                        ? "bg-amber-100 text-amber-900 border-amber-300 font-bold"
                        : "bg-white text-slate-700 border-slate-200"
                    }`}
                  >
                    ({item.d},{" "}
                    {nodes.find((n) => n.id === item.u)?.label ?? item.u})
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Shortest Path Reconstruction Output */}
          <div className="pt-2 border-t border-slate-200">
            <span className="text-slate-600 font-bold block mb-1">Reconstructed Shortest Path:</span>
            {isPathValid ? (
              <div className="p-2 bg-emerald-50 border border-emerald-200 rounded text-emerald-900">
                <span className="font-bold">
                  {activePath
                    .map((id) => nodes.find((n) => n.id === id)?.label ?? id)
                    .join(" → ")}
                </span>
                <span className="ml-2 font-mono text-xs">(Total Cost = {pathCost})</span>
              </div>
            ) : (
              <span className="text-slate-500 italic text-[11px]">
                {pathCost === Infinity
                  ? `Node ${nodes.find((n) => n.id === destNode)?.label} is unreachable from source.`
                  : "Complete execution to finalize shortest path."}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   4. 25-QUESTION COMPREHENSIVE QUIZ
───────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    q: "What fundamental algorithmic problem does Dijkstra's algorithm solve?",
    options: [
      "All-pairs shortest paths on arbitrary directed graphs",
      "Single-Source Shortest Path (SSSP) on graphs with non-negative edge weights",
      "Minimum Spanning Tree (MST) on undirected weighted graphs",
      "Topological linear ordering on Directed Acyclic Graphs",
    ],
    answer: 1,
    explanation:
      "Dijkstra solves the Single-Source Shortest Path (SSSP) problem, finding the minimal distance from a source vertex to every other vertex in a graph with non-negative edge weights.",
  },
  {
    q: "Why does Dijkstra's algorithm fail when negative edge weights are present?",
    options: [
      "Negative weights cause priority queues to throw runtime exceptions",
      "The greedy property fails because a finalized node's distance could be decreased later via a negative edge",
      "The graph ceases to be connected",
      "Adjacency lists cannot store negative integers",
    ],
    answer: 1,
    explanation:
      "Dijkstra assumes that once a vertex with the minimum tentative distance is popped, its distance is final. A negative edge encountered later could produce an even shorter path, violating this greedy premise.",
  },
  {
    q: "What is the core relaxation operation for an edge u → v with weight w(u, v)?",
    options: [
      "dist[v] = dist[u] - w(u, v)",
      "dist[v] = min(dist[v], dist[u] + w(u, v))",
      "dist[u] = dist[v] + w(u, v)",
      "dist[v] = max(dist[v], dist[u] + w(u, v))",
    ],
    answer: 1,
    explanation:
      "Relaxation checks if reaching vertex v via vertex u yields a shorter path than the currently recorded dist[v], updating dist[v] = min(dist[v], dist[u] + w(u, v)).",
  },
  {
    q: "What is the time complexity of Dijkstra using an adjacency list and binary min-heap?",
    options: [
      "O(V²)",
      "O((V + E) log V)",
      "O(V · E)",
      "O(V³)",
    ],
    answer: 1,
    explanation:
      "Each vertex is extracted from the min-heap at most once (V · log V) and each edge may trigger at most one relaxation and heap insertion (E · log V), yielding O((V + E) log V).",
  },
  {
    q: "When is Dijkstra's O(V²) adjacency matrix implementation asymptotically preferable to a binary heap?",
    options: [
      "On very sparse trees where E ≈ V",
      "On complete dense graphs where E ≈ V²",
      "On graphs with disconnected components",
      "On bipartite graphs",
    ],
    answer: 1,
    explanation:
      "On dense graphs where E ≈ V², O((V + V²) log V) = O(V² log V), which is slower than the array-based O(V²) implementation that avoids heap overhead.",
  },
  {
    q: "What initial distance values are assigned at the beginning of Dijkstra's algorithm?",
    options: [
      "dist[source] = 0, dist[v] = ∞ for all other vertices v",
      "dist[v] = 0 for all vertices",
      "dist[v] = -1 for all vertices",
      "dist[source] = 1, dist[v] = 0 for all other vertices v",
    ],
    answer: 0,
    explanation:
      "The source has distance 0 to reach itself. All other vertices start at ∞ so that any discovered valid path will immediately improve their tentative distance.",
  },
  {
    q: "Why is the check 'if (d > dist[u]) continue;' essential in standard C++ priority queue implementations?",
    options: [
      "It prevents division by zero errors",
      "It skips stale, outdated duplicate entries created by earlier relaxations",
      "It checks for negative weight cycles",
      "It resets the visited boolean array",
    ],
    answer: 1,
    explanation:
      "Since C++ std::priority_queue does not support decrease-key, we insert a new (distance, vertex) pair upon each relaxation. The check skips older, suboptimal pairs when they eventually pop.",
  },
  {
    q: "Which algorithm should be chosen instead of Dijkstra when a graph contains negative edge weights?",
    options: [
      "Prim's Algorithm",
      "Kruskal's Algorithm",
      "Bellman-Ford Algorithm",
      "Breadth-First Search",
    ],
    answer: 2,
    explanation:
      "Bellman-Ford handles negative edge weights correctly in O(V · E) time and can also detect negative-weight cycles.",
  },
  {
    q: "How is the actual shortest path reconstructed from source to destination after Dijkstra completes?",
    options: [
      "By running Depth-First Search on the original graph",
      "By following the predecessor array prev[] backwards from destination to source",
      "By sorting the distance array in ascending order",
      "By calculating the sum of in-degrees",
    ],
    answer: 1,
    explanation:
      "The prev[v] array records the vertex through which v was last relaxed. Tracing prev[] backwards from the destination to the source recovers the exact shortest path.",
  },
  {
    q: "How does Dijkstra differ from Breadth-First Search (BFS)?",
    options: [
      "BFS works on weighted graphs; Dijkstra only works on unweighted graphs",
      "BFS uses a FIFO queue for unweighted shortest paths; Dijkstra uses a Min-Heap for general non-negative weighted shortest paths",
      "Dijkstra has O(V + E) runtime; BFS has O(V²)",
      "BFS handles negative weights; Dijkstra does not",
    ],
    answer: 1,
    explanation:
      "BFS finds shortest paths in unweighted graphs in O(V + E) using a FIFO queue. Dijkstra generalizes this to arbitrary non-negative edge weights using a priority queue.",
  },
  {
    q: "What happens if a vertex v is completely unreachable from the chosen source node?",
    options: [
      "The algorithm throws a runtime exception",
      "dist[v] remains ∞ and prev[v] remains null",
      "dist[v] defaults to 0",
      "The priority queue enters an infinite loop",
    ],
    answer: 1,
    explanation:
      "Unreachable vertices are never relaxed; their distances remain at the initial value of ∞ and their predecessors remain null.",
  },
  {
    q: "Can Dijkstra's algorithm terminate early if only the shortest path to a single target T is needed?",
    options: [
      "No, Dijkstra must always process every vertex in the graph",
      "Yes, as soon as target vertex T is popped from the priority queue, dist[T] is guaranteed optimal",
      "Yes, as soon as T is first relaxed and pushed into the queue",
      "Only if all edge weights are equal to 1",
    ],
    answer: 1,
    explanation:
      "Because edge weights are non-negative, the moment target T is extracted from the min-heap, its tentative distance is guaranteed to be its globally optimal shortest distance.",
  },
  {
    q: "Does Dijkstra's algorithm work on directed graphs (digraphs)?",
    options: [
      "No, only on undirected graphs",
      "Yes, it works identically on directed and undirected graphs as long as edge weights are non-negative",
      "Only if the directed graph is acyclic (DAG)",
      "Only if in-degrees equal out-degrees",
    ],
    answer: 1,
    explanation:
      "Dijkstra operates seamlessly on both directed and undirected graphs; in directed graphs, relaxations merely follow the directed orientation of each edge.",
  },
  {
    q: "Which real-world internet protocol directly uses Dijkstra's algorithm to compute routing tables?",
    options: [
      "Border Gateway Protocol (BGP)",
      "Open Shortest Path First (OSPF)",
      "Hypertext Transfer Protocol (HTTP)",
      "Domain Name System (DNS)",
    ],
    answer: 1,
    explanation:
      "OSPF is a link-state routing protocol where routers maintain a synchronized network topology graph and run Dijkstra to determine optimal packet forwarding paths.",
  },
  {
    q: "What is the theoretical time complexity of Dijkstra when implemented with a Fibonacci Heap?",
    options: [
      "O(V²)",
      "O(E + V log V)",
      "O(V · E)",
      "O(E log E)",
    ],
    answer: 1,
    explanation:
      "A Fibonacci Heap supports decrease-key in O(1) amortized time, yielding an optimal theoretical bound of O(E + V log V).",
  },
  {
    q: "What is the primary difference between a Minimum Spanning Tree (MST) and a Shortest Path Tree (SPT)?",
    options: [
      "An MST minimizes the total weight of all edges connecting all nodes; an SPT minimizes path distances from a single source",
      "MST only works on directed graphs; SPT works on undirected graphs",
      "MST allows negative weights; SPT never does",
      "There is no difference; an MST is always an SPT",
    ],
    answer: 0,
    explanation:
      "MST minimizes global infrastructure cost across the entire network (min Σ w). SPT minimizes individual path latency from one designated source vertex to each node.",
  },
  {
    q: "If an undirected graph has edge weights all equal to 7, which algorithm is fastest to find shortest paths?",
    options: [
      "Dijkstra with a Min-Heap — O((V + E) log V)",
      "Breadth-First Search (BFS) — O(V + E)",
      "Bellman-Ford — O(V · E)",
      "Floyd-Warshall — O(V³)",
    ],
    answer: 1,
    explanation:
      "When all edge weights are uniform/constant, a simple FIFO queue (BFS) solves single-source shortest paths in optimal O(V + E) time without any heap overhead.",
  },
  {
    q: "What happens if Dijkstra is executed on a graph containing a negative weight cycle?",
    options: [
      "It reliably detects the cycle and returns false",
      "It can loop infinitely if re-visitation is allowed, or produce incorrect sub-optimal distances",
      "It automatically converts all negative weights to positive",
      "It calculates the correct longest path",
    ],
    answer: 1,
    explanation:
      "Dijkstra cannot handle negative cycles; paths through the cycle can decrease distances indefinitely, violating the greedy assumption.",
  },
  {
    q: "In A* Search, how is Dijkstra's algorithm extended?",
    options: [
      "By using a maximum-heap instead of a min-heap",
      "By adding an admissible heuristic function h(n) to prioritize nodes closer to the destination",
      "By allowing negative edge weights",
      "By removing edge relaxation",
    ],
    answer: 1,
    explanation:
      "A* extends Dijkstra by evaluating f(n) = g(n) + h(n), where g(n) is the exact distance from source and h(n) is an admissible heuristic estimate to the goal.",
  },
  {
    q: "What is the auxiliary space complexity of Dijkstra's algorithm?",
    options: [
      "O(1)",
      "O(V)",
      "O(V + E)",
      "O(V²)",
    ],
    answer: 2,
    explanation:
      "Space is O(V) for the dist[] and prev[] arrays, and up to O(E) for entries stored in the priority queue, yielding O(V + E) total space.",
  },
  {
    q: "What does it mean if two different paths from source S to vertex V have identical minimum length?",
    options: [
      "The graph is invalid",
      "Multiple valid shortest paths exist; Dijkstra will discover one of them depending on tie-breaking in the priority queue",
      "Dijkstra will fail to terminate",
      "The shortest path cannot be reconstructed",
    ],
    answer: 1,
    explanation:
      "Ties are completely legal in graphs; both paths are globally optimal and Dijkstra will select one valid shortest path based on heap tie-breaking.",
  },
  {
    q: "Can edge weights in Dijkstra be zero (w(u, v) = 0)?",
    options: [
      "No, zero weights cause infinite loops",
      "Yes, non-negative means w(u, v) ≥ 0, so zero-weight edges are handled correctly",
      "Only if the graph is bipartite",
      "Only if the graph is a DAG",
    ],
    answer: 1,
    explanation:
      "Zero-weight edges are non-negative (w ≥ 0) and satisfy the condition; Dijkstra processes them correctly without any modification.",
  },
  {
    q: "Which C++ STL container is standardly used to implement the priority queue in Dijkstra?",
    options: [
      "std::queue<int>",
      "std::priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>>",
      "std::set<pair<int, int>>",
      "std::stack<pair<int, int>>",
    ],
    answer: 1,
    explanation:
      "By default, std::priority_queue is a max-heap. Passing greater<pair<int, int>> configures it as a min-heap where the smallest distance pair is at the top.",
  },
  {
    q: "What is the diameter of a Shortest Path Tree formed by Dijkstra?",
    options: [
      "Always equal to V − 1",
      "At most V − 1 edges on any simple branch from the source",
      "Always equal to the chromatic number of G",
      "Bounded by O(log V)",
    ],
    answer: 1,
    explanation:
      "In a graph of V vertices, any simple path without cycles contains at most V − 1 edges.",
  },
  {
    q: "If you add a positive constant C to every edge weight in a graph, does the shortest path between two nodes always remain the same?",
    options: [
      "Yes, the relative ordering of path lengths never changes",
      "No, paths with more edges are penalized more heavily by adding C to every edge",
      "Only if C is an integer",
      "Yes, as long as C < 100",
    ],
    answer: 1,
    explanation:
      "Adding C to every edge adds k · C to a path of k edges. A path with more edges accumulates more added weight, which can cause a path with fewer edges to become shorter!",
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
            ? "Outstanding! You have mastered Dijkstra's algorithm, priority queues, edge relaxation invariants, non-negative weight constraints, and complexity bounds."
            : pct >= 50
            ? "Solid effort! Review edge relaxation, decrease-key mechanisms, and negative weight counterexamples to solidify your understanding."
            : "Keep practicing! Review the interactive visualizer, relaxation formulas, and implementation code above."}
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-black font-mono"
        >
          <span>↺ Retake Dijkstra Quiz</span>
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
            <span>{current + 1 === QUIZ_QUESTIONS.length ? "Finish Quiz →" : "Next Question →"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   5. INTERVIEW QUESTIONS (TWO COLUMN)
───────────────────────────────────────── */
const INTERVIEW_QUESTIONS = [
  {
    num: 1,
    title: "What is Dijkstra's algorithm and what problem does it solve?",
    answer:
      "Dijkstra's algorithm is a greedy graph search algorithm that finds the shortest path from a single source vertex to every other vertex in a weighted graph with non-negative edge weights.",
  },
  {
    num: 2,
    title: "Network Delay Time",
    slug: "network-delay-time",
    isLeetCode: true,
  },
  {
    num: 3,
    title: "Why does Dijkstra's algorithm fail with negative edge weights?",
    answer:
      "Dijkstra greedily marks a vertex as finalized once it is popped from the min-heap, assuming its distance cannot be reduced further. A negative edge encountered later could provide an even shorter path to that finalized vertex, violating this assumption.",
  },
  {
    num: 4,
    title: "Cheapest Flights Within K Stops",
    slug: "cheapest-flights-within-k-stops",
    isLeetCode: true,
  },
  {
    num: 5,
    title: "What is edge relaxation and what is its mathematical formula?",
    answer:
      "Relaxation checks if reaching destination vertex v through intermediate vertex u improves upon the current best known distance dist[v]. Formula: dist[v] = min(dist[v], dist[u] + w(u, v)). If updated, prev[v] = u.",
  },
  {
    num: 6,
    title: "Path With Minimum Effort",
    slug: "path-with-minimum-effort",
    isLeetCode: true,
  },
  {
    num: 7,
    title: "Why is a min-heap priority queue used instead of a simple FIFO queue?",
    answer:
      "In weighted graphs, the vertex reached in the fewest edges is not necessarily the vertex with the lowest total path weight. A min-heap always pops the vertex with the smallest cumulative path distance, preserving greedy optimality.",
  },
  {
    num: 8,
    title: "Swim in Rising Water",
    slug: "swim-in-rising-water",
    isLeetCode: true,
  },
  {
    num: 9,
    title: "Why is the check 'if (d > dist[u]) continue;' necessary in C++?",
    answer:
      "C++ std::priority_queue does not support decrease-key. When an edge is relaxed, a duplicate pair with a shorter distance is pushed into the heap. The stale check ensures outdated pairs are skipped when popped later.",
  },
  {
    num: 10,
    title: "Path with Maximum Probability",
    slug: "path-with-maximum-probability",
    isLeetCode: true,
  },
  {
    num: 11,
    title: "How does Dijkstra compare with Bellman-Ford and Floyd-Warshall?",
    answer:
      "Dijkstra solves SSSP in O((V + E) log V) for non-negative weights. Bellman-Ford solves SSSP in O(V · E) and supports negative weights and cycles. Floyd-Warshall solves all-pairs shortest paths in O(V³) via dynamic programming.",
  },
  {
    num: 12,
    title: "Number of Ways to Arrive at Destination",
    slug: "number-of-ways-to-arrive-at-destination",
    isLeetCode: true,
  },
  {
    num: 13,
    title: "How do you reconstruct the actual shortest path after Dijkstra runs?",
    answer:
      "Maintain a predecessor array prev[]. Whenever dist[v] is relaxed through u, set prev[v] = u. After termination, backtrack from the destination vertex using prev[] until reaching the source.",
  },
  {
    num: 14,
    title: "Can Dijkstra's algorithm handle edge weights equal to zero?",
    answer:
      "Yes. Non-negative means w ≥ 0. Zero-weight edges add 0 to cumulative distance, so the greedy condition that path lengths never decrease remains intact.",
  },
  {
    num: 15,
    title: "What happens if you add a uniform constant C to all edge weights?",
    answer:
      "Shortest paths can change! A path with more edges accumulates more added weight (k · C) than a path with fewer edges, which can cause an alternate path with fewer hops to become shorter.",
  },
  {
    num: 16,
    title: "What is the difference between Dijkstra and A* Search?",
    answer:
      "A* Search guides Dijkstra's exploration toward a specific goal using a heuristic estimate h(n). Nodes are ordered by f(n) = g(n) + h(n) rather than g(n) alone, drastically pruning the search space in pathfinding.",
  },
];

/* ─────────────────────────────────────────
   6. VERIFIED LEETCODE PROBLEMS
───────────────────────────────────────── */
const LEETCODE_DATA = [
  {
    num: 743,
    title: "Network Delay Time",
    diff: "Medium",
    tag: "Standard SSSP",
    slug: "network-delay-time",
  },
  {
    num: 787,
    title: "Cheapest Flights Within K Stops",
    diff: "Medium",
    tag: "Modified Dijkstra / Bellman-Ford",
    slug: "cheapest-flights-within-k-stops",
  },
  {
    num: 1631,
    title: "Path With Minimum Effort",
    diff: "Medium",
    tag: "Grid Dijkstra",
    slug: "path-with-minimum-effort",
  },
  {
    num: 778,
    title: "Swim in Rising Water",
    diff: "Hard",
    tag: "Dijkstra / Binary Search",
    slug: "swim-in-rising-water",
  },
  {
    num: 1514,
    title: "Path with Maximum Probability",
    diff: "Medium",
    tag: "Max-Heap Dijkstra",
    slug: "path-with-maximum-probability",
  },
  {
    num: 1976,
    title: "Number of Ways to Arrive at Destination",
    diff: "Medium",
    tag: "Dijkstra + Combinatorics",
    slug: "number-of-ways-to-arrive-at-destination",
  },
];

/* ─────────────────────────────────────────
   7. QUICK REVISION CHEATSHEET DATA
───────────────────────────────────────── */
const REVISION_DATA = [
  "Dijkstra solves Single-Source Shortest Path (SSSP) on weighted directed/undirected graphs.",
  "Strict Requirement: All edge weights must be non-negative (w(u, v) ≥ 0).",
  "Relaxation formula: dist[v] = min(dist[v], dist[u] + w(u, v)). Updates prev[v] = u.",
  "Initialization: dist[source] = 0, dist[v] = ∞ for all other vertices.",
  "Greedy choice: Extracts unfinalized vertex with minimal tentative distance from min-heap.",
  "Binary Min-Heap Time Complexity: O((V + E) log V). Space: O(V + E).",
  "Adjacency Matrix Time Complexity: O(V²), optimal for dense graphs where E ≈ V².",
  "Negative weights require Bellman-Ford (O(VE)) to avoid greedy premature finalization.",
  "Skip stale heap entries: 'if (d > dist[u]) continue;' prevents redundant neighbor scans.",
  "Reconstruct shortest path by following prev[] backwards from target to source.",
  "Uniform edge weights: BFS in O(V + E) outperforms Dijkstra by avoiding heap overhead.",
  "Adding a constant C to all edges alters shortest paths because longer hop paths accumulate more cost.",
];

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Fundamentals", "#fundamentals"],
  ["Relaxation", "#relaxation"],
  ["Interactive Visualizer", "#visualizer"],
  ["Step Engine", "#steps"],
  ["Why Greedy Works", "#why-greedy"],
  ["Negative Edges", "#negative-edges"],
  ["Algorithm Comparison", "#comparison"],
  ["Complexity Analysis", "#complexity"],
  ["C++ Implementation", "#cpp-code"],
  ["Common Mistakes", "#mistakes"],
  ["Applications", "#applications"],
  ["Quiz", "#quiz"],
  ["Interview Questions", "#interview"],
  ["LeetCode Problems", "#leetcode"],
  ["Quick Revision", "#revision"],
];

/* ─────────────────────────────────────────
   8. MAIN DIJKSTRA COMPONENT
───────────────────────────────────────── */
export default function Dkst() {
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
            <SectionMarker>GRAPH ALGORITHMS · SINGLE-SOURCE SHORTEST PATH</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 16
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-4">
            Dijkstra's Algorithm
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed mb-6">
            <span className="text-blue-700 font-bold">Dijkstra's Algorithm</span> is the foundational greedy
            method for finding the shortest paths from a single starting vertex to all other vertices in a
            weighted graph with <span className="text-slate-900 font-bold">non-negative edge weights</span>.
            It powers global GPS navigation, autonomous vehicle routing, internet OSPF packet forwarding,
            and game AI pathfinding.
          </p>

          <div className="border-l-2 border-blue-600 pl-4 py-1.5 mb-6">
            <span className="text-blue-700 uppercase tracking-wider text-[11px] font-mono block font-bold mb-0.5">
              Core Mathematical Invariant
            </span>
            <p className="font-mono text-xs sm:text-sm text-slate-900 font-semibold">
              G = (V, E) | Non-Negative Weights: w(u, v) ≥ 0 | dist[v] = min(dist[v], dist[u] + w(u, v)) | Complexity: O((V + E) log V)
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
            {[
              ["Problem Type", "Single-Source Shortest Path", "blue"],
              ["Time Complexity", "O((V + E) log V)", "green"],
              ["Space Complexity", "O(V + E)", "purple"],
              ["Edge Weight Rule", "w(u, v) ≥ 0 Required", "yellow"],
              ["Data Structure", "Min-Heap Priority Queue", "red"],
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

        {/* ── 01. DIJKSTRA FUNDAMENTALS ── */}
        <Section id="fundamentals">
          <SectionTitle marker="FOUNDATIONS">01. What is Dijkstra's Algorithm?</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Given a weighted graph <code>G = (V, E)</code> and a designated source vertex <code>s</code>,
              Dijkstra's algorithm computes the minimum distance and predecessor path from <code>s</code> to
              every reachable vertex in the graph.
            </p>

            <div className="space-y-3 text-slate-700 text-sm sm:text-base pt-1">
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">01.</span>
                <p>
                  <strong>Single-Source Shortest Path (SSSP):</strong> Computes shortest paths from one root
                  source node to all <code>V</code> vertices simultaneously, producing a Shortest Path Tree.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">02.</span>
                <p>
                  <strong>Non-Negative Edge Weight Invariant:</strong> Every edge must have weight{" "}
                  <code>w(u, v) ≥ 0</code>. Negative edges invalidate Dijkstra's greedy finalization premise.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">03.</span>
                <p>
                  <strong>Greedy Frontier Expansion:</strong> At each step, the algorithm extracts the unvisited
                  vertex with the smallest tentative distance, marks it finalized, and relaxes its outgoing edges.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">04.</span>
                <p>
                  <strong>Priority Queue Acceleration:</strong> Using a binary min-heap reduces the vertex lookup
                  cost from linear <code>O(V)</code> to logarithmic <code>O(log V)</code>.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 02. RELAXATION FORMULA & MECHANISM ── */}
        <Section id="relaxation">
          <SectionTitle marker="CORE ATOMIC OPERATION">02. Edge Relaxation Explained</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              <strong>Relaxation</strong> is the fundamental update operation of shortest-path algorithms.
              When inspecting an edge connecting vertex <code>u</code> to vertex <code>v</code> with weight{" "}
              <code>w(u, v)</code>, we check whether routing through <code>u</code> provides a shorter total
              path to <code>v</code> than the best distance currently known:
            </p>

            <FormulaVariables
              vars={[
                ["dist[u]", "Current shortest known distance from source to vertex u"],
                ["w(u, v)", "Non-negative numeric weight of the directed or undirected edge u → v"],
                ["dist[v]", "Current tentative distance from source to vertex v"],
                ["prev[v]", "Predecessor node of vertex v on the current shortest path"],
              ]}
            />

            <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              dist[v] = min(dist[v], dist[u] + w(u, v))
            </p>

            {/* Step-by-step Relaxation Breakdown */}
            <div className="space-y-3 text-slate-700 text-sm sm:text-base pt-1">
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">01.</span>
                <p>
                  <strong>Current Distance:</strong> Retrieve the finalized or tentative distance to{" "}
                  <code>u</code>: <code>dist[u]</code>.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">02.</span>
                <p>
                  <strong>Calculate Candidate:</strong> Compute the candidate path cost to <code>v</code>:{" "}
                  <code>candidate = dist[u] + w(u, v)</code>.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">03.</span>
                <p>
                  <strong>Compare &amp; Update:</strong> If <code>candidate &lt; dist[v]</code>, update{" "}
                  <code>dist[v] = candidate</code> and set <code>prev[v] = u</code>. Push{" "}
                  <code>(candidate, v)</code> into the Min-Heap.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 03. INTERACTIVE DIJKSTRA VISUALIZER ── */}
        <Section id="visualizer">
          <SectionTitle marker="INTERACTIVE ENGINE">03. Interactive Dijkstra Visualizer</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Experiment with Dijkstra on the live graph below. Add or remove vertices and weighted edges,
              choose any starting source node, select a target destination for path reconstruction, and step
              through edge relaxations and priority queue extractions in real time:
            </p>

            <DijkstraVisualizer />
          </div>
        </Section>

        {/* ── 04. STEP-BY-STEP ALGORITHM ── */}
        <Section id="steps">
          <SectionTitle marker="ALGORITHM SPECIFICATION">04. Step-by-Step Algorithm Walkthrough</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Dijkstra executes a systematic greedy cycle across all reachable vertices:
            </p>

            <div className="space-y-2 text-slate-700 text-sm sm:text-base font-medium">
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">01.</span>
                <span>
                  <strong>Initialize:</strong> Set <code>dist[source] = 0</code> and <code>dist[v] = ∞</code>{" "}
                  for all other vertices. Insert <code>(0, source)</code> into the Min-Heap priority queue.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">02.</span>
                <span>
                  <strong>Extract Minimum:</strong> Pop the pair <code>(d, u)</code> with the smallest distance
                  from the priority queue.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">03.</span>
                <span>
                  <strong>Filter Stale Entries:</strong> If <code>d &gt; dist[u]</code>, discard this entry
                  immediately because a shorter path to <code>u</code> was already processed.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">04.</span>
                <span>
                  <strong>Finalize Vertex:</strong> Mark vertex <code>u</code> as finalized. Its shortest path
                  from the source is now immutable.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">05.</span>
                <span>
                  <strong>Relax Neighbors:</strong> For every neighbor <code>v</code> of <code>u</code>, check
                  if <code>dist[u] + w(u, v) &lt; dist[v]</code>. If true, update <code>dist[v]</code> and{" "}
                  <code>prev[v] = u</code>, then push <code>(dist[v], v)</code> into the Min-Heap.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">06.</span>
                <span>
                  <strong>Repeat:</strong> Continue until the priority queue is empty or all reachable vertices
                  are finalized.
                </span>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 05. WHY GREEDY CHOICE WORKS ── */}
        <Section id="why-greedy">
          <SectionTitle marker="MATHEMATICAL CORRECTNESS">05. Why the Greedy Choice Works</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Why can Dijkstra permanently finalize a vertex distance without ever backtracking?
            </p>
            <p>
              Suppose vertex <code>u</code> is the unvisited vertex with the minimum tentative distance{" "}
              <code>dist[u]</code>. Could there exist some other unvisited path from the source that reaches{" "}
              <code>u</code> with an even smaller distance?
            </p>
            <p>
              Any alternative path from source to <code>u</code> must leave the set of finalized vertices via
              some crossing edge to an unvisited vertex <code>x</code>. Because all edge weights are{" "}
              <strong>non-negative</strong> (<code>w ≥ 0</code>), the distance to <code>x</code> is already{" "}
              <code>dist[x] ≥ dist[u]</code>. Since further edges along that path only add non-negative costs,
              any path through <code>x</code> must have length <code>≥ dist[x] ≥ dist[u]</code>.
            </p>
            <p>
              Therefore, no future route can ever beat <code>dist[u]</code>, guaranteeing that the greedy
              selection is globally optimal!
            </p>
          </div>
        </Section>

        {/* ── 06. NEGATIVE EDGE WARNING ── */}
        <Section id="negative-edges">
          <SectionTitle marker="THE NEGATIVE WEIGHT TRAP">06. Why Negative Edges Break Dijkstra</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Dijkstra's greedy proof collapses the moment negative edge weights are introduced.
              Consider the following counterexample:
            </p>

            <div className="w-full max-w-md mx-auto p-4 bg-slate-50 rounded-xl border border-slate-200 text-center my-4">
              <svg viewBox="0 0 280 140" className="w-full h-auto">
                {/* Edge A -> B (weight 3) */}
                <line x1={40} y1={70} x2={140} y2={30} stroke="#3b82f6" strokeWidth={2} />
                <text x={85} y={42} fill="#1d4ed8" fontSize={11} fontWeight="bold" fontFamily="monospace">
                  w = 3
                </text>

                {/* Edge A -> C (weight 5) */}
                <line x1={40} y1={70} x2={140} y2={110} stroke="#3b82f6" strokeWidth={2} />
                <text x={85} y={105} fill="#1d4ed8" fontSize={11} fontWeight="bold" fontFamily="monospace">
                  w = 5
                </text>

                {/* Edge C -> B (weight -4) */}
                <line x1={140} y1={110} x2={140} y2={30} stroke="#ef4444" strokeWidth={2.5} />
                <text x={160} y={75} fill="#dc2626" fontSize={11} fontWeight="bold" fontFamily="monospace">
                  w = −4
                </text>

                {/* Nodes A, B, C */}
                <g>
                  <circle cx={40} cy={70} r={16} fill="#ffffff" stroke="#1d4ed8" strokeWidth={2} />
                  <text x={40} y={74} textAnchor="middle" fontSize={12} fontWeight="bold" fontFamily="monospace">
                    A
                  </text>
                </g>
                <g>
                  <circle cx={140} cy={30} r={16} fill="#ffffff" stroke="#059669" strokeWidth={2} />
                  <text x={140} y={34} textAnchor="middle" fontSize={12} fontWeight="bold" fontFamily="monospace">
                    B
                  </text>
                </g>
                <g>
                  <circle cx={140} cy={110} r={16} fill="#ffffff" stroke="#d97706" strokeWidth={2} />
                  <text x={140} y={114} textAnchor="middle" fontSize={12} fontWeight="bold" fontFamily="monospace">
                    C
                  </text>
                </g>
              </svg>
              <span className="text-[11px] font-mono text-slate-500 block mt-2">
                Counterexample: Direct A → B (w=3) vs Path A → C → B (cost: 5 + (−4) = 1)
              </span>
            </div>

            <div className="border-l-2 border-rose-500 pl-4 py-1.5 text-xs sm:text-sm text-slate-700">
              <strong className="font-mono text-rose-900 block">Failure Mechanism:</strong>
              Dijkstra compares <code>dist[B] = 3</code> with <code>dist[C] = 5</code>. It greedily pops{" "}
              <code>B</code> and finalizes it with distance 3. However, the true shortest path is{" "}
              <code>A → C → B</code> with total cost <code>5 + (−4) = 1</code>! Because Dijkstra never revisits
              finalized nodes, it terminates with an incorrect answer. Use <strong>Bellman-Ford</strong> for graphs
              with negative weights.
            </div>
          </div>
        </Section>

        {/* ── 07. ALGORITHM COMPARISON ── */}
        <Section id="comparison">
          <SectionTitle marker="DECISION MATRIX">07. Shortest Path Algorithm Comparison</SectionTitle>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse font-mono">
              <thead>
                <tr className="border-b-2 border-slate-300 bg-slate-100 text-slate-700">
                  <th className="p-3">Algorithm</th>
                  <th className="p-3">Problem Type</th>
                  <th className="p-3">Negative Weights?</th>
                  <th className="p-3">Time Complexity</th>
                  <th className="p-3">Optimal Use Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">BFS</td>
                  <td className="p-3 text-slate-700">SSSP (Unweighted)</td>
                  <td className="p-3 text-slate-500">N/A (Uniform = 1)</td>
                  <td className="p-3 text-emerald-700 font-bold">O(V + E)</td>
                  <td className="p-3 text-slate-600">Unweighted graphs, minimum hop count</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-blue-700">Dijkstra (Heap)</td>
                  <td className="p-3 text-slate-700">SSSP (Weighted)</td>
                  <td className="p-3 text-rose-600 font-bold">❌ No (w ≥ 0 only)</td>
                  <td className="p-3 text-blue-700 font-bold">O((V + E) log V)</td>
                  <td className="p-3 text-slate-600">Standard non-negative SSSP, GPS, network routing</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">Bellman-Ford</td>
                  <td className="p-3 text-slate-700">SSSP (Weighted)</td>
                  <td className="p-3 text-emerald-700 font-bold">✓ Yes (Detects cycles)</td>
                  <td className="p-3 text-amber-700 font-bold">O(V · E)</td>
                  <td className="p-3 text-slate-600">Graphs with negative edge weights or currency arbitrage</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">Floyd-Warshall</td>
                  <td className="p-3 text-slate-700">All-Pairs Shortest Path</td>
                  <td className="p-3 text-emerald-700 font-bold">✓ Yes (No neg cycles)</td>
                  <td className="p-3 text-slate-700 font-bold">O(V³)</td>
                  <td className="p-3 text-slate-600">Dense graphs requiring distance between all node pairs</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">A* Search</td>
                  <td className="p-3 text-slate-700">Targeted Point-to-Point</td>
                  <td className="p-3 text-rose-600 font-bold">❌ No (w ≥ 0 only)</td>
                  <td className="p-3 text-emerald-700 font-bold">O(E) with good heuristic</td>
                  <td className="p-3 text-slate-600">Video game pathfinding, 2D/3D navigation grids</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 08. COMPLEXITY ANALYSIS ── */}
        <Section id="complexity">
          <SectionTitle marker="ALGORITHMIC BOUNDS">08. Complexity Analysis</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <FormulaVariables
              vars={[
                ["V", "Total number of vertices in graph G"],
                ["E", "Total number of edges in graph G"],
                ["log V", "Height of binary min-heap priority queue"],
              ]}
            />

            <div className="space-y-3 text-slate-700 text-sm sm:text-base">
              <div>
                <span className="font-mono font-bold text-slate-900">
                  Binary Min-Heap + Adjacency List — O((V + E) log V):
                </span>{" "}
                Standard implementation. Each of the V vertices is extracted once (<code>V log V</code>) and
                each of the E edges can trigger at most one relaxation and heap push (<code>E log V</code>).
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">
                  Adjacency Matrix (Unordered Array) — O(V²):
                </span>{" "}
                Scans all unvisited vertices linearly to find the minimum distance node. Outperforms binary
                heaps on dense graphs where <code>E ≈ V²</code> by eliminating heap overhead.
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">
                  Fibonacci Heap (Theoretical Optimum) — O(E + V log V):
                </span>{" "}
                Supports decrease-key in <code>O(1)</code> amortized time. Provides the fastest theoretical
                bound, though practical overhead is often higher than binary heaps.
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">Space Complexity — O(V + E):</span>{" "}
                Requires <code>O(V)</code> for <code>dist[]</code> and <code>prev[]</code> arrays, plus up to{" "}
                <code>O(E)</code> for entries simultaneously in the priority queue.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 09. C++ IMPLEMENTATION ── */}
        <Section id="cpp-code">
          <SectionTitle marker="SOURCE CODE">09. Complete C++ Implementation</SectionTitle>
          <div className="space-y-6">
            <EditorialCode
              title="Dijkstra's Algorithm (Adjacency List + Min-Heap Priority Queue — O((V + E) log V))"
              language="C++"
              code={`#include <iostream>
#include <vector>
#include <queue>
#include <climits>

using namespace std;

// Pair representing {distance, vertex}
typedef pair<int, int> pii;

void dijkstra(int src, int V, const vector<vector<pii>>& adj) {
    // dist[i] stores the shortest distance from src to i
    vector<int> dist(V, INT_MAX);
    // prev[i] stores predecessor for path reconstruction
    vector<int> prev(V, -1);

    // Min-heap priority queue: smallest distance pair at the top
    priority_queue<pii, vector<pii>, greater<pii>> pq;

    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();

        // Skip stale duplicate entry if a shorter path was already processed
        if (d > dist[u]) continue;

        // Inspect all adjacent neighbors of u
        for (const auto& [w, v] : adj[u]) {
            // Relaxation step
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                prev[v] = u;
                pq.push({dist[v], v});
            }
        }
    }

    // Output shortest distances and reconstructed paths
    cout << "Node | Shortest Distance | Path from " << src << "\\n";
    cout << "--------------------------------------\\n";
    for (int i = 0; i < V; ++i) {
        cout << "  " << i << "  | ";
        if (dist[i] == INT_MAX) {
            cout << "Unreachable\\n";
        } else {
            cout << "       " << dist[i] << "        | ";
            // Reconstruct path by backtracking prev[]
            vector<int> path;
            for (int cur = i; cur != -1; cur = prev[cur])
                path.push_back(cur);
            for (int j = path.size() - 1; j >= 0; --j)
                cout << path[j] << (j > 0 ? " -> " : "\\n");
        }
    }
}

int main() {
    int V = 6;
    vector<vector<pii>> adj(V); // adj[u] = {weight, v}

    auto addEdge = [&](int u, int v, int w) {
        adj[u].push_back({w, v});
        adj[v].push_back({w, u}); // Undirected graph
    };

    addEdge(0, 1, 4);
    addEdge(0, 3, 2);
    addEdge(1, 2, 5);
    addEdge(1, 3, 1);
    addEdge(1, 4, 6);
    addEdge(2, 4, 3);
    addEdge(2, 5, 2);
    addEdge(3, 4, 3);
    addEdge(4, 5, 4);

    dijkstra(0, V, adj);
    return 0;
}`}
            />

            <div className="border-l-2 border-blue-600 pl-4 py-1.5 text-xs sm:text-sm text-slate-700">
              <strong className="font-mono text-slate-900 block">Why the Stale Entry Check is Vital:</strong>
              Because <code>std::priority_queue</code> does not support direct in-place key updates, each
              successful relaxation pushes a new <code>(dist[v], v)</code> pair into the heap. When an older,
              longer entry for <code>v</code> is popped later, <code>d &gt; dist[u]</code> evaluates to true,
              allowing the algorithm to skip redundant edge relaxations and maintain strict{" "}
              <code>O((V + E) log V)</code> performance.
            </div>
          </div>
        </Section>

        {/* ── 10. COMMON MISTAKES ── */}
        <Section id="mistakes">
          <SectionTitle marker="EXAM &amp; INTERVIEW TRAPS">10. Common Pitfalls &amp; Mistakes</SectionTitle>
          <div className="space-y-3 text-slate-700 text-sm sm:text-base">
            <div>
              <span className="font-mono font-bold text-slate-900">01. Using Dijkstra with Negative Weights:</span>{" "}
              Dijkstra cannot correct a finalized node. Always switch to Bellman-Ford or SPFA if negative
              weights exist.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">02. Forgetting Stale Entry Pruning:</span>{" "}
              Omitting <code>if (d &gt; dist[u]) continue;</code> causes unnecessary iterations and degrades
              performance on dense graphs.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">03. Max-Heap Instead of Min-Heap:</span>{" "}
              Default C++ <code>priority_queue&lt;pair&lt;int, int&gt;&gt;</code> is a max-heap. Forgetting{" "}
              <code>greater&lt;pair&lt;int, int&gt;&gt;</code> causes the algorithm to expand the longest paths first!
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">04. Assuming First Reached Node is Finalized:</span>{" "}
              A vertex is only finalized when it is <em>extracted from the min-heap</em>, NOT when it is first
              discovered or relaxed.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">05. Integer Overflow on Infinity:</span>{" "}
              Initializing with <code>INT_MAX</code> and then computing <code>dist[u] + w</code> can overflow into
              negative values. Use <code>1e9</code> or check <code>dist[u] != INT_MAX</code> before addition.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">06. Adding a Uniform Constant:</span>{" "}
              Believing that adding a constant <code>C</code> to eliminate negative weights works. It penalizes
              paths with more edges and alters the true shortest path.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">07. Confusing MST with Shortest Path:</span>{" "}
              A Minimum Spanning Tree connects all vertices with minimal total weight; it does not necessarily
              provide the shortest path between individual vertex pairs.
            </div>
          </div>
        </Section>

        {/* ── 11. REAL-WORLD APPLICATIONS ── */}
        <Section id="applications">
          <SectionTitle marker="INDUSTRY RELEVANCE">11. Real-World Applications</SectionTitle>
          <div className="space-y-3 text-slate-700 text-sm sm:text-base">
            <div>
              <span className="font-mono font-bold text-slate-900">GPS Navigation &amp; Maps:</span> Road
              intersections form vertices; road segments form weighted edges based on physical distance, speed
              limits, and real-time traffic delay.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">OSPF Internet Routing:</span> Open Shortest
              Path First runs Dijkstra on link-state databases across autonomous system routers to determine
              lowest-cost packet routing hops.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">Game AI &amp; Robotics Pathfinding:</span> Navigating
              game characters or robotic arms across traversable obstacle mesh graphs using Dijkstra and A*.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">Telecommunications &amp; Fiber Networks:</span>{" "}
              Routing fiber optic transmissions along minimal-latency cables.
            </div>
          </div>
        </Section>

        {/* ── 12. 25-QUESTION QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">12. Comprehensive 25-Question Quiz</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Test your comprehension across 25 curated questions covering single-source shortest paths, non-negative edge constraints, min-heap priority queue optimizations, time and space complexity, and shortest path tree invariants.
          </p>
          <Quiz />
        </Section>

        {/* ── 13. TOP INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="FAANG &amp; TOP TECH PREPARATION">13. Top Interview Questions</SectionTitle>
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

        {/* ── 14. RECOMMENDED LEETCODE PROBLEMS ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">14. Recommended LeetCode Problems</SectionTitle>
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

        {/* ── 15. QUICK REVISION NOTES ── */}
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

        {/* ── 16. BOTTOM FOOTER NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/mst"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: MINIMUM SPANNING TREE (MST)</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/floyd-warshall"
              onClick={() => navigate("/floyd-warshall")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: FLOYD-WARSHALL ALGORITHM →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}