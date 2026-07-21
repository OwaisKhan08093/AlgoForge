
import { useState, useRef, useEffect, useCallback } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives
───────────────────────────────────────── */
function SectionTitle({ children }) {
    return <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-4 lg:mb-5">{children}</h2>;
}
function Card({ children, className = "" }) {
    return <div className={`bg-slate-800 p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 min-w-0 ${className}`}>{children}</div>;
}
function CardTitle({ children }) {
    return <h3 className="text-base sm:text-lg lg:text-base sm:text-lg lg:text-2xl font-bold text-cyan-300 mb-2 sm:mb-3 lg:mb-4">{children}</h3>;
}
function NoteBox({ children }) {
    return <div className="bg-yellow-500/10 border border-yellow-500 p-3 sm:p-4 lg:p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl sm:rounded-2xl mb-4 sm:mb-6">{children}</div>;
}
function TipBox({ children }) {
    return <div className="bg-cyan-500/10 border border-cyan-500 p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl">{children}</div>;
}
function BulletList({ items }) {
    return (
        <ul className="list-disc pl-4 sm:pl-6 lg:pl-8 text-slate-300 space-y-1.5 sm:space-y-2 lg:space-y-3 text-[9px] sm:text-xs lg:text-lg leading-relaxed">
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    );
}
function Section({ children, id }) {
    return <div id={id} className="bg-slate-900 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-4 sm:mb-6 lg:mb-10 scroll-mt-20 min-w-0 overflow-hidden">{children}</div>;
}

