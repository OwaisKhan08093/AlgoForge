import { useState, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives
───────────────────────────────────────── */

function SectionTitle({ children }) {
    return <h2 className="text-xl min-[480px]:text-2xl md:text-3xl lg:text-4xl font-bold text-cyan-400 mb-3 md:mb-5 break-words">{children}</h2>;
}

function Card({ children, className = "" }) {
    return (
        <div className={`bg-slate-800 p-3 md:p-4 rounded-xl md:rounded-2xl mb-4 md:mb-6 min-w-0 ${className}`}>
            {children}
        </div>
    );
}

function CardTitle({ children }) {
    return <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-cyan-300 mb-3 md:mb-4">{children}</h3>;
}

function NoteBox({ children }) {
    return (
        <div className="bg-yellow-500/10 border border-yellow-500 p-3 md:p-5 rounded-xl md:rounded-2xl mb-4 md:mb-6 min-w-0">
            {children}
        </div>
    );
}

function TipBox({ children }) {
    return (
        <div className="bg-cyan-500/10 border border-cyan-500 p-3 md:p-6 rounded-xl md:rounded-2xl min-w-0">
            {children}
        </div>
    );
}

function BulletList({ items }) {
    return (
        <ul className="list-disc pl-5 md:pl-8 text-slate-300 space-y-2 md:space-y-3 text-[11px] min-[480px]:text-xs md:text-base lg:text-lg leading-5 md:leading-7">
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    );
}

function Section({ children, id }) {
    return (
        <div id={id} className="bg-slate-900 p-3 min-[480px]:p-4 md:p-6 lg:p-8 rounded-xl md:rounded-2xl lg:rounded-3xl mb-5 md:mb-8 lg:mb-10 scroll-mt-6 min-w-0">
            {children}
        </div>
    );
}

/* ─────────────────────────────────────────
   Dijkstra Visualizer
───────────────────────────────────────── */

const GRAPH_NODES = {
    A: { x: 340, y: 60  },
    B: { x: 140, y: 180 },
    C: { x: 540, y: 180 },
    D: { x: 80,  y: 330 },
    E: { x: 290, y: 330 },
    F: { x: 490, y: 330 },
    G: { x: 200, y: 460 },
    H: { x: 420, y: 460 },
};

const GRAPH_EDGES = [
    { from: "A", to: "B", w: 4  },
    { from: "A", to: "C", w: 2  },
    { from: "B", to: "D", w: 5  },
    { from: "B", to: "E", w: 10 },
    { from: "C", to: "E", w: 3  },
    { from: "C", to: "F", w: 8  },
    { from: "D", to: "G", w: 2  },
    { from: "E", to: "G", w: 5  },
    { from: "E", to: "H", w: 7  },
    { from: "F", to: "H", w: 1  },
    { from: "G", to: "H", w: 6  },
];

function buildAdj() {
    const adj = {};
    Object.keys(GRAPH_NODES).forEach((n) => (adj[n] = []));
    GRAPH_EDGES.forEach(({ from, to, w }) => {
        adj[from].push({ node: to, weight: w });
        adj[to].push({ node: from, weight: w });
    });
    return adj;
}

function dijkstra(source) {
    const adj = buildAdj();
    const dist = {};
    const prev = {};
    const visited = new Set();
    Object.keys(GRAPH_NODES).forEach((n) => {
        dist[n] = Infinity;
        prev[n] = null;
    });
    dist[source] = 0;

    const steps = [];

    while (true) {
        // pick unvisited node with smallest dist (simple O(n²) version)
        let u = null;
        Object.keys(dist).forEach((n) => {
            if (!visited.has(n) && (u === null || dist[n] < dist[u])) u = n;
        });
        if (u === null || dist[u] === Infinity) break;
        visited.add(u);

        steps.push({
            current: u,
            visited: new Set(visited),
            dist: { ...dist },
            prev: { ...prev },
            relaxing: [],
        });

        const relaxing = [];
        adj[u].forEach(({ node: v, weight }) => {
            if (!visited.has(v) && dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                prev[v] = u;
                relaxing.push(v);
            }
        });

        if (relaxing.length > 0) {
            steps.push({
                current: u,
                visited: new Set(visited),
                dist: { ...dist },
                prev: { ...prev },
                relaxing,
            });
        }
    }

    steps.push({
        current: null,
        visited: new Set(visited),
        dist: { ...dist },
        prev: { ...prev },
        relaxing: [],
        done: true,
    });

    return steps;
}

function getShortestPath(prev, dest) {
    const path = [];
    let cur = dest;
    while (cur !== null) {
        path.unshift(cur);
        cur = prev[cur];
    }
    return path;
}

function DijkstraVisualizer() {
    const [source, setSource] = useState("A");
    const [steps, setSteps] = useState([]);
    const [stepIdx, setStepIdx] = useState(0);
    const [running, setRunning] = useState(false);
    const [highlightDest, setHighlightDest] = useState("H");
    const stopRef = useRef(false);

    const delay = (ms) => new Promise((r) => setTimeout(r, ms));

    const runAuto = async () => {
        stopRef.current = false;
        const computed = dijkstra(source);
        setSteps(computed);
        setStepIdx(0);
        setRunning(true);
        for (let i = 0; i < computed.length; i++) {
            if (stopRef.current) break;
            setStepIdx(i);
            await delay(900);
        }
        setRunning(false);
    };

    const reset = () => {
        stopRef.current = true;
        setSteps([]);
        setStepIdx(0);
        setRunning(false);
    };

    const stepForward = () => {
        if (steps.length === 0) {
            const computed = dijkstra(source);
            setSteps(computed);
            setStepIdx(0);
        } else if (stepIdx < steps.length - 1) {
            setStepIdx((i) => i + 1);
        }
    };

    const step = steps[stepIdx];

    const nodeColor = (n) => {
        if (!step) return "#1e293b";
        if (step.current === n) return "#facc15";
        if (step.relaxing?.includes(n)) return "#a78bfa";
        if (step.visited?.has(n)) return "#22c55e";
        return "#1e293b";
    };

    const nodeTextColor = (n) => {
        if (!step) return "#94a3b8";
        if (step.current === n) return "#000";
        if (step.relaxing?.includes(n)) return "#fff";
        if (step.visited?.has(n)) return "#fff";
        return "#94a3b8";
    };

    const nodeBorder = (n) => {
        if (!step) return "#475569";
        if (step.current === n) return "#facc15";
        if (step.relaxing?.includes(n)) return "#a78bfa";
        if (step.visited?.has(n)) return "#22c55e";
        return "#475569";
    };

    const edgeHighlight = (from, to) => {
        if (!step) return "#334155";
        const path = step.done ? getShortestPath(step.prev, highlightDest) : [];
        for (let i = 0; i < path.length - 1; i++) {
            if ((path[i] === from && path[i + 1] === to) ||
                (path[i] === to   && path[i + 1] === from)) {
                return "#06b6d4";
            }
        }
        if ((step.current === from && step.relaxing?.includes(to)) ||
            (step.current === to   && step.relaxing?.includes(from))) {
            return "#a78bfa";
        }
        return "#334155";
    };

    const edgeWidth = (from, to) => {
        if (!step) return 2;
        const path = step.done ? getShortestPath(step.prev, highlightDest) : [];
        for (let i = 0; i < path.length - 1; i++) {
            if ((path[i] === from && path[i + 1] === to) ||
                (path[i] === to   && path[i + 1] === from)) return 4;
        }
        return 2;
    };

    const distVal = (n) => {
        if (!step) return "∞";
        const v = step.dist[n];
        return v === Infinity ? "∞" : v;
    };

    const shortestPath = step?.done ? getShortestPath(step.prev, highlightDest) : [];

    return (
        <Card>
            <div className="flex flex-col min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between gap-1 min-[480px]:gap-3 mb-3"><h3 className="text-xl font-bold text-cyan-300">Dijkstra Algorithm — Live Visualizer</h3><span className="text-[11px] text-slate-500">Graph • Steps • Distances</span></div>

            {/* Controls row */}
            <div className="flex flex-wrap gap-2 mb-2 items-center">
                <div className="flex items-center gap-2">
                    <label className="text-slate-400 text-xs font-semibold">SOURCE:</label>
                    <select value={source} onChange={(e) => { setSource(e.target.value); reset(); }}
                        className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-cyan-300 text-sm font-mono">
                        {Object.keys(GRAPH_NODES).map((n) => <option key={n}>{n}</option>)}
                    </select>
                </div>
                <div className="flex items-center gap-2">
                    <label className="text-slate-400 text-xs font-semibold">SHOW PATH TO:</label>
                    <select value={highlightDest} onChange={(e) => setHighlightDest(e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-cyan-300 text-sm font-mono">
                        {Object.keys(GRAPH_NODES).map((n) => <option key={n}>{n}</option>)}
                    </select>
                </div>
                <button onClick={runAuto} disabled={running}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-3 py-1 rounded-lg font-bold text-sm transition-all">
                    {running ? "Running..." : "▶ Auto Run"}
                </button>
                <button onClick={stepForward} disabled={running}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1 rounded-lg font-bold text-sm transition-all">
                    Step →
                </button>
                <button onClick={reset}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-3 py-1 rounded-lg font-bold text-sm transition-all">
                    Reset
                </button>
            </div>

            {/* Legend */}
            <div className="flex gap-3 mb-2 flex-wrap text-[11px] text-slate-400">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-yellow-400 inline-block" />Current node</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-purple-400 inline-block" />Being relaxed</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500 inline-block" />Finalized</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-slate-700 border border-slate-500 inline-block" />Unvisited</span>
                <span className="flex items-center gap-1"><span className="w-8 h-0.5 bg-cyan-400 inline-block" />Shortest path</span>
            </div>

            {/* Visualizer + Live Steps side by side */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-3 items-start mb-2">

                {/* LEFT — GRAPH VISUALIZER */}
                <div className="min-w-0">
                    <div className="bg-slate-950 rounded-2xl p-2">
                        <svg
                            viewBox="0 0 640 530"
                            className="w-full h-auto max-h-[300px] aspect-[640/530]"
                        >
                            {/* Edges */}
                            {GRAPH_EDGES.map(({ from, to, w }, i) => {
                                const nx = GRAPH_NODES[from].x;
                                const ny = GRAPH_NODES[from].y;
                                const mx = GRAPH_NODES[to].x;
                                const my = GRAPH_NODES[to].y;
                                const midX = (nx + mx) / 2;
                                const midY = (ny + my) / 2;
                                const col = edgeHighlight(from, to);
                                const wid = edgeWidth(from, to);

                                return (
                                    <g key={i}>
                                        <line
                                            x1={nx}
                                            y1={ny}
                                            x2={mx}
                                            y2={my}
                                            stroke={col}
                                            strokeWidth={wid}
                                        />
                                        <rect
                                            x={midX - 12}
                                            y={midY - 11}
                                            width={24}
                                            height={18}
                                            rx="4"
                                            fill="#0f172a"
                                        />
                                        <text
                                            x={midX}
                                            y={midY + 4}
                                            textAnchor="middle"
                                            fontSize="12"
                                            fill="#94a3b8"
                                            fontFamily="monospace"
                                            fontWeight="bold"
                                        >
                                            {w}
                                        </text>
                                    </g>
                                );
                            })}

                            {/* Nodes */}
                            {Object.entries(GRAPH_NODES).map(([n, { x, y }]) => (
                                <g key={n}>
                                    <circle
                                        cx={x}
                                        cy={y}
                                        r="28"
                                        fill={nodeColor(n)}
                                        stroke={nodeBorder(n)}
                                        strokeWidth="3"
                                    />
                                    <text
                                        x={x}
                                        y={y - 4}
                                        textAnchor="middle"
                                        fontSize="16"
                                        fontWeight="bold"
                                        fill={nodeTextColor(n)}
                                        fontFamily="monospace"
                                    >
                                        {n}
                                    </text>
                                    <text
                                        x={x}
                                        y={y + 14}
                                        textAnchor="middle"
                                        fontSize="12"
                                        fill={step?.current === n ? "#000" : "#64748b"}
                                        fontFamily="monospace"
                                    >
                                        {distVal(n)}
                                    </text>
                                </g>
                            ))}
                        </svg>
                    </div>
                </div>

                {/* RIGHT — LIVE STEPS */}
                <div className="bg-slate-950 border border-slate-700 rounded-2xl overflow-hidden min-w-0">
                    <div className="px-3 py-2 border-b border-slate-700 flex items-center justify-between gap-3">
                        <div>
                            <p className="text-white text-sm font-bold">Live Steps</p>
                            <p className="text-slate-500 text-[11px]">
                                Follow processing and edge relaxation
                            </p>
                        </div>
                        <span className="font-mono text-cyan-400 text-xs font-bold shrink-0">
                            {steps.length > 0 ? `${stepIdx + 1}/${steps.length}` : "0/0"}
                        </span>
                    </div>

                    <div className="p-2 space-y-1.5">
                        {steps.length === 0 ? (
                            <div className="py-10 text-center">
                                <p className="text-slate-500 text-sm">
                                    Press Auto Run or Step → to start.
                                </p>
                            </div>
                        ) : (
                            steps.map((s, i) => {
                                const isCurrent = i === stepIdx;
                                const isCompleted = i < stepIdx;

                                return (
                                    <button
                                        key={i}
                                        onClick={() => {
                                            if (!running) setStepIdx(i);
                                        }}
                                        disabled={running}
                                        className={`w-full text-left rounded-lg border px-2.5 py-1.5 transition ${
                                            isCurrent
                                                ? "bg-cyan-950/50 border-cyan-600"
                                                : isCompleted
                                                  ? "bg-slate-900 border-slate-700"
                                                  : "bg-slate-950 border-slate-800 opacity-60"
                                        }`}
                                    >
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                            <span
                                                className={`text-xs font-bold ${
                                                    isCurrent
                                                        ? "text-cyan-400"
                                                        : isCompleted
                                                          ? "text-green-400"
                                                          : "text-slate-500"
                                                }`}
                                            >
                                                {isCompleted ? "✓" : isCurrent ? "→" : "○"} Step {i + 1}
                                            </span>

                                            <span className="text-[10px] uppercase tracking-wide text-slate-500">
                                                {s.done
                                                    ? "Complete"
                                                    : s.relaxing?.length > 0
                                                      ? "Relax"
                                                      : "Process"}
                                            </span>
                                        </div>

                                        <p
                                            className={`text-xs leading-5 ${
                                                isCurrent ? "text-slate-200" : "text-slate-500"
                                            }`}
                                        >
                                            {s.done
                                                ? `Dijkstra complete from ${source}`
                                                : s.relaxing?.length > 0
                                                  ? `Process ${s.current}: update [${s.relaxing.join(", ")}]`
                                                  : `Process ${s.current}: no distance improved`}
                                        </p>
                                    </button>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>

            {/* Distance table + current status in one compact row */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-3 items-stretch">
                <div className="min-w-0">
                <table className="w-full table-fixed text-[7px] min-[380px]:text-[8px] md:text-[11px] font-mono border border-slate-700">
                    <thead>
                        <tr className="bg-slate-800">
                            <th className="p-0.5 md:p-1.5 border border-slate-700 text-cyan-400">Node</th>
                            {Object.keys(GRAPH_NODES).map((n) => (
                                <th key={n} className="p-0.5 md:p-1.5 border border-slate-700 text-cyan-400">{n}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="p-0.5 md:p-1.5 border border-slate-700 text-slate-400">dist[]</td>
                            {Object.keys(GRAPH_NODES).map((n) => (
                                <td key={n} className={`p-0.5 md:p-2 border border-slate-700 text-center font-bold
                                    ${step?.current === n ? "text-yellow-400" :
                                      step?.relaxing?.includes(n) ? "text-purple-400" :
                                      step?.visited?.has(n) ? "text-green-400" : "text-slate-400"}`}>
                                    {distVal(n)}
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <td className="p-0.5 md:p-1.5 border border-slate-700 text-slate-400">prev[]</td>
                            {Object.keys(GRAPH_NODES).map((n) => (
                                <td key={n} className="p-0.5 md:p-1.5 border border-slate-700 text-center text-slate-400">
                                    {step?.prev?.[n] ?? "—"}
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>

                </div>

            {/* Status / path */}
            <div className="bg-slate-950 border border-slate-700 rounded-xl p-3 min-h-full">
                {!step && <p className="text-slate-500 text-sm">Press ▶ Auto Run or Step → to start Dijkstra from node {source}.</p>}
                {step && !step.done && (
                    <p className="text-sm text-white">
                        Step {stepIdx + 1}/{steps.length} —{" "}
                        <span className="text-yellow-400 font-bold">Processing node {step.current}</span>
                        {step.relaxing?.length > 0
                            ? <span className="text-purple-400"> → relaxing neighbours: [{step.relaxing.join(", ")}]</span>
                            : <span className="text-slate-400"> (no improvements found for neighbours)</span>}
                    </p>
                )}
                {step?.done && (
                    <div>
                        <p className="text-green-400 font-bold mb-2">✓ Dijkstra complete! Shortest distances from {source}:</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {Object.keys(GRAPH_NODES).map((n) => (
                                <span key={n} className={`text-xs font-mono px-2 py-1 rounded-lg border ${shortestPath.includes(n) ? "bg-cyan-500/20 border-cyan-500 text-cyan-300" : "bg-slate-800 border-slate-700 text-slate-400"}`}>
                                    {source}→{n}: {distVal(n)}
                                </span>
                            ))}
                        </div>
                        {highlightDest !== source && (
                            <p className="text-cyan-400 text-sm font-semibold">
                                Shortest path {source} → {highlightDest}: {shortestPath.join(" → ")} (cost: {distVal(highlightDest)})
                            </p>
                        )}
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
        question: "What type of problem does Dijkstra's Algorithm solve?",
        options: ["All-pairs shortest path", "Single-source shortest path in a weighted graph", "Minimum Spanning Tree", "Topological Sorting"],
        answer: "Single-source shortest path in a weighted graph",
        explanation: "Dijkstra finds the shortest path from a single source node to all other nodes in a weighted graph with non-negative edge weights.",
    },
    {
        question: "What is the key restriction on edge weights for Dijkstra's Algorithm to work correctly?",
        options: ["All weights must be equal", "Weights must be non-negative", "Weights must be integers only", "Weights must be less than 100"],
        answer: "Weights must be non-negative",
        explanation: "Dijkstra's greedy assumption — that a finalized node already has its shortest distance — breaks down when negative edge weights exist. Use Bellman-Ford instead for negative weights.",
    },
    {
        question: "Which data structure does the optimized Dijkstra's Algorithm use as a priority queue?",
        options: ["A plain array", "A stack", "A Min-Heap (Min Priority Queue)", "A hash table"],
        answer: "A Min-Heap (Min Priority Queue)",
        explanation: "A Min-Heap extracts the node with the smallest current tentative distance in O(log n) time, bringing Dijkstra's total complexity down from O(V²) to O((V + E) log V).",
    },
    {
        question: "What is the time complexity of Dijkstra's Algorithm using a simple array (no heap)?",
        options: ["O(V log V)", "O(V²)", "O(E log V)", "O(V + E)"],
        answer: "O(V²)",
        explanation: "The naive implementation scans all unvisited nodes to find the minimum-distance one in each of V iterations — V × V = O(V²) total.",
    },
    {
        question: "What is the time complexity of Dijkstra's Algorithm using a Min-Heap (Priority Queue)?",
        options: ["O(V²)", "O(V log V)", "O((V + E) log V)", "O(E)"],
        answer: "O((V + E) log V)",
        explanation: "Each vertex is extracted from the heap once (V extractions × O(log V)) and each edge relaxation may push to the heap (E pushes × O(log V)), giving O((V + E) log V) total.",
    },
    {
        question: "What does 'relaxing' an edge (u, v) mean in Dijkstra's Algorithm?",
        options: [
            "Removing the edge from the graph",
            "Checking if dist[u] + weight(u,v) < dist[v], and updating dist[v] if so",
            "Marking both u and v as visited",
            "Setting both distances to zero",
        ],
        answer: "Checking if dist[u] + weight(u,v) < dist[v], and updating dist[v] if so",
        explanation: "Relaxation is the core update step: if going through u gives a shorter path to v than the currently known distance, we update dist[v] and remember that u is v's predecessor.",
    },
    {
        question: "At the start of Dijkstra's Algorithm, what distances are assigned to the source and all other nodes?",
        options: [
            "Source = 1, all others = 0",
            "Source = 0, all others = ∞ (infinity)",
            "Source = ∞, all others = 0",
            "All nodes = 0",
        ],
        answer: "Source = 0, all others = ∞ (infinity)",
        explanation: "The source costs 0 to reach itself. All others start at ∞ since no path is yet known — every relaxation can only improve (decrease) from this initial worst case.",
    },
    {
        question: "Once a node is 'finalized' (extracted from the priority queue) in Dijkstra's Algorithm, can its distance be updated later?",
        options: [
            "Yes, always",
            "No — because all edge weights are non-negative, the shortest path to it is already confirmed",
            "Only if a shorter path through a negative edge is found",
            "Yes, during every iteration",
        ],
        answer: "No — because all edge weights are non-negative, the shortest path to it is already confirmed",
        explanation: "This greedy property is the core of Dijkstra's correctness: with non-negative weights, no future path can improve on a finalized node's distance.",
    },
    {
        question: "Which algorithm should you use instead of Dijkstra when the graph contains negative edge weights?",
        options: ["Prim's Algorithm", "Kruskal's Algorithm", "Bellman-Ford Algorithm", "Floyd-Warshall Algorithm"],
        answer: "Bellman-Ford Algorithm",
        explanation: "Bellman-Ford handles negative edge weights and can also detect negative-weight cycles — it runs in O(VE), slower than Dijkstra but correct for all weight signs.",
    },
    {
        question: "What is Floyd-Warshall used for, and how does it differ from Dijkstra?",
        options: [
            "Floyd-Warshall also finds single-source shortest paths — identical to Dijkstra",
            "Floyd-Warshall finds ALL-PAIRS shortest paths between every pair of nodes — Dijkstra only finds from one source",
            "Floyd-Warshall only works on trees, Dijkstra works on graphs",
            "Floyd-Warshall cannot handle any weighted graph",
        ],
        answer: "Floyd-Warshall finds ALL-PAIRS shortest paths between every pair of nodes — Dijkstra only finds from one source",
        explanation: "Dijkstra is single-source (O((V+E)logV) for one source). Floyd-Warshall is all-pairs (O(V³)) — run Dijkstra V times instead for sparser graphs.",
    },
    {
        question: "Does Dijkstra's Algorithm work correctly on an undirected graph?",
        options: [
            "No — only on directed graphs",
            "Yes — an undirected edge (u,v) is treated as two directed edges (u→v) and (v→u)",
            "Only if all weights are equal",
            "No — it requires a DAG",
        ],
        answer: "Yes — an undirected edge (u,v) is treated as two directed edges (u→v) and (v→u)",
        explanation: "Dijkstra works on both directed and undirected graphs as long as all edge weights are non-negative. Undirected edges just allow traversal in both directions.",
    },
    {
        question: "What is the purpose of the 'prev[]' (predecessor) array maintained during Dijkstra's Algorithm?",
        options: [
            "To count the number of edges in the shortest path",
            "To reconstruct the actual shortest path from source to any destination by backtracking",
            "To store edge weights",
            "To detect cycles",
        ],
        answer: "To reconstruct the actual shortest path from source to any destination by backtracking",
        explanation: "prev[v] stores the node through which v was most recently relaxed. By following prev[] back from destination to source, you reconstruct the exact path taken.",
    },
    {
        question: "Which of the following is NOT a valid application of Dijkstra's Algorithm?",
        options: [
            "Finding the fastest driving route (GPS navigation)",
            "Finding the cheapest network routing path",
            "Finding the shortest path in a graph with negative edge weights",
            "Finding the closest hospital from a location on a map",
        ],
        answer: "Finding the shortest path in a graph with negative edge weights",
        explanation: "Dijkstra's correctness relies on non-negative edge weights. Use Bellman-Ford or Johnson's Algorithm for graphs with negative weights.",
    },
    {
        question: "If the graph is very sparse (E ≈ V), which Dijkstra implementation is preferred?",
        options: ["Simple O(V²) array-based", "Min-Heap O((V+E) log V)", "Floyd-Warshall O(V³)", "Brute force O(V!)"],
        answer: "Min-Heap O((V+E) log V)",
        explanation: "For sparse graphs, E is small, making (V+E)logV much smaller than V². The heap-based approach scales well with sparse graphs; the O(V²) version is better only when E ≈ V².",
    },
    {
        question: "What happens in Dijkstra's Algorithm if the destination node is extracted from the priority queue?",
        options: [
            "The algorithm must continue until all nodes are finalized",
            "You can terminate early — its shortest distance is confirmed at that point",
            "The algorithm starts over from the beginning",
            "It marks all remaining nodes as unreachable",
        ],
        answer: "You can terminate early — its shortest distance is confirmed at that point",
        explanation: "Once the destination is popped from the min-heap, its distance is finalized and optimal. If you only need the shortest path to one target, you can stop here (an early-exit optimization).",
    },
    {
        question: "Dijkstra's Algorithm is classified as which type of algorithm?",
        options: ["Dynamic Programming", "Divide and Conquer", "Greedy Algorithm", "Backtracking"],
        answer: "Greedy Algorithm",
        explanation: "Dijkstra is a classic greedy algorithm — at each step it greedily picks the unfinalized node with the smallest current distance, never reconsidering that choice.",
    },
    {
        question: "In a graph with V vertices and E edges stored as an adjacency matrix, what is Dijkstra's time complexity?",
        options: ["O(V log V)", "O(V²)", "O(E log E)", "O(V + E)"],
        answer: "O(V²)",
        explanation: "With an adjacency matrix, finding the minimum-distance unvisited node takes O(V) per iteration, and iterating over all V vertices gives O(V²) total — the matrix doesn't allow faster neighbor lookup.",
    },
    {
        question: "Which real-world technology directly applies Dijkstra's Algorithm (or a variant of it) for routing?",
        options: ["HTTP protocol", "OSPF (Open Shortest Path First) network routing protocol", "TCP handshake", "DNS lookup"],
        answer: "OSPF (Open Shortest Path First) network routing protocol",
        explanation: "OSPF is a link-state routing protocol used in internet routers — it builds a graph of the network topology and runs Dijkstra's Algorithm to compute shortest paths for routing packets.",
    },
    {
        question: "What is the space complexity of Dijkstra's Algorithm (for the dist[], prev[], and heap)?",
        options: ["O(1)", "O(log V)", "O(V + E)", "O(V²)"],
        answer: "O(V + E)",
        explanation: "O(V) for the dist[] and prev[] arrays, and up to O(E) for entries in the priority queue (each edge can cause at most one insertion), giving O(V + E) total space.",
    },
    {
        question: "Can Dijkstra's Algorithm detect if a node is unreachable from the source?",
        options: [
            "No — it always finds a path",
            "Yes — if dist[v] remains ∞ (infinity) after the algorithm completes, v is unreachable",
            "Only in directed graphs",
            "Only if the graph is connected",
        ],
        answer: "Yes — if dist[v] remains ∞ (infinity) after the algorithm completes, v is unreachable",
        explanation: "Any node whose distance never gets updated from its initial ∞ value was never reachable via any path from the source — its distance stays infinite.",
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
                            className={`p-2 md:p-4 rounded-lg md:rounded-xl text-left transition-all text-[9px] min-[480px]:text-[10px] md:text-sm font-medium ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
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

function Dkst() {
    return (
        <div className="bg-slate-950 min-h-screen text-white">
            <Navbar />
            <div className="w-full max-w-none min-w-0 overflow-x-hidden px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-7 md:mb-10 lg:mb-14">
                    <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">Graph Algorithms</p>
                    <h1 className="text-3xl min-[480px]:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 md:mb-6">Dijkstra Algorithm</h1>
                    <p className="text-sm min-[480px]:text-base md:text-lg lg:text-xl text-slate-300 leading-6 md:leading-8 lg:leading-9 max-w-3xl">
                        Dijkstra's Algorithm finds the <span className="text-cyan-400 font-semibold">shortest path</span> from
                        a single source node to every other node in a weighted graph with
                        <span className="text-cyan-400 font-semibold"> non-negative edge weights</span>. It is one of
                        the most famous and widely used algorithms in computer science — powering GPS navigation,
                        internet routing (OSPF), game pathfinding, and much more.
                    </p>
                </div>

                {/* AT A GLANCE */}
                <Section id="overview">
                    <SectionTitle>At a Glance</SectionTitle>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                        {[
                            { label: "Time (Array)",    val: "O(V²)",           color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                            { label: "Time (Min-Heap)", val: "O((V+E) log V)",  color: "text-green-400",  bg: "bg-green-500/10 border-green-600" },
                            { label: "Space",           val: "O(V + E)",        color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-600" },
                            { label: "Negative Weights",val: "❌ Not Supported", color: "text-red-400",    bg: "bg-red-500/10 border-red-600" },
                        ].map(({ label, val, color, bg }) => (
                            <div key={label} className={`border rounded-xl p-3 text-center ${bg}`}>
                                <p className="text-slate-400 text-xs mb-1">{label}</p>
                                <p className={`font-bold font-mono text-sm ${color}`}>{val}</p>
                            </div>
                        ))}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">🔑 Core Idea</h3>
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5">
                                <li>Maintain a <span className="text-cyan-400 font-semibold">dist[]</span> array — shortest known distance from source to every node</li>
                                <li>Start: dist[source] = 0, all others = ∞</li>
                                <li>Greedily pick the unfinalized node with the smallest dist</li>
                                <li><span className="text-cyan-400 font-semibold">Relax</span> all its neighbours — update dist if shorter path found</li>
                                <li>Once a node is picked, its distance is permanently finalized</li>
                                <li>Repeat until all nodes are finalized</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">📊 Algorithm Category</h3>
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5">
                                <li><span className="text-cyan-400 font-semibold">Type:</span> Greedy Algorithm</li>
                                <li><span className="text-cyan-400 font-semibold">Problem:</span> Single-Source Shortest Path (SSSP)</li>
                                <li><span className="text-cyan-400 font-semibold">Graph type:</span> Weighted, directed or undirected</li>
                                <li><span className="text-cyan-400 font-semibold">Constraint:</span> No negative edge weights</li>
                                <li><span className="text-cyan-400 font-semibold">Output:</span> Shortest distance to all nodes + paths</li>
                                <li><span className="text-cyan-400 font-semibold">Proposed by:</span> Edsger W. Dijkstra, 1956</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                {/* LIVE VISUALIZER */}
                <Section id="visualizer">
                    <SectionTitle>Live Visualizer</SectionTitle>
                    <p className="text-slate-300 text-lg mb-6 leading-8">
                        Pick a <span className="text-cyan-400 font-semibold">source</span> node and click
                        <span className="text-cyan-400 font-semibold"> Auto Run</span> to watch Dijkstra
                        process the graph step by step — or use <span className="text-cyan-400 font-semibold">Step →</span> to
                        advance manually. The distance table updates live as edges are relaxed. When done,
                        select a destination to highlight its shortest path in cyan.
                    </p>
                    <DijkstraVisualizer />
                </Section>

                {/* STEP BY STEP WALKTHROUGH */}
                <Section id="walkthrough">
                    <SectionTitle>Step-by-Step Walkthrough</SectionTitle>
                    <Card>
                        <CardTitle>Example Graph — Manual Trace</CardTitle>
                        <div className="bg-slate-950 p-5 rounded-xl text-sm leading-7 text-slate-300 font-mono  mb-4">
                            <p className="text-cyan-400 font-semibold">Graph: A—B(4), A—C(2), B—E(10), C—E(3), C—F(8), B—D(5), D—G(2), E—H(7), F—H(1)</p>
                            <p className="text-slate-500">Source = A</p>
                        </div>
                        <div className="space-y-3 text-sm">
                            {[
                                { step: "Init",   action: "dist = {A:0, B:∞, C:∞, D:∞, E:∞, F:∞, G:∞, H:∞}", color: "text-slate-400" },
                                { step: "Pick A", action: "A has dist=0 (smallest). Relax B→dist=4, C→dist=2", color: "text-yellow-400" },
                                { step: "Pick C", action: "C has dist=2 (smallest unvisited). Relax E→dist=5, F→dist=10", color: "text-yellow-400" },
                                { step: "Pick B", action: "B has dist=4. Relax D→dist=9, E: 4+10=14>5, no update", color: "text-yellow-400" },
                                { step: "Pick E", action: "E has dist=5. Relax H→dist=12", color: "text-yellow-400" },
                                { step: "Pick D", action: "D has dist=9. Relax G→dist=11", color: "text-yellow-400" },
                                { step: "Pick F", action: "F has dist=10. Relax H: 10+1=11<12 → dist[H]=11", color: "text-purple-400" },
                                { step: "Pick H", action: "H has dist=11. Finalized!", color: "text-green-400" },
                                { step: "Pick G", action: "G has dist=11. All nodes finalized.", color: "text-green-400" },
                                { step: "Done",   action: "Shortest path A→H = A→C→F→H, cost = 11", color: "text-cyan-400" },
                            ].map(({ step, action, color }, i) => (
                                <div key={i} className="flex gap-3 bg-slate-950 p-3 rounded-xl">
                                    <span className={`font-bold font-mono text-xs w-16 shrink-0 ${color}`}>{step}</span>
                                    <span className="text-slate-300 text-xs font-mono">{action}</span>
                                </div>
                            ))}
                        </div>
                    </Card>
                </Section>

                {/* PSEUDOCODE */}
                <Section id="pseudocode">
                    <SectionTitle>Pseudocode</SectionTitle>
                    <Card>
                        <pre className="bg-slate-950 p-3 md:p-5 rounded-xl text-green-400 text-[8px] min-[380px]:text-[9px] md:text-sm leading-4 md:leading-7 whitespace-pre-wrap break-words">
{`Dijkstra(Graph, source):
    dist[source] = 0
    for each other node v:
        dist[v] = ∞
        prev[v] = NULL

    PriorityQueue pq = {(0, source)}   // (distance, node)

    while pq is not empty:
        (d, u) = pq.extractMin()       // pick smallest distance node

        if d > dist[u]: continue       // stale entry — skip

        for each neighbour v of u with edge weight w:
            if dist[u] + w < dist[v]:  // can we improve v's distance?
                dist[v] = dist[u] + w  // relax the edge
                prev[v] = u            // record path
                pq.push((dist[v], v))  // push updated distance

    return dist[], prev[]`}
                        </pre>
                    </Card>
                </Section>

                {/* C IMPLEMENTATION */}
                <Section id="c-code">
                    <SectionTitle>C Code — Dijkstra (Adjacency Matrix, O(V²))</SectionTitle>
                    <Card>
                        <pre className="bg-slate-950 p-3 md:p-5 rounded-xl text-green-400 text-[8px] min-[380px]:text-[9px] md:text-sm leading-4 md:leading-7 whitespace-pre-wrap break-words">
{`#include <stdio.h>
#include <limits.h>
#define V 8

int minDistance(int dist[], int visited[]) {
    int min = INT_MAX, minIdx = -1;
    for (int v = 0; v < V; v++) {
        if (!visited[v] && dist[v] <= min) {
            min = dist[v];
            minIdx = v;
        }
    }
    return minIdx;
}

void dijkstra(int graph[V][V], int src) {
    int dist[V], visited[V], prev[V];

    for (int i = 0; i < V; i++) {
        dist[i]    = INT_MAX;  // ∞
        visited[i] = 0;
        prev[i]    = -1;
    }
    dist[src] = 0;

    for (int count = 0; count < V - 1; count++) {
        int u = minDistance(dist, visited);
        visited[u] = 1;

        for (int v = 0; v < V; v++) {
            // relax edge u→v if:
            // 1) v not yet visited
            // 2) edge u→v exists (weight > 0)
            // 3) dist[u] is not still infinity
            // 4) dist through u is shorter than current dist[v]
            if (!visited[v] && graph[u][v] && dist[u] != INT_MAX
                && dist[u] + graph[u][v] < dist[v]) {
                dist[v] = dist[u] + graph[u][v];
                prev[v] = u;
            }
        }
    }

    // print shortest distances
    char nodes[] = "ABCDEFGH";
    printf("Node | Distance from %c | Path\\n", nodes[src]);
    for (int i = 0; i < V; i++) {
        printf("  %c  |       %3d       | ", nodes[i], dist[i]);

        // trace path using prev[]
        int path[V], cnt = 0, cur = i;
        while (cur != -1) { path[cnt++] = cur; cur = prev[cur]; }
        for (int j = cnt - 1; j >= 0; j--)
            printf("%c%s", nodes[path[j]], j > 0 ? " -> " : "\\n");
    }
}

int main() {
    // adjacency matrix (0 = no edge)
    int graph[V][V] = {
        //A  B  C  D  E  F  G  H
        { 0, 4, 2, 0, 0, 0, 0, 0 },  // A
        { 4, 0, 0, 5,10, 0, 0, 0 },  // B
        { 2, 0, 0, 0, 3, 8, 0, 0 },  // C
        { 0, 5, 0, 0, 0, 0, 2, 0 },  // D
        { 0,10, 3, 0, 0, 0, 5, 7 },  // E
        { 0, 0, 8, 0, 0, 0, 0, 1 },  // F
        { 0, 0, 0, 2, 5, 0, 0, 6 },  // G
        { 0, 0, 0, 0, 7, 1, 6, 0 },  // H
    };
    dijkstra(graph, 0);  // source = A (index 0)
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* C++ IMPLEMENTATION WITH PRIORITY QUEUE */}
                <Section id="cpp-code">
                    <SectionTitle>C++ Code — Dijkstra (Adjacency List + Priority Queue, O((V+E) log V))</SectionTitle>
                    <Card>
                        <pre className="bg-slate-950 p-3 md:p-5 rounded-xl text-green-400 text-[8px] min-[380px]:text-[9px] md:text-sm leading-4 md:leading-7 whitespace-pre-wrap break-words">
{`#include <iostream>
#include <vector>
#include <queue>
#include <limits>
using namespace std;

typedef pair<int, int> pii;  // {distance, node}

void dijkstra(int src, int V,
              vector<vector<pii>>& adj) {

    vector<int> dist(V, INT_MAX);
    vector<int> prev(V, -1);

    // min-heap: smallest distance at top
    priority_queue<pii, vector<pii>, greater<pii>> pq;

    dist[src] = 0;
    pq.push({0, src});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();

        // skip if this is a stale (outdated) entry
        if (d > dist[u]) continue;

        for (auto [w, v] : adj[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                prev[v] = u;
                pq.push({dist[v], v});
            }
        }
    }

    // print results
    char nodes[] = "ABCDEFGH";
    cout << "Node | Shortest Distance from " << nodes[src] << endl;
    for (int i = 0; i < V; i++) {
        cout << "  " << nodes[i] << "  |  ";
        if (dist[i] == INT_MAX) cout << "Unreachable" << endl;
        else {
            cout << dist[i] << "  (path: ";
            // reconstruct path
            vector<int> path;
            for (int cur = i; cur != -1; cur = prev[cur])
                path.push_back(cur);
            for (int j = path.size() - 1; j >= 0; j--)
                cout << nodes[path[j]] << (j > 0 ? " -> " : "");
            cout << ")" << endl;
        }
    }
}

int main() {
    int V = 8;
    // 0=A, 1=B, 2=C, 3=D, 4=E, 5=F, 6=G, 7=H
    vector<vector<pii>> adj(V);  // adj[u] = {weight, v}

    auto addEdge = [&](int u, int v, int w) {
        adj[u].push_back({w, v});
        adj[v].push_back({w, u});  // undirected
    };

    addEdge(0, 1, 4);  // A-B: 4
    addEdge(0, 2, 2);  // A-C: 2
    addEdge(1, 3, 5);  // B-D: 5
    addEdge(1, 4,10);  // B-E:10
    addEdge(2, 4, 3);  // C-E: 3
    addEdge(2, 5, 8);  // C-F: 8
    addEdge(3, 6, 2);  // D-G: 2
    addEdge(4, 6, 5);  // E-G: 5
    addEdge(4, 7, 7);  // E-H: 7
    addEdge(5, 7, 1);  // F-H: 1
    addEdge(6, 7, 6);  // G-H: 6

    dijkstra(0, V, adj);  // source = A
    return 0;
}`}
                        </pre>
                    </Card>
                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why skip stale priority queue entries?</h3>
                        <p className="text-slate-300 leading-7">
                            When we update <span className="font-mono text-cyan-400">dist[v]</span>, we push a new entry
                            <span className="font-mono text-cyan-400"> (new_dist, v)</span> into the heap but the old
                            <span className="font-mono text-cyan-400"> (old_dist, v)</span> entry is still there. When that
                            old entry is later popped, <span className="font-mono text-cyan-400">d &gt; dist[v]</span> will be true
                            (since we already found something better), so we safely skip it instead of reprocessing.
                        </p>
                    </NoteBox>
                </Section>

                {/* COMPARISON TABLE */}
                <Section id="comparison">
                    <SectionTitle>Algorithm Comparison — SSSP &amp; Beyond</SectionTitle>
                    <div className="">
                        <table className="w-full table-fixed border border-slate-700 text-[5px] min-[380px]:text-[6px] md:text-xs lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Algorithm", "Type", "Negative Weights", "Negative Cycles", "Time Complexity", "Best For"].map((h) => (
                                        <th key={h} className="p-0.5 min-[380px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-cyan-400 text-left break-words">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Dijkstra",       "SSSP",       "❌ No",  "❌ No",  "O((V+E) log V)", "Dense/sparse graphs, non-negative weights"],
                                    ["Bellman-Ford",   "SSSP",       "✅ Yes", "Detects","O(VE)",          "Graphs with negative weights"],
                                    ["Floyd-Warshall", "All-Pairs",  "✅ Yes", "Detects","O(V³)",          "Small dense graphs, all-pairs distances"],
                                    ["BFS",            "SSSP",       "N/A",    "N/A",    "O(V + E)",       "Unweighted graphs only"],
                                    ["A* Search",      "SSSP",       "❌ No",  "❌ No",  "O(E log V)*",    "Graphs with a good heuristic (e.g. GPS)"],
                                ].map(([alg, type, neg, cycle, time, use], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-0.5 min-[380px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-white font-semibold break-words">{alg}</td>
                                        <td className="p-0.5 min-[380px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-cyan-400 break-words">{type}</td>
                                        <td className="p-0.5 min-[380px]:p-1 md:p-2 lg:p-3 border border-slate-700 break-words">{neg}</td>
                                        <td className="p-0.5 min-[380px]:p-1 md:p-2 lg:p-3 border border-slate-700 break-words">{cycle}</td>
                                        <td className="p-0.5 min-[380px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-yellow-300 font-mono text-[4px] min-[380px]:text-[5px] md:text-[10px] lg:text-xs break-words">{time}</td>
                                        <td className="p-0.5 min-[380px]:p-1 md:p-2 lg:p-3 border border-slate-700 text-slate-400 break-words">{use}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* APPLICATIONS */}
                <Section id="applications">
                    <SectionTitle>Real-World Applications</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { title: "GPS Navigation (Google Maps, Waze)", desc: "Road networks are weighted graphs — edge weights represent travel time or distance. Dijkstra (or A*) finds the fastest route." },
                            { title: "OSPF Network Routing", desc: "OSPF (Open Shortest Path First) is a link-state routing protocol used by internet routers — it directly implements Dijkstra to find optimal packet paths." },
                            { title: "Game Pathfinding", desc: "In strategy and RPG games, NPC movement and pathfinding on map grids often use Dijkstra or its heuristic variant A*." },
                            { title: "Flight / Train Route Planning", desc: "Finding the cheapest or fastest connection between cities, treating stations as nodes and routes as weighted edges." },
                            { title: "Social Network Analysis", desc: "Finding the shortest chain of connections between two people (e.g. '6 degrees of separation')." },
                            { title: "Robotics & Autonomous Vehicles", desc: "Path planning for robots and self-driving cars uses shortest-path algorithms on map graphs representing navigable terrain." },
                            { title: "Telephone Networks", desc: "Routing calls through the least-cost path in a communication network." },
                            { title: "Currency Arbitrage Detection", desc: "Transforming exchange rates into edge weights (via logarithms) and applying shortest-path logic to find profitable arbitrage loops." },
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
                    <SectionTitle>When to Use Dijkstra?</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { cond: "Single source, all edges non-negative",           use: "Dijkstra (Min-Heap)",       reason: "O((V+E) log V) — the gold standard for SSSP" },
                            { cond: "Graph has negative edge weights",                  use: "Bellman-Ford",              reason: "Dijkstra's greedy property breaks with negative weights" },
                            { cond: "All-pairs shortest paths needed",                  use: "Floyd-Warshall",            reason: "O(V³) but computes ALL pairs — run Dijkstra V times for sparse graphs" },
                            { cond: "Unweighted graph (all edges = 1)",                 use: "BFS",                       reason: "BFS is O(V+E) and simpler — no need for a heap" },
                            { cond: "Need a heuristic to speed up toward a target",    use: "A* Search",                  reason: "A* = Dijkstra + heuristic, common in games and GPS" },
                            { cond: "Very dense graph (E ≈ V²)",                       use: "Dijkstra O(V²) array-based", reason: "The simple array-based version can outperform heap for dense graphs" },
                            { cond: "Need to detect negative cycles",                  use: "Bellman-Ford",              reason: "Dijkstra cannot detect negative cycles; Bellman-Ford can" },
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
                    <SectionTitle>Dijkstra Algorithm MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">{questions.length} questions covering the algorithm, complexity, correctness, and applications.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "Explain Dijkstra's Algorithm step by step with an example",
                        "Why does Dijkstra fail with negative edge weights?",
                        "What is the difference between Dijkstra and Bellman-Ford?",
                        "What is the difference between Dijkstra and Floyd-Warshall?",
                        "Implement Dijkstra using a Priority Queue in C++",
                        "How do you reconstruct the actual shortest path (not just its cost)?",
                        "What is 'edge relaxation' and why is it central to Dijkstra?",
                        "What data structure does the optimized Dijkstra use and why?",
                        "When should you use BFS instead of Dijkstra?",
                        "Find the cheapest flights within k stops (modified Dijkstra / Bellman-Ford)",
                        "Find the path with maximum minimum edge weight (modified Dijkstra)",
                        "Explain how OSPF uses Dijkstra in network routing",
                    ]} />
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            { num: 743,  title: "Network Delay Time",                    diff: "Medium", tag: "Dijkstra" },
                            { num: 787,  title: "Cheapest Flights Within K Stops",       diff: "Medium", tag: "Modified Dijkstra / BF" },
                            { num: 1631, title: "Path With Minimum Effort",               diff: "Medium", tag: "Dijkstra on Grid" },
                            { num: 778,  title: "Swim in Rising Water",                   diff: "Hard",   tag: "Dijkstra / Binary Search" },
                            { num: 1514, title: "Path with Maximum Probability",          diff: "Medium", tag: "Dijkstra (Max-Heap)" },
                            { num: 505,  title: "The Maze II",                            diff: "Medium", tag: "Dijkstra on Grid" },
                            { num: 1368, title: "Minimum Cost to Make at Least One Valid Path in a Grid", diff: "Hard", tag: "0-1 BFS / Dijkstra" },
                            { num: 882,  title: "Reachable Nodes In Subdivided Graph",    diff: "Hard",   tag: "Dijkstra" },
                            { num: 1976, title: "Number of Ways to Arrive at Destination", diff: "Medium", tag: "Dijkstra + Count" },
                            { num: 2642, title: "Design Graph With Shortest Path Calculator", diff: "Hard", tag: "Dijkstra" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-1.5 py-1.5 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-0.5 sm:gap-3 min-w-0">
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-sm w-6 sm:w-8 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap ${
                                        diff === "Easy"   ? "bg-green-500/20 text-green-400"  :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                        "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-10">
                    <h2 className="text-lg sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-4 sm:mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            "Dijkstra → Single-Source Shortest Path (SSSP)",
                            "Requires non-negative edge weights — use Bellman-Ford for negatives",
                            "Greedy algorithm — finalized nodes are never revisited",
                            "Time: O(V²) with array, O((V+E) log V) with Min-Heap",
                            "Space: O(V + E) for dist[], prev[], and priority queue",
                            "Relaxation: if dist[u] + w(u,v) < dist[v], update dist[v]",
                            "Init: dist[source]=0, all others=∞, prev[all]=NULL",
                            "Use prev[] array to reconstruct the actual shortest path",
                            "Stale PQ entries: skip if popped distance > current dist[]",
                            "Real use: GPS navigation, OSPF routing, game pathfinding",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm leading-4 sm:leading-5">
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

export default Dkst;