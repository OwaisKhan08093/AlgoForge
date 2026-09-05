import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   1. SYNTAX HIGHLIGHTING & EDITORIAL CODE
───────────────────────────────────────── */
const KW_LIST =
  "int|void|char|bool|string|vector|queue|priority_queue|greater|pair|stack|unordered_map|unordered_set|map|set|list|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include";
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
   3. GRAPH TYPE DIAGRAMS (11 TYPES)
───────────────────────────────────────── */
function GraphTypesGallery() {
  const types = [
    {
      title: "1. Undirected Graph",
      desc: "Edges are bidirectional with no orientation. An edge between u and v allows two-way traversal: (u, v) = (v, u).",
      formula: "Σ deg(v) = 2E",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          <line x1={30} y1={30} x2={130} y2={30} stroke="#475569" strokeWidth={2} />
          <line x1={30} y1={30} x2={30} y2={80} stroke="#475569" strokeWidth={2} />
          <line x1={130} y1={30} x2={130} y2={80} stroke="#475569" strokeWidth={2} />
          <line x1={30} y1={80} x2={130} y2={80} stroke="#475569" strokeWidth={2} />
          {[
            { id: "A", x: 30, y: 30 },
            { id: "B", x: 130, y: 30 },
            { id: "C", x: 30, y: 80 },
            { id: "D", x: 130, y: 80 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={12} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
              <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      title: "2. Directed Graph (Digraph)",
      desc: "Edges possess directional arrowheads. Traversal is permitted strictly from the source vertex to destination: (u, v) ≠ (v, u).",
      formula: "Σ indeg(v) = Σ outdeg(v) = E",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          <defs>
            <marker id="arr-types" viewBox="0 0 10 10" refX="19" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
            </marker>
          </defs>
          <line x1={30} y1={30} x2={130} y2={30} stroke="#475569" strokeWidth={2} markerEnd="url(#arr-types)" />
          <line x1={130} y1={30} x2={130} y2={80} stroke="#475569" strokeWidth={2} markerEnd="url(#arr-types)" />
          <line x1={130} y1={80} x2={30} y2={80} stroke="#475569" strokeWidth={2} markerEnd="url(#arr-types)" />
          <line x1={30} y1={80} x2={30} y2={30} stroke="#475569" strokeWidth={2} markerEnd="url(#arr-types)" />
          {[
            { id: "A", x: 30, y: 30 },
            { id: "B", x: 130, y: 30 },
            { id: "D", x: 130, y: 80 },
            { id: "C", x: 30, y: 80 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={12} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
              <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      title: "3. Weighted Graph",
      desc: "Every edge carries an associated numeric cost, distance, or capacity. Used extensively in GPS routing and network bandwidth.",
      formula: "Cost(path) = Σ w(e)",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          <line x1={30} y1={30} x2={130} y2={30} stroke="#475569" strokeWidth={2} />
          <line x1={30} y1={30} x2={80} y2={80} stroke="#475569" strokeWidth={2} />
          <line x1={130} y1={30} x2={80} y2={80} stroke="#475569" strokeWidth={2} />
          <text x={80} y={23} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#2563eb" fontFamily="monospace">
            w: 5
          </text>
          <text x={43} y={65} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#2563eb" fontFamily="monospace">
            w: 2
          </text>
          <text x={117} y={65} textAnchor="middle" fontSize={10} fontWeight="bold" fill="#2563eb" fontFamily="monospace">
            w: 7
          </text>
          {[
            { id: "A", x: 30, y: 30 },
            { id: "B", x: 130, y: 30 },
            { id: "C", x: 80, y: 80 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={12} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
              <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      title: "4. Unweighted Graph",
      desc: "All edges are considered identical with uniform unit cost (weight = 1). Shortest path is solved directly using simple BFS.",
      formula: "Distance = Number of hops",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          <line x1={30} y1={50} x2={80} y2={25} stroke="#475569" strokeWidth={2} />
          <line x1={80} y1={25} x2={130} y2={50} stroke="#475569" strokeWidth={2} />
          <line x1={30} y1={50} x2={80} y2={75} stroke="#475569" strokeWidth={2} />
          <line x1={80} y1={75} x2={130} y2={50} stroke="#475569" strokeWidth={2} />
          {[
            { id: "0", x: 30, y: 50 },
            { id: "1", x: 80, y: 25 },
            { id: "2", x: 80, y: 75 },
            { id: "3", x: 130, y: 50 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={12} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
              <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      title: "5. DAG (Directed Acyclic Graph)",
      desc: "Directed graph containing strictly NO directed cycles. Essential for task dependencies, compiler ASTs, and topological sorting.",
      formula: "Topological ordering guaranteed",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          <line x1={30} y1={50} x2={80} y2={25} stroke="#475569" strokeWidth={2} markerEnd="url(#arr-types)" />
          <line x1={30} y1={50} x2={80} y2={75} stroke="#475569" strokeWidth={2} markerEnd="url(#arr-types)" />
          <line x1={80} y1={25} x2={130} y2={50} stroke="#475569" strokeWidth={2} markerEnd="url(#arr-types)" />
          <line x1={80} y1={75} x2={130} y2={50} stroke="#475569" strokeWidth={2} markerEnd="url(#arr-types)" />
          {[
            { id: "A", x: 30, y: 50 },
            { id: "B", x: 80, y: 25 },
            { id: "C", x: 80, y: 75 },
            { id: "D", x: 130, y: 50 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={12} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
              <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      title: "6. Bipartite Graph",
      desc: "Vertices partition into two independent sets (Set A and Set B) such that every edge joins a vertex in A to a vertex in B.",
      formula: "No odd-length cycles",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          <line x1={40} y1={25} x2={120} y2={25} stroke="#475569" strokeWidth={2} />
          <line x1={40} y1={25} x2={120} y2={75} stroke="#475569" strokeWidth={2} />
          <line x1={40} y1={75} x2={120} y2={25} stroke="#475569" strokeWidth={2} />
          <line x1={40} y1={75} x2={120} y2={75} stroke="#475569" strokeWidth={2} />
          <circle cx={40} cy={25} r={11} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={1.5} />
          <circle cx={40} cy={75} r={11} fill="#3b82f6" stroke="#1d4ed8" strokeWidth={1.5} />
          <circle cx={120} cy={25} r={11} fill="#f59e0b" stroke="#b45309" strokeWidth={1.5} />
          <circle cx={120} cy={75} r={11} fill="#f59e0b" stroke="#b45309" strokeWidth={1.5} />
          <text x={40} y={29} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#fff" fontFamily="monospace">A1</text>
          <text x={40} y={79} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#fff" fontFamily="monospace">A2</text>
          <text x={120} y={29} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#fff" fontFamily="monospace">B1</text>
          <text x={120} y={79} textAnchor="middle" fontSize={9} fontWeight="bold" fill="#fff" fontFamily="monospace">B2</text>
        </svg>
      ),
    },
    {
      title: "7. Complete Graph (Kn)",
      desc: "Every vertex connects directly to every other vertex by a unique edge. A complete graph with V vertices has maximum density.",
      formula: "E = V(V - 1) / 2",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          <line x1={40} y1={30} x2={120} y2={30} stroke="#475569" strokeWidth={2} />
          <line x1={40} y1={30} x2={40} y2={80} stroke="#475569" strokeWidth={2} />
          <line x1={40} y1={30} x2={120} y2={80} stroke="#475569" strokeWidth={2} />
          <line x1={120} y1={30} x2={40} y2={80} stroke="#475569" strokeWidth={2} />
          <line x1={120} y1={30} x2={120} y2={80} stroke="#475569" strokeWidth={2} />
          <line x1={40} y1={80} x2={120} y2={80} stroke="#475569" strokeWidth={2} />
          {[
            { id: "1", x: 40, y: 30 },
            { id: "2", x: 120, y: 30 },
            { id: "3", x: 40, y: 80 },
            { id: "4", x: 120, y: 80 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={11} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
              <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      title: "8. Connected Graph",
      desc: "An undirected graph where a path exists between every pair of vertices. Traversal starting from any vertex reaches all nodes.",
      formula: "Components = 1 (Min E = V - 1)",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          <line x1={25} y1={50} x2={60} y2={25} stroke="#475569" strokeWidth={2} />
          <line x1={60} y1={25} x2={100} y2={25} stroke="#475569" strokeWidth={2} />
          <line x1={100} y1={25} x2={135} y2={50} stroke="#475569" strokeWidth={2} />
          <line x1={60} y1={25} x2={80} y2={75} stroke="#475569" strokeWidth={2} />
          {[
            { id: "A", x: 25, y: 50 },
            { id: "B", x: 60, y: 25 },
            { id: "C", x: 100, y: 25 },
            { id: "D", x: 135, y: 50 },
            { id: "E", x: 80, y: 75 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={11} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
              <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      title: "9. Disconnected Graph",
      desc: "Contains at least two isolated subgraphs with no connecting edges between them. Requires multiple DFS/BFS starts to discover all nodes.",
      formula: "Components ≥ 2",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          {/* Comp 1 */}
          <line x1={25} y1={30} x2={65} y2={30} stroke="#3b82f6" strokeWidth={2} />
          <line x1={45} y1={70} x2={25} y2={30} stroke="#3b82f6" strokeWidth={2} />
          <line x1={45} y1={70} x2={65} y2={30} stroke="#3b82f6" strokeWidth={2} />
          <circle cx={25} cy={30} r={10} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
          <circle cx={65} cy={30} r={10} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
          <circle cx={45} cy={70} r={10} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
          {/* Comp 2 */}
          <line x1={105} y1={50} x2={140} y2={50} stroke="#10b981" strokeWidth={2} />
          <circle cx={105} cy={50} r={10} fill="#ffffff" stroke="#059669" strokeWidth={2} />
          <circle cx={140} cy={50} r={10} fill="#ffffff" stroke="#059669" strokeWidth={2} />
        </svg>
      ),
    },
    {
      title: "10. Simple Graph",
      desc: "An undirected or directed graph that strictly has NO self-loops (edges from v to v) and NO parallel edges between any pair of vertices.",
      formula: "Max 1 edge per vertex pair",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          <line x1={30} y1={50} x2={80} y2={25} stroke="#475569" strokeWidth={2} />
          <line x1={80} y1={25} x2={130} y2={50} stroke="#475569" strokeWidth={2} />
          <line x1={80} y1={75} x2={130} y2={50} stroke="#475569" strokeWidth={2} />
          <line x1={30} y1={50} x2={80} y2={75} stroke="#475569" strokeWidth={2} />
          {[
            { id: "A", x: 30, y: 50 },
            { id: "B", x: 80, y: 25 },
            { id: "C", x: 80, y: 75 },
            { id: "D", x: 130, y: 50 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={11} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
              <text x={n.x} y={n.y + 3.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      ),
    },
    {
      title: "11. Multigraph",
      desc: "A graph permitting parallel edges (multiple distinct edges connecting the same pair of nodes) and/or self-loops connecting a node to itself.",
      formula: "Parallel edges + self-loops allowed",
      svg: (
        <svg viewBox="0 0 160 100" className="w-full h-auto max-h-[85px]">
          {/* Parallel edges between A and B */}
          <path d="M 40 50 Q 85 25 120 50" fill="none" stroke="#475569" strokeWidth={2} />
          <path d="M 40 50 Q 85 75 120 50" fill="none" stroke="#475569" strokeWidth={2} />
          <line x1={40} y1={50} x2={120} y2={50} stroke="#475569" strokeWidth={2} />
          {/* Self-loop at A */}
          <path d="M 40 40 C 20 15 15 65 35 58" fill="none" stroke="#f59e0b" strokeWidth={2} />
          <circle cx={40} cy={50} r={11} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
          <circle cx={120} cy={50} r={11} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
          <text x={40} y={53.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">A</text>
          <text x={120} y={53.5} textAnchor="middle" fontSize={10} fontWeight="bold" fontFamily="monospace">B</text>
          <text x={20} y={20} fontSize={8} fill="#b45309" fontWeight="bold" fontFamily="monospace">Loop</text>
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-6 pt-2">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        {types.map((t, idx) => (
          <div key={idx} className="border-t border-slate-200 pt-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
                {t.title}
              </h4>
              <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {t.formula}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-50/70 p-2.5 rounded-xl border border-slate-200">
              <div className="w-full sm:w-[150px] shrink-0 flex justify-center">
                {t.svg}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   4. INTERACTIVE VISUALIZERS (USER INPUT)
───────────────────────────────────────── */

// 4A. Interactive Graph Playground
function GraphPlayground() {
  const [nodes, setNodes] = useState([
    { id: 0, x: 80, y: 50 },
    { id: 1, x: 220, y: 40 },
    { id: 2, x: 360, y: 60 },
    { id: 3, x: 120, y: 150 },
    { id: 4, x: 300, y: 150 },
  ]);
  const [edges, setEdges] = useState([
    { u: 0, v: 1, w: 4 },
    { u: 0, v: 3, w: 2 },
    { u: 1, v: 2, w: 5 },
    { u: 1, v: 4, w: 3 },
    { u: 3, v: 4, w: 7 },
  ]);
  const [isDirected, setIsDirected] = useState(false);
  const [isWeighted, setIsWeighted] = useState(false);
  const [srcInput, setSrcInput] = useState("0");
  const [dstInput, setDstInput] = useState("2");
  const [weightInput, setWeightInput] = useState("3");
  const [startVertex, setStartVertex] = useState(0);
  const [traversalResult, setTraversalResult] = useState(null);

  const addNode = () => {
    if (nodes.length >= 7) return;
    const nextId = nodes.length;
    const nextPositions = [
      { x: 440, y: 130 },
      { x: 200, y: 190 },
    ];
    const pos = nextPositions[nextId - 5] || { x: 200, y: 100 };
    setNodes([...nodes, { id: nextId, x: pos.x, y: pos.y }]);
  };

  const removeNode = () => {
    if (nodes.length <= 2) return;
    const lastId = nodes[nodes.length - 1].id;
    setNodes(nodes.slice(0, -1));
    setEdges(edges.filter((e) => e.u !== lastId && e.v !== lastId));
    if (startVertex === lastId) setStartVertex(0);
  };

  const addEdge = () => {
    const u = parseInt(srcInput, 10);
    const v = parseInt(dstInput, 10);
    const w = parseInt(weightInput, 10) || 1;
    if (isNaN(u) || isNaN(v) || u === v) return;
    if (!nodes.some((n) => n.id === u) || !nodes.some((n) => n.id === v)) return;

    const exists = edges.some(
      (e) => (e.u === u && e.v === v) || (!isDirected && e.u === v && e.v === u)
    );
    if (!exists) {
      setEdges([...edges, { u, v, w }]);
    }
  };

  const removeEdge = () => {
    const u = parseInt(srcInput, 10);
    const v = parseInt(dstInput, 10);
    setEdges(
      edges.filter(
        (e) => !(e.u === u && e.v === v) && (isDirected || !(e.u === v && e.v === u))
      )
    );
  };

  const runBFS = () => {
    const adj = {};
    nodes.forEach((n) => (adj[n.id] = []));
    edges.forEach(({ u, v }) => {
      adj[u]?.push(v);
      if (!isDirected) adj[v]?.push(u);
    });

    const visited = {};
    const order = [];
    const queue = [startVertex];
    visited[startVertex] = true;

    while (queue.length > 0) {
      const u = queue.shift();
      order.push(u);
      for (const v of adj[u] || []) {
        if (!visited[v]) {
          visited[v] = true;
          queue.push(v);
        }
      }
    }
    setTraversalResult({ type: "BFS", order });
  };

  const runDFS = () => {
    const adj = {};
    nodes.forEach((n) => (adj[n.id] = []));
    edges.forEach(({ u, v }) => {
      adj[u]?.push(v);
      if (!isDirected) adj[v]?.push(u);
    });

    const visited = {};
    const order = [];
    const dfs = (u) => {
      visited[u] = true;
      order.push(u);
      for (const v of adj[u] || []) {
        if (!visited[v]) dfs(v);
      }
    };
    dfs(startVertex);
    setTraversalResult({ type: "DFS", order });
  };

  return (
    <div className="space-y-4 my-4">
      {/* Control Bar */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setIsDirected(false)}
            className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
              !isDirected ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Undirected
          </button>
          <button
            onClick={() => setIsDirected(true)}
            className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
              isDirected ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Directed (→)
          </button>
        </div>

        <button
          onClick={() => setIsWeighted(!isWeighted)}
          className={`px-2.5 py-1 rounded font-bold cursor-pointer border ${
            isWeighted ? "bg-blue-50 text-blue-700 border-blue-300" : "bg-white text-slate-600 border-slate-300"
          }`}
        >
          {isWeighted ? "✓ Weighted" : "Unweighted"}
        </button>

        <div className="flex items-center gap-1 border border-slate-300 rounded px-2 py-1 bg-white">
          <span>Edge:</span>
          <select
            value={srcInput}
            onChange={(e) => setSrcInput(e.target.value)}
            className="border border-slate-200 rounded px-1 font-bold"
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>{n.id}</option>
            ))}
          </select>
          <span>{isDirected ? "→" : "—"}</span>
          <select
            value={dstInput}
            onChange={(e) => setDstInput(e.target.value)}
            className="border border-slate-200 rounded px-1 font-bold"
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>{n.id}</option>
            ))}
          </select>
          {isWeighted && (
            <input
              type="number"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              className="w-10 border border-slate-200 rounded px-1 text-center font-bold"
              placeholder="wt"
            />
          )}
          <button
            onClick={addEdge}
            className="cursor-pointer ml-1 px-2 py-0.5 rounded bg-blue-700 hover:bg-blue-800 text-white font-bold"
          >
            + Add
          </button>
          <button
            onClick={removeEdge}
            className="cursor-pointer px-2 py-0.5 rounded border border-rose-300 bg-rose-50 text-rose-700 font-bold"
          >
            ✕ Del
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={addNode}
            disabled={nodes.length >= 7}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40"
          >
            + Vertex
          </button>
          <button
            onClick={removeNode}
            disabled={nodes.length <= 2}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40"
          >
            - Vertex
          </button>
        </div>

        <div className="flex items-center gap-1 ml-auto">
          <span>Start:</span>
          <select
            value={startVertex}
            onChange={(e) => setStartVertex(Number(e.target.value))}
            className="border border-slate-300 rounded px-1.5 py-1 font-bold bg-white"
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>Node {n.id}</option>
            ))}
          </select>
          <button
            onClick={runBFS}
            className="cursor-pointer px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
          >
            ▶ BFS
          </button>
          <button
            onClick={runDFS}
            className="cursor-pointer px-2.5 py-1 rounded bg-purple-700 hover:bg-purple-800 text-white font-bold"
          >
            ▶ DFS
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="w-full bg-slate-50/70 rounded-xl border border-slate-200 p-3">
        <svg viewBox="0 0 500 210" className="w-full h-auto max-h-[210px]">
          <defs>
            <marker id="play-arr" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
            </marker>
          </defs>

          {edges.map((e, idx) => {
            const uNode = nodes.find((n) => n.id === e.u);
            const vNode = nodes.find((n) => n.id === e.v);
            if (!uNode || !vNode) return null;
            const midX = (uNode.x + vNode.x) / 2;
            const midY = (uNode.y + vNode.y) / 2;

            return (
              <g key={idx}>
                <line
                  x1={uNode.x}
                  y1={uNode.y}
                  x2={vNode.x}
                  y2={vNode.y}
                  stroke="#64748b"
                  strokeWidth={2}
                  markerEnd={isDirected ? "url(#play-arr)" : undefined}
                />
                {isWeighted && (
                  <text
                    x={midX}
                    y={midY - 4}
                    textAnchor="middle"
                    fill="#1e293b"
                    fontSize={10}
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {e.w}
                  </text>
                )}
              </g>
            );
          })}

          {nodes.map((n) => {
            const isStart = n.id === startVertex;
            const inOrder = traversalResult?.order.includes(n.id);
            return (
              <g key={n.id} className="cursor-pointer" onClick={() => setStartVertex(n.id)}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={16}
                  fill={isStart ? "#2563eb" : inOrder ? "#10b981" : "#ffffff"}
                  stroke={isStart ? "#1d4ed8" : inOrder ? "#047857" : "#475569"}
                  strokeWidth={2}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={isStart || inOrder ? "#ffffff" : "#0f172a"}
                  fontSize={11}
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Traversal Output Strip */}
      {traversalResult && (
        <div className="p-2.5 rounded-lg border border-emerald-300 bg-emerald-50 text-xs font-mono text-emerald-950 flex items-center justify-between flex-wrap gap-2">
          <span>
            <strong>{traversalResult.type} Order (from Node {startVertex}):</strong>{" "}
            {traversalResult.order.join(" → ")}
          </span>
          <button
            onClick={() => setTraversalResult(null)}
            className="text-[11px] underline cursor-pointer text-emerald-800"
          >
            Clear
          </button>
        </div>
      )}

      {/* Real-time Adjacency List & Matrix Preview */}
      <div className="grid sm:grid-cols-2 gap-4 text-xs font-mono pt-1">
        <div>
          <span className="font-bold text-slate-900 block mb-1">Live Adjacency List:</span>
          <div className="space-y-1">
            {nodes.map((n) => {
              const nbrs = edges
                .filter((e) => e.u === n.id || (!isDirected && e.v === n.id))
                .map((e) => (e.u === n.id ? e.v : e.u));
              return (
                <div key={n.id} className="text-slate-700">
                  <strong className="text-blue-700">[{n.id}]</strong> → [{nbrs.join(", ")}]
                </div>
              );
            })}
          </div>
        </div>

        <div>
          <span className="font-bold text-slate-900 block mb-1">Live Adjacency Matrix:</span>
          <div className="w-full max-w-full min-w-0 overflow-x-auto">
            <table className="text-center border-collapse">
            <thead>
              <tr className="text-slate-500 border-b border-slate-300">
                <th className="px-1.5 py-0.5"></th>
                {nodes.map((n) => (
                  <th key={n.id} className="px-1.5 py-0.5 font-bold text-slate-900">{n.id}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {nodes.map((r) => (
                <tr key={r.id} className="border-b border-slate-100 last:border-b-0">
                  <td className="px-1.5 py-0.5 font-bold text-slate-900">{r.id}</td>
                  {nodes.map((c) => {
                    const edge = edges.find(
                      (e) => (e.u === r.id && e.v === c.id) || (!isDirected && e.u === c.id && e.v === r.id)
                    );
                    const val = edge ? (isWeighted ? edge.w : 1) : 0;
                    return (
                      <td key={c.id} className={`px-1.5 py-0.5 ${val ? "text-blue-700 font-bold" : "text-slate-400"}`}>
                        {val}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// 4B. BFS Visualizer (Dynamic Start Vertex & Real Steps)
function BFSVisualizer() {
  const [startNode, setStartNode] = useState(0);
  const NODES = [
    { id: 0, x: 260, y: 35 },
    { id: 1, x: 140, y: 95 },
    { id: 2, x: 380, y: 95 },
    { id: 3, x: 80, y: 165 },
    { id: 4, x: 200, y: 165 },
    { id: 5, x: 320, y: 165 },
    { id: 6, x: 440, y: 165 },
  ];
  const EDGES = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
    [3, 4],
  ];

  // Dynamically compute real BFS execution steps from the chosen startNode
  const computeBFSSteps = (src) => {
    const adj = {};
    for (let i = 0; i < 7; i++) adj[i] = [];
    EDGES.forEach(([u, v]) => {
      adj[u].push(v);
      adj[v].push(u);
    });

    const steps = [];
    const visited = { [src]: true };
    const queue = [src];
    const order = [];

    steps.push({
      curr: null,
      q: [...queue],
      vis: Object.keys(visited).map(Number),
      order: [...order],
      activeEdge: null,
      msg: `Initialize BFS: Enqueue start vertex ${src} into FIFO queue and mark visited.`,
    });

    while (queue.length > 0) {
      const u = queue.shift();
      order.push(u);

      steps.push({
        curr: u,
        q: [...queue],
        vis: Object.keys(visited).map(Number),
        order: [...order],
        activeEdge: null,
        msg: `Dequeue vertex ${u}. Inspecting adjacent unvisited neighbors.`,
      });

      for (const v of adj[u]) {
        if (!visited[v]) {
          visited[v] = true;
          queue.push(v);
          steps.push({
            curr: u,
            q: [...queue],
            vis: Object.keys(visited).map(Number),
            order: [...order],
            activeEdge: [u, v],
            msg: `Discover unvisited neighbor ${v} from ${u} → Enqueue ${v}.`,
          });
        }
      }
    }

    steps.push({
      curr: null,
      q: [],
      vis: Object.keys(visited).map(Number),
      order: [...order],
      activeEdge: null,
      msg: `Queue is empty. BFS traversal complete! Discovered ${order.length} reachable vertices.`,
    });

    return steps;
  };

  const steps = computeBFSSteps(startNode);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
  }, [startNode]);

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setStepIdx((prev) => {
          if (prev < steps.length - 1) return prev + 1;
          setIsPlaying(false);
          return prev;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const currStep = steps[stepIdx] || steps[0];

  return (
    <div className="space-y-4 my-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
        <div className="flex items-center gap-1">
          <span className="font-bold text-slate-700">Start Vertex:</span>
          <select
            value={startNode}
            onChange={(e) => setStartNode(Number(e.target.value))}
            className="border border-slate-300 rounded px-2 py-1 font-bold bg-white"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <option key={i} value={i}>Vertex {i}</option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`cursor-pointer px-3 py-1 rounded font-bold text-white ${
            isPlaying ? "bg-amber-600 hover:bg-amber-700" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isPlaying ? "⏸ Pause" : "▶ Play"}
        </button>
        <button
          onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
          disabled={stepIdx === 0}
          className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40"
        >
          ← Prev
        </button>
        <button
          onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
          disabled={stepIdx === steps.length - 1}
          className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40"
        >
          Next →
        </button>
        <button
          onClick={() => {
            setIsPlaying(false);
            setStepIdx(0);
          }}
          className="cursor-pointer px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 ml-auto"
        >
          ↺ Reset
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="w-full bg-slate-50/70 rounded-xl border border-slate-200 p-3">
        <svg viewBox="0 0 520 200" className="w-full h-auto max-h-[190px]">
          {EDGES.map(([u, v], idx) => {
            const uN = NODES[u];
            const vN = NODES[v];
            const isActive =
              currStep.activeEdge &&
              ((currStep.activeEdge[0] === u && currStep.activeEdge[1] === v) ||
                (currStep.activeEdge[0] === v && currStep.activeEdge[1] === u));
            const inTree = currStep.vis.includes(u) && currStep.vis.includes(v);
            return (
              <line
                key={idx}
                x1={uN.x}
                y1={uN.y}
                x2={vN.x}
                y2={vN.y}
                stroke={isActive ? "#f59e0b" : inTree ? "#3b82f6" : "#cbd5e1"}
                strokeWidth={isActive ? 3.5 : inTree ? 2.5 : 1.5}
              />
            );
          })}
          {NODES.map((n) => {
            const isCurr = currStep.curr === n.id;
            const inQueue = currStep.q.includes(n.id);
            const isDone = currStep.order.includes(n.id);
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={16}
                  fill={isCurr ? "#eab308" : inQueue ? "#38bdf8" : isDone ? "#10b981" : "#ffffff"}
                  stroke={isCurr ? "#ca8a04" : inQueue ? "#0284c7" : isDone ? "#059669" : "#64748b"}
                  strokeWidth={2}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={isCurr || inQueue || isDone ? "#ffffff" : "#0f172a"}
                  fontSize={11}
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Queue & Status */}
      <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
          <span className="text-slate-500 font-bold block mb-1">FIFO Queue (Front → Back):</span>
          <div className="flex items-center gap-1 flex-wrap min-h-[20px]">
            {currStep.q.length === 0 ? (
              <span className="text-slate-400 italic">Empty</span>
            ) : (
              currStep.q.map((val, i) => (
                <span key={i} className="px-1.5 py-0.5 rounded bg-sky-500 text-white font-bold text-[11px]">
                  {val}
                </span>
              ))
            )}
          </div>
        </div>

        <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
          <span className="text-slate-500 font-bold block mb-1">BFS Traversal Order:</span>
          <div className="flex items-center gap-1 flex-wrap min-h-[20px]">
            {currStep.order.map((val, i) => (
              <span key={i} className="inline-flex items-center gap-1">
                <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">
                  {val}
                </span>
                {i < currStep.order.length - 1 && <span className="text-slate-400">→</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-2.5 rounded-lg border border-blue-200 bg-blue-50/60 text-xs font-mono text-blue-950">
        <strong>Step {stepIdx + 1} / {steps.length}:</strong> {currStep.msg}
      </div>
    </div>
  );
}

// 4C. DFS Visualizer (Dynamic Start Vertex & Real Stack Steps)
function DFSVisualizer() {
  const [startNode, setStartNode] = useState(0);
  const NODES = [
    { id: 0, x: 260, y: 35 },
    { id: 1, x: 140, y: 95 },
    { id: 2, x: 380, y: 95 },
    { id: 3, x: 80, y: 165 },
    { id: 4, x: 200, y: 165 },
    { id: 5, x: 320, y: 165 },
    { id: 6, x: 440, y: 165 },
  ];
  const EDGES = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
  ];

  const computeDFSSteps = (src) => {
    const adj = {};
    for (let i = 0; i < 7; i++) adj[i] = [];
    EDGES.forEach(([u, v]) => {
      adj[u].push(v);
      adj[v].push(u);
    });

    const steps = [];
    const visited = {};
    const stack = [];
    const order = [];

    const dfs = (u) => {
      visited[u] = true;
      stack.push(u);
      order.push(u);

      steps.push({
        curr: u,
        stack: [...stack],
        vis: Object.keys(visited).map(Number),
        order: [...order],
        backtrack: false,
        msg: `Call dfs(${u}). Push ${u} onto call stack and mark visited.`,
      });

      for (const v of adj[u]) {
        if (!visited[v]) {
          dfs(v);
        }
      }

      stack.pop();
      steps.push({
        curr: u,
        stack: [...stack],
        vis: Object.keys(visited).map(Number),
        order: [...order],
        backtrack: true,
        msg: `All branches of vertex ${u} completed. Backtrack: pop ${u} from call stack.`,
      });
    };

    dfs(src);
    return steps;
  };

  const steps = computeDFSSteps(startNode);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    setStepIdx(0);
  }, [startNode]);

  const currStep = steps[stepIdx] || steps[0];

  return (
    <div className="space-y-4 my-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
        <div className="flex items-center gap-1">
          <span className="font-bold text-slate-700">Start Vertex:</span>
          <select
            value={startNode}
            onChange={(e) => setStartNode(Number(e.target.value))}
            className="border border-slate-300 rounded px-2 py-1 font-bold bg-white"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <option key={i} value={i}>Vertex {i}</option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setStepIdx(Math.max(0, stepIdx - 1))}
          disabled={stepIdx === 0}
          className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40"
        >
          ← Prev
        </button>
        <button
          onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))}
          disabled={stepIdx === steps.length - 1}
          className="cursor-pointer px-3 py-1 rounded bg-purple-700 hover:bg-purple-800 text-white font-bold disabled:opacity-40"
        >
          Next Step →
        </button>
        <button
          onClick={() => setStepIdx(0)}
          className="cursor-pointer px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 ml-auto"
        >
          ↺ Reset
        </button>
      </div>

      {/* SVG Canvas */}
      <div className="w-full bg-slate-50/70 rounded-xl border border-slate-200 p-3">
        <svg viewBox="0 0 520 200" className="w-full h-auto max-h-[190px]">
          {EDGES.map(([u, v], idx) => {
            const uN = NODES[u];
            const vN = NODES[v];
            const inTree = currStep.vis.includes(u) && currStep.vis.includes(v);
            return (
              <line
                key={idx}
                x1={uN.x}
                y1={uN.y}
                x2={vN.x}
                y2={vN.y}
                stroke={inTree ? "#9333ea" : "#cbd5e1"}
                strokeWidth={inTree ? 2.5 : 1.5}
              />
            );
          })}
          {NODES.map((n) => {
            const isCurr = currStep.curr === n.id;
            const inStack = currStep.stack.includes(n.id);
            const isVis = currStep.vis.includes(n.id);
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={16}
                  fill={isCurr ? "#eab308" : inStack ? "#a855f7" : isVis ? "#10b981" : "#ffffff"}
                  stroke={isCurr ? "#ca8a04" : inStack ? "#7e22ce" : isVis ? "#059669" : "#64748b"}
                  strokeWidth={2}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={isCurr || inStack || isVis ? "#ffffff" : "#0f172a"}
                  fontSize={11}
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Call Stack & Traversal */}
      <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
        <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
          <span className="text-slate-500 font-bold block mb-1">Call Stack (Bottom → Top):</span>
          <div className="flex items-center gap-1 flex-wrap min-h-[20px]">
            {currStep.stack.length === 0 ? (
              <span className="text-slate-400 italic">Empty stack</span>
            ) : (
              currStep.stack.map((val, i) => (
                <span key={i} className="px-2 py-0.5 rounded bg-purple-700 text-white font-bold text-[11px]">
                  dfs({val})
                </span>
              ))
            )}
          </div>
        </div>

        <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
          <span className="text-slate-500 font-bold block mb-1">Discovery Order:</span>
          <div className="flex items-center gap-1 flex-wrap min-h-[20px]">
            {currStep.order.map((val, i) => (
              <span key={i} className="inline-flex items-center gap-1">
                <span className="px-1.5 py-0.5 rounded bg-emerald-600 text-white font-bold text-[11px]">
                  {val}
                </span>
                {i < currStep.order.length - 1 && <span className="text-slate-400">→</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-2.5 rounded-lg border border-purple-200 bg-purple-50/60 text-xs font-mono text-purple-950">
        <strong>Step {stepIdx + 1} / {steps.length}:</strong> {currStep.msg}
      </div>
    </div>
  );
}

// 4D. Connected Components Visualizer (User Modifiable Graph)
function ConnectedComponentsVisualizer() {
  const [edges, setEdges] = useState([
    [0, 1],
    [1, 2],
    [0, 2],
    [3, 4],
    [5, 6],
  ]);

  const NODES = [
    { id: 0, x: 60, y: 45 },
    { id: 1, x: 140, y: 35 },
    { id: 2, x: 100, y: 110 },
    { id: 3, x: 230, y: 55 },
    { id: 4, x: 300, y: 115 },
    { id: 5, x: 390, y: 45 },
    { id: 6, x: 440, y: 115 },
  ];

  // Dynamically calculate components using BFS on user edges
  const computeComponents = () => {
    const adj = {};
    for (let i = 0; i < 7; i++) adj[i] = [];
    edges.forEach(([u, v]) => {
      adj[u]?.push(v);
      adj[v]?.push(u);
    });

    const visited = {};
    const components = [];

    for (let i = 0; i < 7; i++) {
      if (!visited[i]) {
        const comp = [];
        const queue = [i];
        visited[i] = true;
        while (queue.length > 0) {
          const u = queue.shift();
          comp.push(u);
          for (const v of adj[u]) {
            if (!visited[v]) {
              visited[v] = true;
              queue.push(v);
            }
          }
        }
        components.push(comp);
      }
    }
    return components;
  };

  const components = computeComponents();
  const colors = [
    { bg: "#3b82f6", stroke: "#1d4ed8" },
    { bg: "#10b981", stroke: "#047857" },
    { bg: "#a855f7", stroke: "#7e22ce" },
    { bg: "#f59e0b", stroke: "#b45309" },
    { bg: "#ec4899", stroke: "#be185d" },
  ];

  const toggleBridgeEdge = (u, v) => {
    const exists = edges.some(([a, b]) => (a === u && b === v) || (a === v && b === u));
    if (exists) {
      setEdges(edges.filter(([a, b]) => !(a === u && b === v) && !(a === v && b === u)));
    } else {
      setEdges([...edges, [u, v]]);
    }
  };

  return (
    <div className="space-y-4 my-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="font-bold text-slate-900">
          Detected: <span className="text-blue-700">{components.length} Components</span>
        </span>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => toggleBridgeEdge(2, 3)}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 font-bold"
          >
            {edges.some(([a, b]) => (a === 2 && b === 3) || (a === 3 && b === 2))
              ? "Cut Edge (2—3)"
              : "Bridge Edge (2—3)"}
          </button>
          <button
            onClick={() => toggleBridgeEdge(4, 5)}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 font-bold"
          >
            {edges.some(([a, b]) => (a === 4 && b === 5) || (a === 5 && b === 4))
              ? "Cut Edge (4—5)"
              : "Bridge Edge (4—5)"}
          </button>
          <button
            onClick={() => setEdges([[0, 1], [1, 2], [0, 2], [3, 4], [5, 6]])}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 text-slate-600"
          >
            ↺ Reset
          </button>
        </div>
      </div>

      <div className="w-full bg-slate-50/70 rounded-xl border border-slate-200 p-3">
        <svg viewBox="0 0 500 170" className="w-full h-auto max-h-[160px]">
          {edges.map(([u, v], idx) => {
            const uN = NODES[u];
            const vN = NODES[v];
            return (
              <line key={idx} x1={uN.x} y1={uN.y} x2={vN.x} y2={vN.y} stroke="#64748b" strokeWidth={2} />
            );
          })}
          {NODES.map((n) => {
            const compIdx = components.findIndex((comp) => comp.includes(n.id));
            const cColor = colors[compIdx % colors.length] || { bg: "#ffffff", stroke: "#64748b" };
            return (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r={16} fill={cColor.bg} stroke={cColor.stroke} strokeWidth={2} />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#ffffff" fontSize={11} fontWeight="bold" fontFamily="monospace">
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap gap-2 text-xs font-mono">
        {components.map((comp, idx) => {
          const cColor = colors[idx % colors.length];
          return (
            <div key={idx} className="p-2 rounded-lg border border-slate-200 bg-white flex items-center gap-2">
              <span className="w-3 h-3 rounded-full inline-block" style={{ background: cColor.bg }} />
              <strong>Component #{idx + 1}:</strong>
              <span className="text-slate-600">&#123;{comp.join(", ")}&#125;</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 4E. Cycle Detection Visualizer (Undirected vs Directed with Real Graph State)
function CycleDetectionVisualizer() {
  const [isDirected, setIsDirected] = useState(false);
  const [hasCycle, setHasCycle] = useState(true);

  const NODES = [
    { id: 0, x: 80, y: 50 },
    { id: 1, x: 220, y: 50 },
    { id: 2, x: 150, y: 130 },
    { id: 3, x: 320, y: 50 },
  ];

  return (
    <div className="space-y-4 my-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => setIsDirected(false)}
            className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
              !isDirected ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Undirected
          </button>
          <button
            onClick={() => setIsDirected(true)}
            className={`px-2.5 py-1 rounded font-bold cursor-pointer ${
              isDirected ? "bg-white text-slate-900 shadow-2xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Directed (3-Color)
          </button>
        </div>

        <button
          onClick={() => setHasCycle(!hasCycle)}
          className={`cursor-pointer px-3 py-1 rounded font-bold text-white ${
            hasCycle ? "bg-rose-700 hover:bg-rose-800" : "bg-emerald-700 hover:bg-emerald-800"
          }`}
        >
          {hasCycle ? "Remove Cycle Edge (Break Cycle)" : "Add Cycle Edge (Create Cycle)"}
        </button>
      </div>

      <div className="w-full bg-slate-50/70 rounded-xl border border-slate-200 p-3">
        <svg viewBox="0 0 400 160" className="w-full h-auto max-h-[160px]">
          <defs>
            <marker id="cycle-arr" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={hasCycle ? "#dc2626" : "#2563eb"} />
            </marker>
          </defs>
          <line x1={80} y1={50} x2={220} y2={50} stroke="#3b82f6" strokeWidth={2} markerEnd={isDirected ? "url(#cycle-arr)" : undefined} />
          <line x1={220} y1={50} x2={150} y2={130} stroke="#3b82f6" strokeWidth={2} markerEnd={isDirected ? "url(#cycle-arr)" : undefined} />
          {hasCycle && (
            <line
              x1={150}
              y1={130}
              x2={80}
              y2={50}
              stroke="#dc2626"
              strokeWidth={3}
              strokeDasharray={isDirected ? undefined : "5,5"}
              markerEnd={isDirected ? "url(#cycle-arr)" : undefined}
            />
          )}
          <line x1={220} y1={50} x2={320} y2={50} stroke="#cbd5e1" strokeWidth={2} markerEnd={isDirected ? "url(#cycle-arr)" : undefined} />

          {NODES.map((n) => {
            const isGray = isDirected && hasCycle && (n.id === 0 || n.id === 1 || n.id === 2);
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={16}
                  fill={isGray ? "#fef3c7" : "#ffffff"}
                  stroke={isGray ? "#d97706" : "#475569"}
                  strokeWidth={2}
                />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={11} fontWeight="bold" fontFamily="monospace">
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="p-3 rounded-lg border border-slate-200 bg-white text-xs font-mono">
        {hasCycle ? (
          <span className="text-rose-700 font-bold block">
            ⚠️ CYCLE DETECTED on edge (2 → 0)!
            <span className="text-slate-600 font-normal block mt-0.5">
              {isDirected
                ? "Edge 2 → 0 points back to vertex 0 while it is still in the active recursion call stack (GRAY). This back-edge confirms a directed cycle."
                : "During DFS traversal from vertex 2, visited neighbor 0 is encountered. Since 0 ≠ parent (which is 1), an alternative path closes a cycle."}
            </span>
          </span>
        ) : (
          <span className="text-emerald-700 font-bold block">
            ✓ NO CYCLES DETECTED.
            <span className="text-slate-600 font-normal block mt-0.5">
              The graph is acyclic. All vertices finish exploration without encountering back-edges or visited non-parent neighbors.
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

// 4F. Bipartite Checking Visualizer (Interactive 2-Coloring)
function BipartiteVisualizer() {
  const [isOddCycle, setIsOddCycle] = useState(false);

  // When isOddCycle is false: 4-cycle (0-1-2-3-0) -> Bipartite!
  // When isOddCycle is true: adds cross-edge (0-2) -> creates triangles -> NOT Bipartite!

  return (
    <div className="space-y-4 my-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="font-bold text-slate-900">
          Status: {isOddCycle ? <span className="text-rose-700">Odd Cycle (Triangle)</span> : <span className="text-emerald-700">Even Cycle (Square)</span>}
        </span>

        <button
          onClick={() => setIsOddCycle(!isOddCycle)}
          className={`cursor-pointer px-3 py-1 rounded font-bold text-white ${
            isOddCycle ? "bg-emerald-700 hover:bg-emerald-800" : "bg-rose-700 hover:bg-rose-800"
          }`}
        >
          {isOddCycle ? "Switch to Even Cycle (Make Bipartite)" : "Add Triangle Edge (Make Non-Bipartite)"}
        </button>
      </div>

      <div className="w-full bg-slate-50/70 rounded-xl border border-slate-200 p-3">
        <svg viewBox="0 0 360 170" className="w-full h-auto max-h-[160px]">
          <line x1={80} y1={40} x2={240} y2={40} stroke="#475569" strokeWidth={2} />
          <line x1={240} y1={40} x2={240} y2={120} stroke="#475569" strokeWidth={2} />
          <line x1={240} y1={120} x2={80} y2={120} stroke="#475569" strokeWidth={2} />
          <line x1={80} y1={120} x2={80} y2={40} stroke="#475569" strokeWidth={2} />
          {isOddCycle && (
            <line x1={80} y1={40} x2={240} y2={120} stroke="#dc2626" strokeWidth={3} strokeDasharray="4,4" />
          )}

          {[
            { id: 0, x: 80, y: 40, set: "A (Blue)", color: "#3b82f6" },
            { id: 1, x: 240, y: 40, set: "B (Amber)", color: "#f59e0b" },
            { id: 2, x: 240, y: 120, set: isOddCycle ? "Conflict" : "A (Blue)", color: isOddCycle ? "#dc2626" : "#3b82f6" },
            { id: 3, x: 80, y: 120, set: "B (Amber)", color: "#f59e0b" },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={16} fill={n.color} stroke="#0f172a" strokeWidth={2} />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#ffffff" fontSize={11} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="p-3 rounded-lg border border-slate-200 bg-white text-xs font-mono">
        {isOddCycle ? (
          <span className="text-rose-700 font-bold block">
            ✕ NOT BIPARTITE: 2-coloring conflict on diagonal edge (0—2)!
            <span className="text-slate-600 font-normal block mt-0.5">
              Node 0 is assigned Blue. Node 2 is adjacent to both 0 and 1. Coloring node 2 conflicts with node 0. The graph contains odd-length cycle (0-1-2 of length 3).
            </span>
          </span>
        ) : (
          <span className="text-emerald-700 font-bold block">
            ✓ BIPARTITE GRAPH VALID: Clean 2-Coloring achieved!
            <span className="text-slate-600 font-normal block mt-0.5">
              Vertices partitioned into Set A = &#123;0, 2&#125; (Blue) and Set B = &#123;1, 3&#125; (Amber). Every edge connects Set A to Set B. No intra-set edges.
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

// 4G. Topological Sort (Kahn's Algorithm with Real DAG State)
function TopologicalSortVisualizer() {
  const [hasCycle, setHasCycle] = useState(false);

  const NODES = [
    { id: 0, x: 60, y: 50 },
    { id: 1, x: 60, y: 120 },
    { id: 2, x: 190, y: 50 },
    { id: 3, x: 190, y: 120 },
    { id: 4, x: 320, y: 85 },
  ];

  const DAG_EDGES = [
    [0, 2],
    [1, 2],
    [1, 3],
    [2, 4],
    [3, 4],
  ];

  const activeEdges = hasCycle ? [...DAG_EDGES, [4, 0]] : DAG_EDGES;

  // Compute Kahn's algorithm dynamically
  const runKahn = () => {
    const inDeg = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
    activeEdges.forEach(([u, v]) => {
      inDeg[v] = (inDeg[v] || 0) + 1;
    });

    const queue = [];
    for (let i = 0; i < 5; i++) {
      if (inDeg[i] === 0) queue.push(i);
    }

    const order = [];
    while (queue.length > 0) {
      const u = queue.shift();
      order.push(u);
      activeEdges
        .filter(([from]) => from === u)
        .forEach(([, to]) => {
          inDeg[to]--;
          if (inDeg[to] === 0) queue.push(to);
        });
    }

    return { order, inDeg, hasCycleDetected: order.length < 5 };
  };

  const { order, inDeg, hasCycleDetected } = runKahn();

  return (
    <div className="space-y-4 my-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="font-bold text-slate-900">
          Mode: {hasCycle ? <span className="text-rose-700">Cyclic Graph (Dependency Loop)</span> : <span className="text-emerald-700">Valid DAG (Acyclic)</span>}
        </span>

        <button
          onClick={() => setHasCycle(!hasCycle)}
          className={`cursor-pointer px-3 py-1 rounded font-bold text-white ${
            hasCycle ? "bg-emerald-700 hover:bg-emerald-800" : "bg-rose-700 hover:bg-rose-800"
          }`}
        >
          {hasCycle ? "Remove Back-Edge 4 → 0 (Restore Valid DAG)" : "Add Back-Edge 4 → 0 (Introduce Cycle)"}
        </button>
      </div>

      <div className="w-full bg-slate-50/70 rounded-xl border border-slate-200 p-3">
        <svg viewBox="0 0 380 170" className="w-full h-auto max-h-[160px]">
          <defs>
            <marker id="kahn-arr" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
            </marker>
            <marker id="kahn-err-arr" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
            </marker>
          </defs>

          {activeEdges.map(([u, v], idx) => {
            const uN = NODES[u];
            const vN = NODES[v];
            const isBack = u === 4 && v === 0;
            return isBack ? (
              <path
                key={idx}
                d={`M ${uN.x} ${uN.y} C 250 -15 130 -15 ${vN.x} ${vN.y}`}
                fill="none"
                stroke="#dc2626"
                strokeWidth={2.5}
                markerEnd="url(#kahn-err-arr)"
              />
            ) : (
              <line
                key={idx}
                x1={uN.x}
                y1={uN.y}
                x2={vN.x}
                y2={vN.y}
                stroke="#64748b"
                strokeWidth={2}
                markerEnd="url(#kahn-arr)"
              />
            );
          })}

          {NODES.map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r={16} fill="#ffffff" stroke="#2563eb" strokeWidth={2} />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={11} fontWeight="bold" fontFamily="monospace">
                {n.id}
              </text>
              <text x={n.x} y={n.y + 26} textAnchor="middle" fontSize={9} fill="#64748b" fontFamily="monospace">
                in:{inDeg[n.id]}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="p-3 rounded-lg border border-slate-200 bg-white text-xs font-mono">
        {hasCycleDetected ? (
          <span className="text-rose-700 font-bold block">
            ✕ Cycle detected! Topological ordering does not exist.
            <span className="text-slate-600 font-normal block mt-0.5">
              Vertices in the cycle (0, 2, 4) never reach an in-degree of 0. Processed count ({order.length}) &lt; V (5).
            </span>
          </span>
        ) : (
          <span className="text-emerald-700 font-bold block">
            ✓ Valid Topological Order: {order.join(" → ")}
            <span className="text-slate-600 font-normal block mt-0.5">
              All 5 vertices linearly ordered. For every directed edge u → v, vertex u precedes v in the sequence.
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

// 4H. Unweighted Shortest Path (BFS with User Source & Destination)
function ShortestPathBFSVisualizer() {
  const [src, setSrc] = useState(0);
  const [dst, setDst] = useState(6);

  const NODES = [
    { id: 0, x: 260, y: 35 },
    { id: 1, x: 140, y: 95 },
    { id: 2, x: 380, y: 95 },
    { id: 3, x: 80, y: 165 },
    { id: 4, x: 200, y: 165 },
    { id: 5, x: 320, y: 165 },
    { id: 6, x: 440, y: 165 },
  ];
  const EDGES = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
    [3, 4],
    [4, 5],
  ];

  const computeShortestPath = () => {
    const adj = {};
    for (let i = 0; i < 7; i++) adj[i] = [];
    EDGES.forEach(([u, v]) => {
      adj[u].push(v);
      adj[v].push(u);
    });

    const dist = Array(7).fill(Infinity);
    const parent = Array(7).fill(null);
    const queue = [src];
    dist[src] = 0;

    while (queue.length > 0) {
      const u = queue.shift();
      if (u === dst) break;
      for (const v of adj[u]) {
        if (dist[v] === Infinity) {
          dist[v] = dist[u] + 1;
          parent[v] = u;
          queue.push(v);
        }
      }
    }

    const path = [];
    let curr = dst;
    if (dist[dst] !== Infinity) {
      while (curr !== null) {
        path.unshift(curr);
        curr = parent[curr];
      }
    }

    return { dist, path };
  };

  const { dist, path } = computeShortestPath();

  const isEdgeOnPath = (u, v) => {
    for (let i = 0; i < path.length - 1; i++) {
      if ((path[i] === u && path[i + 1] === v) || (path[i] === v && path[i + 1] === u)) return true;
    }
    return false;
  };

  return (
    <div className="space-y-4 my-4">
      <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
        <div className="flex items-center gap-1">
          <span className="font-bold text-slate-700">Source:</span>
          <select
            value={src}
            onChange={(e) => setSrc(Number(e.target.value))}
            className="border border-slate-300 rounded px-2 py-1 font-bold bg-white"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <option key={i} value={i}>Vertex {i}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1">
          <span className="font-bold text-slate-700">Destination:</span>
          <select
            value={dst}
            onChange={(e) => setDst(Number(e.target.value))}
            className="border border-slate-300 rounded px-2 py-1 font-bold bg-white"
          >
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <option key={i} value={i}>Vertex {i}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="w-full bg-slate-50/70 rounded-xl border border-slate-200 p-3">
        <svg viewBox="0 0 520 200" className="w-full h-auto max-h-[190px]">
          {EDGES.map(([u, v], idx) => {
            const uN = NODES[u];
            const vN = NODES[v];
            const onPath = isEdgeOnPath(u, v);
            return (
              <line
                key={idx}
                x1={uN.x}
                y1={uN.y}
                x2={vN.x}
                y2={vN.y}
                stroke={onPath ? "#10b981" : "#cbd5e1"}
                strokeWidth={onPath ? 3.5 : 1.5}
              />
            );
          })}
          {NODES.map((n) => {
            const onPath = path.includes(n.id);
            const isSrc = n.id === src;
            const isDst = n.id === dst;
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={16}
                  fill={isSrc ? "#2563eb" : isDst ? "#f59e0b" : onPath ? "#10b981" : "#ffffff"}
                  stroke={isSrc ? "#1d4ed8" : isDst ? "#b45309" : onPath ? "#047857" : "#475569"}
                  strokeWidth={2}
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill={isSrc || isDst || onPath ? "#ffffff" : "#0f172a"}
                  fontSize={11}
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="p-3 rounded-lg border border-slate-200 bg-white text-xs font-mono">
        {path.length > 0 ? (
          <div>
            <span className="text-emerald-700 font-bold block mb-0.5">
              ✓ Shortest Path Found ({path.length - 1} edge hops): {path.join(" → ")}
            </span>
            <span className="text-slate-600 block">
              Distance array: [
              {dist.map((d, i) => `${i}: ${d === Infinity ? "∞" : d}`).join(", ")}
              ]
            </span>
          </div>
        ) : (
          <span className="text-rose-700 font-bold">No path exists between vertex {src} and {dst}.</span>
        )}
      </div>
    </div>
  );
}

// 4I. Grid as a Graph Visualizer (Interactive Walls + Source/Target)
function GridGraphVisualizer() {
  const ROWS = 5;
  const COLS = 5;
  const [walls, setWalls] = useState([[1, 1], [1, 2], [2, 3], [3, 1]]);
  const [path, setPath] = useState([]);
  const [visitedCells, setVisitedCells] = useState([]);

  const isWall = (r, c) => walls.some(([wr, wc]) => wr === r && wc === c);
  const isStart = (r, c) => r === 0 && c === 0;
  const isTarget = (r, c) => r === 4 && c === 4;

  const toggleWall = (r, c) => {
    if (isStart(r, c) || isTarget(r, c)) return;
    if (isWall(r, c)) {
      setWalls(walls.filter(([wr, wc]) => !(wr === r && wc === c)));
    } else {
      setWalls([...walls, [r, c]]);
    }
    setPath([]);
    setVisitedCells([]);
  };

  const runGridBFS = () => {
    const queue = [[0, 0]];
    const visited = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
    const parent = {};
    visited[0][0] = true;
    const explored = [];

    const dirs = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ];

    let found = false;
    while (queue.length > 0) {
      const [r, c] = queue.shift();
      explored.push([r, c]);

      if (r === 4 && c === 4) {
        found = true;
        break;
      }

      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (
          nr >= 0 &&
          nr < ROWS &&
          nc >= 0 &&
          nc < COLS &&
          !visited[nr][nc] &&
          !isWall(nr, nc)
        ) {
          visited[nr][nc] = true;
          parent[`${nr},${nc}`] = [r, c];
          queue.push([nr, nc]);
        }
      }
    }

    setVisitedCells(explored);

    if (found) {
      const p = [];
      let curr = [4, 4];
      while (curr) {
        p.unshift(curr);
        curr = parent[`${curr[0]},${curr[1]}`];
      }
      setPath(p);
    } else {
      setPath([]);
    }
  };

  return (
    <div className="space-y-4 my-4">
      <div className="flex items-center justify-between gap-2 text-xs font-mono">
        <button
          onClick={runGridBFS}
          className="cursor-pointer px-3.5 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-bold"
        >
          ▶ Run Grid BFS Shortest Path
        </button>
        <button
          onClick={() => {
            setWalls([]);
            setPath([]);
            setVisitedCells([]);
          }}
          className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-100 text-slate-700"
        >
          Clear Walls
        </button>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <div className="grid grid-cols-5 gap-1.5 p-3 bg-slate-100 rounded-xl border border-slate-200">
          {Array.from({ length: ROWS }).map((_, r) =>
            Array.from({ length: COLS }).map((__, c) => {
              const start = isStart(r, c);
              const target = isTarget(r, c);
              const wall = isWall(r, c);
              const isP = path.some(([pr, pc]) => pr === r && pc === c);
              const isV = visitedCells.some(([vr, vc]) => vr === r && vc === c);

              let bg = "bg-white text-slate-700";
              if (start) bg = "bg-blue-600 text-white font-bold ring-2 ring-blue-400";
              else if (target) bg = "bg-emerald-600 text-white font-bold ring-2 ring-emerald-400";
              else if (wall) bg = "bg-slate-800 text-slate-300";
              else if (isP) bg = "bg-amber-400 text-slate-950 font-bold";
              else if (isV) bg = "bg-blue-100 text-blue-900";

              return (
                <button
                  key={`${r}-${c}`}
                  onClick={() => toggleWall(r, c)}
                  className={`w-9 h-9 sm:w-11 sm:h-11 rounded-lg border border-slate-200 font-mono text-xs flex items-center justify-center transition-all cursor-pointer ${bg}`}
                >
                  {start ? "S" : target ? "T" : wall ? "✕" : `${r},${c}`}
                </button>
              );
            })
          )}
        </div>

        <div className="text-xs font-mono space-y-1.5 text-slate-700">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-blue-600 inline-block" />
            <span>S: Start Cell (0, 0)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-emerald-600 inline-block" />
            <span>T: Target Cell (4, 4)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-slate-800 inline-block" />
            <span>Click any cell to toggle wall obstacle</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-amber-400 inline-block" />
            <span>Shortest path: {path.length > 0 ? `${path.length - 1} steps` : "Click Run"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   5. INTERVIEW DATA & LEETCODE TARGETS
───────────────────────────────────────── */
const INTERVIEW_DATA = [
  [
    1,
    "What is a Graph and how does it differ fundamentally from a Tree?",
    null,
    "A graph is a generalized collection of vertices connected by edges G = (V, E) that can contain cycles, disconnected components, and multiple paths between vertices. A tree is a constrained graph that is strictly connected, undirected, and acyclic with exactly V - 1 edges.",
  ],
  [
    2,
    "Adjacency Matrix vs Adjacency List: When should each representation be selected?",
    null,
    "Adjacency Matrix uses O(V²) space and provides O(1) edge lookup, making it optimal for dense graphs (E ≈ V²). Adjacency List uses O(V + E) space and allows O(deg(u)) iteration over neighbors, making it far superior for sparse graphs (E << V²) found in real-world systems.",
  ],
  [
    3,
    "Course Schedule — Detect Cycles in a Directed Dependency Graph",
    "course-schedule",
    null,
  ],
  [
    4,
    "Course Schedule II — Output Valid Prerequisite Ordering via Topological Sort",
    "course-schedule-ii",
    null,
  ],
  [
    5,
    "Number of Islands — 2D Matrix Connected Components via DFS / BFS",
    "number-of-islands",
    null,
  ],
  [
    6,
    "Clone Graph — Deep Copy of a Graph with Visited Hash Map",
    "clone-graph",
    null,
  ],
  [
    7,
    "Is Graph Bipartite? — BFS / DFS 2-Coloring Verification",
    "is-graph-bipartite",
    null,
  ],
  [
    8,
    "Rotting Oranges — Multi-Source BFS Wavefront in 2D Grid",
    "rotting-oranges",
    null,
  ],
  [
    9,
    "Number of Provinces — Connected Components via DFS / Disjoint Set Union",
    "number-of-provinces",
    null,
  ],
  [
    10,
    "Shortest Path in Binary Matrix — 8-Directional Grid BFS",
    "shortest-path-in-binary-matrix",
    null,
  ],
  [
    11,
    "Redundant Connection — Cycle Detection in Undirected Graph via Union-Find",
    "redundant-connection",
    null,
  ],
  [
    12,
    "Word Ladder — Shortest Transformation Sequence via Unweighted Graph BFS",
    "word-ladder",
    null,
  ],
  [
    13,
    "Why does standard Dijkstra fail on graphs with negative edge weights?",
    null,
    "Dijkstra's algorithm relies on a greedy property: once a vertex is popped from the priority queue, its shortest distance is finalized and never revisited. A negative edge encountered later could produce a shorter path to an already settled vertex, violating this greedy assumption. Bellman-Ford must be used instead.",
  ],
  [
    14,
    "Explain Kahn's Algorithm for Topological Sort and how it detects cycles.",
    null,
    "Kahn's algorithm maintains in-degrees for all vertices and enqueues those with in-degree 0. As vertices are dequeued and added to the topological ordering, outgoing edges are removed (neighbors' in-degrees decremented). If the total number of processed vertices is less than V, a cycle exists because vertices in the cycle never reach in-degree 0.",
  ],
  [
    15,
    "What is a Bipartite Graph and what is the necessary and sufficient condition for it?",
    null,
    "A graph is bipartite if its vertices can be partitioned into two disjoint sets such that every edge connects a vertex in set A to a vertex in set B. The necessary and sufficient mathematical condition is that the graph contains NO odd-length cycles. It can be verified in O(V + E) time via 2-coloring BFS/DFS.",
  ],
  [
    16,
    "What are Bridges and Articulation Points in network connectivity?",
    null,
    "A bridge is an edge whose removal strictly increases the number of connected components in the graph. An articulation point (or cut vertex) is a vertex whose removal increases the number of connected components. Both are computed in linear O(V + E) time using Tarjan's discovery and lowest reachable time algorithm.",
  ],
];

const LEETCODE_DATA = [
  { num: 200, title: "Number of Islands", diff: "Medium", tag: "Grid / Connected Components", slug: "number-of-islands" },
  { num: 133, title: "Clone Graph", diff: "Medium", tag: "Hash Map / BFS / DFS", slug: "clone-graph" },
  { num: 207, title: "Course Schedule", diff: "Medium", tag: "Topological Sort / Kahn / DAG", slug: "course-schedule" },
  { num: 210, title: "Course Schedule II", diff: "Medium", tag: "Topological Sort / Ordering", slug: "course-schedule-ii" },
  { num: 785, title: "Is Graph Bipartite?", diff: "Medium", tag: "BFS / DFS / 2-Coloring", slug: "is-graph-bipartite" },
  { num: 994, title: "Rotting Oranges", diff: "Medium", tag: "Multi-Source BFS / Grid", slug: "rotting-oranges" },
  { num: 547, title: "Number of Provinces", diff: "Medium", tag: "Connected Components / DSU", slug: "number-of-provinces" },
  { num: 684, title: "Redundant Connection", diff: "Medium", tag: "Union-Find / Cycle Check", slug: "redundant-connection" },
  { num: 1091, title: "Shortest Path in Binary Matrix", diff: "Medium", tag: "BFS / 8-Direction Grid", slug: "shortest-path-in-binary-matrix" },
  { num: 127, title: "Word Ladder", diff: "Hard", tag: "BFS / Shortest Word Chain", slug: "word-ladder" },
  { num: 417, title: "Pacific Atlantic Water Flow", diff: "Medium", tag: "DFS / Multi-Source Reach", slug: "pacific-atlantic-water-flow" },
  { num: 743, title: "Network Delay Time", diff: "Medium", tag: "Dijkstra / Shortest Path", slug: "network-delay-time" },
];

const REVISION_DATA = [
  "Graph Definition: G = (V, E) where V is the set of vertices and E is the set of connecting edges.",
  "Handshaking Lemma: In an undirected graph, Σ deg(v) = 2E; sum of vertex degrees is always twice the edge count.",
  "Directed Degree Sum: Σ in-degree(v) = Σ out-degree(v) = E.",
  "Complete Graph Kn: Has E = V(V - 1) / 2 edges in an undirected complete network.",
  "Tree Invariant: Any connected undirected acyclic graph with V vertices contains exactly V - 1 edges.",
  "Adjacency List: O(V + E) space; optimal for sparse graphs (E << V²).",
  "Adjacency Matrix: O(V²) space; provides O(1) edge lookup; optimal for dense graphs.",
  "BFS (Breadth-First Search): Uses FIFO Queue; explores level-by-level; guarantees shortest path on unweighted graphs.",
  "DFS (Depth-First Search): Uses LIFO Stack/recursion; traverses deeply before backtracking; used in cycle detection and topological sort.",
  "BFS/DFS Time Complexity: O(V + E) with adjacency list; O(V²) with adjacency matrix.",
  "Connected Components: Outer loop over all V vertices; each unvisited node starts a new BFS/DFS component exploration.",
  "Undirected Cycle Detection: DFS tracks parent; a visited neighbor v with v != parent indicates a cycle.",
  "Directed Cycle Detection: 3-color DFS (White=0, Gray=1, Black=2); an edge to Gray node (currently in stack) is a back-edge indicating a cycle.",
  "Bipartite Graph: 2-colorable; graph has NO odd cycles; verified via BFS 2-coloring in O(V + E).",
  "Topological Sort: Linear ordering of vertices such that for every edge u → v, u comes before v; only valid on DAGs.",
  "Kahn's Algorithm: BFS topological sort using in-degree array and zero-in-degree queue; detects cycles if output size < V.",
  "Unweighted Shortest Path: BFS discovers shortest edge-count path in O(V + E) time without weighting algorithms.",
  "Dijkstra Shortest Path: Computes single-source shortest paths on non-negative weighted graphs in O((V + E) log V); explore on dedicated /dijkstra page.",
  "Minimum Spanning Tree (MST): Connects all V vertices with minimum total weight using exactly V - 1 edges; explore on dedicated /mst page.",
];

/* ─────────────────────────────────────────
   6. 25-QUESTION KNOWLEDGE CHECK QUIZ
───────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    q: "What is the time complexity of Breadth-First Search (BFS) on a graph with V vertices and E edges represented via an Adjacency List?",
    options: ["O(V²)", "O(V + E)", "O(E log V)", "O(V log E)"],
    answer: "O(V + E)",
    explanation: "With an adjacency list, every vertex is enqueued/dequeued at most once (O(V)), and its outgoing edges are scanned exactly once (O(E)), resulting in O(V + E) total time.",
  },
  {
    q: "According to the Handshaking Lemma, what is the sum of degrees of all vertices in an undirected graph with E edges?",
    options: ["E", "2E", "E(E - 1) / 2", "V - 1"],
    answer: "2E",
    explanation: "Each edge connects two vertices and contributes exactly 1 to the degree of each endpoint, making the total sum of degrees equal to 2E.",
  },
  {
    q: "What is the space complexity of an Adjacency Matrix for a graph with V vertices?",
    options: ["O(V + E)", "O(V)", "O(V²)", "O(E²)"],
    answer: "O(V²)",
    explanation: "An adjacency matrix allocates a 2D array of dimensions V × V, requiring O(V²) space regardless of the number of edges present.",
  },
  {
    q: "Which data structure is fundamentally used to implement Breadth-First Search (BFS)?",
    options: ["Stack (LIFO)", "Priority Queue (Min-Heap)", "Queue (FIFO)", "Hash Set"],
    answer: "Queue (FIFO)",
    explanation: "BFS explores nodes layer by layer using a First-In First-Out (FIFO) queue to ensure closer vertices are completely processed before deeper ones.",
  },
  {
    q: "Why is Breadth-First Search (BFS) preferred over DFS for finding the shortest path in an unweighted graph?",
    options: [
      "BFS requires less memory than DFS",
      "BFS explores in increasing order of distance from the source",
      "BFS works with negative weights",
      "DFS cannot traverse cyclic graphs",
    ],
    answer: "BFS explores in increasing order of distance from the source",
    explanation: "Because BFS visits nodes level-by-level, the first time a target vertex is reached, the path taken is guaranteed to have the minimum number of edges.",
  },
  {
    q: "How many edges are present in a connected tree with V vertices?",
    options: ["V", "V - 1", "V + 1", "V(V - 1) / 2"],
    answer: "V - 1",
    explanation: "A tree is an undirected connected acyclic graph. Any tree with V vertices contains strictly V - 1 edges.",
  },
  {
    q: "What is the maximum number of edges possible in a simple undirected graph with V vertices?",
    options: ["V²", "V(V - 1)", "V(V - 1) / 2", "2^V"],
    answer: "V(V - 1) / 2",
    explanation: "In a complete undirected graph Kn, every vertex connects to every other vertex: V choose 2 = V(V - 1) / 2 edges.",
  },
  {
    q: "In an undirected graph, how is a cycle detected during Depth-First Search (DFS)?",
    options: [
      "When encountering an unvisited vertex",
      "When encountering a visited vertex that is NOT the parent of the current node",
      "When the recursion call stack exceeds V elements",
      "When in-degree exceeds out-degree",
    ],
    answer: "When encountering a visited vertex that is NOT the parent of the current node",
    explanation: "In undirected DFS, encountering an already visited neighbor other than the immediate parent indicates an alternative path back to an ancestor, confirming a cycle.",
  },
  {
    q: "In directed graph cycle detection using 3-color DFS, what does encountering a GRAY (state 1) node indicate?",
    options: [
      "A cross edge to another component",
      "A forward edge to a completed descendant",
      "A back edge to an active ancestor in the current recursion stack, confirming a cycle",
      "A tree edge to an unvisited node",
    ],
    answer: "A back edge to an active ancestor in the current recursion stack, confirming a cycle",
    explanation: "A GRAY node is currently active in the recursion stack (being explored). An edge pointing to a GRAY node is a back-edge closing a directed cycle.",
  },
  {
    q: "A graph is Bipartite if and only if it contains:",
    options: [
      "No cycles of any length",
      "No cycles of odd length",
      "No directed edges",
      "Exactly V - 1 edges",
    ],
    answer: "No cycles of odd length",
    explanation: "A graph can be 2-colored (is bipartite) if and only if it does not contain any odd-length cycles. Even-length cycles can be cleanly 2-colored.",
  },
  {
    q: "Topological sorting can only be performed on which category of graphs?",
    options: [
      "Complete undirected graphs",
      "Directed Acyclic Graphs (DAGs)",
      "Bipartite graphs",
      "Strongly connected graphs",
    ],
    answer: "Directed Acyclic Graphs (DAGs)",
    explanation: "Topological sort requires a linear ordering where u comes before v for all directed edges u → v. If a cycle exists, no such valid linear sequence can exist.",
  },
  {
    q: "How does Kahn's algorithm detect that a directed graph contains a cycle?",
    options: [
      "The queue becomes full",
      "The total number of vertices in the final topological ordering is strictly less than V",
      "A vertex's in-degree becomes negative",
      "A back-pointer is returned by find()",
    ],
    answer: "The total number of vertices in the final topological ordering is strictly less than V",
    explanation: "Vertices involved in a cycle will never reach an in-degree of 0, so they are never enqueued. If the count of processed vertices < V, a cycle exists.",
  },
  {
    q: "What is the initial step in Kahn's algorithm for topological sorting?",
    options: [
      "Find the shortest path from vertex 0",
      "Compute in-degrees of all vertices and enqueue those with in-degree == 0",
      "Sort all edges by weight in ascending order",
      "Run 2-coloring DFS",
    ],
    answer: "Compute in-degrees of all vertices and enqueue those with in-degree == 0",
    explanation: "Kahn's algorithm starts by finding all source vertices that have no prerequisites (in-degree 0) and enqueuing them.",
  },
  {
    q: "In an Adjacency List representation of an unweighted graph, what does the length of adj[u] represent?",
    options: [
      "The shortest distance to u",
      "The degree (or out-degree in directed graph) of vertex u",
      "The number of connected components in the graph",
      "The depth of vertex u in the BFS tree",
    ],
    answer: "The degree (or out-degree in directed graph) of vertex u",
    explanation: "adj[u] stores all adjacent neighbors of u. In an undirected graph, its length is deg(u); in a directed graph, its length is out-degree(u).",
  },
  {
    q: "What is the time complexity to check if an edge exists between vertex u and vertex v in an Adjacency Matrix?",
    options: ["O(1)", "O(V)", "O(E)", "O(log V)"],
    answer: "O(1)",
    explanation: "Edge existence is verified by direct array indexing: matrix[u][v] == 1, which executes in constant O(1) time.",
  },
  {
    q: "What fundamental restriction does Dijkstra's shortest path algorithm impose on edge weights?",
    options: [
      "Edge weights must all be integers",
      "Edge weights must be strictly positive",
      "Edge weights must be non-negative (w ≥ 0)",
      "Edge weights must be unique",
    ],
    answer: "Edge weights must be non-negative (w ≥ 0)",
    explanation: "Dijkstra's greedy assumption assumes that extending a path with an edge will never decrease the total path cost. Negative edges violate this property.",
  },
  {
    q: "How many edges are present in any Minimum Spanning Tree (MST) of a connected graph with V vertices?",
    options: ["V", "V - 1", "E / 2", "2V - 1"],
    answer: "V - 1",
    explanation: "An MST is a spanning tree connecting all V vertices without cycles; therefore, it must contain exactly V - 1 edges.",
  },
  {
    q: "Which data structure does Kruskal's algorithm rely on to detect whether adding an edge creates a cycle?",
    options: ["Priority Queue (Min-Heap)", "Disjoint Set Union (Union-Find)", "FIFO Queue", "Adjacency Matrix"],
    answer: "Disjoint Set Union (Union-Find)",
    explanation: "Kruskal's algorithm iterates sorted edges and uses DSU find() to determine whether both endpoints are already in the same connected component.",
  },
  {
    q: "What is an Articulation Point (Cut Vertex) in an undirected graph?",
    options: [
      "A vertex with degree 0",
      "A vertex whose removal increases the number of connected components",
      "The vertex with the maximum degree in the network",
      "A vertex that is part of every cycle",
    ],
    answer: "A vertex whose removal increases the number of connected components",
    explanation: "Removing an articulation point disconnects a previously connected component into two or more separate pieces.",
  },
  {
    q: "What is a Bridge in graph theory?",
    options: [
      "An edge connecting two components of a bipartite graph",
      "An edge whose removal strictly increases the number of connected components",
      "The heaviest edge in a cycle",
      "An edge with negative weight",
    ],
    answer: "An edge whose removal strictly increases the number of connected components",
    explanation: "A bridge is a critical edge whose deletion increases the connected component count by 1.",
  },
  {
    q: "In a 2D matrix of dimensions R × C modeled as a graph, how many vertices are there?",
    options: ["R + C", "R × C", "2(R + C)", "R² + C²"],
    answer: "R × C",
    explanation: "Each individual grid cell (r, c) represents a distinct vertex in the graph, giving R × C total vertices.",
  },
  {
    q: "In an unweighted 4-directional grid graph, what is the maximum degree of any vertex?",
    options: ["2", "4", "8", "R × C"],
    answer: "4",
    explanation: "In a 4-directional grid, each interior cell has at most 4 orthogonal neighbors: North, South, East, and West.",
  },
  {
    q: "What does the Disjoint Set Union (DSU) Path Compression optimization achieve?",
    options: [
      "Flattens the tree structure during find() by pointing visited nodes directly to the root",
      "Sorts the vertices by rank",
      "Removes cycles from the graph",
      "Calculates shortest paths in O(V)",
    ],
    answer: "Flattens the tree structure during find() by pointing visited nodes directly to the root",
    explanation: "Path compression updates parent pointers along the find traversal path directly to the representative root, reducing subsequent find operations to near-constant amortized time.",
  },
  {
    q: "For a sparse graph with V = 100,000 and E = 200,000, why is an Adjacency Matrix practically unusable?",
    options: [
      "It cannot represent undirected edges",
      "It requires V² = 10^10 entries (~40 GB of RAM), causing out-of-memory errors",
      "DFS cannot run on matrices",
      "It cannot handle weights",
    ],
    answer: "It requires V² = 10^10 entries (~40 GB of RAM), causing out-of-memory errors",
    explanation: "A 100k × 100k matrix requires 10 billion integer cells, exceeding typical memory limits. An adjacency list requires only O(V + E) (~1.2 MB).",
  },
  {
    q: "Which algorithm finds all-pairs shortest paths in a weighted graph in O(V³) time?",
    options: ["Kruskal's Algorithm", "Prim's Algorithm", "Floyd-Warshall Algorithm", "Kahn's Algorithm"],
    answer: "Floyd-Warshall Algorithm",
    explanation: "Floyd-Warshall uses dynamic programming to compute the shortest distance between every pair of vertices i and j considering all intermediate vertices k in O(V³) time.",
  },
];

function GraphQuiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const q = QUIZ_QUESTIONS[current];

  const choose = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (current + 1 < QUIZ_QUESTIONS.length) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="py-6 text-center">
        <span className="text-xs font-mono font-bold tracking-wider text-blue-700 uppercase block mb-2">
          Assessment Complete
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
          Your Score: {score} / {QUIZ_QUESTIONS.length} ({pct}%)
        </h3>
        <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
          {pct >= 80
            ? "Outstanding! You have mastered graph representations, BFS/DFS traversals, cycle detection, bipartite checks, and topological sort invariants."
            : pct >= 50
            ? "Solid effort! Review cycle detection conditions, 2-coloring, and Kahn's algorithm to solidify your understanding."
            : "Keep practicing! Review the interactive visualizers, representations, and traversal formulas above."}
        </p>
        <button
          onClick={restart}
          className="cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-black font-mono"
        >
          <span>↺ Retake Graph Quiz</span>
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
          <span className="text-slate-400">/ {QUIZ_QUESTIONS.length}</span>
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

          if (selected) {
            if (opt === q.answer) {
              style = "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold";
              badgeStyle = "border-emerald-400 bg-emerald-100 text-emerald-900";
            } else if (opt === selected) {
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
              onClick={() => choose(opt)}
              disabled={!!selected}
              className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-all text-xs sm:text-sm font-medium ${style} ${
                !selected ? "cursor-pointer" : "cursor-default"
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
      {selected && (
        <div className="rounded-lg border border-blue-200 bg-blue-50/70 p-3.5 mb-4 text-xs sm:text-sm leading-relaxed text-slate-800">
          <span className="font-bold text-blue-950 block mb-0.5 font-mono uppercase tracking-wider text-[11px]">
            {selected === q.answer ? "✓ Correct Analysis" : "✕ Explanation"}
          </span>
          <p>{q.explanation}</p>
        </div>
      )}

      {selected && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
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
   7. JUMP NAVIGATION DATA
───────────────────────────────────────── */
const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Terminology", "#terminology"],
  ["Graph Types", "#types"],
  ["Representations", "#representations"],
  ["Playground", "#playground"],
  ["BFS", "#bfs"],
  ["DFS", "#dfs"],
  ["BFS vs DFS", "#bfs-vs-dfs"],
  ["Components", "#components"],
  ["Cycle Detection", "#cycle-detection"],
  ["Bipartite", "#bipartite"],
  ["Topological Sort", "#topological-sort"],
  ["Shortest Path", "#shortest-path"],
  ["Grid as Graph", "#grid-graph"],
  ["Shortest Paths Overview", "#shortest-paths-overview"],
  ["MST Overview", "#mst-overview"],
  ["Formulas", "#formulas"],
  ["Code", "#code"],
  ["Quiz", "#quiz"],
  ["Interview", "#interview"],
  ["LeetCode", "#leetcode"],
];

/* ─────────────────────────────────────────
   8. MAIN GRAPHS COMPONENT
───────────────────────────────────────── */
export default function Graphs() {
  const navigate = useNavigate();
  const [expandedQuestionId, setExpandedQuestionId] = useState(null);

  const toggleQuestion = (id) => {
    setExpandedQuestionId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header id="overview" className="w-full pb-8 sm:pb-10 border-b border-slate-200 scroll-mt-20">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <SectionMarker>NON-LINEAR DATA STRUCTURES · NETWORK &amp; CONNECTIVITY</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 14
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-4">
            Graphs &amp; Graph Algorithms
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed mb-6">
            A <span className="text-blue-700 font-bold">Graph</span> is the universal model for relationships:
            a mathematical structure formed by a set of <span className="text-slate-900 font-bold">vertices (nodes)</span> linked
            by <span className="text-slate-900 font-bold">edges</span>. Graphs power social networks, web search engines, road GPS navigation,
            dependency build systems, distributed routing, and state-space exploration.
          </p>

          <div className="border-l-2 border-blue-600 pl-4 py-1.5 mb-6">
            <span className="text-blue-700 uppercase tracking-wider text-[11px] font-mono block font-bold mb-0.5">
              Core Mathematical Identity
            </span>
            <p className="font-mono text-xs sm:text-sm text-slate-900 font-semibold">
              G = (V, E) | Handshaking: Σ deg(v) = 2E | BFS/DFS: O(V + E) | Representation: O(V + E) List vs O(V²) Matrix
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
            {[
              ["BFS / DFS Time", "O(V + E)", "green"],
              ["Adj. List Space", "O(V + E) Optimal for Sparse", "blue"],
              ["Adj. Matrix Space", "O(V²) Optimal for Dense", "yellow"],
              ["Topological Sort", "O(V + E) DAGs Only", "purple"],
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

        {/* ── 01. WHAT IS A GRAPH? ── */}
        <Section id="what-is-a-graph">
          <SectionTitle marker="FOUNDATIONS">01. What is a Graph?</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Unlike sequential arrays, linked lists, stacks, or hierarchical trees, a <strong>graph</strong> models general, arbitrary connections where any node can connect to any number of other nodes without restriction.
            </p>

            <FormulaVariables
              vars={[
                ["G", "The graph structure"],
                ["V", "Set of vertices (or nodes) in the graph"],
                ["E", "Set of edges (or connections) between vertex pairs"],
              ]}
            />

            <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              G = (V, E)
            </p>

            <div className="w-full max-w-sm mx-auto p-4 bg-slate-50 rounded-xl border border-slate-200 text-center my-4">
              <svg viewBox="0 0 200 140" className="w-full h-auto">
                <line x1={40} y1={30} x2={160} y2={30} stroke="#3b82f6" strokeWidth={2} />
                <line x1={40} y1={30} x2={40} y2={110} stroke="#3b82f6" strokeWidth={2} />
                <line x1={160} y1={30} x2={160} y2={110} stroke="#3b82f6" strokeWidth={2} />
                <line x1={40} y1={110} x2={160} y2={110} stroke="#3b82f6" strokeWidth={2} />
                {[
                  { id: "A", x: 40, y: 30 },
                  { id: "B", x: 160, y: 30 },
                  { id: "C", x: 40, y: 110 },
                  { id: "D", x: 160, y: 110 },
                ].map((pt) => (
                  <g key={pt.id}>
                    <circle cx={pt.x} cy={pt.y} r={16} fill="#ffffff" stroke="#1d4ed8" strokeWidth={2} />
                    <text x={pt.x} y={pt.y + 4} textAnchor="middle" fontSize={12} fontWeight="bold" fontFamily="monospace">
                      {pt.id}
                    </text>
                  </g>
                ))}
              </svg>
              <span className="text-[11px] font-mono text-slate-500 block mt-2">
                4 Vertices V = &#123;A, B, C, D&#125; &amp; 4 Edges E = &#123;(A,B), (A,C), (B,D), (C,D)&#125;
              </span>
            </div>
          </div>
        </Section>

        {/* ── 02. GRAPH TERMINOLOGY ── */}
        <Section id="terminology">
          <SectionTitle marker="VOCABULARY">02. Graph Terminology</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Mastery of graph algorithms begins with precise terminology:
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <strong className="text-slate-900 font-mono block">Vertex (Node)</strong>
                <p className="text-slate-600 leading-relaxed text-xs">
                  An individual fundamental entity or data point representing a location, user, or state.
                </p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <strong className="text-slate-900 font-mono block">Edge (Arc / Link)</strong>
                <p className="text-slate-600 leading-relaxed text-xs">
                  A connection linking two vertices. Written as (u, v) where u, v ∈ V.
                </p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <strong className="text-slate-900 font-mono block">Degree of a Vertex</strong>
                <p className="text-slate-600 leading-relaxed text-xs">
                  The total number of edges incident to a vertex. In directed graphs, split into in-degree and out-degree.
                </p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <strong className="text-slate-900 font-mono block">Path</strong>
                <p className="text-slate-600 leading-relaxed text-xs">
                  A sequence of alternating vertices and edges connecting vertex u to vertex v with no repeated edges.
                </p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <strong className="text-slate-900 font-mono block">Cycle</strong>
                <p className="text-slate-600 leading-relaxed text-xs">
                  A closed path of length ≥ 3 where the starting and ending vertex are identical.
                </p>
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <strong className="text-slate-900 font-mono block">Self-Loop &amp; Parallel Edges</strong>
                <p className="text-slate-600 leading-relaxed text-xs">
                  A self-loop is an edge (u, u) connecting a node to itself. Parallel edges are multiple edges between the same vertex pair.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 03. GRAPH TYPES WITH DIAGRAMS ── */}
        <Section id="types">
          <SectionTitle marker="TAXONOMY">03. Classification of Graph Types</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Graphs are classified according to directionality, edge weighting, cycle properties, and structural topology. Explore the visual representation and invariant of each graph type below:
            </p>

            <GraphTypesGallery />
          </div>
        </Section>

        {/* ── 04. GRAPH REPRESENTATIONS ── */}
        <Section id="representations">
          <SectionTitle marker="DATA STRUCTURES">04. Graph Representations</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              How graphs are stored in computer memory profoundly impacts both memory consumption and algorithmic execution speed:
            </p>

            <div className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <strong className="font-mono text-blue-700 block">1. Adjacency Matrix</strong>
                <p className="text-slate-600 text-xs leading-relaxed">
                  2D grid where <code className="font-mono">matrix[u][v]</code> stores 1 (or edge weight).
                </p>
                <ul className="text-xs text-slate-600 list-disc pl-4 space-y-0.5">
                  <li><strong>Space:</strong> <code className="font-mono text-rose-700">O(V²)</code></li>
                  <li><strong>Edge lookup:</strong> <code className="font-mono text-emerald-700">O(1)</code></li>
                  <li><strong>Iterating neighbors:</strong> <code className="font-mono text-rose-700">O(V)</code></li>
                </ul>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <strong className="font-mono text-emerald-700 block">2. Adjacency List (Standard)</strong>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Array of vectors where <code className="font-mono">adj[u]</code> stores direct neighbors of u.
                </p>
                <ul className="text-xs text-slate-600 list-disc pl-4 space-y-0.5">
                  <li><strong>Space:</strong> <code className="font-mono text-emerald-700">O(V + E)</code></li>
                  <li><strong>Edge lookup:</strong> <code className="font-mono text-amber-700">O(deg(u))</code></li>
                  <li><strong>Iterating neighbors:</strong> <code className="font-mono text-emerald-700">O(deg(u))</code></li>
                </ul>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <strong className="font-mono text-purple-700 block">3. Edge List</strong>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Array of triples <code className="font-mono">&#123;u, v, w&#125;</code> storing all edges globally.
                </p>
                <ul className="text-xs text-slate-600 list-disc pl-4 space-y-0.5">
                  <li><strong>Space:</strong> <code className="font-mono text-emerald-700">O(E)</code></li>
                  <li><strong>Edge lookup:</strong> <code className="font-mono text-rose-700">O(E)</code></li>
                  <li><strong>Best for:</strong> Kruskal's MST, Bellman-Ford</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 05. INTERACTIVE GRAPH PLAYGROUND ── */}
        <Section id="playground">
          <SectionTitle marker="INTERACTIVE ENGINE">05. Interactive Graph Playground</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Experiment directly with graph construction. Add/remove vertices, connect edges with weights, toggle direction, and observe live updates to the Adjacency List and Matrix:
          </p>
          <GraphPlayground />
        </Section>

        {/* ── 06. BREADTH-FIRST SEARCH (BFS) ── */}
        <Section id="bfs">
          <SectionTitle marker="GRAPH TRAVERSAL">06. Breadth-First Search (BFS)</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              <strong>Breadth-First Search (BFS)</strong> traverses a graph layer by layer, visiting all vertices at distance k before visiting any vertex at distance k + 1. Select any starting vertex below to run a real step-by-step queue exploration:
            </p>

            <BFSVisualizer />
          </div>
        </Section>

        {/* ── 07. DEPTH-FIRST SEARCH (DFS) ── */}
        <Section id="dfs">
          <SectionTitle marker="GRAPH TRAVERSAL">07. Depth-First Search (DFS)</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              <strong>Depth-First Search (DFS)</strong> explores as deeply as possible along each branch before <strong>backtracking</strong>. Select any starting vertex to observe real call-stack execution:
            </p>

            <DFSVisualizer />
          </div>
        </Section>

        {/* ── 08. BFS VS DFS COMPARISON ── */}
        <Section id="bfs-vs-dfs">
          <SectionTitle marker="COMPARATIVE ANALYSIS">08. BFS vs DFS: Decision Matrix</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <div className="w-full max-w-full min-w-0 overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-slate-300 bg-slate-100 text-slate-700 font-mono">
                    <th className="p-3">Attribute</th>
                    <th className="p-3">Breadth-First Search (BFS)</th>
                    <th className="p-3">Depth-First Search (DFS)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-mono text-xs">
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Internal Data Structure</td>
                    <td className="p-3 text-blue-700 font-bold">Queue (FIFO)</td>
                    <td className="p-3 text-purple-700 font-bold">Stack (LIFO / Recursion)</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Exploration Pattern</td>
                    <td className="p-3 text-slate-700">Level-by-level (expanding concentric ripples)</td>
                    <td className="p-3 text-slate-700">Deep plunge along branch until dead end, then backtrack</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Shortest Path Guarantee</td>
                    <td className="p-3 text-emerald-700 font-bold">YES (on unweighted graphs)</td>
                    <td className="p-3 text-rose-700 font-bold">NO (discovers arbitrary path)</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Memory Profile</td>
                    <td className="p-3 text-amber-700">O(width) — can consume large RAM for wide trees</td>
                    <td className="p-3 text-emerald-700 font-bold">O(height) — compact recursion depth</td>
                  </tr>
                  <tr className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">Optimal Use Cases</td>
                    <td className="p-3 text-slate-700">Shortest path, nearest neighbor, level-order processing</td>
                    <td className="p-3 text-slate-700">Cycle detection, topological sort, flood fill, pathfinding</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* ── 09. CONNECTED COMPONENTS ── */}
        <Section id="components">
          <SectionTitle marker="CONNECTIVITY">09. Connected Components</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              In an undirected graph, a <strong>connected component</strong> is a maximal subgraph where every pair of vertices is connected by a path. Click the buttons below to bridge or cut edges and see components dynamically recomputed in real time:
            </p>

            <ConnectedComponentsVisualizer />
          </div>
        </Section>

        {/* ── 10. CYCLE DETECTION ── */}
        <Section id="cycle-detection">
          <SectionTitle marker="INVARIANTS">10. Cycle Detection</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Cycle detection verifies whether paths can loop back on themselves:
            </p>

            <CycleDetectionVisualizer />
          </div>
        </Section>

        {/* ── 11. BIPARTITE GRAPH CHECKING ── */}
        <Section id="bipartite">
          <SectionTitle marker="GRAPH COLORING">11. Bipartite Graph Checking (2-Coloring)</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              A graph is <strong>bipartite</strong> if and only if its vertices can be partitioned into two independent sets with NO edges connecting vertices in the same set (equivalent to containing no odd-length cycles). Toggle the cycle structure below to see the 2-coloring process in action:
            </p>

            <BipartiteVisualizer />
          </div>
        </Section>

        {/* ── 12. TOPOLOGICAL SORTING & DAGS ── */}
        <Section id="topological-sort">
          <SectionTitle marker="DEPENDENCY SCHEDULING">12. Topological Sorting (Kahn's Algorithm)</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              <strong>Topological Sort</strong> yields a linear ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge u → v, vertex u precedes v. Toggle back-edges below to see how Kahn's algorithm resolves dependencies or alerts on cycle deadlocks:
            </p>

            <TopologicalSortVisualizer />
          </div>
        </Section>

        {/* ── 13. SHORTEST PATH IN UNWEIGHTED GRAPHS ── */}
        <Section id="shortest-path">
          <SectionTitle marker="DISTANCE COMPUTATION">13. Unweighted Shortest Path (BFS)</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              For unweighted graphs, BFS finds the shortest path in terms of edge count in optimal O(V + E) time. Select any source and destination below to compute the shortest path dynamically:
            </p>

            <ShortestPathBFSVisualizer />
          </div>
        </Section>

        {/* ── 14. GRID AS A GRAPH ── */}
        <Section id="grid-graph">
          <SectionTitle marker="MATRIX MODELING">14. 2D Matrix as a Graph</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Many interview problems (e.g. <em>Number of Islands</em>, <em>Rotting Oranges</em>, <em>Shortest Path in Binary Matrix</em>) model a 2D matrix as an implicit graph. Click cells below to toggle obstacles and run a real BFS shortest path search:
            </p>

            <GridGraphVisualizer />
          </div>
        </Section>

        {/* ── 15. SHORTEST PATHS OVERVIEW (DIJKSTRA, BELLMAN-FORD, FLOYD-WARSHALL) ── */}
        <Section id="shortest-paths-overview">
          <SectionTitle marker="WEIGHTED PATHFINDING">15. Shortest Paths in Weighted Graphs (Overview)</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              When edges carry varying weights, simple BFS is insufficient. Three classical algorithms address weighted shortest paths:
            </p>

            <div className="space-y-4 pt-2">
              <div className="border-t border-slate-200 pt-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="font-bold text-slate-900 font-mono text-sm sm:text-base">
                    1. Dijkstra's Algorithm (Single-Source Shortest Path)
                  </h4>
                  <Badge color="blue">O((V + E) log V)</Badge>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-2">
                  Computes shortest paths from a single source to all reachable vertices in non-negative weighted graphs (w ≥ 0) using a priority queue (min-heap).
                </p>
                <FormulaVariables
                  vars={[
                    ["d[v]", "Current best-known distance from source to v"],
                    ["d[u]", "Finalized distance to settled vertex u"],
                    ["w(u, v)", "Weight of edge from u to v"],
                  ]}
                />
                <p className="font-mono text-xs text-slate-900 font-bold bg-slate-50 p-2 rounded border border-slate-200 mb-3">
                  d[v] = min(d[v], d[u] + w(u, v))
                </p>
                <Link
                  to="/dijkstra"
                  className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono font-bold text-blue-700 hover:text-blue-900 underline"
                >
                  <span>Explore Dedicated Dijkstra Page (Full Visualizer &amp; Code) →</span>
                </Link>
              </div>

              <div className="border-t border-slate-200 pt-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="font-bold text-slate-900 font-mono text-sm sm:text-base">
                    2. Bellman-Ford Algorithm
                  </h4>
                  <Badge color="yellow">O(V · E)</Badge>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-2">
                  Relaxes all E edges repeatedly V − 1 times. Capable of handling negative edge weights and detecting reachable negative-weight cycles.
                </p>
                <Link
                  to="/bellman-ford"
                  className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-700 hover:text-amber-900 underline"
                >
                  <span>Explore Dedicated Bellman-Ford Page →</span>
                </Link>
              </div>

              <div className="border-t border-slate-200 pt-3">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="font-bold text-slate-900 font-mono text-sm sm:text-base">
                    3. Floyd-Warshall Algorithm (All-Pairs)
                  </h4>
                  <Badge color="purple">O(V³)</Badge>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mb-2">
                  Dynamic programming matrix algorithm computing shortest paths between every pair of vertices (i, j) using intermediate nodes k.
                </p>
                <Link
                  to="/floyd-warshall"
                  className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono font-bold text-purple-700 hover:text-purple-900 underline"
                >
                  <span>Explore Dedicated Floyd-Warshall Page →</span>
                </Link>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 16. MINIMUM SPANNING TREE (MST) OVERVIEW ── */}
        <Section id="mst-overview">
          <SectionTitle marker="SPANNING STRUCTURES">16. Minimum Spanning Tree (MST) Overview</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              A <strong>Minimum Spanning Tree (MST)</strong> connects all V vertices of a connected, weighted, undirected graph with the minimum possible total edge weight and contains strictly V − 1 edges with no cycles.
            </p>

            <FormulaVariables
              vars={[
                ["V", "Total number of vertices"],
                ["E_MST", "Total edges in the Spanning Tree"],
              ]}
            />
            <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
              E_MST = V - 1
            </p>

            <div className="space-y-3 pt-2">
              <div>
                <strong className="text-slate-900 font-mono text-xs block">1. Kruskal's Algorithm (Sort + DSU)</strong>
                <p className="text-slate-600 text-xs">
                  Sorts all edges globally by weight O(E log E), then greedily adds edges that do not form a cycle using Disjoint Set Union (Union-Find).
                </p>
              </div>
              <div>
                <strong className="text-slate-900 font-mono text-xs block">2. Prim's Algorithm (Cut Property + Min-Heap)</strong>
                <p className="text-slate-600 text-xs">
                  Grows a tree from a single starting vertex, repeatedly choosing the minimum-weight crossing edge to an unvisited vertex in O((V + E) log V) time.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/mst"
                className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono font-bold text-blue-700 hover:text-blue-900 underline"
              >
                <span>Explore Dedicated MST Page (Kruskal, Prim, DSU &amp; Visualizers) →</span>
              </Link>
            </div>
          </div>
        </Section>

        {/* ── 17. FORMULAS ── */}
        <Section id="formulas">
          <SectionTitle marker="MATHEMATICAL SPECIFICATIONS">17. Graph Formula Sheet</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-6">
            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">
                1. Handshaking Lemma (Undirected Degree Sum)
              </span>
              <FormulaVariables
                vars={[
                  ["v", "A vertex in the graph"],
                  ["deg(v)", "Degree of vertex v"],
                  ["E", "Total number of undirected edges"],
                ]}
              />
              <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                Σ deg(v) = 2 · E
              </p>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">
                2. Directed Graph Degree Invariant
              </span>
              <FormulaVariables
                vars={[
                  ["indeg(v)", "Number of incoming edges pointing to v"],
                  ["outdeg(v)", "Number of outgoing edges originating from v"],
                  ["E", "Total number of directed edges"],
                ]}
              />
              <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                Σ indeg(v) = Σ outdeg(v) = E
              </p>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">
                3. Maximum Edges in Simple Undirected Graph (Complete Graph Kn)
              </span>
              <FormulaVariables
                vars={[
                  ["V", "Total number of vertices"],
                  ["E_max", "Maximum possible simple undirected edges"],
                ]}
              />
              <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                E_max = V(V - 1) / 2
              </p>
            </div>

            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">
                4. Connected Acyclic Graph (Tree) Invariant
              </span>
              <FormulaVariables
                vars={[
                  ["V", "Number of vertices"],
                  ["E", "Number of edges in the connected tree"],
                ]}
              />
              <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                E = V - 1
              </p>
            </div>
          </div>
        </Section>

        {/* ── 18. CODE IMPLEMENTATIONS ── */}
        <Section id="code">
          <SectionTitle marker="ALGORITHMIC IMPLEMENTATIONS">18. C++ Graph Implementations</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-6">
            <EditorialCode
              title="Graph Class with Adjacency List & BFS / DFS"
              language="C++"
              code={`#include <iostream>
#include <vector>
#include <queue>

using namespace std;

class Graph {
private:
    int V;
    vector<vector<int>> adj;

    void dfsHelper(int u, vector<bool>& visited) {
        visited[u] = true;
        cout << u << " ";
        for (int v : adj[u]) {
            if (!visited[v]) dfsHelper(v, visited);
        }
    }

public:
    Graph(int vertices) : V(vertices), adj(vertices) {}

    void addEdge(int u, int v, bool directed = false) {
        adj[u].push_back(v);
        if (!directed) adj[v].push_back(u);
    }

    void bfs(int start) {
        vector<bool> visited(V, false);
        queue<int> q;

        visited[start] = true;
        q.push(start);

        cout << "BFS Traversal: ";
        while (!q.empty()) {
            int u = q.front();
            q.pop();
            cout << u << " ";

            for (int v : adj[u]) {
                if (!visited[v]) {
                    visited[v] = true;
                    q.push(v);
                }
            }
        }
        cout << endl;
    }

    void dfs(int start) {
        vector<bool> visited(V, false);
        cout << "DFS Traversal: ";
        dfsHelper(start, visited);
        cout << endl;
    }
};`}
            />

            <EditorialCode
              title="Kahn's Algorithm for Topological Sort & Cycle Detection"
              language="C++"
              code={`#include <iostream>
#include <vector>
#include <queue>

using namespace std;

vector<int> topologicalSortKahn(int V, const vector<vector<int>>& adj) {
    vector<int> inDegree(V, 0);
    for (int u = 0; u < V; u++) {
        for (int v : adj[u]) {
            inDegree[v]++;
        }
    }

    queue<int> q;
    for (int i = 0; i < V; i++) {
        if (inDegree[i] == 0) q.push(i);
    }

    vector<int> order;
    while (!q.empty()) {
        int u = q.front();
        q.pop();
        order.push_back(u);

        for (int v : adj[u]) {
            if (--inDegree[v] == 0) {
                q.push(v);
            }
        }
    }

    if (order.size() != V) {
        cout << "Cycle detected! Graph is not a DAG." << endl;
        return {};
    }
    return order;
}`}
            />
          </div>
        </Section>

        {/* ── 19. EMBEDDED QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">19. Graph Assessment Quiz (25 Questions)</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            Test your comprehension across 25 curated questions covering graph invariants, representations, BFS/DFS traversals, cycle detection, bipartite checks, and topological sorting.
          </p>
          <GraphQuiz />
        </Section>

        {/* ── 20. INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 items-start">
            {INTERVIEW_DATA.map(([num, title, slug, answer]) => {
              const qId = `interview-q-${num}`;
              const isOpen = expandedQuestionId === qId;

              return slug ? (
                <a
                  key={qId}
                  href={`https://leetcode.com/problems/${slug}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-150 shadow-2xs block"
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
                    <span className="text-slate-500 text-xs font-mono group-hover:text-blue-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 font-bold">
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

        {/* ── 21. RECOMMENDED LEETCODE PROBLEMS ── */}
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

        {/* ── 22. QUICK REVISION NOTES ── */}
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

        {/* ── 23. BOTTOM FOOTER NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/hashing"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: HASHING &amp; HASH TABLES</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/mst"
              onClick={() => navigate("/mst")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: MINIMUM SPANNING TREES →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}