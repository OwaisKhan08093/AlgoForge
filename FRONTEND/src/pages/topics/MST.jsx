import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   1. SYNTAX HIGHLIGHTING & EDITORIAL CODE
───────────────────────────────────────── */
const KW_LIST =
  "int|void|char|bool|string|vector|queue|priority_queue|greater|pair|stack|unordered_map|unordered_set|map|set|list|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include|iota|swap";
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

function edgeKey(u, v) {
  return `${Math.min(u, v)}-${Math.max(u, v)}`;
}

/* ─────────────────────────────────────────
   3. SPANNING TREE VALIDATOR VISUALIZER
───────────────────────────────────────── */
function SpanningTreeValidator() {
  const [nodes] = useState([
    { id: 0, label: "0", x: 120, y: 50 },
    { id: 1, label: "1", x: 260, y: 40 },
    { id: 2, label: "2", x: 330, y: 150 },
    { id: 3, label: "3", x: 210, y: 220 },
    { id: 4, label: "4", x: 80, y: 170 },
  ]);

  const [allEdges] = useState([
    { u: 0, v: 1, w: 3 },
    { u: 1, v: 2, w: 2 },
    { u: 2, v: 3, w: 5 },
    { u: 3, v: 4, w: 1 },
    { u: 4, v: 0, w: 4 },
    { u: 0, v: 3, w: 6 },
    { u: 1, v: 3, w: 4 },
  ]);

  const [selectedKeys, setSelectedKeys] = useState(
    new Set(["0-1", "1-2", "2-3", "3-4"])
  );

  const toggleEdge = (u, v) => {
    const k = edgeKey(u, v);
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
  };

  const selectedEdges = allEdges.filter((e) =>
    selectedKeys.has(edgeKey(e.u, e.v))
  );

  // Validate spanning tree
  const V = nodes.length;
  const edgeCount = selectedEdges.length;
  const targetEdges = V - 1;

  // Connected components & cycle check via DSU
  const parent = Array.from({ length: V }, (_, i) => i);
  function find(i) {
    if (parent[i] === i) return i;
    parent[i] = find(parent[i]);
    return parent[i];
  }

  let hasCycle = false;
  let cycleEdge = null;

  for (const e of selectedEdges) {
    const rootU = find(e.u);
    const rootV = find(e.v);
    if (rootU === rootV) {
      hasCycle = true;
      cycleEdge = edgeKey(e.u, e.v);
    } else {
      parent[rootU] = rootV;
    }
  }

  const roots = new Set();
  for (let i = 0; i < V; i++) roots.add(find(i));
  const isConnected = roots.size === 1;
  const isValidTree = isConnected && !hasCycle && edgeCount === targetEdges;
  const totalWeight = selectedEdges.reduce((acc, e) => acc + e.w, 0);

  const selectMSTPreset = () => {
    setSelectedKeys(new Set(["3-4", "1-2", "0-1", "1-3"]));
  };

  const selectCyclicPreset = () => {
    setSelectedKeys(new Set(["0-1", "1-2", "2-3", "0-3"]));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-slate-600 font-medium">
          Click any edge line below to toggle it on or off in the tree:
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={selectMSTPreset}
            className="cursor-pointer px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-300 rounded font-mono font-bold hover:bg-emerald-100 transition-colors"
          >
            Load Valid MST
          </button>
          <button
            type="button"
            onClick={selectCyclicPreset}
            className="cursor-pointer px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-300 rounded font-mono font-bold hover:bg-rose-100 transition-colors"
          >
            Load Cyclic Subgraph
          </button>
          <button
            type="button"
            onClick={() => setSelectedKeys(new Set())}
            className="cursor-pointer px-2.5 py-1 bg-slate-100 text-slate-700 border border-slate-300 rounded font-mono font-bold hover:bg-slate-200 transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-4 items-start">
        {/* SVG Graph */}
        <div className="bg-slate-900 rounded-xl p-3 flex justify-center items-center shadow-inner">
          <svg viewBox="0 0 420 260" className="w-full h-auto select-none max-h-[340px]">
            {allEdges.map((e) => {
              const uNode = nodes.find((n) => n.id === e.u);
              const vNode = nodes.find((n) => n.id === e.v);
              const k = edgeKey(e.u, e.v);
              const isSelected = selectedKeys.has(k);
              const isCycle = k === cycleEdge;
              const midX = (uNode.x + vNode.x) / 2;
              const midY = (uNode.y + vNode.y) / 2;

              return (
                <g key={k} onClick={() => toggleEdge(e.u, e.v)} className="cursor-pointer group">
                  <line
                    x1={uNode.x}
                    y1={uNode.y}
                    x2={vNode.x}
                    y2={vNode.y}
                    stroke="transparent"
                    strokeWidth={16}
                  />
                  <line
                    x1={uNode.x}
                    y1={uNode.y}
                    x2={vNode.x}
                    y2={vNode.y}
                    stroke={
                      isCycle
                        ? "#ef4444"
                        : isSelected
                        ? "#10b981"
                        : "#475569"
                    }
                    strokeWidth={isSelected ? 3.5 : 1.5}
                    strokeDasharray={isSelected ? "none" : "4 4"}
                    className="transition-all"
                  />
                  <rect
                    x={midX - 10}
                    y={midY - 9}
                    width={20}
                    height={18}
                    rx={3}
                    fill="#0f172a"
                    stroke={isSelected ? "#10b981" : "#64748b"}
                    strokeWidth={1}
                  />
                  <text
                    x={midX}
                    y={midY + 4}
                    textAnchor="middle"
                    fill={isSelected ? "#34d399" : "#94a3b8"}
                    fontSize={11}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {e.w}
                  </text>
                </g>
              );
            })}

            {nodes.map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={18}
                  fill="#1e293b"
                  stroke="#38bdf8"
                  strokeWidth={2}
                />
                <text
                  x={node.x}
                  y={node.y + 4.5}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize={13}
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Validation Checks */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="font-bold text-slate-900 uppercase">Tree Status</span>
            <span
              className={`font-bold px-2 py-0.5 rounded text-[11px] ${
                isValidTree
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-rose-100 text-rose-800"
              }`}
            >
              {isValidTree ? "✓ VALID SPANNING TREE" : "✗ INVALID SUBGRAPH"}
            </span>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Selected Edges:</span>
              <span
                className={`font-bold ${
                  edgeCount === targetEdges ? "text-emerald-700" : "text-amber-700"
                }`}
              >
                {edgeCount} / {targetEdges} (V − 1)
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-600">Cycle Free:</span>
              <span className={`font-bold ${!hasCycle ? "text-emerald-700" : "text-rose-700"}`}>
                {!hasCycle ? "✓ No Cycles" : "✗ Cycle Detected"}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-slate-600">All Connected:</span>
              <span className={`font-bold ${isConnected ? "text-emerald-700" : "text-amber-700"}`}>
                {isConnected ? "✓ All V Vertices Linked" : `✗ Disconnected (${roots.size} components)`}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-sm">
              <span className="font-bold text-slate-800">Total Subgraph Weight:</span>
              <span className="font-extrabold text-blue-700">{totalWeight}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 font-sans leading-relaxed pt-1">
            {isValidTree
              ? "All three formal conditions are met: exactly V − 1 edges, zero cycles, and single connected component spanning all vertices."
              : hasCycle
              ? "A cycle exists. Trees must be strictly acyclic. Remove redundant edges closing loops."
              : edgeCount < targetEdges
              ? `Need ${targetEdges - edgeCount} more edge(s) to connect all vertices.`
              : "Too many edges selected. A tree cannot have more than V − 1 edges without creating cycles."}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   4. CENTRAL MST GRAPH PLAYGROUND
───────────────────────────────────────── */
function MSTPlayground() {
  const [nodes, setNodes] = useState([
    { id: 0, label: "0", x: 120, y: 60 },
    { id: 1, label: "1", x: 260, y: 50 },
    { id: 2, label: "2", x: 340, y: 150 },
    { id: 3, label: "3", x: 230, y: 220 },
    { id: 4, label: "4", x: 90, y: 180 },
  ]);

  const [edges, setEdges] = useState([
    { u: 0, v: 1, w: 4 },
    { u: 0, v: 4, w: 2 },
    { u: 1, v: 2, w: 6 },
    { u: 1, v: 3, w: 4 },
    { u: 1, v: 4, w: 5 },
    { u: 2, v: 3, w: 8 },
    { u: 3, v: 4, w: 3 },
  ]);

  const [newU, setNewU] = useState(0);
  const [newV, setNewV] = useState(2);
  const [newWeight, setNewWeight] = useState(5);

  const addEdge = () => {
    if (newU === newV) return;
    const k = edgeKey(newU, newV);
    if (edges.some((e) => edgeKey(e.u, e.v) === k)) return;
    setEdges([...edges, { u: newU, v: newV, w: Number(newWeight) || 1 }]);
  };

  const removeEdge = (u, v) => {
    const k = edgeKey(u, v);
    setEdges(edges.filter((e) => edgeKey(e.u, e.v) !== k));
  };

  const addVertex = () => {
    if (nodes.length >= 7) return;
    const newId = nodes.length;
    const pos = [
      { x: 120, y: 60 },
      { x: 260, y: 50 },
      { x: 340, y: 150 },
      { x: 230, y: 220 },
      { x: 90, y: 180 },
      { x: 175, y: 130 },
      { x: 290, y: 100 },
    ][newId] || { x: 200, y: 140 };

    setNodes([...nodes, { id: newId, label: String(newId), x: pos.x, y: pos.y }]);
    setEdges([...edges, { u: newId - 1, v: newId, w: 3 }]);
  };

  const removeVertex = () => {
    if (nodes.length <= 3) return;
    const removedId = nodes.length - 1;
    setNodes(nodes.slice(0, -1));
    setEdges(edges.filter((e) => e.u !== removedId && e.v !== removedId));
  };

  const resetGraph = () => {
    setNodes([
      { id: 0, label: "0", x: 120, y: 60 },
      { id: 1, label: "1", x: 260, y: 50 },
      { id: 2, label: "2", x: 340, y: 150 },
      { id: 3, label: "3", x: 230, y: 220 },
      { id: 4, label: "4", x: 90, y: 180 },
    ]);
    setEdges([
      { u: 0, v: 1, w: 4 },
      { u: 0, v: 4, w: 2 },
      { u: 1, v: 2, w: 6 },
      { u: 1, v: 3, w: 4 },
      { u: 1, v: 4, w: 5 },
      { u: 2, v: 3, w: 8 },
      { u: 3, v: 4, w: 3 },
    ]);
  };

  // Run Kruskal dynamically on playground state
  const V = nodes.length;
  const sorted = [...edges].sort((a, b) => a.w - b.w);
  const parent = Array.from({ length: V }, (_, i) => i);
  function find(x) {
    if (parent[x] === x) return x;
    parent[x] = find(parent[x]);
    return parent[x];
  }

  const mstKeys = new Set();
  let mstWeight = 0;
  for (const e of sorted) {
    const pu = find(e.u), pv = find(e.v);
    if (pu !== pv) {
      parent[pu] = pv;
      mstKeys.add(edgeKey(e.u, e.v));
      mstWeight += e.w;
    }
  }

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={addVertex}
            disabled={nodes.length >= 7}
            className="cursor-pointer px-2.5 py-1 bg-white border border-slate-300 hover:border-slate-400 rounded font-bold transition disabled:opacity-40"
          >
            + Add Vertex ({nodes.length}/7)
          </button>
          <button
            type="button"
            onClick={removeVertex}
            disabled={nodes.length <= 3}
            className="cursor-pointer px-2.5 py-1 bg-white border border-slate-300 hover:border-slate-400 rounded font-bold transition disabled:opacity-40"
          >
            − Remove Vertex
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
          <span>↔</span>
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
            className="cursor-pointer px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-300 hover:bg-blue-100 rounded font-bold transition"
          >
            + Add Edge
          </button>
        </div>

        <button
          type="button"
          onClick={resetGraph}
          className="cursor-pointer ml-auto px-2.5 py-1 bg-slate-200 text-slate-700 hover:bg-slate-300 rounded font-bold transition"
        >
          Reset
        </button>
      </div>

      {/* SVG + Live MST Info */}
      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-4 items-start">
        <div className="bg-slate-900 rounded-xl p-3 flex justify-center items-center shadow-inner">
          <svg viewBox="0 0 440 260" className="w-full h-auto select-none max-h-[340px]">
            {edges.map((e) => {
              const uNode = nodes.find((n) => n.id === e.u);
              const vNode = nodes.find((n) => n.id === e.v);
              if (!uNode || !vNode) return null;
              const k = edgeKey(e.u, e.v);
              const inMST = mstKeys.has(k);
              const midX = (uNode.x + vNode.x) / 2;
              const midY = (uNode.y + vNode.y) / 2;

              return (
                <g key={k} className="group">
                  <line
                    x1={uNode.x}
                    y1={uNode.y}
                    x2={vNode.x}
                    y2={vNode.y}
                    stroke={inMST ? "#10b981" : "#475569"}
                    strokeWidth={inMST ? 3.5 : 1.5}
                    strokeDasharray={inMST ? "none" : "3 3"}
                    className="transition-all"
                  />
                  <rect
                    x={midX - 10}
                    y={midY - 9}
                    width={20}
                    height={18}
                    rx={3}
                    fill="#0f172a"
                    stroke={inMST ? "#10b981" : "#64748b"}
                    strokeWidth={1}
                  />
                  <text
                    x={midX}
                    y={midY + 4}
                    textAnchor="middle"
                    fill={inMST ? "#34d399" : "#94a3b8"}
                    fontSize={11}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {e.w}
                  </text>
                </g>
              );
            })}

            {nodes.map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={18}
                  fill="#1e293b"
                  stroke="#38bdf8"
                  strokeWidth={2}
                />
                <text
                  x={node.x}
                  y={node.y + 4.5}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize={13}
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Dynamic MST readout */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="font-bold text-slate-900">Current MST Weight:</span>
            <span className="font-extrabold text-sm text-emerald-700">W = {mstWeight}</span>
          </div>

          <div>
            <span className="text-slate-600 block mb-1">Selected MST Edges ({mstKeys.size}):</span>
            <div className="flex flex-wrap gap-1.5">
              {Array.from(mstKeys).map((k) => {
                const [u, v] = k.split("-");
                const edgeObj = edges.find((e) => edgeKey(e.u, e.v) === k);
                return (
                  <span
                    key={k}
                    className="inline-flex items-center gap-1 bg-emerald-50 border border-emerald-200 text-emerald-800 px-2 py-0.5 rounded font-bold"
                  >
                    {u}–{v} (w={edgeObj?.w})
                  </span>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200">
            <span className="text-slate-600 block mb-1">All Edges (Click × to remove):</span>
            <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
              {edges.map((e) => {
                const k = edgeKey(e.u, e.v);
                return (
                  <span
                    key={k}
                    className="inline-flex items-center gap-1 bg-white border border-slate-200 text-slate-700 px-2 py-0.5 rounded"
                  >
                    <span>
                      {e.u}–{e.v} (w={e.w})
                    </span>
                    <button
                      type="button"
                      onClick={() => removeEdge(e.u, e.v)}
                      className="cursor-pointer text-rose-500 hover:text-rose-700 font-bold ml-1"
                    >
                      ×
                    </button>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   5. PRIM'S ALGORITHM VISUALIZER
───────────────────────────────────────── */
function PrimsVisualizer() {
  const nodes = [
    { id: 0, label: "0", x: 120, y: 60 },
    { id: 1, label: "1", x: 260, y: 50 },
    { id: 2, label: "2", x: 350, y: 150 },
    { id: 3, label: "3", x: 230, y: 220 },
    { id: 4, label: "4", x: 90, y: 180 },
    { id: 5, label: "5", x: 180, y: 130 },
  ];

  const edges = [
    { u: 0, v: 1, w: 4 },
    { u: 0, v: 4, w: 2 },
    { u: 0, v: 5, w: 3 },
    { u: 1, v: 2, w: 5 },
    { u: 1, v: 5, w: 2 },
    { u: 2, v: 3, w: 3 },
    { u: 2, v: 5, w: 6 },
    { u: 3, v: 4, w: 4 },
    { u: 3, v: 5, w: 1 },
    { u: 4, v: 5, w: 4 },
  ];

  const [startVertex, setStartVertex] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);

  // Precompute Prim steps
  const steps = [];
  const V = nodes.length;
  const inMST = new Set([startVertex]);
  const mstEdges = [];
  let totalW = 0;

  steps.push({
    visited: new Set(inMST),
    mstEdges: [...mstEdges],
    candidateEdge: null,
    crossingEdges: [],
    message: `Initialized Prim from start vertex ${startVertex}. MST set = {${startVertex}}.`,
    totalWeight: 0,
  });

  const adj = Array.from({ length: V }, () => []);
  for (const e of edges) {
    adj[e.u].push({ to: e.v, w: e.w });
    adj[e.v].push({ to: e.u, w: e.w });
  }

  while (inMST.size < V) {
    const candidates = [];
    for (const u of inMST) {
      for (const { to, w } of adj[u]) {
        if (!inMST.has(to)) {
          candidates.push({ u, v: to, w });
        }
      }
    }
    if (candidates.length === 0) break;
    candidates.sort((a, b) => a.w - b.w);
    const best = candidates[0];

    steps.push({
      visited: new Set(inMST),
      mstEdges: [...mstEdges],
      candidateEdge: edgeKey(best.u, best.v),
      crossingEdges: candidates.map((c) => edgeKey(c.u, c.v)),
      message: `Examining ${candidates.length} cut-crossing edges. Minimum edge is (${best.u}–${best.v}) with weight ${best.w}.`,
      totalWeight: totalW,
    });

    inMST.add(best.v);
    mstEdges.push(best);
    totalW += best.w;

    steps.push({
      visited: new Set(inMST),
      mstEdges: [...mstEdges],
      candidateEdge: null,
      crossingEdges: [],
      message: `Added edge (${best.u}–${best.v}, w=${best.w}) to MST. Visited vertex ${best.v}. Running weight = ${totalW}.`,
      totalWeight: totalW,
    });
  }

  steps.push({
    visited: new Set(inMST),
    mstEdges: [...mstEdges],
    candidateEdge: null,
    crossingEdges: [],
    message: `✓ Prim complete! Spanned all ${V} vertices with ${mstEdges.length} edges. Total MST weight = ${totalW}.`,
    totalWeight: totalW,
  });

  const curr = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [startVertex]);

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
      }, 1200);
    }
    return () => clearInterval(timerRef.current);
  }, [playing, steps.length]);

  const activeMstKeys = new Set(curr.mstEdges.map((e) => edgeKey(e.u, e.v)));
  const crossingSet = new Set(curr.crossingEdges);

  return (
    <div className="space-y-4">
      {/* Start vertex & Playback controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700">Start Vertex:</span>
          {nodes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => setStartVertex(n.id)}
              className={`cursor-pointer w-7 h-7 rounded font-bold transition ${
                startVertex === n.id
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {n.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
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
            {playing ? "⏸ Pause" : "▶ Play"}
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
            onClick={() => {
              setStepIdx(0);
              setPlaying(false);
            }}
            className="cursor-pointer px-2.5 py-1 bg-slate-200 text-slate-700 rounded font-bold hover:bg-slate-300"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Visual rendering */}
      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-4 items-start">
        <div className="bg-slate-900 rounded-xl p-3 flex justify-center items-center shadow-inner">
          <svg viewBox="0 0 440 260" className="w-full h-auto select-none max-h-[340px]">
            {edges.map((e) => {
              const uNode = nodes.find((n) => n.id === e.u);
              const vNode = nodes.find((n) => n.id === e.v);
              const k = edgeKey(e.u, e.v);
              const inMST = activeMstKeys.has(k);
              const isCandidate = k === curr.candidateEdge;
              const isCrossing = crossingSet.has(k);
              const midX = (uNode.x + vNode.x) / 2;
              const midY = (uNode.y + vNode.y) / 2;

              let strokeColor = "#334155";
              if (inMST) strokeColor = "#10b981";
              else if (isCandidate) strokeColor = "#f59e0b";
              else if (isCrossing) strokeColor = "#8b5cf6";

              return (
                <g key={k}>
                  <line
                    x1={uNode.x}
                    y1={uNode.y}
                    x2={vNode.x}
                    y2={vNode.y}
                    stroke={strokeColor}
                    strokeWidth={inMST || isCandidate ? 3.5 : isCrossing ? 2 : 1.5}
                    strokeDasharray={inMST ? "none" : isCrossing ? "4 3" : "none"}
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
                    fill={inMST ? "#34d399" : isCandidate ? "#fbbf24" : "#94a3b8"}
                    fontSize={11}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {e.w}
                  </text>
                </g>
              );
            })}

            {nodes.map((node) => {
              const isVisited = curr.visited.has(node.id);
              return (
                <g key={node.id}>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={18}
                    fill={isVisited ? "#0369a1" : "#1e293b"}
                    stroke={isVisited ? "#38bdf8" : "#475569"}
                    strokeWidth={2}
                    className="transition-all duration-300"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4.5}
                    textAnchor="middle"
                    fill={isVisited ? "#ffffff" : "#94a3b8"}
                    fontSize={13}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* State panel */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="font-bold text-slate-700">
              Step {stepIdx + 1} / {steps.length}
            </span>
            <span className="font-extrabold text-blue-700">Total W = {curr.totalWeight}</span>
          </div>

          <p className="text-slate-800 font-sans leading-relaxed text-xs sm:text-sm bg-white p-3 rounded-lg border border-slate-200">
            {curr.message}
          </p>

          <div>
            <span className="text-slate-500 block mb-1">Visited MST Vertices:</span>
            <div className="flex flex-wrap gap-1">
              {Array.from(curr.visited).map((v) => (
                <span
                  key={v}
                  className="w-6 h-6 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-xs"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-slate-500 block mb-1">Selected MST Edges:</span>
            <div className="flex flex-wrap gap-1.5">
              {curr.mstEdges.length === 0 && (
                <span className="text-slate-400 italic font-sans">None yet</span>
              )}
              {curr.mstEdges.map((e) => (
                <span
                  key={edgeKey(e.u, e.v)}
                  className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-2 py-0.5 rounded font-bold"
                >
                  {e.u}–{e.v} (w={e.w})
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   6. KRUSKAL'S ALGORITHM VISUALIZER
───────────────────────────────────────── */
function KruskalsVisualizer() {
  const nodes = [
    { id: 0, label: "0", x: 120, y: 60 },
    { id: 1, label: "1", x: 260, y: 50 },
    { id: 2, label: "2", x: 350, y: 150 },
    { id: 3, label: "3", x: 230, y: 220 },
    { id: 4, label: "4", x: 90, y: 180 },
    { id: 5, label: "5", x: 180, y: 130 },
  ];

  const rawEdges = [
    { u: 0, v: 1, w: 4 },
    { u: 0, v: 4, w: 2 },
    { u: 0, v: 5, w: 3 },
    { u: 1, v: 2, w: 5 },
    { u: 1, v: 5, w: 2 },
    { u: 2, v: 3, w: 3 },
    { u: 2, v: 5, w: 6 },
    { u: 3, v: 4, w: 4 },
    { u: 3, v: 5, w: 1 },
    { u: 4, v: 5, w: 4 },
  ];

  const sortedEdges = [...rawEdges].sort((a, b) => a.w - b.w);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);

  const steps = [];
  const V = nodes.length;
  const parent = Array.from({ length: V }, (_, i) => i);
  function find(x) {
    if (parent[x] === x) return x;
    parent[x] = find(parent[x]);
    return parent[x];
  }

  const mstEdges = [];
  const rejected = [];
  let totalW = 0;

  steps.push({
    activeEdge: null,
    decision: "start",
    mstEdges: [],
    rejected: [],
    components: parent.map((_, i) => [i]),
    message: "Globally sorted all 10 edges by ascending weight. Initialized 6 disjoint DSU components.",
    totalWeight: 0,
  });

  for (const edge of sortedEdges) {
    const k = edgeKey(edge.u, edge.v);
    const pu = find(edge.u);
    const pv = find(edge.v);

    if (pu !== pv) {
      parent[pu] = pv;
      mstEdges.push(edge);
      totalW += edge.w;
      steps.push({
        activeEdge: k,
        decision: "accept",
        mstEdges: [...mstEdges],
        rejected: [...rejected],
        components: Array.from(new Set(parent.map(find))).map((root) =>
          parent.map((p, idx) => (find(idx) === root ? idx : null)).filter((x) => x !== null)
        ),
        message: `✓ ACCEPT (${edge.u}–${edge.v}, w=${edge.w}) — endpoints in different DSU components (${pu} ≠ ${pv}). Added to MST.`,
        totalWeight: totalW,
      });
    } else {
      rejected.push(edge);
      steps.push({
        activeEdge: k,
        decision: "reject",
        mstEdges: [...mstEdges],
        rejected: [...rejected],
        components: Array.from(new Set(parent.map(find))).map((root) =>
          parent.map((p, idx) => (find(idx) === root ? idx : null)).filter((x) => x !== null)
        ),
        message: `✗ REJECT (${edge.u}–${edge.v}, w=${edge.w}) — endpoints already belong to root ${pu}. Adding creates a cycle!`,
        totalWeight: totalW,
      });
    }

    if (mstEdges.length === V - 1) break;
  }

  steps.push({
    activeEdge: null,
    decision: "done",
    mstEdges: [...mstEdges],
    rejected: [...rejected],
    components: [Array.from({ length: V }, (_, i) => i)],
    message: `✓ Kruskal complete! Found V − 1 (${V - 1}) safe edges. Total minimal spanning weight = ${totalW}.`,
    totalWeight: totalW,
  });

  const curr = steps[Math.min(stepIdx, steps.length - 1)];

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
      }, 1300);
    }
    return () => clearInterval(timerRef.current);
  }, [playing, steps.length]);

  const activeMstKeys = new Set(curr.mstEdges.map((e) => edgeKey(e.u, e.v)));
  const rejectedKeys = new Set(curr.rejected.map((e) => edgeKey(e.u, e.v)));

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono">
        <span className="font-bold text-slate-700">
          Step {stepIdx + 1} of {steps.length}
        </span>
        <div className="flex items-center gap-1.5">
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
            {playing ? "⏸ Pause" : "▶ Play"}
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
            onClick={() => {
              setStepIdx(0);
              setPlaying(false);
            }}
            className="cursor-pointer px-2.5 py-1 bg-slate-200 text-slate-700 rounded font-bold hover:bg-slate-300"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-4 items-start">
        {/* SVG Graph */}
        <div className="bg-slate-900 rounded-xl p-3 flex justify-center items-center shadow-inner">
          <svg viewBox="0 0 440 260" className="w-full h-auto select-none max-h-[340px]">
            {rawEdges.map((e) => {
              const uNode = nodes.find((n) => n.id === e.u);
              const vNode = nodes.find((n) => n.id === e.v);
              const k = edgeKey(e.u, e.v);
              const inMST = activeMstKeys.has(k);
              const isRejected = rejectedKeys.has(k);
              const isActive = k === curr.activeEdge;
              const midX = (uNode.x + vNode.x) / 2;
              const midY = (uNode.y + vNode.y) / 2;

              let strokeColor = "#334155";
              if (inMST) strokeColor = "#10b981";
              else if (isRejected) strokeColor = "#ef4444";
              else if (isActive) strokeColor = "#f59e0b";

              return (
                <g key={k}>
                  <line
                    x1={uNode.x}
                    y1={uNode.y}
                    x2={vNode.x}
                    y2={vNode.y}
                    stroke={strokeColor}
                    strokeWidth={inMST ? 3.5 : isActive ? 3 : 1.5}
                    strokeDasharray={isRejected ? "3 3" : "none"}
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
                    fill={inMST ? "#34d399" : isRejected ? "#f87171" : "#94a3b8"}
                    fontSize={11}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {e.w}
                  </text>
                </g>
              );
            })}

            {nodes.map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={18}
                  fill="#1e293b"
                  stroke="#38bdf8"
                  strokeWidth={2}
                />
                <text
                  x={node.x}
                  y={node.y + 4.5}
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize={13}
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Sorted Edge Table & Decisions */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <span className="font-bold text-slate-800">Sorted Edge List</span>
            <span className="font-bold text-blue-700">W = {curr.totalWeight}</span>
          </div>

          <p className="text-slate-800 font-sans leading-relaxed text-xs bg-white p-2.5 rounded border border-slate-200">
            {curr.message}
          </p>

          <div className="max-h-48 overflow-y-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-slate-100 text-slate-600 sticky top-0">
                <tr>
                  <th className="p-1.5">Edge</th>
                  <th className="p-1.5">Weight</th>
                  <th className="p-1.5">Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedEdges.map((e) => {
                  const k = edgeKey(e.u, e.v);
                  const isAccepted = activeMstKeys.has(k);
                  const isRej = rejectedKeys.has(k);
                  const isCurr = k === curr.activeEdge;

                  let rowCls = "text-slate-600";
                  let status = "Pending";
                  if (isAccepted) {
                    rowCls = "bg-emerald-50/60 text-emerald-800 font-bold";
                    status = "✓ Accepted";
                  } else if (isRej) {
                    rowCls = "bg-rose-50/40 text-slate-400 line-through";
                    status = "✗ Cycle";
                  } else if (isCurr) {
                    rowCls = "bg-amber-50 text-amber-900 font-bold";
                    status = "Checking";
                  }

                  return (
                    <tr key={k} className={rowCls}>
                      <td className="p-1.5">
                        {e.u}–{e.v}
                      </td>
                      <td className="p-1.5">{e.w}</td>
                      <td className="p-1.5 font-sans text-[10px]">{status}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   7. INTERACTIVE DSU / UNION-FIND VISUALIZER
───────────────────────────────────────── */
function DSUVisualizer() {
  const [elements] = useState([0, 1, 2, 3, 4, 5]);
  const [parent, setParent] = useState([0, 1, 2, 3, 4, 5]);
  const [rank, setRank] = useState([0, 0, 0, 0, 0, 0]);
  const [unionU, setUnionU] = useState(0);
  const [unionV, setUnionV] = useState(1);
  const [findX, setFindX] = useState(0);
  const [history, setHistory] = useState([
    "Initial: 6 separate disjoint sets {0}, {1}, {2}, {3}, {4}, {5}.",
  ]);
  const [highlightPath, setHighlightPath] = useState([]);

  function getRoot(pArr, i) {
    let curr = i;
    while (curr !== pArr[curr]) curr = pArr[curr];
    return curr;
  }

  const handleUnion = () => {
    if (unionU === unionV) return;
    const newParent = [...parent];
    const newRank = [...rank];

    const rootU = getRoot(newParent, unionU);
    const rootV = getRoot(newParent, unionV);

    if (rootU === rootV) {
      setHistory((h) => [
        `Union(${unionU}, ${unionV}): Already in same set (root=${rootU}). No link created.`,
        ...h.slice(0, 4),
      ]);
      return;
    }

    if (newRank[rootU] < newRank[rootV]) {
      newParent[rootU] = rootV;
      setHistory((h) => [
        `Union(${unionU}, ${unionV}): Attached root ${rootU} under root ${rootV} (rank ${newRank[rootU]} < rank ${newRank[rootV]}).`,
        ...h.slice(0, 4),
      ]);
    } else if (newRank[rootU] > newRank[rootV]) {
      newParent[rootV] = rootU;
      setHistory((h) => [
        `Union(${unionU}, ${unionV}): Attached root ${rootV} under root ${rootU} (rank ${newRank[rootV]} < rank ${newRank[rootU]}).`,
        ...h.slice(0, 4),
      ]);
    } else {
      newParent[rootV] = rootU;
      newRank[rootU] += 1;
      setHistory((h) => [
        `Union(${unionU}, ${unionV}): Ranks equal (${newRank[rootU]}). Attached root ${rootV} under root ${rootU}; rank of ${rootU} bumped to ${newRank[rootU]}.`,
        ...h.slice(0, 4),
      ]);
    }

    setParent(newParent);
    setRank(newRank);
    setHighlightPath([]);
  };

  const handleFind = () => {
    const path = [findX];
    let curr = findX;
    while (curr !== parent[curr]) {
      curr = parent[curr];
      path.push(curr);
    }

    const newParent = [...parent];
    for (const node of path) {
      newParent[node] = curr;
    }

    setHighlightPath(path);
    setParent(newParent);
    setHistory((h) => [
      `Find(${findX}): Traced path [${path.join(" → ")}]. Path compression made all nodes point directly to root ${curr}.`,
      ...h.slice(0, 4),
    ]);
  };

  const handleReset = () => {
    setParent([0, 1, 2, 3, 4, 5]);
    setRank([0, 0, 0, 0, 0, 0]);
    setHighlightPath([]);
    setHistory(["Reset DSU: 6 disjoint sets."]);
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-slate-700">Union:</span>
          <select
            value={unionU}
            onChange={(e) => setUnionU(Number(e.target.value))}
            className="bg-white border border-slate-300 rounded px-1.5 py-0.5"
          >
            {elements.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <span>with</span>
          <select
            value={unionV}
            onChange={(e) => setUnionV(Number(e.target.value))}
            className="bg-white border border-slate-300 rounded px-1.5 py-0.5"
          >
            {elements.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleUnion}
            className="cursor-pointer px-2.5 py-1 bg-blue-600 text-white rounded font-bold hover:bg-blue-700 transition"
          >
            Run Union
          </button>
        </div>

        <span className="text-slate-300">|</span>

        <div className="flex items-center gap-1.5">
          <span className="font-bold text-slate-700">Find:</span>
          <select
            value={findX}
            onChange={(e) => setFindX(Number(e.target.value))}
            className="bg-white border border-slate-300 rounded px-1.5 py-0.5"
          >
            {elements.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={handleFind}
            className="cursor-pointer px-2.5 py-1 bg-purple-600 text-white rounded font-bold hover:bg-purple-700 transition"
          >
            Run Find (with Path Compression)
          </button>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="cursor-pointer ml-auto px-2.5 py-1 bg-slate-200 text-slate-700 rounded font-bold hover:bg-slate-300"
        >
          Reset
        </button>
      </div>

      {/* State display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Parent & Rank Array representation */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-xs space-y-3">
          <span className="font-bold text-slate-900 block border-b border-slate-200 pb-2">
            DSU Internal Array State
          </span>

          <div className="overflow-x-auto">
            <table className="w-full text-center border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-600">
                  <th className="p-2 border border-slate-200">Index i</th>
                  {elements.map((i) => (
                    <th key={i} className="p-2 border border-slate-200">
                      {i}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2 font-bold text-slate-700 border border-slate-200">parent[i]</td>
                  {elements.map((i) => {
                    const isPath = highlightPath.includes(i);
                    return (
                      <td
                        key={i}
                        className={`p-2 border border-slate-200 font-bold ${
                          isPath ? "bg-amber-100 text-amber-900" : "bg-white text-slate-900"
                        }`}
                      >
                        {parent[i]}
                      </td>
                    );
                  })}
                </tr>
                <tr>
                  <td className="p-2 font-bold text-slate-700 border border-slate-200">rank[i]</td>
                  {elements.map((i) => (
                    <td key={i} className="p-2 border border-slate-200 bg-white text-slate-600">
                      {rank[i]}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          <div className="pt-2">
            <span className="text-slate-600 block mb-1">Pointers (child → parent):</span>
            <div className="flex flex-wrap gap-2">
              {elements.map((i) => (
                <span
                  key={i}
                  className={`px-2 py-0.5 rounded border text-[11px] ${
                    parent[i] === i
                      ? "bg-blue-50 border-blue-200 text-blue-800 font-bold"
                      : "bg-white border-slate-200 text-slate-700"
                  }`}
                >
                  {i} → {parent[i]} {parent[i] === i && "(Root)"}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action History */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 font-mono text-xs space-y-2">
          <span className="font-bold text-slate-900 block border-b border-slate-200 pb-2">
            Operation Log
          </span>
          <div className="space-y-1.5">
            {history.map((h, idx) => (
              <div
                key={idx}
                className={`p-2 rounded text-[11px] ${
                  idx === 0
                    ? "bg-white border border-slate-200 text-slate-900 font-semibold"
                    : "text-slate-500"
                }`}
              >
                ▸ {h}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   8. COMPREHENSIVE 25-QUESTION QUIZ
───────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    q: "What is a Minimum Spanning Tree (MST)?",
    options: [
      "A tree with the shortest path between a specific pair of nodes",
      "A subgraph spanning all V vertices with V − 1 edges, no cycles, and minimum total edge weight",
      "A binary search tree containing all graph weights",
      "A directed acyclic graph with topological order",
    ],
    answer: 1,
    explanation:
      "An MST connects all V vertices with exactly V − 1 edges, contains no cycles, and minimizes the sum of selected edge weights.",
  },
  {
    q: "How many edges does an MST of a connected graph with V vertices contain?",
    options: ["V", "V − 1", "V + 1", "2V"],
    answer: 1,
    explanation:
      "Any spanning tree of V vertices contains strictly V − 1 edges. Fewer edges disconnects the graph; more edges introduces cycles.",
  },
  {
    q: "Can an MST exist for a disconnected graph?",
    options: [
      "Yes, an MST bridges disconnected components with zero-cost dummy edges",
      "No single MST exists; instead, the result is a Minimum Spanning Forest (MSF)",
      "Yes, but only if all edge weights are positive",
      "Yes, using Dijkstra's priority queue",
    ],
    answer: 1,
    explanation:
      "An MST requires the graph to be connected. Disconnected graphs produce a Minimum Spanning Forest (an MST for each component).",
  },
  {
    q: "Under what condition is the Minimum Spanning Tree strictly unique?",
    options: [
      "When the graph has no cycles",
      "When all edge weights are distinct (unique)",
      "When all vertices have even degrees",
      "When the graph is bipartite",
    ],
    answer: 1,
    explanation:
      "If all edge weights in a connected graph are distinct, there is guaranteed to be exactly one unique MST.",
  },
  {
    q: "How do MST algorithms handle negative edge weights?",
    options: [
      "They fail completely because cycles with negative sums cause infinite loops",
      "They work correctly without modification (unlike Dijkstra's algorithm)",
      "Weights must first be squared to remove negative signs",
      "Only Kruskal's works; Prim's requires all weights to be non-negative",
    ],
    answer: 1,
    explanation:
      "Both Prim's and Kruskal's correctly handle negative edge weights because any spanning tree uses exactly V − 1 edges.",
  },
  {
    q: "What is the core greedy choice made by Prim's algorithm at each step?",
    options: [
      "Picks the globally cheapest edge across the entire graph",
      "Picks the cheapest edge crossing from the current MST tree to an unvisited vertex",
      "Picks the vertex with the highest degree",
      "Removes the heaviest edge from a known cycle",
    ],
    answer: 1,
    explanation:
      "Prim's grows one contiguous tree from a starting node, repeatedly selecting the minimum-weight crossing edge to an unvisited node.",
  },
  {
    q: "What is the time complexity of Prim's algorithm using an adjacency list and binary heap (priority queue)?",
    options: ["O(V²)", "O((V + E) log V)", "O(V log V)", "O(E²)"],
    answer: 1,
    explanation:
      "Extracting minimum from the heap takes O(log V) and decreasing keys across all edges takes O(E log V), giving O((V + E) log V).",
  },
  {
    q: "When is Prim's algorithm using an adjacency matrix O(V²) preferred over Kruskal's?",
    options: [
      "For sparse graphs (E ≈ V)",
      "For dense graphs where E approaches V²",
      "When the graph contains negative weights",
      "When all edge weights are integers",
    ],
    answer: 1,
    explanation:
      "In dense graphs (E ≈ V²), Kruskal's O(E log E) becomes O(V² log V), whereas Prim's with an adjacency matrix runs in optimal O(V²).",
  },
  {
    q: "What is the first step in Kruskal's algorithm?",
    options: [
      "Select a root vertex",
      "Sort all E edges globally in non-decreasing order of weight",
      "Run BFS to identify bipartite sets",
      "Initialize Dijkstra distance array",
    ],
    answer: 1,
    explanation:
      "Kruskal's takes a global perspective: it begins by sorting all E edges globally by ascending weight in O(E log E) time.",
  },
  {
    q: "What data structure is essential for Kruskal's algorithm to efficiently detect cycles?",
    options: [
      "Stack (LIFO)",
      "Disjoint Set Union (DSU / Union-Find)",
      "Prefix Tree (Trie)",
      "Circular Queue",
    ],
    answer: 1,
    explanation:
      "DSU maintains component memberships. If find(u) == find(v), adding (u, v) would create a cycle, so the edge is skipped.",
  },
  {
    q: "What is the overall time complexity of Kruskal's algorithm?",
    options: ["O(V²)", "O(E log E)", "O(V + E)", "O(V³)"],
    answer: 1,
    explanation:
      "Sorting takes O(E log E) and DSU operations take O(E · α(V)) ≈ O(E). The sorting step dominates, resulting in O(E log E).",
  },
  {
    q: "What optimization in DSU flattens the tree structure during find(x)?",
    options: ["Union by rank", "Path compression", "Heapify", "Lazy propagation"],
    answer: 1,
    explanation:
      "Path compression re-points every visited node directly to the set root during find(x), flattening future lookups to O(1).",
  },
  {
    q: "What is the amortized time complexity of DSU operations with path compression and union by rank?",
    options: ["O(log V)", "O(α(V)) (Inverse Ackermann, effectively < 5)", "O(V)", "O(1/V)"],
    answer: 1,
    explanation:
      "Together, path compression and union by rank achieve amortized O(α(V)) per operation, where α is the extremely slow-growing inverse Ackermann function.",
  },
  {
    q: "What does the Cut Property (Blue Rule) state?",
    options: [
      "Every cut must have an even number of edges",
      "For any cut (partition of vertices), a minimum-weight crossing edge is safe for an MST",
      "Cutting any edge in an MST creates two equal-weight components",
      "Cuts are only defined for planar graphs",
    ],
    answer: 1,
    explanation:
      "The Cut Property guarantees that the lightest edge crossing any valid partition (S, V \\ S) can always be included in some MST.",
  },
  {
    q: "What does the Cycle Property (Red Rule) state?",
    options: [
      "A tree with cycles has negative weight",
      "The strictly maximum-weight edge in any cycle cannot belong to any MST",
      "Every cycle in an MST must have length 3",
      "Cycles can be inverted by multiplying weights by −1",
    ],
    answer: 1,
    explanation:
      "If edge e is the heaviest edge in a cycle, removing it from any spanning tree spanning that cycle produces a strictly cheaper spanning tree.",
  },
  {
    q: "Does a Minimum Spanning Tree guarantee the shortest path between every pair of vertices?",
    options: [
      "Yes, that is the definition of an MST",
      "No; an MST minimizes total edge weight, not individual source-to-destination path distances",
      "Yes, but only for unweighted graphs",
      "Yes, if all edge weights are positive",
    ],
    answer: 1,
    explanation:
      "No! An MST minimizes overall network construction cost. The shortest path between two vertices in an MST can be longer than direct graph paths.",
  },
  {
    q: "If we add a constant C to every edge weight in a connected graph G, does the MST change?",
    options: [
      "Yes, heavier edges become favored",
      "No, the MST remains identical because every spanning tree has exactly V − 1 edges, shifting all total weights by (V − 1)C",
      "Yes, Prim's produces a different result than Kruskal's",
      "Only if C is negative",
    ],
    answer: 1,
    explanation:
      "Every spanning tree has strictly V − 1 edges. Adding C to every edge shifts the weight of every candidate spanning tree by (V − 1)C, preserving relative order.",
  },
  {
    q: "If we square all edge weights (w' = w² for w > 0), does the MST change?",
    options: [
      "Yes, squaring changes relative proportions",
      "No, since squaring is a strictly monotonic transformation for positive numbers, the relative order of edge weights is unchanged",
      "Yes, Kruskal's will fail",
      "Only if V > 10",
    ],
    answer: 1,
    explanation:
      "Monotonic transformations preserve the relative order of edge weights, so Kruskal and Prim will make the exact same greedy choices.",
  },
  {
    q: "How many edges are rejected by Kruskal's algorithm on a connected graph with V vertices and E edges?",
    options: ["E − V", "E − V + 1", "V − 1", "0"],
    answer: 1,
    explanation:
      "Kruskal's accepts exactly V − 1 edges. Therefore, exactly E − (V − 1) = E − V + 1 edges are rejected due to creating cycles.",
  },
  {
    q: "What is Union by Rank?",
    options: [
      "Sorting edges by weight before union",
      "Always attaching the root of the shorter tree under the root of the taller tree to minimize tree height",
      "Assigning random IDs to all nodes",
      "Reversing parent pointers every 2 steps",
    ],
    answer: 1,
    explanation:
      "Union by rank bounds the depth of any tree at O(log V) by attaching shorter trees beneath taller trees.",
  },
  {
    q: "In a Minimum Spanning Forest for a graph with V vertices and C connected components, how many total edges are selected?",
    options: ["V − 1", "V − C", "V + C", "C − 1"],
    answer: 1,
    explanation:
      "Each component i with V_i vertices has V_i − 1 edges. Summing over all C components gives Σ(V_i − 1) = V − C edges.",
  },
  {
    q: "What is the maximum number of edges in a simple undirected graph with V vertices?",
    options: ["V − 1", "V(V − 1) / 2", "V²", "2V"],
    answer: 1,
    explanation:
      "Every pair of vertices can have at most one edge: C(V, 2) = V(V − 1) / 2.",
  },
  {
    q: "Which of the following is a classic real-world application of Minimum Spanning Trees?",
    options: [
      "Laying telecommunication cables or electrical grids to connect cities at minimum total cost",
      "Single-linkage hierarchical clustering in data science",
      "2-approximation algorithm for the Metric Travelling Salesperson Problem (TSP)",
      "All of the above",
    ],
    answer: 3,
    explanation:
      "MSTs are used in network wiring, road networks, single-linkage clustering, and approximation algorithms like Christofides for TSP.",
  },
  {
    q: "Can a graph have multiple distinct Minimum Spanning Trees?",
    options: [
      "No, an MST is mathematically guaranteed to be unique under all circumstances",
      "Yes, if multiple edges have identical (tied) weights, multiple distinct trees with the same minimum total weight may exist",
      "Yes, but only in directed graphs",
      "Only when V is odd",
    ],
    answer: 1,
    explanation:
      "When tie weights exist, different tie-breaking choices can yield different spanning trees that all share the identical minimum total weight.",
  },
  {
    q: "Why does Prim's algorithm require an arbitrary starting vertex while Kruskal's does not?",
    options: [
      "Prim's is a tree-growing algorithm requiring a seed root; Kruskal's is a global forest-merging algorithm",
      "Prim's only works on directed graphs",
      "Kruskal's uses DFS while Prim's uses BFS",
      "Prim's requires positive weights only",
    ],
    answer: 0,
    explanation:
      "Prim grows a single contiguous tree starting from an initial seed node. Kruskal maintains a forest of disjoint trees, joining them globally.",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUIZ_QUESTIONS[current];

  const handlePick = (idx) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === q.answer) setScore((s) => s + 1);
  };

  const handleNext = () => {
    if (current + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
      return;
    }
    setCurrent((c) => c + 1);
    setSelected(null);
    setAnswered(false);
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center space-y-4 shadow-sm">
        <div className="text-4xl">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📚"}</div>
        <h3 className="text-2xl font-extrabold text-slate-900 font-mono">Quiz Completed!</h3>
        <p className="text-sm text-slate-600 font-medium">
          You scored <span className="font-bold text-slate-900">{score}</span> out of{" "}
          <span className="font-bold text-slate-900">{QUIZ_QUESTIONS.length}</span> ({pct}%)
        </p>
        <div className="w-full max-w-xs mx-auto bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className={`h-full ${pct >= 80 ? "bg-emerald-500" : pct >= 50 ? "bg-amber-500" : "bg-rose-500"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <button
          type="button"
          onClick={handleRestart}
          className="cursor-pointer px-5 py-2 bg-slate-900 text-white text-xs font-mono font-bold rounded-xl hover:bg-black transition-colors"
        >
          Retake 25-Question Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5 shadow-xs">
      <div className="flex items-center justify-between text-xs font-mono text-slate-500 border-b border-slate-100 pb-3">
        <span>
          Question {String(current + 1).padStart(2, "0")} of {QUIZ_QUESTIONS.length}
        </span>
        <span>
          Score: <strong className="text-slate-900">{score}</strong>
        </span>
      </div>

      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
        <div
          className="bg-blue-600 h-full transition-all duration-300"
          style={{ width: `${((current + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
        />
      </div>

      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">{q.q}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {q.options.map((opt, i) => {
          let btnStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50/30";
          if (answered) {
            if (i === q.answer) {
              btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-900 font-semibold";
            } else if (i === selected) {
              btnStyle = "bg-rose-50 border-rose-400 text-rose-900 font-semibold";
            } else {
              btnStyle = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
            }
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => handlePick(i)}
              className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-all duration-150 flex items-start gap-2.5 cursor-pointer ${btnStyle}`}
            >
              <span className="font-mono font-bold text-xs shrink-0 text-slate-400">
                {["A", "B", "C", "D"][i]}.
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl text-xs sm:text-sm text-blue-950 leading-relaxed font-sans">
          <strong className="font-mono font-bold text-blue-800 block mb-1">Explanation:</strong>
          {q.explanation}
        </div>
      )}

      {answered && (
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={handleNext}
            className="cursor-pointer px-5 py-2 bg-slate-900 hover:bg-black text-white rounded-xl text-xs font-mono font-bold transition-all shadow-xs"
          >
            {current + 1 >= QUIZ_QUESTIONS.length ? "Finish Quiz →" : "Next Question →"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   9. INTERVIEW QUESTIONS (TWO COLUMN)
───────────────────────────────────────── */
const INTERVIEW_QUESTIONS = [
  {
    num: 1,
    title: "What is a Minimum Spanning Tree? What conditions must it satisfy?",
    answer:
      "An MST is a subset of edges from a connected, weighted, undirected graph that links all V vertices with strictly V − 1 edges, contains no cycles, and achieves the minimum possible total edge weight.",
  },
  {
    num: 2,
    title: "Min Cost to Connect All Points",
    slug: "min-cost-to-connect-all-points",
    isLeetCode: true,
  },
  {
    num: 3,
    title: "Why does Kruskal's algorithm require Disjoint Set Union (Union-Find)?",
    answer:
      "Kruskal's sorts edges globally and examines them from cheapest to heaviest. To avoid creating cycles, it queries DSU: find(u) == find(v) in near-constant time. If distinct, union(u, v) merges their sets.",
  },
  {
    num: 4,
    title: "Redundant Connection",
    slug: "redundant-connection",
    isLeetCode: true,
  },
  {
    num: 5,
    title: "How does Prim's algorithm grow the MST? What is its greedy rule?",
    answer:
      "Prim's starts from an arbitrary initial node and maintains a growing tree. At every step, it examines all cut-crossing edges connecting the tree to unvisited nodes and greedily adds the minimum-weight edge.",
  },
  {
    num: 6,
    title: "Connecting Cities With Minimum Cost",
    slug: "connecting-cities-with-minimum-cost",
    isLeetCode: true,
  },
  {
    num: 7,
    title: "What is the Cut Property, and why does it prove greedy MST algorithms correct?",
    answer:
      "The Cut Property states that for any partition of vertices into sets S and V \\ S, the lightest edge crossing the cut boundary belongs to every MST. This guarantees that local greedy choices yield global optimality.",
  },
  {
    num: 8,
    title: "Optimize Water Distribution in a Village",
    slug: "optimize-water-distribution-in-a-village",
    isLeetCode: true,
  },
  {
    num: 9,
    title: "What is the Cycle Property (Red Rule)?",
    answer:
      "In any simple cycle C in a weighted graph, the strictly heaviest edge e cannot belong to any Minimum Spanning Tree because removing e leaves a cheaper path spanning all nodes in the cycle.",
  },
  {
    num: 10,
    title: "Number of Operations to Make Network Connected",
    slug: "number-of-operations-to-make-network-connected",
    isLeetCode: true,
  },
  {
    num: 11,
    title: "Why does an MST not necessarily contain shortest paths between vertices?",
    answer:
      "An MST optimizes the collective weight of the entire tree network (total edge sum). Shortest path algorithms (Dijkstra/BFS) minimize cumulative distance from source to destination, which often requires extra direct edges.",
  },
  {
    num: 12,
    title: "Find Critical and Pseudo-Critical Edges in MST",
    slug: "find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree",
    isLeetCode: true,
  },
  {
    num: 13,
    title: "Can MST algorithms handle negative edge weights?",
    answer:
      "Yes! Both Prim's and Kruskal's operate correctly on negative edge weights. Because every valid spanning tree contains strictly V − 1 edges, no infinite-loop cycles can form (unlike shortest path negative cycles).",
  },
  {
    num: 14,
    title: "What happens if a graph has duplicate edge weights?",
    answer:
      "If edge weights are not distinct, multiple different spanning trees may share the exact same minimum total weight. Both trees are equally valid MSTs.",
  },
  {
    num: 15,
    title: "What is Path Compression in DSU, and what is its time complexity?",
    answer:
      "Path compression re-points every vertex along a traversal path directly to the set root during find(x). Combined with union by rank, operations execute in amortized O(α(V)) time, which is effectively constant.",
  },
  {
    num: 16,
    title: "What is a Minimum Spanning Forest?",
    answer:
      "When a graph is disconnected with C components, no single spanning tree can span all vertices. Finding the MST within each component yields a Minimum Spanning Forest containing exactly V − C edges.",
  },
];

/* ─────────────────────────────────────────
   10. RECOMMENDED LEETCODE PROBLEMS
───────────────────────────────────────── */
const LEETCODE_DATA = [
  {
    num: 1584,
    title: "Min Cost to Connect All Points",
    diff: "Medium",
    tag: "Prim / Kruskal",
    slug: "min-cost-to-connect-all-points",
  },
  {
    num: 1135,
    title: "Connecting Cities With Minimum Cost",
    diff: "Medium",
    tag: "Kruskal / DSU",
    slug: "connecting-cities-with-minimum-cost",
  },
  {
    num: 684,
    title: "Redundant Connection",
    diff: "Medium",
    tag: "Union-Find Cycle",
    slug: "redundant-connection",
  },
  {
    num: 1168,
    title: "Optimize Water Distribution in a Village",
    diff: "Hard",
    tag: "Virtual Node MST",
    slug: "optimize-water-distribution-in-a-village",
  },
  {
    num: 1489,
    title: "Find Critical and Pseudo-Critical Edges in MST",
    diff: "Hard",
    tag: "MST Variation",
    slug: "find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree",
  },
  {
    num: 1319,
    title: "Number of Operations to Make Network Connected",
    diff: "Medium",
    tag: "Components / DSU",
    slug: "number-of-operations-to-make-network-connected",
  },
];

/* ─────────────────────────────────────────
   11. QUICK REVISION CHEATSHEET
───────────────────────────────────────── */
const REVISION_DATA = [
  "Spanning Tree: Subgraph connecting all V vertices with strictly V − 1 edges and no cycles.",
  "MST: Spanning tree with the minimum possible sum of edge weights: W(MST) = Σ w(e).",
  "Disconnected Graph: No single MST exists; yields Minimum Spanning Forest with V − C edges.",
  "Uniqueness: If all edge weights in a connected graph are unique, the MST is strictly unique.",
  "Negative Weights: MST algorithms work with negative weights without any modifications.",
  "Cut Property: Lightest edge crossing any vertex partition cut (S, V \\ S) is safe for MST.",
  "Cycle Property: The strictly maximum-weight edge in any simple cycle is never in the MST.",
  "Prim's: Vertex-centric growing tree; repeatedly picks minimum crossing edge in O((V + E) log V).",
  "Kruskal's: Edge-centric global sort; adds smallest safe edge avoiding cycles in O(E log E).",
  "DSU: Path compression + union by rank delivers near-constant amortized O(α(V)) operations.",
  "MST vs Shortest Path: MST minimizes total network weight; Dijkstra minimizes path from source.",
  "Dense Graphs: Prim with adjacency matrix O(V²) outperforms Kruskal O(E log E) when E ≈ V².",
];

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Spanning Tree", "#fundamentals"],
  ["Diagrams", "#diagrams"],
  ["Validator", "#validator"],
  ["Playground", "#playground"],
  ["Prim's Algorithm", "#prims"],
  ["Prim Bounds", "#prims-complexity"],
  ["Kruskal's Algorithm", "#kruskals"],
  ["Kruskal Bounds", "#kruskals-complexity"],
  ["DSU / Union-Find", "#dsu"],
  ["Theorems", "#theorems"],
  ["MST vs Dijkstra", "#mst-vs-shortest-path"],
  ["Invariants", "#special-scenarios"],
  ["Decision Matrix", "#comparison"],
  ["C++ Code", "#code"],
  ["Quiz", "#quiz"],
  ["Interview Prep", "#interview"],
  ["LeetCode", "#leetcode"],
];

/* ─────────────────────────────────────────
   12. MAIN MST COMPONENT
───────────────────────────────────────── */
export default function MST() {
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
            <SectionMarker>NON-LINEAR DATA STRUCTURES · SPANNING TREES</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 15
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-4">
            Minimum Spanning Tree (MST)
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed mb-6">
            A <span className="text-blue-700 font-bold">Minimum Spanning Tree (MST)</span> connects all vertices of a connected,
            weighted, undirected graph with the minimum possible total edge weight without introducing cycles. It forms the foundation
            for network routing, electrical distribution grids, clustering analysis, and telecommunications infrastructure.
          </p>

          <div className="border-l-2 border-blue-600 pl-4 py-1.5 mb-6">
            <span className="text-blue-700 uppercase tracking-wider text-[11px] font-mono block font-bold mb-0.5">
              Core Topological Invariant
            </span>
            <p className="font-mono text-xs sm:text-sm text-slate-900 font-semibold">
              G = (V, E) | Spanning Tree: |T| = V − 1 edges | W(MST) = min Σ w(e) | Zero Cycles | One Connected Component
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
            {[
              ["Tree Invariant", "V − 1 Edges", "blue"],
              ["Acyclicity", "Zero Cycles", "green"],
              ["Prim's Algorithm", "O((V + E) log V)", "purple"],
              ["Kruskal's Algorithm", "O(E log E)", "yellow"],
              ["DSU Set Operation", "O(α(V)) Amortized", "red"],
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

        {/* ── 01. MST FUNDAMENTALS & CONDITIONS ── */}
        <Section id="fundamentals">
          <SectionTitle marker="THEORETICAL FOUNDATION">01. What is a Spanning Tree?</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Given an undirected connected graph <code>G = (V, E)</code>, a <strong>Spanning Tree</strong>{" "}
              <code>T = (V, E')</code> is a minimal connected subgraph that satisfies four fundamental topological conditions:
            </p>

            <div className="space-y-3 text-slate-700 text-sm sm:text-base pt-1">
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">01.</span>
                <p><strong>Spans All Vertices:</strong> Every vertex v ∈ V must belong to the tree; no isolated or missing nodes are permitted.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">02.</span>
                <p><strong>Strictly Connected:</strong> A simple path exists between every pair of vertices, ensuring exactly one connected component.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">03.</span>
                <p><strong>Zero Cycles (Acyclic):</strong> Contains no closed paths. Removing any tree edge immediately disconnects the structure.</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">04.</span>
                <p><strong>Exactly V − 1 Edges:</strong> Adding any edge creates a cycle; removing any edge divides the tree into two disjoint components.</p>
              </div>
            </div>

            <p className="pt-2">
              When edges carry real-valued numeric costs or weights, the <strong>Minimum Spanning Tree (MST)</strong>{" "}
              is the spanning tree that minimizes the total edge cost:
            </p>

            <FormulaVariables
              vars={[
                ["V", "Total number of vertices in graph G"],
                ["E", "Total number of edges in graph G"],
                ["E_MST", "Number of edges selected in the minimum spanning tree"],
                ["w(e)", "Numeric weight assigned to edge e"],
                ["W(MST)", "Total cumulative weight of the minimum spanning tree"],
              ]}
            />

            <div className="space-y-2">
              <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                E_MST = V − 1
              </p>
              <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                W(MST) = Σ w(e)  [for all e ∈ T]
              </p>
            </div>
          </div>
        </Section>

        {/* ── 02. CONCEPTUAL DIAGRAMS ── */}
        <Section id="diagrams">
          <SectionTitle marker="VISUAL COMPARISONS">02. Conceptual Diagrams: Graph vs Spanning Trees</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Observe the structural transformation below: the original complete graph contains cycles.
              An arbitrary spanning tree keeps all vertices connected with V − 1 edges, while the MST selects the
              cheapest edges to minimize the total weight:
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {/* Diagram 1: Original Graph */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2 text-center">
                <span className="font-mono font-bold text-xs text-slate-700 uppercase block">
                  1. Original Graph (K₄)
                </span>
                <svg viewBox="0 0 160 110" className="w-full h-auto max-h-[110px] mx-auto">
                  <line x1={30} y1={30} x2={130} y2={30} stroke="#475569" strokeWidth={1.5} />
                  <line x1={30} y1={30} x2={30} y2={80} stroke="#475569" strokeWidth={1.5} />
                  <line x1={130} y1={30} x2={130} y2={80} stroke="#475569" strokeWidth={1.5} />
                  <line x1={30} y1={80} x2={130} y2={80} stroke="#475569" strokeWidth={1.5} />
                  <line x1={30} y1={30} x2={130} y2={80} stroke="#475569" strokeWidth={1.5} />
                  <line x1={130} y1={30} x2={30} y2={80} stroke="#475569" strokeWidth={1.5} />
                  {[
                    { id: "A", x: 30, y: 30 },
                    { id: "B", x: 130, y: 30 },
                    { id: "C", x: 30, y: 80 },
                    { id: "D", x: 130, y: 80 },
                  ].map((n) => (
                    <g key={n.id}>
                      <circle cx={n.x} cy={n.y} r={11} fill="#ffffff" stroke="#0f172a" strokeWidth={2} />
                      <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                        {n.id}
                      </text>
                    </g>
                  ))}
                </svg>
                <p className="text-[11px] text-slate-500 font-mono">4 Vertices, 6 Edges, 3 Cycles</p>
              </div>

              {/* Diagram 2: Arbitrary Spanning Tree */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2 text-center">
                <span className="font-mono font-bold text-xs text-amber-700 uppercase block">
                  2. Valid Spanning Tree (Suboptimal)
                </span>
                <svg viewBox="0 0 160 110" className="w-full h-auto max-h-[110px] mx-auto">
                  <line x1={30} y1={30} x2={130} y2={30} stroke="#f59e0b" strokeWidth={2.5} />
                  <line x1={130} y1={30} x2={130} y2={80} stroke="#f59e0b" strokeWidth={2.5} />
                  <line x1={130} y1={80} x2={30} y2={80} stroke="#f59e0b" strokeWidth={2.5} />
                  <line x1={30} y1={30} x2={30} y2={80} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={30} y1={30} x2={130} y2={80} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={130} y1={30} x2={30} y2={80} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                  {[
                    { id: "A", x: 30, y: 30 },
                    { id: "B", x: 130, y: 30 },
                    { id: "C", x: 30, y: 80 },
                    { id: "D", x: 130, y: 80 },
                  ].map((n) => (
                    <g key={n.id}>
                      <circle cx={n.x} cy={n.y} r={11} fill="#ffffff" stroke="#f59e0b" strokeWidth={2} />
                      <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                        {n.id}
                      </text>
                    </g>
                  ))}
                </svg>
                <p className="text-[11px] text-amber-800 font-mono">3 Edges (V − 1), No Cycles, W = 16</p>
              </div>

              {/* Diagram 3: Optimal MST */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2 text-center">
                <span className="font-mono font-bold text-xs text-emerald-700 uppercase block">
                  3. Minimum Spanning Tree (MST)
                </span>
                <svg viewBox="0 0 160 110" className="w-full h-auto max-h-[110px] mx-auto">
                  <line x1={30} y1={30} x2={30} y2={80} stroke="#10b981" strokeWidth={3} />
                  <line x1={30} y1={80} x2={130} y2={80} stroke="#10b981" strokeWidth={3} />
                  <line x1={130} y1={80} x2={130} y2={30} stroke="#10b981" strokeWidth={3} />
                  <line x1={30} y1={30} x2={130} y2={30} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={30} y1={30} x2={130} y2={80} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                  <line x1={130} y1={30} x2={30} y2={80} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 3" />
                  {[
                    { id: "A", x: 30, y: 30 },
                    { id: "B", x: 130, y: 30 },
                    { id: "C", x: 30, y: 80 },
                    { id: "D", x: 130, y: 80 },
                  ].map((n) => (
                    <g key={n.id}>
                      <circle cx={n.x} cy={n.y} r={11} fill="#ffffff" stroke="#10b981" strokeWidth={2} />
                      <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                        {n.id}
                      </text>
                    </g>
                  ))}
                </svg>
                <p className="text-[11px] text-emerald-800 font-mono">3 Edges (V − 1), Optimal Total W = 9</p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 03. SPANNING TREE VALIDATOR ── */}
        <Section id="validator">
          <SectionTitle marker="INTERACTIVE VALIDATION">03. Interactive Spanning Tree Validator</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Toggle edges on the graph below. Watch in real time how the validator enforces all three
              essential tree constraints: <strong>V − 1 edge count</strong>, <strong>connectivity</strong>,
              and <strong>zero cycles</strong>:
            </p>

            <SpanningTreeValidator />
          </div>
        </Section>

        {/* ── 04. MST GRAPH PLAYGROUND ── */}
        <Section id="playground">
          <SectionTitle marker="INTERACTIVE ENGINE">04. MST Graph Playground</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Build your own weighted graph. Add or remove vertices and custom-weighted edges, and watch the dynamic
              MST engine calculate the minimal spanning tree and total weight in real time:
            </p>

            <MSTPlayground />
          </div>
        </Section>

        {/* ── 05. PRIM'S ALGORITHM ── */}
        <Section id="prims">
          <SectionTitle marker="VERTEX-CENTRIC GROWING TREE">05. Prim's Algorithm</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              <strong>Prim's Algorithm</strong> starts from an arbitrary seed vertex and expands a single contiguous
              tree. At each step, it identifies the cut boundary separating visited tree nodes from unvisited nodes,
              and greedily selects the minimum-weight crossing edge:
            </p>

            <div className="space-y-2 text-slate-700 text-sm sm:text-base font-medium">
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">01.</span>
                <span>Choose an arbitrary starting vertex s and mark it as visited in the MST set.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">02.</span>
                <span>Inspect all candidate edges crossing from visited vertices to unvisited vertices (the cut boundary).</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">03.</span>
                <span>Pick the crossing edge with the minimum weight (safe edge by the Cut Property).</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">04.</span>
                <span>Add the selected edge to the MST and mark the destination vertex as visited.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">05.</span>
                <span>Repeat until all V vertices are visited and exactly V − 1 edges are selected.</span>
              </div>
            </div>

            <PrimsVisualizer />
          </div>
        </Section>

        {/* ── 06. PRIM'S COMPLEXITY ── */}
        <Section id="prims-complexity">
          <SectionTitle marker="ALGORITHMIC BOUNDS">06. Prim's Complexity &amp; Data Structures</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <FormulaVariables
              vars={[
                ["V", "Total vertices in graph"],
                ["E", "Total edges in graph"],
                ["log V", "Height of binary min-heap priority queue"],
              ]}
            />

            <div className="space-y-3 text-slate-700 text-sm sm:text-base">
              <div>
                <span className="font-mono font-bold text-slate-900">Adjacency Matrix Implementation — O(V²):</span> Optimal for dense graphs where E ≈ V². Avoids priority queue maintenance overhead.
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">Binary Heap + Adjacency List — O((V + E) log V):</span> Standard competitive programming implementation. Optimal for sparse graphs.
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">Fibonacci Heap (Theoretical) — O(E + V log V):</span> Decreases keys in O(1) amortized time, providing the asymptotically fastest theoretical bound.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 07. KRUSKAL'S ALGORITHM ── */}
        <Section id="kruskals">
          <SectionTitle marker="GLOBAL EDGE-CENTRIC SORT">07. Kruskal's Algorithm</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              <strong>Kruskal's Algorithm</strong> adopts a global forest-merging strategy. Instead of growing
              one tree from a seed vertex, it sorts all edges globally by weight and examines them from smallest
              to largest, using Disjoint Set Union (DSU) to avoid creating cycles:
            </p>

            <div className="space-y-2 text-slate-700 text-sm sm:text-base font-medium">
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">01.</span>
                <span>Sort all E edges globally in non-decreasing order of weight: w(e₁) ≤ w(e₂) ≤ ... ≤ w(e_E).</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">02.</span>
                <span>Initialize each of the V vertices as its own independent DSU component set.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">03.</span>
                <span>For each sorted edge (u, v): check if find(u) ≠ find(v). If true, accept edge and union(u, v).</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">04.</span>
                <span>If find(u) == find(v), reject the edge because adding it would form a cycle.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono font-bold text-blue-700 shrink-0">05.</span>
                <span>Terminate as soon as exactly V − 1 edges have been accepted into the MST.</span>
              </div>
            </div>

            <KruskalsVisualizer />
          </div>
        </Section>

        {/* ── 08. KRUSKAL'S COMPLEXITY ── */}
        <Section id="kruskals-complexity">
          <SectionTitle marker="ALGORITHMIC BOUNDS">08. Kruskal's Complexity Analysis</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <FormulaVariables
              vars={[
                ["V", "Total vertices"],
                ["E", "Total edges"],
                ["α(V)", "Inverse Ackermann function (α(V) < 5 for all practical universe sizes)"],
              ]}
            />

            <div className="space-y-3 text-slate-700 text-sm sm:text-base">
              <div>
                <span className="font-mono font-bold text-slate-900">01. Edge Sorting Step — O(E log E):</span> Dominates the overall runtime. Note that O(E log E) = O(E log V) because E ≤ V².
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">02. DSU Cycle Checks — O(E · α(V)) ≈ O(E):</span> Path compression + union by rank/size makes each set find and union near-constant time.
              </div>
              <div>
                <span className="font-mono font-bold text-slate-900">03. Overall Time Complexity — O(E log E):</span> Highly efficient for sparse graphs (E ≈ V) where sorting is extremely fast.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 09. DSU DEEP DIVE ── */}
        <Section id="dsu">
          <SectionTitle marker="CORE DATA STRUCTURE">09. Disjoint Set Union (DSU / Union-Find)</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Kruskal's algorithm relies on <strong>Disjoint Set Union (DSU)</strong> to maintain dynamic
              connectivity. Two critical optimizations ensure near-constant performance:
            </p>

            <div className="space-y-4 text-slate-700 text-sm sm:text-base">
              <div>
                <h3 className="font-bold text-slate-900 font-mono text-base mb-1">1. Path Compression</h3>
                <p className="mb-2">
                  During <code>find(x)</code>, point every node along the lookup traversal directly to the root, flattening the tree into a star graph:
                </p>
                <p className="font-mono text-xs sm:text-sm bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-blue-900 font-bold">
                  parent[x] = find(parent[x]);
                </p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 font-mono text-base mb-1">2. Union by Rank / Size</h3>
                <p className="mb-2">
                  During <code>union(x, y)</code>, attach the shallower tree underneath the root of the deeper tree, keeping tree height bounded by O(log V):
                </p>
                <p className="font-mono text-xs sm:text-sm bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-emerald-900 font-bold">
                  if (rank[rx] &lt; rank[ry]) parent[rx] = ry;
                </p>
              </div>
            </div>

            <DSUVisualizer />
          </div>
        </Section>

        {/* ── 10. CUT & CYCLE PROPERTIES ── */}
        <Section id="theorems">
          <SectionTitle marker="MATHEMATICAL PROOFS">10. The Cut &amp; Cycle Properties</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Why do greedy algorithms always succeed for MST? Their correctness is anchored in two dual
              theorems from matroid theory:
            </p>

            <div className="space-y-4 text-slate-700 text-sm sm:text-base">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 font-mono text-base">The Cut Property (Blue Rule)</h3>
                  <Badge color="blue">Safe to Add</Badge>
                </div>
                <p>
                  For any partition of the vertex set into sets S and V \ S, the lightest edge crossing the cut boundary is guaranteed to belong to some Minimum Spanning Tree. This guarantees the greedy correctness of <strong>Prim's Algorithm</strong>, which always selects the minimum crossing edge from the visited set to the unvisited set.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-slate-900 font-mono text-base">The Cycle Property (Red Rule)</h3>
                  <Badge color="red">Safe to Discard</Badge>
                </div>
                <p>
                  For any simple cycle C in the graph, the strictly heaviest edge in C cannot belong to any Minimum Spanning Tree. This guarantees the correctness of <strong>Kruskal's Algorithm</strong>, because discarding an edge that would create a cycle safely removes the heaviest edge from that cycle.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 11. MST VS SHORTEST PATH TREE ── */}
        <Section id="mst-vs-shortest-path">
          <SectionTitle marker="CRITICAL INTERVIEW DISTINCTION">11. MST vs Shortest Path Tree</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              A frequent interview trap is confusing a <strong>Minimum Spanning Tree (MST)</strong> with a{" "}
              <strong>Shortest Path Tree (Dijkstra)</strong>. They optimize completely different objective functions:
            </p>

            <div className="space-y-4 text-slate-700 text-sm sm:text-base">
              <div>
                <h3 className="font-bold text-slate-900 font-mono text-base mb-1">Minimum Spanning Tree (MST)</h3>
                <p>
                  <strong>Objective:</strong> Minimizes the global sum of all edge weights in the tree (min Σ w(e)). It connects all vertices with minimal total cable/infrastructure cost. The tree is global and independent of any single starting source, and correctly handles negative edge weights.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-slate-900 font-mono text-base mb-1">Shortest Path Tree (SPT / Dijkstra)</h3>
                <p>
                  <strong>Objective:</strong> Minimizes the individual path distance from one specific source vertex to every other vertex (min dist(s, v)). It optimizes individual latency rather than total construction cost. It is strictly source-dependent, and Dijkstra fails if negative edge weights exist.
                </p>
              </div>

              <div className="border-l-2 border-amber-500 pl-4 py-1.5 text-xs sm:text-sm text-slate-700">
                <span className="font-bold text-amber-900 block font-mono">Counterexample:</span>
                Consider a triangle with vertices A, B, C with weights A–B (4), A–C (4), B–C (5). The MST consists of edges (A, B) and (A, C) with total weight 8. In this MST, the path length from B to C is 4 + 4 = 8. However, the direct shortest path from B to C in the graph is 5! Thus, an MST does not necessarily contain the shortest paths between all pairs of vertices.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 12. SPECIAL SCENARIOS ── */}
        <Section id="special-scenarios">
          <SectionTitle marker="EDGE CASES &amp; INVARIANTS">12. Special Scenarios &amp; Invariants</SectionTitle>
          <div className="space-y-3 text-slate-700 text-sm sm:text-base">
            <div>
              <span className="font-mono font-bold text-slate-900">01. Unique vs Multiple MSTs:</span> If all edge weights in a connected graph are strictly distinct, the MST is unique. If equal weights exist, multiple distinct spanning trees with identical minimum total weight may be possible.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">02. Disconnected Graphs (Minimum Spanning Forest):</span> A disconnected graph with C components cannot have a single spanning tree. Running Kruskal's or Prim's on all components yields a Minimum Spanning Forest containing exactly V − C edges.
            </div>
            <div>
              <span className="font-mono font-bold text-slate-900">03. Negative Edge Weights:</span> Unlike Dijkstra's algorithm, both Prim's and Kruskal's algorithms work correctly with negative edge weights without any modifications. (Adding a uniform constant C to all edges does not alter the MST edge selection because every spanning tree has strictly V − 1 edges).
            </div>
          </div>
        </Section>

        {/* ── 13. PRIM VS KRUSKAL COMPARISON ── */}
        <Section id="comparison">
          <SectionTitle marker="DECISION MATRIX">13. Prim's vs Kruskal's Decision Matrix</SectionTitle>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse font-mono">
              <thead>
                <tr className="border-b-2 border-slate-300 bg-slate-100 text-slate-700">
                  <th className="p-3">Attribute</th>
                  <th className="p-3 text-blue-700">Prim's Algorithm</th>
                  <th className="p-3 text-emerald-700">Kruskal's Algorithm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs">
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">Core Strategy</td>
                  <td className="p-3 text-slate-700">Vertex-centric; grows single tree from seed</td>
                  <td className="p-3 text-slate-700">Edge-centric; merges disjoint forest globally</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">Starting Vertex</td>
                  <td className="p-3 text-slate-700">Requires a chosen start vertex</td>
                  <td className="p-3 text-slate-700">No start vertex needed (global edge sort)</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">Time (Sparse Graphs)</td>
                  <td className="p-3 text-slate-700">O((V + E) log V) with binary heap</td>
                  <td className="p-3 text-emerald-700 font-bold">O(E log E) — exceptionally fast</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">Time (Dense Graphs)</td>
                  <td className="p-3 text-blue-700 font-bold">O(V²) with adjacency matrix</td>
                  <td className="p-3 text-slate-700">O(E log E) — slower due to sorting V² edges</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">Primary Data Structure</td>
                  <td className="p-3 text-slate-700">Min-Heap / Priority Queue</td>
                  <td className="p-3 text-slate-700">Disjoint Set Union (DSU)</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">Cycle Prevention</td>
                  <td className="p-3 text-slate-700">Implicit (only visits unvisited vertices)</td>
                  <td className="p-3 text-slate-700">Explicit (checked via DSU find)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 14. C++ IMPLEMENTATIONS ── */}
        <Section id="code">
          <SectionTitle marker="SOURCE CODE">14. Complete C++ Implementations</SectionTitle>
          <div className="space-y-6">
            <EditorialCode
              title="Prim's Algorithm (Priority Queue & Adjacency List — O((V + E) log V))"
              language="C++"
              code={`#include <iostream>
#include <vector>
#include <queue>
#include <climits>

using namespace std;

typedef pair<int, int> pii; // {weight, destination}

void primMST(int V, const vector<vector<pii>>& adj, int startNode = 0) {
    // Min-heap storing pairs: {edge_weight, vertex}
    priority_queue<pii, vector<pii>, greater<pii>> pq;

    vector<int> key(V, INT_MAX);
    vector<int> parent(V, -1);
    vector<bool> inMST(V, false);

    key[startNode] = 0;
    pq.push({0, startNode});

    int totalWeight = 0;

    while (!pq.empty()) {
        int u = pq.top().second;
        pq.pop();

        if (inMST[u]) continue; // Skip stale heap entries
        inMST[u] = true;
        totalWeight += key[u];

        for (const auto& [w, v] : adj[u]) {
            if (!inMST[v] && w < key[v]) {
                key[v] = w;
                parent[v] = u;
                pq.push({key[v], v});
            }
        }
    }

    cout << "Prim MST Total Weight: " << totalWeight << "\\nSelected Edges:\\n";
    for (int v = 0; v < V; v++) {
        if (parent[v] != -1) {
            cout << "  " << parent[v] << " - " << v << " (weight = " << key[v] << ")\\n";
        }
    }
}`}
            />

            <EditorialCode
              title="Kruskal's Algorithm with DSU (Path Compression + Union by Rank — O(E log E))"
              language="C++"
              code={`#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>

using namespace std;

class DSU {
    vector<int> parent, rank_;
public:
    DSU(int n) : parent(n), rank_(n, 0) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int i) {
        if (parent[i] == i) return i;
        return parent[i] = find(parent[i]); // Path compression
    }

    bool unite(int i, int j) {
        int rootI = find(i);
        int rootJ = find(j);
        if (rootI == rootJ) return false; // Cycle detected

        // Union by rank
        if (rank_[rootI] < rank_[rootJ]) {
            parent[rootI] = rootJ;
        } else if (rank_[rootI] > rank_[rootJ]) {
            parent[rootJ] = rootI;
        } else {
            parent[rootJ] = rootI;
            rank_[rootI]++;
        }
        return true;
    }
};

struct Edge {
    int u, v, w;
    bool operator<(const Edge& other) const {
        return w < other.w;
    }
};

void kruskalMST(int V, vector<Edge>& edges) {
    // 1. Sort all edges globally by weight
    sort(edges.begin(), edges.end());

    DSU dsu(V);
    vector<Edge> mst;
    int totalWeight = 0;

    for (const auto& e : edges) {
        if (dsu.unite(e.u, e.v)) {
            mst.push_back(e);
            totalWeight += e.w;
            if (mst.size() == V - 1) break; // Early exit
        }
    }

    cout << "Kruskal MST Total Weight: " << totalWeight << "\\nSelected Edges:\\n";
    for (const auto& e : mst) {
        cout << "  " << e.u << " - " << e.v << " (weight = " << e.w << ")\\n";
    }
}`}
            />
          </div>
        </Section>

        {/* ── 15. 25-QUESTION QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">15. Comprehensive 25-Question Quiz</SectionTitle>
          <Quiz />
        </Section>

        {/* ── 16. TOP INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="FAANG &amp; TOP TECH PREPARATION">16. Top Interview Questions</SectionTitle>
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

        {/* ── 17. RECOMMENDED LEETCODE PROBLEMS ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">17. Recommended LeetCode Problems</SectionTitle>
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

        {/* ── 19. BOTTOM FOOTER NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/graphs"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: GRAPH DATA STRUCTURES</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/dijkstra"
              onClick={() => navigate("/dijkstra")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: DIJKSTRA'S ALGORITHM →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}