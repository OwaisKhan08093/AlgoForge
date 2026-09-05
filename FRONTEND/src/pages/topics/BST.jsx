import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   1. SYNTAX HIGHLIGHTING & EDITORIAL CODE
───────────────────────────────────────── */
const KW_LIST =
  "int|void|char|bool|string|vector|queue|stack|unordered_map|set|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include";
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

function TipBox({ children }) {
  return (
    <div className="border-l-2 border-blue-600 bg-blue-50/60 p-4 sm:p-5 rounded-r-xl my-4 text-slate-800">
      {children}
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
        Variables in this section:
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
   3. BST CORE ALGORITHMS & LAYOUT ENGINE
───────────────────────────────────────── */
let nodeIdCounter = 0;
function makeNode(val) {
  return { val, left: null, right: null, id: nodeIdCounter++ };
}

function bstInsert(root, val) {
  if (!root) return makeNode(val);
  if (val < root.val) return { ...root, left: bstInsert(root.left, val) };
  if (val > root.val) return { ...root, right: bstInsert(root.right, val) };
  return root; // ignore duplicates
}

function bstSearch(root, val) {
  if (!root) return null;
  if (val === root.val) return root;
  if (val < root.val) return bstSearch(root.left, val);
  return bstSearch(root.right, val);
}

function bstMin(root) {
  if (!root) return null;
  let cur = root;
  while (cur.left) cur = cur.left;
  return cur;
}

function bstMax(root) {
  if (!root) return null;
  let cur = root;
  while (cur.right) cur = cur.right;
  return cur;
}

function bstDelete(root, val) {
  if (!root) return null;
  if (val < root.val) return { ...root, left: bstDelete(root.left, val) };
  if (val > root.val) return { ...root, right: bstDelete(root.right, val) };

  // Found node to delete
  if (!root.left) return root.right; // Case 1 or 2
  if (!root.right) return root.left; // Case 2

  // Case 3: Two children -> Inorder Successor
  const succ = bstMin(root.right);
  return {
    ...root,
    val: succ.val,
    id: root.id,
    right: bstDelete(root.right, succ.val),
  };
}

function inorder(root, res = []) {
  if (!root) return res;
  inorder(root.left, res);
  res.push(root.val);
  inorder(root.right, res);
  return res;
}

function preorder(root, res = []) {
  if (!root) return res;
  res.push(root.val);
  preorder(root.left, res);
  preorder(root.right, res);
  return res;
}

function postorder(root, res = []) {
  if (!root) return res;
  postorder(root.left, res);
  postorder(root.right, res);
  res.push(root.val);
  return res;
}

function levelorder(root) {
  if (!root) return [];
  const res = [];
  const q = [root];
  while (q.length) {
    const node = q.shift();
    res.push(node.val);
    if (node.left) q.push(node.left);
    if (node.right) q.push(node.right);
  }
  return res;
}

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

function deletionInfo(root, val) {
  const path = [];
  let cur = root;
  while (cur) {
    path.push(cur.val);
    if (val === cur.val) break;
    cur = val < cur.val ? cur.left : cur.right;
  }
  if (!cur) return { path, found: false, case: null };
  if (!cur.left && !cur.right) {
    return { path, found: true, case: 1, desc: "Leaf node — simply remove it." };
  }
  if (!cur.left || !cur.right) {
    const ch = cur.left ? cur.left.val : cur.right.val;
    return {
      path,
      found: true,
      case: 2,
      desc: `One child (${ch}) — replace node with its only child.`,
      child: ch,
    };
  }
  const succ = bstMin(cur.right);
  return {
    path,
    found: true,
    case: 3,
    desc: `Two children — replace ${val} with inorder successor ${succ.val} (min in right subtree), then delete ${succ.val} from right subtree.`,
    successor: succ.val,
  };
}

// Compute tree layout using inorder position for x, depth for y
function computeLayout(root) {
  const positions = {};
  let counter = 0;

  function assignIndex(node) {
    if (!node) return;
    assignIndex(node.left);
    positions[node.id] = { x: counter * 64, y: 0, val: node.val, node };
    counter++;
    assignIndex(node.right);
  }

  function assignDepth(node, depth) {
    if (!node) return;
    positions[node.id].y = depth * 70;
    assignDepth(node.left, depth + 1);
    assignDepth(node.right, depth + 1);
  }

  if (!root) return { positions, width: 0, height: 0 };
  assignIndex(root);
  assignDepth(root, 0);

  const xs = Object.values(positions).map((p) => p.x);
  const minX = Math.min(...xs);
  Object.values(positions).forEach((p) => {
    p.x = p.x - minX + 36;
  });

  const width = Math.max(...Object.values(positions).map((p) => p.x)) + 72;
  const height = Math.max(...Object.values(positions).map((p) => p.y)) + 72;
  return { positions, width, height };
}

/* Node styling for editorial light theme */
const NODE_COLORS = {
  default: { fill: "#FFFFFF", stroke: "#2563eb", text: "#0f172a" },
  yellow: { fill: "#FEF3C7", stroke: "#D97706", text: "#78350F" }, // current
  green: { fill: "#D1FAE5", stroke: "#059669", text: "#064E3B" }, // found / inserted
  red: { fill: "#FEE2E2", stroke: "#DC2626", text: "#7F1D1D" }, // target / delete
  blue: { fill: "#DBEAFE", stroke: "#2563EB", text: "#1E3A8A" }, // path
  purple: { fill: "#F3E8FF", stroke: "#9333EA", text: "#581C87" }, // successor
  orange: { fill: "#FFEDD5", stroke: "#EA580C", text: "#7C2D12" }, // predecessor / split
};

function BSTTree({ root, highlighted = {}, minWidth = 360, compact = false }) {
  if (!root) {
    return (
      <div className="flex items-center justify-center h-28 bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-xs font-mono">
        Tree is currently empty — insert values to visualize.
      </div>
    );
  }

  const { positions, width, height } = computeLayout(root);
  const svgWidth = Math.max(minWidth, width);

  function drawEdges(node) {
    if (!node) return null;
    const edges = [];
    const p = positions[node.id];
    if (node.left) {
      const c = positions[node.left.id];
      edges.push(
        <line
          key={`e-${node.id}-l`}
          x1={p.x}
          y1={p.y + 20}
          x2={c.x}
          y2={c.y}
          stroke="#94a3b8"
          strokeWidth="2"
        />
      );
    }
    if (node.right) {
      const c = positions[node.right.id];
      edges.push(
        <line
          key={`e-${node.id}-r`}
          x1={p.x}
          y1={p.y + 20}
          x2={c.x}
          y2={c.y}
          stroke="#94a3b8"
          strokeWidth="2"
        />
      );
    }
    return [
      ...edges,
      ...(drawEdges(node.left) || []),
      ...(drawEdges(node.right) || []),
    ];
  }

  function drawNodes(node) {
    if (!node) return null;
    const p = positions[node.id];
    const colorKey = highlighted[node.val] || "default";
    const color = NODE_COLORS[colorKey] || NODE_COLORS.default;
    return [
      <g key={`n-${node.id}`}>
        <circle
          cx={p.x}
          cy={p.y}
          r={20}
          fill={color.fill}
          stroke={color.stroke}
          strokeWidth="2.5"
          className="transition-colors duration-200"
        />
        <text
          x={p.x}
          y={p.y + 5}
          textAnchor="middle"
          fill={color.text}
          fontSize="13"
          fontWeight="bold"
          fontFamily="monospace"
        >
          {node.val}
        </text>
      </g>,
      ...(drawNodes(node.left) || []),
      ...(drawNodes(node.right) || []),
    ];
  }

  return (
    <div
      className={`w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-3 flex justify-center ${
        compact ? "max-h-[220px]" : "max-h-[340px]"
      }`}
    >
      <svg
        viewBox={`0 0 ${svgWidth} ${height + 20}`}
        className="w-full h-auto"
        style={{ minWidth: `${svgWidth}px` }}
        preserveAspectRatio="xMidYMid meet"
      >
        <g transform="translate(0, 24)">
          {drawEdges(root)}
          {drawNodes(root)}
        </g>
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────
   4. INTERACTIVE VISUALIZERS
───────────────────────────────────────── */

/* ── 4A. MAIN BST SANDBOX VISUALIZER ── */
function BSTSandboxVisualizer() {
  const PRESET_BALANCED = [50, 30, 70, 20, 40, 60, 80];
  const PRESET_SKEWED = [10, 20, 30, 40, 50];

  const buildTree = (vals) => {
    nodeIdCounter = 10;
    let t = null;
    for (const v of vals) t = bstInsert(t, v);
    return t;
  };

  const [tree, setTree] = useState(() => buildTree(PRESET_BALANCED));
  const [inputVal, setInputVal] = useState("");
  const [deleteVal, setDeleteVal] = useState("");
  const [log, setLog] = useState(["Initialized standard balanced BST."]);
  const [highlighted, setHighlighted] = useState({});

  const handleInsert = () => {
    const v = parseInt(inputVal);
    if (isNaN(v)) return;
    if (bstSearch(tree, v)) {
      setLog((prev) => [`⚠ Key ${v} already exists in BST (no duplicates).`, ...prev.slice(0, 5)]);
      return;
    }
    const nextTree = bstInsert(tree, v);
    setTree(nextTree);
    setHighlighted({ [v]: "green" });
    setLog((prev) => [`➕ Inserted key ${v} into BST.`, ...prev.slice(0, 5)]);
    setInputVal("");
    setTimeout(() => setHighlighted({}), 1800);
  };

  const handleDelete = () => {
    const v = parseInt(deleteVal);
    if (isNaN(v)) return;
    if (!bstSearch(tree, v)) {
      setLog((prev) => [`❌ Key ${v} not found in BST.`, ...prev.slice(0, 5)]);
      return;
    }
    const nextTree = bstDelete(tree, v);
    setTree(nextTree);
    setLog((prev) => [`🗑 Deleted key ${v} from BST.`, ...prev.slice(0, 5)]);
    setDeleteVal("");
  };

  const loadPreset = (type) => {
    if (type === "balanced") {
      setTree(buildTree(PRESET_BALANCED));
      setLog(["Loaded balanced BST preset."]);
    } else if (type === "skewed") {
      setTree(buildTree(PRESET_SKEWED));
      setLog(["Loaded right-skewed degenerate BST preset (linked list shape)."]);
    } else {
      setTree(null);
      setLog(["Cleared tree (empty BST)."]);
    }
    setHighlighted({});
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-4">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
        <div>
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block">
            INTERACTIVE PLAYGROUND
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            BST Live Sandbox &amp; State Explorer
          </h3>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => loadPreset("balanced")}
            className="px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-mono font-semibold"
          >
            Balanced Preset
          </button>
          <button
            type="button"
            onClick={() => loadPreset("skewed")}
            className="px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-mono font-semibold"
          >
            Skewed Preset
          </button>
          <button
            type="button"
            onClick={() => loadPreset("clear")}
            className="px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-xs font-mono font-semibold text-rose-700"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mb-4">
        <div className="flex gap-2">
          <input
            type="number"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleInsert()}
            placeholder="Insert key (e.g. 35)"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono text-slate-900 focus:border-blue-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleInsert}
            className="cursor-pointer rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-xs font-mono font-bold"
          >
            Insert
          </button>
        </div>

        <div className="flex gap-2">
          <input
            type="number"
            value={deleteVal}
            onChange={(e) => setDeleteVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleDelete()}
            placeholder="Delete key (e.g. 50)"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono text-slate-900 focus:border-rose-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleDelete}
            className="cursor-pointer rounded-lg bg-rose-600 hover:bg-rose-700 text-white px-4 py-1.5 text-xs font-mono font-bold"
          >
            Delete
          </button>
        </div>
      </div>

      {tree && (
        <div className="flex flex-wrap gap-3 mb-3 text-xs font-mono bg-slate-50 p-2.5 rounded-lg border border-slate-200">
          <div>
            <strong className="text-slate-700">Inorder (Sorted):</strong>{" "}
            <span className="text-blue-700 font-bold">{inorder(tree).join(", ")}</span>
          </div>
          <div>
            <strong className="text-slate-700">Min:</strong>{" "}
            <span className="text-emerald-700 font-bold">{bstMin(tree)?.val}</span>
          </div>
          <div>
            <strong className="text-slate-700">Max:</strong>{" "}
            <span className="text-emerald-700 font-bold">{bstMax(tree)?.val}</span>
          </div>
        </div>
      )}

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 mb-3 text-xs font-mono text-slate-700 min-h-[38px]">
        {log.map((l, i) => (
          <p key={i} className={i === 0 ? "text-slate-900 font-semibold" : "text-slate-500"}>
            {l}
          </p>
        ))}
      </div>

      <BSTTree root={tree} highlighted={highlighted} />
    </div>
  );
}

