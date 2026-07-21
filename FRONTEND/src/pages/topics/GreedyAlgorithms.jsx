import { useState, useRef } from "react";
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
  return (
    <div className={`bg-slate-800 rounded-lg sm:rounded-xl p-2.5 sm:p-4 lg:p-5 min-w-0 ${className}`}>{children}</div>
  );
}

function CardTitle({ children }) {
  return <h3 className="text-sm sm:text-base lg:text-lg font-bold text-white mb-2 sm:mb-3">{children}</h3>;
}

function NoteBox({ children }) {
  return (
    <div className="bg-amber-950/60 border border-amber-700 rounded-lg sm:rounded-xl p-2.5 sm:p-4 my-3 sm:my-4 text-amber-200 text-[9px] min-[380px]:text-[10px] sm:text-xs lg:text-sm leading-relaxed">
      <span className="font-bold text-amber-400">📝 Note: </span>
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="bg-emerald-950/60 border border-emerald-700 rounded-lg sm:rounded-xl p-2.5 sm:p-4 my-3 sm:my-4 text-emerald-200 text-[9px] min-[380px]:text-[10px] sm:text-xs lg:text-sm leading-relaxed">
      <span className="font-bold text-emerald-400">💡 Tip: </span>
      {children}
    </div>
  );
}

function Badge({ children, color = "bg-slate-700 text-slate-300" }) {
  return (
    <span className={`inline-block px-1 sm:px-2 py-0.5 rounded text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-semibold ${color}`}>
      {children}
    </span>
  );
}

function ComplexityPill({ label, value, color = "text-cyan-400" }) {
  return (
    <div className="min-w-0 bg-slate-900 border border-slate-700 rounded-lg px-1 sm:px-3 lg:px-4 py-2 sm:py-3 text-center">
      <p className="text-slate-500 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-xs mb-1">{label}</p>
      <p className={`font-mono font-bold text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm ${color}`}>{value}</p>
    </div>
  );
}

