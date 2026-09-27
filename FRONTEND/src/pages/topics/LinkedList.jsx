import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";

/* ──────────────────────────────────────────────────────────
   LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE
────────────────────────────────────────────────────────── */

const KW_LIST =
  "int|void|char|bool|string|vector|size_t|for|while|do|if|else|return|using|namespace|NULL|nullptr|true|false|malloc|free|sizeof|printf|scanf|cout|cin|endl|struct|class|typedef|public|private";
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
    <div className="w-full py-5 border-t border-slate-200/90 first:border-t-0 first:pt-0 my-3">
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

/* ──────────────────────────────────────────────────────────
   EDITORIAL TYPOGRAPHIC PRIMITIVES (NO EXCESSIVE BOXES)
────────────────────────────────────────────────────────── */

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

function NoteBox({ children }) {
  return (
    <div className="border-l-2 border-amber-500 bg-amber-50/50 py-3.5 px-4 sm:px-5 my-5 text-amber-950 text-xs sm:text-sm leading-relaxed">
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="border-l-2 border-blue-500 bg-blue-50/50 py-3.5 px-4 sm:px-5 my-5 text-blue-950 text-xs sm:text-sm leading-relaxed">
      {children}
    </div>
  );
}

function EditorialAlgorithmSteps({ title, marker = "HOW IT WORKS", steps, complexity }) {
  return (
    <div className="w-full py-6 sm:py-8 my-6 border-t border-b border-slate-200/90">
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

/* ──────────────────────────────────────────────────────────
   AUTHENTIC, CENTERPIECE LINKED LIST VISUALIZER
   - Truly authentic node anatomy: [ DATA | NEXT • ] and [ • PREV | DATA | NEXT • ]
   - Precise directional SVG pointer links with arrowheads
   - Anchored HEAD (↓) and TAIL (↑) pointer pins that stay locked to nodes
   - Step-by-step playback showing genuine node allocation & pointer mutations
   - Responsive flow that wraps cleanly without horizontal page scrollbars
────────────────────────────────────────────────────────── */

function LinkedListVisualizer() {
  const [listType, setListType] = useState("singly"); // "singly" | "doubly" | "circular-singly" | "circular-doubly"
  const [customBaseline, setCustomBaseline] = useState(["10", "20", "30", "40"]);
  const [committedNodes, setCommittedNodes] = useState(["10", "20", "30", "40"]);
  const [nodes, setNodes] = useState(["10", "20", "30", "40"]);
  const [customInput, setCustomInput] = useState("10, 20, 30, 40");
  const [inputError, setInputError] = useState("");
  const [inputVal, setInputVal] = useState("");
  const [inputPos, setInputPos] = useState("1");

  // Step-by-step playback state
  const [historySteps, setHistorySteps] = useState([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed] = useState(1000);
  const playTimerRef = useRef(null);

  const isDoubly = listType === "doubly" || listType === "circular-doubly";
  const isCircular = listType === "circular-singly" || listType === "circular-doubly";
  const isMaxNodes = committedNodes.length >= 10;

  const typeLabels = {
    "singly": "Singly Linked List",
    "doubly": "Doubly Linked List",
    "circular-singly": "Circular Singly",
    "circular-doubly": "Circular Doubly",
  };

  const loadSteps = (steps, newCommitted) => {
    setIsPlaying(false);
    if (playTimerRef.current) clearInterval(playTimerRef.current);
    setHistorySteps(steps);
    setStepIdx(0);
    if (newCommitted !== undefined) {
      setCommittedNodes(newCommitted);
    }
    if (steps.length > 0) {
      setNodes(steps[0].nodes);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev + 1 < historySteps.length) {
            const next = prev + 1;
            setNodes(historySteps[next].nodes);
            return next;
          } else {
            setIsPlaying(false);
            clearInterval(playTimerRef.current);
            return prev;
          }
        });
      }, playbackSpeed);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, historySteps, playbackSpeed]);

  const stepNext = () => {
    if (stepIdx + 1 < historySteps.length) {
      const next = stepIdx + 1;
      setStepIdx(next);
      setNodes(historySteps[next].nodes);
    }
  };

  const stepPrev = () => {
    if (stepIdx > 0) {
      const prev = stepIdx - 1;
      setStepIdx(prev);
      setNodes(historySteps[prev].nodes);
    }
  };

  // Parse & validate user input list (Strict 10-node limit)
  const parseListInput = (raw) => {
    if (!raw || !raw.trim()) {
      return { error: "Please enter at least one integer value (e.g. 10, 20, 30)." };
    }
    const tokens = raw.trim().split(/[\s,]+/).filter(Boolean);
    if (tokens.length === 0) {
      return { error: "Please enter valid numeric values." };
    }
    if (tokens.length > 10) {
      return { error: "Maximum 10 nodes allowed." };
    }
    const valid = [];
    for (const tok of tokens) {
      if (!/^-?\d+$/.test(tok)) {
        return { error: `Invalid item '${tok}'. Please enter integers only (e.g. 10, 20, 30).` };
      }
      valid.push(String(parseInt(tok, 10)));
    }
    return { nodes: valid };
  };

  const handleApplyCustomList = () => {
    const res = parseListInput(customInput);
    if (res.error) {
      setInputError(res.error);
      return;
    }
    setInputError("");
    const parsed = res.nodes;
    setCustomBaseline(parsed);
    setCommittedNodes(parsed);
    setNodes(parsed);

    const steps = [
      {
        nodes: parsed,
        activeNode: 0,
        targetNode: null,
        highlightPointer: "HEAD",
        opName: "Construct List",
        currentVal: parsed[0] || "NULL",
        targetVal: parsed[parsed.length - 1] || "NULL",
        explanation: `Custom ${typeLabels[listType]} initialized with ${parsed.length} node(s): [ ${parsed.join(" → ")} ].`,
      },
    ];
    loadSteps(steps, parsed);
  };

  const handleRandomList = () => {
    const len = Math.floor(Math.random() * 3) + 3; // 3 to 5 nodes (always <= 10)
    const generated = [];
    for (let i = 0; i < len; i++) {
      generated.push(String(Math.floor(Math.random() * 89) + 10));
    }
    setInputError("");
    setCustomInput(generated.join(", "));
    setCustomBaseline(generated);
    setCommittedNodes(generated);
    setNodes(generated);

    const steps = [
      {
        nodes: generated,
        activeNode: 0,
        targetNode: null,
        highlightPointer: "HEAD",
        opName: "Generate Random List",
        currentVal: generated[0],
        targetVal: generated[generated.length - 1],
        explanation: `Random ${typeLabels[listType]} generated with ${generated.length} nodes: [ ${generated.join(" → ")} ].`,
      },
    ];
    loadSteps(steps, generated);
  };

  // Helper to validate single numeric input value
  const parseSingleVal = (valStr) => {
    if (!valStr || !valStr.trim()) {
      return String(Math.floor(Math.random() * 89) + 10);
    }
    const clean = valStr.trim();
    if (!/^-?\d+$/.test(clean)) {
      setInputError(`Invalid value '${clean}'. Please enter an integer.`);
      return null;
    }
    setInputError("");
    return String(parseInt(clean, 10));
  };

  // 1. Forward Traversal
  const handleTraverseForward = () => {
    setInputError("");
    if (committedNodes.length === 0) {
      const steps = [
        {
          nodes: [],
          activeNode: null,
          targetNode: null,
          highlightPointer: null,
          opName: "Forward Traversal",
          currentVal: "NULL",
          targetVal: "—",
          explanation: "Cannot traverse an empty list (HEAD is NULL).",
        },
      ];
      loadSteps(steps, committedNodes);
      return;
    }

    const steps = [];
    for (let i = 0; i < committedNodes.length; i++) {
      const isTailNode = i === committedNodes.length - 1;
      steps.push({
        nodes: committedNodes,
        activeNode: i,
        targetNode: null,
        highlightPointer: "CURRENT",
        opName: "Forward Traversal",
        currentVal: committedNodes[i],
        targetVal: "—",
        explanation: isTailNode
          ? `Node [${i}] ('${committedNodes[i]}') is TAIL. In ${isCircular ? "circular list, TAIL->next references HEAD ('" + committedNodes[0] + "')" : "singly list, TAIL->next is NULL"}.`
          : `Visiting node [${i}]: '${committedNodes[i]}'. Advancing CURRENT = CURRENT->next to index [${i + 1}].`,
      });
    }

    if (isCircular) {
      steps.push({
        nodes: committedNodes,
        activeNode: 0,
        targetNode: 0,
        highlightPointer: "HEAD",
        opName: "Forward Traversal",
        currentVal: committedNodes[0],
        targetVal: "—",
        explanation: `Circular traversal loop complete: CURRENT looped back to HEAD ('${committedNodes[0]}') without infinite looping.`,
      });
    } else {
      steps.push({
        nodes: committedNodes,
        activeNode: null,
        targetNode: null,
        highlightPointer: null,
        opName: "Forward Traversal",
        currentVal: "NULL",
        targetVal: "—",
        explanation: `Reached NULL terminal pointer. Forward traversal completed for all ${committedNodes.length} node(s) in O(n) time.`,
      });
    }

    loadSteps(steps, committedNodes);
  };

  // 2. Backward Traversal (Doubly & Circular Doubly)
  const handleTraverseBackward = () => {
    if (!isDoubly) return;
    setInputError("");
    if (committedNodes.length === 0) {
      const steps = [
        {
          nodes: [],
          activeNode: null,
          targetNode: null,
          highlightPointer: null,
          opName: "Backward Traversal",
          currentVal: "NULL",
          targetVal: "—",
          explanation: "Cannot traverse an empty list.",
        },
      ];
      loadSteps(steps, committedNodes);
      return;
    }

    const steps = [];
    for (let i = committedNodes.length - 1; i >= 0; i--) {
      const isHeadNode = i === 0;
      steps.push({
        nodes: committedNodes,
        activeNode: i,
        targetNode: null,
        highlightPointer: "CURRENT",
        opName: "Backward Traversal",
        currentVal: committedNodes[i],
        targetVal: "—",
        explanation: isHeadNode
          ? `Node [0] ('${committedNodes[0]}') is HEAD. ${listType === "circular-doubly" ? "HEAD->prev loops back to TAIL ('" + committedNodes[committedNodes.length - 1] + "')." : "HEAD->prev is NULL."}`
          : `Visiting node [${i}]: '${committedNodes[i]}'. Moving backward via PREV pointer to index [${i - 1}].`,
      });
    }

    if (listType === "circular-doubly") {
      steps.push({
        nodes: committedNodes,
        activeNode: committedNodes.length - 1,
        targetNode: committedNodes.length - 1,
        highlightPointer: "TAIL",
        opName: "Backward Traversal",
        currentVal: committedNodes[committedNodes.length - 1],
        targetVal: "—",
        explanation: `Circular Doubly backward loop complete: HEAD->prev looped back to TAIL ('${committedNodes[committedNodes.length - 1]}').`,
      });
    } else {
      steps.push({
        nodes: committedNodes,
        activeNode: null,
        targetNode: null,
        highlightPointer: null,
        opName: "Backward Traversal",
        currentVal: "NULL",
        targetVal: "—",
        explanation: `Reached HEAD->prev = NULL. Backward traversal completed in O(n) linear time.`,
      });
    }

    loadSteps(steps, committedNodes);
  };

  // 3. Insert Head: newNode.next = HEAD, HEAD = newNode (Strict 10-node limit)
  const handleInsertHead = () => {
    if (committedNodes.length >= 10) {
      setInputError("Maximum 10 nodes allowed.");
      return;
    }
    const val = parseSingleVal(inputVal);
    if (!val) return;
    setInputError("");
    const initial = [...committedNodes];
    const newNodes = [val, ...initial];

    if (initial.length === 0) {
      const steps = [
        {
          nodes: [val],
          activeNode: 0,
          targetNode: null,
          highlightPointer: "HEAD",
          opName: `Insert '${val}' at Head`,
          currentVal: val,
          targetVal: val,
          explanation: `Step 1: Allocate newNode '${val}'. Since list was empty, HEAD and TAIL both point to newNode '${val}'${isCircular ? ". Self loop: newNode->next = newNode" : ""}.`,
        },
      ];
      loadSteps(steps, newNodes);
      setInputVal("");
      return;
    }

    const steps = [
      {
        nodes: initial,
        activeNode: null,
        targetNode: null,
        highlightPointer: "HEAD",
        opName: `Insert '${val}' at Head`,
        currentVal: initial[0] || "NULL",
        targetVal: val,
        explanation: `Step 1: Allocate newNode with value '${val}' in heap memory. Pointers initialized.`,
      },
      {
        nodes: newNodes,
        activeNode: 0,
        targetNode: 1,
        highlightPointer: "HEAD",
        opName: `Insert '${val}' at Head`,
        currentVal: val,
        targetVal: initial[0],
        explanation: `Step 2: Connect newNode->next = HEAD ('${initial[0]}')${isDoubly ? ", and set old HEAD->prev = newNode" : ""}${isCircular ? ". In circular list, TAIL->next remains wired to loop to new HEAD" : ""}.`,
      },
      {
        nodes: newNodes,
        activeNode: 0,
        targetNode: null,
        highlightPointer: "HEAD",
        opName: `Insert '${val}' at Head`,
        currentVal: val,
        targetVal: val,
        explanation: `Step 3: Advance HEAD to point directly to newNode '${val}'. TAIL remains '${newNodes[newNodes.length - 1]}'. Insertion complete in O(1) time.`,
      },
    ];
    loadSteps(steps, newNodes);
    setInputVal("");
  };

  // 4. Insert Tail: walk/point to tail, tail.next = newNode (Strict 10-node limit)
  const handleInsertTail = () => {
    if (committedNodes.length >= 10) {
      setInputError("Maximum 10 nodes allowed.");
      return;
    }
    const val = parseSingleVal(inputVal);
    if (!val) return;
    setInputError("");
    const initial = [...committedNodes];
    if (initial.length === 0) {
      handleInsertHead();
      return;
    }
    const newNodes = [...initial, val];

    const steps = [
      {
        nodes: initial,
        activeNode: initial.length - 1,
        targetNode: null,
        highlightPointer: "TAIL",
        opName: `Insert '${val}' at Tail`,
        currentVal: initial[initial.length - 1],
        targetVal: val,
        explanation: `Step 1: Locate the current TAIL node ('${initial[initial.length - 1]}'). Allocate newNode '${val}'.`,
      },
      {
        nodes: newNodes,
        activeNode: newNodes.length - 1,
        targetNode: initial.length - 1,
        highlightPointer: "TAIL",
        opName: `Insert '${val}' at Tail`,
        currentVal: initial[initial.length - 1],
        targetVal: val,
        explanation: `Step 2: Connect old TAIL->next = newNode '${val}'${isDoubly ? ", and set newNode->prev = old TAIL" : ""}${isCircular ? ". Wire newNode->next back to HEAD ('" + initial[0] + "')" : ""}${listType === "circular-doubly" ? " and HEAD->prev = newNode" : ""}.`,
      },
      {
        nodes: newNodes,
        activeNode: newNodes.length - 1,
        targetNode: null,
        highlightPointer: "TAIL",
        opName: `Insert '${val}' at Tail`,
        currentVal: val,
        targetVal: val,
        explanation: `Step 3: Update TAIL pointer to point to newly appended node '${val}'. HEAD remains '${newNodes[0]}'. O(1) time complexity with tail pointer.`,
      },
    ];
    loadSteps(steps, newNodes);
    setInputVal("");
  };

  // 5. Insert at Position (0-indexed, Strict 10-node limit)
  const handleInsertAtPosition = () => {
    if (committedNodes.length >= 10) {
      setInputError("Maximum 10 nodes allowed.");
      return;
    }
    const val = parseSingleVal(inputVal);
    if (!val) return;
    let pos = parseInt(inputPos, 10);
    if (isNaN(pos) || pos < 0 || pos > committedNodes.length) {
      setInputError(`Position must be between 0 and ${committedNodes.length}.`);
      return;
    }
    setInputError("");
    if (pos === 0 || committedNodes.length === 0) {
      handleInsertHead();
      return;
    }
    if (pos === committedNodes.length) {
      handleInsertTail();
      return;
    }

    const initial = [...committedNodes];
    const steps = [];

    // Traverse up to predecessor
    for (let i = 0; i < pos; i++) {
      steps.push({
        nodes: initial,
        activeNode: i,
        targetNode: null,
        highlightPointer: "CURRENT",
        opName: `Insert '${val}' at Pos ${pos}`,
        currentVal: initial[i],
        targetVal: val,
        explanation: `Traversing: CURRENT is at node [${i}] ('${initial[i]}'). Moving forward to predecessor at index [${pos - 1}]...`,
      });
    }

    const inserted = [...initial.slice(0, pos), val, ...initial.slice(pos)];

    // Relink
    steps.push({
      nodes: inserted,
      activeNode: pos,
      targetNode: pos + 1,
      highlightPointer: "CURRENT",
      opName: `Insert '${val}' at Pos ${pos}`,
      currentVal: initial[pos - 1],
      targetVal: val,
      explanation: `Step 2: Splicing pointers: newNode('${val}')->next = node [${pos}] ('${initial[pos]}'). Predecessor ('${initial[pos - 1]}')->next = newNode${isDoubly ? ", with bidirectional prev links updated" : ""}.`,
    });

    steps.push({
      nodes: inserted,
      activeNode: pos,
      targetNode: null,
      highlightPointer: "CURRENT",
      opName: `Insert '${val}' at Pos ${pos}`,
      currentVal: val,
      targetVal: val,
      explanation: `Step 3: Node '${val}' successfully linked at index [${pos}]. Total list size is now ${inserted.length}.`,
    });

    loadSteps(steps, inserted);
    setInputVal("");
  };

  // 6. Delete Head
  const handleDeleteHead = () => {
    setInputError("");
    if (committedNodes.length === 0) {
      const steps = [
        {
          nodes: [],
          activeNode: null,
          targetNode: null,
          highlightPointer: null,
          opName: "Delete Head",
          currentVal: "NULL",
          targetVal: "—",
          explanation: "Cannot delete from an empty list (HEAD is NULL).",
        },
      ];
      loadSteps(steps, []);
      return;
    }

    const initial = [...committedNodes];
    const removed = initial[0];
    const remaining = initial.slice(1);

    if (initial.length === 1) {
      const steps = [
        {
          nodes: initial,
          activeNode: 0,
          targetNode: null,
          highlightPointer: "HEAD",
          opName: "Delete Head",
          currentVal: removed,
          targetVal: removed,
          explanation: `Step 1: Point temp pointer to HEAD node '${removed}' (the only node in the list).`,
        },
        {
          nodes: [],
          activeNode: null,
          targetNode: null,
          highlightPointer: "HEAD",
          opName: "Delete Head",
          currentVal: "NULL",
          targetVal: removed,
          explanation: `Step 2: Set HEAD = NULL and TAIL = NULL. Deallocate node '${removed}' via free(). List is now empty.`,
        },
      ];
      loadSteps(steps, []);
      return;
    }

    const steps = [
      {
        nodes: initial,
        activeNode: 0,
        targetNode: null,
        highlightPointer: "HEAD",
        opName: "Delete Head",
        currentVal: removed,
        targetVal: removed,
        explanation: `Step 1: Point temporary pointer 'temp' to HEAD node '${removed}'. Preserve address for free().`,
      },
      {
        nodes: remaining,
        activeNode: 0,
        targetNode: null,
        highlightPointer: "HEAD",
        opName: "Delete Head",
        currentVal: remaining[0],
        targetVal: removed,
        explanation: `Step 2: Advance HEAD to head->next ('${remaining[0]}')${isDoubly ? ". Set new HEAD->prev = NULL" : ""}${isCircular ? ". Update TAIL->next to point to new HEAD ('" + remaining[0] + "')" : ""}${listType === "circular-doubly" ? ", and set new HEAD->prev = TAIL" : ""}.`,
      },
      {
        nodes: remaining,
        activeNode: null,
        targetNode: null,
        highlightPointer: null,
        opName: "Delete Head",
        currentVal: remaining[0],
        targetVal: removed,
        explanation: `Step 3: Deallocate memory for deleted node '${removed}' via free(). O(1) time complexity.`,
      },
    ];
    loadSteps(steps, remaining);
  };

  // 7. Delete Tail
  const handleDeleteTail = () => {
    setInputError("");
    if (committedNodes.length === 0) {
      setInputError("Cannot delete from an empty list.");
      return;
    }
    if (committedNodes.length === 1) {
      handleDeleteHead();
      return;
    }
    const initial = [...committedNodes];
    const removed = initial[initial.length - 1];
    const remaining = initial.slice(0, -1);

    const steps = [
      {
        nodes: initial,
        activeNode: initial.length - 2,
        targetNode: initial.length - 1,
        highlightPointer: "PREV",
        opName: "Delete Tail",
        currentVal: initial[initial.length - 2],
        targetVal: removed,
        explanation: `Step 1: Traverse to second-to-last node ('${initial[initial.length - 2]}') to prepare disconnection of TAIL.`,
      },
      {
        nodes: remaining,
        activeNode: remaining.length - 1,
        targetNode: null,
        highlightPointer: "TAIL",
        opName: "Delete Tail",
        currentVal: remaining[remaining.length - 1],
        targetVal: removed,
        explanation: `Step 2: Set second-to-last node's next = ${isCircular ? "HEAD ('" + remaining[0] + "')" : "NULL"}${listType === "circular-doubly" ? " and HEAD->prev = new TAIL" : ""}. Update TAIL to point to '${remaining[remaining.length - 1]}'.`,
      },
      {
        nodes: remaining,
        activeNode: null,
        targetNode: null,
        highlightPointer: null,
        opName: "Delete Tail",
        currentVal: remaining[remaining.length - 1],
        targetVal: removed,
        explanation: `Step 3: Free memory for deleted node '${removed}'. Tail deletion complete in O(n) (Singly) / O(1) (Doubly with tail->prev).`,
      },
    ];
    loadSteps(steps, remaining);
  };

  // 8. Delete at Position (0-indexed)
  const handleDeleteAtPosition = () => {
    if (committedNodes.length === 0) {
      setInputError("Cannot delete from an empty list.");
      return;
    }
    let pos = parseInt(inputPos, 10);
    if (isNaN(pos) || pos < 0 || pos >= committedNodes.length) {
      setInputError(`Position must be between 0 and ${committedNodes.length - 1}.`);
      return;
    }
    setInputError("");
    if (pos === 0) {
      handleDeleteHead();
      return;
    }
    if (pos === committedNodes.length - 1) {
      handleDeleteTail();
      return;
    }

    const initial = [...committedNodes];
    const removed = initial[pos];
    const remaining = [...initial.slice(0, pos), ...initial.slice(pos + 1)];
    const steps = [];

    // Traverse up to predecessor
    for (let i = 0; i < pos; i++) {
      steps.push({
        nodes: initial,
        activeNode: i,
        targetNode: null,
        highlightPointer: "CURRENT",
        opName: `Delete at Pos ${pos}`,
        currentVal: initial[i],
        targetVal: removed,
        explanation: `Traversing: CURRENT is at node [${i}] ('${initial[i]}'). Moving forward to predecessor at index [${pos - 1}]...`,
      });
    }

    // Bypass node
    steps.push({
      nodes: remaining,
      activeNode: pos > 0 ? pos - 1 : 0,
      targetNode: null,
      highlightPointer: "PREV",
      opName: `Delete at Pos ${pos}`,
      currentVal: initial[pos - 1],
      targetVal: removed,
      explanation: `Step 2: Bypass node '${removed}': set predecessor ('${initial[pos - 1]}')->next = successor ('${initial[pos + 1]}'${isDoubly ? ") and successor->prev = predecessor" : ""}).`,
    });

    // Free node
    steps.push({
      nodes: remaining,
      activeNode: null,
      targetNode: null,
      highlightPointer: null,
      opName: `Delete at Pos ${pos}`,
      currentVal: remaining[pos - 1] || "NULL",
      targetVal: removed,
      explanation: `Step 3: Deallocate memory for deleted node '${removed}' via free(). Deletion at index [${pos}] complete.`,
    });

    loadSteps(steps, remaining);
  };

  // 9. Search: Linear traversal comparison (does not mutate list)
  const handleSearch = () => {
    const target = inputVal.trim() || (committedNodes.length > 0 ? committedNodes[0] : "");
    if (!target) {
      setInputError("Please enter a search value in the 'Val' field.");
      return;
    }
    setInputError("");
    if (committedNodes.length === 0) {
      const steps = [
        {
          nodes: [],
          activeNode: null,
          targetNode: null,
          highlightPointer: null,
          opName: `Search '${target}'`,
          currentVal: "NULL",
          targetVal: target,
          explanation: "Cannot search in an empty list.",
        },
      ];
      loadSteps(steps, committedNodes);
      return;
    }

    const steps = [];
    let foundIdx = -1;

    for (let i = 0; i < committedNodes.length; i++) {
      const isMatch = committedNodes[i] === target;
      steps.push({
        nodes: committedNodes,
        activeNode: i,
        targetNode: isMatch ? i : null,
        highlightPointer: "CURRENT",
        opName: `Search '${target}'`,
        currentVal: committedNodes[i],
        targetVal: target,
        explanation: `Comparing node [${i}]: '${committedNodes[i]}' === '${target}'? ${isMatch ? "MATCH FOUND! Search terminates successfully." : "No match, advancing CURRENT = CURRENT->next..."}`,
      });
      if (isMatch) {
        foundIdx = i;
        break;
      }
    }

    if (foundIdx === -1) {
      steps.push({
        nodes: committedNodes,
        activeNode: null,
        targetNode: null,
        highlightPointer: null,
        opName: `Search '${target}'`,
        currentVal: "NULL",
        targetVal: "Not Found",
        explanation: `Reached terminal ${isCircular ? "circular loopback" : "NULL"}. Value '${target}' not found in the list (O(n) linear search).`,
      });
    }

    loadSteps(steps, committedNodes);
  };

  // 10. Reverse: Iterative 3-pointer linked list reversal
  const handleReverse = () => {
    setInputError("");
    if (committedNodes.length === 0) {
      const steps = [
        {
          nodes: [],
          activeNode: null,
          targetNode: null,
          highlightPointer: null,
          opName: "Reverse List",
          currentVal: "NULL",
          targetVal: "—",
          explanation: "Cannot reverse an empty list.",
        },
      ];
      loadSteps(steps, []);
      return;
    }

    if (committedNodes.length === 1) {
      const steps = [
        {
          nodes: committedNodes,
          activeNode: 0,
          targetNode: null,
          highlightPointer: "HEAD",
          opName: "Reverse List",
          currentVal: committedNodes[0],
          targetVal: committedNodes[0],
          explanation: `A single-node list is already reversed (HEAD = TAIL = '${committedNodes[0]}').`,
        },
      ];
      loadSteps(steps, committedNodes);
      return;
    }

    const initial = [...committedNodes];
    const reversed = [...committedNodes].reverse();
    const steps = [];

    // Step 0: Pointer init
    steps.push({
      nodes: initial,
      activeNode: 0,
      targetNode: null,
      highlightPointer: "HEAD",
      opName: "Reverse List",
      currentVal: initial[0],
      targetVal: "—",
      explanation: "Step 0 (Initialization): Initialize 3 pointers: prev = NULL, current = HEAD ('" + initial[0] + "'), next = NULL.",
    });

    // Step-by-step inversion
    for (let i = 0; i < initial.length; i++) {
      const currVal = initial[i];
      const nextVal = i + 1 < initial.length ? initial[i + 1] : (isCircular ? initial[0] : "NULL");
      const prevVal = i > 0 ? initial[i - 1] : "NULL";

      steps.push({
        nodes: initial,
        activeNode: i,
        targetNode: i > 0 ? i - 1 : null,
        highlightPointer: "CURRENT",
        opName: "Reverse List",
        currentVal: currVal,
        targetVal: prevVal,
        explanation: `Step ${i + 1}: At node [${i}] ('${currVal}'): 1. Save next = current->next ('${nextVal}'). 2. Invert link: current->next = prev ('${prevVal}'${isDoubly ? ", current->prev = next" : ""}). 3. Advance: prev = current ('${currVal}'), current = next.`,
      });
    }

    // Final state
    steps.push({
      nodes: reversed,
      activeNode: 0,
      targetNode: null,
      highlightPointer: "HEAD",
      opName: "Reverse List",
      currentVal: reversed[0],
      targetVal: reversed[reversed.length - 1],
      explanation: `Final Step: Update HEAD = prev ('${reversed[0]}') and TAIL = '${reversed[reversed.length - 1]}'${isCircular ? ". Connect new TAIL->next back to new HEAD ('" + reversed[0] + "')" : ""}${listType === "circular-doubly" ? " and new HEAD->prev = new TAIL" : ""}. Reversal complete in O(n) time and O(1) space.`,
    });

    loadSteps(steps, reversed);
  };

  const handleReset = () => {
    setCommittedNodes(customBaseline);
    setNodes(customBaseline);
    setHistorySteps([]);
    setStepIdx(0);
    setIsPlaying(false);
    setInputError("");
    if (playTimerRef.current) clearInterval(playTimerRef.current);
  };

  const currentStep = historySteps[stepIdx] || {
    opName: "IDLE",
    activeNode: null,
    targetNode: null,
    highlightPointer: null,
    currentVal: nodes[0] || "NULL",
    targetVal: "—",
    explanation: `Select an operation below or enter custom Linked List Values to execute step-by-step pointer manipulation on ${typeLabels[listType]}.`,
  };

  return (
    <div className="w-full my-8">
      {/* Visualizer Type Selector & Title */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-4 mb-4 border-b border-slate-200">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-bold block mb-1">
            CENTERPIECE VISUALIZATION
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight font-mono">
            {typeLabels[listType]}
          </h3>
        </div>

        {/* List type pills */}
        <div className="flex flex-wrap gap-1.5 self-start sm:self-auto">
          {Object.entries(typeLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => {
                setListType(key);
                setHistorySteps([]);
                setStepIdx(0);
                setIsPlaying(false);
                setInputError("");
              }}
              className={`px-3 py-1 text-xs font-mono font-bold transition-all cursor-pointer rounded-md ${
                listType === key
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── CUSTOM USER INPUT BAR ── */}
      <div className="flex flex-wrap items-center gap-2 mb-3 pb-3 border-b border-slate-200/80">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-700">
          Linked List Values:
        </span>
        <input
          type="text"
          value={customInput}
          onChange={(e) => {
            setCustomInput(e.target.value);
            if (inputError) setInputError("");
          }}
          onKeyDown={(e) => e.key === "Enter" && handleApplyCustomList()}
          placeholder="e.g. 10, 20, 30, 40, 50"
          className="flex-1 min-w-[170px] max-w-sm rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono text-slate-900 focus:outline-none focus:border-slate-900"
        />
        <button
          onClick={handleApplyCustomList}
          className="cursor-pointer px-3 py-1.5 rounded bg-slate-900 hover:bg-black text-white text-xs font-mono font-bold transition-all"
        >
          Build List
        </button>
        <button
          onClick={handleRandomList}
          className="cursor-pointer px-2.5 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-mono font-bold transition-all"
        >
          🎲 Random
        </button>
        {inputError && (
          <span className="text-xs font-mono text-red-600 font-semibold w-full sm:w-auto">
            {inputError}
          </span>
        )}
      </div>

      {/* ── REAL DATA STRUCTURE CANVAS (NATURAL RESPONSIVE WRAP, NO SCROLLBAR) ── */}
      <div className="w-full py-8 px-2 sm:px-4 flex flex-col items-center justify-center min-h-[190px]">
        {nodes.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-6">
            <span className="font-mono text-sm font-bold text-slate-800">HEAD = NULL (Empty List)</span>
            <p className="text-xs text-slate-500 mt-1">Insert a node or build custom Linked List Values above to initialize the list.</p>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center">
            {/* Top Loopback Indicator for Circular Lists */}
            {isCircular && (
              <div className="w-full max-w-xl flex items-center justify-center gap-2 mb-4 text-xs font-mono text-purple-800 bg-purple-50/70 border border-purple-200/70 py-1 px-4 rounded-full">
                <span className="font-bold">⟲</span>
                <span>
                  <strong>Circular Loop:</strong> TAIL-&gt;next points back to HEAD ('{nodes[0]}')
                  {listType === "circular-doubly" ? ` & HEAD->prev points to TAIL ('${nodes[nodes.length - 1]}')` : ""}
                </span>
              </div>
            )}

            {/* Nodes Container: Flex-wrap allows responsive natural wrapping without page scrollbar */}
            <div className="flex flex-wrap items-center justify-center gap-y-10 gap-x-1 sm:gap-x-2">
              {nodes.map((val, idx) => {
                const isHead = idx === 0;
                const isTail = idx === nodes.length - 1;
                const isCurrent = currentStep.activeNode === idx;
                const isTarget = currentStep.targetNode === idx;

                return (
                  <div key={idx} className="flex items-center">
                    {/* Node Assembly */}
                    <div className="flex flex-col items-center relative">
                      {/* Top Marker: HEAD or CURRENT */}
                      <div className="h-6 flex items-end justify-center mb-1 select-none">
                        {isCurrent ? (
                          <div className="flex flex-col items-center animate-bounce">
                            <span className="text-[10px] font-mono font-extrabold text-amber-700 bg-amber-100/90 border border-amber-300 px-1.5 py-0.2 rounded">
                              CURRENT
                            </span>
                            <span className="text-[11px] text-amber-700 leading-none">↓</span>
                          </div>
                        ) : isHead ? (
                          <div className="flex flex-col items-center">
                            <span className="text-[10px] font-mono font-extrabold text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.2 rounded">
                              HEAD
                            </span>
                            <span className="text-[11px] text-blue-700 leading-none">↓</span>
                          </div>
                        ) : null}
                      </div>

                      {/* Authentic Compartmented Node */}
                      <div
                        className={`flex items-stretch rounded border-2 transition-all duration-200 bg-white ${
                          isTarget
                            ? "border-emerald-600 ring-2 ring-emerald-300"
                            : isCurrent
                            ? "border-amber-600 ring-2 ring-amber-300"
                            : "border-slate-800"
                        }`}
                      >
                        {/* Prev Compartment (for Doubly Lists) */}
                        {isDoubly && (
                          <div
                            className="px-2 py-2 bg-slate-50 border-r border-slate-300 flex flex-col items-center justify-center text-slate-500 font-mono text-[9px] w-9 select-none"
                            title="prev pointer compartment"
                          >
                            <span className="text-[7px] uppercase tracking-tighter text-slate-400 font-bold">PREV</span>
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-700 mt-0.5" />
                          </div>
                        )}

                        {/* Data Compartment */}
                        <div className="px-3.5 py-2 min-w-[50px] flex flex-col items-center justify-center bg-white">
                          <span className="text-[7px] uppercase tracking-wider text-slate-400 font-mono font-bold select-none">
                            DATA
                          </span>
                          <span className="text-sm sm:text-base font-mono font-extrabold text-slate-900 mt-0.5">
                            {val}
                          </span>
                        </div>

                        {/* Next Compartment */}
                        <div
                          className="px-2 py-2 bg-blue-50/70 border-l border-slate-300 flex flex-col items-center justify-center text-blue-700 font-mono text-[9px] w-9 select-none"
                          title="next pointer compartment"
                        >
                          <span className="text-[7px] uppercase tracking-tighter text-blue-600 font-bold">NEXT</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-0.5" />
                        </div>
                      </div>

                      {/* Bottom Marker: TAIL or Index */}
                      <div className="h-6 flex items-start justify-center mt-1 select-none">
                        {isTail ? (
                          <div className="flex flex-col items-center">
                            <span className="text-[11px] text-slate-900 leading-none">↑</span>
                            <span className="text-[10px] font-mono font-extrabold text-slate-900 bg-slate-100 border border-slate-300 px-1.5 py-0.2 rounded">
                              TAIL
                            </span>
                          </div>
                        ) : (
                          <span className="text-[10px] font-mono text-slate-400 font-medium pt-0.5">
                            [{idx}]
                          </span>
                        )}
                      </div>
                    </div>

                    {/* SVG Pointer Arrow Connector */}
                    {!isTail ? (
                      <div className="flex flex-col items-center justify-center px-1 shrink-0 select-none">
                        {isDoubly ? (
                          <div className="flex flex-col items-center gap-0.5 py-0.5">
                            {/* Next arrow */}
                            <div className="flex items-center text-blue-700 font-mono font-bold">
                              <span className="h-[2px] w-5 sm:w-6 bg-blue-600" />
                              <span className="-ml-1 text-[10px]">▶</span>
                            </div>
                            {/* Prev arrow */}
                            <div className="flex items-center text-slate-600 font-mono font-bold">
                              <span className="-mr-1 text-[10px]">◀</span>
                              <span className="h-[2px] w-5 sm:w-6 bg-slate-500" />
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center text-blue-700 font-mono font-bold">
                            <span className="h-[2px] w-5 sm:w-7 bg-blue-600" />
                            <span className="-ml-1 text-[11px]">▶</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      /* Terminal Arrow or Circular Loopback */
                      <div className="flex items-center ml-1.5 shrink-0 select-none">
                        {isCircular ? (
                          <div className="flex items-center gap-1 text-purple-700 font-mono text-xs font-bold bg-purple-100/60 border border-purple-200 px-2 py-0.5 rounded">
                            <span>⟲ back to HEAD</span>
                          </div>
                        ) : (
                          <div className="flex items-center text-slate-400 font-mono font-bold">
                            <span className="h-[2px] w-3 bg-slate-400 mr-1" />
                            <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 text-[10px] font-mono border border-slate-300">
                              NULL
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ── CONCISE STATE STRIP (MINIMAL, NO DASHBOARD) ── */}
      <div className="w-full py-2.5 my-3 border-t border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1.5">OPERATION:</span>
            <span className="font-bold text-slate-900">{currentStep.opName}</span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1.5">CURRENT:</span>
            <span className="font-bold text-amber-700">{currentStep.currentVal}</span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1.5">TARGET:</span>
            <span className="font-bold text-slate-900">{currentStep.targetVal}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1.5">HEAD:</span>
            <span className="font-bold text-blue-700">{nodes[0] || "NULL"}</span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1.5">TAIL:</span>
            <span className="font-bold text-slate-900">{nodes[nodes.length - 1] || "NULL"}</span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1.5">NODES:</span>
            <span className={`font-bold ${nodes.length >= 10 ? "text-amber-700" : "text-slate-900"}`}>
              {nodes.length} / 10
            </span>
          </div>
        </div>
      </div>

      {/* Live Operational Step Explanation */}
      <div className="py-2 mb-4">
        <p className="text-xs sm:text-sm text-slate-700 font-sans leading-relaxed">
          <strong className="font-mono text-blue-700 mr-2">STEP {stepIdx + 1}/{Math.max(1, historySteps.length)}:</strong>
          {currentStep.explanation}
        </p>
      </div>

      {/* ── COMPACT CONTROLS & ACTION BUTTONS ── */}
      <div className="flex flex-col gap-3 pt-1">
        {/* Row 1: Parameters + Stepper Playback Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleInsertTail()}
              placeholder="Val (e.g. 15)"
              className="w-24 sm:w-28 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-mono text-slate-900 focus:outline-none focus:border-slate-900"
            />
            <div className="flex items-center border border-slate-300 rounded-lg px-2 py-1 bg-white">
              <span className="text-[10px] font-mono text-slate-500 mr-1 font-bold">POS:</span>
              <input
                type="number"
                min="0"
                max={Math.max(0, nodes.length)}
                value={inputPos}
                onChange={(e) => setInputPos(e.target.value)}
                className="w-10 text-xs font-mono font-bold text-slate-900 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={stepPrev}
              disabled={stepIdx === 0 || historySteps.length === 0}
              className="cursor-pointer px-2.5 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-700"
            >
              ◀
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={historySteps.length === 0}
              className={`cursor-pointer px-3 py-1.5 rounded text-xs font-mono font-bold transition-colors ${
                isPlaying
                  ? "bg-amber-600 text-white"
                  : "bg-slate-900 text-white hover:bg-black disabled:opacity-30 disabled:cursor-not-allowed"
              }`}
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              onClick={stepNext}
              disabled={stepIdx >= historySteps.length - 1 || historySteps.length === 0}
              className="cursor-pointer px-2.5 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-700"
            >
              ▶
            </button>
            <button
              onClick={handleReset}
              className="cursor-pointer px-2.5 py-1.5 rounded border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-mono ml-1"
              title="Reset list to current baseline"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Row 2: Comprehensive Linked List Operations */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <button
            onClick={handleTraverseForward}
            className="cursor-pointer px-2.5 py-1.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-mono font-bold transition-all"
            title="Traverse list forward from head to tail"
          >
            🚶 Traverse
          </button>
          {isDoubly && (
            <button
              onClick={handleTraverseBackward}
              className="cursor-pointer px-2.5 py-1.5 rounded bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-mono font-bold transition-all"
              title="Traverse doubly linked list backward from tail to head"
            >
              ◀ Rev-Trav
            </button>
          )}
          <button
            onClick={handleInsertHead}
            disabled={isMaxNodes}
            className="cursor-pointer px-2.5 py-1.5 rounded bg-blue-700 hover:bg-blue-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-mono font-bold transition-all"
            title={isMaxNodes ? "Maximum 10 nodes allowed" : "Insert at Head"}
          >
            + Head
          </button>
          <button
            onClick={handleInsertTail}
            disabled={isMaxNodes}
            className="cursor-pointer px-2.5 py-1.5 rounded bg-slate-900 hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-mono font-bold transition-all"
            title={isMaxNodes ? "Maximum 10 nodes allowed" : "Insert at Tail"}
          >
            + Tail
          </button>
          <button
            onClick={handleInsertAtPosition}
            disabled={isMaxNodes}
            className="cursor-pointer px-2.5 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed text-slate-800 text-xs font-mono font-bold transition-all"
            title={isMaxNodes ? "Maximum 10 nodes allowed" : "Insert at Position"}
          >
            + At Pos
          </button>
          <button
            onClick={handleDeleteHead}
            className="cursor-pointer px-2 py-1.5 rounded border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-mono font-bold transition-all"
          >
            − Head
          </button>
          <button
            onClick={handleDeleteTail}
            className="cursor-pointer px-2 py-1.5 rounded border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-mono font-bold transition-all"
          >
            − Tail
          </button>
          <button
            onClick={handleDeleteAtPosition}
            className="cursor-pointer px-2 py-1.5 rounded border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-mono font-bold transition-all"
          >
            − At Pos
          </button>
          <button
            onClick={handleSearch}
            className="cursor-pointer px-2.5 py-1.5 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-mono font-bold transition-all"
          >
            🔍 Search
          </button>
          <button
            onClick={handleReverse}
            className="cursor-pointer px-2.5 py-1.5 rounded bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-mono font-bold transition-all"
            title="Invert next (and prev) pointers in-place"
          >
            🔄 Reverse
          </button>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   28 QUIZ QUESTIONS DATASET
────────────────────────────────────────────────────────── */

const LINKED_LIST_QUIZ_QUESTIONS = [
  {
    question: "What does each node in a Singly Linked List contain?",
    options: [
      "Data and two pointers",
      "Only data",
      "Data and a pointer to the next node",
      "An index and a value",
    ],
    answer: "Data and a pointer to the next node",
    explanation:
      "A singly linked list node stores its data payload plus a single pointer ('next') referencing the following node in the sequence.",
  },
  {
    question: "What is the time complexity of accessing the i-th element in a Linked List?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: "O(n)",
    explanation:
      "Unlike arrays, linked lists don't support constant-time random indexing — you must traverse node by node starting from the head, yielding O(n) worst-case time.",
  },
  {
    question: "What is the time complexity of inserting a new node at the HEAD of a linked list?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
    answer: "O(1)",
    explanation:
      "Inserting at the head merely requires allocating a new node, pointing its next pointer to the current head, and updating the head pointer. This takes constant time regardless of list size.",
  },
  {
    question:
      "Why is inserting at the TAIL of a singly linked list O(n) if you don't maintain a tail pointer?",
    options: [
      "Because memory must be reallocated",
      "Because you must traverse the entire list to find the last node",
      "Because tail insertion is mathematically impossible",
      "Because the list must be sorted first",
    ],
    answer: "Because you must traverse the entire list to find the last node",
    explanation:
      "Without an explicit tail reference, you must walk from the head until next == NULL to reach the last node — an O(n) traversal before linking the new node.",
  },
  {
    question: "What is the main advantage of a Doubly Linked List over a Singly Linked List?",
    options: [
      "It uses less memory",
      "It allows traversal in both forward and backward directions",
      "It has faster random access",
      "It cannot have a NULL pointer",
    ],
    answer: "It allows traversal in both forward and backward directions",
    explanation:
      "Each doubly linked node stores both 'next' and 'prev' pointers, enabling bidirectional traversal and O(1) deletion of a node when given a direct pointer to it.",
  },
  {
    question:
      "What is the main disadvantage of a Doubly Linked List compared to a Singly Linked List?",
    options: [
      "Slower access time",
      "Extra memory per node for the 'prev' pointer, and more pointer updates per operation",
      "It cannot store integers",
      "It cannot be traversed forward",
    ],
    answer:
      "Extra memory per node for the 'prev' pointer, and more pointer updates per operation",
    explanation:
      "Each node consumes additional memory for the second pointer, and every insertion/deletion requires maintaining both forward and backward references.",
  },
  {
    question: "In a Circular Singly Linked List, what does the last node's 'next' pointer reference?",
    options: ["NULL", "The head node (forming a loop)", "Itself", "The second-to-last node"],
    answer: "The head node (forming a loop)",
    explanation:
      "Instead of pointing to NULL, the last node's next pointer loops back to the head node, forming a closed loop with no terminal NULL marker.",
  },
  {
    question:
      "Why must traversal of a Circular Linked List use a different loop condition than a standard linked list?",
    options: [
      "Because circular lists cannot be traversed",
      "Because checking 'current != NULL' would cause an infinite loop — you must check 'current != head' instead",
      "Because circular lists have no head",
      "Because circular lists are always doubly linked",
    ],
    answer:
      "Because checking 'current != NULL' would cause an infinite loop — you must check 'current != head' instead",
    explanation:
      "Since no pointer is ever NULL in a circular list, checking for NULL never halts. You must terminate when the current pointer circles back to head (typically via a do-while loop).",
  },
  {
    question: "What combines the properties of both Circular and Doubly Linked Lists?",
    options: [
      "A Circular Doubly Linked List — last node's next points to head, AND head's prev points to last",
      "A Singly Linked List with two heads",
      "An array-based list",
      "A Doubly Linked List with no tail",
    ],
    answer:
      "A Circular Doubly Linked List — last node's next points to head, AND head's prev points to last",
    explanation:
      "This structure combines circular wrap-around with bidirectional pointers, allowing seamless forward and backward looping without any NULL pointers.",
  },
  {
    question: "Which real-world feature is commonly implemented using a Circular Linked List?",
    options: [
      "Undo/Redo history",
      "A music player's 'repeat playlist' feature",
      "Binary search",
      "Browser back button",
    ],
    answer: "A music player's 'repeat playlist' feature",
    explanation:
      "When the last track finishes, playback naturally continues from the first song without resetting indices, perfectly matching a circular linked list.",
  },
  {
    question: "Which OS scheduling algorithm commonly uses a Circular Linked List?",
    options: [
      "First-Come-First-Served",
      "Round Robin Scheduling",
      "Shortest Job First",
      "Priority Scheduling",
    ],
    answer: "Round Robin Scheduling",
    explanation:
      "Round Robin cycles through active processes giving each an allocated CPU time slice; once a cycle finishes, it wraps around continuously to the start of the queue.",
  },
  {
    question:
      "What is the key advantage of a Linked List over an Array for insertions and deletions?",
    options: [
      "Linked lists allow O(1) random access",
      "Linked lists don't require shifting elements — insertion/deletion at known positions is O(1)",
      "Linked lists use less total memory",
      "Linked lists are always sorted",
    ],
    answer:
      "Linked lists don't require shifting elements — insertion/deletion at known positions is O(1)",
    explanation:
      "Inserting into an array requires shifting elements rightward (O(n)), while a linked list only rewires pointers in O(1) once the insertion point is reached.",
  },
  {
    question: "What is the key advantage of an Array over a Linked List?",
    options: [
      "Arrays support O(1) random access by index",
      "Arrays never run out of space",
      "Arrays always use less memory",
      "Arrays support faster insertion at the head",
    ],
    answer: "Arrays support O(1) random access by index",
    explanation:
      "Because elements reside in contiguous memory locations, any index `i` can be accessed immediately via address arithmetic: `base + i * size` in O(1) time.",
  },
  {
    question: "Why do Linked Lists generally have worse cache performance than Arrays?",
    options: [
      "Linked list nodes are stored at scattered (non-contiguous) memory locations",
      "Linked lists use more CPU cycles to compute",
      "Arrays are always stored in cache memory",
      "Linked lists cannot be stored in RAM",
    ],
    answer: "Linked list nodes are stored at scattered (non-contiguous) memory locations",
    explanation:
      "Dynamic allocation scatters nodes across the heap. Traversing them frequently causes CPU cache misses, whereas arrays benefit from contiguous spatial locality and CPU prefetching.",
  },
  {
    question:
      "What additional memory overhead does every linked list node have compared to a plain array element?",
    options: [
      "None — they use identical memory",
      "One or more pointer fields (next, and prev for doubly lists)",
      "A sorting flag",
      "A timestamp",
    ],
    answer: "One or more pointer fields (next, and prev for doubly lists)",
    explanation:
      "Every node must store 4 to 8 bytes per pointer alongside data, which represents a noticeable overhead for small primitive data types.",
  },
  {
    question: "What technique is used to detect a cycle in a linked list in O(n) time and O(1) space?",
    options: [
      "Binary Search",
      "Floyd's Cycle Detection (Tortoise and Hare)",
      "Depth-First Search",
      "Dynamic Programming",
    ],
    answer: "Floyd's Cycle Detection (Tortoise and Hare)",
    explanation:
      "By advancing a slow pointer by 1 step and a fast pointer by 2 steps, both pointers will inevitably collide inside the cycle if one exists, using zero extra memory.",
  },
  {
    question: "How do you find the middle node of a linked list in a single pass?",
    options: [
      "Count all nodes first, then traverse again to the middle",
      "Use two pointers — slow moves 1 step, fast moves 2 steps; when fast reaches the end, slow is at the middle",
      "Sort the list first",
      "It's impossible in a single pass",
    ],
    answer:
      "Use two pointers — slow moves 1 step, fast moves 2 steps; when fast reaches the end, slow is at the middle",
    explanation:
      "Since the fast pointer travels at twice the speed of the slow pointer, when the fast pointer reaches the end of the list, the slow pointer rests exactly at the midpoint.",
  },
  {
    question: "What is the standard approach to reverse a singly linked list iteratively?",
    options: [
      "Swap the data values from both ends moving inward",
      "Maintain prev, current, and next pointers, and redirect each node's next pointer backward as you traverse",
      "Convert it to an array, sort it, then convert it back",
      "Use recursion only — iterative reversal is impossible",
    ],
    answer:
      "Maintain prev, current, and next pointers, and redirect each node's next pointer backward as you traverse",
    explanation:
      "At each step, save `curr->next`, rewire `curr->next = prev`, then advance `prev = curr` and `curr = nextNode`. At the end, `prev` becomes the new head.",
  },
  {
    question:
      "Which data structure is commonly combined with a Doubly Linked List to implement an LRU (Least Recently Used) Cache in O(1)?",
    options: ["A Stack", "A Hash Map", "A Binary Search Tree", "A Queue"],
    answer: "A Hash Map",
    explanation:
      "A hash map provides O(1) lookup of node addresses by key, and the doubly linked list permits O(1) removal and repositioning of elements to the head or tail.",
  },
  {
    question:
      "In an array-based (static) linked list representation, what does the 'next[]' array typically store?",
    options: [
      "The value stored at each node",
      "The array index of the next logical node (or -1/sentinel if none)",
      "The total number of nodes",
      "A boolean indicating if the node is deleted",
    ],
    answer: "The array index of the next logical node (or -1/sentinel if none)",
    explanation:
      "Instead of raw memory pointers, a static linked list simulates references with indices: `next[i]` stores the index of the next logical element, with -1 denoting NULL.",
  },
  {
    question:
      "What is a 'sentinel' or 'dummy' node sometimes used for in linked list implementations?",
    options: [
      "To store the largest value in the list",
      "To simplify edge cases (like empty list or head deletion) by avoiding special-case NULL checks",
      "To act as a backup copy of the head",
      "To speed up sorting",
    ],
    answer:
      "To simplify edge cases (like empty list or head deletion) by avoiding special-case NULL checks",
    explanation:
      "A dummy head node ensures the head never needs to be reassigned as a special case during insertions or deletions, vastly simplifying pointer manipulation code.",
  },
  {
    question: "Which problem asks you to merge two sorted linked lists into one sorted linked list?",
    options: [
      "Reverse Linked List",
      "Merge Two Sorted Lists",
      "Detect Cycle",
      "Flatten a Linked List",
    ],
    answer: "Merge Two Sorted Lists",
    explanation:
      "This foundational LeetCode problem compares the front nodes of two sorted lists, relinking the smaller element iteratively or recursively into a unified sorted sequence.",
  },
  {
    question: "How can you check if a singly linked list is a palindrome using O(1) extra space?",
    options: [
      "Convert it to a string and use string functions",
      "Find the middle, reverse the second half, then compare both halves node by node",
      "Sort the list and check if it's unchanged",
      "It's impossible without extra space",
    ],
    answer:
      "Find the middle, reverse the second half, then compare both halves node by node",
    explanation:
      "Using two pointers to locate the center, in-place reversal of the second half, and simultaneous pointer comparison verifies palindromes with zero supplementary heap allocation.",
  },
  {
    question:
      "What happens if you forget to update the 'prev' pointer when deleting a node from a Doubly Linked List?",
    options: [
      "Nothing — prev pointers are optional",
      "The list becomes corrupted — backward traversal will produce incorrect or dangling references",
      "The program automatically fixes it",
      "It only affects circular doubly linked lists",
    ],
    answer:
      "The list becomes corrupted — backward traversal will produce incorrect or dangling references",
    explanation:
      "Both next and prev pointers must be kept strictly consistent. Forgetting to update prev creates dangling references, causing crashes or memory bugs during backward traversals.",
  },
  {
    question:
      "Which of these is a disadvantage shared by ALL types of Linked Lists compared to Arrays?",
    options: [
      "They cannot store duplicate values",
      "No O(1) random access — traversal is required to reach a specific position",
      "They cannot be used in recursion",
      "They cannot be traversed at all",
    ],
    answer: "No O(1) random access — traversal is required to reach a specific position",
    explanation:
      "Regardless of singly, doubly, or circular variants, pointer chains require sequential traversal to reach an element at arbitrary index i.",
  },
  {
    question:
      "What is the term for a linked list problem where each node may have an additional pointer to a separate sub-list (used in 'Flatten a Multilevel Doubly Linked List')?",
    options: ["Skip List", "Multilevel/Nested Linked List", "B-Tree", "Hash Chain"],
    answer: "Multilevel/Nested Linked List",
    explanation:
      "Multilevel linked lists introduce a 'child' pointer in addition to next/prev, creating hierarchical sub-lists that must be serialized or flattened into one continuous sequence.",
  },
  {
    question: "In C, what does the struct definition `struct Node { int data; struct Node* next; };` represent?",
    options: [
      "An array element",
      "A node of a singly linked list",
      "A node of a binary tree",
      "A stack frame",
    ],
    answer: "A node of a singly linked list",
    explanation:
      "This is the canonical self-referential structure in C: an integer data member and a pointer to another struct of the same type.",
  },
  {
    question:
      "Which linked list operation does 'Remove Nth Node From End of List' (a common LeetCode problem) typically use?",
    options: [
      "Sorting the list first",
      "Two pointers with a fixed gap of n, moving together until the front pointer reaches the end",
      "Binary search on the list",
      "Converting to a doubly linked list",
    ],
    answer:
      "Two pointers with a fixed gap of n, moving together until the front pointer reaches the end",
    explanation:
      "By spacing the fast pointer n nodes ahead of the slow pointer and advancing them together, when fast reaches the end, slow is positioned exactly before the target node to delete.",
  },
];

function LinkedListQuiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

  const q = LINKED_LIST_QUIZ_QUESTIONS[current];

  const choose = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    setSelected(null);
    if (current + 1 < LINKED_LIST_QUIZ_QUESTIONS.length) {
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
    const pct = Math.round((score / LINKED_LIST_QUIZ_QUESTIONS.length) * 100);
    const color =
      pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-800" : "text-red-700";
    return (
      <div className="py-8 text-center border-t border-b border-slate-200/90 my-6">
        <div className="text-4xl sm:text-5xl mb-3">
          {pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}
        </div>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-1 font-mono">
          Assessment Complete
        </h3>
        <p className={`text-4xl font-extrabold mb-2 font-mono ${color}`}>
          {pct}%
        </p>
        <p className="text-slate-600 mb-6 text-sm font-mono">
          {score} / {LINKED_LIST_QUIZ_QUESTIONS.length} Questions Correct
        </p>
        <button
          type="button"
          onClick={restart}
          className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-xs font-semibold text-white transition-all hover:bg-black font-mono"
        >
          Restart Assessment ↺
        </button>
      </div>
    );
  }

  return (
    <div className="py-6 border-t border-slate-200/90 my-4">
      {/* Progress Bar */}
      <div className="flex items-center gap-3 sm:gap-4 mb-5">
        <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
            style={{
              width: `${((current + 1) / LINKED_LIST_QUIZ_QUESTIONS.length) * 100}%`,
            }}
          />
        </div>
        <span className="text-slate-500 font-mono text-xs font-semibold shrink-0">
          {current + 1} of {LINKED_LIST_QUIZ_QUESTIONS.length}
        </span>
      </div>

      <p className="text-xs font-mono font-bold text-blue-700 tracking-wider uppercase mb-1.5">
        QUESTION {current + 1}
      </p>
      <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-5 leading-snug">
        {q.question}
      </h3>

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
        {q.options.map((opt, i) => {
          let style =
            "bg-white hover:bg-slate-50 border-slate-200 text-slate-800";
          if (selected) {
            if (opt === q.answer) {
              style = "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold";
            } else if (opt === selected) {
              style = "bg-red-50 border-red-300 text-red-900 font-bold";
            } else {
              style = "bg-slate-50/50 border-slate-200 text-slate-400 opacity-60";
            }
          }
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(opt)}
              disabled={!!selected}
              className={`p-3 rounded-lg text-left border transition-all text-xs font-medium leading-relaxed flex items-start gap-2.5 ${style} ${
                !selected ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <span className="font-mono font-bold text-slate-500 shrink-0">
                {String.fromCharCode(65 + i)}.
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div
          className={`p-3.5 mb-5 border-l-2 text-xs sm:text-sm leading-relaxed ${
            selected === q.answer
              ? "bg-emerald-50/60 border-emerald-500 text-emerald-950"
              : "bg-amber-50/60 border-amber-500 text-amber-950"
          }`}
        >
          <span
            className={`font-bold font-mono mr-2 ${
              selected === q.answer ? "text-emerald-700" : "text-amber-800"
            }`}
          >
            {selected === q.answer ? "✓ CORRECT:" : "✕ INCORRECT:"}
          </span>
          {q.explanation}
        </div>
      )}

      {selected && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={next}
            className="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white transition-all hover:bg-black font-mono"
          >
            <span>
              {current + 1 < LINKED_LIST_QUIZ_QUESTIONS.length
                ? "Next Question →"
                : "View Score"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   INTERVIEW QUESTIONS & LEETCODE TARGETS DATA
────────────────────────────────────────────────────────── */

const LINKED_LIST_INTERVIEW_QUESTIONS = [
  {
    num: 1,
    question: "Reverse a singly linked list (iterative and recursive approaches)",
    slug: "reverse-linked-list",
  },
  {
    num: 2,
    question: "Detect a cycle in a linked list using Floyd's Tortoise and Hare algorithm",
    slug: "linked-list-cycle",
  },
  {
    num: 3,
    question: "Find the exact starting node where a cycle begins in a linked list",
    slug: "linked-list-cycle-ii",
  },
  {
    num: 4,
    question: "Find the middle node of a linked list in a single pass",
    slug: "middle-of-the-linked-list",
  },
  {
    num: 5,
    question: "Merge two sorted linked lists into one consolidated sorted list",
    slug: "merge-two-sorted-lists",
  },
  {
    num: 6,
    question: "Remove the N-th node from the end of a list in one pass",
    slug: "remove-nth-node-from-end-of-list",
  },
  {
    num: 7,
    question: "Check if a singly linked list is a palindrome in O(n) time and O(1) space",
    slug: "palindrome-linked-list",
  },
  {
    num: 8,
    question: "Detect and remove a loop in a linked list by breaking the cycle pointer",
    slug: null,
  },
  {
    num: 9,
    question: "Find the intersection node where two singly linked lists merge",
    slug: "intersection-of-two-linked-lists",
  },
  {
    num: 10,
    question: "Clone / deep copy a linked list with random auxiliary pointers",
    slug: "copy-list-with-random-pointer",
  },
  {
    num: 11,
    question: "Flatten a multilevel doubly linked list into a single-level list",
    slug: "flatten-a-multilevel-doubly-linked-list",
  },
  {
    num: 12,
    question: "Design and implement an LRU Cache using a Doubly Linked List and Hash Map",
    slug: "lru-cache",
  },
  {
    num: 13,
    question: "Add two numbers represented as linked lists digit-by-digit with carry",
    slug: "add-two-numbers",
  },
  {
    num: 14,
    question: "Reverse nodes in groups of k nodes in a singly linked list",
    slug: "reverse-nodes-in-k-group",
  },
  {
    num: 15,
    question: "Convert a Binary Tree to a Doubly Linked List in-place (in-order traversal)",
    slug: null,
  },
];

const LINKED_LIST_LEETCODE_PROBLEMS = [
  { num: 206, title: "Reverse Linked List", diff: "Easy", tag: "Singly LL", slug: "reverse-linked-list" },
  { num: 141, title: "Linked List Cycle", diff: "Easy", tag: "Floyd's Algorithm", slug: "linked-list-cycle" },
  { num: 142, title: "Linked List Cycle II", diff: "Medium", tag: "Floyd's Algorithm", slug: "linked-list-cycle-ii" },
  { num: 21, title: "Merge Two Sorted Lists", diff: "Easy", tag: "Singly LL", slug: "merge-two-sorted-lists" },
  { num: 19, title: "Remove Nth Node From End", diff: "Medium", tag: "Two Pointer", slug: "remove-nth-node-from-end-of-list" },
  { num: 876, title: "Middle of the Linked List", diff: "Easy", tag: "Two Pointer", slug: "middle-of-the-linked-list" },
  { num: 234, title: "Palindrome Linked List", diff: "Easy", tag: "Two Pointer", slug: "palindrome-linked-list" },
  { num: 138, title: "Copy List with Random Pointer", diff: "Medium", tag: "Hash Map + LL", slug: "copy-list-with-random-pointer" },
  { num: 146, title: "LRU Cache", diff: "Medium", tag: "Doubly LL + Hash Map", slug: "lru-cache" },
  { num: 23, title: "Merge k Sorted Lists", diff: "Hard", tag: "Heap + LL", slug: "merge-k-sorted-lists" },
  { num: 2, title: "Add Two Numbers", diff: "Medium", tag: "Singly LL", slug: "add-two-numbers" },
  { num: 25, title: "Reverse Nodes in k-Group", diff: "Hard", tag: "Singly LL", slug: "reverse-nodes-in-k-group" },
  { num: 143, title: "Reorder List", diff: "Medium", tag: "Two Pointer + Reverse", slug: "reorder-list" },
  { num: 92, title: "Reverse Linked List II", diff: "Medium", tag: "Singly LL", slug: "reverse-linked-list-ii" },
];

const LINKED_LIST_REVISION_DATA = [
  "Linked List → Dynamic size, scattered heap memory connected strictly through pointer references.",
  "Access by Index → O(n) worst-case time (no constant-time random access, unlike contiguous arrays).",
  "Insert/Delete at Head → O(1) for all variants without shifting any existing nodes.",
  "Insert/Delete at Tail → O(1) if a dedicated TAIL pointer is preserved; O(n) without it.",
  "Singly Linked List → Holds only a 'next' pointer; unidirectional forward traversal only.",
  "Doubly Linked List → Holds both 'next' and 'prev' pointers; allows bidirectional navigation.",
  "Circular Linked List → Last node loops back to HEAD (no NULL marker exists anywhere).",
  "Circular Doubly List → Tail is instantaneously accessible as head->prev in O(1) time.",
  "Array-based LL → data[] + next[] (+ prev[]); simulates pointer references using integer indices.",
  "Cycle Detection → Floyd's Tortoise and Hare algorithm achieves O(n) time with O(1) auxiliary space.",
  "Dummy Node Trick → Eliminates boundary edge cases when inserting or deleting at the list head.",
  "LRU Cache Architecture → Combines Doubly Linked List (O(1) updates) with Hash Map (O(1) lookup).",
];

/* ──────────────────────────────────────────────────────────
   MASTER VISUAL MAP & COMPARATIVE ANATOMY DIAGRAM
   (Singly, Doubly, Circular Singly, Circular Doubly)
────────────────────────────────────────────────────────── */

function LinkedListTypesVisualMap() {
  return (
    <div className="w-full">
      {/* 2 × 2 Responsive Visual Arrangement */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        
        {/* 1. SINGLY LINKED LIST */}
        <div className="flex flex-col justify-between p-5 sm:p-6 bg-white border border-slate-200/90 rounded-xl shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-extrabold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                  01
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 font-mono tracking-tight">
                  Singly Linked List (SLL)
                </h3>
              </div>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-blue-700 bg-blue-50/70 px-2 py-0.5 rounded border border-blue-200/60">
                Forward Only · 1 Ptr
              </span>
            </div>

            <div className="w-full py-2 flex items-center justify-center">
              <svg viewBox="0 0 520 125" className="w-full h-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="sll-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#2563EB" />
                  </marker>
                  <marker id="sll-head-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto">
                    <path d="M 1 0 L 3.5 6 L 6 0 z" fill="#1D4ED8" />
                  </marker>
                </defs>

                {/* HEAD indicator */}
                <g>
                  <rect x="36" y="6" width="46" height="18" rx="3" fill="#1D4ED8" />
                  <text x="59" y="19" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">HEAD</text>
                  <line x1="59" y1="24" x2="59" y2="37" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#sll-head-arrow)" />
                </g>

                {/* Node 1: [ 10 | • ] */}
                <g>
                  <rect x="24" y="38" width="70" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="66" y1="38" x2="66" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="45" y="49" fill="#94A3B8" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="45" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">10</text>
                  <text x="79" y="49" fill="#3B82F6" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="79" cy="64" r="3.5" fill="#2563EB" />
                </g>

                {/* Arrow 1 -> 2 */}
                <line x1="79" y1="64" x2="123" y2="64" stroke="#2563EB" strokeWidth="2" markerEnd="url(#sll-arrow)" />

                {/* Node 2: [ 20 | • ] */}
                <g>
                  <rect x="126" y="38" width="70" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="168" y1="38" x2="168" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="147" y="49" fill="#94A3B8" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="147" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">20</text>
                  <text x="181" y="49" fill="#3B82F6" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="181" cy="64" r="3.5" fill="#2563EB" />
                </g>

                {/* Arrow 2 -> 3 */}
                <line x1="181" y1="64" x2="225" y2="64" stroke="#2563EB" strokeWidth="2" markerEnd="url(#sll-arrow)" />

                {/* Node 3: [ 30 | • ] */}
                <g>
                  <rect x="228" y="38" width="70" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="270" y1="38" x2="270" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="249" y="49" fill="#94A3B8" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="249" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">30</text>
                  <text x="283" y="49" fill="#3B82F6" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="283" cy="64" r="3.5" fill="#2563EB" />
                </g>

                {/* Arrow 3 -> 4 */}
                <line x1="283" y1="64" x2="327" y2="64" stroke="#2563EB" strokeWidth="2" markerEnd="url(#sll-arrow)" />

                {/* Node 4: [ 40 | • ] */}
                <g>
                  <rect x="330" y="38" width="70" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="372" y1="38" x2="372" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="351" y="49" fill="#94A3B8" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="351" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">40</text>
                  <text x="385" y="49" fill="#3B82F6" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="385" cy="64" r="3.5" fill="#2563EB" />
                </g>

                {/* Arrow 4 -> NULL */}
                <line x1="385" y1="64" x2="437" y2="64" stroke="#2563EB" strokeWidth="2" markerEnd="url(#sll-arrow)" />

                {/* NULL Terminal */}
                <g>
                  <rect x="440" y="45" width="56" height="28" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
                  <text x="468" y="63" fill="#475569" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">NULL</text>
                </g>

                {/* Micro Label */}
                <text x="24" y="108" fill="#64748B" fontSize="10.5" fontFamily="ui-sans-serif, system-ui">
                  <tspan fill="#0F172A" fontWeight="700">One-way connection</tspan> — each node points to the next node.
                </text>
              </svg>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Node layout: <strong className="text-slate-800">[ DATA | NEXT ]</strong></span>
            <span>End condition: <strong className="text-blue-700">next == NULL</strong></span>
          </div>
        </div>

        {/* 2. DOUBLY LINKED LIST */}
        <div className="flex flex-col justify-between p-5 sm:p-6 bg-white border border-slate-200/90 rounded-xl shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-extrabold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                  02
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 font-mono tracking-tight">
                  Doubly Linked List (DLL)
                </h3>
              </div>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-700 bg-amber-50/70 px-2 py-0.5 rounded border border-amber-200/60">
                Bidirectional · 2 Ptrs
              </span>
            </div>

            <div className="w-full py-2 flex items-center justify-center">
              <svg viewBox="0 0 570 148" className="w-full h-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="dll-arrow-right-blue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#2563EB" />
                  </marker>
                  <marker id="dll-arrow-left-amber" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#D97706" />
                  </marker>
                  <marker id="dll-arrow-left-slate" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#64748B" />
                  </marker>
                  <marker id="dll-arrow-right-slate" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#64748B" />
                  </marker>
                  <marker id="dll-head-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto">
                    <path d="M 1 0 L 3.5 6 L 6 0 z" fill="#1D4ED8" />
                  </marker>
                  <marker id="dll-tail-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="2" orient="auto">
                    <path d="M 1 6 L 3.5 0 L 6 6 z" fill="#B45309" />
                  </marker>
                </defs>

                {/* Left NULL */}
                <g>
                  <rect x="8" y="46" width="46" height="26" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
                  <text x="31" y="63" fill="#475569" fontSize="10.5" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">NULL</text>
                </g>
                <line x1="77" y1="59" x2="56" y2="59" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#dll-arrow-left-slate)" />

                {/* HEAD indicator */}
                <g>
                  <rect x="82" y="6" width="46" height="18" rx="3" fill="#1D4ED8" />
                  <text x="105" y="19" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">HEAD</text>
                  <line x1="105" y1="24" x2="105" y2="36" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#dll-head-arrow)" />
                </g>

                {/* Node 1: [ PREV | 10 | NEXT ] */}
                <g>
                  <rect x="66" y="38" width="78" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="88" y1="38" x2="88" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <line x1="122" y1="38" x2="122" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="77" y="49" fill="#D97706" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
                  <circle cx="77" cy="63" r="3" fill="#D97706" />
                  <text x="105" y="49" fill="#94A3B8" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="105" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">10</text>
                  <text x="133" y="49" fill="#2563EB" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="133" cy="63" r="3" fill="#2563EB" />
                </g>

                {/* Dual Arrows 1 <-> 2 */}
                <line x1="133" y1="52" x2="173" y2="52" stroke="#2563EB" strokeWidth="1.8" markerEnd="url(#dll-arrow-right-blue)" />
                <line x1="175" y1="66" x2="135" y2="66" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#dll-arrow-left-amber)" />

                {/* Node 2: [ PREV | 20 | NEXT ] */}
                <g>
                  <rect x="176" y="38" width="78" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="198" y1="38" x2="198" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <line x1="232" y1="38" x2="232" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="187" y="49" fill="#D97706" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
                  <circle cx="187" cy="63" r="3" fill="#D97706" />
                  <text x="215" y="49" fill="#94A3B8" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="215" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">20</text>
                  <text x="243" y="49" fill="#2563EB" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="243" cy="63" r="3" fill="#2563EB" />
                </g>

                {/* Dual Arrows 2 <-> 3 */}
                <line x1="243" y1="52" x2="283" y2="52" stroke="#2563EB" strokeWidth="1.8" markerEnd="url(#dll-arrow-right-blue)" />
                <line x1="285" y1="66" x2="245" y2="66" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#dll-arrow-left-amber)" />

                {/* Node 3: [ PREV | 30 | NEXT ] */}
                <g>
                  <rect x="286" y="38" width="78" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="308" y1="38" x2="308" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <line x1="342" y1="38" x2="342" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="297" y="49" fill="#D97706" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
                  <circle cx="297" cy="63" r="3" fill="#D97706" />
                  <text x="325" y="49" fill="#94A3B8" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="325" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">30</text>
                  <text x="353" y="49" fill="#2563EB" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="353" cy="63" r="3" fill="#2563EB" />
                </g>

                {/* Dual Arrows 3 <-> 4 */}
                <line x1="353" y1="52" x2="393" y2="52" stroke="#2563EB" strokeWidth="1.8" markerEnd="url(#dll-arrow-right-blue)" />
                <line x1="395" y1="66" x2="355" y2="66" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#dll-arrow-left-amber)" />

                {/* Node 4: [ PREV | 40 | NEXT ] */}
                <g>
                  <rect x="396" y="38" width="78" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="418" y1="38" x2="418" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <line x1="452" y1="38" x2="452" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="407" y="49" fill="#D97706" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
                  <circle cx="407" cy="63" r="3" fill="#D97706" />
                  <text x="435" y="49" fill="#94A3B8" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="435" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">40</text>
                  <text x="463" y="49" fill="#2563EB" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="463" cy="63" r="3" fill="#2563EB" />
                </g>

                {/* TAIL indicator */}
                <g>
                  <rect x="412" y="96" width="46" height="18" rx="3" fill="#B45309" />
                  <text x="435" y="109" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">TAIL</text>
                  <line x1="435" y1="96" x2="435" y2="84" stroke="#B45309" strokeWidth="2" markerEnd="url(#dll-tail-arrow)" />
                </g>

                {/* Right NULL */}
                <line x1="463" y1="59" x2="508" y2="59" stroke="#64748B" strokeWidth="1.5" markerEnd="url(#dll-arrow-right-slate)" />
                <g>
                  <rect x="512" y="46" width="46" height="26" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
                  <text x="535" y="63" fill="#475569" fontSize="10.5" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">NULL</text>
                </g>

                {/* Micro Label */}
                <text x="8" y="136" fill="#64748B" fontSize="10.5" fontFamily="ui-sans-serif, system-ui">
                  <tspan fill="#0F172A" fontWeight="700">Two-way connection</tspan> — each node points to both previous and next.
                </text>
              </svg>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Node layout: <strong className="text-slate-800">[ PREV | DATA | NEXT ]</strong></span>
            <span>Terminals: <strong className="text-amber-700">head.prev = NULL, tail.next = NULL</strong></span>
          </div>
        </div>

        {/* 3. CIRCULAR SINGLY LINKED LIST */}
        <div className="flex flex-col justify-between p-5 sm:p-6 bg-white border border-slate-200/90 rounded-xl shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                  03
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 font-mono tracking-tight">
                  Circular Singly Linked List (CSLL)
                </h3>
              </div>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50/70 px-2 py-0.5 rounded border border-emerald-200/60">
                Single Loop · Zero NULL
              </span>
            </div>

            <div className="w-full py-2 flex items-center justify-center">
              <svg viewBox="0 0 520 156" className="w-full h-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="csll-arrow-next" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#2563EB" />
                  </marker>
                  <marker id="csll-head-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto">
                    <path d="M 1 0 L 3.5 6 L 6 0 z" fill="#1D4ED8" />
                  </marker>
                  <marker id="csll-tail-arrow" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto">
                    <path d="M 1 0 L 3.5 6 L 6 0 z" fill="#047857" />
                  </marker>
                  <marker id="csll-arrow-up" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#059669" />
                  </marker>
                </defs>

                {/* HEAD indicator */}
                <g>
                  <rect x="42" y="6" width="46" height="18" rx="3" fill="#1D4ED8" />
                  <text x="65" y="19" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">HEAD</text>
                  <line x1="65" y1="24" x2="65" y2="37" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#csll-head-arrow)" />
                </g>

                {/* TAIL indicator */}
                <g>
                  <rect x="357" y="6" width="46" height="18" rx="3" fill="#047857" />
                  <text x="380" y="19" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">TAIL</text>
                  <line x1="380" y1="24" x2="380" y2="37" stroke="#047857" strokeWidth="2" markerEnd="url(#csll-tail-arrow)" />
                </g>

                {/* Node 1: [ 10 | • ] */}
                <g>
                  <rect x="30" y="38" width="70" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="72" y1="38" x2="72" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="51" y="49" fill="#94A3B8" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="51" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">10</text>
                  <text x="85" y="49" fill="#3B82F6" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="85" cy="64" r="3.5" fill="#2563EB" />
                </g>

                {/* Arrow 1 -> 2 */}
                <line x1="85" y1="64" x2="130" y2="64" stroke="#2563EB" strokeWidth="2" markerEnd="url(#csll-arrow-next)" />

                {/* Node 2: [ 20 | • ] */}
                <g>
                  <rect x="135" y="38" width="70" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="177" y1="38" x2="177" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="156" y="49" fill="#94A3B8" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="156" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">20</text>
                  <text x="190" y="49" fill="#3B82F6" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="190" cy="64" r="3.5" fill="#2563EB" />
                </g>

                {/* Arrow 2 -> 3 */}
                <line x1="190" y1="64" x2="235" y2="64" stroke="#2563EB" strokeWidth="2" markerEnd="url(#csll-arrow-next)" />

                {/* Node 3: [ 30 | • ] */}
                <g>
                  <rect x="240" y="38" width="70" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="282" y1="38" x2="282" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="261" y="49" fill="#94A3B8" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="261" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">30</text>
                  <text x="295" y="49" fill="#3B82F6" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="295" cy="64" r="3.5" fill="#2563EB" />
                </g>

                {/* Arrow 3 -> 4 */}
                <line x1="295" y1="64" x2="340" y2="64" stroke="#2563EB" strokeWidth="2" markerEnd="url(#csll-arrow-next)" />

                {/* Node 4: [ 40 | • ] */}
                <g>
                  <rect x="345" y="38" width="70" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="387" y1="38" x2="387" y2="80" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="366" y="49" fill="#94A3B8" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="366" y="67" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">40</text>
                  <text x="400" y="49" fill="#3B82F6" fontSize="7" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="400" cy="64" r="3.5" fill="#2563EB" />
                </g>

                {/* Circular Return Path: tail.next -> head */}
                <path
                  d="M 400 64 L 442 64 Q 456 64 456 78 L 456 96 Q 456 108 442 108 L 79 108 Q 65 108 65 96 L 65 83"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2.2"
                  markerEnd="url(#csll-arrow-up)"
                />

                {/* Label Pill on Return Path */}
                <g>
                  <rect x="180" y="99" width="155" height="18" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
                  <text x="257" y="112" fill="#047857" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">
                    tail.next = head ↻
                  </text>
                </g>

                {/* Micro Label */}
                <text x="30" y="142" fill="#64748B" fontSize="10.5" fontFamily="ui-sans-serif, system-ui">
                  <tspan fill="#0F172A" fontWeight="700">Last node points back to HEAD</tspan> — continuous circular ring; zero NULL pointers.
                </text>
              </svg>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Node layout: <strong className="text-slate-800">[ DATA | NEXT ]</strong></span>
            <span>Loop link: <strong className="text-emerald-700">tail-&gt;next = head (No NULL)</strong></span>
          </div>
        </div>

        {/* 4. CIRCULAR DOUBLY LINKED LIST */}
        <div className="flex flex-col justify-between p-5 sm:p-6 bg-white border border-slate-200/90 rounded-xl shadow-xs">
          <div>
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-extrabold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded">
                  04
                </span>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 font-mono tracking-tight">
                  Circular Doubly Linked List (CDLL)
                </h3>
              </div>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-purple-700 bg-purple-50/70 px-2 py-0.5 rounded border border-purple-200/60">
                Dual Loop · Zero NULL
              </span>
            </div>

            <div className="w-full py-2 flex items-center justify-center">
              <svg viewBox="0 0 550 178" className="w-full h-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="cdll-arrow-next" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#2563EB" />
                  </marker>
                  <marker id="cdll-arrow-prev" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#D97706" />
                  </marker>
                  <marker id="cdll-arrow-up" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#059669" />
                  </marker>
                  <marker id="cdll-arrow-down" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M 0 1 L 6 4 L 0 7 z" fill="#7C3AED" />
                  </marker>
                </defs>

                {/* Top Return Path: head.prev -> tail (reverse loop) */}
                <path
                  d="M 68 70 L 32 70 Q 18 70 18 56 L 18 20 Q 18 8 32 8 L 434 8 Q 448 8 448 20 L 448 48"
                  fill="none"
                  stroke="#7C3AED"
                  strokeWidth="2"
                  markerEnd="url(#cdll-arrow-down)"
                />
                {/* Pill on Top Path */}
                <g>
                  <rect x="195" y="1" width="155" height="16" rx="3" fill="#FAF5FF" stroke="#E9D5FF" strokeWidth="1" />
                  <text x="272" y="12.5" fill="#7C3AED" fontSize="9" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">
                    ↺ head.prev = tail
                  </text>
                </g>

                {/* Node 1: [ PREV | 10 | NEXT ] */}
                <g>
                  <rect x="52" y="52" width="76" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="74" y1="52" x2="74" y2="94" stroke="#E2E8F0" strokeWidth="1.5" />
                  <line x1="106" y1="52" x2="106" y2="94" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="63" y="63" fill="#D97706" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
                  <circle cx="63" cy="77" r="3" fill="#D97706" />
                  <text x="90" y="63" fill="#94A3B8" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="90" y="81" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">10</text>
                  <text x="117" y="63" fill="#2563EB" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="117" cy="77" r="3" fill="#2563EB" />
                  {/* Pinned HEAD badge */}
                  <rect x="70" y="38" width="40" height="13" rx="2" fill="#1D4ED8" />
                  <text x="90" y="47.5" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">HEAD</text>
                </g>

                {/* Dual Arrows 1 <-> 2 */}
                <line x1="117" y1="66" x2="157" y2="66" stroke="#2563EB" strokeWidth="1.8" markerEnd="url(#cdll-arrow-next)" />
                <line x1="159" y1="80" x2="119" y2="80" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#cdll-arrow-prev)" />

                {/* Node 2: [ PREV | 20 | NEXT ] */}
                <g>
                  <rect x="160" y="52" width="76" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="182" y1="52" x2="182" y2="94" stroke="#E2E8F0" strokeWidth="1.5" />
                  <line x1="214" y1="52" x2="214" y2="94" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="171" y="63" fill="#D97706" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
                  <circle cx="171" cy="77" r="3" fill="#D97706" />
                  <text x="198" y="63" fill="#94A3B8" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="198" y="81" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">20</text>
                  <text x="225" y="63" fill="#2563EB" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="225" cy="77" r="3" fill="#2563EB" />
                </g>

                {/* Dual Arrows 2 <-> 3 */}
                <line x1="225" y1="66" x2="265" y2="66" stroke="#2563EB" strokeWidth="1.8" markerEnd="url(#cdll-arrow-next)" />
                <line x1="267" y1="80" x2="227" y2="80" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#cdll-arrow-prev)" />

                {/* Node 3: [ PREV | 30 | NEXT ] */}
                <g>
                  <rect x="268" y="52" width="76" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="290" y1="52" x2="290" y2="94" stroke="#E2E8F0" strokeWidth="1.5" />
                  <line x1="322" y1="52" x2="322" y2="94" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="279" y="63" fill="#D97706" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
                  <circle cx="279" cy="77" r="3" fill="#D97706" />
                  <text x="306" y="63" fill="#94A3B8" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="306" y="81" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">30</text>
                  <text x="333" y="63" fill="#2563EB" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="333" cy="77" r="3" fill="#2563EB" />
                </g>

                {/* Dual Arrows 3 <-> 4 */}
                <line x1="333" y1="66" x2="373" y2="66" stroke="#2563EB" strokeWidth="1.8" markerEnd="url(#cdll-arrow-next)" />
                <line x1="375" y1="80" x2="335" y2="80" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#cdll-arrow-prev)" />

                {/* Node 4: [ PREV | 40 | NEXT ] */}
                <g>
                  <rect x="376" y="52" width="76" height="42" rx="4" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
                  <line x1="398" y1="52" x2="398" y2="94" stroke="#E2E8F0" strokeWidth="1.5" />
                  <line x1="430" y1="52" x2="430" y2="94" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="387" y="63" fill="#D97706" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
                  <circle cx="387" cy="77" r="3" fill="#D97706" />
                  <text x="414" y="63" fill="#94A3B8" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
                  <text x="414" y="81" fill="#0F172A" fontSize="13" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">40</text>
                  <text x="441" y="63" fill="#2563EB" fontSize="6.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
                  <circle cx="441" cy="77" r="3" fill="#2563EB" />
                  {/* Pinned TAIL badge */}
                  <rect x="394" y="38" width="40" height="13" rx="2" fill="#B45309" />
                  <text x="414" y="47.5" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">TAIL</text>
                </g>

                {/* Bottom Return Path: tail.next -> head (forward loop) */}
                <path
                  d="M 441 77 L 478 77 Q 492 77 492 89 L 492 120 Q 492 132 478 132 L 95 132 Q 81 132 81 120 L 81 97"
                  fill="none"
                  stroke="#059669"
                  strokeWidth="2.2"
                  markerEnd="url(#cdll-arrow-up)"
                />
                {/* Pill on Bottom Path */}
                <g>
                  <rect x="195" y="123" width="155" height="18" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
                  <text x="272" y="136" fill="#047857" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace" textAnchor="middle">
                    tail.next = head ↻
                  </text>
                </g>

                {/* Micro Label */}
                <text x="18" y="164" fill="#64748B" fontSize="10.5" fontFamily="ui-sans-serif, system-ui">
                  <tspan fill="#0F172A" fontWeight="700">Last node connects to HEAD and HEAD connects back to TAIL</tspan> — two-way circular loop.
                </text>
              </svg>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Node layout: <strong className="text-slate-800">[ PREV | DATA | NEXT ]</strong></span>
            <span>Dual loops: <strong className="text-purple-700">tail-&gt;next = head &amp; head-&gt;prev = tail</strong></span>
          </div>
        </div>

      </div>

      {/* QUICK COMPARISON */}
      <div className="mt-12 pt-8 border-t border-slate-200">
        <div className="mb-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500 font-bold block mb-1">
            TAXONOMY SUMMARY
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
            Quick Comparison — All 4 Linked List Variants
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-sans mt-0.5">
            A side-by-side technical reference of node layout, pointer constraints, end conditions, and traversal directions.
          </p>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
            <thead>
              <tr className="border-b-2 border-slate-300 font-mono text-slate-800">
                <th className="py-2.5 pr-4 font-bold">TYPE</th>
                <th className="py-2.5 pr-4 font-bold text-slate-700">NODE STRUCTURE</th>
                <th className="py-2.5 pr-4 font-bold text-blue-700">CONNECTION</th>
                <th className="py-2.5 pr-4 font-bold text-amber-800">END CONDITION</th>
                <th className="py-2.5 pr-4 font-bold text-emerald-800">TRAVERSAL</th>
                <th className="py-2.5 font-bold text-slate-700">MEMORY PER NODE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80">
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-3 pr-4 font-bold font-mono text-slate-900">Singly</td>
                <td className="py-3 pr-4 font-mono text-xs text-slate-600">[ DATA | NEXT ]</td>
                <td className="py-3 pr-4 text-blue-700 font-medium">One-way forward</td>
                <td className="py-3 pr-4 font-mono text-slate-700">next == NULL</td>
                <td className="py-3 pr-4 text-slate-700">Forward only</td>
                <td className="py-3 font-mono text-xs text-slate-600">Data + 1 pointer (8 bytes)</td>
              </tr>
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-3 pr-4 font-bold font-mono text-slate-900">Doubly</td>
                <td className="py-3 pr-4 font-mono text-xs text-slate-600">[ PREV | DATA | NEXT ]</td>
                <td className="py-3 pr-4 text-amber-700 font-medium">Two-way bidirectional</td>
                <td className="py-3 pr-4 font-mono text-slate-700">head.prev == NULL, tail.next == NULL</td>
                <td className="py-3 pr-4 text-slate-700">Forward + Backward</td>
                <td className="py-3 font-mono text-xs text-slate-600">Data + 2 pointers (16 bytes)</td>
              </tr>
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-3 pr-4 font-bold font-mono text-slate-900">Circular Singly</td>
                <td className="py-3 pr-4 font-mono text-xs text-slate-600">[ DATA | NEXT ]</td>
                <td className="py-3 pr-4 text-emerald-700 font-medium">One-way circular</td>
                <td className="py-3 pr-4 font-mono font-bold text-emerald-800">tail.next == HEAD (No NULL)</td>
                <td className="py-3 pr-4 text-slate-700">Forward (infinite loop)</td>
                <td className="py-3 font-mono text-xs text-slate-600">Data + 1 pointer (8 bytes)</td>
              </tr>
              <tr className="hover:bg-slate-50/60 transition-colors">
                <td className="py-3 pr-4 font-bold font-mono text-slate-900">Circular Doubly</td>
                <td className="py-3 pr-4 font-mono text-xs text-slate-600">[ PREV | DATA | NEXT ]</td>
                <td className="py-3 pr-4 text-purple-700 font-medium">Two-way circular</td>
                <td className="py-3 pr-4 font-mono font-bold text-purple-800">tail.next == HEAD, head.prev == TAIL (No NULL)</td>
                <td className="py-3 pr-4 text-slate-700">Forward + Backward (infinite loop)</td>
                <td className="py-3 font-mono text-xs text-slate-600">Data + 2 pointers (16 bytes)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   DEEP DIVE LARGE DATA-STRUCTURE VISUAL DIAGRAMS
   (01 Singly, 02 Doubly, 03 Circular Singly, 04 Circular Doubly)
────────────────────────────────────────────────────────── */

function SinglyLinkedListDeepDiveDiagram() {
  return (
    <div className="w-full my-6 sm:my-8 py-2">
      <div className="w-full max-w-4xl mx-auto">
        <svg viewBox="0 0 780 180" className="w-full h-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="dd1-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#2563EB" />
            </marker>
            <marker id="dd1-head-arr" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto">
              <path d="M 1 1 L 4 7 L 7 1 z" fill="#1D4ED8" />
            </marker>
          </defs>

          {/* HEAD indicator */}
          <g>
            <rect x="85" y="10" width="54" height="22" rx="4" fill="#1D4ED8" />
            <text x="112" y="25" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">HEAD</text>
            <line x1="112" y1="32" x2="112" y2="48" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#dd1-head-arr)" />
          </g>

          {/* Node 1: [ DATA 10 | NEXT • ] */}
          <g>
            <rect x="45" y="52" width="136" height="72" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="125" y1="52" x2="125" y2="124" stroke="#E2E8F0" strokeWidth="2" />
            <text x="85" y="72" fill="#94A3B8" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="85" y="99" fill="#0F172A" fontSize="21" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">10</text>
            <text x="153" y="72" fill="#3B82F6" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="153" cy="94" r="5" fill="#2563EB" />
            <circle cx="153" cy="94" r="9" stroke="#93C5FD" strokeWidth="1.5" fill="none" />
          </g>

          {/* Arrow 1 -> 2 */}
          <line x1="153" y1="94" x2="232" y2="94" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#dd1-arrow)" />

          {/* Node 2: [ DATA 20 | NEXT • ] */}
          <g>
            <rect x="240" y="52" width="136" height="72" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="320" y1="52" x2="320" y2="124" stroke="#E2E8F0" strokeWidth="2" />
            <text x="280" y="72" fill="#94A3B8" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="280" y="99" fill="#0F172A" fontSize="21" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">20</text>
            <text x="348" y="72" fill="#3B82F6" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="348" cy="94" r="5" fill="#2563EB" />
            <circle cx="348" cy="94" r="9" stroke="#93C5FD" strokeWidth="1.5" fill="none" />
          </g>

          {/* Arrow 2 -> 3 */}
          <line x1="348" y1="94" x2="427" y2="94" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#dd1-arrow)" />

          {/* Node 3: [ DATA 30 | NEXT • ] */}
          <g>
            <rect x="435" y="52" width="136" height="72" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="515" y1="52" x2="515" y2="124" stroke="#E2E8F0" strokeWidth="2" />
            <text x="475" y="72" fill="#94A3B8" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="475" y="99" fill="#0F172A" fontSize="21" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">30</text>
            <text x="543" y="72" fill="#3B82F6" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="543" cy="94" r="5" fill="#2563EB" />
            <circle cx="543" cy="94" r="9" stroke="#93C5FD" strokeWidth="1.5" fill="none" />
          </g>

          {/* Arrow 3 -> NULL */}
          <line x1="543" y1="94" x2="622" y2="94" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#dd1-arrow)" />

          {/* NULL Terminal */}
          <g>
            <rect x="630" y="65" width="86" height="46" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
            <text x="673" y="94" fill="#475569" fontSize="14" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">NULL</text>
          </g>

          {/* Callout caption */}
          <text x="45" y="156" fill="#64748B" fontSize="12" fontFamily="ui-sans-serif, system-ui">
            <tspan fill="#0F172A" fontWeight="700">Unidirectional forward pointers</tspan> — each node allocates payload memory and a single 8-byte pointer to the next heap address.
          </text>
        </svg>

        {/* Minimal Legend */}
        <div className="mt-3 pt-3 border-t border-slate-200/70 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" /> NEXT pointer</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-slate-200 border border-slate-700 inline-block" /> DATA payload</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-blue-700 text-white font-bold inline-flex items-center justify-center text-[8px]">H</span> HEAD pointer</span>
            <span className="flex items-center gap-1.5"><span className="px-1 py-0.2 bg-slate-100 border border-dashed border-slate-400 text-slate-600 font-bold text-[9px] rounded">NULL</span> Terminal</span>
          </div>
          <span className="text-blue-700 font-semibold">1 Pointer per Node (8 bytes)</span>
        </div>
      </div>
    </div>
  );
}

function DoublyLinkedListDeepDiveDiagram() {
  return (
    <div className="w-full my-6 sm:my-8 py-2">
      <div className="w-full max-w-4xl mx-auto">
        <svg viewBox="0 0 840 200" className="w-full h-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="dd2-arr-next" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#2563EB" />
            </marker>
            <marker id="dd2-arr-prev" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#D97706" />
            </marker>
            <marker id="dd2-arr-null-l" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#64748B" />
            </marker>
            <marker id="dd2-arr-null-r" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#64748B" />
            </marker>
            <marker id="dd2-head-arr" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto">
              <path d="M 1 1 L 4 7 L 7 1 z" fill="#1D4ED8" />
            </marker>
            <marker id="dd2-tail-arr" markerWidth="8" markerHeight="8" refX="4" refY="1" orient="auto">
              <path d="M 1 7 L 4 1 L 7 7 z" fill="#B45309" />
            </marker>
          </defs>

          {/* Left NULL */}
          <g>
            <rect x="14" y="67" width="68" height="44" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="48" y="94" fill="#475569" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">NULL</text>
          </g>
          <line x1="142" y1="89" x2="90" y2="89" stroke="#64748B" strokeWidth="2" markerEnd="url(#dd2-arr-null-l)" />

          {/* HEAD indicator */}
          <g>
            <rect x="175" y="10" width="54" height="22" rx="4" fill="#1D4ED8" />
            <text x="202" y="25" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">HEAD</text>
            <line x1="202" y1="32" x2="202" y2="48" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#dd2-head-arr)" />
          </g>

          {/* Node 1: [ PREV | 10 | NEXT ] */}
          <g>
            <rect x="120" y="52" width="164" height="74" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="164" y1="52" x2="164" y2="126" stroke="#E2E8F0" strokeWidth="1.8" />
            <line x1="240" y1="52" x2="240" y2="126" stroke="#E2E8F0" strokeWidth="1.8" />
            <text x="142" y="70" fill="#D97706" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
            <circle cx="142" cy="94" r="4.5" fill="#D97706" />
            <text x="202" y="70" fill="#94A3B8" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="202" y="99" fill="#0F172A" fontSize="20" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">10</text>
            <text x="262" y="70" fill="#2563EB" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="262" cy="94" r="4.5" fill="#2563EB" />
          </g>

          {/* Dual Arrows 1 <-> 2 */}
          <line x1="262" y1="78" x2="328" y2="78" stroke="#2563EB" strokeWidth="2.2" markerEnd="url(#dd2-arr-next)" />
          <line x1="334" y1="100" x2="268" y2="100" stroke="#D97706" strokeWidth="2.2" markerEnd="url(#dd2-arr-prev)" />

          {/* Node 2: [ PREV | 20 | NEXT ] */}
          <g>
            <rect x="336" y="52" width="164" height="74" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="380" y1="52" x2="380" y2="126" stroke="#E2E8F0" strokeWidth="1.8" />
            <line x1="456" y1="52" x2="456" y2="126" stroke="#E2E8F0" strokeWidth="1.8" />
            <text x="358" y="70" fill="#D97706" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
            <circle cx="358" cy="94" r="4.5" fill="#D97706" />
            <text x="418" y="70" fill="#94A3B8" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="418" y="99" fill="#0F172A" fontSize="20" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">20</text>
            <text x="478" y="70" fill="#2563EB" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="478" cy="94" r="4.5" fill="#2563EB" />
          </g>

          {/* Dual Arrows 2 <-> 3 */}
          <line x1="478" y1="78" x2="544" y2="78" stroke="#2563EB" strokeWidth="2.2" markerEnd="url(#dd2-arr-next)" />
          <line x1="550" y1="100" x2="484" y2="100" stroke="#D97706" strokeWidth="2.2" markerEnd="url(#dd2-arr-prev)" />

          {/* Node 3: [ PREV | 30 | NEXT ] */}
          <g>
            <rect x="552" y="52" width="164" height="74" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="596" y1="52" x2="596" y2="126" stroke="#E2E8F0" strokeWidth="1.8" />
            <line x1="672" y1="52" x2="672" y2="126" stroke="#E2E8F0" strokeWidth="1.8" />
            <text x="574" y="70" fill="#D97706" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
            <circle cx="574" cy="94" r="4.5" fill="#D97706" />
            <text x="634" y="70" fill="#94A3B8" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="634" y="99" fill="#0F172A" fontSize="20" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">30</text>
            <text x="694" y="70" fill="#2563EB" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="694" cy="94" r="4.5" fill="#2563EB" />
          </g>

          {/* TAIL indicator */}
          <g>
            <rect x="607" y="144" width="54" height="22" rx="4" fill="#B45309" />
            <text x="634" y="159" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">TAIL</text>
            <line x1="634" y1="144" x2="634" y2="130" stroke="#B45309" strokeWidth="2.2" markerEnd="url(#dd2-tail-arr)" />
          </g>

          {/* Right NULL */}
          <line x1="694" y1="89" x2="746" y2="89" stroke="#64748B" strokeWidth="2" markerEnd="url(#dd2-arr-null-r)" />
          <g>
            <rect x="754" y="67" width="68" height="44" rx="6" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 3" />
            <text x="788" y="94" fill="#475569" fontSize="12" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">NULL</text>
          </g>

          {/* Callout caption */}
          <text x="14" y="184" fill="#64748B" fontSize="12" fontFamily="ui-sans-serif, system-ui">
            <tspan fill="#0F172A" fontWeight="700">Bidirectional two-way traversal</tspan> — each node maintains both PREV and NEXT pointers, allowing O(1) step in either direction.
          </text>
        </svg>

        {/* Minimal Legend */}
        <div className="mt-3 pt-3 border-t border-slate-200/70 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-600 inline-block" /> PREV pointer (backward)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" /> NEXT pointer (forward)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-amber-700 text-white font-bold inline-flex items-center justify-center text-[8px]">T</span> TAIL pointer</span>
          </div>
          <span className="text-amber-800 font-semibold">2 Pointers per Node (16 bytes)</span>
        </div>
      </div>
    </div>
  );
}

function CircularSinglyDeepDiveDiagram() {
  return (
    <div className="w-full my-6 sm:my-8 py-2">
      <div className="w-full max-w-4xl mx-auto">
        <svg viewBox="0 0 780 220" className="w-full h-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="dd3-arr-next" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#2563EB" />
            </marker>
            <marker id="dd3-arr-up" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#059669" />
            </marker>
            <marker id="dd3-head-arr" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto">
              <path d="M 1 1 L 4 7 L 7 1 z" fill="#1D4ED8" />
            </marker>
            <marker id="dd3-tail-arr" markerWidth="8" markerHeight="8" refX="4" refY="7" orient="auto">
              <path d="M 1 1 L 4 7 L 7 1 z" fill="#047857" />
            </marker>
          </defs>

          {/* HEAD indicator */}
          <g>
            <rect x="133" y="10" width="54" height="22" rx="4" fill="#1D4ED8" />
            <text x="160" y="25" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">HEAD</text>
            <line x1="160" y1="32" x2="160" y2="48" stroke="#1D4ED8" strokeWidth="2.2" markerEnd="url(#dd3-head-arr)" />
          </g>

          {/* TAIL indicator */}
          <g>
            <rect x="533" y="10" width="54" height="22" rx="4" fill="#047857" />
            <text x="560" y="25" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">TAIL</text>
            <line x1="560" y1="32" x2="560" y2="48" stroke="#047857" strokeWidth="2.2" markerEnd="url(#dd3-tail-arr)" />
          </g>

          {/* Node 1: [ DATA 10 | NEXT • ] */}
          <g>
            <rect x="90" y="52" width="140" height="72" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="172" y1="52" x2="172" y2="124" stroke="#E2E8F0" strokeWidth="2" />
            <text x="131" y="72" fill="#94A3B8" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="131" y="99" fill="#0F172A" fontSize="21" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">10</text>
            <text x="202" y="72" fill="#3B82F6" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="202" cy="94" r="5" fill="#2563EB" />
            <circle cx="202" cy="94" r="9" stroke="#93C5FD" strokeWidth="1.5" fill="none" />
          </g>

          {/* Arrow 1 -> 2 */}
          <line x1="202" y1="94" x2="282" y2="94" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#dd3-arr-next)" />

          {/* Node 2: [ DATA 20 | NEXT • ] */}
          <g>
            <rect x="290" y="52" width="140" height="72" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="372" y1="52" x2="372" y2="124" stroke="#E2E8F0" strokeWidth="2" />
            <text x="331" y="72" fill="#94A3B8" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="331" y="99" fill="#0F172A" fontSize="21" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">20</text>
            <text x="402" y="72" fill="#3B82F6" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="402" cy="94" r="5" fill="#2563EB" />
            <circle cx="402" cy="94" r="9" stroke="#93C5FD" strokeWidth="1.5" fill="none" />
          </g>

          {/* Arrow 2 -> 3 */}
          <line x1="402" y1="94" x2="482" y2="94" stroke="#2563EB" strokeWidth="2.5" markerEnd="url(#dd3-arr-next)" />

          {/* Node 3: [ DATA 30 | NEXT • ] */}
          <g>
            <rect x="490" y="52" width="140" height="72" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="572" y1="52" x2="572" y2="124" stroke="#E2E8F0" strokeWidth="2" />
            <text x="531" y="72" fill="#94A3B8" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="531" y="99" fill="#0F172A" fontSize="21" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">30</text>
            <text x="602" y="72" fill="#3B82F6" fontSize="9" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="602" cy="94" r="5" fill="#2563EB" />
            <circle cx="602" cy="94" r="9" stroke="#93C5FD" strokeWidth="1.5" fill="none" />
          </g>

          {/* Large SVG Circular Loopback: tail.next -> head */}
          <path
            d="M 602 94 L 664 94 Q 688 94 688 116 L 688 148 Q 688 168 664 168 L 180 168 Q 158 168 158 148 L 158 128"
            fill="none"
            stroke="#059669"
            strokeWidth="2.6"
            markerEnd="url(#dd3-arr-up)"
          />

          {/* Center Badge on Return Path */}
          <g>
            <rect x="270" y="157" width="240" height="22" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
            <text x="390" y="172" fill="#047857" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">
              tail.next = head ↻ (loops back to HEAD)
            </text>
          </g>

          {/* Callout caption */}
          <text x="90" y="206" fill="#64748B" fontSize="12" fontFamily="ui-sans-serif, system-ui">
            <tspan fill="#0F172A" fontWeight="700">Closed loop continuous cycle</tspan> — the final node connects directly back to HEAD; there is zero NULL pointer in the entire list.
          </text>
        </svg>

        {/* Minimal Legend */}
        <div className="mt-3 pt-3 border-t border-slate-200/70 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" /> Cyclic loop path</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" /> Forward pointer</span>
            <span className="flex items-center gap-1.5"><strong className="text-emerald-700">Zero NULL</strong> condition</span>
          </div>
          <span className="text-emerald-800 font-semibold">Termination: ptr == head</span>
        </div>
      </div>
    </div>
  );
}

function CircularDoublyDeepDiveDiagram() {
  return (
    <div className="w-full my-6 sm:my-8 py-2">
      <div className="w-full max-w-4xl mx-auto">
        <svg viewBox="0 0 820 260" className="w-full h-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="dd4-arr-next" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#2563EB" />
            </marker>
            <marker id="dd4-arr-prev" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#D97706" />
            </marker>
            <marker id="dd4-arr-up" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#059669" />
            </marker>
            <marker id="dd4-arr-down" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
              <path d="M 0 1.5 L 7 4.5 L 0 7.5 z" fill="#7C3AED" />
            </marker>
          </defs>

          {/* Top Return Path: head.prev -> tail (reverse loop) */}
          <path
            d="M 132 123 L 64 123 Q 40 123 40 99 L 40 38 Q 40 16 64 16 L 604 16 Q 628 16 628 38 L 628 82"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="2.5"
            markerEnd="url(#dd4-arr-down)"
          />
          {/* Pill on Top Path */}
          <g>
            <rect x="280" y="5" width="260" height="22" rx="4" fill="#FAF5FF" stroke="#E9D5FF" strokeWidth="1" />
            <text x="410" y="20" fill="#7C3AED" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">
              ↺ head.prev = tail (Backward Loop)
            </text>
          </g>

          {/* Node 1: [ PREV | 10 | NEXT ] */}
          <g>
            <rect x="110" y="86" width="164" height="74" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="154" y1="86" x2="154" y2="160" stroke="#E2E8F0" strokeWidth="1.8" />
            <line x1="230" y1="86" x2="230" y2="160" stroke="#E2E8F0" strokeWidth="1.8" />
            <text x="132" y="104" fill="#D97706" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
            <circle cx="132" cy="128" r="4.5" fill="#D97706" />
            <text x="192" y="104" fill="#94A3B8" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="192" y="133" fill="#0F172A" fontSize="20" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">10</text>
            <text x="252" y="104" fill="#2563EB" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="252" cy="128" r="4.5" fill="#2563EB" />
            {/* HEAD badge */}
            <rect x="165" y="64" width="54" height="18" rx="3" fill="#1D4ED8" />
            <text x="192" y="77" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">HEAD</text>
          </g>

          {/* Dual Arrows 1 <-> 2 */}
          <line x1="252" y1="112" x2="320" y2="112" stroke="#2563EB" strokeWidth="2.2" markerEnd="url(#dd4-arr-next)" />
          <line x1="326" y1="134" x2="258" y2="134" stroke="#D97706" strokeWidth="2.2" markerEnd="url(#dd4-arr-prev)" />

          {/* Node 2: [ PREV | 20 | NEXT ] */}
          <g>
            <rect x="328" y="86" width="164" height="74" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="372" y1="86" x2="372" y2="160" stroke="#E2E8F0" strokeWidth="1.8" />
            <line x1="448" y1="86" x2="448" y2="160" stroke="#E2E8F0" strokeWidth="1.8" />
            <text x="350" y="104" fill="#D97706" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
            <circle cx="350" cy="128" r="4.5" fill="#D97706" />
            <text x="410" y="104" fill="#94A3B8" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="410" y="133" fill="#0F172A" fontSize="20" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">20</text>
            <text x="470" y="104" fill="#2563EB" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="470" cy="128" r="4.5" fill="#2563EB" />
          </g>

          {/* Dual Arrows 2 <-> 3 */}
          <line x1="470" y1="112" x2="538" y2="112" stroke="#2563EB" strokeWidth="2.2" markerEnd="url(#dd4-arr-next)" />
          <line x1="544" y1="134" x2="476" y2="134" stroke="#D97706" strokeWidth="2.2" markerEnd="url(#dd4-arr-prev)" />

          {/* Node 3: [ PREV | 30 | NEXT ] */}
          <g>
            <rect x="546" y="86" width="164" height="74" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
            <line x1="590" y1="86" x2="590" y2="160" stroke="#E2E8F0" strokeWidth="1.8" />
            <line x1="666" y1="86" x2="666" y2="160" stroke="#E2E8F0" strokeWidth="1.8" />
            <text x="568" y="104" fill="#D97706" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">PREV</text>
            <circle cx="568" cy="128" r="4.5" fill="#D97706" />
            <text x="628" y="104" fill="#94A3B8" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">DATA</text>
            <text x="628" y="133" fill="#0F172A" fontSize="20" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">30</text>
            <text x="688" y="104" fill="#2563EB" fontSize="8.5" fontWeight="700" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">NEXT</text>
            <circle cx="688" cy="128" r="4.5" fill="#2563EB" />
            {/* TAIL badge */}
            <rect x="601" y="64" width="54" height="18" rx="3" fill="#B45309" />
            <text x="628" y="77" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">TAIL</text>
          </g>

          {/* Bottom Return Path: tail.next -> head (forward loop) */}
          <path
            d="M 688 128 L 756 128 Q 780 128 780 152 L 780 208 Q 780 230 756 230 L 216 230 Q 192 230 192 208 L 192 164"
            fill="none"
            stroke="#059669"
            strokeWidth="2.5"
            markerEnd="url(#dd4-arr-up)"
          />
          {/* Pill on Bottom Path */}
          <g>
            <rect x="280" y="219" width="260" height="22" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
            <text x="410" y="234" fill="#047857" fontSize="11" fontWeight="800" fontFamily="ui-monospace, monospace" textAnchor="middle">
              ↻ tail.next = head (Forward Loop)
            </text>
          </g>

          {/* Callout caption */}
          <text x="40" y="254" fill="#64748B" fontSize="11.5" fontFamily="ui-sans-serif, system-ui">
            <tspan fill="#0F172A" fontWeight="700">Dual-loop bidirectional ring</tspan> — tail is accessible in O(1) via <tspan fontFamily="ui-monospace, monospace" fill="#B45309">head-&gt;prev</tspan> and head via <tspan fontFamily="ui-monospace, monospace" fill="#047857">tail-&gt;next</tspan>.
          </text>
        </svg>

        {/* Minimal Legend */}
        <div className="mt-3 pt-3 border-t border-slate-200/70 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-500">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-purple-600 inline-block" /> head-&gt;prev loop (top)</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" /> tail-&gt;next loop (bottom)</span>
            <span className="flex items-center gap-1.5"><strong className="text-purple-700">Dual Loop</strong> Zero NULL</span>
          </div>
          <span className="text-purple-800 font-semibold">O(1) tail access: head-&gt;prev</span>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   ADVANCED ALGORITHM VISUALIZER 01: FIND MIDDLE NODE
   (Fast & Slow Pointer Technique / Tortoise & Hare)
────────────────────────────────────────────────────────── */

function FindMiddleVisualizer() {
  const [customInput, setCustomInput] = useState("10, 20, 30, 40, 50");
  const [nodes, setNodes] = useState(["10", "20", "30", "40", "50"]);
  const [inputError, setInputError] = useState("");
  const [stepIdx, setStepIdx] = useState(0);
  const [historySteps, setHistorySteps] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1000);
  const playTimerRef = useRef(null);

  const generateSteps = (list) => {
    if (list.length === 0) {
      return [
        {
          slow: null,
          fast: null,
          middle: null,
          status: "Empty List",
          explanation: "Cannot find middle of an empty list (HEAD is NULL).",
        },
      ];
    }
    if (list.length === 1) {
      return [
        {
          slow: 0,
          fast: 0,
          middle: 0,
          status: "Completed",
          explanation: `Single-node list: Middle node is the only node '${list[0]}' at index [0].`,
        },
      ];
    }

    const steps = [];
    steps.push({
      slow: 0,
      fast: 0,
      middle: null,
      status: "Initialization",
      explanation: `Step 0: Initialize two pointers at HEAD ('${list[0]}'). SLOW advances 1 node per step; FAST advances 2 nodes per step.`,
    });

    let s = 0;
    let f = 0;
    let iter = 1;

    while (f < list.length - 1 && f + 1 < list.length) {
      const nextS = s + 1;
      const nextF = f + 2;

      steps.push({
        slow: nextS,
        fast: nextF < list.length ? nextF : list.length, // list.length denotes past end / NULL
        middle: null,
        status: `Iteration ${iter}`,
        explanation: `Iteration ${iter}: SLOW moves 1 step → [${nextS}] ('${list[nextS]}'). FAST moves 2 steps → ${
          nextF < list.length ? `[${nextF}] ('${list[nextF]}')` : "NULL (reached end of list)"
        }.`,
      });
      s = nextS;
      f = nextF;
      iter++;
    }

    const isEven = list.length % 2 === 0;
    steps.push({
      slow: s,
      fast: f < list.length ? f : list.length,
      middle: s,
      status: "Middle Identified",
      explanation: isEven
        ? `FAST reached NULL. For an even-sized list (${list.length} nodes), by standard convention (fast reaches null), SLOW points to the second middle node: '${list[s]}' at index [${s}].`
        : `FAST reached the terminal node ('${list[f]}'). SLOW rests directly at the exact middle node: '${list[s]}' at index [${s}]. (Completed in O(n/2) = O(n) time, O(1) space).`,
    });

    return steps;
  };

  useEffect(() => {
    const steps = generateSteps(nodes);
    setHistorySteps(steps);
    setStepIdx(0);
    setIsPlaying(false);
  }, [nodes]);

  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev + 1 < historySteps.length) {
            return prev + 1;
          } else {
            setIsPlaying(false);
            clearInterval(playTimerRef.current);
            return prev;
          }
        });
      }, playbackSpeed);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, historySteps, playbackSpeed]);

  const parseInput = (raw) => {
    if (!raw || !raw.trim()) return { error: "Please enter at least one integer." };
    const tokens = raw.trim().split(/[\s,]+/).filter(Boolean);
    if (tokens.length === 0) return { error: "Please enter valid numeric values." };
    if (tokens.length > 10) return { error: "Maximum 10 nodes allowed." };
    const valid = [];
    for (const tok of tokens) {
      if (!/^-?\d+$/.test(tok)) {
        return { error: `Invalid item '${tok}'. Please enter integers only.` };
      }
      valid.push(String(parseInt(tok, 10)));
    }
    return { nodes: valid };
  };

  const handleApply = () => {
    const res = parseInput(customInput);
    if (res.error) {
      setInputError(res.error);
      return;
    }
    setInputError("");
    setNodes(res.nodes);
  };

  const handleRandom = () => {
    const len = Math.floor(Math.random() * 4) + 3; // 3 to 6
    const generated = [];
    for (let i = 0; i < len; i++) {
      generated.push(String(Math.floor(Math.random() * 89) + 10));
    }
    setInputError("");
    setCustomInput(generated.join(", "));
    setNodes(generated);
  };

  const handleReset = () => {
    setStepIdx(0);
    setIsPlaying(false);
    if (playTimerRef.current) clearInterval(playTimerRef.current);
  };

  const currentStep = historySteps[stepIdx] || {
    slow: 0,
    fast: 0,
    middle: null,
    status: "IDLE",
    explanation: "Press Play or Next to trace the Slow and Fast pointers.",
  };

  return (
    <div className="w-full my-6 p-4 sm:p-6 bg-white border border-slate-200/90 rounded-xl shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              POINTER ALGORITHM 01
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 font-mono tracking-tight">
              Find Middle Node (Fast &amp; Slow Pointers)
            </h3>
          </div>
          <p className="text-xs text-slate-500 font-mono mt-1">
            slow moves 1 node · fast moves 2 nodes · O(n) time · O(1) space
          </p>
        </div>
      </div>

      {/* Input Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-4 pb-3 border-b border-slate-100 text-xs font-mono">
        <span className="font-bold text-slate-700">Linked List Values:</span>
        <input
          type="text"
          value={customInput}
          onChange={(e) => {
            setCustomInput(e.target.value);
            if (inputError) setInputError("");
          }}
          onKeyDown={(e) => e.key === "Enter" && handleApply()}
          placeholder="e.g. 10, 20, 30, 40, 50"
          className="flex-1 min-w-[170px] max-w-sm rounded border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900 focus:outline-none focus:border-slate-800"
        />
        <button
          onClick={handleApply}
          className="cursor-pointer px-2.5 py-1 rounded bg-slate-900 hover:bg-black text-white font-bold transition-all"
        >
          Build List
        </button>
        <button
          onClick={handleRandom}
          className="cursor-pointer px-2 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold transition-all"
        >
          🎲 Random
        </button>
        {inputError && <span className="text-red-600 font-semibold w-full sm:w-auto">{inputError}</span>}
      </div>

      {/* Canvas */}
      <div className="w-full py-6 px-2 flex flex-col items-center justify-center min-h-[160px] overflow-x-auto">
        {nodes.length === 0 ? (
          <span className="text-xs font-mono font-bold text-slate-500">HEAD = NULL (Empty List)</span>
        ) : (
          <div className="flex items-center justify-center flex-wrap gap-y-10 gap-x-1 sm:gap-x-2">
            {nodes.map((val, idx) => {
              const isSlow = currentStep.slow === idx;
              const isFast = currentStep.fast === idx;
              const isMiddle = currentStep.middle === idx;

              return (
                <div key={idx} className="flex items-center">
                  <div className="flex flex-col items-center relative">
                    {/* Top Pointer Badges */}
                    <div className="h-7 flex items-end justify-center mb-1 select-none">
                      {isSlow && isFast ? (
                        <div className="flex flex-col items-center">
                          <span className="text-[9px] font-mono font-extrabold text-white bg-indigo-600 border border-indigo-700 px-1.5 py-0.2 rounded shadow-xs">
                            SLOW &amp; FAST
                          </span>
                          <span className="text-[10px] text-indigo-600 leading-none">↓</span>
                        </div>
                      ) : isSlow ? (
                        <div className="flex flex-col items-center animate-bounce">
                          <span className="text-[9px] font-mono font-extrabold text-emerald-800 bg-emerald-100 border border-emerald-300 px-1.5 py-0.2 rounded shadow-xs">
                            SLOW
                          </span>
                          <span className="text-[10px] text-emerald-700 leading-none">↓</span>
                        </div>
                      ) : isFast ? (
                        <div className="flex flex-col items-center animate-bounce">
                          <span className="text-[9px] font-mono font-extrabold text-purple-800 bg-purple-100 border border-purple-300 px-1.5 py-0.2 rounded shadow-xs">
                            FAST
                          </span>
                          <span className="text-[10px] text-purple-700 leading-none">↓</span>
                        </div>
                      ) : null}
                    </div>

                    {/* Node Box */}
                    <div
                      className={`flex items-stretch rounded border-2 transition-all duration-200 bg-white ${
                        isMiddle
                          ? "border-emerald-600 ring-4 ring-emerald-200 shadow-md"
                          : isSlow
                          ? "border-emerald-500 ring-2 ring-emerald-200"
                          : isFast
                          ? "border-purple-500 ring-2 ring-purple-200"
                          : "border-slate-800"
                      }`}
                    >
                      <div className="px-3.5 py-2 min-w-[48px] flex flex-col items-center justify-center bg-white">
                        <span className="text-[7px] uppercase tracking-wider text-slate-400 font-mono font-bold select-none">
                          DATA
                        </span>
                        <span className="text-sm font-mono font-extrabold text-slate-900 mt-0.5">
                          {val}
                        </span>
                      </div>
                      <div className="px-2 py-2 bg-blue-50/70 border-l border-slate-300 flex flex-col items-center justify-center text-blue-700 font-mono text-[9px] w-8 select-none">
                        <span className="text-[7px] uppercase tracking-tighter text-blue-600 font-bold">NEXT</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-0.5" />
                      </div>
                    </div>

                    {/* Bottom Label */}
                    <div className="h-6 flex items-start justify-center mt-1 select-none">
                      {isMiddle ? (
                        <span className="text-[9px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-300 px-1 py-0.2 rounded">
                          ★ MIDDLE
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-slate-400">[{idx}]</span>
                      )}
                    </div>
                  </div>

                  {/* Arrow Connector */}
                  {idx < nodes.length - 1 ? (
                    <div className="flex items-center text-blue-700 font-mono font-bold px-1 select-none">
                      <span className="h-[2px] w-5 sm:w-6 bg-blue-600" />
                      <span className="-ml-1 text-[11px]">▶</span>
                    </div>
                  ) : (
                    <div className="flex items-center ml-1.5 shrink-0 select-none">
                      <span className="h-[2px] w-3 bg-slate-400 mr-1" />
                      <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 text-[10px] font-mono border border-slate-300">
                        NULL
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* State Strip */}
      <div className="w-full py-2 my-2 border-t border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">STATUS:</span>
            <span className="font-bold text-slate-900">{currentStep.status}</span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">SLOW:</span>
            <span className="font-bold text-emerald-700">
              {currentStep.slow !== null && nodes[currentStep.slow] !== undefined
                ? `${nodes[currentStep.slow]} [${currentStep.slow}]`
                : "NULL"}
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">FAST:</span>
            <span className="font-bold text-purple-700">
              {currentStep.fast !== null && currentStep.fast < nodes.length
                ? `${nodes[currentStep.fast]} [${currentStep.fast}]`
                : currentStep.fast >= nodes.length
                ? "NULL (End)"
                : "NULL"}
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">MIDDLE:</span>
            <span className="font-bold text-slate-900">
              {currentStep.middle !== null ? `${nodes[currentStep.middle]} [index ${currentStep.middle}]` : "Searching..."}
            </span>
          </div>
        </div>
        <div>
          <span className="text-slate-500 uppercase font-semibold mr-1">NODES:</span>
          <span className="font-bold text-slate-900">{nodes.length} / 10</span>
        </div>
      </div>

      {/* Explanation */}
      <p className="text-xs sm:text-sm text-slate-700 font-sans leading-relaxed my-3">
        <strong className="font-mono text-emerald-700 mr-2">STEP {stepIdx + 1}/{Math.max(1, historySteps.length)}:</strong>
        {currentStep.explanation}
      </p>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
            disabled={stepIdx === 0}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-700"
          >
            ◀ Prev
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`cursor-pointer px-3 py-1 rounded text-xs font-mono font-bold transition-colors ${
              isPlaying ? "bg-amber-600 text-white" : "bg-slate-900 text-white hover:bg-black"
            }`}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            onClick={() => setStepIdx((p) => Math.min(historySteps.length - 1, p + 1))}
            disabled={stepIdx >= historySteps.length - 1}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-700"
          >
            Next ▶
          </button>
          <button
            onClick={handleReset}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-mono ml-1"
          >
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-500 font-bold">Speed:</span>
          {[
            { label: "0.5x", val: 1500 },
            { label: "1x", val: 1000 },
            { label: "1.5x", val: 600 },
          ].map(({ label, val }) => (
            <button
              key={label}
              onClick={() => setPlaybackSpeed(val)}
              className={`px-2 py-0.5 rounded cursor-pointer ${
                playbackSpeed === val
                  ? "bg-slate-900 text-white font-bold"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   ADVANCED ALGORITHM VISUALIZER 02: REVERSE LINKED LIST
   (Explicit 3-Step Pointer Inversion: Save Next -> Invert -> Advance)
────────────────────────────────────────────────────────── */

function ReverseStepVisualizer() {
  const [customInput, setCustomInput] = useState("10, 20, 30, 40");
  const [nodes, setNodes] = useState(["10", "20", "30", "40"]);
  const [inputError, setInputError] = useState("");
  const [stepIdx, setStepIdx] = useState(0);
  const [historySteps, setHistorySteps] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1000);
  const playTimerRef = useRef(null);

  const generateSteps = (list) => {
    if (list.length === 0) {
      return [
        {
          prev: null,
          curr: null,
          next: null,
          reversedCount: 0,
          status: "Empty List",
          explanation: "Cannot reverse an empty list (HEAD is NULL).",
        },
      ];
    }
    if (list.length === 1) {
      return [
        {
          prev: 0,
          curr: null,
          next: null,
          reversedCount: 1,
          status: "Completed",
          explanation: `Single-node list: Already reversed (HEAD = '${list[0]}').`,
        },
      ];
    }

    const steps = [];
    steps.push({
      prev: null,
      curr: 0,
      next: null,
      reversedCount: 0,
      status: "Initialization",
      explanation: `Step 0 (Initialization): Initialize 3 pointers: prev = NULL, curr = HEAD ('${list[0]}'), next = NULL.`,
    });

    for (let i = 0; i < list.length; i++) {
      const nextIdx = i + 1 < list.length ? i + 1 : null;
      const prevVal = i > 0 ? list[i - 1] : "NULL";
      const nextVal = nextIdx !== null ? list[nextIdx] : "NULL";
      const currVal = list[i];

      // Sub-step A: Save next
      steps.push({
        prev: i > 0 ? i - 1 : null,
        curr: i,
        next: nextIdx,
        reversedCount: i,
        status: `Node [${i}] · Step A (Save Next)`,
        explanation: `[Step A: Save Next] At node '${currVal}', record next node pointer: next = curr->next (${
          nextIdx !== null ? `node '${nextVal}'` : "NULL"
        }). Prevents losing reference to the rest of the list.`,
      });

      // Sub-step B: Invert pointer
      steps.push({
        prev: i > 0 ? i - 1 : null,
        curr: i,
        next: nextIdx,
        reversedCount: i + 1,
        status: `Node [${i}] · Step B (Invert Pointer)`,
        explanation: `[Step B: Invert Pointer] Redirect link: curr->next = prev (${
          i > 0 ? `node '${prevVal}'` : "NULL"
        }). Pointer at node '${currVal}' is now reversed!`,
      });

      // Sub-step C: Shift window
      steps.push({
        prev: i,
        curr: nextIdx,
        next: null,
        reversedCount: i + 1,
        status: `Node [${i}] · Step C (Shift Window)`,
        explanation: `[Step C: Advance] Shift window forward: prev = curr ('${currVal}'), curr = next (${
          nextIdx !== null ? `'${nextVal}'` : "NULL"
        }). Ready for next iteration.`,
      });
    }

    // Final state
    steps.push({
      prev: list.length - 1,
      curr: null,
      next: null,
      reversedCount: list.length,
      status: "Reversal Complete",
      explanation: `Final Step: curr reached NULL. Update HEAD = prev ('${list[list.length - 1]}'). All ${
        list.length
      } NEXT pointers are inverted. New sequence: [ ${[...list].reverse().join(" → ")} → NULL ]. (O(n) time, O(1) space).`,
    });

    return steps;
  };

  useEffect(() => {
    const steps = generateSteps(nodes);
    setHistorySteps(steps);
    setStepIdx(0);
    setIsPlaying(false);
  }, [nodes]);

  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev + 1 < historySteps.length) {
            return prev + 1;
          } else {
            setIsPlaying(false);
            clearInterval(playTimerRef.current);
            return prev;
          }
        });
      }, playbackSpeed);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, historySteps, playbackSpeed]);

  const parseInput = (raw) => {
    if (!raw || !raw.trim()) return { error: "Please enter at least one integer." };
    const tokens = raw.trim().split(/[\s,]+/).filter(Boolean);
    if (tokens.length === 0) return { error: "Please enter valid numeric values." };
    if (tokens.length > 10) return { error: "Maximum 10 nodes allowed." };
    const valid = [];
    for (const tok of tokens) {
      if (!/^-?\d+$/.test(tok)) {
        return { error: `Invalid item '${tok}'. Please enter integers only.` };
      }
      valid.push(String(parseInt(tok, 10)));
    }
    return { nodes: valid };
  };

  const handleApply = () => {
    const res = parseInput(customInput);
    if (res.error) {
      setInputError(res.error);
      return;
    }
    setInputError("");
    setNodes(res.nodes);
  };

  const handleRandom = () => {
    const len = Math.floor(Math.random() * 3) + 3; // 3 to 5
    const generated = [];
    for (let i = 0; i < len; i++) {
      generated.push(String(Math.floor(Math.random() * 89) + 10));
    }
    setInputError("");
    setCustomInput(generated.join(", "));
    setNodes(generated);
  };

  const handleReset = () => {
    setStepIdx(0);
    setIsPlaying(false);
    if (playTimerRef.current) clearInterval(playTimerRef.current);
  };

  const currentStep = historySteps[stepIdx] || {
    prev: null,
    curr: 0,
    next: null,
    reversedCount: 0,
    status: "IDLE",
    explanation: "Press Play or Next to execute the 3-pointer reversal algorithm.",
  };

  return (
    <div className="w-full my-6 p-4 sm:p-6 bg-white border border-slate-200/90 rounded-xl shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
              POINTER ALGORITHM 02
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 font-mono tracking-tight">
              Reverse Linked List (Step-by-Step Pointer Manipulation)
            </h3>
          </div>
          <p className="text-xs text-slate-500 font-mono mt-1">
            next = curr-&gt;next · curr-&gt;next = prev · prev = curr · curr = next
          </p>
        </div>
      </div>

      {/* Input Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-4 pb-3 border-b border-slate-100 text-xs font-mono">
        <span className="font-bold text-slate-700">Linked List Values:</span>
        <input
          type="text"
          value={customInput}
          onChange={(e) => {
            setCustomInput(e.target.value);
            if (inputError) setInputError("");
          }}
          onKeyDown={(e) => e.key === "Enter" && handleApply()}
          placeholder="e.g. 10, 20, 30, 40"
          className="flex-1 min-w-[170px] max-w-sm rounded border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900 focus:outline-none focus:border-slate-800"
        />
        <button
          onClick={handleApply}
          className="cursor-pointer px-2.5 py-1 rounded bg-slate-900 hover:bg-black text-white font-bold transition-all"
        >
          Build List
        </button>
        <button
          onClick={handleRandom}
          className="cursor-pointer px-2 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold transition-all"
        >
          🎲 Random
        </button>
        {inputError && <span className="text-red-600 font-semibold w-full sm:w-auto">{inputError}</span>}
      </div>

      {/* Canvas */}
      <div className="w-full py-6 px-2 flex flex-col items-center justify-center min-h-[160px] overflow-x-auto">
        {nodes.length === 0 ? (
          <span className="text-xs font-mono font-bold text-slate-500">HEAD = NULL (Empty List)</span>
        ) : (
          <div className="flex items-center justify-center flex-wrap gap-y-10 gap-x-1 sm:gap-x-2">
            {nodes.map((val, idx) => {
              const isPrev = currentStep.prev === idx;
              const isCurr = currentStep.curr === idx;
              const isNext = currentStep.next === idx;
              const isReversed = idx < currentStep.reversedCount;

              return (
                <div key={idx} className="flex items-center">
                  <div className="flex flex-col items-center relative">
                    {/* Top Pointer Badges */}
                    <div className="h-7 flex items-end justify-center mb-1 select-none">
                      {isCurr ? (
                        <div className="flex flex-col items-center animate-bounce">
                          <span className="text-[9px] font-mono font-extrabold text-amber-800 bg-amber-100 border border-amber-300 px-1.5 py-0.2 rounded shadow-xs">
                            CURR
                          </span>
                          <span className="text-[10px] text-amber-700 leading-none">↓</span>
                        </div>
                      ) : isPrev ? (
                        <div className="flex flex-col items-center">
                          <span className="text-[9px] font-mono font-extrabold text-emerald-800 bg-emerald-100 border border-emerald-300 px-1.5 py-0.2 rounded shadow-xs">
                            PREV
                          </span>
                          <span className="text-[10px] text-emerald-700 leading-none">↓</span>
                        </div>
                      ) : isNext ? (
                        <div className="flex flex-col items-center">
                          <span className="text-[9px] font-mono font-extrabold text-blue-800 bg-blue-100 border border-blue-300 px-1.5 py-0.2 rounded shadow-xs">
                            NEXT
                          </span>
                          <span className="text-[10px] text-blue-700 leading-none">↓</span>
                        </div>
                      ) : null}
                    </div>

                    {/* Node Box */}
                    <div
                      className={`flex items-stretch rounded border-2 transition-all duration-200 bg-white ${
                        isCurr
                          ? "border-amber-500 ring-2 ring-amber-300"
                          : isPrev
                          ? "border-emerald-600 ring-2 ring-emerald-200"
                          : isNext
                          ? "border-blue-500 ring-2 ring-blue-200"
                          : isReversed
                          ? "border-emerald-700 bg-emerald-50/20"
                          : "border-slate-800"
                      }`}
                    >
                      <div className="px-3.5 py-2 min-w-[48px] flex flex-col items-center justify-center bg-white">
                        <span className="text-[7px] uppercase tracking-wider text-slate-400 font-mono font-bold select-none">
                          DATA
                        </span>
                        <span className="text-sm font-mono font-extrabold text-slate-900 mt-0.5">
                          {val}
                        </span>
                      </div>
                      <div
                        className={`px-2 py-2 border-l border-slate-300 flex flex-col items-center justify-center font-mono text-[9px] w-8 select-none ${
                          isReversed ? "bg-emerald-50 text-emerald-700" : "bg-blue-50/70 text-blue-700"
                        }`}
                      >
                        <span className="text-[7px] uppercase tracking-tighter font-bold">
                          {isReversed ? "PREV" : "NEXT"}
                        </span>
                        <span
                          className={`h-1.5 w-1.5 rounded-full mt-0.5 ${
                            isReversed ? "bg-emerald-600" : "bg-blue-600"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Bottom Label */}
                    <div className="h-6 flex items-start justify-center mt-1 select-none">
                      <span
                        className={`text-[9px] font-mono px-1 py-0.2 rounded ${
                          isReversed
                            ? "text-emerald-800 bg-emerald-50 font-bold border border-emerald-200"
                            : "text-slate-400"
                        }`}
                      >
                        {isReversed ? "↺ Reversed" : `[${idx}]`}
                      </span>
                    </div>
                  </div>

                  {/* Arrow Connector (Reversed or Forward) */}
                  {idx < nodes.length - 1 ? (
                    <div className="flex items-center px-1 select-none font-mono font-bold">
                      {idx < currentStep.reversedCount ? (
                        <div className="flex items-center text-emerald-700" title="Pointer reversed backward">
                          <span className="-mr-1 text-[11px]">◀</span>
                          <span className="h-[2px] w-5 sm:w-6 bg-emerald-600" />
                        </div>
                      ) : (
                        <div className="flex items-center text-blue-700">
                          <span className="h-[2px] w-5 sm:w-6 bg-blue-600" />
                          <span className="-ml-1 text-[11px]">▶</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center ml-1.5 shrink-0 select-none">
                      <span className="h-[2px] w-3 bg-slate-400 mr-1" />
                      <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 text-[10px] font-mono border border-slate-300">
                        NULL
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* State Strip */}
      <div className="w-full py-2 my-2 border-t border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">STATUS:</span>
            <span className="font-bold text-slate-900">{currentStep.status}</span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">PREV:</span>
            <span className="font-bold text-emerald-700">
              {currentStep.prev !== null && nodes[currentStep.prev] !== undefined
                ? `${nodes[currentStep.prev]} [${currentStep.prev}]`
                : "NULL"}
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">CURR:</span>
            <span className="font-bold text-amber-700">
              {currentStep.curr !== null && nodes[currentStep.curr] !== undefined
                ? `${nodes[currentStep.curr]} [${currentStep.curr}]`
                : "NULL"}
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">NEXT:</span>
            <span className="font-bold text-blue-700">
              {currentStep.next !== null && nodes[currentStep.next] !== undefined
                ? `${nodes[currentStep.next]} [${currentStep.next}]`
                : "NULL"}
            </span>
          </div>
        </div>
        <div>
          <span className="text-slate-500 uppercase font-semibold mr-1">NEW HEAD:</span>
          <span className="font-bold text-indigo-700">
            {currentStep.reversedCount === nodes.length ? `${nodes[nodes.length - 1]}` : "In Progress..."}
          </span>
        </div>
      </div>

      {/* Explanation */}
      <p className="text-xs sm:text-sm text-slate-700 font-sans leading-relaxed my-3">
        <strong className="font-mono text-indigo-700 mr-2">STEP {stepIdx + 1}/{Math.max(1, historySteps.length)}:</strong>
        {currentStep.explanation}
      </p>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
            disabled={stepIdx === 0}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-700"
          >
            ◀ Prev
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`cursor-pointer px-3 py-1 rounded text-xs font-mono font-bold transition-colors ${
              isPlaying ? "bg-amber-600 text-white" : "bg-slate-900 text-white hover:bg-black"
            }`}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            onClick={() => setStepIdx((p) => Math.min(historySteps.length - 1, p + 1))}
            disabled={stepIdx >= historySteps.length - 1}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-700"
          >
            Next ▶
          </button>
          <button
            onClick={handleReset}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-mono ml-1"
          >
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-500 font-bold">Speed:</span>
          {[
            { label: "0.5x", val: 1500 },
            { label: "1x", val: 1000 },
            { label: "1.5x", val: 600 },
          ].map(({ label, val }) => (
            <button
              key={label}
              onClick={() => setPlaybackSpeed(val)}
              className={`px-2 py-0.5 rounded cursor-pointer ${
                playbackSpeed === val
                  ? "bg-slate-900 text-white font-bold"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   ADVANCED ALGORITHM VISUALIZER 03: DETECT LOOP / CYCLE
   (Floyd's Tortoise & Hare + Cycle Entry Detection)
────────────────────────────────────────────────────────── */

function DetectCycleVisualizer() {
  const [customInput, setCustomInput] = useState("10, 20, 30, 40, 50");
  const [nodes, setNodes] = useState(["10", "20", "30", "40", "50"]);
  const [hasCycle, setHasCycle] = useState(true);
  const [cycleTarget, setCycleTarget] = useState(2); // loops back to index 2 (node 30)
  const [inputError, setInputError] = useState("");
  const [stepIdx, setStepIdx] = useState(0);
  const [historySteps, setHistorySteps] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1000);
  const playTimerRef = useRef(null);

  const generateSteps = (list, isCyclic, targetIdx) => {
    if (list.length === 0) {
      return [
        {
          slow: null,
          fast: null,
          meetingPoint: null,
          cycleEntry: null,
          cycleLength: null,
          status: "Empty List",
          explanation: "Cannot detect cycle in an empty list.",
        },
      ];
    }
    if (!isCyclic) {
      const steps = [
        {
          slow: 0,
          fast: 0,
          meetingPoint: null,
          cycleEntry: null,
          cycleLength: null,
          status: "Phase 1: Initialization",
          explanation: `Step 0: Initialize SLOW = HEAD ('${list[0]}'), FAST = HEAD ('${list[0]}'). No cycle configured.`,
        },
      ];
      let s = 0;
      let f = 0;
      let iter = 1;
      while (f < list.length - 1 && f + 1 < list.length) {
        s += 1;
        f += 2;
        steps.push({
          slow: s,
          fast: f < list.length ? f : list.length,
          meetingPoint: null,
          cycleEntry: null,
          cycleLength: null,
          status: `Phase 1 · Step ${iter}`,
          explanation: `Step ${iter}: SLOW advances 1 step → [${s}] ('${list[s]}'). FAST advances 2 steps → ${
            f < list.length ? `[${f}] ('${list[f]}')` : "NULL"
          }.`,
        });
        iter++;
      }
      steps.push({
        slow: s,
        fast: list.length,
        meetingPoint: null,
        cycleEntry: null,
        cycleLength: null,
        status: "NO CYCLE DETECTED",
        explanation: "FAST pointer reached terminal NULL without collision. Verdict: NO CYCLE exists in the linked list (O(n) time, O(1) space).",
      });
      return steps;
    }

    const validatedTarget = Math.max(0, Math.min(list.length - 1, targetIdx));
    const nextPtr = (idx) => {
      if (idx === list.length - 1) return validatedTarget;
      return idx + 1;
    };

    const steps = [];
    steps.push({
      slow: 0,
      fast: 0,
      meetingPoint: null,
      cycleEntry: null,
      cycleLength: null,
      status: "Phase 1: Collision Search",
      explanation: `Step 0: SLOW and FAST start at HEAD ('${list[0]}'). TAIL ('${
        list[list.length - 1]
      }') loops back to node [${validatedTarget}] ('${list[validatedTarget]}').`,
    });

    let s = 0;
    let f = 0;
    let iter = 1;
    let meeting = null;

    // Phase 1 loop
    while (true) {
      s = nextPtr(s);
      f = nextPtr(nextPtr(f));
      const collided = s === f;

      steps.push({
        slow: s,
        fast: f,
        meetingPoint: collided ? s : null,
        cycleEntry: null,
        cycleLength: null,
        status: collided ? "CYCLE DETECTED!" : `Phase 1 · Step ${iter}`,
        explanation: collided
          ? `COLLISION DETECTED! At step ${iter}, FAST and SLOW meet at node [${s}] ('${list[s]}'). Floyd's algorithm confirms cycle existence!`
          : `Step ${iter}: SLOW moves 1 step → [${s}] ('${list[s]}'). FAST moves 2 steps → [${f}] ('${list[f]}'). Searching for collision...`,
      });

      if (collided) {
        meeting = s;
        break;
      }
      iter++;
    }

    // Phase 2: Find Cycle Entry
    steps.push({
      slow: 0,
      fast: meeting,
      meetingPoint: meeting,
      cycleEntry: null,
      cycleLength: null,
      status: "Phase 2: Reset SLOW to HEAD",
      explanation: `Phase 2 (Find Entry): Reset SLOW to HEAD ('${list[0]}') while keeping FAST at meeting node [${meeting}] ('${list[meeting]}'). Both pointers will now advance 1 step per iteration.`,
    });

    let p2_s = 0;
    let p2_f = meeting;
    let p2_iter = 1;

    while (p2_s !== p2_f) {
      p2_s = nextPtr(p2_s);
      p2_f = nextPtr(p2_f);
      const entryFound = p2_s === p2_f;

      steps.push({
        slow: p2_s,
        fast: p2_f,
        meetingPoint: meeting,
        cycleEntry: entryFound ? p2_s : null,
        cycleLength: entryFound ? list.length - validatedTarget : null,
        status: entryFound ? "CYCLE ENTRY FOUND!" : `Phase 2 · Step ${p2_iter}`,
        explanation: entryFound
          ? `CYCLE ENTRY LOCATED! SLOW and FAST meet at node [${p2_s}] ('${list[p2_s]}'). This is the exact loop entry point!`
          : `Phase 2 Step ${p2_iter}: SLOW advances to [${p2_s}] ('${list[p2_s]}'). FAST advances to [${p2_f}] ('${list[p2_f]}').`,
      });
      p2_iter++;
    }

    const cycleLen = list.length - validatedTarget;
    steps.push({
      slow: p2_s,
      fast: p2_f,
      meetingPoint: meeting,
      cycleEntry: p2_s,
      cycleLength: cycleLen,
      status: "Complete",
      explanation: `Complete Analysis: 1. Cycle Start Node = '${list[p2_s]}' (index [${p2_s}]). 2. Meeting Node = '${list[meeting]}' (index [${meeting}]). 3. Cycle Length = ${cycleLen} nodes. Time: O(n), Space: O(1).`,
    });

    return steps;
  };

  useEffect(() => {
    const steps = generateSteps(nodes, hasCycle, cycleTarget);
    setHistorySteps(steps);
    setStepIdx(0);
    setIsPlaying(false);
  }, [nodes, hasCycle, cycleTarget]);

  useEffect(() => {
    if (isPlaying) {
      playTimerRef.current = setInterval(() => {
        setStepIdx((prev) => {
          if (prev + 1 < historySteps.length) {
            return prev + 1;
          } else {
            setIsPlaying(false);
            clearInterval(playTimerRef.current);
            return prev;
          }
        });
      }, playbackSpeed);
    } else {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    }
    return () => {
      if (playTimerRef.current) clearInterval(playTimerRef.current);
    };
  }, [isPlaying, historySteps, playbackSpeed]);

  const parseInput = (raw) => {
    if (!raw || !raw.trim()) return { error: "Please enter at least one integer." };
    const tokens = raw.trim().split(/[\s,]+/).filter(Boolean);
    if (tokens.length === 0) return { error: "Please enter valid numeric values." };
    if (tokens.length > 10) return { error: "Maximum 10 nodes allowed." };
    const valid = [];
    for (const tok of tokens) {
      if (!/^-?\d+$/.test(tok)) {
        return { error: `Invalid item '${tok}'. Please enter integers only.` };
      }
      valid.push(String(parseInt(tok, 10)));
    }
    return { nodes: valid };
  };

  const handleApply = () => {
    const res = parseInput(customInput);
    if (res.error) {
      setInputError(res.error);
      return;
    }
    setInputError("");
    setNodes(res.nodes);
    setCycleTarget((prev) => Math.min(prev, Math.max(0, res.nodes.length - 1)));
  };

  const handleRandom = () => {
    const len = Math.floor(Math.random() * 3) + 4; // 4 to 6
    const generated = [];
    for (let i = 0; i < len; i++) {
      generated.push(String(Math.floor(Math.random() * 89) + 10));
    }
    setInputError("");
    setCustomInput(generated.join(", "));
    setNodes(generated);
    setCycleTarget(Math.floor(generated.length / 2));
  };

  const handleReset = () => {
    setStepIdx(0);
    setIsPlaying(false);
    if (playTimerRef.current) clearInterval(playTimerRef.current);
  };

  const currentStep = historySteps[stepIdx] || {
    slow: 0,
    fast: 0,
    meetingPoint: null,
    cycleEntry: null,
    cycleLength: null,
    status: "IDLE",
    explanation: "Press Play or Next to execute Floyd's Cycle Detection.",
  };

  return (
    <div className="w-full my-6 p-4 sm:p-6 bg-white border border-slate-200/90 rounded-xl shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono font-extrabold text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded">
              POINTER ALGORITHM 03
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 font-mono tracking-tight">
              Detect Loop / Cycle (Floyd's Tortoise &amp; Hare)
            </h3>
          </div>
          <p className="text-xs text-slate-500 font-mono mt-1">
            slow += 1 · fast += 2 · collision detection + cycle entry calculation in O(n)
          </p>
        </div>

        {/* Cycle Configurator */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <button
            onClick={() => setHasCycle(!hasCycle)}
            className={`px-2.5 py-1 rounded font-bold cursor-pointer transition-colors ${
              hasCycle
                ? "bg-purple-700 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {hasCycle ? "⟲ Cycle: ON" : "Cycle: OFF"}
          </button>
          {hasCycle && nodes.length > 1 && (
            <div className="flex items-center gap-1 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded">
              <span className="text-purple-900 font-bold">Loops to:</span>
              <select
                value={cycleTarget}
                onChange={(e) => setCycleTarget(Number(e.target.value))}
                className="bg-white border border-purple-300 text-purple-900 rounded px-1 py-0.5 font-bold focus:outline-none"
              >
                {nodes.map((v, i) => (
                  <option key={i} value={i}>
                    [{i}] '{v}'
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Input Bar */}
      <div className="flex flex-wrap items-center gap-2 mb-4 pb-3 border-b border-slate-100 text-xs font-mono">
        <span className="font-bold text-slate-700">Linked List Values:</span>
        <input
          type="text"
          value={customInput}
          onChange={(e) => {
            setCustomInput(e.target.value);
            if (inputError) setInputError("");
          }}
          onKeyDown={(e) => e.key === "Enter" && handleApply()}
          placeholder="e.g. 10, 20, 30, 40, 50"
          className="flex-1 min-w-[170px] max-w-sm rounded border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900 focus:outline-none focus:border-slate-800"
        />
        <button
          onClick={handleApply}
          className="cursor-pointer px-2.5 py-1 rounded bg-slate-900 hover:bg-black text-white font-bold transition-all"
        >
          Build List
        </button>
        <button
          onClick={handleRandom}
          className="cursor-pointer px-2 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold transition-all"
        >
          🎲 Random
        </button>
        {inputError && <span className="text-red-600 font-semibold w-full sm:w-auto">{inputError}</span>}
      </div>

      {/* Canvas with Curved Cycle Loop Connector */}
      <div className="w-full py-6 px-2 flex flex-col items-center justify-center min-h-[190px] overflow-x-auto">
        {nodes.length === 0 ? (
          <span className="text-xs font-mono font-bold text-slate-500">HEAD = NULL (Empty List)</span>
        ) : (
          <div className="w-full flex flex-col items-center">
            {/* Top Loopback Indicator */}
            {hasCycle && nodes.length > 1 && (
              <div className="w-full max-w-xl flex items-center justify-center gap-2 mb-3 text-xs font-mono text-purple-800 bg-purple-50 border border-purple-200 py-1 px-4 rounded-full">
                <span className="font-bold">⟲</span>
                <span>
                  <strong>Floyd's Loop:</strong> TAIL ('{nodes[nodes.length - 1]}') connects to node [{cycleTarget}] ('{nodes[cycleTarget]}')
                </span>
              </div>
            )}

            <div className="flex items-center justify-center flex-wrap gap-y-10 gap-x-1 sm:gap-x-2">
              {nodes.map((val, idx) => {
                const isSlow = currentStep.slow === idx;
                const isFast = currentStep.fast === idx;
                const isMeeting = currentStep.meetingPoint === idx;
                const isEntry = currentStep.cycleEntry === idx;

                return (
                  <div key={idx} className="flex items-center">
                    <div className="flex flex-col items-center relative">
                      {/* Top Pointer Badges */}
                      <div className="h-7 flex items-end justify-center mb-1 select-none">
                        {isSlow && isFast ? (
                          <div className="flex flex-col items-center animate-bounce">
                            <span className="text-[9px] font-mono font-extrabold text-white bg-purple-700 border border-purple-800 px-1.5 py-0.2 rounded shadow-xs">
                              SLOW &amp; FAST (COLLISION!)
                            </span>
                            <span className="text-[10px] text-purple-700 leading-none">↓</span>
                          </div>
                        ) : isSlow ? (
                          <div className="flex flex-col items-center animate-bounce">
                            <span className="text-[9px] font-mono font-extrabold text-emerald-800 bg-emerald-100 border border-emerald-300 px-1.5 py-0.2 rounded shadow-xs">
                              SLOW
                            </span>
                            <span className="text-[10px] text-emerald-700 leading-none">↓</span>
                          </div>
                        ) : isFast ? (
                          <div className="flex flex-col items-center animate-bounce">
                            <span className="text-[9px] font-mono font-extrabold text-purple-800 bg-purple-100 border border-purple-300 px-1.5 py-0.2 rounded shadow-xs">
                              FAST
                            </span>
                            <span className="text-[10px] text-purple-700 leading-none">↓</span>
                          </div>
                        ) : null}
                      </div>

                      {/* Node Box */}
                      <div
                        className={`flex items-stretch rounded border-2 transition-all duration-200 bg-white ${
                          isEntry
                            ? "border-emerald-600 ring-4 ring-emerald-200 shadow-md"
                            : isMeeting
                            ? "border-amber-500 ring-2 ring-amber-300"
                            : isSlow
                            ? "border-emerald-500 ring-2 ring-emerald-200"
                            : isFast
                            ? "border-purple-500 ring-2 ring-purple-200"
                            : "border-slate-800"
                        }`}
                      >
                        <div className="px-3.5 py-2 min-w-[48px] flex flex-col items-center justify-center bg-white">
                          <span className="text-[7px] uppercase tracking-wider text-slate-400 font-mono font-bold select-none">
                            DATA
                          </span>
                          <span className="text-sm font-mono font-extrabold text-slate-900 mt-0.5">
                            {val}
                          </span>
                        </div>
                        <div className="px-2 py-2 bg-blue-50/70 border-l border-slate-300 flex flex-col items-center justify-center text-blue-700 font-mono text-[9px] w-8 select-none">
                          <span className="text-[7px] uppercase tracking-tighter text-blue-600 font-bold">NEXT</span>
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-0.5" />
                        </div>
                      </div>

                      {/* Bottom Label */}
                      <div className="h-6 flex items-start justify-center mt-1 select-none">
                        {isEntry ? (
                          <span className="text-[9px] font-mono font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-1.5 py-0.2 rounded">
                            ★ CYCLE ENTRY
                          </span>
                        ) : isMeeting ? (
                          <span className="text-[9px] font-mono font-bold text-amber-800 bg-amber-100 border border-amber-300 px-1 py-0.2 rounded">
                            ⚡ Collision
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono text-slate-400">[{idx}]</span>
                        )}
                      </div>
                    </div>

                    {/* Forward Arrow or Loopback */}
                    {idx < nodes.length - 1 ? (
                      <div className="flex items-center text-blue-700 font-mono font-bold px-1 select-none">
                        <span className="h-[2px] w-5 sm:w-6 bg-blue-600" />
                        <span className="-ml-1 text-[11px]">▶</span>
                      </div>
                    ) : (
                      <div className="flex items-center ml-1.5 shrink-0 select-none">
                        {hasCycle ? (
                          <div className="flex items-center gap-1 text-purple-800 font-mono text-xs font-bold bg-purple-100 border border-purple-300 px-2 py-0.5 rounded">
                            <span>⟲ loops to [{cycleTarget}]</span>
                          </div>
                        ) : (
                          <div className="flex items-center text-slate-400 font-mono font-bold">
                            <span className="h-[2px] w-3 bg-slate-400 mr-1" />
                            <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 text-[10px] font-mono border border-slate-300">
                              NULL
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* State Strip */}
      <div className="w-full py-2 my-2 border-t border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">STATUS:</span>
            <span className="font-bold text-slate-900">{currentStep.status}</span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">SLOW:</span>
            <span className="font-bold text-emerald-700">
              {currentStep.slow !== null && nodes[currentStep.slow] !== undefined
                ? `${nodes[currentStep.slow]} [${currentStep.slow}]`
                : "NULL"}
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">FAST:</span>
            <span className="font-bold text-purple-700">
              {currentStep.fast !== null && currentStep.fast < nodes.length
                ? `${nodes[currentStep.fast]} [${currentStep.fast}]`
                : currentStep.fast >= nodes.length
                ? "NULL"
                : "NULL"}
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">CYCLE ENTRY:</span>
            <span className="font-bold text-emerald-800">
              {currentStep.cycleEntry !== null ? `${nodes[currentStep.cycleEntry]} [${currentStep.cycleEntry}]` : "—"}
            </span>
          </div>
          <div>
            <span className="text-slate-500 uppercase font-semibold mr-1">LOOP LENGTH:</span>
            <span className="font-bold text-purple-900">
              {currentStep.cycleLength !== null ? `${currentStep.cycleLength} nodes` : "—"}
            </span>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <p className="text-xs sm:text-sm text-slate-700 font-sans leading-relaxed my-3">
        <strong className="font-mono text-purple-700 mr-2">STEP {stepIdx + 1}/{Math.max(1, historySteps.length)}:</strong>
        {currentStep.explanation}
      </p>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
            disabled={stepIdx === 0}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-700"
          >
            ◀ Prev
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`cursor-pointer px-3 py-1 rounded text-xs font-mono font-bold transition-colors ${
              isPlaying ? "bg-amber-600 text-white" : "bg-slate-900 text-white hover:bg-black"
            }`}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            onClick={() => setStepIdx((p) => Math.min(historySteps.length - 1, p + 1))}
            disabled={stepIdx >= historySteps.length - 1}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-mono font-bold text-slate-700"
          >
            Next ▶
          </button>
          <button
            onClick={handleReset}
            className="cursor-pointer px-2.5 py-1 rounded border border-slate-200 text-slate-600 hover:text-slate-900 text-xs font-mono ml-1"
          >
            Reset
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-500 font-bold">Speed:</span>
          {[
            { label: "0.5x", val: 1500 },
            { label: "1x", val: 1000 },
            { label: "1.5x", val: 600 },
          ].map(({ label, val }) => (
            <button
              key={label}
              onClick={() => setPlaybackSpeed(val)}
              className={`px-2 py-0.5 rounded cursor-pointer ${
                playbackSpeed === val
                  ? "bg-slate-900 text-white font-bold"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────
   MAIN LINKED LIST PAGE
────────────────────────────────────────────────────────── */

function LinkedList() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white font-sans antialiased">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO & OPENING CONCEPTUAL DIAGRAM ── */}
        <header className="mb-10 sm:mb-14 border-b border-slate-200/90 pb-8 sm:pb-10">
          <SectionMarker>DATA STRUCTURES · LINEAR</SectionMarker>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded">
              TOPIC · 07
            </span>
            <span className="text-xs font-mono text-slate-500">
              NON-CONTIGUOUS POINTER-LINKED SEQUENCES
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-3">
            Linked List
          </h1>

          <p className="text-lg sm:text-xl font-medium text-blue-800 font-mono mb-4">
            "Nodes connected through pointers"
          </p>

          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed mb-6">
            A linear collection of distinct data elements where order is determined not by physical proximity in memory, but by pointers held inside each node. This architecture frees the data structure from continuous reallocation and element shifting on insertions, while yielding sequential O(n) access.
          </p>

          {/* Clean Conceptual Diagram (Visual Focus, No Giant Card) */}
          <div className="py-5 my-4 border-t border-b border-slate-200/90 flex flex-col sm:flex-row items-center justify-start gap-4">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">
              CONCEPTUAL FLOW:
            </span>
            <div className="font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-1.5 select-none">
              <span className="text-blue-700 font-bold">HEAD</span>
              <span className="text-slate-400">↓</span>
              <span className="px-2 py-1 bg-white border border-slate-800 rounded font-bold">[ 10 | next ]</span>
              <span className="text-blue-600 font-bold">→</span>
              <span className="px-2 py-1 bg-white border border-slate-800 rounded font-bold">[ 20 | next ]</span>
              <span className="text-blue-600 font-bold">→</span>
              <span className="px-2 py-1 bg-white border border-slate-800 rounded font-bold">[ 30 | next ]</span>
              <span className="text-blue-600 font-bold">→</span>
              <span className="px-2 py-0.5 bg-slate-100 border border-slate-300 rounded text-slate-600 font-bold">NULL</span>
            </div>
          </div>

          {/* Jump To Navigation Chips */}
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { id: "overview", label: "Overview" },
              { id: "visualizer", label: "Interactive Visualizer" },
              { id: "types-overview", label: "Types Matrix" },
              { id: "singly", label: "1. Singly LL" },
              { id: "doubly", label: "2. Doubly LL" },
              { id: "circular-singly", label: "3. Circular Singly" },
              { id: "circular-doubly", label: "4. Circular Doubly" },
              { id: "types-visual-map", label: "Visual Map" },
              { id: "comparison", label: "Array vs LL" },
              { id: "when", label: "When to Use" },
              { id: "patterns", label: "Core Patterns" },
              { id: "middle-visualizer", label: "Find Middle" },
              { id: "reverse-visualizer", label: "Reverse LL" },
              { id: "cycle-visualizer", label: "Cycle Detection" },
              { id: "quiz", label: "MCQ Quiz" },
              { id: "interview", label: "Interview" },
              { id: "leetcode", label: "LeetCode" },
            ].map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className="text-xs font-mono font-medium px-3 py-1.5 rounded border border-slate-200 bg-white text-slate-700 hover:text-blue-700 hover:border-blue-300 hover:bg-blue-50/50 transition-colors"
              >
                {label}
              </a>
            ))}
          </div>
        </header>

        {/* ── 1. AT A GLANCE OVERVIEW ── */}
        <Section id="overview">
          <SectionTitle marker="FOUNDATION">Linked List — At a Glance</SectionTitle>

          {/* Complexity Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
            {[
              { label: "Access(i)", val: "O(n)", note: "Sequential walk" },
              { label: "Insert Head", val: "O(1)", note: "Instant rewire" },
              { label: "Insert Tail", val: "O(1)*", note: "*With tail ptr" },
              { label: "Delete Head", val: "O(1)", note: "Advance head" },
              { label: "Space", val: "O(n)", note: "1 node per item" },
            ].map(({ label, val, note }) => (
              <div key={label} className="py-3 px-2 border-b border-slate-200">
                <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block mb-0.5">{label}</span>
                <span className="text-base sm:text-lg font-mono font-extrabold text-slate-900 block">{val}</span>
                <span className="text-[11px] text-slate-500 font-sans block">{note}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-6">
            <div>
              <h3 className="text-base font-bold font-mono text-slate-900 mb-2 flex items-center gap-2">
                <span>🔗</span> Anatomy of a Node
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                The atomic unit of storage. Every node houses two essential responsibilities:
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 font-sans">
                <li><strong className="font-mono text-blue-700">data:</strong> The actual value (number, string, object).</li>
                <li><strong className="font-mono text-blue-700">next:</strong> Pointer variable storing the memory address of the next node.</li>
                <li><strong className="font-mono text-blue-700">prev:</strong> (Doubly lists only) Pointer storing the memory address of the predecessor node.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold font-mono text-slate-900 mb-2 flex items-center gap-2">
                <span>📦</span> Memory Distribution
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                Arrays enforce <strong>strictly contiguous memory</strong> blocks. When capacity is exceeded, the entire array must be copied into a newly allocated buffer twice the size.
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Linked lists allocate memory on demand, node by node, across arbitrary locations on the heap. Growth is completely dynamic, eliminating buffer reallocation penalties.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 2. CENTERPIECE VISUALIZER ── */}
        <Section id="visualizer">
          <SectionTitle marker="INTERACTIVE LABORATORY">Linked List Visualizer</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-600 mb-2 max-w-3xl leading-relaxed">
            Execute real data structure operations below. Watch pointers decouple, splice, and rewire dynamically.
          </p>

          <LinkedListVisualizer />

          {/* Algorithm Explanation right below visualizer */}
          <EditorialAlgorithmSteps
            title="How Linked List Operations Work"
            marker="MECHANICS & EXECUTION"
            steps={[
              {
                num: "01",
                title: "Create / Allocate Node",
                desc: "Heap allocation (malloc/new) reserves memory for the node struct. Data is set, and pointer fields initially point to NULL.",
              },
              {
                num: "02",
                title: "Traverse to Target Position",
                desc: "A temporary pointer (CURRENT) starts at HEAD and follows node->next links sequentially until the desired position is reached.",
              },
              {
                num: "03",
                title: "Update Pointers (Splice & Bridge)",
                desc: "For insertion: newNode->next = predecessor->next, then predecessor->next = newNode. For deletion: predecessor->next = targetNode->next.",
              },
              {
                num: "04",
                title: "Complete Operation & Free Memory",
                desc: "If modifying head or tail, update the global HEAD/TAIL reference. If deleting, call free() on the decoupled node to prevent memory leaks.",
              },
            ]}
            complexity={[
              { label: "ACCESS BY INDEX", value: "O(n)", note: "Must traverse sequentially" },
              { label: "INSERT AT HEAD", value: "O(1)", note: "Single pointer update" },
              { label: "INSERT AT TAIL", value: "O(1)", note: "With maintained tail pointer" },
              { label: "SEARCH BY VALUE", value: "O(n)", note: "Linear scan through nodes" },
            ]}
          />
        </Section>

        {/* ── 3. TYPES COMPARISON MATRIX ── */}
        <Section id="types-overview">
          <SectionTitle marker="TAXONOMY">Types of Linked Lists — Comparison Matrix</SectionTitle>
          <div className="w-full my-4 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
              <thead>
                <tr className="border-b-2 border-slate-300 font-mono text-slate-800">
                  <th className="py-2.5 pr-4 font-bold">Type</th>
                  <th className="py-2.5 pr-4 font-bold">Terminal Pointer</th>
                  <th className="py-2.5 pr-4 font-bold">Traversal Direction</th>
                  <th className="py-2.5 pr-4 font-bold">Pointers/Node</th>
                  <th className="py-2.5 font-bold">Prime Real-World Use Case</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Singly Linked</td>
                  <td className="py-3 pr-4 font-mono text-blue-700">next = NULL</td>
                  <td className="py-3 pr-4 text-slate-700">Forward only (unidirectional)</td>
                  <td className="py-3 pr-4 font-mono text-slate-600">1 (next)</td>
                  <td className="py-3 text-slate-600">Dynamic stacks, hash table chaining, simple queues</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Doubly Linked</td>
                  <td className="py-3 pr-4 font-mono text-blue-700">head-&gt;prev = NULL, tail-&gt;next = NULL</td>
                  <td className="py-3 pr-4 text-slate-700">Bidirectional (forward & backward)</td>
                  <td className="py-3 pr-4 font-mono text-slate-600">2 (next, prev)</td>
                  <td className="py-3 text-slate-600">Browser history, LRU Cache, text editor cursors</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Circular Singly</td>
                  <td className="py-3 pr-4 font-mono text-amber-700">tail-&gt;next = head (no NULL)</td>
                  <td className="py-3 pr-4 text-slate-700">Forward loop (cyclic)</td>
                  <td className="py-3 pr-4 font-mono text-slate-600">1 (next)</td>
                  <td className="py-3 text-slate-600">Round Robin CPU scheduling, continuous audio loop</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Circular Doubly</td>
                  <td className="py-3 pr-4 font-mono text-amber-700">tail-&gt;next = head & head-&gt;prev = tail</td>
                  <td className="py-3 pr-4 text-slate-700">Bidirectional loop (both ways)</td>
                  <td className="py-3 pr-4 font-mono text-slate-600">2 (next, prev)</td>
                  <td className="py-3 text-slate-600">Multi-directional cyclic carousels, buffer ring queues</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 4. SINGLY LINKED LIST DEEP DIVE ── */}
        <Section id="singly">
          <SectionTitle marker="DEEP DIVE 01">1. Singly Linked List</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            The canonical implementation. Each node points strictly forward to the subsequent node, terminating with a NULL pointer.
          </p>

          {/* Editorial Diagram */}
          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            <span className="text-blue-700 font-bold">HEAD</span> → [ 10 | next ] → [ 20 | next ] → [ 30 | next ] → <span className="text-slate-500 font-bold">NULL</span>
          </div>

          {/* Large Deep Dive Data-Structure Visual Diagram */}
          <SinglyLinkedListDeepDiveDiagram />

          <EditorialCode
            title="Singly Linked List with In-Place Reversal"
            language="C"
            code={`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* head = NULL;

void insertAtHead(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = head;
    head = newNode;
}

void insertAtTail(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = NULL;
    if (head == NULL) { head = newNode; return; }

    struct Node* temp = head;
    while (temp->next != NULL) temp = temp->next;
    temp->next = newNode;
}

void deleteAtHead() {
    if (head == NULL) return;
    struct Node* temp = head;
    head = head->next;
    free(temp);
}

// In-place pointer reversal: O(n) time, O(1) space
void reverse() {
    struct Node *prev = NULL, *curr = head, *nextNode = NULL;
    while (curr != NULL) {
        nextNode = curr->next;  // 1. Save next pointer
        curr->next = prev;      // 2. Reverse direction
        prev = curr;            // 3. Advance prev
        curr = nextNode;        // 4. Advance curr
    }
    head = prev;                // 5. Update HEAD to last node
}

void display() {
    struct Node* temp = head;
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\\n");
}

int main() {
    insertAtTail(10);
    insertAtTail(20);
    insertAtTail(30);
    display();  // 10 -> 20 -> 30 -> NULL
    reverse();
    display();  // 30 -> 20 -> 10 -> NULL
    return 0;
}`}
          />

          <EditorialCode
            title="Array-Based Static Linked List (Parallel Arrays)"
            language="C"
            code={`#include <stdio.h>
#define MAX 100

int data[MAX];
int next[MAX];   // next[i] = index of next node (-1 = NULL)
int head = -1;
int freeIdx = 0;

void insertHead(int val) {
    int newIdx = freeIdx++;
    data[newIdx] = val;
    next[newIdx] = head;
    head = newIdx;
}

void display() {
    int curr = head;
    while (curr != -1) {
        printf("%d -> ", data[curr]);
        curr = next[curr];
    }
    printf("NULL\\n");
}`}
          />

          <TipBox>
            <strong className="font-mono text-blue-900 block mb-1">AKTU / GATE Exam Essentials — Singly Linked List:</strong>
            Head insertion and head deletion are unconditionally <strong>O(1)</strong>. Tail operations require <strong>O(n)</strong> traversal unless an auxiliary tail pointer is maintained.
          </TipBox>
        </Section>

        {/* ── 5. DOUBLY LINKED LIST DEEP DIVE ── */}
        <Section id="doubly">
          <SectionTitle marker="DEEP DIVE 02">2. Doubly Linked List</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            Every node houses both <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded text-blue-700">next</code> and <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded text-blue-700">prev</code> pointer references, granting bidirectional traversal capabilities.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            <span className="text-slate-500 font-bold">NULL</span> ← [ prev | 10 | next ] ⇄ [ prev | 20 | next ] ⇄ [ prev | 30 | next ] → <span className="text-slate-500 font-bold">NULL</span>
          </div>

          {/* Large Deep Dive Data-Structure Visual Diagram */}
          <DoublyLinkedListDeepDiveDiagram />

          <EditorialCode
            title="Bidirectional Doubly Linked List in C"
            language="C"
            code={`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
    struct Node* prev;
};

struct Node* head = NULL;

void insertAtHead(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->prev = NULL;
    newNode->next = head;

    if (head != NULL) head->prev = newNode;
    head = newNode;
}

void insertAtTail(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = NULL;

    if (head == NULL) {
        newNode->prev = NULL;
        head = newNode;
        return;
    }

    struct Node* temp = head;
    while (temp->next != NULL) temp = temp->next;
    temp->next = newNode;
    newNode->prev = temp;
}

void deleteAtHead() {
    if (head == NULL) return;
    struct Node* temp = head;
    head = head->next;
    if (head != NULL) head->prev = NULL;
    free(temp);
}`}
          />

          <NoteBox>
            <strong className="font-mono text-amber-950 block mb-1">Tail Maintenance for O(1) Operations:</strong>
            Keeping both a <code className="font-mono text-xs bg-amber-100 px-1 py-0.5 rounded">head</code> and <code className="font-mono text-xs bg-amber-100 px-1 py-0.5 rounded">tail</code> reference makes both insertions and deletions at either boundary instantaneous in O(1) time — the core mechanism behind LRU Caches.
          </NoteBox>
        </Section>

        {/* ── 6. CIRCULAR SINGLY LINKED LIST ── */}
        <Section id="circular-singly">
          <SectionTitle marker="DEEP DIVE 03">3. Circular Singly Linked List</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            The last node’s next pointer points back to the HEAD node rather than NULL, forming a continuous cycle.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            <span className="text-blue-700 font-bold">HEAD</span> → [ 10 | next ] → [ 20 | next ] → [ 30 | next ] ⟲ (loops back to 10)
          </div>

          {/* Large Deep Dive Data-Structure Visual Diagram */}
          <CircularSinglyDeepDiveDiagram />

          <EditorialCode
            title="Circular Singly Linked List (Do-While Traversal)"
            language="C"
            code={`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* head = NULL;

void insertAtTail(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;

    if (head == NULL) {
        newNode->next = newNode; // Points to itself
        head = newNode;
        return;
    }

    struct Node* temp = head;
    while (temp->next != head) temp = temp->next;
    temp->next = newNode;
    newNode->next = head; // Reconnect cycle to head
}

void display() {
    if (head == NULL) { printf("Empty list\\n"); return; }
    struct Node* temp = head;
    do {
        printf("%d -> ", temp->data);
        temp = temp->next;
    } while (temp != head); // Terminate when looped back to head
    printf("(back to head)\\n");
}`}
          />
        </Section>

        {/* ── 7. CIRCULAR DOUBLY LINKED LIST ── */}
        <Section id="circular-doubly">
          <SectionTitle marker="DEEP DIVE 04">4. Circular Doubly Linked List</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-4">
            Combines bidirectional pointers with circular continuity: tail-&gt;next points to head, and head-&gt;prev points to tail.
          </p>

          <div className="py-4 my-2 border-t border-b border-slate-200/80 font-mono text-xs sm:text-sm text-slate-800 flex items-center flex-wrap gap-2 select-none">
            ⟲ [ prev | 10 | next ] ⇄ [ prev | 20 | next ] ⇄ [ prev | 30 | next ] ⟲ (bidirectional cycle)
          </div>

          {/* Large Deep Dive Data-Structure Visual Diagram */}
          <CircularDoublyDeepDiveDiagram />

          <EditorialCode
            title="Circular Doubly Linked List with O(1) Tail Access"
            language="C++"
            code={`#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node* prev;
    Node(int val) : data(val), next(nullptr), prev(nullptr) {}
};

class CircularDoublyLinkedList {
    Node* head;

public:
    CircularDoublyLinkedList() : head(nullptr) {}

    void insertAtTail(int val) {
        Node* newNode = new Node(val);
        if (!head) {
            newNode->next = newNode;
            newNode->prev = newNode;
            head = newNode;
            return;
        }

        // O(1) Tail Access Trick: tail is always head->prev!
        Node* tail = head->prev;

        tail->next = newNode;
        newNode->prev = tail;
        newNode->next = head;
        head->prev = newNode;
    }
};`}
          />

          <NoteBox>
            <strong className="font-mono text-amber-950 block mb-1">A Neat Trick: tail = head-&gt;prev</strong>
            Because the list is both circular and doubly linked, you never need a separate tail pointer variable — the tail is always accessible in O(1) as <code className="font-mono text-xs bg-amber-100 px-1 py-0.5 rounded">head-&gt;prev</code>.
          </NoteBox>
        </Section>

        {/* ── 7B. LINKED LIST TYPES — MASTER VISUAL MAP ── */}
        <Section id="types-visual-map">
          <SectionTitle marker="TAXONOMY & POINTER ARCHITECTURE">Linked List Types — Visual Map</SectionTitle>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed mb-8">
            Four common Linked List structures and how their pointers connect. Notice the architectural progression from unidirectional linear references with terminal nulls to dual-loop closed rings without null endpoints.
          </p>

          <LinkedListTypesVisualMap />
        </Section>

        {/* ── 8. ARRAY VS LINKED LIST ── */}
        <Section id="comparison">
          <SectionTitle marker="SYSTEMS DESIGN">Array vs Linked List — Comparative Architecture</SectionTitle>
          <div className="w-full my-4 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
              <thead>
                <tr className="border-b-2 border-slate-300 font-mono text-slate-800">
                  <th className="py-2.5 pr-4 font-bold">Aspect</th>
                  <th className="py-2.5 pr-4 font-bold text-amber-800">Array</th>
                  <th className="py-2.5 font-bold text-blue-700">Linked List</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Memory Allocation</td>
                  <td className="py-3 pr-4 text-slate-700">Contiguous physical buffer</td>
                  <td className="py-3 text-slate-700">Scattered heap blocks linked via pointers</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Random Access arr[i]</td>
                  <td className="py-3 pr-4 font-mono font-bold text-emerald-700">O(1) direct address arithmetic</td>
                  <td className="py-3 font-mono font-bold text-red-700">O(n) sequential pointer walk</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Insert/Delete at Head</td>
                  <td className="py-3 pr-4 font-mono font-bold text-red-700">O(n) — must shift all elements</td>
                  <td className="py-3 font-mono font-bold text-emerald-700">O(1) — pointer swap only</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Insert/Delete at Tail</td>
                  <td className="py-3 pr-4 font-mono text-slate-700">O(1) amortized</td>
                  <td className="py-3 font-mono text-slate-700">O(1) with tail pointer, else O(n)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Buffer Sizing</td>
                  <td className="py-3 pr-4 text-slate-700">Fixed or geometric doubling</td>
                  <td className="py-3 text-slate-700">Fully dynamic (grows/shrinks 1 node at a time)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Memory Overhead</td>
                  <td className="py-3 pr-4 text-slate-700">0 extra bytes per element</td>
                  <td className="py-3 text-slate-700">4–8 bytes per pointer per node (next, prev)</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-bold text-slate-900 font-mono">Cache Performance</td>
                  <td className="py-3 pr-4 font-bold text-emerald-700">Superb spatial locality & prefetching</td>
                  <td className="py-3 font-bold text-red-700">Poor (frequent cache misses)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Section>

        {/* ── 9. WHEN TO USE WHICH ── */}
        <Section id="when">
          <SectionTitle marker="DECISION MATRIX">When to Use Which Type?</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
            {[
              {
                cond: "Frequent random access or lookups by index",
                use: "Array / Vector",
                reason: "O(1) direct indexing outperforms O(n) sequential traversal.",
              },
              {
                cond: "Frequent insertions or deletions at the head",
                use: "Singly Linked List",
                reason: "O(1) head operations without shifting elements rightward.",
              },
              {
                cond: "Need bidirectional traversal (Forward & Backward)",
                use: "Doubly Linked List",
                reason: "Pointers in both directions allow instant navigation back and forth.",
              },
              {
                cond: "Implementing an LRU Cache buffer",
                use: "Doubly Linked List + Hash Map",
                reason: "O(1) lookup via hash table combined with O(1) list node splicing.",
              },
              {
                cond: "Round-Robin scheduling or continuous loop audio",
                use: "Circular Linked List",
                reason: "Natural wrap-around with zero terminal NULL checks.",
              },
              {
                cond: "Memory footprint is severely constrained",
                use: "Singly Linked List or Array",
                reason: "Doubly linked lists double the pointer overhead per stored element.",
              },
            ].map(({ cond, use, reason }, i) => (
              <div key={i} className="py-3 border-b border-slate-200/80">
                <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block mb-1">
                  CONDITION: {cond}
                </span>
                <p className="text-sm font-bold text-blue-700 font-mono mb-1">
                  → Use: {use}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 10. COMMON PATTERNS & TECHNIQUES ── */}
        <Section id="patterns">
          <SectionTitle marker="ALGORITHMIC PATTERNS">Core Linked List Patterns</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-4">
            <div className="py-2 border-b border-slate-200/80">
              <h3 className="text-sm font-bold font-mono text-slate-900 mb-1">
                1. Floyd's Cycle Detection (Tortoise & Hare)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Advance a slow pointer by 1 step and a fast pointer by 2 steps. If a cycle exists, they will collide inside the loop in O(n) time and O(1) space.
              </p>
            </div>

            <div className="py-2 border-b border-slate-200/80">
              <h3 className="text-sm font-bold font-mono text-slate-900 mb-1">
                2. Dummy / Sentinel Node Technique
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Create an artificial dummy head whose next references the actual head. This eliminates special-casing when inserting or deleting the first element.
              </p>
            </div>

            <div className="py-2 border-b border-slate-200/80">
              <h3 className="text-sm font-bold font-mono text-slate-900 mb-1">
                3. Fast & Slow Pointer for Midpoint
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                When fast reaches the end, slow rests exactly at the midpoint of the linked list in a single pass without computing length beforehand.
              </p>
            </div>

            <div className="py-2 border-b border-slate-200/80">
              <h3 className="text-sm font-bold font-mono text-slate-900 mb-1">
                4. Fixed N-Gap Pointers (N-th from End)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                Advance the first pointer N nodes ahead, then move both pointers together. When the front pointer hits NULL, the rear pointer points directly to the target.
              </p>
            </div>
          </div>
        </Section>

        {/* ── 11. ADVANCED VISUALIZER: FIND MIDDLE NODE ── */}
        <Section id="middle-visualizer">
          <SectionTitle marker="ALGORITHM VISUALIZER">Find Middle Node — Fast & Slow Pointer Visualizer</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-3xl leading-relaxed font-sans">
            Step-by-step interactive demonstration of Floyd's midpoint algorithm using two pointers traveling at different velocities. When the fast pointer hits the boundary, the slow pointer rests on the exact middle element.
          </p>
          <FindMiddleVisualizer />
        </Section>

        {/* ── 12. ADVANCED VISUALIZER: REVERSE LINKED LIST ── */}
        <Section id="reverse-visualizer">
          <SectionTitle marker="ALGORITHM VISUALIZER">Reverse Linked List — Step-by-Step Visualizer</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-3xl leading-relaxed font-sans">
            Interactive three-pointer inversion technique showing the critical three micro-steps: Save next node, redirect current node pointer to previous, and advance pointers forward until the new head is established.
          </p>
          <ReverseStepVisualizer />
        </Section>

        {/* ── 13. ADVANCED VISUALIZER: DETECT LOOP / CYCLE ── */}
        <Section id="cycle-visualizer">
          <SectionTitle marker="ALGORITHM VISUALIZER">Detect Loop / Cycle — Floyd's Fast & Slow Pointer Visualizer</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-3xl leading-relaxed font-sans">
            Floyd's cycle-finding algorithm visualizing collision detection in cyclic linked lists, followed by Phase 2 meeting point resolution to isolate the exact cycle entry node and cycle length.
          </p>
          <DetectCycleVisualizer />
        </Section>

        {/* ── 14. MCQ ASSESSMENT ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">Linked List MCQ Assessment</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-600 mb-4 max-w-3xl leading-relaxed">
            Test your comprehensive mastery across all {LINKED_LIST_QUIZ_QUESTIONS.length} questions covering pointer manipulation, algorithmic complexity, circular lists, and classic interview techniques.
          </p>
          <LinkedListQuiz />
        </Section>

        {/* ── 12. INTERVIEW QUESTIONS (2 COLUMNS) ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW ARCHIVE">Important Interview Questions</SectionTitle>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            Frequently asked in technical interviews at top engineering teams.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {LINKED_LIST_INTERVIEW_QUESTIONS.map(({ num, question, slug }) => {
              const content = (
                <div className="flex items-start gap-3">
                  <span className="text-xs font-mono font-bold text-blue-700 select-none pt-0.5 w-6 shrink-0">
                    {String(num).padStart(2, "0")}.
                  </span>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                      {question}
                    </p>
                    {slug && (
                      <span className="text-[11px] font-mono text-slate-500 mt-1 inline-block">
                        LeetCode Practice ↗
                      </span>
                    )}
                  </div>
                </div>
              );

              return slug ? (
                <a
                  key={num}
                  href={`https://leetcode.com/problems/${slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-slate-200 bg-white p-4 hover:border-blue-400 hover:bg-blue-50/20 transition-all duration-150 block shadow-2xs"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={num}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs"
                >
                  {content}
                </div>
              );
            })}
          </div>
        </Section>

        {/* ── 13. RECOMMENDED LEETCODE TARGETS (2 COLUMNS) ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Problems</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {LINKED_LIST_LEETCODE_PROBLEMS.map(({ num, title, diff, tag, slug }) => (
              <a
                key={num}
                href={`https://leetcode.com/problems/${slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white px-4 py-3.5 flex items-center justify-between gap-3 hover:border-blue-400 hover:bg-blue-50/20 hover:shadow-xs transition-all duration-150 cursor-pointer shadow-2xs"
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

        {/* ── 14. QUICK REVISION CHEATSHEET ── */}
        <section className="w-full rounded-2xl border border-blue-300 bg-blue-50/60 p-6 sm:p-8 lg:p-10 mb-8 sm:mb-12 shadow-xs">
          <SectionMarker>FINAL CHEATSHEET</SectionMarker>
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-6 flex items-center gap-2 font-mono">
            <span>⚡</span> Quick Revision Notes
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {LINKED_LIST_REVISION_DATA.map((note, i) => (
              <div key={i} className="flex items-start gap-2.5 text-slate-900 text-xs sm:text-sm font-medium">
                <span className="text-blue-700 mt-0.5 shrink-0 font-bold">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 15. FOOTER NAVIGATION ── */}
        <footer className="w-full pt-10 pb-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/queue"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← PREV: QUEUE</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/recursion"
              onClick={() => navigate("/recursion")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: RECURSION →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default LinkedList;