/* ─────────────────────────────────────────
   Call Stack Visualizer
───────────────────────────────────────── */
function CallStackVisualizer() {
    const frames = [
        { call: "factorial(3)", phase: "call",   result: "3 × factorial(2)", color: "bg-cyan-700 border-cyan-400" },
        { call: "factorial(2)", phase: "call",   result: "2 × factorial(1)", color: "bg-cyan-600 border-cyan-300" },
        { call: "factorial(1)", phase: "call",   result: "1 × factorial(0)", color: "bg-cyan-500 border-cyan-200" },
        { call: "factorial(0)", phase: "base",   result: "returns 1",        color: "bg-green-700 border-green-400" },
    ];
    const [step, setStep] = useState(0);
    const [phase, setPhase] = useState("push");
    const pushFrames = frames.slice(0, step + 1);
    const maxStep = frames.length - 1;
    return (
        <Card>
            <CardTitle>Call Stack — factorial(3)</CardTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
                <div>
                    <p className="text-slate-400 text-sm mb-3">
                        {phase === "push" ? "📥 PUSH phase — calling deeper" : "📤 POP phase — returning values"}
                    </p>
                    <div className="flex flex-col-reverse gap-1 sm:gap-2 min-h-32 sm:min-h-48">
                        {pushFrames.map((f, i) => (
                            <div key={i} className={`border rounded-lg sm:border-2 sm:rounded-xl px-2 sm:px-4 py-2 sm:py-3 transition-all duration-500 ${f.color}`}>
                                <p className="text-white font-mono font-bold text-[8px] sm:text-xs lg:text-sm">{f.call}</p>
                                <p className="text-slate-200 text-[7px] sm:text-[10px] lg:text-xs mt-0.5 sm:mt-1">{f.result}</p>
                                {f.phase === "base" && <span className="text-green-300 text-xs font-bold">← BASE CASE</span>}
                            </div>
                        ))}
                    </div>
                    <p className="text-slate-500 text-xs mt-2 text-center">↑ Stack grows upward (top = most recent call)</p>
                </div>
                <div className="bg-slate-950 rounded-lg sm:rounded-xl p-2.5 sm:p-4 text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-5 lg:leading-7">
                    <p className="text-cyan-400 font-semibold mb-2">Step {step + 1} of {maxStep + 1}:</p>
                    <p className="text-slate-300">{frames[step].call}</p>
                    <p className="text-yellow-300">→ {frames[step].result}</p>
                    {step === maxStep && <p className="text-green-400 mt-2 font-semibold">Base case hit! Now unwinding...</p>}
                </div>
            </div>
            <div className="flex gap-3 mt-4">
                <button onClick={() => { setStep(0); setPhase("push"); }}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-xl text-sm font-bold">Reset</button>
                <button onClick={() => { if (step < maxStep) { setStep(s => s + 1); if (step === maxStep - 1) setPhase("pop"); } }}
                    disabled={step === maxStep}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-4 py-2 rounded-xl text-sm font-bold">
                    Next →
                </button>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Factorial Tree
───────────────────────────────────────── */
function FactorialTree({ n }) {
    function buildTree(val) {
        if (val <= 0) return { label: `fact(0)`, result: "1", isBase: true, children: [] };
        return { label: `fact(${val})`, result: `${val}×fact(${val - 1})`, isBase: false, children: [buildTree(val - 1)] };
    }
    const tree = buildTree(n);
    function TreeNode({ node }) {
        return (
            <div className="flex flex-col items-center">
                <div className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl border sm:border-2 text-[7px] sm:text-[10px] lg:text-xs font-mono font-bold text-center min-w-14 sm:min-w-20
                    ${node.isBase ? "bg-green-700 border-green-400 text-green-100" : "bg-cyan-800 border-cyan-400 text-cyan-100"}`}>
                    <div>{node.label}</div>
                    <div className="text-slate-300 font-normal text-xs mt-0.5">{node.result}</div>
                </div>
                {node.children.length > 0 && (
                    <>
                        <div className="w-px sm:w-0.5 h-3 sm:h-6 bg-cyan-600" />
                        <div className="flex gap-4">
                            {node.children.map((child, i) => (
                                <div key={i} className="flex flex-col items-center"><TreeNode node={child} /></div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        );
    }
    return (
        <div className="overflow-hidden max-w-full">
            <div className="flex justify-center py-2 sm:py-4 scale-[0.78] min-[380px]:scale-90 sm:scale-100 origin-top"><TreeNode node={tree} /></div>
        </div>
    );
}

function InteractiveFactTree() {
    const [n, setN] = useState(4);
    return (
        <Card>
            <CardTitle>Recursive Tree — Interactive Factorial</CardTitle>
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-4 mb-3 sm:mb-4">
                <label className="text-slate-300 text-sm">Select n:</label>
                {[1, 2, 3, 4, 5, 6].map(v => (
                    <button key={v} onClick={() => setN(v)}
                        className={`w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-xs lg:text-sm transition-all
                        ${n === v ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>{v}</button>
                ))}
            </div>
            <div className="flex gap-4 mb-3 text-xs">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-cyan-800 border border-cyan-400 inline-block" /> Recursive call</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-700 border border-green-400 inline-block" /> Base case</span>
            </div>
            <FactorialTree n={n} />
        </Card>
    );
}

/* ═══════════════════════════════════════════════════════════
   FIBONACCI TREE — Pure SVG, perfectly connected edges
   Layout engine: measure subtree widths → position nodes
   → draw edges between exact node centres → render rects
═══════════════════════════════════════════════════════════ */

// Node dimensions & gaps
const FIB_NW = 48, FIB_NH = 22, FIB_VGAP = 30, FIB_HGAP = 4;

function buildFibTree(val, callCount) {
    const isDup = (callCount[`fib(${val})`] || 0) > 1;
    if (val <= 1) return { val, label: `fib(${val})`, isBase: true, isDup, children: [] };
    return {
        val, label: `fib(${val})`, isBase: false, isDup,
        children: [buildFibTree(val - 1, callCount), buildFibTree(val - 2, callCount)],
    };
}

function measureFibTree(node) {
    if (!node.children.length) { node.w = FIB_NW; return; }
    node.children.forEach(measureFibTree);
    const total = node.children.reduce((s, c) => s + c.w, 0) + FIB_HGAP * (node.children.length - 1);
    node.w = Math.max(FIB_NW, total);
}

function positionFibTree(node, x, y) {
    node.x = x; node.y = y;
    if (!node.children.length) return;
    let cx = x - node.w / 2;
    node.children.forEach(child => {
        positionFibTree(child, cx + child.w / 2, y + FIB_NH + FIB_VGAP);
        cx += child.w + FIB_HGAP;
    });
}

function flatFibTree(node, arr = []) {
    arr.push(node);
    node.children.forEach(c => flatFibTree(c, arr));
    return arr;
}

function FibTreeSVG({ n }) {
    // Count duplicates
    const callCount = {};
    function countCalls(v) {
        callCount[`fib(${v})`] = (callCount[`fib(${v})`] || 0) + 1;
        if (v <= 1) return;
        countCalls(v - 1); countCalls(v - 2);
    }
    countCalls(n);

    const root = buildFibTree(n, callCount);
    measureFibTree(root);

    const PAD = 20;
    const svgW = root.w + PAD * 2;
    positionFibTree(root, root.w / 2 + PAD, PAD);

    const allNodes = flatFibTree(root);
    const maxY = Math.max(...allNodes.map(nd => nd.y));
    const svgH = maxY + FIB_NH + PAD + 10;

    // Collect edges: from bottom-centre of parent to top-centre of child
    const edges = [];
    allNodes.forEach(nd => {
        nd.children.forEach(ch => {
            edges.push({
                x1: nd.x, y1: nd.y + FIB_NH,   // bottom centre of parent
                x2: ch.x, y2: ch.y,              // top centre of child
            });
        });
    });

    return (
        <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            width="100%"
            height="auto"
            preserveAspectRatio="xMidYMin meet"
            style={{ display: "block", maxWidth: "100%", overflow: "hidden" }}
        >
            {/* Draw edges FIRST (behind nodes) */}
            {edges.map((e, i) => (
                <line key={i}
                    x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
                    stroke="#64748b" strokeWidth="1.5"
                    strokeLinecap="round"
                />
            ))}

            {/* Draw nodes */}
            {allNodes.map((nd, i) => {
                const rx = nd.x - FIB_NW / 2;
                const ry = nd.y;
                const fill   = nd.isBase ? "#14532d" : nd.isDup ? "#7c2d12" : "#0c4a6e";
                const stroke = nd.isBase ? "#4ade80" : nd.isDup ? "#f97316" : "#22d3ee";
                const text   = nd.isBase ? "#86efac" : nd.isDup ? "#fed7aa" : "#67e8f9";
                return (
                    <g key={i}>
                        <rect x={rx} y={ry}
                            width={FIB_NW} height={FIB_NH}
                            rx="7" ry="7"
                            fill={fill} stroke={stroke} strokeWidth="1.8"
                        />
                        <text
                            x={nd.x} y={ry + FIB_NH / 2 + 4.5}
                            textAnchor="middle"
                            fontSize="5.5" fontFamily="monospace" fontWeight="700"
                            fill={text}
                        >
                            {nd.label}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

function FibVisualizer() {
    const [n, setN] = useState(5);

    // Recount for stats
    const callCount = {};
    function countCalls(v) {
        callCount[`fib(${v})`] = (callCount[`fib(${v})`] || 0) + 1;
        if (v <= 1) return;
        countCalls(v - 1); countCalls(v - 2);
    }
    countCalls(n);
    const totalCalls = Object.values(callCount).reduce((a, b) => a + b, 0);
    const dupCalls   = Object.entries(callCount)
        .filter(([, v]) => v > 1)
        .reduce((a, [, v]) => a + (v - 1), 0);

    return (
        <Card>
            <CardTitle>Fibonacci Recursive Tree — Overlapping Subproblems</CardTitle>

            {/* Selector */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
                <label className="text-slate-300 text-sm">n =</label>
                {[3, 4, 5, 6].map(v => (
                    <button key={v} onClick={() => setN(v)}
                        className={`w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-xs lg:text-sm transition-all
                        ${n === v ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        {v}
                    </button>
                ))}
            </div>

            {/* Legend */}
            <div className="flex gap-2 sm:gap-5 mb-3 sm:mb-4 text-[7px] sm:text-[10px] lg:text-xs flex-wrap">
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded inline-block" style={{ background:"#0c4a6e", border:"1.5px solid #22d3ee" }} />
                    Unique call
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded inline-block" style={{ background:"#7c2d12", border:"1.5px solid #f97316" }} />
                    Duplicate (wasted!)
                </span>
                <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded inline-block" style={{ background:"#14532d", border:"1.5px solid #4ade80" }} />
                    Base case
                </span>
            </div>

            {/* Stats */}
            <div className="flex gap-2 sm:gap-4 mb-4 sm:mb-5 text-[8px] sm:text-xs lg:text-sm">
                <div className="bg-slate-950 rounded-lg sm:rounded-xl px-2 sm:px-4 py-1.5 sm:py-2 text-center">
                    <p className="text-slate-400 text-xs mb-0.5">Total Calls</p>
                    <p className="text-cyan-400 font-bold font-mono text-lg">{totalCalls}</p>
                </div>
                <div className="bg-slate-950 rounded-lg sm:rounded-xl px-2 sm:px-4 py-1.5 sm:py-2 text-center">
                    <p className="text-slate-400 text-xs mb-0.5">Redundant Calls</p>
                    <p className="text-orange-400 font-bold font-mono text-lg">{dupCalls}</p>
                </div>
            </div>

            {/* SVG Tree — horizontally scrollable */}
            <div className="overflow-hidden max-w-full rounded-lg sm:rounded-xl bg-slate-950 p-2 sm:p-4 [&>svg]:w-full [&>svg]:h-auto">
                <FibTreeSVG n={n} />
            </div>
        </Card>
    );
}

/* ═══════════════════════════════════════════════════════════
   TOWER OF HANOI — FULL VISUALIZER (upgraded)
   Replaces old HanoiVisualizer + HanoiTree
═══════════════════════════════════════════════════════════ */

// ── Constants ────────────────────────────────────────────
const HANOI_DISK_COLORS = {
    1: { bg: "bg-cyan-400",   shadow: "shadow-cyan-400/40",   hex: "#22d3ee" },
    2: { bg: "bg-yellow-400", shadow: "shadow-yellow-400/40", hex: "#facc15" },
    3: { bg: "bg-green-400",  shadow: "shadow-green-400/40",  hex: "#4ade80" },
    4: { bg: "bg-purple-400", shadow: "shadow-purple-400/40", hex: "#c084fc" },
    5: { bg: "bg-red-400",    shadow: "shadow-red-400/40",    hex: "#f87171" },
};
const PEG_NAMES = ["A", "B", "C"];

// ── Algorithm — attaches moveNumber to each node ──────────
// moveCounter is an object so it can be mutated across recursion
function generateMoves(n, src, aux, dest, moves = [], tree = null) {
    // moveNumber will be set on base-case nodes and the "move" moment
    const node = {
        label: `hanoi(${n},${src},${aux},${dest})`,
        children: [],
        isBase: n === 1,
        // For leaf (n=1) nodes we'll attach the move number after push
        moveNum: null,
    };
    if (tree) tree.children.push(node);
    if (n === 1) {
        const moveNum = moves.length + 1;   // 1-based
        moves.push({ disk: 1, from: src, to: dest });
        node.moveNum = moveNum;             // annotate leaf with its move #
        node.moveLabel = `${src}→${dest}`; // short label shown under node
        return { moves, node };
    }
    generateMoves(n - 1, src, dest, aux, moves, node);
    const moveNum = moves.length + 1;
    moves.push({ disk: n, from: src, to: dest });
    node.moveNum   = moveNum;
    node.moveLabel = `D${n}: ${src}→${dest}`;
    generateMoves(n - 1, aux, src, dest, moves, node);
    return { moves, node };
}

/* ═══════════════════════════════════════════════════════════
   HANOI RECURSIVE CALL TREE — Pure SVG layout engine
   Each node shows:
     • function call label (top)
     • move number badge + direction (bottom, below node)
   Edges connect exact bottom-centre → top-centre of children.
═══════════════════════════════════════════════════════════ */

// Node box dimensions
const TOH_NW   = 78;  // node width
const TOH_NH   = 22;   // node height
const TOH_BADGE_H = 15; // height of move badge below each node
const TOH_VGAP = 38;   // vertical gap between node bottom and child top (includes badge)
const TOH_HGAP = 4;   // horizontal gap between sibling subtrees

function measureHanoiTree(node) {
    if (!node.children.length) { node.tw = TOH_NW; return; }
    node.children.forEach(measureHanoiTree);
    const total = node.children.reduce((s, c) => s + c.tw, 0) + TOH_HGAP * (node.children.length - 1);
    node.tw = Math.max(TOH_NW, total);
}

function positionHanoiTree(node, x, y) {
    node.x = x; node.y = y;
    if (!node.children.length) return;
    let cx = x - node.tw / 2;
    node.children.forEach(child => {
        positionHanoiTree(child, cx + child.tw / 2, y + TOH_NH + TOH_VGAP);
        cx += child.tw + TOH_HGAP;
    });
}

function flatHanoiTree(node, arr = []) {
    arr.push(node);
    node.children.forEach(c => flatHanoiTree(c, arr));
    return arr;
}

// Move-number badge colour by order (cycles through palette)
const MOVE_BADGE_COLORS = [
    { bg: "#164e63", stroke: "#22d3ee", text: "#67e8f9" },   // cyan
    { bg: "#422006", stroke: "#f59e0b", text: "#fde68a" },   // amber
    { bg: "#14532d", stroke: "#4ade80", text: "#86efac" },   // green
    { bg: "#3b0764", stroke: "#c084fc", text: "#e9d5ff" },   // purple
    { bg: "#7f1d1d", stroke: "#f87171", text: "#fecaca" },   // red
    { bg: "#1e3a5f", stroke: "#60a5fa", text: "#bfdbfe" },   // blue
    { bg: "#3b2300", stroke: "#fb923c", text: "#fed7aa" },   // orange
];

function HanoiRecursiveTree({ root }) {
    if (!root) return null;

    // Deep clone so layout mutations don't affect live state
    const clone = JSON.parse(JSON.stringify(root));
    measureHanoiTree(clone);

    const PAD = 24;
    const svgW = clone.tw + PAD * 2;
    positionHanoiTree(clone, clone.tw / 2 + PAD, PAD);

    const flat = flatHanoiTree(clone);
    const maxY = Math.max(...flat.map(n => n.y));
    // Extra room below last row for badge + some padding
    const svgH = maxY + TOH_NH + TOH_BADGE_H + PAD + 20;

    // Edges: parent bottom-centre → child top-centre
    const edges = [];
    flat.forEach(n => {
        (n.children || []).forEach(c => {
            edges.push({ x1: n.x, y1: n.y + TOH_NH, x2: c.x, y2: c.y });
        });
    });

    return (
        <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            width="100%"
            height="auto"
            preserveAspectRatio="xMidYMin meet"
            style={{ display: "block", maxWidth: "100%", overflow: "hidden" }}
        >
            {/* ── Edges (draw first, behind nodes) ── */}
            {edges.map((e, i) => (
                <line key={i}
                    x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
                    stroke="#475569" strokeWidth="1.5" strokeLinecap="round"
                />
            ))}

            {/* ── Nodes + move badges ── */}
            {flat.map((n, i) => {
                const rx = n.x - TOH_NW / 2;
                const ry = n.y;

                // Node fill/stroke based on type
                const nodeFill   = n.isBase ? "#052e16" : "#0c1a2e";
                const nodeStroke = n.isBase ? "#4ade80" : "#22d3ee";
                const labelColor = n.isBase ? "#4ade80" : "#67e8f9";

                // Move badge (shown for every node that has a moveNum)
                const bci = n.moveNum != null
                    ? MOVE_BADGE_COLORS[(n.moveNum - 1) % MOVE_BADGE_COLORS.length]
                    : null;

                // Badge sits right below the node box, centred on same x
                const badgeY  = ry + TOH_NH + 6;
                const badgeW  = 66;
                const badgeH  = 13;
                const badgeRX = n.x - badgeW / 2;

                return (
                    <g key={i}>
                        {/* Node rectangle */}
                        <rect
                            x={rx} y={ry}
                            width={TOH_NW} height={TOH_NH}
                            rx="7" fill={nodeFill}
                            stroke={nodeStroke} strokeWidth="1.8"
                        />
                        {/* Call label */}
                        <text
                            x={n.x} y={ry + TOH_NH / 2 + 4.5}
                            textAnchor="middle"
                            fontSize="6.2" fontFamily="monospace" fontWeight="700"
                            fill={labelColor}
                        >
                            {n.label}
                        </text>

                        {/* Move-number badge */}
                        {bci && (
                            <g>
                                <rect
                                    x={badgeRX} y={badgeY}
                                    width={badgeW} height={badgeH}
                                    rx="5"
                                    fill={bci.bg} stroke={bci.stroke} strokeWidth="1.4"
                                />
                                {/* Move # circle on left */}
                                <circle
                                    cx={badgeRX + 9} cy={badgeY + badgeH / 2}
                                    r="5"
                                    fill={bci.stroke}
                                />
                                <text
                                    x={badgeRX + 9} y={badgeY + badgeH / 2 + 4}
                                    textAnchor="middle"
                                    fontSize="5.5" fontFamily="monospace" fontWeight="900"
                                    fill="#0f172a"
                                >
                                    {n.moveNum}
                                </text>
                                {/* Move direction label */}
                                <text
                                    x={badgeRX + 39} y={badgeY + badgeH / 2 + 4}
                                    textAnchor="middle"
                                    fontSize="5.5" fontFamily="monospace" fontWeight="700"
                                    fill={bci.text}
                                >
                                    {n.moveLabel}
                                </text>
                            </g>
                        )}
                    </g>
                );
            })}
        </svg>
    );
}

// ── Disk bar ─────────────────────────────────────────────
function DiskBar({ diskNum, totalDisks }) {
    const minW = 28, maxW = 94;
    const widthPct = minW + ((diskNum - 1) / Math.max(totalDisks - 1, 1)) * (maxW - minW);
    const col = HANOI_DISK_COLORS[diskNum];
    return (
        <div className="flex items-center justify-center w-full">
            <div
                className={`h-3.5 sm:h-5 lg:h-6 rounded-md sm:rounded-lg ${col.bg} shadow-lg ${col.shadow}
                    transition-all duration-300 flex items-center justify-center`}
                style={{ width: `${widthPct}%`, minWidth: 28 }}
            >
                <span className="text-slate-900 text-xs font-bold select-none">{diskNum}</span>
            </div>
        </div>
    );
}

// ── Peg component ────────────────────────────────────────
function HanoiPeg({ name, disks, totalDisks, isActive }) {
    return (
        <div className="flex flex-col items-center flex-1 min-w-0">
            <div className={`mb-2 text-xs font-bold tracking-widest px-3 py-1 rounded-full
                ${isActive ? "bg-cyan-500/20 text-cyan-400 ring-1 ring-cyan-500/40" : "text-slate-400"}`}>
                Peg {name}
            </div>
            <div className="relative flex flex-col-reverse items-center w-full h-[82px] sm:h-[130px] lg:h-[170px]">
                {/* Vertical pole — visible on Peg A, B and C on every device */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-1 sm:w-1.5 lg:w-2 h-[62px] sm:h-[105px] lg:h-[145px] bg-slate-500 rounded-t-full z-0" />

                {/* Peg base */}
                <div className="absolute bottom-0 w-4/5 h-3 bg-slate-600 rounded-full z-10" />

                {disks.map((d, idx) => (
                    <div
                        key={d}
                        className="absolute w-full flex items-center justify-center z-20"
                        style={{
                            bottom:
                                typeof window !== "undefined" && window.innerWidth >= 1024
                                    ? 12 + idx * 30
                                    : typeof window !== "undefined" && window.innerWidth >= 640
                                    ? 10 + idx * 25
                                    : 7 + idx * 18,
                            transition: "bottom 0.5s cubic-bezier(.4,0,.2,1)",
                        }}
                    >
                        <DiskBar diskNum={d} totalDisks={totalDisks} />
                    </div>
                ))}
            </div>
            <div className="mt-1 text-xs text-slate-500">{disks.length} disk{disks.length !== 1 ? "s" : ""}</div>
        </div>
    );
}

// ── Live call stack ──────────────────────────────────────
function HanoiCallStack({ stack }) {
    return (
        <div className="space-y-1">
            {stack.length === 0 && (
                <div className="text-slate-500 text-xs text-center py-2">Stack empty — press Next or Auto Play</div>
            )}
            {[...stack].reverse().map((frame, i) => (
                <div key={i}
                    className={`px-3 py-1.5 rounded text-xs font-mono flex items-center justify-between
                        ${i === 0
                            ? "bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/30"
                            : "bg-slate-700/60 text-slate-400"}`}>
                    <span>{frame.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full
                        ${i === 0 ? "bg-cyan-500/20 text-cyan-400" : "bg-slate-600 text-slate-500"}`}>
                        {i === 0 ? "active" : `frame ${frame.depth}`}
                    </span>
                </div>
            ))}
        </div>
    );
}

// ── Main Hanoi Visualizer ────────────────────────────────
function TowerOfHanoiVisualizer() {
    const [numDisks, setNumDisks] = useState(3);
    const [moves, setMoves] = useState([]);
    const [treeRoot, setTreeRoot] = useState(null);
    const [currentMoveIdx, setCurrentMoveIdx] = useState(-1);
    const [pegs, setPegs] = useState({ A: [], B: [], C: [] });
    const [isPlaying, setIsPlaying] = useState(false);
    const [animState, setAnimState] = useState(null);
    const [callStack, setCallStack] = useState([]);
    const [codeTab, setCodeTab] = useState("c");
    const moveListRef = useRef(null);
    const autoPlayRef = useRef(null);

    const initPegs = useCallback((n) => {
        const p = { A: [], B: [], C: [] };
        for (let d = n; d >= 1; d--) p["A"].push(d);
        return p;
    }, []);

    const reset = useCallback(() => {
        clearTimeout(autoPlayRef.current);
        setIsPlaying(false);
        setCurrentMoveIdx(-1);
        setAnimState(null);
        setCallStack([]);
        setPegs(initPegs(numDisks));
        const root = { label: `hanoi(${numDisks},A,B,C)`, children: [], isBase: numDisks === 1 };
        const { moves: m } = generateMoves(numDisks, "A", "B", "C", [], root);
        setMoves(m);
        setTreeRoot(root);
    }, [numDisks, initPegs]);

    useEffect(() => { reset(); }, [reset]);

    const applyMove = useCallback((idx, currentPegs) => {
        if (idx < 0 || idx >= moves.length) return currentPegs;
        const { disk, from, to } = moves[idx];
        const next = { A: [...currentPegs.A], B: [...currentPegs.B], C: [...currentPegs.C] };
        next[from] = next[from].filter((d) => d !== disk);
        next[to] = [...next[to], disk];
        return next;
    }, [moves]);

    const stepForward = useCallback(() => {
        const nextIdx = currentMoveIdx + 1;
        if (nextIdx >= moves.length) { setIsPlaying(false); return; }
        const move = moves[nextIdx];
        setAnimState({ disk: move.disk, from: move.from, to: move.to, phase: "lift" });
        setCallStack((prev) => [
            { label: `move(disk ${move.disk}: ${move.from}→${move.to})`, depth: nextIdx },
            ...prev.slice(0, 5),
        ]);
        setTimeout(() => {
            setAnimState((s) => s && { ...s, phase: "move" });
            setTimeout(() => {
                setAnimState((s) => s && { ...s, phase: "drop" });
                setPegs((p) => applyMove(nextIdx, p));
                setCurrentMoveIdx(nextIdx);
                setTimeout(() => {
                    setAnimState(null);
                    setCallStack((prev) => prev.slice(1));
                }, 300);
            }, 350);
        }, 250);
    }, [currentMoveIdx, moves, applyMove]);

    useEffect(() => {
        if (!isPlaying) { clearTimeout(autoPlayRef.current); return; }
        if (currentMoveIdx >= moves.length - 1) { setIsPlaying(false); return; }
        autoPlayRef.current = setTimeout(() => stepForward(), 900);
        return () => clearTimeout(autoPlayRef.current);
    }, [isPlaying, currentMoveIdx, moves.length, stepForward]);

    useEffect(() => {
        if (moveListRef.current && currentMoveIdx >= 0) {
            const el = moveListRef.current.querySelector(`[data-idx="${currentMoveIdx}"]`);
            el?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
    }, [currentMoveIdx]);

    const totalMoves = Math.pow(2, numDisks) - 1;
    const remaining = totalMoves - (currentMoveIdx + 1);
    const nextMove = moves[currentMoveIdx + 1];
    const activePegs = animState ? new Set([animState.from, animState.to]) : new Set();

    return (
        <div className="space-y-2 sm:space-y-4">
            {/* ── Controls ── */}
            <div className="bg-slate-800 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 border border-slate-700">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
                    <div className="flex items-center gap-2">
                        <label className="text-xs text-slate-400 font-medium whitespace-nowrap">Disks:</label>
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((n) => (
                                <button key={n} onClick={() => setNumDisks(n)}
                                    className={`w-8 h-8 rounded-lg text-sm font-bold transition-all duration-200
                                        ${numDisks === n
                                            ? "bg-cyan-500 text-slate-900 shadow-lg shadow-cyan-500/30 scale-105"
                                            : "bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-white"}`}>
                                    {n}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-4 gap-1 sm:flex sm:gap-2 ml-auto">
                        {[
                            { label: "Start",    icon: "▶", action: reset,                             color: "cyan" },
                            { label: "Next",     icon: "⏭", action: stepForward,                       color: "blue",
                              disabled: isPlaying || currentMoveIdx >= moves.length - 1 || animState },
                            { label: isPlaying ? "Pause" : "Auto Play", icon: isPlaying ? "⏸" : "⏩",
                              action: () => setIsPlaying(p => !p), color: "violet",
                              disabled: currentMoveIdx >= moves.length - 1 || animState },
                            { label: "Reset",    icon: "↺", action: reset,                             color: "slate" },
                        ].map(({ label, icon, action, color, disabled }) => (
                            <button key={label} onClick={action} disabled={!!disabled}
                                className={`flex items-center justify-center gap-0.5 sm:gap-1.5 px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg text-[7px] sm:text-xs font-medium
                                    transition-all duration-200 active:scale-95
                                    disabled:opacity-40 disabled:cursor-not-allowed
                                    ${color === "cyan"   ? "bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 ring-1 ring-cyan-500/30" :
                                      color === "blue"   ? "bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 ring-1 ring-blue-500/30" :
                                      color === "violet" ? "bg-violet-500/20 text-violet-400 hover:bg-violet-500/30 ring-1 ring-violet-500/30" :
                                                           "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                                <span>{icon}</span>{label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Two-column layout ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-1.5 sm:gap-3">

                {/* LEFT */}
                <div className="lg:col-span-2 space-y-2 sm:space-y-4">
                    {/* Progress */}
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-400">Move</span>
                        <span className="text-lg font-bold text-white font-mono">{currentMoveIdx + 1}</span>
                        <span className="text-xs text-slate-500">of</span>
                        <span className="text-lg font-bold text-cyan-400 font-mono">{totalMoves}</span>
                        <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                                style={{ width: `${totalMoves > 0 ? ((currentMoveIdx + 1) / totalMoves) * 100 : 0}%` }} />
                        </div>
                        <span className="text-xs text-slate-500 font-mono">
                            {totalMoves > 0 ? Math.round(((currentMoveIdx + 1) / totalMoves) * 100) : 0}%
                        </span>
                    </div>

                    {/* Pegs */}
                    <div className="bg-slate-950 rounded-xl sm:rounded-2xl border border-slate-700 p-2 sm:p-4 lg:p-3">
                        <div className="flex gap-1 sm:gap-3 justify-around">
                            {PEG_NAMES.map((name) => (
                                <HanoiPeg key={name} name={name}
                                    disks={pegs[name]}
                                    totalDisks={numDisks}
                                    isActive={activePegs.has(name)} />
                            ))}
                        </div>
                    </div>

                    {/* Current action */}
                    <div className={`bg-slate-800 rounded-xl sm:rounded-2xl border p-2.5 sm:p-4 transition-all duration-300
                        ${animState ? "border-cyan-500/50 shadow-lg shadow-cyan-500/10" : "border-slate-700"}`}>
                        <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-3">Currently Moving</h3>
                        {animState || nextMove ? (() => {
                            const m = animState || nextMove;
                            const col = HANOI_DISK_COLORS[m.disk];
                            return (
                                <div className="flex items-center gap-4 flex-wrap">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-8 h-8 rounded-lg ${col.bg} flex items-center justify-center
                                            text-slate-900 font-bold text-sm shadow-lg ${col.shadow}`}>
                                            {m.disk}
                                        </div>
                                        <div>
                                            <div className="text-xs text-slate-400">Disk</div>
                                            <div className="text-white font-bold">#{m.disk}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="text-center">
                                            <div className="text-xs text-slate-400">From</div>
                                            <div className="text-[10px] sm:text-base lg:text-xl font-bold text-slate-300">Peg {m.from}</div>
                                        </div>
                                        <div className="text-cyan-400 text-xl">→</div>
                                        <div className="text-center">
                                            <div className="text-xs text-slate-400">To</div>
                                            <div className="text-[10px] sm:text-base lg:text-xl font-bold text-cyan-400">Peg {m.to}</div>
                                        </div>
                                    </div>
                                    {animState && (
                                        <div className="ml-auto">
                                            <span className={`text-xs px-2 py-1 rounded-full font-medium
                                                ${animState.phase === "lift" ? "bg-yellow-500/20 text-yellow-400" :
                                                  animState.phase === "move" ? "bg-cyan-500/20 text-cyan-400" :
                                                  "bg-green-500/20 text-green-400"}`}>
                                                {animState.phase === "lift" ? "⬆ Lifting" :
                                                 animState.phase === "move" ? "→ Moving" : "⬇ Placing"}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            );
                        })() : currentMoveIdx >= moves.length - 1 && moves.length > 0 ? (
                            <div className="flex items-center gap-2 text-green-400">
                                <span className="text-xl">✓</span>
                                <span className="font-medium">All disks moved successfully!</span>
                            </div>
                        ) : (
                            <div className="text-slate-500 text-sm">Press Start or Next Move to begin</div>
                        )}
                    </div>

                    {/* Live call stack */}
                    <div className="bg-slate-800 rounded-xl sm:rounded-2xl border border-slate-700 p-2.5 sm:p-4">
                        <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-3">
                            Live Call Stack
                            <span className="ml-2 text-cyan-400 font-mono">(depth: {callStack.length})</span>
                        </h3>
                        <HanoiCallStack stack={callStack} />
                    </div>
                </div>

                {/* RIGHT */}
                <div className="space-y-2 sm:space-y-4">
                    {/* Stats */}
                    <div className="bg-slate-800 rounded-xl sm:rounded-2xl border border-slate-700 p-2.5 sm:p-4">
                        <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-3">Statistics</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { label: "Disks",     value: numDisks,          color: "text-cyan-400" },
                                { label: "Total",     value: totalMoves,        color: "text-yellow-400" },
                                { label: "Done",      value: currentMoveIdx+1,  color: "text-green-400" },
                                { label: "Left",      value: remaining,         color: "text-red-400" },
                            ].map(({ label, value, color }) => (
                                <div key={label} className="bg-slate-900 rounded-xl p-3">
                                    <div className="text-xs text-slate-400 mb-1">{label}</div>
                                    <div className={`text-sm sm:text-xl lg:text-2xl font-bold font-mono ${color}`}>{value}</div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 bg-slate-900 rounded-xl p-3 text-center">
                            <span className="text-xs text-slate-400">Formula: </span>
                            <span className="text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm font-mono text-cyan-400">2^{numDisks} − 1 = </span>
                            <span className="text-sm font-bold text-white">{totalMoves}</span>
                        </div>
                    </div>

                    {/* Move history */}
                    <div className="bg-slate-800 rounded-xl sm:rounded-2xl border border-slate-700 p-2.5 sm:p-4">
                        <h3 className="text-xs text-slate-500 uppercase tracking-wider mb-3">Move History</h3>
                        <div ref={moveListRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1 max-w-full overflow-hidden">
                            {moves.map((m, i) => {
                                const state = i < currentMoveIdx ? "done"
                                    : i === currentMoveIdx ? "current" : "pending";
                                const col = HANOI_DISK_COLORS[m.disk];
                                return (
                                    <div key={i} data-idx={i}
                                        className={`flex items-center gap-1 px-1.5 py-1 rounded-md text-[6px] sm:text-[9px] lg:text-xs transition-all min-w-0
                                            ${state === "done"    ? "bg-green-500/5 text-green-400" :
                                              state === "current" ? "bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/30" :
                                                                    "text-slate-500"}`}>
                                        <span className="font-mono w-4 text-right text-slate-600 shrink-0">{i + 1}</span>
                                        <div className={`w-3 h-3 rounded ${col.bg} shrink-0`} />
                                        <span>Disk {m.disk}</span>
                                        <span className="text-slate-600">from</span>
                                        <span className="font-bold">{m.from}</span>
                                        <span className="text-slate-600">to</span>
                                        <span className={`font-bold ${state === "current" ? "text-cyan-400" : ""}`}>{m.to}</span>
                                        {state === "done" && <span className="ml-auto">✓</span>}
                                        {state === "current" && <span className="ml-auto text-cyan-400">▶</span>}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Recursive Call Tree ── */}
            <div className="bg-slate-800 rounded-xl sm:rounded-2xl border border-slate-700 p-2.5 sm:p-4">
                <h3 className="text-sm font-semibold text-white mb-1">Recursive Call Tree</h3>
                <p className="text-xs text-slate-400 mb-4">
                    <span className="text-cyan-400 font-mono">Cyan</span> = internal nodes ·&nbsp;
                    <span className="text-green-400 font-mono">Green</span> = base cases (n=1)
                </p>
                <div className="w-full max-w-full overflow-hidden flex justify-center
                    [&>svg]:block [&>svg]:w-full [&>svg]:h-auto [&>svg]:max-w-full
                    lg:[&>svg]:w-[68%] xl:[&>svg]:w-[60%] 2xl:[&>svg]:w-[55%]">
                    <HanoiRecursiveTree root={treeRoot} />
                </div>
            </div>

            {/* ── Code Tabs ── */}
            <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
                <div className="flex border-b border-slate-700">
                    {[{ id: "c", label: "C Code" }, { id: "cpp", label: "C++ Code" }].map(({ id, label }) => (
                        <button key={id} onClick={() => setCodeTab(id)}
                            className={`px-5 py-3 text-sm font-medium transition-colors
                                ${codeTab === id
                                    ? "text-cyan-400 border-b-2 border-cyan-400 bg-cyan-500/5"
                                    : "text-slate-400 hover:text-slate-200"}`}>
                            {label}
                        </button>
                    ))}
                </div>
                <div className="p-4">
                    {codeTab === "c" && (
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 rounded-xl p-4 text-xs text-slate-300 overflow-hidden max-w-full whitespace-pre-wrap break-words
                            border border-slate-700 leading-relaxed font-mono">{`#include <stdio.h>

int moveCount = 0;

void hanoi(int n, char src, char aux, char dest) {
    if (n == 1) {
        moveCount++;
        printf("Move %2d: Disk 1  [%c] --> [%c]\\n", moveCount, src, dest);
        return;
    }
    hanoi(n - 1, src, dest, aux);
    moveCount++;
    printf("Move %2d: Disk %d  [%c] --> [%c]\\n", moveCount, n, src, dest);
    hanoi(n - 1, aux, src, dest);
}

int main(void) {
    int n = 3;
    printf("Tower of Hanoi — %d disks\\n", n);
    printf("Minimum moves required: %d\\n\\n", (1 << n) - 1);
    hanoi(n, 'A', 'B', 'C');
    printf("\\nTotal moves: %d\\n", moveCount);
    return 0;
}
/* Output (n=3):
   Move  1: Disk 1  [A] --> [C]
   Move  2: Disk 2  [A] --> [B]
   Move  3: Disk 1  [C] --> [B]
   Move  4: Disk 3  [A] --> [C]
   Move  5: Disk 1  [B] --> [A]
   Move  6: Disk 2  [B] --> [C]
   Move  7: Disk 1  [A] --> [C]
   Total moves: 7 */`}</pre>
                    )}
                    {codeTab === "cpp" && (
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 rounded-xl p-4 text-xs text-slate-300 overflow-hidden max-w-full whitespace-pre-wrap break-words
                            border border-slate-700 leading-relaxed font-mono">{`#include <iostream>
#include <cmath>
using namespace std;

class TowerOfHanoi {
    int moveCount = 0;
public:
    void solve(int n, const string& src,
               const string& aux,
               const string& dest,
               int depth = 0) {
        string indent(depth * 2, ' ');
        if (n == 1) {
            cout << indent << "Move " << ++moveCount
                 << ": Disk 1  [" << src << "] --> [" << dest << "]\\n";
            return;
        }
        solve(n - 1, src, dest, aux, depth + 1);
        cout << indent << "Move " << ++moveCount
             << ": Disk " << n << "  [" << src << "] --> [" << dest << "]\\n";
        solve(n - 1, aux, src, dest, depth + 1);
    }
    int getMoveCount() const { return moveCount; }
};

int main() {
    int n = 3;
    TowerOfHanoi solver;
    cout << "Tower of Hanoi — " << n << " disks\\n";
    cout << "Minimum moves: " << (int(pow(2, n)) - 1) << "\\n\\n";
    solver.solve(n, "A", "B", "C");
    cout << "\\nTotal moves: " << solver.getMoveCount() << "\\n";
}`}</pre>
                    )}
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────
   Quiz — 30 AKTU / GATE questions
───────────────────────────────────────── */
const questions = [
    { question: "What is the base case in recursion?",
      options: ["The first recursive call", "The condition that stops recursion", "The function that calls another function", "The deepest call on the stack"],
      answer: "The condition that stops recursion",
      explanation: "The base case is the condition under which the function stops calling itself — without it, recursion is infinite and causes a stack overflow." },
    { question: "What happens if a recursive function has no base case?",
      options: ["It returns 0", "It returns null", "Stack overflow occurs", "It runs exactly once"],
      answer: "Stack overflow occurs",
      explanation: "Without a base case, the function keeps calling itself indefinitely, exhausting the call stack memory, causing a stack overflow (segmentation fault in C)." },
    { question: "Which of the following is NOT a required component of a correct recursive function?",
      options: ["Base case", "Recursive case", "Reduction towards base case", "A loop inside the function"],
      answer: "A loop inside the function",
      explanation: "A recursive function needs a base case, a recursive case, and progress toward the base case. Loops are NOT required — they are an iterative concept." },
    { question: "In head recursion, processing happens:",
      options: ["Before the recursive call", "After the recursive call (on the way back up)", "During the call", "At the base case"],
      answer: "After the recursive call (on the way back up)",
      explanation: "Head recursion makes the recursive call first, then processes. So the actual work happens during the unwinding/return phase — on the way back up the call stack." },
    { question: "In tail recursion, the recursive call is:",
      options: ["The first statement", "Inside a loop", "The very last operation before returning", "Inside an if-else block"],
      answer: "The very last operation before returning",
      explanation: "Tail recursion means no pending operation after the recursive call. This allows the compiler to optimize it into a loop (Tail Call Optimization) — O(1) stack space." },
    { question: "Which recursion type is most compiler-friendly for optimization (TCO)?",
      options: ["Head Recursion", "Tree Recursion", "Nested Recursion", "Tail Recursion"],
      answer: "Tail Recursion",
      explanation: "Tail Call Optimization (TCO) lets the compiler reuse the current stack frame for a tail recursive call — converting recursion to iteration with O(1) space." },
    { question: "Tree recursion means a function:",
      options: ["Only works on tree data structures", "Makes more than one recursive call per invocation", "Has a tree as a parameter", "Is tail recursive"],
      answer: "Makes more than one recursive call per invocation",
      explanation: "Tree recursion occurs when a function calls itself more than once per invocation, creating a tree-shaped call pattern. Fibonacci is the classic example." },
    { question: "In indirect (mutual) recursion, function A calls function B, and:",
      options: ["B calls C which calls A", "B returns immediately", "B calls A back", "A calls itself too"],
      answer: "B calls A back",
      explanation: "In indirect recursion, A calls B and B calls back A — they alternate until a base case is reached. This is also called mutual recursion." },
    { question: "What is the space complexity of a normal recursive factorial(n)?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answer: "O(n)",
      explanation: "Each call to factorial(n) adds a frame to the call stack. For factorial(n), there are n frames before hitting the base case — O(n) stack space." },
    { question: "What is the time complexity of naive recursive Fibonacci?",
      options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n log n)"],
      answer: "O(2ⁿ)",
      explanation: "Each call to fib(n) makes two more calls — creating an exponential tree of calls. Total calls ≈ 2ⁿ." },
    { question: "What is the time complexity of Fibonacci with memoization?",
      options: ["O(2ⁿ)", "O(n²)", "O(n log n)", "O(n)"],
      answer: "O(n)",
      explanation: "With memoization, each unique sub-problem fib(0)…fib(n) is computed exactly once. Total unique calls = n+1 → O(n) time." },
    { question: "What is the space complexity of tail-recursive factorial after TCO by the compiler?",
      options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
      answer: "O(1)",
      explanation: "After Tail Call Optimization, the compiler reuses a single stack frame for each tail call — constant O(1) stack space, equivalent to a loop." },
    { question: "What is the time complexity of recursive binary search?",
      options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
      answer: "O(log n)",
      explanation: "Each recursive call halves the search space, so the depth of recursion is log₂(n). Time complexity = O(log n)." },
    { question: "What is the space complexity of recursive binary search on an array of n elements?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answer: "O(log n)",
      explanation: "Each recursive call adds one frame to the call stack. The maximum recursion depth is log₂(n) (halving each time), so space = O(log n)." },
    { question: "What is the minimum number of moves to solve Tower of Hanoi for n=4 disks?",
      options: ["7", "15", "8", "16"],
      answer: "15",
      explanation: "Minimum moves = 2ⁿ − 1 = 2⁴ − 1 = 16 − 1 = 15." },
    { question: "What is the time complexity of the Tower of Hanoi algorithm for n disks?",
      options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n log n)"],
      answer: "O(2ⁿ)",
      explanation: "T(n) = 2T(n−1) + 1 solves to T(n) = 2ⁿ − 1, so time complexity = O(2ⁿ)." },
    { question: "What is the space complexity (recursion depth) of Tower of Hanoi for n disks?",
      options: ["O(2ⁿ)", "O(n²)", "O(n)", "O(log n)"],
      answer: "O(n)",
      explanation: "The maximum depth of the call stack is n — one level for each disk — so space complexity = O(n)." },
    { question: "In Tower of Hanoi, which disk is moved in the base case (n=1)?",
      options: ["The largest disk", "The bottom disk", "The topmost/smallest disk", "Any random disk"],
      answer: "The topmost/smallest disk",
      explanation: "The base case moves the topmost (smallest remaining) disk directly from source to destination. Only the TOP disk of a peg can ever be moved." },
    { question: "How many total recursive FUNCTION CALLS are made by hanoi(n, A, C, B)?",
      options: ["2ⁿ − 1", "2ⁿ", "2ⁿ⁺¹ − 1", "n²"],
      answer: "2ⁿ⁺¹ − 1",
      explanation: "Total calls = 2ⁿ⁺¹ − 1. Disk moves = 2ⁿ − 1. These are different: the total includes all recursive calls including the base cases." },
    { question: "If Tower of Hanoi with 64 disks is solved at 1 move per second, approximate time needed:",
      options: ["~585 million years", "~585 billion years", "~5.8 billion years", "~58 trillion years"],
      answer: "~585 billion years",
      explanation: "2⁶⁴ − 1 ≈ 1.84 × 10¹⁹ seconds ≈ 585 billion years. This is a famous illustration of exponential growth." },
    { question: "Memoization in recursion means:",
      options: ["Using memory addresses", "Caching results of subproblems to avoid recomputation", "Writing recursive code in memory", "Allocating stack space manually"],
      answer: "Caching results of subproblems to avoid recomputation",
      explanation: "Memoization stores results of function calls. If the same call occurs again, the cached result is returned — reduces fib from O(2ⁿ) to O(n)." },
    { question: "Memoization is the technique used in which paradigm?",
      options: ["Greedy", "Top-down Dynamic Programming", "Bottom-up Dynamic Programming", "Divide and Conquer"],
      answer: "Top-down Dynamic Programming",
      explanation: "Memoization = top-down DP. It starts from the original problem, recurses down, and caches results. Bottom-up DP (tabulation) fills a table iteratively." },
    { question: "The overlapping subproblems property is seen in which classic recursion example?",
      options: ["Binary Search", "Factorial", "Fibonacci", "Sum of Digits"],
      answer: "Fibonacci",
      explanation: "Fibonacci has overlapping subproblems — fib(3) is computed multiple times when computing fib(5) naively. This makes it a candidate for memoization/DP." },
    { question: "The recurrence T(n) = T(n−1) + O(1) solves to:",
      options: ["O(log n)", "O(n)", "O(n²)", "O(2ⁿ)"],
      answer: "O(n)",
      explanation: "T(n) = T(n−1) + c, unrolled: T(n) = c×n + T(0) = O(n). This is the complexity of linear recursion like factorial." },
    { question: "The recurrence T(n) = 2T(n/2) + O(n) solves to (Master Theorem):",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
      answer: "O(n log n)",
      explanation: "By Master Theorem Case 2: a=2, b=2, f(n)=O(n), log_b(a)=1 = degree of f(n) → T(n) = O(n log n). This is merge sort's complexity." },
    { question: "The recurrence T(n) = T(n/2) + O(1) solves to (Master Theorem):",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answer: "O(log n)",
      explanation: "By Master Theorem Case 2: a=1, b=2, f(n)=O(1), log_b(a)=0 = degree of f(n) → T(n) = O(log n). This is binary search's complexity." },
    { question: "What does the accumulator parameter do in tail-recursive factorial factTail(n, acc)?",
      options: ["Acts as a loop counter", "Tracks stack depth", "Carries the partial result so no pending computation remains", "Stores the base case value"],
      answer: "Carries the partial result so no pending computation remains",
      explanation: "The accumulator carries the running result forward, so after the recursive call there is nothing left to compute — enabling TCO and O(1) space." },
    { question: "Which of the following problems has NO simpler iterative solution than its recursive one?",
      options: ["Factorial", "Fibonacci", "Tower of Hanoi", "Binary Search"],
      answer: "Tower of Hanoi",
      explanation: "Tower of Hanoi's recursive solution is elegantly simple. An equivalent iterative solution requires an explicit stack and is far more complex to implement." },
    { question: "For the McCarthy 91 function, what does mcCarthy91(99) return?",
      options: ["89", "90", "91", "99"],
      answer: "91",
      explanation: "The McCarthy 91 function returns 91 for all n ≤ 100, regardless of the input. It is a classic example of nested recursion." },
    { question: "What causes a stack overflow in recursion?",
      options: ["Too many return statements", "Missing or wrong base case", "Using a loop inside a function", "Using global variables"],
      answer: "Missing or wrong base case",
      explanation: "Without a correct base case, recursion never terminates. The call stack keeps growing until it exceeds its memory limit — causing a stack overflow." },
];

function Quiz() {
    const [current, setCurrent] = useState(0);
    const [score, setScore]     = useState(0);
    const [selected, setSelected] = useState(null);
    const [done, setDone]       = useState(false);
    const q = questions[current];
    const choose = (opt) => { if (selected) return; setSelected(opt); if (opt === q.answer) setScore(s => s + 1); };
    const next = () => { setSelected(null); if (current + 1 < questions.length) setCurrent(c => c + 1); else setDone(true); };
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
                <button onClick={restart} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-8 py-3 rounded-xl font-bold text-lg transition-all">Restart Quiz</button>
            </div>
        );
    }

    const categories = [
        "Basics","Basics","Basics","Basics","Basics","Basics","Basics","Basics",
        "Complexity","Complexity","Complexity","Complexity","Complexity","Complexity",
        "Hanoi","Hanoi","Hanoi","Hanoi","Hanoi","Hanoi",
        "Memoization","Memoization","Memoization",
        "Recurrence","Recurrence","Recurrence","Recurrence",
        "AKTU/GATE","AKTU/GATE","AKTU/GATE",
    ];
    const catColors = {
        "Basics":      "bg-cyan-500/20 text-cyan-400",
        "Complexity":  "bg-yellow-500/20 text-yellow-400",
        "Hanoi":       "bg-purple-500/20 text-purple-400",
        "Memoization": "bg-green-500/20 text-green-400",
        "Recurrence":  "bg-orange-500/20 text-orange-400",
        "AKTU/GATE":   "bg-red-500/20 text-red-400",
    };
    const cat = categories[current] || "Basics";

    return (
        <div>
            <div className="flex items-center gap-2 sm:gap-4 mb-3 sm:mb-6">
                <div className="flex-1 bg-slate-800 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full transition-all duration-500" style={{ width: `${(current / questions.length) * 100}%` }} />
                </div>
                <span className="text-slate-400 text-sm whitespace-nowrap">{current + 1} / {questions.length}</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-3 mb-3 sm:mb-4">
                <p className="text-sm text-cyan-400 font-semibold tracking-wide uppercase">Question {current + 1}</p>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${catColors[cat]}`}>{cat}</span>
            </div>
            <h3 className="text-xs sm:text-sm lg:text-xl text-white mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">{q.question}</h3>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-3 mb-3 sm:mb-4">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm font-medium leading-snug ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
                            <span className="text-slate-500 mr-1 sm:mr-2 lg:mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>{opt}
                        </button>
                    );
                })}
            </div>
            {selected && (
                <div className="bg-slate-950 border border-slate-700 rounded-lg sm:rounded-xl p-2.5 sm:p-4 mb-4 sm:mb-5">
                    <p className="text-[8px] sm:text-xs lg:text-sm text-slate-400 leading-4 sm:leading-5 lg:leading-6">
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
export default function Recursion() {
    return (
        <div className="bg-slate-950 min-h-screen text-white  max-w-full">
            <Navbar />
            <div className="w-full max-w-none px-3 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-6 sm:mb-9 lg:mb-14">
                    <p className="text-cyan-500 text-[9px] sm:text-xs lg:text-sm font-semibold tracking-widest uppercase mb-2 sm:mb-3">Programming Concepts</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 lg:mb-6">Recursion</h1>
                    <p className="text-[11px] sm:text-sm lg:text-xl text-slate-300 leading-5 sm:leading-6 lg:leading-9 max-w-3xl">
                        A function that <span className="text-cyan-400 font-semibold">calls itself</span> to solve a
                        smaller version of the same problem. Every recursive solution has a
                        <span className="text-cyan-400 font-semibold"> Base Case</span> (stop condition) and a
                        <span className="text-cyan-400 font-semibold"> Recursive Case</span> (smaller subproblem).
                    </p>
                    <div className="grid grid-cols-2 sm:flex gap-1.5 sm:gap-3 lg:gap-4 mt-4 sm:mt-6">
                        {["🪆 Russian Nesting Dolls", "🪞 Mirrors facing each other", "📁 Folders inside folders", "🔢 Factorial: n × (n-1)!"].map(a => (
                            <span key={a} className="bg-slate-800 border border-slate-600 text-slate-300 px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">{a}</span>
                        ))}
                    </div>
                </div>

                {/* DEFINITION */}
                <Section id="definition">
                    <SectionTitle>Definition & How Recursion Works</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Recursion is a technique where a function solves a problem by reducing it to a smaller instance of the same problem.
                        The function keeps calling itself with smaller inputs until it reaches the <span className="text-cyan-400 font-semibold">base case</span>.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 mb-6">
                        {[
                            { term: "Base Case",      color: "text-green-400",  desc: "The condition that stops recursion. Without it, infinite recursion occurs → Stack Overflow." },
                            { term: "Recursive Case", color: "text-cyan-400",   desc: "The part where the function calls itself with a smaller/simpler input." },
                            { term: "Call Phase",     color: "text-yellow-300", desc: "Going deeper — each call is pushed onto the call stack." },
                            { term: "Return Phase",   color: "text-purple-400", desc: "Coming back up — results are returned and frames are popped off the stack." },
                        ].map(({ term, color, desc }) => (
                            <div key={term} className="bg-slate-800 rounded-2xl p-4">
                                <p className={`font-bold text-lg mb-1 ${color}`}>{term}</p>
                                <p className="text-slate-300 text-sm leading-6">{desc}</p>
                            </div>
                        ))}
                    </div>
                    <CallStackVisualizer />
                    <Card>
                        <CardTitle>Basic Structure of a Recursive Function</CardTitle>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`void recursiveFunction(int n) {
    // BASE CASE — must exist to stop recursion
    if (n == 0) {
        printf("Base case reached\\n");
        return;
    }
    // RECURSIVE CASE — call with smaller input
    printf("Calling with n = %d\\n", n);
    recursiveFunction(n - 1);  // smaller subproblem
}`}
                        </pre>
                    </Card>
                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">⚠ Stack Overflow</h3>
                        <p className="text-slate-300 leading-7">
                            Each recursive call adds a <span className="text-cyan-400 font-semibold">stack frame</span> to the call stack.
                            If recursion is too deep (missing base case or very large n), the stack runs out of memory →
                            <span className="text-red-400 font-semibold"> Stack Overflow error</span>.
                            Default stack size is typically 1MB–8MB, allowing ~10,000–100,000 frames.
                        </p>
                    </NoteBox>
                </Section>

                {/* TYPES OF RECURSION */}
                <Section id="types">
                    <SectionTitle>Types of Recursion</SectionTitle>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">1. Direct Recursion</h3>
                        <p className="text-slate-300 mb-4 leading-7">A function that <span className="text-cyan-400 font-semibold">calls itself directly</span>. The most common form.</p>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7 mb-4">
{`int factorial(int n) {
    if (n == 0 || n == 1) return 1;       // base case
    return n * factorial(n - 1);           // direct recursive call
}`}
                        </pre>
                        <p className="text-slate-400 text-sm font-semibold mb-3">Recursive Tree for factorial(4):</p>
                        <FactorialTree n={4} />
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">2. Indirect Recursion</h3>
                        <p className="text-slate-300 mb-4 leading-7">Function A calls Function B, and Function B calls Function A. Also called <span className="text-cyan-400 font-semibold">mutual recursion</span>.</p>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7 mb-4">
{`bool isEven(int n) {
    if (n == 0) return true;
    return isOdd(n - 1);    // calls isOdd — indirect!
}
bool isOdd(int n) {
    if (n == 0) return false;
    return isEven(n - 1);   // calls isEven — indirect!
}
// isEven(4) → isOdd(3) → isEven(2) → isOdd(1) → isEven(0) → true`}
                        </pre>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">3. Tail Recursion</h3>
                        <p className="text-slate-300 mb-4 leading-7">
                            The recursive call is the <span className="text-cyan-400 font-semibold">very last operation</span>.
                            Compilers can optimize this into a loop (<span className="text-green-400 font-semibold">TCO</span>), using O(1) stack space.
                        </p>
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <p className="text-red-400 font-semibold mb-2">❌ Normal — O(n) space</p>
                                <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-green-400 text-xs leading-6">
{`int factorial(int n) {
    if (n == 0) return 1;
    return n * factorial(n-1); // pending n×
    // n frames stay on stack!
}`}
                                </pre>
                            </div>
                            <div>
                                <p className="text-green-400 font-semibold mb-2">✅ Tail — O(1) space</p>
                                <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-green-400 text-xs leading-6">
{`int factTail(int n, int acc) {
    if (n == 0) return acc;
    return factTail(n-1, n*acc);
    // No pending operation!
    // Compiler reuses 1 frame.
}`}
                                </pre>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">4. Head Recursion</h3>
                        <p className="text-slate-300 mb-4 leading-7">
                            The recursive call is the <span className="text-cyan-400 font-semibold">first statement</span> —
                            processing happens <span className="text-cyan-400 font-semibold">after</span> the call returns (on the way back up).
                        </p>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7 mb-4">
{`// Head recursion — prints in order 1 2 3 4 5
void printForward(int n) {
    if (n == 0) return;
    printForward(n - 1);   // FIRST: go deep
    printf("%d ", n);      // THEN: print on way back up
}
// Call:  5→4→3→2→1→0(base)
// Print: 1  2  3  4  5  (unwinding order)`}
                        </pre>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">5. Tree Recursion</h3>
                        <p className="text-slate-300 mb-4 leading-7">
                            A function makes <span className="text-cyan-400 font-semibold">more than one recursive call</span> per invocation → exponential time O(2ⁿ).
                        </p>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7 mb-4">
{`int fibonacci(int n) {
    if (n <= 1) return n;                    // base cases
    return fibonacci(n-1) + fibonacci(n-2);  // TWO calls!
}`}
                        </pre>
                        <FibVisualizer />
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">6. Nested Recursion</h3>
                        <p className="text-slate-300 mb-4 leading-7">
                            The recursive call is <span className="text-cyan-400 font-semibold">passed as an argument</span> to another recursive call.
                        </p>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`// McCarthy 91 — returns 91 for all n <= 100
int mcCarthy91(int n) {
    if (n > 100) return n - 10;
    return mcCarthy91(mcCarthy91(n + 11));  // nested: f(f(n+11))
}
// mcCarthy91(85) = 91, mcCarthy91(99) = 91, mcCarthy91(101) = 91`}
                        </pre>
                    </Card>
                </Section>

                {/* INTERACTIVE TREE */}
                <Section id="tree">
                    <SectionTitle>Interactive Recursive Tree — Factorial</SectionTitle>
                    <InteractiveFactTree />
                    <TipBox>
                        <h3 className="text-[10px] sm:text-base lg:text-xl font-bold text-cyan-400 mb-2">Key Observation</h3>
                        <p className="text-slate-300 leading-7">
                            Factorial(n) makes a single recursive call → <span className="text-cyan-400 font-semibold">linear chain</span>.
                            Depth = n. Compare with Fibonacci where each call branches into 2 → exponential tree.
                        </p>
                    </TipBox>
                </Section>

                {/* TOWER OF HANOI */}
                <Section id="hanoi">
                    <SectionTitle>🗼 Tower of Hanoi</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        The most famous recursion problem. Move all disks from peg A to peg C using peg B as auxiliary.
                        Key rule: <span className="text-red-400 font-semibold">only the top disk</span> of any peg can be moved.
                    </p>

                    <Card>
                        <CardTitle>Rules & Recursive Logic</CardTitle>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
                            <div>
                                <p className="text-yellow-300 font-semibold mb-3">Three Rules:</p>
                                <ol className="list-decimal pl-6 text-slate-300 space-y-2">
                                    <li>Move only <span className="text-cyan-400">one disk</span> at a time</li>
                                    <li>Only move the <span className="text-red-400 font-semibold">top disk</span> of a peg</li>
                                    <li>Never place a <span className="text-red-400">larger disk on a smaller</span> one</li>
                                </ol>
                            </div>
                            <div>
                                <p className="text-yellow-300 font-semibold mb-3">Recursive Strategy for n disks:</p>
                                <ol className="list-decimal pl-6 text-slate-300 space-y-2">
                                    <li>Move top n-1 disks: <span className="text-cyan-400">A → B</span> (using C)</li>
                                    <li>Move disk n (bottom): <span className="text-cyan-400">A → C</span></li>
                                    <li>Move n-1 disks: <span className="text-cyan-400">B → C</span> (using A)</li>
                                </ol>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 gap-3 mt-5">
                            {[1,2,3,4,5,6,7,8].map(n => (
                                <div key={n} className="bg-slate-950 rounded-xl p-3 text-center">
                                    <p className="text-slate-400 text-xs">n = {n}</p>
                                    <p className="text-cyan-400 font-bold font-mono text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm">2^{n}−1 = {Math.pow(2,n)-1}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* ── NEW FULL VISUALIZER ── */}
                    <TowerOfHanoiVisualizer />

                    <TipBox>
                        <h3 className="text-[10px] sm:text-base lg:text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>Minimum moves = <strong>2ⁿ − 1</strong> — exact formula, not approximate</li>
                            <li>Time complexity: O(2ⁿ) — recurrence T(n) = 2T(n−1) + 1</li>
                            <li>Space complexity: O(n) — maximum recursion depth = n</li>
                            <li><strong className="text-red-400">Only the TOP disk</strong> of a peg can ever be moved (Rule 2)</li>
                            <li>Total function calls = 2ⁿ⁺¹ − 1 (different from disk moves = 2ⁿ − 1)</li>
                            <li>For 64 disks: 2⁶⁴ − 1 ≈ 18.4 quintillion moves — at 1/sec = 585 billion years!</li>
                            <li>No simpler iterative solution exists than the recursive one</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* COMMON PROBLEMS */}
                <Section id="problems">
                    <SectionTitle>Most Common Recursion Problems</SectionTitle>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">a. Fibonacci Sequence</h3>
                        <p className="text-slate-300 mb-4 leading-7">fib(n) = fib(n-1) + fib(n-2), fib(0)=0, fib(1)=1. Naive O(2ⁿ) → memoized O(n).</p>
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <p className="text-red-400 font-semibold mb-2">❌ Naive — O(2ⁿ)</p>
                                <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-green-400 text-xs leading-6">
{`int fib(int n) {
    if (n <= 1) return n;
    return fib(n-1) + fib(n-2);
    // fib(40) makes 331M calls!
}`}
                                </pre>
                            </div>
                            <div>
                                <p className="text-green-400 font-semibold mb-2">✅ Memoized — O(n)</p>
                                <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-green-400 text-xs leading-6">
{`int memo[100];
int fib(int n) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];
    memo[n] = fib(n-1) + fib(n-2);
    return memo[n];
}`}
                                </pre>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">b. Factorial</h3>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`int factorial(int n) {
    if (n == 0 || n == 1) return 1;
    return n * factorial(n - 1);
}
// fact(0)=1, fact(1)=1, fact(5)=120, fact(7)=5040`}
                        </pre>
                        <div className="mt-4 overflow-hidden max-w-full whitespace-pre-wrap break-words">
                            <table className="w-full text-sm border-collapse">
                                <thead>
                                    <tr className="bg-slate-950">
                                        {["n","0","1","2","3","4","5","6","7"].map(h => (
                                            <th key={h} className="p-2 border border-slate-700 text-cyan-400">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="p-2 border border-slate-700 text-slate-300 font-semibold">fact(n)</td>
                                        {[1,1,2,6,24,120,720,5040].map((v,i) => (
                                            <td key={i} className="p-2 border border-slate-700 text-center text-green-400 font-mono">{v}</td>
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">c. Sum of Digits</h3>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7 mb-4">
{`int sumDigits(int n) {
    if (n == 0) return 0;
    return (n % 10) + sumDigits(n / 10);
}
// sumDigits(1234) = 4 + 3 + 2 + 1 = 10`}
                        </pre>
                        <div className="bg-slate-950 rounded-xl p-4 text-xs font-mono text-slate-300 leading-6">
                            <p className="text-cyan-400 font-semibold">Trace: sumDigits(1234)</p>
                            <p>sumDigits(1234) → 4 + sumDigits(123) → 4+3 + sumDigits(12) → 4+3+2 + sumDigits(1) → 4+3+2+1 + 0 = <span className="text-green-400">10</span></p>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">d. Power Function</h3>
                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <p className="text-yellow-300 font-semibold mb-2">Naive — O(n)</p>
                                <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-green-400 text-xs leading-6">
{`int power(int base, int exp) {
    if (exp == 0) return 1;
    return base * power(base, exp-1);
}`}
                                </pre>
                            </div>
                            <div>
                                <p className="text-green-400 font-semibold mb-2">Fast Power — O(log n)</p>
                                <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-green-400 text-xs leading-6">
{`int fastPow(int base, int exp) {
    if (exp == 0) return 1;
    if (exp % 2 == 0) {
        int half = fastPow(base, exp/2);
        return half * half;
    }
    return base * fastPow(base, exp-1);
}`}
                                </pre>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">e. Binary Search (Recursive)</h3>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`int binarySearch(int arr[], int low, int high, int target) {
    if (low > high) return -1;              // not found
    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid;     // found!
    if (arr[mid] < target)
        return binarySearch(arr, mid+1, high, target);  // right half
    return binarySearch(arr, low, mid-1, target);       // left half
}
// Time: O(log n), Space: O(log n)`}
                        </pre>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">f. String Reversal</h3>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`void reverseString(char str[], int left, int right) {
    if (left >= right) return;      // base case
    char temp  = str[left];
    str[left]  = str[right];
    str[right] = temp;
    reverseString(str, left + 1, right - 1);
}
// "Hello" → "olleH"`}
                        </pre>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">g. Palindrome Check</h3>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`bool isPalindrome(char str[], int left, int right) {
    if (left >= right) return true;
    if (str[left] != str[right]) return false;
    return isPalindrome(str, left+1, right-1);
}
// "racecar" → true, "hello" → false`}
                        </pre>
                    </Card>

                    <Card>
                        <h3 className="text-3xl font-bold text-cyan-300 mb-3">h. Generate All Subsets</h3>
                        <p className="text-slate-300 mb-4 leading-7">
                            For each element: either <span className="text-cyan-400 font-semibold">include</span> it or
                            <span className="text-cyan-400 font-semibold"> exclude</span> it. Total subsets = 2ⁿ.
                        </p>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`void subsets(int arr[], int n, int subset[], int subLen, int idx) {
    if (idx == n) {
        printf("{ ");
        for (int i = 0; i < subLen; i++) printf("%d ", subset[i]);
        printf("}\\n");
        return;
    }
    subset[subLen] = arr[idx];
    subsets(arr, n, subset, subLen + 1, idx + 1);  // include
    subsets(arr, n, subset, subLen, idx + 1);        // exclude
}
// {1,2,3} → 8 subsets = 2^3`}
                        </pre>
                    </Card>
                </Section>

                {/* RECURSION VS ITERATION */}
                <Section id="vs">
                    <SectionTitle>Recursion vs Iteration</SectionTitle>
                    <div className="overflow-hidden max-w-full whitespace-pre-wrap break-words mb-6">
                        <table className="w-full border border-slate-700 text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Aspect", "Recursion", "Iteration"].map(h => (
                                        <th key={h} className="p-3 border border-slate-700 text-cyan-400 text-left">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Time",           "Can be slower (function call overhead)", "Generally faster"],
                                    ["Space",          "O(n) stack space per depth level",        "O(1) usually"],
                                    ["Readability",    "Often more readable/natural",              "Can be verbose"],
                                    ["Stack Overflow", "Risk with deep recursion",                 "No risk"],
                                    ["Base Case",      "Must define explicitly",                   "Loop condition"],
                                    ["State",          "Maintained on call stack",                 "Maintained in variables"],
                                    ["Best for",       "Tree traversal, D&C, backtracking",        "Simple loops, counters"],
                                    ["Avoid when",     "n is very large (>10,000 depth)",         "Problem is naturally recursive"],
                                ].map(([asp, rec, it], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-3 border border-slate-700 text-yellow-300 font-semibold">{asp}</td>
                                        <td className="p-3 border border-slate-700 text-slate-300">{rec}</td>
                                        <td className="p-3 border border-slate-700 text-slate-300">{it}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* MEMOIZATION */}
                <Section id="memo">
                    <SectionTitle>Memoization — Fixing Tree Recursion</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        <span className="text-cyan-400 font-semibold">Memoization</span> = top-down dynamic programming.
                        Store the result of each unique call. On repeat calls return cached result. Transforms O(2ⁿ) → O(n).
                    </p>
                    <Card>
                        <CardTitle>C Code — Fibonacci with Memoization</CardTitle>
                        <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`#include <stdio.h>
#include <string.h>
#define MAX 100
int memo[MAX];

void initMemo() { memset(memo, -1, sizeof(memo)); }

int fibMemo(int n) {
    if (n <= 1) return n;
    if (memo[n] != -1) return memo[n];      // cached!
    memo[n] = fibMemo(n-1) + fibMemo(n-2);
    return memo[n];
}

int main() {
    initMemo();
    for (int i = 0; i <= 10; i++)
        printf("fib(%2d) = %d\\n", i, fibMemo(i));
    // 0 1 1 2 3 5 8 13 21 34 55
}`}
                        </pre>
                    </Card>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-red-500/10 border border-red-600 rounded-2xl p-5">
                            <p className="text-red-400 font-bold text-lg mb-2">❌ Without Memoization</p>
                            <ul className="text-slate-300 text-sm space-y-1 list-disc pl-4">
                                <li>Time: O(2ⁿ)</li><li>fib(40) → 330 million calls</li><li>Recomputes same subproblems</li>
                            </ul>
                        </div>
                        <div className="bg-green-500/10 border border-green-600 rounded-2xl p-5">
                            <p className="text-green-400 font-bold text-lg mb-2">✅ With Memoization</p>
                            <ul className="text-slate-300 text-sm space-y-1 list-disc pl-4">
                                <li>Time: O(n)</li><li>fib(40) → 40 unique calls</li><li>Each subproblem solved exactly once</li>
                            </ul>
                        </div>
                    </div>
                </Section>

                {/* COMMON MISTAKES */}
                <Section id="mistakes">
                    <SectionTitle>Common Mistakes in Recursion</SectionTitle>
                    {[
                        {
                            title: "1. Missing Base Case → Infinite Recursion",
                            wrong: `int factorial(int n) {\n    return n * factorial(n - 1);  // NO base case!\n    // Runs forever → Stack Overflow\n}`,
                            right: `int factorial(int n) {\n    if (n == 0) return 1;  // ✓ Base case\n    return n * factorial(n - 1);\n}`,
                        },
                        {
                            title: "2. Wrong Base Case",
                            wrong: `int factorial(int n) {\n    if (n == 1) return 1;  // Wrong! misses n=0\n    return n * factorial(n - 1);\n    // factorial(0) → infinite!\n}`,
                            right: `int factorial(int n) {\n    if (n == 0 || n == 1) return 1;  // ✓ Both 0 and 1\n    return n * factorial(n - 1);\n}`,
                        },
                        {
                            title: "3. Not Reducing the Problem Size",
                            wrong: `void count(int n) {\n    if (n == 0) return;\n    count(n);  // Same n! Never smaller\n    // Infinite recursion!\n}`,
                            right: `void count(int n) {\n    if (n == 0) return;\n    count(n - 1);  // ✓ n decreases\n}`,
                        },
                    ].map(({ title, wrong, right }) => (
                        <Card key={title}>
                            <CardTitle>{title}</CardTitle>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-red-400 font-semibold mb-2">❌ Wrong</p>
                                    <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-red-300 text-xs leading-6">{wrong}</pre>
                                </div>
                                <div>
                                    <p className="text-green-400 font-semibold mb-2">✅ Correct</p>
                                    <pre className="max-w-full overflow-hidden whitespace-pre-wrap break-words bg-slate-950 p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-green-400 text-xs leading-6">{right}</pre>
                                </div>
                            </div>
                        </Card>
                    ))}
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>Recursion MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-2">{questions.length} questions — AKTU &amp; GATE exam-relevant.</p>
                    <div className="flex flex-wrap gap-2 mb-6 text-xs">
                        {[
                            ["Basics (Q1–8)",        "bg-cyan-500/20 text-cyan-400"],
                            ["Complexity (Q9–14)",   "bg-yellow-500/20 text-yellow-400"],
                            ["Hanoi (Q15–20)",       "bg-purple-500/20 text-purple-400"],
                            ["Memoization (Q21–23)", "bg-green-500/20 text-green-400"],
                            ["Recurrence (Q24–27)",  "bg-orange-500/20 text-orange-400"],
                            ["AKTU/GATE (Q28–30)",   "bg-red-500/20 text-red-400"],
                        ].map(([label, cls]) => (
                            <span key={label} className={`px-2 py-0.5 rounded-full font-semibold ${cls}`}>{label}</span>
                        ))}
                    </div>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "Implement Tower of Hanoi for n disks — print all moves in order",
                        "Find nth Fibonacci number using recursion and memoization",
                        "Check if a string is a palindrome using recursion",
                        "Generate all permutations of a string",
                        "Generate all subsets/power set of an array",
                        "Solve N-Queens problem using recursion + backtracking",
                        "Flood fill algorithm (like paint bucket tool)",
                        "Find all paths from top-left to bottom-right of a grid",
                        "Implement merge sort and quick sort recursively",
                        "Convert recursion to iteration using explicit stack",
                        "Find the GCD of two numbers using recursion (Euclidean algorithm)",
                        "Count the number of ways to climb n stairs (1 or 2 steps at a time)",
                        "Solve the Rat in a Maze problem using backtracking",
                        "Implement recursive pre-order, in-order, post-order tree traversal",
                        "Print all combinations of balanced parentheses for n pairs",
                    ]} />
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="space-y-3">
                        {[
                            { num: 509, title: "Fibonacci Number",                     diff: "Easy",   tag: "Recursion / Memo" },
                            { num: 344, title: "Reverse String",                       diff: "Easy",   tag: "Two Pointer / Recursion" },
                            { num: 206, title: "Reverse Linked List",                  diff: "Easy",   tag: "Recursion" },
                            { num: 21,  title: "Merge Two Sorted Lists",               diff: "Easy",   tag: "Recursion" },
                            { num: 104, title: "Maximum Depth of Binary Tree",         diff: "Easy",   tag: "Tree Recursion" },
                            { num: 50,  title: "Pow(x, n)",                            diff: "Medium", tag: "Fast Power / Recursion" },
                            { num: 78,  title: "Subsets",                              diff: "Medium", tag: "Backtracking" },
                            { num: 46,  title: "Permutations",                         diff: "Medium", tag: "Backtracking" },
                            { num: 779, title: "K-th Symbol in Grammar",               diff: "Medium", tag: "Recursion" },
                            { num: 241, title: "Different Ways to Add Parentheses",    diff: "Medium", tag: "Divide & Conquer" },
                            { num: 22,  title: "Generate Parentheses",                 diff: "Medium", tag: "Backtracking" },
                            { num: 70,  title: "Climbing Stairs",                      diff: "Easy",   tag: "Recursion / DP" },
                            { num: 39,  title: "Combination Sum",                      diff: "Medium", tag: "Backtracking" },
                            { num: 98,  title: "Validate Binary Search Tree",          diff: "Medium", tag: "Tree Recursion" },
                            { num: 51,  title: "N-Queens",                             diff: "Hard",   tag: "Backtracking" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-2 py-2 sm:p-3 lg:p-4 flex items-center justify-between gap-1 sm:gap-3 lg:gap-4">
                                <div className="flex items-center gap-1 sm:gap-3">
                                    <span className="text-slate-500 font-mono text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm w-8">#{num}</span>
                                    <span className="text-white text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm font-medium leading-tight">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded">{tag}</span>
                                    <span className={`text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-bold px-2 py-0.5 rounded
                                        ${diff === "Easy"   ? "bg-green-500/20 text-green-400"   :
                                          diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                          "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-8 rounded-3xl mb-10">
                    <h2 className="text-4xl font-bold text-cyan-400 mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                        {[
                            "Every recursion MUST have a base case — or infinite recursion → Stack Overflow",
                            "Tail Recursion: recursive call is LAST — compiler optimizes to O(1) space (TCO)",
                            "Head Recursion: recursive call is FIRST — processing on the way BACK UP",
                            "Tree Recursion: multiple calls per invocation → O(2ⁿ) time",
                            "Tower of Hanoi: minimum moves = 2ⁿ − 1, Time O(2ⁿ), Space O(n)",
                            "TOH Rule: ONLY the TOP disk of a peg can be moved at any time",
                            "Fibonacci naive = O(2ⁿ), with memoization = O(n) top-down DP",
                            "T(n)=T(n−1)+O(1) → O(n) | T(n)=2T(n/2)+O(n) → O(n log n)",
                            "Subsets of n elements = 2ⁿ (include/exclude each element)",
                            "Recursion space = O(depth) | Binary search depth = O(log n)",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                                <span className="text-cyan-400 mt-0.5">✓</span>
                                <span>{note}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}




