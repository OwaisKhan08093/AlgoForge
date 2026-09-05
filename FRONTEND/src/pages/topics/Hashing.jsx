import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   1. SYNTAX HIGHLIGHTING & EDITORIAL CODE
───────────────────────────────────────── */
const KW_LIST =
  "int|void|char|bool|string|vector|queue|priority_queue|greater|pair|stack|unordered_map|unordered_set|map|set|list|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include";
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
   3. HASH FUNCTIONS ALGORITHMS
───────────────────────────────────────── */
function simpleHash(key, size) {
  let hash = 0;
  const str = String(key);
  for (let i = 0; i < str.length; i++) hash += str.charCodeAt(i);
  return hash % size;
}

function polynomialHash(key, size) {
  let hash = 0;
  const P = 31;
  let pow = 1;
  const str = String(key);
  for (let i = 0; i < str.length; i++) {
    const v = str.charCodeAt(i) - 96 > 0 ? str.charCodeAt(i) - 96 : str.charCodeAt(i);
    hash = (hash + v * pow) % size;
    pow = (pow * P) % size;
  }
  return hash;
}

function djb2Hash(key, size) {
  let hash = 5381;
  const str = String(key);
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash + str.charCodeAt(i)) & 0x7fffffff;
  }
  return hash % size;
}

/* ─────────────────────────────────────────
   4. INTERACTIVE VISUALIZERS
───────────────────────────────────────── */