/* ── 4B. SEARCH VISUALIZER ── */
function SearchVisualizer() {
  const buildTree = () => {
    nodeIdCounter = 200;
    let t = null;
    for (const v of [50, 30, 70, 20, 40, 60, 80, 15, 35, 65]) t = bstInsert(t, v);
    return t;
  };

  const [tree] = useState(buildTree);
  const [inputVal, setInputVal] = useState("65");
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [highlighted, setHighlighted] = useState({});
  const [log, setLog] = useState(["Enter a target value and click 'Start Search'."]);

  const startSearch = () => {
    const val = parseInt(inputVal);
    if (isNaN(val)) return;
    const { path, found } = searchPath(tree, val);
    const stepsArr = [];

    for (let i = 0; i < path.length; i++) {
      const node = path[i];
      const isTarget = node === val;
      let desc;
      if (isTarget && found) {
        desc = `✓ Found key ${val}! Target equals current node. Total comparisons: ${i + 1}.`;
      } else if (i < path.length - 1) {
        const next = path[i + 1];
        desc = `Step ${i + 1}: At node ${node} — target ${val} ${
          val < node ? "<" : ">"
        } ${node} → go ${val < node ? "LEFT" : "RIGHT"} to ${next}.`;
      } else {
        desc = `✗ Target ${val} not found! Reached NULL after node ${node}. Total comparisons: ${i + 1}.`;
      }

      stepsArr.push({
        highlight: Object.fromEntries([
          ...path.slice(0, i).map((v) => [v, "blue"]),
          [node, isTarget && found ? "green" : i === path.length - 1 && !found ? "red" : "yellow"],
        ]),
        log: desc,
      });
    }

    setSteps(stepsArr);
    setStepIdx(0);
    setHighlighted(stepsArr[0].highlight);
    setLog([stepsArr[0].log]);
  };

  const nextStep = () => {
    if (stepIdx + 1 >= steps.length) return;
    const nextIdx = stepIdx + 1;
    setStepIdx(nextIdx);
    setHighlighted(steps[nextIdx].highlight);
    setLog((prev) => [...prev, steps[nextIdx].log]);
  };

  const reset = () => {
    setSteps([]);
    setStepIdx(-1);
    setHighlighted({});
    setLog(["Search reset. Enter a target and begin."]);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-4">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <input
          type="number"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && startSearch()}
          placeholder="Target value"
          className="w-36 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono text-slate-900 focus:border-blue-600 focus:outline-none"
        />
        <button
          type="button"
          onClick={startSearch}
          className="cursor-pointer rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-xs font-mono font-bold"
        >
          Start Search
        </button>
        <button
          type="button"
          onClick={nextStep}
          disabled={stepIdx + 1 >= steps.length || steps.length === 0}
          className="cursor-pointer rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 text-slate-900 px-4 py-1.5 text-xs font-mono font-semibold"
        >
          Next Step →
        </button>
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 px-3 py-1.5 text-xs font-mono"
        >
          Reset
        </button>

        <div className="flex items-center gap-2 ml-auto text-[11px] font-mono text-slate-600">
          <span>Presets:</span>
          {[65, 35, 80, 25, 99].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setInputVal(String(v))}
              className="text-blue-700 hover:underline font-bold"
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-3 text-[11px] font-mono text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-amber-200 border border-amber-500" />
          Current Node
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-blue-200 border border-blue-600" />
          Visited Path
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-emerald-200 border border-emerald-600" />
          Found Node
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-rose-200 border border-rose-500" />
          Not Found / Reached NULL
        </span>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3 text-xs font-mono min-h-[44px]">
        {log.map((l, i) => (
          <p
            key={i}
            className={
              i === log.length - 1
                ? l.startsWith("✓")
                  ? "text-emerald-700 font-bold"
                  : l.startsWith("✗")
                  ? "text-rose-700 font-bold"
                  : "text-blue-700 font-bold"
                : "text-slate-500"
            }
          >
            {l}
          </p>
        ))}
      </div>

      <BSTTree root={tree} highlighted={highlighted} />
    </div>
  );
}

/* ── 4C. INSERTION VISUALIZER ── */
function InsertionVisualizer() {
  const DEFAULT_VALS = [50, 30, 70, 20, 40, 60, 80];
  const buildDefault = () => {
    nodeIdCounter = 300;
    let t = null;
    for (const v of DEFAULT_VALS) t = bstInsert(t, v);
    return t;
  };

  const [tree, setTree] = useState(buildDefault);
  const [inputVal, setInputVal] = useState("45");
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [highlighted, setHighlighted] = useState({});
  const [log, setLog] = useState(["Enter a key to observe step-by-step BST insertion."]);

  const startInsert = () => {
    const val = parseInt(inputVal);
    if (isNaN(val)) return;

    if (bstSearch(tree, val)) {
      setSteps([]);
      setStepIdx(-1);
      setHighlighted({});
      setLog([`⚠ Key ${val} already exists in the BST. Duplicates are disallowed.`]);
      return;
    }

    const visited = [];
    let cur = tree;
    while (cur) {
      visited.push(cur.val);
      cur = val < cur.val ? cur.left : cur.right;
    }

    const finalTree = bstInsert(tree, val);
    const animationSteps = [];

    visited.forEach((nodeVal, i) => {
      animationSteps.push({
        highlight: Object.fromEntries(
          visited.slice(0, i + 1).map((v, j) => [v, j === i ? "yellow" : "blue"])
        ),
        log: `Step ${i + 1}: At node ${nodeVal} — ${val} ${
          val < nodeVal ? "<" : ">"
        } ${nodeVal}, moving ${val < nodeVal ? "LEFT" : "RIGHT"}.`,
        isFinal: false,
      });
    });

    const parent = visited.length ? visited[visited.length - 1] : null;
    animationSteps.push({
      highlight: {
        ...Object.fromEntries(visited.map((v) => [v, "blue"])),
        [val]: "green",
      },
      log:
        parent === null
          ? `✓ Reached empty tree. Inserted ${val} as new ROOT.`
          : `✓ Reached NULL. Inserted ${val} as ${val < parent ? "LEFT" : "RIGHT"} child of ${parent}.`,
      isFinal: true,
    });

    animationSteps.finalTree = finalTree;
    setSteps(animationSteps);
    setStepIdx(0);
    setHighlighted(animationSteps[0].highlight);
    setLog([animationSteps[0].log]);
    setInputVal("");
  };

  const nextStep = () => {
    if (stepIdx + 1 >= steps.length) return;
    const nextIdx = stepIdx + 1;
    const step = steps[nextIdx];
    setStepIdx(nextIdx);
    setHighlighted(step.highlight);
    setLog((prev) => [...prev, step.log]);

    if (step.isFinal && steps.finalTree) {
      setTree(steps.finalTree);
    }
  };

  const reset = () => {
    setTree(buildDefault());
    setSteps([]);
    setStepIdx(-1);
    setHighlighted({});
    setLog(["Reset tree to default 7-node BST."]);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-4">
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <input
          type="number"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && startInsert()}
          placeholder="Value to insert"
          className="w-36 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono text-slate-900 focus:border-emerald-600 focus:outline-none"
        />
        <button
          type="button"
          onClick={startInsert}
          className="cursor-pointer rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 text-xs font-mono font-bold"
        >
          Trace Insert
        </button>
        <button
          type="button"
          onClick={nextStep}
          disabled={stepIdx + 1 >= steps.length || steps.length === 0}
          className="cursor-pointer rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 text-slate-900 px-4 py-1.5 text-xs font-mono font-semibold"
        >
          Next Step →
        </button>
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 px-3 py-1.5 text-xs font-mono"
        >
          Reset
        </button>

        <div className="flex items-center gap-2 ml-auto text-[11px] font-mono text-slate-600">
          <span>Try inserting:</span>
          {[25, 35, 45, 65, 85].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setInputVal(String(v))}
              className="text-emerald-700 hover:underline font-bold"
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3 text-xs font-mono min-h-[44px]">
        {log.map((l, i) => (
          <p
            key={i}
            className={
              i === log.length - 1
                ? l.startsWith("✓")
                  ? "text-emerald-700 font-bold"
                  : "text-blue-700 font-bold"
                : "text-slate-500"
            }
          >
            {l}
          </p>
        ))}
      </div>

      <BSTTree root={tree} highlighted={highlighted} />
    </div>
  );
}

