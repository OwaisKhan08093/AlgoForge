import { useState, useRef, useCallback } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Design System Primitives
───────────────────────────────────────── */
function SectionTitle({ children, subtitle }) {
  return (
    <div className="mb-4 sm:mb-6 lg:mb-7">
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">{children}</h2>
      {subtitle && <p className="text-slate-400 text-[10px] min-[380px]:text-xs sm:text-sm lg:text-base leading-relaxed">{subtitle}</p>}
    </div>
  );
}
function Section({ children, id, className = "" }) {
  return (
    <div id={id} className={`bg-slate-900 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl mb-5 sm:mb-8 min-w-0 ${className}`}>
      {children}
    </div>
  );
}
function Card({ children, className = "" }) {
  return <div className={`bg-slate-800 rounded-lg sm:rounded-xl p-2.5 sm:p-4 lg:p-5 min-w-0 ${className}`}>{children}</div>;
}
function CardTitle({ children }) {
  return <h3 className="text-sm sm:text-base lg:text-lg font-bold text-white mb-2 sm:mb-3">{children}</h3>;
}
function NoteBox({ children }) {
  return (
    <div className="bg-amber-950/60 border border-amber-700 rounded-lg sm:rounded-xl p-2.5 sm:p-4 my-3 sm:my-4 text-amber-200 text-[9px] min-[380px]:text-[10px] sm:text-xs lg:text-sm leading-relaxed">
      <span className="font-bold text-amber-400">📝 Note: </span>{children}
    </div>
  );
}
function TipBox({ children }) {
  return (
    <div className="bg-emerald-950/60 border border-emerald-700 rounded-lg sm:rounded-xl p-2.5 sm:p-4 my-3 sm:my-4 text-emerald-200 text-[9px] min-[380px]:text-[10px] sm:text-xs lg:text-sm leading-relaxed">
      <span className="font-bold text-emerald-400">💡 Tip: </span>{children}
    </div>
  );
}
function Badge({ children, color = "bg-slate-700 text-slate-300" }) {
  return <span className={`inline-block px-1.5 sm:px-2 py-0.5 rounded text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-xs font-semibold ${color}`}>{children}</span>;
}
function ComplexityPill({ label, value, color = "text-cyan-400" }) {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg px-1.5 sm:px-3 lg:px-4 py-2 sm:py-3 text-center">
      <p className="text-slate-500 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-xs mb-1">{label}</p>
      <p className={`font-mono font-bold text-[9px] min-[380px]:text-[10px] sm:text-xs lg:text-sm ${color}`}>{value}</p>
    </div>
  );
}
function BulletList({ items, color = "text-cyan-400" }) {
  return (
    <ul className="space-y-1 sm:space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm leading-4 sm:leading-5">
          <span className={`mt-0.5 shrink-0 ${color}`}>▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ─────────────────────────────────────────
   Trie Data Structure (JS implementation)
   Used by all three visualizers
───────────────────────────────────────── */
class TrieNode {
  constructor() {
    this.children = {};   // char → TrieNode
    this.isEnd = false;   // marks end of a word
    this.count = 0;       // how many words pass through this node
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;
    for (const ch of word.toLowerCase()) {
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch];
      node.count++;
    }
    node.isEnd = true;
  }

  search(word) {
    let node = this.root;
    const path = [];
    for (const ch of word.toLowerCase()) {
      if (!node.children[ch]) return { found: false, path };
      node = node.children[ch];
      path.push(ch);
    }
    return { found: node.isEnd, path };
  }

  startsWith(prefix) {
    let node = this.root;
    for (const ch of prefix.toLowerCase()) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return true;
  }

  // Returns all words with given prefix
  autocomplete(prefix) {
    let node = this.root;
    for (const ch of prefix.toLowerCase()) {
      if (!node.children[ch]) return [];
      node = node.children[ch];
    }
    const results = [];
    const dfs = (n, current) => {
      if (results.length >= 8) return;
      if (n.isEnd) results.push(prefix.toLowerCase() + current);
      for (const [ch, child] of Object.entries(n.children).sort()) {
        dfs(child, current + ch);
      }
    };
    dfs(node, "");
    return results;
  }

  delete(word) {
    const w = word.toLowerCase();
    const del = (node, idx) => {
      if (idx === w.length) {
        if (!node.isEnd) return false;
        node.isEnd = false;
        return Object.keys(node.children).length === 0;
      }
      const ch = w[idx];
      if (!node.children[ch]) return false;
      node.children[ch].count--;
      const shouldDelete = del(node.children[ch], idx + 1);
      if (shouldDelete) delete node.children[ch];
      return !node.isEnd && Object.keys(node.children).length === 0;
    };
    del(this.root, 0);
  }

  // Serialize trie to a layout-friendly tree for SVG rendering
  toTree(node = this.root, char = "", depth = 0, pos = 0) {
    return {
      char,
      isEnd: node.isEnd,
      count: node.count,
      depth,
      children: Object.entries(node.children)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([ch, child]) => this.toTree(child, ch, depth + 1, pos)),
    };
  }
}

/* ─────────────────────────────────────────
   SVG Trie Renderer
   Computes positions then draws nodes + edges
───────────────────────────────────────── */
const NODE_R = 18;
const X_GAP  = 42;
const Y_GAP  = 58;

function assignPositions(node, counter = { x: 0 }) {
  if (node.children.length === 0) {
    node.x = counter.x * X_GAP;
    counter.x++;
  } else {
    node.children.forEach((c) => assignPositions(c, counter));
    const xs = node.children.map((c) => c.x);
    node.x = (Math.min(...xs) + Math.max(...xs)) / 2;
  }
  node.y = node.depth * Y_GAP + 28;
  return node;
}

function collectNodes(node, acc = []) {
  acc.push(node);
  node.children.forEach((c) => collectNodes(c, acc));
  return acc;
}

