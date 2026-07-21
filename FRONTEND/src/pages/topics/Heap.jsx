import { useState, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives (same as Tree.jsx)
───────────────────────────────────────── */

function SectionTitle({ children }) {
    return <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-5">{children}</h2>;
}

function Card({ children, className = "" }) {
    return (
        <div className={`bg-slate-800 p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 ${className}`}>
            {children}
        </div>
    );
}

function CardTitle({ children }) {
    return <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-300 mb-3 sm:mb-4">{children}</h3>;
}

function NoteBox({ children }) {
    return (
        <div className="bg-yellow-500/10 border border-yellow-500 p-5 rounded-2xl mb-6">
            {children}
        </div>
    );
}

function TipBox({ children }) {
    return (
        <div className="bg-cyan-500/10 border border-cyan-500 p-6 rounded-2xl">
            {children}
        </div>
    );
}

function BulletList({ items }) {
    return (
        <ul className="list-disc pl-8 text-slate-300 space-y-3 text-lg">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    );
}

function Section({ children, id }) {
    return (
        <div id={id} className="bg-slate-900 p-3 sm:p-5 lg:p-6 xl:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-8 lg:mb-10 scroll-mt-6 overflow-hidden">
            {children}
        </div>
    );
}

function ComplexityBar({ insert, extract, peek, heapify, space }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
                { label: "Insert",          val: insert,   color: "text-green-400",  bg: "bg-green-500/10 border-green-600" },
                { label: "Extract Min/Max", val: extract,  color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                { label: "Peek Min/Max",    val: peek,     color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-600" },
                { label: "Heapify (Build)", val: heapify,  color: "text-purple-300", bg: "bg-purple-500/10 border-purple-600" },
            ].map(({ label, val, color, bg }) => (
                <div key={label} className={`border rounded-xl p-3 text-center ${bg}`}>
                    <p className="text-slate-400 text-xs mb-1">{label}</p>
                    <p className={`font-bold font-mono text-sm ${color}`}>{val}</p>
                </div>
            ))}
            {space && (
                <div className="col-span-2 sm:col-span-4 border rounded-xl p-3 text-center bg-slate-700/40 border-slate-600">
                    <p className="text-slate-400 text-xs mb-1">Space Complexity</p>
                    <p className="font-bold font-mono text-sm text-white">{space}</p>
                </div>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Heap Tree SVG renderer (array → visual)
───────────────────────────────────────── */

function computeNodePositions(n) {
    // positions for up to 15 nodes (4 levels) in a complete binary tree layout
    const positions = [];
    const levelConfig = [
        { y: 50,  xs: [360] },
        { y: 150, xs: [180, 540] },
        { y: 250, xs: [90, 270, 450, 630] },
        { y: 350, xs: [45, 135, 225, 315, 405, 495, 585, 675] },
    ];
    for (let level = 0; level < levelConfig.length; level++) {
        const { y, xs } = levelConfig[level];
        for (let j = 0; j < xs.length; j++) {
            const idx = Math.pow(2, level) - 1 + j;
            if (idx >= n) break;
            positions[idx] = { x: xs[j], y };
        }
    }
    return positions;
}

function HeapSVG({ arr, highlight = [], swapPair = [], sorted = [] }) {
    const n = arr.length;
    const pos = computeNodePositions(n);
    const edges = [];
    for (let i = 0; i < n; i++) {
        const l = 2 * i + 1, r = 2 * i + 2;
        if (l < n) edges.push([i, l]);
        if (r < n) edges.push([i, r]);
    }
    return (
        <svg viewBox="0 0 720 400" className="w-full h-auto max-h-[230px] sm:max-h-[300px] lg:max-h-[260px] xl:max-h-[300px]" preserveAspectRatio="xMidYMid meet">
            {edges.map(([a, b], i) => (
                pos[a] && pos[b] ? (
                    <line key={i} x1={pos[a].x} y1={pos[a].y} x2={pos[b].x} y2={pos[b].y}
                        stroke="#475569" strokeWidth="2" />
                ) : null
            ))}
            {arr.map((val, i) => {
                if (!pos[i]) return null;
                const isSwap     = swapPair.includes(i);
                const isHighlight = highlight.includes(i);
                const isSorted   = sorted.includes(i);
                let fill   = "#1e293b";
                let stroke = "#475569";
                let textFill = "#cbd5e1";
                if (isSorted)    { fill = "rgba(99,102,241,0.18)"; stroke = "#818cf8"; textFill = "#a5b4fc"; }
                if (isHighlight) { fill = "rgba(6,182,212,0.18)";  stroke = "#06b6d4"; textFill = "#67e8f9"; }
                if (isSwap)      { fill = "#facc15"; stroke = "#facc15"; textFill = "#000"; }
                return (
                    <g key={i}>
                        <circle cx={pos[i].x} cy={pos[i].y} r="26"
                            fill={fill} stroke={stroke} strokeWidth="3" />
                        <text x={pos[i].x} y={pos[i].y + 6} textAnchor="middle"
                            fontSize="16" fontWeight="bold" fill={textFill} fontFamily="monospace">
                            {val}
                        </text>
                        <text x={pos[i].x} y={pos[i].y - 32} textAnchor="middle"
                            fontSize="10" fill="#475569" fontFamily="monospace">
                            [{i}]
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

/* ─────────────────────────────────────────
   Heap Builder Visualizer (Step-by-step)
───────────────────────────────────────── */

function buildHeapSteps(input, type) {
    const arr = [...input];
    const n = arr.length;
    const steps = [{ arr: [...arr], highlight: [], swapPair: [], label: `Start: unsorted array [${arr.join(", ")}]` }];

    function siftDown(a, i, size, stepsArr) {
        let root = i;
        while (true) {
            const l = 2 * root + 1;
            const r = 2 * root + 2;
            let target = root;
            if (l < size && (type === "max" ? a[l] > a[target] : a[l] < a[target])) target = l;
            if (r < size && (type === "max" ? a[r] > a[target] : a[r] < a[target])) target = r;
            if (target === root) break;
            stepsArr.push({ arr: [...a], highlight: [root, l, r].filter(x => x < size), swapPair: [root, target], label: `Heapify at [${root}]: comparing children, swap ${a[root]} ↔ ${a[target]}` });
            [a[root], a[target]] = [a[target], a[root]];
            stepsArr.push({ arr: [...a], highlight: [target], swapPair: [], label: `Swapped → continue sifting down from [${target}]` });
            root = target;
        }
    }

    // Build heap: start from last non-leaf and sift down
    const startIdx = Math.floor(n / 2) - 1;
    for (let i = startIdx; i >= 0; i--) {
        steps.push({ arr: [...arr], highlight: [i], swapPair: [], label: `Heapify at index [${i}] (value=${arr[i]})` });
        siftDown(arr, i, n, steps);
    }
    steps.push({ arr: [...arr], highlight: [], swapPair: [], label: `✅ ${type === "max" ? "Max" : "Min"} Heap built! Root = ${arr[0]} (${type === "max" ? "maximum" : "minimum"} element)` });
    return steps;
}

function HeapBuilderVisualizer() {
    const DEFAULTS = [4, 10, 3, 5, 1, 8, 7, 9, 2, 6];
    const [inputVal, setInputVal]   = useState(DEFAULTS.join(", "));
    const [heapType, setHeapType]   = useState("max");
    const [steps, setSteps]         = useState([]);
    const [stepIdx, setStepIdx]     = useState(0);
    const [running, setRunning]     = useState(false);
    const [generated, setGenerated] = useState(false);
    const stopRef = useRef(false);

    const generate = () => {
        const arr = inputVal.split(",").map(s => parseInt(s.trim())).filter(n => !isNaN(n)).slice(0, 15);
        if (arr.length < 2) return;
        const s = buildHeapSteps(arr, heapType);
        setSteps(s);
        setStepIdx(0);
        setGenerated(true);
        setRunning(false);
        stopRef.current = true;
    };

    const delay = ms => new Promise(r => setTimeout(r, ms));

    const runAuto = async () => {
        stopRef.current = false;
        setRunning(true);
        for (let i = stepIdx; i < steps.length; i++) {
            if (stopRef.current) break;
            setStepIdx(i);
            await delay(900);
        }
        setRunning(false);
    };

    const stop = () => { stopRef.current = true; setRunning(false); };

    const cur = steps[stepIdx] || { arr: [], highlight: [], swapPair: [], label: "" };

    return (
        <Card>
            <CardTitle>Heap Builder — Step-by-Step Visualizer</CardTitle>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-3 sm:mb-4">
                {/* Mobile row 1: controls */}
                <div className="order-1 sm:order-2 flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
                    {["max", "min"].map(t => (
                        <button key={t} onClick={() => setHeapType(t)}
                            className={`flex-1 sm:flex-none px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[9px] sm:text-sm font-bold whitespace-nowrap transition-all ${heapType === t ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                            {t === "max" ? "Max Heap" : "Min Heap"}
                        </button>
                    ))}
                    <button onClick={generate}
                        className="flex-1 sm:flex-none bg-purple-500 hover:bg-purple-400 text-white px-2 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm whitespace-nowrap transition-all">
                        Generate Heap
                    </button>
                </div>

                {/* Mobile row 2: complete input field */}
                <input
                    value={inputVal}
                    onChange={e => setInputVal(e.target.value)}
                    className="order-2 sm:order-1 bg-slate-950 border border-slate-600 text-slate-200 text-[10px] sm:text-sm rounded-lg sm:rounded-xl px-2 sm:px-4 py-1.5 sm:py-2 w-full min-w-0 sm:flex-1 sm:min-w-[200px] font-mono"
                    placeholder="Enter numbers, e.g. 4, 10, 3, 5, 1, 8"
                />
            </div>

            {generated && (
                <>
                    <div className="flex gap-2 items-center mb-3 flex-wrap">
                        <span className="text-xs text-slate-500 font-mono">Legend:</span>
                        {[
                            { color: "bg-yellow-400", label: "Being swapped" },
                            { color: "bg-cyan-500/30 border border-cyan-500", label: "Being compared" },
                            { color: "bg-indigo-500/30 border border-indigo-400", label: "Placed in order" },
                        ].map(({ color, label }) => (
                            <span key={label} className="flex items-center gap-1.5 text-xs text-slate-400">
                                <span className={`w-3 h-3 rounded-full inline-block ${color}`} />{label}
                            </span>
                        ))}
                    </div>

                    <HeapSVG arr={cur.arr} highlight={cur.highlight} swapPair={cur.swapPair} />

                    <div className="bg-slate-950 border border-slate-700 rounded-xl p-3 mb-4 text-sm text-cyan-300 font-mono min-h-[40px]">
                        {cur.label}
                    </div>

                    <div className="bg-slate-950 border border-slate-700 rounded-xl p-3 mb-4">
                        <p className="text-xs text-slate-500 mb-1">Array Representation:</p>
                        <div className="flex flex-wrap gap-1.5">
                            {cur.arr.map((v, i) => (
                                <span key={i}
                                    className={`font-mono font-bold text-[9px] sm:text-sm px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md sm:rounded-lg border ${
                                        cur.swapPair.includes(i) ? "bg-yellow-400 text-black border-yellow-400" :
                                        cur.highlight.includes(i) ? "bg-cyan-500/20 text-cyan-300 border-cyan-500" :
                                        "bg-slate-800 text-slate-300 border-slate-600"}`}>
                                    {v}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                        <button onClick={() => setStepIdx(i => Math.max(0, i - 1))} disabled={running || stepIdx === 0}
                            className="bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                            ← Prev
                        </button>
                        <button onClick={runAuto} disabled={running || stepIdx >= steps.length - 1}
                            className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 disabled:text-slate-400 text-black px-3 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                            {running ? "Running..." : "▶ Auto Play"}
                        </button>
                        <button onClick={stop} disabled={!running}
                            className="bg-red-500/20 border border-red-500 hover:bg-red-500/30 disabled:opacity-40 text-red-300 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                            ⏹ Stop
                        </button>
                        <button onClick={() => setStepIdx(i => Math.min(steps.length - 1, i + 1))} disabled={running || stepIdx >= steps.length - 1}
                            className="bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                            Next →
                        </button>
                        <span className="text-slate-500 text-sm ml-auto">Step {stepIdx + 1} / {steps.length}</span>
                    </div>
                </>
            )}

            {!generated && (
                <div className="text-center py-10 text-slate-500 text-sm">
                    Enter numbers and click <span className="text-purple-400 font-bold">Generate Heap</span> to visualize the build process.
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Heap Sort Visualizer
───────────────────────────────────────── */

function buildHeapSortSteps(input) {
    const arr = [...input];
    const n = arr.length;
    const steps = [];
    const sortedIndices = [];

    steps.push({ arr: [...arr], highlight: [], swapPair: [], sorted: [], label: `Start: [${arr.join(", ")}] — Step 1: Build Max Heap` });

    function siftDown(a, i, size) {
        let root = i;
        while (true) {
            const l = 2 * root + 1, r = 2 * root + 2;
            let largest = root;
            if (l < size && a[l] > a[largest]) largest = l;
            if (r < size && a[r] > a[largest]) largest = r;
            if (largest === root) break;
            steps.push({ arr: [...a], highlight: [root, l, r].filter(x => x < size), swapPair: [root, largest], sorted: [...sortedIndices], label: `Heapify [${root}]: ${a[root]} < ${a[largest]}, swap them` });
            [a[root], a[largest]] = [a[largest], a[root]];
            steps.push({ arr: [...a], highlight: [largest], swapPair: [], sorted: [...sortedIndices], label: `Swapped → sift down from [${largest}]` });
            root = largest;
        }
    }

    // Phase 1: build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        steps.push({ arr: [...arr], highlight: [i], swapPair: [], sorted: [...sortedIndices], label: `Build phase — heapify at [${i}]` });
        siftDown(arr, i, n);
    }
    steps.push({ arr: [...arr], highlight: [0], swapPair: [], sorted: [...sortedIndices], label: `✅ Max Heap built! Root = ${arr[0]} (maximum). Now extract & sort.` });

    // Phase 2: extract max repeatedly
    for (let end = n - 1; end > 0; end--) {
        steps.push({ arr: [...arr], highlight: [0], swapPair: [0, end], sorted: [...sortedIndices], label: `Swap root (${arr[0]}) with last unsorted element [${end}] (${arr[end]})` });
        [arr[0], arr[end]] = [arr[end], arr[0]];
        sortedIndices.push(end);
        steps.push({ arr: [...arr], highlight: [], swapPair: [], sorted: [...sortedIndices], label: `${arr[end]} is now in its correct sorted position [${end}]` });
        if (end > 1) {
            steps.push({ arr: [...arr], highlight: [0], swapPair: [], sorted: [...sortedIndices], label: `Heapify remaining ${end} elements to restore Max Heap…` });
            siftDown(arr, 0, end);
        }
    }
    sortedIndices.push(0);
    steps.push({ arr: [...arr], highlight: [], swapPair: [], sorted: [...sortedIndices], label: `✅ Heap Sort complete! Array sorted: [${arr.join(", ")}]` });
    return steps;
}

function HeapSortVisualizer() {
    const DEFAULTS = [5, 3, 8, 1, 9, 2, 7, 4, 6];
    const [inputVal, setInputVal]   = useState(DEFAULTS.join(", "));
    const [steps, setSteps]         = useState([]);
    const [stepIdx, setStepIdx]     = useState(0);
    const [running, setRunning]     = useState(false);
    const [generated, setGenerated] = useState(false);
    const stopRef = useRef(false);

    const generate = () => {
        const arr = inputVal.split(",").map(s => parseInt(s.trim())).filter(n => !isNaN(n)).slice(0, 10);
        if (arr.length < 2) return;
        const s = buildHeapSortSteps(arr);
        setSteps(s);
        setStepIdx(0);
        setGenerated(true);
        setRunning(false);
        stopRef.current = true;
    };

    const delay = ms => new Promise(r => setTimeout(r, ms));

    const runAuto = async () => {
        stopRef.current = false;
        setRunning(true);
        for (let i = stepIdx; i < steps.length; i++) {
            if (stopRef.current) break;
            setStepIdx(i);
            await delay(850);
        }
        setRunning(false);
    };

    const stop = () => { stopRef.current = true; setRunning(false); };

    const cur = steps[stepIdx] || { arr: [], highlight: [], swapPair: [], sorted: [], label: "" };

    return (
        <Card>
            <CardTitle>Heap Sort — Step-by-Step Visualizer</CardTitle>
            <p className="text-slate-400 text-sm mb-4 leading-6">
                Phase 1 builds a <span className="text-cyan-400">Max Heap</span> using Heapify.
                Phase 2 repeatedly extracts the maximum, placing it at the end — producing a sorted array.
                <span className="text-indigo-400 font-semibold"> Purple</span> = sorted in place.
                <span className="text-yellow-400 font-semibold"> Yellow</span> = being swapped.
            </p>

            <div className="flex flex-wrap gap-2 sm:gap-3 mb-3 sm:mb-4">
                <input
                    value={inputVal}
                    onChange={e => setInputVal(e.target.value)}
                    className="bg-slate-950 border border-slate-600 text-slate-200 text-[10px] sm:text-sm rounded-lg sm:rounded-xl px-2 sm:px-4 py-1.5 sm:py-2 flex-1 min-w-0 w-full sm:min-w-[200px] font-mono"
                    placeholder="e.g. 5, 3, 8, 1, 9, 2"
                />
                <button onClick={generate}
                    className="bg-purple-500 hover:bg-purple-400 text-white px-3 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                    Generate Sort
                </button>
            </div>

            {generated && (
                <>
                    <HeapSVG arr={cur.arr} highlight={cur.highlight} swapPair={cur.swapPair} sorted={cur.sorted || []} />

                    <div className="bg-slate-950 border border-slate-700 rounded-xl p-3 mb-4 text-sm text-cyan-300 font-mono min-h-[40px]">
                        {cur.label}
                    </div>

                    <div className="bg-slate-950 border border-slate-700 rounded-xl p-3 mb-4">
                        <p className="text-xs text-slate-500 mb-1">Array State:</p>
                        <div className="flex flex-wrap gap-1.5">
                            {cur.arr.map((v, i) => (
                                <span key={i}
                                    className={`font-mono font-bold text-[9px] sm:text-sm px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md sm:rounded-lg border ${
                                        cur.swapPair && cur.swapPair.includes(i) ? "bg-yellow-400 text-black border-yellow-400" :
                                        cur.sorted && cur.sorted.includes(i)   ? "bg-indigo-500/30 text-indigo-300 border-indigo-400" :
                                        cur.highlight && cur.highlight.includes(i) ? "bg-cyan-500/20 text-cyan-300 border-cyan-500" :
                                        "bg-slate-800 text-slate-300 border-slate-600"}`}>
                                    {v}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                        <button onClick={() => setStepIdx(i => Math.max(0, i - 1))} disabled={running || stepIdx === 0}
                            className="bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                            ← Prev
                        </button>
                        <button onClick={runAuto} disabled={running || stepIdx >= steps.length - 1}
                            className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 disabled:text-slate-400 text-black px-3 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                            {running ? "Sorting..." : "▶ Auto Play"}
                        </button>
                        <button onClick={stop} disabled={!running}
                            className="bg-red-500/20 border border-red-500 hover:bg-red-500/30 disabled:opacity-40 text-red-300 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                            ⏹ Stop
                        </button>
                        <button onClick={() => setStepIdx(i => Math.min(steps.length - 1, i + 1))} disabled={running || stepIdx >= steps.length - 1}
                            className="bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                            Next →
                        </button>
                        <span className="text-slate-500 text-sm ml-auto">Step {stepIdx + 1} / {steps.length}</span>
                    </div>
                </>
            )}

            {!generated && (
                <div className="text-center py-10 text-slate-500 text-sm">
                    Enter numbers and click <span className="text-purple-400 font-bold">Generate Sort</span> to visualize Heap Sort.
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */

const questions = [
    {
        question: "What is a Heap?",
        options: [
            "A sorted linked list",
            "A complete binary tree satisfying the heap property (parent ≥ children or parent ≤ children)",
            "A binary search tree with no duplicate keys",
            "A balanced AVL tree",
        ],
        answer: "A complete binary tree satisfying the heap property (parent ≥ children or parent ≤ children)",
        explanation: "A Heap is always a Complete Binary Tree (no gaps, filled left to right) where every parent satisfies a fixed ordering relationship with its children — either always greater (Max Heap) or always smaller (Min Heap).",
    },
    {
        question: "In a Max Heap, which element is always at the root?",
        options: ["The smallest element", "The median element", "The largest element", "A random element"],
        answer: "The largest element",
        explanation: "The Max Heap property guarantees that every parent ≥ its children, so the globally largest element naturally floats to the root.",
    },
    {
        question: "In a Min Heap, which element is always at the root?",
        options: ["The largest element", "The smallest element", "The second smallest element", "The median"],
        answer: "The smallest element",
        explanation: "The Min Heap property guarantees every parent ≤ its children, so the globally smallest element is always at the root — enabling O(1) minimum lookup.",
    },
    {
        question: "What is the time complexity of inserting an element into a Heap of n elements?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: "O(log n)",
        explanation: "Insertion places the new element at the end (to maintain Complete Tree shape) then 'bubbles up' (sifts up) at most h = O(log n) levels to restore the heap property.",
    },
    {
        question: "What is the time complexity of extracting the minimum (or maximum) from a Heap?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: "O(log n)",
        explanation: "The root is removed and replaced with the last element; 'heapify down' (sift down) then restores the property in O(log n) by traversing at most one root-to-leaf path.",
    },
    {
        question: "What is the time complexity of simply PEEKING (reading without removing) the min or max from a Heap?",
        options: ["O(log n)", "O(n)", "O(1)", "O(n log n)"],
        answer: "O(1)",
        explanation: "The min (Min Heap) or max (Max Heap) is always sitting at index 0 of the array — peeking requires no traversal at all.",
    },
    {
        question: "What is the time complexity of building a Heap from an unsorted array of n elements using the 'Build Heap' (Heapify all) approach?",
        options: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"],
        answer: "O(n)",
        explanation: "Naively inserting one by one is O(n log n), but the bottom-up 'Build Heap' algorithm (heapify from last non-leaf upward) is O(n) — nodes deeper in the tree do less work since they have shorter subtrees below them.",
    },
    {
        question: "How is a Heap most efficiently stored in memory?",
        options: [
            "As a doubly linked list",
            "As a flat (1D) array using index formulas for parent/child",
            "As a hash map from node to value",
            "Using an adjacency matrix",
        ],
        answer: "As a flat (1D) array using index formulas for parent/child",
        explanation: "Because a Heap is a Complete Binary Tree (no gaps), the array representation is perfectly compact. No pointers are needed — parent and child indices are computed in O(1) using arithmetic.",
    },
    {
        question: "For a node at index i (0-indexed array), what is the index of its left child?",
        options: ["i - 1", "i / 2", "2i + 1", "2i + 2"],
        answer: "2i + 1",
        explanation: "Standard 0-indexed heap: left child = 2i+1, right child = 2i+2, parent = (i-1)/2 using integer division.",
    },
    {
        question: "For a node at index i (0-indexed array), what is the index of its parent?",
        options: ["2i + 1", "2i + 2", "(i - 1) / 2  (integer division)", "i - 1"],
        answer: "(i - 1) / 2  (integer division)",
        explanation: "Integer division of (i-1)/2 gives the parent's index for any i > 0. For the root at index 0, there is no parent.",
    },
    {
        question: "What does 'Heapify Down' (also called Sift Down) do?",
        options: [
            "Inserts a new element at the bottom and moves it upward",
            "Takes an element at some index and pushes it downward by swapping with the larger (or smaller) child until the heap property is restored",
            "Removes the minimum element",
            "Reverses the heap array",
        ],
        answer: "Takes an element at some index and pushes it downward by swapping with the larger (or smaller) child until the heap property is restored",
        explanation: "Sift Down is used after extracting the root (replace root with last element, then push it down) and during the Build Heap phase — it compares the node with its children and swaps with the 'dominant' child repeatedly.",
    },
    {
        question: "What does 'Heapify Up' (also called Sift Up / Bubble Up) do?",
        options: [
            "Pushes the root element toward the leaves",
            "Moves a newly inserted element at the bottom upward by swapping with its parent until the heap property is restored",
            "Sorts the entire heap",
            "Finds the minimum element",
        ],
        answer: "Moves a newly inserted element at the bottom upward by swapping with its parent until the heap property is restored",
        explanation: "When a new element is inserted at the end of the array, Sift Up compares it with its parent and swaps upward until it's no longer violating the heap property.",
    },
    {
        question: "What is the time complexity of Heap Sort?",
        options: ["O(n)", "O(n log n) — in all cases", "O(n²) in the worst case", "O(log n)"],
        answer: "O(n log n) — in all cases",
        explanation: "Heap Sort is O(n) to build the heap + O(n log n) to extract n elements (each extraction is O(log n)) = O(n log n) total, and this holds for best, average, and worst cases.",
    },
    {
        question: "What is the space complexity of Heap Sort?",
        options: ["O(n) — needs a separate output array", "O(log n)", "O(1) — it sorts in-place", "O(n²)"],
        answer: "O(1) — it sorts in-place",
        explanation: "Heap Sort is an in-place sorting algorithm — it rearranges the array directly without needing extra memory proportional to n, unlike Merge Sort which needs O(n) auxiliary space.",
    },
    {
        question: "Is Heap Sort a stable sorting algorithm?",
        options: [
            "Yes, equal elements always maintain their original relative order",
            "No, swapping elements during extraction can change the relative order of equal elements",
            "Only when sorting integers",
            "Yes, because it uses a complete binary tree",
        ],
        answer: "No, swapping elements during extraction can change the relative order of equal elements",
        explanation: "Heap Sort is NOT stable — the swap operations during the sort phase can move equal elements past each other, changing their original relative order. Merge Sort is the classic stable O(n log n) algorithm.",
    },
    {
        question: "A Priority Queue is most efficiently implemented using which data structure?",
        options: ["Sorted Array", "Unsorted Linked List", "Heap", "Hash Map"],
        answer: "Heap",
        explanation: "A Heap gives O(log n) insert and O(log n) extract-min/max with O(1) peek, making it the ideal backing structure for a Priority Queue. Sorted arrays give O(n) insert; unsorted give O(n) extract.",
    },
    {
        question: "Which step comes FIRST in Heap Sort?",
        options: [
            "Extract the maximum element and place it at the end",
            "Build a Max Heap from the unsorted array",
            "Sort the array using quicksort",
            "Find the median element",
        ],
        answer: "Build a Max Heap from the unsorted array",
        explanation: "Heap Sort has two phases: (1) Build Max Heap from the input array in O(n), then (2) repeatedly extract the max to the sorted end of the array in O(n log n). The build phase must come first.",
    },
    {
        question: "After building a Max Heap, what happens to the max element during Heap Sort's extraction phase?",
        options: [
            "It is placed at index 0 permanently",
            "It is swapped with the last unsorted element, moved to the sorted end, and then heapify-down restores the heap on the remaining elements",
            "It is deleted from the array",
            "It is moved to a separate output array",
        ],
        answer: "It is swapped with the last unsorted element, moved to the sorted end, and then heapify-down restores the heap on the remaining elements",
        explanation: "This is the core loop of Heap Sort: swap root (max) with last, reduce heap size by 1 (last slot is now sorted), call sift-down on the new root. Repeat n-1 times to fully sort.",
    },
    {
        question: "In the Build Heap algorithm, where do we start heapifying?",
        options: [
            "From the root (index 0) down to the last leaf",
            "From the last element up to index 0",
            "From the last NON-LEAF node (index n/2 - 1) down to index 0",
            "From the middle element outward",
        ],
        answer: "From the last NON-LEAF node (index n/2 - 1) down to index 0",
        explanation: "Leaf nodes (indices n/2 to n-1) are trivially valid heaps. We only need to heapify internal nodes. Starting from the last non-leaf (n/2 - 1) and working backward to the root ensures each node's subtrees are already heaps when we process it.",
    },
    {
        question: "What is the index of the last non-leaf node in a 0-indexed heap array of size n?",
        options: ["n - 1", "n / 2", "n / 2 - 1  (integer division)", "n - 2"],
        answer: "n / 2 - 1  (integer division)",
        explanation: "The last non-leaf node is the parent of the last element. The last element is at index n-1, and its parent is at floor((n-1-1)/2) = floor((n-2)/2) = n/2 - 1.",
    },
    {
        question: "Can a node's value be equal to its parent's value in a valid Heap?",
        options: [
            "No, all values must be strictly greater or strictly less",
            "Yes, the heap property allows equal values (≥ or ≤, not strictly > or <)",
            "Only in a Min Heap",
            "Only if duplicate values appear at the same level",
        ],
        answer: "Yes, the heap property allows equal values (≥ or ≤, not strictly > or <)",
        explanation: "The heap property uses ≥ (Max Heap) or ≤ (Min Heap), not strict inequality — so duplicate values are perfectly valid in a heap.",
    },
    {
        question: "Which algorithm is NOT guaranteed to run in O(n log n) worst-case time?",
        options: ["Heap Sort", "Merge Sort", "Quick Sort", "None of the above — all are O(n log n)"],
        answer: "Quick Sort",
        explanation: "Quick Sort's worst case is O(n²) when the pivot is always the smallest or largest element (e.g. already sorted input with a bad pivot choice). Heap Sort and Merge Sort are always O(n log n) regardless of input.",
    },
    {
        question: "What is the key advantage of a Heap over a sorted array for a Priority Queue?",
        options: [
            "Heap gives O(1) search for any arbitrary element",
            "Heap gives O(log n) insert, while a sorted array requires O(n) insert (due to shifting)",
            "Heap uses less memory",
            "Heap is always sorted in ascending order",
        ],
        answer: "Heap gives O(log n) insert, while a sorted array requires O(n) insert (due to shifting)",
        explanation: "In a sorted array, every insertion must maintain sorted order by shifting elements — O(n). A heap only needs to bubble up the new element at most O(log n) levels. Extract-min is O(1) for sorted array vs O(log n) for heap, but the insert advantage wins for dynamic workloads.",
    },
    {
        question: "What is a 'd-ary Heap' (or d-heap)?",
        options: [
            "A heap that only stores multiples of d",
            "A heap where each node has at most d children instead of 2",
            "A heap of height d",
            "A heap stored in d separate arrays",
        ],
        answer: "A heap where each node has at most d children instead of 2",
        explanation: "A d-ary heap generalizes the binary heap by giving each node up to d children. It reduces tree height (log_d(n) vs log_2(n)) making insert/sift-up faster, but sift-down compares d children so it's slower — useful when decreasing-key operations are frequent.",
    },
    {
        question: "If a Min Heap contains [1, 3, 2, 7, 5, 4, 6], and you insert the value 0, what is the final root after sifting up?",
        options: ["1", "0", "3", "2"],
        answer: "0",
        explanation: "0 is inserted at the end (index 7), then bubbles up: 0 < its parent 3 → swap; 0 < its new parent 1 → swap; 0 is now the root (index 0). Since 0 is the smallest, it always floats to the top in a Min Heap.",
    },
    {
        question: "What happens to the heap's Complete Binary Tree shape after a standard insert operation?",
        options: [
            "The shape is temporarily broken until re-heapified",
            "The shape is always maintained — the new node is always added at the leftmost available position in the last level",
            "A new level is created on the right side",
            "The shape changes to a skewed tree",
        ],
        answer: "The shape is always maintained — the new node is always added at the leftmost available position in the last level",
        explanation: "Inserting at the end of the array (= leftmost open slot in the last level) always preserves the Complete Binary Tree shape. Only the heap order property may be violated, which sift-up fixes without changing the shape.",
    },
    {
        question: "Which real-world system uses a Min Heap (Priority Queue) to always process the lowest-cost path next?",
        options: [
            "Binary Search (uses sorted arrays)",
            "Dijkstra's Shortest Path Algorithm",
            "Depth First Search (uses a Stack)",
            "Binary Search Tree insertion",
        ],
        answer: "Dijkstra's Shortest Path Algorithm",
        explanation: "Dijkstra's algorithm uses a Min Priority Queue (backed by a Min Heap) to always explore the unvisited vertex with the smallest known distance — this greedy strategy guarantees the shortest path.",
    },
    {
        question: "How would you find the k-th largest element in an array most efficiently using a Heap?",
        options: [
            "Build a Max Heap and extract max k times — O(n + k log n)",
            "Build a Min Heap of size k, then process remaining elements — O(n log k)",
            "Sort the array and pick index n-k — O(n log n)",
            "Both A and B are equally optimal; C is the worst",
        ],
        answer: "Build a Min Heap of size k, then process remaining elements — O(n log k)",
        explanation: "Maintain a Min Heap of the k largest elements seen so far: insert each new element; if heap size exceeds k, pop the min. After processing all n elements, the root is the k-th largest. This is O(n log k) — better than O(n log n) sort when k << n.",
    },
    {
        question: "What is the difference between a Heap and a Binary Search Tree (BST)?",
        options: [
            "No difference — both have the same ordering invariant",
            "A Heap only guarantees parent vs children order (no left/right distinction); a BST enforces left < node < right across the entire tree",
            "A BST is always stored in an array, a Heap uses pointers",
            "A Heap sorts faster than a BST",
        ],
        answer: "A Heap only guarantees parent vs children order (no left/right distinction); a BST enforces left < node < right across the entire tree",
        explanation: "In a Heap, you know the root is the min/max, but arbitrary search requires O(n). In a BST, you can search in O(log n) for any key because left subtree < node < right subtree is enforced globally.",
    },
    {
        question: "What is the total number of comparisons made during a single Sift Down call on a heap of height h?",
        options: ["h", "2h  (at most 2 comparisons per level)", "h²", "log h"],
        answer: "2h  (at most 2 comparisons per level)",
        explanation: "At each level of sift down, we compare the current node with both its left and right children to find the largest (or smallest) — that's 2 comparisons per level. Over h levels, the total is at most 2h comparisons.",
    },
];

function Quiz() {
    const [current, setCurrent] = useState(0);
    const [score, setScore]     = useState(0);
    const [selected, setSelected] = useState(null);
    const [done, setDone]       = useState(false);

    const q = questions[current];
    const choose = (opt) => {
        if (selected) return;
        setSelected(opt);
        if (opt === q.answer) setScore(s => s + 1);
    };
    const next = () => {
        setSelected(null);
        if (current + 1 < questions.length) setCurrent(c => c + 1);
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
                    <div className="bg-cyan-500 h-2 rounded-full transition-all duration-500" style={{ width: `${(current / questions.length) * 100}%` }} />
                </div>
                <span className="text-slate-400 text-sm whitespace-nowrap">{current + 1} / {questions.length}</span>
            </div>
            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">Question {current + 1}</p>
            <h3 className="text-sm sm:text-lg lg:text-xl text-white mb-4 sm:mb-6 leading-5 sm:leading-8">{q.question}</h3>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-3">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-2 sm:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[8px] min-[380px]:text-[9px] sm:text-sm font-medium ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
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

function Heap() {
    return (
        <div className="bg-slate-950 min-h-screen text-white">
            <Navbar />
            <div className="w-full max-w-none px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-14">
                    <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">Data Structures</p>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">Heaps</h1>
                    <p className="text-sm sm:text-lg lg:text-xl text-slate-300 leading-6 sm:leading-8 lg:leading-9 max-w-3xl">
                        A Heap is a <span className="text-cyan-400 font-semibold">Complete Binary Tree</span> that satisfies
                        the <span className="text-cyan-400 font-semibold">Heap Property</span> — every parent is always
                        greater than or equal to (Max Heap) or less than or equal to (Min Heap) its children.
                        Heaps power <span className="text-cyan-400 font-semibold">Priority Queues</span>, enable the
                        O(n log n) <span className="text-cyan-400 font-semibold">Heap Sort</span> algorithm, and underpin
                        graph algorithms like Dijkstra's and Prim's.
                    </p>
                </div>

                {/* OVERVIEW */}
                <Section id="overview">
                    <SectionTitle>Heaps — At a Glance</SectionTitle>
                    <ComplexityBar
                        insert="O(log n)"
                        extract="O(log n)"
                        peek="O(1)"
                        heapify="O(n)"
                        space="O(n) — stored as a flat array, no pointers"
                    />

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">🏔️ Core Properties</h3>
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5">
                                <li><span className="text-cyan-400 font-semibold">Complete Binary Tree</span> — every level is fully filled except possibly the last, which fills left to right</li>
                                <li><span className="text-cyan-400 font-semibold">Heap Property</span> — parent ≥ children (Max) or parent ≤ children (Min)</li>
                                <li><span className="text-cyan-400 font-semibold">Array Storage</span> — no pointers; left=2i+1, right=2i+2, parent=(i-1)/2</li>
                                <li><span className="text-cyan-400 font-semibold">Root</span> — always holds the global max (Max Heap) or min (Min Heap)</li>
                                <li><span className="text-cyan-400 font-semibold">NOT fully sorted</span> — only parent-child order is guaranteed, not sibling order</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">📐 Max vs Min Heap</h3>
                            <div className="bg-slate-950 p-4 rounded-xl text-sm font-mono text-slate-300 leading-7">
                                <p className="text-cyan-400 mb-1">Max Heap — root is the maximum</p>
                                <p>          10</p>
                                <p>        /    \</p>
                                <p>       9      8</p>
                                <p>      / \    / \</p>
                                <p>     5   4  7   3</p>
                                <p className="text-yellow-400 mt-3 mb-1">Min Heap — root is the minimum</p>
                                <p>          1</p>
                                <p>        /   \</p>
                                <p>       3     2</p>
                                <p>      / \   / \</p>
                                <p>     7   5 8   4</p>
                            </div>
                        </div>
                    </div>
                </Section>

                {/* HEAP BUILDER VISUALIZER */}
                <Section id="builder">
                    <SectionTitle>Build a Heap — Visualizer</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        Enter any numbers, choose Max or Min, and watch the bottom-up
                        <span className="text-cyan-400 font-semibold"> Build Heap</span> algorithm transform the unsorted array into a valid heap
                        step by step. Each Heapify-Down call is shown individually.
                    </p>
                    <HeapBuilderVisualizer />
                </Section>

                {/* HEAP SORT VISUALIZER */}
                <Section id="heapsort-viz">
                    <SectionTitle>Heap Sort — Visualizer</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        Watch Heap Sort in two phases: first building a Max Heap, then repeatedly extracting the max
                        to produce a sorted array in-place.
                        <span className="text-indigo-400 font-semibold"> Indigo</span> nodes are in their final sorted position.
                    </p>
                    <HeapSortVisualizer />
                </Section>

                {/* MIN HEAP & MAX HEAP */}
                <Section id="types">
                    <SectionTitle>Min Heap vs Max Heap</SectionTitle>
                    <div className="w-full overflow-hidden mb-4 sm:mb-6">
                        <table className="w-full table-fixed border border-slate-700 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Property", "Min Heap", "Max Heap"].map(h => (
                                        <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 break-words text-cyan-400 text-left">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Heap Rule",       "parent ≤ children (always)",   "parent ≥ children (always)"],
                                    ["Root contains",   "Global minimum",                "Global maximum"],
                                    ["Peek",            "O(1) — index 0 is min",         "O(1) — index 0 is max"],
                                    ["Use case",        "Priority Queue, Dijkstra's, scheduling (shortest job first)", "Heap Sort, scheduling (highest priority first)"],
                                    ["K-th largest",    "Maintain a Min Heap of size k", "Extract max k times"],
                                    ["C++ STL",         "priority_queue (with greater<>)", "priority_queue (default)"],
                                ].map(([prop, min, max], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 break-words text-white font-semibold">{prop}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 break-words text-green-400">{min}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 break-words text-yellow-400">{max}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Is a Heap fully sorted?</h3>
                        <p className="text-slate-300 leading-7">
                            No! A Heap only guarantees the <span className="text-cyan-400 font-semibold">parent-child relationship</span>.
                            Siblings (left and right children at the same level) have no ordering between them.
                            You can't binary search a heap — for that you need a BST. The heap's strength is
                            fast access to just the <span className="text-cyan-400 font-semibold">single</span> minimum or maximum.
                        </p>
                    </NoteBox>
                </Section>

                {/* OPERATIONS — CODE */}
                <Section id="operations">
                    <SectionTitle>Heap Operations — Code</SectionTitle>

                    <Card>
                        <CardTitle>Node-Level Index Formulas (0-indexed)</CardTitle>
                        <div className="bg-slate-950 p-5 rounded-xl text-sm leading-7 text-slate-300 font-mono">
                            <p className="text-cyan-400">For a node at index i (0-indexed array):</p>
                            <p>Left  child  = 2 * i + 1</p>
                            <p>Right child  = 2 * i + 2</p>
                            <p>Parent       = (i - 1) / 2  ← integer division</p>
                            <p className="text-slate-500 mt-3">Last non-leaf (start of Build Heap) = n / 2 - 1  (integer division)</p>
                            <p className="text-slate-500">Leaf nodes occupy indices: n/2  to  n-1</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>Max Heap — C Implementation</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.6] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>
#define MAX 100

int heap[MAX];
int n = 0;   // current heap size

/* ── Sift Down (Heapify Down) ──
   Restores heap property downward from index i.
   Called after extract-max or during Build Heap. */
void siftDown(int i) {
    while (1) {
        int largest = i;
        int l = 2 * i + 1;
        int r = 2 * i + 2;

        if (l < n && heap[l] > heap[largest]) largest = l;
        if (r < n && heap[r] > heap[largest]) largest = r;

        if (largest == i) break;   // heap property satisfied

        // swap
        int tmp = heap[i]; heap[i] = heap[largest]; heap[largest] = tmp;
        i = largest;
    }
}

/* ── Sift Up (Heapify Up) ──
   Restores heap property upward from index i.
   Called after insert. */
void siftUp(int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap[i] <= heap[parent]) break;   // heap property satisfied
        int tmp = heap[i]; heap[i] = heap[parent]; heap[parent] = tmp;
        i = parent;
    }
}

/* ── Insert ── O(log n) */
void insert(int val) {
    heap[n] = val;   // place at end
    siftUp(n);       // bubble up
    n++;
}

/* ── Peek (get max) ── O(1) */
int peekMax() {
    return heap[0];   // root is always the max
}

/* ── Extract Max ── O(log n) */
int extractMax() {
    int maxVal = heap[0];
    heap[0] = heap[n - 1];   // move last to root
    n--;
    siftDown(0);              // push new root down
    return maxVal;
}

/* ── Build Heap (Heapify) ── O(n) ──
   Converts an arbitrary array into a valid Max Heap in-place. */
void buildHeap(int arr[], int size) {
    for (int i = 0; i < size; i++) heap[i] = arr[i];
    n = size;
    // start from last non-leaf and heapify downward
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(i);
}

int main() {
    int arr[] = {4, 10, 3, 5, 1, 8, 7, 9, 2, 6};
    buildHeap(arr, 10);
    printf("Max: %d\\n", peekMax());   // 10

    while (n > 0) printf("%d ", extractMax());
    // 10 9 8 7 6 5 4 3 2 1  (sorted descending)
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>Min Heap — C++ Class Implementation</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.6] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <iostream>
#include <vector>
#include <stdexcept>
using namespace std;

class MinHeap {
    vector<int> h;   // underlying array

    void siftUp(int i) {
        while (i > 0) {
            int parent = (i - 1) / 2;
            if (h[i] >= h[parent]) break;
            swap(h[i], h[parent]);
            i = parent;
        }
    }

    void siftDown(int i) {
        int n = h.size();
        while (true) {
            int smallest = i;
            int l = 2 * i + 1, r = 2 * i + 2;
            if (l < n && h[l] < h[smallest]) smallest = l;
            if (r < n && h[r] < h[smallest]) smallest = r;
            if (smallest == i) break;
            swap(h[i], h[smallest]);
            i = smallest;
        }
    }

public:
    void insert(int val) {
        h.push_back(val);
        siftUp(h.size() - 1);
    }

    int peekMin() const {
        if (h.empty()) throw runtime_error("Heap is empty");
        return h[0];
    }

    int extractMin() {
        if (h.empty()) throw runtime_error("Heap is empty");
        int minVal = h[0];
        h[0] = h.back();
        h.pop_back();
        if (!h.empty()) siftDown(0);
        return minVal;
    }

    // Build heap from vector in O(n) — better than n inserts O(n log n)
    void buildHeap(vector<int>& arr) {
        h = arr;
        for (int i = (int)h.size() / 2 - 1; i >= 0; i--) siftDown(i);
    }

    int size() const { return h.size(); }
    bool empty() const { return h.empty(); }
};

int main() {
    MinHeap mh;
    vector<int> arr = {5, 3, 8, 1, 9, 2, 7};
    mh.buildHeap(arr);

    cout << "Min: " << mh.peekMin() << "\\n";   // 1
    while (!mh.empty()) cout << mh.extractMin() << " ";
    // 1 2 3 5 7 8 9   (sorted ascending)
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>STL Priority Queue (C++) — Ready-to-Use</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.6] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    // ── MAX Priority Queue (default) ──
    priority_queue<int> maxPQ;
    maxPQ.push(5); maxPQ.push(1); maxPQ.push(9); maxPQ.push(3);

    cout << "Max: " << maxPQ.top() << "\\n";   // 9
    maxPQ.pop();                                // removes 9
    cout << "Next: " << maxPQ.top() << "\\n";  // 5

    // ── MIN Priority Queue (use greater<int>) ──
    priority_queue<int, vector<int>, greater<int>> minPQ;
    minPQ.push(5); minPQ.push(1); minPQ.push(9); minPQ.push(3);

    cout << "Min: " << minPQ.top() << "\\n";   // 1
    minPQ.pop();
    cout << "Next: " << minPQ.top() << "\\n";  // 3

    return 0;
}

// Common operations:
// pq.push(val)   — O(log n) insert
// pq.top()       — O(1)     peek
// pq.pop()       — O(log n) extract
// pq.size()      — O(1)
// pq.empty()     — O(1)`}
                        </pre>
                    </Card>
                </Section>

                {/* HEAPIFY DEEP DIVE */}
                <Section id="heapify">
                    <SectionTitle>Heapify — Deep Dive</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        There are two heapify directions: <span className="text-cyan-400 font-semibold">Sift Up</span> (used after insert) and
                        <span className="text-cyan-400 font-semibold"> Sift Down</span> (used after extract and during Build Heap).
                        Understanding when to use which is critical.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        <Card className="!mb-0">
                            <CardTitle>Sift Up (Heapify Up)</CardTitle>
                            <p className="text-slate-400 text-sm mb-4 leading-6">
                                New element is placed at the <strong className="text-white">end</strong> of the array (rightmost slot of last level).
                                It may be larger (Max) or smaller (Min) than its parent — so it bubbles up.
                            </p>
                            <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.6] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`// Max Heap sift up
void siftUp(int heap[], int i) {
    while (i > 0) {
        int p = (i - 1) / 2;
        if (heap[i] <= heap[p]) break;
        swap(heap[i], heap[p]);
        i = p;
    }
}`}
                            </pre>
                            <p className="text-xs text-slate-500 mt-3">Time: O(log n) — at most one path root to leaf</p>
                        </Card>

                        <Card className="!mb-0">
                            <CardTitle>Sift Down (Heapify Down)</CardTitle>
                            <p className="text-slate-400 text-sm mb-4 leading-6">
                                An element at some index may be smaller (Max) or larger (Min) than its children.
                                It sinks down by swapping with the dominant child repeatedly.
                            </p>
                            <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.6] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`// Max Heap sift down
void siftDown(int heap[], int i, int n) {
    while (true) {
        int best = i;
        int l = 2*i+1, r = 2*i+2;
        if (l < n && heap[l] > heap[best]) best = l;
        if (r < n && heap[r] > heap[best]) best = r;
        if (best == i) break;
        swap(heap[i], heap[best]);
        i = best;
    }
}`}
                            </pre>
                            <p className="text-xs text-slate-500 mt-3">Time: O(log n) — at most one path root to leaf</p>
                        </Card>
                    </div>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why is Build Heap O(n) and not O(n log n)?</h3>
                        <p className="text-slate-300 leading-7">
                            Inserting n elements one by one is O(n log n). But the bottom-up Build Heap is smarter:
                            nodes near the <span className="text-cyan-400 font-semibold">bottom do very little work</span> (1–2 swaps for leaf-adjacent nodes)
                            while only a few nodes at the top need many swaps. Summing the work across all levels
                            with a geometric series gives O(n) total comparisons — not O(n log n).
                        </p>
                    </NoteBox>
                </Section>

                {/* HEAP SORT */}
                <Section id="heapsort">
                    <SectionTitle>Heap Sort</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        Heap Sort uses the Max Heap to sort an array <span className="text-cyan-400 font-semibold">in-place</span> in
                        O(n log n) — no extra memory needed. It has two phases: Build Max Heap, then repeatedly extract the max.
                    </p>

                    <Card>
                        <CardTitle>Heap Sort — C Implementation</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.6] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>

void swap(int* a, int* b) { int t = *a; *a = *b; *b = t; }

/* ── Sift Down for a sub-heap of size 'size' rooted at index i ── */
void siftDown(int arr[], int i, int size) {
    int largest = i;
    int l = 2 * i + 1;
    int r = 2 * i + 2;

    if (l < size && arr[l] > arr[largest]) largest = l;
    if (r < size && arr[r] > arr[largest]) largest = r;

    if (largest != i) {
        swap(&arr[i], &arr[largest]);
        siftDown(arr, largest, size);   // recurse on affected subtree
    }
}

/* ── Heap Sort ── O(n log n) time, O(1) space ── */
void heapSort(int arr[], int n) {
    // PHASE 1: Build Max Heap — O(n)
    for (int i = n / 2 - 1; i >= 0; i--)
        siftDown(arr, i, n);

    // PHASE 2: Extract elements one by one — O(n log n)
    for (int end = n - 1; end > 0; end--) {
        // Move current max (root) to its correct sorted position
        swap(&arr[0], &arr[end]);
        // Restore heap property on the reduced heap [0 .. end-1]
        siftDown(arr, 0, end);
    }
}

int main() {
    int arr[] = {5, 3, 8, 1, 9, 2, 7, 4, 6};
    int n = sizeof(arr) / sizeof(arr[0]);

    heapSort(arr, n);

    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    // Output: 1 2 3 4 5 6 7 8 9
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>Heap Sort — C++ Implementation</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.6] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <iostream>
#include <algorithm>   // std::swap
using namespace std;

void siftDown(int arr[], int i, int n) {
    while (true) {
        int largest = i;
        int l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && arr[l] > arr[largest]) largest = l;
        if (r < n && arr[r] > arr[largest]) largest = r;
        if (largest == i) break;
        swap(arr[i], arr[largest]);
        i = largest;
    }
}

void heapSort(int arr[], int n) {
    // Build Max Heap
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(arr, i, n);

    // Extract max elements one by one
    for (int end = n - 1; end > 0; end--) {
        swap(arr[0], arr[end]);      // move max to sorted region
        siftDown(arr, 0, end);       // restore heap on [0..end-1]
    }
}

int main() {
    int arr[] = {4, 10, 3, 5, 1, 8, 7, 9, 2, 6};
    int n = 10;
    heapSort(arr, n);
    for (int i = 0; i < n; i++) cout << arr[i] << " ";
    // 1 2 3 4 5 6 7 8 9 10
    return 0;
}`}
                        </pre>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">Heap Sort vs Quick Sort vs Merge Sort</h3>
                        <div className="overflow-hidden">
                            <table className="w-full text-sm border border-slate-700">
                                <thead>
                                    <tr className="bg-slate-900">
                                        {["Algorithm", "Best", "Average", "Worst", "Space", "Stable?"].map(h => (
                                            <th key={h} className="p-2 border border-slate-700 text-cyan-400 text-left">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["Heap Sort",   "O(n log n)", "O(n log n)", "O(n log n)", "O(1)",    "No"],
                                        ["Quick Sort",  "O(n log n)", "O(n log n)", "O(n²)",       "O(log n)","No"],
                                        ["Merge Sort",  "O(n log n)", "O(n log n)", "O(n log n)", "O(n)",    "Yes"],
                                    ].map(([algo, best, avg, worst, space, stable], i) => (
                                        <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                            <td className="p-2 border border-slate-700 text-white font-semibold">{algo}</td>
                                            <td className="p-2 border border-slate-700 text-green-400 font-mono">{best}</td>
                                            <td className="p-2 border border-slate-700 text-yellow-400 font-mono">{avg}</td>
                                            <td className="p-2 border border-slate-700 text-red-400 font-mono">{worst}</td>
                                            <td className="p-2 border border-slate-700 text-purple-300 font-mono">{space}</td>
                                            <td className={`p-2 border border-slate-700 font-semibold ${stable === "Yes" ? "text-green-400" : "text-red-400"}`}>{stable}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </TipBox>
                </Section>

                {/* PRIORITY QUEUE */}
                <Section id="priority-queue">
                    <SectionTitle>Priority Queue</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        A Priority Queue is an <span className="text-cyan-400 font-semibold">abstract data type</span> where
                        each element has a priority and the element with the highest (or lowest) priority is always dequeued first.
                        The Heap is its most efficient concrete implementation.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">Priority Queue Operations</h3>
                            <div className="overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-slate-700">
                                            <th className="p-2 text-slate-400 text-left">Operation</th>
                                            <th className="p-2 text-slate-400 text-left">Heap</th>
                                            <th className="p-2 text-slate-400 text-left">Sorted Array</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            ["Insert",       "O(log n)", "O(n)"],
                                            ["Peek min/max", "O(1)",     "O(1)"],
                                            ["Extract",      "O(log n)", "O(1)"],
                                            ["Build from n", "O(n)",     "O(n log n)"],
                                        ].map(([op, heap, arr], i) => (
                                            <tr key={i} className="border-b border-slate-700/50">
                                                <td className="p-2 text-white">{op}</td>
                                                <td className="p-2 text-green-400 font-mono">{heap}</td>
                                                <td className="p-2 text-red-400 font-mono">{arr}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">Real-World Uses</h3>
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5">
                                <li>Dijkstra's shortest path — always expand lowest-cost node</li>
                                <li>Prim's MST — always pick the minimum-weight edge</li>
                                <li>A* search — f(n) = g(n) + h(n) priority</li>
                                <li>CPU task scheduling — highest priority process runs first</li>
                                <li>Event-driven simulation — process next event by timestamp</li>
                                <li>Median maintenance — two heaps trick</li>
                                <li>K-way merge of sorted arrays</li>
                            </ul>
                        </div>
                    </div>

                    <Card>
                        <CardTitle>Custom Priority Queue — C++ with Pairs</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.6] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <iostream>
#include <queue>
#include <utility>
using namespace std;

// Min Priority Queue of (cost, node) pairs
// Used in Dijkstra's algorithm
typedef pair<int, int> pii;   // {distance, node}

int main() {
    // Min heap on the first element of the pair (cost)
    priority_queue<pii, vector<pii>, greater<pii>> minPQ;

    minPQ.push({10, 1});   // node 1, cost 10
    minPQ.push({5,  2});   // node 2, cost 5
    minPQ.push({15, 3});   // node 3, cost 15
    minPQ.push({2,  4});   // node 4, cost 2

    while (!minPQ.empty()) {
        auto [cost, node] = minPQ.top();
        minPQ.pop();
        cout << "Process node " << node
             << " with cost " << cost << "\\n";
    }
    // Process node 4 with cost 2
    // Process node 2 with cost 5
    // Process node 1 with cost 10
    // Process node 3 with cost 15
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* APPLICATIONS */}
                <Section id="applications">
                    <SectionTitle>Real-World Applications</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { title: "Priority Queues",       desc: "The fundamental use case — OS schedulers, event queues, and network routers use heaps to always pick the highest-priority item in O(log n)." },
                            { title: "Dijkstra's Algorithm",  desc: "Min Heap drives the greedy selection of the next unvisited vertex with the smallest known distance — O((V + E) log V) total." },
                            { title: "Prim's MST Algorithm",  desc: "Min Priority Queue selects the cheapest edge that connects the growing MST to a new vertex, similar to Dijkstra's." },
                            { title: "Heap Sort",             desc: "An O(n log n), O(1) space in-place sorting algorithm directly built on the Max Heap's extract-max operation." },
                            { title: "K-th Largest/Smallest", desc: "Maintain a Min Heap of size k: after processing all n elements, the root holds the k-th largest. O(n log k) — better than full sort." },
                            { title: "Median Maintenance",    desc: "Two heaps trick: a Max Heap of the lower half + a Min Heap of the upper half → O(log n) insert, O(1) median query." },
                            { title: "Huffman Coding",        desc: "A Min Priority Queue repeatedly extracts the two lowest-frequency symbols to build the optimal prefix-free Huffman tree." },
                            { title: "Merge K Sorted Lists",  desc: "Push one element from each list into a Min Heap, extract min, push the next from that list — O(n log k) total for k lists." },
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
                    <SectionTitle>When to Use a Heap?</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { cond: "Need fast access to the minimum or maximum element",      use: "Heap (Min or Max)",              reason: "O(1) peek, O(log n) insert/extract" },
                            { cond: "Need to process elements in priority order",              use: "Min or Max Heap (Priority Queue)", reason: "The defining use case for heaps" },
                            { cond: "Need in-place O(n log n) sorting with O(1) extra space", use: "Heap Sort",                       reason: "Only O(n log n) sort that is truly in-place" },
                            { cond: "Need to find k-th largest/smallest from n elements",     use: "Min Heap of size k",              reason: "O(n log k) — no need to sort everything" },
                            { cond: "Need to maintain a running median dynamically",           use: "Two Heaps (Max + Min)",           reason: "O(log n) insert, O(1) median query" },
                            { cond: "Need to search for an arbitrary element",                 use: "BST or Hash Map (not Heap)",      reason: "Heap search is O(n); BST gives O(log n)" },
                            { cond: "Need stable sorting (equal keys keep original order)",    use: "Merge Sort (not Heap Sort)",      reason: "Heap Sort is not stable due to swap operations" },
                            { cond: "Need shortest path in a weighted graph",                  use: "Heap + Dijkstra's",               reason: "Min Heap always selects the next closest vertex" },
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
                    <SectionTitle>Heap MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 text-[6.5px] min-[380px]:text-[7.5px] sm:text-[11px] lg:text-sm leading-[1.45] sm:leading-5 mb-6">{questions.length} questions covering heap properties, operations, complexity, heap sort, and priority queues.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <div className="[&_ul]:!pl-4 sm:[&_ul]:!pl-8 [&_ul]:!space-y-1 sm:[&_ul]:!space-y-2 lg:[&_ul]:!space-y-3 [&_li]:!text-[8px] min-[380px]:[&_li]:!text-[9px] sm:[&_li]:!text-xs lg:[&_li]:!text-lg [&_li]:!leading-4 sm:[&_li]:!leading-5 lg:[&_li]:!leading-normal">
                    <BulletList items={[
                        "Implement a Max Heap and Min Heap from scratch (insert, extract, peek, sift up/down)",
                        "Implement Heap Sort (both phases: Build Heap + extraction)",
                        "Find the K-th largest element in an array using a heap",
                        "Find the K-th smallest element in an array using a heap",
                        "Merge K sorted linked lists or arrays using a Min Heap",
                        "Find the median from a data stream (Two-Heaps trick)",
                        "Find the top K frequent elements using a heap",
                        "Implement a Priority Queue with decrease-key operation",
                        "Check if a given array represents a valid Max Heap",
                        "Build a heap in O(n) time (explain why it's not O(n log n))",
                        "Explain the difference between a Heap and a BST",
                        "Connect ropes with minimum cost (greedy + Min Heap)",
                        "Rearrange a string so no two adjacent characters are the same (Max Heap)",
                        "Implement Dijkstra's shortest path using a Min Priority Queue",
                    ]} />
                    </div>
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            { num: 215,  title: "Kth Largest Element in an Array",                diff: "Medium", tag: "Min Heap" },
                            { num: 703,  title: "Kth Largest Element in a Stream",                diff: "Easy",   tag: "Min Heap" },
                            { num: 347,  title: "Top K Frequent Elements",                         diff: "Medium", tag: "Min Heap" },
                            { num: 295,  title: "Find Median from Data Stream",                    diff: "Hard",   tag: "Two Heaps" },
                            { num: 23,   title: "Merge K Sorted Lists",                            diff: "Hard",   tag: "Min Heap" },
                            { num: 1046, title: "Last Stone Weight",                               diff: "Easy",   tag: "Max Heap" },
                            { num: 973,  title: "K Closest Points to Origin",                      diff: "Medium", tag: "Max Heap / Sort" },
                            { num: 621,  title: "Task Scheduler",                                  diff: "Medium", tag: "Max Heap / Greedy" },
                            { num: 355,  title: "Design Twitter",                                  diff: "Medium", tag: "Min Heap" },
                            { num: 1845, title: "Seat Reservation Manager",                        diff: "Medium", tag: "Min Heap" },
                            { num: 502,  title: "IPO",                                             diff: "Hard",   tag: "Two Heaps / Greedy" },
                            { num: 786,  title: "K-th Smallest Prime Fraction",                    diff: "Medium", tag: "Min Heap / Binary Search" },
                            { num: 378,  title: "Kth Smallest Element in a Sorted Matrix",        diff: "Medium", tag: "Min Heap" },
                            { num: 767,  title: "Reorganize String",                               diff: "Medium", tag: "Max Heap / Greedy" },
                            { num: 2542, title: "Maximum Subsequence Score",                       diff: "Medium", tag: "Min Heap / Greedy" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-1.5 py-1.5 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-0.5 sm:gap-3 min-w-0">
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm w-6 sm:w-8 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap ${
                                        diff === "Easy"   ? "bg-green-500/20 text-green-400"   :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400"  :
                                        "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-7 lg:mb-10">
                    <h2 className="text-base min-[380px]:text-lg sm:text-xl lg:text-4xl font-bold text-cyan-400 mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            "Heap = Complete Binary Tree + Heap Property (parent ≥ or ≤ children)",
                            "Max Heap → root is maximum | Min Heap → root is minimum",
                            "Insert: add at end → sift UP — O(log n)",
                            "Extract: swap root with last → sift DOWN — O(log n)",
                            "Peek (min/max): just return heap[0] — O(1)",
                            "Build Heap (Heapify all): O(n) — not O(n log n)",
                            "Array formulas: left=2i+1, right=2i+2, parent=(i-1)/2",
                            "Last non-leaf node: index n/2-1 (start of Build Heap)",
                            "Heap Sort: Build Max Heap O(n) + extract n times O(n log n) = O(n log n)",
                            "Heap Sort: O(1) space (in-place), NOT stable",
                            "Priority Queue: backed by heap — O(log n) insert/extract, O(1) peek",
                            "Two Heaps trick → O(log n) insert, O(1) median query",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1 sm:gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm leading-4 sm:leading-5">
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

export default Heap;