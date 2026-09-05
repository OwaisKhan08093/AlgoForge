import { useState, useRef, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* =========================================================================
   1. SYNTAX HIGHLIGHTING & EDITORIAL CODE PREREQUISITES
   ========================================================================= */
const KW_LIST =
  "int|void|char|bool|string|vector|queue|priority_queue|greater|pair|stack|unordered_map|unordered_set|map|set|list|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include|double|float|long|auto|const|new|delete";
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
    } catch {
      /* ignore clipboard error */
    }
  };

  const lines = code.trim().split("\n");

  return (
    <div className="w-full max-w-full min-w-0 my-6 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-200 bg-slate-50/80">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <span className="font-mono text-xs font-bold text-slate-800">{title}</span>
          <span className="text-[11px] font-mono text-slate-500">({language})</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-slate-600 hover:text-slate-900 hover:bg-white transition-colors border border-transparent hover:border-slate-200"
        >
          {copied ? (
            <span className="text-emerald-700 font-bold">✓ Copied</span>
          ) : (
            <span>Copy Code</span>
          )}
        </button>
      </div>
      <div className="p-4 sm:p-5 overflow-x-auto bg-[#FAFAF9] font-mono text-xs sm:text-sm leading-relaxed text-slate-900">
        <pre className="m-0">
          <code>
            {lines.map((ln, idx) => (
              <div key={idx} className="table-row">
                <span className="table-cell pr-4 select-none text-slate-400 text-right text-[11px] w-8">
                  {idx + 1}
                </span>
                <span className="table-cell whitespace-pre">{highlightLine(ln)}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
}

/* =========================================================================
   2. EDITORIAL DESIGN PRIMITIVES
   ========================================================================= */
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
      className={`w-full py-10 sm:py-14 border-t border-slate-200/90 first:border-t-0 first:pt-0 scroll-mt-20 ${className}`}
    >
      {children}
    </section>
  );
}

function SectionTitle({ marker, children }) {
  return (
    <div className="mb-6 sm:mb-8">
      {marker && <SectionMarker>{marker}</SectionMarker>}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
        {children}
      </h2>
    </div>
  );
}

function Badge({ color = "blue", children }) {
  const styles = {
    blue: "bg-blue-50 border-blue-200 text-blue-700",
    green: "bg-emerald-50 border-emerald-200 text-emerald-800",
    amber: "bg-amber-50 border-amber-200 text-amber-800",
    purple: "bg-purple-50 border-purple-200 text-purple-700",
    rose: "bg-rose-50 border-rose-200 text-rose-700",
    slate: "bg-slate-100 border-slate-200 text-slate-700",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-[11px] font-mono font-semibold ${styles[color] || styles.blue}`}
    >
      {children}
    </span>
  );
}

function TipBox({ title = "Key Principle", children }) {
  return (
    <div className="my-5 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 sm:p-5 text-xs sm:text-sm leading-relaxed text-slate-800">
      <div className="flex items-center gap-2 mb-2 font-mono font-bold text-emerald-900 text-xs uppercase tracking-wider">
        <span>💡</span>
        <span>{title}</span>
      </div>
      <div>{children}</div>
    </div>
  );
}

function WarningBox({ title = "Trie Pitfall", children }) {
  return (
    <div className="my-5 rounded-2xl border border-rose-200 bg-rose-50/50 p-4 sm:p-5 text-xs sm:text-sm leading-relaxed text-slate-800">
      <div className="flex items-center gap-2 mb-2 font-mono font-bold text-rose-900 text-xs uppercase tracking-wider">
        <span>⚠️</span>
        <span>{title}</span>
      </div>
      <div>{children}</div>
    </div>
  );
}

function FormulaDisplay({ vars = [], formula, explanation }) {
  return (
    <div className="my-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs font-sans">
      {vars.length > 0 && (
        <div className="mb-4 pb-4 border-b border-slate-100">
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block mb-2">
            VARIABLE DEFINITIONS:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-700">
            {vars.map(([v, desc], i) => (
              <div key={i} className="flex items-baseline gap-2">
                <span className="font-bold text-blue-700">{v}:</span>
                <span className="text-slate-600">{desc}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono text-sm sm:text-base font-bold text-slate-900 text-center overflow-x-auto">
        {formula}
      </div>
      {explanation && (
        <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {explanation}
        </p>
      )}
    </div>
  );
}

function FormulaVariables({ vars = [] }) {
  return (
    <div className="mb-3">
      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold block mb-2">
        VARIABLES:
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-700">
        {vars.map(([v, desc], i) => (
          <div key={i} className="flex items-baseline gap-2">
            <span className="font-bold text-blue-700">{v}:</span>
            <span className="text-slate-600">{desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   3. INTERACTIVE VISUALIZERS (TRIE TREE SVG + STEPPING CONTROLS)
   ========================================================================= */

// In-memory Trie node data structure for visualization
class VisNode {
  constructor(char = "", id = "root") {
    this.id = id;
    this.char = char;
    this.children = {}; // char -> VisNode
    this.isEndOfWord = false;
    this.wordsEndingHere = [];
  }
}

function buildTrieFromWords(words) {
  const root = new VisNode("", "root");
  let nextId = 1;
  for (const w of words) {
    let curr = root;
    for (let i = 0; i < w.length; i++) {
      const ch = w[i];
      if (!curr.children[ch]) {
        curr.children[ch] = new VisNode(ch, `n_${nextId++}_${ch}`);
      }
      curr = curr.children[ch];
    }
    curr.isEndOfWord = true;
    curr.wordsEndingHere.push(w);
  }
  return root;
}

// Calculate SVG layout coordinates for the Trie tree
function computeTreeLayout(root) {
  const nodes = [];
  const edges = [];

  let currentLeafX = 40;
  const LEVEL_HEIGHT = 70;
  const NODE_SPACING_X = 55;

  function assignCoords(node, depth = 0) {
    const childKeys = Object.keys(node.children).sort();
    let x;
    if (childKeys.length === 0) {
      x = currentLeafX;
      currentLeafX += NODE_SPACING_X;
    } else {
      const childXs = [];
      for (const k of childKeys) {
        const child = node.children[k];
        const cx = assignCoords(child, depth + 1);
        childXs.push(cx);
        edges.push({
          fromId: node.id,
          toId: child.id,
          char: k,
        });
      }
      x = (childXs[0] + childXs[childXs.length - 1]) / 2;
    }

    const y = 40 + depth * LEVEL_HEIGHT;
    nodes.push({
      id: node.id,
      char: node.char || "●",
      isRoot: node.id === "root",
      isEnd: node.isEndOfWord,
      x,
      y,
      depth,
      words: node.wordsEndingHere,
    });
    return x;
  }

  assignCoords(root);
  const totalWidth = Math.max(currentLeafX + 40, 680);
  const maxDepth = Math.max(...nodes.map((n) => n.depth), 1);
  const totalHeight = 60 + maxDepth * LEVEL_HEIGHT + 30;

  return { nodes, edges, totalWidth, totalHeight };
}

/* ── VISUALIZER 1: TRIE INSERTION & SEARCH SIMULATOR ── */
function TrieSimulator() {
  const [words, setWords] = useState(["cat", "car", "card", "dog"]);
  const [newWordInput, setNewWordInput] = useState("");
  const [searchWordInput, setSearchWordInput] = useState("car");
  const [mode, setMode] = useState("idle"); // 'inserting' | 'searching' | 'idle'
  const [currentStep, setCurrentStep] = useState(0);

  // Build tree & layout from current words
  const trieRoot = useMemo(() => buildTrieFromWords(words), [words]);
  const layout = useMemo(() => computeTreeLayout(trieRoot), [trieRoot]);

  // Generate step-by-step history for the active operation
  const [history, setHistory] = useState([]);

  const startSearch = (target) => {
    const term = target.toLowerCase().trim();
    if (!term) return;
    const steps = [];

    let curr = trieRoot;
    steps.push({
      activeNodeId: curr.id,
      charIndex: -1,
      char: "",
      decision: `Start search for "${term}". Begin at Root.`,
      status: "traversing",
    });

    let found = true;
    for (let i = 0; i < term.length; i++) {
      const ch = term[i];
      if (curr.children[ch]) {
        curr = curr.children[ch];
        steps.push({
          activeNodeId: curr.id,
          charIndex: i,
          char: ch,
          decision: `Found edge for '${ch}'. Advance down to node '${curr.char}'.`,
          status: "traversing",
        });
      } else {
        steps.push({
          activeNodeId: curr.id,
          charIndex: i,
          char: ch,
          decision: `Missing child edge '${ch}' from node '${curr.char || "Root"}'. Word "${term}" NOT FOUND!`,
          status: "failed",
        });
        found = false;
        break;
      }
    }

    if (found) {
      if (curr.isEndOfWord) {
        steps.push({
          activeNodeId: curr.id,
          charIndex: term.length,
          char: "",
          decision: `Reached terminal node for "${term}" with isEndOfWord == true. Word "${term}" FOUND! ✓`,
          status: "success",
        });
      } else {
        steps.push({
          activeNodeId: curr.id,
          charIndex: term.length,
          char: "",
          decision: `Reached '${curr.char}', but isEndOfWord == false. "${term}" is merely a prefix, NOT an inserted word! ✗`,
          status: "failed",
        });
      }
    }

    setHistory(steps);
    setCurrentStep(0);
    setMode("searching");
  };

  const handleAddWord = () => {
    const w = newWordInput.toLowerCase().trim();
    if (!w || words.includes(w)) return;
    setWords((prev) => [...prev, w]);
    setNewWordInput("");
    setMode("idle");
    setCurrentStep(0);
    setHistory([]);
  };

  const handleResetWords = () => {
    setWords(["cat", "car", "card", "dog"]);
    setMode("idle");
    setCurrentStep(0);
    setHistory([]);
  };

  const currentStepData = history[currentStep] || {
    activeNodeId: null,
    decision: "Ready. Add words to the Trie or simulate a search traversal below.",
    status: "idle",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="font-mono text-sm font-bold text-slate-900">
            Interactive Trie Tree: Structure & Real-Time Traversal
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Emerald borders = Terminal nodes (words end here). Blue = Active traversed node.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.max(c - 1, 0))}
            disabled={currentStep === 0 || mode === "idle"}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.min(c + 1, history.length - 1))}
            disabled={currentStep >= history.length - 1 || mode === "idle"}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-mono font-semibold disabled:opacity-40"
          >
            Next Step →
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("idle");
              setCurrentStep(0);
              setHistory([]);
            }}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-semibold"
          >
            Reset ↻
          </button>
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs">
        {/* Add Word */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <input
            type="text"
            placeholder="Add word (e.g. 'call')"
            value={newWordInput}
            onChange={(e) => setNewWordInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddWord()}
            className="flex-1 min-w-[130px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs"
          />
          <button
            type="button"
            onClick={handleAddWord}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-black text-white font-semibold shrink-0"
          >
            + Insert
          </button>
        </div>

        {/* Search Word */}
        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <input
            type="text"
            placeholder="Search word (e.g. 'car')"
            value={searchWordInput}
            onChange={(e) => setSearchWordInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && startSearch(searchWordInput)}
            className="flex-1 min-w-[130px] px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs"
          />
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => startSearch(searchWordInput)}
              className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold shrink-0"
            >
              🔍 Search
            </button>
            <button
              type="button"
              onClick={handleResetWords}
              title="Restore default word set"
              className="cursor-pointer px-2 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 text-[11px]"
            >
              Defaults
            </button>
          </div>
        </div>
      </div>

      {/* Current Operation Status */}
      <div
        className={`p-3 mb-4 rounded-xl border text-xs font-mono ${
          currentStepData.status === "success"
            ? "bg-emerald-50 border-emerald-300 text-emerald-950"
            : currentStepData.status === "failed"
            ? "bg-rose-50 border-rose-300 text-rose-950"
            : "bg-blue-50/60 border-blue-200 text-blue-950"
        }`}
      >
        <strong>Traversal Log:</strong> {currentStepData.decision}
      </div>

      {/* SVG Tree Visualizer */}
      <div className="w-full max-w-full min-w-0 overflow-x-auto py-2 bg-slate-50/60 rounded-xl border border-slate-200">
        <svg
          viewBox={`0 0 ${layout.totalWidth} ${layout.totalHeight}`}
          className="w-full max-w-full block"
          preserveAspectRatio="xMidYMid meet"
          style={{ minWidth: "640px", height: "auto" }}
        >
          {/* Edges */}
          {layout.edges.map((edge, idx) => {
            const fromNode = layout.nodes.find((n) => n.id === edge.fromId);
            const toNode = layout.nodes.find((n) => n.id === edge.toId);
            if (!fromNode || !toNode) return null;

            return (
              <g key={idx}>
                <line
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke="#CBD5E1"
                  strokeWidth="2"
                />
                {/* Edge Character Label */}
                <circle
                  cx={(fromNode.x + toNode.x) / 2}
                  cy={(fromNode.y + toNode.y) / 2}
                  r="9"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <text
                  x={(fromNode.x + toNode.x) / 2}
                  y={(fromNode.y + toNode.y) / 2 + 3.5}
                  textAnchor="middle"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill="#2563EB"
                >
                  {edge.char}
                </text>
              </g>
            );
          })}

          {/* Nodes */}
          {layout.nodes.map((node) => {
            const isActive = currentStepData.activeNodeId === node.id;
            let strokeColor = node.isEnd ? "#10B981" : "#94A3B8";
            let strokeWidth = node.isEnd ? "3" : "2";
            let fillColor = node.isRoot ? "#F1F5F9" : node.isEnd ? "#ECFDF5" : "#FFFFFF";

            if (isActive) {
              strokeColor = "#2563EB";
              strokeWidth = "4";
              fillColor = "#DBEAFE";
            }

            return (
              <g key={node.id} className="cursor-pointer">
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="18"
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                />
                <text
                  x={node.x}
                  y={node.y + 4.5}
                  textAnchor="middle"
                  fontSize="12"
                  fontFamily="monospace"
                  fontWeight="bold"
                  fill={isActive ? "#1E3A8A" : node.isEnd ? "#065F46" : "#1E293B"}
                >
                  {node.char}
                </text>

                {/* Tag for terminal words */}
                {node.isEnd && (
                  <text
                    x={node.x}
                    y={node.y + 30}
                    textAnchor="middle"
                    fontSize="9"
                    fontFamily="monospace"
                    fontWeight="bold"
                    fill="#059669"
                  >
                    "{node.words.join(",")}"
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Currently Stored Words List */}
      <div className="mt-4 flex items-center gap-2 flex-wrap text-xs font-mono">
        <span className="text-slate-500 font-bold">STORED WORDS ({words.length}):</span>
        {words.map((w) => (
          <span
            key={w}
            className="px-2 py-0.5 rounded border border-slate-200 bg-slate-50 text-slate-800 font-semibold"
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── VISUALIZER 2: PREFIX SEARCH & AUTOCOMPLETE ── */
function AutocompleteVisualizer() {
  const dictionary = [
    "apple",
    "application",
    "apply",
    "apt",
    "banana",
    "band",
    "bandage",
    "cat",
    "cater",
    "dog",
  ];
  const [prefix, setPrefix] = useState("ap");

  // Dynamic subtree match
  const matches = useMemo(() => {
    const q = prefix.toLowerCase().trim();
    if (!q) return [];
    return dictionary.filter((w) => w.startsWith(q));
  }, [prefix]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="pb-4 mb-4 border-b border-slate-100">
        <h4 className="font-mono text-sm font-bold text-slate-900">
          Interactive Trie Autocomplete & Prefix Subtree Collector
        </h4>
        <p className="text-xs text-slate-500 font-sans mt-0.5">
          Type a prefix to simulate navigating down to the prefix node and harvesting words from its subtree.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-5 font-mono">
        <span className="text-xs font-bold text-slate-700 shrink-0">Enter Prefix:</span>
        <input
          type="text"
          value={prefix}
          onChange={(e) => setPrefix(e.target.value)}
          placeholder="e.g. 'ap', 'ba', 'cat'"
          className="flex-1 min-w-[120px] max-w-xs px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-xs font-mono font-bold focus:ring-2 focus:ring-blue-400 focus:outline-hidden"
        />
        <div className="flex flex-wrap gap-1">
          {["ap", "ba", "ca", "do"].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPrefix(p)}
              className="px-2 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-mono font-semibold text-slate-700 cursor-pointer"
            >
              "{p}"
            </button>
          ))}
        </div>
      </div>

      {/* Autocomplete Suggestions Grid */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div className="flex items-center justify-between mb-3 text-xs font-mono">
          <span className="text-slate-500 font-bold uppercase tracking-wider">
            COLLECTED MATCHES ({matches.length}):
          </span>
          <span className="text-blue-700 font-semibold">
            Query Prefix: <span className="font-bold underline">"{prefix}"</span>
          </span>
        </div>

        {matches.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs">
            {matches.map((word) => (
              <div
                key={word}
                className="p-3 rounded-xl border border-emerald-300 bg-white text-emerald-950 shadow-2xs flex items-center gap-2"
              >
                <span className="text-emerald-700 font-bold">✓</span>
                <span>
                  <strong className="text-blue-700">{prefix}</strong>
                  {word.slice(prefix.length)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 text-center text-xs font-mono text-slate-400">
            No words in the Trie start with prefix "{prefix}".
          </div>
        )}
      </div>
    </div>
  );
}

/* ── VISUALIZER 3: BINARY TRIE & MAXIMUM XOR SIMULATOR ── */
function BinaryTrieVisualizer() {
  const [currentStep, setCurrentStep] = useState(0);

  // Array numbers: [3, 10, 5, 25, 2, 8]
  // 3-bit demo: Query number 5 (binary: 101) against numbers in Trie
  const numbers = [
    { val: 3, bin: "011" },
    { val: 10, bin: "---" }, // out of 3-bit scope, focus on 3-bit: [3(011), 5(101), 2(010), 7(111)]
    { val: 2, bin: "010" },
    { val: 7, bin: "111" },
  ];

  const queryVal = 5; // binary 101 (b2=1, b1=0, b0=1)
  const queryBits = [1, 0, 1];

  const steps = [
    {
      bitIndex: 2,
      queryBit: 1,
      desiredBit: 0,
      available: [0, 1],
      pickedBit: 0,
      xorContribution: 4,
      cumulativeXor: 4,
      decision: "Bit 2 (weight 2² = 4): Query bit is 1. Prefer opposite bit 0. Branch '0' is AVAILABLE! Pick 0 → gain +4.",
    },
    {
      bitIndex: 1,
      queryBit: 0,
      desiredBit: 1,
      available: [1],
      pickedBit: 1,
      xorContribution: 2,
      cumulativeXor: 6,
      decision: "Bit 1 (weight 2¹ = 2): Query bit is 0. Prefer opposite bit 1. Branch '1' is AVAILABLE! Pick 1 → gain +2.",
    },
    {
      bitIndex: 0,
      queryBit: 1,
      desiredBit: 0,
      available: [0, 1],
      pickedBit: 0,
      xorContribution: 1,
      cumulativeXor: 7,
      decision: "Bit 0 (weight 2⁰ = 1): Query bit is 1. Prefer opposite bit 0. Branch '0' is AVAILABLE! Pick 0 → gain +1. Max XOR is 7!",
    },
  ];

  const state = steps[currentStep];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <h4 className="font-mono text-sm font-bold text-slate-900">
            Interactive Binary Trie: Maximum XOR Bit-Matching Traversal
          </h4>
          <p className="text-xs text-slate-500 font-sans mt-0.5">
            Key principle: To maximize XOR, greedily choose the opposite bit (0 ⊕ 1 = 1) at the highest significant bit.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.max(c - 1, 0))}
            disabled={currentStep === 0}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-semibold disabled:opacity-40"
          >
            ← Previous Bit
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep((c) => Math.min(c + 1, steps.length - 1))}
            disabled={currentStep >= steps.length - 1}
            className="cursor-pointer px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-mono font-semibold disabled:opacity-40"
          >
            Next Bit →
          </button>
          <button
            type="button"
            onClick={() => setCurrentStep(0)}
            className="cursor-pointer px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-mono font-semibold"
          >
            Reset ↻
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono">
        <div>
          <span className="text-slate-500 block text-[10px]">QUERY NUMBER:</span>
          <span className="font-bold text-slate-900">
            {queryVal} (binary: {queryBits.join("")})
          </span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">CURRENT BIT:</span>
          <span className="font-bold text-blue-700">
            Bit {state.bitIndex} (Weight 2^{state.bitIndex} = {Math.pow(2, state.bitIndex)})
          </span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">GREEDY CHOICE:</span>
          <span className="font-bold text-emerald-700">
            Pick bit {state.pickedBit} (Opposite of {state.queryBit})
          </span>
        </div>
        <div>
          <span className="text-slate-500 block text-[10px]">CUMULATIVE XOR:</span>
          <span className="font-bold text-purple-700 text-base">{state.cumulativeXor}</span>
        </div>
      </div>

      <div className="p-3 mb-4 rounded-xl bg-blue-50/60 border border-blue-200 text-xs font-mono text-blue-950">
        <strong>Step Decision:</strong> {state.decision}
      </div>

      {/* Bit Steps Table */}
      <div className="grid grid-cols-3 gap-3 font-mono text-xs text-center">
        {steps.map((st, i) => (
          <div
            key={i}
            className={`p-3 rounded-xl border ${
              currentStep === i ? "border-blue-500 bg-blue-50 text-blue-950 ring-2 ring-blue-300 font-bold" : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            <div className="text-[10px] text-slate-500 mb-1">Position Bit {st.bitIndex}</div>
            <div className="text-sm font-bold">Query Bit: {st.queryBit}</div>
            <div className="text-emerald-700 mt-1">Opposite Bit: {st.pickedBit} ✓</div>
            <div className="text-[11px] text-purple-700 mt-0.5">XOR Val: {st.cumulativeXor}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   4. C++ PRODUCTION IMPLEMENTATIONS (EDUCATIONAL EDITORIAL CODE)
   ========================================================================= */
const TRIE_CLASS_CPP = `#include <iostream>
#include <vector>
#include <string>
using namespace std;

class TrieNode {
public:
    TrieNode* children[26];
    bool isEndOfWord;

    TrieNode() {
        isEndOfWord = false;
        for (int i = 0; i < 26; ++i) {
            children[i] = nullptr;
        }
    }
};

class Trie {
private:
    TrieNode* root;

public:
    Trie() {
        root = new TrieNode();
    }

    // Inserts a word into the Trie - O(L) Time, O(L) Space
    void insert(const string& word) {
        TrieNode* curr = root;
        for (char ch : word) {
            int idx = ch - 'a';
            if (curr->children[idx] == nullptr) {
                curr->children[idx] = new TrieNode();
            }
            curr = curr->children[idx];
        }
        curr->isEndOfWord = true;
    }

    // Returns true if the word is in the Trie - O(L) Time, O(1) Space
    bool search(const string& word) {
        TrieNode* curr = root;
        for (char ch : word) {
            int idx = ch - 'a';
            if (curr->children[idx] == nullptr) return false;
            curr = curr->children[idx];
        }
        return curr != nullptr && curr->isEndOfWord;
    }

    // Returns true if there is any word starting with the prefix - O(L) Time
    bool startsWith(const string& prefix) {
        TrieNode* curr = root;
        for (char ch : prefix) {
            int idx = ch - 'a';
            if (curr->children[idx] == nullptr) return false;
            curr = curr->children[idx];
        }
        return curr != nullptr;
    }
};`;

const TRIE_DELETE_CPP = `#include <iostream>
#include <string>
using namespace std;

// Recursive Trie Deletion with memory pruning
bool deleteHelper(TrieNode* curr, const string& word, int depth) {
    if (!curr) return false;

    // Base Case: Reached the last character
    if (depth == word.size()) {
        if (!curr->isEndOfWord) return false; // Word does not exist
        curr->isEndOfWord = false; // Unmark terminal

        // If node has no other children, it can be pruned
        for (int i = 0; i < 26; ++i) {
            if (curr->children[i] != nullptr) return false;
        }
        return true;
    }

    int idx = word[depth] - 'a';
    bool shouldDeleteChild = deleteHelper(curr->children[idx], word, depth + 1);

    if (shouldDeleteChild) {
        delete curr->children[idx];
        curr->children[idx] = nullptr;

        // Prune current node only if it is not terminal and has no remaining children
        if (!curr->isEndOfWord) {
            for (int i = 0; i < 26; ++i) {
                if (curr->children[i] != nullptr) return false;
            }
            return true;
        }
    }
    return false;
}`;

const TRIE_AUTOCOMPLETE_CPP = `#include <iostream>
#include <vector>
#include <string>
using namespace std;

// DFS to collect all words in subtree rooted at curr
void dfsCollect(TrieNode* curr, string currentWord, vector<string>& results) {
    if (!curr) return;
    if (curr->isEndOfWord) {
        results.push_back(currentWord);
    }
    for (int i = 0; i < 26; ++i) {
        if (curr->children[i]) {
            char ch = 'a' + i;
            dfsCollect(curr->children[i], currentWord + ch, results);
        }
    }
}

vector<string> autocomplete(TrieNode* root, const string& prefix) {
    TrieNode* curr = root;
    for (char ch : prefix) {
        int idx = ch - 'a';
        if (!curr->children[idx]) return {}; // No words match prefix
        curr = curr->children[idx];
    }
    vector<string> results;
    dfsCollect(curr, prefix, results);
    return results;
}`;

const BINARY_TRIE_MAX_XOR_CPP = `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct BinaryTrieNode {
    BinaryTrieNode* children[2]; // children[0] and children[1]
    BinaryTrieNode() {
        children[0] = children[1] = nullptr;
    }
};

class BinaryTrie {
private:
    BinaryTrieNode* root;
public:
    BinaryTrie() { root = new BinaryTrieNode(); }

    void insert(int num) {
        BinaryTrieNode* curr = root;
        for (int i = 31; i >= 0; --i) {
            int bit = (num >> i) & 1;
            if (!curr->children[bit]) {
                curr->children[bit] = new BinaryTrieNode();
            }
            curr = curr->children[bit];
        }
    }

    int findMaxXOR(int num) {
        BinaryTrieNode* curr = root;
        int maxXor = 0;
        for (int i = 31; i >= 0; --i) {
            int bit = (num >> i) & 1;
            int oppositeBit = 1 - bit;

            // Greedily choose opposite bit to maximize XOR sum
            if (curr->children[oppositeBit]) {
                maxXor |= (1 << i);
                curr = curr->children[oppositeBit];
            } else {
                curr = curr->children[bit];
            }
        }
        return maxXor;
    }
};`;

/* =========================================================================
   5. QUIZ QUESTIONS (EXACTLY 25 QUESTIONS)
   ========================================================================= */
const QUIZ_QUESTIONS = [
  {
    question: "What is the primary motivation for using a Trie instead of a Hash Table?",
    options: [
      "Efficient prefix-based operations, lexicographical traversal, and autocomplete",
      "Trie always uses less memory than a hash table",
      "Trie has O(1) worst-case time complexity regardless of word length",
      "Trie stores integers natively without bit operations",
    ],
    answer: "Efficient prefix-based operations, lexicographical traversal, and autocomplete",
    explanation:
      "Hash tables compute an arbitrary hash that destroys prefix relationships. Tries preserve character sequences, enabling efficient prefix matching, autocomplete, and dictionary sorting.",
  },
  {
    question: "What does the root node of a standard Trie store?",
    options: [
      "An empty character (null character) with pointers to starting letters",
      "The first word inserted into the Trie",
      "The total number of words in the Trie",
      "A hash code of the entire vocabulary",
    ],
    answer: "An empty character (null character) with pointers to starting letters",
    explanation:
      "The root node represents the empty prefix (\"\") and serves as the universal entry point, holding child references for each potential starting letter.",
  },
  {
    question: "Why is an 'isEndOfWord' (terminal) boolean flag required in every Trie node?",
    options: [
      "To distinguish complete inserted words from intermediate prefixes of other words",
      "To prevent memory leaks during garbage collection",
      "To record the character count of the branch",
      "To enable bidirectional traversal back to root",
    ],
    answer: "To distinguish complete inserted words from intermediate prefixes of other words",
    explanation:
      "If 'apple' is in the Trie, nodes for 'a', 'p', 'p' exist. Without a terminal flag, searching for 'app' would incorrectly report true even if 'app' was never inserted.",
  },
  {
    question: "What is the time complexity to insert a word of length L into a Trie with alphabet size Σ?",
    options: ["O(L)", "O(L · log Σ)", "O(L²)", "O(Σ)"],
    answer: "O(L)",
    explanation:
      "Insertion iterates over each character of the word once. With a fixed array of size Σ, indexing takes O(1) time per character, yielding O(L) overall runtime.",
  },
  {
    question: "What is the time complexity to search for a word of length L in a Trie?",
    options: ["O(L)", "O(n · L)", "O(log n)", "O(L²)"],
    answer: "O(L)",
    explanation:
      "Search follows the character path down the tree up to depth L, taking O(1) per step. It is independent of the total number of words n in the Trie.",
  },
  {
    question: "How does 'startsWith(prefix)' differ from 'search(word)' in a standard Trie implementation?",
    options: [
      "startsWith does not require isEndOfWord == true at the final node",
      "startsWith traverses the tree in reverse order",
      "startsWith runs in O(1) time instead of O(L)",
      "startsWith uses a min-heap instead of child pointers",
    ],
    answer: "startsWith does not require isEndOfWord == true at the final node",
    explanation:
      "Both traverse the character path down to length L. 'search' requires isEndOfWord == true, whereas 'startsWith' returns true as long as the path exists.",
  },
  {
    question: "When deleting word 'APP' from a Trie that also contains 'APPLE', what must happen?",
    options: [
      "Only unmark isEndOfWord = false on the second 'P'; do not delete any child nodes",
      "Delete all nodes from root down to the second 'P'",
      "Delete the entire tree and reinsert 'APPLE'",
      "Rename the node for 'L' to 'P'",
    ],
    answer: "Only unmark isEndOfWord = false on the second 'P'; do not delete any child nodes",
    explanation:
      "Because 'APP' is a prefix of 'APPLE', deleting 'P' or its ancestors would destroy 'APPLE'. We simply unmark the terminal flag on 'P'.",
  },
  {
    question: "When deleting a word that has an isolated, unique branch in the Trie, what is the correct action?",
    options: [
      "Prune unused nodes from bottom up until reaching a node that is terminal or has other children",
      "Leave all nodes allocated to avoid pointer manipulation",
      "Delete only the root node",
      "Clear the entire Trie memory",
    ],
    answer: "Prune unused nodes from bottom up until reaching a node that is terminal or has other children",
    explanation:
      "Bottom-up recursive pruning deallocates nodes that are no longer part of any other stored word, reclaiming memory without corrupting shared ancestors.",
  },
  {
    question: "What is the worst-case space complexity of a Trie storing n words of maximum length L over an alphabet of size Σ?",
    options: ["O(n · L · Σ)", "O(n + L)", "O(n²)", "O(Σ)"],
    answer: "O(n · L · Σ)",
    explanation:
      "In the worst case (no shared prefixes), there are up to n · L nodes, with each node allocating an array of size Σ for its child pointers.",
  },
  {
    question: "How does a Compressed Trie (Radix Tree) reduce space consumption?",
    options: [
      "By merging chains of single-child non-terminal nodes into a single edge holding multiple characters",
      "By converting all strings to 32-bit integers",
      "By storing only the first and last letters of every word",
      "By using lossy data compression",
    ],
    answer: "By merging chains of single-child non-terminal nodes into a single edge holding multiple characters",
    explanation:
      "Radix trees compress non-branching linear paths (e.g. 't' -> 'e' -> 's' -> 't') into a single edge string 'test', reducing total nodes to at most 2n.",
  },
  {
    question: "How are all words stored in a Trie reconstructed in lexicographical (alphabetical) order?",
    options: [
      "By performing a Depth-First Search (DFS) visiting children from 'a' through 'z'",
      "By running Breadth-First Search (BFS)",
      "By querying the root hash map",
      "By sorting the terminal nodes in O(n log n)",
    ],
    answer: "By performing a Depth-First Search (DFS) visiting children from 'a' through 'z'",
    explanation:
      "A pre-order DFS traversing children in alphabetical order naturally visits words in lexicographical sequence.",
  },
  {
    question: "In Autocomplete, how are suggestions collected after finding the prefix node?",
    options: [
      "Run DFS from the prefix node to collect all reachable terminal nodes in its subtree",
      "Restart search from the root for each possible dictionary word",
      "Sort all stored words by edit distance",
      "Re-insert the prefix into a priority queue",
    ],
    answer: "Run DFS from the prefix node to collect all reachable terminal nodes in its subtree",
    explanation:
      "Once at the prefix node, all complete words in its downward subtree share that exact prefix and can be collected via DFS.",
  },
  {
    question: "What is a Binary Trie?",
    options: [
      "A Trie where every node has at most two children, representing bits 0 and 1",
      "A Trie stored in a binary file format",
      "A Binary Search Tree containing strings",
      "A Trie where each node stores a binary checksum",
    ],
    answer: "A Trie where every node has at most two children, representing bits 0 and 1",
    explanation:
      "A Binary Trie stores fixed-width binary representations of numbers (e.g., 32-bit integers), branching on bit 0 or bit 1 at each level.",
  },
  {
    question: "How does a Binary Trie find the maximum XOR pair in an array of numbers in O(n · 32) time?",
    options: [
      "For each number, it greedily chooses the opposite bit (1-bit) at each level to maximize the power-of-two contribution",
      "It compares all n² pairs directly",
      "It performs bitwise AND on all elements",
      "It sorts the array in descending order",
    ],
    answer: "For each number, it greedily chooses the opposite bit (1-bit) at each level to maximize the power-of-two contribution",
    explanation:
      "Since 1 ⊕ 0 = 1, greedily picking the opposite bit at high-order bits guarantees maximizing the highest power-of-two XOR value.",
  },
  {
    question: "In Wildcard Search (e.g. LeetCode #211), how is the dot '.' character handled in a Trie?",
    options: [
      "By recursively branching into all non-null children at that node",
      "By skipping the dot and checking the next character",
      "By returning false immediately",
      "By treating the dot as ASCII character 46 only",
    ],
    answer: "By recursively branching into all non-null children at that node",
    explanation:
      "A wildcard '.' can match any character, so the search must explore all available non-null children at that depth.",
  },
  {
    question: "How does using a Trie optimize backtracking in the 'Word Search II' grid problem (LeetCode #212)?",
    options: [
      "It prunes grid DFS paths immediately as soon as the current letter sequence is not a valid prefix in the Trie",
      "It replaces the grid with an adjacency list",
      "It eliminates the need for 2D matrix traversal",
      "It computes the optimal path in O(1) time",
    ],
    answer: "It prunes grid DFS paths immediately as soon as the current letter sequence is not a valid prefix in the Trie",
    explanation:
      "Instead of searching every dictionary word separately, a single grid DFS steps through the Trie, pruning fruitless branches the moment `startsWith` fails.",
  },
  {
    question: "What is a major disadvantage of using an array 'children[26]' in every TrieNode?",
    options: [
      "High memory overhead and wasted space when the vocabulary is sparse",
      "Slow lookup time compared to linked lists",
      "Inability to handle lowercase English letters",
      "Recursive stack overflow on small inputs",
    ],
    answer: "High memory overhead and wasted space when the vocabulary is sparse",
    explanation:
      "Each node allocates 26 pointers (often 208 bytes on 64-bit systems) even if it only has 1 child, leading to significant memory waste in sparse trees.",
  },
  {
    question: "What alternative child representation reduces memory overhead for sparse Trie nodes?",
    options: [
      "std::unordered_map<char, TrieNode*> or dynamic vector of pairs",
      "A static 1D array of size 1000",
      "A single pointer pointing to root",
      "A global string variable",
    ],
    answer: "std::unordered_map<char, TrieNode*> or dynamic vector of pairs",
    explanation:
      "Using a hash map or dynamic list stores only active child branches, eliminating wasted null pointer memory at the cost of a slight hash lookup overhead.",
  },
  {
    question: "What is a Ternary Search Tree (TST)?",
    options: [
      "A tree combining BST ordering with Trie prefix structure having left, equal, and right pointers",
      "A Trie with exactly 3 fixed children",
      "A 3D spatial search data structure",
      "A Trie optimized for base-3 trinary numbers",
    ],
    answer: "A tree combining BST ordering with Trie prefix structure having left, equal, and right pointers",
    explanation:
      "A TST combines the time efficiency of Tries with the space efficiency of binary search trees, branching on '<', '==', and '>' for each character.",
  },
  {
    question: "Why can a standard Trie be safely used in IP routing (Longest Prefix Match)?",
    options: [
      "Binary Tries naturally match variable-length subnet masks bit by bit",
      "IP addresses cannot be hashed",
      "Routers do not support memory pointers",
      "IP packets are stored in ASCII format",
    ],
    answer: "Binary Tries naturally match variable-length subnet masks bit by bit",
    explanation:
      "Subnet masks represent binary prefixes (e.g. /24). Traversing a Binary Trie down to the deepest matching terminal gives the longest prefix route.",
  },
  {
    question: "What happens if you delete a raw pointer Trie without an explicit destructor in C++?",
    options: [
      "A massive memory leak occurs because heap-allocated child nodes are never freed",
      "The operating system automatically reclaims the memory on function return",
      "A segmentation fault occurs at compile time",
      "The tree becomes compressed automatically",
    ],
    answer: "A massive memory leak occurs because heap-allocated child nodes are never freed",
    explanation:
      "Every `new TrieNode()` resides on the heap. A recursive post-order destructor is required to delete children before deleting the parent.",
  },
  {
    question: "In the 'Replace Words' problem (LeetCode #648), how is a sentence processed with a Trie?",
    options: [
      "Insert roots into Trie; for each word in sentence, replace with the shortest matching prefix found",
      "Reverse every word in the sentence",
      "Sort the sentence words alphabetically",
      "Use Binary Trie XOR operations",
    ],
    answer: "Insert roots into Trie; for each word in sentence, replace with the shortest matching prefix found",
    explanation:
      "Walking each word character by character down the root-dictionary Trie finds the shortest root prefix as soon as the first `isEndOfWord == true` is hit.",
  },
  {
    question: "What is the difference between a Trie and a Suffix Tree?",
    options: [
      "A Suffix Tree is a compressed Trie containing all suffixes of a given string",
      "A Suffix Tree can only store palindromes",
      "A Trie cannot store lowercase letters",
      "A Suffix Tree requires O(2ⁿ) construction time",
    ],
    answer: "A Suffix Tree is a compressed Trie containing all suffixes of a given string",
    explanation:
      "A Suffix Tree encodes all n suffixes of a string S in a compressed Trie, enabling O(m) substring search using Ukkonen's algorithm.",
  },
  {
    question: "Why does searching a word in a Trie take O(L) instead of O(L · log n) as in a Balanced BST?",
    options: [
      "Trie character indexing takes O(1) per letter, independent of how many words n exist in the dataset",
      "Balanced BSTs cannot store strings",
      "Tries sort words during insertion",
      "Trie search uses bitwise parallelism",
    ],
    answer: "Trie character indexing takes O(1) per letter, independent of how many words n exist in the dataset",
    explanation:
      "In a BST, comparing strings takes O(L · log n). In a Trie, each character transition is O(1), making total lookup strictly bounded by word length L.",
  },
  {
    question: "As the final topic of AlgoForge, what fundamental design role does Trie complete?",
    options: [
      "Prefix-based string and bit-level retrieval, bridging trees with string algorithms and bitwise optimization",
      "It replaces relational database management systems",
      "It proves that all graph problems are NP-complete",
      "It eliminates the need for sorting algorithms",
    ],
    answer: "Prefix-based string and bit-level retrieval, bridging trees with string algorithms and bitwise optimization",
    explanation:
      "Tries complete the technical interview curriculum by providing the definitive solution for prefix search, dictionary indexing, and bitwise optimization.",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = QUIZ_QUESTIONS[current];

  const handleSelect = (opt) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === q.answer) setScore((prev) => prev + 1);
  };

  const handleNext = () => {
    if (current + 1 < QUIZ_QUESTIONS.length) {
      setCurrent((prev) => prev + 1);
      setSelected(null);
    } else {
      setDone(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    const color = pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-800" : "text-red-700";
    const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖";
    return (
      <div className="text-center py-8 sm:py-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="text-4xl sm:text-5xl mb-3">{emoji}</div>
        <SectionMarker>TEST COMPLETE</SectionMarker>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2 font-mono">
          Quiz Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 font-mono ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {QUIZ_QUESTIONS.length} correct answers
        </p>
        {pct < 80 && (
          <p className="text-slate-700 mb-6 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
            Review the sections above and retake the quiz — aim for 80%+ to master Trie data structures!
          </p>
        )}
        <button
          type="button"
          onClick={handleRestart}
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
            style={{ width: `${((current + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-700 text-xs whitespace-nowrap font-mono font-semibold">
          {current + 1} / {QUIZ_QUESTIONS.length}
        </span>
      </div>

      <div className="flex items-center justify-between mb-2">
        <p className="text-xs text-blue-700 font-bold tracking-wider uppercase font-mono">
          QUESTION {current + 1}
        </p>
        <span className="text-xs font-mono font-semibold text-slate-500">
          Score: {score} / {QUIZ_QUESTIONS.length}
        </span>
      </div>

      <h3 className="text-base sm:text-lg lg:text-xl text-slate-900 mb-5 leading-relaxed font-bold">
        {q.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        {q.options.map((opt, i) => {
          let style = "border-slate-200 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50/40";
          let badgeStyle = "border-slate-300 bg-slate-100 text-slate-700";

          if (selected !== null) {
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
              onClick={() => handleSelect(opt)}
              disabled={selected !== null}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 text-xs sm:text-sm font-medium min-h-[50px] ${style} ${selected === null ? "cursor-pointer" : "cursor-default"}`}
            >
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono transition-colors ${badgeStyle}`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1 leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 mb-5 font-mono text-xs leading-relaxed">
          <p className="text-slate-800">
            <span className={`font-bold mr-2 ${selected === q.answer ? "text-emerald-700" : "text-red-700"}`}>
              {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
            </span>
            {q.explanation}
          </p>
        </div>
      )}

      {selected !== null && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleNext}
            className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
          >
            <span>{current + 1 < QUIZ_QUESTIONS.length ? "Next Question →" : "See Results"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   6. TOP INTERVIEW QUESTIONS (ACCORDION)
   ========================================================================= */
const INTERVIEW_QUESTIONS = [
  {
    num: 1,
    title: "What is a Trie and what are its primary advantages over a Hash Table?",
    answer:
      "A Trie (Prefix Tree) stores strings in an ordered tree structure where common prefixes share the same path. Advantages over Hash Tables include: (1) True O(L) lookup without collision degradation, (2) Native support for prefix queries ('starts with'), (3) Natural autocomplete exploration, and (4) Lexicographically sorted output through DFS.",
  },
  {
    num: 2,
    title: "Why does each Trie node require an 'isEndOfWord' boolean flag?",
    answer:
      "Because a complete word can be a prefix of another word (e.g. 'app' inside 'apple'). The flag differentiates nodes that represent complete inserted words from intermediate character nodes that merely facilitate longer descendants.",
  },
  {
    num: 3,
    title: "How does Trie deletion work without breaking shared words?",
    answer:
      "Trie deletion operates bottom-up recursively: (1) Find the target word node, (2) Set isEndOfWord = false, (3) Check if the node has any remaining children. If it has children or is still marked terminal, stop. Otherwise, delete the node and backtrack to its parent, pruning only unshared nodes.",
  },
  {
    num: 4,
    title: "What is a Radix Tree (Compressed Trie) and what problem does it solve?",
    answer:
      "Standard Tries suffer from memory bloat due to long chains of single-child nodes. A Radix Tree compresses every chain of nodes with single children into a single composite edge (e.g. 't' -> 'e' -> 's' -> 't' becomes edge 'test'), guaranteeing at most 2n nodes for n words.",
  },
  {
    num: 5,
    title: "How does a Binary Trie solve the Maximum XOR problem in O(n · 32)?",
    answer:
      "Insert all 32-bit integer binary representations into a Binary Trie (branching 0 or 1). For any query number, traverse from bit 31 down to 0, greedily attempting to walk the opposite bit (1 - bit). Because 1 ⊕ 0 = 1, taking the opposite bit guarantees maximizing the current power-of-two contribution.",
  },
  {
    num: 6,
    title: "How does a Trie accelerate Word Search II (LeetCode #212)?",
    answer:
      "Instead of running a separate matrix DFS for all k dictionary words, we insert the dictionary into a Trie. A single matrix DFS walks both the grid and the Trie simultaneously. If the current path doesn't match any prefix in the Trie, the grid branch is pruned immediately.",
  },
  {
    num: 7,
    title: "Compare Trie vs. Binary Search Tree (BST) for string storage.",
    answer:
      "In a BST, string comparisons take O(L) per node, making search O(L · log n). In a Trie, character indexing is O(1) per letter, giving strictly O(L) lookup independent of dataset size n. Tries also support prefix queries that BSTs cannot efficiently satisfy.",
  },
  {
    num: 8,
    title: "How do you implement autocomplete using a Trie?",
    answer:
      "First, traverse the Trie character by character matching the prefix string. If the prefix does not exist, return an empty list. If found, run a Depth-First Search (DFS) from that prefix node to collect all reachable descendants that have isEndOfWord == true.",
  },
  {
    num: 9,
    title: "What are the trade-offs of using `TrieNode* children[26]` vs `unordered_map`?",
    answer:
      "A fixed array `children[26]` provides the fastest O(1) pointer arithmetic with zero hash overhead, but consumes 26 pointers (~208 bytes) per node even if only 1 child exists. `unordered_map` allocates memory dynamically per active child, saving space on sparse alphabets at the cost of hash computation.",
  },
  {
    num: 10,
    title: "How is a Trie node deallocated safely in C++ without memory leaks?",
    answer:
      "Because Trie nodes are dynamically allocated on the heap using `new`, the Trie class destructor must execute a recursive post-order traversal: recursively delete all non-null children first, then `delete` the current node.",
  },
];

/* =========================================================================
   7. LEETCODE PROBLEMS
   ========================================================================= */
const LEETCODE_DATA = [
  { num: 208, title: "Implement Trie (Prefix Tree)", diff: "Medium", tag: "Design", slug: "implement-trie-prefix-tree" },
  { num: 211, title: "Design Add and Search Words Data Structure", diff: "Medium", tag: "Wildcard Search", slug: "design-add-and-search-words-data-structure" },
  { num: 212, title: "Word Search II", diff: "Hard", tag: "Trie + DFS Backtrack", slug: "word-search-ii" },
  { num: 421, title: "Maximum XOR of Two Numbers in an Array", diff: "Medium", tag: "Binary Trie", slug: "maximum-xor-of-two-numbers-in-an-array" },
  { num: 648, title: "Replace Words", diff: "Medium", tag: "Prefix Matching", slug: "replace-words" },
  { num: 677, title: "Map Sum Pairs", diff: "Medium", tag: "Prefix Sum", slug: "map-sum-pairs" },
  { num: 1268, title: "Search Suggestions System", diff: "Medium", tag: "Autocomplete", slug: "search-suggestions-system" },
  { num: 14, title: "Longest Common Prefix", diff: "Easy", tag: "String Prefix", slug: "longest-common-prefix" },
];

/* =========================================================================
   8. QUICK REVISION CHEATSHEET DATA
   ========================================================================= */
const REVISION_DATA = [
  "Trie = Prefix Tree — stores words character by character; shared prefixes share the exact same tree path.",
  "Node Anatomy: (1) children[26] array or map, and (2) isEndOfWord boolean terminal marker.",
  "Root Node: Empty string universal entry point; children array points to words' first characters.",
  "Insert O(L): Follow or create character nodes down to depth L; mark terminal on final node.",
  "Search O(L): Follow character path; returns true ONLY if path exists AND isEndOfWord == true.",
  "StartsWith O(L): Follows path down to prefix end; returns true as long as path exists (terminal flag ignored).",
  "Delete O(L): Unmark terminal. Prune unused nodes bottom-up without deleting shared ancestor branches.",
  "Autocomplete: Traverse to prefix node, then run DFS on downward subtree to collect all terminal descendants.",
  "Binary Trie: Branches on bits 0 and 1. Solves Maximum XOR by greedily choosing the opposite bit (1 - bit).",
  "Word Search II: Speeds up 2D matrix backtracking by pruning DFS paths that do not form valid Trie prefixes.",
  "Memory Trade-off: children[26] gives fast O(1) lookups but allocates 208 bytes/node; use hash map for sparse trees.",
  "Final Curriculum Milestone: Trie completes the AlgoForge tree, string, and bitwise optimization curriculum!",
];

/* =========================================================================
   9. JUMP TO SECTION NAVIGATION LINKS
   ========================================================================= */
const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Terminology", "#terminology"],
  ["Node Design", "#node-design"],
  ["Trie Visualizer", "#trie-vis"],
  ["Insertion", "#insertion"],
  ["Search", "#search"],
  ["Prefix Search", "#prefix-search"],
  ["Autocomplete", "#autocomplete"],
  ["Deletion & Pruning", "#delete"],
  ["Trie Traversal", "#traversal"],
  ["Trie vs Hashing", "#trie-vs-hashing"],
  ["Trie vs BST", "#trie-vs-bst"],
  ["Complexity", "#complexity"],
  ["Trie Variants", "#variants"],
  ["Binary Trie & Max XOR", "#binary-trie"],
  ["Applications", "#applications"],
  ["Common Mistakes", "#common-mistakes"],
  ["C++ Implementation", "#cpp-code"],
  ["Quiz", "#quiz"],
  ["Interview Questions", "#interview"],
  ["LeetCode Problems", "#leetcode"],
  ["Quick Revision", "#revision"],
];

/* =========================================================================
   10. MAIN COMPONENT: TRIE MODULE (FINAL TOPIC)
   ========================================================================= */
export default function Trie() {
  const navigate = useNavigate();
  const [openQIds, setOpenQIds] = useState(new Set(["q-1"]));

  const toggleQuestion = (id) => {
    setOpenQIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── TOP HERO SECTION ── */}
        <header className="mb-10 sm:mb-16">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-700 uppercase tracking-widest">
              <span>FINAL TOPIC (21/21)</span>
              <span>•</span>
              <span>PREFIX TREES & BITWISE RETRIEVAL</span>
            </div>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 21
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Trie (Prefix Tree)
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-4xl leading-relaxed font-sans">
            A Trie is a specialized tree-based data structure designed for ultra-fast retrieval of keys
            in datasets of strings. By exploiting shared character prefixes across words, Tries enable
            blazing-fast prefix queries, autocomplete engines, dictionary lookups, and bitwise Maximum
            XOR calculations.
          </p>

          <div className="flex flex-wrap gap-2.5 mt-5">
            <Badge color="blue">O(L) Word Retrieval</Badge>
            <Badge color="green">Prefix Autocomplete</Badge>
            <Badge color="purple">Binary Bitwise Trie</Badge>
            <Badge color="amber">Final Curriculum Topic 🏆</Badge>
          </div>

          {/* Quick Jump Navigation */}
          <nav className="w-full pt-4 border-t border-slate-200 mt-6">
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

        {/* ── 01. WHAT IS A TRIE? ── */}
        <Section id="overview">
          <SectionTitle marker="01. CONCEPTUAL FOUNDATION">
            What is a Trie?
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              The name <strong>Trie</strong> comes from the word re<strong>trie</strong>val, though it is
              most commonly pronounced like "try". It is an ordered tree data structure used to store a
              dynamic set of strings where the keys are usually strings.
            </p>
            <p>
              Unlike a binary search tree, no single node in the tree stores the complete key associated
              with that node. Instead, its position in the tree defines what key it is associated with. All
              the descendants of a node have a common prefix of the string associated with that node, and
              the root is associated with the empty string.
            </p>

            <div className="my-5 p-4 rounded-xl border border-slate-200 bg-white font-mono text-xs sm:text-sm text-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
              <span className="font-bold text-blue-700">Words Stored</span>
              <span>→</span>
              <span className="font-bold text-emerald-700">Decompose into Characters</span>
              <span>→</span>
              <span className="font-bold text-purple-700">Share Common Prefix Edges</span>
              <span>→</span>
              <span className="font-bold text-amber-800">Mark Terminal End-of-Word</span>
              <span>→</span>
              <span className="font-bold text-rose-700">O(L) Deterministic Search</span>
            </div>
          </div>
        </Section>

        {/* ── 02. TERMINOLOGY ── */}
        <Section id="terminology">
          <SectionTitle marker="02. ANATOMY & GLOSSARY">
            Trie Terminology
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-blue-700 block mb-1">Root Node</span>
                The universal starting point representing the empty string (""). Has no character label.
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-emerald-700 block mb-1">Character Edge</span>
                A transition from parent to child representing a specific character (e.g. 'c' - 'a' = index 2).
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-purple-700 block mb-1">Terminal Flag (isEnd)</span>
                A boolean indicating that a complete valid dictionary word terminates at this node.
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-amber-800 block mb-1">Prefix Path</span>
                The sequence of characters encountered when traversing from root down to any node.
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-rose-700 block mb-1">Depth / Level</span>
                The length of the prefix represented by that node (Root is depth 0).
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-slate-700 block mb-1">Subtree</span>
                All descendants of a node, representing all words that share the node's prefix.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 03. NODE DESIGN ── */}
        <Section id="node-design">
          <SectionTitle marker="03. DATA STRUCTURE ARCHITECTURE">
            Trie Node Design
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              For standard lowercase English strings, each node holds an array of 26 pointers and a boolean flag:
            </p>
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs leading-relaxed">
              <span className="text-blue-700 font-bold">struct TrieNode &#123;</span><br />
              &nbsp;&nbsp;TrieNode* children[26]; <span className="text-slate-500">// Index = ch - 'a' (0 for 'a', 25 for 'z')</span><br />
              &nbsp;&nbsp;bool isEndOfWord; <span className="text-slate-500">// true if an inserted word terminates here</span><br />
              <span className="text-blue-700">&#125;;</span>
            </div>
            <TipBox title="Why Words Can Be Prefixes of Other Words">
              Notice how the word <code>"app"</code> is an exact prefix of <code>"apple"</code>. In the
              Trie, the node representing the second 'p' has <code>isEndOfWord = true</code> (so searching
              for "app" returns true), but it ALSO contains a non-null pointer for <code>children['l' - 'a']</code> leading to "apple".
            </TipBox>
          </div>
        </Section>

        {/* ── 04. INTERACTIVE TRIE SIMULATOR ── */}
        <Section id="trie-vis">
          <SectionTitle marker="04. INTERACTIVE SIMULATION">
            Interactive Trie Tree Visualizer
          </SectionTitle>
          <TrieSimulator />
        </Section>

        {/* ── 05. INSERTION ── */}
        <Section id="insertion">
          <SectionTitle marker="05. CORE OPERATION 1">
            Trie Insertion
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Insertion walks through the word character by character starting from the root:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 font-sans">
              <li>Initialize pointer <code>curr = root</code>.</li>
              <li>For each character <code>ch</code> in the word, compute index <code>idx = ch - 'a'</code>.</li>
              <li>If <code>curr-&gt;children[idx]</code> is null, allocate a new <code>TrieNode</code>.</li>
              <li>Advance <code>curr = curr-&gt;children[idx]</code>.</li>
              <li>After all characters are processed, set <code>curr-&gt;isEndOfWord = true</code>.</li>
            </ol>
            <p>
              Shared prefixes (like "ca" in "cat" and "car") are traversed without allocating new nodes;
              only diverging suffixes cause new branches.
            </p>
          </div>
        </Section>

        {/* ── 06. SEARCH ── */}
        <Section id="search">
          <SectionTitle marker="06. CORE OPERATION 2">
            Exact Word Search
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Searching for a word verifies that the entire character path exists AND terminates as an inserted word:
            </p>
            <WarningBox title="Critical Search Rule">
              Simply reaching the end of the character path without hitting a null pointer is NOT enough!
              You must also verify <code>curr-&gt;isEndOfWord == true</code>. If the flag is false, the query
              is merely a prefix of some longer stored word, not a word in the dictionary.
            </WarningBox>
          </div>
        </Section>

        {/* ── 07. PREFIX SEARCH ── */}
        <Section id="prefix-search">
          <SectionTitle marker="07. CORE OPERATION 3">
            Prefix Search (startsWith)
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Prefix search answers: <em>"Does any word in the dictionary begin with this prefix?"</em>
            </p>
            <p>
              It follows the exact same traversal path as search, but completely ignores the terminal flag.
              If the traversal successfully steps through all characters of the prefix without encountering
              a null pointer, it returns <code>true</code> immediately.
            </p>
          </div>
        </Section>

        {/* ── 08. AUTOCOMPLETE ── */}
        <Section id="autocomplete">
          <SectionTitle marker="08. REAL-WORLD APPLICATION">
            Autocomplete & Subtree Traversal
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Search engines and IDE autocomplete engines utilize Tries for instantaneous suggestions:
            </p>
            <div className="p-4 rounded-xl border border-slate-200 bg-white font-mono text-xs text-slate-800 space-y-1">
              <div>1. Step down Trie matching user input prefix (e.g. "ap").</div>
              <div>2. If prefix path exists, freeze pointer at the prefix node.</div>
              <div>3. Launch DFS from that node to harvest all descendant terminal nodes.</div>
              <div>4. Return list of suggestions sorted lexicographically or by popularity weight.</div>
            </div>
            <AutocompleteVisualizer />
          </div>
        </Section>

        {/* ── 09. DELETION & PRUNING ── */}
        <Section id="delete">
          <SectionTitle marker="09. CORE OPERATION 4">
            Trie Deletion & Memory Pruning
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Deletion is the most nuanced Trie operation because nodes may be shared across multiple words:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-3 font-mono text-xs">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-blue-700 block mb-1">Case 1: Word is Prefix of Another</span>
                Deleting "app" when "apple" exists: Unmark <code>isEndOfWord = false</code> only. Do NOT prune.
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-emerald-700 block mb-1">Case 2: Unique Branch</span>
                Deleting "dog" when no other word shares any letters: Prune all 3 nodes back up to root.
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-purple-700 block mb-1">Case 3: Shared Prefix</span>
                Deleting "card" when "car" exists: Prune only node 'd'; preserve 'c'-'a'-'r' for "car".
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
                <span className="font-bold text-rose-700 block mb-1">Case 4: Word Not Present</span>
                Traversal encounters null or terminal flag is already false: Return false, no changes.
              </div>
            </div>
          </div>
        </Section>

        {/* ── 10. TRIE TRAVERSAL ── */}
        <Section id="traversal">
          <SectionTitle marker="10. LEXICOGRAPHICAL ORDER">
            Trie Traversal
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              Traversing a Trie via Depth-First Search (DFS) reconstructs all stored strings in guaranteed
              lexicographical (dictionary) order.
            </p>
            <p>
              By exploring child index 0 ('a') through index 25 ('z') recursively and recording the prefix
              accumulator whenever <code>isEndOfWord == true</code>, words are emitted in pre-sorted order
              without needing an external sorting pass.
            </p>
          </div>
        </Section>

        {/* ── 11. TRIE VS HASHING ── */}
        <Section id="trie-vs-hashing">
          <SectionTitle marker="11. TRADE-OFF ANALYSIS">
            Trie vs. Hash Table
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <div className="w-full max-w-full min-w-0 overflow-x-auto my-3 rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-xs sm:text-sm font-mono">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-800">
                    <th className="py-2.5 px-4 font-bold">Feature</th>
                    <th className="py-2.5 px-4 font-bold text-blue-700">Trie</th>
                    <th className="py-2.5 px-4 font-bold text-purple-700">Hash Table</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Exact Lookup Time</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(L) deterministic</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">O(L) average (hash computation)</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Prefix Queries / startsWith</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">O(L) native support</td>
                    <td className="py-2 px-4 text-rose-700">O(n · L) scan all entries</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Autocomplete</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">Extremely efficient subtree DFS</td>
                    <td className="py-2 px-4 text-rose-700">Impossible without full scan</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Memory Footprint</td>
                    <td className="py-2 px-4 text-rose-700">High (26 pointers per node)</td>
                    <td className="py-2 px-4 text-emerald-700 font-bold">Compact (stores raw strings)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* ── 12. TRIE VS BST ── */}
        <Section id="trie-vs-bst">
          <SectionTitle marker="12. DATA STRUCTURE COMPARISON">
            Trie vs. Binary Search Tree (BST)
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              In a balanced BST of strings, each comparison requires comparing two strings character by
              character ($O(L)$), making search take $O(L \cdot \log n)$ time. In contrast, Trie transitions
              cost $O(1)$ per character, making search strictly $O(L)$ independent of dataset size $n$.
            </p>
          </div>
        </Section>

        {/* ── 13. COMPLEXITY ANALYSIS ── */}
        <Section id="complexity">
          <SectionTitle marker="13. ASYMPTOTIC MATRIX">
            Asymptotic Complexity Analysis
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <FormulaVariables
              vars={[
                ["L", "Length of the target string or query prefix"],
                ["Σ", "Alphabet size (26 for lowercase English, 2 for binary)"],
                ["n", "Total number of words stored in the Trie"],
                ["k", "Number of matching words returned by autocomplete"],
              ]}
            />
            <div className="w-full max-w-full min-w-0 overflow-x-auto my-3 rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-xs sm:text-sm font-mono">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-800">
                    <th className="py-2.5 px-4 font-bold">Operation</th>
                    <th className="py-2.5 px-4 font-bold text-blue-700">Time Complexity</th>
                    <th className="py-2.5 px-4 font-bold text-emerald-700">Auxiliary Space</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Insert(word)</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(L)</td>
                    <td className="py-2 px-4 text-emerald-700">O(L · Σ) worst case</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Search(word)</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(L)</td>
                    <td className="py-2 px-4 text-emerald-700">O(1)</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">StartsWith(prefix)</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(L)</td>
                    <td className="py-2 px-4 text-emerald-700">O(1)</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Delete(word)</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(L)</td>
                    <td className="py-2 px-4 text-emerald-700">O(L) call stack</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-semibold text-slate-900">Autocomplete(prefix)</td>
                    <td className="py-2 px-4 text-blue-700 font-bold">O(L + Subtree Size)</td>
                    <td className="py-2 px-4 text-emerald-700">O(k · L) output list</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* ── 14. TRIE VARIANTS ── */}
        <Section id="variants">
          <SectionTitle marker="14. STRUCTURAL EXTENSIONS">
            Trie Variants
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-3 font-sans text-xs sm:text-sm">
            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <h4 className="font-mono font-bold text-slate-900 mb-1">Standard Trie</h4>
              <p className="text-slate-600">
                Single character per node. Cleanest implementation, standard for interviews and competitive programming.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <h4 className="font-mono font-bold text-slate-900 mb-1">Compressed Trie (Radix Tree)</h4>
              <p className="text-slate-600">
                Merges single-child chains into multi-character edge strings. Saves memory in networking IP routing tables.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-slate-200 bg-white">
              <h4 className="font-mono font-bold text-slate-900 mb-1">Ternary Search Tree (TST)</h4>
              <p className="text-slate-600">
                Each node has 3 pointers (left, equal, right). Combines BST memory compactness with Trie prefix queries.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 15. BINARY TRIE & MAXIMUM XOR ── */}
        <Section id="binary-trie">
          <SectionTitle marker="15. BITWISE DATA STRUCTURE">
            Binary Trie & Maximum XOR
          </SectionTitle>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed font-sans">
            <p>
              A <strong>Binary Trie</strong> branches only on bits <code>0</code> and <code>1</code>.
              It is the definitive data structure to find the maximum XOR pair in an array:
            </p>

            <FormulaDisplay
              vars={[
                ["A[i]", "A 32-bit integer in the input array"],
                ["b", "Bit index from 31 down to 0"],
                ["oppositeBit = 1 - bit", "The complementary bit that produces 1 when XORed"],
              ]}
              formula="bit \oplus (1 - bit) = 1"
              explanation="By greedily following the opposite bit at high power-of-two positions, the algorithm maximizes the most significant bits first, producing the global maximum XOR sum in O(32 · n) time."
            />

            <BinaryTrieVisualizer />
          </div>
        </Section>

        {/* ── 16. APPLICATIONS ── */}
        <Section id="applications">
          <SectionTitle marker="16. REAL-WORLD SYSTEMS">
            Practical Applications of Tries
          </SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 my-3 font-mono text-xs">
            <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
              <span className="font-bold text-blue-700 block mb-1">Search Engines</span>
              Instant autocomplete and search suggestions as user types.
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
              <span className="font-bold text-emerald-700 block mb-1">Spell Checkers</span>
              Detect invalid words and offer nearest dictionary corrections.
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
              <span className="font-bold text-purple-700 block mb-1">IP Routing</span>
              Longest Prefix Matching (LPM) in Internet routers via Radix Tries.
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 bg-white">
              <span className="font-bold text-amber-800 block mb-1">Word Games</span>
              Boggle, Scrabble, and Word Search II dictionary pruning.
            </div>
          </div>
        </Section>

        {/* ── 17. COMMON MISTAKES ── */}
        <Section id="common-mistakes">
          <SectionTitle marker="17. PITFALLS TO AVOID">
            Common Trie Mistakes
          </SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                1. Forgetting isEndOfWord Check
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                Assuming a word exists just because the path exists. Searching "app" in a Trie with "apple"
                must return false unless "app" was explicitly inserted.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                2. Deleting Shared Nodes
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                When deleting "card", accidentally deleting the common 'c'-'a'-'r' branch and corrupting the
                word "car" in the process.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                3. Memory Leaks in C++
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                Neglecting to write a recursive post-order destructor to free all heap-allocated child nodes
                when the Trie goes out of scope.
              </p>
            </div>
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40">
              <h4 className="font-mono font-bold text-xs text-rose-900 uppercase mb-1">
                4. Incorrect Character Index Offset
              </h4>
              <p className="text-xs text-rose-950 leading-relaxed">
                Forgetting <code>ch - 'a'</code> index normalization or attempting to insert uppercase
                letters without case-folding, resulting in out-of-bounds array access.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 18. C++ IMPLEMENTATION ── */}
        <Section id="cpp-code">
          <SectionTitle marker="18. PRODUCTION CODE">
            Clean C++ Implementations
          </SectionTitle>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4 font-sans">
            Single-column, modern C++ implementations covering complete Trie class design, deletion with
            pruning, autocomplete subtree traversal, and Binary Trie Maximum XOR.
          </p>

          <EditorialCode
            title="Complete Trie Class (Insert, Search, startsWith)"
            language="C++"
            code={TRIE_CLASS_CPP}
          />

          <EditorialCode
            title="Trie Deletion with Recursive Memory Pruning"
            language="C++"
            code={TRIE_DELETE_CPP}
          />

          <EditorialCode
            title="Autocomplete & DFS Subtree Word Collection"
            language="C++"
            code={TRIE_AUTOCOMPLETE_CPP}
          />

          <EditorialCode
            title="Binary Trie for Maximum XOR of Two Numbers"
            language="C++"
            code={BINARY_TRIE_MAX_XOR_CPP}
          />
        </Section>

        {/* ── 19. COMPREHENSIVE 25-QUESTION QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">
            Comprehensive 25-Question Quiz
          </SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium font-sans">
            Test your comprehension across 25 curated questions covering Trie structure, node pointers,
            isEndOfWord, prefix queries, deletion pruning, Binary Trie XOR, and complexity trade-offs.
          </p>
          <Quiz />
        </Section>

        {/* ── 20. TOP INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="FAANG & TOP TECH PREPARATION">
            Top Interview Questions
          </SectionTitle>
          {(() => {
            const renderInterviewCard = ({ num, title, answer }) => {
              const qId = `q-${num}`;
              const isOpen = openQIds.has(qId);

              return (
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
                    <span
                      className={`text-slate-400 text-xs transition-transform duration-200 font-bold shrink-0 ${
                        isOpen ? "rotate-180 text-blue-700" : ""
                      }`}
                    >
                      ▼
                    </span>
                  </div>
                  {isOpen && answer && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                      <p>{answer}</p>
                    </div>
                  )}
                </div>
              );
            };

            return (
              <>
                {/* Mobile: Single sequential column */}
                <div className="flex flex-col gap-3 sm:gap-4 sm:hidden">
                  {INTERVIEW_QUESTIONS.map(renderInterviewCard)}
                </div>

                {/* Desktop: Two independent columns */}
                <div className="hidden sm:grid sm:grid-cols-2 gap-3 sm:gap-4 items-start">
                  <div className="flex flex-col gap-3 sm:gap-4">
                    {INTERVIEW_QUESTIONS.filter((_, idx) => idx % 2 === 0).map(renderInterviewCard)}
                  </div>
                  <div className="flex flex-col gap-3 sm:gap-4">
                    {INTERVIEW_QUESTIONS.filter((_, idx) => idx % 2 === 1).map(renderInterviewCard)}
                  </div>
                </div>
              </>
            );
          })()}
        </Section>

        {/* ── 21. RECOMMENDED LEETCODE PRACTICE ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">
            Recommended LeetCode Practice
          </SectionTitle>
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
        <section
          id="revision"
          className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs"
        >
          <SectionMarker>EXAM READY CHEATSHEET</SectionMarker>
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-6 flex items-center gap-2 font-mono">
            <span>⚡</span> Quick Revision Notes
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {REVISION_DATA.map((note, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 text-slate-900 text-xs sm:text-sm font-medium"
              >
                <span className="text-blue-700 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 23. BOTTOM FOOTER NAVIGATION (FINAL TOPIC MILESTONE) ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/greedy"
            onClick={() => navigate("/greedy")}
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: GREEDY ALGORITHMS</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/roadmap"
              onClick={() => navigate("/roadmap")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>ROADMAP COMPLETE 🏆</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}