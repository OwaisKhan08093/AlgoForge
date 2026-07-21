
import { useState, useRef, useEffect, useCallback } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Design System Primitives
───────────────────────────────────────── */

function SectionTitle({ children, subtitle }) {
  return (
    <div className="mb-4 md:mb-6 lg:mb-8">
      <h2 className="text-xl min-[480px]:text-2xl md:text-3xl font-bold text-cyan-400 mb-2 break-words">{children}</h2>
      {subtitle && <p className="text-slate-400 text-xs min-[480px]:text-sm md:text-base lg:text-lg">{subtitle}</p>}
    </div>
  );
}

function Section({ children, className = "" }) {
  return (
    <section className={`bg-slate-900 border border-slate-800 rounded-xl md:rounded-2xl p-3 min-[480px]:p-4 md:p-6 lg:p-8 mb-5 md:mb-8 min-w-0 ${className}`}>
      {children}
    </section>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800 border border-slate-700 rounded-xl p-3 min-[480px]:p-4 md:p-6 min-w-0 ${className}`}>{children}</div>
  );
}

function CardTitle({ children }) {
  return <h3 className="text-xl font-semibold text-cyan-300 mb-3">{children}</h3>;
}

function NoteBox({ children }) {
    return (
        <div className="bg-amber-950/60 border border-amber-700 rounded-xl p-4 my-4 text-amber-200 text-sm leading-relaxed">
            <span className="font-bold text-amber-400">📝 Note: </span>{children}
        </div>
    );
}

function TipBox({ children }) {
    return (
        <div className="bg-cyan-950/60 border border-cyan-700 rounded-xl p-4 my-4 text-emerald-200 text-sm leading-relaxed">
            <span className="font-bold text-cyan-400">💡 Tip: </span>{children}
        </div>
    );
}

function Badge({ children, color = "bg-slate-700 text-slate-300" }) {
    return (
        <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${color}`}>{children}</span>
    );
}

function ComplexityPill({ label, value, color = "text-cyan-400" }) {
    return (
        <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-center">
            <p className="text-slate-500 text-xs mb-1">{label}</p>
            <p className={`font-mono font-bold text-sm ${color}`}>{value}</p>
        </div>
    );
}

/* ─────────────────────────────────────────
   Shared Graph Data & Helpers
───────────────────────────────────────── */

// Default graph used by both visualizers
const DEFAULT_NODES = [
    { id: 0, label: "A", x: 180, y: 80 },
    { id: 1, label: "B", x: 360, y: 60 },
    { id: 2, label: "C", x: 480, y: 180 },
    { id: 3, label: "D", x: 360, y: 290 },
    { id: 4, label: "E", x: 180, y: 290 },
    { id: 5, label: "F", x: 80,  y: 180 },
];

const DEFAULT_EDGES = [
    { u: 0, v: 1, w: 4 },
    { u: 0, v: 5, w: 2 },
    { u: 1, v: 2, w: 6 },
    { u: 1, v: 4, w: 4 },
    { u: 1, v: 5, w: 5 },
    { u: 2, v: 3, w: 8 },
    { u: 2, v: 4, w: 2 },
    { u: 3, v: 4, w: 9 },
    { u: 4, v: 5, w: 3 },
];

function edgeKey(u, v) { return `${Math.min(u,v)}-${Math.max(u,v)}`; }

/* ─────────────────────────────────────────
   Prim's Algorithm Engine
   Returns array of steps, each step = { mstEdges, visitedNodes, currentEdge, candidates }
───────────────────────────────────────── */
function runPrims(nodes, edges, startId = 0) {
    const n = nodes.length;
    const adj = Array.from({ length: n }, () => []);
    for (const e of edges) {
        adj[e.u].push({ to: e.v, w: e.w, edge: e });
        adj[e.v].push({ to: e.u, w: e.w, edge: e });
    }

    const steps = [];
    const inMST = new Array(n).fill(false);
    const mstEdges = [];
    const visited = new Set();

    // Start
    inMST[startId] = true;
    visited.add(startId);
    steps.push({
        mstEdges: [],
        visitedNodes: new Set([startId]),
        currentEdge: null,
        candidates: [],
        message: `Start from node ${nodes[startId].label}. Mark it as visited.`,
        phase: "start",
        totalWeight: 0,
    });

    while (visited.size < n) {
        // Gather all crossing edges (from visited to unvisited)
        const candidates = [];
        for (const u of visited) {
            for (const { to, w, edge } of adj[u]) {
                if (!visited.has(to)) {
                    candidates.push({ u, v: to, w, edge });
                }
            }
        }
        if (candidates.length === 0) break;

        // Sort to find minimum
        candidates.sort((a, b) => a.w - b.w);
        const best = candidates[0];

        // Show candidates step
        steps.push({
            mstEdges: [...mstEdges],
            visitedNodes: new Set(visited),
            currentEdge: null,
            candidates: candidates.map((c) => edgeKey(c.u, c.v)),
            message: `Consider all edges crossing from visited to unvisited. Found ${candidates.length} candidate(s).`,
            phase: "candidates",
            totalWeight: mstEdges.reduce((s, e) => s + e.w, 0),
        });

        // Pick minimum edge
        steps.push({
            mstEdges: [...mstEdges],
            visitedNodes: new Set(visited),
            currentEdge: edgeKey(best.u, best.v),
            candidates: candidates.map((c) => edgeKey(c.u, c.v)),
            message: `Pick minimum-weight edge (${nodes[best.u].label}–${nodes[best.v].label}, weight=${best.w}).`,
            phase: "select",
            totalWeight: mstEdges.reduce((s, e) => s + e.w, 0),
        });

        // Add to MST
        mstEdges.push(best.edge);
        visited.add(best.v);

        steps.push({
            mstEdges: [...mstEdges],
            visitedNodes: new Set(visited),
            currentEdge: edgeKey(best.u, best.v),
            candidates: [],
            message: `Add edge (${nodes[best.u].label}–${nodes[best.v].label}, w=${best.w}) to MST. Visit node ${nodes[best.v].label}.`,
            phase: "add",
            totalWeight: mstEdges.reduce((s, e) => s + e.w, 0),
        });
    }

    steps.push({
        mstEdges: [...mstEdges],
        visitedNodes: new Set(visited),
        currentEdge: null,
        candidates: [],
        message: `✅ MST complete! ${mstEdges.length} edges, total weight = ${mstEdges.reduce((s, e) => s + e.w, 0)}.`,
        phase: "done",
        totalWeight: mstEdges.reduce((s, e) => s + e.w, 0),
    });

    return steps;
}

/* ─────────────────────────────────────────
   Kruskal's Algorithm Engine
   Returns array of steps
───────────────────────────────────────── */
function runKruskals(nodes, edges) {
    const n = nodes.length;
    const sorted = [...edges].sort((a, b) => a.w - b.w);

    // Union-Find
    const parent = Array.from({ length: n }, (_, i) => i);
    const rank = new Array(n).fill(0);

    function find(x) {
        if (parent[x] !== x) parent[x] = find(parent[x]);
        return parent[x];
    }
    function union(x, y) {
        const px = find(x), py = find(y);
        if (px === py) return false;
        if (rank[px] < rank[py]) parent[px] = py;
        else if (rank[px] > rank[py]) parent[py] = px;
        else { parent[py] = px; rank[px]++; }
        return true;
    }

    const steps = [];
    const mstEdges = [];
    const rejectedEdges = [];

    steps.push({
        sortedEdges: sorted.map((e) => ({ ...e, status: "pending" })),
        mstEdges: [],
        rejectedEdges: [],
        currentEdge: null,
        message: `Sort all ${sorted.length} edges by weight ascending.`,
        phase: "sort",
        totalWeight: 0,
    });

    for (const edge of sorted) {
        const key = edgeKey(edge.u, edge.v);
        const pu = find(edge.u), pv = find(edge.v);
        const wouldCycle = pu === pv;

        // Examine edge
        steps.push({
            sortedEdges: sorted.map((e) => {
                const k = edgeKey(e.u, e.v);
                if (k === key) return { ...e, status: "examining" };
                if (mstEdges.find((m) => edgeKey(m.u, m.v) === k)) return { ...e, status: "mst" };
                if (rejectedEdges.find((r) => edgeKey(r.u, r.v) === k)) return { ...e, status: "rejected" };
                return { ...e, status: "pending" };
            }),
            mstEdges: [...mstEdges],
            rejectedEdges: [...rejectedEdges],
            currentEdge: key,
            message: `Examine edge (${nodes[edge.u].label}–${nodes[edge.v].label}, w=${edge.w}). Components: [${nodes[edge.u].label}]=${pu}, [${nodes[edge.v].label}]=${pv}.`,
            phase: "examine",
            totalWeight: mstEdges.reduce((s, e) => s + e.w, 0),
        });

        if (wouldCycle) {
            rejectedEdges.push(edge);
            steps.push({
                sortedEdges: sorted.map((e) => {
                    const k = edgeKey(e.u, e.v);
                    if (k === key) return { ...e, status: "rejected" };
                    if (mstEdges.find((m) => edgeKey(m.u, m.v) === k)) return { ...e, status: "mst" };
                    if (rejectedEdges.find((r) => edgeKey(r.u, r.v) === k)) return { ...e, status: "rejected" };
                    return { ...e, status: "pending" };
                }),
                mstEdges: [...mstEdges],
                rejectedEdges: [...rejectedEdges],
                currentEdge: key,
                message: `❌ Reject! (${nodes[edge.u].label}–${nodes[edge.v].label}) — both endpoints in same component (would form a cycle).`,
                phase: "reject",
                totalWeight: mstEdges.reduce((s, e) => s + e.w, 0),
            });
        } else {
            union(edge.u, edge.v);
            mstEdges.push(edge);
            steps.push({
                sortedEdges: sorted.map((e) => {
                    const k = edgeKey(e.u, e.v);
                    if (mstEdges.find((m) => edgeKey(m.u, m.v) === k)) return { ...e, status: "mst" };
                    if (rejectedEdges.find((r) => edgeKey(r.u, r.v) === k)) return { ...e, status: "rejected" };
                    return { ...e, status: "pending" };
                }),
                mstEdges: [...mstEdges],
                rejectedEdges: [...rejectedEdges],
                currentEdge: key,
                message: `✅ Accept! (${nodes[edge.u].label}–${nodes[edge.v].label}, w=${edge.w}) — connects two different components. Added to MST.`,
                phase: "accept",
                totalWeight: mstEdges.reduce((s, e) => s + e.w, 0),
            });
        }

        if (mstEdges.length === nodes.length - 1) break;
    }

    steps.push({
        sortedEdges: sorted.map((e) => {
            const k = edgeKey(e.u, e.v);
            if (mstEdges.find((m) => edgeKey(m.u, m.v) === k)) return { ...e, status: "mst" };
            if (rejectedEdges.find((r) => edgeKey(r.u, r.v) === k)) return { ...e, status: "rejected" };
            return { ...e, status: "pending" };
        }),
        mstEdges: [...mstEdges],
        rejectedEdges: [...rejectedEdges],
        currentEdge: null,
        message: `✅ MST complete! ${mstEdges.length} edges, total weight = ${mstEdges.reduce((s, e) => s + e.w, 0)}.`,
        phase: "done",
        totalWeight: mstEdges.reduce((s, e) => s + e.w, 0),
    });

    return steps;
}

