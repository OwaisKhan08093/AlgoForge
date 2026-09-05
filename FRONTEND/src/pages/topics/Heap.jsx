import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   1. SYNTAX HIGHLIGHTING & EDITORIAL CODE
───────────────────────────────────────── */
const KW_LIST =
  "int|void|char|bool|string|vector|queue|priority_queue|greater|pair|stack|unordered_map|set|struct|class|public|private|for|while|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|define|include";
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
   3. SVG HEAP TREE & ARRAY LAYOUT ENGINE
───────────────────────────────────────── */

// Complete binary tree coordinates for up to 15 nodes (4 levels)
function computeCompleteTreePositions(n) {
  const positions = [];
  const levelConfig = [
    { y: 45, xs: [360] },
    { y: 120, xs: [190, 530] },
    { y: 195, xs: [100, 280, 440, 620] },
    { y: 270, xs: [55, 145, 235, 325, 395, 485, 575, 665] },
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

function HeapTreeSVG({ arr, highlight = [], swapPair = [], sorted = [], activeSize = null }) {
  const n = arr.length;
  const effectiveSize = activeSize !== null ? activeSize : n;
  const pos = computeCompleteTreePositions(n);

  const edges = [];
  for (let i = 0; i < effectiveSize; i++) {
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if (l < effectiveSize) edges.push([i, l]);
    if (r < effectiveSize) edges.push([i, r]);
  }

  return (
    <div className="w-full max-w-full min-w-0 overflow-x-auto py-2">
      <svg
        viewBox="0 0 720 320"
        className="w-full h-auto min-w-[280px] sm:min-w-[340px] max-h-[300px] select-none mx-auto"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Edges */}
        {edges.map(([pIdx, cIdx], i) => {
          if (!pos[pIdx] || !pos[cIdx]) return null;
          const isSwapEdge =
            (swapPair.includes(pIdx) && swapPair.includes(cIdx));
          return (
            <line
              key={`edge-${i}`}
              x1={pos[pIdx].x}
              y1={pos[pIdx].y}
              x2={pos[cIdx].x}
              y2={pos[cIdx].y}
              stroke={isSwapEdge ? "#DC2626" : "#94A3B8"}
              strokeWidth={isSwapEdge ? "3" : "2"}
              strokeDasharray={isSwapEdge ? "4 2" : "none"}
            />
          );
        })}

        {/* Nodes */}
        {arr.map((val, i) => {
          if (!pos[i]) return null;
          const inActiveHeap = activeSize === null || i < activeSize;
          const isSwap = swapPair.includes(i);
          const isHighlight = highlight.includes(i);
          const isSorted = sorted.includes(i);

          let fill = "#FFFFFF";
          let stroke = "#2563EB";
          let textFill = "#0F172A";

          if (!inActiveHeap || isSorted) {
            fill = "#F5F3FF";
            stroke = "#9333EA";
            textFill = "#6B21A8";
          } else if (isSwap) {
            fill = "#FEE2E2";
            stroke = "#DC2626";
            textFill = "#991B1B";
          } else if (isHighlight) {
            fill = "#FEF3C7";
            stroke = "#D97706";
            textFill = "#92400E";
          }

          return (
            <g key={`node-${i}`} className="transition-transform duration-200">
              <circle
                cx={pos[i].x}
                cy={pos[i].y}
                r="22"
                fill={fill}
                stroke={stroke}
                strokeWidth="2.5"
                className="drop-shadow-2xs"
              />
              <text
                x={pos[i].x}
                y={pos[i].y + 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill={textFill}
                fontFamily="monospace"
              >
                {val}
              </text>
              <text
                x={pos[i].x}
                y={pos[i].y - 28}
                textAnchor="middle"
                fontSize="10"
                fill="#64748B"
                fontWeight="600"
                fontFamily="monospace"
              >
                [{i}]
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function HeapArrayBar({ arr, highlight = [], swapPair = [], sorted = [], activeSize = null }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 sm:p-4 my-2">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
          Array Representation:
        </span>
        <span className="text-[11px] font-mono text-slate-500">
          Length: <strong className="text-slate-900">{arr.length}</strong>
        </span>
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        {arr.map((val, i) => {
          const inActiveHeap = activeSize === null || i < activeSize;
          const isSwap = swapPair.includes(i);
          const isHighlight = highlight.includes(i);
          const isSorted = sorted.includes(i);

          let cellClass = "bg-white text-slate-900 border-slate-300";
          if (!inActiveHeap || isSorted) {
            cellClass = "bg-purple-50 text-purple-900 border-purple-300 font-bold";
          } else if (isSwap) {
            cellClass = "bg-rose-100 text-rose-900 border-rose-400 font-bold ring-2 ring-rose-400";
          } else if (isHighlight) {
            cellClass = "bg-amber-100 text-amber-950 border-amber-400 font-bold ring-2 ring-amber-400";
          }

          return (
            <div key={i} className="flex flex-col items-center">
              <div
                className={`flex h-9 min-w-[38px] sm:min-w-[42px] px-2 items-center justify-center rounded-lg border font-mono text-xs sm:text-sm shadow-2xs transition-all ${cellClass}`}
              >
                {val}
              </div>
              <span className="text-[10px] font-mono text-slate-500 mt-1 font-semibold">
                [{i}]
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   4. PRIMARY INTERACTIVE HEAP VISUALIZER
───────────────────────────────────────── */

// Generates step-by-step Sift-Up insertion steps
function generateInsertSteps(currentArr, newVal, type) {
  const arr = [...currentArr, newVal];
  const steps = [];
  const n = arr.length;
  let idx = n - 1;

  steps.push({
    arr: [...arr],
    highlight: [idx],
    swapPair: [],
    label: `Step 1: Append value ${newVal} to the end of the array at index [${idx}]. Shape remains a Complete Binary Tree.`,
  });

  while (idx > 0) {
    const parentIdx = Math.floor((idx - 1) / 2);
    steps.push({
      arr: [...arr],
      highlight: [idx, parentIdx],
      swapPair: [],
      label: `Compare child [${idx}] (${arr[idx]}) with parent [${parentIdx}] (${arr[parentIdx]}).`,
    });

    const violates =
      type === "max" ? arr[idx] > arr[parentIdx] : arr[idx] < arr[parentIdx];

    if (violates) {
      steps.push({
        arr: [...arr],
        highlight: [],
        swapPair: [idx, parentIdx],
        label: `Violation detected (${type === "max" ? `${arr[idx]} > ${arr[parentIdx]}` : `${arr[idx]} < ${arr[parentIdx]}`})! Swap [${idx}] ↔ [${parentIdx}].`,
      });

      [arr[idx], arr[parentIdx]] = [arr[parentIdx], arr[idx]];

      steps.push({
        arr: [...arr],
        highlight: [parentIdx],
        swapPair: [],
        label: `Swapped. The value ${newVal} is now at index [${parentIdx}]. Continue sifting up.`,
      });
      idx = parentIdx;
    } else {
      steps.push({
        arr: [...arr],
        highlight: [idx],
        swapPair: [],
        label: `Heap property satisfied (${type === "max" ? `${arr[idx]} ≤ ${arr[parentIdx]}` : `${arr[idx]} ≥ ${arr[parentIdx]}`}). Sift up complete!`,
      });
      break;
    }
  }

  steps.push({
    arr: [...arr],
    highlight: [],
    swapPair: [],
    label: `✅ Value ${newVal} successfully inserted into the ${type === "max" ? "Max" : "Min"} Heap!`,
  });

  return steps;
}

// Generates step-by-step Extract Root steps
function generateExtractSteps(currentArr, type) {
  if (currentArr.length === 0) return [];
  if (currentArr.length === 1) {
    return [
      {
        arr: [],
        highlight: [],
        swapPair: [],
        label: `Extracted only element ${currentArr[0]}. Heap is now empty.`,
      },
    ];
  }

  const arr = [...currentArr];
  const steps = [];
  const rootVal = arr[0];
  const lastVal = arr[arr.length - 1];

  steps.push({
    arr: [...arr],
    highlight: [0],
    swapPair: [],
    label: `Step 1: Save root value (${rootVal}) to return. Swap root with the last element (${lastVal}) at index [${arr.length - 1}].`,
  });

  steps.push({
    arr: [...arr],
    highlight: [],
    swapPair: [0, arr.length - 1],
    label: `Swap root [0] (${rootVal}) with last leaf [${arr.length - 1}] (${lastVal}).`,
  });

  [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
  arr.pop(); // remove extracted root

  steps.push({
    arr: [...arr],
    highlight: [0],
    swapPair: [],
    label: `Removed ${rootVal}. The new temporary root is ${arr[0]}. Now sift down to restore the heap property.`,
  });

  let i = 0;
  const n = arr.length;

  while (true) {
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    let target = i;

    if (l < n) {
      if (type === "max" ? arr[l] > arr[target] : arr[l] < arr[target]) {
        target = l;
      }
    }
    if (r < n) {
      if (type === "max" ? arr[r] > arr[target] : arr[r] < arr[target]) {
        target = r;
      }
    }

    if (target === i) {
      steps.push({
        arr: [...arr],
        highlight: [i],
        swapPair: [],
        label: `Node [${i}] (${arr[i]}) satisfies the heap property with all children. Sift down finished!`,
      });
      break;
    }

    const childName = target === l ? "left" : "right";
    steps.push({
      arr: [...arr],
      highlight: [i, l, r].filter((idx) => idx < n),
      swapPair: [],
      label: `Compare [${i}] (${arr[i]}) with children. The dominant child is ${childName} child [${target}] (${arr[target]}).`,
    });

    steps.push({
      arr: [...arr],
      highlight: [],
      swapPair: [i, target],
      label: `Swap node [${i}] ↔ dominant child [${target}].`,
    });

    [arr[i], arr[target]] = [arr[target], arr[i]];

    steps.push({
      arr: [...arr],
      highlight: [target],
      swapPair: [],
      label: `Swapped. Continue sifting down from index [${target}].`,
    });

    i = target;
  }

  steps.push({
    arr: [...arr],
    highlight: [],
    swapPair: [],
    label: `✅ Extraction complete! Returned root: ${rootVal}. Heap property restored.`,
  });

  return steps;
}

// Generates step-by-step Build Heap steps (Bottom-up O(N))
function generateBuildHeapSteps(input, type) {
  const arr = [...input];
  const n = arr.length;
  const steps = [];

  steps.push({
    arr: [...arr],
    highlight: [],
    swapPair: [],
    label: `Start: Unsorted array of ${n} elements. Last non-leaf index is ⌊${n}/2⌋ - 1 = ${
      Math.floor(n / 2) - 1
    }.`,
  });

  function siftDown(a, i, size) {
    let root = i;
    while (true) {
      const l = 2 * root + 1;
      const r = 2 * root + 2;
      let target = root;

      if (l < size && (type === "max" ? a[l] > a[target] : a[l] < a[target])) {
        target = l;
      }
      if (r < size && (type === "max" ? a[r] > a[target] : a[r] < a[target])) {
        target = r;
      }
      if (target === root) break;

      steps.push({
        arr: [...a],
        highlight: [root, l, r].filter((x) => x < size),
        swapPair: [root, target],
        label: `Heapify at index [${root}]: ${a[root]} violates property with child [${target}] (${a[target]}). Swap them.`,
      });

      [a[root], a[target]] = [a[target], a[root]];

      steps.push({
        arr: [...a],
        highlight: [target],
        swapPair: [],
        label: `Swapped → continue sifting down from [${target}].`,
      });
      root = target;
    }
  }

  const startIdx = Math.floor(n / 2) - 1;
  for (let i = startIdx; i >= 0; i--) {
    steps.push({
      arr: [...arr],
      highlight: [i],
      swapPair: [],
      label: `Process non-leaf node at index [${i}] (value = ${arr[i]}). Sift down.`,
    });
    siftDown(arr, i, n);
  }

  steps.push({
    arr: [...arr],
    highlight: [0],
    swapPair: [],
    label: `✅ ${type === "max" ? "Max" : "Min"} Heap successfully built in O(N) time! Root = ${arr[0]}.`,
  });

  return steps;
}

// Generates step-by-step Heap Sort steps
function generateHeapSortSteps(input) {
  const arr = [...input];
  const n = arr.length;
  const steps = [];
  const sortedIndices = [];

  steps.push({
    arr: [...arr],
    highlight: [],
    swapPair: [],
    sorted: [],
    activeSize: n,
    label: `Heap Sort: Phase 1 — Build Max Heap from [${arr.join(", ")}].`,
  });

  function siftDown(a, i, size) {
    let root = i;
    while (true) {
      const l = 2 * root + 1;
      const r = 2 * root + 2;
      let largest = root;
      if (l < size && a[l] > a[largest]) largest = l;
      if (r < size && a[r] > a[largest]) largest = r;
      if (largest === root) break;

      steps.push({
        arr: [...a],
        highlight: [root, l, r].filter((x) => x < size),
        swapPair: [root, largest],
        sorted: [...sortedIndices],
        activeSize: size,
        label: `Build phase: Heapify at [${root}], swap with larger child [${largest}] (${a[largest]}).`,
      });
      [a[root], a[largest]] = [a[largest], a[root]];
      root = largest;
    }
  }

  // Phase 1: Build Max Heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(arr, i, n);
  }

  steps.push({
    arr: [...arr],
    highlight: [0],
    swapPair: [],
    sorted: [],
    activeSize: n,
    label: `Max Heap built! Root ${arr[0]} is the global maximum. Phase 2: Repeatedly swap root with last unsorted element.`,
  });

  // Phase 2: Extraction loop
  for (let end = n - 1; end > 0; end--) {
    steps.push({
      arr: [...arr],
      highlight: [0],
      swapPair: [0, end],
      sorted: [...sortedIndices],
      activeSize: end + 1,
      label: `Swap current maximum root (${arr[0]}) with last active element [${end}] (${arr[end]}).`,
    });

    [arr[0], arr[end]] = [arr[end], arr[0]];
    sortedIndices.push(end);

    steps.push({
      arr: [...arr],
      highlight: [],
      swapPair: [],
      sorted: [...sortedIndices],
      activeSize: end,
      label: `Element ${arr[end]} locked in final sorted position [${end}]. Active heap size shrunk to ${end}.`,
    });

    if (end > 1) {
      siftDown(arr, 0, end);
    }
  }

  sortedIndices.push(0);
  steps.push({
    arr: [...arr],
    highlight: [],
    swapPair: [],
    sorted: [...sortedIndices],
    activeSize: 0,
    label: `✅ Heap Sort complete! In-place sorted result: [${arr.join(", ")}]. Time: O(N log N), Extra Space: O(1).`,
  });

  return steps;
}

function InteractiveHeapSandbox() {
  const DEFAULT_MAX_HEAP = [90, 75, 80, 45, 60, 55, 70, 20, 35, 50];
  const [heapType, setHeapType] = useState("max");
  const [heapArray, setHeapArray] = useState(DEFAULT_MAX_HEAP);
  const [inputValue, setInputValue] = useState("");
  const [peekNotice, setPeekNotice] = useState(null);

  // Stepping engine
  const [steps, setSteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const timerRef = useRef(null);

  const curState =
    steps.length > 0
      ? steps[stepIdx]
      : {
          arr: heapArray,
          highlight: [],
          swapPair: [],
          sorted: [],
          activeSize: null,
          label: `Ready. ${heapType === "max" ? "Max Heap" : "Min Heap"} contains ${
            heapArray.length
          } elements. Root is ${heapArray[0] ?? "none"}.`,
        };

  // Keep array synced when steps finish
  const syncToFinalState = (sList) => {
    if (sList.length > 0) {
      setHeapArray(sList[sList.length - 1].arr);
    }
  };

  const handleInsert = (e) => {
    e.preventDefault();
    const val = parseInt(inputValue, 10);
    if (isNaN(val)) return;
    if (heapArray.length >= 15) {
      alert("Heap visualizer capacity is capped at 15 nodes for clean readability.");
      return;
    }
    const newSteps = generateInsertSteps(heapArray, val, heapType);
    setSteps(newSteps);
    setStepIdx(0);
    setIsPlaying(false);
    syncToFinalState(newSteps);
    setInputValue("");
    setPeekNotice(null);
  };

  const handleExtract = () => {
    if (heapArray.length === 0) return;
    const newSteps = generateExtractSteps(heapArray, heapType);
    setSteps(newSteps);
    setStepIdx(0);
    setIsPlaying(false);
    syncToFinalState(newSteps);
    setPeekNotice(null);
  };

  const handlePeek = () => {
    if (heapArray.length === 0) return;
    const val = heapArray[0];
    setPeekNotice(
      `Peek ${heapType === "max" ? "Maximum" : "Minimum"}: Root at index [0] is ${val}. Time Complexity = O(1).`
    );
    setSteps([
      {
        arr: heapArray,
        highlight: [0],
        swapPair: [],
        sorted: [],
        activeSize: null,
        label: `Peek ${heapType === "max" ? "Max" : "Min"}: heap[0] = ${val} accessed in O(1) time without modifying the tree.`,
      },
    ]);
    setStepIdx(0);
  };

  const handleBuildHeap = () => {
    const unsorted = [14, 82, 33, 91, 5, 48, 72, 60, 26, 19];
    const newSteps = generateBuildHeapSteps(unsorted, heapType);
    setSteps(newSteps);
    setStepIdx(0);
    setIsPlaying(false);
    syncToFinalState(newSteps);
    setPeekNotice(null);
  };

  const handleHeapSort = () => {
    const data = [42, 17, 89, 8, 23, 64, 55, 31];
    const newSteps = generateHeapSortSteps(data);
    setSteps(newSteps);
    setStepIdx(0);
    setIsPlaying(false);
    setPeekNotice(null);
  };

  const handleReset = () => {
    const initial =
      heapType === "max"
        ? [90, 75, 80, 45, 60, 55, 70, 20, 35, 50]
        : [10, 25, 15, 40, 30, 35, 20, 80, 65, 50];
    setHeapArray(initial);
    setSteps([]);
    setStepIdx(0);
    setIsPlaying(false);
    setPeekNotice(null);
  };

  const handleToggleType = (t) => {
    setHeapType(t);
    const initial =
      t === "max"
        ? [90, 75, 80, 45, 60, 55, 70, 20, 35, 50]
        : [10, 25, 15, 40, 30, 35, 20, 80, 65, 50];
    setHeapArray(initial);
    setSteps([]);
    setStepIdx(0);
    setIsPlaying(false);
    setPeekNotice(null);
  };

  // Play / Pause timer
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev + 1 < steps.length) {
            return prev + 1;
          } else {
            setIsPlaying(false);
            return prev;
          }
        });
      }, 700);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, steps.length]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs my-6">
      {/* Visualizer Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
            Heap Mode:
          </span>
          <div className="inline-flex rounded-lg border border-slate-300 p-0.5 bg-slate-100">
            <button
              type="button"
              onClick={() => handleToggleType("max")}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-mono font-bold transition-all ${
                heapType === "max"
                  ? "bg-white text-slate-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              ▲ Max Heap
            </button>
            <button
              type="button"
              onClick={() => handleToggleType("min")}
              className={`cursor-pointer rounded-md px-3 py-1 text-xs font-mono font-bold transition-all ${
                heapType === "min"
                  ? "bg-white text-slate-950 shadow-2xs"
                  : "text-slate-600 hover:text-slate-950"
              }`}
            >
              ▼ Min Heap
            </button>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExtract}
            disabled={heapArray.length === 0}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-rose-50 px-3 py-1.5 text-xs font-mono font-bold text-rose-800 hover:bg-rose-100 transition-colors disabled:opacity-40"
          >
            <span>✂ Extract Root</span>
          </button>
          <button
            type="button"
            onClick={handlePeek}
            disabled={heapArray.length === 0}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-blue-300 bg-blue-50 px-3 py-1.5 text-xs font-mono font-bold text-blue-800 hover:bg-blue-100 transition-colors disabled:opacity-40"
          >
            <span>👁 Peek Root</span>
          </button>
          <button
            type="button"
            onClick={handleBuildHeap}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-mono font-bold text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <span>⚡ Build Heap O(N)</span>
          </button>
          <button
            type="button"
            onClick={handleHeapSort}
            className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-purple-300 bg-purple-50 px-3 py-1.5 text-xs font-mono font-bold text-purple-800 hover:bg-purple-100 transition-colors"
          >
            <span>🔄 Heap Sort</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-mono text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <span>↻ Reset</span>
          </button>
        </div>
      </div>

      {/* Insert Input Bar */}
      <form onSubmit={handleInsert} className="flex flex-wrap items-center gap-2 mb-4">
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter integer (e.g. 65)"
          className="h-9 w-48 rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="cursor-pointer inline-flex h-9 items-center justify-center rounded-lg bg-blue-600 px-4 font-mono text-xs font-bold text-white transition-colors hover:bg-blue-700"
        >
          + Insert (Sift Up)
        </button>
        <span className="text-xs font-mono text-slate-500 ml-2">
          Rule: Child {heapType === "max" ? "≤" : "≥"} Parent. Inserts at end &amp; bubbles up.
        </span>
      </form>

      {/* Peek Notice Alert if active */}
      {peekNotice && (
        <div className="rounded-lg border border-blue-200 bg-blue-50/80 px-3.5 py-2 mb-3 text-xs font-mono text-blue-900 font-medium">
          {peekNotice}
        </div>
      )}

      {/* Synchronized Tree View */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/40 p-2 sm:p-4 mb-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1 px-2">
          <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-wider">
            Complete Binary Tree Representation:
          </span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] font-mono text-slate-600">
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400 inline-block" /> Comparing
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500 inline-block" /> Swapping
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-500 inline-block" /> Sorted
            </span>
          </div>
        </div>

        <HeapTreeSVG
          arr={curState.arr}
          highlight={curState.highlight}
          swapPair={curState.swapPair}
          sorted={curState.sorted || []}
          activeSize={curState.activeSize}
        />
      </div>

      {/* Synchronized Array View */}
      <HeapArrayBar
        arr={curState.arr}
        highlight={curState.highlight}
        swapPair={curState.swapPair}
        sorted={curState.sorted || []}
        activeSize={curState.activeSize}
      />

      {/* Step Explanation Card */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 my-3 text-xs font-mono text-slate-900 min-h-[42px] flex items-center">
        <span className="text-blue-700 font-bold mr-2 shrink-0">► Status:</span>
        <span className="leading-relaxed font-medium">{curState.label}</span>
      </div>

      {/* Stepping controls if an animation is active */}
      {steps.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              disabled={stepIdx === 0}
              className="cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-1 font-mono text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="cursor-pointer rounded-md bg-slate-900 px-3.5 py-1 font-mono text-xs font-bold text-white hover:bg-black transition-colors"
            >
              {isPlaying ? "⏸ Pause" : "▶ Auto Play"}
            </button>
            <button
              type="button"
              onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
              disabled={stepIdx >= steps.length - 1}
              className="cursor-pointer rounded-md border border-slate-300 bg-white px-3 py-1 font-mono text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Next →
            </button>
          </div>

          <span className="text-xs font-mono text-slate-500 font-medium">
            Step <strong className="text-slate-900">{stepIdx + 1}</strong> of {steps.length}
          </span>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   5. COMPLETE BINARY TREE PROPERTY DEMO
───────────────────────────────────────── */
function CompleteTreeDemo() {
  const [activeTab, setActiveTab] = useState("complete");

  const completeNodes = [
    { val: 1, x: 200, y: 40, idx: 0 },
    { val: 2, x: 100, y: 100, idx: 1 },
    { val: 3, x: 300, y: 100, idx: 2 },
    { val: 4, x: 50, y: 160, idx: 3 },
    { val: 5, x: 150, y: 160, idx: 4 },
    { val: 6, x: 250, y: 160, idx: 5 },
  ];
  const completeEdges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
  ];

  const incompleteNodes = [
    { val: 1, x: 200, y: 40, idx: 0 },
    { val: 2, x: 100, y: 100, idx: 1 },
    { val: 3, x: 300, y: 100, idx: 2 },
    { val: 4, x: 50, y: 160, idx: 3 },
    // missing index 4
    { val: 6, x: 250, y: 160, idx: 5, invalid: true },
  ];
  const incompleteEdges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 4],
  ];

  const nodes = activeTab === "complete" ? completeNodes : incompleteNodes;
  const edges = activeTab === "complete" ? completeEdges : incompleteEdges;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 my-4 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
          Complete Tree Structural Verification:
        </span>
        <div className="inline-flex rounded-lg border border-slate-300 p-0.5 bg-slate-100">
          <button
            type="button"
            onClick={() => setActiveTab("complete")}
            className={`cursor-pointer rounded-md px-3 py-1 text-xs font-mono font-bold transition-all ${
              activeTab === "complete"
                ? "bg-white text-emerald-800 shadow-2xs border border-emerald-300"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            ✓ Valid Complete Tree
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("incomplete")}
            className={`cursor-pointer rounded-md px-3 py-1 text-xs font-mono font-bold transition-all ${
              activeTab === "incomplete"
                ? "bg-white text-rose-800 shadow-2xs border border-rose-300"
                : "text-slate-600 hover:text-slate-950"
            }`}
          >
            ✗ Invalid (Gap on Last Level)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="w-full flex justify-center py-2 bg-slate-50 rounded-lg border border-slate-200">
          <svg viewBox="0 0 400 200" className="w-full max-w-[340px] h-auto">
            {edges.map(([a, b], idx) => (
              <line
                key={idx}
                x1={nodes[a].x}
                y1={nodes[a].y}
                x2={nodes[b].x}
                y2={nodes[b].y}
                stroke="#94A3B8"
                strokeWidth="2"
              />
            ))}
            {nodes.map((n, i) => (
              <g key={i}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="18"
                  fill={n.invalid ? "#FEE2E2" : "#EFF6FF"}
                  stroke={n.invalid ? "#DC2626" : "#2563EB"}
                  strokeWidth="2"
                />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="bold"
                  fill={n.invalid ? "#991B1B" : "#1E3A8A"}
                  fontFamily="monospace"
                >
                  {n.val}
                </text>
                <text
                  x={n.x}
                  y={n.y - 22}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#64748B"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  [{n.idx}]
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="text-xs sm:text-sm text-slate-700 space-y-3 font-mono leading-relaxed">
          {activeTab === "complete" ? (
            <>
              <p className="text-emerald-800 font-bold">
                ✓ Valid: All levels 0 and 1 are completely filled. Level 2 fills strictly from left to right with no gaps.
              </p>
              <p>
                Array: <code className="bg-slate-100 text-blue-700 px-1.5 py-0.5 rounded">[1, 2, 3, 4, 5, 6]</code>
              </p>
              <p className="text-slate-600">
                Because there are zero empty slots between indices 0 and 5, this tree maps into a flat array with 100% space efficiency and zero pointer overhead.
              </p>
            </>
          ) : (
            <>
              <p className="text-rose-800 font-bold">
                ✗ Invalid: Right subtree of node 2 has a child at index [5], but the left child of node 2 (index [4]) is completely missing!
              </p>
              <p>
                Array with Gap: <code className="bg-rose-50 text-rose-800 px-1.5 py-0.5 rounded">[1, 2, 3, 4, NULL, 6]</code>
              </p>
              <p className="text-slate-600">
                A gap in the tree causes wasted memory or broken index calculations in array arithmetic. Therefore, heaps strictly require complete binary trees.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   6. 25-QUESTION EXAM-GRADE QUIZ
───────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    question: "What is the structural invariant of a Binary Heap?",
    options: [
      "A complete binary tree with left < root < right ordering",
      "A complete binary tree satisfying the heap-order property (parent ≥ children or parent ≤ children)",
      "A perfectly balanced AVL tree with height log₂(N)",
      "A binary tree where every node has exactly zero or two children",
    ],
    answer:
      "A complete binary tree satisfying the heap-order property (parent ≥ children or parent ≤ children)",
    explanation:
      "A binary heap must satisfy two simultaneous properties: (1) Shape property — it must be a Complete Binary Tree (filled left-to-right on the last level); and (2) Heap property — every parent satisfies an order invariant with its children.",
  },
  {
    question: "In a Max Heap of N elements, which node always contains the maximum value?",
    options: [
      "The leftmost leaf node",
      "The rightmost leaf node",
      "The root node (index 0)",
      "The last non-leaf node",
    ],
    answer: "The root node (index 0)",
    explanation:
      "Because Parent ≥ Children recursively throughout the entire tree, the globally maximal element naturally ascends to the root node at index 0.",
  },
  {
    question: "In a 0-indexed array representation of a binary heap, what is the left child index of node i?",
    options: ["2i", "2i + 1", "2i + 2", "⌊(i - 1) / 2⌋"],
    answer: "2i + 1",
    explanation:
      "In 0-based indexing: LeftChild(i) = 2i + 1, RightChild(i) = 2i + 2, and Parent(i) = ⌊(i - 1) / 2⌋.",
  },
  {
    question: "In a 1-indexed array representation of a binary heap, what is the parent index of node i?",
    options: ["⌊i / 2⌋", "2i", "⌊(i - 1) / 2⌋", "2i + 1"],
    answer: "⌊i / 2⌋",
    explanation:
      "In 1-based indexing: Parent(i) = ⌊i / 2⌋, LeftChild(i) = 2i, and RightChild(i) = 2i + 1.",
  },
  {
    question: "What is the worst-case time complexity to insert a new element into a binary heap of N elements?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    answer: "O(log N)",
    explanation:
      "A new node is placed at the next available leaf position and bubbles upward (sift-up). The height of a complete binary tree is ⌊log₂ N⌋, bounding the swaps to at most O(log N).",
  },
  {
    question: "What is the time complexity to PEEK (read without deleting) the minimum element in a Min Heap?",
    options: ["O(1)", "O(log N)", "O(N)", "O(H) where H is tree height"],
    answer: "O(1)",
    explanation:
      "In a Min Heap, the minimum element sits permanently at index 0 (the root). Direct array access takes O(1) time.",
  },
  {
    question: "What is the time complexity of the bottom-up Build Heap algorithm on an unsorted array of N elements?",
    options: ["O(N log N)", "O(N²)", "O(N)", "O(log N)"],
    answer: "O(N)",
    explanation:
      "Bottom-up Build Heap processes nodes starting at the bottom. Most nodes are near the leaves and do very few swaps. The Taylor/geometric summation ∑ (h / 2^h) converges to a constant, making the total work strictly O(N).",
  },
  {
    question: "At which index does the bottom-up Build Heap algorithm start heapifying in a 0-indexed array of size N?",
    options: ["0", "N - 1", "⌊N / 2⌋ - 1", "⌊N / 2⌋"],
    answer: "⌊N / 2⌋ - 1",
    explanation:
      "Nodes from ⌊N / 2⌋ to N - 1 are leaf nodes, which are trivial 1-element heaps. The last internal (non-leaf) node is at index ⌊N / 2⌋ - 1.",
  },
  {
    question: "During Extract Max in a Max Heap, what is the first step before calling Sift Down?",
    options: [
      "Delete index 0 and shift all subsequent elements to the left by 1",
      "Swap root with the last leaf element, then remove the last leaf",
      "Sort the remaining N - 1 elements",
      "Rebuild the entire heap from scratch",
    ],
    answer: "Swap root with the last leaf element, then remove the last leaf",
    explanation:
      "Replacing the root with the last leaf preserves the Complete Binary Tree shape in O(1) time. We then restore the heap-order property by sifting down the new root.",
  },
  {
    question: "What is the time complexity of Heap Sort on an array of N elements?",
    options: [
      "O(N) in best case, O(N²) in worst case",
      "O(N log N) in all cases (best, average, and worst)",
      "O(N² log N)",
      "O(log N)",
    ],
    answer: "O(N log N) in all cases (best, average, and worst)",
    explanation:
      "Heap Sort consists of Build Heap (O(N)) followed by N extractions, each taking O(log N) worst-case time. Total time is O(N log N) across all inputs.",
  },
  {
    question: "What is the auxiliary (extra) space complexity of array-based Heap Sort?",
    options: ["O(1) in-place", "O(log N)", "O(N)", "O(N²)"],
    answer: "O(1) in-place",
    explanation:
      "Heap Sort rearranges elements directly within the input array by partitioning it into an active heap region and a sorted region, requiring O(1) auxiliary space.",
  },
  {
    question: "Is standard Heap Sort a stable sorting algorithm?",
    options: [
      "Yes, relative order of duplicate keys is always preserved",
      "No, swaps across non-adjacent indices during sift-down disrupt relative order",
      "Yes, but only for integer keys",
      "Only if implemented with a Min Heap",
    ],
    answer: "No, swaps across non-adjacent indices during sift-down disrupt relative order",
    explanation:
      "Heap Sort is not stable because elements are swapped across tree levels, potentially jumping duplicate items past one another.",
  },
  {
    question: "What is the relationship between a Priority Queue and a Heap?",
    options: [
      "They are identical terms with no distinction",
      "Priority Queue is an abstract data type (ADT); Heap is its most efficient underlying data structure",
      "Heap is an abstract concept, Priority Queue is the only implementation",
      "Priority Queue only allows FIFO ordering",
    ],
    answer:
      "Priority Queue is an abstract data type (ADT); Heap is its most efficient underlying data structure",
    explanation:
      "A Priority Queue specifies the interface (insert, extract-max/min, peek). A binary heap is the standard implementation guaranteeing O(log N) insert/extract and O(1) peek.",
  },
  {
    question: "How does a Binary Heap differ from a Binary Search Tree (BST)?",
    options: [
      "A Heap maintains left < root < right; a BST does not",
      "A Heap is globally sorted; a BST is not",
      "A Heap only enforces parent-child order and is complete; a BST enforces global left < root < right",
      "There is no difference in ordering rules",
    ],
    answer:
      "A Heap only enforces parent-child order and is complete; a BST enforces global left < root < right",
    explanation:
      "In a heap, no order is defined between sibling nodes. In a BST, all left descendants < root < all right descendants. A heap cannot perform binary search for arbitrary keys.",
  },
  {
    question: "What is the time complexity to search for an arbitrary element in a standard Binary Heap?",
    options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
    answer: "O(N)",
    explanation:
      "Because a heap does not enforce ordering between left and right subtrees, finding an arbitrary key requires checking every node in O(N) worst-case time.",
  },
  {
    question: "What is the height H (measured in edges) of a binary heap with N nodes?",
    options: ["H = N - 1", "H = ⌊log₂ N⌋", "H = 2^N - 1", "H = N / 2"],
    answer: "H = ⌊log₂ N⌋",
    explanation:
      "Because a binary heap is guaranteed to be a complete binary tree, its height is strictly bounded by H = ⌊log₂ N⌋.",
  },
  {
    question: "If a Min Heap contains [2, 8, 5, 12, 14, 9, 7], what is the parent of the node with value 9 (at index 5)?",
    options: ["Node with value 2 (index 0)", "Node with value 8 (index 1)", "Node with value 5 (index 2)", "Node with value 12 (index 3)"],
    answer: "Node with value 5 (index 2)",
    explanation:
      "Parent(5) = ⌊(5 - 1) / 2⌋ = ⌊4 / 2⌋ = 2. The element at index 2 is 5.",
  },
  {
    question: "In a Max Heap, what happens when you perform an 'Increase-Key' operation on a node?",
    options: [
      "The node may become larger than its parent, so you must call Sift Up",
      "The node may become smaller than its children, so you must call Sift Down",
      "The tree must be converted into a Min Heap",
      "No operation is necessary",
    ],
    answer: "The node may become larger than its parent, so you must call Sift Up",
    explanation:
      "Increasing a key in a Max Heap can only violate the heap property with its parent. Therefore, Sift Up (bubble up) is called to restore validity in O(log N).",
  },
  {
    question: "In C++ STL, what is the default behavior of std::priority_queue<int>?",
    options: [
      "Min Heap (smallest element on top)",
      "Max Heap (largest element on top)",
      "First-In-First-Out Queue",
      "Double-Ended Priority Queue",
    ],
    answer: "Max Heap (largest element on top)",
    explanation:
      "By default, `std::priority_queue<int>` uses `std::less<int>`, which structures it as a Max Heap where `top()` returns the maximum element.",
  },
  {
    question: "How do you instantiate a Min Heap in C++ STL?",
    options: [
      "std::priority_queue<int, min>",
      "std::priority_queue<int, std::vector<int>, std::greater<int>>",
      "std::min_heap<int>",
      "std::priority_queue<int, std::less<int>>",
    ],
    answer: "std::priority_queue<int, std::vector<int>, std::greater<int>>",
    explanation:
      "Passing `std::greater<int>` as the comparator template argument inverts the ordering, configuring `std::priority_queue` as a Min Heap.",
  },
  {
    question: "How is a Min Heap used to find the Kth largest element in a stream of N numbers in O(N log K) time?",
    options: [
      "Maintain a Min Heap of size K; if incoming value > root, pop and insert. Root is Kth largest.",
      "Maintain a Max Heap of size N and extract K times",
      "Maintain a Min Heap of size N and sort it",
      "Min Heaps cannot find Kth largest elements",
    ],
    answer:
      "Maintain a Min Heap of size K; if incoming value > root, pop and insert. Root is Kth largest.",
    explanation:
      "A Min Heap of size K retains the K largest elements seen so far. Its root is the smallest of these K elements, which is precisely the Kth largest element overall.",
  },
  {
    question: "What is the maximum number of nodes in a binary heap of height H (measured in edges)?",
    options: ["2^H", "2^(H + 1) - 1", "2^(H - 1)", "H²"],
    answer: "2^(H + 1) - 1",
    explanation:
      "A complete binary tree has maximum nodes when it is a Perfect Binary Tree: ∑ (2^i) from i=0 to H = 2^(H+1) - 1.",
  },
  {
    question: "What is the minimum number of nodes in a binary heap of height H (measured in edges)?",
    options: ["H + 1", "2^H", "2^(H - 1) + 1", "2^H - 1"],
    answer: "2^H",
    explanation:
      "A complete binary tree of height H has all levels 0 through H - 1 completely filled (total 2^H - 1 nodes) plus at least one node on level H, giving (2^H - 1) + 1 = 2^H nodes.",
  },
  {
    question: "What is the maximum number of comparisons made during a single Sift Down step on a node with two children?",
    options: ["1 comparison", "2 comparisons", "3 comparisons", "4 comparisons"],
    answer: "2 comparisons",
    explanation:
      "At each level of Sift Down: 1 comparison between the left and right child to find the dominant child, and 1 comparison between the parent and that dominant child = 2 comparisons.",
  },
  {
    question: "Which graph algorithm relies on a Min Priority Queue to repeatedly pick the unvisited vertex with the smallest distance?",
    options: ["Breadth-First Search (BFS)", "Depth-First Search (DFS)", "Dijkstra's Algorithm", "Tarjan's SCC Algorithm"],
    answer: "Dijkstra's Algorithm",
    explanation:
      "Dijkstra's Single-Source Shortest Path algorithm uses a Min Priority Queue (Min Heap) to greedily extract the closest unvisited vertex in O((V + E) log V) time.",
  },
];

function HeapQuiz() {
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
          Heap Assessment Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 font-mono ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {QUIZ_QUESTIONS.length} correct answers
        </p>
        {pct < 80 && (
          <p className="text-slate-700 mb-6 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
            Review the index formulas, Sift Up/Down operations, and Build Heap proof above and retake the quiz — aim for 80%+ to master Heaps!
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
            <span>{current + 1 === QUIZ_QUESTIONS.length ? "Finish Quiz →" : "Next Question →"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   7. INTERVIEW QUESTIONS & LEETCODE DATA
───────────────────────────────────────── */
const JUMP_LINKS = [
  ["Overview", "#overview"],
  ["Visualizer", "#visualizer"],
  ["Complete Tree", "#complete-tree"],
  ["Types", "#types"],
  ["Array Rep", "#array-rep"],
  ["Index Formulas", "#index-formulas"],
  ["Operations", "#operations"],
  ["Build Heap", "#build-heap"],
  ["Heap Sort", "#heapsort"],
  ["Priority Queue", "#priority-queue"],
  ["Heap vs BST", "#heap-vs-bst"],
  ["Complexity", "#complexity"],
  ["Formulas", "#formulas"],
  ["Code", "#code"],
  ["Quiz", "#quiz"],
  ["Interview", "#interview"],
  ["LeetCode", "#leetcode"],
];

const INTERVIEW_DATA = [
  [
    1,
    "What is a Heap and why must it be a Complete Binary Tree?",
    null,
    "A Heap satisfies the heap-order property (parent dominant over children). Completeness ensures zero interior gaps, allowing compact mapping into a flat contiguous array with zero pointer overhead.",
  ],
  [
    2,
    "Why is bottom-up Build Heap O(N) instead of O(N log N)?",
    null,
    "Bottom-up heap construction is O(N) because most nodes are near the leaves and require only a small amount of heapify work. The mathematical series ∑(h / 2^h) strictly converges to O(N).",
  ],
  [
    3,
    "Difference between Heapify Up and Heapify Down",
    null,
    "Heapify Up (Sift Up) starts at a leaf and bubbles upward toward the root after insertion. Heapify Down (Sift Down) starts at the root/internal node and swaps with dominant children after extraction or during Build Heap.",
  ],
  [
    4,
    "Why is Heap Sort not stable?",
    null,
    "During extraction, the root element swaps with the last unsorted leaf over large distances. This long-range swap bypasses duplicate intermediate values, disrupting their initial relative ordering.",
  ],
  [
    5,
    "How does a Heap compare to a Binary Search Tree (BST)?",
    null,
    "Heaps guarantee O(1) peek for min/max and O(log N) insert/extract without balancing overhead, but arbitrary search takes O(N). BSTs support O(log N) lookup and sorted traversal, but require balancing.",
  ],
  [
    6,
    "Find the Kth Largest Element in an Array",
    "kth-largest-element-in-an-array",
    null,
  ],
  [
    7,
    "Continuous Median Maintenance (Two-Heaps Pattern)",
    "find-median-from-data-stream",
    null,
  ],
  [
    8,
    "Parent and Child Index Formulas in 0-Based and 1-Based Indexing",
    null,
    "In 0-based arrays, parent is ⌊(i-1)/2⌋, left child is 2i+1, right child is 2i+2. In 1-based arrays, parent is ⌊i/2⌋, left child is 2i, and right child is 2i+1.",
  ],
  [
    9,
    "Increase Key vs Decrease Key in a Min Heap",
    null,
    "In a Min Heap, Decrease Key lowers a key and triggers Sift Up to resolve potential parent violations. Increase Key raises a key and triggers Sift Down toward children.",
  ],
  [
    10,
    "Can a Binary Heap have duplicate values?",
    null,
    "Yes. The heap invariant enforces non-strict inequality (parent ≤ child or parent ≥ child). Duplicate keys are valid and can appear along any valid parent-child path.",
  ],
];

const LEETCODE_DATA = [
  { num: 215, title: "Kth Largest Element in an Array", diff: "Medium", tag: "Min Heap / QuickSelect", slug: "kth-largest-element-in-an-array" },
  { num: 295, title: "Find Median from Data Stream", diff: "Hard", tag: "Two Heaps Pattern", slug: "find-median-from-data-stream" },
  { num: 347, title: "Top K Frequent Elements", diff: "Medium", tag: "Min Heap / Bucket Sort", slug: "top-k-frequent-elements" },
  { num: 23, title: "Merge k Sorted Lists", diff: "Hard", tag: "Min Heap / Divide & Conquer", slug: "merge-k-sorted-lists" },
  { num: 703, title: "Kth Largest Element in a Stream", diff: "Easy", tag: "Min Heap ADT", slug: "kth-largest-element-in-a-stream" },
  { num: 1046, title: "Last Stone Weight", diff: "Easy", tag: "Max Heap Simulation", slug: "last-stone-weight" },
  { num: 973, title: "K Closest Points to Origin", diff: "Medium", tag: "Max Heap / Distance", slug: "k-closest-points-to-origin" },
  { num: 621, title: "Task Scheduler", diff: "Medium", tag: "Max Heap / Greedy", slug: "task-scheduler" },
  { num: 378, title: "Kth Smallest Element in a Sorted Matrix", diff: "Medium", tag: "Min Heap / Binary Search", slug: "kth-smallest-element-in-a-sorted-matrix" },
  { num: 1845, title: "Seat Reservation Manager", diff: "Medium", tag: "Min Heap / Design", slug: "seat-reservation-manager" },
  { num: 502, title: "IPO", diff: "Hard", tag: "Two Heaps / Greedy", slug: "ipo" },
  { num: 767, title: "Reorganize String", diff: "Medium", tag: "Max Heap / Greedy", slug: "reorganize-string" },
];

const REVISION_DATA = [
  "Heap = Complete Binary Tree + Heap Property (Parent ≥ Child for Max, Parent ≤ Child for Min).",
  "Heap ≠ BST: Sibling nodes have no ordering relation; arbitrary search requires O(N) time.",
  "Array Storage: Left = 2i+1, Right = 2i+2, Parent = ⌊(i-1)/2⌋ in 0-indexed systems.",
  "Last Non-Leaf Node sits at index ⌊N/2⌋ - 1; all leaves start at index ⌊N/2⌋.",
  "Bottom-Up Build Heap is mathematically O(N) time because lower levels do fewer swaps.",
  "Insert: Place at array end → Sift Up in O(log N) time.",
  "Extract Root: Swap root with last leaf → Pop last → Sift Down new root in O(log N) time.",
  "Peek Root is an instantaneous O(1) read.",
  "Heap Sort: Build Max Heap O(N) + Extract N times O(N log N) = O(N log N) time, O(1) space.",
  "Heap Sort is NOT stable due to long-range index swaps.",
  "Priority Queue ADT is most efficiently powered by a Binary Heap.",
  "Two Heaps trick maintains a dynamic median with O(log N) inserts and O(1) queries.",
];

/* ─────────────────────────────────────────
   8. MAIN HEAP COMPONENT
───────────────────────────────────────── */
export default function Heap() {
  const navigate = useNavigate();
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const toggleQuestion = (num) => {
    setExpandedQuestion((prev) => (prev === num ? null : num));
  };


  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header id="overview" className="w-full pb-10 sm:pb-12 border-b border-slate-200 scroll-mt-20">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>DATA STRUCTURES · COMPLETE TREE PRIORITY ACCESS</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 12
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Heaps &amp; Priority Queues
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            A <span className="text-blue-700 font-bold">Binary Heap</span> is a specialized complete binary tree that enforces
            the <span className="text-blue-700 font-bold">heap-order property</span>: every parent is greater than or equal to
            its children (Max Heap) or less than or equal to its children (Min Heap). By packing compactly into a flat array
            with zero pointer overhead, heaps power high-performance <span className="text-slate-900 font-bold">Priority Queues</span>,
            enable the in-place <span className="text-slate-900 font-bold">Heap Sort</span> algorithm, and drive greedy graph algorithms
            like Dijkstra's and Prim's.
          </p>

          <div className="border-l-2 border-blue-600 pl-4 py-1.5 mb-6 max-w-3xl">
            <span className="text-blue-700 uppercase tracking-wider text-[11px] font-mono block font-bold mb-0.5">
              Core Identity Invariant
            </span>
            <p className="font-mono text-xs sm:text-sm text-slate-900 font-semibold">
              Complete Binary Tree + (Parent ≥ Children for Max Heap | Parent ≤ Children for Min Heap) | Root = Extremum
            </p>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-6">
            {[
              ["Peek Min/Max", "O(1) Instant Access", "green"],
              ["Insert / Extract", "O(log N) Path Traversal", "cyan"],
              ["Build Heap", "O(N) Bottom-Up Linear", "yellow"],
              ["Heap Sort", "O(N log N) In-Place O(1) Space", "purple"],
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
              "🌲 Complete Binary Tree",
              "📦 Flat Array Storage",
              "⚡ Zero Pointer Overhead",
              "▲ Max Heap",
              "▼ Min Heap",
              "⬆️ Sift Up (Bubble)",
              "⬇️ Sift Down (Sink)",
              "🔄 In-Place Heap Sort",
              "🎯 Priority Queue ADT",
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

        {/* ── 1. WHAT IS A HEAP & WHY DO WE NEED THEM ── */}
        <Section id="complete-tree">
          <SectionTitle marker="FOUNDATION">1. What is a Heap &amp; The Complete Tree Property</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            A <strong>Binary Heap</strong> is fundamentally defined by two rigorous constraints:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 my-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
                1. Structural Shape Property
              </span>
              <h4 className="text-base font-bold text-slate-900 mb-2">Complete Binary Tree</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every level of the tree must be completely full, except possibly the final level. On the final level, all nodes must be populated strictly from <strong>left to right without gaps</strong>.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
                2. Heap-Order Invariant
              </span>
              <h4 className="text-base font-bold text-slate-900 mb-2">Parent-Child Ordering</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every parent node satisfies a fixed relational inequality with its children: <strong>Parent ≥ Children</strong> in a Max Heap, or <strong>Parent ≤ Children</strong> in a Min Heap.
              </p>
            </div>
          </div>

          <TipBox>
            <h4 className="font-bold text-blue-950 text-sm sm:text-base mb-1">
              Critical Interview Distinction: Heap ≠ Binary Search Tree (BST)
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              In a BST, the ordering is global across left and right subtrees (<code>Left &lt; Root &lt; Right</code>), enabling O(log N) binary search. In a heap, <strong>there is no ordering between siblings</strong>. You only know the parent-child relationship. Searching for an arbitrary element in a heap requires an <strong>O(N) linear scan</strong>. The heap’s superpower is instant O(1) access to the single extremum (minimum or maximum).
            </p>
          </TipBox>

          <CompleteTreeDemo />
        </Section>

        {/* ── 2. MIN HEAP VS MAX HEAP ── */}
        <Section id="types">
          <SectionTitle marker="CLASSIFICATION">2. Min Heap vs Max Heap</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            Depending on the orientation of the inequality, binary heaps fall into two mirrored categories:
          </p>

          <div className="grid sm:grid-cols-2 gap-6 my-6">
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/40 p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-base font-bold text-emerald-950 font-mono">▼ Min Heap</h4>
                <Badge color="green">Root = Minimum</Badge>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                Condition: <code>Parent(i) ≤ Children(i)</code> for all valid indices.
              </p>
              <div className="rounded-lg bg-white border border-emerald-200 p-3 font-mono text-xs text-slate-800 leading-6">
                <p className="text-emerald-700 font-bold">// Smallest element floats to root</p>
                <p>          [10]</p>
                <p>         /    \</p>
                <p>      [25]    [15]</p>
                <p>      /  \    /  \</p>
                <p>    [40] [30][35][20]</p>
              </div>
              <p className="text-xs text-slate-600 mt-3">
                Used in: Dijkstra's shortest path, Prim's minimum spanning tree, Kth largest element maintenance.
              </p>
            </div>

            <div className="rounded-xl border border-amber-300 bg-amber-50/40 p-5 shadow-2xs">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-base font-bold text-amber-950 font-mono">▲ Max Heap</h4>
                <Badge color="yellow">Root = Maximum</Badge>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                Condition: <code>Parent(i) ≥ Children(i)</code> for all valid indices.
              </p>
              <div className="rounded-lg bg-white border border-amber-200 p-3 font-mono text-xs text-slate-800 leading-6">
                <p className="text-amber-800 font-bold">// Largest element floats to root</p>
                <p>          [90]</p>
                <p>         /    \</p>
                <p>      [75]    [80]</p>
                <p>      /  \    /  \</p>
                <p>    [45] [60][55][70]</p>
              </div>
              <p className="text-xs text-slate-600 mt-3">
                Used in: Heap Sort, priority process schedulers, Kth smallest element maintenance.
              </p>
            </div>
          </div>

          <div className="w-full max-w-full min-w-0 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs my-6">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 font-mono text-slate-700">
                <tr>
                  <th className="p-3 sm:p-4">Property</th>
                  <th className="p-3 sm:p-4 text-emerald-800">Min Heap</th>
                  <th className="p-3 sm:p-4 text-amber-800">Max Heap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Ordering Invariant</td>
                  <td className="p-3 sm:p-4 text-emerald-700">Parent ≤ Left &amp; Right Child</td>
                  <td className="p-3 sm:p-4 text-amber-800">Parent ≥ Left &amp; Right Child</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Root Node (index 0)</td>
                  <td className="p-3 sm:p-4 text-emerald-700">Global Minimum</td>
                  <td className="p-3 sm:p-4 text-amber-800">Global Maximum</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Peek Operation</td>
                  <td className="p-3 sm:p-4">O(1) → return arr[0]</td>
                  <td className="p-3 sm:p-4">O(1) → return arr[0]</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Extract Operation</td>
                  <td className="p-3 sm:p-4">Extract-Min in O(log N)</td>
                  <td className="p-3 sm:p-4">Extract-Max in O(log N)</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">C++ STL Implementation</td>
                  <td className="p-3 sm:p-4"><code>priority_queue&lt;int, vector&lt;int&gt;, greater&lt;int&gt;&gt;</code></td>
                  <td className="p-3 sm:p-4"><code>priority_queue&lt;int&gt;</code> (default)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 3. ARRAY REPRESENTATION & INDEX FORMULAS ── */}
        <Section id="index-formulas">
          <SectionTitle marker="MATHEMATICS">3. Array Representation &amp; Index Arithmetic</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            Because a binary heap is guaranteed to be a complete binary tree, it can be mapped into a single-dimensional array with zero pointer overhead. We compute tree navigation using arithmetic:
          </p>

          <div className="grid sm:grid-cols-2 gap-6 my-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
                Convention A
              </span>
              <h4 className="text-base font-bold text-slate-900 mb-3">0-Based Indexing (C, C++, Java, Python)</h4>
              <FormulaVariables
                vars={[
                  ["i", "zero-based index of current node (0 ≤ i < N)"],
                  ["N", "total number of nodes"],
                ]}
              />
              <div className="space-y-2 font-mono text-xs sm:text-sm text-slate-800">
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Parent Node:</span>
                  <strong className="text-blue-700">⌊(i - 1) / 2⌋</strong>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Left Child:</span>
                  <strong className="text-blue-700">2i + 1</strong>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Right Child:</span>
                  <strong className="text-blue-700">2i + 2</strong>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Last Non-Leaf Node:</span>
                  <strong className="text-purple-700">⌊N / 2⌋ - 1</strong>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Leaf Nodes Range:</span>
                  <strong className="text-emerald-700">⌊N / 2⌋ to N - 1</strong>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
                Convention B
              </span>
              <h4 className="text-base font-bold text-slate-900 mb-3">1-Based Indexing (Textbooks &amp; CLRS)</h4>
              <FormulaVariables
                vars={[
                  ["i", "one-based index of current node (1 ≤ i ≤ N)"],
                  ["N", "total number of nodes"],
                ]}
              />
              <div className="space-y-2 font-mono text-xs sm:text-sm text-slate-800">
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Parent Node:</span>
                  <strong className="text-blue-700">⌊i / 2⌋</strong>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Left Child:</span>
                  <strong className="text-blue-700">2i</strong>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Right Child:</span>
                  <strong className="text-blue-700">2i + 1</strong>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Last Non-Leaf Node:</span>
                  <strong className="text-purple-700">⌊N / 2⌋</strong>
                </div>
                <div className="p-2 bg-slate-50 rounded border border-slate-200 flex justify-between">
                  <span>Leaf Nodes Range:</span>
                  <strong className="text-emerald-700">⌊N / 2⌋ + 1 to N</strong>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 4. PRIMARY INTERACTIVE VISUALIZER ── */}
        <Section id="visualizer">
          <SectionTitle marker="INTERACTIVE SANDBOX">4. Interactive Heap Sandbox</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-2">
            Interact directly with a live Binary Heap. The SVG tree and flat array representation remain <strong>100% synchronized</strong> on every step. Test insertions to watch Sift Up in action, extract the root to watch Sift Down, run the O(N) Build Heap algorithm, or simulate full in-place Heap Sort.
          </p>

          <InteractiveHeapSandbox />
        </Section>

        {/* ── 5. HEAP OPERATIONS DEEP DIVE ── */}
        <Section id="operations">
          <SectionTitle marker="ALGORITHMS">5. Heap Operations: Sift Up &amp; Sift Down</SectionTitle>

          <div className="grid lg:grid-cols-2 gap-6 my-6">
            {/* SIFT UP */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
                Insert Operation
              </span>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                Sift Up (Bubble Up / Heapify Up)
              </h4>
              <ol className="list-decimal pl-5 text-xs sm:text-sm text-slate-600 space-y-1.5 mb-4 leading-relaxed">
                <li>Insert the new value at the very end of the array (index <code>N</code>).</li>
                <li>Compare the new node with its parent at <code>⌊(i - 1) / 2⌋</code>.</li>
                <li>If the heap property is violated, swap the node with its parent.</li>
                <li>Repeat until the node reaches the root or its parent satisfies the property.</li>
              </ol>
              <div className="flex items-center gap-2 mb-3">
                <Badge color="green">Time: O(log N)</Badge>
                <Badge color="blue">Swaps: ≤ H</Badge>
              </div>
              <EditorialCode
                title="siftUp Implementation"
                language="C++"
                code={`void siftUp(vector<int>& heap, int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        // In Max Heap, stop if child <= parent
        if (heap[i] <= heap[parent]) break;
        swap(heap[i], heap[parent]);
        i = parent; // continue upwards
    }
}`}
              />
            </div>

            {/* SIFT DOWN */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <span className="text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
                Extract Root Operation
              </span>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                Sift Down (Sink / Heapify Down)
              </h4>
              <ol className="list-decimal pl-5 text-xs sm:text-sm text-slate-600 space-y-1.5 mb-4 leading-relaxed">
                <li>Save the root element <code>heap[0]</code> to return.</li>
                <li>Swap root with the last element <code>heap[N - 1]</code> and pop it.</li>
                <li>Compare the new root with its children at <code>2i + 1</code> and <code>2i + 2</code>.</li>
                <li>Swap with the dominant child (larger for Max Heap, smaller for Min Heap).</li>
                <li>Repeat downward until children satisfy the invariant.</li>
              </ol>
              <div className="flex items-center gap-2 mb-3">
                <Badge color="green">Time: O(log N)</Badge>
                <Badge color="blue">Comparisons: ≤ 2H</Badge>
              </div>
              <EditorialCode
                title="siftDown Implementation"
                language="C++"
                code={`void siftDown(vector<int>& heap, int i, int n) {
    while (true) {
        int dominant = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < n && heap[left] > heap[dominant]) dominant = left;
        if (right < n && heap[right] > heap[dominant]) dominant = right;

        if (dominant == i) break; // heap property restored
        swap(heap[i], heap[dominant]);
        i = dominant; // continue downwards
    }
}`}
              />
            </div>
          </div>
        </Section>

        {/* ── 6. BUILD HEAP PROOF O(N) ── */}
        <Section id="build-heap">
          <SectionTitle marker="MATHEMATICAL PROOF">6. Build Heap: Why is it O(N) and not O(N log N)?</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            A naive approach to building a heap inserts N elements one by one using Sift Up, requiring <code>N × O(log N) = O(N log N)</code> time. However, the standard <strong>bottom-up Build Heap</strong> algorithm is strictly <strong>O(N)</strong>.
          </p>

          <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs my-4">
            <h4 className="text-base font-bold text-slate-900 mb-3 font-mono">
              The Geometric Summation Proof
            </h4>
            <div className="text-xs sm:text-sm text-slate-700 space-y-3 leading-relaxed">
              <p>
                In a complete binary tree of height <code>H = ⌊log₂ N⌋</code>, the number of nodes at height <code>h</code> (distance from leaves) is at most <code>⌈N / 2^(h + 1)⌉</code>.
              </p>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-mono text-xs text-slate-800">
                <p className="text-blue-700 font-bold mb-1">Total Comparisons Sum:</p>
                <p>T(N) = ∑ [ (N / 2^(h + 1)) × O(h) ] from h = 0 to ⌊log₂ N⌋</p>
                <p>T(N) = O( N × ∑ [ h / 2^h ] )</p>
              </div>
              <p>
                The infinite series <code>∑ (h / 2^h) for h = 1, 2, 3...</code> is a standard arithmetico-geometric series whose sum converges strictly to <strong>2</strong>:
              </p>
              <div className="p-2 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded font-mono text-xs font-bold">
                T(N) = O(N × 2) = O(N)
              </div>
              <p className="text-slate-600">
                <strong>Intuition:</strong> Most nodes in a tree reside at the bottom. Half the tree nodes are leaves and do 0 work. A quarter of the nodes are 1 level above leaves and do at most 1 swap. Only 1 single node (the root) does H swaps. Summing the work shows that the vast majority of nodes do almost no work.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 7. HEAP SORT ── */}
        <Section id="heapsort">
          <SectionTitle marker="SORTING CONNECTION">7. Heap Sort (In-Place &amp; Non-Stable)</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            <strong>Heap Sort</strong> is an in-place comparison sort that uses a Max Heap to sort an array in <code>O(N log N)</code> time without requiring auxiliary memory.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 my-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h4 className="text-sm font-bold text-blue-700 font-mono mb-2">Phase 1: Build Max Heap</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Transform the unsorted array into a valid Max Heap in-place using bottom-up heapify starting from <code>⌊N / 2⌋ - 1</code> down to <code>0</code>. Time = <strong>O(N)</strong>.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h4 className="text-sm font-bold text-purple-700 font-mono mb-2">Phase 2: Repeated Extraction</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Swap the root (maximum) with the last element of the active heap. Shrink the active heap boundary by 1 and sift down the new root. Repeat N - 1 times. Time = <strong>O(N log N)</strong>.
              </p>
            </div>
          </div>

          <EditorialCode
            title="Complete In-Place Heap Sort"
            language="C++"
            code={`void heapSort(vector<int>& arr) {
    int n = arr.size();

    // Phase 1: Build Max Heap in O(N)
    for (int i = n / 2 - 1; i >= 0; i--) {
        siftDown(arr, i, n);
    }

    // Phase 2: Extract elements one by one
    for (int end = n - 1; end > 0; end--) {
        // Move current root (max) to its sorted position at the end
        swap(arr[0], arr[end]);
        // Restore Max Heap on the reduced active heap [0 .. end - 1]
        siftDown(arr, 0, end);
    }
}`}
          />
        </Section>

        {/* ── 8. PRIORITY QUEUE CONNECTION ── */}
        <Section id="priority-queue">
          <SectionTitle marker="APPLICATIONS">8. Priority Queue Connection &amp; STL</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
            A <strong>Priority Queue</strong> is an abstract data type where each element has an assigned priority. Elements with higher priority are dequeued before elements with lower priority.
          </p>

          <div className="w-full max-w-full min-w-0 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs my-4">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 font-mono text-slate-700">
                <tr>
                  <th className="p-3">Underlying Structure</th>
                  <th className="p-3">Insert</th>
                  <th className="p-3">Extract-Min/Max</th>
                  <th className="p-3">Peek</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                <tr>
                  <td className="p-3 font-semibold text-slate-900">Unsorted Array</td>
                  <td className="p-3 text-emerald-700">O(1)</td>
                  <td className="p-3 text-rose-700">O(N)</td>
                  <td className="p-3 text-rose-700">O(N)</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900">Sorted Array</td>
                  <td className="p-3 text-rose-700">O(N)</td>
                  <td className="p-3 text-emerald-700">O(1)</td>
                  <td className="p-3 text-emerald-700">O(1)</td>
                </tr>
                <tr className="bg-blue-50/50">
                  <td className="p-3 font-bold text-blue-900">Binary Heap (Optimal)</td>
                  <td className="p-3 text-blue-800 font-bold">O(log N)</td>
                  <td className="p-3 text-blue-800 font-bold">O(log N)</td>
                  <td className="p-3 text-emerald-800 font-bold">O(1)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <EditorialCode
            title="C++ STL priority_queue Examples"
            language="C++"
            code={`#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int main() {
    // 1. MAX HEAP (Default STL Priority Queue)
    priority_queue<int> maxPQ;
    maxPQ.push(30); maxPQ.push(10); maxPQ.push(50);
    cout << "Max element: " << maxPQ.top() << endl; // 50
    maxPQ.pop();

    // 2. MIN HEAP (Using greater<int> comparator)
    priority_queue<int, vector<int>, greater<int>> minPQ;
    minPQ.push(30); minPQ.push(10); minPQ.push(50);
    cout << "Min element: " << minPQ.top() << endl; // 10
    minPQ.pop();

    // 3. Custom Pair Priority Queue for Dijkstra's (dist, node)
    using pii = pair<int, int>;
    priority_queue<pii, vector<pii>, greater<pii>> dijkstraPQ;
    dijkstraPQ.push({0, 1}); // {distance, vertex}
    return 0;
}`}
          />
        </Section>

        {/* ── 9. HEAP VS BST COMPARISON ── */}
        <Section id="heap-vs-bst">
          <SectionTitle marker="COMPARATIVE ANALYSIS">9. Heap vs Binary Search Tree (BST)</SectionTitle>
          <div className="w-full max-w-full min-w-0 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs my-6">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-slate-50 border-b border-slate-200 font-mono text-slate-700">
                <tr>
                  <th className="p-3 sm:p-4">Feature</th>
                  <th className="p-3 sm:p-4 text-blue-800">Binary Heap</th>
                  <th className="p-3 sm:p-4 text-purple-800">Binary Search Tree (Balanced)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Ordering Principle</td>
                  <td className="p-3 sm:p-4">Parent ≥ Child (or Parent ≤ Child)</td>
                  <td className="p-3 sm:p-4">Left Subtree &lt; Root &lt; Right Subtree</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Sibling Relationship</td>
                  <td className="p-3 sm:p-4">None; siblings have no relative ordering</td>
                  <td className="p-3 sm:p-4">Strict; Left sibling &lt; Parent &lt; Right sibling</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Peek Min/Max</td>
                  <td className="p-3 sm:p-4 text-emerald-700 font-bold">O(1) Instantaneous</td>
                  <td className="p-3 sm:p-4">O(log N) Traverse to leftmost/rightmost</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Arbitrary Search</td>
                  <td className="p-3 sm:p-4 text-rose-700">O(N) Linear Scan</td>
                  <td className="p-3 sm:p-4 text-emerald-700 font-bold">O(log N) Binary Search</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Memory Storage</td>
                  <td className="p-3 sm:p-4">Flat array, 0 pointers</td>
                  <td className="p-3 sm:p-4">Linked nodes with left/right pointers</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Best Used For</td>
                  <td className="p-3 sm:p-4">Priority queues, schedulers, heap sort</td>
                  <td className="p-3 sm:p-4">Symbol tables, ordered sets, range lookups</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 10. TIME & SPACE COMPLEXITY REFERENCE ── */}
        <Section id="complexity">
          <SectionTitle marker="PERFORMANCE">10. Heap Time &amp; Space Complexity</SectionTitle>
          <div className="w-full max-w-full min-w-0 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-2xs my-6">
            <table className="w-full text-xs sm:text-sm text-left font-mono">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <tr>
                  <th className="p-3 sm:p-4">Operation</th>
                  <th className="p-3 sm:p-4">Time Complexity</th>
                  <th className="p-3 sm:p-4">Auxiliary Space</th>
                  <th className="p-3 sm:p-4">Explanation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Peek Extremum</td>
                  <td className="p-3 sm:p-4 text-emerald-700 font-bold">O(1)</td>
                  <td className="p-3 sm:p-4">O(1)</td>
                  <td className="p-3 sm:p-4 text-slate-600">Directly read root at index 0</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Insert Key</td>
                  <td className="p-3 sm:p-4 text-blue-700 font-bold">O(log N)</td>
                  <td className="p-3 sm:p-4">O(1)</td>
                  <td className="p-3 sm:p-4 text-slate-600">Append at end, sift up at most H levels</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Extract Root</td>
                  <td className="p-3 sm:p-4 text-blue-700 font-bold">O(log N)</td>
                  <td className="p-3 sm:p-4">O(1)</td>
                  <td className="p-3 sm:p-4 text-slate-600">Swap with last, sift down at most H levels</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Build Heap</td>
                  <td className="p-3 sm:p-4 text-purple-700 font-bold">O(N)</td>
                  <td className="p-3 sm:p-4">O(1)</td>
                  <td className="p-3 sm:p-4 text-slate-600">Bottom-up sift down from ⌊N/2⌋ - 1 to 0</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Search Arbitrary</td>
                  <td className="p-3 sm:p-4 text-rose-700 font-bold">O(N)</td>
                  <td className="p-3 sm:p-4">O(1)</td>
                  <td className="p-3 sm:p-4 text-slate-600">Unordered siblings require linear scan</td>
                </tr>
                <tr>
                  <td className="p-3 sm:p-4 font-bold text-slate-900">Heap Sort</td>
                  <td className="p-3 sm:p-4 text-blue-700 font-bold">O(N log N)</td>
                  <td className="p-3 sm:p-4 text-emerald-700 font-bold">O(1)</td>
                  <td className="p-3 sm:p-4 text-slate-600">In-place sort on all inputs</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="text-xs font-mono text-slate-500 mt-2">
            * Note: The primary data structure itself requires O(N) space to store the N array items.
          </div>
        </Section>

        {/* ── 11. FORMULA SHEET (VARIABLES DEFINED FIRST) ── */}
        <Section id="formulas">
          <SectionTitle marker="EXAM REFERENCE">11. Heap Formula Sheet</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            Comprehensive formula sheet covering all exam-relevant equations. In every subsection below, <strong>all variables are defined before formulas are displayed</strong>.
          </p>

          <div className="space-y-6">
            {/* 1. Basic Invariant */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h4 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider mb-2">
                1. Basic Heap Property
              </h4>
              <FormulaVariables
                vars={[
                  ["u", "any node in the heap"],
                  ["v", "any direct child of node u"],
                ]}
              />
              <div className="p-3 bg-slate-50 rounded border border-slate-200 font-mono text-xs sm:text-sm text-slate-800 space-y-1">
                <p>Max Heap: <strong className="text-blue-700">u.val ≥ v.val</strong> (Parent ≥ Children)</p>
                <p>Min Heap: <strong className="text-emerald-700">u.val ≤ v.val</strong> (Parent ≤ Children)</p>
              </div>
            </div>

            {/* 2. 0-Based Indexing */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h4 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider mb-2">
                2. 0-Based Array Indexing
              </h4>
              <FormulaVariables
                vars={[
                  ["i", "zero-based index of current node (0 ≤ i < N)"],
                  ["N", "total number of nodes in the heap"],
                ]}
              />
              <div className="p-3 bg-slate-50 rounded border border-slate-200 font-mono text-xs sm:text-sm text-slate-800 space-y-1">
                <p>Parent(i) = <strong className="text-blue-700">⌊(i - 1) / 2⌋</strong></p>
                <p>LeftChild(i) = <strong className="text-blue-700">2i + 1</strong></p>
                <p>RightChild(i) = <strong className="text-blue-700">2i + 2</strong></p>
                <p>Last Non-Leaf Node = <strong className="text-purple-700">⌊N / 2⌋ - 1</strong></p>
                <p>Leaf Node Indices = <strong className="text-emerald-700">⌊N / 2⌋ to N - 1</strong></p>
              </div>
            </div>

            {/* 3. 1-Based Indexing */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h4 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider mb-2">
                3. 1-Based Array Indexing
              </h4>
              <FormulaVariables
                vars={[
                  ["i", "one-based index of current node (1 ≤ i ≤ N)"],
                  ["N", "total number of nodes in the heap"],
                ]}
              />
              <div className="p-3 bg-slate-50 rounded border border-slate-200 font-mono text-xs sm:text-sm text-slate-800 space-y-1">
                <p>Parent(i) = <strong className="text-blue-700">⌊i / 2⌋</strong></p>
                <p>LeftChild(i) = <strong className="text-blue-700">2i</strong></p>
                <p>RightChild(i) = <strong className="text-blue-700">2i + 1</strong></p>
                <p>Last Non-Leaf Node = <strong className="text-purple-700">⌊N / 2⌋</strong></p>
                <p>Leaf Node Indices = <strong className="text-emerald-700">⌊N / 2⌋ + 1 to N</strong></p>
              </div>
            </div>

            {/* 4. Height & Bounds */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <h4 className="text-sm font-bold text-slate-900 font-mono uppercase tracking-wider mb-2">
                4. Heap Height &amp; Node Bounds
              </h4>
              <FormulaVariables
                vars={[
                  ["N", "total number of nodes"],
                  ["H", "height of tree measured in edges"],
                  ["L", "level index (level 0 is root)"],
                ]}
              />
              <div className="p-3 bg-slate-50 rounded border border-slate-200 font-mono text-xs sm:text-sm text-slate-800 space-y-1">
                <p>Height of Binary Heap: H = <strong className="text-blue-700">⌊log₂ N⌋</strong></p>
                <p>Max Nodes at Level L: <strong className="text-blue-700">2^L</strong></p>
                <p>Max Total Nodes (Perfect Tree of Height H): <strong className="text-blue-700">2^(H + 1) - 1</strong></p>
                <p>Min Total Nodes for Height H: <strong className="text-blue-700">2^H</strong></p>
                <p>Node Range for Height H: <strong className="text-blue-700">2^H ≤ N ≤ 2^(H + 1) - 1</strong></p>
                <p>Total Edges in Tree: E = <strong className="text-blue-700">N - 1</strong></p>
              </div>
            </div>

            {/* 5. Summary Reference Card */}
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5 shadow-2xs">
              <h4 className="text-sm font-bold text-blue-950 font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
                <span>⚡</span> Most Important Heap Formulas (Quick Reference)
              </h4>
              <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono text-slate-800">
                <div className="p-2.5 bg-white rounded border border-blue-200">
                  <span className="text-slate-500 block">Parent (0-based):</span>
                  <strong>⌊(i - 1) / 2⌋</strong>
                </div>
                <div className="p-2.5 bg-white rounded border border-blue-200">
                  <span className="text-slate-500 block">Children (0-based):</span>
                  <strong>2i + 1 (left) | 2i + 2 (right)</strong>
                </div>
                <div className="p-2.5 bg-white rounded border border-blue-200">
                  <span className="text-slate-500 block">Heap Height:</span>
                  <strong>H = ⌊log₂ N⌋</strong>
                </div>
                <div className="p-2.5 bg-white rounded border border-blue-200">
                  <span className="text-slate-500 block">Last Non-Leaf Node:</span>
                  <strong>⌊N / 2⌋ - 1</strong>
                </div>
                <div className="p-2.5 bg-white rounded border border-blue-200">
                  <span className="text-slate-500 block">Build Heap Time:</span>
                  <strong>O(N)</strong>
                </div>
                <div className="p-2.5 bg-white rounded border border-blue-200">
                  <span className="text-slate-500 block">Insert / Extract Time:</span>
                  <strong>O(log N)</strong>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* ── 12. EMBEDDED QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">12. Heap Assessment Quiz (25 Questions)</SectionTitle>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6">
            Test your understanding of binary heaps, index arithmetic, sift operations, Build Heap complexity, Heap Sort, and priority queues. Instant explanations are provided for every question.
          </p>

          <HeapQuiz />
        </Section>

        {/* ── 13. INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">
            Important Interview Questions
          </SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {INTERVIEW_DATA.map(([num, title, slug, answer]) => {
              const isOpen = expandedQuestion === num;

              return slug ? (
                <a
                  key={num}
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
                  key={num}
                  onClick={() => toggleQuestion(num)}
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

        {/* ── 14. RECOMMENDED LEETCODE PROBLEMS ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">14. Recommended LeetCode Problems</SectionTitle>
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

        {/* ── 15. QUICK REVISION CHEATSHEET ── */}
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
            to="/bst"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: BINARY SEARCH TREE (BST)</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/hashing"
              onClick={() => navigate("/hashing")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: HASHING &amp; HASH MAPS →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}