// 4A. Hash Function Step-by-Step Visualizer
function HashFunctionVisualizer() {
  const TABLE_SIZE = 11;
  const [keyInput, setKeyInput] = useState("algo");
  const [hashFn, setHashFn] = useState("division");
  const [computed, setComputed] = useState(null);
  const [rawHashVal, setRawHashVal] = useState(null);
  const [steps, setSteps] = useState([]);
  const [statusMsg, setStatusMsg] = useState(null);

  const computeWith = (keyStr, fnType) => {
    const key = (keyStr !== undefined ? keyStr : keyInput).trim();
    const fn = fnType || hashFn;
    if (!key) {
      setStatusMsg("Please enter a key to compute its hash.");
      setComputed(null);
      setRawHashVal(null);
      setSteps([]);
      return;
    }
    setStatusMsg(null);
    let idx = 0;
    let rawHash = 0;
    const stepsArr = [];

    if (fn === "division") {
      let sum = 0;
      for (let i = 0; i < key.length; i++) {
        const code = key.charCodeAt(i);
        sum += code;
        stepsArr.push(`'${key[i]}' (ASCII ${code}) → Running ASCII sum = ${sum}`);
      }
      rawHash = sum;
      idx = sum % TABLE_SIZE;
      stepsArr.push(`Total ASCII Sum = ${rawHash}`);
      stepsArr.push(`${rawHash} mod ${TABLE_SIZE} = ${idx}  ← Destination Bucket`);
    } else if (fn === "polynomial") {
      let hash = 0;
      const P = 31;
      for (let i = 0; i < key.length; i++) {
        const code = key.charCodeAt(i);
        const prev = hash;
        hash = ((hash * P) + code) >>> 0;
        stepsArr.push(`'${key[i]}' (ASCII ${code}): (${prev} × 31 + ${code}) → Hash = ${hash}`);
      }
      rawHash = hash;
      idx = hash % TABLE_SIZE;
      stepsArr.push(`Final 32-bit Polynomial Hash = ${rawHash}`);
      stepsArr.push(`${rawHash} mod ${TABLE_SIZE} = ${idx}  ← Destination Bucket`);
    } else {
      let hash = 5381;
      stepsArr.push(`Initial seed = 5381`);
      for (let i = 0; i < key.length; i++) {
        const code = key.charCodeAt(i);
        const prev = hash;
        hash = (((hash << 5) + hash) + code) >>> 0;
        stepsArr.push(`'${key[i]}' (ASCII ${code}): ((${prev} << 5) + ${prev} + ${code}) → Hash = ${hash}`);
      }
      rawHash = hash;
      idx = hash % TABLE_SIZE;
      stepsArr.push(`Final 32-bit DJB2 Hash = ${rawHash}`);
      stepsArr.push(`${rawHash} mod ${TABLE_SIZE} = ${idx}  ← Destination Bucket`);
    }

    setRawHashVal(rawHash);
    setComputed(idx);
    setSteps(stepsArr);
  };

  const compute = () => computeWith(keyInput, hashFn);

  useEffect(() => {
    computeWith(keyInput, hashFn);
  }, [hashFn]);

  const algoLabels = {
    division: "Division (ASCII Sum)",
    polynomial: "Polynomial (Base 31)",
    djb2: "DJB2 (Bit Shift)",
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 mb-6 shadow-2xs">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 mb-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
            Interactive Hash Computation &amp; Bucket Mapping
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Table Size m = {TABLE_SIZE} (Prime). Watch each character transform into a final bucket index.
          </p>
        </div>
        <Badge color="blue">m = {TABLE_SIZE} SLOTS</Badge>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <input
          type="text"
          value={keyInput}
          onChange={(e) => setKeyInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && compute()}
          placeholder="Enter a key (e.g. data)"
          className="w-full sm:w-64 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-mono text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none transition-colors"
        />

        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            ["division", "Division (ASCII Sum)"],
            ["polynomial", "Polynomial (Base 31)"],
            ["djb2", "DJB2 (Bit Shift)"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setHashFn(id);
                computeWith(keyInput, id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                hashFn === id
                  ? "bg-slate-900 text-white shadow-2xs"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={compute}
          className="cursor-pointer inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-blue-700 font-mono active:scale-[0.98]"
        >
          Compute Hash →
        </button>
      </div>

      {/* Metrics Row: Key, Algorithm, Raw Hash, and Bucket Index */}
      {computed !== null && rawHashVal !== null && (
        <div className="flex flex-wrap items-center gap-3 p-3 mb-4 rounded-xl border border-blue-200 bg-blue-50/50 font-mono text-xs">
          <div>
            <span className="text-slate-500">Key: </span>
            <span className="font-bold text-slate-900">"{keyInput.trim()}"</span>
          </div>
          <span className="text-slate-300">•</span>
          <div>
            <span className="text-slate-500">Algorithm: </span>
            <span className="font-bold text-blue-800">{algoLabels[hashFn]}</span>
          </div>
          <span className="text-slate-300">•</span>
          <div>
            <span className="text-slate-500">Raw Hash: </span>
            <span className="font-bold text-amber-900">{rawHashVal}</span>
          </div>
          <span className="text-slate-300">•</span>
          <div>
            <span className="text-slate-500">Destination Bucket: </span>
            <span className="font-bold text-emerald-700">[{computed}] ({rawHashVal} % {TABLE_SIZE} = {computed})</span>
          </div>
        </div>
      )}

      {statusMsg && (
        <div className="p-3 mb-4 rounded-xl border border-amber-300 bg-amber-50 font-mono text-xs text-amber-900">
          {statusMsg}
        </div>
      )}

      {/* Table Slots */}
      <div className="grid grid-cols-6 sm:grid-cols-11 gap-1.5 sm:gap-2 mb-4">
        {Array.from({ length: TABLE_SIZE }, (_, i) => {
          const isTarget = computed === i;
          return (
            <div
              key={i}
              className={`rounded-xl border p-2 text-center transition-all duration-200 ${
                isTarget
                  ? "border-blue-600 bg-blue-50/80 shadow-xs ring-2 ring-blue-500/20"
                  : "border-slate-200 bg-slate-50/50"
              }`}
            >
              <span className="text-[10px] font-mono text-slate-500 block">Slot</span>
              <span
                className={`text-xs sm:text-sm font-mono font-bold ${
                  isTarget ? "text-blue-700" : "text-slate-700"
                }`}
              >
                [{i}]
              </span>
              {isTarget && (
                <span className="mt-1 block text-[10px] font-bold text-blue-700 font-mono">
                  TARGET
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Step Breakdown */}
      {steps.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-4 text-xs font-mono space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
            Computation Breakdown:
          </span>
          {steps.map((s, i) => (
            <div
              key={i}
              className={i === steps.length - 1 ? "text-blue-800 font-bold pt-1" : "text-slate-700"}
            >
              {i === steps.length - 1 ? "→ " : "• "}
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// 4B. Separate Chaining Visualizer
function ChainingVisualizer() {
  const TABLE_SIZE = 7;
  const [table, setTable] = useState([
    ["apple"],
    [],
    ["banana", "grape"],
    [],
    ["orange"],
    ["mango"],
    [],
  ]);
  const [keyInput, setKeyInput] = useState("");
  const [lastOp, setLastOp] = useState({
    type: "ready",
    msg: "Table ready. Insert, search, or delete keys using modulo hashing.",
  });
  const [highlightIdx, setHighlightIdx] = useState(null);

  const getIdx = (k) => simpleHash(k, TABLE_SIZE);

  const handleInsert = () => {
    const k = keyInput.trim();
    if (!k) return;
    const idx = getIdx(k);
    setTable((prev) => {
      const next = prev.map((bucket) => [...bucket]);
      if (!next[idx].includes(k)) {
        next[idx].push(k);
        setLastOp({
          type: "success",
          msg: `Inserted "${k}" at Bucket [${idx}] (Chain length: ${next[idx].length})`,
        });
      } else {
        setLastOp({
          type: "warning",
          msg: `Key "${k}" already exists in Bucket [${idx}]!`,
        });
      }
      return next;
    });
    setHighlightIdx(idx);
    setKeyInput("");
    setTimeout(() => setHighlightIdx(null), 1500);
  };

  const handleSearch = () => {
    const k = keyInput.trim();
    if (!k) return;
    const idx = getIdx(k);
    const found = table[idx].includes(k);
    setHighlightIdx(idx);
    if (found) {
      const pos = table[idx].indexOf(k);
      setLastOp({
        type: "success",
        msg: `Found "${k}" in Bucket [${idx}] at chain position ${pos + 1}!`,
      });
    } else {
      setLastOp({
        type: "error",
        msg: `Key "${k}" NOT found in Bucket [${idx}] (searched ${table[idx].length} nodes).`,
      });
    }
    setTimeout(() => setHighlightIdx(null), 1500);
  };

  const handleDelete = () => {
    const k = keyInput.trim();
    if (!k) return;
    const idx = getIdx(k);
    setHighlightIdx(idx);
    if (table[idx].includes(k)) {
      setTable((prev) => {
        const next = prev.map((bucket) => [...bucket]);
        next[idx] = next[idx].filter((x) => x !== k);
        return next;
      });
      setLastOp({
        type: "success",
        msg: `Deleted "${k}" from Bucket [${idx}]. Node spliced out of linked chain.`,
      });
      setKeyInput("");
    } else {
      setLastOp({
        type: "error",
        msg: `Cannot delete "${k}": Key does not exist in Bucket [${idx}].`,
      });
    }
    setTimeout(() => setHighlightIdx(null), 1500);
  };

  const handleReset = () => {
    setTable(Array.from({ length: TABLE_SIZE }, () => []));
    setLastOp({ type: "ready", msg: "Table cleared." });
    setHighlightIdx(null);
    setKeyInput("");
  };

  const handleDemo = () => {
    const sample = ["alice", "bob", "charlie", "david", "emma", "frank", "grace", "helen"];
    const next = Array.from({ length: TABLE_SIZE }, () => []);
    sample.forEach((s) => {
      const i = simpleHash(s, TABLE_SIZE);
      next[i].push(s);
    });
    setTable(next);
    setLastOp({
      type: "success",
      msg: "Demo loaded: 8 keys distributed across 7 buckets. Observe chain lengths!",
    });
    setHighlightIdx(null);
  };

  const totalKeys = table.reduce((acc, b) => acc + b.length, 0);
  const loadFactor = (totalKeys / TABLE_SIZE).toFixed(2);

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 mb-6 shadow-2xs">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 mb-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
            Separate Chaining Interactive Visualizer
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Bucket array holding singly linked lists. Table size m = {TABLE_SIZE}, Stored keys n ={" "}
            {totalKeys}, Load factor α = {loadFactor}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge color={Number(loadFactor) > 1.0 ? "yellow" : "blue"}>α = {loadFactor}</Badge>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <input
          type="text"
          value={keyInput}
          onChange={(e) => setKeyInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleInsert()}
          placeholder="Key (e.g. cherry)"
          className="w-full sm:w-44 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs font-mono text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
        />
        <button
          onClick={handleInsert}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-semibold"
        >
          + Insert
        </button>
        <button
          onClick={handleSearch}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-mono text-xs font-semibold"
        >
          🔍 Search
        </button>
        <button
          onClick={handleDelete}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 font-mono text-xs font-semibold"
        >
          ✕ Delete
        </button>
        <button
          onClick={handleDemo}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl border border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-xs font-semibold ml-auto"
        >
          Load Demo
        </button>
        <button
          onClick={handleReset}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 font-mono text-xs font-semibold"
        >
          Reset
        </button>
      </div>

      {/* Buckets & Linked Chains */}
      <div className="space-y-2.5 mb-4">
        {table.map((bucket, i) => {
          const isHighlighted = highlightIdx === i;
          return (
            <div
              key={i}
              className={`flex items-center gap-2 p-2 rounded-xl border transition-all ${
                isHighlighted
                  ? "border-blue-500 bg-blue-50/50"
                  : "border-slate-200 bg-slate-50/40"
              }`}
            >
              {/* Head Bucket Cell */}
              <div className="w-16 sm:w-20 shrink-0 flex items-center justify-between px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white shadow-2xs">
                <span className="text-[10px] font-mono font-bold text-slate-500">Slot</span>
                <span className="text-xs sm:text-sm font-mono font-bold text-blue-700">[{i}]</span>
              </div>

              <span className="text-slate-400 font-mono text-xs shrink-0">→</span>

              {/* Chain nodes */}
              <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                {bucket.length === 0 ? (
                  <span className="text-slate-400 font-mono text-xs italic px-2">NULL (empty)</span>
                ) : (
                  bucket.map((key, j) => (
                    <div key={j} className="flex items-center gap-1.5">
                      <div className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-mono font-semibold text-slate-900 shadow-2xs flex items-center gap-1.5">
                        <span>{key}</span>
                        <span className="text-[9px] text-slate-400 font-mono">#{j}</span>
                      </div>
                      {j < bucket.length - 1 && (
                        <span className="text-blue-500 font-mono text-xs">→</span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Operation Log */}
      <div
        className={`rounded-xl border px-3.5 py-2.5 text-xs font-mono ${
          lastOp.type === "success"
            ? "border-emerald-300 bg-emerald-50 text-emerald-900"
            : lastOp.type === "error"
            ? "border-rose-300 bg-rose-50 text-rose-900"
            : lastOp.type === "warning"
            ? "border-amber-300 bg-amber-50 text-amber-900"
            : "border-slate-200 bg-slate-50 text-slate-700"
        }`}
      >
        {lastOp.msg}
      </div>
    </div>
  );
}

// 4C. Open Addressing & Tombstone Visualizer
const TOMBSTONE = "__TOMBSTONE__";
const OPEN_ADDRESSING_TABLE_SIZE = 11;

// Single shared source of truth for generating probe indices
function getOpenAddressingProbeIndex(k, i, method, tableSize = OPEN_ADDRESSING_TABLE_SIZE) {
  const base = simpleHash(k, tableSize);
  if (method === "linear") {
    return (base + i) % tableSize;
  }
  if (method === "quadratic") {
    return (base + i * i) % tableSize;
  }
  if (method === "double") {
    // Secondary hash step size must be non-zero and coprime to tableSize (11)
    const step = 7 - (simpleHash(k, 7) % 7);
    return (base + i * step) % tableSize;
  }
  return base;
}

// Generate demo state dynamically using the exact same insertion and deletion functions
function buildOpenAddressingDemoTable(method, tableSize = OPEN_ADDRESSING_TABLE_SIZE) {
  const tbl = Array(tableSize).fill(null);

  const insertKey = (key) => {
    let firstTombstone = null;
    for (let i = 0; i < tableSize; i++) {
      const idx = getOpenAddressingProbeIndex(key, i, method, tableSize);
      if (tbl[idx] === TOMBSTONE && firstTombstone === null) {
        firstTombstone = idx;
      }
      if (tbl[idx] === key) return idx;
      if (tbl[idx] === null) {
        const dest = firstTombstone !== null ? firstTombstone : idx;
        tbl[dest] = key;
        return dest;
      }
    }
    if (firstTombstone !== null) {
      tbl[firstTombstone] = key;
      return firstTombstone;
    }
  };

  const deleteKey = (key) => {
    for (let i = 0; i < tableSize; i++) {
      const idx = getOpenAddressingProbeIndex(key, i, method, tableSize);
      if (tbl[idx] === null) return false;
      if (tbl[idx] === key) {
        tbl[idx] = TOMBSTONE;
        return idx;
      }
    }
    return false;
  };

  // Seed with base keys and temporary keys
  insertKey("alpha");
  insertKey("beta");
  insertKey("data");
  insertKey("code");
  insertKey("gamma");
  insertKey("delta");
  insertKey("theta");

  // Delete 'data' and 'code' to generate genuine tombstones along real probe paths
  deleteKey("data");
  deleteKey("code");

  return tbl;
}

function OpenAddressingVisualizer() {
  const TABLE_SIZE = OPEN_ADDRESSING_TABLE_SIZE;
  const [probeType, setProbeType] = useState("linear");
  const [table, setTable] = useState(() => buildOpenAddressingDemoTable("linear"));
  const [keyInput, setKeyInput] = useState("");
  const [probeSeq, setProbeSeq] = useState([]);
  const [lastOp, setLastOp] = useState({
    type: "ready",
    msg: "Select probe type (Linear, Quadratic, Double Hash) and insert/search/delete keys.",
  });

  const getProbeIndex = (k, i, pType = probeType) =>
    getOpenAddressingProbeIndex(k, i, pType, TABLE_SIZE);

  const handleInsert = () => {
    const k = keyInput.trim();
    if (!k) return;
    const seq = [];
    const tbl = [...table];
    let firstTombstone = null;

    for (let i = 0; i < TABLE_SIZE; i++) {
      const idx = getProbeIndex(k, i);
      seq.push(idx);

      if (tbl[idx] === TOMBSTONE && firstTombstone === null) {
        firstTombstone = idx;
      }

      if (tbl[idx] === k) {
        setProbeSeq(seq);
        setLastOp({
          type: "warning",
          msg: `Key "${k}" is already present at Slot [${idx}]!`,
        });
        return;
      }

      if (tbl[idx] === null) {
        const dest = firstTombstone !== null ? firstTombstone : idx;
        tbl[dest] = k;
        setTable(tbl);
        setProbeSeq(seq);
        setLastOp({
          type: "success",
          msg: `Inserted "${k}" at Slot [${dest}] after probe sequence: ${seq.map((s) => `[${s}]`).join(" → ")}. ${
            firstTombstone !== null ? `(Reused tombstone slot [${dest}]!)` : ""
          }`,
        });
        setKeyInput("");
        return;
      }
    }

    if (firstTombstone !== null) {
      tbl[firstTombstone] = k;
      setTable(tbl);
      setProbeSeq(seq);
      setLastOp({
        type: "success",
        msg: `Inserted "${k}" into reused Tombstone slot [${firstTombstone}] after probe sequence: ${seq.map((s) => `[${s}]`).join(" → ")}.`,
      });
      setKeyInput("");
      return;
    }

    setProbeSeq(seq);
    setLastOp({
      type: "error",
      msg: `Hash table is completely FULL! Cannot insert "${k}". Trigger Rehash!`,
    });
  };

  const handleSearch = () => {
    const k = keyInput.trim();
    if (!k) return;
    const seq = [];

    for (let i = 0; i < TABLE_SIZE; i++) {
      const idx = getProbeIndex(k, i);
      seq.push(idx);

      // Target key found
      if (table[idx] === k) {
        setProbeSeq(seq);
        setLastOp({
          type: "success",
          msg: `Found "${k}" at Slot [${idx}] after probe sequence: ${seq.map((s) => `[${s}]`).join(" → ")}!`,
        });
        return;
      }

      // Empty slot reached: key was never inserted along this probe path
      if (table[idx] === null) {
        setProbeSeq(seq);
        setLastOp({
          type: "error",
          msg: `"${k}" NOT found. Probe halted at empty Slot [${idx}] after probe sequence: ${seq.map((s) => `[${s}]`).join(" → ")}.`,
        });
        return;
      }

      // If slot is TOMBSTONE or occupied with a different key, continue probing!
    }

    setProbeSeq(seq);
    setLastOp({
      type: "error",
      msg: `"${k}" NOT found after examining all ${TABLE_SIZE} slots (${seq.map((s) => `[${s}]`).join(" → ")}).`,
    });
  };

  const handleDelete = () => {
    const k = keyInput.trim();
    if (!k) return;
    const seq = [];
    const tbl = [...table];

    for (let i = 0; i < TABLE_SIZE; i++) {
      const idx = getProbeIndex(k, i);
      seq.push(idx);

      // Target key found: mark as TOMBSTONE to preserve search paths
      if (tbl[idx] === k) {
        tbl[idx] = TOMBSTONE;
        setTable(tbl);
        setProbeSeq(seq);
        setLastOp({
          type: "success",
          msg: `Deleted "${k}" at Slot [${idx}]. Marked as TOMBSTONE [DEL] to preserve future search paths. Probe sequence: ${seq.map((s) => `[${s}]`).join(" → ")}.`,
        });
        setKeyInput("");
        return;
      }

      // Empty slot reached: key was never inserted past this point.
      if (tbl[idx] === null) {
        setProbeSeq(seq);
        setLastOp({
          type: "error",
          msg: `Cannot delete: "${k}" not found in table. Probe halted at empty Slot [${idx}] (${seq.map((s) => `[${s}]`).join(" → ")}).`,
        });
        return;
      }

      // If slot is TOMBSTONE or occupied with another key, continue probing!
    }

    setProbeSeq(seq);
    setLastOp({
      type: "error",
      msg: `Cannot delete: "${k}" not found in table after examining all ${TABLE_SIZE} slots (${seq.map((s) => `[${s}]`).join(" → ")}).`,
    });
  };

  const handleSwitchProbeType = (t, label) => {
    setProbeType(t);
    setTable(buildOpenAddressingDemoTable(t));
    setProbeSeq([]);
    setLastOp({
      type: "ready",
      msg: `Probing strategy switched to ${label}. Demo table regenerated with valid ${label} probe paths.`,
    });
    setKeyInput("");
  };

  const handleReset = () => {
    setTable(buildOpenAddressingDemoTable(probeType));
    setProbeSeq([]);
    const label = probeType === "linear" ? "Linear" : probeType === "quadratic" ? "Quadratic" : "Double Hash";
    setLastOp({
      type: "ready",
      msg: `Table reset to initial demo state for ${label} Probing.`,
    });
    setKeyInput("");
  };

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 mb-6 shadow-2xs">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 mb-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
            Open Addressing with Tombstone Deletion Visualizer
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Table Size m = {TABLE_SIZE}. Colliding keys probe alternative contiguous slots.
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          {[
            ["linear", "Linear"],
            ["quadratic", "Quadratic"],
            ["double", "Double Hash"],
          ].map(([t, l]) => (
            <button
              key={t}
              onClick={() => handleSwitchProbeType(t, l)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                probeType === t
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <input
          type="text"
          value={keyInput}
          onChange={(e) => setKeyInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleInsert()}
          placeholder="Key (e.g. delta)"
          className="w-full sm:w-44 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs font-mono text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
        />
        <button
          onClick={handleInsert}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-semibold"
        >
          + Insert
        </button>
        <button
          onClick={handleSearch}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-mono text-xs font-semibold"
        >
          🔍 Search
        </button>
        <button
          onClick={handleDelete}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 font-mono text-xs font-semibold"
        >
          ✕ Delete (Tombstone)
        </button>
        <button
          onClick={handleReset}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 font-mono text-xs font-semibold ml-auto"
        >
          Reset
        </button>
      </div>

      {/* Slot cells */}
      <div className="grid grid-cols-2 min-[440px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-11 gap-2 mb-4">
        {table.map((val, idx) => {
          const isProbed = probeSeq.includes(idx);
          const probeStep = probeSeq.indexOf(idx);
          const isTomb = val === TOMBSTONE;

          return (
            <div
              key={idx}
              className={`rounded-xl border p-2.5 text-center transition-all ${
                isProbed
                  ? "border-blue-600 bg-blue-50/80 ring-2 ring-blue-500/30"
                  : isTomb
                  ? "border-rose-300 bg-rose-50/50"
                  : val !== null
                  ? "border-slate-300 bg-white shadow-2xs"
                  : "border-slate-200 bg-slate-50/40"
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mb-1">
                <span>[{idx}]</span>
                {isProbed && (
                  <span className="text-blue-700 font-bold">Step #{probeStep + 1}</span>
                )}
              </div>

              <div className="h-7 flex items-center justify-center font-mono font-bold text-xs truncate">
                {isTomb ? (
                  <span className="text-rose-700">⚰️ DEL</span>
                ) : val !== null ? (
                  <span className="text-slate-900">{val}</span>
                ) : (
                  <span className="text-slate-300 font-normal">empty</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {probeSeq.length > 0 && (
        <div className="text-xs font-mono text-slate-600 mb-3 flex items-center gap-2 flex-wrap">
          <span className="font-bold text-slate-900">Probe Sequence:</span>
          {probeSeq.map((slot, i) => (
            <span key={i} className="inline-flex items-center gap-1">
              <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-bold">
                [{slot}]
              </span>
              {i < probeSeq.length - 1 && <span>→</span>}
            </span>
          ))}
        </div>
      )}

      {/* Log */}
      <div
        className={`rounded-xl border px-3.5 py-2.5 text-xs font-mono ${
          lastOp.type === "success"
            ? "border-emerald-300 bg-emerald-50 text-emerald-900"
            : lastOp.type === "error"
            ? "border-rose-300 bg-rose-50 text-rose-900"
            : lastOp.type === "warning"
            ? "border-amber-300 bg-amber-50 text-amber-900"
            : "border-slate-200 bg-slate-50 text-slate-700"
        }`}
      >
        {lastOp.msg}
      </div>
    </div>
  );
}

// 4D. Load Factor & Rehashing Calculator
function LoadFactorVisualizer() {
  const SIZES = [7, 11, 13, 17, 23, 31];
  const [tableSize, setTableSize] = useState(11);
  const [keysCount, setKeysCount] = useState(7);

  const lf = keysCount / tableSize;
  const isHigh = lf >= 0.75;
  const isOptimal = lf >= 0.4 && lf < 0.75;

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 mb-6 shadow-2xs">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 mb-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
            Load Factor α &amp; Rehash Threshold Calculator
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Formula: α = n / m. When α exceeds 0.75, table doubling + rehashing is triggered.
          </p>
        </div>
        <Badge color={isHigh ? "red" : isOptimal ? "green" : "blue"}>
          α = {lf.toFixed(2)}
        </Badge>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-6 items-center">
        <div>
          <label className="text-xs font-mono text-slate-700 block font-bold mb-2">
            Table Size m (Slots):
          </label>
          <div className="flex gap-2 flex-wrap">
            {SIZES.map((s) => (
              <button
                key={s}
                onClick={() => {
                  setTableSize(s);
                  if (keysCount > s) setKeysCount(s);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                  tableSize === s
                    ? "bg-slate-900 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-xs font-mono text-slate-700 font-semibold mb-1">
              <span>Keys Stored (n):</span>
              <span className="text-blue-700 font-bold">{keysCount} keys</span>
            </div>
            <input
              type="range"
              min={0}
              max={tableSize * 2}
              value={keysCount}
              onChange={(e) => setKeysCount(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Meter */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex justify-between text-xs font-mono text-slate-600 mb-1.5 font-bold">
            <span>Empty (0.0)</span>
            <span className="text-emerald-700">Target (0.50)</span>
            <span className="text-rose-700">Rehash (0.75+)</span>
          </div>
          <div className="w-full bg-slate-200 h-4 rounded-full overflow-hidden relative">
            <div
              className={`h-full transition-all duration-300 ${
                isHigh ? "bg-rose-500" : isOptimal ? "bg-emerald-500" : "bg-blue-500"
              }`}
              style={{ width: `${Math.min(lf * 100, 100)}%` }}
            />
          </div>

          <div className="mt-3 text-xs font-mono leading-relaxed">
            {isHigh ? (
              <p className="text-rose-800 font-semibold">
                ⚠️ <strong className="font-bold">Rehash Recommended!</strong> Load factor {lf.toFixed(2)} ≥ 0.75. Collisions rapidly degrade lookup performance. Resize to m &gt; {tableSize * 2} and re-insert elements.
              </p>
            ) : isOptimal ? (
              <p className="text-emerald-800 font-semibold">
                ✓ <strong className="font-bold">Healthy Range:</strong> α = {lf.toFixed(2)}. Excellent balance between compact memory utilization and constant-time O(1) performance.
              </p>
            ) : (
              <p className="text-slate-700">
                • <strong className="font-bold">Under-utilized:</strong> α = {lf.toFixed(2)}. Low collision rate, but memory is over-allocated for this small key count.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 4E. C++ std::map Tree & Range Visualizer
function CppMapVisualizer() {
  const INITIAL_TREE = {
    key: 30,
    val: "C",
    left: {
      key: 20,
      val: "B",
      left: { key: 10, val: "A", left: null, right: null },
      right: { key: 25, val: "X", left: null, right: null },
    },
    right: {
      key: 40,
      val: "D",
      left: null,
      right: { key: 50, val: "E", left: null, right: null },
    },
  };

  const [tree, setTree] = useState(INITIAL_TREE);
  const [keyInput, setKeyInput] = useState("25");
  const [valInput, setValInput] = useState("X");
  const [pathKeys, setPathKeys] = useState([]);
  const [targetKey, setTargetKey] = useState(null);
  const [lastOp, setLastOp] = useState({
    type: "ready",
    msg: "Interactive std::map BST. Perform Search, lower_bound, upper_bound, Insert, or Delete.",
    steps: [],
  });

  // Clone tree helper
  const clone = (node) => {
    if (!node) return null;
    return {
      key: node.key,
      val: node.val,
      left: clone(node.left),
      right: clone(node.right),
    };
  };

  // BST Operations
  const insertNode = (node, k, v) => {
    if (!node) return { key: k, val: v, left: null, right: null };
    if (k === node.key) {
      node.val = v; // update value if key exists
      return node;
    }
    if (k < node.key) node.left = insertNode(node.left, k, v);
    else node.right = insertNode(node.right, k, v);
    return node;
  };

  const findMin = (node) => {
    let curr = node;
    while (curr.left) curr = curr.left;
    return curr;
  };

  const deleteNode = (node, k) => {
    if (!node) return null;
    if (k < node.key) {
      node.left = deleteNode(node.left, k);
    } else if (k > node.key) {
      node.right = deleteNode(node.right, k);
    } else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      const succ = findMin(node.right);
      node.key = succ.key;
      node.val = succ.val;
      node.right = deleteNode(node.right, succ.key);
    }
    return node;
  };

  const getInOrder = (node, acc = []) => {
    if (!node) return acc;
    getInOrder(node.left, acc);
    acc.push({ key: node.key, val: node.val });
    getInOrder(node.right, acc);
    return acc;
  };

  // Handlers
  const handleSearch = () => {
    const k = parseInt(keyInput, 10);
    if (isNaN(k)) return;
    const path = [];
    const stepLogs = [];
    let curr = tree;
    let found = false;

    while (curr) {
      path.push(curr.key);
      if (k === curr.key) {
        stepLogs.push(`Compare with ${curr.key}: MATCH! Key found with mapped value "${curr.val}".`);
        found = true;
        break;
      }
      if (k < curr.key) {
        stepLogs.push(`Compare with ${curr.key}: ${k} < ${curr.key} → Branch Left.`);
        curr = curr.left;
      } else {
        stepLogs.push(`Compare with ${curr.key}: ${k} > ${curr.key} → Branch Right.`);
        curr = curr.right;
      }
    }

    if (!found) {
      stepLogs.push(`Reached NULL leaf: Key ${k} is NOT in the map (returns mp.end()).`);
    }

    setPathKeys(path);
    setTargetKey(found ? k : null);
    setLastOp({
      type: found ? "success" : "error",
      msg: found
        ? `mp.find(${k}) found element [${k}: "${curr.val}"] in ${path.length} comparison(s).`
        : `mp.find(${k}) == mp.end() (Key not present in map).`,
      steps: stepLogs,
    });
  };

  const handleLowerBound = () => {
    const k = parseInt(keyInput, 10);
    if (isNaN(k)) return;
    const path = [];
    const stepLogs = [];
    let curr = tree;
    let candidate = null;

    while (curr) {
      path.push(curr.key);
      if (curr.key >= k) {
        candidate = curr;
        stepLogs.push(
          `At key ${curr.key}: ${curr.key} >= ${k} → Candidate set to [${curr.key}], branch left for smaller key >= ${k}.`
        );
        curr = curr.left;
      } else {
        stepLogs.push(`At key ${curr.key}: ${curr.key} < ${k} → Branch right.`);
        curr = curr.right;
      }
    }

    setPathKeys(path);
    setTargetKey(candidate ? candidate.key : null);
    setLastOp({
      type: candidate ? "success" : "warning",
      msg: candidate
        ? `mp.lower_bound(${k}) points to first key >= ${k}: [${candidate.key}: "${candidate.val}"].`
        : `mp.lower_bound(${k}) == mp.end() (no key in map is >= ${k}).`,
      steps: stepLogs,
    });
  };

  const handleUpperBound = () => {
    const k = parseInt(keyInput, 10);
    if (isNaN(k)) return;
    const path = [];
    const stepLogs = [];
    let curr = tree;
    let candidate = null;

    while (curr) {
      path.push(curr.key);
      if (curr.key > k) {
        candidate = curr;
        stepLogs.push(
          `At key ${curr.key}: ${curr.key} > ${k} → Candidate set to [${curr.key}], branch left for smaller key > ${k}.`
        );
        curr = curr.left;
      } else {
        stepLogs.push(`At key ${curr.key}: ${curr.key} <= ${k} → Branch right.`);
        curr = curr.right;
      }
    }

    setPathKeys(path);
    setTargetKey(candidate ? candidate.key : null);
    setLastOp({
      type: candidate ? "success" : "warning",
      msg: candidate
        ? `mp.upper_bound(${k}) points to first key > ${k}: [${candidate.key}: "${candidate.val}"].`
        : `mp.upper_bound(${k}) == mp.end() (no key in map is > ${k}).`,
      steps: stepLogs,
    });
  };

  const handleInsert = () => {
    const k = parseInt(keyInput, 10);
    if (isNaN(k)) return;
    const v = valInput.trim() || "val";
    const nextTree = clone(tree);
    insertNode(nextTree, k, v);
    setTree(nextTree);
    setTargetKey(k);
    setPathKeys([k]);
    setLastOp({
      type: "success",
      msg: `mp.insert_or_assign(${k}, "${v}") executed successfully in O(log N) time.`,
      steps: [`Traversed tree, placed node {${k}: "${v}"} preserving BST ordering.`],
    });
  };

  const handleDelete = () => {
    const k = parseInt(keyInput, 10);
    if (isNaN(k)) return;
    const nextTree = clone(tree);
    deleteNode(nextTree, k);
    setTree(nextTree);
    setTargetKey(null);
    setPathKeys([]);
    setLastOp({
      type: "success",
      msg: `mp.erase(${k}) removed key ${k} in O(log N) time. Tree rebalanced.`,
      steps: [`Located node ${k} and spliced out while maintaining in-order invariants.`],
    });
  };

  const handleReset = () => {
    setTree(clone(INITIAL_TREE));
    setPathKeys([]);
    setTargetKey(null);
    setKeyInput("25");
    setValInput("X");
    setLastOp({
      type: "ready",
      msg: "std::map tree restored to initial demo state.",
      steps: [],
    });
  };

  // Coordinate computation for SVG rendering
  const assignCoordinates = (node, depth = 0, left = 30, right = 570) => {
    if (!node) return null;
    const x = Math.round((left + right) / 2);
    const y = 35 + depth * 55;
    return {
      key: node.key,
      val: node.val,
      x,
      y,
      left: assignCoordinates(node.left, depth + 1, left, x),
      right: assignCoordinates(node.right, depth + 1, x, right),
    };
  };

  const treeCoords = assignCoordinates(tree);

  const renderLines = (node) => {
    if (!node) return null;
    return (
      <g key={`lines-${node.key}`}>
        {node.left && (
          <line
            x1={node.x}
            y1={node.y}
            x2={node.left.x}
            y2={node.left.y}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
        )}
        {node.right && (
          <line
            x1={node.x}
            y1={node.y}
            x2={node.right.x}
            y2={node.right.y}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />
        )}
        {renderLines(node.left)}
        {renderLines(node.right)}
      </g>
    );
  };

  const renderNodes = (node) => {
    if (!node) return null;
    const isTarget = targetKey === node.key;
    const isPath = pathKeys.includes(node.key);
    const stepIdx = pathKeys.indexOf(node.key);

    return (
      <g key={`node-${node.key}`}>
        <rect
          x={node.x - 34}
          y={node.y - 18}
          width="68"
          height="36"
          rx="8"
          fill={isTarget ? "#dcfce7" : isPath ? "#eff6ff" : "#ffffff"}
          stroke={isTarget ? "#16a34a" : isPath ? "#2563eb" : "#cbd5e1"}
          strokeWidth={isTarget || isPath ? "2.5" : "1.5"}
          className="transition-all duration-150"
        />
        <text
          x={node.x}
          y={node.y - 2}
          textAnchor="middle"
          className="font-mono font-bold text-xs select-none"
          fill={isTarget ? "#166534" : isPath ? "#1d4ed8" : "#0f172a"}
        >
          {node.key}
        </text>
        <text
          x={node.x}
          y={node.y + 11}
          textAnchor="middle"
          className="font-mono text-[10px] select-none"
          fill={isTarget ? "#15803d" : "#64748b"}
        >
          "{node.val}"
        </text>
        {isPath && (
          <text
            x={node.x}
            y={node.y - 22}
            textAnchor="middle"
            className="font-mono font-bold text-[9px] select-none"
            fill={isTarget ? "#16a34a" : "#2563eb"}
          >
            {isTarget ? "MATCH" : `Step #${stepIdx + 1}`}
          </text>
        )}
        {renderNodes(node.left)}
        {renderNodes(node.right)}
      </g>
    );
  };

  const sortedPairs = getInOrder(tree);

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 mb-6 shadow-2xs">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 mb-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
            std::map Balanced BST &amp; Range Operations Visualizer
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Key-value nodes arranged in strict sorted BST order. Observe logarithmic O(log N) search and binary bounds.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge color="blue">SIZE = {sortedPairs.length}</Badge>
          <Badge color="purple">O(log N) SEARCH</Badge>
        </div>
      </div>

      {/* Control Toolbar */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <input
          type="number"
          value={keyInput}
          onChange={(e) => setKeyInput(e.target.value)}
          placeholder="Key (int)"
          className="w-24 sm:w-28 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-mono text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
        />
        <input
          type="text"
          value={valInput}
          onChange={(e) => setValInput(e.target.value)}
          placeholder='Value (e.g. "X")'
          className="w-24 sm:w-28 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-mono text-slate-900 focus:bg-white focus:border-blue-500 focus:outline-none"
        />
        <button
          onClick={handleSearch}
          className="cursor-pointer px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-mono text-xs font-semibold"
        >
          🔍 find(k)
        </button>
        <button
          onClick={handleLowerBound}
          className="cursor-pointer px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-mono text-xs font-semibold"
        >
          ⇥ lower_bound(k)
        </button>
        <button
          onClick={handleUpperBound}
          className="cursor-pointer px-3 py-1.5 rounded-xl border border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 font-mono text-xs font-semibold"
        >
          ⇤ upper_bound(k)
        </button>
        <button
          onClick={handleInsert}
          className="cursor-pointer px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-semibold"
        >
          + insert / assign
        </button>
        <button
          onClick={handleDelete}
          className="cursor-pointer px-3 py-1.5 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 font-mono text-xs font-semibold"
        >
          ✕ erase(k)
        </button>
        <button
          onClick={handleReset}
          className="cursor-pointer px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 font-mono text-xs font-semibold ml-auto"
        >
          Reset
        </button>
      </div>

      {/* SVG Tree Visualization */}
      <div className="w-full overflow-x-auto bg-slate-50/50 rounded-xl border border-slate-200 p-2 sm:p-4 mb-4">
        <svg
          viewBox="0 0 600 220"
          className="w-full h-auto min-w-[500px] max-h-[220px]"
        >
          {treeCoords && renderLines(treeCoords)}
          {treeCoords && renderNodes(treeCoords)}
        </svg>
      </div>

      {/* Sorted In-Order Strip */}
      <div className="p-3 mb-4 rounded-xl border border-slate-200 bg-white text-xs font-mono">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
          <span className="font-bold text-slate-700 uppercase text-[10px] tracking-wider">
            In-Order Traversal (begin() → end()):
          </span>
          <span className="text-[10px] text-slate-400">Strictly Sorted Order O(N)</span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {sortedPairs.map((pair, idx) => {
            const isMatch = targetKey === pair.key;
            return (
              <span key={pair.key} className="inline-flex items-center gap-1">
                <span
                  className={`px-2 py-0.5 rounded-md border font-semibold ${
                    isMatch
                      ? "border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-400/40"
                      : "border-slate-200 bg-slate-50 text-slate-800"
                  }`}
                >
                  [{pair.key}: "{pair.val}"]
                </span>
                {idx < sortedPairs.length - 1 && <span className="text-slate-400">→</span>}
              </span>
            );
          })}
        </div>
      </div>

      {/* Operation Log & Steps */}
      <div
        className={`rounded-xl border px-3.5 py-2.5 text-xs font-mono space-y-1 ${
          lastOp.type === "success"
            ? "border-emerald-300 bg-emerald-50 text-emerald-900"
            : lastOp.type === "error"
            ? "border-rose-300 bg-rose-50 text-rose-900"
            : lastOp.type === "warning"
            ? "border-amber-300 bg-amber-50 text-amber-900"
            : "border-slate-200 bg-slate-50 text-slate-700"
        }`}
      >
        <p className="font-bold">{lastOp.msg}</p>
        {lastOp.steps && lastOp.steps.length > 0 && (
          <div className="pt-1 text-[11px] space-y-0.5 text-slate-700">
            {lastOp.steps.map((st, i) => (
              <div key={i}>• {st}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// 4F. C++ Map Frequency Counting Visualizer
function CppFrequencyMapVisualizer() {
  const PRESETS = [
    { label: "Array [2, 1, 2, 3, 1, 2]", data: [2, 1, 2, 3, 1, 2] },
    { label: "Array [-5, 10, -5, 0, 10, 0, 7]", data: [-5, 10, -5, 0, 10, 0, 7] },
    { label: "String (banana)", data: ["b", "a", "n", "a", "n", "a"] },
  ];

  const [activePreset, setActivePreset] = useState(0);
  const [stream, setStream] = useState(PRESETS[0].data);
  const [stepIdx, setStepIdx] = useState(-1);
  const [freqMap, setFreqMap] = useState({});

  const handleSelectPreset = (idx) => {
    setActivePreset(idx);
    setStream(PRESETS[idx].data);
    setStepIdx(-1);
    setFreqMap({});
  };

  const handleStep = () => {
    if (stepIdx + 1 >= stream.length) return;
    const nextIdx = stepIdx + 1;
    const elem = stream[nextIdx];
    setStepIdx(nextIdx);
    setFreqMap((prev) => ({
      ...prev,
      [elem]: (prev[elem] || 0) + 1,
    }));
  };

  const handleRunAll = () => {
    const full = {};
    stream.forEach((elem) => {
      full[elem] = (full[elem] || 0) + 1;
    });
    setFreqMap(full);
    setStepIdx(stream.length - 1);
  };

  const handleReset = () => {
    setStepIdx(-1);
    setFreqMap({});
  };

  // Sort keys ascending (numeric or string) to reflect std::map's sorted invariant
  const sortedKeys = Object.keys(freqMap).sort((a, b) => {
    const numA = Number(a);
    const numB = Number(b);
    if (!isNaN(numA) && !isNaN(numB)) return numA - numB;
    return a.localeCompare(b);
  });

  const maxCount = Math.max(1, ...Object.values(freqMap));

  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 mb-6 shadow-2xs">
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3 mb-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 font-mono">
            std::map Frequency Counting Invariant Visualizer
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Demonstrating <code className="font-mono text-blue-700 font-semibold">freq[x]++</code>. Note how keys are automatically sorted in ascending order during iteration!
          </p>
        </div>
        <Badge color="blue">C++ MAP IDIOM</Badge>
      </div>

      {/* Preset Pickers & Controls */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {PRESETS.map((p, idx) => (
          <button
            key={p.label}
            onClick={() => handleSelectPreset(idx)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
              activePreset === idx
                ? "bg-slate-900 text-white shadow-2xs"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {p.label}
          </button>
        ))}

        <button
          onClick={handleStep}
          disabled={stepIdx + 1 >= stream.length}
          className={`cursor-pointer px-3.5 py-1.5 rounded-xl font-mono text-xs font-semibold ml-auto ${
            stepIdx + 1 < stream.length
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          }`}
        >
          Step → (Next Element)
        </button>
        <button
          onClick={handleRunAll}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-mono text-xs font-semibold"
        >
          Run All
        </button>
        <button
          onClick={handleReset}
          className="cursor-pointer px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 font-mono text-xs font-semibold"
        >
          Reset
        </button>
      </div>

      {/* Input Stream */}
      <div className="mb-4">
        <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1.5 font-mono">
          Input Sequence Traversal:
        </span>
        <div className="flex items-center gap-1.5 flex-wrap">
          {stream.map((item, idx) => {
            const isProcessed = idx <= stepIdx;
            const isCurrent = idx === stepIdx;
            return (
              <span
                key={idx}
                className={`px-3 py-1 rounded-lg font-mono text-xs font-bold border transition-all ${
                  isCurrent
                    ? "border-blue-600 bg-blue-100 text-blue-900 ring-2 ring-blue-500/30"
                    : isProcessed
                    ? "border-slate-300 bg-slate-100 text-slate-500"
                    : "border-slate-200 bg-white text-slate-800"
                }`}
              >
                {item}
              </span>
            );
          })}
        </div>
      </div>

      {/* Live Code Snippet */}
      {stepIdx >= 0 && (
        <div className="mb-4 p-2.5 rounded-xl border border-blue-200 bg-blue-50/50 font-mono text-xs text-blue-900">
          <code>freq[{stream[stepIdx]}]++; // Count is now {freqMap[stream[stepIdx]]}</code>
        </div>
      )}

      {/* Sorted Frequency Output Table */}
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden mb-3">
        <div className="bg-slate-50 px-4 py-2 border-b border-slate-200 flex items-center justify-between text-xs font-mono font-bold text-slate-700">
          <span>Key (Sorted Order)</span>
          <span>Frequency Count</span>
        </div>
        {sortedKeys.length === 0 ? (
          <div className="p-4 text-center text-xs font-mono text-slate-400 italic">
            Click "Step →" or "Run All" to ingest elements and build frequency map.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 font-mono text-xs">
            {sortedKeys.map((k) => {
              const count = freqMap[k];
              const pct = Math.round((count / maxCount) * 100);
              return (
                <div key={k} className="px-4 py-2 flex items-center justify-between gap-4">
                  <span className="font-bold text-slate-900 w-16">{k}</span>
                  <div className="flex-1 flex items-center gap-3">
                    <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-bold text-blue-700 w-8 text-right">{count}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="text-[11px] font-mono text-slate-500">
        💡 <strong className="text-slate-700">Crucial Observation:</strong> Notice how the keys in the output table remain strictly sorted at all times. In <code className="text-blue-700 font-semibold">std::unordered_map</code>, output keys would appear in pseudo-random bucket order.
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   5. COMPREHENSIVE 25-QUESTION QUIZ

───────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    question: "What is the primary purpose of a hash function in a Hash Table?",
    options: [
      "To sort elements in ascending alphabetical order",
      "To deterministically map an arbitrary key to a fixed-size index in an array",
      "To cryptographically encrypt sensitive user passwords",
      "To balance an unbalanced binary search tree",
    ],
    answer: "To deterministically map an arbitrary key to a fixed-size index in an array",
    explanation:
      "A hash function takes a key of arbitrary size or type and computes an integer index bounded by [0, m-1], allowing direct table slot addressing in O(1) average time.",
  },
  {
    question: "Why are collisions mathematically inevitable in any realistic Hash Table?",
    options: [
      "Because computer memory words are limited to 32 or 64 bits",
      "By the Pigeonhole Principle, since key space U is vastly larger than table capacity m",
      "Because modulo operations always discard the upper bits",
      "Due to floating-point rounding errors during division",
    ],
    answer: "By the Pigeonhole Principle, since key space U is vastly larger than table capacity m",
    explanation:
      "The Pigeonhole Principle dictates that if |U| > m, at least two distinct keys must map to the same slot. Collision resolution strategies are mandatory.",
  },
  {
    question: "What is the average time complexity for Search, Insert, and Delete in a well-distributed Hash Table?",
    options: ["O(log N)", "O(1)", "O(N)", "O(N log N)"],
    answer: "O(1)",
    explanation:
      "Under Simple Uniform Hashing and a controlled load factor, all three dictionary operations execute in O(1) expected time.",
  },
  {
    question: "What is the worst-case time complexity of search in a Hash Table with Separate Chaining?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N²)"],
    answer: "O(N)",
    explanation:
      "If all N keys collide into the exact same bucket due to a pathological hash function, the bucket degrades into a linear linked list of length N.",
  },
  {
    question: "In Open Addressing with Linear Probing, what formula determines the probe sequence for key k at step i?",
    options: [
      "h_i(k) = (h(k) + i) mod m",
      "h_i(k) = (h(k) + i²) mod m",
      "h_i(k) = (h1(k) + i × h2(k)) mod m",
      "h_i(k) = (h(k) × i) mod m",
    ],
    answer: "h_i(k) = (h(k) + i) mod m",
    explanation:
      "Linear probing checks adjacent sequential slots: h, h+1, h+2, ... (wrapping around modulo m) until an open slot or the target key is discovered.",
  },
  {
    question: "What phenomenon refers to long runs of occupied contiguous slots forming in Linear Probing?",
    options: [
      "Secondary clustering",
      "Primary clustering",
      "Hash flooding",
      "Thrashing",
    ],
    answer: "Primary clustering",
    explanation:
      "Primary clustering happens because any key that hashes into or immediately adjacent to a cluster extends the cluster, exponentially increasing subsequent probe lengths.",
  },
  {
    question: "How does Quadratic Probing reduce primary clustering compared to Linear Probing?",
    options: [
      "By using linked lists instead of contiguous arrays",
      "By spacing probe positions quadratically (i²), preventing adjacent slot build-up",
      "By dynamically doubling the table size on every collision",
      "By sorting keys before probing",
    ],
    answer: "By spacing probe positions quadratically (i²), preventing adjacent slot build-up",
    explanation:
      "Quadratic probing jumps i² slots ahead (1, 4, 9, 16...), jumping over contiguous clusters. However, keys with identical initial hashes still trace the same probe sequence (secondary clustering).",
  },
  {
    question: "What makes Double Hashing superior to both Linear and Quadratic Probing?",
    options: [
      "It eliminates the need for modulo operations",
      "Each key gets its own unique probe step size h2(k), eliminating both primary and secondary clustering",
      "It guarantees zero collisions under all inputs",
      "It operates in O(1) worst-case time unconditionally",
    ],
    answer: "Each key gets its own unique probe step size h2(k), eliminating both primary and secondary clustering",
    explanation:
      "Double Hashing computes probe step h2(k) per key. Even if two keys collide at h1(k), their differing h2(k) values cause them to trace completely independent probe trajectories.",
  },
  {
    question: "What condition must the secondary hash function h2(k) satisfy in Double Hashing with table size m?",
    options: [
      "h2(k) must equal 0 for all keys",
      "h2(k) must be relatively prime (coprime) to m, and h2(k) ≠ 0",
      "h2(k) must be strictly greater than m",
      "h2(k) must evaluate to a power of 2",
    ],
    answer: "h2(k) must be relatively prime (coprime) to m, and h2(k) ≠ 0",
    explanation:
      "If gcd(h2(k), m) = 1 and h2(k) > 0, the probe sequence is guaranteed to visit all m slots in the table before cycling.",
  },
  {
    question: "What is the Load Factor (α) of a Hash Table with n stored elements and m slots?",
    options: ["α = m / n", "α = n / m", "α = n × m", "α = log(n) / m"],
    answer: "α = n / m",
    explanation:
      "The load factor represents average slot occupancy: α = n / m. In chaining, α can exceed 1.0; in open addressing, α must remain strictly < 1.0.",
  },
  {
    question: "Why is table size m typically chosen as a prime number in modulo-based hash tables?",
    options: [
      "Because prime numbers take less memory in RAM",
      "To minimize common factors with key patterns, ensuring uniform distribution across buckets",
      "Because prime numbers prevent CPU cache misses",
      "To enforce sorted order during in-order traversal",
    ],
    answer: "To minimize common factors with key patterns, ensuring uniform distribution across buckets",
    explanation:
      "If m shares factors with input keys (e.g. all keys ending in even digits with even m), only a fraction of buckets are ever used. Prime sizes avoid shared divisors.",
  },
  {
    question: "What is the purpose of a 'Tombstone' (deleted marker) in Open Addressing?",
    options: [
      "To mark a slot for permanent hardware deletion",
      "To prevent search operations from terminating prematurely at an empty slot",
      "To encrypt deleted records against memory dump attacks",
      "To notify garbage collection that the array is full",
    ],
    answer: "To prevent search operations from terminating prematurely at an empty slot",
    explanation:
      "If a slot were set back to null/empty upon deletion, searches for colliding keys probed past that slot would stop early. A tombstone says 'keep probing'.",
  },
  {
    question: "What happens during Rehashing?",
    options: [
      "Existing array elements are copied to the exact same indices in a new array",
      "A larger table (typically 2m) is allocated, and all existing keys are re-evaluated and re-inserted",
      "The hash function is replaced by an encryption cipher",
      "All duplicate elements are discarded",
    ],
    answer: "A larger table (typically 2m) is allocated, and all existing keys are re-evaluated and re-inserted",
    explanation:
      "Because table size m changes in h(k) mod m, every existing key must be recomputed with the new table size and placed into its new corresponding slot.",
  },
  {
    question: "What is the time complexity of a single Rehashing operation for N existing elements?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    answer: "O(N)",
    explanation:
      "Re-inserting all N existing keys takes O(1) work per element, leading to O(N) total time for the resize pass.",
  },
  {
    question: "What is the amortized cost of insertion in a dynamic hash table that doubles its capacity when α ≥ 0.75?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N²)"],
    answer: "O(1)",
    explanation:
      "Although occasional rehashes cost O(N), they occur exponentially infrequently. The aggregate cost averaged over N insertions remains O(1) amortized.",
  },
  {
    question: "In Separate Chaining, what is the expected average length of a bucket chain?",
    options: ["1.0", "α (Load Factor)", "log N", "N / 2"],
    answer: "α (Load Factor)",
    explanation:
      "Under uniform hashing, N keys are evenly distributed among m buckets, yielding an expected chain length of E[length] = N / m = α.",
  },
  {
    question: "Which of the following is a strict requirement for a deterministic Hash Function?",
    options: [
      "It must generate random numbers at runtime",
      "It must always return the exact same index for the same key input",
      "It must store keys in alphabetical order",
      "It must never produce any collisions",
    ],
    answer: "It must always return the exact same index for the same key input",
    explanation:
      "Determinism is essential: hash(k) must produce identical outputs on successive calls, otherwise stored items cannot be retrieved.",
  },
  {
    question: "What is 'Direct Addressing'?",
    options: [
      "Using the key itself as the array index without any hashing transformation",
      "Hashing a pointer address directly to memory",
      "Resolving collisions by jumping directly to slot 0",
      "A technique used only for string keys",
    ],
    answer: "Using the key itself as the array index without any hashing transformation",
    explanation:
      "Direct addressing stores element k directly at T[k]. It provides true O(1) worst-case time but is practical only when the key universe U is small.",
  },
  {
    question: "What underlying data structure does C++ std::map typically use, and what is its search time complexity?",
    options: [
      "Hash table with O(1) average lookup",
      "Self-balancing Binary Search Tree (Red-Black Tree) with O(log N) worst-case lookup",
      "Dynamic array with O(1) random access",
      "Singly linked list with O(N) linear scan",
    ],
    answer: "Self-balancing Binary Search Tree (Red-Black Tree) with O(log N) worst-case lookup",
    explanation:
      "std::map is an ordered associative container backed by a self-balancing BST (typically Red-Black Tree), guaranteeing O(log N) time complexity for search, insert, and delete.",
  },
  {
    question: "In C++, what happens when accessing a non-existent key using mp[k] versus mp.at(k) on a std::map?",
    options: [
      "Both throw std::out_of_range",
      "Both return a null pointer",
      "mp[k] inserts a default-initialized value for k; mp.at(k) throws std::out_of_range",
      "mp[k] returns 0 without inserting; mp.at(k) crashes with segmentation fault",
    ],
    answer: "mp[k] inserts a default-initialized value for k; mp.at(k) throws std::out_of_range",
    explanation:
      "operator[] automatically value-initializes and inserts the key if absent. In contrast, at() checks bounds and throws std::out_of_range if the key is missing.",
  },
  {
    question: "What does mp.lower_bound(k) return in a C++ std::map?",
    options: [
      "An iterator to the first element whose key is strictly greater than k (key > k)",
      "An iterator to the first element whose key is greater than or equal to k (key >= k)",
      "The smallest key currently stored in the map",
      "An integer count of keys strictly less than k",
    ],
    answer: "An iterator to the first element whose key is greater than or equal to k (key >= k)",
    explanation:
      "lower_bound(k) finds the first element not less than k (key >= k). If all keys are strictly smaller than k, it returns mp.end().",
  },
  {
    question: "Given a std::map with keys {10, 20, 30, 40, 50}, what does mp.upper_bound(30)->first return?",
    options: ["20", "30", "40", "50"],
    answer: "40",
    explanation:
      "upper_bound(k) returns the first element strictly greater than k (key > k). For k = 30, the first key > 30 is 40.",
  },
  {
    question: "How does mp.insert_or_assign(k, v) differ from mp.insert({k, v}) in C++17?",
    options: [
      "insert_or_assign is O(1) while insert is O(log N)",
      "If key k already exists, insert leaves the old value untouched, whereas insert_or_assign overwrites it with v",
      "insert_or_assign works only on unordered_map",
      "There is no difference; they are aliases",
    ],
    answer: "If key k already exists, insert leaves the old value untouched, whereas insert_or_assign overwrites it with v",
    explanation:
      "mp.insert() will not modify an existing element if the key is already present. mp.insert_or_assign() overwrites the mapped value if present or inserts if absent.",
  },
  {
    question: "Why does std::multimap NOT provide operator[]?",
    options: [
      "Because multimap is not an associative container",
      "Because multiple identical keys can exist, making a single mapped reference ambiguous",
      "Because multimap uses separate chaining instead of trees",
      "Because C++ iterators cannot traverse multimaps",
    ],
    answer: "Because multiple identical keys can exist, making a single mapped reference ambiguous",
    explanation:
      "operator[] must return a single reference to mapped_type. Since multimap permits duplicate keys, returning a single reference is logically ambiguous.",
  },
  {
    question: "When is std::map strictly preferred over std::unordered_map in DSA problem solving?",
    options: [
      "When constant time O(1) average lookup is required",
      "When keys must remain ordered and operations like lower_bound/upper_bound or in-order predecessor/successor queries are required",
      "When memory footprint must be minimized at all costs",
      "When keys are floating-point values",
    ],
    answer: "When keys must remain ordered and operations like lower_bound/upper_bound or in-order predecessor/successor queries are required",
    explanation:
      "std::map maintains keys in sorted order, enabling O(log N) range queries (lower_bound, upper_bound), sorted iteration, and min/max key lookups, which hash maps cannot provide.",
  },
  {
    question: "What is the iteration order of std::map<int, string, std::greater<int>> mp?",
    options: [
      "Ascending numeric order (1, 2, 3...)",
      "Descending numeric order (50, 40, 30...)",
      "Insertion order (order elements were added)",
      "Arbitrary hash bucket order",
    ],
    answer: "Descending numeric order (50, 40, 30...)",
    explanation:
      "By passing std::greater<int> as the comparator template argument, keys are stored and iterated in strict descending order.",
  },
  {
    question: "What is the time complexity of iterating through all N elements of a std::map from begin() to end()?",
    options: ["O(N log N)", "O(N)", "O(1)", "O(N²)"],
    answer: "O(N)",
    explanation:
      "In-order traversal across all N nodes of a balanced binary search tree visits each node a constant number of times, yielding linear O(N) total time.",
  },
];

function HashingQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = QUIZ_QUESTIONS[current];

  const choose = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    setSelected(null);
    if (current + 1 < QUIZ_QUESTIONS.length) {
      setCurrent((c) => c + 1);
    } else {
      setDone(true);
    }
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    const color =
      pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-800" : "text-rose-700";
    return (
      <div className="text-center py-8 sm:py-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="text-4xl sm:text-5xl mb-3">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
        <SectionMarker>TEST COMPLETE</SectionMarker>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2 font-mono">
          Hashing Assessment Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 font-mono ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {QUIZ_QUESTIONS.length} correct answers
        </p>
        {pct < 80 && (
          <p className="text-slate-700 mb-6 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
            Review collision resolution algorithms, probing formulas, and load factor thresholds above and retake the quiz — aim for 80%+ to master Hashing!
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
            style={{ width: `${((current + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-700 text-xs whitespace-nowrap font-mono font-semibold">
          {current + 1} / {QUIZ_QUESTIONS.length}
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
        <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-4 sm:p-5 mb-5 text-xs sm:text-sm leading-relaxed text-slate-800">
          <span className="font-bold text-blue-950 block mb-1 font-mono uppercase tracking-wider text-[11px]">
            {selected === q.answer ? "✓ Correct Analysis" : "✕ Explanation"}
          </span>
          <p>{q.explanation}</p>
        </div>
      )}

      {selected && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
            className="cursor-pointer inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white transition-all duration-150 hover:bg-black font-mono active:scale-[0.98]"
          >
            <span>{current + 1 === QUIZ_QUESTIONS.length ? "Finish Quiz →" : "Next Question →"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   6. INTERVIEW DATA & LEETCODE TARGETS
───────────────────────────────────────── */
const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Hash Function", "#hash-function"],
  ["Direct Addressing", "#direct-addressing"],
  ["Collisions", "#collisions"],
  ["Chaining", "#chaining"],
  ["Open Addressing", "#open-addressing"],
  ["Linear Probing", "#linear-probing"],
  ["Quadratic Probing", "#quadratic-probing"],
  ["Double Hashing", "#double-hashing"],
  ["Deletions", "#deletions"],
  ["Load Factor", "#load-factor"],
  ["Rehashing", "#rehashing"],
  ["Complexity", "#complexity"],
  ["Comparison", "#comparison"],
  ["C++ Map", "#cpp-map"],
  ["Formulas", "#formulas"],
  ["Code", "#code"],
  ["Quiz", "#quiz"],
  ["Interview", "#interview"],
  ["LeetCode", "#leetcode"],
];

const INTERVIEW_DATA = [
  [
    1,
    "What is Hashing and why are collisions mathematically unavoidable?",
    null,
    "Hashing maps vast key spaces into a finite table array. By the Pigeonhole Principle, whenever the key universe size exceeds table slots, at least two keys must map to the same slot, making collisions mathematically inevitable.",
  ],
  [
    2,
    "What core properties characterize a good hash function?",
    null,
    "A good hash function is deterministic, computes in O(1) time, distributes keys uniformly across slots to minimize clustering, and uses all information bits contained in the key.",
  ],
  [
    3,
    "Separate Chaining vs Open Addressing: Trade-offs and practical differences",
    null,
    "Separate Chaining stores collisions in external linked lists (tolerates load factor α > 1, simple deletions). Open Addressing stores all keys directly in the array (cache-friendly, no pointer overhead, but requires α < 1 and tombstones for deletion).",
  ],
  [
    4,
    "What is Primary Clustering in Linear Probing and how is it resolved?",
    null,
    "Primary clustering is the formation of long runs of occupied adjacent slots that trap subsequent keys and increase probe times. It is eliminated by Quadratic Probing or Double Hashing.",
  ],
  [
    5,
    "Why is Double Hashing superior to Linear and Quadratic Probing?",
    null,
    "Double Hashing uses a second hash function h2(k) to assign an independent step size to each key. Even if two keys share the initial hash, their probe paths diverge, eliminating both primary and secondary clustering.",
  ],
  [
    6,
    "What is a Tombstone in Open Addressing and why is it necessary?",
    null,
    "A tombstone (deleted marker) preserves probe search chains. If a deleted slot were cleared to null, subsequent searches for colliding keys probed past that slot would falsely terminate thinking the key does not exist.",
  ],
  [
    7,
    "Two Sum — Find Two Numbers That Sum to Target",
    "two-sum",
    null,
  ],
  [
    8,
    "Group Anagrams using Hash Map Frequency Signatures",
    "group-anagrams",
    null,
  ],
  [
    9,
    "Longest Consecutive Sequence in O(N) Time using a Hash Set",
    "longest-consecutive-sequence",
    null,
  ],
  [
    10,
    "LRU Cache Implementation using HashMap and Doubly Linked List",
    "lru-cache",
    null,
  ],
  [
    11,
    "std::map vs std::unordered_map: Internal structure, complexity, and decision trade-offs",
    null,
    "std::map uses a self-balancing BST (Red-Black Tree) with strictly sorted keys, O(log N) guaranteed lookup, and support for lower_bound/upper_bound. std::unordered_map uses a hash table with average O(1) lookup, arbitrary key order, and vulnerability to O(N) worst-case collision attacks.",
  ],
  [
    12,
    "What is the critical behavioral difference between mp[key] and mp.at(key)?",
    null,
    "operator[] inserts a default-initialized value if the key does not exist and returns a reference. In contrast, at() never inserts new keys and throws std::out_of_range if the key is absent, making at() safer for read-only or const operations.",
  ],
  [
    13,
    "How do insert(), emplace(), try_emplace(), and insert_or_assign() differ in C++ map?",
    null,
    "insert() and emplace() do not overwrite existing keys. try_emplace() constructs the mapped value only if insertion succeeds (preventing wasteful object construction). insert_or_assign() inserts if absent or overwrites the mapped value if present.",
  ],
  [
    14,
    "Explain lower_bound(), upper_bound(), and equal_range() in std::map",
    null,
    "lower_bound(k) returns the first element with key >= k. upper_bound(k) returns the first element with key > k. equal_range(k) returns pair<lower_bound, upper_bound>, which bounds all identical keys in multimap.",
  ],
  [
    15,
    "Time Based Key-Value Store using Map and Upper Bound",
    "time-based-key-value-store",
    null,
  ],
  [
    16,
    "Hand of Straights — Divide Array in Sets of K Consecutive Elements",
    "hand-of-straights",
    null,
  ],
];

const LEETCODE_DATA = [
  { num: 1, title: "Two Sum", diff: "Easy", tag: "Hash Map / Complement", slug: "two-sum" },
  { num: 49, title: "Group Anagrams", diff: "Medium", tag: "Hash Map / Categorization", slug: "group-anagrams" },
  { num: 128, title: "Longest Consecutive Sequence", diff: "Medium", tag: "Hash Set / Intelligent Lookup", slug: "longest-consecutive-sequence" },
  { num: 146, title: "LRU Cache", diff: "Medium", tag: "Hash Map + Doubly Linked List", slug: "lru-cache" },
  { num: 981, title: "Time Based Key-Value Store", diff: "Medium", tag: "std::map / upper_bound", slug: "time-based-key-value-store" },
  { num: 846, title: "Hand of Straights", diff: "Medium", tag: "std::map / Ordered Frequency", slug: "hand-of-straights" },
  { num: 242, title: "Valid Anagram", diff: "Easy", tag: "Frequency Array / Map", slug: "valid-anagram" },
  { num: 383, title: "Ransom Note", diff: "Easy", tag: "Frequency Counting", slug: "ransom-note" },
  { num: 205, title: "Isomorphic Strings", diff: "Easy", tag: "Bijective Mapping", slug: "isomorphic-strings" },
  { num: 3, title: "Longest Substring Without Repeating Characters", diff: "Medium", tag: "Hash Set / Sliding Window", slug: "longest-substring-without-repeating-characters" },
  { num: 560, title: "Subarray Sum Equals K", diff: "Medium", tag: "Prefix Sum + Hash Map", slug: "subarray-sum-equals-k" },
  { num: 347, title: "Top K Frequent Elements", diff: "Medium", tag: "Hash Map + Bucket Sort", slug: "top-k-frequent-elements" },
  { num: 380, title: "Insert Delete GetRandom O(1)", diff: "Medium", tag: "Hash Map + Dynamic Array", slug: "insert-delete-getrandom-o1" },
  { num: 706, title: "Design HashMap", diff: "Easy", tag: "Chaining Implementation", slug: "design-hashmap" },
];

const REVISION_DATA = [
  "Hash Table = Key-to-Index direct array mapping using deterministic hash function h(k).",
  "O(1) Average: Search, Insert, and Delete execute in O(1) expected time under uniform hashing.",
  "Worst Case O(N): Occurs if all keys map to the same bucket due to pathological collisions.",
  "Load Factor α = n / m: Ratio of stored elements to total available slots.",
  "Chaining (α can exceed 1): Stores collisions in linked lists or trees per bucket.",
  "Open Addressing (α must remain < 1): Stores all keys directly in array slots via probing.",
  "Linear Probing: h_i(k) = (h(k) + i) mod m; Simple and cache-friendly, but causes primary clustering.",
  "Quadratic Probing: h_i(k) = (h(k) + i²) mod m; Solves primary clustering, leaves secondary clustering.",
  "Double Hashing: h_i(k) = (h1(k) + i × h2(k)) mod m; Independent key step sizes eliminate clustering.",
  "Tombstones: Deleted marker in open addressing preventing premature search termination.",
  "Rehashing: Double table size to next prime and recompute all indices when α ≥ 0.75.",
  "Amortized O(1): O(N) rehash cost spread across N insertions remains O(1) amortized.",
  "std::map: Associative container backed by self-balancing BST (Red-Black Tree), guaranteeing O(log N) operations.",
  "map vs unordered_map: std::map preserves sorted order (O(log N)); unordered_map uses hash buckets (avg O(1), worst O(N)).",
  "mp[k] vs mp.at(k): mp[k] auto-inserts default value on missing key; mp.at(k) checks bounds and throws std::out_of_range.",
  "lower_bound(k) vs upper_bound(k): lower_bound returns iterator to first key >= k; upper_bound returns iterator to first key > k.",
  "insert vs insert_or_assign: insert does not overwrite existing keys; insert_or_assign updates mapped value if key exists.",
  "multimap: Allows multiple identical keys in sorted order; does not offer operator[] because keys are not unique.",
];

/* ─────────────────────────────────────────
   7. MAIN HASHING COMPONENT
───────────────────────────────────────── */
export default function Hashing() {
  const navigate = useNavigate();
  const [expandedQuestionId, setExpandedQuestionId] = useState(null);

  const toggleQuestion = (id) => {
    setExpandedQuestionId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header id="overview" className="w-full pb-8 sm:pb-10 border-b border-slate-200 scroll-mt-20">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <SectionMarker>DATA STRUCTURES · CONSTANT-TIME KEY-VALUE MAPPING</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 13
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-4">
            Hashing &amp; Hash Tables
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed mb-6">
            <span className="text-blue-700 font-bold">Hashing</span> transforms arbitrary keys into bounded array indices via a deterministic
            <span className="text-blue-700 font-bold"> hash function</span>, unlocking <span className="text-slate-900 font-bold">O(1) average-time</span> lookup,
            insertion, and deletion. It powers modern dictionaries, associative maps, sets, database indexes, and caching layers across computing.
          </p>

          <div className="border-l-2 border-blue-600 pl-4 py-1.5 mb-6">
            <span className="text-blue-700 uppercase tracking-wider text-[11px] font-mono block font-bold mb-0.5">
              Core Identity Invariant
            </span>
            <p className="font-mono text-xs sm:text-sm text-slate-900 font-semibold">
              Key → Hash Function h(k) → Table Index [0, m-1] | Collision Resolution: Chaining vs Open Addressing | α = n / m
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
            {[
              ["Search (Avg)", "O(1) Instant Access", "green"],
              ["Insert / Delete (Avg)", "O(1) Constant Time", "cyan"],
              ["Rehash Threshold", "α ≥ 0.75 Table Doubling", "yellow"],
              ["Worst Case", "O(N) All Keys Collide", "purple"],
            ].map(([op, tc, c]) => (
              <div
                key={op}
                className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 shadow-2xs"
              >
                <span className="text-[11px] font-mono text-slate-600 font-semibold">{op}:</span>
                <Badge color={c}>{tc}</Badge>
              </div>
            ))}
          </div>

          {/* Quick Jump Navigation */}
          <nav className="w-full pt-4 border-t border-slate-200">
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

        {/* ── 01. WHAT IS HASHING? ── */}
        <Section id="what-is-hashing">
          <SectionTitle marker="FUNDAMENTALS">01. What is Hashing?</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              In traditional array lookups, elements are addressed directly by integer indices (e.g., <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">arr[0]</code>, <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">arr[4]</code>). But real-world data is identified by arbitrary keys: customer email addresses, employee IDs, string tokens, or composite records.
            </p>
            <p>
              <strong>Hashing</strong> is the mathematical technique of converting an arbitrary key into a numerical index within a fixed-size table:
            </p>

            <div className="py-2 font-mono text-xs sm:text-sm text-slate-900">
              <div className="flex items-center gap-2 flex-wrap bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-lg">
                <span className="font-bold text-slate-600">KEY</span>
                <span className="text-blue-600 font-bold">→</span>
                <span className="font-bold text-blue-700">[ HASH FUNCTION h(k) ]</span>
                <span className="text-blue-600 font-bold">→</span>
                <span className="font-bold text-slate-900">INDEX</span>
                <span className="text-blue-600 font-bold">→</span>
                <span className="font-bold text-emerald-700">TABLE BUCKET</span>
              </div>
            </div>

            <p>
              A <strong>Hash Table</strong> is the underlying data structure—an array of <code className="font-mono text-blue-700 font-semibold">m</code> buckets. The hash function acts as the deterministic address translator, mapping any valid key directly to its storage slot in <code className="font-mono font-semibold">O(1)</code> average time.
            </p>
          </div>
        </Section>

        {/* ── 02. DIRECT ADDRESSING VS HASHING ── */}
        <Section id="direct-addressing">
          <SectionTitle marker="COMPARISON">02. Direct Addressing vs Hashing</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Why not simply use the key itself as the array index? This is known as <strong>Direct Addressing</strong>:
            </p>

            <div className="w-full max-w-full min-w-0 overflow-x-auto my-3">
              <table className="w-full text-xs sm:text-sm border-collapse border border-slate-200 bg-white rounded-xl">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-mono">
                    <th className="p-3 text-left">Approach</th>
                    <th className="p-3 text-left">Index Determination</th>
                    <th className="p-3 text-left">Time Complexity</th>
                    <th className="p-3 text-left">Memory Requirement</th>
                    <th className="p-3 text-left">Key Universe Assumption</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans text-xs sm:text-sm">
                  <tr>
                    <td className="p-3 font-bold font-mono text-slate-900">Direct Addressing</td>
                    <td className="p-3 font-mono text-slate-700">Index = key (T[k])</td>
                    <td className="p-3 font-mono font-bold text-emerald-700">O(1) Worst-Case</td>
                    <td className="p-3 text-slate-600">Proportional to universe |U| (often immense)</td>
                    <td className="p-3 text-slate-600">Only viable when key universe |U| is small</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold font-mono text-blue-700">Hash Table</td>
                    <td className="p-3 font-mono text-slate-700">Index = h(key) mod m</td>
                    <td className="p-3 font-mono font-bold text-emerald-700">O(1) Expected Average</td>
                    <td className="p-3 text-slate-600">Proportional to stored items n (compact)</td>
                    <td className="p-3 text-slate-600">Handles arbitrarily large or infinite universes</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="border-l-2 border-blue-600 pl-4 py-1.5 my-3 text-slate-700 text-xs sm:text-sm leading-relaxed">
              <strong className="text-slate-900 font-bold">The Core Trade-off:</strong> If employee IDs range from 1 to 1,000,000,000 but only 500 people work at the company, direct addressing allocates 1,000,000,000 slots of RAM to hold 500 records. A hash table of size 701 stores all 500 records compactly in O(1) average time with zero wasted memory.
            </div>
          </div>
        </Section>

        {/* ── 03. HASH FUNCTIONS ── */}
        <Section id="hash-function">
          <SectionTitle marker="CORE MECHANICS">03. Characteristics of a Good Hash Function</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              The efficiency of a Hash Table hinges entirely on the quality of its hash function. A high-grade hash function must satisfy five non-negotiable criteria:
            </p>

            <div className="divide-y divide-slate-200 border-y border-slate-200 my-4 py-1">
              {[
                ["1. Deterministic", "Given identical key k, h(k) must evaluate to the exact same index every single time. Non-deterministic functions make subsequent search impossible."],
                ["2. Fast to Compute — O(1)", "The computation must run in constant time O(1) or linear with respect to key byte length, never bottlenecking dictionary lookups."],
                ["3. Uniform Distribution", "It must distribute keys uniformly across all m slots, minimizing the probability of cluster formation (Simple Uniform Hashing)."],
                ["4. Utilizes All Key Bits", "Every bit of the key should influence the final index, preventing slight key similarities from clustering into adjacent slots."],
                ["5. Minimizes Collisions", "While collisions cannot be mathematically avoided when |U| > m, a well-designed hash function distributes inputs like white noise."],
              ].map(([title, desc]) => (
                <div key={title} className="py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
                  <span className="font-mono font-bold text-slate-900 text-xs sm:text-sm w-52 shrink-0">{title}</span>
                  <span className="text-slate-600 text-xs sm:text-sm leading-relaxed">{desc}</span>
                </div>
              ))}
            </div>

            <HashFunctionVisualizer />
          </div>
        </Section>

        {/* ── 04. COLLISIONS & PIGEONHOLE PRINCIPLE ── */}
        <Section id="collisions">
          <SectionTitle marker="THEORY">04. Collisions &amp; The Pigeonhole Principle</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              A <strong>Collision</strong> occurs whenever two distinct keys produce the exact same index:
            </p>

            <div className="py-2 font-mono text-xs sm:text-sm">
              <span className="bg-slate-100 border border-slate-300 px-3 py-1.5 rounded-md font-bold text-slate-900">
                h(k₁) = h(k₂) &nbsp;where&nbsp; <span className="text-rose-700">k₁ ≠ k₂</span>
              </span>
            </div>

            <p>
              By the <strong>Pigeonhole Principle</strong>, if <code className="font-mono font-semibold">n &gt; m</code> (more items than slots), at least one slot <em>must</em> receive multiple items. Even when <code className="font-mono font-semibold">n &lt; m</code>, the <strong>Birthday Paradox</strong> demonstrates that in a table of 365 slots, after inserting just 23 keys, the probability of a collision exceeds 50%!
            </p>

            <p>
              Therefore, every production Hash Table requires a robust <strong>Collision Resolution Strategy</strong>. These strategies fall into two primary families:
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              <div className="border-l-2 border-blue-600 pl-4 py-1">
                <h4 className="font-mono font-bold text-slate-900 text-sm mb-1">1. Separate Chaining (Open Hashing)</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Keys colliding at index <code className="font-mono font-semibold text-blue-700">i</code> are stored outside the primary array in an auxiliary data structure (linked list, dynamic array, or balanced search tree).
                </p>
              </div>

              <div className="border-l-2 border-slate-400 pl-4 py-1">
                <h4 className="font-mono font-bold text-slate-900 text-sm mb-1">2. Open Addressing (Closed Hashing)</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  All keys are stored directly inside the table array. When a collision occurs, alternative slots are probed within the table until an empty slot is located.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 05. SEPARATE CHAINING ── */}
        <Section id="chaining">
          <SectionTitle marker="TECHNIQUE 1">05. Separate Chaining (Linked Lists / Trees)</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              In <strong>Separate Chaining</strong>, each table slot is the head of a singly linked list. When a key hashes to slot <code className="font-mono font-semibold">i</code>, it is appended or prepended to the chain at <code className="font-mono font-semibold">table[i]</code>.
            </p>

            <div className="space-y-2 font-mono text-xs text-slate-700">
              <div className="flex items-center gap-2">
                <span className="w-6 font-bold text-blue-700">01</span>
                <span><strong>Insert(k, v):</strong> Compute index = h(k) % m. Search list for key; if present update value, else prepend new node O(1).</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 font-bold text-blue-700">02</span>
                <span><strong>Search(k):</strong> Compute index = h(k) % m. Traverse linked list comparing keys. Time proportional to chain length.</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-6 font-bold text-blue-700">03</span>
                <span><strong>Delete(k):</strong> Compute index = h(k) % m. Splice the node out of the linked list and free memory.</span>
              </div>
            </div>

            <ChainingVisualizer />
          </div>
        </Section>

        {/* ── 06. OPEN ADDRESSING & PROBING STRATEGIES ── */}
        <Section id="open-addressing">
          <SectionTitle marker="TECHNIQUE 2">06. Open Addressing &amp; Probing Sequences</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              In <strong>Open Addressing</strong>, no external memory or pointer chains are used: every key lives directly in the flat table array. When a slot is occupied, a deterministic probe sequence inspects subsequent slots:
            </p>

            <FormulaVariables
              vars={[
                ["k", "Input key"],
                ["i", "Probe attempt number (0, 1, 2, ... m-1)"],
                ["m", "Table capacity (number of slots)"],
                ["h(k)", "Primary hash function"],
                ["h_i(k)", "Slot index examined during probe attempt i"],
              ]}
            />

            {/* Linear Probing */}
            <div id="linear-probing" className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
                <h4 className="text-base font-bold text-slate-900 font-mono">A. Linear Probing</h4>
                <Badge color="blue">Step = 1</Badge>
              </div>
              <p className="font-mono text-xs sm:text-sm text-blue-700 font-bold mb-1.5">
                h_i(k) = (h(k) + i) mod m
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Checks slots sequentially: <code className="font-mono">h, h+1, h+2, ...</code> wrapping around modulo <code className="font-mono">m</code>. Highly cache-friendly because contiguous memory is streamed by the CPU, but suffers severely from <strong>primary clustering</strong>.
              </p>
            </div>

            {/* Quadratic Probing */}
            <div id="quadratic-probing" className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
                <h4 className="text-base font-bold text-slate-900 font-mono">B. Quadratic Probing</h4>
                <Badge color="purple">Step = i²</Badge>
              </div>
              <p className="font-mono text-xs sm:text-sm text-blue-700 font-bold mb-1.5">
                h_i(k) = (h(k) + c₁·i + c₂·i²) mod m &nbsp;&nbsp;[Simplified: (h(k) + i²) mod m]
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Jumps quadratic intervals: <code className="font-mono">h, h+1, h+4, h+9, ...</code> effectively leaping over contiguous primary clusters. However, keys sharing identical original hashes still trace identical probe sequences (<strong>secondary clustering</strong>).
              </p>
            </div>

            {/* Double Hashing */}
            <div id="double-hashing" className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between flex-wrap gap-2 mb-1.5">
                <h4 className="text-base font-bold text-slate-900 font-mono">C. Double Hashing</h4>
                <Badge color="green">Step = h₂(k)</Badge>
              </div>
              <p className="font-mono text-xs sm:text-sm text-blue-700 font-bold mb-1.5">
                h_i(k) = (h₁(k) + i × h₂(k)) mod m
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Uses a second hash function <code className="font-mono font-bold">h₂(k)</code> to dictate the jump interval per key. Because step sizes differ across keys, both primary and secondary clustering are eliminated.
              </p>
            </div>

            <OpenAddressingVisualizer />
          </div>
        </Section>

        {/* ── 07. DELETIONS & TOMBSTONES ── */}
        <Section id="deletions">
          <SectionTitle marker="CRITICAL DETAILS">07. Deletions in Hash Tables &amp; Tombstones</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <p>
              Deletion behaves drastically differently between Chaining and Open Addressing:
            </p>

            <div className="grid sm:grid-cols-2 gap-6 my-2">
              <div className="border-l-2 border-blue-600 pl-4 py-1">
                <h4 className="font-mono font-bold text-slate-900 text-xs sm:text-sm mb-1">In Separate Chaining:</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Trivially simple: traverse the bucket list, unlink the matching node, and free its memory. Other chains and slots remain completely unaffected.
                </p>
              </div>

              <div className="border-l-2 border-rose-500 pl-4 py-1">
                <h4 className="font-mono font-bold text-rose-800 text-xs sm:text-sm mb-1">In Open Addressing (TOMBSTONE Required):</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  You CANNOT simply overwrite an occupied slot with <code className="font-mono">null</code>. Doing so breaks probe continuity: future searches for colliding elements probed past that slot would hit <code className="font-mono">null</code> and prematurely conclude the item does not exist.
                </p>
              </div>
            </div>

            <div className="border-l-2 border-blue-600 pl-4 py-1.5 my-3 text-slate-700 text-xs sm:text-sm leading-relaxed">
              <strong className="text-slate-900 font-bold">The Tombstone Rule:</strong> A deleted slot is replaced by a sentinel marker: <code className="font-mono font-bold text-rose-700">DELETED / TOMBSTONE</code>. Search treats it as occupied and continues probing. Insert treats it as empty and reuses the slot!
            </div>
          </div>
        </Section>

        {/* ── 08. LOAD FACTOR & REHASHING ── */}
        <Section id="load-factor">
          <SectionTitle marker="PERFORMANCE">08. Load Factor &amp; Dynamic Rehashing</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <FormulaVariables
              vars={[
                ["α", "Load factor of the hash table"],
                ["n", "Total count of active elements stored"],
                ["m", "Total count of buckets / slots in table"],
              ]}
            />

            <div className="py-1 font-mono text-sm sm:text-base font-bold text-blue-700">
              α = n / m
            </div>

            <p>
              As more elements are inserted, the load factor <code className="font-mono font-bold text-slate-900">α</code> increases. In open addressing, performance degrades rapidly as <code className="font-mono font-bold text-slate-900">α &gt; 0.70</code> because clusters merge.
            </p>

            <div id="rehashing" className="py-2 font-mono text-xs sm:text-sm text-slate-700 flex items-center gap-2 flex-wrap">
              <span className="bg-slate-100 px-3 py-1.5 rounded font-semibold">OLD TABLE (m slots)</span>
              <span className="text-blue-600 font-bold">→ [ α ≥ 0.75 Trigger ] →</span>
              <span className="bg-slate-100 px-3 py-1.5 rounded font-semibold">NEW TABLE (2m slots, next prime)</span>
              <span className="text-blue-600 font-bold">→</span>
              <span className="text-emerald-700 font-bold">RE-INSERT ALL n KEYS</span>
            </div>

            <LoadFactorVisualizer />
          </div>
        </Section>

        {/* ── 09. COMPLEXITY REFERENCE ── */}
        <Section id="complexity">
          <SectionTitle marker="ANALYSIS">09. Time &amp; Space Complexity Reference</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <FormulaVariables
              vars={[
                ["N", "Number of elements currently stored"],
                ["m", "Table capacity (slots allocated)"],
                ["α", "Load factor = N / m"],
              ]}
            />

            <div className="w-full max-w-full min-w-0 overflow-x-auto my-3">
              <table className="w-full text-xs sm:text-sm border-collapse border border-slate-200 bg-white rounded-xl">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-mono">
                    <th className="p-3 text-left">Operation</th>
                    <th className="p-3 text-left">Average Case</th>
                    <th className="p-3 text-left">Worst Case (All Collide)</th>
                    <th className="p-3 text-left">Amortized</th>
                  </tr>
                </thead>
                <tbody className="font-mono divide-y divide-slate-100">
                  <tr>
                    <td className="p-3 font-bold text-slate-900">Search</td>
                    <td className="p-3 text-emerald-700 font-bold">O(1)</td>
                    <td className="p-3 text-rose-700 font-bold">O(N)</td>
                    <td className="p-3 text-slate-700">O(1)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900">Insert</td>
                    <td className="p-3 text-emerald-700 font-bold">O(1)</td>
                    <td className="p-3 text-rose-700 font-bold">O(N)</td>
                    <td className="p-3 text-emerald-700 font-bold">O(1) [With Doubling Rehash]</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900">Delete</td>
                    <td className="p-3 text-emerald-700 font-bold">O(1)</td>
                    <td className="p-3 text-rose-700 font-bold">O(N)</td>
                    <td className="p-3 text-slate-700">O(1)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900">Rehash Pass</td>
                    <td className="p-3 text-slate-700 font-bold">O(N)</td>
                    <td className="p-3 text-slate-700 font-bold">O(N)</td>
                    <td className="p-3 text-slate-700">O(N) One-time cost</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900">Auxiliary Space</td>
                    <td className="p-3 text-slate-700 font-bold" colSpan={3}>
                      O(m + N) in Chaining &nbsp;|&nbsp; O(m) in Open Addressing
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Section>

        {/* ── 10. HASHING VS OTHER DATA STRUCTURES ── */}
        <Section id="comparison">
          <SectionTitle marker="DATA STRUCTURE COMPARISON">10. Hash Table vs BST vs Array vs Linked List</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-4">
            <div className="w-full max-w-full min-w-0 overflow-x-auto my-2">
              <table className="w-full text-xs sm:text-sm border-collapse border border-slate-200 bg-white rounded-xl">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-mono">
                    <th className="p-3 text-left">Data Structure</th>
                    <th className="p-3 text-left">Search (Avg)</th>
                    <th className="p-3 text-left">Insert (Avg)</th>
                    <th className="p-3 text-left">Delete (Avg)</th>
                    <th className="p-3 text-left">Sorted Ordering?</th>
                    <th className="p-3 text-left">Min / Max Query</th>
                  </tr>
                </thead>
                <tbody className="font-mono divide-y divide-slate-100 text-xs">
                  <tr>
                    <td className="p-3 font-bold text-blue-700">Hash Table</td>
                    <td className="p-3 font-bold text-emerald-700">O(1)</td>
                    <td className="p-3 font-bold text-emerald-700">O(1)</td>
                    <td className="p-3 font-bold text-emerald-700">O(1)</td>
                    <td className="p-3 text-rose-700 font-bold">No (Unordered)</td>
                    <td className="p-3 text-rose-700 font-bold">O(N) (Unsorted)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900">Balanced BST (AVL/RB)</td>
                    <td className="p-3 text-blue-700 font-bold">O(log N)</td>
                    <td className="p-3 text-blue-700 font-bold">O(log N)</td>
                    <td className="p-3 text-blue-700 font-bold">O(log N)</td>
                    <td className="p-3 text-emerald-700 font-bold">Yes (In-Order)</td>
                    <td className="p-3 text-emerald-700 font-bold">O(log N)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900">Sorted Array</td>
                    <td className="p-3 text-blue-700 font-bold">O(log N) [Binary]</td>
                    <td className="p-3 text-rose-700 font-bold">O(N) [Shift]</td>
                    <td className="p-3 text-rose-700 font-bold">O(N) [Shift]</td>
                    <td className="p-3 text-emerald-700 font-bold">Yes</td>
                    <td className="p-3 text-emerald-700 font-bold">O(1)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-bold text-slate-900">Linked List</td>
                    <td className="p-3 text-rose-700 font-bold">O(N)</td>
                    <td className="p-3 text-emerald-700 font-bold">O(1) [At Head]</td>
                    <td className="p-3 text-rose-700 font-bold">O(N) [Find+Del]</td>
                    <td className="p-3 text-slate-500">Manual</td>
                    <td className="p-3 text-rose-700 font-bold">O(N)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Section>


        {/* ── 11. C++ MAP & ASSOCIATIVE CONTAINERS ── */}
        <Section id="cpp-map">
          <SectionTitle marker="STANDARD TEMPLATE LIBRARY">
            11. C++ Map &amp; Associative Containers
          </SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-6">
            <p>
              In C++, associative containers store key-value relationships or unique sets. While hash tables (such as <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">std::unordered_map</code>) offer average <span className="font-semibold text-slate-900">O(1)</span> lookups, the standard <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">std::map</code> guarantees strict <span className="font-semibold text-slate-900">O(log N)</span> time for search, insertion, and deletion while maintaining keys in <span className="text-blue-700 font-bold">strictly sorted order</span>.
            </p>

            {/* Core Invariants */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                1. What is std::map &amp; Core Invariants
              </h4>
              <p>
                <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">std::map&lt;Key, T&gt;</code> is a sorted associative container defined in the <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">&lt;map&gt;</code> header. It maintains key-value pairs where each element is stored internally as a <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">std::pair&lt;const Key, T&gt;</code>.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                <li>
                  <strong className="text-slate-900">Key-Value Pairs:</strong> Every element binds a unique <code className="font-mono text-blue-700 font-semibold">first</code> (key) to a mapped value <code className="font-mono text-blue-700 font-semibold">second</code>. The key is immutable once inserted (<code className="font-mono text-blue-700 font-semibold">const Key</code>).
                </li>
                <li>
                  <strong className="text-slate-900">Unique Keys:</strong> No duplicate keys are allowed. Inserting a duplicate key with <code className="font-mono text-blue-700 font-semibold">insert()</code> is a no-op that preserves the existing value.
                </li>
                <li>
                  <strong className="text-slate-900">Strict Weak Ordering:</strong> Keys are automatically arranged in ascending order according to a comparison predicate (default <code className="font-mono text-blue-700 font-semibold">std::less&lt;Key&gt;</code>). Two keys <code className="font-mono">a</code> and <code className="font-mono">b</code> are considered equivalent if and only if <code className="font-mono">!(a &lt; b) &amp;&amp; !(b &lt; a)</code>.
                </li>
                <li>
                  <strong className="text-slate-900">Internal Implementation Concept:</strong> Mandated by the C++ ISO Standard to deliver logarithmic <span className="font-semibold text-slate-900">O(log N)</span> complexity for search, insert, and erase operations. Major compiler libraries (libstdc++, libc++, MSVC STL) implement it as a self-balancing <span className="font-semibold text-slate-900">Red-Black Tree</span>. (Note: the standard prescribes the asymptotic complexity guarantees rather than enforcing the explicit tree topology).
                </li>
              </ul>
            </div>

            {/* Visualizer 1: Interactive Tree */}
            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">
                Interactive Balanced Tree Visualizer
              </span>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                Explore how <code className="font-mono text-blue-700 font-semibold">std::map</code> structures nodes in sorted BST hierarchy. Test logarithmic tree lookup, binary range bounds (<code className="font-mono">lower_bound</code> / <code className="font-mono">upper_bound</code>), insertion, and deletion.
              </p>
              <CppMapVisualizer />
            </div>

            {/* Declaration & Initialization */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                2. Declaration, Headers &amp; Initialization Patterns
              </h4>
              <p>
                To utilize <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">std::map</code>, include <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">#include &lt;map&gt;</code>. Multiple construction patterns are supported:
              </p>
              <EditorialCode
                title="std::map Declarations & Initialization"
                language="C++"
                code={`#include <iostream>
#include <map>
#include <string>
#include <vector>

using namespace std;

int main() {
    // 1. Default empty map: map<Key, Value>
    map<string, int> ages;

    // 2. Initializer list constructor (C++11)
    map<string, int> population = {
        {"Tokyo", 37400000},
        {"Delhi", 32900000},
        {"Shanghai", 24870000}
    };

    // 3. Range constructor from vector of pairs
    vector<pair<int, string>> items = {{3, "Sword"}, {1, "Potion"}, {2, "Shield"}};
    map<int, string> inventory(items.begin(), items.end()); // Automatically sorted: 1, 2, 3

    // 4. Custom comparator: descending order
    map<int, string, greater<int>> descScores = {{50, "C"}, {90, "A"}, {75, "B"}};
    // Iterates: 90 ("A"), 75 ("B"), 50 ("C")

    return 0;
}`}
              />
            </div>

            {/* Insertion Methods */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                3. Insertion Mechanisms: insert, emplace, try_emplace, and insert_or_assign
              </h4>
              <p>
                C++ provides multiple insertion semantics with differing behavior regarding key overwrites and temporary object construction:
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold font-mono text-blue-700">mp.insert(&#123;k, v&#125;)</span>
                  <p className="text-slate-600 leading-relaxed">
                    Inserts pair if key does not exist. If key is present, insertion fails silently without overwriting. Returns <code className="font-mono text-slate-800">pair&lt;iterator, bool&gt;</code>.
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold font-mono text-blue-700">mp.emplace(k, v)</span>
                  <p className="text-slate-600 leading-relaxed">
                    Constructs the pair directly in-place inside the tree node, avoiding extra copy/move operations. Does not overwrite existing keys.
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold font-mono text-emerald-700">mp.try_emplace(k, args...) [C++17]</span>
                  <p className="text-slate-600 leading-relaxed">
                    Only constructs the mapped value if the key does NOT exist. Prevents expensive, redundant argument construction when keys already exist.
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold font-mono text-purple-700">mp.insert_or_assign(k, v) [C++17]</span>
                  <p className="text-slate-600 leading-relaxed">
                    Inserts key if missing, or overwrites the mapped value if key already exists. Returns <code className="font-mono text-slate-800">pair&lt;iterator, bool&gt;</code> (bool = true if inserted).
                  </p>
                </div>
              </div>
            </div>

            {/* Operator[] vs at() */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                4. The Critical Difference: operator[] vs at()
              </h4>
              <p>
                One of the most frequent sources of interview bugs and logic errors in C++ is the subtle behavior of <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">operator[]</code>:
              </p>
              <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold font-mono text-amber-950">mp[key] (Subscript)</span>
                    <Badge color="yellow">Auto-Inserts Missing</Badge>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    If <code className="font-mono text-slate-900 font-semibold">key</code> exists, returns a reference to its mapped value. If <code className="font-mono text-slate-900 font-semibold">key</code> is absent, it <strong>silently creates and inserts</strong> a new node with <code className="font-mono text-slate-900 font-semibold">Value()</code> (default value: <code className="font-mono">0</code> for <code className="font-mono">int</code>, <code className="font-mono">""</code> for <code className="font-mono">string</code>).
                  </p>
                  <p className="text-slate-600 text-xs italic">
                    ⚠️ Cannot be called on a <code className="font-mono">const std::map</code>, because it modifies map size on missing keys.
                  </p>
                </div>

                <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-xl space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold font-mono text-blue-950">mp.at(key) (Bounds-Checked)</span>
                    <Badge color="blue">Throws on Missing</Badge>
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    Returns a reference to the mapped value of <code className="font-mono text-slate-900 font-semibold">key</code>. If <code className="font-mono text-slate-900 font-semibold">key</code> does not exist, it <strong>never modifies the map</strong>; instead, it throws a <code className="font-mono text-rose-700 font-semibold">std::out_of_range</code> exception.
                  </p>
                  <p className="text-slate-600 text-xs italic">
                    ✓ Safe and permitted for use on <code className="font-mono">const std::map&amp;</code> parameters.
                  </p>
                </div>
              </div>

              <EditorialCode
                title="operator[] Side Effect vs at()"
                language="C++"
                code={`map<string, int> scores = {{"Alice", 95}};

// 1. Reading missing key via operator[] unintentionally mutates map!
cout << scores["Bob"] << endl; // Prints 0 (default int)
cout << scores.size() << endl;  // Now prints 2! "Bob" was inserted!

// 2. Safe read via at() or find():
try {
    cout << scores.at("Charlie") << endl;
} catch (const out_of_range& e) {
    cout << "Charlie not found, size remains unchanged." << endl;
}`}
              />
            </div>

            {/* Search and Erasure */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                5. Search, Inspection &amp; Erasure
              </h4>
              <p>
                To check key existence without mutating the container:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                <li>
                  <code className="font-mono text-blue-700 font-semibold">mp.find(k)</code>: Returns iterator to element if found, or <code className="font-mono text-blue-700 font-semibold">mp.end()</code> if absent. Time: <span className="font-mono font-semibold text-slate-900">O(log N)</span>.
                </li>
                <li>
                  <code className="font-mono text-blue-700 font-semibold">mp.count(k)</code>: In <code className="font-mono">std::map</code>, returns <code className="font-mono">1</code> if key exists, <code className="font-mono">0</code> otherwise.
                </li>
                <li>
                  <code className="font-mono text-blue-700 font-semibold">mp.contains(k) [C++20]</code>: Clean boolean query returning <code className="font-mono">true</code> / <code className="font-mono">false</code>.
                </li>
              </ul>
              <EditorialCode
                title="Safe Search & Deletion Patterns"
                language="C++"
                code={`map<int, string> mp = {{10, "A"}, {20, "B"}, {30, "C"}};

// 1. Safe search via find()
auto it = mp.find(20);
if (it != mp.end()) {
    cout << "Found key " << it->first << " with value " << it->second << endl;
}

// 2. Erase by key: returns number of removed elements (0 or 1)
mp.erase(20); // O(log N)

// 3. Erase by iterator: amortized O(1) if iterator is already positioned
auto it30 = mp.find(30);
if (it30 != mp.end()) mp.erase(it30);

// 4. Erase range [first, last)
// mp.erase(mp.begin(), mp.end()); // Clears entire map in O(N)`}
              />
            </div>

            {/* Iterators and Structured Binding */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                6. Iteration &amp; C++17 Structured Binding
              </h4>
              <p>
                Iterators on <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">std::map</code> perform an in-order BST traversal, yielding elements in strictly increasing key order in linear <span className="font-semibold text-slate-900">O(N)</span> total time:
              </p>
              <EditorialCode
                title="Iterating std::map Forward & Reverse"
                language="C++"
                code={`map<string, int> inventory = {{"sword", 1}, {"bow", 2}, {"arrow", 50}};

// 1. Modern C++17 Structured Binding (Ascending: "arrow", "bow", "sword")
for (const auto& [item, qty] : inventory) {
    cout << item << ": " << qty << endl;
}

// 2. Reverse Iteration using rbegin() / rend() (Descending: "sword", "bow", "arrow")
for (auto rit = inventory.rbegin(); rit != inventory.rend(); ++rit) {
    cout << rit->first << " -> " << rit->second << endl;
}`}
              />
            </div>

            {/* Range Bounds: lower_bound & upper_bound */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                7. Range Bounds: lower_bound, upper_bound &amp; equal_range
              </h4>
              <p>
                Because <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">std::map</code> is an ordered tree, it supports logarithmic binary boundary searches that cannot be performed on standard hash tables:
              </p>
              <div className="grid sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold font-mono text-amber-700">mp.lower_bound(k)</span>
                  <p className="text-slate-600 leading-relaxed">
                    Returns iterator to first element with <code className="font-mono text-slate-900 font-bold">key &gt;= k</code>. If no such element exists, returns <code className="font-mono">mp.end()</code>.
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold font-mono text-indigo-700">mp.upper_bound(k)</span>
                  <p className="text-slate-600 leading-relaxed">
                    Returns iterator to first element with <code className="font-mono text-slate-900 font-bold">key &gt; k</code> (strictly greater). If no such element exists, returns <code className="font-mono">mp.end()</code>.
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold font-mono text-blue-700">mp.equal_range(k)</span>
                  <p className="text-slate-600 leading-relaxed">
                    Returns <code className="font-mono text-slate-800">pair&lt;lower_bound(k), upper_bound(k)&gt;</code>, representing the subrange matching key <code className="font-mono">k</code>.
                  </p>
                </div>
              </div>

              <EditorialCode
                title="Finding Predecessor & Successor with Bounds"
                language="C++"
                code={`map<int, string> events = {{10, "Start"}, {20, "Checkpoint"}, {35, "Boss"}, {50, "Finish"}};

// Query: What event happened at or immediately before timestamp 25?
int queryTime = 25;
auto it = events.upper_bound(queryTime); // Points to 35 (first strictly > 25)

if (it != events.begin()) {
    --it; // Step back one element: points to 20!
    cout << "Last event before or at 25: [" << it->first << ": " << it->second << "]" << endl;
    // Output: [20: "Checkpoint"]
}`}
              />
            </div>

            {/* Custom Comparators & Complex Keys */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                8. Custom Comparators &amp; Complex Key Types
              </h4>
              <p>
                Unlike <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">std::unordered_map</code> (which requires a custom hash function for composite types like <code className="font-mono">std::pair</code>), <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-blue-700 font-semibold">std::map</code> works with composite types <strong>out of the box</strong> as long as an ordering predicate exists:
              </p>
              <EditorialCode
                title="Pairs and Custom Structs as Keys in std::map"
                language="C++"
                code={`#include <iostream>
#include <map>
#include <string>

using namespace std;

// 1. std::pair as key works automatically (std::pair defines operator< lexicographically)
map<pair<int, int>, string> grid;
grid[{0, 1}] = "North";
grid[{1, 0}] = "East";

// 2. Custom struct key requires operator<
struct Point {
    int x, y;
    bool operator<(const Point& other) const {
        if (x != other.x) return x < other.x;
        return y < other.y;
    }
};

map<Point, string> points;
points[{1, 2}] = "Origin Offset";

// 3. Custom lambda / function object comparator
struct LengthCompare {
    bool operator()(const string& a, const string& b) const {
        if (a.length() != b.length()) return a.length() < b.length();
        return a < b; // break ties lexicographically
    }
};
map<string, int, LengthCompare> byLengthMap;`}
              />
            </div>

            {/* Frequency Counting Visualizer */}
            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">
                Interactive Frequency Map Stream
              </span>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                Observe the canonical competitive programming idiom: <code className="font-mono text-blue-700 font-semibold">freq[x]++</code>. Notice how the map continuously retains elements in sorted key order as new tokens arrive.
              </p>
              <CppFrequencyMapVisualizer />
            </div>

            {/* Associative Container Family 4-Way Comparison */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                9. C++ Associative Container Family (4-Way Comparison)
              </h4>
              <p>
                The C++ STL provides four associative map containers tailored for distinct algorithmic requirements:
              </p>
              <div className="w-full max-w-full min-w-0 overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-slate-300 bg-slate-100 text-slate-700 font-mono">
                      <th className="p-3">Container</th>
                      <th className="p-3">Internal Structure</th>
                      <th className="p-3">Key Ordering</th>
                      <th className="p-3">Duplicates?</th>
                      <th className="p-3">Search / Insert (Avg)</th>
                      <th className="p-3">Search / Insert (Worst)</th>
                      <th className="p-3">operator[]</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 font-mono text-xs">
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-blue-700">std::map</td>
                      <td className="p-3 text-slate-600">Red-Black BST</td>
                      <td className="p-3 text-emerald-700 font-semibold">Strictly Sorted</td>
                      <td className="p-3 text-slate-600">No (Unique)</td>
                      <td className="p-3 text-blue-700 font-bold">O(log N)</td>
                      <td className="p-3 text-blue-700 font-bold">O(log N)</td>
                      <td className="p-3 text-emerald-700 font-bold">Yes</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-indigo-700">std::multimap</td>
                      <td className="p-3 text-slate-600">Red-Black BST</td>
                      <td className="p-3 text-emerald-700 font-semibold">Strictly Sorted</td>
                      <td className="p-3 text-amber-700 font-semibold">Yes (Multiple)</td>
                      <td className="p-3 text-blue-700 font-bold">O(log N)</td>
                      <td className="p-3 text-blue-700 font-bold">O(log N)</td>
                      <td className="p-3 text-rose-700 font-bold">No (Ambiguous)</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-purple-700">std::unordered_map</td>
                      <td className="p-3 text-slate-600">Hash Table (Chained)</td>
                      <td className="p-3 text-slate-500">Unordered</td>
                      <td className="p-3 text-slate-600">No (Unique)</td>
                      <td className="p-3 text-emerald-700 font-bold">O(1)</td>
                      <td className="p-3 text-rose-700 font-bold">O(N) (Hash Collisions)</td>
                      <td className="p-3 text-emerald-700 font-bold">Yes</td>
                    </tr>
                    <tr className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-slate-700">std::unordered_multimap</td>
                      <td className="p-3 text-slate-600">Hash Table (Chained)</td>
                      <td className="p-3 text-slate-500">Unordered</td>
                      <td className="p-3 text-amber-700 font-semibold">Yes (Multiple)</td>
                      <td className="p-3 text-emerald-700 font-bold">O(1)</td>
                      <td className="p-3 text-rose-700 font-bold">O(N) (Hash Collisions)</td>
                      <td className="p-3 text-rose-700 font-bold">No (Ambiguous)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Map vs Unordered Map Decision Matrix */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                10. Decision Matrix: When to Choose std::map vs std::unordered_map
              </h4>
              <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 font-bold font-mono text-blue-900">
                    <span>🌲</span>
                    <span>Choose std::map When:</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                    <li>You need keys processed in <strong className="text-slate-900">strictly sorted order</strong> (e.g., printing unique values in order).</li>
                    <li>You require <strong className="text-slate-900">range queries</strong>, predecessor, or successor lookups via <code className="font-mono">lower_bound()</code> or <code className="font-mono">upper_bound()</code>.</li>
                    <li>You must defend against <strong className="text-slate-900">worst-case hash collision attacks</strong> (e.g. Codeforces anti-hash tests where an adversary deliberately triggers O(N) bucket collisions).</li>
                    <li>Your keys are custom or composite types (e.g., <code className="font-mono">pair&lt;int, int&gt;</code>) without an existing <code className="font-mono">std::hash</code> specialization.</li>
                  </ul>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center gap-2 font-bold font-mono text-purple-900">
                    <span>⚡</span>
                    <span>Choose std::unordered_map When:</span>
                  </div>
                  <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                    <li>Maximum lookup throughput is paramount and <strong className="text-slate-900">average O(1) performance</strong> outweighs ordering.</li>
                    <li>Dataset size is large (N &gt; 10⁵) and you do not require any ordering guarantees.</li>
                    <li>Simple keys (primitives, strings) with built-in efficient hash functions.</li>
                    <li>You are implementing standard dictionaries, frequency tables where sorted output is unnecessary, or caching schemes (e.g., Two Sum, LRU Cache).</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Common DSA Use Cases */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                11. High-Frequency DSA Interview Patterns
              </h4>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block font-mono">1. Coordinate Compression</span>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Map sparse large coordinates (x ∈ [−10⁹, 10⁹]) to contiguous compact indices [0, k − 1] preserving relative rank order.
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block font-mono">2. Time-Based Key-Value Store</span>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Store timestamps in an inner <code className="font-mono">map&lt;int, string&gt;</code> and use <code className="font-mono">upper_bound(t)</code> to query the most recent state at or before time t in O(log T) time (LeetCode 981).
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block font-mono">3. Consecutive Grouping</span>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Greedily form sequential groups by iterating the smallest key in <code className="font-mono">map&lt;int, int&gt; freq</code> and decrementing consecutive keys (LeetCode 846 Hand of Straights).
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block font-mono">4. Sweep-Line &amp; Timeline Events</span>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Insert start and end intervals as +1 and −1 deltas at point keys in <code className="font-mono">map&lt;int, int&gt;</code>, sweeping through time in sorted order.
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block font-mono">5. Dynamic Sliding Window Min/Max</span>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Keep window values in <code className="font-mono">std::map</code> or <code className="font-mono">std::multiset</code> to query <code className="font-mono">begin()-&gt;first</code> (min) and <code className="font-mono">rbegin()-&gt;first</code> (max) dynamically in O(1) amortized access.
                  </p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1">
                  <span className="font-bold text-slate-900 block font-mono">6. Ordered Frequency Reporting</span>
                  <p className="text-slate-600 leading-relaxed text-xs">
                    Generate alphabetically or numerically sorted histograms without an auxiliary sorting pass.
                  </p>
                </div>
              </div>
            </div>

            {/* Pitfalls & Best Practices */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="text-sm font-bold text-slate-900 font-mono">
                12. Common Pitfalls &amp; Defensive Programming
              </h4>
              <div className="space-y-2 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5 text-slate-800">
                  <span className="text-rose-600 font-bold shrink-0">✕</span>
                  <p>
                    <strong className="text-slate-900">Accidental In-Place Insertion:</strong> Calling <code className="font-mono text-rose-700 font-semibold">if (mp[key] == 0)</code> when checking for existence secretly creates the entry if it didn't exist. Always use <code className="font-mono text-emerald-700 font-semibold">mp.count(key)</code> or <code className="font-mono text-emerald-700 font-semibold">mp.find(key) != mp.end()</code>.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 text-slate-800">
                  <span className="text-rose-600 font-bold shrink-0">✕</span>
                  <p>
                    <strong className="text-slate-900">Dereferencing mp.end():</strong> If <code className="font-mono">find()</code>, <code className="font-mono">lower_bound()</code>, or <code className="font-mono">upper_bound()</code> does not find a match, it returns <code className="font-mono text-slate-900 font-semibold">mp.end()</code>. Attempting to access <code className="font-mono">it-&gt;second</code> triggers undefined behavior / segmentation fault. Always check <code className="font-mono">it != mp.end()</code> first.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 text-slate-800">
                  <span className="text-rose-600 font-bold shrink-0">✕</span>
                  <p>
                    <strong className="text-slate-900">Modifying Keys in Iteration:</strong> Map node keys are <code className="font-mono text-blue-700 font-semibold">const Key</code>. You cannot change a key in-place because doing so would corrupt the tree ordering invariant. To change a key, you must erase the old key and insert a new pair.
                  </p>
                </div>
                <div className="flex items-start gap-2.5 text-slate-800">
                  <span className="text-rose-600 font-bold shrink-0">✕</span>
                  <p>
                    <strong className="text-slate-900">Redundant Construction:</strong> Repeatedly calling <code className="font-mono">mp.insert(&#123;k, ComplexObject(...)&#125;)</code> creates temporary objects even if insertion fails. Prefer <code className="font-mono text-emerald-700 font-semibold">mp.try_emplace(k, ...)</code> in performance-sensitive code.
                  </p>
                </div>
              </div>
            </div>

            {/* Asymptotic Complexity Summary */}
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">
                13. std::map Asymptotic Complexity Specifications
              </span>
              <FormulaVariables
                vars={[
                  ["N", "Current number of elements stored in the map"],
                  ["h", "Height of the balanced BST (h = ⌊log₂ N⌋)"],
                ]}
              />
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 font-mono text-xs">
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block text-[10px]">SEARCH / FIND</span>
                  <span className="font-bold text-blue-700 text-sm">O(log N)</span>
                  <span className="text-slate-400 text-[10px] block mt-0.5">Guaranteed BST depth</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block text-[10px]">INSERT / EMPLACE</span>
                  <span className="font-bold text-blue-700 text-sm">O(log N)</span>
                  <span className="text-slate-400 text-[10px] block mt-0.5">Includes rebalancing</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block text-[10px]">ERASE BY KEY</span>
                  <span className="font-bold text-blue-700 text-sm">O(log N)</span>
                  <span className="text-slate-400 text-[10px] block mt-0.5">Search + splice</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                  <span className="text-slate-500 block text-[10px]">FULL IN-ORDER TRAVERSAL</span>
                  <span className="font-bold text-emerald-700 text-sm">O(N)</span>
                  <span className="text-slate-400 text-[10px] block mt-0.5">Visits each node once</span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 12. HASHING & MAP FORMULA SHEET ── */}
        <Section id="formulas">
          <SectionTitle marker="MATHEMATICAL SPECIFICATIONS">12. Hashing &amp; Map Formula Sheet</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-6">
            {/* Division */}
            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">1. Division Hash Method</span>
              <FormulaVariables
                vars={[
                  ["k", "Integer key"],
                  ["m", "Table capacity (prime number)"],
                  ["h(k)", "Calculated bucket index"],
                ]}
              />
              <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                h(k) = k mod m
              </p>
            </div>

            {/* Load Factor */}
            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">2. Load Factor Formula</span>
              <FormulaVariables
                vars={[
                  ["α", "Table load factor"],
                  ["n", "Total keys stored"],
                  ["m", "Total slots allocated"],
                ]}
              />
              <p className="font-mono text-sm text-slate-900 font-bold bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                α = n / m
              </p>
            </div>

            {/* Probing Formulas */}
            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">3. Open Addressing Probing Sequences</span>
              <FormulaVariables
                vars={[
                  ["k", "Input key"],
                  ["i", "Probe step number = 0, 1, ... m-1"],
                  ["m", "Table size (prime)"],
                  ["c1, c2", "Quadratic probing constants"],
                  ["h1(k), h2(k)", "Primary and secondary hash functions"],
                ]}
              />
              <div className="space-y-2 font-mono text-xs sm:text-sm">
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-slate-700">Linear Probing:</span>
                  <span className="font-bold text-blue-700">h_i(k) = (h(k) + i) mod m</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-slate-700">Quadratic Probing:</span>
                  <span className="font-bold text-purple-700">h_i(k) = (h(k) + c₁·i + c₂·i²) mod m</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-slate-700">Double Hashing:</span>
                  <span className="font-bold text-emerald-700">h_i(k) = (h₁(k) + i × h₂(k)) mod m</span>
                </div>
              </div>
            </div>

            {/* Map Balanced Tree Bounds */}
            <div className="border-t border-slate-200 pt-4">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase block mb-1">4. std::map Balanced Tree Invariants</span>
              <FormulaVariables
                vars={[
                  ["N", "Number of nodes in the balanced search tree"],
                  ["h", "Tree height guarantee (h = ⌊log₂ N⌋)"],
                  ["T(N)", "Time complexity for find, insert, and erase operations"],
                ]}
              />
              <div className="space-y-2 font-mono text-xs sm:text-sm">
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-slate-700">Tree Height:</span>
                  <span className="font-bold text-blue-700">h ≤ 2 · log₂(N + 1)</span>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-slate-700">Guaranteed Operation Time:</span>
                  <span className="font-bold text-emerald-700">T_op(N) = O(log₂ N)</span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 13. EDITORIAL CODE IMPLEMENTATIONS ── */}
        <Section id="code">
          <SectionTitle marker="ALGORITHMIC IMPLEMENTATIONS">13. C++ Hash Table &amp; Map Implementations</SectionTitle>
          <div className="text-slate-700 text-sm sm:text-base leading-relaxed space-y-6">
            {/* Chaining */}
            <EditorialCode
              title="Separate Chaining Hash Map"
              language="C++"
              code={`#include <iostream>
#include <vector>
#include <list>
#include <string>

using namespace std;

class ChainedHashMap {
private:
    struct Entry {
        string key;
        int value;
    };
    int capacity;
    int size;
    vector<list<Entry>> table;

    int hash(const string& key) const {
        unsigned long h = 5381;
        for (char c : key) h = ((h << 5) + h) + c;
        return h % capacity;
    }

public:
    ChainedHashMap(int cap = 11) : capacity(cap), size(0), table(cap) {}

    void insert(const string& key, int value) {
        int idx = hash(key);
        for (auto& entry : table[idx]) {
            if (entry.key == key) {
                entry.value = value; // Update existing
                return;
            }
        }
        table[idx].push_back({key, value});
        size++;
    }

    bool search(const string& key, int& outVal) const {
        int idx = hash(key);
        for (const auto& entry : table[idx]) {
            if (entry.key == key) {
                outVal = entry.value;
                return true;
            }
        }
        return false;
    }

    bool remove(const string& key) {
        int idx = hash(key);
        for (auto it = table[idx].begin(); it != table[idx].end(); ++it) {
            if (it->key == key) {
                table[idx].erase(it);
                size--;
                return true;
            }
        }
        return false;
    }
};`}
            />

            {/* Linear Probing with Tombstones */}
            <EditorialCode
              title="Open Addressing with Linear Probing & Tombstones"
              language="C++"
              code={`#include <iostream>
#include <vector>
#include <string>

using namespace std;

class OpenAddressingMap {
private:
    enum State { EMPTY, OCCUPIED, DELETED };
    struct Slot {
        string key;
        int value;
        State state = EMPTY;
    };

    int capacity;
    int size;
    vector<Slot> table;

    int hash(const string& key) const {
        unsigned long h = 0;
        for (char c : key) h = (h * 31 + c) % capacity;
        return h;
    }

public:
    OpenAddressingMap(int cap = 17) : capacity(cap), size(0), table(cap) {}

    bool insert(const string& key, int value) {
        if (size >= capacity) return false; // Table full
        int firstTombstone = -1;

        for (int i = 0; i < capacity; i++) {
            int idx = (hash(key) + i) % capacity;

            if (table[idx].state == DELETED && firstTombstone == -1)
                firstTombstone = idx;

            if (table[idx].state == OCCUPIED && table[idx].key == key) {
                table[idx].value = value;
                return true;
            }

            if (table[idx].state == EMPTY) {
                int dest = (firstTombstone != -1) ? firstTombstone : idx;
                table[dest] = {key, value, OCCUPIED};
                size++;
                return true;
            }
        }
        if (firstTombstone != -1) {
            table[firstTombstone] = {key, value, OCCUPIED};
            size++;
            return true;
        }
        return false;
    }

    bool search(const string& key, int& outVal) const {
        for (int i = 0; i < capacity; i++) {
            int idx = (hash(key) + i) % capacity;
            if (table[idx].state == EMPTY) return false;
            if (table[idx].state == OCCUPIED && table[idx].key == key) {
                outVal = table[idx].value;
                return true;
            }
        }
        return false;
    }

    bool remove(const string& key) {
        for (int i = 0; i < capacity; i++) {
            int idx = (hash(key) + i) % capacity;
            if (table[idx].state == EMPTY) return false;
            if (table[idx].state == OCCUPIED && table[idx].key == key) {
                table[idx].state = DELETED; // Set tombstone marker
                size--;
                return true;
            }
        }
        return false;
    }
};`}
            />

            {/* std::map Practical Usage */}
            <EditorialCode
              title="std::map Idioms, Range Lookups & Binary Bounds"
              language="C++"
              code={`#include <iostream>
#include <map>
#include <string>

using namespace std;

int main() {
    // 1. Initializing and Inserting
    map<int, string> registry;
    registry[101] = "Alice";
    registry[105] = "Diana";
    registry.insert_or_assign(102, "Bob");
    registry.emplace(104, "Charlie");

    // 2. Safe key lookup with find() — O(log N)
    int targetId = 103;
    auto it = registry.find(targetId);
    if (it == registry.end()) {
        cout << "Key " << targetId << " not found (safe check without auto-inserting)." << endl;
    }

    // 3. Binary range bounds — O(log N)
    // Find first record with ID >= 103
    auto lb = registry.lower_bound(103);
    if (lb != registry.end()) {
        cout << "First record >= 103: [" << lb->first << ": " << lb->second << "]" << endl;
    }

    // Find first record strictly > 103
    auto ub = registry.upper_bound(103);
    if (ub != registry.end()) {
        cout << "First record > 103: [" << ub->first << ": " << ub->second << "]" << endl;
    }

    // 4. In-order sorted traversal — O(N)
    cout << "Sorted Records:" << endl;
    for (const auto& [id, name] : registry) {
        cout << "  [" << id << "] -> " << name << endl;
    }

    // 5. Erasure by key — O(log N)
    registry.erase(101);

    return 0;
}`}
            />
          </div>
        </Section>

        {/* ── 14. EMBEDDED QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">14. Hashing &amp; Map Assessment Quiz (25 Questions)</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            Test your comprehension across 25 curated questions covering hash invariants, mathematical proof of collisions, probing trajectories, tombstones, time complexity, and C++ std::map red-black tree properties.
          </p>
          <HashingQuiz />
        </Section>

        {/* ── 14. INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 items-start">
            {INTERVIEW_DATA.map(([num, title, slug, answer]) => {
              const qId = `interview-q-${num}`;
              const isOpen = expandedQuestionId === qId;

              return slug ? (
                <a
                  key={qId}
                  href={`https://leetcode.com/problems/${slug}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-150 shadow-2xs block"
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
                    <span className="text-slate-500 text-xs font-mono group-hover:text-blue-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 font-bold">
                      ↗
                    </span>
                  </div>
                </a>
              ) : (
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
                  </div>
                  {isOpen && answer && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-100 text-xs text-slate-600 leading-relaxed font-sans">
                      <p>{answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Section>

        {/* ── 15. RECOMMENDED LEETCODE PROBLEMS ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Problems</SectionTitle>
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

        {/* ── 16. QUICK REVISION NOTES ── */}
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

        {/* ── 17. BOTTOM FOOTER NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/heap"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: HEAPS &amp; PRIORITY QUEUES</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/graphs"
              onClick={() => navigate("/graphs")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: GRAPHS →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}