function TrieSVG({ trie, highlightPath = [], highlightWord = "", foundWord = null }) {
  const rawTree = trie.toTree();
  const tree = assignPositions(rawTree);
  const allNodes = collectNodes(tree);

  const maxX = Math.max(...allNodes.map((n) => n.x), 0);
  const maxY = Math.max(...allNodes.map((n) => n.y), 0);
  const W = Math.max(maxX + 60, 200);
  const H = maxY + 50;

  const pathSet = new Set(
    highlightPath.map((_, i) => highlightPath.slice(0, i + 1).join(""))
  );

  function nodeColor(node) {
    const prefix = highlightPath.join("").toLowerCase();
    const nodePrefix = highlightPath
      .slice(0, node.depth)
      .join("")
      .toLowerCase();

    if (node.depth === 0) {
      return highlightPath.length > 0 ? "#0e7490" : "#1e293b";
    }
    const charsSoFar = highlightPath.slice(0, node.depth).join("").toLowerCase();
    if (charsSoFar === nodePrefix && highlightPath[node.depth - 1]?.toLowerCase() === node.char) {
      if (foundWord === false && node.depth === highlightPath.length)
        return "#7f1d1d";
      if (foundWord === true && node.depth === highlightPath.length && node.isEnd)
        return "#064e3b";
      return "#164e63";
    }
    return "#1e293b";
  }

  function nodeBorder(node) {
    if (node.isEnd) return "#22d3ee";
    if (node.depth === 0) return "#475569";
    return "#334155";
  }

  function isOnPath(node) {
    if (node.depth === 0) return highlightPath.length > 0;
    const pathChar = highlightPath[node.depth - 1]?.toLowerCase();
    if (pathChar !== node.char) return false;
    // all ancestors also on path
    return true;
  }

  function renderEdges(node) {
    return node.children.map((child) => {
      const onPath = isOnPath(child);
      return (
        <g key={`e-${node.depth}-${node.char}-${child.char}`}>
          <line
            x1={node.x + 30} y1={node.y + 30 + NODE_R}
            x2={child.x + 30} y2={child.y + 30 - NODE_R}
            stroke={onPath ? "#22d3ee" : "#1e293b"}
            strokeWidth={onPath ? 2 : 1.5}
            className="transition-all duration-300"
          />
          {renderEdges(child)}
        </g>
      );
    });
  }

  function renderNodes(node) {
    const cx = node.x + 30;
    const cy = node.y + 30;
    const onPath = isOnPath(node) || node.depth === 0;

    return (
      <g key={`n-${node.depth}-${node.char}-${cx}`}>
        {renderEdges(node)}
        <circle
          cx={cx} cy={cy} r={NODE_R}
          fill={nodeColor(node)}
          stroke={nodeBorder(node)}
          strokeWidth={node.isEnd ? 2.5 : 1.5}
          className="transition-all duration-300"
        />
        {node.isEnd && (
          <circle cx={cx} cy={cy} r={NODE_R - 5}
            fill="none" stroke="#22d3ee" strokeWidth={1} strokeDasharray="3 2" />
        )}
        <text x={cx} y={cy + 1}
          textAnchor="middle" dominantBaseline="middle"
          fill={node.depth === 0 ? "#64748b" : onPath ? "#e0f2fe" : "#94a3b8"}
          fontSize={node.depth === 0 ? 10 : 13}
          fontFamily="monospace" fontWeight="bold">
          {node.depth === 0 ? "root" : node.char.toUpperCase()}
        </text>
        {node.children.map((c) => renderNodes(c))}
      </g>
    );
  }

  return (
    <div className="w-full min-w-0 overflow-hidden">
      <svg
        viewBox={`0 0 ${W + 60} ${H + 10}`}
        style={{ width: "100%", height: "auto", maxHeight: H + 40 }}
        className="w-full h-auto bg-slate-950 rounded-lg sm:rounded-xl"
      >
        {renderNodes(tree)}
        {/* Legend */}
        <g transform={`translate(8, ${H - 10})`}>
          <circle cx={8} cy={8} r={6} fill="#1e293b" stroke="#22d3ee" strokeWidth={2} />
          <text x={18} y={12} fill="#64748b" fontSize={9} fontFamily="monospace">= end of word</text>
        </g>
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────
   1. Main Interactive Trie Visualizer
      (Insert / Search / Delete / StartsWith)
───────────────────────────────────────── */
const INITIAL_WORDS = ["apple", "app", "apt", "bat", "ball", "ban", "cat"];

function TrieVisualizer() {
  const [words, setWords] = useState(INITIAL_WORDS);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("insert"); // insert | search | delete | startswith
  const [result, setResult] = useState(null);  // { type, message, path, found }
  const [highlightPath, setHighlightPath] = useState([]);
  const [foundWord, setFoundWord] = useState(null);

  const trie = useRef(new Trie());

  // Rebuild trie whenever words change
  const buildTrie = useCallback((wordList) => {
    trie.current = new Trie();
    wordList.forEach((w) => trie.current.insert(w));
  }, []);

  useState(() => { buildTrie(words); });

  function execute() {
    const val = input.trim().toLowerCase().replace(/[^a-z]/g, "");
    if (!val) return;

    if (mode === "insert") {
      if (words.includes(val)) {
        setResult({ type: "warn", message: `"${val}" already exists in the Trie.` });
        setHighlightPath([]);
        setFoundWord(null);
        return;
      }
      const newWords = [...words, val];
      setWords(newWords);
      buildTrie(newWords);
      setHighlightPath(val.split(""));
      setFoundWord(null);
      setResult({ type: "success", message: `✅ Inserted "${val}" — added ${val.length} node(s) along the path.` });

    } else if (mode === "search") {
      const { found, path } = trie.current.search(val);
      setHighlightPath(val.split(""));
      setFoundWord(found);
      setResult({
        type: found ? "success" : "error",
        message: found
          ? `✅ Found "${val}" in the Trie. The end-of-word marker is set at the last node.`
          : `❌ "${val}" not found. ${trie.current.startsWith(val) ? `But "${val}" is a valid prefix.` : "No path matches this string."}`,
      });

    } else if (mode === "startswith") {
      const has = trie.current.startsWith(val);
      setHighlightPath(val.split(""));
      setFoundWord(has ? null : false);
      setResult({
        type: has ? "success" : "error",
        message: has
          ? `✅ Prefix "${val}" exists. At least one word in the Trie starts with "${val}".`
          : `❌ No word in the Trie starts with "${val}".`,
      });

    } else if (mode === "delete") {
      if (!words.includes(val)) {
        setResult({ type: "error", message: `❌ "${val}" doesn't exist in the Trie. Nothing to delete.` });
        setHighlightPath([]);
        setFoundWord(null);
        return;
      }
      trie.current.delete(val);
      const newWords = words.filter((w) => w !== val);
      setWords(newWords);
      buildTrie(newWords);
      setHighlightPath([]);
      setFoundWord(null);
      setResult({ type: "success", message: `✅ Deleted "${val}". Shared prefix nodes are preserved; unique nodes removed.` });
    }
    setInput("");
  }

  function reset() {
    setWords(INITIAL_WORDS);
    buildTrie(INITIAL_WORDS);
    setInput("");
    setResult(null);
    setHighlightPath([]);
    setFoundWord(null);
  }

  const resultColor = {
    success: "text-emerald-400 border-emerald-800 bg-emerald-950/40",
    error:   "text-rose-400 border-rose-800 bg-rose-950/40",
    warn:    "text-amber-400 border-amber-800 bg-amber-950/40",
  }[result?.type] || "";

  const modeConfig = {
    insert:     { color: "bg-cyan-700 hover:bg-cyan-600",    label: "Insert" },
    search:     { color: "bg-violet-700 hover:bg-violet-600", label: "Search" },
    startswith: { color: "bg-amber-700 hover:bg-amber-600",  label: "StartsWith" },
    delete:     { color: "bg-rose-700 hover:bg-rose-600",    label: "Delete" },
  };

  // rebuild on every render to reflect current words
  buildTrie(words);

  return (
    <div>
      {/* Mode selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        {Object.entries(modeConfig).map(([m, cfg]) => (
          <button key={m} onClick={() => { setMode(m); setResult(null); setHighlightPath([]); setFoundWord(null); }}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition text-white
              ${mode === m ? cfg.color : "bg-slate-700 hover:bg-slate-600"}`}>
            {cfg.label}
          </button>
        ))}
        <button onClick={reset} className="ml-auto px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs rounded-xl font-bold transition">
          Reset
        </button>
      </div>

      {/* Input */}
      <div className="flex flex-col min-[420px]:flex-row gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value.replace(/[^a-zA-Z]/g, ""))}
          onKeyDown={(e) => e.key === "Enter" && execute()}
          placeholder={`Enter word to ${mode}...`}
          className="w-full min-w-0 flex-1 bg-slate-950 border border-slate-700 text-white font-mono text-[10px] sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl focus:outline-none focus:border-cyan-500 transition"
        />
        <button onClick={execute}
          className={`w-full min-[420px]:w-auto px-3 sm:px-5 py-2 text-white text-[10px] sm:text-sm rounded-lg sm:rounded-xl font-bold transition ${modeConfig[mode].color}`}>
          {modeConfig[mode].label}
        </button>
      </div>

      {/* Quick word chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        <span className="text-slate-600 text-xs self-center">Words in Trie:</span>
        {words.map((w) => (
          <button key={w} onClick={() => { setInput(w); setMode("search"); }}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300 text-xs font-mono rounded-lg transition">
            {w}
          </button>
        ))}
      </div>

      {/* Result message */}
      {result && (
        <div className={`border rounded-xl px-4 py-3 mb-4 text-sm font-medium ${resultColor}`}>
          {result.message}
        </div>
      )}

      {/* SVG Tree */}
      <TrieSVG
        trie={trie.current}
        highlightPath={highlightPath}
        foundWord={foundWord}
      />

      {/* Path trace */}
      {highlightPath.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1">
          <span className="text-slate-500 text-xs mr-1">Path traced:</span>
          <span className="bg-slate-900 text-slate-400 px-2 py-0.5 rounded font-mono text-xs">root</span>
          {highlightPath.map((ch, i) => (
            <span key={i} className="flex items-center gap-1">
              <span className="text-slate-600 text-xs">→</span>
              <span className={`px-2 py-0.5 rounded font-mono text-xs font-bold
                ${i === highlightPath.length - 1 && foundWord === false ? "bg-rose-950 text-rose-300 border border-rose-700"
                : i === highlightPath.length - 1 && foundWord === true  ? "bg-emerald-950 text-emerald-300 border border-emerald-700"
                : "bg-cyan-950 text-cyan-300 border border-cyan-800"}`}>
                {ch.toUpperCase()}
              </span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   2. Autocomplete Demo
───────────────────────────────────────── */
const AUTOCOMPLETE_WORDS = [
  "apple","application","apply","apt","april","ape",
  "ball","balloon","banana","band","bank","bar","bare","base","bat","bath",
  "call","calm","camera","can","card","care","cart","cast","cat",
  "data","date","day","deal","dear","deck","deep","deer","delta",
  "each","earn","easy","edge","edit","else","even","ever",
  "face","fact","fail","fair","fall","false","fame","far","fast",
  "game","gate","gave","gear","gene","girl","give","glad","glass","goal",
  "hand","hard","harm","have","head","hear","heat","held","help","hero",
  "idea","into","iron","item",
  "java","join","jump","just",
  "keep","kind","king","know",
  "land","last","late","lead","lean","left","less","life","lift","like","line","link","list","live","lock","long","look","loop","lost","love",
];

function AutocompleteDemo() {
  const trie = useRef(() => {
    const t = new Trie();
    AUTOCOMPLETE_WORDS.forEach((w) => t.insert(w));
    return t;
  });
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [chosen, setChosen] = useState("");
  const [typing, setTyping] = useState(false);

  function handleInput(val) {
    setQuery(val);
    setChosen("");
    if (!val.trim()) { setSuggestions([]); return; }
    const results = trie.current().autocomplete(val.toLowerCase().replace(/[^a-z]/g, ""));
    setSuggestions(results);
    setTyping(true);
  }

  function choose(word) {
    setChosen(word);
    setQuery(word);
    setSuggestions([]);
    setTyping(false);
  }

  function highlight(word, prefix) {
    const idx = word.toLowerCase().indexOf(prefix.toLowerCase());
    if (idx === -1) return word;
    return (
      <>
        <span className="text-cyan-400 font-bold">{word.slice(0, prefix.length)}</span>
        <span className="text-slate-300">{word.slice(prefix.length)}</span>
      </>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="relative mb-4">
        <div className="flex items-center gap-2 bg-slate-950 border-2 border-slate-700 focus-within:border-cyan-500 rounded-2xl px-4 py-3 transition">
          <span className="text-slate-500 text-sm">🔍</span>
          <input
            value={query}
            onChange={(e) => handleInput(e.target.value)}
            placeholder="Start typing to search..."
            className="flex-1 bg-transparent text-white font-mono text-sm focus:outline-none"
          />
          {query && (
            <button onClick={() => { setQuery(""); setSuggestions([]); setChosen(""); }}
              className="text-slate-600 hover:text-slate-400 text-xs transition">✕</button>
          )}
        </div>

        {/* Dropdown */}
        {suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-slate-900 border border-slate-700 rounded-xl overflow-hidden z-10 shadow-2xl">
            {suggestions.map((word, i) => (
              <button key={word} onClick={() => choose(word)}
                className="w-full text-left px-4 py-2.5 text-sm font-mono hover:bg-slate-800 transition flex items-center gap-2 border-b border-slate-800 last:border-0">
                <span className="text-slate-600 text-xs w-4">{i + 1}</span>
                {highlight(word, query)}
              </button>
            ))}
          </div>
        )}

        {query && suggestions.length === 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-500 text-sm">
            No words found with prefix "{query}"
          </div>
        )}
      </div>

      {chosen && (
        <div className="bg-emerald-950/50 border border-emerald-700 rounded-xl px-4 py-3 text-emerald-300 text-sm font-mono">
          ✅ Selected: <strong>{chosen}</strong>
        </div>
      )}

      {!query && (
        <div className="text-center text-slate-600 text-sm py-4">
          Try: "app", "bal", "car", "dat", "li", "lo"...
        </div>
      )}

      <p className="text-slate-600 text-xs mt-4 text-center">
        Dictionary has {AUTOCOMPLETE_WORDS.length} words · Results via Trie DFS · O(p + n) per query
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────
   3. Word Search / Prefix Batch Checker
───────────────────────────────────────── */
function WordBatchChecker() {
  const [wordList, setWordList] = useState("apple\napp\napt\nbat\nball\nban\ncat");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("search"); // search | prefix | all
  const [results, setResults] = useState([]);

  function run() {
    const words = wordList.split("\n").map((w) => w.trim().toLowerCase()).filter(Boolean);
    const t = new Trie();
    words.forEach((w) => t.insert(w));
    const q = query.trim().toLowerCase();
    if (!q && mode !== "all") return;

    if (mode === "all") {
      setResults(words.map((w) => ({ word: w, status: "in-trie" })));
      return;
    }

    if (mode === "search") {
      setResults(words.map((w) => ({
        word: w,
        status: w === q ? "exact" : "not-match",
      })));
      const { found } = t.search(q);
      if (!found) {
        setResults((r) => [{ word: `"${q}"`, status: "not-found", note: "not in trie" }, ...r.filter((x) => x.status !== "not-found")]);
      }
    } else if (mode === "prefix") {
      setResults(words.map((w) => ({
        word: w,
        status: w.startsWith(q) ? "prefix-match" : "not-match",
      })));
    }
  }

  const statusStyle = {
    "in-trie":      "bg-cyan-950/50 border-cyan-700 text-cyan-300",
    "exact":        "bg-emerald-950/50 border-emerald-700 text-emerald-300",
    "prefix-match": "bg-violet-950/50 border-violet-700 text-violet-300",
    "not-match":    "bg-slate-800/50 border-slate-700 text-slate-500",
    "not-found":    "bg-rose-950/50 border-rose-700 text-rose-400",
  };

  const statusLabel = {
    "in-trie":      "In Trie",
    "exact":        "✓ Exact match",
    "prefix-match": "✓ Prefix match",
    "not-match":    "No match",
    "not-found":    "Not found",
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 min-w-0">
      <div>
        <p className="text-slate-400 text-xs mb-2">Dictionary (one word per line):</p>
        <textarea
          value={wordList}
          onChange={(e) => setWordList(e.target.value)}
          rows={8}
          className="w-full bg-slate-950 border border-slate-700 text-white font-mono text-sm px-3 py-2 rounded-xl focus:outline-none focus:border-cyan-500 resize-none"
        />
        <div className="flex gap-2 mt-3">
          {["search", "prefix", "all"].map((m) => (
            <button key={m} onClick={() => setMode(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition
                ${mode === m ? "bg-cyan-700 text-white" : "bg-slate-700 text-slate-400 hover:bg-slate-600"}`}>
              {m === "all" ? "List All" : m === "prefix" ? "Prefix?" : "Search"}
            </button>
          ))}
        </div>
        {mode !== "all" && (
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value.replace(/[^a-zA-Z]/g, ""))}
            placeholder={mode === "search" ? "Exact word to find..." : "Prefix to match..."}
            className="mt-2 w-full bg-slate-950 border border-slate-700 text-white font-mono text-sm px-3 py-2 rounded-xl focus:outline-none focus:border-cyan-500"
          />
        )}
        <button onClick={run}
          className="mt-3 w-full py-2 bg-cyan-700 hover:bg-cyan-600 text-white rounded-xl font-bold text-sm transition">
          Run
        </button>
      </div>

      <div>
        <p className="text-slate-400 text-xs mb-2">Results:</p>
        {results.length === 0 ? (
          <div className="bg-slate-950 rounded-xl p-6 text-slate-600 text-sm text-center">
            Results will appear here
          </div>
        ) : (
          <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
            {results.map((r, i) => (
              <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-lg border text-sm font-mono ${statusStyle[r.status]}`}>
                <span>{r.word}</span>
                <Badge color={r.status === "exact" || r.status === "in-trie" ? "bg-emerald-900 text-emerald-300"
                  : r.status === "prefix-match" ? "bg-violet-900 text-violet-300"
                  : r.status === "not-found" ? "bg-rose-900 text-rose-300"
                  : "bg-slate-700 text-slate-500"}>
                  {statusLabel[r.status]}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Step-through Insert Visualizer
───────────────────────────────────────── */
function StepInsertVisualizer() {
  const [word, setWord] = useState("apple");
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [builtWords, setBuiltWords] = useState([]);

  function buildSteps(w) {
    const clean = w.trim().toLowerCase().replace(/[^a-z]/g, "");
    if (!clean) return;

    const stepList = [];
    const t = new Trie();
    builtWords.forEach((bw) => t.insert(bw));

    stepList.push({
      message: `Begin inserting "${clean.toUpperCase()}". Start at root node.`,
      path: [],
      isNew: [],
      trie: serializeTrie(t),
    });

    let node = t.root;
    const isNewNode = [];
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      const isNew = !node.children[ch];
      isNewNode.push(isNew);

      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch];
      node.count++;

      stepList.push({
        message: isNew
          ? `Character '${ch.toUpperCase()}': No child exists → Create new node '${ch.toUpperCase()}'.`
          : `Character '${ch.toUpperCase()}': Child node already exists → Follow existing path.`,
        path: clean.slice(0, i + 1).split(""),
        isNew: [...isNewNode],
        trie: serializeTrie(t),
        highlight: ch,
        phase: isNew ? "create" : "follow",
      });
    }

    node.isEnd = true;
    stepList.push({
      message: `✅ Mark node '${clean[clean.length - 1].toUpperCase()}' as end-of-word. Insertion complete!`,
      path: clean.split(""),
      isNew: isNewNode,
      trie: serializeTrie(t),
      phase: "done",
    });

    const newBuilt = [...builtWords, clean];
    setBuiltWords(newBuilt);
    setSteps(stepList);
    setStepIdx(0);
    setWord("");
  }

  function serializeTrie(t) {
    // Return a new Trie that mirrors current state
    const newT = new Trie();
    // We track insertions separately via builtWords
    return t;
  }

  const step = steps[stepIdx];
  const phaseColor = {
    create: "text-amber-400",
    follow: "text-cyan-400",
    done:   "text-emerald-400",
  }[step?.phase] || "text-slate-300";

  // Build display trie from builtWords up to current step
  const displayTrie = useRef(new Trie());
  if (stepIdx >= 0 && steps[stepIdx]) {
    displayTrie.current = new Trie();
    builtWords.slice(0, -1).forEach((w) => displayTrie.current.insert(w));
    // Partially insert current word
    const currentWord = builtWords[builtWords.length - 1] || "";
    if (step?.path?.length > 0) {
      displayTrie.current.insert(currentWord.slice(0, step.path.length));
    }
  }

  return (
    <div>
      <div className="flex flex-col min-[420px]:flex-row gap-2 mb-4">
        <input
          value={word}
          onChange={(e) => setWord(e.target.value.replace(/[^a-zA-Z]/g, ""))}
          onKeyDown={(e) => e.key === "Enter" && buildSteps(word)}
          placeholder="Type a word to insert step-by-step..."
          className="w-full min-w-0 flex-1 bg-slate-950 border border-slate-700 text-white font-mono text-[10px] sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg sm:rounded-xl focus:outline-none focus:border-cyan-500"
        />
        <button onClick={() => buildSteps(word)}
          className="w-full min-[420px]:w-auto px-3 sm:px-5 py-2 bg-cyan-700 hover:bg-cyan-600 text-white rounded-lg sm:rounded-xl font-bold text-[10px] sm:text-sm transition">
          Insert
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {["apple", "app", "apt", "bat", "ball"].map((ex) => (
          <button key={ex} onClick={() => { setWord(ex); }}
            className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-full font-mono transition">
            {ex}
          </button>
        ))}
        <button onClick={() => { setBuiltWords([]); setSteps([]); setStepIdx(-1); displayTrie.current = new Trie(); }}
          className="text-xs px-3 py-1 bg-rose-900/50 hover:bg-rose-900 text-rose-300 rounded-full transition ml-auto">
          Clear Trie
        </button>
      </div>

      {steps.length > 0 && stepIdx >= 0 && (
        <>
          {/* Step message */}
          <div className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 mb-3 flex items-start gap-3">
            <span className="text-slate-600 text-xs font-mono mt-0.5 shrink-0">Step {stepIdx + 1}/{steps.length}</span>
            <p className={`text-sm font-medium ${phaseColor}`}>{step.message}</p>
          </div>

          {/* Path display */}
          {step.path?.length > 0 && (
            <div className="flex flex-wrap items-center gap-1 mb-4">
              <span className="text-slate-600 text-xs">Inserting:</span>
              <span className="bg-slate-900 text-slate-500 px-2 py-0.5 rounded font-mono text-xs">root</span>
              {step.path.map((ch, i) => (
                <span key={i} className="flex items-center gap-1">
                  <span className="text-slate-700 text-xs">→</span>
                  <span className={`px-2.5 py-0.5 rounded font-mono text-xs font-bold border
                    ${i === step.path.length - 1 && step.phase === "done"
                      ? "bg-emerald-950 text-emerald-300 border-emerald-700"
                      : step.isNew?.[i]
                      ? "bg-amber-950 text-amber-300 border-amber-700"
                      : "bg-cyan-950 text-cyan-300 border-cyan-800"}`}>
                    {ch.toUpperCase()}
                  </span>
                </span>
              ))}
              <div className="flex gap-3 ml-3 text-xs text-slate-500">
                <span><span className="text-amber-400">■</span> New node</span>
                <span><span className="text-cyan-400">■</span> Existing</span>
                <span><span className="text-emerald-400">■</span> End-of-word</span>
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="flex gap-2 mb-5 items-center flex-wrap">
            <button onClick={() => setStepIdx(0)} disabled={stepIdx === 0}
              className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏮</button>
            <button onClick={() => setStepIdx((s) => Math.max(0, s - 1))} disabled={stepIdx === 0}
              className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">◀</button>
            <button onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))} disabled={stepIdx === steps.length - 1}
              className="px-3 py-1.5 bg-cyan-700 hover:bg-cyan-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">▶</button>
            <button onClick={() => setStepIdx(steps.length - 1)} disabled={stepIdx === steps.length - 1}
              className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏭</button>
            <div className="flex-1 min-w-16 bg-slate-700 rounded-full h-1.5 ml-2">
              <div className="bg-cyan-500 h-1.5 rounded-full transition-all"
                style={{ width: `${((stepIdx + 1) / steps.length) * 100}%` }} />
            </div>
            <span className="text-slate-500 text-xs font-mono">{stepIdx + 1}/{steps.length}</span>
          </div>
        </>
      )}

      {/* Trie SVG */}
      <TrieSVG
        trie={displayTrie.current}
        highlightPath={step?.path || []}
        foundWord={step?.phase === "done" ? true : null}
      />

      {builtWords.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-slate-600 text-xs self-center">Inserted words:</span>
          {builtWords.map((w) => (
            <span key={w} className="bg-cyan-950 border border-cyan-800 text-cyan-300 px-2.5 py-0.5 rounded font-mono text-xs">{w}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */
const quizQuestions = [
  {
    q: "What does 'Trie' stand for and what is it used for?",
    options: [
      "Tree Retrieval — a balanced BST variant",
      "Re-TRIE-val — a tree for storing and searching strings by their prefixes",
      "Tri-node — a tree where each node has exactly 3 children",
      "Traversal — a graph traversal algorithm",
    ],
    answer: 1,
    explanation: "Trie comes from re-TRIE-val. It is a prefix tree where each path from root to a node spells out a prefix, making prefix-based searches extremely efficient.",
  },
  {
    q: "What is the time complexity of inserting a word of length L into a Trie?",
    options: ["O(log n)", "O(n)", "O(L)", "O(L × alphabet_size)"],
    answer: 2,
    explanation: "Insertion traverses or creates exactly L nodes — one per character. Each node operation is O(1) (hash map or fixed array), so total is O(L).",
  },
  {
    q: "How many children can each node in a standard English-alphabet Trie have?",
    options: ["2 (binary)", "10 (digits)", "Up to 26 (one per letter a–z)", "Unlimited"],
    answer: 2,
    explanation: "For lowercase English letters, each node can have at most 26 children — one for each letter. In practice, most nodes have far fewer.",
  },
  {
    q: "What is stored at each node to mark the end of a valid word?",
    options: [
      "A null pointer",
      "A boolean isEnd (or isWord) flag",
      "The full word string",
      "The word's length",
    ],
    answer: 1,
    explanation: "Each node has an isEnd boolean. When set to true, the path from root to that node spells a complete word. Multiple paths can share intermediate nodes.",
  },
  {
    q: "Searching for word 'cat' in a Trie — what happens if the path c→a→t exists but isEnd is false at 't'?",
    options: [
      "search() returns true — the path exists",
      "search() returns false — 'cat' is a prefix of another word but not a word itself",
      "search() throws an error",
      "search() returns null",
    ],
    answer: 1,
    explanation: "search() must check both that the path exists AND that isEnd is true at the final node. A path without isEnd means 'cat' is a prefix (e.g. of 'catch') but not an inserted word.",
  },
  {
    q: "What is the space complexity of a Trie storing N words with average length L and alphabet size A?",
    options: ["O(N × L)", "O(N × L × A)", "O(N)", "O(L × A)"],
    answer: 0,
    explanation: "In the worst case, every character of every word is a unique node. Each node holds an array/map of A pointers. So worst-case space is O(N × L × A), but practically O(N × L) with hash maps since most entries are empty.",
  },
  {
    q: "What is the key advantage of Trie over a Hash Map for prefix-based operations?",
    options: [
      "Trie uses less memory always",
      "Trie is faster for exact lookups",
      "Trie supports prefix search and autocomplete natively in O(p + n) — Hash Map cannot",
      "Trie allows storing any data type",
    ],
    answer: 2,
    explanation: "A Hash Map gives O(1) exact lookup but cannot enumerate all words with a given prefix without scanning all keys. A Trie traverses to the prefix node in O(p), then DFS all completions in O(n outputs) — native prefix search.",
  },
  {
    q: "In a Trie, what does the startsWith(prefix) operation return?",
    options: [
      "All words that start with the prefix",
      "True if any inserted word starts with the given prefix, false otherwise",
      "The node where the prefix ends",
      "The number of words with that prefix",
    ],
    answer: 1,
    explanation: "startsWith() traverses the prefix path. If the path exists completely, it returns true — at least one word with that prefix was inserted. It does NOT return the words themselves (that would be autocomplete/DFS).",
  },
  {
    q: "Deleting 'app' from a Trie that contains both 'app' and 'apple' — what should happen?",
    options: [
      "Delete the node 'p' (second p) and all children including 'apple'",
      "Just set isEnd=false at the second 'p' node; keep the path since 'apple' shares it",
      "Delete the entire 'app' branch",
      "Replace 'app' with an empty string",
    ],
    answer: 1,
    explanation: "Since 'apple' shares the a→p→p prefix, those nodes cannot be deleted. Only the isEnd flag at the second 'p' is set to false, marking 'app' as no longer a valid word while preserving the path to 'apple'.",
  },
  {
    q: "Which real-world system is the most direct application of a Trie?",
    options: [
      "Database indexing using B-Trees",
      "Search engine autocomplete and spell checking",
      "Graph shortest-path routing",
      "Hash table collision resolution",
    ],
    answer: 1,
    explanation: "Autocomplete (Google Search, IDE intellisense, phone keyboards) and spell-check are canonical Trie applications — they need fast prefix lookup and enumeration of all completions, exactly what Tries provide in O(prefix_length).",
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
        <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">{pct}%</p>
        <p className="text-slate-400 mb-6">{score} / {quizQuestions.length} correct</p>
        <div className="w-full bg-slate-700 rounded-full h-2 mb-6 max-w-xs mx-auto">
          <div className={`h-2 rounded-full ${pct >= 80 ? "bg-emerald-500" : pct >= 50 ? "bg-amber-500" : "bg-rose-500"}`}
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
      <div className="grid grid-cols-2 gap-1 sm:gap-3 mb-3 sm:mb-4">
        {q.options.map((opt, i) => {
          let cls = "w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ";
          if (!answered) cls += "border-slate-600 bg-slate-700 text-slate-200 hover:border-cyan-500 cursor-pointer";
          else if (i === q.answer) cls += "border-emerald-500 bg-emerald-950/60 text-emerald-200 cursor-default";
          else if (i === selected) cls += "border-rose-500 bg-rose-950/60 text-rose-200 cursor-default";
          else cls += "border-slate-700 bg-slate-800 text-slate-500 cursor-default";
          return (
            <button key={i} className={cls} onClick={() => pick(i)}>
              <span className="text-slate-500 font-mono mr-2">{["A","B","C","D"][i]}.</span>
              {opt}
              {answered && i === q.answer && <span className="ml-2 text-emerald-400">✓</span>}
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
export default function TriePage() {
  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <Navbar />
      <div className="w-full max-w-none min-w-0 overflow-x-hidden px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

        {/* ── Hero ── */}
        <div className="mb-6 sm:mb-10 lg:mb-12 py-7 sm:py-10 lg:py-14 px-3 sm:px-6 lg:px-8 rounded-xl sm:rounded-2xl lg:rounded-3xl bg-gradient-to-br from-slate-900 via-violet-950/30 to-slate-900 border border-slate-800 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-violet-900/50 border border-violet-800 rounded-full text-violet-300 text-xs font-semibold mb-6 tracking-wide uppercase">
            🌲 Tree Data Structures
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-3 sm:mb-4 tracking-tight">Trie</h1>
          <p className="text-slate-300 text-[10px] min-[380px]:text-xs sm:text-base lg:text-lg max-w-2xl mx-auto mb-3 leading-relaxed">
            A <span className="text-violet-400 font-bold">Prefix Tree</span> that stores strings
            character by character — making prefix search, autocomplete, and word lookup
            blazingly fast at <span className="text-cyan-400 font-bold">O(L)</span> per operation.
          </p>
          <p className="text-slate-500 text-sm mb-8">Pronounce it "try" — from re<strong className="text-violet-400">trie</strong>val</p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            {["🔍 Autocomplete","✅ Word Search","🌐 IP Routing","📖 Spell Check","🗜️ Compression"].map((t) => (
              <span key={t} className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-full text-slate-300">{t}</span>
            ))}
          </div>
        </div>

        {/* ── 1. What is a Trie ── */}
        <Section id="what-is">
          <SectionTitle subtitle="Structure, properties, and how it differs from other trees">
            What is a Trie?
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 mb-5 min-w-0">
            <Card>
              <CardTitle>Definition</CardTitle>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                A <strong className="text-violet-400">Trie</strong> (prefix tree or digital tree) is a
                tree data structure where each <strong className="text-white">node represents a single
                character</strong>, and each <strong className="text-white">root-to-node path spells
                a prefix</strong> of one or more stored strings.
              </p>
              <BulletList items={[
                "Root is an empty node (represents the empty string)",
                "Each edge is labeled with a character",
                "Each node can have up to 26 children (for a–z)",
                "A boolean isEnd flag marks complete words",
                "Nodes are shared across words with common prefixes",
              ]} color="text-violet-400" />
            </Card>
            <Card>
              <CardTitle>Example: inserting "cat", "car", "card", "care"</CardTitle>
              <div className="bg-slate-950 rounded-xl p-4 font-mono text-xs text-slate-300 leading-7">
                <p className="text-violet-400 mb-2">root</p>
                <p>└─ c</p>
                <p>   └─ a</p>
                <p>      ├─ t <span className="text-cyan-400">✦</span> ("cat")</p>
                <p>      └─ r <span className="text-cyan-400">✦</span> ("car")</p>
                <p>         └─ d <span className="text-cyan-400">✦</span> ("card")</p>
                <p>            e <span className="text-cyan-400">✦</span> ("care")</p>
                <p className="text-slate-600 mt-2">✦ = isEnd marker</p>
                <p className="text-emerald-400 mt-1">Nodes c, a, r are shared by all four words!</p>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-5 min-w-0">
            <Card>
              <p className="text-cyan-400 font-bold text-sm mb-2">vs Hash Map</p>
              <BulletList color="text-slate-400" items={[
                "Hash: O(L) exact lookup, can't do prefix search",
                "Trie: O(L) exact + O(p) prefix + O(n) autocomplete",
                "Trie: more memory; Hash: less memory",
              ]} />
            </Card>
            <Card>
              <p className="text-cyan-400 font-bold text-sm mb-2">vs BST</p>
              <BulletList color="text-slate-400" items={[
                "BST: O(L log n) string search (comparisons)",
                "Trie: O(L) always — no comparisons across full strings",
                "Trie prefix search is native; BST has none",
              ]} />
            </Card>
            <Card>
              <p className="text-cyan-400 font-bold text-sm mb-2">vs Array/List</p>
              <BulletList color="text-slate-400" items={[
                "Array: O(n×L) to find all words with prefix",
                "Trie: O(p + n_results) — exponentially faster",
                "Trie avoids scanning irrelevant words entirely",
              ]} />
            </Card>
          </div>

          <NoteBox>
            Two words sharing a <strong>common prefix</strong> share all nodes for that prefix.
            Inserting "apple" after "application" costs only 2 new nodes (l, e) — not 5.
            This is why Tries are memory-efficient when the dictionary has many common prefixes.
          </NoteBox>
        </Section>

        {/* ── 2. Core Operations ── */}
        <Section id="operations">
          <SectionTitle subtitle="Insert, Search, StartsWith, Delete — all O(L)">
            Core Operations
          </SectionTitle>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <ComplexityPill label="Insert"     value="O(L)"   color="text-cyan-400" />
            <ComplexityPill label="Search"     value="O(L)"   color="text-violet-400" />
            <ComplexityPill label="StartsWith" value="O(L)"   color="text-amber-400" />
            <ComplexityPill label="Delete"     value="O(L)"   color="text-rose-400" />
          </div>
          <p className="text-slate-500 text-xs mb-6">L = length of the word/prefix. Independent of how many words are stored — this is the key power of Tries.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 mb-5 min-w-0">
            {[
              {
                op: "Insert(word)",
                color: "border-cyan-700",
                badge: "bg-cyan-900 text-cyan-300",
                steps: [
                  "Start at root.",
                  "For each character ch in word:",
                  "  If child[ch] doesn't exist → create new node.",
                  "  Move to child[ch].",
                  "After last character, set isEnd = true.",
                ],
              },
              {
                op: "Search(word)",
                color: "border-violet-700",
                badge: "bg-violet-900 text-violet-300",
                steps: [
                  "Start at root.",
                  "For each character ch in word:",
                  "  If child[ch] doesn't exist → return false.",
                  "  Move to child[ch].",
                  "Return node.isEnd (path exists AND it's a word).",
                ],
              },
              {
                op: "StartsWith(prefix)",
                color: "border-amber-700",
                badge: "bg-amber-900 text-amber-300",
                steps: [
                  "Start at root.",
                  "For each character ch in prefix:",
                  "  If child[ch] doesn't exist → return false.",
                  "  Move to child[ch].",
                  "Return true (prefix path exists, isEnd irrelevant).",
                ],
              },
              {
                op: "Delete(word)",
                color: "border-rose-700",
                badge: "bg-rose-900 text-rose-300",
                steps: [
                  "Recursively walk to end of word.",
                  "Set isEnd = false at the final node.",
                  "On the way back up: if a node has no children AND isEnd=false, delete it.",
                  "Stop deletion if a node has other children (shared prefix).",
                ],
              },
            ].map((item) => (
              <Card key={item.op} className={`border-l-4 ${item.color}`}>
                <div className="mb-3">
                  <Badge color={item.badge}>{item.op}</Badge>
                </div>
                <ol className="space-y-1 text-xs text-slate-400 font-mono">
                  {item.steps.map((s, i) => <li key={i} className="leading-relaxed">{s}</li>)}
                </ol>
              </Card>
            ))}
          </div>

          <TipBox>
            The <strong>Delete</strong> operation is the trickiest. You must not delete nodes that are
            shared by other words. Always check: does the node still have children? Is isEnd still true
            for some ancestor? Only delete a node if it is a <em>leaf with no other purpose</em>.
          </TipBox>
        </Section>

        {/* ── 3. Main Visualizer ── */}
        <Section id="visualizer">
          <SectionTitle subtitle="Insert, search, delete, and check prefixes on a live Trie">
            Interactive Trie — Operations
          </SectionTitle>
          <p className="text-slate-400 text-sm mb-5">
            Use the mode buttons to switch operations. Highlighted path shows exactly which nodes were traversed.
            Cyan-bordered nodes have the <code className="bg-slate-800 px-1 rounded text-xs">isEnd</code> flag set.
          </p>
          <Card>
            <TrieVisualizer />
          </Card>
        </Section>

        {/* ── 4. Step Insert Visualizer ── */}
        <Section id="step-insert">
          <SectionTitle subtitle="Watch each character create or follow nodes one at a time">
            Step-by-Step Insert
          </SectionTitle>
          <p className="text-slate-400 text-sm mb-5">
            Type a word and step through its insertion character by character.
            Amber nodes are newly created; cyan nodes already existed (shared prefix).
          </p>
          <Card>
            <StepInsertVisualizer />
          </Card>
        </Section>

        {/* ── 5. Autocomplete Demo ── */}
        <Section id="autocomplete">
          <SectionTitle subtitle="Real-time prefix lookup across a 60-word dictionary">
            Autocomplete System Demo
          </SectionTitle>
          <p className="text-slate-400 text-sm mb-5">
            This is exactly how search boxes work — a Trie walks to your prefix node in O(L),
            then DFS collects all completions. Results appear with each keystroke.
          </p>
          <Card>
            <AutocompleteDemo />
          </Card>
          <NoteBox>
            In production autocomplete systems, the Trie nodes also store a
            <strong> frequency count</strong> or <strong>popularity score</strong> so results
            are ranked by relevance, not just alphabetical DFS order. The structure is the same —
            just add one integer per node.
          </NoteBox>
        </Section>

        {/* ── 6. Word Batch Checker ── */}
        <Section id="batch">
          <SectionTitle subtitle="Build your own Trie dictionary and run queries">
            Word Search & Prefix Checker
          </SectionTitle>
          <p className="text-slate-400 text-sm mb-5">
            Enter a custom word list, then search for exact words or check which words share a prefix.
          </p>
          <Card>
            <WordBatchChecker />
          </Card>
        </Section>

        {/* ── 7. Node Structure ── */}
        <Section id="structure">
          <SectionTitle subtitle="How a Trie node is implemented in memory">
            Trie Node Structure
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 mb-5 min-w-0">
            <Card>
              <CardTitle>Array-based children (26 slots)</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`struct TrieNode {
    TrieNode* children[26]; // a-z
    bool isEnd;

    TrieNode() {
        fill(children,
             children + 26,
             nullptr);
        isEnd = false;
    }
};

// Pros: O(1) child lookup by index
// Cons: 26 pointers × 8 bytes = 208 bytes/node
//       Wastes memory for sparse alphabets`}</pre>
            </Card>
            <Card>
              <CardTitle>HashMap-based children (dynamic)</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`struct TrieNode {
    unordered_map<char, TrieNode*> children;
    bool isEnd = false;
};

// Pros: Memory-efficient
//       Works for any alphabet (unicode, digits)
// Cons: Hash overhead per lookup
//       Slightly slower than array indexing

// Choose based on:
// - Large/sparse alphabet → HashMap
// - Small dense alphabet  → Array`}</pre>
            </Card>
          </div>
        </Section>

        {/* ── 8. Implementations ── */}
        <Section id="implementations">
          <SectionTitle subtitle="Complete working code in C and C++">Implementations</SectionTitle>

          {/* C Implementation */}
          <Card className="mb-5">
            <CardTitle>C Implementation — Array-based Trie</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

#define ALPHABET 26

typedef struct TrieNode {
    struct TrieNode *children[ALPHABET];
    bool isEnd;
} TrieNode;

// Allocate a new node
TrieNode* newNode() {
    TrieNode* node = (TrieNode*)calloc(1, sizeof(TrieNode));
    node->isEnd = false;
    return node;
}

// ── INSERT ──────────────────────────────────────
void insert(TrieNode* root, const char* word) {
    TrieNode* curr = root;
    for (int i = 0; word[i]; i++) {
        int idx = word[i] - 'a';
        if (!curr->children[idx])
            curr->children[idx] = newNode();
        curr = curr->children[idx];
    }
    curr->isEnd = true;
}

// ── SEARCH ──────────────────────────────────────
// Returns true if exact word exists in Trie
bool search(TrieNode* root, const char* word) {
    TrieNode* curr = root;
    for (int i = 0; word[i]; i++) {
        int idx = word[i] - 'a';
        if (!curr->children[idx]) return false;
        curr = curr->children[idx];
    }
    return curr->isEnd;  // path exists AND marked as word
}

// ── STARTSWITH ──────────────────────────────────
// Returns true if any word starts with prefix
bool startsWith(TrieNode* root, const char* prefix) {
    TrieNode* curr = root;
    for (int i = 0; prefix[i]; i++) {
        int idx = prefix[i] - 'a';
        if (!curr->children[idx]) return false;
        curr = curr->children[idx];
    }
    return true;  // don't need isEnd — just prefix path
}

// ── DELETE (helper) ─────────────────────────────
bool hasChildren(TrieNode* node) {
    for (int i = 0; i < ALPHABET; i++)
        if (node->children[i]) return true;
    return false;
}

TrieNode* deleteWord(TrieNode* node, const char* word, int depth) {
    if (!node) return NULL;

    if (depth == (int)strlen(word)) {
        // Reached end of word — unmark
        node->isEnd = false;
        if (!hasChildren(node)) {
            free(node);
            return NULL;  // safe to delete this node
        }
        return node;
    }

    int idx = word[depth] - 'a';
    node->children[idx] = deleteWord(node->children[idx], word, depth + 1);

    // Delete current node if it has no children and is not end of another word
    if (!hasChildren(node) && !node->isEnd) {
        free(node);
        return NULL;
    }
    return node;
}

// ── AUTOCOMPLETE ────────────────────────────────
void dfs(TrieNode* node, char* buffer, int depth) {
    if (node->isEnd) {
        buffer[depth] = '\\0';
        printf("  %s\\n", buffer);
    }
    for (int i = 0; i < ALPHABET; i++) {
        if (node->children[i]) {
            buffer[depth] = 'a' + i;
            dfs(node->children[i], buffer, depth + 1);
        }
    }
}

void autocomplete(TrieNode* root, const char* prefix) {
    TrieNode* curr = root;
    for (int i = 0; prefix[i]; i++) {
        int idx = prefix[i] - 'a';
        if (!curr->children[idx]) {
            printf("No words with prefix \\"%s\\"\\n", prefix);
            return;
        }
        curr = curr->children[idx];
    }
    char buffer[100];
    strncpy(buffer, prefix, strlen(prefix));
    printf("Words with prefix \\"%s\\":\\n", prefix);
    dfs(curr, buffer, strlen(prefix));
}

int main() {
    TrieNode* root = newNode();

    // Insert words
    insert(root, "apple");
    insert(root, "app");
    insert(root, "apt");
    insert(root, "bat");
    insert(root, "ball");
    insert(root, "cat");

    // Search
    printf("search(\\"app\\"):   %s\\n", search(root, "app")   ? "FOUND" : "NOT FOUND");  // FOUND
    printf("search(\\"apple\\"): %s\\n", search(root, "apple") ? "FOUND" : "NOT FOUND");  // FOUND
    printf("search(\\"ap\\"):    %s\\n", search(root, "ap")    ? "FOUND" : "NOT FOUND");  // NOT FOUND (prefix only)

    // StartsWith
    printf("startsWith(\\"ap\\"): %s\\n", startsWith(root, "ap") ? "YES" : "NO");   // YES
    printf("startsWith(\\"ba\\"): %s\\n", startsWith(root, "ba") ? "YES" : "NO");   // YES
    printf("startsWith(\\"ca\\"): %s\\n", startsWith(root, "ca") ? "YES" : "NO");   // YES
    printf("startsWith(\\"xy\\"): %s\\n", startsWith(root, "xy") ? "YES" : "NO");   // NO

    // Autocomplete
    autocomplete(root, "ap");
    // Words with prefix "ap": app  apple  apt

    // Delete
    deleteWord(root, "app", 0);
    printf("After delete \\"app\\":\\n");
    printf("search(\\"app\\"): %s\\n",   search(root, "app")   ? "FOUND" : "NOT FOUND");  // NOT FOUND
    printf("search(\\"apple\\"): %s\\n", search(root, "apple") ? "FOUND" : "NOT FOUND");  // FOUND (shared path kept)

    return 0;
}`}</pre>
          </Card>

          {/* C++ Class Implementation */}
          <Card className="mb-5">
            <CardTitle>C++ Class Implementation (LeetCode-style)</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`#include <iostream>
#include <unordered_map>
#include <vector>
#include <string>
using namespace std;

class TrieNode {
public:
    unordered_map<char, TrieNode*> children;
    bool isEnd = false;
};

class Trie {
    TrieNode* root;

public:
    Trie() { root = new TrieNode(); }

    // ── INSERT ──────────────────────────────
    void insert(const string& word) {
        TrieNode* curr = root;
        for (char ch : word) {
            if (!curr->children.count(ch))
                curr->children[ch] = new TrieNode();
            curr = curr->children[ch];
        }
        curr->isEnd = true;
    }

    // ── SEARCH ──────────────────────────────
    bool search(const string& word) {
        TrieNode* curr = root;
        for (char ch : word) {
            if (!curr->children.count(ch)) return false;
            curr = curr->children[ch];
        }
        return curr->isEnd;
    }

    // ── STARTSWITH ──────────────────────────
    bool startsWith(const string& prefix) {
        TrieNode* curr = root;
        for (char ch : prefix) {
            if (!curr->children.count(ch)) return false;
            curr = curr->children[ch];
        }
        return true;
    }

    // ── AUTOCOMPLETE ─────────────────────────
    vector<string> autocomplete(const string& prefix) {
        TrieNode* curr = root;
        for (char ch : prefix) {
            if (!curr->children.count(ch)) return {};
            curr = curr->children[ch];
        }
        vector<string> results;
        dfs(curr, prefix, results);
        return results;
    }

    // ── COUNT WORDS WITH PREFIX ───────────────
    int countPrefix(const string& prefix) {
        TrieNode* curr = root;
        for (char ch : prefix) {
            if (!curr->children.count(ch)) return 0;
            curr = curr->children[ch];
        }
        return countWords(curr);
    }

    // ── DELETE ───────────────────────────────
    void deleteWord(const string& word) {
        del(root, word, 0);
    }

private:
    void dfs(TrieNode* node, string current, vector<string>& results) {
        if (results.size() >= 10) return;   // limit results
        if (node->isEnd) results.push_back(current);
        for (auto& [ch, child] : node->children)
            dfs(child, current + ch, results);
    }

    int countWords(TrieNode* node) {
        int count = node->isEnd ? 1 : 0;
        for (auto& [_, child] : node->children)
            count += countWords(child);
        return count;
    }

    bool del(TrieNode* node, const string& word, int idx) {
        if (idx == word.size()) {
            if (!node->isEnd) return false;
            node->isEnd = false;
            return node->children.empty();
        }
        char ch = word[idx];
        if (!node->children.count(ch)) return false;
        bool shouldDelete = del(node->children[ch], word, idx + 1);
        if (shouldDelete) {
            delete node->children[ch];
            node->children.erase(ch);
            return !node->isEnd && node->children.empty();
        }
        return false;
    }
};

int main() {
    Trie trie;

    // Insert
    vector<string> words = {"apple","app","apt","application","bat","ball","ban","cat"};
    for (auto& w : words) trie.insert(w);

    // Search
    cout << boolalpha;
    cout << "search('apple'): "  << trie.search("apple")  << endl;  // true
    cout << "search('ap'):    "  << trie.search("ap")     << endl;  // false (prefix only)
    cout << "search('app'):   "  << trie.search("app")    << endl;  // true

    // StartsWith
    cout << "startsWith('ap'): " << trie.startsWith("ap") << endl;  // true
    cout << "startsWith('ba'): " << trie.startsWith("ba") << endl;  // true
    cout << "startsWith('xy'): " << trie.startsWith("xy") << endl;  // false

    // Autocomplete
    cout << "\\nAutocomplete 'ap': " << endl;
    for (auto& s : trie.autocomplete("ap"))
        cout << "  " << s << endl;
    // app, apple, application, apt

    // Count
    cout << "\\nWords with prefix 'app': " << trie.countPrefix("app") << endl; // 3

    // Delete
    trie.deleteWord("app");
    cout << "After delete 'app':" << endl;
    cout << "search('app'):   " << trie.search("app")   << endl;  // false
    cout << "search('apple'): " << trie.search("apple") << endl;  // true

    return 0;
}`}</pre>
          </Card>

          {/* Compressed Trie note */}
          <Card className="mb-5">
            <CardTitle>C++ — Word Search II Pattern (Trie + DFS on Grid)</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`// LeetCode 212 — Word Search II
// Find all words from a dictionary that exist in a character grid
// Strategy: Build Trie from dictionary, then DFS from each cell

class Solution {
    struct TrieNode {
        TrieNode* ch[26] = {};
        string word;  // stores full word at end node
    };

public:
    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        // Build Trie
        TrieNode* root = new TrieNode();
        for (auto& w : words) {
            auto* node = root;
            for (char c : w) {
                if (!node->ch[c - 'a'])
                    node->ch[c - 'a'] = new TrieNode();
                node = node->ch[c - 'a'];
            }
            node->word = w;
        }

        int R = board.size(), C = board[0].size();
        vector<string> result;

        function<void(int, int, TrieNode*)> dfs = [&](int r, int c, TrieNode* node) {
            if (r < 0 || r >= R || c < 0 || c >= C) return;
            char ch = board[r][c];
            if (ch == '#' || !node->ch[ch - 'a']) return;

            node = node->ch[ch - 'a'];
            if (!node->word.empty()) {
                result.push_back(node->word);
                node->word.clear();  // avoid duplicates
            }

            board[r][c] = '#';  // mark visited
            dfs(r+1,c,node); dfs(r-1,c,node);
            dfs(r,c+1,node); dfs(r,c-1,node);
            board[r][c] = ch;   // restore
        };

        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++)
                dfs(r, c, root);

        return result;
    }
};`}</pre>
          </Card>
        </Section>

        {/* ── 9. Trie Variants ── */}
        <Section id="variants">
          <SectionTitle subtitle="Compressed Trie, Suffix Trie, Ternary Search Trie, and more">
            Trie Variants
          </SectionTitle>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                title: "Compressed Trie (Radix Tree / Patricia Tree)",
                icon: "🗜️",
                color: "border-cyan-700",
                desc: "Merges chains of single-child nodes into one edge labeled with multiple characters. 'apple' stored as one edge 'apple' instead of 5 nodes. Used in Linux kernel routing tables.",
                complexity: "O(L) operations, much less memory",
              },
              {
                title: "Suffix Trie / Suffix Tree",
                icon: "📝",
                color: "border-violet-700",
                desc: "Contains ALL suffixes of a string. Enables O(m) substring search where m = pattern length. Powerful for bioinformatics (DNA matching) and text indexing.",
                complexity: "O(n²) build naive / O(n) with Ukkonen's",
              },
              {
                title: "Ternary Search Trie (TST)",
                icon: "🌿",
                color: "border-emerald-700",
                desc: "Each node has 3 children: less-than, equal, greater-than. Space-efficient alternative to 26-child array. Popular in spell-checkers and IP routing.",
                complexity: "O(L log A) with good memory usage",
              },
              {
                title: "Bitwise Trie (Binary Trie)",
                icon: "🔢",
                color: "border-amber-700",
                desc: "Stores integers bit by bit (0 or 1 per node). Used for maximum XOR problems, IP routing (longest prefix match), and bitmask DP optimizations.",
                complexity: "O(32) or O(64) per operation",
              },
              {
                title: "Double-Array Trie (DAT)",
                icon: "⚡",
                color: "border-orange-700",
                desc: "Represents the Trie as two compact integer arrays (base & check). Extremely fast lookup, very cache-friendly. Used in Japanese morphological analyzers (MeCab).",
                complexity: "O(L) with minimal memory overhead",
              },
              {
                title: "Trie with Frequency / Rank",
                icon: "📊",
                color: "border-rose-700",
                desc: "Each node stores a frequency count of words passing through it. Autocomplete returns top-k results by frequency rather than alphabetically. Used in search engines.",
                complexity: "O(L) insert/search + priority queue for top-k",
              },
            ].map((v) => (
              <Card key={v.title} className={`border-l-4 ${v.color}`}>
                <div className="flex items-start gap-3 mb-2">
                  <span className="text-2xl">{v.icon}</span>
                  <p className="text-white font-bold text-sm">{v.title}</p>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed mb-2">{v.desc}</p>
                <span className="font-mono text-xs text-cyan-400">{v.complexity}</span>
              </Card>
            ))}
          </div>
        </Section>

        {/* ── 10. Complexity Summary ── */}
        <Section id="complexity">
          <SectionTitle>Time & Space Complexity</SectionTitle>
          <div className="w-full min-w-0 overflow-hidden mb-5">
            <table className="w-full table-fixed border-collapse text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
              <thead>
                <tr className="bg-slate-800">
                  <th className="w-[24%] px-1 py-2 sm:px-3 sm:py-3 text-left text-slate-300 rounded-tl-xl break-words leading-tight">Operation</th>
                  <th className="px-4 py-3 text-center text-cyan-400">Trie</th>
                  <th className="px-4 py-3 text-center text-amber-400">Hash Map</th>
                  <th className="px-4 py-3 text-center text-violet-400">BST</th>
                  <th className="px-4 py-3 text-center text-slate-400 rounded-tr-xl">Notes</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Insert word",        "O(L)",         "O(L)",         "O(L log n)",     "L = word length"],
                  ["Search exact word",  "O(L)",         "O(L)",         "O(L log n)",     "Hash: collision risk"],
                  ["Prefix search",      "O(p)",         "O(n × L)",     "O(L log n)",     "Trie's biggest advantage"],
                  ["Autocomplete (k)",   "O(p + k)",     "O(n × L)",     "O(n × L)",       "p = prefix length"],
                  ["Delete word",        "O(L)",         "O(L)",         "O(L log n)",     "Trie: careful node removal"],
                  ["Count words w/ prefix","O(p + words)","O(n × L)",   "O(n × L)",       "Natural DFS on Trie"],
                  ["Space",              "O(N×L×A)",     "O(N×L)",       "O(N×L)",         "A=alphabet, N=words"],
                ].map(([op, trie, hash, bst, note], i) => (
                  <tr key={i} className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-900/30" : ""}`}>
                    <td className="px-4 py-3 text-white font-medium">{op}</td>
                    <td className="px-1 py-2 sm:px-3 sm:py-3 text-center font-mono break-words leading-tight text-cyan-400">{trie}</td>
                    <td className="px-1 py-2 sm:px-3 sm:py-3 text-center font-mono break-words leading-tight text-amber-400">{hash}</td>
                    <td className="px-1 py-2 sm:px-3 sm:py-3 text-center font-mono break-words leading-tight text-violet-400">{bst}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 text-xs">N = number of words, L = average word length, p = prefix length, A = alphabet size (26 for a–z)</p>
        </Section>

        {/* ── 11. Applications ── */}
        <Section id="applications">
          <SectionTitle>Real-World Applications</SectionTitle>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { icon: "🔍", title: "Search Autocomplete", desc: "Google, YouTube, IDE IntelliSense — show suggestions after each keystroke using prefix DFS." },
              { icon: "📖", title: "Spell Checker", desc: "Validate words against dictionary in O(L). Suggest corrections by BFS near-misses from the last valid node." },
              { icon: "🌐", title: "IP Routing (LPM)", desc: "Routers use Bitwise Tries for Longest Prefix Match — find the most specific route for an IP address." },
              { icon: "🗜️", title: "Data Compression", desc: "LZW compression builds a Trie of previously seen substrings to encode repeated patterns with shorter codes." },
              { icon: "🧬", title: "DNA Sequence Search", desc: "Suffix Trees (Trie variant) enable O(m) search for a DNA pattern in a genome of billions of base pairs." },
              { icon: "📱", title: "Phone Keyboard T9", desc: "T9 predictive text maps digit sequences to word candidates stored in a Trie keyed by digit patterns." },
              { icon: "🔒", title: "XOR Problems", desc: "Bitwise Tries find the maximum XOR pair in an array — traverse bits of each number to pick the opposite bit." },
              { icon: "🗂️", title: "File System Indexing", desc: "Directory path lookups (cd, ls) in some file systems use Patricia Trees (compressed Tries)." },
              { icon: "🎮", title: "Word Games", desc: "Boggle, Scrabble solvers use Tries to prune invalid paths early — if no word starts with 'XQ', stop immediately." },
            ].map((app) => (
              <Card key={app.title}>
                <div className="text-2xl mb-2">{app.icon}</div>
                <p className="text-white font-bold text-sm mb-1">{app.title}</p>
                <p className="text-slate-400 text-xs leading-relaxed">{app.desc}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* ── 12. Quiz ── */}
        <Section id="quiz">
          <SectionTitle subtitle="10 questions covering Trie operations, complexity, and applications">
            MCQ Quiz
          </SectionTitle>
          <Quiz />
        </Section>

        {/* ── 13. Interview Questions ── */}
        <Section id="interview">
          <SectionTitle>Interview Questions</SectionTitle>
          <div className="space-y-3">
            {[
              "What is a Trie? How does it differ from a Hash Map and a BST for string operations?",
              "Walk through inserting the word 'catch' into a Trie that already contains 'cat'. Which nodes are shared?",
              "Implement search() for a Trie. Why must you check isEnd even after traversing all characters?",
              "How would you implement autocomplete using a Trie? What is the time complexity?",
              "Explain the delete operation in a Trie. What makes it tricky compared to insert?",
              "What is the space complexity of a Trie? When is a Trie more memory-efficient than a Hash Map?",
              "How would you use a Trie to count all words with a given prefix?",
              "What is a Compressed Trie (Radix Tree)? How does it save memory?",
              "How do Bitwise Tries solve the 'Maximum XOR of Two Numbers in an Array' problem?",
              "Design a system for top-k autocomplete suggestions ranked by frequency using a Trie.",
            ].map((q, i) => (
              <div key={i} className="flex gap-3 bg-slate-800 rounded-xl px-4 py-3">
                <span className="text-violet-500 font-bold text-sm shrink-0 w-6">{i + 1}.</span>
                <p className="text-slate-300 text-sm">{q}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 14. LeetCode ── */}
        <Section id="leetcode">
          <SectionTitle>Recommended LeetCode Problems</SectionTitle>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
            {[
              { num: 208, title: "Implement Trie (Prefix Tree)", diff: "Medium", tag: "Trie" },
              { num: 211, title: "Design Add and Search Words Data Structure", diff: "Medium", tag: "Trie / DFS" },
              { num: 212, title: "Word Search II", diff: "Hard", tag: "Trie / Backtracking" },
              { num: 648, title: "Replace Words", diff: "Medium", tag: "Trie" },
              { num: 677, title: "Map Sum Pairs", diff: "Medium", tag: "Trie" },
              { num: 720, title: "Longest Word in Dictionary", diff: "Medium", tag: "Trie" },
              { num: 1268, title: "Search Suggestions System", diff: "Medium", tag: "Trie" },
              { num: 421, title: "Maximum XOR of Two Numbers in an Array", diff: "Medium", tag: "Bitwise Trie" },
              { num: 1707, title: "Maximum XOR With an Element From Array", diff: "Hard", tag: "Bitwise Trie" },
              { num: 1032, title: "Stream of Characters", diff: "Hard", tag: "Trie" },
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

        {/* ── 15. Quick Revision ── */}
        <div className="bg-gradient-to-br from-violet-950/50 to-slate-900 border border-violet-800/50 p-8 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold text-violet-400 mb-5">⚡ Quick Revision Notes</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Trie = Prefix Tree — stores strings character by character, sharing common prefixes",
              "Each node: children map (up to 26) + isEnd boolean flag",
              "Insert / Search / Delete / StartsWith — all O(L) where L = word length",
              "Search must check BOTH path exists AND isEnd=true at final node",
              "StartsWith only checks path exists — isEnd is irrelevant for prefix check",
              "Delete: set isEnd=false; only remove leaf nodes with no children (shared nodes preserved)",
              "Space: O(N×L×A) worst case; use HashMap children for sparse alphabets",
              "Autocomplete: walk to prefix node O(p), then DFS collect all words O(n_results)",
              "Compressed Trie (Radix Tree): merge single-child chains → saves memory",
              "Suffix Tree: all suffixes of a string → O(m) substring search",
              "Bitwise Trie: store integers bit by bit → max XOR, IP routing (LPM)",
              "Trie beats HashMap for prefix search; HashMap beats Trie for pure exact lookup",
              "Key LeetCode pattern: Trie + DFS/BFS on grid (Word Search II #212)",
              "Add frequency/count per node → rank autocomplete results by popularity",
            ].map((note, i) => (
              <div key={i} className="flex items-start gap-2 text-slate-300 text-xs">
                <span className="text-violet-500 mt-0.5 shrink-0">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}