
import { useState, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives
───────────────────────────────────────── */
function SectionTitle({ children }) {
    return <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-5">{children}</h2>;
}
function Card({ children, className = "" }) {
    return <div className={`bg-slate-800 p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 ${className}`}>{children}</div>;
}
function CardTitle({ children }) {
    return <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-300 mb-3 sm:mb-4">{children}</h3>;
}
function NoteBox({ children }) {
    return <div className="bg-yellow-500/10 border border-yellow-500 p-5 rounded-2xl mb-6">{children}</div>;
}
function TipBox({ children }) {
    return <div className="bg-cyan-500/10 border border-cyan-500 p-6 rounded-2xl">{children}</div>;
}
function BulletList({ items }) {
    return (
        <ul className="list-disc pl-5 sm:pl-8 text-slate-300 space-y-2 sm:space-y-3 text-[9px] min-[380px]:text-[10px] sm:text-sm lg:text-lg">
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    );
}
function Section({ children, id }) {
    return (
        <div id={id} className="bg-slate-900 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-10 scroll-mt-6 min-w-0">
            {children}
        </div>
    );
}
function ComplexityBar({ traversal, search, height, space, structure }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
                { label: "Traversal", val: traversal, color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
                { label: "Search (unsorted)", val: search, color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                { label: "Height/Depth", val: height, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-600" },
                { label: "Space (recursion)", val: space, color: "text-purple-300", bg: "bg-purple-500/10 border-purple-600" },
            ].map(({ label, val, color, bg }) => (
                <div key={label} className={`border rounded-xl p-3 text-center ${bg}`}>
                    <p className="text-slate-400 text-xs mb-1">{label}</p>
                    <p className={`font-bold font-mono text-sm ${color}`}>{val}</p>
                </div>
            ))}
            {structure && (
                <div className="col-span-2 sm:col-span-4 border rounded-xl p-3 text-center bg-slate-700/40 border-slate-600">
                    <p className="text-slate-400 text-xs mb-1">Underlying Structure</p>
                    <p className="font-bold font-mono text-sm text-white">{structure}</p>
                </div>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Tree Traversal Visualizer (original)
───────────────────────────────────────── */
function TreeVisualizer() {
    const NODES = [
        { id: 1, val: 1, x: 350, y: 40 }, { id: 2, val: 2, x: 175, y: 150 },
        { id: 3, val: 3, x: 525, y: 150 }, { id: 4, val: 4, x: 87, y: 260 },
        { id: 5, val: 5, x: 262, y: 260 }, { id: 6, val: 6, x: 437, y: 260 },
        { id: 7, val: 7, x: 612, y: 260 },
    ];
    const EDGES = [[1,2],[1,3],[2,4],[2,5],[3,6],[3,7]];
    const ORDERS = {
        preorder: [1,2,4,5,3,6,7], inorder: [4,2,5,1,6,3,7],
        postorder: [4,5,2,6,7,3,1], levelorder: [1,2,3,4,5,6,7],
    };
    const labels = {
        preorder: "Preorder — Root → Left → Right", inorder: "Inorder — Left → Root → Right",
        postorder: "Postorder — Left → Right → Root", levelorder: "Level Order (BFS) — level by level, left to right",
    };
    const [traversal, setTraversal] = useState("preorder");
    const [visited, setVisited] = useState([]);
    const [current, setCurrent] = useState(null);
    const [running, setRunning] = useState(false);
    const stopRef = useRef(false);
    const delay = ms => new Promise(r => setTimeout(r, ms));
    const run = async () => {
        stopRef.current = false; setRunning(true); setVisited([]); setCurrent(null);
        for (const id of ORDERS[traversal]) {
            if (stopRef.current) break;
            setCurrent(id); await delay(550); setVisited(v => [...v, id]); await delay(80);
        }
        setCurrent(null); setRunning(false);
    };
    const reset = () => { stopRef.current = true; setVisited([]); setCurrent(null); setRunning(false); };
    const selectTraversal = key => { reset(); setTraversal(key); };
    return (
        <Card>
            <CardTitle>Tree Traversal — Live Visualizer</CardTitle>
            <div className="flex gap-2 mb-6 flex-wrap">
                {Object.keys(ORDERS).map(key => (
                    <button key={key} onClick={() => selectTraversal(key)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${traversal === key ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        {key === "levelorder" ? "Level Order" : key.charAt(0).toUpperCase() + key.slice(1)}
                    </button>
                ))}
            </div>
            <svg viewBox="0 0 700 320" className="w-full h-auto mb-4">
                {EDGES.map(([a,b], i) => {
                    const na = NODES.find(n => n.id === a), nb = NODES.find(n => n.id === b);
                    return <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="#475569" strokeWidth="2" />;
                })}
                {NODES.map(n => {
                    const isVisited = visited.includes(n.id), isCurrent = current === n.id;
                    return (
                        <g key={n.id}>
                            <circle cx={n.x} cy={n.y} r="26"
                                fill={isCurrent ? "#facc15" : isVisited ? "rgba(34,197,94,0.18)" : "#1e293b"}
                                stroke={isCurrent ? "#facc15" : isVisited ? "#22c55e" : "#475569"} strokeWidth="3" />
                            <text x={n.x} y={n.y+6} textAnchor="middle" fontSize="18" fontWeight="bold"
                                fill={isCurrent ? "#000000" : isVisited ? "#86efac" : "#cbd5e1"} fontFamily="monospace">{n.val}</text>
                        </g>
                    );
                })}
            </svg>
            <p className="text-cyan-400 text-sm font-semibold mb-2">{labels[traversal]}</p>
            <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-4 min-h-[56px] flex items-center flex-wrap gap-2">
                {visited.length === 0 && <span className="text-slate-500 text-sm">Output will appear here as nodes are visited...</span>}
                {visited.map((id, i) => (
                    <span key={i} className="bg-green-500/20 border border-green-500 text-green-300 font-mono font-bold px-3 py-1 rounded-lg text-sm">
                        {NODES.find(n => n.id === id).val}
                    </span>
                ))}
            </div>
            <div className="flex gap-3">
                <button onClick={run} disabled={running}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-5 py-2 rounded-xl font-bold text-sm transition-all">
                    {running ? "Traversing..." : "▶ Run Traversal"}
                </button>
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-5 py-2 rounded-xl font-bold text-sm transition-all">Reset</button>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   NEW: Tree Construction Visualizer
───────────────────────────────────────── */
function TreeConstructionVisualizer() {
    // Preorder + Inorder → tree
    // Tree: [1,2,4,5,3,6,7]  preorder:[1,2,4,5,3,6,7]  inorder:[4,2,5,1,6,3,7]
    const EXAMPLES = {
        "Pre + In → Tree": {
            preorder: [1,2,4,5,3,6,7],
            inorder:  [4,2,5,1,6,3,7],
            postorder:[4,5,2,6,7,3,1],
            steps: [
                { highlight: 0, note: "Preorder[0] = 1 → ROOT of tree", root: 1, leftIn: [4,2,5], rightIn: [6,3,7] },
                { highlight: 1, note: "Root=1 splits Inorder: LEFT=[4,2,5] RIGHT=[6,3,7]. Next in preorder for left subtree: 2 → ROOT of left", root: 2, leftIn: [4], rightIn: [5] },
                { highlight: 2, note: "Root=2 splits LEFT inorder: [4] [5]. Next in preorder: 4 → left child of 2", root: 4, leftIn: [], rightIn: [] },
                { highlight: 3, note: "4 is a leaf (nothing left of it in inorder). Next: 5 → right child of 2", root: 5, leftIn: [], rightIn: [] },
                { highlight: 4, note: "Back to right subtree of root(1). Next in preorder: 3 → ROOT of right subtree", root: 3, leftIn: [6], rightIn: [7] },
                { highlight: 5, note: "Root=3 splits RIGHT inorder: [6] [7]. Next preorder: 6 → left child of 3", root: 6, leftIn: [], rightIn: [] },
                { highlight: 6, note: "Next preorder: 7 → right child of 3. Tree complete!", root: 7, leftIn: [], rightIn: [] },
            ]
        },
        "Post + In → Tree": {
            preorder: [1,2,4,5,3,6,7],
            inorder:  [4,2,5,1,6,3,7],
            postorder:[4,5,2,6,7,3,1],
            steps: [
                { highlight: 6, note: "Postorder LAST = 1 → ROOT of tree", root: 1, leftIn: [4,2,5], rightIn: [6,3,7] },
                { highlight: 5, note: "Root=1 splits inorder. RIGHT subtree postorder last: 3 → root of right", root: 3, leftIn: [6], rightIn: [7] },
                { highlight: 4, note: "Root=3 splits right inorder. RIGHT post last: 7 → right child of 3", root: 7, leftIn: [], rightIn: [] },
                { highlight: 3, note: "Left of 3: postorder last in [6] = 6 → left child of 3", root: 6, leftIn: [], rightIn: [] },
                { highlight: 2, note: "LEFT subtree of 1. Postorder last in [4,5,2] = 2 → root of left", root: 2, leftIn: [4], rightIn: [5] },
                { highlight: 1, note: "Root=2 splits left inorder. Post last in [4,5] for left = 5 → right child of 2", root: 5, leftIn: [], rightIn: [] },
                { highlight: 0, note: "Remaining [4] → left child of 2. Tree complete!", root: 4, leftIn: [], rightIn: [] },
            ]
        },
    };

    const [mode, setMode] = useState("Pre + In → Tree");
    const [step, setStep] = useState(0);
    const ex = EXAMPLES[mode];
    const cur = ex.steps[step];

    // Fixed SVG tree positions
    const nodes = [
        { id: 0, val: ex.preorder[0], x: 350, y: 50 },
        { id: 1, val: ex.preorder[1], x: 175, y: 150 },
        { id: 2, val: ex.preorder[2], x: 87,  y: 250 },
        { id: 3, val: ex.preorder[3], x: 262, y: 250 },
        { id: 4, val: ex.preorder[4], x: 525, y: 150 },
        { id: 5, val: ex.preorder[5], x: 437, y: 250 },
        { id: 6, val: ex.preorder[6], x: 612, y: 250 },
    ];
    const edges = [[0,1],[0,4],[1,2],[1,3],[4,5],[4,6]];

    return (
        <Card>
            <CardTitle>Tree Construction — Step-by-Step Visualizer</CardTitle>
            <div className="flex gap-2 mb-5 flex-wrap">
                {Object.keys(EXAMPLES).map(k => (
                    <button key={k} onClick={() => { setMode(k); setStep(0); }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === k ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>{k}</button>
                ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {/* Arrays */}
                <div className="space-y-3">
                    {["preorder","inorder","postorder"].map(arr => (
                        <div key={arr}>
                            <p className="text-xs text-slate-400 font-mono mb-1 capitalize">{arr}:</p>
                            <div className="flex gap-1 flex-wrap">
                                {ex[arr].map((v, i) => {
                                    const isHighlight = arr === (mode.startsWith("Pre") ? "preorder" : "postorder") && i === cur.highlight;
                                    return (
                                        <div key={i} className={`w-8 h-8 flex items-center justify-center rounded border font-bold text-sm font-mono transition-all
                                            ${isHighlight ? "border-yellow-400 bg-yellow-400/20 text-yellow-300 scale-110" : "border-slate-600 bg-slate-900 text-slate-300"}`}>{v}</div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                    <div className="bg-slate-950 border border-slate-700 rounded-xl p-3 min-h-[60px]">
                        <p className="text-cyan-300 text-xs font-mono leading-5">Step {step+1}/{ex.steps.length}: {cur.note}</p>
                        {cur.leftIn.length > 0 && <p className="text-green-400 text-xs font-mono mt-1">Left partition: [{cur.leftIn.join(",")}]</p>}
                        {cur.rightIn.length > 0 && <p className="text-purple-400 text-xs font-mono">Right partition: [{cur.rightIn.join(",")}]</p>}
                    </div>
                    <div className="flex gap-2">
                        <button onClick={() => setStep(s => Math.max(0, s-1))} disabled={step===0}
                            className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-40 text-white rounded-lg text-xs font-bold">← Prev</button>
                        <button onClick={() => setStep(s => Math.min(ex.steps.length-1, s+1))} disabled={step===ex.steps.length-1}
                            className="px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white rounded-lg text-xs font-bold">Next →</button>
                        <button onClick={() => setStep(0)} className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-bold">↺ Reset</button>
                    </div>
                </div>
                {/* Tree SVG */}
                <div>
                    <p className="text-xs text-slate-400 font-mono mb-1">Constructed tree:</p>
                    <svg viewBox="0 0 700 320" className="w-full h-auto">
                        {edges.map(([a,b], i) => {
                            const na = nodes[a], nb = nodes[b];
                            const revealed = b <= step;
                            return revealed ? <line key={i} x1={na.x} y1={na.y} x2={nb.x} y2={nb.y} stroke="#475569" strokeWidth="2" /> : null;
                        })}
                        {nodes.map((n, i) => {
                            const revealed = i <= step;
                            const isCurrent = i === step;
                            if (!revealed) return null;
                            return (
                                <g key={i}>
                                    <circle cx={n.x} cy={n.y} r="26"
                                        fill={isCurrent ? "#facc15" : "rgba(34,197,94,0.18)"}
                                        stroke={isCurrent ? "#facc15" : "#22c55e"} strokeWidth="3" />
                                    <text x={n.x} y={n.y+6} textAnchor="middle" fontSize="18" fontWeight="bold"
                                        fill={isCurrent ? "#000" : "#86efac"} fontFamily="monospace">{n.val}</text>
                                </g>
                            );
                        })}
                    </svg>
                </div>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   NEW: AVL Tree Visualizer
───────────────────────────────────────── */
// Minimal AVL node
function avlHeight(node) { return node ? node.h : 0; }
function avlBf(node) { return node ? avlHeight(node.left) - avlHeight(node.right) : 0; }
function avlUpdate(node) {
    if (!node) return;
    node.h = 1 + Math.max(avlHeight(node.left), avlHeight(node.right));
}
function rotateRight(y) {
    const x = y.left, T2 = x.right;
    x.right = y; y.left = T2;
    avlUpdate(y); avlUpdate(x);
    return x;
}
function rotateLeft(x) {
    const y = x.right, T2 = y.left;
    y.left = x; x.right = T2;
    avlUpdate(x); avlUpdate(y);
    return y;
}
function avlInsert(node, key, log) {
    if (!node) { log.push(`Insert ${key} as new node`); return { key, left: null, right: null, h: 1 }; }
    if (key < node.key) { node.left = avlInsert(node.left, key, log); }
    else if (key > node.key) { node.right = avlInsert(node.right, key, log); }
    else { log.push(`${key} already exists`); return node; }
    avlUpdate(node);
    const bf = avlBf(node);
    if (bf > 1 && key < node.left.key) {
        log.push(`BF(${node.key})=${bf} → Left-Left case → Right Rotate at ${node.key}`);
        return rotateRight(node);
    }
    if (bf < -1 && key > node.right.key) {
        log.push(`BF(${node.key})=${bf} → Right-Right case → Left Rotate at ${node.key}`);
        return rotateLeft(node);
    }
    if (bf > 1 && key > node.left.key) {
        log.push(`BF(${node.key})=${bf} → Left-Right case → Left Rotate at ${node.left.key}, then Right Rotate at ${node.key}`);
        node.left = rotateLeft(node.left); return rotateRight(node);
    }
    if (bf < -1 && key < node.right.key) {
        log.push(`BF(${node.key})=${bf} → Right-Left case → Right Rotate at ${node.right.key}, then Left Rotate at ${node.key}`);
        node.right = rotateRight(node.right); return rotateLeft(node);
    }
    return node;
}
function avlMinNode(node) { let cur = node; while (cur.left) cur = cur.left; return cur; }
function avlDelete(node, key, log) {
    if (!node) { log.push(`${key} not found`); return null; }
    if (key < node.key) node.left = avlDelete(node.left, key, log);
    else if (key > node.key) node.right = avlDelete(node.right, key, log);
    else {
        log.push(`Found ${key} — deleting`);
        if (!node.left || !node.right) {
            const tmp = node.left || node.right;
            if (!tmp) { log.push(`Leaf node — simply remove`); return null; }
            log.push(`One child — replace with child`);
            node = tmp;
        } else {
            const successor = avlMinNode(node.right);
            log.push(`Two children — replace with inorder successor ${successor.key}`);
            node.key = successor.key;
            node.right = avlDelete(node.right, successor.key, log);
        }
    }
    avlUpdate(node);
    const bf = avlBf(node);
    if (bf > 1 && avlBf(node.left) >= 0) { log.push(`Rebalance: LL → Right Rotate at ${node.key}`); return rotateRight(node); }
    if (bf > 1 && avlBf(node.left) < 0) { log.push(`Rebalance: LR → Left Rotate at ${node.left.key} then Right Rotate at ${node.key}`); node.left = rotateLeft(node.left); return rotateRight(node); }
    if (bf < -1 && avlBf(node.right) <= 0) { log.push(`Rebalance: RR → Left Rotate at ${node.key}`); return rotateLeft(node); }
    if (bf < -1 && avlBf(node.right) > 0) { log.push(`Rebalance: RL → Right Rotate at ${node.right.key} then Left Rotate at ${node.key}`); node.right = rotateRight(node.right); return rotateLeft(node); }
    return node;
}

function flattenAVL(node, x, y, dx) {
    if (!node) return [];
    const self = { key: node.key, x, y, bf: avlBf(node), h: node.h };
    const ndx = dx / 2;
    return [
        self,
        ...flattenAVL(node.left,  x - dx, y + 80, ndx),
        ...flattenAVL(node.right, x + dx, y + 80, ndx),
    ];
}
function flattenEdges(node, x, y, dx, px, py) {
    if (!node) return [];
    const edges = px !== null ? [{ x1: px, y1: py, x2: x, y2: y }] : [];
    const ndx = dx / 2;
    return [
        ...edges,
        ...flattenEdges(node.left,  x - dx, y + 80, ndx, x, y),
        ...flattenEdges(node.right, x + dx, y + 80, ndx, x, y),
    ];
}

function AVLVisualizer() {
    const [root, setRoot] = useState(null);
    const [inputVal, setInputVal] = useState("");
    const [log, setLog] = useState([]);
    const [mode, setMode] = useState("insert");

    const doInsert = () => {
        const v = parseInt(inputVal); if (isNaN(v)) return;
        const l = []; const newRoot = avlInsert(root ? JSON.parse(JSON.stringify(root)) : null, v, l);
        setRoot(newRoot); setLog(l); setInputVal("");
    };
    const doDelete = () => {
        const v = parseInt(inputVal); if (isNaN(v)) return;
        const l = []; const newRoot = avlDelete(root ? JSON.parse(JSON.stringify(root)) : null, v, l);
        setRoot(newRoot); setLog(l); setInputVal("");
    };
    const doReset = () => { setRoot(null); setLog([]); setInputVal(""); };

    const nodes = root ? flattenAVL(root, 350, 40, 140) : [];
    const edges = root ? flattenEdges(root, 350, 40, 140, null, null) : [];
    const svgH = nodes.length > 0 ? Math.max(...nodes.map(n => n.y)) + 60 : 100;
    const bfColor = bf => bf > 1 || bf < -1 ? "#ef4444" : bf === 0 ? "#22c55e" : "#facc15";

    return (
        <Card>
            <CardTitle>AVL Tree — Interactive Insert &amp; Delete</CardTitle>
            <p className="text-slate-400 text-sm mb-4">Each node shows its <span className="text-cyan-400">value</span> and <span className="text-yellow-400">Balance Factor (BF = leftH − rightH)</span>. BF must stay in {"{-1, 0, 1}"}.</p>
            <div className="flex gap-2 mb-3 flex-wrap">
                {["insert","delete"].map(m => (
                    <button key={m} onClick={() => setMode(m)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${mode===m ? (m==="insert"?"bg-green-600 text-white":"bg-red-700 text-white") : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        {m === "insert" ? "Insert" : "Delete"}
                    </button>
                ))}
            </div>
            <div className="flex gap-2 mb-4 flex-wrap">
                <input value={inputVal} onChange={e => setInputVal(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && (mode==="insert" ? doInsert() : doDelete())}
                    placeholder="Enter integer…"
                    className="bg-slate-950 border border-slate-600 rounded-xl px-4 py-2 text-white font-mono text-sm focus:outline-none focus:border-cyan-500 w-40" />
                <button onClick={mode==="insert" ? doInsert : doDelete}
                    className={`px-4 py-2 rounded-xl font-bold text-sm text-white transition-all ${mode==="insert"?"bg-green-600 hover:bg-green-500":"bg-red-700 hover:bg-red-600"}`}>
                    {mode==="insert" ? "▶ Insert" : "▶ Delete"}
                </button>
                <button onClick={doReset} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-bold text-sm">↺ Reset</button>
            </div>
            {/* Quick presets */}
            <div className="flex gap-2 mb-4 flex-wrap">
                <span className="text-xs text-slate-500">Quick build:</span>
                <button onClick={() => { let r = null; for (const v of [30,20,40,10,25,35,50]) { const l=[]; r = avlInsert(r,v,l); } setRoot(r); setLog(["Loaded: 30,20,40,10,25,35,50"]); }}
                    className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg">Load example</button>
                <button onClick={() => { let r = null; for (const v of [10,20,30]) { const l=[]; r = avlInsert(r,v,l); } setRoot(r); setLog(["Loaded 10,20,30 → triggers LL case → RR rotation"]); }}
                    className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg">LL case demo</button>
            </div>
            {/* Legend */}
            <div className="flex flex-wrap gap-3 mb-3 text-xs">
                {[["BF=0","text-green-400","balanced"],["BF=±1","text-yellow-400","slight lean"],["BF>1 or <-1","text-red-400","VIOLATION → rotate"]].map(([l,c,d]) => (
                    <span key={l} className="flex items-center gap-1"><span className={`font-mono font-bold ${c}`}>{l}</span><span className="text-slate-500">{d}</span></span>
                ))}
            </div>
            {/* SVG */}
            <div className="bg-slate-950 rounded-xl overflow-auto">
                <svg viewBox={`0 0 700 ${Math.max(svgH,120)}`} className="w-full" style={{minHeight: 120}}>
                    {edges.map((e, i) => <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#475569" strokeWidth="2" />)}
                    {nodes.map((n, i) => (
                        <g key={i}>
                            <circle cx={n.x} cy={n.y} r="24" fill="#1e293b" stroke="#22c55e" strokeWidth="2.5" />
                            <text x={n.x} y={n.y+5} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#86efac" fontFamily="monospace">{n.key}</text>
                            <text x={n.x} y={n.y+38} textAnchor="middle" fontSize="10" fill={bfColor(n.bf)} fontFamily="monospace">BF={n.bf}</text>
                        </g>
                    ))}
                    {nodes.length === 0 && <text x="350" y="60" textAnchor="middle" fill="#475569" fontSize="14">Insert values to build AVL tree</text>}
                </svg>
            </div>
            {/* Log */}
            {log.length > 0 && (
                <div className="mt-3 bg-slate-950 border border-slate-700 rounded-xl p-3 max-h-36 overflow-y-auto">
                    {log.map((l, i) => (
                        <p key={i} className={`text-xs font-mono mb-0.5 ${l.includes("Rotate")||l.includes("Rebalance") ? "text-yellow-400" : l.includes("Insert") || l.includes("Found") ? "text-green-400" : "text-slate-400"}`}>▶ {l}</p>
                    ))}
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   NEW: B-Tree Visualizer
───────────────────────────────────────── */
// B-Tree of order t (min degree): each node has [t-1, 2t-1] keys
// Simplified visual-only B-Tree for t=2 (2-3-4 tree)
function BTreeVisualizer() {
    // We simulate a B-Tree of order 3 (max 2 keys per node, max 3 children)
    // Simple state-based: store as a list of levels for display
    const ORDER = 3; // max keys = ORDER-1 = 2

    // Full B-tree implementation
    function newBNode(leaf = true) { return { keys: [], children: [], leaf }; }

    function btSearch(node, k) {
        let i = 0;
        while (i < node.keys.length && k > node.keys[i]) i++;
        if (i < node.keys.length && node.keys[i] === k) return true;
        if (node.leaf) return false;
        return btSearch(node.children[i], k);
    }

    function btSplitChild(parent, i) {
        const t = Math.floor(ORDER / 2);
        const full = parent.children[i];
        const newNode = newBNode(full.leaf);
        const mid = t - 1 + (ORDER % 2 === 0 ? 0 : 0);
        const midKey = full.keys[t - 1];
        newNode.keys = full.keys.splice(t);
        if (!full.leaf) newNode.children = full.children.splice(t);
        full.keys.pop(); // remove mid from full
        parent.keys.splice(i, 0, midKey);
        parent.children.splice(i + 1, 0, newNode);
    }

    function btInsertNonFull(node, k) {
        let i = node.keys.length - 1;
        if (node.leaf) {
            while (i >= 0 && k < node.keys[i]) i--;
            node.keys.splice(i + 1, 0, k);
        } else {
            while (i >= 0 && k < node.keys[i]) i--;
            i++;
            if (node.children[i].keys.length === ORDER - 1) {
                btSplitChild(node, i);
                if (k > node.keys[i]) i++;
            }
            btInsertNonFull(node.children[i], k);
        }
    }

    function btInsert(root, k, log) {
        if (btSearch(root, k)) { log.push(`${k} already exists`); return root; }
        if (root.keys.length === ORDER - 1) {
            log.push(`Root is full (${ORDER-1} keys) → split root → tree grows in height`);
            const newRoot = newBNode(false);
            newRoot.children = [root];
            btSplitChild(newRoot, 0);
            btInsertNonFull(newRoot, k);
            log.push(`Inserted ${k} after root split`);
            return newRoot;
        }
        log.push(`Insert ${k} into non-full node`);
        btInsertNonFull(root, k);
        return root;
    }

    // Flatten B-tree for SVG
    function flattenBTree(node, x, y, dx) {
        if (!node) return { nodes: [], edges: [] };
        const self = { keys: [...node.keys], x, y, leaf: node.leaf };
        let allNodes = [self], allEdges = [];
        const numChildren = node.children.length;
        if (numChildren > 0) {
            const startX = x - (dx * (numChildren - 1)) / 2;
            node.children.forEach((child, ci) => {
                const cx = startX + ci * dx;
                const cy = y + 90;
                allEdges.push({ x1: x, y1: y + 20, x2: cx, y2: cy - 20 });
                const sub = flattenBTree(child, cx, cy, Math.max(dx / numChildren, 60));
                allNodes = [...allNodes, ...sub.nodes];
                allEdges = [...allEdges, ...sub.edges];
            });
        }
        return { nodes: allNodes, edges: allEdges };
    }

    const [btRoot, setBtRoot] = useState(newBNode(true));
    const [inputVal, setInputVal] = useState("");
    const [log, setLog] = useState([]);

    const doInsert = () => {
        const v = parseInt(inputVal); if (isNaN(v)) return;
        const l = [];
        const newRoot = btInsert(JSON.parse(JSON.stringify(btRoot)), v, l);
        setBtRoot(newRoot); setLog(l); setInputVal("");
    };
    const doReset = () => { setBtRoot(newBNode(true)); setLog([]); setInputVal(""); };

    const { nodes, edges } = flattenBTree(btRoot, 350, 50, 200);
    const svgH = nodes.length > 0 ? Math.max(...nodes.map(n => n.y)) + 60 : 100;

    return (
        <Card>
            <CardTitle>B-Tree (Order 3) — Interactive Visualizer</CardTitle>
            <p className="text-slate-400 text-sm mb-4">
                Order 3 → max <span className="text-cyan-400 font-bold">2 keys</span> per node, max <span className="text-cyan-400 font-bold">3 children</span>.
                When a node overflows (hits 2 keys), it <span className="text-yellow-400 font-bold">splits</span> — the median key moves up to the parent.
            </p>
            <div className="flex gap-2 mb-4 flex-wrap">
                <input value={inputVal} onChange={e => setInputVal(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && doInsert()}
                    placeholder="Insert value…"
                    className="bg-slate-950 border border-slate-600 rounded-xl px-4 py-2 text-white font-mono text-sm focus:outline-none focus:border-cyan-500 w-40" />
                <button onClick={doInsert} className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold text-sm">▶ Insert</button>
                <button onClick={doReset} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-bold text-sm">↺ Reset</button>
                <button onClick={() => { let r = newBNode(true); for (const v of [10,20,5,6,12,30,7,17]) { const l=[]; r = btInsert(JSON.parse(JSON.stringify(r)),v,l); } setBtRoot(r); setLog(["Loaded: 10,20,5,6,12,30,7,17"]); }}
                    className="text-xs px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg">Load example</button>
            </div>
            <div className="bg-slate-950 rounded-xl overflow-auto">
                <svg viewBox={`0 0 700 ${Math.max(svgH, 100)}`} className="w-full" style={{minHeight: 100}}>
                    {edges.map((e,i) => <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#6366f1" strokeWidth="1.5" />)}
                    {nodes.map((n, i) => {
                        const w = Math.max(50, n.keys.length * 36 + 20);
                        return (
                            <g key={i}>
                                <rect x={n.x - w/2} y={n.y - 18} width={w} height={36} rx="8"
                                    fill="#1e1b4b" stroke="#6366f1" strokeWidth="2" />
                                {n.keys.map((k, ki) => (
                                    <g key={ki}>
                                        {ki > 0 && <line x1={n.x - w/2 + ki*36} y1={n.y-18} x2={n.x - w/2 + ki*36} y2={n.y+18} stroke="#6366f1" strokeWidth="1" />}
                                        <text x={n.x - w/2 + ki*36 + 18} y={n.y+5} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#a5b4fc" fontFamily="monospace">{k}</text>
                                    </g>
                                ))}
                                {n.keys.length === 0 && <text x={n.x} y={n.y+5} textAnchor="middle" fontSize="11" fill="#475569" fontFamily="monospace">empty</text>}
                            </g>
                        );
                    })}
                    {nodes.length === 0 && <text x="350" y="50" textAnchor="middle" fill="#475569" fontSize="14">Insert values to build B-Tree</text>}
                </svg>
            </div>
            {log.length > 0 && (
                <div className="mt-3 bg-slate-950 border border-slate-700 rounded-xl p-3 max-h-28 overflow-y-auto">
                    {log.map((l, i) => (
                        <p key={i} className={`text-xs font-mono mb-0.5 ${l.includes("split") || l.includes("split") ? "text-yellow-400" : "text-purple-300"}`}>▶ {l}</p>
                    ))}
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Quiz (extended)
───────────────────────────────────────── */
const questions = [
    // Original questions
    { question: "What is the maximum number of children a node can have in a Binary Tree?", options: ["1","2","3","Unlimited"], answer: "2", explanation: "By definition, a Binary Tree restricts every node to at most 2 children — commonly called the 'left' and 'right' child." },
    { question: "What do you call a node with no children in a tree?", options: ["Root","Leaf","Parent","Sibling"], answer: "Leaf", explanation: "A leaf node has no children — it sits at the bottom of a branch with nothing below it." },
    { question: "What is the 'height' of a tree?", options: ["The total number of nodes","The number of edges on the longest path from the root to a leaf","The number of leaf nodes","The value stored at the root"], answer: "The number of edges on the longest path from the root to a leaf", explanation: "Height is measured as the longest root-to-leaf path's edge count." },
    { question: "In which traversal order do you visit the Root BEFORE its Left and Right subtrees?", options: ["Inorder","Postorder","Preorder","Level Order"], answer: "Preorder", explanation: "Preorder follows Root → Left → Right." },
    { question: "In which traversal order do you visit the Left subtree, then Root, then Right subtree?", options: ["Preorder","Inorder","Postorder","Level Order"], answer: "Inorder", explanation: "Inorder follows Left → Root → Right." },
    { question: "In which traversal order is the Root visited LAST?", options: ["Preorder","Inorder","Postorder","Level Order"], answer: "Postorder", explanation: "Postorder follows Left → Right → Root." },
    { question: "Which traversal visits nodes level by level, from top to bottom?", options: ["Preorder","Inorder","Postorder","Level Order (BFS)"], answer: "Level Order (BFS)", explanation: "Level Order (BFS) visits all nodes at each depth before moving deeper." },
    { question: "Which data structure is used to implement Level Order traversal iteratively?", options: ["Stack","Queue","Heap","Hash Map"], answer: "Queue", explanation: "A queue's FIFO order naturally matches level-by-level visiting." },
    { question: "Which data structure is used to implement Preorder/Inorder/Postorder traversal iteratively?", options: ["Queue","Stack","Linked List","Array only"], answer: "Stack", explanation: "DFS traversals mirror the call stack, so an explicit stack is used iteratively." },
    { question: "What is a 'Full Binary Tree'?", options: ["Every level is completely filled","Every node has either 0 or 2 children (never exactly 1)","A tree with exactly one leaf","Any binary tree at all"], answer: "Every node has either 0 or 2 children (never exactly 1)", explanation: "In a Full Binary Tree, each node is either a leaf (0) or has both children (2)." },
    { question: "What is a 'Complete Binary Tree'?", options: ["Every level fully filled except possibly the last, which fills left to right","Every node has exactly 2 children","A tree with no leaves","A tree with only one level"], answer: "Every level fully filled except possibly the last, which fills left to right", explanation: "A CBT fills every level except the last, where nodes fill left to right." },
    { question: "What is a 'Perfect Binary Tree'?", options: ["All internal nodes have 2 children AND all leaves are at the same level","A tree with exactly one node","A tree where every node has a unique value","Any balanced tree"], answer: "All internal nodes have 2 children AND all leaves are at the same level", explanation: "A Perfect BT is full and has all leaves at the same depth — exactly 2^(h+1)-1 nodes." },
    { question: "What is a 'Skewed' Binary Tree?", options: ["Every node has exactly 2 children","Every node has only one child, forming a structure like a linked list","A tree with no nodes","A perfectly balanced tree"], answer: "Every node has only one child, forming a structure like a linked list", explanation: "A skewed tree degenerates into a linked-list shape — height becomes O(n)." },
    { question: "For a node at index i in an array-based Complete Binary Tree, what is the index of its left child?", options: ["i - 1","i / 2","2i + 1","2i + 2"], answer: "2i + 1", explanation: "In 0-indexed array representation, left child = 2i+1, right child = 2i+2." },
    { question: "What is the time complexity of computing the height of a binary tree with n nodes?", options: ["O(1)","O(log n)","O(n)","O(n²)"], answer: "O(n)", explanation: "Computing height requires visiting every node once — O(n)." },
    { question: "How many edges does a tree with n nodes always have?", options: ["n","n + 1","n - 1","2n"], answer: "n - 1", explanation: "A tree is a connected, acyclic graph — exactly n-1 edges connect n nodes." },
    { question: "What is the maximum number of nodes possible in a binary tree of height h?", options: ["h + 1","2h","2^h","2^(h+1) - 1"], answer: "2^(h+1) - 1", explanation: "A Perfect BT maximizes nodes: summing geometric series gives 2^(h+1) - 1." },
    // Construction questions
    { question: "To reconstruct a unique binary tree, which TWO traversals are sufficient (given no duplicate values)?", options: ["Preorder + Postorder only","Inorder + Postorder OR Inorder + Preorder","Preorder + Level Order only","Any two of the four traversals"], answer: "Inorder + Postorder OR Inorder + Preorder", explanation: "Inorder is required in every valid pair because it uniquely splits the tree into left and right subtrees. Preorder + Postorder alone is NOT sufficient (ambiguous when nodes have one child)." },
    { question: "When constructing a tree from Preorder + Inorder, how is the ROOT identified?", options: ["Last element of Preorder","First element of Inorder","First element of Preorder","Middle element of Postorder"], answer: "First element of Preorder", explanation: "Preorder visits Root first — so Preorder[0] is always the root of the (sub)tree being constructed." },
    { question: "When constructing a tree from Postorder + Inorder, how is the ROOT identified?", options: ["First element of Postorder","Last element of Postorder","Last element of Inorder","Middle element of Inorder"], answer: "Last element of Postorder", explanation: "Postorder visits Root last — so the final element of the Postorder array is always the root of the current subtree." },
    { question: "Given Preorder [1,2,4,5,3,6,7] and Inorder [4,2,5,1,6,3,7], what is root's left subtree's Inorder?", options: ["[4,2,5]","[1,6,3,7]","[6,3,7]","[2,4,5]"], answer: "[4,2,5]", explanation: "Root=1 found at index 3 in Inorder. Everything to the LEFT of 1 in inorder = [4,2,5] = left subtree." },
    // AVL questions
    { question: "What does 'AVL' stand for?", options: ["Automatic Vector Lookup","Adelson-Velsky and Landis","Adaptive Variable Length","Advanced Vector List"], answer: "Adelson-Velsky and Landis", explanation: "Named after its inventors Georgy Adelson-Velsky and Evgenii Landis who introduced it in 1962." },
    { question: "What is the Balance Factor (BF) of a node in an AVL tree?", options: ["Right subtree height − Left subtree height","Left subtree height − Right subtree height","Height of the node itself","Number of children"], answer: "Left subtree height − Right subtree height", explanation: "BF = height(left subtree) − height(right subtree). AVL property requires BF ∈ {-1, 0, 1} for every node." },
    { question: "Which rotation fixes a Left-Left (LL) imbalance in an AVL tree?", options: ["Single Left Rotation","Single Right Rotation","Left-Right double rotation","Right-Left double rotation"], answer: "Single Right Rotation", explanation: "LL case: BF > 1 and the new key is in the LEFT subtree of the LEFT child. Fix: single Right Rotation at the imbalanced node." },
    { question: "Which rotation fixes a Right-Right (RR) imbalance in an AVL tree?", options: ["Single Left Rotation","Single Right Rotation","Left-Right double rotation","Right-Left double rotation"], answer: "Single Left Rotation", explanation: "RR case: BF < -1 and the new key is in the RIGHT subtree of the RIGHT child. Fix: single Left Rotation at the imbalanced node." },
    { question: "Which rotation fixes a Left-Right (LR) imbalance in an AVL tree?", options: ["Single Right Rotation","Single Left Rotation","Left Rotate on left child, then Right Rotate on node","Right Rotate on right child, then Left Rotate on node"], answer: "Left Rotate on left child, then Right Rotate on node", explanation: "LR case: BF > 1 and new key is in the RIGHT subtree of LEFT child. Fix: Left Rotate on left child first, then Right Rotate on the unbalanced node." },
    { question: "What is the time complexity of search, insert, and delete in an AVL tree?", options: ["O(n) for all","O(log n) for all","O(1) for all","O(n log n) for all"], answer: "O(log n) for all", explanation: "AVL trees maintain height ≤ 1.44 log₂(n), guaranteeing O(log n) for all operations — unlike unbalanced BSTs which degrade to O(n)." },
    { question: "When deleting a node with TWO children from an AVL tree, what replaces it?", options: ["The root","The node's parent","The inorder successor (smallest in right subtree)","The largest node in left subtree"], answer: "The inorder successor (smallest in right subtree)", explanation: "Same as BST deletion: replace with inorder successor (or inorder predecessor), then delete that successor, then rebalance up the tree." },
    // B-Tree questions
    { question: "In a B-Tree of order t (minimum degree), what is the MAXIMUM number of keys a node can hold?", options: ["t","t-1","2t-1","2t"], answer: "2t-1", explanation: "A B-Tree node holds between t-1 (minimum) and 2t-1 (maximum) keys. When a node hits 2t-1 keys and must accept one more, it splits." },
    { question: "What happens when a B-Tree node overflows (exceeds max keys)?", options: ["The tree is rebuilt from scratch","The node SPLITS — median key moves up to parent, node divides into two","The oldest key is deleted","The node borrows from a sibling"], answer: "The node SPLITS — median key moves up to parent, node divides into two", explanation: "On overflow, the middle (median) key is promoted to the parent, and the remaining keys split into a left and right node. If the root splits, the tree grows taller by one level." },
    { question: "How does a B-Tree grow in height?", options: ["By adding leaves at the bottom","When the ROOT splits — new root is created one level higher","By rotating nodes","When any leaf is inserted"], answer: "When the ROOT splits — new root is created one level higher", explanation: "Unlike BSTs that grow downward, B-Trees grow UPWARD — height only increases when the root itself overflows and splits, creating a new root. All leaves always remain at the same depth." },
    { question: "What is the time complexity of search, insert, and delete in a B-Tree with n keys and minimum degree t?", options: ["O(n)","O(log n)","O(t log_t n)","O(t²)"], answer: "O(t log_t n)", explanation: "Each node has up to 2t-1 keys, so the tree height is O(log_t n). At each level, O(t) comparisons are made → total O(t log_t n) per operation." },
    { question: "Why are B-Trees preferred for databases and file systems over BSTs or AVL trees?", options: ["They are simpler to implement","They minimize disk I/O by storing many keys per node, reducing tree height","They never need rebalancing","They only work with integers"], answer: "They minimize disk I/O by storing many keys per node, reducing tree height", explanation: "Each disk read loads one full node (a block). B-Trees pack many keys into one node, so fewer reads (fewer levels) are needed to reach any key — critical for slow disk access in databases." },
];

function Quiz() {
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState(null);
    const [done, setDone] = useState(false);
    const q = questions[current];
    const choose = opt => { if (selected) return; setSelected(opt); if (opt === q.answer) setScore(s => s+1); };
    const next = () => { setSelected(null); if (current+1 < questions.length) setCurrent(c=>c+1); else setDone(true); };
    const restart = () => { setCurrent(0); setScore(0); setSelected(null); setDone(false); };
    if (done) {
        const pct = Math.round((score/questions.length)*100);
        const color = pct>=80?"text-green-400":pct>=50?"text-yellow-400":"text-red-400";
        return (
            <div className="text-center py-6">
                <div className="text-6xl mb-4">{pct>=80?"🏆":pct>=50?"👍":"📖"}</div>
                <h3 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h3>
                <p className={`text-5xl font-bold mb-2 ${color}`}>{pct}%</p>
                <p className="text-slate-400 mb-8 text-lg">{score} / {questions.length} correct</p>
                {pct < 80 && <p className="text-slate-300 mb-6 text-sm max-w-md mx-auto">Review AVL rotations, B-Tree splits, and construction sections above — aim for 80%+!</p>}
                <button onClick={restart} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-8 py-3 rounded-xl font-bold text-lg transition-all">Restart Quiz</button>
            </div>
        );
    }
    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 bg-slate-800 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full transition-all duration-500" style={{width:`${(current/questions.length)*100}%`}} />
                </div>
                <span className="text-slate-400 text-sm whitespace-nowrap">{current+1} / {questions.length}</span>
            </div>
            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">Question {current+1}</p>
            <h3 className="text-xl text-white mb-6 leading-8">{q.question}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-2 sm:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[8px] min-[380px]:text-[9px] sm:text-sm font-medium ${style} ${!selected?"cursor-pointer":"cursor-default"}`}>
                            <span className="text-slate-500 mr-3 font-mono">{String.fromCharCode(65+i)}.</span>{opt}
                        </button>
                    );
                })}
            </div>
            {selected && (
                <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-5 mt-3">
                    <p className="text-sm text-slate-400 leading-6">
                        <span className={`font-bold mr-2 ${selected===q.answer?"text-green-400":"text-red-400"}`}>{selected===q.answer?"✓ Correct!":"✗ Incorrect."}</span>
                        {q.explanation}
                    </p>
                </div>
            )}
            {selected && (
                <button onClick={next} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-6 py-2.5 rounded-xl font-bold transition-all">
                    {current+1 < questions.length ? "Next Question →" : "See Results"}
                </button>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Main Page
───────────────────────────────────────── */
export default function Tree() {
    return (
        <div className="bg-slate-950 min-h-screen text-white">
            <Navbar />
            <div className="w-full max-w-none min-w-0 px-3 min-[480px]:px-4 md:px-8 lg:px-12 xl:px-16 2xl:px-20 py-5 md:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-14">
                    <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">Data Structures</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-6">Trees</h1>
                    <p className="text-sm sm:text-base lg:text-xl text-slate-300 leading-6 sm:leading-7 lg:leading-9 max-w-3xl">
                        A Tree is a hierarchical, non-linear data structure made of <span className="text-cyan-400 font-semibold">nodes</span> connected
                        by edges, starting from a single <span className="text-cyan-400 font-semibold">root</span> node. Unlike arrays, stacks, or linked
                        lists, trees branch — each node can have multiple children, making them perfect for representing hierarchical relationships
                        like file systems, organization charts, and decision-making structures.
                    </p>
                </div>

                {/* OVERVIEW */}
                <Section id="overview">
                    <SectionTitle>Trees — At a Glance</SectionTitle>
                    <ComplexityBar traversal="O(n)" search="O(n)" height="O(n)" space="O(h)" structure="Linked Nodes (left/right pointers) or Array (Complete Trees)" />
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">🌳 Core Terminology</h3>
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5">
                                <li><span className="text-cyan-400 font-semibold">Root</span> — the topmost node, has no parent</li>
                                <li><span className="text-cyan-400 font-semibold">Parent / Child</span> — direct connection between adjacent nodes</li>
                                <li><span className="text-cyan-400 font-semibold">Leaf</span> — a node with no children</li>
                                <li><span className="text-cyan-400 font-semibold">Edge</span> — the connection/link between two nodes</li>
                                <li><span className="text-cyan-400 font-semibold">Depth</span> — distance (edges) from root to a given node</li>
                                <li><span className="text-cyan-400 font-semibold">Height</span> — longest root-to-leaf path (edges)</li>
                                <li><span className="text-cyan-400 font-semibold">Subtree</span> — a tree formed by a node and its descendants</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">📐 Structure Diagram</h3>
                            <div className="bg-slate-950 p-4 rounded-xl text-sm font-mono text-slate-300 leading-6">
                                <p className="text-cyan-400">{"          1   ← root"}</p>
                                <p>{"        /   \\"}</p>
                                <p>{"       2     3   ← children of root"}</p>
                                <p>{"      / \\   / \\"}</p>
                                <p className="text-purple-300">{"     4   5 6   7   ← leaves"}</p>
                            </div>
                        </div>
                    </div>
                </Section>

                {/* LIVE VISUALIZER */}
                <Section id="visualizer">
                    <SectionTitle>Try It Yourself</SectionTitle>
                    <p className="text-slate-300 text-lg mb-6 leading-8">Pick a traversal order and watch exactly which node gets visited when — yellow = currently processing, green = already visited.</p>
                    <TreeVisualizer />
                </Section>

                {/* TYPES */}
                <Section id="types">
                    <SectionTitle>Types of Binary Trees</SectionTitle>
                    <div className="mb-6">
                        <table className="w-full table-fixed border-collapse border border-slate-700 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Type","Definition","Key Property"].map(h => (
                                        <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400 text-left leading-tight">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Full Binary Tree","Every node has 0 or 2 children (never exactly 1)","No node is 'half-filled'"],
                                    ["Complete Binary Tree","Every level filled except possibly the last, filled left to right","Enables clean array-based representation"],
                                    ["Perfect Binary Tree","All internal nodes have 2 children, all leaves at the same depth","Exactly 2^(h+1) - 1 nodes"],
                                    ["Balanced Binary Tree","Left/right subtree heights differ by at most a small constant","Guarantees O(log n) height"],
                                    ["Skewed / Degenerate","Every node has only one child — leans entirely left or right","Worst case: height becomes O(n)"],
                                ].map(([type,def,prop],i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-white font-semibold leading-tight">{type}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-slate-300 leading-tight">{def}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400 leading-tight">{prop}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <Card>
                        <CardTitle>Visual Comparison</CardTitle>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm font-mono text-slate-300">
                            {[
                                ["Full Binary Tree","      1\n    /   \\\n   2     3\n  / \\\n 4   5","node 2 has 2 children, node 3 has 0 — never just 1"],
                                ["Perfect Binary Tree","        1\n      /   \\\n     2     3\n    / \\   / \\\n   4   5 6   7","all leaves (4,5,6,7) at the same depth"],
                                ["Complete Binary Tree","        1\n      /   \\\n     2     3\n    / \\   /\n   4   5 6","last level fills left to right — no gaps before a node"],
                                ["Skewed (Degenerate) Tree","  1\n   \\\n    2\n     \\\n      3","behaves like a linked list — height = n-1"],
                            ].map(([title, art, note]) => (
                                <div key={title} className="bg-slate-950 rounded-xl p-4">
                                    <p className="text-cyan-400 mb-2">{title}</p>
                                    {art.split("\n").map((l,i) => <p key={i}>{l}</p>)}
                                    <p className="text-slate-500 mt-1">{note}</p>
                                </div>
                            ))}
                        </div>
                    </Card>
                </Section>

                {/* TRAVERSALS */}
                <Section id="traversals">
                    <SectionTitle>Tree Traversals — Deep Dive</SectionTitle>
                    <p className="text-slate-300 text-lg mb-6 leading-8">Traversal means visiting every node exactly once in a defined order. DFS (Preorder, Inorder, Postorder) explores depth-first; BFS (Level Order) explores level by level.</p>
                    <Card>
                        <CardTitle>Node Structure</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};`}</pre>
                    </Card>
                    <Card>
                        <CardTitle>Recursive Traversals (C++)</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`void preorder(Node* root) {
    if (root == nullptr) return;
    cout << root->data << " ";   // Root first
    preorder(root->left);
    preorder(root->right);
}
void inorder(Node* root) {
    if (root == nullptr) return;
    inorder(root->left);
    cout << root->data << " ";   // Root in between
    inorder(root->right);
}
void postorder(Node* root) {
    if (root == nullptr) return;
    postorder(root->left);
    postorder(root->right);
    cout << root->data << " ";   // Root last
}`}</pre>
                    </Card>
                    <Card>
                        <CardTitle>Iterative Preorder (explicit Stack) + Level Order (Queue)</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`// Iterative Preorder using Stack
void preorderIterative(Node* root) {
    if (!root) return;
    stack<Node*> st;
    st.push(root);
    while (!st.empty()) {
        Node* curr = st.top(); st.pop();
        cout << curr->data << " ";
        if (curr->right) st.push(curr->right); // push right FIRST (LIFO)
        if (curr->left)  st.push(curr->left);
    }
}

// Level Order using Queue
void levelOrder(Node* root) {
    if (!root) return;
    queue<Node*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = q.size();             // nodes at current level
        for (int i = 0; i < sz; i++) {
            Node* curr = q.front(); q.pop();
            cout << curr->data << " ";
            if (curr->left)  q.push(curr->left);
            if (curr->right) q.push(curr->right);
        }
        cout << endl;                  // next level
    }
}`}</pre>
                    </Card>
                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Trick to remember the 3 DFS orders</h3>
                        <p className="text-slate-300 leading-7">
                            The name tells you WHERE root is relative to children:<br />
                            <span className="text-cyan-400 font-semibold">PRE</span>order → root BEFORE (Root, Left, Right)<br />
                            <span className="text-cyan-400 font-semibold">IN</span>order → root IN BETWEEN (Left, Root, Right)<br />
                            <span className="text-cyan-400 font-semibold">POST</span>order → root AFTER (Left, Right, Root)
                        </p>
                    </NoteBox>
                </Section>

                {/* HEIGHT & DIAMETER */}
                <Section id="height-diameter">
                    <SectionTitle>Height &amp; Diameter</SectionTitle>
                    <Card>
                        <CardTitle>Height — Recursive Formula</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`int height(Node* root) {
    if (root == nullptr) return -1;
    return 1 + max(height(root->left), height(root->right));
}`}</pre>
                    </Card>
                    <Card>
                        <CardTitle>Diameter — Efficient O(n) Single-Pass</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`int diameterResult = 0;
int heightAndDiameter(Node* root) {
    if (root == nullptr) return -1;
    int lh = heightAndDiameter(root->left);
    int rh = heightAndDiameter(root->right);
    diameterResult = max(diameterResult, lh + rh + 2);
    return 1 + max(lh, rh);
}`}</pre>
                    </Card>
                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why isn't diameter just 2 × height?</h3>
                        <p className="text-slate-300 leading-7">The longest path doesn't have to pass through the root — it might be entirely within a subtree. The efficient algorithm checks <span className="text-cyan-400 font-semibold">every node</span> as a potential path peak.</p>
                    </NoteBox>
                </Section>

                {/* ARRAY REPRESENTATION */}
                <Section id="array-repr">
                    <SectionTitle>Array-Based Representation (Complete Binary Trees)</SectionTitle>
                    <Card>
                        <CardTitle>Index Formulas</CardTitle>
                        <div className="bg-slate-950 p-5 rounded-xl text-sm leading-7 text-slate-300 font-mono">
                            <p className="text-cyan-400">For node at index i (0-indexed):</p>
                            <p>Left child  = 2i + 1</p>
                            <p>Right child = 2i + 2</p>
                            <p>Parent      = (i - 1) / 2  (integer division)</p>
                        </div>
                    </Card>
                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">Array vs Linked-Node Representation</h3>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-300">
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-2">Array-Based</p>
                                <ul className="list-disc pl-4 space-y-1"><li>Only works cleanly for Complete BTs</li><li>No pointer overhead — memory efficient</li><li>Excellent cache locality</li><li>Used in Binary Heaps</li></ul>
                            </div>
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-2">Linked-Node Based</p>
                                <ul className="list-disc pl-4 space-y-1"><li>Works for ANY tree shape</li><li>Extra memory per node (2 pointers)</li><li>Used for BSTs, AVL trees, etc.</li><li>No wasted space for missing children</li></ul>
                            </div>
                        </div>
                    </TipBox>
                </Section>

                {/* LINKED NODE IMPLEMENTATION */}
                <Section id="node-repr">
                    <SectionTitle>Linked Node-Based Implementation</SectionTitle>
                    <Card>
                        <CardTitle>C++ — Class-Based Binary Tree</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`class BinaryTree {
public:
    Node* root;
    BinaryTree() : root(nullptr) {}

    void preorder(Node* node) {
        if (!node) return;
        cout << node->data << " ";
        preorder(node->left); preorder(node->right);
    }
    int height(Node* node) {
        if (!node) return -1;
        return 1 + max(height(node->left), height(node->right));
    }
    int countNodes(Node* node) {
        if (!node) return 0;
        return 1 + countNodes(node->left) + countNodes(node->right);
    }
};`}</pre>
                    </Card>
                </Section>

                {/* ═══════════════════════════════════════════════
                    NEW SECTION: TREE CONSTRUCTION
                ═══════════════════════════════════════════════ */}
                <Section id="construction">
                    <SectionTitle>Tree Construction from Traversals</SectionTitle>
                    <p className="text-slate-300 text-lg mb-6 leading-8">
                        Given two traversal sequences, you can <span className="text-cyan-400 font-semibold">reconstruct a unique binary tree</span>
                        — but only certain pairs work. <span className="text-yellow-400 font-semibold">Inorder is always required</span> in every valid
                        pair because it uniquely splits the tree into left and right subtrees at each level.
                    </p>

                    {/* Which pairs work */}
                    <Card>
                        <CardTitle>Which Pairs Reconstruct a Unique Tree?</CardTitle>
                        <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
                                <thead>
                                    <tr className="bg-slate-700">
                                        {["Pair","Works?","Why"].map(h => <th key={h} className="p-2 sm:p-3 border border-slate-600 text-left text-slate-300">{h}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["Inorder + Preorder","✓ YES","Preorder gives root; Inorder splits into L/R subtrees"],
                                        ["Inorder + Postorder","✓ YES","Postorder's last element is root; Inorder splits subtrees"],
                                        ["Inorder + Level Order","✓ YES","Level order's first element is root; Inorder splits subtrees"],
                                        ["Preorder + Postorder","✗ NO (ambiguous)","Cannot determine left vs right subtree when a node has one child"],
                                    ].map(([pair, works, why], i) => (
                                        <tr key={i} className={i%2===0?"bg-slate-900":"bg-slate-800/40"}>
                                            <td className="p-2 sm:p-3 border border-slate-700 font-mono text-cyan-300 font-bold">{pair}</td>
                                            <td className={`p-2 sm:p-3 border border-slate-700 font-bold ${works.startsWith("✓")?"text-green-400":"text-red-400"}`}>{works}</td>
                                            <td className="p-2 sm:p-3 border border-slate-700 text-slate-300">{why}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* Step-by-step visualizer */}
                    <TreeConstructionVisualizer />

                    {/* All 3 construction algorithms */}
                    <Card>
                        <CardTitle>1. Preorder + Inorder → Tree (C++)</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`// preorder = [1,2,4,5,3,6,7]  inorder = [4,2,5,1,6,3,7]
Node* buildFromPreIn(vector<int>& pre, vector<int>& in,
                     int preL, int preR, int inL, int inR,
                     unordered_map<int,int>& inMap) {
    if (preL > preR || inL > inR) return nullptr;

    int rootVal = pre[preL];             // first of preorder = root
    Node* root  = new Node(rootVal);

    int inRoot  = inMap[rootVal];        // position of root in inorder
    int leftSz  = inRoot - inL;         // size of left subtree

    root->left  = buildFromPreIn(pre, in,
                    preL+1, preL+leftSz,       // preorder left range
                    inL, inRoot-1,             // inorder left range
                    inMap);
    root->right = buildFromPreIn(pre, in,
                    preL+leftSz+1, preR,       // preorder right range
                    inRoot+1, inR,             // inorder right range
                    inMap);
    return root;
}

Node* buildTree(vector<int>& preorder, vector<int>& inorder) {
    unordered_map<int,int> inMap;
    for (int i = 0; i < inorder.size(); i++) inMap[inorder[i]] = i;
    return buildFromPreIn(preorder, inorder, 0, preorder.size()-1, 0, inorder.size()-1, inMap);
}
// Time: O(n)  Space: O(n) for hash map + O(h) call stack`}</pre>
                    </Card>

                    <Card>
                        <CardTitle>2. Postorder + Inorder → Tree (C++)</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`// postorder = [4,5,2,6,7,3,1]  inorder = [4,2,5,1,6,3,7]
Node* buildFromPostIn(vector<int>& post, vector<int>& in,
                      int postL, int postR, int inL, int inR,
                      unordered_map<int,int>& inMap) {
    if (postL > postR || inL > inR) return nullptr;

    int rootVal = post[postR];           // LAST of postorder = root
    Node* root  = new Node(rootVal);

    int inRoot  = inMap[rootVal];
    int leftSz  = inRoot - inL;

    root->left  = buildFromPostIn(post, in,
                    postL, postL+leftSz-1,     // postorder left range
                    inL, inRoot-1,
                    inMap);
    root->right = buildFromPostIn(post, in,
                    postL+leftSz, postR-1,     // postorder right range (exclude root)
                    inRoot+1, inR,
                    inMap);
    return root;
}
// Time: O(n)  Space: O(n)`}</pre>
                    </Card>

                    <Card>
                        <CardTitle>3. Level Order + Inorder → Tree (C++)</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`// levelOrder = [1,2,3,4,5,6,7]  inorder = [4,2,5,1,6,3,7]
Node* buildFromLevelIn(vector<int>& level, set<int> inSet,
                       unordered_map<int,int>& inMap) {
    if (level.empty()) return nullptr;

    // First element of level order that exists in current inorder set = root
    Node* root = nullptr;
    int rootIdx = -1;
    for (int i = 0; i < level.size(); i++) {
        if (inSet.count(level[i])) {
            root = new Node(level[i]);
            rootIdx = inMap[level[i]];
            break;
        }
    }
    if (!root) return nullptr;

    set<int> leftSet, rightSet;
    for (int v : inSet) {
        if (inMap[v] < rootIdx) leftSet.insert(v);
        else if (inMap[v] > rootIdx) rightSet.insert(v);
    }

    root->left  = buildFromLevelIn(level, leftSet, inMap);
    root->right = buildFromLevelIn(level, rightSet, inMap);
    return root;
}
// Time: O(n²) naive — can be optimized to O(n log n) with ordered sets`}</pre>
                    </Card>

                    <Card>
                        <CardTitle>Python — All 3 Constructions</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`class Node:
    def __init__(self, val): self.val=val; self.left=self.right=None

# 1. Preorder + Inorder
def build_pre_in(preorder, inorder):
    if not preorder: return None
    root = Node(preorder[0])
    idx  = inorder.index(preorder[0])
    root.left  = build_pre_in(preorder[1:1+idx], inorder[:idx])
    root.right = build_pre_in(preorder[1+idx:],  inorder[idx+1:])
    return root

# 2. Postorder + Inorder
def build_post_in(postorder, inorder):
    if not postorder: return None
    root = Node(postorder[-1])
    idx  = inorder.index(postorder[-1])
    root.left  = build_post_in(postorder[:idx],    inorder[:idx])
    root.right = build_post_in(postorder[idx:-1],  inorder[idx+1:])
    return root

# 3. Preorder + Postorder (only unique when full binary tree)
def build_pre_post(preorder, postorder):
    if not preorder: return None
    root = Node(preorder[0])
    if len(preorder) == 1: return root
    left_root = preorder[1]
    left_sz   = postorder.index(left_root) + 1
    root.left  = build_pre_post(preorder[1:1+left_sz], postorder[:left_sz])
    root.right = build_pre_post(preorder[1+left_sz:],  postorder[left_sz:-1])
    return root`}</pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">The golden rule of tree construction</h3>
                        <p className="text-slate-300 leading-7">
                            <span className="text-cyan-400 font-semibold">Inorder is the key</span> — it uniquely partitions every subtree into left and right parts.
                            Preorder or Postorder tells you <em>which node is the root</em>; Inorder tells you <em>what belongs to each side</em>.
                            Without Inorder, there's no way to split subtrees when nodes have only one child.
                        </p>
                    </NoteBox>
                </Section>

                {/* ═══════════════════════════════════════════════
                    NEW SECTION: AVL TREE
                ═══════════════════════════════════════════════ */}
                <Section id="avl">
                    <SectionTitle>AVL Tree — Self-Balancing BST</SectionTitle>
                    <p className="text-slate-300 text-lg mb-6 leading-8">
                        An <span className="text-cyan-400 font-semibold">AVL tree</span> (Adelson-Velsky & Landis, 1962) is a self-balancing BST where
                        every node's <span className="text-yellow-400 font-semibold">Balance Factor (BF = leftH − rightH)</span> must stay in {"{-1, 0, 1}"}.
                        Any insertion or deletion that violates this triggers one of <span className="text-red-400 font-semibold">4 rotation cases</span>.
                    </p>

                    {/* Complexity */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                        {[["Search","O(log n)","text-green-400","bg-green-500/10 border-green-600"],["Insert","O(log n)","text-green-400","bg-green-500/10 border-green-600"],["Delete","O(log n)","text-green-400","bg-green-500/10 border-green-600"],["Height","O(log n)","text-cyan-400","bg-cyan-500/10 border-cyan-600"]].map(([l,v,c,bg]) => (
                            <div key={l} className={`border rounded-xl p-3 text-center ${bg}`}>
                                <p className="text-slate-400 text-xs mb-1">{l}</p>
                                <p className={`font-bold font-mono text-sm ${c}`}>{v}</p>
                            </div>
                        ))}
                    </div>

                    {/* 4 Rotation Cases */}
                    <Card>
                        <CardTitle>The 4 AVL Rotation Cases</CardTitle>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                { case: "LL Case", trigger: "BF > 1 AND new key < left child's key", fix: "Single Right Rotation at unbalanced node", color: "border-green-700 bg-green-900/20", diagram: "    z(BF=2)         y\n   /          →   / \\\n  y               x   z\n /\n x" },
                                { case: "RR Case", trigger: "BF < -1 AND new key > right child's key", fix: "Single Left Rotation at unbalanced node", color: "border-blue-700 bg-blue-900/20", diagram: "z(BF=-2)           y\n  \\          →   / \\\n   y             z   x\n    \\\n     x" },
                                { case: "LR Case", trigger: "BF > 1 AND new key > left child's key", fix: "Left Rotate left child, then Right Rotate node", color: "border-yellow-700 bg-yellow-900/20", diagram: " z(BF=2)     z         x\n /       → /      →  / \\\n y         x         y   z\n  \\       /\n   x     y" },
                                { case: "RL Case", trigger: "BF < -1 AND new key < right child's key", fix: "Right Rotate right child, then Left Rotate node", color: "border-purple-700 bg-purple-900/20", diagram: "z(BF=-2)   z           x\n  \\     →   \\      →  / \\\n   y         x        z   y\n  /           \\\n x             y" },
                            ].map(({ case: c, trigger, fix, color, diagram }) => (
                                <div key={c} className={`rounded-xl border p-4 ${color}`}>
                                    <p className="text-white font-bold text-sm mb-1">{c}</p>
                                    <p className="text-slate-400 text-xs mb-2">Triggers when: {trigger}</p>
                                    <p className="text-cyan-300 text-xs mb-2">Fix: {fix}</p>
                                    <pre className="bg-slate-950 rounded-lg p-2 text-xs text-green-400 font-mono leading-5 overflow-x-auto">{diagram}</pre>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Interactive visualizer */}
                    <AVLVisualizer />

                    {/* AVL Insertion code */}
                    <Card>
                        <CardTitle>AVL Insert — C++ (with rotations)</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`struct AVLNode {
    int key, height;
    AVLNode *left, *right;
    AVLNode(int k) : key(k), height(1), left(nullptr), right(nullptr) {}
};

int height(AVLNode* n) { return n ? n->height : 0; }
int bf(AVLNode* n)     { return n ? height(n->left) - height(n->right) : 0; }
void update(AVLNode* n){ if(n) n->height = 1 + max(height(n->left), height(n->right)); }

AVLNode* rotateRight(AVLNode* y) {
    AVLNode* x = y->left; AVLNode* T2 = x->right;
    x->right = y; y->left = T2;
    update(y); update(x); return x;
}
AVLNode* rotateLeft(AVLNode* x) {
    AVLNode* y = x->right; AVLNode* T2 = y->left;
    y->left = x; x->right = T2;
    update(x); update(y); return y;
}

AVLNode* insert(AVLNode* node, int key) {
    // 1. Standard BST insert
    if (!node) return new AVLNode(key);
    if (key < node->key)      node->left  = insert(node->left,  key);
    else if (key > node->key) node->right = insert(node->right, key);
    else return node;          // duplicates not allowed

    // 2. Update height
    update(node);

    // 3. Get balance factor and apply rotation
    int balance = bf(node);

    if (balance > 1  && key < node->left->key)  return rotateRight(node);      // LL
    if (balance < -1 && key > node->right->key) return rotateLeft(node);       // RR
    if (balance > 1  && key > node->left->key)  {                              // LR
        node->left = rotateLeft(node->left); return rotateRight(node); }
    if (balance < -1 && key < node->right->key) {                              // RL
        node->right = rotateRight(node->right); return rotateLeft(node); }

    return node;
}`}</pre>
                    </Card>

                    <Card>
                        <CardTitle>AVL Delete — C++ (all cases)</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`AVLNode* minNode(AVLNode* node) {
    while (node->left) node = node->left;
    return node;
}

AVLNode* deleteNode(AVLNode* root, int key) {
    if (!root) return nullptr;

    // 1. Standard BST delete
    if (key < root->key)      root->left  = deleteNode(root->left,  key);
    else if (key > root->key) root->right = deleteNode(root->right, key);
    else {
        // Case 1: leaf OR Case 2: one child
        if (!root->left || !root->right) {
            AVLNode* tmp = root->left ? root->left : root->right;
            if (!tmp) { delete root; return nullptr; }      // leaf
            *root = *tmp; delete tmp;                        // one child
        } else {
            // Case 3: two children → replace with inorder successor
            AVLNode* succ = minNode(root->right);
            root->key = succ->key;
            root->right = deleteNode(root->right, succ->key);
        }
    }

    // 2. Update height
    update(root);

    // 3. Rebalance (same 4 cases as insert)
    int balance = bf(root);
    if (balance > 1  && bf(root->left)  >= 0) return rotateRight(root);  // LL
    if (balance > 1  && bf(root->left)  <  0) {                           // LR
        root->left = rotateLeft(root->left); return rotateRight(root); }
    if (balance < -1 && bf(root->right) <= 0) return rotateLeft(root);   // RR
    if (balance < -1 && bf(root->right) >  0) {                           // RL
        root->right = rotateRight(root->right); return rotateLeft(root); }
    return root;
}`}</pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">AVL vs BST vs Red-Black Tree</h3>
                        <div className="grid sm:grid-cols-3 gap-3 text-sm text-slate-300">
                            {[["BST","O(n) worst case (skewed)","No balancing","Simplest"],["AVL Tree","O(log n) guaranteed","Strict BF ∈ {-1,0,1}","More rotations on insert/delete — better for read-heavy"],["Red-Black Tree","O(log n) guaranteed","Relaxed: height ≤ 2× optimal","Fewer rotations — better for write-heavy (used in std::map)"]].map(([name,...rest]) => (
                                <div key={name} className="bg-slate-900 rounded-xl p-3">
                                    <p className="text-cyan-400 font-bold mb-2">{name}</p>
                                    {rest.map((r,i)=><p key={i} className="text-xs mb-1">{r}</p>)}
                                </div>
                            ))}
                        </div>
                    </NoteBox>
                </Section>

                {/* ═══════════════════════════════════════════════
                    NEW SECTION: B-TREE
                ═══════════════════════════════════════════════ */}
                <Section id="btree">
                    <SectionTitle>B-Tree — Multiway Search Tree</SectionTitle>
                    <p className="text-slate-300 text-lg mb-6 leading-8">
                        A <span className="text-cyan-400 font-semibold">B-Tree of order t</span> (minimum degree) is a self-balancing <span className="text-cyan-400">multiway</span> search tree
                        designed for systems that read/write large blocks of data (databases, file systems). Each node can hold up to
                        <span className="text-yellow-400 font-semibold"> 2t−1 keys</span> and have up to <span className="text-yellow-400 font-semibold">2t children</span> —
                        minimizing the number of disk reads needed to find any key.
                    </p>

                    {/* Complexity */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                        {[["Search","O(t log_t n)","text-green-400","bg-green-500/10 border-green-600"],["Insert","O(t log_t n)","text-green-400","bg-green-500/10 border-green-600"],["Delete","O(t log_t n)","text-yellow-300","bg-yellow-500/10 border-yellow-600"],["Height","O(log_t n)","text-cyan-400","bg-cyan-500/10 border-cyan-600"]].map(([l,v,c,bg]) => (
                            <div key={l} className={`border rounded-xl p-3 text-center ${bg}`}>
                                <p className="text-slate-400 text-xs mb-1">{l}</p>
                                <p className={`font-bold font-mono text-sm ${c}`}>{v}</p>
                            </div>
                        ))}
                    </div>

                    <Card>
                        <CardTitle>B-Tree Properties (order t)</CardTitle>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5 space-y-1">
                                <li>Every node has <span className="text-cyan-400">at most 2t−1 keys</span> and at most 2t children</li>
                                <li>Every non-root node has <span className="text-cyan-400">at least t−1 keys</span></li>
                                <li><span className="text-cyan-400">Root has at least 1 key</span> (unless tree is empty)</li>
                                <li>All <span className="text-yellow-400">leaves are at the same depth</span> — always perfectly level</li>
                                <li>Keys in each node are stored in <span className="text-cyan-400">sorted order</span></li>
                            </ul>
                            <div className="bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-300 leading-6">
                                <p className="text-cyan-400 mb-2">B-Tree of order t=2 (2-3-4 tree):</p>
                                <p>Max keys per node: 2t-1 = <span className="text-yellow-300">3</span></p>
                                <p>Min keys per node: t-1  = <span className="text-yellow-300">1</span></p>
                                <p>Max children:       2t   = <span className="text-yellow-300">4</span></p>
                                <p className="mt-2 text-cyan-400">B-Tree of order t=3:</p>
                                <p>Max keys: 5, Min keys: 2, Max children: 6</p>
                            </div>
                        </div>
                    </Card>

                    {/* Interactive visualizer */}
                    <BTreeVisualizer />

                    {/* Insertion */}
                    <Card>
                        <CardTitle>B-Tree Insertion — Cases</CardTitle>
                        <div className="space-y-4">
                            {[
                                { title: "Case 1: Leaf is not full", color: "border-green-700 bg-green-900/20 text-green-400", steps: ["Find the correct leaf node via search","Insert the new key in sorted order within the leaf","No splitting needed — done in O(log_t n)"] },
                                { title: "Case 2: Leaf is full → Split", color: "border-yellow-700 bg-yellow-900/20 text-yellow-400", steps: ["Find leaf — it has 2t-1 keys (full)","Split the leaf: median key moves UP to parent","Left sibling gets keys < median; right sibling gets keys > median","Insert new key into the appropriate sibling"] },
                                { title: "Case 3: Root is full → Tree grows", color: "border-red-700 bg-red-900/20 text-red-400", steps: ["Root has 2t-1 keys and must accept a new key","Create a new empty root","Make old root the first child of new root","Split old root: median moves up into new root","Tree height increases by 1 — only way B-Tree grows taller"] },
                            ].map(({ title, color, steps }) => (
                                <div key={title} className={`border rounded-xl p-4 ${color}`}>
                                    <p className="font-bold text-sm mb-2">{title}</p>
                                    <ol className="text-slate-300 text-xs space-y-1 list-decimal pl-4">
                                        {steps.map((s,i) => <li key={i}>{s}</li>)}
                                    </ol>
                                </div>
                            ))}
                        </div>
                    </Card>

                    {/* Deletion */}
                    <Card>
                        <CardTitle>B-Tree Deletion — All Cases</CardTitle>
                        <div className="space-y-4">
                            {[
                                { title: "Case 1: Key is in a LEAF node", badge: "Simplest", badgeColor: "bg-green-900/50 text-green-300", desc: "If the leaf has more than t-1 keys: simply delete the key. If the leaf has exactly t-1 keys (minimum), it underflows → see Cases 3 & 4." },
                                { title: "Case 2: Key is in an INTERNAL node", badge: "Two sub-cases", badgeColor: "bg-yellow-900/50 text-yellow-300", desc: "Replace the key with its INORDER PREDECESSOR (rightmost key of left child) or INORDER SUCCESSOR (leftmost key of right child) — whichever child has ≥ t keys. Then delete that predecessor/successor from the leaf recursively." },
                                { title: "Case 3: Borrow from SIBLING (rotation)", badge: "Fix underflow", badgeColor: "bg-blue-900/50 text-blue-300", desc: "If the target leaf underflows and a SIBLING has spare keys (> t-1): rotate through the parent. Pull parent's separator key down into underflowing node; push sibling's key up into parent. Preserves B-Tree property without merging." },
                                { title: "Case 4: MERGE nodes (sibling has no spare)", badge: "Fix underflow", badgeColor: "bg-purple-900/50 text-purple-300", desc: "If neither sibling has spare keys: merge the underflowing node with a sibling and the parent's separator key into ONE node. Parent loses a key — may cause parent to underflow recursively (propagates upward). If root empties, tree height shrinks by 1." },
                            ].map(({ title, badge, badgeColor, desc }) => (
                                <div key={title} className="bg-slate-800 rounded-xl border border-slate-700 p-4">
                                    <div className="flex items-center gap-3 mb-2">
                                        <p className="text-white font-bold text-sm">{title}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${badgeColor}`}>{badge}</span>
                                    </div>
                                    <p className="text-slate-400 text-xs leading-5">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>B-Tree Insert + Delete — Python Reference</CardTitle>
                        <pre className="bg-slate-950 rounded-xl text-green-400 max-w-full min-w-0 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-6 p-2 min-[480px]:p-3 sm:p-5">{`class BTreeNode:
    def __init__(self, leaf=True):
        self.keys     = []
        self.children = []
        self.leaf     = leaf

class BTree:
    def __init__(self, t):
        self.root = BTreeNode()
        self.t    = t          # minimum degree

    def search(self, k, node=None):
        node = node or self.root
        i = 0
        while i < len(node.keys) and k > node.keys[i]: i += 1
        if i < len(node.keys) and k == node.keys[i]: return True
        if node.leaf: return False
        return self.search(k, node.children[i])

    # ── INSERT ──────────────────────────────────────────────
    def insert(self, k):
        root = self.root
        if len(root.keys) == 2*self.t - 1:      # root is full → split
            new_root = BTreeNode(leaf=False)
            new_root.children = [self.root]
            self._split_child(new_root, 0)
            self.root = new_root
        self._insert_non_full(self.root, k)

    def _split_child(self, parent, i):
        t    = self.t
        full = parent.children[i]
        mid  = full.keys[t-1]
        new  = BTreeNode(leaf=full.leaf)
        new.keys     = full.keys[t:]
        full.keys    = full.keys[:t-1]
        if not full.leaf:
            new.children  = full.children[t:]
            full.children = full.children[:t]
        parent.keys.insert(i, mid)
        parent.children.insert(i+1, new)

    def _insert_non_full(self, node, k):
        i = len(node.keys) - 1
        if node.leaf:
            node.keys.append(None)
            while i >= 0 and k < node.keys[i]:
                node.keys[i+1] = node.keys[i]; i -= 1
            node.keys[i+1] = k
        else:
            while i >= 0 and k < node.keys[i]: i -= 1
            i += 1
            if len(node.children[i].keys) == 2*self.t - 1:
                self._split_child(node, i)
                if k > node.keys[i]: i += 1
            self._insert_non_full(node.children[i], k)

    # ── DELETE (simplified — Case 1 leaf only for brevity) ──
    def delete(self, k, node=None):
        node = node or self.root
        t = self.t
        i = 0
        while i < len(node.keys) and k > node.keys[i]: i += 1

        if node.leaf:
            if i < len(node.keys) and node.keys[i] == k:
                node.keys.pop(i)   # Case 1: simple removal from leaf
            return

        if i < len(node.keys) and node.keys[i] == k:
            # Case 2: key is in internal node
            if len(node.children[i].keys) >= t:     # left child has spare
                pred = self._get_predecessor(node.children[i])
                node.keys[i] = pred
                self.delete(pred, node.children[i])
            elif len(node.children[i+1].keys) >= t:  # right child has spare
                succ = self._get_successor(node.children[i+1])
                node.keys[i] = succ
                self.delete(succ, node.children[i+1])
            else:                                     # Case 4: merge
                self._merge(node, i)
                self.delete(k, node.children[i])
        else:
            if len(node.children[i].keys) < t:
                self._fill(node, i)                   # Case 3 or 4
            self.delete(k, node.children[min(i, len(node.children)-1)])

    def _get_predecessor(self, node):
        while not node.leaf: node = node.children[-1]
        return node.keys[-1]

    def _get_successor(self, node):
        while not node.leaf: node = node.children[0]
        return node.keys[0]

    def _merge(self, parent, i):
        child  = parent.children[i]
        sibling = parent.children[i+1]
        child.keys.append(parent.keys.pop(i))
        child.keys.extend(sibling.keys)
        child.children.extend(sibling.children)
        parent.children.pop(i+1)

    def _fill(self, parent, i):
        t = self.t
        if i > 0 and len(parent.children[i-1].keys) >= t:
            self._borrow_from_prev(parent, i)          # Case 3: left sibling
        elif i < len(parent.children)-1 and len(parent.children[i+1].keys) >= t:
            self._borrow_from_next(parent, i)          # Case 3: right sibling
        else:
            if i < len(parent.children)-1: self._merge(parent, i)    # Case 4
            else: self._merge(parent, i-1)`}</pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">B-Tree vs B+ Tree</h3>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-300">
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-2">B-Tree</p>
                                <ul className="list-disc pl-4 space-y-1 text-xs">
                                    <li>Data stored in ALL nodes (internal + leaf)</li>
                                    <li>Can find a key without reaching a leaf</li>
                                    <li>Less redundancy of keys</li>
                                    <li>Harder to range-query</li>
                                </ul>
                            </div>
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-2">B+ Tree (used in most DBs)</p>
                                <ul className="list-disc pl-4 space-y-1 text-xs">
                                    <li>Data ONLY in leaf nodes; internal nodes are pure index</li>
                                    <li>Leaves linked in a sorted linked list → fast range queries</li>
                                    <li>Internal nodes can hold more keys (no data overhead)</li>
                                    <li>Used in: MySQL InnoDB, PostgreSQL, file systems</li>
                                </ul>
                            </div>
                        </div>
                    </NoteBox>
                </Section>

                {/* APPLICATIONS */}
                <Section id="applications">
                    <SectionTitle>Real-World Applications</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { title: "File Systems", desc: "Folders and files form a natural hierarchical tree — directories are internal nodes, files are leaves." },
                            { title: "Expression Trees", desc: "Mathematical expressions like (a+b)*c are represented with operators as internal nodes and operands as leaves." },
                            { title: "DOM Tree (HTML)", desc: "Every webpage's HTML structure is parsed into a tree of nested elements — the Document Object Model." },
                            { title: "Decision Trees", desc: "Machine learning models split decisions on features, branching down to a final prediction at the leaves." },
                            { title: "AVL / Red-Black Trees", desc: "Self-balancing BSTs used in std::map, std::set, Java TreeMap — guaranteeing O(log n) all operations." },
                            { title: "B-Trees in Databases", desc: "MySQL InnoDB, PostgreSQL, SQLite all use B+ Trees for their primary indexes — minimizing disk I/O." },
                            { title: "Trie (Prefix Tree)", desc: "Specialized tree for fast string/prefix lookups, used in autocomplete and spell-checking." },
                            { title: "Routing & Network Topologies", desc: "Hierarchical network structures and organizational charts are naturally modeled as trees." },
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
                    <SectionTitle>When to Use Which Tree?</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { cond: "Data has a natural hierarchy (folders, org charts)", use: "Generic Tree", reason: "Parent-child relationships map directly" },
                            { cond: "Need fast O(log n) search on ordered data, read-heavy", use: "AVL Tree", reason: "Stricter balance → fewer comparisons per lookup" },
                            { cond: "Frequent insertions/deletions on ordered data", use: "Red-Black Tree", reason: "Fewer rotations on writes — used in std::map" },
                            { cond: "Data lives on disk (database, file system index)", use: "B-Tree / B+ Tree", reason: "Many keys per node → minimal disk I/O" },
                            { cond: "Need fast prefix-based string lookups", use: "Trie", reason: "Character-by-character matching — O(len) search" },
                            { cond: "Need to reconstruct tree from traversals", use: "Use Inorder + one more", reason: "Inorder always required to uniquely split subtrees" },
                            { cond: "Need to evaluate mathematical expressions", use: "Expression Tree", reason: "Operator precedence maps naturally to tree depth" },
                            { cond: "Need many-to-many relationships / cycles", use: "Graph (not Tree)", reason: "Trees forbid cycles — graphs don't" },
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
                    <SectionTitle>Tree MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">{questions.length} questions covering terminology, traversals, construction, AVL rotations, B-Tree operations, and more.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "Implement Preorder, Inorder, and Postorder traversal — recursively and iteratively",
                        "Find the height/depth of a binary tree",
                        "Find the diameter of a binary tree (longest path between any two nodes)",
                        "Construct a binary tree from Preorder + Inorder traversal — explain why Inorder is required",
                        "Construct a binary tree from Postorder + Inorder traversal",
                        "Why can't you reconstruct a unique tree from Preorder + Postorder alone?",
                        "What are the 4 AVL rotation cases? Explain with diagrams",
                        "What triggers an LL vs LR case in AVL insertion?",
                        "Explain AVL deletion — what happens after deleting a node with two children?",
                        "What is the Balance Factor and what values are valid in an AVL tree?",
                        "Explain B-Tree insertion: when does a node split? When does the root split?",
                        "Explain all 4 cases of B-Tree deletion — when do you borrow vs merge?",
                        "Why are B-Trees preferred over AVL trees for database indexing?",
                        "Difference between B-Tree and B+ Tree",
                        "Check if two binary trees are identical / check if a binary tree is balanced",
                        "Find the Lowest Common Ancestor (LCA) of two nodes",
                        "Serialize and deserialize a binary tree",
                        "Find the maximum width of a binary tree",
                        "Vertical order traversal / boundary traversal of a binary tree",
                    ]} />
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            { num: 104, title: "Maximum Depth of Binary Tree",                       diff: "Easy",   tag: "DFS / Height" },
                            { num: 543, title: "Diameter of Binary Tree",                             diff: "Easy",   tag: "DFS" },
                            { num: 100, title: "Same Tree",                                           diff: "Easy",   tag: "DFS" },
                            { num: 101, title: "Symmetric Tree",                                      diff: "Easy",   tag: "DFS" },
                            { num: 102, title: "Binary Tree Level Order Traversal",                   diff: "Medium", tag: "BFS" },
                            { num: 105, title: "Construct BT from Preorder and Inorder",              diff: "Medium", tag: "Construction" },
                            { num: 106, title: "Construct BT from Inorder and Postorder",             diff: "Medium", tag: "Construction" },
                            { num: 889, title: "Construct BT from Preorder and Postorder",            diff: "Medium", tag: "Construction" },
                            { num: 110, title: "Balanced Binary Tree",                                diff: "Easy",   tag: "DFS / AVL concept" },
                            { num: 236, title: "Lowest Common Ancestor of a Binary Tree",             diff: "Medium", tag: "DFS" },
                            { num: 199, title: "Binary Tree Right Side View",                         diff: "Medium", tag: "BFS / DFS" },
                            { num: 124, title: "Binary Tree Maximum Path Sum",                        diff: "Hard",   tag: "DFS" },
                            { num: 297, title: "Serialize and Deserialize Binary Tree",               diff: "Hard",   tag: "DFS / BFS" },
                            { num: 226, title: "Invert Binary Tree",                                  diff: "Easy",   tag: "DFS / BFS" },
                            { num: 230, title: "Kth Smallest Element in a BST",                       diff: "Medium", tag: "Inorder / AVL" },
                            { num: 113, title: "Path Sum II",                                         diff: "Medium", tag: "DFS / Backtracking" },
                            { num: 987, title: "Vertical Order Traversal of a Binary Tree",           diff: "Hard",   tag: "BFS + Sort" },
                            { num: 1448, title: "Count Good Nodes in Binary Tree",                    diff: "Medium", tag: "DFS" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-1.5 py-1.5 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-0.5 sm:gap-3 min-w-0">
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-sm w-6 sm:w-8 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap ${
                                        diff === "Easy" ? "bg-green-500/20 text-green-400" :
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
                    <div className="grid sm:grid-cols-2 gap-3">
                        {[
                            "Tree → hierarchical, n nodes always have exactly n-1 edges",
                            "Preorder → Root, Left, Right | Inorder → Left, Root, Right | Postorder → Left, Right, Root",
                            "Level Order (BFS) → uses a Queue | DFS iterative → uses a Stack",
                            "Height/Diameter computation → O(n) time, O(h) space",
                            "Full → 0 or 2 children | Complete → no gaps, packed left | Perfect → full + same-depth leaves",
                            "Array index: left=2i+1, right=2i+2, parent=(i-1)/2",
                            "Construction: Inorder is ALWAYS required (uniquely splits subtrees)",
                            "Pre+In → root=Pre[0] | Post+In → root=Post[-1] | Pre+Post alone = AMBIGUOUS",
                            "AVL: BF = leftH − rightH ∈ {-1,0,1}. Violation → rotate",
                            "LL→Right Rotate | RR→Left Rotate | LR→Left then Right | RL→Right then Left",
                            "AVL guarantees O(log n) for search/insert/delete (BST worst case = O(n))",
                            "B-Tree order t: max 2t-1 keys, max 2t children per node",
                            "B-Tree insert: node full → split → median moves up → may propagate to root",
                            "B-Tree delete: borrow from sibling (rotation) OR merge (may propagate up)",
                            "B-Tree grows UP (root splits) | BST grows DOWN (new leaves)",
                            "All B-Tree leaves are at the same depth always",
                            "B+ Tree: data only in leaves, leaves linked → fast range queries (used in DBs)",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-sm leading-4 sm:leading-5">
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