function BulletList({ items, color = "text-cyan-400" }) {
  return (
    <ul className="space-y-1 sm:space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm leading-4 sm:leading-5">
          <span className={`mt-0.5 ${color}`}>▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ─────────────────────────────────────────
   1. Activity Selection Visualizer
───────────────────────────────────────── */

const DEFAULT_ACTIVITIES = [
  { id: 1, name: "A1", start: 1, end: 4 },
  { id: 2, name: "A2", start: 3, end: 5 },
  { id: 3, name: "A3", start: 0, end: 6 },
  { id: 4, name: "A4", start: 5, end: 7 },
  { id: 5, name: "A5", start: 3, end: 9 },
  { id: 6, name: "A6", start: 5, end: 9 },
  { id: 7, name: "A7", start: 6, end: 10 },
  { id: 8, name: "A8", start: 8, end: 11 },
  { id: 9, name: "A9", start: 8, end: 12 },
  { id: 10, name: "A10", start: 2, end: 14 },
];

function runActivitySelection(activities) {
  const sorted = [...activities].sort((a, b) => a.end - b.end);
  const steps = [];
  const selected = [];
  let lastEnd = -Infinity;

  steps.push({
    sorted: sorted.map((a) => ({ ...a, status: "pending" })),
    selected: [],
    current: null,
    message: `Sort ${sorted.length} activities by finish time: ${sorted.map((a) => a.name).join(", ")}`,
    phase: "sort",
  });

  for (let i = 0; i < sorted.length; i++) {
    const act = sorted[i];
    const compatible = act.start >= lastEnd;

    const currentStatuses = sorted.map((a, j) => {
      if (j === i) return { ...a, status: "examining" };
      if (selected.find((s) => s.id === a.id)) return { ...a, status: "selected" };
      return { ...a, status: "pending" };
    });

    steps.push({
      sorted: currentStatuses,
      selected: [...selected],
      current: act.id,
      message: `Examine ${act.name} (start=${act.start}, end=${act.end}). Last end=${lastEnd === -Infinity ? "−∞" : lastEnd}. Start ≥ last end? ${compatible ? "Yes ✓" : "No ✗"}`,
      phase: "examine",
    });

    if (compatible) {
      selected.push(act);
      lastEnd = act.end;
      const afterStatuses = sorted.map((a, j) => {
        if (selected.find((s) => s.id === a.id)) return { ...a, status: "selected" };
        return { ...a, status: "pending" };
      });
      steps.push({
        sorted: afterStatuses,
        selected: [...selected],
        current: act.id,
        message: `✅ Select ${act.name}! Update lastEnd = ${act.end}.`,
        phase: "select",
      });
    } else {
      const afterStatuses = sorted.map((a, j) => {
        if (j === i) return { ...a, status: "rejected" };
        if (selected.find((s) => s.id === a.id)) return { ...a, status: "selected" };
        return { ...a, status: "pending" };
      });
      steps.push({
        sorted: afterStatuses,
        selected: [...selected],
        current: act.id,
        message: `❌ Skip ${act.name} — overlaps with last selected activity (start=${act.start} < lastEnd=${lastEnd}).`,
        phase: "reject",
      });
    }
  }

  steps.push({
    sorted: sorted.map((a) => ({
      ...a,
      status: selected.find((s) => s.id === a.id) ? "selected" : "rejected",
    })),
    selected: [...selected],
    current: null,
    message: `✅ Done! Selected ${selected.length} activities: ${selected.map((a) => a.name).join(", ")}`,
    phase: "done",
  });

  return steps;
}

function ActivitySelectionVisualizer() {
  const [steps] = useState(() => runActivitySelection(DEFAULT_ACTIVITIES));
  const [stepIdx, setStepIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const timerRef = useRef(null);

  const step = steps[stepIdx];
  const MAX_TIME = 15;

  const statusColor = {
    pending: "bg-slate-700 border-slate-600 text-slate-400",
    examining: "bg-amber-900/60 border-amber-500 text-amber-200",
    selected: "bg-cyan-900/60 border-cyan-500 text-cyan-200",
    rejected: "bg-slate-800 border-slate-700 text-slate-600 opacity-50",
  };

  const phaseColor = {
    sort: "text-cyan-400",
    examine: "text-amber-400",
    select: "text-emerald-400",
    reject: "text-rose-400",
    done: "text-emerald-300",
  }[step.phase] || "text-slate-300";

  function toggleAuto() {
    if (autoPlay) {
      clearInterval(timerRef.current);
      setAutoPlay(false);
    } else {
      if (stepIdx >= steps.length - 1) setStepIdx(0);
      setAutoPlay(true);
      timerRef.current = setInterval(() => {
        setStepIdx((s) => {
          if (s >= steps.length - 1) {
            clearInterval(timerRef.current);
            setAutoPlay(false);
            return s;
          }
          return s + 1;
        });
      }, 900);
    }
  }

  return (
    <div>
      {/* Timeline chart */}
      <div className="bg-slate-950 rounded-lg sm:rounded-xl p-1.5 sm:p-4 mb-4 w-full min-w-0 overflow-hidden">
        <div className="w-full min-w-0">
          {/* Time axis */}
          <div className="flex mb-2 pl-7 sm:pl-12">
            {Array.from({ length: MAX_TIME + 1 }, (_, i) => (
              <div key={i} className="text-slate-600 text-[6px] sm:text-xs font-mono" style={{ width: `${100 / MAX_TIME}%` }}>
                {i}
              </div>
            ))}
          </div>
          {/* Activity bars */}
          {step.sorted.map((act) => {
            const left = (act.start / MAX_TIME) * 100;
            const width = ((act.end - act.start) / MAX_TIME) * 100;
            const cls = statusColor[act.status] || statusColor.pending;
            return (
              <div key={act.id} className="flex items-center mb-1.5">
                <span className="text-slate-400 text-[7px] sm:text-xs font-mono w-7 sm:w-12 shrink-0">{act.name}</span>
                <div className="flex-1 min-w-0 relative h-5 sm:h-7 bg-slate-800 rounded">
                  <div
                    className={`absolute h-full rounded border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 ${cls}`}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  >
                    {act.end - act.start > 1 ? `${act.start}–${act.end}` : ""}
                  </div>
                </div>
              </div>
            );
          })}
          {/* Grid lines */}
        </div>
      </div>

      {/* Step message */}
      <div className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 mb-3 flex items-start gap-3">
        <span className="text-slate-600 text-xs font-mono mt-0.5 shrink-0">Step {stepIdx + 1}</span>
        <p className={`text-sm font-medium ${phaseColor}`}>{step.message}</p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button onClick={() => { clearInterval(timerRef.current); setAutoPlay(false); setStepIdx(0); }}
          disabled={stepIdx === 0}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏮</button>
        <button onClick={() => { clearInterval(timerRef.current); setAutoPlay(false); setStepIdx((s) => Math.max(0, s - 1)); }}
          disabled={stepIdx === 0}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">◀ Prev</button>
        <button onClick={toggleAuto}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${autoPlay ? "bg-amber-600 text-white" : "bg-emerald-700 text-white"}`}>
          {autoPlay ? "⏸ Pause" : "▶ Auto"}
        </button>
        <button onClick={() => { clearInterval(timerRef.current); setAutoPlay(false); setStepIdx((s) => Math.min(steps.length - 1, s + 1)); }}
          disabled={stepIdx === steps.length - 1}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">Next ▶</button>
        <button onClick={() => { clearInterval(timerRef.current); setAutoPlay(false); setStepIdx(steps.length - 1); }}
          disabled={stepIdx === steps.length - 1}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏭</button>
        <div className="flex-1 min-w-16 bg-slate-700 rounded-full h-1.5 ml-2">
          <div className="bg-cyan-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${((stepIdx + 1) / steps.length) * 100}%` }} />
        </div>
        <span className="text-slate-500 text-xs font-mono">{stepIdx + 1}/{steps.length}</span>
      </div>

      {/* Selected activities */}
      {step.selected.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <span className="text-slate-500 text-xs self-center">Selected:</span>
          {step.selected.map((a) => (
            <span key={a.id} className="bg-cyan-950 border border-cyan-700 text-cyan-300 px-3 py-1 rounded-full text-xs font-mono">
              {a.name} [{a.start}–{a.end}]
            </span>
          ))}
        </div>
      )}

      {/* Legend */}
      <div className="flex gap-4 mt-3 text-xs text-slate-500 flex-wrap">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-cyan-700 border border-cyan-500 inline-block" />Selected</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-900 border border-amber-500 inline-block" />Examining</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-slate-700 border border-slate-600 inline-block opacity-50" />Rejected</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   2. Fractional Knapsack Visualizer
───────────────────────────────────────── */

const DEFAULT_ITEMS = [
  { id: 1, name: "Item 1", weight: 10, value: 60 },
  { id: 2, name: "Item 2", weight: 20, value: 100 },
  { id: 3, name: "Item 3", weight: 30, value: 120 },
];
const DEFAULT_CAPACITY = 50;

function runFractionalKnapsack(items, capacity) {
  const withRatio = items.map((item) => ({
    ...item,
    ratio: item.value / item.weight,
    fraction: 0,
    taken: 0,
  }));
  const sorted = [...withRatio].sort((a, b) => b.ratio - a.ratio);

  const steps = [];
  let remaining = capacity;
  let totalValue = 0;
  const taken = {};

  steps.push({
    items: sorted.map((it) => ({ ...it, status: "pending", takenW: 0 })),
    remaining,
    totalValue: 0,
    message: `Sort items by value/weight ratio descending: ${sorted.map((it) => `${it.name}(${it.ratio.toFixed(1)})`).join(" > ")}. Capacity = ${capacity}.`,
    phase: "sort",
  });

  for (const item of sorted) {
    if (remaining <= 0) break;
    const take = Math.min(item.weight, remaining);
    const frac = take / item.weight;
    const val = frac * item.value;
    taken[item.id] = { take, frac, val };
    remaining -= take;
    totalValue += val;

    steps.push({
      items: sorted.map((it) => {
        if (it.id === item.id) return { ...it, status: "examining", takenW: take };
        if (taken[it.id]) return { ...it, status: "selected", takenW: taken[it.id].take };
        return { ...it, status: "pending", takenW: 0 };
      }),
      remaining,
      totalValue,
      message: `Take ${frac === 1 ? "all" : `${(frac * 100).toFixed(0)}%`} of ${item.name}: weight=${take}/${item.weight}, value=+${val.toFixed(1)}. Remaining capacity=${remaining}.`,
      phase: frac === 1 ? "full" : "partial",
      currentId: item.id,
    });
  }

  steps.push({
    items: sorted.map((it) => ({
      ...it,
      status: taken[it.id] ? "selected" : "skipped",
      takenW: taken[it.id]?.take ?? 0,
    })),
    remaining,
    totalValue,
    message: `✅ Done! Total value = ${totalValue.toFixed(2)}, weight used = ${capacity - remaining}/${capacity}.`,
    phase: "done",
  });

  return steps;
}

function FractionalKnapsackVisualizer() {
  const [capacity, setCapacity] = useState(DEFAULT_CAPACITY);
  const [inputCap, setInputCap] = useState("50");
  const [steps, setSteps] = useState(() => runFractionalKnapsack(DEFAULT_ITEMS, DEFAULT_CAPACITY));
  const [stepIdx, setStepIdx] = useState(0);

  const step = steps[stepIdx];

  function rebuild(cap) {
    const c = Math.max(1, Math.min(100, parseInt(cap) || 50));
    setCapacity(c);
    setSteps(runFractionalKnapsack(DEFAULT_ITEMS, c));
    setStepIdx(0);
  }

  const phaseColor = {
    sort: "text-cyan-400",
    full: "text-emerald-400",
    partial: "text-amber-400",
    done: "text-emerald-300",
  }[step.phase] || "text-slate-300";

  return (
    <div>
      {/* Capacity input */}
      <div className="flex items-center gap-3 mb-5">
        <span className="text-slate-400 text-sm">Knapsack capacity:</span>
        <input
          type="number" value={inputCap} min={1} max={100}
          onChange={(e) => setInputCap(e.target.value)}
          className="w-20 bg-slate-950 border border-slate-700 text-white font-mono text-sm px-3 py-1.5 rounded-lg focus:outline-none focus:border-cyan-500"
        />
        <button onClick={() => rebuild(inputCap)}
          className="px-4 py-1.5 bg-cyan-700 hover:bg-cyan-600 text-white text-xs rounded-lg font-bold transition">
          Rebuild
        </button>
      </div>

      {/* Items table */}
      <div className="w-full min-w-0 overflow-x-hidden mb-5 scrollbar-none">
        <table className="w-full table-fixed border-collapse text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
          <thead>
            <tr className="bg-slate-700">
              <th className="px-4 py-2 text-left text-slate-300 rounded-tl-lg">Item</th>
              <th className="px-4 py-2 text-center text-slate-300">Weight</th>
              <th className="px-4 py-2 text-center text-slate-300">Value</th>
              <th className="px-4 py-2 text-center text-cyan-400">V/W Ratio</th>
              <th className="px-4 py-2 text-center text-slate-300">Taken</th>
              <th className="px-4 py-2 text-center text-slate-300 rounded-tr-lg">Status</th>
            </tr>
          </thead>
          <tbody>
            {step.items.map((it, i) => {
              const rowCls =
                it.status === "examining"
                  ? "bg-amber-950/30"
                  : it.status === "selected"
                  ? "bg-cyan-950/30"
                  : "";
              const fracPct = it.weight > 0 ? (it.takenW / it.weight) * 100 : 0;
              return (
                <tr key={it.id} className={`border-t border-slate-700 transition-all duration-300 ${rowCls}`}>
                  <td className="px-4 py-2 text-white font-medium">{it.name}</td>
                  <td className="px-4 py-2 text-center font-mono text-slate-300">{it.weight} kg</td>
                  <td className="px-4 py-2 text-center font-mono text-slate-300">₹{it.value}</td>
                  <td className="px-4 py-2 text-center font-mono text-cyan-400 font-bold">{it.ratio.toFixed(1)}</td>
                  <td className="px-4 py-2 text-center">
                    <div className="flex items-center gap-2 justify-center">
                      <div className="w-20 bg-slate-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${it.status === "selected" ? "bg-cyan-500" : it.status === "examining" ? "bg-amber-500" : "bg-slate-600"}`}
                          style={{ width: `${Math.min(100, fracPct)}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono text-slate-400">{fracPct.toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-2 text-center">
                    {it.status === "selected" && <Badge color="bg-cyan-900 text-cyan-300">✓ Taken</Badge>}
                    {it.status === "examining" && <Badge color="bg-amber-900 text-amber-300">→ Taking</Badge>}
                    {it.status === "pending" && <Badge color="bg-slate-700 text-slate-400">Pending</Badge>}
                    {it.status === "skipped" && <Badge color="bg-slate-700 text-slate-500">Skipped</Badge>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Capacity bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>Capacity used</span>
          <span className="font-mono">{capacity - step.remaining} / {capacity} kg</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-cyan-600 to-cyan-400 h-3 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, ((capacity - step.remaining) / capacity) * 100)}%` }}
          />
        </div>
      </div>

      {/* Step message */}
      <div className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 mb-3 flex items-start gap-3">
        <span className="text-slate-600 text-xs font-mono mt-0.5 shrink-0">Step {stepIdx + 1}</span>
        <p className={`text-sm font-medium flex-1 ${phaseColor}`}>{step.message}</p>
        {step.totalValue > 0 && (
          <span className="shrink-0 font-mono text-emerald-400 font-bold text-sm">₹{step.totalValue.toFixed(1)}</span>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => setStepIdx(0)} disabled={stepIdx === 0}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏮</button>
        <button onClick={() => setStepIdx((s) => Math.max(0, s - 1))} disabled={stepIdx === 0}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">◀</button>
        <button onClick={() => setStepIdx((s) => Math.min(steps.length - 1, s + 1))} disabled={stepIdx === steps.length - 1}
          className="px-3 py-1.5 bg-cyan-700 hover:bg-cyan-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">▶</button>
        <button onClick={() => setStepIdx(steps.length - 1)} disabled={stepIdx === steps.length - 1}
          className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏭</button>
        <div className="flex-1 min-w-16 bg-slate-700 rounded-full h-1.5 ml-2">
          <div className="bg-cyan-500 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${((stepIdx + 1) / steps.length) * 100}%` }} />
        </div>
        <span className="text-slate-500 text-xs font-mono">{stepIdx + 1}/{steps.length}</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   3. Huffman Coding Visualizer
───────────────────────────────────────── */

function buildHuffman(charFreqs) {
  // Build min-heap manually (sorted array as priority queue)
  let nodes = charFreqs.map((cf) => ({ char: cf.char, freq: cf.freq, left: null, right: null, id: cf.char }));
  const steps = [];

  steps.push({
    nodes: nodes.map((n) => ({ ...n })),
    tree: null,
    message: `Initialize ${nodes.length} leaf nodes, one per character, sorted by frequency.`,
    phase: "init",
    codes: {},
  });

  let idCounter = 0;

  while (nodes.length > 1) {
    nodes.sort((a, b) => a.freq - b.freq);

    const left = nodes.shift();
    const right = nodes.shift();
    const merged = {
      char: null,
      freq: left.freq + right.freq,
      left,
      right,
      id: `merge_${idCounter++}`,
    };

    steps.push({
      nodes: [merged, ...nodes.map((n) => ({ ...n }))],
      tree: merged,
      message: `Extract two smallest: "${left.char ?? "●"}"(${left.freq}) and "${right.char ?? "●"}"(${right.freq}). Merge → new node (${merged.freq}).`,
      phase: "merge",
      codes: {},
    });

    nodes.unshift(merged);
  }

  // Generate codes
  const root = nodes[0];
  const codes = {};
  function traverse(node, code) {
    if (!node) return;
    if (node.char) { codes[node.char] = code || "0"; return; }
    traverse(node.left, code + "0");
    traverse(node.right, code + "1");
  }
  traverse(root, "");

  steps.push({
    nodes: [],
    tree: root,
    message: `✅ Huffman tree built! Assign codes: 0 = left, 1 = right.`,
    phase: "done",
    codes,
    root,
  });

  return { steps, codes, root };
}

function HuffmanTreeNode({ node, x, y, dx, dy, depth = 0 }) {
  if (!node) return null;
  const lx = x - dx;
  const ly = y + dy;
  const rx = x + dx;
  const ry = y + dy;
  const nextDx = Math.max(dx * 0.55, 28);

  return (
    <g>
      {node.left && (
        <>
          <line x1={x} y1={y + 16} x2={lx} y2={ly - 16} stroke="#334155" strokeWidth={1.5} />
          <text x={(x + lx) / 2 - 8} y={(y + ly) / 2} fill="#64748b" fontSize={9} fontFamily="monospace">0</text>
          <HuffmanTreeNode node={node.left} x={lx} y={ly} dx={nextDx} dy={dy} depth={depth + 1} />
        </>
      )}
      {node.right && (
        <>
          <line x1={x} y1={y + 16} x2={rx} y2={ry - 16} stroke="#334155" strokeWidth={1.5} />
          <text x={(x + rx) / 2 + 4} y={(y + ly) / 2} fill="#64748b" fontSize={9} fontFamily="monospace">1</text>
          <HuffmanTreeNode node={node.right} x={rx} y={ry} dx={nextDx} dy={dy} depth={depth + 1} />
        </>
      )}
      <circle cx={x} cy={y} r={16}
        fill={node.char ? "#164e63" : "#1e293b"}
        stroke={node.char ? "#22d3ee" : "#475569"}
        strokeWidth={node.char ? 2 : 1.5} />
      <text x={x} y={y - 2} textAnchor="middle" dominantBaseline="middle"
        fill={node.char ? "#e0f2fe" : "#94a3b8"} fontSize={node.char ? 12 : 10}
        fontFamily="monospace" fontWeight="bold">
        {node.char ?? "●"}
      </text>
      <text x={x} y={y + 9} textAnchor="middle" dominantBaseline="middle"
        fill="#64748b" fontSize={8} fontFamily="monospace">
        {node.freq}
      </text>
    </g>
  );
}

function HuffmanVisualizer() {
  const defaultInput = "ABRACADABRA";
  const [inputStr, setInputStr] = useState(defaultInput);
  const [built, setBuilt] = useState(null);
  const [stepIdx, setStepIdx] = useState(0);

  function build(str) {
    if (!str.trim()) return;
    const freq = {};
    for (const ch of str.toUpperCase()) {
      if (/[A-Z]/.test(ch)) freq[ch] = (freq[ch] || 0) + 1;
    }
    const charFreqs = Object.entries(freq)
      .map(([char, f]) => ({ char, freq: f }))
      .sort((a, b) => a.freq - b.freq);
    if (charFreqs.length < 2) return;
    const result = buildHuffman(charFreqs);
    setBuilt(result);
    setStepIdx(0);
  }

  const step = built ? built.steps[stepIdx] : null;

  return (
    <div>
      <div className="flex flex-col min-[420px]:flex-row gap-2 mb-5">
        <input
          value={inputStr}
          onChange={(e) => setInputStr(e.target.value)}
          className="w-full min-w-0 flex-1 bg-slate-950 border border-slate-700 text-white font-mono text-[10px] sm:text-sm px-3 py-2 rounded-lg sm:rounded-xl focus:outline-none focus:border-cyan-500"
          placeholder="Enter a string (e.g. ABRACADABRA)"
        />
        <button onClick={() => build(inputStr)}
          className="w-full min-[420px]:w-auto px-3 sm:px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold text-sm transition">
          Build Tree
        </button>
      </div>

      {/* Quick examples */}
      <div className="flex flex-wrap gap-2 mb-4">
        {["ABRACADABRA", "HELLO WORLD", "MISSISSIPPI", "AAAAABBBCC"].map((ex) => (
          <button key={ex} onClick={() => { setInputStr(ex); build(ex); }}
            className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-full font-mono transition">
            {ex}
          </button>
        ))}
      </div>

      {built && step && (
        <>
          {/* Current heap nodes */}
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-slate-500 text-xs self-center">Queue:</span>
            {(step.nodes || []).sort((a, b) => a.freq - b.freq).map((n, i) => (
              <div key={i} className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-bold
                ${n.char ? "bg-cyan-950 border-cyan-700 text-cyan-300" : "bg-slate-700 border-slate-600 text-slate-300"}`}>
                {n.char ?? "●"} ({n.freq})
              </div>
            ))}
          </div>

          {/* Tree SVG */}
          {step.phase === "done" && step.root && (
            <svg viewBox="0 0 560 260" className="w-full bg-slate-950 rounded-xl mb-4">
              <HuffmanTreeNode node={step.root} x={280} y={36} dx={120} dy={60} />
            </svg>
          )}

          {/* Step message */}
          <div className="bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 mb-3">
            <span className="text-slate-600 text-[6px] sm:text-xs font-mono">Step {stepIdx + 1} — </span>
            <span className={`text-sm font-medium ${step.phase === "done" ? "text-emerald-400" : step.phase === "merge" ? "text-amber-400" : "text-cyan-400"}`}>
              {step.message}
            </span>
          </div>

          {/* Controls */}
          <div className="flex gap-2 mb-4 items-center flex-wrap">
            <button onClick={() => setStepIdx(0)} disabled={stepIdx === 0}
              className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏮</button>
            <button onClick={() => setStepIdx((s) => Math.max(0, s - 1))} disabled={stepIdx === 0}
              className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">◀</button>
            <button onClick={() => setStepIdx((s) => Math.min(built.steps.length - 1, s + 1))} disabled={stepIdx === built.steps.length - 1}
              className="px-3 py-1.5 bg-cyan-700 hover:bg-cyan-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">▶</button>
            <button onClick={() => setStepIdx(built.steps.length - 1)} disabled={stepIdx === built.steps.length - 1}
              className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏭</button>
            <div className="flex-1 min-w-16 bg-slate-700 rounded-full h-1.5 ml-2">
              <div className="bg-cyan-500 h-1.5 rounded-full transition-all"
                style={{ width: `${((stepIdx + 1) / built.steps.length) * 100}%` }} />
            </div>
            <span className="text-slate-500 text-xs font-mono">{stepIdx + 1}/{built.steps.length}</span>
          </div>

          {/* Codes table (shown at end) */}
          {step.phase === "done" && (
            <div className="w-full min-w-0 overflow-x-hidden">
              <table className="w-full table-fixed border-collapse text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
                <thead>
                  <tr className="bg-slate-700">
                    <th className="px-4 py-2 text-left text-slate-300 rounded-tl-lg">Char</th>
                    <th className="px-4 py-2 text-center text-slate-300">Frequency</th>
                    <th className="px-4 py-2 text-center text-cyan-400">Huffman Code</th>
                    <th className="px-4 py-2 text-center text-slate-300">Bits</th>
                    <th className="px-4 py-2 text-center text-emerald-400 rounded-tr-lg">Saved vs 8-bit</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(step.codes).sort(([, a], [, b]) => a.length - b.length).map(([char, code]) => {
                    const freq = inputStr.toUpperCase().split("").filter((c) => c === char).length;
                    const saved = ((8 - code.length) / 8 * 100).toFixed(0);
                    return (
                      <tr key={char} className="border-t border-slate-700">
                        <td className="px-4 py-2 font-mono font-bold text-cyan-300">{char}</td>
                        <td className="px-4 py-2 text-center text-slate-300">{freq}</td>
                        <td className="px-4 py-2 text-center font-mono text-white tracking-widest">{code}</td>
                        <td className="px-4 py-2 text-center font-mono text-amber-400">{code.length}</td>
                        <td className="px-4 py-2 text-center">
                          <Badge color="bg-emerald-900 text-emerald-300">{saved}% smaller</Badge>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {!built && (
        <div className="bg-slate-950 rounded-xl p-8 text-center text-slate-500 text-sm">
          Enter a string and click "Build Tree" to visualize Huffman coding.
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
    q: "What is the core principle behind all greedy algorithms?",
    options: [
      "Try all possibilities and pick the best",
      "Make the locally optimal choice at each step hoping it leads to a global optimum",
      "Divide the problem into subproblems and combine solutions",
      "Use dynamic programming with memoization",
    ],
    answer: 1,
    explanation:
      "Greedy algorithms make the best available choice at each step without reconsidering past choices. This works when the greedy choice property and optimal substructure hold.",
  },
  {
    q: "In the Activity Selection Problem, what is the greedy strategy?",
    options: [
      "Always pick the activity with the earliest start time",
      "Always pick the activity with the shortest duration",
      "Always pick the compatible activity with the earliest finish time",
      "Always pick the activity with the latest finish time",
    ],
    answer: 2,
    explanation:
      "Sorting by finish time and picking the earliest-finishing compatible activity is optimal — it leaves the most room for future activities.",
  },
  {
    q: "What is the time complexity of the Activity Selection Problem?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
    answer: 1,
    explanation:
      "Sorting the activities by finish time takes O(n log n). The single scan to select activities is O(n). Total: O(n log n).",
  },
  {
    q: "In the Fractional Knapsack Problem, items are sorted by:",
    options: [
      "Value (descending)",
      "Weight (ascending)",
      "Value/Weight ratio (descending)",
      "Weight/Value ratio (ascending)",
    ],
    answer: 2,
    explanation:
      "The greedy strategy is to take as much as possible from the item with the highest value-per-unit-weight ratio first, then move to the next.",
  },
  {
    q: "Why can't the greedy approach solve the 0/1 Knapsack Problem optimally?",
    options: [
      "Because items are too heavy",
      "Because you cannot take fractions — skipping a high-ratio item may leave space that a different combo fills better",
      "Because there are too many items",
      "Because greedy is always suboptimal for knapsack problems",
    ],
    answer: 1,
    explanation:
      "In 0/1 Knapsack you must take an item whole or not at all. A greedy choice based on ratio might waste capacity in a way that prevents a better overall solution. Dynamic programming is needed.",
  },
  {
    q: "What data structure does Huffman Coding use to always extract the two minimum-frequency nodes?",
    options: ["Stack", "Queue", "Min-Heap (Priority Queue)", "Hash Map"],
    answer: 2,
    explanation:
      "A min-heap efficiently extracts the two nodes with the lowest frequencies in O(log n), making the overall Huffman algorithm O(n log n).",
  },
  {
    q: "In Huffman Coding, which character gets the shortest code?",
    options: [
      "The one that appears last in the string",
      "The one with the highest frequency",
      "The one with the lowest frequency",
      "The one that appears first in the alphabet",
    ],
    answer: 1,
    explanation:
      "Huffman assigns shorter codes to more frequent characters. High-frequency characters end up closer to the root of the tree, giving them shorter bit codes.",
  },
  {
    q: "What is the time complexity of building a Huffman tree for n distinct characters?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    answer: 1,
    explanation:
      "Each of the n-1 merge steps extracts two elements and inserts one back into the min-heap — each heap operation is O(log n), giving O(n log n) total.",
  },
  {
    q: "Which of the following problems CANNOT be solved optimally with a greedy algorithm?",
    options: [
      "Activity Selection",
      "Fractional Knapsack",
      "0/1 Knapsack",
      "Huffman Coding",
    ],
    answer: 2,
    explanation:
      "0/1 Knapsack requires dynamic programming. The greedy approach (take highest ratio items first) can fail when you must take items whole and combinations matter.",
  },
  {
    q: "The greedy algorithm gives the correct answer only when two conditions hold. What are they?",
    options: [
      "The graph is connected and weighted",
      "Greedy Choice Property AND Optimal Substructure",
      "All inputs are sorted and distinct",
      "The problem has overlapping subproblems and memoization works",
    ],
    answer: 1,
    explanation:
      "Greedy Choice Property: a globally optimal solution can be reached by making a locally optimal choice. Optimal Substructure: the optimal solution contains optimal solutions to subproblems.",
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

  function restart() {
    setCurrent(0); setSelected(null); setAnswered(false); setScore(0); setFinished(false);
  }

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
        <button onClick={restart} className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold transition">
          Retake Quiz
        </button>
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
      <div className="grid grid-cols-2 gap-1.5 sm:gap-3">
        {q.options.map((opt, i) => {
          let cls = "w-full min-w-0 text-left px-1.5 py-2 sm:px-4 sm:py-3 rounded-lg sm:rounded-xl border text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-tight sm:leading-normal font-medium break-words transition-all ";
          if (!answered) cls += "border-slate-600 bg-slate-700 text-slate-200 hover:border-cyan-500 cursor-pointer";
          else if (i === q.answer) cls += "border-emerald-500 bg-emerald-950/60 text-emerald-200 cursor-default";
          else if (i === selected) cls += "border-rose-500 bg-rose-950/60 text-rose-200 cursor-default";
          else cls += "border-slate-700 bg-slate-800 text-slate-500 cursor-default";
          return (
            <button key={i} className={cls} onClick={() => pick(i)}>
              <span className="text-slate-500 font-mono mr-2">{["A", "B", "C", "D"][i]}.</span>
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
        <button onClick={next} className="w-full min-[420px]:w-auto px-3 sm:px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold text-sm transition">
          {current + 1 >= quizQuestions.length ? "See Results" : "Next →"}
        </button>
      )}
    </Card>
  );
}

/* ─────────────────────────────────────────
   Main Page
───────────────────────────────────────── */

export default function GreedyAlgorithms() {
  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <Navbar />
      <div className="w-full max-w-none min-w-0 overflow-x-hidden px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

        {/* ── Hero ── */}
        <div className="mb-6 sm:mb-10 lg:mb-12 py-7 sm:py-10 lg:py-14 px-3 sm:px-6 lg:px-8 rounded-xl sm:rounded-2xl lg:rounded-3xl bg-gradient-to-br from-slate-900 via-amber-950/30 to-slate-900 border border-slate-800 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-900/50 border border-amber-800 rounded-full text-amber-300 text-xs font-semibold mb-6 tracking-wide uppercase">
            ⚡ Algorithm Design
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-3 sm:mb-4 tracking-tight">
            Greedy Algorithms
          </h1>
          <p className="text-slate-300 text-[10px] min-[380px]:text-xs sm:text-base lg:text-lg max-w-2xl mx-auto mb-5 sm:mb-8 leading-relaxed">
            Solve complex optimization problems by making the{" "}
            <span className="text-amber-400 font-bold">locally optimal choice</span> at each step.
            Fast, elegant, and provably correct when the right conditions hold.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            {["📅 Activity Selection", "🎒 Fractional Knapsack", "🌳 Huffman Coding", "🗺️ MST (Prim's & Kruskal's)"].map((t) => (
              <span key={t} className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-full text-slate-300">{t}</span>
            ))}
          </div>
        </div>

        {/* ── 1. What is Greedy ── */}
        <Section id="intro">
          <SectionTitle subtitle="The design paradigm and when it works">What is a Greedy Algorithm?</SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 mb-5">
            <Card>
              <CardTitle>Core Idea</CardTitle>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                A greedy algorithm builds a solution piece by piece, always choosing the next piece
                that offers the most obvious and immediate benefit —{" "}
                <strong className="text-amber-400">the locally optimal choice</strong> — without
                reconsidering previous decisions.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                The key insight: for certain problems, local optimality at every step guarantees
                global optimality. When this holds, greedy is both{" "}
                <strong className="text-white">faster</strong> and{" "}
                <strong className="text-white">simpler</strong> than dynamic programming.
              </p>
            </Card>
            <Card>
              <CardTitle>Two Required Properties</CardTitle>
              <div className="space-y-3">
                <div className="bg-slate-900 rounded-xl p-3">
                  <p className="text-cyan-400 font-bold text-sm mb-1">1. Greedy Choice Property</p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    A globally optimal solution can always be reached by making a locally optimal
                    (greedy) choice. The current best choice will always be part of some optimal solution.
                  </p>
                </div>
                <div className="bg-slate-900 rounded-xl p-3">
                  <p className="text-cyan-400 font-bold text-sm mb-1">2. Optimal Substructure</p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    After making a greedy choice, the remaining subproblem has the same structure.
                    An optimal solution to the whole problem contains optimal solutions to subproblems.
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="mb-5">
            <CardTitle>Greedy vs Dynamic Programming vs Brute Force</CardTitle>
            <div className="w-full min-w-0 overflow-x-hidden">
              <table className="w-full table-fixed border-collapse text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
                <thead>
                  <tr className="bg-slate-700">
                    <th className="px-4 py-2 text-left text-slate-300 rounded-tl-lg">Aspect</th>
                    <th className="px-4 py-2 text-center text-amber-400">Greedy</th>
                    <th className="px-4 py-2 text-center text-cyan-400">Dynamic Programming</th>
                    <th className="px-4 py-2 text-center text-slate-400 rounded-tr-lg">Brute Force</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Approach", "Local optimal choice", "All overlapping subproblems", "Try all combinations"],
                    ["Speed", "⚡ Very fast", "Moderate", "🐢 Exponential"],
                    ["Space", "O(1) extra typical", "O(n) table typical", "O(n) stack"],
                    ["Correctness", "Only when GCP holds", "Always optimal", "Always optimal"],
                    ["Backtracking", "None — no redo", "None — tabulated", "Full backtracking"],
                    ["Examples", "Activity, Huffman, MST", "0/1 Knapsack, LCS", "TSP, subset sum"],
                  ].map(([aspect, g, dp, bf], i) => (
                    <tr key={i} className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-900/30" : ""}`}>
                      <td className="px-4 py-2 text-slate-400 font-medium">{aspect}</td>
                      <td className="px-4 py-2 text-center text-amber-300 text-xs">{g}</td>
                      <td className="px-4 py-2 text-center text-cyan-300 text-xs">{dp}</td>
                      <td className="px-4 py-2 text-center text-slate-400 text-xs">{bf}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <NoteBox>
            Not every greedy approach is correct. A famous failure: the greedy algorithm for the{" "}
            <strong>0/1 Knapsack Problem</strong> (pick highest ratio first) can be suboptimal because
            you cannot take fractions. Always <strong>prove</strong> the greedy choice property before trusting a greedy solution.
          </NoteBox>
        </Section>

        {/* ── 2. Activity Selection ── */}
        <Section id="activity-selection">
          <SectionTitle subtitle="Maximize the number of non-overlapping activities">
            Activity Selection Problem
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 mb-5">
            <Card>
              <CardTitle>Problem Statement</CardTitle>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Given <strong className="text-white">n activities</strong>, each with a start time
                and finish time, select the <strong className="text-amber-400">maximum number of
                non-overlapping activities</strong> that can be performed by a single person (or machine).
              </p>
              <div className="bg-slate-950 rounded-lg p-3 font-mono text-xs text-slate-300">
                <p className="text-cyan-400 mb-1">Input:</p>
                <p>Activities: A1(1,4), A2(3,5), A3(0,6), A4(5,7)</p>
                <p className="text-cyan-400 mt-2 mb-1">Output:</p>
                <p>Select: A1(1,4), A4(5,7) → 2 activities</p>
              </div>
            </Card>
            <Card>
              <CardTitle>Greedy Strategy</CardTitle>
              <ol className="space-y-2 text-sm text-slate-300 list-decimal pl-5 mb-3">
                <li>Sort all activities by <strong className="text-amber-400">finish time</strong> (ascending).</li>
                <li>Select the first activity (earliest finish).</li>
                <li>For each remaining activity: if its <strong className="text-white">start ≥ last selected finish</strong>, select it.</li>
                <li>Repeat until all activities are checked.</li>
              </ol>
              <p className="text-slate-500 text-xs">
                Intuition: Finishing as early as possible leaves maximum remaining time for other activities.
              </p>
            </Card>
          </div>

          {/* Complexity */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
            <ComplexityPill label="Sorting" value="O(n log n)" color="text-amber-400" />
            <ComplexityPill label="Selection scan" value="O(n)" color="text-cyan-400" />
            <ComplexityPill label="Overall" value="O(n log n)" color="text-emerald-400" />
          </div>

          {/* Visualizer */}
          <Card className="mb-5">
            <CardTitle>🎮 Interactive Activity Selection Visualizer</CardTitle>
            <p className="text-slate-400 text-xs mb-4">
              Each bar is an activity spanning its [start, end] interval. Step through to see which activities
              get selected (cyan) and which get skipped (faded).
            </p>
            <ActivitySelectionVisualizer />
          </Card>

          {/* Why earliest finish works — proof sketch */}
          <Card className="mb-5">
            <CardTitle>Why Earliest Finish Time is Optimal — Exchange Argument</CardTitle>
            <p className="text-slate-300 text-sm leading-relaxed mb-3">
              Suppose an optimal solution OPT starts with activity <em>b</em> instead of the
              earliest-finishing activity <em>a</em>. Since <em>a</em> finishes no later than <em>b</em>,
              we can replace <em>b</em> with <em>a</em> in OPT — this never invalidates any later activity
              (since <em>a</em> ends ≤ <em>b</em> ends). So the greedy choice is always safe.
            </p>
            <div className="bg-slate-950 rounded-xl p-4 text-xs font-mono text-slate-400">
              <p className="text-white mb-1">Exchange Argument sketch:</p>
              <p>OPT = &#123; b, x₂, x₃, ... &#125;  with finish(a) ≤ finish(b)</p>
              <p>OPT' = &#123; a, x₂, x₃, ... &#125;  ← still valid (a ends earlier, so x₂ still compatible)</p>
              <p className="text-emerald-400 mt-1">|OPT'| = |OPT| → greedy is optimal ✓</p>
            </div>
          </Card>

          {/* C Code */}
          <Card className="mb-5">
            <CardTitle>C Implementation</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`#include <stdio.h>
#include <stdlib.h>

typedef struct {
    int start, finish;
    char name[4];
} Activity;

// Comparator: sort by finish time
int cmp(const void *a, const void *b) {
    return ((Activity*)a)->finish - ((Activity*)b)->finish;
}

void activitySelection(Activity acts[], int n) {
    qsort(acts, n, sizeof(Activity), cmp);

    printf("Selected activities:\\n");

    // Always select the first activity
    int lastFinish = acts[0].finish;
    printf("  %s (start=%d, finish=%d)\\n",
           acts[0].name, acts[0].start, acts[0].finish);
    int count = 1;

    for (int i = 1; i < n; i++) {
        // If start time >= last selected finish time → compatible
        if (acts[i].start >= lastFinish) {
            printf("  %s (start=%d, finish=%d)\\n",
                   acts[i].name, acts[i].start, acts[i].finish);
            lastFinish = acts[i].finish;
            count++;
        }
    }
    printf("Total selected: %d\\n", count);
}

int main() {
    Activity acts[] = {
        {1, 4,  "A1"}, {3, 5,  "A2"}, {0, 6,  "A3"},
        {5, 7,  "A4"}, {3, 9,  "A5"}, {5, 9,  "A6"},
        {6, 10, "A7"}, {8, 11, "A8"}, {8, 12, "A9"},
        {2, 14, "A10"}
    };
    int n = sizeof(acts) / sizeof(acts[0]);
    activitySelection(acts, n);
    // Selected: A1, A4, A8
    // Total: 4
    return 0;
}`}</pre>
          </Card>

          <Card className="mb-5">
            <CardTitle>C++ Implementation</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Activity {
    int start, finish;
    string name;
};

vector<Activity> activitySelection(vector<Activity>& acts) {
    // Sort by finish time
    sort(acts.begin(), acts.end(),
         [](const Activity& a, const Activity& b) {
             return a.finish < b.finish;
         });

    vector<Activity> selected;
    int lastFinish = -1;

    for (auto& act : acts) {
        if (act.start >= lastFinish) {
            selected.push_back(act);
            lastFinish = act.finish;
        }
    }
    return selected;
}

int main() {
    vector<Activity> acts = {
        {1,4,"A1"},{3,5,"A2"},{0,6,"A3"},{5,7,"A4"},
        {3,9,"A5"},{5,9,"A6"},{6,10,"A7"},{8,11,"A8"},
        {8,12,"A9"},{2,14,"A10"}
    };

    auto result = activitySelection(acts);
    cout << "Selected " << result.size() << " activities:" << endl;
    for (auto& a : result)
        cout << "  " << a.name << " [" << a.start << ", " << a.finish << "]" << endl;

    // Selected 4 activities: A1[1,4] A4[5,7] A8[8,11] ...
    return 0;
}`}</pre>
          </Card>
        </Section>

        {/* ── 3. Fractional Knapsack ── */}
        <Section id="fractional-knapsack">
          <SectionTitle subtitle="Maximize value in a weight-limited bag — fractions allowed">
            Fractional Knapsack Problem
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 mb-5">
            <Card>
              <CardTitle>Problem Statement</CardTitle>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Given a knapsack of capacity <strong className="text-white">W</strong> and{" "}
                <strong className="text-white">n items</strong>, each with a weight and value,
                maximize the <strong className="text-amber-400">total value</strong> in the knapsack.
                Unlike 0/1 Knapsack, you can take <strong className="text-white">fractions</strong> of an item.
              </p>
              <div className="bg-slate-950 rounded-lg p-3 font-mono text-xs text-slate-300">
                <p className="text-cyan-400 mb-1">Items (weight, value, ratio):</p>
                <p>Item1: 10kg, ₹60  → ratio 6.0</p>
                <p>Item2: 20kg, ₹100 → ratio 5.0</p>
                <p>Item3: 30kg, ₹120 → ratio 4.0</p>
                <p className="text-cyan-400 mt-2 mb-1">Capacity = 50kg → Best: ₹240</p>
                <p>Take all of Item1 + Item2 + 20/30 of Item3</p>
              </div>
            </Card>
            <Card>
              <CardTitle>Greedy Strategy</CardTitle>
              <ol className="space-y-2 text-sm text-slate-300 list-decimal pl-5 mb-3">
                <li>Compute <strong className="text-amber-400">value/weight ratio</strong> for each item.</li>
                <li>Sort items by ratio in <strong className="text-white">descending</strong> order.</li>
                <li>Take as much as possible from the highest-ratio item.</li>
                <li>Move to the next item, repeat until knapsack is full.</li>
                <li>If an item doesn't fit completely, take the fraction that fits.</li>
              </ol>
              <p className="text-slate-500 text-xs">
                This is provably optimal because every unit of weight should carry as much value as possible.
              </p>
            </Card>
          </div>

          {/* Complexity */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
            <ComplexityPill label="Sorting" value="O(n log n)" color="text-amber-400" />
            <ComplexityPill label="Fill scan" value="O(n)" color="text-cyan-400" />
            <ComplexityPill label="Overall" value="O(n log n)" color="text-emerald-400" />
          </div>

          {/* Visualizer */}
          <Card className="mb-5">
            <CardTitle>🎮 Interactive Fractional Knapsack Visualizer</CardTitle>
            <p className="text-slate-400 text-xs mb-4">
              Items are pre-sorted by V/W ratio. The progress bar on each item shows the fraction taken.
              Adjust capacity and rebuild to see how the solution changes.
            </p>
            <FractionalKnapsackVisualizer />
          </Card>

          {/* C Code */}
          <Card className="mb-5">
            <CardTitle>C Implementation</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`#include <stdio.h>
#include <stdlib.h>

typedef struct {
    double weight, value;
    double ratio;  // value / weight
} Item;

int cmpRatio(const void *a, const void *b) {
    double r = ((Item*)b)->ratio - ((Item*)a)->ratio;
    return (r > 0) - (r < 0);  // descending
}

double fractionalKnapsack(Item items[], int n, double capacity) {
    // Compute ratios
    for (int i = 0; i < n; i++)
        items[i].ratio = items[i].value / items[i].weight;

    // Sort by ratio descending
    qsort(items, n, sizeof(Item), cmpRatio);

    double totalValue = 0.0;
    double remaining  = capacity;

    for (int i = 0; i < n && remaining > 0; i++) {
        if (items[i].weight <= remaining) {
            // Take the whole item
            totalValue += items[i].value;
            remaining  -= items[i].weight;
            printf("Take all of item %d: weight=%.1f, value=%.1f\\n",
                   i+1, items[i].weight, items[i].value);
        } else {
            // Take a fraction
            double fraction = remaining / items[i].weight;
            totalValue += fraction * items[i].value;
            printf("Take %.1f%% of item %d: weight=%.1f, value=%.2f\\n",
                   fraction * 100, i+1, remaining, fraction * items[i].value);
            remaining = 0;
        }
    }

    printf("\\nMax value in knapsack: %.2f\\n", totalValue);
    return totalValue;
}

int main() {
    Item items[] = {
        {10, 60, 0},
        {20, 100, 0},
        {30, 120, 0}
    };
    int n = 3;
    double capacity = 50;

    fractionalKnapsack(items, n, capacity);
    // Take all of item 1: 10kg, ₹60
    // Take all of item 2: 20kg, ₹100
    // Take 66.7% of item 3: 20kg, ₹80
    // Max value: ₹240.00
    return 0;
}`}</pre>
          </Card>

          <Card className="mb-5">
            <CardTitle>C++ Implementation</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Item {
    double weight, value;
    double ratio() const { return value / weight; }
};

double fractionalKnapsack(vector<Item>& items, double capacity) {
    sort(items.begin(), items.end(),
         [](const Item& a, const Item& b) {
             return a.ratio() > b.ratio();  // descending ratio
         });

    double totalValue = 0.0;
    double remaining  = capacity;

    for (auto& item : items) {
        if (remaining <= 0) break;

        double take = min(item.weight, remaining);
        double fraction = take / item.weight;

        totalValue += fraction * item.value;
        remaining  -= take;

        cout << "Take " << fraction * 100 << "% of item"
             << " (w=" << item.weight << ", v=" << item.value
             << ", ratio=" << item.ratio() << ")"
             << " → +" << fraction * item.value << endl;
    }

    cout << "Total value: " << totalValue << endl;
    return totalValue;
}

int main() {
    vector<Item> items = {{10, 60}, {20, 100}, {30, 120}};
    double capacity = 50;
    fractionalKnapsack(items, capacity);
    // Total value: 240.00
    return 0;
}`}</pre>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <Card className="border-l-4 border-emerald-600">
              <p className="text-emerald-400 font-bold text-sm mb-2">✅ Fractional Knapsack (Greedy)</p>
              <BulletList color="text-emerald-400" items={[
                "Can take fractions of items",
                "Greedy: sort by ratio, take greedily",
                "O(n log n) time",
                "Always optimal with this greedy approach",
              ]} />
            </Card>
            <Card className="border-l-4 border-rose-600">
              <p className="text-rose-400 font-bold text-sm mb-2">❌ 0/1 Knapsack (NOT greedy-solvable)</p>
              <BulletList color="text-rose-400" items={[
                "Must take whole items or skip them",
                "Greedy fails — need Dynamic Programming",
                "O(n × W) time with DP",
                "Greedy gives wrong answer in many cases",
              ]} />
            </Card>
          </div>
        </Section>

        {/* ── 4. Huffman Coding ── */}
        <Section id="huffman">
          <SectionTitle subtitle="Optimal variable-length prefix-free encoding for data compression">
            Huffman Coding
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 mb-5">
            <Card>
              <CardTitle>Problem Statement</CardTitle>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Given a set of characters and their frequencies, assign binary codes such that:
              </p>
              <BulletList items={[
                "No code is a prefix of another (prefix-free)",
                "More frequent characters get shorter codes",
                "Total encoded length is minimized",
              ]} />
              <p className="text-slate-400 text-sm mt-3">
                Used in ZIP, GZIP, PNG, JPEG, MP3 — anywhere lossless data compression is needed.
              </p>
            </Card>
            <Card>
              <CardTitle>Greedy Strategy</CardTitle>
              <ol className="space-y-2 text-sm text-slate-300 list-decimal pl-5">
                <li>Create a leaf node for each character with its frequency.</li>
                <li>Insert all nodes into a <strong className="text-amber-400">min-heap</strong>.</li>
                <li>Extract the two nodes with the lowest frequency.</li>
                <li>Merge them: new internal node with freq = sum of the two.</li>
                <li>Insert the merged node back into the heap.</li>
                <li>Repeat steps 3–5 until only one node remains (the root).</li>
                <li>Assign codes: 0 for left branch, 1 for right branch.</li>
              </ol>
            </Card>
          </div>

          {/* Complexity */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            <ComplexityPill label="Build heap" value="O(n)" color="text-amber-400" />
            <ComplexityPill label="n-1 merges" value="O(n log n)" color="text-cyan-400" />
            <ComplexityPill label="Overall" value="O(n log n)" color="text-emerald-400" />
            <ComplexityPill label="Space" value="O(n)" color="text-purple-400" />
          </div>

          {/* Visualizer */}
          <Card className="mb-5">
            <CardTitle>🎮 Interactive Huffman Tree Builder</CardTitle>
            <p className="text-slate-400 text-xs mb-4">
              Type any string — character frequencies are computed automatically.
              Step through the merge process and see the final binary codes.
            </p>
            <HuffmanVisualizer />
          </Card>

          {/* Properties */}
          <Card className="mb-5">
            <CardTitle>Key Properties of Huffman Codes</CardTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {[
                ["Prefix-Free", "No codeword is a prefix of another. This allows unambiguous decoding — you never need lookahead.", "text-cyan-400"],
                ["Optimal Prefix Code", "Huffman generates the optimal (minimum expected length) prefix-free binary code for a given set of frequencies.", "text-emerald-400"],
                ["Full Binary Tree", "Every internal node in a Huffman tree has exactly two children — no wasted internal nodes.", "text-amber-400"],
                ["Variable Length", "Different characters get different code lengths. High-frequency chars: 1–3 bits. Low-frequency: many bits.", "text-purple-400"],
              ].map(([title, desc, color]) => (
                <div key={title} className="bg-slate-900 rounded-xl p-4">
                  <p className={`font-bold text-sm mb-1 ${color}`}>{title}</p>
                  <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* C implementation */}
          <Card className="mb-5">
            <CardTitle>C Implementation</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_CHARS 256

typedef struct Node {
    char ch;
    int freq;
    struct Node *left, *right;
} Node;

typedef struct {
    Node** data;
    int size;
} MinHeap;

Node* newNode(char ch, int freq) {
    Node* n = malloc(sizeof(Node));
    n->ch = ch; n->freq = freq;
    n->left = n->right = NULL;
    return n;
}

void swap(Node** a, Node** b) { Node* t = *a; *a = *b; *b = t; }

// Min-heapify down
void heapifyDown(MinHeap* h, int i) {
    int smallest = i;
    int l = 2*i+1, r = 2*i+2;
    if (l < h->size && h->data[l]->freq < h->data[smallest]->freq) smallest = l;
    if (r < h->size && h->data[r]->freq < h->data[smallest]->freq) smallest = r;
    if (smallest != i) {
        swap(&h->data[i], &h->data[smallest]);
        heapifyDown(h, smallest);
    }
}

Node* extractMin(MinHeap* h) {
    Node* min = h->data[0];
    h->data[0] = h->data[--h->size];
    heapifyDown(h, 0);
    return min;
}

void insertHeap(MinHeap* h, Node* n) {
    h->data[h->size] = n;
    int i = h->size++;
    while (i && h->data[(i-1)/2]->freq > h->data[i]->freq) {
        swap(&h->data[(i-1)/2], &h->data[i]);
        i = (i-1)/2;
    }
}

// Print Huffman codes
void printCodes(Node* root, char* code, int depth) {
    if (!root) return;
    if (root->ch) {
        code[depth] = '\\0';
        printf("  '%c' : %s\\n", root->ch, depth ? code : "0");
        return;
    }
    code[depth] = '0'; printCodes(root->left,  code, depth+1);
    code[depth] = '1'; printCodes(root->right, code, depth+1);
}

void huffman(char* chars, int* freqs, int n) {
    MinHeap h;
    h.data = malloc(n * sizeof(Node*));
    h.size = 0;

    for (int i = 0; i < n; i++)
        insertHeap(&h, newNode(chars[i], freqs[i]));

    while (h.size > 1) {
        Node* left  = extractMin(&h);
        Node* right = extractMin(&h);
        Node* merged = newNode('\\0', left->freq + right->freq);
        merged->left = left; merged->right = right;
        insertHeap(&h, merged);
    }

    char code[MAX_CHARS];
    printf("Huffman Codes:\\n");
    printCodes(h.data[0], code, 0);
    free(h.data);
}

int main() {
    char   chars[] = {'A','B','C','D','E','F'};
    int    freqs[] = { 5,  9, 12, 13, 16, 45};
    int n = 6;
    huffman(chars, freqs, n);
    // 'F' : 0        (freq 45 → shortest code)
    // 'C' : 100
    // 'D' : 101
    // 'A' : 1100
    // 'B' : 1101
    // 'E' : 111
    return 0;
}`}</pre>
          </Card>

          <Card className="mb-5">
            <CardTitle>C++ Implementation (using std::priority_queue)</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">{`#include <iostream>
#include <queue>
#include <unordered_map>
#include <string>
using namespace std;

struct Node {
    char ch;
    int freq;
    Node *left, *right;
    Node(char c, int f) : ch(c), freq(f), left(nullptr), right(nullptr) {}
};

// Min-heap comparator
struct Cmp {
    bool operator()(Node* a, Node* b) { return a->freq > b->freq; }
};

void generateCodes(Node* root, string code, unordered_map<char, string>& codes) {
    if (!root) return;
    if (root->ch) { codes[root->ch] = code.empty() ? "0" : code; return; }
    generateCodes(root->left,  code + "0", codes);
    generateCodes(root->right, code + "1", codes);
}

unordered_map<char, string> huffman(unordered_map<char, int>& freq) {
    priority_queue<Node*, vector<Node*>, Cmp> pq;

    for (auto& [ch, f] : freq)
        pq.push(new Node(ch, f));

    while (pq.size() > 1) {
        Node* left  = pq.top(); pq.pop();
        Node* right = pq.top(); pq.pop();
        Node* merged = new Node('\\0', left->freq + right->freq);
        merged->left  = left;
        merged->right = right;
        pq.push(merged);
    }

    unordered_map<char, string> codes;
    generateCodes(pq.top(), "", codes);
    return codes;
}

int main() {
    unordered_map<char, int> freq = {
        {'A',5},{'B',9},{'C',12},{'D',13},{'E',16},{'F',45}
    };

    auto codes = huffman(freq);

    int totalBits = 0;
    cout << "Char  Freq  Code" << endl;
    for (auto& [ch, code] : codes) {
        cout << "  " << ch << "     " << freq[ch] << "   " << code << endl;
        totalBits += freq[ch] * code.length();
    }
    cout << "Total bits: " << totalBits << endl;
    // Compare: fixed 3-bit encoding = 6*3 = 18 bits per char
    // Huffman saves significant space on larger texts

    return 0;
}`}</pre>
          </Card>

          <TipBox>
            Huffman coding is provably optimal for fixed-symbol codes. Its optimality proof uses a greedy exchange
            argument: swapping two symbols in any non-Huffman tree so the more frequent one gets a shorter code
            always reduces (or maintains) total cost — building up to the conclusion that the Huffman tree is optimal.
          </TipBox>
        </Section>

        {/* ── 5. Other Greedy Algorithms ── */}
        <Section id="other-greedy">
          <SectionTitle subtitle="More classic greedy problems and their strategies">
            Other Classic Greedy Algorithms
          </SectionTitle>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                title: "Job Sequencing with Deadlines",
                icon: "📋",
                color: "border-cyan-700",
                desc: "Maximize profit by scheduling jobs before their deadlines. Greedy: sort by profit descending, schedule each job in the latest available slot before its deadline.",
                complexity: "O(n²) naive / O(n log n) with DSU",
              },
              {
                title: "Coin Change (Canonical Systems)",
                icon: "🪙",
                color: "border-amber-700",
                desc: "For standard coin denominations (1, 5, 10, 25 cents), greedily pick the largest coin ≤ remaining amount. Fails for arbitrary coin sets — needs DP.",
                complexity: "O(n) for standard coins",
              },
              {
                title: "Dijkstra's Shortest Path",
                icon: "🗺️",
                color: "border-purple-700",
                desc: "Greedily picks the unvisited vertex with the smallest tentative distance. Works on non-negative weighted graphs. Fails with negative edges.",
                complexity: "O((V+E) log V) with min-heap",
              },
              {
                title: "Prim's & Kruskal's (MST)",
                icon: "🌲",
                color: "border-emerald-700",
                desc: "Both are greedy MST algorithms. Prim's grows a tree vertex by vertex; Kruskal's processes globally sorted edges and adds non-cycle edges.",
                complexity: "O((V+E) log V) / O(E log E)",
              },
              {
                title: "Egyptian Fraction",
                icon: "🏺",
                color: "border-rose-700",
                desc: "Represent any fraction p/q as a sum of distinct unit fractions. Greedy: always subtract the largest unit fraction ≤ p/q, repeat on the remainder.",
                complexity: "Variable — terminates but depth can be large",
              },
              {
                title: "Interval Scheduling Minimization",
                icon: "📅",
                color: "border-violet-700",
                desc: "Minimize the number of machines (rooms, resources) to schedule all activities without conflict. Greedy: sort by start time, assign to the machine with the earliest free time.",
                complexity: "O(n log n)",
              },
            ].map((item) => (
              <Card key={item.title} className={`border-l-4 ${item.color}`}>
                <div className="flex items-start gap-3 mb-2">
                  <span className="text-2xl">{item.icon}</span>
                  <p className="text-white font-bold text-sm">{item.title}</p>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed mb-2">{item.desc}</p>
                <span className="font-mono text-xs text-amber-400">{item.complexity}</span>
              </Card>
            ))}
          </div>
        </Section>

        {/* ── 6. Complexity Summary ── */}
        <Section id="complexity">
          <SectionTitle>Time & Space Complexity Summary</SectionTitle>
          <div className="w-full min-w-0 overflow-hidden">
            <table className="w-full table-fixed border-collapse text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
              <thead>
                <tr className="bg-slate-800">
                  <th className="px-1 py-2 sm:px-3 sm:py-3 text-left text-slate-300 rounded-tl-xl break-words leading-tight">Algorithm</th>
                  <th className="px-1 py-2 sm:px-3 sm:py-3 text-center text-amber-400 break-words leading-tight">Time</th>
                  <th className="px-1 py-2 sm:px-3 sm:py-3 text-center text-purple-400 break-words leading-tight">Space</th>
                  <th className="px-1 py-2 sm:px-3 sm:py-3 text-center text-cyan-400 break-words leading-tight">Greedy Strategy</th>
                  <th className="px-1 py-2 sm:px-3 sm:py-3 text-center text-emerald-400 rounded-tr-xl break-words leading-tight">Optimal?</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Activity Selection", "O(n log n)", "O(1)", "Earliest finish time first", "✅ Always"],
                  ["Fractional Knapsack", "O(n log n)", "O(1)", "Highest value/weight ratio first", "✅ Always"],
                  ["0/1 Knapsack (Greedy)", "O(n log n)", "O(1)", "Highest ratio first", "❌ Not always"],
                  ["Huffman Coding", "O(n log n)", "O(n)", "Merge two lowest-frequency nodes", "✅ Always"],
                  ["Job Sequencing", "O(n²)", "O(n)", "Highest profit, latest free slot", "✅ Always"],
                  ["Coin Change (standard)", "O(n)", "O(1)", "Largest coin ≤ remainder", "✅ Standard coins only"],
                  ["Dijkstra's SSSP", "O((V+E) log V)", "O(V)", "Closest unvisited vertex", "✅ Non-negative weights"],
                  ["Prim's MST", "O((V+E) log V)", "O(V+E)", "Min crossing edge to tree", "✅ Always"],
                  ["Kruskal's MST", "O(E log E)", "O(V+E)", "Cheapest non-cycle edge globally", "✅ Always"],
                ].map(([algo, time, space, strategy, opt], i) => (
                  <tr key={i} className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-900/30" : ""}`}>
                    <td className="px-1 py-2 sm:px-3 sm:py-3 text-white font-medium break-words leading-tight">{algo}</td>
                    <td className="px-1 py-2 sm:px-3 sm:py-3 text-center font-mono text-amber-400 text-xs break-words leading-tight">{time}</td>
                    <td className="px-1 py-2 sm:px-3 sm:py-3 text-center font-mono text-purple-400 text-xs break-words leading-tight">{space}</td>
                    <td className="px-1 py-2 sm:px-3 sm:py-3 text-slate-400 text-xs break-words leading-tight">{strategy}</td>
                    <td className="px-1 py-2 sm:px-3 sm:py-3 text-center text-xs break-words leading-tight">
                      <span className={opt.startsWith("✅") ? "text-emerald-400" : "text-rose-400"}>{opt}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 7. Quiz ── */}
        <Section id="quiz">
          <SectionTitle subtitle="10 questions on greedy algorithms, Activity Selection, Knapsack, and Huffman">
            MCQ Quiz
          </SectionTitle>
          <Quiz />
        </Section>

        {/* ── 8. Interview Questions ── */}
        <Section id="interview">
          <SectionTitle>Interview Questions</SectionTitle>
          <div className="space-y-3">
            {[
              "What is a greedy algorithm? What two conditions must hold for it to give an optimal solution?",
              "Explain the Activity Selection Problem and prove why sorting by finish time is optimal.",
              "What is the difference between Fractional Knapsack and 0/1 Knapsack? Why does greedy fail for 0/1?",
              "Explain Huffman Coding step by step. What data structure is used and why?",
              "What is the time complexity of Huffman Coding? How would you decode a Huffman-encoded message?",
              "Give an example where a greedy algorithm fails and dynamic programming is needed instead.",
              "What is the greedy choice property? How do you prove it for the Activity Selection Problem?",
              "How does Huffman Coding guarantee prefix-free codes? Why is the prefix-free property important?",
              "Design a greedy algorithm for Job Sequencing with deadlines to maximize profit.",
              "Explain how Dijkstra's algorithm is greedy. Why does it fail on negative edge weights?",
            ].map((q, i) => (
              <div key={i} className="flex gap-3 bg-slate-800 rounded-xl px-4 py-3">
                <span className="text-amber-500 font-bold text-sm shrink-0 w-6">{i + 1}.</span>
                <p className="text-slate-300 text-sm">{q}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 9. LeetCode ── */}
        <Section id="leetcode">
    <SectionTitle>Recommended LeetCode Problems</SectionTitle>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
        {[
              { num: 455,  title: "Assign Cookies",                         diff: "Easy",   tags: ["Greedy", "Sorting"] },
              { num: 860,  title: "Lemonade Change",                        diff: "Easy",   tags: ["Greedy"] },
              { num: 1005, title: "Maximize Sum after K Negations",         diff: "Easy",   tags: ["Greedy", "Sorting"] },
              { num: 435,  title: "Non-overlapping Intervals",              diff: "Medium", tags: ["Activity Selection", "Greedy"] },
              { num: 452,  title: "Minimum Number of Arrows to Burst Balloons", diff: "Medium", tags: ["Greedy", "Intervals"] },
              { num: 134,  title: "Gas Station",                            diff: "Medium", tags: ["Greedy", "Circular"] },
              { num: 406,  title: "Queue Reconstruction by Height",         diff: "Medium", tags: ["Greedy", "Sorting"] },
              { num: 763,  title: "Partition Labels",                       diff: "Medium", tags: ["Greedy", "Intervals"] },
              { num: 621,  title: "Task Scheduler",                         diff: "Medium", tags: ["Greedy", "Priority Queue"] },
              { num: 1353, title: "Maximum Number of Events That Can Be Attended", diff: "Medium", tags: ["Greedy", "Heap"] },
              { num: 871,  title: "Minimum Number of Refueling Stops",      diff: "Hard",   tags: ["Greedy", "DP", "Heap"] },
              { num: 1383, title: "Maximum Performance of a Team",          diff: "Hard",   tags: ["Greedy", "Min-Heap"] },
            ].map(({ num, title, diff, tags }) => (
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

                <div className="flex items-center gap-1 sm:gap-2 shrink-0 whitespace-nowrap">
                    <span className="text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">
                        {tags[0]}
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

        {/* ── 10. Quick Revision ── */}
        <div className="bg-gradient-to-br from-amber-950/60 to-slate-900 border border-amber-800/60 p-8 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold text-amber-400 mb-5">⚡ Quick Revision Notes</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              "Greedy = make the locally optimal choice at each step, never look back",
              "Two required conditions: Greedy Choice Property + Optimal Substructure",
              "Activity Selection: sort by finish time → pick earliest-finishing compatible activity → O(n log n)",
              "Fractional Knapsack: sort by value/weight ratio → take greedily → O(n log n). Always optimal",
              "0/1 Knapsack: greedy FAILS. Items must be taken whole → use Dynamic Programming instead",
              "Huffman Coding: repeatedly merge two lowest-frequency nodes using a min-heap → O(n log n)",
              "Huffman codes are prefix-free (no code is a prefix of another) → unambiguous decoding",
              "Higher frequency character → shorter code; lower frequency → longer code (closer to root)",
              "Greedy proof technique: Exchange Argument — show swapping greedy choice never worsens the solution",
              "MST algorithms (Prim's, Kruskal's) are greedy — both proven by the Cut Property",
              "Dijkstra's is greedy — fails on negative weights because past choices may need revision",
              "When greedy fails: 0/1 Knapsack, Coin Change (arbitrary coins), TSP, Longest Path",
            ].map((note, i) => (
              <div key={i} className="flex items-start gap-2 text-slate-300 text-xs">
                <span className="text-amber-500 mt-0.5 shrink-0">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}