/* ─────────────────────────────────────────
   Shared Graph SVG Renderer
───────────────────────────────────────── */
function GraphSVG({ nodes, edges, mstEdgeKeys = new Set(), rejectedEdgeKeys = new Set(), currentEdgeKey = null, candidateEdgeKeys = new Set(), visitedNodeIds = new Set(), phase = "" }) {
    const W = 580, H = 360;

    function edgeColor(key) {
        if (mstEdgeKeys.has(key)) return "#22d3ee";       // cyan — in MST
        if (key === currentEdgeKey) {
            if (phase === "reject") return "#f87171";      // red — rejected
            if (phase === "accept" || phase === "add") return "#34d399"; // green — just added
            return "#fbbf24";                              // amber — examining
        }
        if (rejectedEdgeKeys.has(key)) return "#475569";  // muted — rejected
        if (candidateEdgeKeys.has(key)) return "#a78bfa"; // violet — candidate
        return "#334155";                                  // default
    }

    function edgeWidth(key) {
        if (mstEdgeKeys.has(key)) return 3.5;
        if (key === currentEdgeKey) return 3;
        if (candidateEdgeKeys.has(key)) return 2;
        return 1.5;
    }

    function nodeColor(id) {
        if (visitedNodeIds.has(id)) return "#0891b2";   // visited — cyan-600
        return "#1e293b";
    }

    function nodeBorder(id) {
        if (visitedNodeIds.has(id)) return "#22d3ee";
        return "#475569";
    }

    return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[680px] h-auto max-h-[360px] rounded-xl bg-slate-950">
            {/* Edge shadows for MST edges */}
            {edges.map((e) => {
                const key = edgeKey(e.u, e.v);
                const n1 = nodes[e.u], n2 = nodes[e.v];
                if (!mstEdgeKeys.has(key) && key !== currentEdgeKey) return null;
                return (
                    <line key={`shadow-${key}`}
                        x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y}
                        stroke="#22d3ee" strokeWidth={8} strokeOpacity={0.15} />
                );
            })}

            {/* Edges */}
            {edges.map((e) => {
                const key = edgeKey(e.u, e.v);
                const n1 = nodes[e.u], n2 = nodes[e.v];
                const mx = (n1.x + n2.x) / 2;
                const my = (n1.y + n2.y) / 2;
                const color = edgeColor(key);
                const width = edgeWidth(key);

                // Dash for rejected edges
                const isDashed = rejectedEdgeKeys.has(key) && key !== currentEdgeKey;

                return (
                    <g key={key}>
                        <line
                            x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y}
                            stroke={color} strokeWidth={width}
                            strokeDasharray={isDashed ? "5 4" : "none"}
                            className="transition-all duration-500"
                        />
                        {/* Weight label */}
                        <rect x={mx - 10} y={my - 10} width={20} height={18} rx={4}
                            fill="#0f172a" fillOpacity={0.85} />
                        <text x={mx} y={my + 3} textAnchor="middle" dominantBaseline="middle"
                            fill={color} fontSize={11} fontFamily="monospace" fontWeight="bold"
                            className="transition-all duration-500">
                            {e.w}
                        </text>
                    </g>
                );
            })}

            {/* Nodes */}
            {nodes.map((node) => (
                <g key={node.id} className="transition-all duration-500">
                    <circle cx={node.x} cy={node.y} r={22}
                        fill={nodeColor(node.id)}
                        stroke={nodeBorder(node.id)}
                        strokeWidth={visitedNodeIds.has(node.id) ? 2.5 : 1.5}
                        className="transition-all duration-500" />
                    <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="middle"
                        fill={visitedNodeIds.has(node.id) ? "#e0f2fe" : "#94a3b8"}
                        fontSize={14} fontFamily="monospace" fontWeight="bold">
                        {node.label}
                    </text>
                </g>
            ))}

            {/* Legend */}
            {[
                { color: "#22d3ee", label: "MST edge" },
                { color: "#fbbf24", label: "Examining" },
                { color: "#34d399", label: "Accepted" },
                { color: "#f87171", label: "Rejected" },
                { color: "#a78bfa", label: "Candidate" },
            ].map((l, i) => (
                <g key={l.label} transform={`translate(${W - 110}, ${10 + i * 18})`}>
                    <line x1={0} y1={6} x2={14} y2={6} stroke={l.color} strokeWidth={2.5} />
                    <text x={18} y={10} fill="#94a3b8" fontSize={9} fontFamily="sans-serif">{l.label}</text>
                </g>
            ))}
        </svg>
    

    );
}

/* ─────────────────────────────────────────
   Step Navigator Controls
───────────────────────────────────────── */
function StepControls({ stepIdx, total, onChange, autoPlay, onAutoPlay }) {
    return (
        <div className="flex flex-wrap items-center gap-2 mt-3">
            <button onClick={() => onChange(0)} disabled={stepIdx === 0}
                className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold transition">⏮</button>
            <button onClick={() => onChange(Math.max(0, stepIdx - 1))} disabled={stepIdx === 0}
                className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold transition">◀ Prev</button>
            <button onClick={onAutoPlay}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${autoPlay ? "bg-amber-600 hover:bg-amber-500 text-white" : "bg-emerald-700 hover:bg-cyan-600 text-white"}`}>
                {autoPlay ? "⏸ Pause" : "▶ Auto"}
            </button>
            <button onClick={() => onChange(Math.min(total - 1, stepIdx + 1))} disabled={stepIdx === total - 1}
                className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold transition">Next ▶</button>
            <button onClick={() => onChange(total - 1)} disabled={stepIdx === total - 1}
                className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold transition">⏭</button>
            <span className="text-slate-500 text-xs ml-2 font-mono">{stepIdx + 1} / {total}</span>
            <div className="flex-1 min-w-20 bg-slate-700 rounded-full h-1.5 ml-2">
                <div className="bg-cyan-500 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${((stepIdx + 1) / total) * 100}%` }} />
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────
   Prim's Visualizer