/* ── 4D. DELETION VISUALIZER (ALL 3 CASES) ── */
function DeletionVisualizer() {
  const PRESET_VALS = [50, 30, 70, 20, 40, 60, 80, 35, 45];
  const buildTree = () => {
    nodeIdCounter = 400;
    let t = null;
    for (const v of PRESET_VALS) t = bstInsert(t, v);
    return t;
  };

  const [tree, setTree] = useState(buildTree);
  const [inputVal, setInputVal] = useState("50");
  const [highlighted, setHighlighted] = useState({});
  const [log, setLog] = useState([
    "Select a node to delete and click 'Analyze & Prepare Deletion'.",
  ]);
  const [phase, setPhase] = useState("idle"); // idle | analyzed | deleted
  const [pendingDelete, setPendingDelete] = useState(null);
  const [caseInfo, setCaseInfo] = useState(null);

  const startDelete = () => {
    const val = parseInt(inputVal);
    if (isNaN(val)) return;
    const info = deletionInfo(tree, val);
    if (!info.found) {
      setLog([`❌ Key ${val} not found in the BST.`]);
      setCaseInfo(null);
      setHighlighted({});
      return;
    }

    const h = {};
    info.path.forEach((v, i) => {
      h[v] = i < info.path.length - 1 ? "blue" : "red";
    });
    if (info.successor) h[info.successor] = "purple";

    setHighlighted(h);
    setCaseInfo(info);
    setPendingDelete(val);
    setPhase("analyzed");

    const caseMessages = {
      1: "Case 1 (Leaf Node): Node has 0 children. Can be unlinked directly.",
      2: `Case 2 (One Child): Node has 1 child (${info.child}). Replace target node directly with its child.`,
      3: `Case 3 (Two Children): Find Inorder Successor (min in right subtree = ${info.successor}). Copy ${info.successor} into node ${val}, then delete ${info.successor} from right subtree.`,
    };

    setLog([
      `🔍 Path to ${val}: ${info.path.join(" → ")}`,
      `⚠ Identified: ${caseMessages[info.case]}`,
      "Click 'Confirm Deletion' to restructure the tree.",
    ]);
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    const nextTree = bstDelete(tree, pendingDelete);
    setTree(nextTree);
    setHighlighted({});
    setPhase("deleted");
    setLog((prev) => [
      ...prev,
      `✓ Key ${pendingDelete} successfully removed. BST invariants preserved!`,
    ]);
    setPendingDelete(null);
  };

  const reset = () => {
    setTree(buildTree());
    setHighlighted({});
    setLog(["Tree reset to preset."]);
    setPhase("idle");
    setPendingDelete(null);
    setCaseInfo(null);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-4">
      {/* 3 Cases Callout cards */}
      <div className="grid sm:grid-cols-3 gap-3 mb-4 text-xs font-mono">
        <div
          className={`border rounded-lg p-3 ${
            caseInfo?.case === 1
              ? "border-emerald-500 bg-emerald-50"
              : "border-slate-200 bg-slate-50/70"
          }`}
        >
          <span className="font-bold text-emerald-800 uppercase block mb-0.5">
            Case 1: Leaf (0 Children)
          </span>
          <p className="text-slate-600 font-sans text-xs">
            Directly detach from parent. Try deleting: <strong>35, 45, 60, 80</strong>
          </p>
        </div>

        <div
          className={`border rounded-lg p-3 ${
            caseInfo?.case === 2
              ? "border-amber-500 bg-amber-50"
              : "border-slate-200 bg-slate-50/70"
          }`}
        >
          <span className="font-bold text-amber-800 uppercase block mb-0.5">
            Case 2: One Child
          </span>
          <p className="text-slate-600 font-sans text-xs">
            Bypass target by linking parent to child. Try deleting: <strong>20 (after 35)</strong>
          </p>
        </div>

        <div
          className={`border rounded-lg p-3 ${
            caseInfo?.case === 3
              ? "border-purple-500 bg-purple-50"
              : "border-slate-200 bg-slate-50/70"
          }`}
        >
          <span className="font-bold text-purple-900 uppercase block mb-0.5">
            Case 3: Two Children
          </span>
          <p className="text-slate-600 font-sans text-xs">
            Replace with Inorder Successor. Try deleting: <strong>50, 30, 70</strong>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <input
          type="number"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && startDelete()}
          placeholder="Target node"
          className="w-36 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-mono text-slate-900 focus:border-rose-600 focus:outline-none"
        />
        <button
          type="button"
          onClick={startDelete}
          className="cursor-pointer rounded-lg bg-rose-600 hover:bg-rose-700 text-white px-4 py-1.5 text-xs font-mono font-bold"
        >
          Analyze &amp; Prepare
        </button>

        {phase === "analyzed" && (
          <button
            type="button"
            onClick={confirmDelete}
            className="cursor-pointer rounded-lg bg-slate-900 hover:bg-black text-white px-4 py-1.5 text-xs font-mono font-bold"
          >
            ✂ Confirm Deletion
          </button>
        )}

        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 px-3 py-1.5 text-xs font-mono"
        >
          Reset Tree
        </button>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3 text-xs font-mono min-h-[44px]">
        {log.map((l, i) => (
          <p
            key={i}
            className={
              i === log.length - 1
                ? l.startsWith("✓")
                  ? "text-emerald-700 font-bold"
                  : "text-rose-700 font-bold"
                : "text-slate-600"
            }
          >
            {l}
          </p>
        ))}
      </div>

      <BSTTree root={tree} highlighted={highlighted} />
    </div>
  );
}

/* ── 4E. MINIMUM & MAXIMUM VISUALIZER ── */
function MinMaxVisualizer() {
  const buildTree = () => {
    nodeIdCounter = 500;
    let t = null;
    for (const v of [50, 30, 70, 20, 40, 60, 85, 12, 25, 95]) t = bstInsert(t, v);
    return t;
  };

  const [tree] = useState(buildTree);
  const [highlighted, setHighlighted] = useState({});
  const [log, setLog] = useState(["Select Find Min or Find Max to trace the pointer."]);

  const findMinTrace = () => {
    const path = [];
    let cur = tree;
    while (cur) {
      path.push(cur.val);
      if (!cur.left) break;
      cur = cur.left;
    }
    setHighlighted(
      Object.fromEntries(
        path.map((v, i) => [v, i === path.length - 1 ? "green" : "blue"])
      )
    );
    setLog([
      `🔍 Traversed strictly LEFT: ${path.join(" → ")}`,
      `✓ MINIMUM ELEMENT = ${path[path.length - 1]} (Leftmost node). Time = O(H).`,
    ]);
  };

  const findMaxTrace = () => {
    const path = [];
    let cur = tree;
    while (cur) {
      path.push(cur.val);
      if (!cur.right) break;
      cur = cur.right;
    }
    setHighlighted(
      Object.fromEntries(
        path.map((v, i) => [v, i === path.length - 1 ? "green" : "blue"])
      )
    );
    setLog([
      `🔍 Traversed strictly RIGHT: ${path.join(" → ")}`,
      `✓ MAXIMUM ELEMENT = ${path[path.length - 1]} (Rightmost node). Time = O(H).`,
    ]);
  };

  const reset = () => {
    setHighlighted({});
    setLog(["Select Find Min or Find Max to trace."]);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-4">
      <div className="flex gap-3 mb-4">
        <button
          type="button"
          onClick={findMinTrace}
          className="cursor-pointer rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-xs font-mono font-bold"
        >
          ← Find Minimum (Leftmost)
        </button>
        <button
          type="button"
          onClick={findMaxTrace}
          className="cursor-pointer rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 text-xs font-mono font-bold"
        >
          Find Maximum (Rightmost) →
        </button>
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 px-3 py-1.5 text-xs font-mono"
        >
          Clear Trace
        </button>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3 text-xs font-mono min-h-[44px]">
        {log.map((l, i) => (
          <p key={i} className={i === log.length - 1 ? "text-slate-900 font-bold" : "text-slate-600"}>
            {l}
          </p>
        ))}
      </div>

      <BSTTree root={tree} highlighted={highlighted} />
    </div>
  );
}

