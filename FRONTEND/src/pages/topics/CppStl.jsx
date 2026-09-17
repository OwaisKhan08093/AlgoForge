import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────────────────────
   1. SYNTAX HIGHLIGHTING & EDITORIAL CODE
───────────────────────────────────────────────────────── */
const KW_LIST =
  "int|void|char|bool|string|vector|array|deque|list|forward_list|stack|queue|priority_queue|set|multiset|unordered_set|map|multimap|unordered_map|pair|tuple|bitset|greater|less|size_t|auto|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|cout|cin|endl|struct|class|public|private|template|typename|include|const";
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
    <div className="w-full pt-4 pb-2 border-t border-slate-200 first:border-t-0 first:pt-0 my-3">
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

      <div className="w-full font-mono text-xs sm:text-[13px] leading-6 select-text overflow-x-auto">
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

/* ─────────────────────────────────────────────────────────
   2. REUSABLE EDITORIAL PRIMITIVES
───────────────────────────────────────────────────────── */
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

function SectionTitle({ children, marker }) {
  return (
    <div className="mb-6 sm:mb-8">
      {marker && <SectionMarker>{marker}</SectionMarker>}
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
        {children}
      </h2>
    </div>
  );
}

function EditorialCard({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:p-7 shadow-xs ${className}`}
    >
      {children}
    </div>
  );
}

function CardTitle({ children }) {
  return (
    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-900 mb-3 flex items-center justify-between">
      {children}
    </h3>
  );
}

function NoteBox({ children }) {
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 sm:p-5 mb-5 text-amber-950 shadow-2xs leading-relaxed text-sm">
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="rounded-xl border border-blue-300 bg-blue-50/80 p-4 sm:p-5 mb-5 text-blue-950 shadow-2xs leading-relaxed text-sm">
      {children}
    </div>
  );
}

function Formula({ children }) {
  return (
    <div className="rounded-xl border border-emerald-300 bg-emerald-50/80 p-3.5 sm:p-4 font-mono text-emerald-900 font-bold text-xs sm:text-sm max-w-full overflow-x-auto leading-relaxed shadow-2xs">
      {children}
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-2.5 text-slate-800 text-sm sm:text-base leading-relaxed"
        >
          <span className="text-blue-700 font-bold mt-1 shrink-0 text-xs">▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Badge({ children, color = "cyan" }) {
  const colors = {
    cyan: "bg-blue-50 text-blue-700 border-blue-200",
    yellow: "bg-amber-50 text-amber-800 border-amber-300",
    green: "bg-emerald-50 text-emerald-800 border-emerald-300",
    red: "bg-red-50 text-red-700 border-red-200",
    purple: "bg-purple-50 text-purple-700 border-purple-200",
  };
  return (
    <span
      className={`text-[10px] sm:text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border ${
        colors[color] || colors.cyan
      }`}
    >
      {children}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────
   3. INTERACTIVE VISUALIZERS (NO EXTERNAL/STATIC IMAGES)
───────────────────────────────────────────────────────── */

/* ── VECTOR SIMULATOR ── */
function VectorSimulator() {
  const [elements, setElements] = useState([10, 20, 30, 40]);
  const [valInput, setValInput] = useState("50");
  const [idxInput, setIdxInput] = useState("2");
  const [message, setMessage] = useState("Initial vector created with 4 elements.");

  const capacity = elements.length === 0 ? 0 : Math.pow(2, Math.ceil(Math.log2(elements.length || 1)));

  const handlePushBack = () => {
    const v = parseInt(valInput) || Math.floor(Math.random() * 90 + 10);
    setElements([...elements, v]);
    setMessage(`vector.push_back(${v}) added element to the end. size = ${elements.length + 1}`);
  };

  const handlePopBack = () => {
    if (elements.length === 0) {
      setMessage("Cannot pop from an empty vector!");
      return;
    }
    const popped = elements[elements.length - 1];
    setElements(elements.slice(0, -1));
    setMessage(`vector.pop_back() removed ${popped}. size = ${elements.length - 1}`);
  };

  const handleInsert = () => {
    const idx = Math.max(0, Math.min(elements.length, parseInt(idxInput) || 0));
    const v = parseInt(valInput) || 99;
    const next = [...elements];
    next.splice(idx, 0, v);
    setElements(next);
    setMessage(`vector.insert(v.begin() + ${idx}, ${v}) shifted right elements.`);
  };

  const handleErase = () => {
    if (elements.length === 0) return;
    const idx = Math.max(0, Math.min(elements.length - 1, parseInt(idxInput) || 0));
    const erased = elements[idx];
    const next = [...elements];
    next.splice(idx, 1);
    setElements(next);
    setMessage(`vector.erase(v.begin() + ${idx}) removed ${erased} and shifted left.`);
  };

  const handleClear = () => {
    setElements([]);
    setMessage("vector.clear() called. size = 0, capacity preserved.");
  };

  const handleReset = () => {
    setElements([10, 20, 30, 40]);
    setMessage("Vector reset to initial state [10, 20, 30, 40].");
  };

  return (
    <EditorialCard className="border-blue-200/80 bg-slate-50/50">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            LIVE SIMULATOR
          </span>
          <h4 className="text-base font-bold text-slate-900">vector Memory &amp; Operations</h4>
        </div>
        <div className="flex items-center gap-2">
          <Badge color="cyan">size(): {elements.length}</Badge>
          <Badge color="purple">capacity(): {capacity}</Badge>
          <Badge color={elements.length === 0 ? "red" : "green"}>
            empty(): {elements.length === 0 ? "true" : "false"}
          </Badge>
        </div>
      </div>

      {/* Vector Memory Visual */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-6 mb-4 min-h-[140px] flex flex-col justify-center">
        {elements.length === 0 ? (
          <div className="text-center py-6 text-slate-400 font-mono text-sm">
            [ Empty Vector — size() = 0 ]
          </div>
        ) : (
          <div className="w-full overflow-x-auto pb-2">
            <div className="flex items-center gap-1.5 min-w-max">
              {elements.map((val, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <span className="text-[11px] font-mono text-slate-500 mb-1 font-semibold">
                    [{idx}]
                  </span>
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-blue-50 border-2 border-blue-500 text-blue-900 font-mono font-extrabold text-sm sm:text-base flex items-center justify-center shadow-xs transition-all duration-300">
                    {val}
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 mt-1">
                    {idx === 0 ? "front()" : idx === elements.length - 1 ? "back()" : "\u00A0"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="mt-3 text-xs font-mono text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
          <span className="text-blue-700 font-bold">Log:</span> {message}
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div className="flex gap-2">
          <input
            type="number"
            value={valInput}
            onChange={(e) => setValInput(e.target.value)}
            placeholder="Val"
            className="w-16 px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white text-slate-900"
          />
          <button
            type="button"
            onClick={handlePushBack}
            className="flex-1 px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-mono font-bold transition-all shadow-xs cursor-pointer"
          >
            + push_back()
          </button>
        </div>

        <button
          type="button"
          onClick={handlePopBack}
          className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-mono font-bold transition-all shadow-xs cursor-pointer"
        >
          - pop_back()
        </button>

        <div className="flex gap-2">
          <input
            type="number"
            value={idxInput}
            onChange={(e) => setIdxInput(e.target.value)}
            placeholder="Idx"
            className="w-14 px-2 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white text-slate-900"
          />
          <button
            type="button"
            onClick={handleInsert}
            className="flex-1 px-2.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-mono font-bold transition-all shadow-xs cursor-pointer"
          >
            insert(idx)
          </button>
          <button
            type="button"
            onClick={handleErase}
            className="px-2.5 py-1.5 bg-red-700 hover:bg-red-800 text-white rounded-lg text-xs font-mono font-bold transition-all shadow-xs cursor-pointer"
          >
            erase(idx)
          </button>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleClear}
            className="flex-1 px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer"
          >
            clear()
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1.5 border border-slate-300 hover:bg-white text-slate-700 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer"
          >
            ↻ Reset
          </button>
        </div>
      </div>
    </EditorialCard>
  );
}

/* ── STACK & QUEUE SIMULATOR ── */
function StackQueueSimulator() {
  const [stack, setStack] = useState([10, 20, 30]);
  const [queue, setQueue] = useState([10, 20, 30, 40]);
  const [sqVal, setSqVal] = useState("50");

  const handleStackPush = () => {
    const v = parseInt(sqVal) || Math.floor(Math.random() * 80 + 10);
    setStack([...stack, v]);
  };
  const handleStackPop = () => {
    if (stack.length > 0) setStack(stack.slice(0, -1));
  };

  const handleQueuePush = () => {
    const v = parseInt(sqVal) || Math.floor(Math.random() * 80 + 10);
    setQueue([...queue, v]);
  };
  const handleQueuePop = () => {
    if (queue.length > 0) setQueue(queue.slice(1));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* STACK */}
      <EditorialCard className="border-slate-200 bg-slate-50/50">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
          <div>
            <span className="text-xs font-mono font-bold text-blue-700 uppercase">
              CONTAINER ADAPTER
            </span>
            <h4 className="text-base font-bold text-slate-900">stack (LIFO)</h4>
          </div>
          <Badge color="cyan">top(): {stack.length ? stack[stack.length - 1] : "N/A"}</Badge>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 h-48 flex flex-col justify-end items-center mb-3">
          {stack.length === 0 ? (
            <span className="text-xs font-mono text-slate-400 self-center my-auto">
              [ Stack is Empty ]
            </span>
          ) : (
            <div className="w-full max-w-[180px] flex flex-col-reverse gap-1.5">
              {stack.map((val, idx) => (
                <div
                  key={idx}
                  className={`w-full py-1.5 px-3 rounded text-center font-mono font-bold text-xs border ${
                    idx === stack.length - 1
                      ? "bg-amber-100 border-amber-400 text-amber-900 shadow-2xs"
                      : "bg-slate-100 border-slate-300 text-slate-800"
                  }`}
                >
                  {val} {idx === stack.length - 1 && "← TOP"}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="number"
            value={sqVal}
            onChange={(e) => setSqVal(e.target.value)}
            className="w-16 px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
          />
          <button
            type="button"
            onClick={handleStackPush}
            className="flex-1 px-3 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-mono font-bold cursor-pointer"
          >
            push({sqVal})
          </button>
          <button
            type="button"
            onClick={handleStackPop}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-mono font-bold cursor-pointer"
          >
            pop()
          </button>
        </div>
      </EditorialCard>

      {/* QUEUE */}
      <EditorialCard className="border-slate-200 bg-slate-50/50">
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
          <div>
            <span className="text-xs font-mono font-bold text-emerald-700 uppercase">
              CONTAINER ADAPTER
            </span>
            <h4 className="text-base font-bold text-slate-900">queue (FIFO)</h4>
          </div>
          <div className="flex gap-1.5">
            <Badge color="green">front(): {queue.length ? queue[0] : "N/A"}</Badge>
            <Badge color="cyan">back(): {queue.length ? queue[queue.length - 1] : "N/A"}</Badge>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 h-48 flex items-center justify-center mb-3 overflow-x-auto">
          {queue.length === 0 ? (
            <span className="text-xs font-mono text-slate-400">[ Queue is Empty ]</span>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold text-emerald-700">OUT (front) ◀</span>
              {queue.map((val, idx) => (
                <div
                  key={idx}
                  className={`w-11 h-11 rounded-lg border font-mono font-bold text-xs flex items-center justify-center ${
                    idx === 0
                      ? "bg-emerald-100 border-emerald-400 text-emerald-900"
                      : idx === queue.length - 1
                      ? "bg-blue-100 border-blue-400 text-blue-900"
                      : "bg-slate-100 border-slate-300 text-slate-800"
                  }`}
                >
                  {val}
                </div>
              ))}
              <span className="text-[10px] font-mono font-bold text-blue-700">◀ IN (back)</span>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="number"
            value={sqVal}
            onChange={(e) => setSqVal(e.target.value)}
            className="w-16 px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
          />
          <button
            type="button"
            onClick={handleQueuePush}
            className="flex-1 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-mono font-bold cursor-pointer"
          >
            push({sqVal})
          </button>
          <button
            type="button"
            onClick={handleQueuePop}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-mono font-bold cursor-pointer"
          >
            pop()
          </button>
        </div>
      </EditorialCard>
    </div>
  );
}

/* ── PRIORITY QUEUE / HEAP VISUALIZER ── */
function PriorityQueueVisualizer() {
  const [heap, setHeap] = useState([90, 70, 60, 40, 50, 30]);
  const [isMinHeap, setIsMinHeap] = useState(false);
  const [val, setVal] = useState("85");

  const reheapify = (arr, min) => {
    const a = [...arr];
    a.sort((x, y) => (min ? x - y : y - x));
    return a;
  };

  const handlePush = () => {
    const v = parseInt(val) || Math.floor(Math.random() * 99 + 1);
    const updated = reheapify([...heap, v], isMinHeap);
    setHeap(updated);
  };

  const handlePop = () => {
    if (heap.length === 0) return;
    const updated = heap.slice(1);
    setHeap(updated);
  };

  const toggleType = () => {
    const nextType = !isMinHeap;
    setIsMinHeap(nextType);
    setHeap(reheapify(heap, nextType));
  };

  return (
    <EditorialCard className="border-slate-200 bg-slate-50/50">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-purple-700 uppercase">
            HEAP ADAPTER
          </span>
          <h4 className="text-base font-bold text-slate-900">
            priority_queue &lt;{isMinHeap ? "int, vector<int>, greater<int>" : "int"}&gt;
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleType}
            className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 cursor-pointer"
          >
            Mode: {isMinHeap ? "Min-Heap ▾" : "Max-Heap ▴"}
          </button>
          <Badge color={isMinHeap ? "green" : "purple"}>
            top(): {heap.length ? heap[0] : "Empty"}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        {/* Array View */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <span className="text-xs font-mono text-slate-500 font-bold block mb-2">
            UNDERLYING ARRAY (vector&lt;int&gt;)
          </span>
          <div className="flex flex-wrap gap-2">
            {heap.map((n, i) => (
              <div
                key={i}
                className={`flex flex-col items-center px-3 py-1.5 rounded-lg border font-mono ${
                  i === 0
                    ? "bg-purple-50 border-purple-400 text-purple-900 font-extrabold"
                    : "bg-slate-50 border-slate-200 text-slate-800 font-semibold"
                }`}
              >
                <span className="text-xs">{n}</span>
                <span className="text-[10px] text-slate-400">[{i}]</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tree Level View */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col items-center justify-center">
          <span className="text-xs font-mono text-slate-500 font-bold block mb-2 self-start">
            CONCEPTUAL BINARY HEAP
          </span>
          <div className="space-y-2 text-center font-mono">
            {heap[0] !== undefined && (
              <div className="inline-block px-3 py-1 rounded-full bg-purple-100 border border-purple-400 text-purple-950 font-bold text-xs">
                Root: {heap[0]}
              </div>
            )}
            <div className="flex justify-center gap-4">
              {heap[1] !== undefined && (
                <div className="px-2.5 py-0.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold">
                  L: {heap[1]}
                </div>
              )}
              {heap[2] !== undefined && (
                <div className="px-2.5 py-0.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold">
                  R: {heap[2]}
                </div>
              )}
            </div>
            <div className="flex justify-center gap-2 text-[11px] text-slate-600">
              {heap.slice(3, 7).map((x, i) => (
                <span key={i} className="px-1.5 py-0.5 bg-slate-50 border rounded">
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <input
          type="number"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          className="w-20 px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
        />
        <button
          type="button"
          onClick={handlePush}
          className="px-4 py-1.5 bg-purple-700 hover:bg-purple-800 text-white rounded-lg text-xs font-mono font-bold cursor-pointer"
        >
          push({val}) — O(log n)
        </button>
        <button
          type="button"
          onClick={handlePop}
          className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-mono font-bold cursor-pointer"
        >
          pop() — O(log n)
        </button>
      </div>
    </EditorialCard>
  );
}

/* ── MAP & SET VISUALIZER ── */
function MapSetVisualizer() {
  const [mapData, setMapData] = useState([
    { key: "apple", val: 5 },
    { key: "banana", val: 8 },
    { key: "cherry", val: 12 },
    { key: "mango", val: 3 },
  ]);
  const [newKey, setNewKey] = useState("orange");
  const [newVal, setNewVal] = useState("7");
  const [searchKey, setSearchKey] = useState("");
  const [searchResult, setSearchResult] = useState(null);

  const handleInsert = () => {
    if (!newKey.trim()) return;
    const exists = mapData.findIndex((item) => item.key === newKey.trim());
    if (exists !== -1) {
      const copy = [...mapData];
      copy[exists].val = parseInt(newVal) || 1;
      setMapData(copy);
    } else {
      const copy = [...mapData, { key: newKey.trim(), val: parseInt(newVal) || 1 }];
      copy.sort((a, b) => a.key.localeCompare(b.key));
      setMapData(copy);
    }
    setSearchResult(null);
  };

  const handleDelete = (k) => {
    setMapData(mapData.filter((item) => item.key !== k));
    if (searchResult && searchResult.key === k) setSearchResult(null);
  };

  const handleFind = () => {
    const found = mapData.find((item) => item.key === searchKey.trim());
    setSearchResult(found || "NOT_FOUND");
  };

  return (
    <EditorialCard className="border-slate-200 bg-slate-50/50">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-amber-800 uppercase">
            ASSOCIATIVE RED-BLACK TREE
          </span>
          <h4 className="text-base font-bold text-slate-900">
            map &lt;string, int&gt; (Ordered Key-Value)
          </h4>
        </div>
        <Badge color="yellow">size(): {mapData.length}</Badge>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-4">
        <span className="text-xs font-mono text-slate-500 font-bold block mb-3">
          SORTED KEYS IN TREE (In-Order Traversal)
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
          {mapData.map((item) => (
            <div
              key={item.key}
              className={`p-3 rounded-xl border flex items-center justify-between font-mono text-xs ${
                searchResult && searchResult.key === item.key
                  ? "bg-emerald-50 border-emerald-400 text-emerald-950 ring-2 ring-emerald-300"
                  : "bg-slate-50 border-slate-200 text-slate-800"
              }`}
            >
              <div>
                <span className="font-bold text-blue-700">"{item.key}"</span>
                <span className="text-slate-400 mx-1">→</span>
                <span className="font-bold text-amber-800">{item.val}</span>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.key)}
                className="text-slate-400 hover:text-red-600 font-bold ml-2 cursor-pointer"
                title="erase(key)"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {searchResult && (
          <div className="mt-3 text-xs font-mono p-2.5 rounded-lg border bg-slate-50 border-slate-200">
            {searchResult === "NOT_FOUND" ? (
              <span className="text-red-700 font-bold">
                map.find("{searchKey}") == map.end() (Key not found)
              </span>
            ) : (
              <span className="text-emerald-700 font-bold">
                map.find("{searchResult.key}") → Found! Val = {searchResult.val} [O(log n)]
              </span>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Key"
            value={newKey}
            onChange={(e) => setNewKey(e.target.value)}
            className="w-24 px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
          />
          <input
            type="number"
            placeholder="Val"
            value={newVal}
            onChange={(e) => setNewVal(e.target.value)}
            className="w-16 px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
          />
          <button
            type="button"
            onClick={handleInsert}
            className="flex-1 px-3 py-1.5 bg-amber-800 hover:bg-amber-900 text-white rounded-lg text-xs font-mono font-bold cursor-pointer"
          >
            map[key] = val
          </button>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Find key"
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
            className="flex-1 px-2.5 py-1.5 text-xs font-mono border border-slate-300 rounded-lg bg-white"
          />
          <button
            type="button"
            onClick={handleFind}
            className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-mono font-bold cursor-pointer"
          >
            find()
          </button>
        </div>
      </div>
    </EditorialCard>
  );
}

/* ── ITERATORS VISUALIZER ── */
function IteratorsVisualizer() {
  const data = [10, 25, 40, 55, 70, 85];
  const [currentIdx, setCurrentIdx] = useState(0);

  return (
    <EditorialCard className="border-slate-200 bg-slate-50/50">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-blue-700 uppercase">
            POINTER ABSTRACTION
          </span>
          <h4 className="text-base font-bold text-slate-900">
            Iterators Positioning (begin, end, rbegin, rend)
          </h4>
        </div>
        <Badge color="cyan">it = v.begin() + {currentIdx}</Badge>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 mb-4 overflow-x-auto">
        <div className="flex items-center justify-center gap-2 min-w-max">
          {/* rend boundary marker */}
          <div className="flex flex-col items-center opacity-60">
            <span className="text-[10px] font-mono text-red-700 font-bold mb-1">rend()</span>
            <div className="w-12 h-12 border-2 border-dashed border-red-300 rounded-lg flex items-center justify-center font-mono text-xs text-red-500">
              Ø
            </div>
            <span className="text-[10px] font-mono text-slate-400 mt-1">before</span>
          </div>

          {data.map((val, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="text-[10px] font-mono font-bold text-blue-700 mb-1">
                {idx === 0 ? "begin()" : idx === data.length - 1 ? "rbegin()" : "\u00A0"}
              </span>
              <div
                className={`w-12 h-12 rounded-lg border-2 font-mono font-bold text-sm flex items-center justify-center transition-all ${
                  idx === currentIdx
                    ? "bg-blue-600 border-blue-700 text-white ring-4 ring-blue-100 scale-105"
                    : "bg-slate-50 border-slate-300 text-slate-800"
                }`}
              >
                {val}
              </div>
              <span className="text-[10px] font-mono text-slate-500 mt-1 font-semibold">
                [{idx}]
              </span>
            </div>
          ))}

          {/* end boundary marker */}
          <div className="flex flex-col items-center opacity-60">
            <span className="text-[10px] font-mono text-purple-700 font-bold mb-1">end()</span>
            <div
              className={`w-12 h-12 border-2 border-dashed border-purple-300 rounded-lg flex items-center justify-center font-mono text-xs text-purple-600 ${
                currentIdx === data.length ? "bg-purple-100 ring-2 ring-purple-400" : ""
              }`}
            >
              PAST
            </div>
            <span className="text-[10px] font-mono text-slate-400 mt-1">after</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setCurrentIdx(Math.max(0, currentIdx - 1))}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold cursor-pointer"
          >
            ← prev() / it--
          </button>
          <button
            type="button"
            onClick={() => setCurrentIdx(Math.min(data.length, currentIdx + 1))}
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold cursor-pointer"
          >
            next() / it++ →
          </button>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setCurrentIdx(0)}
            className="px-2.5 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg font-bold cursor-pointer"
          >
            it = v.begin()
          </button>
          <button
            type="button"
            onClick={() => setCurrentIdx(data.length - 1)}
            className="px-2.5 py-1.5 bg-amber-50 text-amber-800 border border-amber-200 rounded-lg font-bold cursor-pointer"
          >
            it = v.rbegin()
          </button>
          <button
            type="button"
            onClick={() => setCurrentIdx(data.length)}
            className="px-2.5 py-1.5 bg-purple-50 text-purple-700 border border-purple-200 rounded-lg font-bold cursor-pointer"
          >
            it = v.end()
          </button>
        </div>
      </div>
    </EditorialCard>
  );
}

/* ── BINARY SEARCH & BOUNDS VISUALIZER ── */
function BoundsVisualizer() {
  const sorted = [10, 20, 20, 20, 35, 50, 75, 90];
  const [target, setTarget] = useState(20);

  // Calculate lower_bound, upper_bound, binary_search
  const lowerIdx = sorted.findIndex((x) => x >= target);
  const upperIdx = sorted.findIndex((x) => x > target);
  const found = sorted.includes(target);

  const lbResult = lowerIdx === -1 ? sorted.length : lowerIdx;
  const ubResult = upperIdx === -1 ? sorted.length : upperIdx;

  return (
    <EditorialCard className="border-slate-200 bg-slate-50/50">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-200">
        <div>
          <span className="text-xs font-mono font-bold text-emerald-700 uppercase">
            ALGORITHM VISUALIZER
          </span>
          <h4 className="text-base font-bold text-slate-900">
            lower_bound() vs upper_bound() vs binary_search()
          </h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-600 font-semibold">Target:</span>
          <select
            value={target}
            onChange={(e) => setTarget(parseInt(e.target.value))}
            className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg border border-slate-300 bg-white"
          >
            {[5, 10, 20, 35, 50, 60, 75, 90, 100].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 mb-4 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max pb-2 justify-center">
          {sorted.map((val, idx) => {
            const isLB = idx === lbResult;
            const isUB = idx === ubResult;
            return (
              <div key={idx} className="flex flex-col items-center">
                <div className="h-6 flex items-center">
                  {isLB && (
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-blue-600 text-white rounded">
                      LB
                    </span>
                  )}
                  {isUB && (
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-amber-600 text-white rounded ml-1">
                      UB
                    </span>
                  )}
                </div>
                <div
                  className={`w-12 h-12 rounded-lg border-2 font-mono font-bold text-sm flex items-center justify-center ${
                    val === target
                      ? "bg-emerald-50 border-emerald-500 text-emerald-950"
                      : "bg-slate-50 border-slate-200 text-slate-800"
                  }`}
                >
                  {val}
                </div>
                <span className="text-[10px] font-mono text-slate-400 mt-1">[{idx}]</span>
              </div>
            );
          })}

          <div className="flex flex-col items-center opacity-60">
            <div className="h-6 flex items-center">
              {lbResult === sorted.length && (
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-blue-600 text-white rounded">
                  LB
                </span>
              )}
              {ubResult === sorted.length && (
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-amber-600 text-white rounded ml-1">
                  UB
                </span>
              )}
            </div>
            <div className="w-12 h-12 border-2 border-dashed border-slate-300 rounded-lg flex items-center justify-center font-mono text-xs text-slate-500">
              end()
            </div>
            <span className="text-[10px] font-mono text-slate-400 mt-1">[{sorted.length}]</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
        <div className="p-3 rounded-xl border border-blue-200 bg-blue-50/60">
          <span className="text-blue-900 font-bold block mb-1">lower_bound(v, {target})</span>
          <span className="text-slate-700">
            First element <strong>&gt;= {target}</strong>: index{" "}
            <span className="font-bold text-blue-700">{lbResult}</span> (val ={" "}
            {sorted[lbResult] !== undefined ? sorted[lbResult] : "end()"})
          </span>
        </div>

        <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/60">
          <span className="text-amber-900 font-bold block mb-1">upper_bound(v, {target})</span>
          <span className="text-slate-700">
            First element <strong>&gt; {target}</strong>: index{" "}
            <span className="font-bold text-amber-700">{ubResult}</span> (val ={" "}
            {sorted[ubResult] !== undefined ? sorted[ubResult] : "end()"})
          </span>
        </div>

        <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/60">
          <span className="text-emerald-900 font-bold block mb-1">binary_search(v, {target})</span>
          <span className="text-slate-700">
            Boolean match:{" "}
            <span className={`font-bold ${found ? "text-emerald-700" : "text-red-700"}`}>
              {found ? "true (found)" : "false (not found)"}
            </span>
          </span>
        </div>
      </div>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────────────────────
   4. INTERACTIVE QUIZ QUESTIONS
───────────────────────────────────────────────────────── */
const STL_QUIZ_QUESTIONS = [
  // 1. vector
  {
    question: "What is the amortized time complexity of vector::push_back()?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(1)",
    explanation:
      "When the vector capacity is reached it reallocates memory in O(n), but geometric doubling ensures the amortized cost per push_back remains O(1).",
  },
  // 2. array
  {
    question: "Which statement about std::array<int, 10> is TRUE?",
    options: [
      "It allocates elements dynamically on the heap.",
      "Its size can be changed dynamically at runtime using resize().",
      "It has zero heap overhead and stores elements contiguously on the stack.",
      "It does not support standard STL iterators.",
    ],
    answer: "It has zero heap overhead and stores elements contiguously on the stack.",
    explanation:
      "std::array is a fixed-size container whose size is a compile-time constant. Memory is allocated directly on the stack with zero heap overhead.",
  },
  // 3. deque
  {
    question: "How is std::deque implemented internally in most C++ standard libraries?",
    options: [
      "As a single continuous array that doubles in size.",
      "As an array/map of pointers to fixed-size memory chunks (blocks).",
      "As a doubly linked list of individual nodes.",
      "As a red-black binary search tree.",
    ],
    answer: "As an array/map of pointers to fixed-size memory chunks (blocks).",
    explanation:
      "deque uses a central map of pointers to fixed-sized chunks, allowing O(1) push and pop at both the front and back without reallocating all elements.",
  },
  // 4. list
  {
    question: "What happens to existing iterators in std::list when inserting or erasing an element?",
    options: [
      "All iterators across the entire list are invalidated.",
      "Only iterators pointing directly to the erased element are invalidated; insertions invalidate none.",
      "Iterators after the insertion point are invalidated.",
      "No iterators are ever invalidated under any operation.",
    ],
    answer: "Only iterators pointing directly to the erased element are invalidated; insertions invalidate none.",
    explanation:
      "Because std::list is a node-based doubly linked list, node pointers remain stable in memory during insertions and deletions elsewhere.",
  },
  // 5. forward_list
  {
    question: "Why does std::forward_list provide insert_after() instead of insert()?",
    options: [
      "Because it is implemented as a singly linked list without backward pointers.",
      "Because it does not support iterators.",
      "Because elements must always be sorted.",
      "Because insert() is reserved for vectors only.",
    ],
    answer: "Because it is implemented as a singly linked list without backward pointers.",
    explanation:
      "In a singly linked list, inserting before a node would require finding the preceding node in O(N) time. Providing insert_after() preserves strict O(1) guarantees.",
  },
  // 6. stack
  {
    question: "Which underlying container does std::stack use by default?",
    options: ["std::vector", "std::deque", "std::list", "std::array"],
    answer: "std::deque",
    explanation:
      "std::stack is a container adapter that wraps std::deque by default, providing LIFO push(), pop(), and top() operations.",
  },
  // 7. queue
  {
    question: "Which operation on std::queue accesses the oldest (first inserted) element?",
    options: ["top()", "front()", "back()", "pop()"],
    answer: "front()",
    explanation:
      "queue::front() inspects the element at the head of the FIFO queue, whereas queue::back() inspects the most recently pushed element.",
  },
  // 8. priority_queue
  {
    question: "How do you instantiate a min-heap of integers in C++ STL priority_queue?",
    options: [
      "priority_queue<int, min_heap>",
      "priority_queue<int, vector<int>, greater<int>>",
      "priority_queue<int, less<int>>",
      "min_priority_queue<int>",
    ],
    answer: "priority_queue<int, vector<int>, greater<int>>",
    explanation:
      "priority_queue defaults to a max-heap with less<int>. Passing underlying container vector<int> and comparator greater<int> constructs a min-heap.",
  },
  // 9. set
  {
    question: "Which underlying data structure powers std::set and std::map in C++?",
    options: [
      "Hash Table with chaining",
      "Self-balancing Red-Black Tree",
      "B-Tree",
      "Min-Heap array",
    ],
    answer: "Self-balancing Red-Black Tree",
    explanation:
      "std::set and std::map are implemented as self-balancing Red-Black Trees, guaranteeing O(log n) time complexity for search, insert, and delete.",
  },
  // 10. multiset
  {
    question: "If ms is a std::multiset<int> containing {2, 2, 2, 5}, what does ms.erase(2) do?",
    options: [
      "Removes only the first occurrence of 2.",
      "Removes all three occurrences of 2.",
      "Throws a compile-time error.",
      "Removes the last occurrence of 2.",
    ],
    answer: "Removes all three occurrences of 2.",
    explanation:
      "Calling ms.erase(val) removes all elements equal to val. To erase only a single instance, use ms.erase(ms.find(val)).",
  },
  // 11. unordered_set
  {
    question: "What is the average and worst-case search complexity in std::unordered_set?",
    options: [
      "Average: O(1), Worst: O(n)",
      "Average: O(log n), Worst: O(log n)",
      "Average: O(1), Worst: O(log n)",
      "Average: O(n), Worst: O(n)",
    ],
    answer: "Average: O(1), Worst: O(n)",
    explanation:
      "unordered_set uses a hash table. Searches run in O(1) on average, but degrade to O(n) in worst-case hash collisions.",
  },
  // 12. map
  {
    question: "What happens when you access an uninitialized key via mp[key] on a std::map<string, int>?",
    options: [
      "It throws an out_of_range exception.",
      "It returns a null pointer.",
      "It default-inserts the key with value 0 and returns a reference to 0.",
      "It causes undefined behavior.",
    ],
    answer: "It default-inserts the key with value 0 and returns a reference to 0.",
    explanation:
      "operator[] default-constructs the value type (0 for int) and inserts the key-value pair if the key was not previously found.",
  },
  // 13. multimap
  {
    question: "Which method retrieves both lower and upper iterators for a key in std::multimap?",
    options: ["find_all()", "equal_range()", "bounds()", "get_range()"],
    answer: "equal_range()",
    explanation:
      "equal_range(key) returns a std::pair of iterators [lower_bound, upper_bound) covering all elements matching the given key.",
  },
  // 14. unordered_map
  {
    question: "What property determines when std::unordered_map automatically increases its bucket count?",
    options: [
      "When size() == capacity()",
      "When the load_factor() exceeds max_load_factor()",
      "When any bucket has more than 2 elements",
      "When clear() is called",
    ],
    answer: "When the load_factor() exceeds max_load_factor()",
    explanation:
      "When size() / bucket_count() exceeds max_load_factor() (default 1.0), unordered_map rehashes and allocates more buckets.",
  },
  // 15. string
  {
    question: "What is Small String Optimization (SSO) in std::string?",
    options: [
      "Compressing string characters using gzip.",
      "Storing short strings directly within the string object buffer on the stack without heap allocation.",
      "Converting ASCII characters into 4-bit nibbles.",
      "Disallowing strings longer than 256 characters.",
    ],
    answer: "Storing short strings directly within the string object buffer on the stack without heap allocation.",
    explanation:
      "SSO avoids dynamic heap allocation for short strings (typically under 15-22 characters) by using an internal stack buffer.",
  },
  // 16. bitset
  {
    question: "What does the method bs.count() return on a std::bitset<64>?",
    options: [
      "Total number of bits (64).",
      "Number of bits currently set to 1.",
      "Number of bits currently set to 0.",
      "Memory size in bytes.",
    ],
    answer: "Number of bits currently set to 1.",
    explanation:
      "bitset::count() calculates the population count (popcount), which is the number of bits set to true (1).",
  },
  // 17. pair
  {
    question: "How does the default operator< compare two std::pair<int, int> objects p1 and p2?",
    options: [
      "Compares p1.second first, then p1.first.",
      "Compares p1.first first; if equal, compares p1.second.",
      "Compares the sum (p1.first + p1.second) vs (p2.first + p2.second).",
      "Pairs do not have a default comparison operator.",
    ],
    answer: "Compares p1.first first; if equal, compares p1.second.",
    explanation:
      "std::pair defines lexicographical comparison: p1 < p2 is true if p1.first < p2.first, or if p1.first == p2.first and p1.second < p2.second.",
  },
  // 18. tuple
  {
    question: "Which C++ feature allows unpacking a std::tuple as: auto [id, name, score] = myTuple;?",
    options: [
      "Structured Bindings (C++17)",
      "Variable Templates (C++14)",
      "Concepts (C++20)",
      "Type Aliases (C++11)",
    ],
    answer: "Structured Bindings (C++17)",
    explanation:
      "C++17 structured bindings allow decomposing tuples, pairs, structs, and arrays directly into individual named variables.",
  },
  // 19. iterators
  {
    question: "STL iterator algorithms consistently operate over which type of range?",
    options: [
      "Closed range [first, last]",
      "Half-open range [first, last)",
      "Open range (first, last)",
      "Dynamic range (first, last]",
    ],
    answer: "Half-open range [first, last)",
    explanation:
      "STL algorithms use half-open ranges [begin, end) where the end iterator points to the element directly past the last valid element.",
  },
  // 20. iterator categories
  {
    question: "Which container provides Random Access Iterators that support it + n in O(1)?",
    options: ["std::list", "std::set", "std::vector", "std::forward_list"],
    answer: "std::vector",
    explanation:
      "std::vector, std::deque, and std::array provide Random Access Iterators supporting constant time pointer arithmetic (it += n).",
  },
  // 21. begin/end
  {
    question: "What is the consequence of dereferencing a container's end() iterator (*v.end())?",
    options: [
      "Returns the last element of the container.",
      "Returns a default-initialized value.",
      "Undefined Behavior (accessing memory past the end of the container).",
      "Throws an out_of_range exception.",
    ],
    answer: "Undefined Behavior (accessing memory past the end of the container).",
    explanation:
      "end() points to the theoretical past-the-end position. Dereferencing it is invalid and triggers Undefined Behavior.",
  },
  // 22. reverse iterators
  {
    question: "If auto rit = v.rbegin() on vector<int> v = {10, 20, 30}, what is *rit and *(rit + 1)?",
    options: [
      "*rit = 10, *(rit + 1) = 20",
      "*rit = 30, *(rit + 1) = 20",
      "*rit = 30, *(rit + 1) = 10",
      "*rit = 0, *(rit + 1) = 30",
    ],
    answer: "*rit = 30, *(rit + 1) = 20",
    explanation:
      "rbegin() points to the last element (30). Advancing a reverse iterator (++rit or rit + 1) moves toward the front (20).",
  },
  // 23. const iterators
  {
    question: "What is the difference between v.begin() and v.cbegin() on a non-const vector?",
    options: [
      "cbegin() returns a const_iterator preventing element modification via *it.",
      "cbegin() runs in O(log n) time while begin() is O(1).",
      "cbegin() creates a deep copy of the container.",
      "There is no difference.",
    ],
    answer: "cbegin() returns a const_iterator preventing element modification via *it.",
    explanation:
      "cbegin() explicitly returns a read-only const_iterator, ensuring elements cannot be modified through the dereferenced iterator.",
  },
  // 24. functors
  {
    question: "What is a 'Functor' (Function Object) in C++?",
    options: [
      "A built-in macro in <cmath>.",
      "A class or struct that overloads operator().",
      "A raw C-style function pointer only.",
      "A template that generates random numbers.",
    ],
    answer: "A class or struct that overloads operator().",
    explanation:
      "A Functor is an instance of a class or struct with operator() defined, allowing it to be invoked with function call syntax and retain internal state.",
  },
  // 25. lambdas
  {
    question: "In the lambda expression [x, &y](int a) { return a + x + y; }, what does [&y] mean?",
    options: [
      "y is captured by value (copy).",
      "y is captured by reference.",
      "y is allocated on the heap.",
      "y is a const parameter.",
    ],
    answer: "y is captured by reference.",
    explanation:
      "In a lambda capture clause, prefixing a variable with & captures it by reference, allowing reads and writes to the original variable.",
  },
  // 26. sort
  {
    question: "Which hybrid sorting algorithm does std::sort use in modern C++ standard libraries?",
    options: [
      "Pure QuickSort",
      "IntroSort (QuickSort, HeapSort, and InsertionSort)",
      "TimSort",
      "BubbleSort with MergeSort",
    ],
    answer: "IntroSort (QuickSort, HeapSort, and InsertionSort)",
    explanation:
      "IntroSort starts with QuickSort, switches to HeapSort if recursion depth exceeds a threshold (preventing O(n²) worst-case), and finishes small partitions with InsertionSort.",
  },
  // 27. stable_sort
  {
    question: "When should you use std::stable_sort instead of std::sort?",
    options: [
      "When you want strictly O(1) space complexity.",
      "When you need to preserve the relative order of equivalent elements.",
      "When sorting descending order only.",
      "When sorting arrays smaller than 10 elements.",
    ],
    answer: "When you need to preserve the relative order of equivalent elements.",
    explanation:
      "std::stable_sort guarantees that elements with equal sorting keys retain their original relative order (typically using MergeSort with O(N log N) time).",
  },
  // 28. nth_element
  {
    question: "What does std::nth_element(v.begin(), v.begin() + k, v.end()) accomplish in O(n) average time?",
    options: [
      "Sorts the entire vector from index 0 to k.",
      "Places the k-th smallest element at index k, with smaller elements before it and larger after it.",
      "Deletes the k-th element from the vector.",
      "Finds the k-th element using binary search.",
    ],
    answer: "Places the k-th smallest element at index k, with smaller elements before it and larger after it.",
    explanation:
      "nth_element reorders the range using Introselect so that the element at the n-th position is what would be there in a fully sorted array.",
  },
  // 29. find/find_if
  {
    question: "What does std::find(v.begin(), v.end(), val) return if the element is NOT found?",
    options: ["nullptr", "-1", "v.end()", "v.begin()"],
    answer: "v.end()",
    explanation:
      "If the target value is not present in the given range, std::find returns the past-the-end iterator (v.end()).",
  },
  // 30. binary_search
  {
    question: "What is the return type and requirement of std::binary_search(first, last, val)?",
    options: [
      "Returns int index; works on unsorted arrays.",
      "Returns bool (true/false); requires the range to be sorted.",
      "Returns iterator to element; works on any array.",
      "Returns void; sorts the array in-place.",
    ],
    answer: "Returns bool (true/false); requires the range to be sorted.",
    explanation:
      "std::binary_search returns a boolean indicating whether the target element exists in the pre-sorted range in O(log n) comparisons.",
  },
  // 31. lower_bound
  {
    question: "Given sorted vector v = {10, 20, 20, 30, 40}, what does lower_bound(v.begin(), v.end(), 20) point to?",
    options: [
      "Index 1 (the first 20)",
      "Index 2 (the second 20)",
      "Index 3 (value 30)",
      "Index 0 (value 10)",
    ],
    answer: "Index 1 (the first 20)",
    explanation:
      "lower_bound returns an iterator to the first element that is not less than the target value (i.e. >= 20), which is index 1.",
  },
  // 32. upper_bound
  {
    question: "Given sorted vector v = {10, 20, 20, 30, 40}, what does upper_bound(v.begin(), v.end(), 20) point to?",
    options: [
      "Index 1 (the first 20)",
      "Index 2 (the second 20)",
      "Index 3 (value 30)",
      "v.end()",
    ],
    answer: "Index 3 (value 30)",
    explanation:
      "upper_bound returns an iterator to the first element that is strictly greater than the target value (i.e. > 20), which is 30 at index 3.",
  },
  // 33. equal_range
  {
    question: "How can you find the frequency of value X in a sorted vector v using STL bounds?",
    options: [
      "upper_bound(v.begin(), v.end(), X) - lower_bound(v.begin(), v.end(), X)",
      "lower_bound(v.begin(), v.end(), X) - v.begin()",
      "binary_search(v.begin(), v.end(), X)",
      "v.count(X)",
    ],
    answer: "upper_bound(v.begin(), v.end(), X) - lower_bound(v.begin(), v.end(), X)",
    explanation:
      "In a sorted sequence, all occurrences of X lie in [lower_bound, upper_bound). Subtracting the iterators computes the exact count in O(log n) time.",
  },
  // 34. min/max algorithms
  {
    question: "What does std::minmax_element(v.begin(), v.end()) return?",
    options: [
      "A pair of values {minVal, maxVal}.",
      "A pair of iterators {minIterator, maxIterator}.",
      "The difference between the maximum and minimum values.",
      "A sorted vector of size 2.",
    ],
    answer: "A pair of iterators {minIterator, maxIterator}.",
    explanation:
      "minmax_element finds both smallest and largest elements in a single pass of at most 1.5N comparisons, returning a pair of iterators.",
  },
  // 35. reverse/rotate
  {
    question: "What does std::rotate(v.begin(), v.begin() + 2, v.end()) do to v = {1, 2, 3, 4, 5}?",
    options: [
      "v becomes {3, 4, 5, 1, 2}",
      "v becomes {5, 4, 3, 2, 1}",
      "v becomes {2, 1, 5, 4, 3}",
      "v becomes {1, 2, 5, 4, 3}",
    ],
    answer: "v becomes {3, 4, 5, 1, 2}",
    explanation:
      "std::rotate(first, middle, last) rotates the elements such that the element at middle becomes the new first element.",
  },
  // 36. next_permutation
  {
    question: "What does std::next_permutation return when called on a sequence sorted in descending order {3, 2, 1}?",
    options: [
      "Returns true and leaves the sequence unchanged.",
      "Returns false and transforms the sequence into the lowest permutation {1, 2, 3}.",
      "Throws an exception.",
      "Returns false and empties the sequence.",
    ],
    answer: "Returns false and transforms the sequence into the lowest permutation {1, 2, 3}.",
    explanation:
      "When no lexicographically greater permutation exists, next_permutation wraps the range around to the smallest permutation and returns false.",
  },
  // 37. count/count_if
  {
    question: "What is the time complexity of std::count_if over a vector of size N?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    answer: "O(N)",
    explanation:
      "count_if performs a linear scan over all N elements, evaluating the unary predicate on each element exactly once.",
  },
  // 38. copy/fill/replace
  {
    question: "What is the purpose of std::fill_n(dest, count, value)?",
    options: [
      "Assigns value to count successive elements starting from dest.",
      "Fills the destination until memory runs out.",
      "Copies count elements from value to dest.",
      "Replaces only non-zero elements.",
    ],
    answer: "Assigns value to count successive elements starting from dest.",
    explanation:
      "std::fill_n assigns the specified value to the first count elements of the range starting at iterator dest.",
  },
  // 39. remove/remove_if (Erase-Remove idiom)
  {
    question: "Why is the Erase-Remove idiom v.erase(remove(v.begin(), v.end(), val), v.end()) necessary for std::vector?",
    options: [
      "Because std::remove only shifts remaining elements forward without changing vector::size().",
      "Because std::remove cannot access vector elements.",
      "Because erase() cannot delete elements by value.",
      "Because vector does not support iterators.",
    ],
    answer: "Because std::remove only shifts remaining elements forward without changing vector::size().",
    explanation:
      "std::remove does not alter the container's size—it moves non-removed elements to the front and returns a past-the-end iterator. v.erase() truncates the vector.",
  },
  // 40. transform
  {
    question: "Which algorithm applies a function to all elements in a range and stores results in a destination iterator?",
    options: ["std::for_each", "std::transform", "std::apply", "std::map"],
    answer: "std::transform",
    explanation:
      "std::transform applies a given unary or binary function to input range(s) and writes output values to an output iterator.",
  },
  // 41. accumulate/iota
  {
    question: "What does std::iota(v.begin(), v.end(), 10) do to a vector of size 4?",
    options: [
      "Fills v with {10, 10, 10, 10}",
      "Fills v with {10, 11, 12, 13}",
      "Fills v with {0, 10, 20, 30}",
      "Sums the elements starting at 10",
    ],
    answer: "Fills v with {10, 11, 12, 13}",
    explanation:
      "std::iota populates the range with sequentially increasing values starting from the initial value 10.",
  },
  // 42. set algorithms
  {
    question: "What is a strict prerequisite for using std::set_intersection, std::set_union, and std::set_difference?",
    options: [
      "Both input ranges must be sorted according to the same comparator.",
      "Both ranges must be stored in std::set containers.",
      "Both ranges must have identical sizes.",
      "The input ranges must not contain duplicates.",
    ],
    answer: "Both input ranges must be sorted according to the same comparator.",
    explanation:
      "STL set algorithms require both input ranges to be pre-sorted, allowing linear O(N + M) two-pointer merging.",
  },
  // 43. heap algorithms
  {
    question: "Given a vector v, what sequence of functions converts it to a heap, adds an element, and extracts the top?",
    options: [
      "make_heap(v), v.push_back(x) -> push_heap(v), pop_heap(v) -> v.pop_back()",
      "sort(v), v.push_front(x), v.pop_front()",
      "heapify(v), insert(v, x), extract_max(v)",
      "make_heap(v), push(v, x), pop(v)",
    ],
    answer: "make_heap(v), v.push_back(x) -> push_heap(v), pop_heap(v) -> v.pop_back()",
    explanation:
      "push_heap reorganizes the vector after push_back(). pop_heap swaps the root to the back and re-heapifies, after which v.pop_back() removes it.",
  },
  // 44. STL complexity
  {
    question: "Why is inserting at index 0 on std::vector O(n), but on std::deque it is O(1)?",
    options: [
      "vector must shift all n elements right in memory; deque simply allocates a new front chunk.",
      "vector is a linked list while deque is an array.",
      "deque disables bound checks for index 0.",
      "vector allocates memory on stack while deque is in CPU cache.",
    ],
    answer: "vector must shift all n elements right in memory; deque simply allocates a new front chunk.",
    explanation:
      "vector's contiguous memory requires shifting all existing elements on front insertion. deque's chunk map allows prepending a chunk in O(1).",
  },
  // 45. container selection
  {
    question: "Which container is best suited when you need fast random access and frequent insertions/deletions ONLY at both ends?",
    options: ["std::vector", "std::deque", "std::list", "std::set"],
    answer: "std::deque",
    explanation:
      "std::deque delivers O(1) random access via operator[] combined with O(1) insertion/deletion at both ends (push_front, push_back, pop_front, pop_back).",
  },
  // 46. custom comparators
  {
    question: "What critical mathematical rule must all C++ STL sort comparators satisfy?",
    options: [
      "Strict Weak Ordering (cmp(a, a) must return false)",
      "Equivalence Ordering (cmp(a, a) must return true)",
      "Total Inequality (cmp(a, b) != cmp(b, a))",
      "Associativity",
    ],
    answer: "Strict Weak Ordering (cmp(a, a) must return false)",
    explanation:
      "Comparators must model strict weak ordering (like <). Returning true for equal elements (e.g. <=) can cause infinite loops or out-of-bounds segmentation faults.",
  },
  // 47. competitive programming STL patterns
  {
    question: "Which idiom performs Coordinate Compression on vector<int> v in competitive programming?",
    options: [
      "sort(v.begin(), v.end()); v.erase(unique(v.begin(), v.end()), v.end());",
      "v.resize(set<int>(v.begin(), v.end()).size());",
      "reverse(v.begin(), v.end());",
      "sort_heap(v.begin(), v.end());",
    ],
    answer: "sort(v.begin(), v.end()); v.erase(unique(v.begin(), v.end()), v.end());",
    explanation:
      "Sorting followed by unique() + erase() removes all duplicate values, enabling rank lookups with lower_bound() in O(log n).",
  },
  // 48. graph + STL usage
  {
    question: "In graph algorithms, what does vector<vector<pair<int, int>>> adj(n) typically represent?",
    options: [
      "An adjacency matrix storing distances.",
      "An adjacency list for n vertices where each edge is a pair (neighbor_vertex, edge_weight).",
      "A 2D grid representing coordinates.",
      "A disjoint set union (DSU) parent array.",
    ],
    answer: "An adjacency list for n vertices where each edge is a pair (neighbor_vertex, edge_weight).",
    explanation:
      "In competitive programming, vector<vector<pair<int, int>>> is the standard adjacency list representation for weighted directed/undirected graphs.",
  },
  // 49. practical code-output questions
  {
    question: "What is the output of: vector<int> v = {1, 2, 3}; v.resize(5, 9); cout << v[3] << ' ' << v[4];?",
    options: ["0 0", "9 9", "3 3", "Compilation Error"],
    answer: "9 9",
    explanation:
      "v.resize(5, 9) expands the vector from size 3 to 5, initializing newly added elements at indices 3 and 4 with the value 9.",
  },
  // 50. common STL mistakes and concepts
  {
    question: "Why should you NEVER modify an element's value directly through an iterator in std::set (e.g., *it = 10)?",
    options: [
      "It causes an immediate memory leak.",
      "std::set iterators are const (read-only) because modifying values would corrupt the internal Red-Black tree ordering.",
      "It deletes the entire set.",
      "It converts the set to an unordered_set.",
    ],
    answer: "std::set iterators are const (read-only) because modifying values would corrupt the internal Red-Black tree ordering.",
    explanation:
      "Keys in std::set define the Red-Black tree order. In-place modification would violate tree invariants, so set iterators are strictly read-only.",
  },
];

function StlQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = STL_QUIZ_QUESTIONS[current];

  const choose = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    setSelected(null);
    if (current + 1 < STL_QUIZ_QUESTIONS.length) setCurrent((c) => c + 1);
    else setDone(true);
  };

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / STL_QUIZ_QUESTIONS.length) * 100);
    const color = pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-800" : "text-red-700";
    const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖";
    return (
      <div className="text-center py-8 sm:py-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="text-4xl sm:text-5xl mb-3">{emoji}</div>
        <SectionMarker>KNOWLEDGE CHECK COMPLETE</SectionMarker>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2">
          Quiz Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {STL_QUIZ_QUESTIONS.length} correct answers
        </p>
        <button
          type="button"
          onClick={restart}
          className="cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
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
            style={{ width: `${((current + 1) / STL_QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-700 text-xs whitespace-nowrap font-mono font-semibold">
          {current + 1} / {STL_QUIZ_QUESTIONS.length}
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
                selected === q.answer ? "text-emerald-700" : "text-red-700"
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
            className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-sm active:scale-[0.98] font-mono"
          >
            <span>
              {current + 1 < STL_QUIZ_QUESTIONS.length ? "Next Question →" : "See Results"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   5. CONSTANTS & DATA FOR TABLES, LEETCODE, CHEAT SHEET
───────────────────────────────────────────────────────── */

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Visualizers", "#visualizers"],
  ["Vector", "#vector"],
  ["Array", "#array"],
  ["Deque", "#deque"],
  ["List", "#list"],
  ["Forward List", "#forward-list"],
  ["Stack", "#stack"],
  ["Queue", "#queue"],
  ["Priority Queue", "#priority-queue"],
  ["Set & Multiset", "#set"],
  ["Unordered Set", "#unordered-set"],
  ["Map & Multimap", "#map"],
  ["Unordered Map", "#unordered-map"],
  ["String", "#string"],
  ["Bitset", "#bitset"],
  ["Pair & Tuple", "#pair-tuple"],
  ["Iterators", "#iterators"],
  ["Algorithms", "#algorithms"],
  ["Complexity Matrix", "#complexity"],
  ["Comparison Table", "#comparison"],
  ["CP Patterns", "#cp-patterns"],
  ["Quiz", "#quiz"],
  ["Cheat Sheet", "#cheatsheet"],
];

const CONTAINER_COMPLEXITY_DATA = [
  ["vector", "O(1)", "O(n)", "O(1) amort.", "O(n)", "O(n)", "O(n)", "Contiguous Dynamic Array"],
  ["array", "O(1)", "N/A", "N/A", "N/A", "N/A", "O(n)", "Fixed Static Contiguous"],
  ["deque", "O(1)", "O(1)", "O(1)", "O(1)", "O(1)", "O(n)", "Chunked Indexed Arrays"],
  ["list", "O(n)", "O(1)", "O(1)", "O(1)", "O(1)", "O(n)", "Doubly Linked List"],
  ["forward_list", "O(n)", "O(1)", "N/A", "O(1)", "N/A", "O(n)", "Singly Linked List"],
  ["stack", "N/A", "N/A", "O(1)", "N/A", "O(1)", "N/A", "Deque Adapter (LIFO)"],
  ["queue", "N/A", "N/A", "O(1)", "O(1)", "N/A", "N/A", "Deque Adapter (FIFO)"],
  ["priority_queue", "N/A", "N/A", "O(log n)", "O(log n)", "N/A", "O(1) top", "Binary Heap on Vector"],
  ["set", "N/A", "O(log n)", "O(log n)", "O(log n)", "O(log n)", "O(log n)", "Red-Black Tree (Unique)"],
  ["multiset", "N/A", "O(log n)", "O(log n)", "O(log n)", "O(log n)", "O(log n)", "Red-Black Tree (Duplicates)"],
  ["unordered_set", "N/A", "O(1) avg", "O(1) avg", "O(1) avg", "O(1) avg", "O(1) avg", "Hash Table (Buckets)"],
  ["map", "O(log n)", "O(log n)", "O(log n)", "O(log n)", "O(log n)", "O(log n)", "Red-Black Tree (K-V)"],
  ["multimap", "N/A", "O(log n)", "O(log n)", "O(log n)", "O(log n)", "O(log n)", "Red-Black Tree (Dup Keys)"],
  ["unordered_map", "O(1) avg", "O(1) avg", "O(1) avg", "O(1) avg", "O(1) avg", "O(1) avg", "Hash Table (K-V)"],
  ["string", "O(1)", "O(n)", "O(1) amort.", "O(n)", "O(1)", "O(n)", "Contiguous Char Buffer"],
  ["bitset<N>", "O(1)", "N/A", "N/A", "N/A", "N/A", "O(1)", "Compact Bitmask Words"],
];

const LEETCODE_STL_PROBLEMS = [
  [1, "Two Sum", "Easy", "unordered_map", "two-sum"],
  [20, "Valid Parentheses", "Easy", "stack", "valid-parentheses"],
  [215, "Kth Largest Element in an Array", "Medium", "priority_queue", "kth-largest-element-in-an-array"],
  [347, "Top K Frequent Elements", "Medium", "unordered_map + min_heap", "top-k-frequent-elements"],
  [23, "Merge k Sorted Lists", "Hard", "priority_queue<custom comparator>", "merge-k-sorted-lists"],
  [239, "Sliding Window Maximum", "Hard", "deque (Monotonic)", "sliding-window-maximum"],
  [49, "Group Anagrams", "Medium", "unordered_map<string, vector>", "group-anagrams"],
  [84, "Largest Rectangle in Histogram", "Hard", "stack (Monotonic)", "largest-rectangle-in-histogram"],
];

const REVISION_NOTES = [
  "Use vector by default for all linear sequences — contiguous memory delivers superior cache locality.",
  "Always call v.reserve(N) when the approximate size is known to eliminate reallocation overhead.",
  "emplace_back(...) constructs objects directly in vector storage, avoiding temporary copy/move operations.",
  "map & set use Red-Black Trees guaranteeing O(log n) operations with elements sorted by key.",
  "unordered_map & unordered_set provide average O(1) time using hash tables, but O(N) worst case.",
  "In Competitive Programming, use custom hash for unordered_map to protect against anti-hash collision hacks.",
  "priority_queue<int> is a Max-Heap; priority_queue<int, vector<int>, greater<int>> creates a Min-Heap.",
  "lower_bound(v.begin(), v.end(), x) finds first element >= x; upper_bound finds first element > x.",
  "Both lower_bound and upper_bound require the container or range to be pre-sorted.",
  "Iterators follow half-open ranges [begin, end) — end() points one position past the final valid element.",
  "nth_element(first, nth, last) places the k-th order statistic in O(N) average time.",
  "Use bitset<N> for bitmask DP and graph state representation up to millions of bits in O(1) word steps.",
];

/* ─────────────────────────────────────────────────────────
   6. CODE SNIPPETS
───────────────────────────────────────────────────────── */

const CODE_VECTOR_EXAMPLE = `#include <bits/stdc++.h>
using namespace std;

int main() {
    // 1. Initializations
    vector<int> v = {10, 20, 30};
    vector<int> v_sized(5, 100); // 5 elements of value 100
    
    // 2. Add elements
    v.push_back(40);
    v.emplace_back(50); // in-place construction
    
    // 3. Access & Capacity
    cout << "Front: " << v.front() << ", Back: " << v.back() << "\\n";
    cout << "Size: " << v.size() << ", Capacity: " << v.capacity() << "\\n";
    
    // 4. Insert & Erase (O(n))
    v.insert(v.begin() + 1, 15); // insert 15 at index 1
    v.erase(v.begin() + 3);       // erase element at index 3
    
    // 5. Traversals
    for (int x : v) cout << x << " ";
    cout << "\\n";
    
    return 0;
}`;

const CODE_DEQUE_LIST_EXAMPLE = `#include <bits/stdc++.h>
using namespace std;

int main() {
    // ── deque (Double-ended Queue) ──
    deque<int> dq = {20, 30};
    dq.push_front(10); // O(1)
    dq.push_back(40);  // O(1)
    dq.pop_front();    // O(1)
    
    cout << "Deque index [1]: " << dq[1] << "\\n";
    
    // ── list (Doubly-linked List) ──
    list<int> lst = {5, 2, 8, 2, 9};
    lst.push_front(1);
    lst.push_back(10);
    
    lst.sort();    // specialized list sort O(n log n)
    lst.unique();  // removes consecutive duplicates
    lst.remove(8); // removes all occurrences of 8
    
    for (int x : lst) cout << x << " ";
    cout << "\\n";
    return 0;
}`;

const CODE_ADAPTERS_EXAMPLE = `#include <bits/stdc++.h>
using namespace std;

int main() {
    // ── STACK (LIFO) ──
    stack<int> st;
    st.push(10);
    st.push(20);
    cout << "Stack Top: " << st.top() << "\\n"; // 20
    st.pop();
    
    // ── QUEUE (FIFO) ──
    queue<string> q;
    q.push("Alice");
    q.push("Bob");
    cout << "Queue Front: " << q.front() << "\\n"; // Alice
    q.pop();
    
    // ── PRIORITY QUEUE (Max Heap & Min Heap) ──
    priority_queue<int> maxH; // Max-Heap by default
    maxH.push(10); maxH.push(50); maxH.push(30);
    cout << "Max Heap Top: " << maxH.top() << "\\n"; // 50
    
    priority_queue<int, vector<int>, greater<int>> minH; // Min-Heap
    minH.push(10); minH.push(50); minH.push(30);
    cout << "Min Heap Top: " << minH.top() << "\\n"; // 10
    
    return 0;
}`;

const CODE_SET_MAP_EXAMPLE = `#include <bits/stdc++.h>
using namespace std;

int main() {
    // ── set (Sorted, Unique Keys via Red-Black Tree) ──
    set<int> s;
    s.insert(40);
    s.insert(10);
    s.insert(20);
    s.insert(10); // Duplicate ignored!
    
    auto it = s.find(20);
    if (it != s.end()) cout << "Found in set: " << *it << "\\n";
    cout << "Count of 10: " << s.count(10) << "\\n"; // 1
    
    // ── map (Sorted Key-Value Pairs) ──
    map<string, int> freq;
    freq["apple"] = 3;
    freq["banana"] = 5;
    freq["apple"] += 2; // apple is now 5
    
    for (auto &[key, val] : freq) {
        cout << key << " -> " << val << "\\n";
    }
    
    // ── unordered_map (Hash Table - O(1) Avg) ──
    unordered_map<int, string> idNames;
    idNames[101] = "Alice";
    idNames[102] = "Bob";
    
    return 0;
}`;

const CODE_ALGORITHMS_EXAMPLE = `#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> v = {40, 10, 20, 50, 30, 20};
    
    // 1. Sorting
    sort(v.begin(), v.end()); // {10, 20, 20, 30, 40, 50}
    
    // 2. Binary Search & Bounds (requires sorted container)
    bool exists = binary_search(v.begin(), v.end(), 30); // true
    auto lb = lower_bound(v.begin(), v.end(), 20); // iterator to first 20
    auto ub = upper_bound(v.begin(), v.end(), 20); // iterator to 30
    cout << "Count of 20 = " << (ub - lb) << "\\n"; // 2
    
    // 3. Min/Max & Accumulate
    auto minIt = min_element(v.begin(), v.end());
    int sum = accumulate(v.begin(), v.end(), 0);
    cout << "Min: " << *minIt << ", Sum: " << sum << "\\n";
    
    // 4. Reverse & Rotate
    reverse(v.begin(), v.end());
    
    // 5. Permutations
    vector<int> p = {1, 2, 3};
    while (next_permutation(p.begin(), p.end())) {
        // Generates all lexicographical permutations
    }
    
    return 0;
}`;

const CODE_CP_PATTERNS_EXAMPLE = `#include <bits/stdc++.h>
using namespace std;

// 1. Custom Comparator for Pairs / Structs
struct Job {
    int id, deadline, profit;
};

bool jobComp(const Job &a, const Job &b) {
    if (a.profit != b.profit) return a.profit > b.profit; // Highest profit first
    return a.deadline < b.deadline;
}

// 2. Coordinate Compression Pattern
void coordinateCompression(vector<int> &arr) {
    vector<int> temp = arr;
    sort(temp.begin(), temp.end());
    temp.erase(unique(temp.begin(), temp.end()), temp.end());
    
    for (int &x : arr) {
        x = lower_bound(temp.begin(), temp.end(), x) - temp.begin();
    }
}

// 3. Top-K Elements Pattern using Min-Heap
vector<int> findTopK(const vector<int> &nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : nums) {
        minHeap.push(x);
        if (minHeap.size() > k) minHeap.pop();
    }
    vector<int> res;
    while (!minHeap.empty()) {
        res.push_back(minHeap.top());
        minHeap.pop();
    }
    return res;
}`;

/* ─────────────────────────────────────────────────────────
   7. MAIN C++ STL PAGE COMPONENT
───────────────────────────────────────────────────────── */
function CppStl() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "C++ STL | AlgoForge";
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>STANDARD TEMPLATE LIBRARY · C++ REFERENCE</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              MODULE · STL MASTER
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            C++ STL
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            Standard Template Library —{" "}
            <span className="text-blue-700 font-bold">
              Learn, Visualize &amp; Master
            </span>{" "}
            every container, algorithm, iterator, functor, and competitive programming pattern with complete compilable examples and interactive simulators.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["vector push_back", "O(1) amort.", "green"],
              ["map / set find", "O(log n)", "cyan"],
              ["unordered_map find", "O(1) avg", "green"],
              ["priority_queue top", "O(1)", "green"],
              ["sort", "O(n log n)", "purple"],
              ["nth_element", "O(n) avg", "yellow"],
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

          {/* JUMP TO NAVIGATION (NATURALLY WRAPPING) */}
          <div className="pt-6 border-t border-slate-200">
            <div className="text-slate-600 uppercase tracking-wider text-xs font-mono font-bold mb-3">
              JUMP TO SECTION:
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

        {/* ── SECTION 1: WHAT IS STL & WHY IT MATTERS ── */}
        <Section id="overview">
          <SectionTitle marker="FOUNDATION & ARCHITECTURE">What is C++ STL?</SectionTitle>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <EditorialCard>
              <CardTitle>The 4 Pillars of STL</CardTitle>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                The Standard Template Library is a powerful collection of generic C++ template classes and algorithms that decouple data structures from algorithms via iterator abstractions.
              </p>
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-lg">
                  <span className="font-bold text-blue-900">1. Containers:</span> Object collections managing memory (e.g., vector, map, set, deque).
                </div>
                <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-lg">
                  <span className="font-bold text-emerald-900">2. Iterators:</span> Generalized pointers navigating through container elements.
                </div>
                <div className="p-3 bg-purple-50/60 border border-purple-200 rounded-lg">
                  <span className="font-bold text-purple-900">3. Algorithms:</span> Robust procedures operating on iterator ranges (e.g., sort, search, transform).
                </div>
                <div className="p-3 bg-amber-50/60 border border-amber-200 rounded-lg">
                  <span className="font-bold text-amber-900">4. Functors &amp; Lambdas:</span> Callables and custom comparators customizing behavior.
                </div>
              </div>
            </EditorialCard>

            <EditorialCard>
              <CardTitle>Why STL is Essential in CP &amp; Interviews</CardTitle>
              <BulletList
                items={[
                  "Eliminates boilerplate: Implement complex heaps, self-balancing BSTs, and hash tables in 1 line.",
                  "Guaranteed asymptotic bounds: Every function in STL has rigorous C++ standard complexity specifications.",
                  "Zero overhead abstraction: Modern template expansion and inlining produce assembly as fast as hand-tuned C.",
                  "Extensive algorithmic toolbox: Over 100+ highly optimized algorithms (IntroSort, IntroSelect, Binary Search).",
                  "Industry Standard: Essential for technical coding interviews at top tech companies.",
                ]}
              />
            </EditorialCard>
          </div>

          <TipBox>
            <strong>Competitive Programming Pro-Tip:</strong> In competitive programming, `#include &lt;bits/stdc++.h&gt;` includes the entire standard library at once. For production code, always include specific headers (e.g. `&lt;vector&gt;`, `&lt;algorithm&gt;`, `&lt;map&gt;`) to minimize compilation time.
          </TipBox>
        </Section>

        {/* ── SECTION 2: INTERACTIVE VISUALIZERS ── */}
        <Section id="visualizers">
          <SectionTitle marker="INTERACTIVE LAB">Interactive STL Visualizers</SectionTitle>
          <p className="text-sm text-slate-700 mb-6 font-medium">
            Test and observe operations across dynamic vectors, stacks, queues, priority heaps, associative maps, pointer iterators, and binary searches in real time.
          </p>

          <div className="space-y-6">
            <VectorSimulator />
            <StackQueueSimulator />
            <PriorityQueueVisualizer />
            <MapSetVisualizer />
            <IteratorsVisualizer />
            <BoundsVisualizer />
          </div>
        </Section>

        {/* ── SECTION 3: SEQUENCE CONTAINERS ── */}
        <Section id="vector">
          <SectionTitle marker="SEQUENCE CONTAINERS">Vector, Array &amp; Deque</SectionTitle>

          {/* VECTOR */}
          <EditorialCard className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 font-mono">vector&lt;T&gt;</h3>
              <div className="flex gap-2">
                <Badge color="green">Access: O(1)</Badge>
                <Badge color="green">push_back: O(1) amort.</Badge>
                <Badge color="red">Insert/Erase: O(n)</Badge>
              </div>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              A dynamic contiguous array that automatically resizes when elements are inserted. When capacity is exceeded, it allocates a new buffer of double size and moves existing elements.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-xs font-mono">
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="text-blue-700 font-bold block mb-1">Key Member Functions:</span>
                push_back(), emplace_back(), pop_back(), size(), empty(), clear(), front(), back(), at(i), operator[i], begin(), end(), rbegin(), rend(), insert(), erase(), assign(), resize(), reserve(), capacity(), shrink_to_fit().
              </div>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="text-amber-800 font-bold block mb-1">Common Pitfall — Iterator Invalidation:</span>
                Reallocation invalidates ALL pointers, references, and iterators into the vector. Avoid storing raw iterators across push_back calls unless reserve() was called.
              </div>
            </div>

            <EditorialCode
              title="Vector Complete Demonstration"
              code={CODE_VECTOR_EXAMPLE}
            />
          </EditorialCard>

          {/* ARRAY & DEQUE */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="array">
            <EditorialCard>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">array&lt;T, N&gt;</h4>
                <Badge color="cyan">Fixed Stack Size</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                A thin wrapper over standard C-style arrays providing STL iterator compatibility, bound-checked `.at()`, `.size()`, `.front()`, `.back()`, and `.fill()` without heap allocation overhead.
              </p>
              <Formula>array&lt;int, 5&gt; arr = {'{'}1, 2, 3, 4, 5{'}'}; // zero heap cost</Formula>
            </EditorialCard>

            <EditorialCard id="deque">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">deque&lt;T&gt;</h4>
                <Badge color="green">O(1) Front &amp; Back</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Double-Ended Queue implemented as a central map of fixed-size memory chunks. Provides O(1) random access along with O(1) push_front, pop_front, push_back, and pop_back.
              </p>
              <Formula>dq.push_front(10); dq.push_back(20); dq.pop_front();</Formula>
            </EditorialCard>
          </div>
        </Section>

        {/* ── SECTION 4: NODE-BASED CONTAINERS (LIST & FORWARD_LIST) ── */}
        <Section id="list">
          <SectionTitle marker="NODE CONTAINERS">List &amp; Forward List</SectionTitle>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <EditorialCard>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">list&lt;T&gt;</h4>
                <Badge color="purple">Doubly Linked List</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Non-contiguous doubly-linked list. Provides strict O(1) insertion and deletion anywhere in the list once an iterator is obtained. No random access (no operator[]).
              </p>
              <BulletList
                items={[
                  "Functions: push_front, push_back, pop_front, pop_back, insert, erase, remove, remove_if, reverse, sort, unique, merge, splice.",
                  "No iterator invalidation during insertion or deletion (except for erased nodes).",
                ]}
              />
            </EditorialCard>

            <EditorialCard id="forward-list">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">forward_list&lt;T&gt;</h4>
                <Badge color="yellow">Singly Linked List</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Memory-optimal singly-linked list storing only next pointers. Supports forward-only traversal.
              </p>
              <BulletList
                items={[
                  "Operations operate after a position: insert_after(), erase_after().",
                  "Smaller memory footprint per node than list (1 pointer vs 2 pointers).",
                  "No size() function to preserve O(1) memory and time guarantees.",
                ]}
              />
            </EditorialCard>
          </div>

          <EditorialCode
            title="Deque & List Operations"
            code={CODE_DEQUE_LIST_EXAMPLE}
          />
        </Section>

        {/* ── SECTION 5: CONTAINER ADAPTERS ── */}
        <Section id="stack">
          <SectionTitle marker="CONTAINER ADAPTERS">Stack, Queue &amp; Priority Queue</SectionTitle>
          <p className="text-sm text-slate-700 leading-relaxed mb-6">
            Adapters provide restricted, specialized interfaces by encapsulating underlying sequence containers (deque by default, or vector).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            <EditorialCard>
              <h4 className="text-base font-bold text-slate-900 font-mono mb-2">stack&lt;T&gt;</h4>
              <Badge color="cyan">LIFO (Last In First Out)</Badge>
              <p className="text-xs text-slate-700 mt-3 leading-relaxed">
                Functions: push(), emplace(), pop(), top(), empty(), size(). Used in DFS, expression evaluation, and monotonic stack problems.
              </p>
            </EditorialCard>

            <EditorialCard id="queue">
              <h4 className="text-base font-bold text-slate-900 font-mono mb-2">queue&lt;T&gt;</h4>
              <Badge color="green">FIFO (First In First Out)</Badge>
              <p className="text-xs text-slate-700 mt-3 leading-relaxed">
                Functions: push(), emplace(), pop(), front(), back(), empty(), size(). Used in BFS, tree level-order traversals, and task scheduling.
              </p>
            </EditorialCard>

            <EditorialCard id="priority-queue">
              <h4 className="text-base font-bold text-slate-900 font-mono mb-2">priority_queue&lt;T&gt;</h4>
              <Badge color="purple">Max/Min Binary Heap</Badge>
              <p className="text-xs text-slate-700 mt-3 leading-relaxed">
                Functions: push() [O(log n)], pop() [O(log n)], top() [O(1)], empty(), size(). Used in Dijkstra, Prim's MST, and Top-K elements.
              </p>
            </EditorialCard>
          </div>

          <EditorialCode
            title="Stack, Queue and Priority Queue Demonstration"
            code={CODE_ADAPTERS_EXAMPLE}
          />
        </Section>

        {/* ── SECTION 6: ASSOCIATIVE & UNORDERED CONTAINERS ── */}
        <Section id="set">
          <SectionTitle marker="ASSOCIATIVE & HASH CONTAINERS">Set, Map &amp; Unordered Variants</SectionTitle>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* SET & MULTISET */}
            <EditorialCard>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">set &amp; multiset</h4>
                <Badge color="cyan">O(log n) Red-Black Tree</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Stores unique (or duplicate in multiset) keys in sorted order. Supported operations include insert, emplace, erase, find, count, lower_bound, and upper_bound.
              </p>
              <NoteBox>
                <strong>Multiset Erase Caution:</strong> Calling `ms.erase(val)` removes <em>all</em> copies of `val`. To erase only one copy, pass an iterator: `ms.erase(ms.find(val))`.
              </NoteBox>
            </EditorialCard>

            {/* UNORDERED SET */}
            <EditorialCard id="unordered-set">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">unordered_set</h4>
                <Badge color="green">O(1) Avg Hash Table</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Implemented using bucket hash tables. Elements are not stored in any sorted order. Lookups, insertions, and deletions run in average O(1) time.
              </p>
              <TipBox>
                <strong>Collision Concept:</strong> If multiple keys hash to the same bucket (hash collision), bucket chains grow, degrading performance to O(n) worst-case.
              </TipBox>
            </EditorialCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" id="map">
            {/* MAP & MULTIMAP */}
            <EditorialCard>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">map &amp; multimap</h4>
                <Badge color="purple">O(log n) Key-Value BST</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Stores key-value pairs sorted by key. `operator[]` automatically default-constructs the value if the key does not exist; `.at()` throws `out_of_range`.
              </p>
              <Formula>map&lt;string, int&gt; m; m["Alice"] = 95; // O(log n)</Formula>
            </EditorialCard>

            {/* UNORDERED MAP */}
            <EditorialCard id="unordered-map">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">unordered_map</h4>
                <Badge color="green">O(1) Avg Hash Map</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                The standard workhorse for frequency counting, memoization, and two-sum problems in DSA.
              </p>
              <Formula>unordered_map&lt;int, int&gt; freq; freq[x]++; // O(1) avg</Formula>
            </EditorialCard>
          </div>

          <EditorialCode
            title="Set, Map & Unordered Map Usage"
            code={CODE_SET_MAP_EXAMPLE}
          />
        </Section>

        {/* ── SECTION 7: STRING & BITSET ── */}
        <Section id="string">
          <SectionTitle marker="SPECIALIZED UTILITIES">string &amp; bitset</SectionTitle>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EditorialCard>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">string</h4>
                <Badge color="cyan">Dynamic Char Buffer</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Provides dynamic length string manipulation.
              </p>
              <BulletList
                items={[
                  "Functions: size(), length(), empty(), clear(), push_back(), pop_back(), append(), substr(pos, len), find(str), rfind(str), compare(), replace(), erase(), insert(), c_str().",
                  "Small String Optimization (SSO): Strings under 15-22 chars are stored directly on the stack without heap allocation.",
                ]}
              />
            </EditorialCard>

            <EditorialCard id="bitset">
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
                <h4 className="text-lg font-bold text-slate-900 font-mono">bitset&lt;N&gt;</h4>
                <Badge color="purple">Compact Bit Array</Badge>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                A fixed-size sequence of N bits packed into 64-bit machine words for blazing fast 64x parallel bitwise manipulation.
              </p>
              <BulletList
                items={[
                  "Functions: set(), reset(), flip(), test(i), any(), none(), all(), count(), to_string(), to_ulong().",
                  "Supports all bitwise operators: &, |, ^, ~, <<, >>.",
                  "Crucial for 0/1 knapsack subset sums and graph reachability in competitive programming.",
                ]}
              />
            </EditorialCard>
          </div>
        </Section>

        {/* ── SECTION 8: PAIR & TUPLE ── */}
        <Section id="pair-tuple">
          <SectionTitle marker="HETEROGENEOUS CONTAINERS">Pair &amp; Tuple</SectionTitle>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EditorialCard>
              <h4 className="text-base font-bold text-slate-900 font-mono mb-2">pair&lt;T1, T2&gt;</h4>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Pairs two heterogeneous values together. Pairs have built-in lexicographical comparison (compares `.first` first, then `.second`).
              </p>
              <Formula>
                pair&lt;int, int&gt; p = {'{'}10, 20{'}'};<br />
                auto [x, y] = p; // C++17 Structured Binding
              </Formula>
            </EditorialCard>

            <EditorialCard>
              <h4 className="text-base font-bold text-slate-900 font-mono mb-2">tuple&lt;Types...&gt;</h4>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                Fixed-size collection of heterogeneous values of arbitrary length.
              </p>
              <Formula>
                auto t = make_tuple(1, "Alice", 98.5);<br />
                int id = get&lt;0&gt;(t); // access by index
              </Formula>
            </EditorialCard>
          </div>
        </Section>

        {/* ── SECTION 9: ITERATORS IN DEPTH ── */}
        <Section id="iterators">
          <SectionTitle marker="POINTER ABSTRACTIONS">Iterators In-Depth</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <EditorialCard>
              <span className="text-xs font-mono font-bold text-blue-700 block mb-1">FORWARD &amp; CONST</span>
              <p className="text-xs text-slate-700 leading-relaxed">
                `begin()` points to first element. `end()` points to past-the-end element. `cbegin()` and `cend()` return read-only const iterators.
              </p>
            </EditorialCard>
            <EditorialCard>
              <span className="text-xs font-mono font-bold text-amber-800 block mb-1">REVERSE ITERATORS</span>
              <p className="text-xs text-slate-700 leading-relaxed">
                `rbegin()` points to the last element. `rend()` points to theoretical position before the first element. Moving `++` steps backwards.
              </p>
            </EditorialCard>
            <EditorialCard>
              <span className="text-xs font-mono font-bold text-emerald-700 block mb-1">UTILITY FUNCTIONS</span>
              <p className="text-xs text-slate-700 leading-relaxed">
                `advance(it, n)` advances iterator by n positions. `distance(it1, it2)` calculates elements between iterators.
              </p>
            </EditorialCard>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono">
            <span className="font-bold text-slate-900 block mb-1">Iterator Hierarchy:</span>
            Input / Output ➔ Forward ➔ Bidirectional (list, set, map) ➔ Random Access (vector, deque, array) ➔ Contiguous.
          </div>
        </Section>

        {/* ── SECTION 10: STL ALGORITHMS REFERENCE ── */}
        <Section id="algorithms">
          <SectionTitle marker="ALGORITHM POWERHOUSE">Complete STL Algorithms Reference</SectionTitle>
          <p className="text-sm text-slate-700 leading-relaxed mb-6">
            C++ STL includes over 50+ optimized algorithms under `&lt;algorithm&gt;` and `&lt;numeric&gt;` operating on iterator ranges `[first, last)`.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <EditorialCard>
              <span className="text-xs font-mono font-bold text-blue-700 block mb-1">SORTING</span>
              <p className="text-xs text-slate-700 mb-2">sort(), stable_sort(), partial_sort(), nth_element().</p>
              <Badge color="purple">O(n log n) / O(n)</Badge>
            </EditorialCard>

            <EditorialCard>
              <span className="text-xs font-mono font-bold text-emerald-700 block mb-1">SEARCHING</span>
              <p className="text-xs text-slate-700 mb-2">find(), find_if(), binary_search(), lower_bound(), upper_bound(), equal_range().</p>
              <Badge color="green">O(log n) / O(n)</Badge>
            </EditorialCard>

            <EditorialCard>
              <span className="text-xs font-mono font-bold text-amber-800 block mb-1">MIN / MAX &amp; HEAP</span>
              <p className="text-xs text-slate-700 mb-2">min_element(), max_element(), make_heap(), push_heap(), pop_heap(), sort_heap().</p>
              <Badge color="cyan">O(n) / O(log n)</Badge>
            </EditorialCard>

            <EditorialCard>
              <span className="text-xs font-mono font-bold text-red-700 block mb-1">NUMERIC &amp; SET</span>
              <p className="text-xs text-slate-700 mb-2">accumulate(), iota(), set_union(), set_intersection(), set_difference(), next_permutation().</p>
              <Badge color="yellow">O(n)</Badge>
            </EditorialCard>
          </div>

          <EditorialCode
            title="Core STL Algorithms Master Example"
            code={CODE_ALGORITHMS_EXAMPLE}
          />
        </Section>

        {/* ── SECTION 11: COMPLEXITY MATRIX ── */}
        <Section id="complexity">
          <SectionTitle marker="ASYMPTOTIC ANALYSIS">STL Complexity Reference Matrix</SectionTitle>
          <div className="w-full overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-xs">
            <table className="w-full text-left text-xs font-mono border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 uppercase tracking-wider">
                  <th className="p-3.5 font-bold">Container</th>
                  <th className="p-3.5 font-bold">Access [i]</th>
                  <th className="p-3.5 font-bold">Front Ins/Del</th>
                  <th className="p-3.5 font-bold">Back Ins/Del</th>
                  <th className="p-3.5 font-bold">Mid Insert</th>
                  <th className="p-3.5 font-bold">Mid Delete</th>
                  <th className="p-3.5 font-bold">Search</th>
                  <th className="p-3.5 font-bold">Internal DS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {CONTAINER_COMPLEXITY_DATA.map(([name, acc, f, b, mi, md, src, ds]) => (
                  <tr key={name} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3.5 font-bold text-blue-900">{name}</td>
                    <td className="p-3.5">{acc}</td>
                    <td className="p-3.5">{f}</td>
                    <td className="p-3.5">{b}</td>
                    <td className="p-3.5">{mi}</td>
                    <td className="p-3.5">{md}</td>
                    <td className="p-3.5 font-semibold">{src}</td>
                    <td className="p-3.5 text-slate-500">{ds}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── SECTION 12: DECISION GUIDE & COMPARISON ── */}
        <Section id="comparison">
          <SectionTitle marker="DECISION MATRIX">Which STL Container Should I Use?</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <EditorialCard>
              <span className="text-blue-700 font-mono font-bold text-xs block mb-1">NEED FAST INDEX ACCESS?</span>
              <p className="text-sm font-bold text-slate-900 mb-1">➔ vector</p>
              <p className="text-xs text-slate-600">Best CPU cache locality, minimal memory overhead, dynamic size.</p>
            </EditorialCard>

            <EditorialCard>
              <span className="text-emerald-700 font-mono font-bold text-xs block mb-1">NEED UNIQUE SORTED VALUES?</span>
              <p className="text-sm font-bold text-slate-900 mb-1">➔ set</p>
              <p className="text-xs text-slate-600">Red-black tree guarantees automatic sorting and O(log n) lower_bound.</p>
            </EditorialCard>

            <EditorialCard>
              <span className="text-amber-800 font-mono font-bold text-xs block mb-1">NEED FAST KEY-VALUE LOOKUP?</span>
              <p className="text-sm font-bold text-slate-900 mb-1">➔ unordered_map</p>
              <p className="text-xs text-slate-600">Average O(1) hash table lookup for frequency counting and caching.</p>
            </EditorialCard>

            <EditorialCard>
              <span className="text-purple-700 font-mono font-bold text-xs block mb-1">NEED MIN/MAX HEAP PRIORITY?</span>
              <p className="text-sm font-bold text-slate-900 mb-1">➔ priority_queue</p>
              <p className="text-xs text-slate-600">Efficient O(1) top access and O(log n) insertion for greedy/Dijkstra.</p>
            </EditorialCard>

            <EditorialCard>
              <span className="text-red-700 font-mono font-bold text-xs block mb-1">NEED FAST FRONT &amp; BACK PUSH?</span>
              <p className="text-sm font-bold text-slate-900 mb-1">➔ deque</p>
              <p className="text-xs text-slate-600">O(1) operations on both ends without shifting elements.</p>
            </EditorialCard>

            <EditorialCard>
              <span className="text-slate-800 font-mono font-bold text-xs block mb-1">NEED COMPACT BITMASKS?</span>
              <p className="text-sm font-bold text-slate-900 mb-1">➔ bitset</p>
              <p className="text-xs text-slate-600">64x speedup with word-parallel operations for subset masks.</p>
            </EditorialCard>
          </div>
        </Section>

        {/* ── SECTION 13: COMPETITIVE PROGRAMMING PATTERNS ── */}
        <Section id="cp-patterns">
          <SectionTitle marker="COMPETITIVE PROGRAMMING">STL Patterns for CP &amp; Coding Interviews</SectionTitle>
          <p className="text-sm text-slate-700 leading-relaxed mb-6">
            Essential battle-tested templates: Coordinate compression, custom comparator sorting, top-K streaming with min-heaps, and graph representations.
          </p>

          <EditorialCode
            title="Battle-Tested CP Templates & Patterns"
            code={CODE_CP_PATTERNS_EXAMPLE}
          />
        </Section>

        {/* ── SECTION 14: LEETCODE PRACTICE PROBLEMS ── */}
        <Section id="practice">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Practice</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {LEETCODE_STL_PROBLEMS.map(([num, title, diff, tag, slug]) => (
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

        {/* ── SECTION 15: KNOWLEDGE CHECK / QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">C++ STL MCQ Quiz</SectionTitle>
          <p className="text-slate-700 text-sm mb-6 leading-relaxed font-medium">
            Test your mastery — {STL_QUIZ_QUESTIONS.length} questions covering container internal data structures, iterator invalidation rules, bounds complexities, and modern C++ best practices.
          </p>
          <StlQuiz />
        </Section>

        {/* ── SECTION 16: FINAL REVISION CHEAT SHEET ── */}
        <section
          id="cheatsheet"
          className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs scroll-mt-20"
        >
          <SectionMarker>FINAL REVISION SUMMARY</SectionMarker>
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-6 flex items-center gap-2 font-mono">
            <span>⚡</span> C++ STL Cheat Sheet &amp; Interview Tips
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {REVISION_NOTES.map((note, i) => (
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

        {/* ── BOTTOM NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-end gap-4 relative z-20">
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/arrays"
              onClick={() => navigate("/arrays")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: ARRAYS →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default CppStl;