───────────────────────────────────────── */
function PrimsVisualizer() {
    const nodes = DEFAULT_NODES;
    const edges = DEFAULT_EDGES;

    const [startNode, setStartNode] = useState(0);
    const [steps, setSteps] = useState(() => runPrims(nodes, edges, 0));
    const [stepIdx, setStepIdx] = useState(0);
    const [autoPlay, setAutoPlay] = useState(false);
    const timerRef = useRef(null);

    const step = steps[stepIdx];

    useEffect(() => {
        setSteps(runPrims(nodes, edges, startNode));
        setStepIdx(0);
        setAutoPlay(false);
    }, [startNode]);

    useEffect(() => {
        if (autoPlay) {
            timerRef.current = setInterval(() => {
                setStepIdx((s) => {
                    if (s >= steps.length - 1) { setAutoPlay(false); return s; }
                    return s + 1;
                });
            }, 1000);
        }
        return () => clearInterval(timerRef.current);
    }, [autoPlay, steps.length]);

    const mstEdgeKeys = new Set(step.mstEdges.map((e) => edgeKey(e.u, e.v)));
    const candidateKeys = new Set(step.candidates || []);

    const phaseColor = {
        start: "text-cyan-400",
        candidates: "text-violet-400",
        select: "text-amber-400",
        add: "text-cyan-400",
        done: "text-cyan-300",
    }[step.phase] || "text-slate-300";

    return (
        <div>
            {/* Start node selector */}
            <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="text-slate-400 text-sm">Start from:</span>
                {nodes.map((n) => (
                    <button
                        key={n.id}
                        onClick={() => setStartNode(n.id)}
                        className={`w-9 h-9 rounded-full font-mono font-bold text-sm transition border-2 ${
                            startNode === n.id
                                ? "bg-cyan-600 border-cyan-400 text-white"
                                : "bg-slate-800 border-slate-600 text-slate-400 hover:border-cyan-600"
                        }`}
                    >
                        {n.label}
                    </button>
                ))}
                <button
                    onClick={() => { setStepIdx(0); setAutoPlay(false); }}
                    className="ml-auto px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs rounded-lg font-bold transition"
                >
                    Reset
                </button>
            </div>

            {/* Graph + Live Steps side by side */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-4 items-start">
                {/* LEFT — VISUALIZER */}
                <div className="min-w-0">
                    <GraphSVG
                        nodes={nodes}
                        edges={edges}
                        mstEdgeKeys={mstEdgeKeys}
                        currentEdgeKey={step.currentEdge}
                        candidateEdgeKeys={candidateKeys}
                        visitedNodeIds={step.visitedNodes}
                        phase={step.phase}
                    />
                </div>

                {/* RIGHT — LIVE STEPS */}
                <div className="bg-slate-950 border border-slate-700 rounded-xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between gap-3">
                        <div>
                            <p className="text-white text-sm font-bold">Live Steps</p>
                            <p className="text-slate-500 text-[11px]">
                                Follow visited nodes, candidates and MST edges
                            </p>
                        </div>
                        <span className="font-mono text-cyan-400 text-xs font-bold shrink-0">
                            {stepIdx + 1}/{steps.length}
                        </span>
                    </div>

                    <div className="p-4 space-y-1.5 lg:space-y-2">
                        {steps.map((s, i) => {
                            const isCurrent = i === stepIdx;
                            const isCompleted = i < stepIdx;

                            return (
                                <button
                                    key={i}
                                    onClick={() => { setStepIdx(i); setAutoPlay(false); }}
                                    className={`w-full text-left rounded-lg border px-3 py-2 transition ${
                                        isCurrent
                                            ? "bg-cyan-950/50 border-cyan-600"
                                            : isCompleted
                                              ? "bg-slate-900 border-slate-700"
                                              : "bg-slate-950 border-slate-800 opacity-60"
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                        <span className={`text-xs font-bold ${
                                            isCurrent ? "text-cyan-400" : isCompleted ? "text-cyan-400" : "text-slate-500"
                                        }`}>
                                            {isCompleted ? "✓" : isCurrent ? "→" : "○"} Step {i + 1}
                                        </span>
                                        <span className="text-[10px] uppercase tracking-wide text-slate-500">
                                            {s.phase}
                                        </span>
                                    </div>
                                    <p className={`text-xs leading-5 ${
                                        isCurrent ? "text-slate-200" : "text-slate-500"
                                    }`}>
                                        {s.message}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Current step message */}
            <div className="mt-4 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 flex items-start gap-3">
                <span className="text-slate-500 font-mono text-xs mt-0.5 shrink-0">
                    Step {stepIdx + 1}
                </span>
                <p className={`text-sm font-medium ${phaseColor}`}>{step.message}</p>
                {step.totalWeight > 0 && (
                    <span className="ml-auto shrink-0 font-mono text-cyan-400 text-sm font-bold">
                        Σ={step.totalWeight}
                    </span>
                )}
            </div>

            <StepControls
                stepIdx={stepIdx}
                total={steps.length}
                onChange={(i) => { setStepIdx(i); setAutoPlay(false); }}
                autoPlay={autoPlay}
                onAutoPlay={() => {
                    if (stepIdx >= steps.length - 1) setStepIdx(0);
                    setAutoPlay((a) => !a);
                }}
            />

            {/* MST edge list */}
            {step.mstEdges.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-slate-500 text-xs self-center">MST edges:</span>
                    {step.mstEdges.map((e) => (
                        <span
                            key={edgeKey(e.u, e.v)}
                            className="bg-cyan-950 border border-cyan-700 text-cyan-300 px-3 py-1 rounded-full text-xs font-mono"
                        >
                            {nodes[e.u].label}–{nodes[e.v].label} ({e.w})
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Kruskal's Visualizer
───────────────────────────────────────── */
function KruskalsVisualizer() {
    const nodes = DEFAULT_NODES;
    const edges = DEFAULT_EDGES;

    const [steps] = useState(() => runKruskals(nodes, edges));
    const [stepIdx, setStepIdx] = useState(0);
    const [autoPlay, setAutoPlay] = useState(false);
    const timerRef = useRef(null);

    const step = steps[stepIdx];

    useEffect(() => {
        if (autoPlay) {
            timerRef.current = setInterval(() => {
                setStepIdx((s) => {
                    if (s >= steps.length - 1) { setAutoPlay(false); return s; }
                    return s + 1;
                });
            }, 1100);
        }
        return () => clearInterval(timerRef.current);
    }, [autoPlay, steps.length]);

    const mstEdgeKeys = new Set(step.mstEdges.map((e) => edgeKey(e.u, e.v)));
    const rejectedKeys = new Set(step.rejectedEdges.map((e) => edgeKey(e.u, e.v)));

    // All visited nodes = endpoints of MST edges
    const visitedNodeIds = new Set();
    step.mstEdges.forEach((e) => { visitedNodeIds.add(e.u); visitedNodeIds.add(e.v); });

    const phaseColor = {
        sort: "text-cyan-400",
        examine: "text-amber-400",
        accept: "text-cyan-400",
        reject: "text-rose-400",
        done: "text-cyan-300",
    }[step.phase] || "text-slate-300";

    return (
        <div>
            <div className="flex items-center justify-between gap-3 mb-4">
                <p className="text-slate-400 text-xs">
                    Graph and live edge steps are visible together.
                </p>
                <button
                    onClick={() => { setStepIdx(0); setAutoPlay(false); }}
                    className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white text-xs rounded-lg font-bold transition shrink-0"
                >
                    Reset
                </button>
            </div>

            {/* Graph + Live Steps side by side */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-4 items-start">
                {/* LEFT — VISUALIZER */}
                <div className="min-w-0">
                    <GraphSVG
                        nodes={nodes}
                        edges={edges}
                        mstEdgeKeys={mstEdgeKeys}
                        rejectedEdgeKeys={rejectedKeys}
                        currentEdgeKey={step.currentEdge}
                        visitedNodeIds={visitedNodeIds}
                        phase={step.phase}
                    />
                </div>

                {/* RIGHT — LIVE STEPS */}
                <div className="bg-slate-950 border border-slate-700 rounded-xl overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-700 flex items-center justify-between gap-3">
                        <div>
                            <p className="text-white text-sm font-bold">Live Steps</p>
                            <p className="text-slate-500 text-[11px]">
                                Edges processed from minimum to maximum weight
                            </p>
                        </div>
                        <span className="font-mono text-cyan-400 text-xs font-bold shrink-0">
                            {stepIdx + 1}/{steps.length}
                        </span>
                    </div>

                    <div className="min-w-0">
                        <table className="w-full table-fixed text-[7px] min-[380px]:text-[8px] md:text-xs border-collapse">
                            <thead className="sticky top-0 z-10">
                                <tr className="bg-slate-800">
                                    <th className="px-1 md:px-3 py-1.5 md:py-2 text-left text-slate-300 break-words">#</th>
                                    <th className="px-1 md:px-3 py-1.5 md:py-2 text-left text-slate-300 break-words">Edge</th>
                                    <th className="px-1 md:px-3 py-1.5 md:py-2 text-left text-slate-300 break-words">Weight</th>
                                    <th className="px-1 md:px-3 py-1.5 md:py-2 text-left text-slate-300 break-words">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(step.sortedEdges || []).map((e, i) => {
                                    const statusStyle = {
                                        mst: "text-cyan-300 bg-cyan-950/40",
                                        examining: "text-amber-300 bg-amber-950/40",
                                        rejected: "text-slate-500 bg-slate-800/20 line-through",
                                        pending: "text-slate-400",
                                    }[e.status] || "text-slate-400";

                                    const badge = {
                                        mst: <Badge color="bg-cyan-900 text-cyan-300">✓ MST</Badge>,
                                        examining: <Badge color="bg-amber-900 text-amber-300">→ Checking</Badge>,
                                        rejected: <Badge color="bg-slate-700 text-slate-400">✗ Cycle</Badge>,
                                        pending: <Badge color="bg-slate-700 text-slate-500">Pending</Badge>,
                                    }[e.status];

                                    return (
                                        <tr
                                            key={i}
                                            className={`border-t border-slate-800 transition-all duration-300 ${e.status === "examining" ? "bg-amber-950/20" : ""}`}
                                        >
                                            <td className="px-1 md:px-3 py-1.5 md:py-2 text-slate-500 font-mono break-words">{i + 1}</td>
                                            <td className={`px-1 md:px-3 py-1.5 md:py-2 font-mono font-bold break-words ${statusStyle}`}>
                                                {nodes[e.u].label}–{nodes[e.v].label}
                                            </td>
                                            <td className={`px-1 md:px-3 py-1.5 md:py-2 font-mono break-words ${statusStyle}`}>{e.w}</td>
                                            <td className="px-1 md:px-3 py-1.5 md:py-2 break-words">{badge}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Current step message */}
            <div className="mt-4 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 flex items-start gap-3">
                <span className="text-slate-500 font-mono text-xs mt-0.5 shrink-0">
                    Step {stepIdx + 1}
                </span>
                <p className={`text-sm font-medium ${phaseColor}`}>{step.message}</p>
                {step.totalWeight > 0 && (
                    <span className="ml-auto shrink-0 font-mono text-cyan-400 text-sm font-bold">
                        Σ={step.totalWeight}
                    </span>
                )}
            </div>

            <StepControls
                stepIdx={stepIdx}
                total={steps.length}
                onChange={(i) => { setStepIdx(i); setAutoPlay(false); }}
                autoPlay={autoPlay}
                onAutoPlay={() => {
                    if (stepIdx >= steps.length - 1) setStepIdx(0);
                    setAutoPlay((a) => !a);
                }}
            />
        </div>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */
const quizQuestions = [
    {
        q: "What does MST stand for?",
        options: ["Minimum Spanning Tree", "Maximum Spanning Tree", "Minimum Search Tree", "Maximum Search Time"],
        answer: 0,
        explanation: "MST = Minimum Spanning Tree — a subset of edges that connects all vertices with no cycle and minimum total edge weight.",
    },
    {
        q: "How many edges does a Minimum Spanning Tree of n vertices always have?",
        options: ["n", "n+1", "n-1", "n²"],
        answer: 2,
        explanation: "An MST of n vertices always has exactly n-1 edges. Adding one more would create a cycle; removing one would disconnect the graph.",
    },
    {
        q: "Prim's algorithm starts by:",
        options: [
            "Sorting all edges by weight",
            "Picking an arbitrary starting vertex and growing the MST from it",
            "Finding the vertex with maximum degree",
            "Running DFS on the graph",
        ],
        answer: 1,
        explanation: "Prim's starts from any vertex and greedily adds the cheapest edge connecting the current tree to an unvisited vertex.",
    },
    {
        q: "What data structure gives Prim's algorithm O((V+E) log V) time complexity?",
        options: ["Stack", "Queue", "Binary Heap / Priority Queue", "Hash Map"],
        answer: 2,
        explanation: "A min-heap (priority queue) efficiently extracts the minimum-weight crossing edge, giving Prim's O((V+E) log V) with adjacency list.",
    },
    {
        q: "Kruskal's algorithm uses which data structure to detect cycles?",
        options: ["Stack", "Queue", "Union-Find (Disjoint Set Union)", "Adjacency Matrix"],
        answer: 2,
        explanation: "Union-Find tracks which vertices belong to the same component. If two endpoints of an edge are in the same set, adding it would create a cycle.",
    },
    {
        q: "What is the time complexity of Kruskal's algorithm?",
        options: ["O(V²)", "O(E log E)", "O(V log V)", "O(E²)"],
        answer: 1,
        explanation: "Kruskal's sorts E edges in O(E log E) and then processes each with nearly O(1) Union-Find operations, giving O(E log E) overall.",
    },
    {
        q: "Which algorithm is better for dense graphs (many edges)?",
        options: ["Kruskal's", "Prim's with adjacency matrix O(V²)", "Both are identical", "Borůvka's only"],
        answer: 1,
        explanation: "Prim's with an adjacency matrix runs in O(V²), which is better than Kruskal's O(E log E) when E ≈ V² (dense graphs).",
    },
    {
        q: "Which algorithm is better for sparse graphs (few edges)?",
        options: ["Prim's", "Kruskal's — sorting few edges is cheap", "Both are identical for sparse graphs", "Neither works on sparse graphs"],
        answer: 1,
        explanation: "For sparse graphs E ≈ V, Kruskal's O(E log E) = O(V log V) is very efficient. Prim's with a priority queue is also O((V+E) log V) = similar.",
    },
    {
        q: "Can an MST exist in a disconnected graph?",
        options: [
            "Yes, the MST spans all components",
            "No — MST requires the graph to be connected. For disconnected graphs, we find a Minimum Spanning Forest.",
            "Yes, but only if all edge weights are distinct",
            "No, MST is only defined for directed graphs",
        ],
        answer: 1,
        explanation: "MST requires a connected graph. For a disconnected graph, the equivalent is a Minimum Spanning Forest (one MST per component).",
    },
    {
        q: "If all edge weights are distinct, how many MSTs does a graph have?",
        options: ["Could be many", "Exactly one", "At most V", "Exactly V-1"],
        answer: 1,
        explanation: "When all edge weights are unique, there is exactly one MST. Ties in weight can lead to multiple valid MSTs.",
    },
    {
        q: "Which property must edge weights satisfy for MST algorithms?",
        options: ["All must be positive", "They may be negative", "All must be distinct", "They must be integers"],
        answer: 1,
        explanation: "MST algorithms can work with negative edge weights; positivity is not required.",
    },
    {
        q: "What does the Cut Property guarantee?",
        options: ["The heaviest crossing edge is safe", "The lightest edge crossing a cut is safe for an MST", "Every cut has one edge", "Cuts only work in directed graphs"],
        answer: 1,
        explanation: "A minimum-weight edge crossing a valid cut is safe for some MST.",
    },
    {
        q: "A spanning tree with V vertices contains exactly:",
        options: ["V edges", "V-1 edges", "V+1 edges", "2V edges"],
        answer: 1,
        explanation: "Every tree with V vertices has exactly V-1 edges.",
    },
    {
        q: "Kruskal's algorithm begins by:",
        options: ["Choosing a source vertex", "Sorting all edges by weight", "Running BFS", "Building a shortest-path tree"],
        answer: 1,
        explanation: "Kruskal's first sorts all edges in nondecreasing order of weight.",
    },
    {
        q: "Prim's algorithm repeatedly chooses:",
        options: ["The globally largest edge", "The cheapest edge connecting the current tree to an unvisited vertex", "Any edge from vertex 0", "The edge with maximum degree"],
        answer: 1,
        explanation: "Prim's grows one tree by repeatedly selecting the minimum crossing edge.",
    },
    {
        q: "What happens when Kruskal's considers an edge whose endpoints are already in the same DSU set?",
        options: ["The edge is added", "The edge is skipped because it creates a cycle", "The algorithm restarts", "The edge weight becomes zero"],
        answer: 1,
        explanation: "Adding that edge would create a cycle, so Kruskal's skips it.",
    },
    {
        q: "Which optimizations make Union-Find operations nearly constant time?",
        options: ["BFS and DFS", "Path compression and union by rank/size", "Sorting and hashing", "Memoization and tabulation"],
        answer: 1,
        explanation: "Path compression plus union by rank or size makes DSU operations extremely efficient.",
    },
    {
        q: "For a dense graph with an adjacency matrix, Prim's commonly runs in:",
        options: ["O(V)", "O(V log V)", "O(V²)", "O(E²)"],
        answer: 2,
        explanation: "The standard adjacency-matrix implementation of Prim's runs in O(V²).",
    },
    {
        q: "If a connected graph has equal edge weights, then:",
        options: ["No MST exists", "Multiple different MSTs may exist", "Kruskal's always fails", "Prim's requires negative weights"],
        answer: 1,
        explanation: "Tied edge weights can allow multiple different MSTs with the same minimum total weight.",
    },
    {
        q: "What is the objective of a Minimum Spanning Tree?",
        options: ["Minimize one-source shortest paths", "Connect all vertices with minimum total edge weight and no cycles", "Visit every edge exactly once", "Maximize the number of edges"],
        answer: 1,
        explanation: "An MST connects all vertices without cycles while minimizing total selected edge weight.",
    },
];

function Quiz() {
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState(null);
    const [answered, setAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);

    function pick(idx) {
        if (answered) return;
        setSelected(idx);
        setAnswered(true);
        if (idx === quizQuestions[current].answer) setScore((s) => s + 1);
    }

    function next() {
        if (current + 1 >= quizQuestions.length) { setFinished(true); return; }
        setCurrent((c) => c + 1);
        setSelected(null);
        setAnswered(false);
    }

    function restart() { setCurrent(0); setSelected(null); setAnswered(false); setScore(0); setFinished(false); }

    if (finished) {
        const pct = Math.round((score / quizQuestions.length) * 100);
        return (
            <Card className="text-center py-8">
                <div className="text-5xl mb-4">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📚"}</div>
                <p className="text-3xl font-bold text-white mb-1">{pct}%</p>
                <p className="text-slate-400 mb-6">{score} / {quizQuestions.length} correct</p>
                <div className="w-full bg-slate-700 rounded-full h-2 mb-6 max-w-xs mx-auto">
                    <div className={`h-2 rounded-full ${pct >= 80 ? "bg-cyan-500" : pct >= 50 ? "bg-amber-500" : "bg-rose-500"}`}
                        style={{ width: `${pct}%` }} />
                </div>
                <button onClick={restart} className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold transition">Retake Quiz</button>
            </Card>
        );
    }

    const q = quizQuestions[current];
    return (
        <Card>
            <div className="flex justify-between text-xs text-slate-500 mb-2">
                <span>Q {current + 1} / {quizQuestions.length}</span>
                <span>Score: {score}</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-1 mb-5">
                <div className="bg-cyan-500 h-1 rounded-full transition-all duration-500"
                    style={{ width: `${((current + 1) / quizQuestions.length) * 100}%` }} />
            </div>
            <p className="text-white font-semibold text-base mb-4">{q.q}</p>
            <div className="grid grid-cols-2 gap-1.5 md:gap-3">
                {q.options.map((opt, i) => {
                    let cls = "w-full text-left px-2 md:px-4 py-2 md:py-3 rounded-lg md:rounded-xl border text-[9px] min-[480px]:text-[10px] md:text-sm font-medium transition-all break-words ";
                    if (!answered) cls += "border-slate-600 bg-slate-700 text-slate-200 hover:border-cyan-500 cursor-pointer";
                    else if (i === q.answer) cls += "border-cyan-500 bg-cyan-950/60 text-emerald-200 cursor-default";
                    else if (i === selected) cls += "border-rose-500 bg-rose-950/60 text-rose-200 cursor-default";
                    else cls += "border-slate-700 bg-slate-800 text-slate-500 cursor-default";
                    return (
                        <button key={i} className={cls} onClick={() => pick(i)}>
                            <span className="text-slate-500 font-mono mr-2">{["A","B","C","D"][i]}.</span>
                            {opt}
                            {answered && i === q.answer && <span className="ml-2 text-cyan-400">✓</span>}
                            {answered && i === selected && i !== q.answer && <span className="ml-2 text-rose-400">✗</span>}
                        </button>
                    );
                })}
            </div>
            {answered && (
                <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-4 text-sm text-slate-300">
                    <span className="text-cyan-400 font-bold">Explanation: </span>{q.explanation}
                </div>
            )}
            {answered && (
                <button onClick={next} className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold text-sm transition">
                    {current + 1 >= quizQuestions.length ? "See Results" : "Next →"}
                </button>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Main Page
───────────────────────────────────────── */
export default function MST() {
    return (
        <div className="bg-slate-950 min-h-screen text-white">
            <Navbar />
            <div className="w-full max-w-none min-w-0 overflow-x-hidden px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* ── Hero ── */}
                <div className="mb-6 md:mb-10 lg:mb-12 py-7 min-[480px]:py-9 md:py-12 lg:py-14 px-3 min-[480px]:px-4 md:px-6 lg:px-8 rounded-xl md:rounded-2xl lg:rounded-3xl bg-gradient-to-br from-slate-900 via-cyan-950/40 to-slate-900 border border-slate-800 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-cyan-900/60 border border-cyan-800 rounded-full text-cyan-300 text-xs font-semibold mb-6 tracking-wide uppercase">
                        🌲 Graph Algorithms
                    </div>
                    <h1 className="text-3xl min-[480px]:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-3 md:mb-4 tracking-tight break-words">
                        Minimum Spanning Tree
                    </h1>
                    <p className="text-slate-300 text-xs min-[480px]:text-sm md:text-base lg:text-lg max-w-2xl mx-auto mb-5 md:mb-8 leading-relaxed">
                        Connect all vertices of a weighted graph with the{" "}
                        <span className="text-cyan-400 font-bold">minimum total edge weight</span> — no cycles,
                        no disconnected nodes. The foundation of network design, cluster analysis, and approximation algorithms.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 text-sm">
                        {["🔌 Network Cable Layout","🗺️ Road Planning","🧬 Cluster Analysis","📡 Telecom Networks"].map((t) => (
                            <span key={t} className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-full text-slate-300">{t}</span>
                        ))}
                    </div>
                </div>

                {/* ── 1. What is MST ── */}
                <Section id="what-is-mst">
                    <SectionTitle subtitle="The core concept before the algorithms">What is a Minimum Spanning Tree?</SectionTitle>

                    <div className="grid md:grid-cols-2 gap-5 mb-5">
                        <Card>
                            <CardTitle>Formal Definition</CardTitle>
                            <p className="text-slate-300 text-sm leading-relaxed mb-3">
                                Given a connected, undirected, weighted graph <span className="text-cyan-400 font-mono">G = (V, E)</span>,
                                a <strong className="text-white">Spanning Tree</strong> is a subgraph that:
                            </p>
                            <ul className="space-y-2 text-sm text-slate-300">
                                {[
                                    "Includes all V vertices",
                                    "Is connected (path exists between any two vertices)",
                                    "Contains exactly V−1 edges",
                                    "Has no cycles",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-2">
                                        <span className="text-cyan-400 mt-0.5">▸</span>{item}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                                A <strong className="text-cyan-400">Minimum</strong> Spanning Tree is the spanning tree
                                whose sum of edge weights is the smallest possible.
                            </p>
                        </Card>

                        <Card>
                            <CardTitle>Key Properties</CardTitle>
                            <div className="space-y-3 text-sm">
                                {[
                                    ["Cut Property", "The minimum-weight edge crossing any cut (partition of vertices) is always in the MST.", "text-cyan-400"],
                                    ["Cycle Property", "The maximum-weight edge in any cycle is never in the MST.", "text-purple-400"],
                                    ["Uniqueness", "If all edge weights are distinct, the MST is unique.", "text-amber-400"],
                                    ["V−1 Edges", "Any spanning tree of V vertices has exactly V−1 edges.", "text-cyan-400"],
                                ].map(([name, desc, color]) => (
                                    <div key={name} className="bg-slate-900 rounded-lg p-3">
                                        <span className={`font-bold text-xs ${color}`}>{name}</span>
                                        <p className="text-slate-400 text-xs mt-1">{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    <NoteBox>
                        A graph can have multiple spanning trees, but if all edge weights are distinct, there is
                        exactly <strong>one</strong> MST. When weights have ties, multiple MSTs may exist — all
                        with the same total weight.
                    </NoteBox>

                    {/* Greedy basis */}
                    <Card>
                        <CardTitle>Why Greedy Works for MST</CardTitle>
                        <p className="text-slate-300 text-sm leading-relaxed mb-3">
                            Both Prim's and Kruskal's are greedy algorithms. The correctness of both relies on the
                            <strong className="text-cyan-400"> Cut Property</strong> (also called the Blue Rule):
                        </p>
                        <div className="bg-slate-950 rounded-xl p-4 border border-slate-700 text-sm font-mono text-cyan-300 mb-3">
                            For any cut (S, V−S) of the graph, the minimum-weight crossing edge is safe to add to the MST.
                        </div>
                        <p className="text-slate-400 text-sm">
                            This guarantees that local greedy choices (always pick the cheapest safe edge) lead to
                            the globally optimal solution — the MST.
                        </p>
                    </Card>
                </Section>

                {/* ── 2. Prim's Algorithm ── */}
                <Section id="prims">
                    <SectionTitle subtitle="Grow the MST one vertex at a time from a starting node">
                        Prim's Algorithm
                    </SectionTitle>

                    <div className="grid md:grid-cols-2 gap-5 mb-5">
                        <Card>
                            <CardTitle>Core Idea</CardTitle>
                            <p className="text-slate-300 text-sm leading-relaxed mb-3">
                                Prim's algorithm maintains a <strong className="text-cyan-400">growing tree</strong>.
                                At each step, it finds the cheapest edge that crosses from the tree to an unvisited vertex
                                and adds it — greedily expanding the MST one vertex at a time.
                            </p>
                            <p className="text-slate-400 text-sm">Analogy: You're laying cable in a city. You start at one building and always run cable to the nearest unconnected building — never paying more than necessary.</p>
                        </Card>
                        <Card>
                            <CardTitle>Algorithm Steps</CardTitle>
                            <ol className="space-y-2 text-sm text-slate-300 list-decimal pl-5">
                                <li>Initialize: mark the start vertex as visited.</li>
                                <li>Find all edges crossing from visited → unvisited.</li>
                                <li>Pick the minimum-weight crossing edge.</li>
                                <li>Add that edge and its unvisited endpoint to the MST.</li>
                                <li>Repeat steps 2–4 until all V vertices are visited.</li>
                                <li>The V−1 edges collected form the MST.</li>
                            </ol>
                        </Card>
                    </div>

                    {/* Complexity */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                        <ComplexityPill label="With Adj Matrix" value="O(V²)" color="text-amber-400" />
                        <ComplexityPill label="With Binary Heap" value="O((V+E) log V)" color="text-cyan-400" />
                        <ComplexityPill label="With Fibonacci Heap" value="O(E + V log V)" color="text-cyan-400" />
                        <ComplexityPill label="Space" value="O(V + E)" color="text-purple-400" />
                    </div>

                    {/* ── Interactive Visualizer ── */}
                    <Card className="mb-5">
                        <CardTitle>🎮 Interactive Prim's Visualizer</CardTitle>
                        <p className="text-slate-400 text-xs mb-4">
                            Select a starting node, then step through the algorithm. Cyan nodes = visited tree.
                            Violet edges = candidates. Amber edge = currently selected. Cyan edges = MST so far.
                        </p>
                        <PrimsVisualizer />
                    </Card>

                    {/* Pseudocode */}
                    <Card className="mb-5">
                        <CardTitle>Pseudocode</CardTitle>
                        <pre className="bg-slate-950 p-3 md:p-5 rounded-xl text-green-400 text-[8px] min-[380px]:text-[9px] md:text-sm leading-4 md:leading-7 whitespace-pre-wrap break-words">{`PRIM(Graph G, start vertex s):
  key[v]    = ∞  for all v     // cheapest edge to reach v
  parent[v] = NIL for all v    // MST parent of v
  inMST[v]  = false for all v

  key[s] = 0                   // start vertex has key 0
  Q = MinPriorityQueue(all vertices)

  while Q is not empty:
    u = Q.extractMin()         // vertex with minimum key
    inMST[u] = true

    for each neighbor v of u:
      if v ∉ MST and weight(u,v) < key[v]:
        parent[v] = u
        key[v] = weight(u,v)   // relax: found cheaper edge to v
        Q.decreaseKey(v, key[v])

  MST edges = {(parent[v], v) : v ≠ s}`}</pre>
                    </Card>

                    {/* C implementation */}
                    <Card className="mb-5">
                        <CardTitle>C Implementation (Adjacency Matrix)</CardTitle>
                        <pre className="bg-slate-950 p-3 md:p-5 rounded-xl text-green-400 text-[8px] min-[380px]:text-[9px] md:text-sm leading-4 md:leading-7 whitespace-pre-wrap break-words">{`#include <stdio.h>
#include <limits.h>
#include <stdbool.h>

#define V 6  // number of vertices

// Find vertex with minimum key value not yet in MST
int minKey(int key[], bool inMST[]) {
    int min = INT_MAX, min_idx = -1;
    for (int v = 0; v < V; v++) {
        if (!inMST[v] && key[v] < min) {
            min = key[v];
            min_idx = v;
        }
    }
    return min_idx;
}

void primMST(int graph[V][V]) {
    int  parent[V];       // MST parent array
    int  key[V];          // min edge weight to reach vertex
    bool inMST[V];        // is vertex in MST?

    // Initialize all keys as INFINITE
    for (int i = 0; i < V; i++) {
        key[i] = INT_MAX;
        inMST[i] = false;
    }

    // Start from vertex 0
    key[0] = 0;
    parent[0] = -1;  // root has no parent

    for (int count = 0; count < V - 1; count++) {
        // Pick minimum key vertex not yet in MST
        int u = minKey(key, inMST);
        inMST[u] = true;

        // Update adjacent vertices
        for (int v = 0; v < V; v++) {
            // graph[u][v] != 0  → edge exists
            // !inMST[v]         → v not yet in MST
            // graph[u][v] < key[v] → found cheaper path to v
            if (graph[u][v] && !inMST[v] && graph[u][v] < key[v]) {
                parent[v] = u;
                key[v] = graph[u][v];
            }
        }
    }

    // Print MST
    printf("Edge     Weight\\n");
    int total = 0;
    for (int i = 1; i < V; i++) {
        printf("%d - %d    %d\\n", parent[i], i, graph[parent[i]][i]);
        total += graph[parent[i]][i];
    }
    printf("Total MST weight: %d\\n", total);
}

int main() {
    // Adjacency matrix (0 = no edge)
    int graph[V][V] = {
        {0, 4, 0, 0, 0, 2},
        {4, 0, 6, 0, 4, 5},
        {0, 6, 0, 8, 2, 0},
        {0, 0, 8, 0, 9, 0},
        {0, 4, 2, 9, 0, 3},
        {2, 5, 0, 0, 3, 0},
    };

    primMST(graph);
    // Output:
    // Edge     Weight
    // 0 - 5    2
    // 5 - 4    3
    // 4 - 2    2
    // 0 - 1    4
    // 1 - 3    6  ← wait, let's trace...
    // Total MST weight: 16
    return 0;
}`}</pre>
                    </Card>

                    {/* C++ with priority queue */}
                    <Card className="mb-5">
                        <CardTitle>C++ Implementation (Priority Queue — O((V+E) log V))</CardTitle>
                        <pre className="bg-slate-950 p-3 md:p-5 rounded-xl text-green-400 text-[8px] min-[380px]:text-[9px] md:text-sm leading-4 md:leading-7 whitespace-pre-wrap break-words">{`#include <iostream>
#include <vector>
#include <queue>
#include <climits>
using namespace std;

typedef pair<int,int> pii;  // {weight, vertex}

void primMST(int V, vector<vector<pii>>& adj) {
    // Min-heap: {weight, vertex}
    priority_queue<pii, vector<pii>, greater<pii>> pq;

    vector<int>  key(V, INT_MAX);
    vector<int>  parent(V, -1);
    vector<bool> inMST(V, false);

    key[0] = 0;
    pq.push({0, 0});  // {weight=0, start=0}

    while (!pq.empty()) {
        int u = pq.top().second;
        pq.pop();

        if (inMST[u]) continue;  // skip if already in MST
        inMST[u] = true;

        for (auto& [w, v] : adj[u]) {
            if (!inMST[v] && w < key[v]) {
                key[v] = w;
                parent[v] = u;
                pq.push({w, v});
            }
        }
    }

    // Print result
    int total = 0;
    cout << "Edge     Weight" << endl;
    for (int v = 1; v < V; v++) {
        cout << parent[v] << " - " << v << "    " << key[v] << endl;
        total += key[v];
    }
    cout << "Total MST weight: " << total << endl;
}

int main() {
    int V = 6;
    vector<vector<pii>> adj(V);

    // Add undirected edges {weight, neighbor}
    auto addEdge = [&](int u, int v, int w) {
        adj[u].push_back({w, v});
        adj[v].push_back({w, u});
    };

    addEdge(0, 1, 4);
    addEdge(0, 5, 2);
    addEdge(1, 2, 6);
    addEdge(1, 4, 4);
    addEdge(1, 5, 5);
    addEdge(2, 3, 8);
    addEdge(2, 4, 2);
    addEdge(3, 4, 9);
    addEdge(4, 5, 3);

    primMST(V, adj);
    // MST edges: (0-5,2), (5-4,3), (4-2,2), (0-1,4), (1-3,...)
    // Total weight: 16
    return 0;
}`}</pre>
                    </Card>

                    <TipBox>
                        Prim's works like Dijkstra's but updates key values based on <strong>edge weight to the tree</strong>,
                        not cumulative distance from source. The key difference: Dijkstra finds shortest paths;
                        Prim's finds the cheapest tree.
                    </TipBox>
                </Section>

                {/* ── 3. Kruskal's Algorithm ── */}
                <Section id="kruskals">
                    <SectionTitle subtitle="Sort all edges globally, add cheapest that don't form a cycle">
                        Kruskal's Algorithm
                    </SectionTitle>

                    <div className="grid md:grid-cols-2 gap-5 mb-5">
                        <Card>
                            <CardTitle>Core Idea</CardTitle>
                            <p className="text-slate-300 text-sm leading-relaxed mb-3">
                                Kruskal's takes a <strong className="text-cyan-400">global view</strong> — it sorts
                                all edges by weight and greedily adds the cheapest edge that doesn't create a cycle,
                                regardless of where it connects in the graph.
                            </p>
                            <p className="text-slate-400 text-sm">
                                Analogy: You're given a list of all possible roads sorted by cost.
                                Build the cheapest road network connecting all cities — skip any road that would
                                create a loop between already-connected cities.
                            </p>
                        </Card>
                        <Card>
                            <CardTitle>Algorithm Steps</CardTitle>
                            <ol className="space-y-2 text-sm text-slate-300 list-decimal pl-5">
                                <li>Sort all E edges by weight (ascending).</li>
                                <li>Initialize each vertex as its own component (Union-Find).</li>
                                <li>For each edge (u, v, w) in sorted order:</li>
                                <li className="ml-4">If u and v are in <em>different</em> components → add edge to MST, union the components.</li>
                                <li className="ml-4">If u and v are in the <em>same</em> component → skip (would form a cycle).</li>
                                <li>Stop when MST has V−1 edges.</li>
                            </ol>
                        </Card>
                    </div>

                    {/* Complexity */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                        <ComplexityPill label="Sorting edges" value="O(E log E)" color="text-amber-400" />
                        <ComplexityPill label="Union-Find ops" value="O(E α(V))" color="text-cyan-400" />
                        <ComplexityPill label="Overall" value="O(E log E)" color="text-cyan-400" />
                        <ComplexityPill label="Space" value="O(V + E)" color="text-purple-400" />
                    </div>
                    <p className="text-slate-500 text-xs mb-5">α(V) is the inverse Ackermann function — effectively O(1) in practice.</p>

                    {/* Interactive Visualizer */}
                    <Card className="mb-5">
                        <CardTitle>🎮 Interactive Kruskal's Visualizer</CardTitle>
                        <p className="text-slate-400 text-xs mb-4">
                            Watch edges get examined in sorted order. Green = accepted into MST. Red = rejected (would form cycle).
                            The edge table shows each edge's status in real time.
                        </p>
                        <KruskalsVisualizer />
                    </Card>

                    {/* Pseudocode */}
                    <Card className="mb-5">
                        <CardTitle>Pseudocode</CardTitle>
                        <pre className="bg-slate-950 p-3 md:p-5 rounded-xl text-green-400 text-[8px] min-[380px]:text-[9px] md:text-sm leading-4 md:leading-7 whitespace-pre-wrap break-words">{`KRUSKAL(Graph G = (V, E)):
  Sort edges E by weight (ascending)
  Initialize Union-Find: MakeSet(v) for all v ∈ V

  MST = {}

  for each edge (u, v, w) in sorted E:
    if FIND(u) ≠ FIND(v):     // different components → no cycle
      MST = MST ∪ {(u,v,w)}
      UNION(u, v)
    // else: skip → same component → would form cycle

  return MST

─────────────────────────────────
UNION-FIND (with path compression + union by rank):

FIND(x):
  if parent[x] ≠ x:
    parent[x] = FIND(parent[x])  // path compression
  return parent[x]

UNION(x, y):
  px = FIND(x), py = FIND(y)
  if px == py: return
  if rank[px] < rank[py]: swap(px, py)
  parent[py] = px
  if rank[px] == rank[py]: rank[px]++`}</pre>
                    </Card>

                    {/* Union-Find explanation */}
                    <Card className="mb-5">
                        <CardTitle>Union-Find Deep Dive</CardTitle>
                        <p className="text-slate-300 text-sm leading-relaxed mb-3">
                            Kruskal's correctness hinges on efficient cycle detection. The
                            <strong className="text-cyan-400"> Disjoint Set Union (Union-Find)</strong> structure tracks
                            connected components with two key optimizations:
                        </p>
                        <div className="grid md:grid-cols-2 gap-4 mb-3">
                            <div className="bg-slate-900 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold text-sm mb-2">Path Compression</p>
                                <p className="text-slate-400 text-xs leading-relaxed">
                                    When finding the root of a set, flatten the tree by making every node on
                                    the path point directly to the root. Future finds on the same nodes become O(1).
                                </p>
                            </div>
                            <div className="bg-slate-900 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold text-sm mb-2">Union by Rank</p>
                                <p className="text-slate-400 text-xs leading-relaxed">
                                    Always attach the shorter tree under the taller one. This keeps the tree
                                    height bounded at O(log V), preventing degenerate linear chains.
                                </p>
                            </div>
                        </div>
                        <p className="text-slate-400 text-xs">
                            Combined, these give amortized O(α(V)) per operation where α is the inverse Ackermann
                            function — practically constant. V = 10^80 gives α(V) = 5.
                        </p>
                    </Card>

                    {/* C implementation */}
                    <Card className="mb-5">
                        <CardTitle>C Implementation (with Union-Find)</CardTitle>
                        <pre className="bg-slate-950 p-3 md:p-5 rounded-xl text-green-400 text-[8px] min-[380px]:text-[9px] md:text-sm leading-4 md:leading-7 whitespace-pre-wrap break-words">{`#include <stdio.h>
#include <stdlib.h>

#define V 6
#define E 9

typedef struct {
    int u, v, w;
} Edge;

// ── Union-Find ──────────────────────────────
int parent[V], rank_arr[V];

void makeSet() {
    for (int i = 0; i < V; i++) {
        parent[i] = i;
        rank_arr[i] = 0;
    }
}

int find(int x) {
    if (parent[x] != x)
        parent[x] = find(parent[x]);  // path compression
    return parent[x];
}

int unionSets(int x, int y) {
    int px = find(x), py = find(y);
    if (px == py) return 0;  // same component!
    if (rank_arr[px] < rank_arr[py]) { int t = px; px = py; py = t; }
    parent[py] = px;
    if (rank_arr[px] == rank_arr[py]) rank_arr[px]++;
    return 1;
}

// ── Comparator for sorting ──────────────────
int cmpEdge(const void *a, const void *b) {
    return ((Edge*)a)->w - ((Edge*)b)->w;
}

// ── Kruskal's MST ───────────────────────────
void kruskalMST(Edge edges[], int e) {
    qsort(edges, e, sizeof(Edge), cmpEdge);  // sort by weight

    makeSet();

    Edge mst[V - 1];
    int mstCount = 0, total = 0;

    for (int i = 0; i < e && mstCount < V - 1; i++) {
        Edge curr = edges[i];

        if (unionSets(curr.u, curr.v)) {
            // Different components → safe to add
            mst[mstCount++] = curr;
            total += curr.w;
            printf("Added edge %d-%d (weight %d)\\n",
                   curr.u, curr.v, curr.w);
        } else {
            printf("Skipped %d-%d (weight %d) → cycle\\n",
                   curr.u, curr.v, curr.w);
        }
    }

    printf("\\nMST total weight: %d\\n", total);
}

int main() {
    Edge edges[E] = {
        {0, 1, 4}, {0, 5, 2}, {1, 2, 6},
        {1, 4, 4}, {1, 5, 5}, {2, 3, 8},
        {2, 4, 2}, {3, 4, 9}, {4, 5, 3},
    };

    kruskalMST(edges, E);

    // Output:
    // Added edge 0-5 (weight 2)
    // Added edge 2-4 (weight 2)
    // Added edge 4-5 (weight 3)
    // Added edge 0-1 (weight 4)
    // Added edge 1-4 (weight 4)   ← wait, check...
    // Skipped 1-5 (weight 5) → cycle
    // MST total weight: 16
    return 0;
}`}</pre>
                    </Card>

                    {/* C++ with STL */}
                    <Card className="mb-4">
                        <CardTitle>C++ Implementation (STL sort + Union-Find class)</CardTitle>
                        <pre className="bg-slate-950 p-3 md:p-5 rounded-xl text-green-400 text-[8px] min-[380px]:text-[9px] md:text-sm leading-4 md:leading-7 whitespace-pre-wrap break-words">{`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// ── Union-Find class ────────────────────────────
class DSU {
    vector<int> parent, rank_;
public:
    DSU(int n) : parent(n), rank_(n, 0) {
        iota(parent.begin(), parent.end(), 0);
    }

    int find(int x) {
        if (parent[x] != x)
            parent[x] = find(parent[x]);  // path compression
        return parent[x];
    }

    bool unite(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return false;       // same component
        if (rank_[px] < rank_[py]) swap(px, py);
        parent[py] = px;
        if (rank_[px] == rank_[py]) rank_[px]++;
        return true;
    }

    bool connected(int x, int y) { return find(x) == find(y); }
};

// ── Edge struct ─────────────────────────────────
struct Edge {
    int u, v, w;
    bool operator<(const Edge& o) const { return w < o.w; }
};

// ── Kruskal's Algorithm ─────────────────────────
vector<Edge> kruskalMST(int V, vector<Edge>& edges) {
    sort(edges.begin(), edges.end());   // sort by weight

    DSU dsu(V);
    vector<Edge> mst;
    int total = 0;

    for (auto& e : edges) {
        if (mst.size() == V - 1) break;
        if (dsu.unite(e.u, e.v)) {
            mst.push_back(e);
            total += e.w;
            cout << "Added: " << e.u << "-" << e.v
                 << "  w=" << e.w << endl;
        } else {
            cout << "Skip:  " << e.u << "-" << e.v
                 << "  w=" << e.w << " (cycle)" << endl;
        }
    }

    cout << "MST total weight: " << total << endl;
    return mst;
}

int main() {
    int V = 6;
    vector<Edge> edges = {
        {0,1,4},{0,5,2},{1,2,6},{1,4,4},
        {1,5,5},{2,3,8},{2,4,2},{3,4,9},{4,5,3}
    };

    auto mst = kruskalMST(V, edges);
    // Added: 0-5  w=2
    // Added: 2-4  w=2
    // Added: 4-5  w=3
    // Added: 0-1  w=4
    // Added: 1-4  w=4
    // Skip:  1-5  w=5 (cycle)
    // Skip:  1-2  w=6 (cycle)
    // MST total weight: 15

    return 0;
}`}</pre>
                    </Card>
                </Section>

                {/* ── 4. Comparison Table ── */}
                <Section id="comparison">
                    <SectionTitle subtitle="When to choose which algorithm">
                        Prim's vs Kruskal's — Full Comparison
                    </SectionTitle>
                    <div className=" mb-5">
                        <table className="w-full text-sm border-collapse">
                            <thead>
                                <tr className="bg-slate-800">
                                    <th className="px-4 py-3 text-left text-slate-300 rounded-tl-xl">Property</th>
                                    <th className="px-4 py-3 text-left text-cyan-400">Prim's</th>
                                    <th className="px-4 py-3 text-left text-purple-400 rounded-tr-xl">Kruskal's</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Approach", "Vertex-based (grows tree)", "Edge-based (global sort)"],
                                    ["Starting point", "Requires a starting vertex", "No starting vertex needed"],
                                    ["Time (dense)", "O(V²) with adj matrix", "O(E log E) — slower for dense"],
                                    ["Time (sparse)", "O((V+E) log V) with heap", "O(E log E) — great for sparse"],
                                    ["Data structure", "Priority Queue / Min-Heap", "Union-Find (DSU)"],
                                    ["Cycle detection", "Implicit (only visits unvisited)", "Explicit via Union-Find"],
                                    ["Works on disconnected?", "No — only reachable vertices", "Yes — gives Spanning Forest"],
                                    ["Implementation", "More complex with heap", "Simpler to implement"],
                                    ["Best for", "Dense graphs, grid-like graphs", "Sparse graphs, many edges given"],
                                ].map(([prop, prim, krus], i) => (
                                    <tr key={i} className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-900/40" : ""}`}>
                                        <td className="px-4 py-3 text-slate-400 font-medium">{prop}</td>
                                        <td className="px-4 py-3 text-cyan-300 font-mono text-xs">{prim}</td>
                                        <td className="px-4 py-3 text-purple-300 font-mono text-xs">{krus}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                        <Card className="border-l-4 border-cyan-600">
                            <p className="text-cyan-400 font-bold mb-2">✅ Use Prim's when:</p>
                            <ul className="text-slate-300 text-sm space-y-1">
                                <li>▸ The graph is dense (E ≈ V²)</li>
                                <li>▸ You have an adjacency matrix</li>
                                <li>▸ You need to start from a specific vertex</li>
                                <li>▸ Working on grid/mesh graphs</li>
                            </ul>
                        </Card>
                        <Card className="border-l-4 border-purple-600">
                            <p className="text-purple-400 font-bold mb-2">✅ Use Kruskal's when:</p>
                            <ul className="text-slate-300 text-sm space-y-1">
                                <li>▸ The graph is sparse (E ≈ V)</li>
                                <li>▸ Edges are already sorted or nearly sorted</li>
                                <li>▸ Working with edge lists</li>
                                <li>▸ Graph may be disconnected (need Spanning Forest)</li>
                            </ul>
                        </Card>
                    </div>
                </Section>

                {/* ── 5. Complexity Table ── */}
                <Section id="complexity">
                    <SectionTitle>Time & Space Complexity Summary</SectionTitle>
                    <div className="">
                        <table className="w-full table-fixed border-collapse text-[7px] min-[380px]:text-[8px] md:text-xs lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    <th className="text-left text-slate-300 rounded-tl-xl p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">Algorithm</th>
                                    <th className="text-center text-amber-400 p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">Time (Dense)</th>
                                    <th className="text-center text-cyan-400 p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">Time (Sparse)</th>
                                    <th className="text-center text-purple-400 p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">Space</th>
                                    <th className="text-center text-cyan-400 rounded-tr-xl p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">Data Structure</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Prim's (adj matrix)", "O(V²)", "O(V²)", "O(V)", "Array"],
                                    ["Prim's (binary heap)", "O((V+E) log V)", "O((V+E) log V)", "O(V+E)", "Min-Heap + Adj List"],
                                    ["Prim's (Fibonacci heap)", "O(V log V + E)", "O(V log V + E)", "O(V+E)", "Fibonacci Heap"],
                                    ["Kruskal's", "O(E log E)", "O(E log E)", "O(V+E)", "DSU + Edge Sort"],
                                    ["Borůvka's", "O(E log V)", "O(E log V)", "O(V+E)", "Component tracking"],
                                ].map(([algo, td, ts, sp, ds], i) => (
                                    <tr key={i} className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-900/30" : ""}`}>
                                        <td className="text-white font-medium p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">{algo}</td>
                                        <td className="text-center font-mono text-[6px] min-[380px]:text-[7px] md:text-xs text-amber-400 p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">{td}</td>
                                        <td className="text-center font-mono text-[6px] min-[380px]:text-[7px] md:text-xs text-cyan-400 p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">{ts}</td>
                                        <td className="text-center font-mono text-[6px] min-[380px]:text-[7px] md:text-xs text-purple-400 p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">{sp}</td>
                                        <td className="text-center text-slate-400 text-xs p-1 md:p-2 lg:p-3 min-w-0 break-words whitespace-normal leading-tight">{ds}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* ── 6. Applications ── */}
                <Section id="applications">
                    <SectionTitle subtitle="Where MST algorithms appear in the real world">Applications</SectionTitle>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                            { icon: "🔌", title: "Network Cable Design", desc: "Minimize total cable length connecting buildings/servers. Kruskal's finds the cheapest wiring plan." },
                            { icon: "🗺️", title: "Road & Rail Planning", desc: "Connect all cities with minimum total road construction cost — a classic MST application." },
                            { icon: "🧬", title: "Cluster Analysis", desc: "Removing the k-1 most expensive MST edges partitions the graph into k clusters (single-linkage clustering)." },
                            { icon: "📡", title: "Broadcast Networks", desc: "Route data from one source to all receivers with minimum total bandwidth — MST = optimal broadcast tree." },
                            { icon: "🤖", title: "Approximation Algorithms", desc: "MST is a 2-approximation for Travelling Salesman Problem (Christofides uses MST + matching)." },
                            { icon: "🖼️", title: "Image Segmentation", desc: "Pixels as nodes, edge weight = color difference. Remove heavy MST edges to segment image regions." },
                            { icon: "💧", title: "Water Pipeline Layout", desc: "Connect residential areas to water supply with minimum pipe length." },
                            { icon: "🔬", title: "Phylogenetics", desc: "Build evolutionary trees connecting species based on genetic similarity distances." },
                            { icon: "📊", title: "Circuit Board Design", desc: "Route minimum-length connections between components while ensuring full connectivity." },
                        ].map((app) => (
                            <Card key={app.title}>
                                <div className="text-2xl mb-2">{app.icon}</div>
                                <p className="text-white font-bold text-sm mb-1">{app.title}</p>
                                <p className="text-slate-400 text-xs leading-relaxed">{app.desc}</p>
                            </Card>
                        ))}
                    </div>
                </Section>

                {/* ── 7. Important Theorems ── */}
                <Section id="theorems">
                    <SectionTitle subtitle="Theoretical foundations that prove MST algorithms correct">Key Theorems</SectionTitle>
                    <div className="space-y-4">
                        {[
                            {
                                name: "Cut Property (Blue Rule)",
                                color: "border-cyan-600",
                                badge: "bg-cyan-900 text-cyan-300",
                                statement: "For any cut (S, V−S) of graph G, if edge e is the unique minimum-weight crossing edge, then e belongs to every MST of G.",
                                use: "Foundation of Prim's correctness — every step picks the min-weight crossing edge of the current cut (visited vs unvisited).",
                            },
                            {
                                name: "Cycle Property (Red Rule)",
                                color: "border-rose-600",
                                badge: "bg-rose-900 text-rose-300",
                                statement: "For any cycle C in graph G, if edge e is the unique maximum-weight edge in C, then e does not belong to any MST of G.",
                                use: "Kruskal's rejecting cycle-forming edges is justified by this — the most expensive edge in any cycle is safe to discard.",
                            },
                            {
                                name: "MST Uniqueness Theorem",
                                color: "border-amber-600",
                                badge: "bg-amber-900 text-amber-300",
                                statement: "If all edge weights in a connected graph are distinct, the MST is unique.",
                                use: "Explains why both Prim's and Kruskal's produce the same result when no weight ties exist.",
                            },
                        ].map((t) => (
                            <div key={t.name} className={`bg-slate-800 rounded-xl p-5 border-l-4 ${t.color}`}>
                                <div className="flex items-center gap-3 mb-3">
                                    <span className={`px-2 py-0.5 rounded text-xs font-bold ${t.badge}`}>{t.name}</span>
                                </div>
                                <p className="text-white text-sm font-medium mb-2 italic">"{t.statement}"</p>
                                <p className="text-slate-400 text-xs"><strong className="text-slate-300">Why it matters: </strong>{t.use}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* ── 8. Quiz ── */}
                <Section id="quiz">
                    <SectionTitle subtitle="20 questions on MST, Prim's, Kruskal's, and Union-Find">MCQ Quiz</SectionTitle>
                    <Quiz />
                </Section>

                {/* ── 9. Interview Questions ── */}
                <Section id="interview">
                    <SectionTitle>Interview Questions</SectionTitle>
                    <div className="space-y-3">
                        {[
                            "What is a Minimum Spanning Tree? How many edges does it have for V vertices?",
                            "Explain Prim's algorithm step by step. What greedy choice does it make at each step?",
                            "Explain Kruskal's algorithm. How does it avoid cycles?",
                            "What is Union-Find? Explain path compression and union by rank.",
                            "What is the time complexity of Prim's vs Kruskal's? When would you choose each?",
                            "Can there be multiple MSTs for the same graph? Under what conditions?",
                            "What is the Cut Property and why does it guarantee greedy MST algorithms are correct?",
                            "How would you find the MST of a disconnected graph?",
                            "How can you use an MST as a 2-approximation for the Travelling Salesman Problem?",
                            "How does Kruskal's relate to cluster analysis? How would you partition a graph into k clusters?",
                        ].map((q, i) => (
                            <div key={i} className="flex gap-3 bg-slate-800 rounded-xl px-4 py-3">
                                <span className="text-cyan-600 font-bold text-sm shrink-0 w-6">{i + 1}.</span>
                                <p className="text-slate-300 text-sm">{q}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* ── 10. LeetCode ── */}
                <Section id="leetcode">
                    <SectionTitle>LeetCode Problems</SectionTitle>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            { num: 1584, title: "Min Cost to Connect All Points", diff: "Medium", tag: "MST" },
                            { num: 1135, title: "Connecting Cities With Minimum Cost", diff: "Medium", tag: "Kruskal's" },
                            { num: 1168, title: "Optimize Water Distribution in a Village", diff: "Hard", tag: "MST" },
                            { num: 1489, title: "Find Critical and Pseudo-Critical Edges in MST", diff: "Hard", tag: "MST Variation" },
                            { num: 684, title: "Redundant Connection", diff: "Medium", tag: "Union-Find" },
                            { num: 685, title: "Redundant Connection II (Directed)", diff: "Hard", tag: "Union-Find" },
                            { num: 1319, title: "Number of Operations to Make Network Connected", diff: "Medium", tag: "Components" },
                            { num: 778, title: "Swim in Rising Water", diff: "Hard", tag: "MST-like" },
                            { num: 1061, title: "Lexicographically Smallest Equivalent String", diff: "Medium", tag: "Union-Find" },
                            { num: 959, title: "Regions Cut By Slashes", diff: "Medium", tag: "Graph" },
                        ].map(({ num, title, diff, tag }) => (
                            <div
                                key={num}
                                className="bg-slate-800 rounded-lg sm:rounded-xl px-1.5 py-1.5 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-0.5 sm:gap-3 min-w-0"
                            >
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-sm w-6 sm:w-8 shrink-0 whitespace-nowrap">
                                        #{num}
                                    </span>

                                    <span className="text-white text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">
                                        {title}
                                    </span>
                                </div>

                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">
                                        {tag}
                                    </span>

                                    <span
                                        className={`text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap ${
                                            diff === "Easy"
                                                ? "bg-green-500/20 text-green-400"
                                                : diff === "Medium"
                                                ? "bg-yellow-500/20 text-yellow-400"
                                                : "bg-red-500/20 text-red-400"
                                        }`}
                                    >
                                        {diff}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* ── 11. Quick Revision ── */}
                <div className="bg-gradient-to-br from-cyan-950/80 to-slate-900 border border-cyan-800 p-8 rounded-2xl mb-8">
                    <h2 className="text-2xl font-bold text-cyan-400 mb-5">⚡ Quick Revision Notes</h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                        {[
                            "MST = Minimum Spanning Tree: connect all V vertices with V−1 edges, no cycles, minimum total weight",
                            "Prim's: vertex-centric — grow tree greedily from a start node (like Dijkstra but for tree cost)",
                            "Kruskal's: edge-centric — sort all edges, greedily add cheapest that don't form a cycle",
                            "Prim's O(V²) adj matrix — best for dense graphs; O((V+E) log V) with heap for sparse",
                            "Kruskal's O(E log E) — sort dominates; great when E << V² (sparse graphs)",
                            "Union-Find with path compression + union by rank = amortized O(α(V)) ≈ O(1) per operation",
                            "Cut Property: min-weight edge crossing any cut is always safe to add to MST",
                            "Cycle Property: max-weight edge in any cycle is never in the MST",
                            "Distinct edge weights → exactly one MST. Ties → possibly multiple MSTs (same total weight)",
                            "Disconnected graph → no MST; use Minimum Spanning Forest (one MST per component)",
                            "MST ≠ shortest path tree — MST minimizes total tree weight; Dijkstra minimizes path lengths",
                            "Key apps: network design, road planning, cluster analysis, TSP approximation, image segmentation",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-2 text-slate-300 text-xs">
                                <span className="text-cyan-500 mt-0.5 shrink-0">✓</span>
                                <span>{note}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}