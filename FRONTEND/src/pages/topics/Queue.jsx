import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ── LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE ── */

const KW_LIST =
  "int|void|char|bool|string|vector|queue|deque|priority_queue|size_t|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|struct|class|typedef|public|private";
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

function EditorialCode({ title, language = "C", code }) {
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
    <div className="w-full py-4 border-t border-slate-200 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between gap-4 pb-2.5 mb-1.5">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="text-[11px] sm:text-xs font-mono text-blue-700 uppercase tracking-wider font-bold">
            {language}
          </span>
          <span className="text-slate-400 text-xs">/</span>
          <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight font-mono">
            {title}
          </h4>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="group inline-flex items-center gap-1.5 text-xs font-mono text-slate-700 hover:text-slate-950 transition-colors cursor-pointer border-b border-slate-300 hover:border-slate-900 pb-0.5 font-medium"
        >
          <span>{copied ? "✓ Copied" : "Copy"}</span>
          <span className="text-slate-500 group-hover:text-slate-950 transition-colors text-xs">↗</span>
        </button>
      </div>

      <div className="w-full font-mono text-xs sm:text-[13px] leading-6 select-text overflow-x-auto">
        {lines.map((line, idx) => (
          <div
            key={idx}
            className="flex items-start hover:bg-slate-100/70 py-[1px] -mx-2 px-2 rounded transition-colors"
          >
            <span className="text-slate-500 text-xs font-mono select-none w-7 sm:w-8 shrink-0 text-right pr-3 sm:pr-4 pt-0.5 font-medium">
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

/* ── LIGHT THEME EDITORIAL PRIMITIVES ── */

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
    <div className={`rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:p-7 shadow-2xs ${className}`}>
      {children}
    </div>
  );
}

function CardTitle({ children }) {
  return (
    <h3 className="text-sm sm:text-base lg:text-lg font-bold text-slate-900 mb-3 flex items-center justify-between font-mono">
      {children}
    </h3>
  );
}

function NoteBox({ children }) {
  return (
    <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 sm:p-5 mb-5 text-amber-950 shadow-2xs">
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="rounded-xl border border-blue-300 bg-blue-50/80 p-4 sm:p-5 mb-5 text-blue-950 shadow-2xs">
      {children}
    </div>
  );
}

function Badge({ children, color = "cyan" }) {
  const colors = {
    cyan: "bg-blue-50 text-blue-700 border-blue-200",
    yellow: "bg-amber-50 text-amber-800 border-amber-300",
    green: "bg-emerald-50 text-emerald-800 border-emerald-300",
    red: "bg-red-50 text-red-700 border-red-200",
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

function EditorialAlgorithmSteps({ title, marker = "HOW IT WORKS", steps, complexity }) {
  return (
    <div className="w-full py-6 sm:py-7 my-2 border-t border-b border-slate-200/90">
      {marker && (
        <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-slate-500 mb-2 font-mono font-bold">
          <span className="h-px w-6 bg-slate-300" />
          {marker}
        </div>
      )}
      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6 font-mono tracking-tight uppercase">
        {title}
      </h3>

      <div className="space-y-4 mb-7">
        {steps.map(({ num, title: stepTitle, desc }, idx) => (
          <div key={idx} className="flex items-start gap-4 sm:gap-6 group">
            <span className="text-sm sm:text-base font-mono font-bold text-blue-700 select-none shrink-0 pt-0.5 w-6 sm:w-7">
              {num}
            </span>
            <div className="flex-1 pb-3.5 border-b border-slate-100 last:border-b-0">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                {stepTitle}
              </h4>
              {desc && (
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {desc}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {complexity && (
        <div className="pt-5 border-t border-slate-200/90 flex flex-wrap gap-8 sm:gap-14">
          {complexity.map(({ label, value, note }, idx) => (
            <div key={idx} className="space-y-1">
              <span className="text-[10px] font-mono tracking-widest uppercase text-slate-500 font-bold block">
                {label}
              </span>
              <span className="text-sm sm:text-base font-mono font-bold text-slate-900 block">
                {value}
              </span>
              {note && (
                <span className="text-[11px] text-slate-500 font-sans block">
                  {note}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   1. LIVE INTERACTIVE QUEUE VISUALIZER (FIFO)
   (With real Enqueue from Rear, Dequeue from Front, Peek, Pointers, Overflow/Underflow)
───────────────────────────────────────── */

function SimpleQueueVisualizer() {
  const MAX = 6;
  const [queue, setQueue] = useState([10, 20, 30]);
  const [inputVal, setInputVal] = useState("40");
  const [status, setStatus] = useState("Queue initialized with [10, 20, 30]. FIFO: First In, First Out.");
  const [statusType, setStatusType] = useState("info"); // info, success, error, warning
  const [animType, setAnimType] = useState(null); // 'enqueue' | 'dequeue' | 'peek'
  const [animVal, setAnimVal] = useState(null);
  const [peekActive, setPeekActive] = useState(false);
  const [stepHistory, setStepHistory] = useState([
    { op: "INIT", val: "30", desc: "Initial queue state: [10, 20, 30]" }
  ]);
  const [isPlaying, setIsPlaying] = useState(false);
  const playTimerRef = useRef(null);

  // Clear peek highlight
  useEffect(() => {
    if (peekActive) {
      const t = setTimeout(() => setPeekActive(false), 1500);
      return () => clearTimeout(t);
    }
  }, [peekActive]);

  // Real Enqueue: enters from REAR
  const handleEnqueue = (customVal) => {
    const val = (customVal !== undefined ? customVal : inputVal).trim();
    if (!val) {
      setStatus("Please enter a value to enqueue.");
      setStatusType("warning");
      return;
    }
    if (queue.length >= MAX) {
      setStatus(`OVERFLOW: Queue capacity reached (${MAX}/${MAX}). Cannot enqueue "${val}".`);
      setStatusType("error");
      return;
    }

    setAnimType("enqueue");
    setAnimVal(val);
    setStatus(`1. Value "${val}" entering from REAR (Index ${queue.length})...`);
    setStatusType("info");

    setTimeout(() => {
      setQueue((prev) => {
        const next = [...prev, val];
        const newStep = {
          op: "ENQUEUE",
          val,
          desc: `ENQUEUE(${val}) → Added at REAR index ${next.length - 1}. REAR pointer advanced.`
        };
        setStepHistory((hist) => [...hist, newStep]);
        return next;
      });
      setAnimType(null);
      setAnimVal(null);
      setStatus(`ENQUEUE → "${val}" successfully inserted at REAR.`);
      setStatusType("success");
      setInputVal(String((parseInt(val, 10) || 40) + 10));
    }, 450);
  };

  // Real Dequeue: removes from FRONT
  const handleDequeue = () => {
    if (queue.length === 0) {
      setStatus("UNDERFLOW: Queue is EMPTY! Cannot dequeue from front.");
      setStatusType("error");
      return;
    }

    const frontVal = queue[0];
    setAnimType("dequeue");
    setAnimVal(frontVal);
    setStatus(`1. FRONT element "${frontVal}" is departing from the queue...`);
    setStatusType("info");

    setTimeout(() => {
      setQueue((prev) => {
        const next = prev.slice(1);
        const newStep = {
          op: "DEQUEUE",
          val: frontVal,
          desc: `DEQUEUE() → Removed "${frontVal}" from FRONT. Next element becomes FRONT.`
        };
        setStepHistory((hist) => [...hist, newStep]);
        return next;
      });
      setAnimType(null);
      setAnimVal(null);
      setStatus(`DEQUEUE → "${frontVal}" removed from FRONT.`);
      setStatusType("success");
    }, 400);
  };

  // Real Peek: highlights FRONT element without removal
  const handlePeek = () => {
    if (queue.length === 0) {
      setStatus("QUEUE EMPTY: No element at FRONT to peek.");
      setStatusType("error");
      return;
    }
    const frontVal = queue[0];
    setPeekActive(true);
    setStatus(`PEEK → Current FRONT element is "${frontVal}" at index 0 (Queue remains unchanged).`);
    setStatusType("info");
    const newStep = {
      op: "PEEK",
      val: frontVal,
      desc: `PEEK() → Inspected front element "${frontVal}" without modification.`
    };
    setStepHistory((hist) => [...hist, newStep]);
  };

  // Reset Queue
  const handleReset = () => {
    setQueue([10, 20, 30]);
    setInputVal("40");
    setAnimType(null);
    setAnimVal(null);
    setPeekActive(false);
    setStatus("Queue reset to default state [10, 20, 30].");
    setStatusType("info");
    setStepHistory([{ op: "INIT", val: "30", desc: "Reset queue to [10, 20, 30]" }]);
    setIsPlaying(false);
    if (playTimerRef.current) clearInterval(playTimerRef.current);
  };

  // Auto demo playback
  const demoOps = [
    { type: "enqueue", val: "40" },
    { type: "enqueue", val: "50" },
    { type: "peek" },
    { type: "dequeue" },
    { type: "enqueue", val: "60" },
    { type: "dequeue" },
    { type: "dequeue" },
  ];
  const [demoIdx, setDemoIdx] = useState(0);

  const stepNextDemo = () => {
    if (demoIdx >= demoOps.length) {
      setIsPlaying(false);
      return;
    }
    const action = demoOps[demoIdx];
    if (action.type === "enqueue") handleEnqueue(action.val);
    else if (action.type === "dequeue") handleDequeue();
    else if (action.type === "peek") handlePeek();
    setDemoIdx((d) => d + 1);
  };

  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = setInterval(() => {
        setDemoIdx((d) => {
          if (d >= demoOps.length) {
            setIsPlaying(false);
            clearInterval(playTimerRef.current);
            return 0;
          }
          const action = demoOps[d];
          if (action.type === "enqueue") handleEnqueue(action.val);
          else if (action.type === "dequeue") handleDequeue();
          else if (action.type === "peek") handlePeek();
          return d + 1;
        });
      }, 1200);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying]);

  return (
    <EditorialCard className="mb-6 overflow-hidden">
      {/* Visualizer Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 block mb-0.5">
            INTERACTIVE ALGORITHM LAB
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono flex items-center gap-2">
            <span>Simple Queue — Live Visualizer</span>
            <span className="text-xs font-mono font-normal text-slate-500">
              (FIFO Principle)
            </span>
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-500 font-medium">
            Capacity:
          </span>
          <span
            className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded border ${
              queue.length >= MAX
                ? "bg-red-50 text-red-700 border-red-300"
                : queue.length === 0
                ? "bg-amber-50 text-amber-800 border-amber-300"
                : "bg-blue-50 text-blue-700 border-blue-200"
            }`}
          >
            {queue.length} / {MAX}
          </span>
        </div>
      </div>

      {/* Main Visualizer Area — Linear FIFO representation with FRONT & REAR pointers */}
      <div className="p-4 sm:p-6 bg-slate-50/70 rounded-xl border border-slate-200 mb-5">
        <div className="flex items-center justify-between text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider mb-4">
          <div className="flex items-center gap-1.5 text-blue-700">
            <span>◀ DEQUEUE END</span>
            <span className="text-slate-400 font-normal">(EXIT)</span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-700">
            <span className="text-slate-400 font-normal">(ENTRY)</span>
            <span>ENQUEUE END ▶</span>
          </div>
        </div>

        {/* Pointer Alignment Row (Top Indicators) */}
        <div className="w-full overflow-x-auto pb-2">
          <div className="flex items-end gap-2 sm:gap-3 min-w-[340px] h-9 mb-1">
            {Array.from({ length: MAX }).map((_, idx) => {
              const isFront = idx === 0 && queue.length > 0;
              const isRear = idx === queue.length - 1 && queue.length > 0;
              return (
                <div key={idx} className="flex-1 flex flex-col items-center justify-end">
                  {isFront && isRear ? (
                    <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-100 border border-blue-300 px-1.5 py-0.5 rounded animate-pulse">
                      FRONT = REAR ↓
                    </span>
                  ) : isFront ? (
                    <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-100 border border-blue-300 px-1.5 py-0.5 rounded">
                      FRONT ↓
                    </span>
                  ) : isRear ? (
                    <span className="text-[10px] font-mono font-bold text-slate-800 bg-slate-200 border border-slate-300 px-1.5 py-0.5 rounded">
                      REAR ↓
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Queue Cells Horizontal Slot Container */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-[340px] p-2.5 bg-white border border-slate-300 rounded-xl shadow-inner">
            {Array.from({ length: MAX }).map((_, idx) => {
              const hasItem = idx < queue.length;
              const val = queue[idx];
              const isFront = idx === 0 && hasItem;
              const isRear = idx === queue.length - 1 && hasItem;
              const isPeeked = isFront && peekActive;
              const isEnqueuing = animType === "enqueue" && isRear;
              const isDequeuing = animType === "dequeue" && idx === 0;

              return (
                <div
                  key={idx}
                  className={`flex-1 h-12 sm:h-14 rounded-lg border flex flex-col items-center justify-center font-mono font-bold text-sm sm:text-base transition-all duration-200 ${
                    isPeeked
                      ? "bg-amber-100 border-amber-500 text-amber-950 ring-2 ring-amber-400 scale-105"
                      : isDequeuing
                      ? "bg-red-50 border-red-400 text-red-700 scale-95 opacity-50"
                      : isEnqueuing
                      ? "bg-emerald-50 border-emerald-500 text-emerald-900 scale-105"
                      : isFront
                      ? "bg-blue-50 border-blue-600 text-blue-900 ring-1 ring-blue-400"
                      : hasItem
                      ? "bg-white border-slate-300 text-slate-900 shadow-2xs"
                      : "bg-slate-50/70 border-dashed border-slate-300 text-slate-400"
                  }`}
                >
                  <span className="text-xs sm:text-sm font-extrabold">
                    {hasItem ? val : "—"}
                  </span>
                  <span className="text-[9px] font-normal text-slate-400">
                    [{idx}]
                  </span>
                </div>
              );
            })}
          </div>

          {/* Subtitle Labels Row */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mt-2 min-w-[340px]">
            <span>Index 0 (Front)</span>
            <span>FIFO Pipeline Order</span>
            <span>Index {MAX - 1} (Rear limit)</span>
          </div>
        </div>
      </div>

      {/* Control Actions & Status Alert */}
      <div className="space-y-3">
        {/* Operation Controls */}
        <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
          <div className="flex gap-2 flex-1">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleEnqueue()}
              placeholder="Value"
              maxLength={6}
              className="w-28 sm:w-32 px-3 py-2 text-xs sm:text-sm font-mono font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
            />
            <button
              type="button"
              onClick={() => handleEnqueue()}
              disabled={animType !== null || queue.length >= MAX}
              className="flex-1 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-40 disabled:hover:bg-blue-700 text-white font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              + Enqueue({inputVal || "x"})
            </button>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleDequeue}
              disabled={animType !== null || queue.length === 0}
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-red-50 hover:text-red-700 hover:border-red-300 border border-slate-200 disabled:opacity-40 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              - Dequeue()
            </button>
            <button
              type="button"
              onClick={handlePeek}
              disabled={animType !== null || queue.length === 0}
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-amber-50 hover:text-amber-800 hover:border-amber-300 border border-slate-200 disabled:opacity-40 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              ⊙ Peek()
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-mono text-xs font-bold transition-all shadow-2xs cursor-pointer"
            >
              ↻ Reset
            </button>
          </div>
        </div>

        {/* State Status Banner */}
        <div
          className={`p-3 rounded-lg border text-xs sm:text-sm font-mono leading-relaxed transition-all ${
            statusType === "error"
              ? "bg-red-50 border-red-300 text-red-900"
              : statusType === "success"
              ? "bg-emerald-50 border-emerald-300 text-emerald-900"
              : statusType === "warning"
              ? "bg-amber-50 border-amber-300 text-amber-900"
              : "bg-blue-50/70 border-blue-200 text-blue-950"
          }`}
        >
          <span className="font-bold mr-1.5">
            {statusType === "error" ? "⚠" : statusType === "success" ? "✓" : "ℹ"}
          </span>
          <span>{status}</span>
        </div>

        {/* Step Navigation & Demo Automation */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-mono font-semibold text-slate-600">
            Step {stepHistory.length} · {stepHistory[stepHistory.length - 1].op}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={stepNextDemo}
              disabled={isPlaying}
              className="px-2.5 py-1 text-xs font-mono font-bold bg-white border border-slate-200 rounded hover:bg-slate-50 text-slate-700 cursor-pointer shadow-2xs"
            >
              Next Demo Step →
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className={`px-3 py-1 text-xs font-mono font-bold rounded border shadow-2xs cursor-pointer ${
                isPlaying
                  ? "bg-amber-600 text-white border-amber-700"
                  : "bg-slate-900 text-white border-slate-900 hover:bg-black"
              }`}
            >
              {isPlaying ? "⏸ Pause" : "▶ Auto Demo"}
            </button>
          </div>
        </div>
      </div>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   2. CIRCULAR QUEUE VISUALIZER
   (Modular arithmetic wrap-around demonstration)
───────────────────────────────────────── */

function CircularQueueVisualizer() {
  const SIZE = 6;
  const [arr, setArr] = useState([10, 20, 30, null, null, null]);
  const [front, setFront] = useState(0);
  const [rear, setRear] = useState(2);
  const [count, setCount] = useState(3);
  const [status, setStatus] = useState("Circular Queue with 3 elements. Rear wraps around using (rear + 1) % SIZE.");
  const counterRef = useRef(40);

  function enqueue() {
    if (count === SIZE) {
      setStatus(`⚠️ Circular Queue FULL! count == ${SIZE}. Cannot enqueue.`);
      return;
    }
    const val = counterRef.current;
    counterRef.current += 10;
    const newRear = (rear + 1) % SIZE;
    const newFront = front === -1 ? 0 : front;
    const newArr = [...arr];
    newArr[newRear] = val;
    setArr(newArr);
    setFront(newFront);
    setRear(newRear);
    setCount((c) => c + 1);
    setStatus(`✅ Enqueued ${val} at index ${newRear} → rear = (${rear} + 1) % ${SIZE} = ${newRear}`);
  }

  function dequeue() {
    if (count === 0) {
      setStatus("⚠️ Circular Queue EMPTY! Cannot dequeue.");
      return;
    }
    const val = arr[front];
    const newArr = [...arr];
    newArr[front] = null;
    let newFront = front;
    let newRear = rear;
    if (count === 1) {
      newFront = -1;
      newRear = -1;
    } else {
      newFront = (front + 1) % SIZE;
    }
    setArr(newArr);
    setFront(newFront);
    setRear(newRear);
    setCount((c) => c - 1);
    setStatus(`✅ Dequeued ${val} from front index ${front} → front = (${front} + 1) % ${SIZE} = ${newFront}`);
  }

  function reset() {
    setArr([10, 20, 30, null, null, null]);
    setFront(0);
    setRear(2);
    setCount(3);
    counterRef.current = 40;
    setStatus("Circular Queue reset to default [10, 20, 30, null, null, null].");
  }

  // SVG Ring Layout Dimensions
  const radius = 80;
  const cx = 110;
  const cy = 110;

  return (
    <EditorialCard className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 block mb-0.5">
            MODULAR RING ARCHITECTURE
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Interactive Circular Queue (Wrap-Around)
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded border border-blue-200 bg-blue-50 text-blue-700">
            Occupied: {count} / {SIZE}
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center p-4 sm:p-6 bg-slate-50/70 rounded-xl border border-slate-200 mb-4">
        {/* Ring SVG Display */}
        <svg viewBox="0 0 220 220" className="w-[180px] h-[180px] sm:w-[210px] sm:h-[210px] shrink-0">
          {/* Ring Guide Path */}
          <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#e2e8f0" strokeWidth="6" strokeDasharray="4 4" />
          
          {arr.map((val, i) => {
            const angle = (i / SIZE) * 2 * Math.PI - Math.PI / 2;
            const x = cx + radius * Math.cos(angle);
            const y = cy + radius * Math.sin(angle);
            const isFront = i === front && count > 0;
            const isRear = i === rear && count > 0;
            const filled = val !== null;

            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={y}
                  r={20}
                  fill={isFront && isRear ? "#eff6ff" : isFront ? "#eff6ff" : filled ? "#ffffff" : "#f8fafc"}
                  stroke={
                    isFront && isRear
                      ? "#1d4ed8"
                      : isFront
                      ? "#2563eb"
                      : isRear
                      ? "#475569"
                      : filled
                      ? "#94a3b8"
                      : "#cbd5e1"
                  }
                  strokeWidth={isFront || isRear ? 3 : 1.5}
                />
                <text
                  x={x}
                  y={y + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={filled ? "#0f172a" : "#94a3b8"}
                  fontSize={filled ? 12 : 10}
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {val ?? i}
                </text>
                {/* Front & Rear badges */}
                {isFront && (
                  <text
                    x={x}
                    y={y + 30}
                    textAnchor="middle"
                    fill="#1d4ed8"
                    fontSize={10}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    F[{i}]
                  </text>
                )}
                {isRear && !isFront && (
                  <text
                    x={x}
                    y={y + 30}
                    textAnchor="middle"
                    fill="#475569"
                    fontSize={10}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    R[{i}]
                  </text>
                )}
              </g>
            );
          })}

          <text x={cx} y={cy - 6} textAnchor="middle" fill="#475569" fontSize={11} fontFamily="monospace" fontWeight="bold">
            SIZE = {SIZE}
          </text>
          <text x={cx} y={cy + 10} textAnchor="middle" fill="#64748b" fontSize={10} fontFamily="monospace">
            count = {count}
          </text>
        </svg>

        {/* Circular Queue Controls & Formula Details */}
        <div className="flex-1 space-y-3 w-full">
          <div className="flex gap-2 flex-wrap">
            <button
              type="button"
              onClick={enqueue}
              disabled={count === SIZE}
              className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white rounded-lg font-mono text-xs font-bold cursor-pointer transition shadow-2xs"
            >
              + Enqueue
            </button>
            <button
              type="button"
              onClick={dequeue}
              disabled={count === 0}
              className="px-3.5 py-1.5 bg-white hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-200 disabled:opacity-40 rounded-lg font-mono text-xs font-bold cursor-pointer transition shadow-2xs"
            >
              - Dequeue
            </button>
            <button
              type="button"
              onClick={reset}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg font-mono text-xs font-bold cursor-pointer transition shadow-2xs"
            >
              ↻ Reset
            </button>
          </div>

          <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-800">
            {status}
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-600">
            <div className="p-2 bg-white rounded border border-slate-200">
              <span className="text-blue-700 font-bold">Front index:</span> {front}
            </div>
            <div className="p-2 bg-white rounded border border-slate-200">
              <span className="text-slate-800 font-bold">Rear index:</span> {rear}
            </div>
          </div>

          <p className="text-[11px] text-slate-500 font-mono">
            Modular wrap formula: <code>rear = (rear + 1) % {SIZE}</code>
          </p>
        </div>
      </div>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   3. LINKED-LIST QUEUE VISUALIZER
───────────────────────────────────────── */

function LinkedListQueueVisualizer() {
  const [nodes, setNodes] = useState([10, 20, 30]);
  const [inputVal, setInputVal] = useState("40");
  const [msg, setMsg] = useState("Linked List Queue: FRONT deletes at head; REAR inserts at tail.");

  const handleEnqueue = () => {
    const val = inputVal.trim();
    if (!val) return;
    setNodes((prev) => [...prev, val]);
    setMsg(`Enqueued node "${val}" at tail (REAR pointer updated).`);
    setInputVal(String((parseInt(val, 10) || 40) + 10));
  };

  const handleDequeue = () => {
    if (nodes.length === 0) {
      setMsg("UNDERFLOW: Queue is empty. Nothing to dequeue.");
      return;
    }
    const removed = nodes[0];
    setNodes((prev) => prev.slice(1));
    setMsg(`Dequeued head node "${removed}" (FRONT pointer advanced).`);
  };

  return (
    <EditorialCard className="mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 mb-4 border-b border-slate-100">
        <div>
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 block mb-0.5">
            NODE & POINTER REPRESENTATION
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-mono">
            Linked-List-Based Queue
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-20 px-2 py-1 text-xs font-mono font-semibold bg-white border border-slate-300 rounded"
            placeholder="Val"
          />
          <button
            type="button"
            onClick={handleEnqueue}
            className="px-3 py-1 bg-blue-700 hover:bg-blue-800 text-white rounded font-mono text-xs font-bold cursor-pointer"
          >
            + Enqueue
          </button>
          <button
            type="button"
            onClick={handleDequeue}
            disabled={nodes.length === 0}
            className="px-3 py-1 bg-white hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-200 rounded font-mono text-xs font-bold cursor-pointer disabled:opacity-40"
          >
            - Dequeue
          </button>
          <button
            type="button"
            onClick={() => setNodes([10, 20, 30])}
            className="px-2.5 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded font-mono text-xs font-bold cursor-pointer"
          >
            ↻
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-6 bg-slate-50/70 rounded-xl border border-slate-200 overflow-x-auto">
        <div className="flex items-center gap-2.5 min-w-max">
          {nodes.length === 0 ? (
            <div className="text-slate-400 font-mono text-xs font-bold">
              FRONT = REAR = NULL (Empty Queue)
            </div>
          ) : (
            nodes.map((val, idx) => {
              const isFront = idx === 0;
              const isRear = idx === nodes.length - 1;
              return (
                <div key={idx} className="flex items-center gap-2">
                  <div className="flex flex-col items-center">
                    {/* Node Pointer Label */}
                    <div className="h-5 text-[10px] font-mono font-bold">
                      {isFront && isRear ? (
                        <span className="text-blue-700">FRONT / REAR</span>
                      ) : isFront ? (
                        <span className="text-blue-700">FRONT</span>
                      ) : isRear ? (
                        <span className="text-slate-800">REAR</span>
                      ) : null}
                    </div>

                    {/* Node Box */}
                    <div className="flex rounded-lg border border-slate-300 bg-white shadow-2xs overflow-hidden">
                      <div className="px-3 py-2 font-mono text-sm font-extrabold text-slate-900 border-r border-slate-200 bg-slate-50/50">
                        {val}
                      </div>
                      <div className="px-2.5 py-2 font-mono text-[10px] font-semibold text-slate-500 bg-white flex items-center">
                        next
                      </div>
                    </div>
                  </div>
                  <span className="text-slate-400 font-mono text-sm font-bold pt-4">
                    →
                  </span>
                </div>
              );
            })
          )}
          {nodes.length > 0 && (
            <div className="pt-4">
              <span className="px-2 py-1 rounded border border-dashed border-slate-300 text-slate-400 font-mono text-xs font-bold bg-white">
                NULL
              </span>
            </div>
          )}
        </div>
      </div>
      <p className="text-xs font-mono text-slate-600 mt-3">{msg}</p>
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   4. MCQ QUIZ COMPONENT (10 QUESTIONS PRESERVED)
───────────────────────────────────────── */

const QUEUE_QUIZ_QUESTIONS = [
  {
    q: "What does FIFO stand for in Queue data structure?",
    options: [
      "First In First Out",
      "Fast Input Fast Output",
      "First Index First Order",
      "Full Input Full Output",
    ],
    answer: 0,
    explanation:
      "FIFO = First In, First Out. The element inserted first is the first one to be removed — just like a real-world checkout line.",
  },
  {
    q: "What is the formula for rear pointer in a circular queue of size N?",
    options: [
      "rear = rear + 1",
      "rear = (rear + 1) % N",
      "rear = rear % N + 1",
      "rear = (rear - 1) % N",
    ],
    answer: 1,
    explanation:
      "rear = (rear + 1) % N guarantees wrap-around. When rear reaches N-1, the next position wraps back to 0, solving false overflow.",
  },
  {
    q: "Which operation removes an element from the Front of a queue?",
    options: ["Enqueue", "Push", "Dequeue", "Pop"],
    answer: 2,
    explanation:
      "Dequeue removes from Front (FIFO). Enqueue adds to Rear. Push and Pop are Stack operations (LIFO).",
  },
  {
    q: "What is the time complexity of Enqueue and Dequeue in a simple queue?",
    options: ["O(n) and O(1)", "O(1) and O(n)", "O(1) and O(1)", "O(n) and O(n)"],
    answer: 2,
    explanation:
      "Both Enqueue (append at rear) and Dequeue (delete from front) execute in strict O(1) constant time with front and rear pointers.",
  },
  {
    q: "Which type of queue allows insertion and deletion from both ends?",
    options: [
      "Circular Queue",
      "Priority Queue",
      "Double Ended Queue (Deque)",
      "Simple Queue",
    ],
    answer: 2,
    explanation:
      "Deque (Double Ended Queue) supports insertFront, insertRear, deleteFront, and deleteRear — all in O(1) time.",
  },
  {
    q: "In a Priority Queue implemented with a Max Heap, what is the time complexity of insertion?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 1,
    explanation:
      "Insertion in a Max Heap requires heapify-up (bubble up) along tree height, taking logarithmic O(log n) time.",
  },
  {
    q: "Which problem does Circular Queue solve that Simple Queue cannot?",
    options: [
      "Priority ordering",
      "Double-ended access",
      "False overflow / memory waste",
      "Sorting elements",
    ],
    answer: 2,
    explanation:
      "In a simple array queue, dequeued front slots are permanently stranded. Circular Queue reuses those positions by wrapping pointers around.",
  },
  {
    q: "std::priority_queue in C++ implements which type by default?",
    options: [
      "Min Heap",
      "Max Heap",
      "Sorted Array",
      "Balanced BST",
    ],
    answer: 1,
    explanation:
      "C++ std::priority_queue defaults to a Max Heap. For Min Heap use: priority_queue<int, vector<int>, greater<int>>.",
  },
  {
    q: "BFS (Breadth First Search) uses which data structure?",
    options: ["Stack", "Priority Queue", "Queue", "Deque"],
    answer: 2,
    explanation:
      "BFS visits graph nodes level by level using a Queue (FIFO). Neighbors are enqueued and dequeued sequentially in arrival order.",
  },
  {
    q: "When implementing a Queue using two Stacks, Method 2 (make dequeue costly) has which complexity?",
    options: [
      "Enqueue O(1), Dequeue O(1)",
      "Enqueue O(n), Dequeue O(1)",
      "Enqueue O(1), Dequeue O(n)",
      "Enqueue O(n), Dequeue O(n)",
    ],
    answer: 2,
    explanation:
      "Method 2 pushes to s1 in O(1). Dequeue transfers all items from s1 to s2 (when s2 is empty) then pops — amortized O(1) with O(n) worst case.",
  },
];

function QueueQuiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = QUEUE_QUIZ_QUESTIONS[current];

  const choose = (idx) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    setSelected(null);
    if (current + 1 < QUEUE_QUIZ_QUESTIONS.length) {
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
    const pct = Math.round((score / QUEUE_QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="text-center py-8 bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
        <div className="text-5xl mb-3">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-2 font-mono">
          Quiz Complete!
        </h3>
        <p className="text-4xl font-extrabold text-blue-700 mb-2 font-mono">{pct}%</p>
        <p className="text-slate-600 mb-6 text-sm">
          {score} out of {QUEUE_QUIZ_QUESTIONS.length} questions answered correctly
        </p>
        <button
          type="button"
          onClick={restart}
          className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-2.5 rounded-lg font-mono font-bold text-sm transition-colors cursor-pointer shadow-2xs"
        >
          Restart Quiz ↻
        </button>
      </div>
    );
  }

  return (
    <EditorialCard>
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex-1 bg-slate-100 rounded-full h-2 overflow-hidden">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / QUEUE_QUIZ_QUESTIONS.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-mono font-semibold text-slate-500 whitespace-nowrap">
          {current + 1} / {QUEUE_QUIZ_QUESTIONS.length}
        </span>
      </div>

      <span className="text-[11px] font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
        Question {current + 1}
      </span>
      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-4 leading-snug">
        {q.q}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
        {q.options.map((opt, i) => {
          let style = "bg-white border-slate-200 text-slate-800 hover:bg-slate-50 hover:border-slate-300";
          if (selected !== null) {
            if (i === q.answer) {
              style = "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold ring-2 ring-emerald-300";
            } else if (i === selected) {
              style = "bg-red-50 border-red-400 text-red-900 ring-2 ring-red-300";
            } else {
              style = "bg-slate-50 border-slate-200 text-slate-400 opacity-60";
            }
          }
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(i)}
              disabled={selected !== null}
              className={`p-3 rounded-lg text-left transition-all border text-xs sm:text-sm font-medium flex items-start gap-2.5 shadow-2xs ${style} ${
                selected === null ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span className="font-mono text-slate-500 font-bold shrink-0">
                {["A", "B", "C", "D"][i]}.
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70 mb-4 text-xs sm:text-sm leading-relaxed">
          <p className="font-bold mb-1">
            {selected === q.answer ? (
              <span className="text-emerald-700">✓ Correct!</span>
            ) : (
              <span className="text-red-700">✗ Incorrect.</span>
            )}
          </p>
          <p className="text-slate-700">{q.explanation}</p>
        </div>
      )}

      {selected !== null && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
            className="bg-blue-700 hover:bg-blue-800 text-white px-5 py-2 rounded-lg font-mono font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-2xs"
          >
            {current + 1 < QUEUE_QUIZ_QUESTIONS.length ? "Next Question →" : "See Results"}
          </button>
        </div>
      )}
    </EditorialCard>
  );
}

/* ─────────────────────────────────────────
   5. PRESERVED INTERVIEW & LEETCODE DATA
───────────────────────────────────────── */

const QUEUE_INTERVIEW_QUESTIONS = [
  ["01", "Explain FIFO vs LIFO — When would you use each in system design?", null],
  ["02", "What is false overflow in a simple queue? How does circular queue resolve it?", null],
  ["03", "Implement a Queue using Two Stacks — Discuss Method 1 vs Method 2", "implement-queue-using-stacks"],
  ["04", "What is a Deque? Explain Input-Restricted and Output-Restricted variants", "design-circular-deque"],
  ["05", "Explain Priority Queue mechanics — Why is a Binary Heap the ideal backing store?", null],
  ["06", "Time and space complexity of heap-based priority queue operations", null],
  ["07", "How does BFS differ from DFS in terms of memory and data structures used?", null],
  ["08", "Design a Circular Queue with enqueue, dequeue, isEmpty, and isFull operations", "design-circular-queue"],
  ["09", "Sliding Window Maximum implementation using a Monotonic Deque in O(n)", "sliding-window-maximum"],
  ["10", "Compare std::queue, std::deque, and std::priority_queue in C++ STL", null],
];

const QUEUE_LEETCODE_PROBLEMS = [
  { num: 232,  title: "Implement Queue using Stacks",             diff: "Easy",   tag: "Queue / Stack",   slug: "implement-queue-using-stacks" },
  { num: 225,  title: "Implement Stack using Queues",             diff: "Easy",   tag: "Stack / Queue",   slug: "implement-stack-using-queues" },
  { num: 933,  title: "Number of Recent Calls",                   diff: "Easy",   tag: "Queue / Sliding", slug: "number-of-recent-calls" },
  { num: 622,  title: "Design Circular Queue",                    diff: "Medium", tag: "Design / Array",  slug: "design-circular-queue" },
  { num: 641,  title: "Design Circular Deque",                    diff: "Medium", tag: "Design / Deque",  slug: "design-circular-deque" },
  { num: 994,  title: "Rotting Oranges",                          diff: "Medium", tag: "BFS / Matrix",    slug: "rotting-oranges" },
  { num: 542,  title: "01 Matrix",                                diff: "Medium", tag: "BFS / Queue",     slug: "01-matrix" },
  { num: 239,  title: "Sliding Window Maximum",                   diff: "Hard",   tag: "Monotonic Deque", slug: "sliding-window-maximum" },
  { num: 1670, title: "Design Front Middle Back Queue",           diff: "Medium", tag: "Design / Deque",  slug: "design-front-middle-back-queue" },
  { num: 103,  title: "Binary Tree Zigzag Level Order Traversal", diff: "Medium", tag: "BFS / Tree",     slug: "binary-tree-zigzag-level-order-traversal" },
];

const QUEUE_REVISION_DATA = [
  "Queue follows FIFO (First In, First Out) ordering strictly: Enqueue at Rear, Dequeue from Front.",
  "Simple Queue executes Enqueue and Dequeue in O(1) time but suffers from false overflow in fixed arrays.",
  "Circular Queue uses modular arithmetic rear = (rear + 1) % SIZE to recycle freed front array slots.",
  "Circular Queue is full when (rear + 1) % SIZE == front (or when count == SIZE).",
  "Deque (Double Ended Queue) supports O(1) insertFront, insertRear, deleteFront, deleteRear.",
  "Priority Queue dequeues elements based on numerical priority, backed by Binary Heap (O(log n) insert/extract).",
  "std::queue provides push, pop, front, back, size. std::priority_queue is Max Heap by default in C++.",
  "Queue using 2 Stacks: Method 2 (lazy transfer from s1 to s2 on dequeue) is preferred in practice.",
  "Breadth-First Search (BFS) strictly relies on a FIFO queue to discover graph nodes level by level.",
  "Key LeetCode patterns: Multi-source BFS (994, 542), Monotonic Deque (239), and Design (622, 641, 232)."
];

const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Types", "#types"],
  ["Simple Queue", "#simple-queue"],
  ["Circular Queue", "#circular-queue"],
  ["Deque", "#deque"],
  ["Priority Queue", "#priority-queue"],
  ["Queue via Stacks", "#queue-stacks"],
  ["Complexity", "#complexity"],
  ["Applications", "#applications"],
  ["Quiz", "#quiz"],
  ["Interview Qs", "#interview"],
  ["LeetCode", "#leetcode"],
];

const QUEUE_ALGO_STEPS = [
  { num: "01", title: "Enqueue Operation (Insert at Rear)", desc: "Check isFull(). If not full, advance rear index (rear = rear + 1 or circular (rear + 1) % MAX) and store value at arr[rear]." },
  { num: "02", title: "Dequeue Operation (Remove from Front)", desc: "Check isEmpty(). If not empty, read value at arr[front] and advance front pointer to next element." },
  { num: "03", title: "Peek / Front Inspection", desc: "Inspect element residing at arr[front] in O(1) time without modifying queue contents or pointer states." },
  { num: "04", title: "FIFO Pointer Synchronization", desc: "Front pointer marks the earliest unserved arrival; Rear marks the most recent addition. Element order remains invariant." }
];

const QUEUE_COMPLEXITY = [
  { label: "ENQUEUE", value: "O(1)", note: "Constant time append at rear" },
  { label: "DEQUEUE", value: "O(1)", note: "Constant time removal from front" },
  { label: "PEEK / FRONT", value: "O(1)", note: "Inspect front without removal" },
  { label: "SPACE", value: "O(n)", note: "Linear memory for n items" },
];

/* ── PRESERVED CODE STRINGS ── */

const CODE_SIMPLE_C = `#include <stdio.h>
#include <stdlib.h>

#define MAX 5

typedef struct {
    int arr[MAX];
    int front;
    int rear;
} Queue;

void initQueue(Queue *q) {
    q->front = -1;
    q->rear = -1;
}

int isEmpty(Queue *q) {
    return (q->front == -1);
}

int isFull(Queue *q) {
    return (q->rear == MAX - 1);
}

void enqueue(Queue *q, int data) {
    if (isFull(q)) {
        printf("Queue Overflow! Cannot enqueue %d\\n", data);
        return;
    }
    if (isEmpty(q)) {
        q->front = 0;
    }
    q->arr[++q->rear] = data;
    printf("Enqueued: %d\\n", data);
}

int dequeue(Queue *q) {
    if (isEmpty(q)) {
        printf("Queue Underflow! Queue is empty.\\n");
        return -1;
    }
    int val = q->arr[q->front];
    if (q->front == q->rear) {
        q->front = -1;
        q->rear = -1;
    } else {
        q->front++;
    }
    printf("Dequeued: %d\\n", val);
    return val;
}

int peek(Queue *q) {
    if (isEmpty(q)) {
        printf("Queue is empty.\\n");
        return -1;
    }
    return q->arr[q->front];
}

int main() {
    Queue q;
    initQueue(&q);

    enqueue(&q, 10);
    enqueue(&q, 20);
    enqueue(&q, 30);

    printf("Front: %d\\n", peek(&q)); // 10
    dequeue(&q);                      // 10
    dequeue(&q);                      // 20
    return 0;
}`;

const CODE_LL_C = `#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

typedef struct {
    Node *front;
    Node *rear;
    int size;
} Queue;

void initQueue(Queue *q) {
    q->front = NULL;
    q->rear = NULL;
    q->size = 0;
}

void enqueue(Queue *q, int data) {
    Node *newNode = (Node *)malloc(sizeof(Node));
    if (!newNode) return;
    newNode->data = data;
    newNode->next = NULL;

    if (q->rear == NULL) {
        q->front = q->rear = newNode;
    } else {
        q->rear->next = newNode;
        q->rear = newNode;
    }
    q->size++;
    printf("Enqueued: %d\\n", data);
}

int dequeue(Queue *q) {
    if (q->front == NULL) {
        printf("Queue Underflow!\\n");
        return -1;
    }
    Node *temp = q->front;
    int val = temp->data;
    q->front = q->front->next;

    if (q->front == NULL) {
        q->rear = NULL;
    }
    free(temp);
    q->size--;
    printf("Dequeued: %d\\n", val);
    return val;
}

int peek(Queue *q) {
    return q->front ? q->front->data : -1;
}

int main() {
    Queue q;
    initQueue(&q);

    enqueue(&q, 10);
    enqueue(&q, 20);
    enqueue(&q, 30);

    dequeue(&q); // 10
    printf("Peek: %d\\n", peek(&q)); // 20
    return 0;
}`;

const CODE_STD_QUEUE_CPP = `#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> q;

    // Enqueue
    q.push(10);
    q.push(20);
    q.push(30);

    cout << "Front: " << q.front() << endl; // 10
    cout << "Rear:  " << q.back()  << endl; // 30
    cout << "Size:  " << q.size()  << endl; // 3

    // Dequeue
    q.pop(); // Removes 10
    cout << "After pop, Front: " << q.front() << endl; // 20
    cout << "Is empty: " << (q.empty() ? "Yes" : "No") << endl;

    return 0;
}`;

const CODE_CIRCULAR_C = `#include <stdio.h>
#define SIZE 5

typedef struct {
    int arr[SIZE];
    int front;
    int rear;
    int count;
} CircularQueue;

void initQueue(CircularQueue *q) {
    q->front = 0;
    q->rear = 0;
    q->count = 0;
}

int isEmpty(CircularQueue *q) { return (q->count == 0); }
int isFull(CircularQueue *q)  { return (q->count == SIZE); }

void enqueue(CircularQueue *q, int data) {
    if (isFull(q)) {
        printf("Queue FULL!\\n");
        return;
    }
    q->arr[q->rear] = data;
    q->rear = (q->rear + 1) % SIZE;  // Wrap around
    q->count++;
    printf("Enqueued: %d\\n", data);
}

int dequeue(CircularQueue *q) {
    if (isEmpty(q)) {
        printf("Queue EMPTY!\\n");
        return -1;
    }
    int val = q->arr[q->front];
    q->front = (q->front + 1) % SIZE;  // Wrap around
    q->count--;
    printf("Dequeued: %d\\n", val);
    return val;
}

int main() {
    CircularQueue cq;
    initQueue(&cq);

    enqueue(&cq, 10);
    enqueue(&cq, 20);
    enqueue(&cq, 30);
    enqueue(&cq, 40);
    enqueue(&cq, 50);

    dequeue(&cq);     // Removes 10
    enqueue(&cq, 60); // 60 fills slot 0 through wrap-around!
    return 0;
}`;

const CODE_CIRCULAR_CPP = `#include <iostream>
using namespace std;

class CircularQueue {
    int *arr;
    int front, rear, count, size;
public:
    CircularQueue(int sz) : size(sz), front(0), rear(0), count(0) {
        arr = new int[sz];
    }
    ~CircularQueue() { delete[] arr; }

    bool isEmpty() { return count == 0; }
    bool isFull()  { return count == size; }

    void enqueue(int val) {
        if (isFull()) { cout << "Full!\\n"; return; }
        arr[rear] = val;
        rear = (rear + 1) % size;
        count++;
    }

    int dequeue() {
        if (isEmpty()) { cout << "Empty!\\n"; return -1; }
        int val = arr[front];
        front = (front + 1) % size;
        count--;
        return val;
    }

    int peek() { return isEmpty() ? -1 : arr[front]; }
};

int main() {
    CircularQueue cq(5);
    cq.enqueue(10);
    cq.enqueue(20);
    cq.dequeue();
    cq.enqueue(30);
    cout << "Peek: " << cq.peek() << endl; // 20
    return 0;
}`;

const CODE_DEQUE_C = `#include <stdio.h>
#define MAX 10

typedef struct {
    int arr[MAX];
    int front;
    int rear;
    int size;
} Deque;

void initDeque(Deque *d) {
    d->front = -1;
    d->rear = 0;
    d->size = 0;
}

int isEmpty(Deque *d) { return d->size == 0; }
int isFull(Deque *d)  { return d->size == MAX; }

void insertFront(Deque *d, int val) {
    if (isFull(d)) { printf("Deque Full!\\n"); return; }
    if (isEmpty(d)) {
        d->front = d->rear = 0;
    } else if (d->front == 0) {
        d->front = MAX - 1; // Wrap around
    } else {
        d->front--;
    }
    d->arr[d->front] = val;
    d->size++;
}

void insertRear(Deque *d, int val) {
    if (isFull(d)) { printf("Deque Full!\\n"); return; }
    if (isEmpty(d)) {
        d->front = d->rear = 0;
    } else {
        d->rear = (d->rear + 1) % MAX;
    }
    d->arr[d->rear] = val;
    d->size++;
}

int deleteFront(Deque *d) {
    if (isEmpty(d)) return -1;
    int val = d->arr[d->front];
    d->size--;
    if (d->size == 0) {
        d->front = d->rear = -1;
    } else {
        d->front = (d->front + 1) % MAX;
    }
    return val;
}

int deleteRear(Deque *d) {
    if (isEmpty(d)) return -1;
    int val = d->arr[d->rear];
    d->size--;
    if (d->size == 0) {
        d->front = d->rear = -1;
    } else if (d->rear == 0) {
        d->rear = MAX - 1;
    } else {
        d->rear--;
    }
    return val;
}

int main() {
    Deque d;
    initDeque(&d);
    insertRear(&d, 10);
    insertRear(&d, 20);
    insertFront(&d, 5); // [5, 10, 20]
    printf("Front: %d\\n", d.arr[d.front]); // 5
    deleteRear(&d); // 20 removed
    return 0;
}`;

const CODE_DEQUE_CPP = `#include <iostream>
#include <deque>
#include <vector>
using namespace std;

int main() {
    deque<int> dq;

    dq.push_back(10);
    dq.push_back(20);
    dq.push_front(5);
    dq.push_front(1);  // [1, 5, 10, 20]

    cout << "Front: " << dq.front() << endl; // 1
    cout << "Back:  " << dq.back()  << endl; // 20

    dq.pop_front();    // [5, 10, 20]
    dq.pop_back();     // [5, 10]

    cout << "Remaining: ";
    for (int x : dq) cout << x << " "; // 5 10
    cout << endl;

    return 0;
}`;

const CODE_PQ_C = `#include <stdio.h>
#define MAX 100

typedef struct {
    int arr[MAX];
    int size;
} MaxHeap;

void initHeap(MaxHeap *h) { h->size = 0; }

void heapifyUp(MaxHeap *h, int idx) {
    int parent = (idx - 1) / 2;
    if (idx > 0 && h->arr[idx] > h->arr[parent]) {
        int tmp = h->arr[idx];
        h->arr[idx] = h->arr[parent];
        h->arr[parent] = tmp;
        heapifyUp(h, parent);
    }
}

void heapifyDown(MaxHeap *h, int idx) {
    int largest = idx;
    int left  = 2 * idx + 1;
    int right = 2 * idx + 2;

    if (left  < h->size && h->arr[left]  > h->arr[largest]) largest = left;
    if (right < h->size && h->arr[right] > h->arr[largest]) largest = right;

    if (largest != idx) {
        int tmp = h->arr[idx];
        h->arr[idx] = h->arr[largest];
        h->arr[largest] = tmp;
        heapifyDown(h, largest);
    }
}

void insert(MaxHeap *h, int val) {
    if (h->size == MAX) return;
    h->arr[h->size++] = val;
    heapifyUp(h, h->size - 1);
}

int extractMax(MaxHeap *h) {
    if (h->size == 0) return -1;
    int max = h->arr[0];
    h->arr[0] = h->arr[--h->size];
    heapifyDown(h, 0);
    return max;
}

int main() {
    MaxHeap h;
    initHeap(&h);
    insert(&h, 15);
    insert(&h, 30);
    insert(&h, 10);
    printf("Max: %d\\n", extractMax(&h)); // 30
    printf("Max: %d\\n", extractMax(&h)); // 15
    return 0;
}`;

const CODE_PQ_CPP = `#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    // Max Priority Queue by default
    priority_queue<int> maxPQ;
    maxPQ.push(15);
    maxPQ.push(30);
    maxPQ.push(10);
    cout << "Max Top: " << maxPQ.top() << endl; // 30

    // Min Priority Queue
    priority_queue<int, vector<int>, greater<int>> minPQ;
    minPQ.push(15);
    minPQ.push(30);
    minPQ.push(10);
    cout << "Min Top: " << minPQ.top() << endl; // 10

    return 0;
}`;

const CODE_STACK_QUEUE_C = `#include <stdio.h>
#define MAX 100

typedef struct {
    int arr[MAX];
    int top;
} Stack;

void initStack(Stack *s)      { s->top = -1; }
int  isEmpty(Stack *s)         { return s->top == -1; }
void push(Stack *s, int val)  { s->arr[++s->top] = val; }
int  pop(Stack *s)            { return s->arr[s->top--]; }

// METHOD 2: Dequeue Costly (Preferred in Practice)
typedef struct { Stack s1, s2; } QueueM2;

void initM2(QueueM2 *q) { initStack(&q->s1); initStack(&q->s2); }

void enqueue(QueueM2 *q, int val) {
    push(&q->s1, val);  // Always O(1) push to s1
}

int dequeue(QueueM2 *q) {
    if (isEmpty(&q->s1) && isEmpty(&q->s2)) return -1;
    // Lazy transfer: transfer only when s2 is empty
    if (isEmpty(&q->s2)) {
        while (!isEmpty(&q->s1))
            push(&q->s2, pop(&q->s1));
    }
    return pop(&q->s2);
}

int main() {
    QueueM2 q;
    initM2(&q);
    enqueue(&q, 10);
    enqueue(&q, 20);
    enqueue(&q, 30);
    printf("Dequeued: %d\\n", dequeue(&q)); // 10
    printf("Dequeued: %d\\n", dequeue(&q)); // 20
    return 0;
}`;

/* ─────────────────────────────────────────
   MAIN QUEUE PAGE COMPONENT
───────────────────────────────────────── */

export default function Queues() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>DATA STRUCTURES · LINEAR</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800 shadow-2xs">
              TOPIC · 06
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Queue Data Structure
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6 font-medium">
            A Queue is a linear data structure adhering strictly to the{" "}
            <span className="text-blue-700 font-bold">FIFO (First In, First Out)</span> operational discipline.
            Elements enter exclusively from the <span className="text-blue-700 font-bold">REAR</span> and depart
            from the <span className="text-blue-700 font-bold">FRONT</span>. It powers asynchronous message queues,
            operating system CPU schedulers, printer buffers, and breadth-first search traversals.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["Enqueue Operation", "O(1)", "green"],
              ["Dequeue Operation", "O(1)", "green"],
              ["Peek / Front", "O(1)", "cyan"],
              ["Auxiliary Space", "O(n)", "yellow"],
              ["Operational Order", "FIFO Discipline", "cyan"],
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

          {/* Jump To Navigation */}
          <div className="pt-6 border-t border-slate-200">
            <div className="text-slate-600 uppercase tracking-wider text-xs font-mono font-bold mb-3">
              JUMP TO:
            </div>
            <div className="flex flex-wrap items-center gap-2 max-w-full">
              {JUMP_LINKS.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="text-xs font-mono px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800 hover:border-blue-500 hover:text-blue-700 transition-colors shadow-2xs font-semibold"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* ── 1. DEFINITION & FIFO CONCEPT ── */}
        <Section id="overview">
          <SectionTitle marker="FOUNDATIONAL ARCHITECTURE">1. What is a Queue? (FIFO Discipline)</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            In a Queue, elements are inserted at one endpoint (the{" "}
            <span className="text-blue-700 font-bold">Rear</span>) and removed from the opposite endpoint (the{" "}
            <span className="text-blue-700 font-bold">Front</span>). It mirrors a physical service counter:
            the first customer to arrive is the first customer served. Random access to middle items is disallowed.
          </p>

          {/* FIFO Architectural Diagram */}
          <div className="p-5 sm:p-7 bg-white rounded-xl border border-slate-200 shadow-2xs mb-6">
            <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-4">
              FIFO Operational Architecture
            </div>
            <div className="flex flex-col items-center justify-center space-y-3 font-mono text-xs sm:text-sm">
              <div className="flex items-center gap-3 flex-wrap justify-center">
                <span className="px-3 py-1 bg-red-50 text-red-800 border border-red-200 rounded font-bold">
                  DEQUEUE (FRONT)
                </span>
                <span className="text-slate-400 font-bold">◀──────</span>
                <div className="flex items-center gap-1.5 border-2 border-slate-800 rounded-lg p-2 bg-slate-50 shadow-inner">
                  {[10, 20, 30, 40, 50].map((v, i) => (
                    <div
                      key={v}
                      className={`w-10 sm:w-12 h-10 sm:h-12 flex items-center justify-center rounded border font-bold text-xs sm:text-sm ${
                        i === 0
                          ? "bg-blue-50 border-blue-600 text-blue-900"
                          : i === 4
                          ? "bg-slate-200 border-slate-400 text-slate-900"
                          : "bg-white border-slate-300 text-slate-800"
                      }`}
                    >
                      {v}
                    </div>
                  ))}
                </div>
                <span className="text-slate-400 font-bold">──────◀</span>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-300 rounded font-bold">
                  ENQUEUE (REAR)
                </span>
              </div>
              <div className="flex justify-between w-full max-w-md text-[11px] font-mono text-slate-500 pt-1">
                <span>Front = [0] (removes 10)</span>
                <span>Rear = [4] (inserts at 5)</span>
              </div>
            </div>
          </div>

          {/* Key Terminology Reference */}
          <EditorialCard className="mb-6">
            <CardTitle>Core Terminology & Operations</CardTitle>
            <div className="w-full overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Term</th>
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Role & Action</th>
                    <th className="p-3 text-center font-bold font-mono text-emerald-800">Time</th>
                    <th className="p-3 text-center font-bold font-mono text-blue-800">Space</th>
                    <th className="p-3 text-left font-bold font-mono text-slate-700">Boundary Note</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Front", "Pointer/index addressing the first valid element", "—", "—", "Advances on Dequeue"],
                    ["Rear", "Pointer/index addressing the most recently added item", "—", "—", "Advances on Enqueue"],
                    ["enqueue(x)", "Inserts element x at the rear of the queue", "O(1)", "O(1)", "Overflow if capacity reached"],
                    ["dequeue()", "Removes and returns element from the front", "O(1)", "O(1)", "Underflow if queue empty"],
                    ["peek() / front()", "Inspects front item without deletion", "O(1)", "O(1)", "Returns sentinel if empty"],
                    ["isEmpty()", "Checks if queue contains zero elements", "O(1)", "O(1)", "front == -1 / head == NULL"],
                    ["isFull()", "Checks if bounded array capacity is exhausted", "O(1)", "O(1)", "rear == MAX - 1"],
                  ].map(([term, desc, time, space, note], idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/70">
                      <td className="p-3 font-mono font-bold text-blue-700">{term}</td>
                      <td className="p-3 text-slate-800 font-medium">{desc}</td>
                      <td className="p-3 text-center font-mono font-bold text-emerald-800">{time}</td>
                      <td className="p-3 text-center font-mono font-bold text-blue-800">{space}</td>
                      <td className="p-3 text-slate-600 text-xs font-mono">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>

          {/* Underflow & Overflow Alerts */}
          <div className="grid sm:grid-cols-2 gap-4">
            <NoteBox>
              <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-1 font-mono">
                ⚠️ Queue Overflow State
              </h4>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Occurs when attempting an <code className="font-bold font-mono">enqueue()</code> on a fixed-size queue
                where all slots are occupied (<code>rear == MAX - 1</code> in linear queues).
              </p>
            </NoteBox>
            <NoteBox>
              <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-1 font-mono">
                ⚠️ Queue Underflow State
              </h4>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                Occurs when attempting a <code className="font-bold font-mono">dequeue()</code> on an empty queue
                (<code>front == -1</code>). Software must check <code>isEmpty()</code> prior to extracting elements.
              </p>
            </NoteBox>
          </div>
        </Section>

        {/* ── 2. TYPES OVERVIEW ── */}
        <Section id="types">
          <SectionTitle marker="TAXONOMY">2. Major Types of Queues</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-6">
            {[
              {
                name: "Simple Queue",
                tag: "Linear FIFO",
                desc: "Basic FIFO queue. Enqueue at rear, dequeue from front. Prone to false overflow in plain array implementations.",
              },
              {
                name: "Circular Queue",
                tag: "Ring Buffer",
                desc: "Rear wraps around to front via modular arithmetic (rear + 1) % SIZE, recycling freed array space.",
              },
              {
                name: "Double Ended Queue",
                tag: "Deque",
                desc: "Supports O(1) insertions and deletions at both Front and Rear endpoints. Generalizes both stack and queue.",
              },
              {
                name: "Priority Queue",
                tag: "Heap Backed",
                desc: "Elements are served according to priority values rather than arrival time. Implemented via Binary Heaps in O(log n).",
              },
            ].map(({ name, tag, desc }) => (
              <EditorialCard key={name} className="p-5">
                <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 block mb-2 w-max">
                  {tag}
                </span>
                <h4 className="font-mono text-sm sm:text-base font-bold text-slate-900 mb-1.5">
                  {name}
                </h4>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                  {desc}
                </p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── 3. SIMPLE QUEUE & LIVE VISUALIZER ── */}
        <Section id="simple-queue">
          <SectionTitle marker="INTERACTIVE ALGORITHM LAB">3. Simple Queue Operations Visualizer</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Interact directly with the FIFO pipeline. Perform <span className="text-blue-700 font-bold">Enqueue</span> at the Rear,{" "}
            <span className="text-blue-700 font-bold">Dequeue</span> from the Front, and inspect elements via{" "}
            <span className="text-blue-700 font-bold">Peek</span>.
          </p>

          {/* 1. Live Interactive Visualizer */}
          <SimpleQueueVisualizer />

          {/* 2. ALGORITHM / HOW IT WORKS directly below visualizer */}
          <EditorialAlgorithmSteps
            title="How Queue Operations Work"
            marker="ALGORITHM STEPS"
            steps={QUEUE_ALGO_STEPS}
            complexity={QUEUE_COMPLEXITY}
          />

          {/* 3. C Implementation (Array) */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Array-Based Simple Queue</CardTitle>
            <EditorialCode
              title="queue_array.c"
              language="C"
              code={CODE_SIMPLE_C}
            />
          </EditorialCard>

          {/* 4. Linked List Implementation */}
          <LinkedListQueueVisualizer />

          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Linked-List-Based Queue</CardTitle>
            <EditorialCode
              title="queue_linkedlist.c"
              language="C"
              code={CODE_LL_C}
            />
          </EditorialCard>

          {/* 5. C++ std::queue */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Standard Library Implementation (std::queue)</CardTitle>
            <EditorialCode
              title="std_queue.cpp"
              language="C++"
              code={CODE_STD_QUEUE_CPP}
            />
          </EditorialCard>

          {/* Advantages & Disadvantages */}
          <div className="grid sm:grid-cols-2 gap-4">
            <TipBox>
              <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-2 font-mono">
                ✅ Simple Queue Advantages
              </h4>
              <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
                <li>• Strict O(1) time complexity for enqueue and dequeue.</li>
                <li>• Guarantees fair, arrival-order processing without starvation.</li>
                <li>• Linked list implementation scales dynamically without capacity limits.</li>
              </ul>
            </TipBox>
            <NoteBox>
              <h4 className="text-sm sm:text-base font-bold text-amber-950 mb-2 font-mono">
                ❌ Simple Queue Disadvantages
              </h4>
              <ul className="space-y-1 text-slate-800 text-xs sm:text-sm font-medium">
                <li>• <strong>False Overflow:</strong> Linear array slots before Front are stranded and unusable.</li>
                <li>• Fixed capacity bound in array mode.</li>
                <li>• Zero random index access to interior elements.</li>
              </ul>
            </NoteBox>
          </div>
        </Section>

        {/* ── 4. CIRCULAR QUEUE ── */}
        <Section id="circular-queue">
          <SectionTitle marker="MODULAR RING BUFFER">4. Circular Queue (Solving False Overflow)</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            In a simple linear queue, dequeued positions at the front cannot be re-inserted into, causing{" "}
            <span className="text-red-700 font-bold">false overflow</span>. A Circular Queue models memory as a ring:
            when rear reaches index <code>N - 1</code>, it wraps around to index <code>0</code> via{" "}
            <code>rear = (rear + 1) % SIZE</code>.
          </p>

          {/* Circular Queue Visualizer */}
          <CircularQueueVisualizer />

          {/* C Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Circular Queue</CardTitle>
            <EditorialCode
              title="circular_queue.c"
              language="C"
              code={CODE_CIRCULAR_C}
            />
          </EditorialCard>

          {/* C++ Implementation */}
          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — CircularQueue Class</CardTitle>
            <EditorialCode
              title="CircularQueue.cpp"
              language="C++"
              code={CODE_CIRCULAR_CPP}
            />
          </EditorialCard>

          <TipBox>
            <h4 className="text-sm sm:text-base font-bold text-blue-950 mb-1.5 font-mono">
              💡 Production Use Cases for Circular Queues
            </h4>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
              Circular ring buffers power continuous streaming pipelines, network card packet rings, audio playback
              buffers, and operating system inter-process communication (IPC) pipes.
            </p>
          </TipBox>
        </Section>

        {/* ── 5. DOUBLE ENDED QUEUE (DEQUE) ── */}
        <Section id="deque">
          <SectionTitle marker="BIDIRECTIONAL ADT">5. Double Ended Queue (Deque)</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            A Deque supports insertion and deletion from both endpoints in constant O(1) time:{" "}
            <code>insertFront</code>, <code>insertRear</code>, <code>deleteFront</code>, and <code>deleteRear</code>.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <EditorialCard>
              <h4 className="font-mono text-sm font-bold text-blue-700 mb-1.5">
                Input-Restricted Deque
              </h4>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                Insertion is allowed strictly at one end (Rear), while deletion is permitted from both Front and Rear.
              </p>
            </EditorialCard>
            <EditorialCard>
              <h4 className="font-mono text-sm font-bold text-blue-700 mb-1.5">
                Output-Restricted Deque
              </h4>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                Deletion is allowed strictly at one end (Front), while insertion is permitted at both Front and Rear.
              </p>
            </EditorialCard>
          </div>

          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Circular Array Deque</CardTitle>
            <EditorialCode
              title="deque.c"
              language="C"
              code={CODE_DEQUE_C}
            />
          </EditorialCard>

          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — std::deque</CardTitle>
            <EditorialCode
              title="std_deque.cpp"
              language="C++"
              code={CODE_DEQUE_CPP}
            />
          </EditorialCard>
        </Section>

        {/* ── 6. PRIORITY QUEUE ── */}
        <Section id="priority-queue">
          <SectionTitle marker="HEAP BACKED ADT">6. Priority Queue</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Elements are extracted in order of priority rather than arrival time. Backed by a{" "}
            <span className="text-blue-700 font-bold">Binary Heap</span>, insertions and deletions operate in{" "}
            <code>O(log n)</code> time, with <code>O(1)</code> top-priority inspection.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <EditorialCard>
              <h4 className="font-mono text-sm font-bold text-blue-700 mb-1.5">
                Max Priority Queue
              </h4>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                The highest priority (largest value) element is always positioned at root and popped first.
              </p>
            </EditorialCard>
            <EditorialCard>
              <h4 className="font-mono text-sm font-bold text-blue-700 mb-1.5">
                Min Priority Queue
              </h4>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                The lowest priority (smallest value) element is always positioned at root and popped first.
              </p>
            </EditorialCard>
          </div>

          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Max Heap Priority Queue</CardTitle>
            <EditorialCode
              title="priority_queue.c"
              language="C"
              code={CODE_PQ_C}
            />
          </EditorialCard>

          <EditorialCard className="mb-6">
            <CardTitle>C++ Implementation — std::priority_queue (Max & Min)</CardTitle>
            <EditorialCode
              title="std_priority_queue.cpp"
              language="C++"
              code={CODE_PQ_CPP}
            />
          </EditorialCard>
        </Section>

        {/* ── 7. QUEUE USING TWO STACKS ── */}
        <Section id="queue-stacks">
          <SectionTitle marker="ALGORITHMIC SIMULATION">7. Queue Using Two Stacks</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Simulating FIFO queue behavior using two LIFO stacks is an interview staple. Two primary patterns exist:
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <EditorialCard>
              <h4 className="font-mono text-sm font-bold text-blue-700 mb-1.5">
                Method 1: Enqueue Costly — O(n)
              </h4>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                Transfers elements to stack 2, pushes new element to stack 1, then transfers back. Dequeue is O(1).
              </p>
            </EditorialCard>
            <EditorialCard>
              <h4 className="font-mono text-sm font-bold text-blue-700 mb-1.5">
                Method 2: Dequeue Costly — Amortized O(1)
              </h4>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                Enqueue pushes directly to stack 1 in O(1). Dequeue pops from stack 2; transfers only when stack 2 is empty.
              </p>
            </EditorialCard>
          </div>

          <EditorialCard className="mb-6">
            <CardTitle>C Implementation — Queue via Two Stacks (Method 2)</CardTitle>
            <EditorialCode
              title="queue_using_stacks.c"
              language="C"
              code={CODE_STACK_QUEUE_C}
            />
          </EditorialCard>
        </Section>

        {/* ── 8. TIME & SPACE COMPLEXITY TABLE ── */}
        <Section id="complexity">
          <SectionTitle marker="METRICS & BENCHMARKS">8. Complete Queue Complexity Comparison</SectionTitle>
          <EditorialCard className="mb-6">
            <div className="w-full overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="p-3 text-left font-bold font-mono text-slate-900">Queue Variant</th>
                    <th className="p-3 text-center font-bold font-mono text-emerald-800">Enqueue</th>
                    <th className="p-3 text-center font-bold font-mono text-emerald-800">Dequeue</th>
                    <th className="p-3 text-center font-bold font-mono text-blue-800">Peek</th>
                    <th className="p-3 text-center font-bold font-mono text-amber-800">Space</th>
                    <th className="p-3 text-left font-bold font-mono text-slate-700">Memory Allocation</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Simple Queue (Array)", "O(1)", "O(1)", "O(1)", "O(n)", "Fixed contiguous buffer"],
                    ["Simple Queue (Linked List)", "O(1)", "O(1)", "O(1)", "O(n)", "Dynamic heap nodes"],
                    ["Circular Queue", "O(1)", "O(1)", "O(1)", "O(n)", "Fixed ring buffer"],
                    ["Deque (Array)", "O(1)", "O(1)", "O(1)", "O(n)", "Circular double-ended buffer"],
                    ["Priority Queue (Heap)", "O(log n)", "O(log n)", "O(1)", "O(n)", "Complete binary tree in array"],
                    ["Queue via Stacks (M2)", "O(1)", "Amortized O(1)", "O(1)", "O(n)", "Two auxiliary stacks"],
                  ].map(([variant, enq, deq, peek, space, mem], idx) => (
                    <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/70">
                      <td className="p-3 font-mono font-bold text-slate-900">{variant}</td>
                      <td className="p-3 text-center font-mono font-bold text-emerald-800">{enq}</td>
                      <td className="p-3 text-center font-mono font-bold text-emerald-800">{deq}</td>
                      <td className="p-3 text-center font-mono font-bold text-blue-800">{peek}</td>
                      <td className="p-3 text-center font-mono font-bold text-amber-800">{space}</td>
                      <td className="p-3 text-slate-600 text-xs font-mono">{mem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>
        </Section>

        {/* ── 9. APPLICATIONS ── */}
        <Section id="applications">
          <SectionTitle marker="SYSTEMS ARCHITECTURE">9. Real-World Applications</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 mb-6">
            {[
              {
                title: "BFS Graph Traversal",
                desc: "Breadth-First Search traverses graphs and tree levels in natural arrival order using a FIFO queue."
              },
              {
                title: "CPU Process Scheduling",
                desc: "Operating system task schedulers (Round-Robin, First-Come-First-Served) manage ready task execution via queues."
              },
              {
                title: "Printer Spooling",
                desc: "Print documents are buffered in a queue and printed in chronological arrival order."
              },
              {
                title: "Hardware Keyboard Buffer",
                desc: "Keystrokes are buffered in a circular queue when typing fast, preventing input loss while CPU is busy."
              },
              {
                title: "I/O & Network Buffers",
                desc: "Socket packets and disk read/write requests queue up to smoothly absorb traffic bursts."
              },
              {
                title: "Call Center Dispatch",
                desc: "Customer support telephony routes calls to the next available agent based on wait queue order."
              },
            ].map(({ title, desc }) => (
              <EditorialCard key={title} className="p-4 sm:p-5">
                <h4 className="font-mono text-xs sm:text-sm font-bold text-blue-700 mb-1.5">
                  {title}
                </h4>
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">
                  {desc}
                </p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── 10. MCQ KNOWLEDGE QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">10. Queue MCQ Knowledge Quiz</SectionTitle>
          <p className="text-slate-800 text-xs sm:text-sm lg:text-base mb-6 leading-relaxed font-medium">
            Test your understanding across {QUEUE_QUIZ_QUESTIONS.length} questions covering FIFO principles, modular arithmetic, deques, and priority heaps.
          </p>
          <QueueQuiz />
        </Section>

        {/* ── 11. INTERVIEW QUESTIONS (2 COLUMNS DESKTOP) ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">11. Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {QUEUE_INTERVIEW_QUESTIONS.map(([num, title, slug]) => {
              const content = (
                <div className="flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-700 font-mono text-xs font-bold shrink-0">
                      {num}.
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

        {/* ── 12. LEETCODE PROBLEMS (2 COLUMNS DESKTOP) ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">12. Recommended LeetCode Problems</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {QUEUE_LEETCODE_PROBLEMS.map(({ num, title, diff, tag, slug }) => (
              <a
                key={num}
                href={`https://leetcode.com/problems/${slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white px-4 py-3.5 flex items-center justify-between gap-3 hover:border-blue-400 hover:bg-blue-50/20 hover:shadow-xs transition-all duration-150 cursor-pointer"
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
                  <span className="hidden sm:inline-block text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    {tag}
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                      diff === "Easy"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : diff === "Medium"
                        ? "bg-amber-50 text-amber-800 border-amber-300"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                  >
                    {diff}
                  </span>
                  <span className="text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all text-xs font-mono font-bold">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Section>

        {/* ── 13. QUICK REVISION NOTES ── */}
        <section className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs">
          <SectionMarker>FINAL CHEATSHEET</SectionMarker>
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-6 flex items-center gap-2 font-mono">
            <span>⚡</span> Quick Revision Notes
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {QUEUE_REVISION_DATA.map((note, i) => (
              <div key={i} className="flex items-start gap-2.5 text-slate-900 text-xs sm:text-sm font-medium">
                <span className="text-blue-700 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 14. FOOTER NAVIGATION ── */}
        <footer className="w-full pt-10 pb-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/stack"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: STACK</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/linked-list"
              onClick={() => navigate("/linked-list")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: LINKED LIST →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}