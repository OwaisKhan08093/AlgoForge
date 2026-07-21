import { useState, useEffect, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ══════════════════════════════════════════════════════════
   PRIMITIVES
══════════════════════════════════════════════════════════ */
function SectionTitle({ children }) {
    return <h2 className="text-2xl sm:text-3xl lg:text-3xl xl:text-4xl font-bold text-emerald-400 mb-3 sm:mb-5 leading-tight">{children}</h2>;
}
function Card({ children, className = "" }) {
    return <div className={`bg-slate-800 p-3 sm:p-5 lg:p-4 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 min-w-0 ${className}`}>{children}</div>;
}
function CardTitle({ children }) {
    return <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-emerald-300 mb-3 sm:mb-4 leading-tight">{children}</h3>;
}
function NoteBox({ children }) {
    return <div className="bg-yellow-500/10 border border-yellow-500 p-3 sm:p-5 rounded-xl sm:rounded-2xl mb-4 sm:mb-6">{children}</div>;
}
function TipBox({ children }) {
    return <div className="bg-emerald-500/10 border border-emerald-500 p-3 sm:p-5 lg:p-4 rounded-xl sm:rounded-2xl">{children}</div>;
}
function Section({ children, id }) {
    return <div id={id} className="bg-slate-900 p-3 sm:p-5 lg:p-5 xl:p-6 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-8 lg:mb-6 scroll-mt-6 min-w-0 overflow-hidden">{children}</div>;
}
function BulletList({ items }) {
    return (
        <ul className="list-disc pl-5 sm:pl-8 text-slate-300 space-y-1 sm:space-y-2 lg:space-y-1 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm">
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    );
}

/* ══════════════════════════════════════════════════════════
   BST CORE LOGIC
   Node: { val, left, right, id }
   All operations return new tree (immutable style)
══════════════════════════════════════════════════════════ */
let nodeIdCounter = 0;
function makeNode(val) { return { val, left: null, right: null, id: nodeIdCounter++ }; }

function bstInsert(root, val) {
    if (!root) return makeNode(val);
    if (val < root.val) return { ...root, left: bstInsert(root.left, val) };
    if (val > root.val) return { ...root, right: bstInsert(root.right, val) };
    return root; // duplicate — ignore
}

function bstSearch(root, val) {
    if (!root) return null;
    if (val === root.val) return root;
    if (val < root.val) return bstSearch(root.left, val);
    return bstSearch(root.right, val);
}

function bstMin(root) {
    if (!root) return null;
    while (root.left) root = root.left;
    return root;
}

function bstDelete(root, val) {
    if (!root) return null;
    if (val < root.val) return { ...root, left: bstDelete(root.left, val) };
    if (val > root.val) return { ...root, right: bstDelete(root.right, val) };
    // Found the node to delete
    if (!root.left) return root.right;        // Case 1/2: no left child
    if (!root.right) return root.left;        // Case 2: no right child
    // Case 3: two children — replace with in-order successor
    const successor = bstMin(root.right);
    return { ...root, val: successor.val, id: root.id, right: bstDelete(root.right, successor.val) };
}

// Returns array of node values in given traversal order
function inorder(root, result = []) {
    if (!root) return result;
    inorder(root.left, result);
    result.push(root.val);
    inorder(root.right, result);
    return result;
}
function preorder(root, result = []) {
    if (!root) return result;
    result.push(root.val);
    preorder(root.left, result);
    preorder(root.right, result);
    return result;
}
function postorder(root, result = []) {
    if (!root) return result;
    postorder(root.left, result);
    postorder(root.right, result);
    result.push(root.val);
    return result;
}
function levelorder(root) {
    if (!root) return [];
    const result = [], queue = [root];
    while (queue.length) {
        const node = queue.shift();
        result.push(node.val);
        if (node.left)  queue.push(node.left);
        if (node.right) queue.push(node.right);
    }
    return result;
}

// Get insertion path (array of node values visited)
function insertionPath(root, val) {
    const path = [];
    let cur = root;
    while (cur) {
        path.push(cur.val);
        if (val === cur.val) break;
        cur = val < cur.val ? cur.left : cur.right;
    }
    if (!root || !bstSearch(root, val)) path.push(val); // will be inserted at end
    return path;
}

// Get search path
function searchPath(root, val) {
    const path = [];
    let cur = root;
    while (cur) {
        path.push(cur.val);
        if (val === cur.val) return { path, found: true };
        cur = val < cur.val ? cur.left : cur.right;
    }
    return { path, found: false };
}

// Get deletion path + case info
function deletionInfo(root, val) {
    const path = [];
    let cur = root;
    while (cur) {
        path.push(cur.val);
        if (val === cur.val) break;
        cur = val < cur.val ? cur.left : cur.right;
    }
    if (!cur) return { path, found: false, case: null };
    if (!cur.left && !cur.right) return { path, found: true, case: 1, desc: "Leaf node — simply remove it." };
    if (!cur.left || !cur.right) return { path, found: true, case: 2, desc: "One child — replace node with its child.", child: cur.left ? cur.left.val : cur.right.val };
    const succ = bstMin(cur.right);
    return { path, found: true, case: 3, desc: `Two children — replace ${val} with in-order successor ${succ.val}, then delete ${succ.val} from right subtree.`, successor: succ.val };
}

/* ══════════════════════════════════════════════════════════
   BST TREE LAYOUT — compute x,y for each node
   Returns flat map: nodeVal→{x,y,node}
   Uses recursive horizontal spacing
══════════════════════════════════════════════════════════ */
function computeLayout(root) {
    const positions = {};
    let counter = 0;

    // Assign in-order index to each node → x position
    function assignIndex(node) {
        if (!node) return;
        assignIndex(node.left);
        positions[node.id] = { x: counter * 70, y: 0, val: node.val, node };
        counter++;
        assignIndex(node.right);
    }

    // Assign depth → y position
    function assignDepth(node, depth) {
        if (!node) return;
        positions[node.id].y = depth * 80;
        assignDepth(node.left, depth + 1);
        assignDepth(node.right, depth + 1);
    }

    if (!root) return { positions, width: 0, height: 0 };
    assignIndex(root);
    assignDepth(root, 0);

    // Center the layout
    const xs = Object.values(positions).map(p => p.x);
    const minX = Math.min(...xs);
    Object.values(positions).forEach(p => { p.x = p.x - minX + 40; });

    const width = Math.max(...Object.values(positions).map(p => p.x)) + 80;
    const height = Math.max(...Object.values(positions).map(p => p.y)) + 80;
    return { positions, width, height };
}

/* ══════════════════════════════════════════════════════════
   BST SVG RENDERER
   Props: root, highlighted (map of nodeVal→color class name)
   Colors: 'yellow'=current, 'green'=found/inserted, 'red'=delete, 'blue'=path
══════════════════════════════════════════════════════════ */
const NODE_COLORS = {
    default:  { fill: "#1e293b", stroke: "#10b981", text: "#d1fae5" },
    yellow:   { fill: "#78350f", stroke: "#fbbf24", text: "#fef3c7" },
    green:    { fill: "#064e3b", stroke: "#10b981", text: "#6ee7b7" },
    red:      { fill: "#7f1d1d", stroke: "#ef4444", text: "#fecaca" },
    blue:     { fill: "#1e3a5f", stroke: "#60a5fa", text: "#bfdbfe" },
    purple:   { fill: "#3b0764", stroke: "#a855f7", text: "#e9d5ff" },
    orange:   { fill: "#7c2d12", stroke: "#f97316", text: "#fed7aa" },
};

function BSTTree({ root, highlighted = {}, showValues = true, minWidth = 400, compactLaptop = false }) {
    if (!root) {
        return (
            <div className="flex items-center justify-center h-24 sm:h-32 bg-slate-950 rounded-lg sm:rounded-xl border border-slate-700 text-slate-500 text-[9px] sm:text-sm px-2 text-center">
                Empty tree — insert nodes to visualize
            </div>
        );
    }

    const { positions, width, height } = computeLayout(root);
    const svgWidth = Math.max(320, Math.max(width, minWidth));

    // Draw edges
    function drawEdges(node) {
        if (!node) return null;
        const edges = [];
        const p = positions[node.id];
        if (node.left) {
            const c = positions[node.left.id];
            edges.push(<line key={`e-${node.id}-l`} x1={p.x} y1={p.y + 22} x2={c.x} y2={c.y} stroke="#334155" strokeWidth="2" />);
        }
        if (node.right) {
            const c = positions[node.right.id];
            edges.push(<line key={`e-${node.id}-r`} x1={p.x} y1={p.y + 22} x2={c.x} y2={c.y} stroke="#334155" strokeWidth="2" />);
        }
        return [...edges, ...drawEdges(node.left) || [], ...drawEdges(node.right) || []];
    }

    // Draw nodes
    function drawNodes(node) {
        if (!node) return null;
        const p = positions[node.id];
        const colorKey = highlighted[node.val] || 'default';
        const color = NODE_COLORS[colorKey] || NODE_COLORS.default;
        return [
            <g key={`n-${node.id}`}>
                <circle cx={p.x} cy={p.y} r={22} fill={color.fill} stroke={color.stroke} strokeWidth="2.5" />
                <text x={p.x} y={p.y + 5} textAnchor="middle" fill={color.text} fontSize="14" fontWeight="bold" fontFamily="monospace">
                    {node.val}
                </text>
            </g>,
            ...drawNodes(node.left) || [],
            ...drawNodes(node.right) || [],
        ];
    }

    return (
        <div className={`w-full max-w-full overflow-hidden flex justify-center ${
            compactLaptop
                ? "lg:max-h-[210px] xl:max-h-[240px]"
                : "lg:max-h-[300px] xl:max-h-[340px]"
        }`}>
            <svg
                viewBox={`0 0 ${svgWidth} ${height + 20}`}
                className={`w-full max-w-full h-auto ${
                    compactLaptop
                        ? "lg:max-h-[190px] xl:max-h-[220px]"
                        : "lg:max-h-[260px] xl:max-h-[300px]"
                }`}
                preserveAspectRatio="xMidYMid meet"
            >
                <g transform="translate(0, 30)">
                    {drawEdges(root)}
                    {drawNodes(root)}
                </g>
            </svg>
        </div>
    );
}

/* ══════════════════════════════════════════════════════════
   INSERTION VISUALIZER
══════════════════════════════════════════════════════════ */
function InsertionVisualizer() {
    const DEFAULT_VALS = [50, 30, 70, 20, 40, 60, 80];

    const buildDefault = () => {
        nodeIdCounter = 0;
        let t = null;
        for (const v of DEFAULT_VALS) t = bstInsert(t, v);
        return t;
    };

    const [tree, setTree] = useState(buildDefault);
    const [inputVal, setInputVal] = useState("");
    const [steps, setSteps] = useState([]);
    const [stepIdx, setStepIdx] = useState(-1);
    const [highlighted, setHighlighted] = useState({});
    const [log, setLog] = useState([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const timerRef = useRef(null);

    const startInsert = () => {
        clearTimeout(timerRef.current);
        setIsAnimating(false);

        const val = Number(inputVal);
        if (!Number.isInteger(val)) {
            setLog(["⚠ Enter a valid integer."]);
            return;
        }

        if (bstSearch(tree, val)) {
            setSteps([]);
            setStepIdx(-1);
            setHighlighted({});
            setLog([`⚠ ${val} already exists in the BST. Duplicates are not allowed.`]);
            return;
        }

        // Build path from the CURRENT committed tree.
        const visited = [];
        let cur = tree;

        while (cur) {
            visited.push(cur.val);
            cur = val < cur.val ? cur.left : cur.right;
        }

        // Create the final tree once. Do not mutate/reset the current tree.
        const finalTree = bstInsert(tree, val);
        const animationSteps = [];

        visited.forEach((nodeVal, i) => {
            animationSteps.push({
                highlight: Object.fromEntries(
                    visited.slice(0, i + 1).map((v, j) => [
                        v,
                        j === i ? "yellow" : "blue"
                    ])
                ),
                log: `Step ${i + 1}: At node ${nodeVal} — go ${
                    val < nodeVal ? `left (${val} < ${nodeVal})` : `right (${val} > ${nodeVal})`
                }`,
                isFinal: false,
            });
        });

        const parent = visited.length ? visited[visited.length - 1] : null;

        animationSteps.push({
            highlight: {
                ...Object.fromEntries(visited.map(v => [v, "blue"])),
                [val]: "green",
            },
            log: parent === null
                ? `✅ Inserted ${val} as root`
                : `✅ Inserted ${val} as ${val < parent ? "left" : "right"} child of ${parent}`,
            isFinal: true,
        });

        setSteps(animationSteps);
        setStepIdx(0);
        setHighlighted(animationSteps[0].highlight);
        setLog([animationSteps[0].log]);

        // IMPORTANT:
        // Show the original tree during comparison steps.
        // Commit finalTree only on the final insertion step.
        if (animationSteps[0].isFinal) setTree(finalTree);

        // Store final tree safely on the step array object.
        animationSteps.finalTree = finalTree;

        setInputVal("");
    };

    const showStep = (i) => {
        if (i < 0 || i >= steps.length) return;

        const step = steps[i];
        setStepIdx(i);
        setHighlighted(step.highlight);
        setLog(prev => [...prev, step.log]);

        if (step.isFinal && steps.finalTree) {
            setTree(steps.finalTree);
        }
    };

    const nextStep = () => {
        if (isAnimating) return;
        showStep(stepIdx + 1);
    };

    const autoPlay = () => {
        if (isAnimating || steps.length === 0) return;

        setIsAnimating(true);
        let i = stepIdx + 1;

        const run = () => {
            if (i >= steps.length) {
                setIsAnimating(false);
                return;
            }

            const step = steps[i];
            setStepIdx(i);
            setHighlighted(step.highlight);
            setLog(prev => [...prev, step.log]);

            if (step.isFinal && steps.finalTree) {
                setTree(steps.finalTree);
            }

            i += 1;
            timerRef.current = setTimeout(run, 900);
        };

        run();
    };

    const reset = () => {
        clearTimeout(timerRef.current);
        setIsAnimating(false);
        const freshTree = buildDefault();
        setTree(freshTree);
        setSteps([]);
        setStepIdx(-1);
        setHighlighted({});
        setLog([]);
        setInputVal("");
    };

    useEffect(() => {
        return () => clearTimeout(timerRef.current);
    }, []);

    return (
        <Card>
            <CardTitle>🌱 Insertion Visualizer</CardTitle>

            <div className="bg-slate-950 border border-emerald-800 rounded-lg sm:rounded-xl p-2 sm:p-3 mb-3 sm:mb-4 text-[8px] min-[380px]:text-[9px] sm:text-xs text-slate-300 leading-4 sm:leading-5">
                <span className="text-emerald-400 font-bold">How Insertion Works: </span>
                Start at root → compare value → go left if smaller, right if larger → repeat until NULL → insert new node there.
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-3 mb-3 sm:mb-4 lg:mb-2 items-center">
                <input
                    type="number"
                    value={inputVal}
                    onChange={e => setInputVal(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && startInsert()}
                    placeholder="Enter value (1–99)"
                    className="bg-slate-950 border border-slate-600 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-mono text-[9px] sm:text-sm w-28 sm:w-44 focus:outline-none focus:border-emerald-500"
                />

                <button onClick={startInsert} className="bg-emerald-500 hover:bg-emerald-400 text-black px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">
                    Insert
                </button>

                <button
                    onClick={nextStep}
                    disabled={stepIdx + 1 >= steps.length || isAnimating}
                    className="bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm"
                >
                    Next Step →
                </button>

                <button
                    onClick={autoPlay}
                    disabled={isAnimating || steps.length === 0 || stepIdx + 1 >= steps.length}
                    className="bg-yellow-600 hover:bg-yellow-500 disabled:bg-slate-700 disabled:text-slate-500 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm"
                >
                    ▶ Auto
                </button>

                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">
                    Reset
                </button>
            </div>

            <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                <span className="text-slate-400 text-xs self-center">Quick insert:</span>
                {[10, 25, 45, 55, 65, 90].map(v => (
                    <button
                        key={v}
                        onClick={() => setInputVal(String(v))}
                        className="bg-slate-700 hover:bg-emerald-700 text-slate-300 hover:text-white px-1.5 sm:px-3 py-1 rounded-md sm:rounded-lg text-[7px] min-[380px]:text-[8px] sm:text-xs font-mono transition-all"
                    >
                        {v}
                    </button>
                ))}
            </div>

            <div className="flex flex-wrap gap-x-2 gap-y-1 sm:gap-4 mb-3 sm:mb-4 text-[7px] min-[380px]:text-[8px] sm:text-xs">
                {[["yellow","Current Node"],["blue","Path Taken"],["green","Inserted"]].map(([c, l]) => (
                    <span key={c} className="flex items-center gap-1.5">
                        <span
                            className="w-4 h-4 rounded-full inline-block border-2"
                            style={{ background: NODE_COLORS[c].fill, borderColor: NODE_COLORS[c].stroke }}
                        />
                        {l}
                    </span>
                ))}
            </div>

            <div className="bg-slate-950 rounded-xl p-3 mb-4 min-h-14">
                {log.length === 0
                    ? <p className="text-slate-500 text-[8px] min-[380px]:text-[9px] sm:text-sm">Enter a value and click Insert to begin step-by-step visualization.</p>
                    : log.map((l, i) => (
                        <p key={`${i}-${l}`} className={`text-[8px] min-[380px]:text-[9px] sm:text-sm font-mono ${i === log.length - 1 ? "text-emerald-400" : "text-slate-500"}`}>
                            {l}
                        </p>
                    ))
                }
            </div>

            <BSTTree root={tree} highlighted={highlighted} />
        </Card>
    );
}

/* ══════════════════════════════════════════════════════════
   DELETION VISUALIZER — all 3 cases
══════════════════════════════════════════════════════════ */
function DeletionVisualizer() {
    const buildTree = (vals) => {
        nodeIdCounter = 100;
        let t = null;
        for (const v of vals) t = bstInsert(t, v);
        return t;
    };

    const PRESETS = [50, 30, 70, 20, 40, 60, 80, 35, 45];
    const [tree, setTree] = useState(() => buildTree(PRESETS));
    const [inputVal, setInputVal] = useState("");
    const [highlighted, setHighlighted] = useState({});
    const [log, setLog] = useState([]);
    const [caseInfo, setCaseInfo] = useState(null);
    const [phase, setPhase] = useState("idle"); // idle | found | deleted
    const [pendingDelete, setPendingDelete] = useState(null);

    const startDelete = () => {
        const val = parseInt(inputVal);
        if (isNaN(val)) return;
        const info = deletionInfo(tree, val);
        if (!info.found) {
            setLog([`❌ ${val} not found in the BST.`]);
            setCaseInfo(null);
            setHighlighted({});
            return;
        }
        // Highlight path in blue, target in red
        const h = {};
        info.path.forEach((v, i) => { h[v] = i < info.path.length - 1 ? 'blue' : 'red'; });
        if (info.successor) h[info.successor] = 'orange';
        setHighlighted(h);
        setCaseInfo(info);
        setPendingDelete(val);
        setPhase("found");

        const caseDescs = {
            1: "Case 1 — Leaf Node: The node has no children. Simply remove it.",
            2: `Case 2 — One Child: Replace the node with its only child (${info.child}).`,
            3: `Case 3 — Two Children: Find in-order successor (smallest in right subtree = ${info.successor}). Replace ${val}'s value with ${info.successor}, then delete ${info.successor}.`,
        };
        setLog([
            `🔍 Searching for ${val}... Path: ${info.path.join(" → ")}`,
            `✅ Found ${val}!`,
            caseDescs[info.case],
        ]);
        setInputVal("");
    };

    const confirmDelete = () => {
        if (!pendingDelete) return;
        const newTree = bstDelete(tree, pendingDelete);
        setTree(newTree);
        setHighlighted({});
        setPhase("deleted");
        setLog(prev => [...prev, `🗑 ${pendingDelete} successfully deleted from BST.`]);
        setPendingDelete(null);
    };

    const reset = () => {
        nodeIdCounter = 100;
        setTree(buildTree(PRESETS));
        setHighlighted({});
        setLog([]);
        setCaseInfo(null);
        setPhase("idle");
        setPendingDelete(null);
        setInputVal("");
    };

    const caseColors = { 1: "text-green-400", 2: "text-yellow-400", 3: "text-red-400" };
    const caseBg     = { 1: "bg-green-500/10 border-green-600", 2: "bg-yellow-500/10 border-yellow-600", 3: "bg-red-500/10 border-red-600" };

    return (
        <Card>
            <CardTitle>🗑 Deletion Visualizer — All 3 Cases</CardTitle>

            {/* Case summary cards */}
            <div className="grid grid-cols-3 gap-1 sm:gap-3 mb-3 sm:mb-5">
                {[
                    { c: 1, title: "Case 1: Leaf Node",      desc: "No children. Simply remove the node.",                           eg: "Delete 35 or 45" },
                    { c: 2, title: "Case 2: One Child",      desc: "Replace node with its single child.",                            eg: "Delete 20 (has child 35... try 80)" },
                    { c: 3, title: "Case 3: Two Children",   desc: "Replace with in-order successor (min of right subtree).",        eg: "Delete 50 or 30" },
                ].map(({ c, title, desc, eg }) => (
                    <div key={c} className={`border rounded-xl p-3 ${caseBg[c]} ${caseInfo?.case === c ? "ring-2 ring-white/30  transition-all" : ""}`}>
                        <p className={`font-bold text-sm mb-1 ${caseColors[c]}`}>{title}</p>
                        <p className="text-slate-300 text-xs leading-5">{desc}</p>
                        <p className="text-slate-500 text-xs mt-1 italic">{eg}</p>
                    </div>
                ))}
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-3 mb-3 sm:mb-4 lg:mb-2 items-center">
                <input type="number" value={inputVal} onChange={e => setInputVal(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && startDelete()}
                    placeholder="Value to delete"
                    className="bg-slate-950 border border-slate-600 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-mono text-[9px] sm:text-sm w-28 sm:w-40 focus:outline-none focus:border-red-500" />
                <button onClick={startDelete} className="bg-red-600 hover:bg-red-500 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">Find & Analyze</button>
                {phase === "found" && (
                    <button onClick={confirmDelete} className="bg-orange-600 hover:bg-orange-500 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm animate-pulse">
                        ✂ Confirm Delete
                    </button>
                )}
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">Reset</button>
            </div>

            {/* Quick delete */}
            <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                <span className="text-slate-400 text-xs self-center">Nodes available:</span>
                {tree ? (() => {
                    const vals = inorder(tree);
                    return vals.map(v => (
                        <button key={v} onClick={() => setInputVal(String(v))}
                            className="bg-slate-700 hover:bg-red-800 text-slate-300 hover:text-white px-1.5 sm:px-3 py-1 rounded-md sm:rounded-lg text-[7px] min-[380px]:text-[8px] sm:text-xs font-mono transition-all">{v}</button>
                    ));
                })() : null}
            </div>

            {/* Color legend */}
            <div className="flex flex-wrap gap-x-2 gap-y-1 sm:gap-4 mb-3 sm:mb-4 text-[7px] min-[380px]:text-[8px] sm:text-xs">
                {[["blue","Search Path"],["red","Node to Delete"],["orange","In-order Successor"]].map(([c, l]) => (
                    <span key={c} className="flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full inline-block border-2"
                            style={{ background: NODE_COLORS[c].fill, borderColor: NODE_COLORS[c].stroke }} />
                        {l}
                    </span>
                ))}
            </div>

            <div className="bg-slate-950 rounded-xl p-3 mb-4 min-h-14">
                {log.length === 0
                    ? <p className="text-slate-500 text-[8px] min-[380px]:text-[9px] sm:text-sm">Enter a value to delete and click "Find & Analyze".</p>
                    : log.map((l, i) => (
                        <p key={i} className={`text-[8px] min-[380px]:text-[9px] sm:text-sm font-mono mb-0.5 sm:mb-1 ${
                            l.startsWith("🗑") ? "text-red-400" :
                            l.startsWith("✅") ? "text-green-400" :
                            l.startsWith("Case") ? "text-yellow-300" :
                            "text-slate-400"
                        }`}>{l}</p>
                    ))
                }
            </div>

            <BSTTree root={tree} highlighted={highlighted} />
        </Card>
    );
}

/* ══════════════════════════════════════════════════════════
   SEARCH VISUALIZER
══════════════════════════════════════════════════════════ */
function SearchVisualizer() {
    const buildTree = () => {
        nodeIdCounter = 200;
        let t = null;
        for (const v of [50, 30, 70, 20, 40, 60, 80, 10, 25, 35, 45]) t = bstInsert(t, v);
        return t;
    };

    const [tree] = useState(buildTree);
    const [inputVal, setInputVal] = useState("");
    const [steps, setSteps] = useState([]);
    const [stepIdx, setStepIdx] = useState(-1);
    const [highlighted, setHighlighted] = useState({});
    const [log, setLog] = useState([]);

    const startSearch = () => {
        const val = parseInt(inputVal);
        if (isNaN(val)) return;
        const { path, found } = searchPath(tree, val);
        const stepsArr = [];
        for (let i = 0; i < path.length; i++) {
            const node = path[i];
            const isTarget = node === val;
            let desc;
            if (isTarget && found) desc = `✅ Found ${val}! Search complete. Comparisons made: ${i + 1}.`;
            else if (i < path.length - 1) {
                const next = path[i + 1];
                desc = `Step ${i + 1}: At node ${node} — ${val} ${val < node ? "<" : ">"} ${node}, go ${val < node ? "left" : "right"} to ${next}`;
            } else {
                desc = `❌ ${val} not found! Reached NULL — ${val} is not in the BST. Comparisons made: ${i + 1}.`;
            }
            stepsArr.push({
                highlight: Object.fromEntries([
                    ...path.slice(0, i).map(v => [v, 'blue']),
                    [node, isTarget && found ? 'green' : i === path.length - 1 && !found ? 'red' : 'yellow'],
                ]),
                log: desc,
            });
        }
        setSteps(stepsArr);
        setStepIdx(0);
        setHighlighted(stepsArr[0].highlight);
        setLog([stepsArr[0].log]);
        setInputVal("");
    };

    const nextStep = () => {
        if (stepIdx + 1 >= steps.length) return;
        const i = stepIdx + 1;
        setStepIdx(i);
        setHighlighted(steps[i].highlight);
        setLog(prev => [...prev, steps[i].log]);
    };

    const reset = () => {
        setSteps([]);
        setStepIdx(-1);
        setHighlighted({});
        setLog([]);
        setInputVal("");
    };

    return (
        <Card>
            <CardTitle>🔍 Search Visualizer</CardTitle>
            <div className="bg-slate-950 border border-blue-800 rounded-lg sm:rounded-xl p-2 sm:p-3 mb-3 sm:mb-4 text-[8px] min-[380px]:text-[9px] sm:text-xs text-slate-300 leading-4 sm:leading-5">
                <span className="text-blue-400 font-bold">BST Search Property: </span>
                At every node, if target &lt; node → go left; if target &gt; node → go right; if equal → found!
                Maximum comparisons = height of tree = O(log n) for balanced BST.
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-3 mb-3 sm:mb-4 lg:mb-2 items-center">
                <input type="number" value={inputVal} onChange={e => setInputVal(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && startSearch()}
                    placeholder="Search value"
                    className="bg-slate-950 border border-slate-600 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-mono text-[9px] sm:text-sm w-28 sm:w-40 focus:outline-none focus:border-blue-500" />
                <button onClick={startSearch} className="bg-blue-600 hover:bg-blue-500 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">Search</button>
                <button onClick={nextStep} disabled={stepIdx + 1 >= steps.length}
                    className="bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">Next Step →</button>
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">Reset</button>
            </div>

            <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                <span className="text-slate-400 text-xs self-center">Try searching:</span>
                {[25, 45, 60, 15, 55].map(v => (
                    <button key={v} onClick={() => setInputVal(String(v))}
                        className="bg-slate-700 hover:bg-blue-800 text-slate-300 hover:text-white px-1.5 sm:px-3 py-1 rounded-md sm:rounded-lg text-[7px] min-[380px]:text-[8px] sm:text-xs font-mono">{v}</button>
                ))}
            </div>

            <div className="flex flex-wrap gap-x-2 gap-y-1 sm:gap-4 mb-3 sm:mb-4 text-[7px] min-[380px]:text-[8px] sm:text-xs">
                {[["yellow","Currently Checking"],["blue","Already Visited"],["green","Found!"],["red","Not Found (NULL)"]].map(([c, l]) => (
                    <span key={c} className="flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full inline-block border-2"
                            style={{ background: NODE_COLORS[c].fill, borderColor: NODE_COLORS[c].stroke }} />
                        {l}
                    </span>
                ))}
            </div>

            <div className="bg-slate-950 rounded-xl p-3 mb-4 min-h-14">
                {log.length === 0
                    ? <p className="text-slate-500 text-[8px] min-[380px]:text-[9px] sm:text-sm">Enter a value and click Search to begin.</p>
                    : log.map((l, i) => (
                        <p key={i} className={`text-[8px] min-[380px]:text-[9px] sm:text-sm font-mono mb-0.5 sm:mb-1 ${
                            l.startsWith("✅") ? "text-green-400" :
                            l.startsWith("❌") ? "text-red-400" :
                            i === log.length - 1 ? "text-yellow-300" : "text-slate-500"
                        }`}>{l}</p>
                    ))
                }
            </div>

            <BSTTree root={tree} highlighted={highlighted} />
        </Card>
    );
}

/* ══════════════════════════════════════════════════════════
   TRAVERSAL VISUALIZER
══════════════════════════════════════════════════════════ */
function TraversalVisualizer() {
    const buildTree = () => {
        nodeIdCounter = 300;
        let t = null;
        for (const v of [50, 30, 70, 20, 40, 60, 80]) t = bstInsert(t, v);
        return t;
    };

    const [tree] = useState(buildTree);
    const [mode, setMode] = useState("inorder");
    const [visitedOrder, setVisitedOrder] = useState([]);
    const [currentIdx, setCurrentIdx] = useState(-1);
    const [isPlaying, setIsPlaying] = useState(false);
    const timerRef = useRef(null);

    const traversalOrders = {
        inorder:   inorder(tree),
        preorder:  preorder(tree),
        postorder: postorder(tree),
        levelorder: levelorder(tree),
    };

    const traversalDescs = {
        inorder:    { title: "In-Order (L → Root → R)",    color: "emerald", desc: "Visit left subtree, then root, then right subtree. Produces sorted output for BST.", complexity: "O(n)" },
        preorder:   { title: "Pre-Order (Root → L → R)",   color: "blue",    desc: "Visit root first, then left subtree, then right subtree. Used for tree copy/serialization.", complexity: "O(n)" },
        postorder:  { title: "Post-Order (L → R → Root)",  color: "purple",  desc: "Visit left, then right, then root last. Used for tree deletion / expression evaluation.", complexity: "O(n)" },
        levelorder: { title: "Level-Order (BFS)",           color: "orange",  desc: "Visit nodes level by level left to right. Uses a queue. Also called Breadth-First Search.", complexity: "O(n)" },
    };

    const colorMap = { emerald: "green", blue: "blue", purple: "purple", orange: "orange" };

    const play = () => {
        if (isPlaying) { clearInterval(timerRef.current); setIsPlaying(false); return; }
        const order = traversalOrders[mode];
        setVisitedOrder([]);
        setCurrentIdx(-1);
        setIsPlaying(true);
        let i = 0;
        timerRef.current = setInterval(() => {
            if (i >= order.length) { clearInterval(timerRef.current); setIsPlaying(false); return; }
            setCurrentIdx(i);
            setVisitedOrder(order.slice(0, i + 1));
            i++;
        }, 700);
    };

    const reset = () => {
        clearInterval(timerRef.current);
        setIsPlaying(false);
        setVisitedOrder([]);
        setCurrentIdx(-1);
    };

    useEffect(() => { reset(); }, [mode]);
    useEffect(() => () => clearInterval(timerRef.current), []);

    const order = traversalOrders[mode];
    const desc  = traversalDescs[mode];
    const color = colorMap[desc.color];

    const highlighted = {};
    visitedOrder.forEach((v, i) => {
        if (i === visitedOrder.length - 1) highlighted[v] = color;
        else highlighted[v] = 'blue';
    });

    return (
        <Card>
            <CardTitle>🔄 Traversal Visualizer</CardTitle>

            {/* Mode tabs */}
            <div className="flex flex-wrap gap-2 mb-5">
                {Object.entries(traversalDescs).map(([key, val]) => (
                    <button key={key} onClick={() => setMode(key)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition-all
                        ${mode === key ? "bg-emerald-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        {val.title.split(" ")[0]}
                    </button>
                ))}
            </div>

            {/* Description */}
            <div className={`bg-slate-950 border border-${desc.color}-700 rounded-xl p-4 mb-4`}>
                <p className={`font-bold text-${desc.color}-400 mb-1`}>{desc.title}</p>
                <p className="text-slate-300 text-sm leading-6">{desc.desc}</p>
                <p className="text-slate-500 text-xs mt-1">Time: {desc.complexity} — visits every node exactly once</p>
            </div>

            {/* Controls */}
            <div className="flex gap-1.5 sm:gap-3 mb-3 sm:mb-4 lg:mb-2 flex-wrap items-center">
                <button onClick={play}
                    className={`px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm ${isPlaying ? "bg-red-600 hover:bg-red-500 text-white" : "bg-emerald-600 hover:bg-emerald-500 text-white"}`}>
                    {isPlaying ? "⏸ Pause" : "▶ Play Traversal"}
                </button>
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">Reset</button>
            </div>

            {/* Order display */}
            <div className="mb-4">
                <p className="text-slate-400 text-xs mb-2 font-semibold">Full traversal order:</p>
                <div className="flex flex-wrap gap-2">
                    {order.map((v, i) => (
                        <div key={i} className={`w-7 h-7 sm:w-10 sm:h-10 rounded-md sm:rounded-xl flex items-center justify-center text-[8px] sm:text-sm font-bold font-mono border-2 transition-all duration-300
                            ${i < visitedOrder.length
                                ? i === visitedOrder.length - 1
                                    ? `border-${desc.color}-400 bg-${desc.color}-900 text-${desc.color}-200 `
                                    : "border-blue-600 bg-blue-950 text-blue-300"
                                : "border-slate-600 bg-slate-800 text-slate-400"
                            }`}>
                            {v}
                        </div>
                    ))}
                </div>
            </div>

            {/* Visited so far */}
            {visitedOrder.length > 0 && (
                <div className="bg-slate-950 rounded-xl p-3 mb-4 text-sm font-mono">
                    <span className="text-slate-500">Visited: </span>
                    <span className="text-emerald-400">{visitedOrder.join(" → ")}</span>
                </div>
            )}

            <BSTTree root={tree} highlighted={highlighted} />

            {/* Traversal comparison table */}
            <div className="mt-4 sm:mt-6 w-full max-w-full overflow-hidden">
                <p className="text-slate-400 text-sm font-semibold mb-2">All traversal results for this tree:</p>
                <table className="w-full table-fixed text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm border-collapse">
                    <thead>
                        <tr className="bg-slate-950">
                            {["Traversal", "Order", "Result"].map(h => (
                                <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-emerald-400 text-left">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            ["In-Order",    "L→Root→R",    inorder(tree).join(", ")],
                            ["Pre-Order",   "Root→L→R",    preorder(tree).join(", ")],
                            ["Post-Order",  "L→R→Root",    postorder(tree).join(", ")],
                            ["Level-Order", "BFS",         levelorder(tree).join(", ")],
                        ].map(([name, ord, res], i) => (
                            <tr key={i} className={`border-b border-slate-700/50 hover:bg-slate-800/50 ${mode.replace("order","").replace("level","level") === name.toLowerCase().replace("-order","").replace("level-","level") ? "bg-emerald-900/10" : ""}`}>
                                <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-yellow-300 font-semibold">{name}</td>
                                <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-slate-400 font-mono text-xs">{ord}</td>
                                <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-green-400 font-mono">{res}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
}

/* ══════════════════════════════════════════════════════════
   BST VALIDATION VISUALIZER
   Show if a binary tree is a valid BST using min/max bounds
══════════════════════════════════════════════════════════ */
function ValidationVisualizer() {
    // Preset trees: one valid BST, one invalid
    const validTree = (() => {
        nodeIdCounter = 400;
        let t = null;
        for (const v of [50, 30, 70, 20, 40, 60, 80]) t = bstInsert(t, v);
        return t;
    })();

    // Manually construct an invalid BST (violates BST property)
    const invalidTree = (() => {
        nodeIdCounter = 410;
        const n = (v, l = null, r = null) => ({ val: v, left: l, right: r, id: nodeIdCounter++ });
        return n(50,
            n(30, n(20), n(60)),  // 60 is in left subtree of 50 → INVALID!
            n(70, n(45), n(80))   // 45 is in right subtree of 50 but < 50 → INVALID!
        );
    })();

    const [selectedTree, setSelectedTree] = useState("valid");
    const tree = selectedTree === "valid" ? validTree : invalidTree;
    const [steps, setSteps] = useState([]);
    const [stepIdx, setStepIdx] = useState(-1);
    const [highlighted, setHighlighted] = useState({});
    const [finalResult, setFinalResult] = useState(null);

    // Validate BST with step-by-step path collection
    function validateSteps(root) {
        const allSteps = [];
        let isValid = true;

        function validate(node, min, max) {
            if (!node) return true;
            const valid = node.val > min && node.val < max;
            allSteps.push({
                nodeVal: node.val,
                min: min === -Infinity ? "-∞" : min,
                max: max === Infinity  ? "+∞" : max,
                valid,
                desc: valid
                    ? `✅ Node ${node.val}: ${min === -Infinity ? "-∞" : min} < ${node.val} < ${max === Infinity ? "+∞" : max} — Valid`
                    : `❌ Node ${node.val}: VIOLATES constraint ${min === -Infinity ? "-∞" : min} < ${node.val} < ${max === Infinity ? "+∞" : max}`,
            });
            if (!valid) { isValid = false; return false; }
            return validate(node.left, min, node.val) && validate(node.right, node.val, max);
        }

        validate(root, -Infinity, Infinity);
        return { allSteps, isValid };
    }

    const startValidation = () => {
        const { allSteps, isValid } = validateSteps(tree);
        setSteps(allSteps);
        setStepIdx(0);
        setHighlighted({ [allSteps[0].nodeVal]: allSteps[0].valid ? 'green' : 'red' });
        setFinalResult(null);
    };

    const nextStep = () => {
        if (stepIdx + 1 >= steps.length) {
            setFinalResult(steps.every(s => s.valid));
            return;
        }
        const i = stepIdx + 1;
        setStepIdx(i);
        const h = {};
        for (let j = 0; j <= i; j++) {
            h[steps[j].nodeVal] = steps[j].valid ? 'green' : 'red';
        }
        setHighlighted(h);
        if (i === steps.length - 1) setFinalResult(steps.every(s => s.valid));
    };

    const reset = () => {
        setSteps([]);
        setStepIdx(-1);
        setHighlighted({});
        setFinalResult(null);
    };

    return (
        <Card>
            <CardTitle>✅ BST Validation Visualizer</CardTitle>

            <div className="bg-slate-950 border border-emerald-800 rounded-lg sm:rounded-xl p-2 sm:p-3 mb-3 sm:mb-4 text-[8px] min-[380px]:text-[9px] sm:text-xs text-slate-300 leading-4 sm:leading-5">
                <span className="text-emerald-400 font-bold">Validation Algorithm: </span>
                For each node, pass a valid range [min, max]. Root: (-∞, +∞). Going left: max = parent's value.
                Going right: min = parent's value. If any node violates its range → NOT a valid BST.
            </div>

            {/* Tree selector */}
            <div className="flex gap-3 mb-5">
                <button onClick={() => { setSelectedTree("valid"); reset(); }}
                    className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm transition-all ${selectedTree === "valid" ? "bg-green-600 text-white" : "bg-slate-700 text-slate-300"}`}>
                    ✅ Valid BST
                </button>
                <button onClick={() => { setSelectedTree("invalid"); reset(); }}
                    className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm transition-all ${selectedTree === "invalid" ? "bg-red-600 text-white" : "bg-slate-700 text-slate-300"}`}>
                    ❌ Invalid BST
                </button>
            </div>

            <div className="flex gap-1.5 sm:gap-3 mb-3 sm:mb-4 lg:mb-2 flex-wrap">
                <button onClick={startValidation} className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">
                    Start Validation
                </button>
                <button onClick={nextStep} disabled={steps.length === 0}
                    className="bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">
                    Next Node →
                </button>
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 sm:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">Reset</button>
            </div>

            {/* Steps log */}
            <div className="bg-slate-950 rounded-xl p-3 mb-4 min-h-14">
                {steps.length === 0
                    ? <p className="text-slate-500 text-[8px] min-[380px]:text-[9px] sm:text-sm">Click "Start Validation" to begin checking each node's valid range.</p>
                    : steps.slice(0, stepIdx + 1).map((s, i) => (
                        <p key={i} className={`text-[8px] min-[380px]:text-[9px] sm:text-sm font-mono mb-0.5 sm:mb-1 ${s.valid ? "text-green-400" : "text-red-400"}`}>
                            {s.desc} <span className="text-slate-500 text-xs">(range: {s.min} to {s.max})</span>
                        </p>
                    ))
                }
            </div>

            {finalResult !== null && (
                <div className={`rounded-xl p-4 mb-4 text-center font-bold text-xl ${finalResult ? "bg-green-500/20 border border-green-500 text-green-400" : "bg-red-500/20 border border-red-500 text-red-400"}`}>
                    {finalResult ? "✅ This IS a valid Binary Search Tree!" : "❌ This is NOT a valid Binary Search Tree!"}
                </div>
            )}

            <BSTTree root={tree} highlighted={highlighted} />

            {selectedTree === "invalid" && (
                <div className="mt-4 bg-red-500/10 border border-red-600 rounded-xl p-4 text-sm text-slate-300">
                    <p className="text-red-400 font-bold mb-2">❌ Why this tree is INVALID:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>Node <span className="text-red-400 font-mono">60</span> is in the LEFT subtree of 50 — but 60 &gt; 50, so it should be on the RIGHT!</li>
                        <li>Node <span className="text-red-400 font-mono">45</span> is in the RIGHT subtree of 50 — but 45 &lt; 50, so it should be on the LEFT!</li>
                    </ul>
                </div>
            )}
        </Card>
    );
}

/* ══════════════════════════════════════════════════════════
   BUILD YOUR OWN BST
══════════════════════════════════════════════════════════ */
function BuildYourOwnBST() {
    const [tree, setTree] = useState(null);
    const [inputVal, setInputVal] = useState("");
    const [deleteVal, setDeleteVal] = useState("");
    const [log, setLog] = useState([]);

    const handleInsert = () => {
        const val = parseInt(inputVal);
        if (isNaN(val) || val < 1 || val > 999) return;
        if (tree && bstSearch(tree, val)) {
            setLog(prev => [`⚠ ${val} already exists`, ...prev.slice(0, 9)]);
            return;
        }
        setTree(prev => bstInsert(prev, val));
        setLog(prev => [`➕ Inserted ${val}`, ...prev.slice(0, 9)]);
        setInputVal("");
    };

    const handleDelete = () => {
        const val = parseInt(deleteVal);
        if (isNaN(val) || !tree) return;
        if (!bstSearch(tree, val)) {
            setLog(prev => [`❌ ${val} not found`, ...prev.slice(0, 9)]);
            return;
        }
        setTree(prev => bstDelete(prev, val));
        setLog(prev => [`🗑 Deleted ${val}`, ...prev.slice(0, 9)]);
        setDeleteVal("");
    };

    const clear = () => { setTree(null); setLog(["🗑 Tree cleared"]); };

    return (
        <Card>
            <CardTitle>🛠 Build Your Own BST</CardTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 lg:gap-3 mb-3 sm:mb-4 lg:mb-2">
                <div className="flex gap-2">
                    <input type="number" value={inputVal} onChange={e => setInputVal(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && handleInsert()}
                        placeholder="Insert value"
                        className="min-w-0 flex-1 bg-slate-950 border border-slate-600 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-mono text-[9px] sm:text-sm focus:outline-none focus:border-emerald-500" />
                    <button onClick={handleInsert} className="bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">Insert</button>
                </div>
                <div className="flex gap-2">
                    <input type="number" value={deleteVal} onChange={e => setDeleteVal(e.target.value)}
                        onKeyDown={e => e.key === "Enter" && handleDelete()}
                        placeholder="Delete value"
                        className="min-w-0 flex-1 bg-slate-950 border border-slate-600 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-mono text-[9px] sm:text-sm focus:outline-none focus:border-red-500" />
                    <button onClick={handleDelete} className="bg-red-600 hover:bg-red-500 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm">Delete</button>
                </div>
            </div>
            <button onClick={clear} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] min-[380px]:text-[9px] sm:text-sm mb-4 lg:mb-2">Clear Tree</button>

            {tree && (
                <div className="flex flex-wrap gap-x-2 gap-y-1 sm:gap-4 lg:gap-2 mb-3 sm:mb-4 lg:mb-2 text-[7px] min-[380px]:text-[8px] sm:text-xs">
                    {[
                        ["In-Order",   inorder(tree).join(" → ")],
                        ["Pre-Order",  preorder(tree).join(" → ")],
                        ["Post-Order", postorder(tree).join(" → ")],
                    ].map(([name, val]) => (
                        <div key={name} className="bg-slate-950 rounded-lg px-3 py-2 lg:px-2 lg:py-1.5">
                            <span className="text-emerald-400 font-bold">{name}: </span>
                            <span className="text-green-300 font-mono">{val}</span>
                        </div>
                    ))}
                </div>
            )}

            {log.length > 0 && (
                <div className="bg-slate-950 rounded-xl p-3 lg:p-2 mb-4 lg:mb-2">
                    {log.map((l, i) => (
                        <p key={i} className={`text-xs lg:text-[10px] font-mono ${i === 0 ? "text-emerald-400" : "text-slate-600"}`}>{l}</p>
                    ))}
                </div>
            )}

            <BSTTree root={tree} highlighted={{}} compactLaptop />
        </Card>
    );
}

/* ══════════════════════════════════════════════════════════
   QUIZ — 20 AKTU/GATE questions
══════════════════════════════════════════════════════════ */
const questions = [
    { q: "What is the defining property of a BST?",
      opts: ["All nodes have at most 2 children","Left child < parent < right child","Tree is always balanced","All leaves are at the same level"],
      ans: "Left child < parent < right child",
      exp: "BST property: for every node, all values in the left subtree are smaller and all in the right subtree are larger. No duplicates in a standard BST." },
    { q: "What traversal of a BST gives nodes in sorted (ascending) order?",
      opts: ["Pre-order","Post-order","In-order (L→Root→R)","Level-order"],
      ans: "In-order (L→Root→R)",
      exp: "In-order traversal of a BST (left, root, right) always visits nodes in ascending sorted order. This is a key property used in many BST algorithms." },
    { q: "What is the time complexity of search in a balanced BST of n nodes?",
      opts: ["O(1)","O(log n)","O(n)","O(n log n)"],
      ans: "O(log n)",
      exp: "In a balanced BST, each comparison eliminates half the remaining nodes (like binary search). Height = log₂(n), so search takes O(log n) comparisons." },
    { q: "What is the worst-case time complexity of BST search when insertions are in sorted order?",
      opts: ["O(1)","O(log n)","O(n)","O(n²)"],
      ans: "O(n)",
      exp: "If you insert 1,2,3,4,5... in order, the BST degenerates into a linked list (each node only has a right child). Search then takes O(n) in the worst case." },
    { q: "When deleting a node with TWO children in a BST, what replaces it?",
      opts: ["The left child","The right child","The in-order predecessor or in-order successor","The parent's sibling"],
      ans: "The in-order predecessor or in-order successor",
      exp: "When deleting a node with two children, replace it with either its in-order successor (smallest value in right subtree) or in-order predecessor (largest in left subtree), then delete that successor/predecessor." },
    { q: "What is the in-order successor of a node in BST?",
      opts: ["The node's right child","The smallest node in the right subtree","The largest node in the left subtree","The parent node"],
      ans: "The smallest node in the right subtree",
      exp: "The in-order successor is the next larger value — the leftmost node in the right subtree (keep going left from right child until NULL)." },
    { q: "What is the space complexity of BST insertion (recursive)?",
      opts: ["O(1)","O(log n)","O(h) where h is height","O(n)"],
      ans: "O(h) where h is height",
      exp: "Recursive insertion uses O(h) space for the call stack, where h is the tree height. For balanced BST h=O(log n), worst case h=O(n) for skewed tree." },
    { q: "Pre-order traversal visits nodes in which order?",
      opts: ["L → Root → R","Root → L → R","L → R → Root","Level by level"],
      ans: "Root → L → R",
      exp: "Pre-order: visit the root FIRST, then recursively visit left subtree, then right subtree. Used for tree serialization and copying." },
    { q: "Post-order traversal is used for which operation?",
      opts: ["Sorting elements","Tree deletion and expression evaluation","Searching a value","Finding height"],
      ans: "Tree deletion and expression evaluation",
      exp: "Post-order (L→R→Root) processes children before their parent. Perfect for deletion (delete children before parent) and evaluating expression trees (compute sub-expressions first)." },
    { q: "What data structure is used for Level-Order (BFS) traversal of a BST?",
      opts: ["Stack","Queue","Deque","Priority Queue"],
      ans: "Queue",
      exp: "Level-order traversal uses a QUEUE (FIFO). Enqueue root, then repeatedly dequeue a node, process it, and enqueue its children. This visits nodes level by level." },
    { q: "The minimum number of nodes in a BST of height h is:",
      opts: ["h","h+1","2^h - 1","2^(h+1) - 1"],
      ans: "h+1",
      exp: "A minimum-node BST of height h is a skewed tree (like a linked list) with exactly h+1 nodes — each internal node has only one child." },
    { q: "The maximum number of nodes in a BST of height h is:",
      opts: ["h+1","2h","2^(h+1) - 1","h²"],
      ans: "2^(h+1) - 1",
      exp: "A complete binary tree of height h has 2^(h+1) - 1 nodes. For h=0 (just root): 1 node; h=1: 3 nodes; h=2: 7 nodes; etc." },
    { q: "Which algorithm is used to validate whether a binary tree is a valid BST?",
      opts: ["Check left < root AND right > root for each node only","Pass min/max bounds and verify each node lies within bounds","In-order traversal and check if sorted","Both B and C are correct"],
      ans: "Both B and C are correct",
      exp: "Two valid approaches: (1) Pass min/max range constraints down the tree and verify each node; (2) Do in-order traversal and verify the result is sorted. Both are O(n)." },
    { q: "What is the height of a perfectly balanced BST with 15 nodes?",
      opts: ["3","4","5","7"],
      ans: "3",
      exp: "A perfect BST with 15 nodes has height 3: 1 root + 2 children + 4 grandchildren + 8 great-grandchildren = 15. Formula: height = log₂(n+1) - 1 = log₂(16) - 1 = 3." },
    { q: "If in-order traversal of a binary tree gives a sorted sequence, the tree is:",
      opts: ["Always a BST","Always a complete binary tree","Always a balanced BST","Not necessarily a BST"],
      ans: "Always a BST",
      exp: "If in-order traversal produces a sorted sequence, the tree satisfies the BST property (left < root < right) at every node — by definition a BST." },
    { q: "What is the time complexity of finding the minimum element in a BST?",
      opts: ["O(1)","O(log n)","O(h) where h is height","O(n)"],
      ans: "O(h) where h is height",
      exp: "The minimum is always the leftmost node. Traversing from root to leftmost takes O(h) steps. For balanced BST: O(log n), worst case O(n)." },
    { q: "Which case of BST deletion is the most complex?",
      opts: ["Deleting a leaf node","Deleting a node with one child","Deleting a node with two children","Deleting the root"],
      ans: "Deleting a node with two children",
      exp: "Two-children deletion is most complex: must find in-order successor (O(h)), replace value, then recursively delete the successor from right subtree." },
    { q: "What is the recurrence for the height of a random BST with n nodes?",
      opts: ["O(log n) expected","O(n) always","O(n log n)","O(√n)"],
      ans: "O(log n) expected",
      exp: "For a BST built from random insertions, the expected height is O(log n). Worst case (sorted input) is O(n). AVL/Red-Black trees guarantee O(log n) always." },
    { q: "BST deletion Case 2 (node with one child): what is the operation?",
      opts: ["Simply remove the node","Replace node with its only child","Replace node with in-order successor","Swap with parent then delete"],
      ans: "Replace node with its only child",
      exp: "When a node has exactly one child, simply bypass the node by connecting its parent directly to its only child. The subtree rooted at the child is preserved unchanged." },
    { q: "Which self-balancing BST guarantees O(log n) for all operations?",
      opts: ["Regular BST","AVL Tree","Splay Tree","Both B and C"],
      ans: "Both B and C",
      exp: "AVL trees maintain balance via rotations after every insert/delete (height difference ≤ 1). Splay trees use amortized O(log n). Red-Black trees also guarantee O(log n)." },
];

function Quiz() {
    const [current, setCurrent] = useState(0);
    const [score, setScore]     = useState(0);
    const [selected, setSelected] = useState(null);
    const [done, setDone]       = useState(false);
    const q = questions[current];
    const choose = opt => { if (selected) return; setSelected(opt); if (opt === q.ans) setScore(s => s + 1); };
    const next = () => { setSelected(null); if (current + 1 < questions.length) setCurrent(c => c + 1); else setDone(true); };
    const restart = () => { setCurrent(0); setScore(0); setSelected(null); setDone(false); };

    const cats = ["Property","Property","Complexity","Complexity","Deletion","Deletion","Complexity","Traversal","Traversal","Traversal","Height","Height","Validation","Height","Validation","Operations","Deletion","Height","Deletion","Self-Balancing"];
    const catColors = { Property:"bg-emerald-500/20 text-emerald-400", Complexity:"bg-yellow-500/20 text-yellow-400", Deletion:"bg-red-500/20 text-red-400", Traversal:"bg-blue-500/20 text-blue-400", Height:"bg-purple-500/20 text-purple-400", Validation:"bg-orange-500/20 text-orange-400", Operations:"bg-cyan-500/20 text-cyan-400", "Self-Balancing":"bg-pink-500/20 text-pink-400" };

    if (done) {
        const pct = Math.round((score / questions.length) * 100);
        const color = pct >= 80 ? "text-green-400" : pct >= 50 ? "text-yellow-400" : "text-red-400";
        return (
            <div className="text-center py-6">
                <div className="text-6xl mb-4">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
                <h3 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h3>
                <p className={`text-5xl font-bold mb-2 ${color}`}>{pct}%</p>
                <p className="text-slate-400 mb-8 text-lg">{score} / {questions.length} correct</p>
                <button onClick={restart} className="bg-emerald-500 hover:bg-emerald-400 active: text-black px-8 py-3 rounded-xl font-bold text-lg">Restart Quiz</button>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 bg-slate-800 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full transition-all duration-500" style={{ width: `${(current / questions.length) * 100}%` }} />
                </div>
                <span className="text-slate-400 text-sm">{current + 1} / {questions.length}</span>
            </div>
            <div className="flex items-center gap-3 mb-4">
                <p className="text-sm text-emerald-400 font-semibold uppercase tracking-wide">Question {current + 1}</p>
                <span className={`text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap-full ${catColors[cats[current]]}`}>{cats[current]}</span>
            </div>
            <h3 className="text-sm sm:text-lg lg:text-xl text-white mb-4 sm:mb-6 leading-5 sm:leading-8">{q.q}</h3>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-3">
                {q.opts.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.ans) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-2 sm:p-4 rounded-lg sm:rounded-xl text-left text-[8px] min-[380px]:text-[9px] sm:text-sm font-medium leading-tight transition-all ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
                            <span className="text-slate-500 mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>{opt}
                        </button>
                    );
                })}
            </div>
            {selected && (
                <>
                    <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-5">
                        <p className="text-sm text-slate-400 leading-6">
                            <span className={`font-bold mr-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
                                {selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
                            </span>{q.exp}
                        </p>
                    </div>
                    <button onClick={next} className="bg-emerald-500 hover:bg-emerald-400 active: text-black px-6 py-2.5 rounded-xl font-bold">
                        {current + 1 < questions.length ? "Next Question →" : "See Results"}
                    </button>
                </>
            )}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════════════ */
export default function BST() {
    return (
        <div className="bg-slate-950 min-h-screen text-white">
            <Navbar />
            <div className="w-full max-w-none px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-7 sm:mb-10 lg:mb-14">
                    <p className="text-emerald-500 text-sm font-semibold tracking-widest uppercase mb-3">Data Structures</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-6 leading-tight">Binary Search Tree</h1>
                    <p className="text-sm sm:text-base lg:text-xl text-slate-300 leading-6 sm:leading-7 lg:leading-9 max-w-3xl">
                        A <span className="text-emerald-400 font-semibold">Binary Search Tree</span> is a binary tree where every node satisfies:
                        all values in its <span className="text-emerald-400 font-semibold">left subtree &lt; node</span> and
                        all values in its <span className="text-emerald-400 font-semibold">right subtree &gt; node</span>.
                        This property enables O(log n) search, insert, and delete on balanced trees.
                    </p>
                    <div className="flex flex-wrap gap-4 mt-6">
                        {["🌳 Sorted structure","🔍 O(log n) search","➕ Dynamic insert/delete","📊 In-order = sorted output"].map(a => (
                            <span key={a} className="bg-slate-800 border border-slate-600 text-slate-300 px-4 py-2 rounded-xl text-sm">{a}</span>
                        ))}
                    </div>
                </div>

                {/* PROPERTIES */}
                <Section id="properties">
                    <SectionTitle>BST Properties & Rules</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-6 mb-4 sm:mb-6">
                        {[
                            { title: "BST Property",         color: "text-emerald-400", desc: "For every node N: all keys in left subtree < N.key < all keys in right subtree." },
                            { title: "No Duplicates",        color: "text-yellow-400",  desc: "Standard BST does not allow duplicate values. Each key appears at most once." },
                            { title: "Unique Structure",     color: "text-cyan-400",    desc: "Same set of values inserted in different orders produces different tree shapes." },
                            { title: "In-Order = Sorted",    color: "text-purple-400",  desc: "In-order traversal of any BST always yields elements in ascending sorted order." },
                        ].map(({ title, color, desc }) => (
                            <div key={title} className="bg-slate-800 rounded-2xl p-4">
                                <p className={`font-bold text-lg mb-1 ${color}`}>{title}</p>
                                <p className="text-slate-300 text-sm leading-6">{desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Complexity table */}
                    <Card>
                        <CardTitle>Time & Space Complexity</CardTitle>
                        <div className="w-full max-w-full overflow-hidden">
                            <table className="w-full table-fixed text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm border-collapse">
                                <thead>
                                    <tr className="bg-slate-950">
                                        {["Operation","Best Case","Average Case","Worst Case (Skewed)","Space"].map(h => (
                                            <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-emerald-400 text-left">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["Search",  "O(1)","O(log n)","O(n)","O(h)"],
                                        ["Insert",  "O(1)","O(log n)","O(n)","O(h)"],
                                        ["Delete",  "O(log n)","O(log n)","O(n)","O(h)"],
                                        ["Min/Max", "O(1)","O(log n)","O(n)","O(1)"],
                                        ["Traversal","O(n)","O(n)","O(n)","O(h)"],
                                    ].map(([op, b, a, w, s], i) => (
                                        <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                            <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-yellow-300 font-semibold">{op}</td>
                                            <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-green-400 font-mono">{b}</td>
                                            <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400 font-mono">{a}</td>
                                            <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-red-400 font-mono">{w}</td>
                                            <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-purple-400 font-mono">{s}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-slate-500 text-xs mt-3">h = height of tree. Balanced BST: h = O(log n). Skewed BST (sorted input): h = O(n).</p>
                    </Card>
                </Section>

                {/* INSERTION */}
                <Section id="insertion">
                    <SectionTitle>Insertion — Step by Step</SectionTitle>
                    <InsertionVisualizer />
                    <Card>
                        <CardTitle>C Code — BST Insertion</CardTitle>
                        <div className="w-full max-w-full overflow-hidden rounded-lg sm:rounded-xl bg-slate-950">
                        <pre className="bg-slate-950 px-1 py-2.5 min-[380px]:px-1.5 sm:p-4 lg:p-5 text-green-400 font-mono text-[9px] min-[380px]:text-[10px] sm:text-[11px] lg:text-sm leading-[1.65] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words w-full max-w-full [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *left, *right;
} Node;

Node* newNode(int val) {
    Node* node = (Node*)malloc(sizeof(Node));
    node->data = val;
    node->left = node->right = NULL;
    return node;
}

// Recursive insertion — O(h) time, O(h) space
Node* insert(Node* root, int val) {
    if (root == NULL) return newNode(val);  // base case: insert here
    if (val < root->data)
        root->left  = insert(root->left,  val);  // go left
    else if (val > root->data)
        root->right = insert(root->right, val);  // go right
    // equal: ignore duplicate
    return root;
}

// Iterative insertion — O(h) time, O(1) space
Node* insertIterative(Node* root, int val) {
    Node* newN = newNode(val);
    if (!root) return newN;
    Node* curr = root, *parent = NULL;
    while (curr) {
        parent = curr;
        if (val < curr->data) curr = curr->left;
        else if (val > curr->data) curr = curr->right;
        else return root; // duplicate
    }
    if (val < parent->data) parent->left  = newN;
    else                    parent->right = newN;
    return root;
}`}
                        </pre>
                        </div>
                    </Card>
                </Section>

                {/* DELETION */}
                <Section id="deletion">
                    <SectionTitle>Deletion — All 3 Cases</SectionTitle>
                    <DeletionVisualizer />
                    <Card>
                        <CardTitle>C Code — BST Deletion (All 3 Cases)</CardTitle>
                        <div className="w-full max-w-full overflow-hidden rounded-lg sm:rounded-xl bg-slate-950">
                        <pre className="bg-slate-950 px-1 py-2.5 min-[380px]:px-1.5 sm:p-4 lg:p-5 text-green-400 font-mono text-[9px] min-[380px]:text-[10px] sm:text-[11px] lg:text-sm leading-[1.65] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words w-full max-w-full [tab-size:1] sm:[tab-size:2]">
{`Node* findMin(Node* root) {
    while (root->left) root = root->left;
    return root;  // leftmost node = minimum
}

// Delete a node from BST — O(h) time, O(h) space
Node* deleteNode(Node* root, int val) {
    if (!root) return NULL;  // not found

    if (val < root->data)
        root->left  = deleteNode(root->left,  val);  // search left
    else if (val > root->data)
        root->right = deleteNode(root->right, val);  // search right
    else {
        // CASE 1: Leaf node — no children
        if (!root->left && !root->right) {
            free(root);
            return NULL;
        }
        // CASE 2: One child — replace with that child
        if (!root->left) {
            Node* temp = root->right;
            free(root); return temp;
        }
        if (!root->right) {
            Node* temp = root->left;
            free(root); return temp;
        }
        // CASE 3: Two children — replace with in-order successor
        Node* successor = findMin(root->right);   // smallest in right subtree
        root->data  = successor->data;             // copy successor's value
        root->right = deleteNode(root->right, successor->data); // delete successor
    }
    return root;
}

// Usage:
// root = deleteNode(root, 50);  // triggers Case 3 for 50 (has two children)`}
                        </pre>
                        </div>
                    </Card>
                </Section>

                {/* SEARCH */}
                <Section id="search">
                    <SectionTitle>Search — Path Visualization</SectionTitle>
                    <SearchVisualizer />
                    <Card>
                        <CardTitle>C Code — BST Search</CardTitle>
                        <div className="w-full max-w-full overflow-hidden rounded-lg sm:rounded-xl bg-slate-950">
                        <pre className="bg-slate-950 px-1 py-2.5 min-[380px]:px-1.5 sm:p-4 lg:p-5 text-green-400 font-mono text-[9px] min-[380px]:text-[10px] sm:text-[11px] lg:text-sm leading-[1.65] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words w-full max-w-full [tab-size:1] sm:[tab-size:2]">
{`// Recursive search — O(h) time, O(h) space
Node* search(Node* root, int val) {
    if (!root || root->data == val) return root;
    if (val < root->data) return search(root->left,  val);
    return search(root->right, val);
}

// Iterative search — O(h) time, O(1) space (preferred)
Node* searchIterative(Node* root, int val) {
    while (root && root->data != val) {
        if (val < root->data) root = root->left;
        else                  root = root->right;
    }
    return root;  // NULL if not found, node if found
}

// Find minimum (leftmost node)
Node* findMin(Node* root) {
    if (!root) return NULL;
    while (root->left) root = root->left;
    return root;
}

// Find maximum (rightmost node)
Node* findMax(Node* root) {
    if (!root) return NULL;
    while (root->right) root = root->right;
    return root;
}`}
                        </pre>
                        </div>
                    </Card>
                </Section>

                {/* TRAVERSALS */}
                <Section id="traversals">
                    <SectionTitle>Traversals — All 4 Types</SectionTitle>
                    <TraversalVisualizer />
                    <Card>
                        <CardTitle>C Code — All Traversals</CardTitle>
                        <div className="w-full max-w-full overflow-hidden rounded-lg sm:rounded-xl bg-slate-950">
                        <pre className="bg-slate-950 px-1 py-2.5 min-[380px]:px-1.5 sm:p-4 lg:p-5 text-green-400 font-mono text-[9px] min-[380px]:text-[10px] sm:text-[11px] lg:text-sm leading-[1.65] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words w-full max-w-full [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>

// IN-ORDER: L → Root → R  →  sorted output for BST
void inorder(Node* root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

// PRE-ORDER: Root → L → R  →  used for tree copy
void preorder(Node* root) {
    if (!root) return;
    printf("%d ", root->data);
    preorder(root->left);
    preorder(root->right);
}

// POST-ORDER: L → R → Root  →  used for deletion
void postorder(Node* root) {
    if (!root) return;
    postorder(root->left);
    postorder(root->right);
    printf("%d ", root->data);
}

// LEVEL-ORDER (BFS) — uses a queue
void levelorder(Node* root) {
    if (!root) return;
    Node* queue[100];
    int front = 0, rear = 0;
    queue[rear++] = root;
    while (front < rear) {
        Node* node = queue[front++];
        printf("%d ", node->data);
        if (node->left)  queue[rear++] = node->left;
        if (node->right) queue[rear++] = node->right;
    }
}

// For BST: [50, 30, 70, 20, 40, 60, 80]
// In-order:    20 30 40 50 60 70 80  (sorted!)
// Pre-order:   50 30 20 40 70 60 80
// Post-order:  20 40 30 60 80 70 50
// Level-order: 50 30 70 20 40 60 80`}
                        </pre>
                        </div>
                    </Card>
                </Section>

                {/* VALIDATION */}
                <Section id="validation">
                    <SectionTitle>BST Validation</SectionTitle>
                    <ValidationVisualizer />
                    <Card>
                        <CardTitle>C Code — BST Validation</CardTitle>
                        <div className="w-full max-w-full overflow-hidden rounded-lg sm:rounded-xl bg-slate-950">
                        <pre className="bg-slate-950 px-1 py-2.5 min-[380px]:px-1.5 sm:p-4 lg:p-5 text-green-400 font-mono text-[9px] min-[380px]:text-[10px] sm:text-[11px] lg:text-sm leading-[1.65] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words w-full max-w-full [tab-size:1] sm:[tab-size:2]">
{`#include <limits.h>
#include <stdbool.h>

// ❌ WRONG approach — only checks immediate children
bool isValidBST_WRONG(Node* root) {
    if (!root) return true;
    if (root->left  && root->left->data  >= root->data) return false;
    if (root->right && root->right->data <= root->data) return false;
    return isValidBST_WRONG(root->left) && isValidBST_WRONG(root->right);
    // FAILS for: 50→left=30→right=60  (60>50 but in left subtree of 50)
}

// ✅ CORRECT approach — pass valid range [min, max] bounds
bool validate(Node* root, int min, int max) {
    if (!root) return true;
    if (root->data <= min || root->data >= max) return false;
    return validate(root->left,  min,        root->data) &&
           validate(root->right, root->data, max);
}

bool isValidBST(Node* root) {
    return validate(root, INT_MIN, INT_MAX);
}

// Alternative: in-order traversal check
bool isValidBST_Inorder(Node* root) {
    static int prev = INT_MIN;
    if (!root) return true;
    if (!isValidBST_Inorder(root->left)) return false;
    if (root->data <= prev) return false;
    prev = root->data;
    return isValidBST_Inorder(root->right);
}`}
                        </pre>
                        </div>
                    </Card>
                </Section>

                {/* BUILD YOUR OWN */}
                <Section id="build">
                    <SectionTitle>🛠 Build Your Own BST</SectionTitle>
                    <p className="text-slate-300 text-lg mb-6 leading-8">
                        Freely insert and delete nodes. Traversal results update live.
                    </p>
                    <BuildYourOwnBST />
                </Section>

                {/* C++ CODE */}
                <Section id="cpp">
                    <SectionTitle>C++ Complete Implementation</SectionTitle>
                    <Card>
                        <div className="w-full max-w-full overflow-hidden rounded-lg sm:rounded-xl bg-slate-950">
                        <pre className="bg-slate-950 px-1 py-2.5 min-[380px]:px-1.5 sm:p-4 lg:p-5 text-green-400 font-mono text-[9px] min-[380px]:text-[10px] sm:text-[11px] lg:text-sm leading-[1.65] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words w-full max-w-full [tab-size:1] sm:[tab-size:2]">
{`#include <iostream>
#include <queue>
#include <climits>
using namespace std;

struct Node {
    int data;
    Node *left, *right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};

class BST {
public:
    Node* root = nullptr;

    void insert(int val) { root = insertRec(root, val); }
    bool search(int val) { return searchRec(root, val); }
    void remove(int val) { root = deleteRec(root, val); }
    bool isValid()       { return validate(root, INT_MIN, INT_MAX); }
    int  height()        { return getHeight(root); }
    int  minimum()       { Node* m = findMin(root); return m ? m->data : -1; }
    int  maximum()       { Node* m = findMax(root); return m ? m->data : -1; }

    void inorder()    { inorderRec(root);     cout << "\\n"; }
    void preorder()   { preorderRec(root);    cout << "\\n"; }
    void postorder()  { postorderRec(root);   cout << "\\n"; }
    void levelorder() {
        if (!root) return;
        queue<Node*> q;
        q.push(root);
        while (!q.empty()) {
            Node* node = q.front(); q.pop();
            cout << node->data << " ";
            if (node->left)  q.push(node->left);
            if (node->right) q.push(node->right);
        }
        cout << "\\n";
    }

private:
    Node* insertRec(Node* root, int val) {
        if (!root) return new Node(val);
        if (val < root->data) root->left  = insertRec(root->left,  val);
        else if (val > root->data) root->right = insertRec(root->right, val);
        return root;
    }
    bool searchRec(Node* root, int val) {
        if (!root) return false;
        if (root->data == val) return true;
        return val < root->data ? searchRec(root->left, val) : searchRec(root->right, val);
    }
    Node* findMin(Node* root) {
        while (root && root->left) root = root->left;
        return root;
    }
    Node* findMax(Node* root) {
        while (root && root->right) root = root->right;
        return root;
    }
    Node* deleteRec(Node* root, int val) {
        if (!root) return nullptr;
        if (val < root->data)       root->left  = deleteRec(root->left,  val);
        else if (val > root->data)  root->right = deleteRec(root->right, val);
        else {
            if (!root->left)  return root->right;
            if (!root->right) return root->left;
            Node* succ = findMin(root->right);
            root->data  = succ->data;
            root->right = deleteRec(root->right, succ->data);
        }
        return root;
    }
    bool validate(Node* root, int min, int max) {
        if (!root) return true;
        if (root->data <= min || root->data >= max) return false;
        return validate(root->left, min, root->data) && validate(root->right, root->data, max);
    }
    int getHeight(Node* root) {
        if (!root) return -1;
        return 1 + max(getHeight(root->left), getHeight(root->right));
    }
    void inorderRec(Node* r)   { if (!r) return; inorderRec(r->left); cout<<r->data<<" "; inorderRec(r->right); }
    void preorderRec(Node* r)  { if (!r) return; cout<<r->data<<" "; preorderRec(r->left); preorderRec(r->right); }
    void postorderRec(Node* r) { if (!r) return; postorderRec(r->left); postorderRec(r->right); cout<<r->data<<" "; }
};

int main() {
    BST bst;
    for (int v : {50, 30, 70, 20, 40, 60, 80}) bst.insert(v);

    cout << "In-order:    "; bst.inorder();    // 20 30 40 50 60 70 80
    cout << "Pre-order:   "; bst.preorder();   // 50 30 20 40 70 60 80
    cout << "Post-order:  "; bst.postorder();  // 20 40 30 60 80 70 50
    cout << "Level-order: "; bst.levelorder(); // 50 30 70 20 40 60 80

    cout << "Search 40: "  << bst.search(40) << "\\n";  // 1 (true)
    cout << "Height: "     << bst.height()   << "\\n";  // 2
    cout << "Min: "        << bst.minimum()  << "\\n";  // 20
    cout << "Max: "        << bst.maximum()  << "\\n";  // 80
    cout << "Valid BST: "  << bst.isValid()  << "\\n";  // 1 (true)

    bst.remove(50);  // Case 3: two children → replaced by 60
    cout << "After deleting 50: "; bst.inorder(); // 20 30 40 60 70 80
    return 0;
}`}
                        </pre>
                        </div>
                    </Card>
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>BST MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-2">{questions.length} questions — AKTU &amp; GATE exam-relevant.</p>
                    <div className="flex flex-wrap gap-2 mb-6 text-xs">
                        {[["Property","bg-emerald-500/20 text-emerald-400"],["Complexity","bg-yellow-500/20 text-yellow-400"],["Deletion","bg-red-500/20 text-red-400"],["Traversal","bg-blue-500/20 text-blue-400"],["Validation","bg-orange-500/20 text-orange-400"]].map(([l, c]) => (
                            <span key={l} className={`px-2 py-0.5 rounded-full font-semibold ${c}`}>{l}</span>
                        ))}
                    </div>
                    <Quiz />
                </Section>

                {/* INTERVIEW */}
                <Section id="interview"><div className="[&_li]:!text-[8px] min-[380px]:[&_li]:!text-[9px] sm:[&_li]:!text-xs lg:[&_li]:!text-sm [&_li]:leading-4 sm:[&_li]:leading-5 [&_ul]:!space-y-1 sm:[&_ul]:!space-y-2">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "Find the kth smallest element in a BST",
                        "Find the lowest common ancestor (LCA) of two nodes in a BST",
                        "Convert a sorted array to a balanced BST",
                        "Find the floor and ceil of a given value in BST",
                        "Check if two BSTs are identical",
                        "Find all pairs with a given sum in a BST",
                        "Convert BST to doubly linked list (in-place)",
                        "Merge two BSTs into a single balanced BST",
                        "Find the in-order successor and predecessor of a node",
                        "Validate if a binary tree is a BST",
                        "Find the largest BST subtree in a binary tree",
                        "Count nodes in complete binary tree in O(log²n)",
                        "Serialize and deserialize a BST",
                        "Find the distance between two nodes in a BST",
                    ]} />
                </div>
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            { num: 700, title: "Search in a Binary Search Tree",             diff: "Easy",   tag: "BST Search" },
                            { num: 701, title: "Insert into a Binary Search Tree",           diff: "Medium", tag: "BST Insert" },
                            { num: 450, title: "Delete Node in a BST",                      diff: "Medium", tag: "BST Delete" },
                            { num: 98,  title: "Validate Binary Search Tree",               diff: "Medium", tag: "BST Validation" },
                            { num: 94,  title: "Binary Tree Inorder Traversal",             diff: "Easy",   tag: "Traversal" },
                            { num: 230, title: "Kth Smallest Element in a BST",             diff: "Medium", tag: "In-Order" },
                            { num: 235, title: "Lowest Common Ancestor of a BST",           diff: "Medium", tag: "BST Property" },
                            { num: 108, title: "Convert Sorted Array to Binary Search Tree", diff: "Easy",   tag: "BST Construction" },
                            { num: 530, title: "Minimum Absolute Difference in BST",        diff: "Easy",   tag: "In-Order" },
                            { num: 501, title: "Find Mode in Binary Search Tree",           diff: "Easy",   tag: "In-Order" },
                            { num: 285, title: "Inorder Successor in BST",                  diff: "Medium", tag: "BST Traversal" },
                            { num: 538, title: "Convert BST to Greater Tree",               diff: "Medium", tag: "Reverse In-Order" },
                            { num: 99,  title: "Recover Binary Search Tree",                diff: "Medium", tag: "BST Validation" },
                            { num: 173, title: "Binary Search Tree Iterator",               diff: "Medium", tag: "Stack / In-Order" },
                            { num: 1008, title: "Construct BST from Preorder Traversal",    diff: "Medium", tag: "BST Construction" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-1.5 py-1.5 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-0.5 sm:gap-3 min-w-0">
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-sm w-6 sm:w-8 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap
                                        ${diff === "Easy"   ? "bg-green-500/20 text-green-400"   :
                                          diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                          "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-emerald-950 border border-emerald-500 p-3 sm:p-5 lg:p-5 xl:p-6 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-7 lg:mb-10">
                    <h2 className="text-base min-[380px]:text-lg sm:text-xl lg:text-3xl xl:text-4xl font-bold text-emerald-400 mb-3 sm:mb-4 lg:mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            "BST property: left subtree < node < right subtree (for ALL ancestors, not just immediate parent)",
                            "In-order traversal of BST always gives sorted ascending output",
                            "Balanced BST: O(log n) for search/insert/delete. Skewed (worst): O(n)",
                            "Deletion Case 1 (leaf): remove directly. Case 2 (1 child): bypass. Case 3 (2 children): replace with in-order successor",
                            "In-order successor = smallest node in right subtree (keep going left from right child)",
                            "BST validation: pass (min, max) bounds to each node — checking only immediate parent is WRONG",
                            "Level-order traversal uses a QUEUE. All other traversals use STACK (recursion)",
                            "Height of balanced BST with n nodes = ⌊log₂(n)⌋",
                            "Minimum nodes in BST of height h = h+1 (skewed). Maximum = 2^(h+1) - 1 (perfect)",
                            "Sorted insertion into BST produces a skewed tree (linked list) — O(n) operations",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm leading-4 sm:leading-5">
                                <span className="text-emerald-400 mt-0.5">✓</span>
                                <span>{note}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}