/* ── 4F. TRAVERSAL VISUALIZER (INORDER SORTED) ── */
function TraversalVisualizer() {
  const buildTree = () => {
    nodeIdCounter = 600;
    let t = null;
    for (const v of [50, 30, 70, 20, 40, 60, 80]) t = bstInsert(t, v);
    return t;
  };

  const [tree] = useState(buildTree);
  const [mode, setMode] = useState("inorder");
  const [visited, setVisited] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  const orders = {
    inorder: inorder(tree),
    preorder: preorder(tree),
    postorder: postorder(tree),
    levelorder: levelorder(tree),
  };

  const descs = {
    inorder: "Inorder (L → Root → R): Produces STRICTLY SORTED ascending sequence for any BST.",
    preorder: "Preorder (Root → L → R): Useful for copying and serializing BST structures.",
    postorder: "Postorder (L → R → Root): Bottom-up deletion and expression evaluation.",
    levelorder: "Level Order (BFS): Visits nodes level by level horizontally using a FIFO queue.",
  };

  const play = () => {
    if (isPlaying) {
      clearInterval(timerRef.current);
      setIsPlaying(false);
      return;
    }
    const order = orders[mode];
    setVisited([]);
    setIsPlaying(true);
    let i = 0;
    timerRef.current = setInterval(() => {
      if (i >= order.length) {
        clearInterval(timerRef.current);
        setIsPlaying(false);
        return;
      }
      setVisited(order.slice(0, i + 1));
      i++;
    }, 600);
  };

  const reset = () => {
    clearInterval(timerRef.current);
    setIsPlaying(false);
    setVisited([]);
  };

  useEffect(() => {
    reset();
  }, [mode]);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const highlighted = Object.fromEntries(
    visited.map((v, i) => [v, i === visited.length - 1 ? "yellow" : "blue"])
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-4">
      <div className="flex flex-wrap gap-2 mb-4">
        {["inorder", "preorder", "postorder", "levelorder"].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-mono font-bold capitalize transition-colors ${
              mode === m
                ? "bg-slate-900 text-white"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <p className="text-xs sm:text-sm font-mono text-blue-700 mb-3 font-semibold">
        {descs[mode]}
      </p>

      <div className="flex gap-3 mb-4 items-center">
        <button
          type="button"
          onClick={play}
          className="cursor-pointer rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-xs font-mono font-bold"
        >
          {isPlaying ? "⏸ Pause" : "▶ Animate Traversal"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 px-3 py-1.5 text-xs font-mono"
        >
          Reset
        </button>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3 text-xs font-mono">
        <span className="text-slate-500 font-bold block mb-1">Visited Order:</span>
        <div className="flex flex-wrap gap-1.5">
          {orders[mode].map((val, idx) => (
            <span
              key={idx}
              className={`px-2 py-0.5 rounded border text-xs font-bold ${
                idx < visited.length
                  ? idx === visited.length - 1
                    ? "bg-amber-100 border-amber-400 text-amber-900"
                    : "bg-blue-100 border-blue-400 text-blue-900"
                  : "bg-white border-slate-200 text-slate-400"
              }`}
            >
              {val}
            </span>
          ))}
        </div>
      </div>

      <BSTTree root={tree} highlighted={highlighted} />
    </div>
  );
}

/* ── 4G. BST VALIDATION VISUALIZER (INHERITED RANGES) ── */
function ValidationVisualizer() {
  const validTree = (() => {
    nodeIdCounter = 700;
    let t = null;
    for (const v of [50, 30, 70, 20, 40, 60, 80]) t = bstInsert(t, v);
    return t;
  })();

  const invalidTree = (() => {
    nodeIdCounter = 710;
    const n = (v, l = null, r = null) => ({
      val: v,
      left: l,
      right: r,
      id: nodeIdCounter++,
    });
    // 60 is in left subtree of 50 -> INVALID!
    return n(50, n(30, n(20), n(60)), n(70, n(65), n(80)));
  })();

  const [selectedTree, setSelectedTree] = useState("valid");
  const tree = selectedTree === "valid" ? validTree : invalidTree;
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [highlighted, setHighlighted] = useState({});
  const [finalValid, setFinalValid] = useState(null);

  function getValidationSteps(root) {
    const list = [];
    function helper(node, min, max) {
      if (!node) return true;
      const valid = node.val > min && node.val < max;
      list.push({
        val: node.val,
        min: min === -Infinity ? "-∞" : min,
        max: max === Infinity ? "+∞" : max,
        valid,
        desc: valid
          ? `✓ Node ${node.val} lies strictly inside (${min === -Infinity ? "-∞" : min}, ${
              max === Infinity ? "+∞" : max
            }). Valid!`
          : `✗ VIOLATION: Node ${node.val} violates ancestral bound (${
              min === -Infinity ? "-∞" : min
            }, ${max === Infinity ? "+∞" : max})!`,
      });
      if (!valid) return false;
      return helper(node.left, min, node.val) && helper(node.right, node.val, max);
    }
    const res = helper(root, -Infinity, Infinity);
    return { list, res };
  }

  const startValidate = () => {
    const { list, res } = getValidationSteps(tree);
    setSteps(list);
    setStepIdx(0);
    setHighlighted({ [list[0].val]: list[0].valid ? "green" : "red" });
    setFinalValid(null);
  };

  const nextStep = () => {
    if (stepIdx + 1 >= steps.length) {
      setFinalValid(steps.every((s) => s.valid));
      return;
    }
    const nxt = stepIdx + 1;
    setStepIdx(nxt);
    const h = {};
    for (let i = 0; i <= nxt; i++) {
      h[steps[i].val] = steps[i].valid ? "green" : "red";
    }
    setHighlighted(h);
    if (nxt === steps.length - 1) setFinalValid(steps.every((s) => s.valid));
  };

  const reset = () => {
    setSteps([]);
    setStepIdx(-1);
    setHighlighted({});
    setFinalValid(null);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-4">
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => {
            setSelectedTree("valid");
            reset();
          }}
          className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-mono font-bold ${
            selectedTree === "valid"
              ? "bg-emerald-600 text-white"
              : "border border-slate-300 bg-slate-50 text-slate-700"
          }`}
        >
          ✓ Test Valid BST
        </button>
        <button
          type="button"
          onClick={() => {
            setSelectedTree("invalid");
            reset();
          }}
          className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-mono font-bold ${
            selectedTree === "invalid"
              ? "bg-rose-600 text-white"
              : "border border-slate-300 bg-slate-50 text-slate-700"
          }`}
        >
          ✗ Test Invalid Tree (Hidden Trap)
        </button>
      </div>

      <div className="flex gap-3 mb-4">
        <button
          type="button"
          onClick={startValidate}
          className="cursor-pointer rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 text-xs font-mono font-bold"
        >
          Begin Range Check
        </button>
        <button
          type="button"
          onClick={nextStep}
          disabled={steps.length === 0}
          className="cursor-pointer rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 text-slate-900 px-4 py-1.5 text-xs font-mono font-semibold"
        >
          Verify Next Node →
        </button>
        <button
          type="button"
          onClick={reset}
          className="cursor-pointer rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 px-3 py-1.5 text-xs font-mono"
        >
          Reset
        </button>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 mb-3 text-xs font-mono min-h-[44px]">
        {steps.length === 0 ? (
          <p className="text-slate-500">
            Click 'Begin Range Check' to test inherited [min, max] range at every node.
          </p>
        ) : (
          steps.slice(0, stepIdx + 1).map((s, i) => (
            <p
              key={i}
              className={s.valid ? "text-emerald-700 font-medium" : "text-rose-700 font-bold"}
            >
              {s.desc}
            </p>
          ))
        )}
      </div>

      {finalValid !== null && (
        <div
          className={`p-3 rounded-lg font-mono text-xs font-bold mb-3 ${
            finalValid
              ? "bg-emerald-50 text-emerald-800 border border-emerald-300"
              : "bg-rose-50 text-rose-800 border border-rose-300"
          }`}
        >
          {finalValid
            ? "✓ Confirmed: All nodes strictly satisfy ancestral bounds. This IS a valid BST."
            : "✗ Confirmed: Found an ancestor boundary violation. This is NOT a valid BST."}
        </div>
      )}

      <BSTTree root={tree} highlighted={highlighted} />
    </div>
  );
}

/* ─────────────────────────────────────────
   5. CURATED C++ CODE EXAMPLES
───────────────────────────────────────── */
const CODE_CPP_COMPLETE_BST = `#include <iostream>
#include <climits>
#include <queue>
using namespace std;

struct Node {
    int val;
    Node *left, *right;
    Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

class BinarySearchTree {
public:
    Node* root = nullptr;

    // 1. SEARCH: O(h) time
    bool search(int target) {
        Node* cur = root;
        while (cur) {
            if (cur->val == target) return true;
            cur = (target < cur->val) ? cur->left : cur->right;
        }
        return false;
    }

    // 2. INSERTION: O(h) time
    void insert(int v) {
        root = insertRec(root, v);
    }

    // 3. DELETION: O(h) time (handles leaf, 1-child, 2-children)
    void remove(int v) {
        root = deleteRec(root, v);
    }

    // 4. FIND MIN / MAX: O(h) time
    int findMin() {
        Node* cur = root;
        while (cur && cur->left) cur = cur->left;
        return cur ? cur->val : -1;
    }

    int findMax() {
        Node* cur = root;
        while (cur && cur->right) cur = cur->right;
        return cur ? cur->val : -1;
    }

private:
    Node* insertRec(Node* node, int v) {
        if (!node) return new Node(v);
        if (v < node->val) node->left = insertRec(node->left, v);
        else if (v > node->val) node->right = insertRec(node->right, v);
        return node;
    }

    Node* deleteRec(Node* node, int v) {
        if (!node) return nullptr;
        if (v < node->val) node->left = deleteRec(node->left, v);
        else if (v > node->val) node->right = deleteRec(node->right, v);
        else {
            // Case 1 & 2: 0 or 1 child
            if (!node->left) {
                Node* temp = node->right;
                delete node;
                return temp;
            } else if (!node->right) {
                Node* temp = node->left;
                delete node;
                return temp;
            }
            // Case 3: 2 children -> replace with Inorder Successor
            Node* succ = node->right;
            while (succ->left) succ = succ->left;
            node->val = succ->val;
            node->right = deleteRec(node->right, succ->val);
        }
        return node;
    }
};`;

const CODE_CPP_SUCCESSOR_PREDECESSOR = `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node *left, *right;
    Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

// Find Inorder Successor (smallest key > target) in O(h) time
Node* getInorderSuccessor(Node* root, int target) {
    Node* successor = nullptr;
    Node* cur = root;

    while (cur) {
        if (target < cur->val) {
            successor = cur; // Candidate ancestor
            cur = cur->left;
        } else {
            cur = cur->right;
        }
    }
    return successor;
}

// Find Inorder Predecessor (largest key < target) in O(h) time
Node* getInorderPredecessor(Node* root, int target) {
    Node* predecessor = nullptr;
    Node* cur = root;

    while (cur) {
        if (target > cur->val) {
            predecessor = cur; // Candidate ancestor
            cur = cur->right;
        } else {
            cur = cur->left;
        }
    }
    return predecessor;
}`;

const CODE_CPP_VALIDATE_BST = `#include <climits>

struct Node {
    int val;
    Node *left, *right;
};

// Range-based validation: O(n) time, O(h) stack space
bool validate(Node* root, long long minVal, long long maxVal) {
    if (!root) return true;
    if (root->val <= minVal || root->val >= maxVal) return false;

    return validate(root->left, minVal, root->val) &&
           validate(root->right, root->val, maxVal);
}

bool isValidBST(Node* root) {
    return validate(root, LLONG_MIN, LLONG_MAX);
}`;

const CODE_CPP_LCA = `struct Node {
    int val;
    Node *left, *right;
};

// Lowest Common Ancestor in BST: O(h) time, O(1) space
Node* lowestCommonAncestor(Node* root, Node* p, Node* q) {
    Node* cur = root;
    while (cur) {
        if (p->val < cur->val && q->val < cur->val) {
            cur = cur->left;
        } else if (p->val > cur->val && q->val > cur->val) {
            cur = cur->right;
        } else {
            return cur; // Split point: this is the LCA!
        }
    }
    return nullptr;
}`;

const CODE_CPP_KTH_SMALLEST = `#include <stack>
using namespace std;

struct Node {
    int val;
    Node *left, *right;
};

// Kth Smallest Element using iterative inorder: O(h + k) time
int kthSmallest(Node* root, int k) {
    stack<Node*> st;
    Node* cur = root;

    while (cur || !st.empty()) {
        while (cur) {
            st.push(cur);
            cur = cur->left;
        }
        cur = st.top();
        st.pop();
        if (--k == 0) return cur->val;
        cur = cur->right;
    }
    return -1;
}`;

/* ─────────────────────────────────────────
   6. COMPREHENSIVE BST FORMULA SHEET
───────────────────────────────────────── */
function BSTFormulaSheet() {
  return (
    <div className="w-full space-y-10 my-6">
      {/* ── CONVENTIONS CALLOUT ── */}
      <div className="border-l-2 border-blue-600 bg-blue-50/50 p-4 sm:p-5 rounded-r-xl">
        <span className="text-blue-700 font-mono text-[11px] font-bold uppercase tracking-wider block mb-1">
          STANDARD BST CONVENTIONS &amp; HEIGHT METRIC
        </span>
        <div className="text-xs sm:text-sm text-slate-800 space-y-1 font-medium leading-relaxed">
          <p>
            • <strong className="font-mono text-slate-900">Height (H):</strong> Measured in{" "}
            <span className="font-mono font-bold text-blue-700">edges</span> on the longest downward path from the node to a leaf.
            Height of a single-node BST = <span className="font-mono font-bold">0</span>; Height of empty BST ={" "}
            <span className="font-mono font-bold">-1</span>.
          </p>
          <p>
            • <strong className="font-mono text-slate-900">Ordering Invariant:</strong> For every node u, all keys in the left subtree &lt; u.val &lt; all keys in the right subtree. Keys are assumed distinct.
          </p>
        </div>
      </div>

      {/* ── A. BST BASIC PROPERTIES & EDGE FORMULAS ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION A</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            BST Basic Formulas &amp; Structural Bounds
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Universal graph and tree identities that apply directly to all Binary Search Trees.
        </p>

        <FormulaVariables
          vars={[
            ["N", "total number of nodes / keys in the BST"],
            ["E", "total number of edges"],
            ["H", "height of the BST measured in edges"],
          ]}
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <div className="border-l-2 border-blue-600 pl-3.5 py-2 bg-white border border-slate-200/80 rounded-r-lg p-3">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
              Edges in BST
            </span>
            <p className="font-mono text-sm font-bold text-blue-700 mb-1">E = N - 1</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Every key except the single root has exactly one incoming parent edge.
            </p>
          </div>

          <div className="border-l-2 border-blue-600 pl-3.5 py-2 bg-white border border-slate-200/80 rounded-r-lg p-3">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
              Nodes from Edges
            </span>
            <p className="font-mono text-sm font-bold text-blue-700 mb-1">N = E + 1</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Given E edges, the BST contains exactly E + 1 nodes.
            </p>
          </div>

          <div className="border-l-2 border-emerald-600 pl-3.5 py-2 bg-white border border-slate-200/80 rounded-r-lg p-3">
            <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">
              Sum of Degrees
            </span>
            <p className="font-mono text-sm font-bold text-emerald-800 mb-1">Σ deg(v) = 2(N - 1)</p>
            <p className="text-xs text-slate-600">
              <strong className="text-slate-800">Meaning:</strong> Each edge contributes 2 to the sum of vertex degrees (Handshaking lemma).
            </p>
          </div>
        </div>
      </div>

      {/* ── B. HEIGHT / NODE RELATIONSHIPS ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION B</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Height &amp; Node Count Relationships
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Theoretical upper and lower bounds connecting total keys N and height H.
        </p>

        <FormulaVariables
          vars={[
            ["N", "total keys in BST"],
            ["H", "height measured in edges (root at height 0)"],
          ]}
        />

        <div className="w-full overflow-x-auto border-t border-b border-slate-200 my-3">
          <table className="w-full min-w-[640px] text-xs sm:text-sm border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-100/70">
                <th className="py-2.5 px-3 font-mono font-bold text-slate-900">Metric / Property</th>
                <th className="py-2.5 px-3 font-mono font-bold text-blue-700">Formula</th>
                <th className="py-2.5 px-3 font-mono font-bold text-slate-700">Short Meaning / Derivation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono text-xs">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Max nodes for height H</td>
                <td className="py-2.5 px-3 font-bold text-blue-700">2^(H+1) - 1</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Sum of geometric progression 1 + 2 + 4 + ... + 2^H.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Min nodes for height H</td>
                <td className="py-2.5 px-3 font-bold text-blue-700">H + 1</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Degenerates into a single linear skewed path with 1 node per level.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Max possible height for N nodes</td>
                <td className="py-2.5 px-3 font-bold text-rose-700">N - 1</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Worst-case skewed tree formed when keys are inserted in sorted order.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Min possible height for N nodes</td>
                <td className="py-2.5 px-3 font-bold text-emerald-700">⌈log₂(N + 1)⌉ - 1 = ⌊log₂ N⌋</td>
                <td className="py-2.5 px-3 text-slate-600 font-sans">Achieved when the BST is completely height-balanced.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── C. PERFECT & FULL BST FORMULAS ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION C</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Perfect &amp; Full Binary Search Tree Formulas
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Equations governing saturated and strictly branched BST structures.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 my-2">
          {/* Perfect BST */}
          <div className="border border-slate-200 bg-white rounded-xl p-4 sm:p-5 shadow-2xs">
            <h4 className="font-mono font-bold text-sm text-slate-900 uppercase tracking-wider mb-2">
              Perfect BST (All Levels Full)
            </h4>
            <FormulaVariables
              vars={[
                ["N", "total keys"],
                ["H", "height in edges"],
                ["L", "leaf count"],
                ["I", "internal nodes"],
              ]}
            />
            <div className="space-y-2 font-mono text-xs border-t border-slate-100 pt-3">
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Keys (N):</span>
                <span className="font-bold text-emerald-700 text-sm">N = 2^(H+1) - 1</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Leaves (L):</span>
                <span className="font-bold text-emerald-700 text-sm">L = 2^H</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Internal Nodes (I):</span>
                <span className="font-bold text-slate-900 text-sm">I = 2^H - 1 = L - 1</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">Total Nodes from Leaves:</span>
                <span className="font-bold text-slate-900 text-sm">N = 2L - 1</span>
              </div>
            </div>
          </div>

          {/* Full / Strict BST */}
          <div className="border border-slate-200 bg-white rounded-xl p-4 sm:p-5 shadow-2xs">
            <h4 className="font-mono font-bold text-sm text-slate-900 uppercase tracking-wider mb-2">
              Full / Strict BST (0 or 2 Children)
            </h4>
            <FormulaVariables
              vars={[
                ["N", "total keys"],
                ["I", "internal nodes (2 children)"],
                ["L", "leaf nodes (0 children)"],
              ]}
            />
            <div className="space-y-2 font-mono text-xs border-t border-slate-100 pt-3">
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Leaves vs Internal Nodes:</span>
                <span className="font-bold text-blue-700 text-sm">L = I + 1</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Nodes from I:</span>
                <span className="font-bold text-slate-900 text-sm">N = 2I + 1</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-slate-50">
                <span className="text-slate-500">Total Nodes from L:</span>
                <span className="font-bold text-slate-900 text-sm">N = 2L - 1</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500">Internal Nodes from N:</span>
                <span className="font-bold text-slate-900 text-sm">I = (N - 1) / 2</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── D. BST COMPLEXITY & ASYMPTOTICS ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION D</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            BST Complexity Asymptotics (Balanced vs Skewed)
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          Search, Insert, and Delete follow a single root-to-leaf path and run in <code className="font-mono font-bold text-blue-700">O(H)</code> time.
        </p>

        <FormulaVariables
          vars={[
            ["N", "number of nodes"],
            ["H", "tree height (H = O(log N) balanced, H = O(N) skewed)"],
          ]}
        />

        <div className="grid sm:grid-cols-2 gap-4 my-2">
          <div className="border-l-2 border-emerald-600 pl-3.5 py-2.5 bg-white border border-slate-200 rounded-r-lg">
            <span className="font-mono text-xs font-bold text-emerald-800 uppercase tracking-wider block mb-1">
              Balanced BST (Height-Balanced)
            </span>
            <div className="text-xs font-mono text-slate-800 space-y-1.5">
              <p>• <strong className="text-slate-900">Height:</strong> <span className="font-bold text-emerald-700">H = O(log N)</span></p>
              <p>• <strong className="text-slate-900">Search:</strong> <span className="font-bold text-emerald-700">O(log N)</span></p>
              <p>• <strong className="text-slate-900">Insert:</strong> <span className="font-bold text-emerald-700">O(log N)</span></p>
              <p>• <strong className="text-slate-900">Delete:</strong> <span className="font-bold text-emerald-700">O(log N)</span></p>
            </div>
          </div>

          <div className="border-l-2 border-rose-600 pl-3.5 py-2.5 bg-white border border-slate-200 rounded-r-lg">
            <span className="font-mono text-xs font-bold text-rose-800 uppercase tracking-wider block mb-1">
              Worst-Case Skewed BST (Degenerate)
            </span>
            <div className="text-xs font-mono text-slate-800 space-y-1.5">
              <p>• <strong className="text-slate-900">Height:</strong> <span className="font-bold text-rose-700">H = N - 1</span></p>
              <p>• <strong className="text-slate-900">Search:</strong> <span className="font-bold text-rose-700">O(N)</span> (degrades to linear linked list)</p>
              <p>• <strong className="text-slate-900">Insert:</strong> <span className="font-bold text-rose-700">O(N)</span></p>
              <p>• <strong className="text-slate-900">Delete:</strong> <span className="font-bold text-rose-700">O(N)</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* ── E. UNIQUE BSTs (CATALAN FORMULA) ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-700 font-mono text-xs font-bold">SECTION E</span>
          <span className="text-slate-300">/</span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Unique Binary Search Trees (Catalan Number Formula)
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 mb-3 leading-relaxed font-medium">
          The number of structurally unique Binary Search Trees that can be formed from <span className="font-mono font-bold">N</span> distinct keys follows the <span className="font-mono font-bold text-blue-700">Catalan Number</span> C<sub>N</sub>.
        </p>

        <FormulaVariables
          vars={[
            ["N", "number of distinct keys"],
            ["C_N", "number of structurally unique BSTs formed by N keys"],
          ]}
        />

        <div className="grid sm:grid-cols-2 gap-4 my-2">
          <div className="border-l-2 border-purple-600 pl-3.5 py-2.5 bg-white border border-slate-200 rounded-r-lg">
            <span className="font-mono text-xs font-bold text-purple-900 uppercase tracking-wider block mb-1">
              Catalan Closed-Form Formula
            </span>
            <p className="font-mono text-sm font-bold text-purple-700 mb-1">
              C_N = (1 / (N + 1)) × (2N)! / (N! × N!)
            </p>
            <p className="text-xs text-slate-600 font-sans">
              Values: C₀ = 1, C₁ = 1, C₂ = 2, C₃ = 5, C₄ = 14, C₅ = 42.
            </p>
          </div>

          <div className="border-l-2 border-purple-600 pl-3.5 py-2.5 bg-white border border-slate-200 rounded-r-lg">
            <span className="font-mono text-xs font-bold text-purple-900 uppercase tracking-wider block mb-1">
              Catalan Recurrence Relation
            </span>
            <p className="font-mono text-sm font-bold text-purple-700 mb-1">
              C_N = Σ (C_i × C_(N - 1 - i)) for i = 0 to N - 1
            </p>
            <p className="text-xs text-slate-600 font-sans">
              Each key i serves as the root, with i keys in the left subtree and N - 1 - i keys in the right subtree.
            </p>
          </div>
        </div>
      </div>

      {/* ── F. QUICK BST EXAM TABLE ── */}
      <div className="border-t border-slate-200 pt-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-blue-700 font-mono text-xs font-bold">SECTION F</span>
            <span className="text-slate-300">/</span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
              ⚡ Most Important BST Formulas (Quick Exam Cheat Sheet)
            </h3>
          </div>
          <span className="text-[11px] font-mono font-bold bg-amber-50 text-amber-800 border border-amber-300 px-2 py-0.5 rounded">
            AKTU / GATE / Interviews
          </span>
        </div>

        <FormulaVariables
          vars={[
            ["N", "total nodes / keys"],
            ["H", "height in edges"],
            ["L", "leaf count"],
            ["I", "internal nodes"],
            ["BF", "balance factor"],
            ["C_N", "Catalan number"],
          ]}
        />

        <div className="w-full overflow-x-auto border-t border-b border-slate-200 my-2">
          <table className="w-full min-w-[700px] text-xs sm:text-sm border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-100/70">
                <th className="py-2.5 px-3 font-mono font-bold text-slate-900">Concept / Operation</th>
                <th className="py-2.5 px-3 font-mono font-bold text-blue-700">Primary Formula</th>
                <th className="py-2.5 px-3 font-mono font-bold text-slate-700">Exam Note / Tip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono text-xs">
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">BST Invariant</td>
                <td className="py-2 px-3 font-bold text-blue-700">Left &lt; Root &lt; Right</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Must hold across entire left and right subtrees recursively.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Inorder Traversal</td>
                <td className="py-2 px-3 font-bold text-emerald-700">Inorder(BST) = Strictly Sorted</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Provides ascending sequence in linear O(N) time.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Search / Insert / Delete Time</td>
                <td className="py-2 px-3 font-bold text-blue-700">O(H)</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Follows a single root-to-leaf path.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Balanced BST Height</td>
                <td className="py-2 px-3 font-bold text-emerald-700">H = ⌊log₂ N⌋ = O(log N)</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Guarantees logarithmic operational runtime.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Worst-Case Skewed Height</td>
                <td className="py-2 px-3 font-bold text-rose-700">H = N - 1</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Occurs when inserting sorted keys (e.g. 1, 2, 3, 4).</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Minimum Key Node</td>
                <td className="py-2 px-3 font-bold text-blue-700">Leftmost node (while left != NULL)</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Runs in O(H) time.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Maximum Key Node</td>
                <td className="py-2 px-3 font-bold text-blue-700">Rightmost node (while right != NULL)</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Runs in O(H) time.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Inorder Successor (has right child)</td>
                <td className="py-2 px-3 font-bold text-purple-700">Min(node-&gt;right)</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Leftmost node in the right subtree.</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">AVL Balance Factor</td>
                <td className="py-2 px-3 font-bold text-emerald-700">BF = hL - hR ∈ [-1, 0, +1]</td>
                <td className="py-2 px-3 text-slate-600 font-sans">AVL is a strictly self-balancing BST enforcing O(log N).</td>
              </tr>
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">Number of Unique BSTs</td>
                <td className="py-2 px-3 font-bold text-purple-700">C_N = (1 / (N+1)) × (2N choose N)</td>
                <td className="py-2 px-3 text-slate-600 font-sans">Catalan number formula for N distinct keys.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   7. 25-QUESTION EXAM-GRADE BST QUIZ
───────────────────────────────────────── */
const questions = [
  {
    question: "What is the defining invariant of a Binary Search Tree (BST) for distinct keys?",
    options: [
      "All nodes must have exactly 2 children",
      "Left subtree values < root value < right subtree values",
      "Tree height is always strictly floor(log2 N)",
      "All leaves must reside at the same depth",
    ],
    answer: "Left subtree values < root value < right subtree values",
    explanation:
      "For every node in a BST, all keys in its left subtree are strictly smaller, and all keys in its right subtree are strictly larger.",
  },
  {
    question: "Which traversal of a Binary Search Tree produces elements in ascending sorted order?",
    options: ["Preorder", "Inorder", "Postorder", "Level Order"],
    answer: "Inorder",
    explanation:
      "Inorder visits Left Subtree (< root), then Root, then Right Subtree (> root), naturally generating a sorted sequence in O(N) time.",
  },
  {
    question: "What is the worst-case time complexity of searching for a key in an unbalanced BST of N nodes?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    answer: "O(N)",
    explanation:
      "When keys are inserted in sorted or reverse-sorted order, the BST degenerates into a linear chain (linked list) of height N - 1, causing search to take O(N) time.",
  },
  {
    question: "When deleting a node with two children from a BST, what replaces its value?",
    options: [
      "Its parent node",
      "Its Inorder Successor or Inorder Predecessor",
      "Its left child directly",
      "The deepest right leaf",
    ],
    answer: "Its Inorder Successor or Inorder Predecessor",
    explanation:
      "Replacing with either the Inorder Successor (min in right subtree) or Inorder Predecessor (max in left subtree) preserves the BST ordering property.",
  },
  {
    question: "Where is the minimum key located in any non-empty Binary Search Tree?",
    options: [
      "At the root node",
      "At the leftmost node of the tree",
      "At the rightmost node of the tree",
      "At the first leaf in level order",
    ],
    answer: "At the leftmost node of the tree",
    explanation:
      "Because all left subtree keys are smaller than their parents, traversing left pointers until reaching NULL always leads to the minimum key.",
  },
  {
    question: "In a BST with N nodes, what is the best-case (minimum) possible height measured in edges?",
    options: ["floor(log2 N)", "N / 2", "N - 1", "2 * log2 N"],
    answer: "floor(log2 N)",
    explanation:
      "When the BST is completely balanced and all levels are packed, the height in edges is given by floor(log2 N).",
  },
  {
    question: "How is the Inorder Successor of a node found if the node has a non-empty right subtree?",
    options: [
      "The root of the whole tree",
      "The right child directly",
      "The leftmost node in the node's right subtree",
      "The rightmost node in the node's left subtree",
    ],
    answer: "The leftmost node in the node's right subtree",
    explanation:
      "The Inorder Successor is the smallest key greater than the current key, which is the minimum (leftmost) element in its right subtree.",
  },
  {
    question: "Why is validating a BST by simply checking 'left < root && right > root' at each node incorrect?",
    options: [
      "It only checks binary tree degree",
      "It ignores ancestral bounds: a node in the left subtree might exceed an ancestor",
      "It causes an infinite recursion loop",
      "It fails when height exceeds 3",
    ],
    answer: "It ignores ancestral bounds: a node in the left subtree might exceed an ancestor",
    explanation:
      "BST constraints apply to the entire subtree. For example, 50 -> left=30 -> right=60 passes local checks (60>30) but violates the ancestor 50 (since 60 > 50 in left subtree).",
  },
  {
    question: "What is the time complexity to find the Lowest Common Ancestor (LCA) of two nodes in a BST of height H?",
    options: ["O(1)", "O(H)", "O(N log N)", "O(H^2)"],
    answer: "O(H)",
    explanation:
      "Using the BST property, we traverse down from the root: if both values are smaller, go left; if both are greater, go right; otherwise, the current node is the LCA in O(H) time.",
  },
  {
    question: "How can the Kth smallest element in a BST be retrieved most efficiently?",
    options: [
      "By sorting preorder traversal in O(N log N)",
      "By stopping at the Kth visited node in an Inorder traversal in O(H + K) time",
      "By taking the Kth level in BFS",
      "By repeatedly deleting the root K times",
    ],
    answer: "By stopping at the Kth visited node in an Inorder traversal in O(H + K) time",
    explanation:
      "Since Inorder traversal visits nodes in ascending order, the Kth node visited during Inorder traversal is precisely the Kth smallest element.",
  },
  {
    question: "How many structurally unique Binary Search Trees can be constructed using N = 3 distinct keys?",
    options: ["3", "5", "6", "9"],
    answer: "5",
    explanation:
      "The count of unique BSTs is the 3rd Catalan number: C_3 = (1 / 4) * (6! / (3! * 3!)) = (1 / 4) * 20 = 5.",
  },
  {
    question: "If keys [10, 20, 30, 40, 50] are inserted in that exact order into an empty BST, what is the resulting height in edges?",
    options: ["2", "3", "4", "5"],
    answer: "4",
    explanation:
      "Each subsequent key is larger than the previous one, forming a single right-skewed chain of 5 nodes with 4 edges (H = N - 1 = 4).",
  },
  {
    question: "What is the primary difference between a generic Binary Tree and a Binary Search Tree?",
    options: [
      "Binary Trees have at most 3 children; BSTs have 2",
      "BST enforces an ordering property (left < root < right); generic Binary Tree does not",
      "Binary Trees are always balanced; BSTs are never balanced",
      "BST nodes cannot hold integer values",
    ],
    answer: "BST enforces an ordering property (left < root < right); generic Binary Tree does not",
    explanation:
      "A Binary Tree simply limits every node to at most two children without any value ordering constraints, whereas a BST enforces the left < root < right key ordering invariant.",
  },
  {
    question: "What is the time complexity to find the Inorder Predecessor in a balanced BST of N nodes?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    answer: "O(log N)",
    explanation:
      "Finding predecessor involves either descending to the rightmost node of the left subtree or climbing ancestor links, both bounded by tree height H = O(log N).",
  },
  {
    question: "When deleting a leaf node in a BST (Case 1), what restructuring is required?",
    options: [
      "Rotate the parent left",
      "Simply set the parent's corresponding left/right pointer to NULL and free the node",
      "Replace with the root value",
      "Re-insert all nodes in the tree",
    ],
    answer: "Simply set the parent's corresponding left/right pointer to NULL and free the node",
    explanation:
      "Because a leaf node has no children, it can be deleted directly without any child promotion or replacement.",
  },
  {
    question: "What is the formula for the number of edges E in any BST containing N nodes?",
    options: ["E = N", "E = N - 1", "E = 2N", "E = log2 N"],
    answer: "E = N - 1",
    explanation:
      "Every tree with N nodes is connected and acyclic, and always contains exactly E = N - 1 edges.",
  },
  {
    question: "In a self-balancing AVL Tree (which is a balanced BST), what is the permissible range for a node's Balance Factor?",
    options: ["[-2, +2]", "[-1, 0, +1]", "[0, 1]", "[-1, +1]"],
    answer: "[-1, 0, +1]",
    explanation:
      "An AVL tree enforces that balance factor = height(left) - height(right) must stay in [-1, 0, +1] for every node to ensure O(log N) operations.",
  },
  {
    question: "If a BST contains 15 nodes and is perfectly balanced, what is its height in edges?",
    options: ["3", "4", "7", "14"],
    answer: "3",
    explanation:
      "For a perfect tree, N = 2^(H+1) - 1. So 15 = 2^(H+1) - 1 => 2^(H+1) = 16 = 2^4 => H = 3 edges.",
  },
  {
    question: "In Range Query on a BST within [low, high], when can the entire left subtree of node X be pruned?",
    options: [
      "When X.val > high",
      "When X.val < low",
      "When X.val == low",
      "Left subtrees can never be pruned",
    ],
    answer: "When X.val < low",
    explanation:
      "If node X has key < low, all keys in its left subtree are even smaller (< X.val < low), so none can fall in [low, high] and the left subtree can be safely skipped.",
  },
  {
    question: "What is the auxiliary space complexity of iterative BST search?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N^2)"],
    answer: "O(1)",
    explanation:
      "Iterative search uses a simple pointer loop without recursion or stack allocation, requiring constant O(1) auxiliary space.",
  },
  {
    question: "Given two traversal sequences, which traversal MUST be provided along with Preorder to uniquely reconstruct a Binary Tree?",
    options: ["Level order", "Postorder", "Inorder", "Reverse preorder"],
    answer: "Inorder",
    explanation:
      "Preorder identifies the root, but only Inorder partitions elements into left and right subtrees around that root.",
  },
  {
    question: "In a full binary search tree with 12 leaf nodes, how many internal nodes does it contain?",
    options: ["10", "11", "12", "23"],
    answer: "11",
    explanation:
      "For any full binary tree, Leaves L = Internal Nodes I + 1. So I = L - 1 = 12 - 1 = 11.",
  },
  {
    question: "What is the Catalan number recurrence formula used to count unique BSTs?",
    options: [
      "C_N = 2 * C_(N-1)",
      "C_N = Σ (C_i * C_(N-1-i)) for i = 0 to N-1",
      "C_N = C_(N-1) + C_(N-2)",
      "C_N = N * C_(N-1)",
    ],
    answer: "C_N = Σ (C_i * C_(N-1-i)) for i = 0 to N-1",
    explanation:
      "Summing over all possible roots i: with i keys on the left (C_i trees) and N-1-i keys on the right (C_(N-1-i) trees) yields C_N = Σ (C_i * C_(N-1-i)).",
  },
  {
    question: "When deleting a node with 1 child in a BST (Case 2), what replaces the target node?",
    options: [
      "Its parent",
      "Its single child",
      "Its sibling",
      "The root node",
    ],
    answer: "Its single child",
    explanation:
      "The target node is bypassed by reconnecting its parent directly to its only existing child.",
  },
  {
    question: "What is the time complexity of deleting a node with two children from a balanced BST?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    answer: "O(log N)",
    explanation:
      "Finding the inorder successor takes O(H) time, copying the value takes O(1), and deleting the successor takes O(H). In a balanced tree H = O(log N), so total time is O(log N).",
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
  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const color =
      pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-800" : "text-rose-700";
    return (
      <div className="text-center py-8 sm:py-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="text-4xl sm:text-5xl mb-3">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
        <SectionMarker>TEST COMPLETE</SectionMarker>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2 font-mono">
          BST Assessment Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 font-mono ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {questions.length} correct answers
        </p>
        {pct < 80 && (
          <p className="text-slate-700 mb-6 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
            Review the sections and formulas above and retake the quiz — aim for 80%+ to master Binary Search Trees!
          </p>
        )}
        <button
          type="button"
          onClick={restart}
          className="cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black font-mono active:scale-[0.98]"
        >
          <span>↻ RESTART QUIZ</span>
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 shadow-xs">
      <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div className="flex-1 bg-slate-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-700 text-xs whitespace-nowrap font-mono font-semibold">
          {current + 1} / {questions.length}
        </span>
      </div>

      <p className="text-xs text-blue-700 font-bold mb-2 tracking-wider uppercase font-mono">
        QUESTION {current + 1}
      </p>
      <h3 className="text-base sm:text-lg lg:text-xl text-slate-900 mb-5 leading-relaxed font-bold">
        {q.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        {q.options.map((opt, i) => {
          let style = "border-slate-200 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50/40";
          let badgeStyle = "border-slate-300 bg-slate-100 text-slate-700";

          if (selected) {
            if (opt === q.answer) {
              style = "border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500 font-semibold";
              badgeStyle = "border-emerald-400 bg-emerald-100 text-emerald-900";
            } else if (opt === selected) {
              style = "border-red-400 bg-red-50 text-red-950 ring-1 ring-red-300 font-semibold";
              badgeStyle = "border-red-300 bg-red-100 text-red-900";
            } else {
              style = "border-slate-200 bg-slate-50 text-slate-500 opacity-60";
              badgeStyle = "border-slate-200 bg-transparent text-slate-400";
            }
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(opt)}
              disabled={!!selected}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 text-xs sm:text-sm font-medium min-h-[50px] ${style} ${
                !selected ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono transition-colors ${badgeStyle}`}
              >
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 mb-5 font-mono text-xs leading-relaxed">
          <p className="text-slate-800">
            <span
              className={`font-bold mr-2 ${
                selected === q.answer ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
            </span>
            {q.explanation}
          </p>
        </div>
      )}

      {selected && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
            className="cursor-pointer inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white transition-all duration-150 hover:bg-black font-mono active:scale-[0.98]"
          >
            <span>{current + 1 === questions.length ? "Finish Quiz →" : "Next Question →"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   8. INTERVIEW & LEETCODE DATA
───────────────────────────────────────── */
const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Properties", "#properties"],
  ["Visualizer", "#visualizer"],
  ["Search", "#search"],
  ["Insertion", "#insertion"],
  ["Deletion", "#deletion"],
  ["Min/Max", "#minmax"],
  ["Traversals", "#traversals"],
  ["Validation", "#validation"],
  ["Formulas", "#formulas"],
  ["Code", "#code"],
  ["Complexity", "#complexity"],
  ["Quiz", "#quiz"],
  ["Interview", "#interview"],
  ["LeetCode", "#leetcode"],
];

const INTERVIEW_DATA = [
  [1, "Validate if a Binary Tree is a valid BST (ancestral range bounds)", "validate-binary-search-tree"],
  [2, "Delete node in a BST covering all 3 deletion cases", "delete-node-in-a-bst"],
  [3, "Find Inorder Successor and Predecessor of a key in a BST", "inorder-successor-in-bst"],
  [4, "Lowest Common Ancestor (LCA) of a Binary Search Tree", "lowest-common-ancestor-of-a-binary-search-tree"],
  [5, "Find Kth Smallest Element in a BST (Inorder counting)", "kth-smallest-element-in-a-bst"],
  [6, "Convert Sorted Array to Height-Balanced BST", "convert-sorted-array-to-binary-search-tree"],
  [7, "Count number of structurally unique BSTs with N keys (Catalan number)", "unique-binary-search-trees"],
  [8, "Implement Binary Search Tree Iterator with O(h) memory", "binary-search-tree-iterator"],
  [9, "Trim a Binary Search Tree within range [low, high]", "trim-a-binary-search-tree"],
  [10, "Recover Binary Search Tree where two nodes were swapped", "recover-binary-search-tree"],
];

const LEETCODE_DATA = [
  { num: 700, title: "Search in a Binary Search Tree", diff: "Easy", tag: "Search / O(h)", slug: "search-in-a-binary-search-tree" },
  { num: 701, title: "Insert into a Binary Search Tree", diff: "Medium", tag: "Insert / O(h)", slug: "insert-into-a-binary-search-tree" },
  { num: 450, title: "Delete Node in a BST", diff: "Medium", tag: "Delete / 3 Cases", slug: "delete-node-in-a-bst" },
  { num: 98, title: "Validate Binary Search Tree", diff: "Medium", tag: "Recursion / Range", slug: "validate-binary-search-tree" },
  { num: 235, title: "Lowest Common Ancestor of a BST", diff: "Medium", tag: "BST Property", slug: "lowest-common-ancestor-of-a-binary-search-tree" },
  { num: 230, title: "Kth Smallest Element in a BST", diff: "Medium", tag: "Inorder / Stack", slug: "kth-smallest-element-in-a-bst" },
  { num: 108, title: "Convert Sorted Array to Binary Search Tree", diff: "Easy", tag: "Divide & Conquer", slug: "convert-sorted-array-to-binary-search-tree" },
  { num: 669, title: "Trim a Binary Search Tree", diff: "Medium", tag: "Range Pruning", slug: "trim-a-binary-search-tree" },
  { num: 653, title: "Two Sum IV - Input is a BST", diff: "Easy", tag: "Inorder / Two Ptr", slug: "two-sum-iv-input-is-a-bst" },
  { num: 1382, title: "Balance a Binary Search Tree", diff: "Medium", tag: "Inorder Rebuild", slug: "balance-a-binary-search-tree" },
  { num: 96, title: "Unique Binary Search Trees", diff: "Medium", tag: "Catalan DP", slug: "unique-binary-search-trees" },
  { num: 173, title: "Binary Search Tree Iterator", diff: "Medium", tag: "Stack / O(h) Space", slug: "binary-search-tree-iterator" },
];

const REVISION_DATA = [
  "BST Invariant: Left Subtree < Root < Right Subtree for every node across all descendants.",
  "Inorder Traversal of any BST strictly produces elements in sorted ascending order.",
  "Search, Insert, and Delete follow a single root-to-leaf path in O(H) time.",
  "Balanced BST height is O(log N); Worst-case skewed BST height degrades to N - 1 (O(N)).",
  "Deletion Case 1: Leaf node (detach directly).",
  "Deletion Case 2: One child (bypass target node with its child).",
  "Deletion Case 3: Two children (replace with Inorder Successor, then delete successor).",
  "Inorder Successor is the leftmost node of the right subtree: Min(node->right).",
  "Validation: Must pass inherited [min, max] range constraints; checking only immediate parent is WRONG.",
  "Unique BSTs formed by N distinct keys is given by the Catalan number C_N = (1 / (N+1)) * (2N choose N).",
];

/* ─────────────────────────────────────────
   9. MAIN BST PAGE COMPONENT (LIGHT EDITORIAL)
───────────────────────────────────────── */
export default function BST() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header id="overview" className="w-full pb-10 sm:pb-12 border-b border-slate-200 scroll-mt-20">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>DATA STRUCTURES · HIERARCHICAL ORDERED</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 11
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Binary Search Tree
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            A <span className="text-blue-700 font-bold">Binary Search Tree (BST)</span> is a specialized binary tree enforcing
            the universal ordering constraint: for every node, all values in its left subtree are strictly smaller, and all values
            in its right subtree are strictly larger. This property bridges the fast lookup of binary search with the dynamic
            insertion and deletion capabilities of linked structures.
          </p>

          <div className="border-l-2 border-blue-600 pl-4 py-1.5 mb-6 max-w-3xl">
            <span className="text-blue-700 uppercase tracking-wider text-[11px] font-mono block font-bold mb-0.5">
              Core Identity Invariant
            </span>
            <p className="font-mono text-xs sm:text-sm text-slate-900 font-semibold">
              ∀ Node u: Keys(Left Subtree) &lt; u.val &lt; Keys(Right Subtree) | Inorder(BST) = Sorted Order
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
            {[
              ["Search Time", "O(h) → O(log n) Balanced", "green"],
              ["Insert / Delete", "O(h) Path Traverse", "cyan"],
              ["Worst Case", "O(n) Skewed Chain", "red"],
              ["Traversal", "Inorder = Sorted Order", "yellow"],
            ].map(([op, tc, c]) => (
              <div
                key={op}
                className="rounded-lg border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 sm:py-2 flex items-center gap-2 shadow-2xs"
              >
                <span className="text-slate-800 text-xs font-semibold">{op}</span>
                <Badge color={c}>{tc}</Badge>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-medium text-slate-700 mb-6">
            {[
              "🌲 Ordered Hierarchy",
              "🔍 O(h) Binary Search",
              "➕ Dynamic Insert & Delete",
              "✂️ 3 Deletion Cases",
              "🔄 Inorder Sorted Guarantee",
              "📐 Validation Range Check",
              "↔️ Successor & Predecessor",
              "⚡ Catalan Formula",
            ].map((topic) => (
              <span
                key={topic}
                className="px-3 py-1 rounded-md bg-white border border-slate-200 shadow-2xs font-mono"
              >
                {topic}
              </span>
            ))}
          </div>

          {/* JUMP TO NAVIGATION */}
          <div className="pt-6 border-t border-slate-200">
            <div className="text-slate-600 uppercase tracking-wider text-xs font-mono font-bold mb-3">
              JUMP TO:
            </div>
            <div className="flex flex-wrap items-center gap-2 max-w-full">
              {JUMP_LINKS.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 hover:border-slate-400 text-slate-800 hover:text-slate-950 transition-colors text-xs font-mono font-semibold shadow-2xs"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* ── 1. BST PROPERTIES & TERMINOLOGY ── */}
        <Section id="properties">
          <SectionTitle marker="FOUNDATION">BST Properties &amp; Terminology</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            A standard Binary Search Tree assumes distinct keys. The ordering invariant enables binary decision-making
            at each level, pruning half of the search space on each step in a balanced tree.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
            {[
              ["Ordering Invariant", "All keys in left subtree < root < all keys in right subtree recursively.", "border-blue-600"],
              ["Inorder = Sorted", "Inorder traversal visits L → Root → R, yielding strictly ascending sorted keys.", "border-emerald-600"],
              ["Distinct Keys", "Standard textbook BST disallows duplicates; each key appears at most once.", "border-amber-600"],
              ["Height Dependent", "Operations take O(H) time. H is O(log N) when balanced, but O(N) when skewed.", "border-rose-600"],
            ].map(([title, desc, border]) => (
              <div key={title} className={`border-l-2 ${border} pl-3 py-1.5 bg-white border border-slate-200/80 rounded-r-lg p-3`}>
                <p className="font-mono font-bold text-xs uppercase tracking-wider text-slate-900 mb-0.5">
                  {title}
                </p>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">{desc}</p>
              </div>
            ))}
          </div>

          <TipBox>
            <h4 className="text-sm font-bold text-blue-950 font-mono mb-1.5">
              💡 Binary Tree vs Binary Search Tree Distinction
            </h4>
            <p className="text-xs sm:text-sm text-blue-900 leading-relaxed font-medium">
              A <strong>Binary Tree</strong> only restricts nodes to at most 2 children with no value constraints.
              A <strong>BST</strong> adds the structural invariant that values are partitioned into left-smaller and right-greater subtrees.
              A BST is <em>not automatically balanced</em> — inserting sorted elements produces a degenerate linear chain!
            </p>
          </TipBox>
        </Section>

        {/* ── 2. LIVE SANDBOX VISUALIZER ── */}
        <Section id="visualizer">
          <SectionTitle marker="SANDBOX &amp; PLAYGROUND">Interactive BST Sandbox</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Experiment with live node insertions, deletions, and preset shapes. Observe how tree layout, depth, and sorted inorder sequences update in real-time.
          </p>
          <BSTSandboxVisualizer />
        </Section>

        {/* ── 3. SEARCHING IN BST ── */}
        <Section id="search">
          <SectionTitle marker="SEARCH ALGORITHM">Searching in a BST</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            At every node, compare target with current key: if target &lt; node, branch left; if target &gt; node, branch right;
            if equal, key is found. Maximum comparisons equals tree height <span className="font-mono font-bold text-blue-700">O(H)</span>.
          </p>

          <SearchVisualizer />

          <div className="grid sm:grid-cols-4 gap-3 my-4 font-mono text-xs">
            <div className="border border-slate-200 bg-white p-3 rounded-lg">
              <span className="text-blue-700 font-bold block mb-1">01. Start at Root</span>
              <span className="text-slate-600 font-sans">Begin comparison at root pointer.</span>
            </div>
            <div className="border border-slate-200 bg-white p-3 rounded-lg">
              <span className="text-blue-700 font-bold block mb-1">02. Compare Key</span>
              <span className="text-slate-600 font-sans">If Target &lt; Curr, descend to left child.</span>
            </div>
            <div className="border border-slate-200 bg-white p-3 rounded-lg">
              <span className="text-blue-700 font-bold block mb-1">03. Branch Right</span>
              <span className="text-slate-600 font-sans">If Target &gt; Curr, descend to right child.</span>
            </div>
            <div className="border border-slate-200 bg-white p-3 rounded-lg">
              <span className="text-emerald-700 font-bold block mb-1">04. Terminate</span>
              <span className="text-slate-600 font-sans">Stop when Target == Curr or reach NULL.</span>
            </div>
          </div>
        </Section>

        {/* ── 4. INSERTION IN BST ── */}
        <Section id="insertion">
          <SectionTitle marker="INSERTION ALGORITHM">Insertion into a BST</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Inserting a new key follows the same search path until an empty child pointer (NULL) is encountered.
            The new node is linked as a leaf. Duplicates are ignored under distinct key semantics.
          </p>

          <InsertionVisualizer />
        </Section>

        {/* ── 5. DELETION IN BST ── */}
        <Section id="deletion">
          <SectionTitle marker="DELETION ALGORITHM">Deletion in a BST (All 3 Cases)</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            BST deletion requires careful pointer reconnection depending on the number of children possessed by the target node:
          </p>

          <DeletionVisualizer />

          <div className="space-y-3 my-4">
            <div className="border-l-2 border-emerald-600 pl-3.5 py-1 text-xs sm:text-sm text-slate-700">
              <strong className="text-slate-900 font-mono">Case 1 (Leaf Node):</strong> Has 0 children. Unlink and deallocate directly.
            </div>
            <div className="border-l-2 border-amber-500 pl-3.5 py-1 text-xs sm:text-sm text-slate-700">
              <strong className="text-slate-900 font-mono">Case 2 (One Child):</strong> Bypass target node by connecting its parent directly to its only child.
            </div>
            <div className="border-l-2 border-purple-600 pl-3.5 py-1 text-xs sm:text-sm text-slate-700">
              <strong className="text-slate-900 font-mono">Case 3 (Two Children):</strong> Find Inorder Successor (min in right subtree). Overwrite target node value with successor value, then recursively delete the successor from the right subtree.
            </div>
          </div>
        </Section>

        {/* ── 6. MINIMUM & MAXIMUM ── */}
        <Section id="minmax">
          <SectionTitle marker="EXTREMES">Minimum and Maximum Elements</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Finding minimum or maximum requires traversing strictly left or strictly right until reaching a leaf:
          </p>

          <MinMaxVisualizer />
        </Section>

        {/* ── 7. TRAVERSALS IN BST ── */}
        <Section id="traversals">
          <SectionTitle marker="TRAVERSALS">Tree Traversals &amp; The Sorted Invariant</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Traversals systematically visit every node once in <span className="font-mono font-bold text-blue-700">O(N)</span> time.
            The defining property of BST is that <span className="font-bold text-blue-700">Inorder Traversal strictly produces sorted output</span>.
          </p>

          <TraversalVisualizer />
        </Section>

        {/* ── 8. BST VALIDATION ── */}
        <Section id="validation">
          <SectionTitle marker="VERIFICATION">Validate Binary Search Tree</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            Validating a BST requires verifying that every node satisfies inherited range constraints <span className="font-mono font-bold text-blue-700">(min, max)</span>.
            Checking only immediate children fails because values deeper in a subtree might violate an ancestor's constraint.
          </p>

          <ValidationVisualizer />
        </Section>

        {/* ── 9. BST FORMULA SHEET ── */}
        <Section id="formulas">
          <SectionTitle marker="EXAM REFERENCE &amp; QUICK LOOKUP">BST Formula Sheet &amp; Theory</SectionTitle>
          <p className="text-slate-700 text-sm mb-6 leading-relaxed font-medium">
            A comprehensive, exam-grade compilation of all BST bounds, height equations, Catalan number formulas,
            and operational complexities. Every subsection introduces its variable definitions before equations.
          </p>
          <BSTFormulaSheet />
        </Section>

        {/* ── 10. CURATED C++ CODE ── */}
        <Section id="code">
          <SectionTitle marker="IMPLEMENTATION">C++ Production Implementations</SectionTitle>
          <p className="text-slate-700 text-sm mb-4 leading-relaxed font-medium">
            Clean, modular single-column C++ implementations covering BST class operations, successor search, validation, and LCA.
          </p>

          <EditorialCode
            title="C++ — Complete Binary Search Tree Class (Search, Insert, Delete)"
            language="C++"
            code={CODE_CPP_COMPLETE_BST}
          />

          <EditorialCode
            title="C++ — Inorder Successor & Predecessor in O(h) Time"
            language="C++"
            code={CODE_CPP_SUCCESSOR_PREDECESSOR}
          />

          <EditorialCode
            title="C++ — Validate Binary Search Tree (Range-Based Recursion)"
            language="C++"
            code={CODE_CPP_VALIDATE_BST}
          />

          <EditorialCode
            title="C++ — Lowest Common Ancestor (LCA) in BST"
            language="C++"
            code={CODE_CPP_LCA}
          />

          <EditorialCode
            title="C++ — Kth Smallest Element in BST (Iterative Inorder)"
            language="C++"
            code={CODE_CPP_KTH_SMALLEST}
          />
        </Section>

        {/* ── 11. COMPLEXITY SUMMARY ── */}
        <Section id="complexity">
          <SectionTitle marker="TIME &amp; SPACE">Complexity Analysis Summary</SectionTitle>
          <div className="w-full overflow-x-auto my-4 border-t border-b border-slate-200">
            <table className="w-full min-w-[680px] text-xs sm:text-sm border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-100/70">
                  <th className="py-3 px-3 text-slate-900 font-bold font-mono">Operation</th>
                  <th className="py-3 px-3 text-center text-emerald-800 font-bold font-mono">Best Time</th>
                  <th className="py-3 px-3 text-center text-blue-800 font-bold font-mono">Average (Balanced)</th>
                  <th className="py-3 px-3 text-center text-rose-800 font-bold font-mono">Worst (Skewed)</th>
                  <th className="py-3 px-3 text-center text-purple-800 font-bold font-mono">Aux Space</th>
                  <th className="py-3 px-3 text-slate-700 font-bold font-mono">Algorithmic Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono text-xs">
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Search</td>
                  <td className="py-2.5 px-3 text-center text-emerald-700 font-bold">O(1)</td>
                  <td className="py-2.5 px-3 text-center text-blue-700 font-bold">O(log N)</td>
                  <td className="py-2.5 px-3 text-center text-rose-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-purple-700 font-bold">O(1) iter / O(h) rec</td>
                  <td className="py-2.5 px-3 text-slate-600 font-sans">Single root-to-leaf comparison path.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Insertion</td>
                  <td className="py-2.5 px-3 text-center text-emerald-700 font-bold">O(1)</td>
                  <td className="py-2.5 px-3 text-center text-blue-700 font-bold">O(log N)</td>
                  <td className="py-2.5 px-3 text-center text-rose-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-purple-700 font-bold">O(1) iter / O(h) rec</td>
                  <td className="py-2.5 px-3 text-slate-600 font-sans">Descends to empty leaf position.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Deletion</td>
                  <td className="py-2.5 px-3 text-center text-emerald-700 font-bold">O(1)</td>
                  <td className="py-2.5 px-3 text-center text-blue-700 font-bold">O(log N)</td>
                  <td className="py-2.5 px-3 text-center text-rose-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-purple-700 font-bold">O(h) call stack</td>
                  <td className="py-2.5 px-3 text-slate-600 font-sans">Successor lookup and value replacement.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Find Min / Max</td>
                  <td className="py-2.5 px-3 text-center text-emerald-700 font-bold">O(1)</td>
                  <td className="py-2.5 px-3 text-center text-blue-700 font-bold">O(log N)</td>
                  <td className="py-2.5 px-3 text-center text-rose-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-purple-700 font-bold">O(1)</td>
                  <td className="py-2.5 px-3 text-slate-600 font-sans">Traverse strictly leftmost or rightmost pointers.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Inorder Traversal</td>
                  <td className="py-2.5 px-3 text-center text-emerald-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-blue-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-rose-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-purple-700 font-bold">O(h) stack</td>
                  <td className="py-2.5 px-3 text-slate-600 font-sans">Visits every node exactly once in sorted order.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">BST Validation</td>
                  <td className="py-2.5 px-3 text-center text-emerald-700 font-bold">O(1)</td>
                  <td className="py-2.5 px-3 text-center text-blue-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-rose-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-purple-700 font-bold">O(h) stack</td>
                  <td className="py-2.5 px-3 text-slate-600 font-sans">Passes (min, max) bounds to every node.</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">Lowest Common Ancestor</td>
                  <td className="py-2.5 px-3 text-center text-emerald-700 font-bold">O(1)</td>
                  <td className="py-2.5 px-3 text-center text-blue-700 font-bold">O(log N)</td>
                  <td className="py-2.5 px-3 text-center text-rose-700 font-bold">O(N)</td>
                  <td className="py-2.5 px-3 text-center text-purple-700 font-bold">O(1) iter</td>
                  <td className="py-2.5 px-3 text-slate-600 font-sans">Splits path based on p and q values.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 12. MCQ QUIZ (25 QUESTIONS) ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">BST MCQ Quiz</SectionTitle>
          <p className="text-slate-700 text-sm mb-6 leading-relaxed font-medium">
            Test your comprehension — {questions.length} questions covering BST invariants, searching, insertion, 3 deletion cases, traversals, height bounds, validation, and Catalan numbers.
          </p>
          <Quiz />
        </Section>

        {/* ── 13. INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {INTERVIEW_DATA.map(([num, title, slug]) => {
              const content = (
                <div className="flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-700 font-mono text-xs font-bold shrink-0">
                      {String(num).padStart(2, "0")}.
                    </span>
                    <span className="text-slate-900 text-xs sm:text-sm font-semibold group-hover:text-blue-700 transition-colors">
                      {title}
                    </span>
                  </div>
                  {slug && (
                    <span className="text-slate-500 text-xs font-mono group-hover:text-blue-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 font-bold">
                      ↗
                    </span>
                  )}
                </div>
              );

              return slug ? (
                <a
                  key={num}
                  href={`https://leetcode.com/problems/${slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-150 shadow-2xs block"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={num}
                  className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-2xs"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </Section>

        {/* ── 14. RECOMMENDED LEETCODE PROBLEMS ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Problems</SectionTitle>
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

        {/* ── 16. BOTTOM NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/trees"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: TREES</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/heap"
              onClick={() => navigate("/heap")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: HEAP &amp; PRIORITY QUEUE →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}