import { useState, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives
───────────────────────────────────────── */

function SectionTitle({ children }) {
    return <h2 className="text-xl md:text-2xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-5">{children}</h2>;
}

function Card({ children, className = "" }) {
    return (
        <div className={`bg-slate-800 p-3 md:p-4 lg:p-6 rounded-xl md:rounded-2xl mb-4 sm:mb-6 min-w-0 ${className}`}>
            {children}
        </div>
    );
}

function CardTitle({ children }) {
    return <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-cyan-300 mb-3 sm:mb-4">{children}</h3>;
}

function NoteBox({ children }) {
    return (
        <div className="bg-yellow-500/10 border border-yellow-500 p-3 sm:p-5 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 min-w-0">
            {children}
        </div>
    );
}

function TipBox({ children }) {
    return (
        <div className="bg-cyan-500/10 border border-cyan-500 p-3 sm:p-6 rounded-xl sm:rounded-2xl min-w-0">
            {children}
        </div>
    );
}

function BulletList({ items }) {
    return (
        <ul className="list-disc pl-5 sm:pl-8 text-slate-300 space-y-1.5 sm:space-y-3 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg leading-4 sm:leading-6">
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    );
}

function Section({ children, id }) {
    return (
        <div id={id} className="bg-slate-900 p-3 md:p-5 lg:p-8 rounded-xl md:rounded-2xl lg:rounded-3xl mb-5 sm:mb-10 scroll-mt-6 min-w-0">
            {children}
        </div>
    );
}

/* ─────────────────────────────────────────
   Floyd-Warshall Visualizer
───────────────────────────────────────── */

const INF = 999;
const NODE_LABELS = ["A", "B", "C", "D"];
const N = 4;

// Initial graph adjacency matrix
// INF means no direct edge
const INITIAL_GRAPH = [
    [0,   3,   INF, 7  ],
    [8,   0,   2,   INF],
    [5,   INF, 0,   1  ],
    [2,   INF, INF, 0  ],
];

function cloneMatrix(m) {
    return m.map((row) => [...row]);
}

function computeAllSteps() {
    const steps = [];
    let dist = cloneMatrix(INITIAL_GRAPH);
    let next = Array.from({ length: N }, (_, i) =>
        Array.from({ length: N }, (_, j) => (INITIAL_GRAPH[i][j] < INF && i !== j ? j : null))
    );
    // init next for direct edges
    for (let i = 0; i < N; i++)
        for (let j = 0; j < N; j++)
            if (i !== j && INITIAL_GRAPH[i][j] < INF) next[i][j] = j;

    // record initial state
    steps.push({
        k: -1, i: -1, j: -1,
        dist: cloneMatrix(dist),
        next: next.map((r) => [...r]),
        updated: [],
        phase: "init",
        description: "Initial distance matrix — only direct edges are known. INF means no direct connection.",
    });

    for (let k = 0; k < N; k++) {
        for (let i = 0; i < N; i++) {
            for (let j = 0; j < N; j++) {
                if (i === j) continue;
                const through = dist[i][k] + dist[k][j];
                const updated = [];
                if (through < dist[i][j]) {
                    dist[i][j] = through;
                    next[i][j] = next[i][k];
                    updated.push([i, j]);
                }
                steps.push({
                    k, i, j,
                    dist: cloneMatrix(dist),
                    next: next.map((r) => [...r]),
                    updated,
                    phase: updated.length > 0 ? "improved" : "check",
                    description: updated.length > 0
                        ? `Intermediate ${NODE_LABELS[k]}: dist[${NODE_LABELS[i]}][${NODE_LABELS[j]}] improved from ${dist[i][j] + (INITIAL_GRAPH[i][j] < INF ? INITIAL_GRAPH[i][j] - through : 0)} → ${through} via ${NODE_LABELS[k]}`
                        : `Intermediate ${NODE_LABELS[k]}: dist[${NODE_LABELS[i]}][${NODE_LABELS[j]}] — no improvement (current ${dist[i][j] === INF ? "∞" : dist[i][j]} ≤ ${dist[i][k] === INF || dist[k][j] === INF ? "∞" : through} via ${NODE_LABELS[k]})`,
                });
            }
        }
        steps.push({
            k, i: -1, j: -1,
            dist: cloneMatrix(dist),
            next: next.map((r) => [...r]),
            updated: [],
            phase: "round_done",
            description: `✓ Round k=${NODE_LABELS[k]} complete — all paths through ${NODE_LABELS[k]} as intermediate have been considered.`,
        });
    }

    steps.push({
        k: N, i: -1, j: -1,
        dist: cloneMatrix(dist),
        next: next.map((r) => [...r]),
        updated: [],
        phase: "done",
        description: "✓ Floyd-Warshall complete! dist[i][j] now holds the shortest path between every pair of nodes.",
    });

    return steps;
}

const ALL_STEPS = computeAllSteps();

function getPath(next, src, dst) {
    if (next[src][dst] === null) return [];
    const path = [src];
    let cur = src;
    let safety = 0;
    while (cur !== dst && safety < 20) {
        cur = next[cur][dst];
        if (cur === null) return [];
        path.push(cur);
        safety++;
    }
    return path;
}

function FloydVisualizer() {
    const [stepIdx, setStepIdx] = useState(0);
    const [running, setRunning] = useState(false);
    const [pathSrc, setPathSrc] = useState(0);
    const [pathDst, setPathDst] = useState(3);
    const stopRef = useRef(false);

    const step = ALL_STEPS[stepIdx];

    const delay = (ms) => new Promise((r) => setTimeout(r, ms));

    const runAuto = async () => {
        stopRef.current = false;
        setRunning(true);
        setStepIdx(0);
        for (let i = 0; i < ALL_STEPS.length; i++) {
            if (stopRef.current) break;
            setStepIdx(i);
            await delay(i % N === 0 ? 700 : 420);
        }
        setRunning(false);
    };

    const reset = () => {
        stopRef.current = true;
        setStepIdx(0);
        setRunning(false);
    };

    const stepForward = () => {
        if (stepIdx < ALL_STEPS.length - 1) setStepIdx((s) => s + 1);
    };

    const stepBack = () => {
        if (stepIdx > 0) setStepIdx((s) => s - 1);
    };

    const cellStyle = (i, j) => {
        if (i === j) return "bg-slate-900 text-slate-600";
        const isUpdated = step.updated?.some(([ui, uj]) => ui === i && uj === j);
        const isCurrentI = step.i === i && step.j === j;
        const isKRow = step.k === i || step.k === j;
        if (isUpdated) return "bg-purple-500/30 border-purple-400 text-purple-300 font-bold scale-105";
        if (isCurrentI) return "bg-yellow-500/20 border-yellow-400 text-yellow-300 font-bold";
        if (step.k >= 0 && isKRow) return "bg-cyan-500/10 border-cyan-700 text-cyan-300";
        return "bg-slate-800 text-slate-300";
    };

    const path = getPath(step.next, pathSrc, pathDst);
    const pathDist = step.dist[pathSrc][pathDst];

    // Graph SVG node positions
    const NODE_POS = [
        { x: 200, y: 60  },  // A
        { x: 360, y: 60  },  // B
        { x: 360, y: 200 },  // C
        { x: 200, y: 200 },  // D
    ];

    const EDGES_VIS = [
        { from: 0, to: 1, w: 3   },
        { from: 0, to: 3, w: 7   },
        { from: 1, to: 0, w: 8   },
        { from: 1, to: 2, w: 2   },
        { from: 2, to: 0, w: 5   },
        { from: 2, to: 3, w: 1   },
        { from: 3, to: 0, w: 2   },
    ];

    const isPathEdge = (from, to) => {
        for (let i = 0; i < path.length - 1; i++)
            if (path[i] === from && path[i + 1] === to) return true;
        return false;
    };

    return (
        <Card>
            <CardTitle>Floyd-Warshall — Live Visualizer</CardTitle>

            <div className="grid grid-cols-2 min-[480px]:flex min-[480px]:flex-wrap gap-2 md:gap-3 mb-4 md:mb-5 items-center">
                <button onClick={runAuto} disabled={running}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2 md:px-4 py-1.5 rounded-lg md:rounded-xl font-bold text-[9px] md:text-sm transition-all">
                    {running ? "Running..." : "▶ Auto Run"}
                </button>
                <button onClick={stepBack} disabled={running || stepIdx === 0}
                    className="bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white px-2 md:px-4 py-1.5 rounded-lg md:rounded-xl font-bold text-[9px] md:text-sm transition-all">
                    ← Back
                </button>
                <button onClick={stepForward} disabled={running || stepIdx === ALL_STEPS.length - 1}
                    className="bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white px-2 md:px-4 py-1.5 rounded-lg md:rounded-xl font-bold text-[9px] md:text-sm transition-all">
                    Step →
                </button>
                <button onClick={reset}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-2 md:px-4 py-1.5 rounded-lg md:rounded-xl font-bold text-[9px] md:text-sm transition-all">
                    Reset
                </button>
                <span className="text-slate-500 text-xs font-mono ml-2">
                    Step {stepIdx + 1} / {ALL_STEPS.length}
                    {step.k >= 0 && step.k < N && ` | Intermediate k = ${NODE_LABELS[step.k]}`}
                </span>
            </div>

            {/* Legend */}
            <div className="flex gap-4 mb-5 flex-wrap text-xs text-slate-400">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-500/20 border border-yellow-400 inline-block" />Checking (i,j)</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-purple-500/30 border border-purple-400 inline-block" />Updated (improved!)</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-cyan-500/10 border border-cyan-700 inline-block" />Row/Col of current k</span>
            </div>

            <div className="flex flex-col lg:flex-row gap-3 md:gap-6 mb-5 min-w-0">
                {/* Graph SVG */}
                <div className="flex-1 min-w-0">
                    <p className="text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wide">Graph</p>
                    <div className="bg-slate-950 rounded-2xl p-2">
                        <svg viewBox="0 0 560 270" className="w-full h-auto">
                            {/* Curved directed edges */}
                            {EDGES_VIS.map(({ from, to, w }, idx) => {
                                const fx = NODE_POS[from].x;
                                const fy = NODE_POS[from].y;
                                const tx = NODE_POS[to].x;
                                const ty = NODE_POS[to].y;
                                const mx = (fx + tx) / 2;
                                const my = (fy + ty) / 2;
                                const dx = tx - fx;
                                const dy = ty - fy;
                                const len = Math.sqrt(dx * dx + dy * dy) || 1;
                                const curve = 28;
                                const cx = mx - (dy / len) * curve;
                                const cy = my + (dx / len) * curve;
                                const highlighted = isPathEdge(from, to);
                                const color = highlighted ? "#06b6d4" : "#475569";
                                const wid = highlighted ? 3 : 1.5;

                                // arrowhead angle at end of curve
                                const ex = tx - (dx / len) * 28;
                                const ey = ty - (dy / len) * 28;
                                const angle = Math.atan2(ty - cy, tx - cx) * 180 / Math.PI;

                                const lx = (mx + cx) / 2 + 10;
                                const ly = (my + cy) / 2 - 6;

                                return (
                                    <g key={idx}>
                                        <path
                                            d={`M ${fx} ${fy} Q ${cx} ${cy} ${tx} ${ty}`}
                                            fill="none" stroke={color} strokeWidth={wid}
                                            markerEnd={`url(#arrow-${highlighted ? "hi" : "lo"})`}
                                        />
                                        <rect x={lx - 10} y={ly - 9} width={20} height={16} rx="3" fill="#0f172a" />
                                        <text x={lx} y={ly + 3} textAnchor="middle" fontSize="11"
                                            fill={highlighted ? "#06b6d4" : "#64748b"} fontFamily="monospace" fontWeight="bold">{w}</text>
                                    </g>
                                );
                            })}

                            <defs>
                                <marker id="arrow-lo" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                                    <path d="M0,0 L6,3 L0,6 Z" fill="#475569" />
                                </marker>
                                <marker id="arrow-hi" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                                    <path d="M0,0 L6,3 L0,6 Z" fill="#06b6d4" />
                                </marker>
                            </defs>

                            {/* Nodes */}
                            {NODE_POS.map(({ x, y }, i) => {
                                const isPath = path.includes(i);
                                const isK = step.k === i;
                                return (
                                    <g key={i}>
                                        <circle cx={x} cy={y} r="26"
                                            fill={isK ? "rgba(6,182,212,0.15)" : isPath && step.phase === "done" ? "rgba(34,197,94,0.15)" : "#1e293b"}
                                            stroke={isK ? "#06b6d4" : isPath ? "#22c55e" : "#475569"} strokeWidth="3" />
                                        <text x={x} y={y + 6} textAnchor="middle" fontSize="18" fontWeight="bold"
                                            fill={isK ? "#06b6d4" : isPath ? "#86efac" : "#94a3b8"} fontFamily="monospace">
                                            {NODE_LABELS[i]}
                                        </text>
                                    </g>
                                );
                            })}
                        </svg>
                    </div>
                </div>

                {/* Distance Matrix */}
                <div className="flex-1 min-w-0">
                    <p className="text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wide">Distance Matrix dist[i][j]</p>
                    <div className="bg-slate-950 rounded-xl sm:rounded-2xl p-1.5 sm:p-4 min-w-0">
                        <table className="text-[8px] min-[380px]:text-[9px] md:text-xs lg:text-sm font-mono w-full table-fixed">
                            <thead>
                                <tr>
                                    <th className="text-slate-600 pb-1 sm:pb-2">i\j</th>
                                    {NODE_LABELS.map((l) => (
                                        <th key={l} className={`pb-1 sm:pb-2 text-center ${step.k >= 0 && NODE_LABELS[step.k] === l ? "text-cyan-400" : "text-slate-500"}`}>{l}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {step.dist.map((row, i) => (
                                    <tr key={i}>
                                        <td className={`text-center font-bold pr-2 ${step.k >= 0 && step.k === i ? "text-cyan-400" : "text-slate-500"}`}>
                                            {NODE_LABELS[i]}
                                        </td>
                                        {row.map((val, j) => (
                                            <td key={j} className="px-0.5 sm:px-1 py-0.5 sm:py-1">
                                                <div className={`w-full h-7 md:h-10 flex items-center justify-center rounded sm:rounded-lg border transition-all duration-200 text-[8px] md:text-sm ${cellStyle(i, j)}`}>
                                                    {i === j ? "0" : val >= INF ? "∞" : val}
                                                </div>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Step description */}
            <div className={`border rounded-xl p-4 mb-4 text-sm font-medium transition-all ${
                step.phase === "improved" ? "bg-purple-500/10 border-purple-500 text-purple-300" :
                step.phase === "done"     ? "bg-green-500/10 border-green-500 text-green-300" :
                step.phase === "round_done" ? "bg-cyan-500/10 border-cyan-500 text-cyan-300" :
                "bg-slate-800 border-slate-700 text-slate-300"}`}>
                {step.description}
            </div>

            {/* Path Finder */}
            <div className="bg-slate-950 border border-slate-700 rounded-xl p-5">
                <p className="text-cyan-400 font-bold text-sm mb-3">🔍 Shortest Path Finder</p>
                <div className="flex flex-wrap gap-3 items-center mb-3">
                    <div className="flex items-center gap-2">
                        <label className="text-slate-400 text-xs">FROM:</label>
                        <select value={pathSrc} onChange={(e) => setPathSrc(Number(e.target.value))}
                            className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-cyan-300 text-sm font-mono">
                            {NODE_LABELS.map((l, i) => <option key={i} value={i}>{l}</option>)}
                        </select>
                    </div>
                    <div className="flex items-center gap-2">
                        <label className="text-slate-400 text-xs">TO:</label>
                        <select value={pathDst} onChange={(e) => setPathDst(Number(e.target.value))}
                            className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-cyan-300 text-sm font-mono">
                            {NODE_LABELS.map((l, i) => <option key={i} value={i}>{l}</option>)}
                        </select>
                    </div>
                </div>
                {pathSrc === pathDst ? (
                    <p className="text-slate-500 text-sm">Source and destination are the same — distance is 0.</p>
                ) : pathDist >= INF ? (
                    <p className="text-red-400 text-sm">No path exists from {NODE_LABELS[pathSrc]} to {NODE_LABELS[pathDst]}.</p>
                ) : (
                    <div>
                        <p className="text-white text-sm mb-2">
                            Shortest path: <span className="text-cyan-400 font-bold font-mono">{path.map((n) => NODE_LABELS[n]).join(" → ")}</span>
                            <span className="text-slate-400 ml-3">Cost: <span className="text-green-400 font-bold">{pathDist}</span></span>
                        </p>
                        <div className="flex gap-2 flex-wrap">
                            {path.map((n, i) => (
                                <span key={i} className="flex items-center gap-1">
                                    <span className="bg-cyan-500/20 border border-cyan-500 text-cyan-300 font-mono font-bold px-3 py-1 rounded-lg text-sm">{NODE_LABELS[n]}</span>
                                    {i < path.length - 1 && <span className="text-slate-500">→</span>}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */

const questions = [
    {
        question: "What type of problem does Floyd-Warshall solve?",
        options: ["Single-source shortest path", "All-pairs shortest path", "Minimum Spanning Tree", "Topological Sort"],
        answer: "All-pairs shortest path",
        explanation: "Floyd-Warshall computes the shortest paths between EVERY pair of vertices (i, j) in the graph — not just from a single source like Dijkstra.",
    },
    {
        question: "What is the time complexity of Floyd-Warshall?",
        options: ["O(V + E)", "O(V log V)", "O(V³)", "O(V² log V)"],
        answer: "O(V³)",
        explanation: "Floyd-Warshall uses three nested loops each running V times — one for the intermediate node k, one for the source i, and one for the destination j — giving exactly O(V³).",
    },
    {
        question: "What is the space complexity of Floyd-Warshall?",
        options: ["O(V)", "O(E)", "O(V²)", "O(V³)"],
        answer: "O(V²)",
        explanation: "The algorithm maintains a V×V distance matrix (and optionally a V×V next-hop matrix for path reconstruction) — O(V²) space total.",
    },
    {
        question: "What is the core recurrence relation of Floyd-Warshall?",
        options: [
            "dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])",
            "dist[i][j] = dist[i][k] * dist[k][j]",
            "dist[i][j] = max(dist[i][j], dist[i][k] + dist[k][j])",
            "dist[i][j] = dist[i][k] - dist[k][j]",
        ],
        answer: "dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])",
        explanation: "For each intermediate node k, we check if going i→k→j is shorter than the best known path i→j. If yes, update dist[i][j]. This is the heart of Floyd-Warshall.",
    },
    {
        question: "What initial values does Floyd-Warshall assign to the distance matrix?",
        options: [
            "All values set to 0",
            "Direct edge weights where edges exist, ∞ where no direct edge, 0 on the diagonal",
            "All values set to ∞",
            "Random values then sorted",
        ],
        answer: "Direct edge weights where edges exist, ∞ where no direct edge, 0 on the diagonal",
        explanation: "dist[i][i] = 0 (cost to stay), dist[i][j] = edge weight if edge exists, dist[i][j] = ∞ if no direct edge. The algorithm then improves these using intermediate nodes.",
    },
    {
        question: "Can Floyd-Warshall handle negative edge weights?",
        options: [
            "No — like Dijkstra, it requires non-negative weights",
            "Yes — it works correctly with negative edge weights, as long as there are no negative-weight cycles",
            "Yes — it works even with negative-weight cycles",
            "Only if all weights are integers",
        ],
        answer: "Yes — it works correctly with negative edge weights, as long as there are no negative-weight cycles",
        explanation: "Unlike Dijkstra, Floyd-Warshall handles negative edge weights correctly. However, negative-weight cycles make shortest paths undefined (you can loop infinitely to decrease cost).",
    },
    {
        question: "How can you detect a negative-weight cycle using Floyd-Warshall?",
        options: [
            "Check if any dist[i][j] is greater than INF after the algorithm",
            "Check if any diagonal value dist[i][i] becomes negative after the algorithm",
            "Count the number of updates made",
            "Check if any dist[i][j] equals 0",
        ],
        answer: "Check if any diagonal value dist[i][i] becomes negative after the algorithm",
        explanation: "If dist[i][i] < 0 for any node i after Floyd-Warshall completes, it means there's a negative-weight cycle reachable from i (and back) — the path i→...→i has negative total cost.",
    },
    {
        question: "What does the variable 'k' represent in Floyd-Warshall's triple loop?",
        options: [
            "The number of edges considered",
            "The current intermediate node — paths are updated to consider going through node k",
            "The shortest distance found so far",
            "The index of the destination node",
        ],
        answer: "The current intermediate node — paths are updated to consider going through node k",
        explanation: "The outermost loop iterates over each possible intermediate node k. After the k-th iteration, dist[i][j] holds the shortest path using only nodes 0..k as intermediates.",
    },
    {
        question: "Why must the 'k' loop be the outermost in Floyd-Warshall?",
        options: [
            "It doesn't matter — all three loops can be in any order",
            "So that when considering intermediate node k, all shorter paths through 0..k-1 are already computed",
            "To reduce the time complexity",
            "Because i and j depend on k's value directly",
        ],
        answer: "So that when considering intermediate node k, all shorter paths through 0..k-1 are already computed",
        explanation: "The dynamic programming subproblem requires that when we try node k as an intermediate, dist[i][k] and dist[k][j] already reflect the best paths using only 0..k-1 as intermediates — this is only guaranteed if k is the outermost loop.",
    },
    {
        question: "How does Floyd-Warshall compare to running Dijkstra from every vertex?",
        options: [
            "Floyd-Warshall is always faster",
            "Running Dijkstra V times is O(V(V+E)logV) — better for sparse graphs; Floyd-Warshall O(V³) is simpler and better for dense graphs",
            "They produce different results for the same inputs",
            "Floyd-Warshall cannot handle directed graphs",
        ],
        answer: "Running Dijkstra V times is O(V(V+E)logV) — better for sparse graphs; Floyd-Warshall O(V³) is simpler and better for dense graphs",
        explanation: "For sparse graphs (small E), Dijkstra × V is faster. For dense graphs (E ≈ V²), Floyd-Warshall's simplicity and O(V³) overhead becomes competitive, and it supports negative weights too.",
    },
    {
        question: "Floyd-Warshall is primarily based on which algorithmic paradigm?",
        options: ["Greedy Algorithm", "Divide and Conquer", "Dynamic Programming", "Backtracking"],
        answer: "Dynamic Programming",
        explanation: "Floyd-Warshall builds up solutions bottom-up: after considering k as intermediate, dist[i][j] gives the optimal path using only {0,...,k} as intermediates — classic DP subproblem structure.",
    },
    {
        question: "What is stored in a 'next[][]' matrix alongside the distance matrix in Floyd-Warshall?",
        options: [
            "The total number of edges in the shortest path",
            "The next node to visit on the shortest path from i to j, enabling path reconstruction",
            "The weight of each edge in the shortest path",
            "The number of intermediate nodes used",
        ],
        answer: "The next node to visit on the shortest path from i to j, enabling path reconstruction",
        explanation: "next[i][j] = the first step to take from i toward j on the shortest path. By following next[i][j] → next[next[i][j]][j] → ... you reconstruct the full shortest path.",
    },
    {
        question: "Which of the following is NOT a valid application of Floyd-Warshall?",
        options: [
            "Finding shortest paths in a road network with negative tolls (credits)",
            "Finding the transitive closure of a directed graph",
            "Detecting negative-weight cycles",
            "Finding the minimum spanning tree of a graph",
        ],
        answer: "Finding the minimum spanning tree of a graph",
        explanation: "MST algorithms (Prim's, Kruskal's) are unrelated to shortest paths — they minimize the total edge weight of a spanning tree, not the path between pairs of nodes. Floyd-Warshall is not used for MST.",
    },
    {
        question: "How can Floyd-Warshall be modified to compute the transitive closure of a graph?",
        options: [
            "Replace the min() operation with max()",
            "Replace dist updates with boolean OR: reach[i][j] = reach[i][j] OR (reach[i][k] AND reach[k][j])",
            "Run the algorithm backwards",
            "Transitive closure cannot be computed with Floyd-Warshall",
        ],
        answer: "Replace dist updates with boolean OR: reach[i][j] = reach[i][j] OR (reach[i][k] AND reach[k][j])",
        explanation: "Using a boolean reachability matrix and OR/AND instead of min/add, Floyd-Warshall's structure computes whether any path (not necessarily shortest) exists between every pair — this is the transitive closure.",
    },
    {
        question: "For a graph with 5 vertices, Floyd-Warshall performs exactly how many iterations of its core update step?",
        options: ["5", "25", "125", "15"],
        answer: "125",
        explanation: "The triple loop runs k × i × j = 5 × 5 × 5 = 125 iterations total. Many are skipped (i == j), but the raw loop count is V³ = 5³ = 125.",
    },
    {
        question: "What does it mean if dist[i][j] remains ∞ (infinity) after Floyd-Warshall completes?",
        options: [
            "Nodes i and j are the same node",
            "There is no path from node i to node j in the graph",
            "The algorithm has a bug",
            "The edge weight is very large",
        ],
        answer: "There is no path from node i to node j in the graph",
        explanation: "If no sequence of edges connects i to j (directly or indirectly), no relaxation can ever improve the path from its initial ∞ value — the nodes are in disconnected components.",
    },
    {
        question: "Which algorithm is Floyd-Warshall most similar to in terms of structure?",
        options: ["Kruskal's Algorithm", "Dijkstra's Algorithm", "Bellman-Ford Algorithm", "BFS"],
        answer: "Bellman-Ford Algorithm",
        explanation: "Both Floyd-Warshall and Bellman-Ford use iterative edge relaxation and can handle negative weights; both are based on dynamic programming. Floyd-Warshall generalizes to all pairs; Bellman-Ford is single-source.",
    },
    {
        question: "In Floyd-Warshall, is it safe to update dist[][] in-place (i.e. without copying it each iteration of k)?",
        options: [
            "No — you must create a new matrix for each k to avoid using updated values",
            "Yes — the algorithm is correct even when updating in-place, because the dp structure ensures consistency",
            "Only if the graph is undirected",
            "Only for the first iteration of k",
        ],
        answer: "Yes — the algorithm is correct even when updating in-place, because the dp structure ensures consistency",
        explanation: "A subtle but important property: in-place updates are safe because even if dist[i][k] or dist[k][j] was updated in the current k-iteration, the update to dist[i][k] only happens when k=i (which is 0, a no-op since dist[i][i]=0), so no inconsistency arises.",
    },
    {
        question: "If a graph has V=100 vertices, Floyd-Warshall requires approximately how many operations?",
        options: ["100", "10,000", "1,000,000", "100,000,000"],
        answer: "1,000,000",
        explanation: "V³ = 100³ = 1,000,000 iterations. For large graphs this becomes impractical — Floyd-Warshall is best suited for V ≤ a few hundred nodes.",
    },
    {
        question: "Which combination of shortest-path algorithm and problem type is CORRECT?",
        options: [
            "Dijkstra → All-Pairs Shortest Path",
            "Floyd-Warshall → Single-Source Shortest Path",
            "Floyd-Warshall → All-Pairs Shortest Path",
            "Bellman-Ford → All-Pairs Shortest Path only",
        ],
        answer: "Floyd-Warshall → All-Pairs Shortest Path",
        explanation: "Floyd-Warshall = All-Pairs. Dijkstra = Single-Source (non-negative weights). Bellman-Ford = Single-Source (handles negative weights). These are distinct algorithms for distinct problem types.",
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
    const restart = () => { setCurrent(0); setScore(0); setSelected(null); setDone(false); };

    if (done) {
        const pct = Math.round((score / questions.length) * 100);
        const color = pct >= 80 ? "text-green-400" : pct >= 50 ? "text-yellow-400" : "text-red-400";
        return (
            <div className="text-center py-6">
                <div className="text-6xl mb-4">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
                <h3 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h3>
                <p className={`text-5xl font-bold mb-2 ${color}`}>{pct}%</p>
                <p className="text-slate-400 mb-8 text-lg">{score} / {questions.length} correct</p>
                {pct < 80 && <p className="text-slate-300 mb-6 text-sm max-w-md mx-auto">Review the sections above and try again — aim for 80%+!</p>}
                <button onClick={restart} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-8 py-3 rounded-xl font-bold text-lg transition-all">Restart Quiz</button>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 bg-slate-800 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(current / questions.length) * 100}%` }} />
                </div>
                <span className="text-slate-400 text-sm whitespace-nowrap">{current + 1} / {questions.length}</span>
            </div>
            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">Question {current + 1}</p>
            <h3 className="text-xl text-white mb-6 leading-8">{q.question}</h3>
            <div className="grid grid-cols-2 gap-1.5 md:gap-3">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-2 sm:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[8px] min-[380px]:text-[9px] md:text-sm font-medium ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
                            <span className="text-slate-500 mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>{opt}
                        </button>
                    );
                })}
            </div>
            {selected && (
                <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-5">
                    <p className="text-sm text-slate-400 leading-6">
                        <span className={`font-bold mr-2 ${selected === q.answer ? "text-green-400" : "text-red-400"}`}>
                            {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
                        </span>
                        {q.explanation}
                    </p>
                </div>
            )}
            {selected && (
                <button onClick={next} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-6 py-2.5 rounded-xl font-bold transition-all">
                    {current + 1 < questions.length ? "Next Question →" : "See Results"}
                </button>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Main Page
───────────────────────────────────────── */

function FloydWarshall() {
    return (
        <div className="bg-slate-950 min-h-screen text-white min-w-0">
            <Navbar />
            <div className="w-full max-w-none min-w-0 overflow-x-hidden px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">
                {/* HERO */}
                <div className="mb-7 sm:mb-10 lg:mb-14">
                    <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">Graph Algorithms</p>
                    <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-6 leading-tight">Floyd-Warshall Algorithm</h1>
                    <p className="text-sm md:text-base lg:text-xl text-slate-300 leading-6 sm:leading-7 lg:leading-9 max-w-4xl">
                        Floyd-Warshall finds the <span className="text-cyan-400 font-semibold">shortest paths between
                        every pair of vertices</span> in a weighted directed graph — the
                        <span className="text-cyan-400 font-semibold"> All-Pairs Shortest Path (APSP)</span> problem.
                        Unlike Dijkstra (single-source only), Floyd-Warshall gives you every dist[i][j] in one run,
                        handles <span className="text-cyan-400 font-semibold">negative edge weights</span>, and
                        can even detect <span className="text-cyan-400 font-semibold">negative-weight cycles</span>.
                    </p>
                </div>

                {/* AT A GLANCE */}
                <Section id="overview">
                    <SectionTitle>At a Glance</SectionTitle>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                        {[
                            { label: "Time",              val: "O(V³)",           color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                            { label: "Space",             val: "O(V²)",           color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-600" },
                            { label: "Negative Weights",  val: "✅ Supported",    color: "text-green-400",  bg: "bg-green-500/10 border-green-600" },
                            { label: "Negative Cycles",   val: "✅ Detects",      color: "text-purple-300", bg: "bg-purple-500/10 border-purple-600" },
                        ].map(({ label, val, color, bg }) => (
                            <div key={label} className={`border rounded-xl p-3 text-center ${bg}`}>
                                <p className="text-slate-400 text-xs mb-1">{label}</p>
                                <p className={`font-bold font-mono text-sm ${color}`}>{val}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">🔑 Core Idea</h3>
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5">
                                <li>Initialize dist[i][j] with direct edge weights (∞ if no edge, 0 if i=j)</li>
                                <li>For each possible <span className="text-cyan-400 font-semibold">intermediate node k</span>:</li>
                                <li className="ml-4">For every pair (i, j) — check if going i→k→j is shorter than the best known i→j path</li>
                                <li>If dist[i][k] + dist[k][j] &lt; dist[i][j] → update dist[i][j]</li>
                                <li>After all k iterations, dist[i][j] holds the <span className="text-cyan-400 font-semibold">shortest path</span> between every pair</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">📊 Properties</h3>
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5">
                                <li><span className="text-cyan-400 font-semibold">Type:</span> Dynamic Programming</li>
                                <li><span className="text-cyan-400 font-semibold">Problem:</span> All-Pairs Shortest Path (APSP)</li>
                                <li><span className="text-cyan-400 font-semibold">Graph:</span> Weighted, directed or undirected</li>
                                <li><span className="text-cyan-400 font-semibold">Negative weights:</span> ✅ Supported</li>
                                <li><span className="text-cyan-400 font-semibold">Negative cycles:</span> Detects (dist[i][i] &lt; 0)</li>
                                <li><span className="text-cyan-400 font-semibold">Proposed by:</span> Robert Floyd &amp; Stephen Warshall, 1962</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                {/* LIVE VISUALIZER */}
                <Section id="visualizer">
                    <SectionTitle>Live Visualizer</SectionTitle>
                    <p className="text-slate-300 text-lg mb-6 leading-8">
                        Watch the <span className="text-cyan-400 font-semibold">distance matrix update in real time</span> as
                        each intermediate node k is considered. Purple cells are distances that just improved.
                        Use the <span className="text-cyan-400 font-semibold">Path Finder</span> at the bottom to
                        query any shortest path after the algorithm completes.
                    </p>
                    <FloydVisualizer />
                </Section>

                {/* DP EXPLANATION */}
                <Section id="dp">
                    <SectionTitle>Dynamic Programming Formulation</SectionTitle>
                    <Card>
                        <CardTitle>The Subproblem</CardTitle>
                        <div className="bg-slate-950 p-3 sm:p-5 rounded-xl text-[8px] min-[380px]:text-[9px] md:text-xs lg:text-sm leading-4 sm:leading-6 lg:leading-8 text-slate-300 font-mono mb-4 whitespace-pre-wrap break-words">
                            <p className="text-cyan-400">Let dist[k][i][j] = shortest path from i to j using only</p>
                            <p className="text-cyan-400">               nodes {"{0, 1, ..., k}"} as intermediates</p>
                            <br />
                            <p className="text-yellow-300">Base case (k = -1, no intermediates):</p>
                            <p>  dist[-1][i][j] = weight(i, j)  if direct edge exists</p>
                            <p>  dist[-1][i][j] = ∞             otherwise</p>
                            <p>  dist[-1][i][i] = 0</p>
                            <br />
                            <p className="text-yellow-300">Recurrence:</p>
                            <p>  dist[k][i][j] = min(</p>
                            <p>      dist[k-1][i][j],           // don't use k as intermediate</p>
                            <p>      dist[k-1][i][k] + dist[k-1][k][j]   // use k as intermediate</p>
                            <p>  )</p>
                            <br />
                            <p className="text-green-400">In-place optimization:</p>
                            <p>  Since dist[k][i][k] = dist[k-1][i][k]</p>
                            <p>  and dist[k][k][j] = dist[k-1][k][j]</p>
                            <p>  we can safely update dist[][] in-place with just one 2D matrix!</p>
                        </div>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why is in-place update safe?</h3>
                        <p className="text-slate-300 leading-7">
                            When we process intermediate node k, row k and column k of the matrix don't change —
                            because dist[k][k] = 0 (self-loop), so dist[i][k] + dist[k][k] = dist[i][k] (no improvement),
                            and similarly dist[k][k] + dist[k][j] = dist[k][j]. This means updating dist[i][j] in-place
                            never corrupts the values needed to compute other updates in the same k-iteration.
                        </p>
                    </NoteBox>
                </Section>

                {/* PSEUDOCODE */}
                <Section id="pseudocode">
                    <SectionTitle>Pseudocode</SectionTitle>
                    <Card>
                        <pre className="bg-slate-950 p-3 sm:p-5 rounded-xl overflow-x-hidden whitespace-pre-wrap break-words text-green-400 text-[8px] min-[380px]:text-[9px] md:text-xs lg:text-sm leading-4 md:leading-6 lg:leading-7">
{`FloydWarshall(graph, V):

    // Step 1: Initialize distance matrix
    dist[V][V] = graph adjacency matrix
    // (direct weights, ∞ for missing edges, 0 on diagonal)

    // Step 2: Triple nested loop
    for k = 0 to V-1:                      // each intermediate node
        for i = 0 to V-1:                  // source
            for j = 0 to V-1:              // destination
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
                    next[i][j] = next[i][k]  // for path reconstruction

    // Step 3: Detect negative-weight cycles
    for i = 0 to V-1:
        if dist[i][i] < 0:
            report "Negative cycle detected!"

    return dist[][], next[][]`}
                        </pre>
                    </Card>
                </Section>

                {/* STEP-BY-STEP WALKTHROUGH */}
                <Section id="walkthrough">
                    <SectionTitle>Step-by-Step Walkthrough</SectionTitle>
                    <Card>
                        <CardTitle>Example Graph (same as the visualizer above)</CardTitle>
                        <div className="bg-slate-950 p-5 rounded-xl text-sm font-mono text-slate-300 overflow-x-hidden mb-4">
                            <p className="text-cyan-400 mb-2">Edges (directed): A→B(3), A→D(7), B→A(8), B→C(2), C→A(5), C→D(1), D→A(2)</p>
                            <p className="text-yellow-300">Initial dist[][]:</p>
                            <p>     A    B    C    D</p>
                            <p>A  [ 0,   3,   ∞,   7 ]</p>
                            <p>B  [ 8,   0,   2,   ∞ ]</p>
                            <p>C  [ 5,   ∞,   0,   1 ]</p>
                            <p>D  [ 2,   ∞,   ∞,   0 ]</p>
                        </div>
                        <div className="space-y-3 text-sm">
                            {[
                                { k: "k=A", desc: "Consider A as intermediate. Best improvement: D→B via D→A→B = 2+3=5. Also D→C via D→A→? — check all pairs.", color: "text-cyan-400" },
                                { k: "k=B", desc: "Consider B as intermediate. A→C via A→B→C = 3+2=5 (was ∞). A→? improvements, C→A via C→B? = ∞+8 no good.", color: "text-cyan-400" },
                                { k: "k=C", desc: "Consider C as intermediate. A→D via A→C→D = 5+1=6 (was 7, improved!). B→D via B→C→D = 2+1=3.", color: "text-purple-400" },
                                { k: "k=D", desc: "Consider D as intermediate. Multiple updates: A→A via cycles, B→A via B→D→A = 3+2=5 (was 8!).", color: "text-purple-400" },
                                { k: "Done", desc: "Final dist[][]:\nA→A=0, A→B=3, A→C=5, A→D=6 ✓\nB→A=5, B→B=0, B→C=2, B→D=3 ✓\nC→A=3, C→B=6, C→C=0, C→D=1 ✓\nD→A=2, D→B=5, D→C=7, D→D=0 ✓", color: "text-green-400" },
                            ].map(({ k, desc, color }, i) => (
                                <div key={i} className="flex gap-3 bg-slate-950 p-3 rounded-xl">
                                    <span className={`font-bold font-mono text-xs w-14 shrink-0 ${color}`}>{k}</span>
                                    <span className="text-slate-300 text-xs font-mono whitespace-pre-line">{desc}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </Section>

                {/* C CODE */}
                <Section id="c-code">
                    <SectionTitle>C Code — Floyd-Warshall</SectionTitle>
                    <Card>
                        <pre className="bg-slate-950 p-3 sm:p-5 rounded-xl overflow-x-hidden whitespace-pre-wrap break-words text-green-400 text-[8px] min-[380px]:text-[9px] md:text-xs lg:text-sm leading-4 md:leading-6 lg:leading-7">
{`#include <stdio.h>
#define V    4
#define INF  99999

void printPath(int next[][V], int i, int j, char* nodes) {
    if (next[i][j] == -1) { printf("No path"); return; }
    printf("%c", nodes[i]);
    while (i != j) {
        i = next[i][j];
        printf(" -> %c", nodes[i]);
    }
}

void floydWarshall(int graph[][V]) {
    int dist[V][V];
    int next[V][V];

    // Step 1: Initialize
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            dist[i][j] = graph[i][j];
            if (graph[i][j] < INF && i != j) next[i][j] = j;
            else                              next[i][j] = -1;
        }
    }

    // Step 2: Triple loop — k is the intermediate node
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] != INF && dist[k][j] != INF &&
                    dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                    next[i][j] = next[i][k];   // record path
                }
            }
        }
    }

    // Step 3: Check for negative cycles
    for (int i = 0; i < V; i++) {
        if (dist[i][i] < 0) {
            printf("Negative weight cycle detected!\\n");
            return;
        }
    }

    // Step 4: Print result
    char nodes[] = "ABCD";
    printf("All-Pairs Shortest Path Matrix:\\n");
    printf("     A     B     C     D\\n");
    for (int i = 0; i < V; i++) {
        printf("%c  ", nodes[i]);
        for (int j = 0; j < V; j++) {
            if (dist[i][j] == INF) printf("  INF ");
            else                   printf("  %3d ", dist[i][j]);
        }
        printf("\\n");
    }

    printf("\\nSample paths:\\n");
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (i != j) {
                printf("%c -> %c: ", nodes[i], nodes[j]);
                printPath(next, i, j, nodes);
                printf(" (cost: %d)\\n", dist[i][j]);
            }
        }
    }
}

int main() {
    int graph[V][V] = {
        //A    B    C    D
        { 0,   3, INF,   7 },   // A
        { 8,   0,   2, INF },   // B
        { 5, INF,   0,   1 },   // C
        { 2, INF, INF,   0 },   // D
    };
    floydWarshall(graph);
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* C++ CODE */}
                <Section id="cpp-code">
                    <SectionTitle>C++ Code — Floyd-Warshall (Class-Based)</SectionTitle>
                    <Card>
                        <pre className="bg-slate-950 p-3 sm:p-5 rounded-xl overflow-x-hidden whitespace-pre-wrap break-words text-green-400 text-[8px] min-[380px]:text-[9px] md:text-xs lg:text-sm leading-4 md:leading-6 lg:leading-7">
{`#include <iostream>
#include <vector>
#include <string>
#include <limits>
using namespace std;

const int INF = 1e9;

class FloydWarshall {
    int V;
    vector<vector<int>> dist;
    vector<vector<int>> nxt;   // path reconstruction
    vector<char> nodes;

public:
    FloydWarshall(int v, vector<vector<int>>& graph, vector<char> nodeNames)
        : V(v), dist(graph), nxt(v, vector<int>(v, -1)), nodes(nodeNames) {

        // Initialize nxt matrix
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (i != j && graph[i][j] < INF)
                    nxt[i][j] = j;
    }

    void solve() {
        for (int k = 0; k < V; k++) {
            for (int i = 0; i < V; i++) {
                for (int j = 0; j < V; j++) {
                    if (dist[i][k] < INF && dist[k][j] < INF &&
                        dist[i][k] + dist[k][j] < dist[i][j]) {
                        dist[i][j] = dist[i][k] + dist[k][j];
                        nxt[i][j]  = nxt[i][k];
                    }
                }
            }
        }
    }

    bool hasNegativeCycle() {
        for (int i = 0; i < V; i++)
            if (dist[i][i] < 0) return true;
        return false;
    }

    string getPath(int src, int dst) {
        if (nxt[src][dst] == -1) return "No path";
        string path = "";
        path += nodes[src];
        int cur = src;
        while (cur != dst) {
            cur = nxt[cur][dst];
            path += " -> ";
            path += nodes[cur];
        }
        return path;
    }

    void print() {
        cout << "All-Pairs Shortest Path Matrix:" << endl;
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][j] >= INF) cout << "  INF";
                else                    cout << "  " << dist[i][j];
            }
            cout << endl;
        }
        cout << "\\nAll shortest paths:" << endl;
        for (int i = 0; i < V; i++)
            for (int j = 0; j < V; j++)
                if (i != j)
                    cout << nodes[i] << " -> " << nodes[j] << ": "
                         << getPath(i, j) << "  (cost: "
                         << (dist[i][j] >= INF ? -1 : dist[i][j]) << ")" << endl;
    }
};

int main() {
    int V = 4;
    vector<char> names = {'A', 'B', 'C', 'D'};
    vector<vector<int>> graph = {
        { 0,   3, INF,   7 },
        { 8,   0,   2, INF },
        { 5, INF,   0,   1 },
        { 2, INF, INF,   0 },
    };

    FloydWarshall fw(V, graph, names);
    fw.solve();

    if (fw.hasNegativeCycle()) {
        cout << "Negative-weight cycle detected!" << endl;
    } else {
        fw.print();
    }
    return 0;
}`}
                        </pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Guard against INF + INF overflow</h3>
                        <p className="text-slate-300 leading-7">
                            In C, using <span className="font-mono text-cyan-400">INT_MAX</span> as infinity is dangerous —
                            <span className="font-mono text-cyan-400"> INT_MAX + any_positive</span> overflows to a
                            negative number, causing incorrect relaxations. Always use a large but safe constant
                            (like <span className="font-mono text-cyan-400">99999</span> or <span className="font-mono text-cyan-400">1e9</span>)
                            and add a guard: <span className="font-mono text-cyan-400">if (dist[i][k] != INF &amp;&amp; dist[k][j] != INF)</span>.
                        </p>
                    </NoteBox>
                </Section>

                {/* PATH RECONSTRUCTION */}
                <Section id="path">
                    <SectionTitle>Path Reconstruction</SectionTitle>
                    <p className="text-slate-300 text-lg mb-6 leading-8">
                        Floyd-Warshall gives you <span className="text-cyan-400 font-semibold">distances</span>, but not the
                        paths automatically. Maintain a <span className="text-cyan-400 font-semibold">next[][]</span> matrix
                        to reconstruct the actual sequence of nodes on the shortest path.
                    </p>
                    <Card>
                        <CardTitle>Path Reconstruction Logic</CardTitle>
                        <pre className="bg-slate-950 p-3 sm:p-5 rounded-xl overflow-x-hidden whitespace-pre-wrap break-words text-green-400 text-[8px] min-[380px]:text-[9px] md:text-xs lg:text-sm leading-4 md:leading-6 lg:leading-7">
{`// Initialize next[i][j]:
//   = j    if direct edge i→j exists
//   = -1   if no direct edge

// During relaxation, when dist[i][j] is updated via k:
next[i][j] = next[i][k];
// i.e. to go from i to j, first go to wherever i goes to reach k

// To reconstruct the path from src to dst:
string getPath(int src, int dst) {
    if (next[src][dst] == -1) return "No path";
    vector<int> path = {src};
    int cur = src;
    while (cur != dst) {
        cur = next[cur][dst];
        path.push_back(cur);
    }
    return path;  // list of node indices on the shortest path
}`}
                        </pre>
                    </Card>
                </Section>

                {/* COMPARISON TABLE */}
                <Section id="comparison">
                    <SectionTitle>Algorithm Comparison</SectionTitle>
                    <div className="overflow-x-hidden">
                        <table className="w-full table-fixed border border-slate-700 text-[5px] min-[380px]:text-[6px] md:text-xs lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Algorithm", "Problem Type", "Negative Weights", "Time", "Space", "Best Used When"].map((h) => (
                                        <th key={h} className="p-0.5 min-[480px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-cyan-400 text-left break-words leading-tight">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Dijkstra",        "SSSP",         "❌ No",       "O((V+E)logV)",  "O(V+E)",  "Single source, non-negative weights, sparse graphs"],
                                    ["Bellman-Ford",    "SSSP",         "✅ Yes",      "O(VE)",         "O(V)",    "Negative weights, cycle detection"],
                                    ["Floyd-Warshall",  "APSP (All)",   "✅ Yes",      "O(V³)",         "O(V²)",   "All-pairs, small dense graphs, negative weights"],
                                    ["BFS",             "SSSP (unweighted)", "N/A",   "O(V+E)",        "O(V)",    "Unweighted graphs only"],
                                    ["Johnson's",       "APSP (All)",   "✅ Yes",      "O(V²logV+VE)",  "O(V²)",   "All-pairs, sparse graphs with negative weights"],
                                ].map(([alg, prob, neg, time, space, use], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-0.5 min-[480px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-white font-semibold break-words">{alg}</td>
                                        <td className="p-0.5 min-[480px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-cyan-400 break-words">{prob}</td>
                                        <td className="p-0.5 min-[480px]:p-1 md:p-2 lg:p-3 border border-slate-700 break-words">{neg}</td>
                                        <td className="p-0.5 min-[480px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-yellow-300 font-mono text-[5px] sm:text-[10px] lg:text-xs break-words">{time}</td>
                                        <td className="p-0.5 min-[480px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-purple-300 font-mono text-[5px] sm:text-[10px] lg:text-xs break-words">{space}</td>
                                        <td className="p-0.5 min-[480px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-slate-400 text-[5px] sm:text-[10px] lg:text-xs break-words">{use}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* APPLICATIONS */}
                <Section id="applications">
                    <SectionTitle>Real-World Applications</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        {[
                            { title: "Network Routing (All-Pairs)", desc: "Finding the shortest communication path between every pair of routers in a network, where link costs may be negative (incentives)." },
                            { title: "Transitive Closure", desc: "Determining if any path exists between every pair of vertices — e.g. checking reachability in a dependency graph or access control system." },
                            { title: "Negative Cycle Detection", desc: "Detecting arbitrage opportunities in currency exchange graphs, where cycles with negative total log-weight indicate profitable trades." },
                            { title: "Graph Diameter Computation", desc: "After Floyd-Warshall, the maximum value in dist[][] gives the graph's diameter — the longest shortest path between any two nodes." },
                            { title: "Optimal Scheduling", desc: "Solving scheduling problems where jobs have timing constraints modeled as a directed weighted graph — Floyd-Warshall finds feasibility and slack." },
                            { title: "Wiring / Infrastructure Planning", desc: "Computing the most efficient routing between all city pairs in infrastructure or transportation networks." },
                        ].map(({ title, desc }) => (
                            <div key={title} className="bg-slate-800 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-1">{title}</p>
                                <p className="text-slate-400 text-sm leading-6">{desc}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* WHEN TO USE */}
                <Section id="when">
                    <SectionTitle>When to Use Floyd-Warshall?</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        {[
                            { cond: "Need shortest paths between ALL pairs of nodes",  use: "Floyd-Warshall",      reason: "Single run gives every dist[i][j] — no need to run Dijkstra V times" },
                            { cond: "Graph has negative edge weights (no neg cycles)", use: "Floyd-Warshall",      reason: "Unlike Dijkstra, Floyd-Warshall handles negative weights correctly" },
                            { cond: "Need to detect negative-weight cycles",           use: "Floyd-Warshall",      reason: "Check if any dist[i][i] < 0 after the algorithm completes" },
                            { cond: "Dense graph (E ≈ V²) and small V (≤ ~500)",       use: "Floyd-Warshall",      reason: "O(V³) is acceptable for small graphs; simpler to implement than Johnson's" },
                            { cond: "Large sparse graph, need all-pairs",              use: "Johnson's Algorithm", reason: "Johnson's runs Dijkstra V times (better for sparse E << V²)" },
                            { cond: "Only need single-source, non-negative weights",   use: "Dijkstra",            reason: "O((V+E)logV) — much faster than Floyd-Warshall's O(V³) for SSSP" },
                            { cond: "Just need reachability (not distances)",          use: "Floyd-Warshall (boolean variant)", reason: "Replace min/add with OR/AND — computes transitive closure" },
                        ].map(({ cond, use, reason }) => (
                            <div key={cond} className="bg-slate-800 rounded-xl p-4">
                                <p className="text-yellow-300 text-sm font-semibold mb-1">📌 {cond}</p>
                                <p className="text-cyan-400 font-bold">→ Use {use}</p>
                                <p className="text-slate-400 text-xs mt-1">{reason}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>Floyd-Warshall MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">{questions.length} questions covering the algorithm, DP formulation, complexity, and applications.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "Explain Floyd-Warshall step by step with an example",
                        "What is the difference between Floyd-Warshall and Dijkstra?",
                        "What is the difference between Floyd-Warshall and Bellman-Ford?",
                        "Why does the k-loop have to be the outermost loop?",
                        "How does Floyd-Warshall detect negative-weight cycles?",
                        "How do you reconstruct the actual shortest path using the next[][] matrix?",
                        "How can Floyd-Warshall be used to compute the transitive closure of a graph?",
                        "Why is in-place updating of the distance matrix safe in Floyd-Warshall?",
                        "What is the space complexity and how can it be optimized?",
                        "When would you prefer running Dijkstra V times over using Floyd-Warshall?",
                        "Given a graph adjacency matrix, trace one complete iteration of k in Floyd-Warshall",
                        "Find the diameter of a graph using Floyd-Warshall",
                    ]} />
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="flex flex-col gap-1.5 lg:grid lg:grid-cols-2 lg:gap-3">
                        {[
                            { num: 1334, title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", diff: "Medium", tag: "Floyd-Warshall" },
                            { num: 743,  title: "Network Delay Time",                    diff: "Medium", tag: "Dijkstra / BF / FW" },
                            { num: 787,  title: "Cheapest Flights Within K Stops",       diff: "Medium", tag: "Bellman-Ford / DP" },
                            { num: 1462, title: "Course Schedule IV (Reachability)",     diff: "Medium", tag: "Floyd-Warshall / BFS" },
                            { num: 399,  title: "Evaluate Division",                     diff: "Medium", tag: "Graph / Floyd-Warshall" },
                            { num: 1547, title: "Minimum Cost to Cut a Stick",           diff: "Hard",   tag: "DP (interval)" },
                            { num: 684,  title: "Redundant Connection",                  diff: "Medium", tag: "Graph Theory" },
                            { num: 2976, title: "Minimum Cost to Convert String I",      diff: "Medium", tag: "Floyd-Warshall" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg lg:rounded-xl px-1.5 py-1.5 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-0.5 lg:gap-3 min-w-0">
                                <div className="flex items-center gap-1 lg:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[5px] min-[380px]:text-[6px] lg:text-sm w-6 lg:w-8 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[6px] min-[380px]:text-[7px] lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 lg:gap-2 shrink-0 whitespace-nowrap">
                                    <span className="text-[4px] min-[380px]:text-[5px] lg:text-xs bg-slate-700 text-slate-300 px-1 lg:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[4px] min-[380px]:text-[5px] lg:text-xs font-bold px-1 lg:px-2 py-0.5 rounded whitespace-nowrap ${
                                        diff === "Easy"   ? "bg-green-500/20 text-green-400"  :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                        "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-3 md:p-5 lg:p-8 rounded-xl md:rounded-2xl lg:rounded-3xl mb-5 sm:mb-10">
                    <h2 className="text-lg lg:text-4xl font-bold text-cyan-400 mb-4 lg:mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-1.5 lg:gap-3">
                        {[
                            "Floyd-Warshall → All-Pairs Shortest Path (APSP)",
                            "Time: O(V³)  |  Space: O(V²)",
                            "Core recurrence: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])",
                            "k must be the OUTERMOST loop — guarantees correct subproblem order",
                            "Init: direct weights, ∞ for missing edges, 0 on diagonal",
                            "Handles negative edge weights — Dijkstra does NOT",
                            "Negative cycle detected if dist[i][i] < 0 after algorithm",
                            "In-place update is SAFE — row/col k of dist[][] doesn't change during k-iteration",
                            "Path reconstruction: maintain next[i][j], set next[i][j] = next[i][k] on update",
                            "Transitive closure: replace min/+ with OR/AND for boolean reachability",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1 lg:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] lg:text-sm leading-4 lg:leading-5">
                                <span className="text-cyan-400 mt-0.5">✓</span>
                                <span className="font-mono">{note}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default FloydWarshall;