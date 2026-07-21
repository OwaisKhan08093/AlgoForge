import { useState, useRef } from "react";
import Navbar from "../../components/Navbar";

// ─── Reusable Design System Components ───────────────────────────────────────

function SectionTitle({ children, subtitle }) {
  return (
    <div className="mb-4 sm:mb-6 lg:mb-8">
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyan-400 mb-1.5 sm:mb-2">{children}</h2>
      {subtitle && <p className="text-slate-400 text-xs sm:text-sm lg:text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}

function Section({ children, className = "" }) {
  return (
    <section className={`bg-slate-900 border border-slate-800 rounded-xl sm:rounded-2xl p-3 sm:p-5 lg:p-8 mb-4 sm:mb-6 lg:mb-8 min-w-0 ${className}`}>
      {children}
    </section>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800 border border-slate-700 rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 min-w-0 ${className}`}>{children}</div>
  );
}

function CardTitle({ children }) {
  return <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-cyan-300 mb-2 sm:mb-3">{children}</h3>;
}

function NoteBox({ children }) {
  return (
    <div className="bg-yellow-950/40 border border-yellow-700 rounded-lg sm:rounded-xl p-2.5 sm:p-3 lg:p-4 my-3 sm:my-4 text-slate-300 text-[10px] sm:text-xs lg:text-sm leading-relaxed">
      <span className="font-semibold text-yellow-400">📝 Note: </span>
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="bg-cyan-950/40 border border-cyan-700 rounded-lg sm:rounded-xl p-2.5 sm:p-3 lg:p-4 my-3 sm:my-4 text-green-200 text-[10px] sm:text-xs lg:text-sm leading-relaxed">
      <span className="font-semibold text-green-400">💡 Tip: </span>
      {children}
    </div>
  );
}

function BulletList({ items, color = "text-cyan-400" }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-1.5 sm:gap-2 text-slate-300 text-[10px] sm:text-xs lg:text-sm leading-4 sm:leading-5">
          <span className={`mt-1 ${color}`}>▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ComplexityBar({ label, value, color = "bg-cyan-500" }) {
  const widths = {
    "O(1)": "w-1/6",
    "O(log n)": "w-1/3",
    "O(n)": "w-1/2",
    "O(n log n)": "w-2/3",
    "O(n²)": "w-5/6",
  };
  return (
    <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 mb-2">
      <span className="text-slate-400 text-[9px] sm:text-xs lg:text-sm w-20 sm:w-24 lg:w-28 shrink-0">{label}</span>
      <div className="flex-1 bg-slate-700 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full ${widths[value] || "w-1/4"} transition-all duration-700`}
        />
      </div>
      <span className="text-white font-mono text-[9px] sm:text-xs lg:text-sm w-12 sm:w-16 lg:w-20 text-right">
        {value}
      </span>
    </div>
  );
}

function Badge({ children, color = "bg-cyan-900 text-cyan-300" }) {
  return (
    <span className={`inline-block px-1 sm:px-2 py-0.5 rounded text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-semibold whitespace-nowrap ${color}`}>
      {children}
    </span>
  );
}

// ─── Simple Queue Visualizer ──────────────────────────────────────────────────

function SimpleQueueVisualizer() {
  const MAX = 6;
  const [queue, setQueue] = useState([10, 20, 30]);
  const [status, setStatus] = useState("Queue initialized with [10, 20, 30]");
  const [animIdx, setAnimIdx] = useState(null);
  const [animType, setAnimType] = useState(null);
  const counterRef = useRef(40);

  function enqueue() {
    if (queue.length >= MAX) {
      setStatus("⚠️ Queue is FULL! Cannot enqueue.");
      return;
    }
    const val = counterRef.current;
    counterRef.current += 10;
    setAnimIdx(queue.length);
    setAnimType("enqueue");
    setQueue((q) => [...q, val]);
    setStatus(`✅ Enqueued ${val} at Rear (index ${queue.length})`);
    setTimeout(() => setAnimIdx(null), 500);
  }

  function dequeue() {
    if (queue.length === 0) {
      setStatus("⚠️ Queue is EMPTY! Cannot dequeue.");
      return;
    }
    const val = queue[0];
    setAnimIdx(0);
    setAnimType("dequeue");
    setTimeout(() => {
      setQueue((q) => q.slice(1));
      setAnimIdx(null);
      setStatus(`✅ Dequeued ${val} from Front`);
    }, 400);
  }

  function reset() {
    setQueue([10, 20, 30]);
    counterRef.current = 40;
    setStatus("Queue reset to [10, 20, 30]");
    setAnimIdx(null);
  }

  const boxes = Array(MAX)
    .fill(null)
    .map((_, i) => ({ value: queue[i] ?? null, filled: i < queue.length }));

  return (
    <Card className="mb-6">
      <CardTitle>Interactive Simple Queue</CardTitle>
      <div className="grid grid-cols-6 gap-[2px] min-[380px]:gap-0.5 sm:flex sm:gap-2 mb-2 sm:mb-6 w-full max-w-full overflow-hidden">
        {boxes.map((box, i) => {
          const isDequeuing = animType === "dequeue" && i === animIdx;
          const isEnqueuing = animType === "enqueue" && i === animIdx;
          return (
            <div key={i} className="flex flex-col items-center gap-1">
              <div
                className={`w-6 h-6 min-[380px]:w-7 min-[380px]:h-7 sm:w-11 sm:h-11 lg:w-14 lg:h-14 rounded sm:rounded-lg border sm:border-2 flex items-center justify-center font-mono font-bold text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-lg transition-all duration-300
                  ${box.filled ? "bg-cyan-900 border-cyan-400 text-cyan-200" : "bg-slate-700 border-slate-600 text-slate-500"}
                  ${isDequeuing ? "scale-110 bg-red-900 border-red-400 text-red-200" : ""}
                  ${isEnqueuing ? "scale-110 bg-green-900 border-green-400 text-green-200" : ""}
                `}
              >
                {box.filled ? box.value : "—"}
              </div>
              <span className="text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs text-slate-500 leading-none">[{i}]</span>
              {i === 0 && queue.length > 0 && (
                <span className="text-[5px] sm:text-[9px] lg:text-xs text-yellow-400 font-bold leading-none">▲ Front</span>
              )}
              {i === queue.length - 1 && queue.length > 0 && i !== 0 && (
                <span className="text-[5px] sm:text-[9px] lg:text-xs text-purple-400 font-bold leading-none">▲ Rear</span>
              )}
              {i === 0 && queue.length > 0 && queue.length === 1 && (
                <span className="text-[5px] sm:text-[9px] lg:text-xs text-purple-400 font-bold leading-none">▲ Rear</span>
              )}
            </div>
          );
        })}
      </div>
      <div className="flex gap-1.5 sm:gap-3 flex-wrap mb-3 sm:mb-4">
        <button
          onClick={enqueue}
          className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-md sm:rounded-lg text-[9px] sm:text-xs lg:text-sm font-semibold transition"
        >
          Enqueue
        </button>
        <button
          onClick={dequeue}
          className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-red-600 hover:bg-red-500 text-white rounded-md sm:rounded-lg text-[9px] sm:text-xs lg:text-sm font-semibold transition"
        >
          Dequeue
        </button>
        <button
          onClick={reset}
          className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-md sm:rounded-lg text-[9px] sm:text-xs lg:text-sm font-semibold transition"
        >
          Reset
        </button>
      </div>
      <div className="bg-slate-950 rounded-lg px-2.5 sm:px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 text-[9px] sm:text-xs lg:text-sm text-slate-300 font-mono break-words">
        {status}
      </div>
      <div className="mt-3 flex flex-wrap gap-2 sm:gap-4 text-[8px] sm:text-[10px] lg:text-xs">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-yellow-400 inline-block" /> Front
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-purple-400 inline-block" /> Rear
        </span>
        <span className="text-slate-400">Size: {queue.length}/{MAX}</span>
      </div>
    </Card>
  );
}

// ─── Circular Queue Visualizer ────────────────────────────────────────────────

function CircularQueueVisualizer() {
  const SIZE = 6;
  const [arr, setArr] = useState(Array(SIZE).fill(null));
  const [front, setFront] = useState(-1);
  const [rear, setRear] = useState(-1);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState("Circular queue is empty. Enqueue elements!");
  const [animIdx, setAnimIdx] = useState(null);
  const counterRef = useRef(10);

  function enqueue() {
    if (count === SIZE) {
      setStatus("⚠️ Circular Queue FULL!");
      return;
    }
    const val = counterRef.current;
    counterRef.current += 10;
    let newFront = front;
    const newRear = (rear + 1) % SIZE;
    if (front === -1) newFront = 0;
    const newArr = [...arr];
    newArr[newRear] = val;
    setArr(newArr);
    setFront(newFront);
    setRear(newRear);
    setCount((c) => c + 1);
    setAnimIdx(newRear);
    setStatus(`✅ Enqueued ${val} at index ${newRear} → rear = (${rear}+1)%${SIZE} = ${newRear}`);
    setTimeout(() => setAnimIdx(null), 500);
  }

  function dequeue() {
    if (count === 0) {
      setStatus("⚠️ Circular Queue EMPTY!");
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
    setAnimIdx(front);
    setTimeout(() => {
      setArr(newArr);
      setFront(newFront);
      setRear(newRear);
      setCount((c) => c - 1);
      setAnimIdx(null);
      setStatus(`✅ Dequeued ${val} from front index ${front}`);
    }, 400);
  }

  function reset() {
    setArr(Array(SIZE).fill(null));
    setFront(-1);
    setRear(-1);
    setCount(0);
    counterRef.current = 10;
    setStatus("Circular queue reset.");
  }

  // Arrange boxes in a circle
  const radius = 90;
  const cx = 110;
  const cy = 110;

  return (
    <Card className="mb-6">
      <CardTitle>Interactive Circular Queue</CardTitle>
      <div className="flex flex-col md:flex-row gap-3 sm:gap-4 lg:gap-6 items-center">
        <svg viewBox="0 0 220 220" className="w-[170px] h-[170px] sm:w-[200px] sm:h-[200px] lg:w-[220px] lg:h-[220px] shrink-0">
          {arr.map((val, i) => {
            const angle = (i / SIZE) * 2 * Math.PI - Math.PI / 2;
            const x = cx + radius * Math.cos(angle);
            const y = cy + radius * Math.sin(angle);
            const isFront = i === front;
            const isRear = i === rear;
            const isAnim = i === animIdx;
            const filled = val !== null;
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy={y}
                  r={22}
                  fill={
                    isAnim
                      ? "#134e4a"
                      : filled
                      ? "#164e63"
                      : "#1e293b"
                  }
                  stroke={
                    isFront && isRear
                      ? "#a78bfa"
                      : isFront
                      ? "#facc15"
                      : isRear
                      ? "#c084fc"
                      : filled
                      ? "#22d3ee"
                      : "#475569"
                  }
                  strokeWidth={isFront || isRear ? 3 : 2}
                />
                <text
                  x={x}
                  y={y + 1}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={filled ? "#e2e8f0" : "#64748b"}
                  fontSize={filled ? 13 : 11}
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  {val ?? i}
                </text>
                {isFront && (
                  <text
                    x={x}
                    y={y + 34}
                    textAnchor="middle"
                    fill="#facc15"
                    fontSize={9}
                    fontWeight="bold"
                  >
                    F
                  </text>
                )}
                {isRear && (
                  <text
                    x={x}
                    y={isFront ? y + 44 : y + 34}
                    textAnchor="middle"
                    fill="#c084fc"
                    fontSize={9}
                    fontWeight="bold"
                  >
                    R
                  </text>
                )}
              </g>
            );
          })}
          <text x={cx} y={cy - 8} textAnchor="middle" fill="#94a3b8" fontSize={11}>
            SIZE={SIZE}
          </text>
          <text x={cx} y={cy + 8} textAnchor="middle" fill="#94a3b8" fontSize={11}>
            Count={count}
          </text>
        </svg>
        <div className="flex-1">
          <div className="flex gap-1.5 sm:gap-3 flex-wrap mb-3 sm:mb-4">
            <button
              onClick={enqueue}
              className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-md sm:rounded-lg text-[9px] sm:text-xs lg:text-sm font-semibold transition"
            >
              Enqueue
            </button>
            <button
              onClick={dequeue}
              className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-red-600 hover:bg-red-500 text-white rounded-md sm:rounded-lg text-[9px] sm:text-xs lg:text-sm font-semibold transition"
            >
              Dequeue
            </button>
            <button
              onClick={reset}
              className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-slate-600 hover:bg-slate-500 text-white rounded-md sm:rounded-lg text-[9px] sm:text-xs lg:text-sm font-semibold transition"
            >
              Reset
            </button>
          </div>
          <div className="bg-slate-950 rounded-lg px-2.5 sm:px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 text-[9px] sm:text-xs lg:text-sm text-slate-300 font-mono mb-3 break-words">
            {status}
          </div>
          <div className="text-[8px] sm:text-[10px] lg:text-xs space-y-1 text-slate-400">
            <div>
              <span className="text-yellow-400 font-bold">F</span> = Front index:{" "}
              {front}
            </div>
            <div>
              <span className="text-purple-400 font-bold">R</span> = Rear index:{" "}
              {rear}
            </div>
            <div>Formula: rear = (rear + 1) % SIZE</div>
          </div>
        </div>
      </div>
    </Card>
  );
}

// ─── Quiz Component ───────────────────────────────────────────────────────────

const quizQuestions = [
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
      "FIFO = First In, First Out. The element inserted first is the first one to be removed — just like a real-world queue.",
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
      "rear = (rear + 1) % N ensures wrap-around. When rear reaches N-1, the next position wraps back to 0, solving false overflow.",
  },
  {
    q: "Which operation removes an element from the Front of a queue?",
    options: ["Enqueue", "Push", "Dequeue", "Pop"],
    answer: 2,
    explanation:
      "Dequeue removes from Front (FIFO). Enqueue adds to Rear. Push/Pop are Stack operations.",
  },
  {
    q: "What is the time complexity of Enqueue and Dequeue in a simple queue?",
    options: ["O(n) and O(1)", "O(1) and O(n)", "O(1) and O(1)", "O(n) and O(n)"],
    answer: 2,
    explanation:
      "Both Enqueue (add to rear) and Dequeue (remove from front) are O(1) in a properly implemented queue with front/rear pointers.",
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
      "Deque (Double Ended Queue) supports insertFront, insertRear, deleteFront, and deleteRear — all O(1).",
  },
  {
    q: "In a Priority Queue implemented with a Max Heap, what is the time complexity of insertion?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 1,
    explanation:
      "Insertion in a Max Heap requires heapify-up (bubble up) which takes O(log n) — the height of the heap.",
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
      "In a simple queue, dequeued spaces at front are wasted. Circular queue reuses those spaces by wrapping the rear pointer around.",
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
      "C++ std::priority_queue is a Max Heap by default. For Min Heap use: priority_queue<int, vector<int>, greater<int>>.",
  },
  {
    q: "BFS (Breadth First Search) uses which data structure?",
    options: ["Stack", "Priority Queue", "Queue", "Deque"],
    answer: 2,
    explanation:
      "BFS uses a Queue to explore nodes level by level. It enqueues neighbors and dequeues to process — classic FIFO usage.",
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
      "Method 2: Enqueue pushes to stack1 in O(1). Dequeue transfers all from stack1 to stack2 (if stack2 empty) then pops — amortized O(n) worst case.",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function handleSelect(idx) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === quizQuestions[current].answer) setScore((s) => s + 1);
  }

  function next() {
    if (current + 1 >= quizQuestions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  }

  function restart() {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / quizQuestions.length) * 100);
    return (
      <Card className="text-center">
        <div className="text-5xl mb-4">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📚"}</div>
        <h3 className="text-2xl font-bold text-white mb-2">Quiz Complete!</h3>
        <p className="text-slate-400 mb-4">
          You scored{" "}
          <span className="text-cyan-400 font-bold text-2xl">
            {score}/{quizQuestions.length}
          </span>{" "}
          ({pct}%)
        </p>
        <div className="w-full bg-slate-700 rounded-full h-3 mb-6">
          <div
            className={`h-3 rounded-full transition-all duration-1000 ${pct >= 80 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-slate-400 mb-6 text-sm">
          {pct >= 80
            ? "Excellent! You've mastered Queue concepts."
            : pct >= 50
            ? "Good effort! Review the sections you missed."
            : "Keep studying! Revisit the Queue fundamentals."}
        </p>
        <button
          onClick={restart}
          className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-semibold transition"
        >
          Retake Quiz
        </button>
      </Card>
    );
  }

  const q = quizQuestions[current];
  const progress = ((current + 1) / quizQuestions.length) * 100;

  return (
    <Card>
      <div className="flex justify-between text-sm text-slate-400 mb-2">
        <span>
          Question {current + 1} of {quizQuestions.length}
        </span>
        <span>Score: {score}</span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-1.5 mb-6">
        <div
          className="bg-cyan-500 h-1.5 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-white font-semibold text-xs sm:text-sm lg:text-lg mb-3 sm:mb-5 leading-relaxed">{q.q}</p>
      <div className="grid grid-cols-2 gap-1.5 sm:gap-3 mb-4 sm:mb-5">
        {q.options.map((opt, i) => {
          let cls =
            "w-full text-left px-2 sm:px-3 lg:px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 sm:py-2.5 lg:py-3 rounded-md sm:rounded-lg border text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm font-medium leading-snug transition-all ";
          if (!answered) {
            cls += "border-slate-600 bg-slate-700 text-slate-200 hover:border-cyan-500 hover:bg-slate-600 cursor-pointer";
          } else if (i === q.answer) {
            cls += "border-green-500 bg-green-950 text-green-200 cursor-default";
          } else if (i === selected && i !== q.answer) {
            cls += "border-red-500 bg-red-950 text-red-200 cursor-default";
          } else {
            cls += "border-slate-700 bg-slate-800 text-slate-500 cursor-default";
          }
          return (
            <button key={i} className={cls} onClick={() => handleSelect(i)}>
              <span className="mr-1 sm:mr-2 lg:mr-3 font-bold text-slate-400">
                {["A", "B", "C", "D"][i]}.
              </span>
              {opt}
              {answered && i === q.answer && (
                <span className="ml-2 text-green-400">✓</span>
              )}
              {answered && i === selected && i !== q.answer && (
                <span className="ml-2 text-red-400">✗</span>
              )}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="bg-slate-950 border border-slate-700 rounded-lg p-2.5 sm:p-3 lg:p-4 mb-4 text-[9px] sm:text-xs lg:text-sm text-slate-300 leading-relaxed">
          <span className="font-semibold text-cyan-400">Explanation: </span>
          {q.explanation}
        </div>
      )}
      {answered && (
        <button
          onClick={next}
          className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg font-semibold text-sm transition"
        >
          {current + 1 >= quizQuestions.length ? "See Results" : "Next Question →"}
        </button>
      )}
    </Card>
  );
}

// ─── Main Page Component ──────────────────────────────────────────────────────

export default function Queues() {
  return (
    <div className="min-h-screen bg-slate-950 text-white  max-w-full">
      <Navbar />

      <div className="w-full max-w-none px-3 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-5 sm:py-8 lg:py-10">

        {/* ── 1. Hero ── */}
        <section className="mb-5 sm:mb-8 lg:mb-12 text-center py-7 sm:py-10 lg:py-14 px-3 sm:px-5 rounded-xl sm:rounded-2xl lg:rounded-3xl bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 border border-cyan-900">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1 sm:py-1.5 bg-cyan-900 border border-cyan-700 rounded-full text-cyan-300 text-[10px] sm:text-xs lg:text-sm font-medium mb-3 sm:mb-4 lg:mb-6">
            📦 Data Structures
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-white mb-2 sm:mb-3 lg:mb-4 tracking-tight">
            Queues
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-xl max-w-2xl mx-auto mb-4 sm:mb-6 leading-relaxed">
            A linear data structure following the{" "}
            <span className="text-cyan-400 font-bold">FIFO</span> (First In,
            First Out) principle — the first element added is the first to leave.
          </p>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-1.5 sm:gap-3 text-[9px] sm:text-xs lg:text-sm">
            {["🖨️ Printer Queue", "⚙️ CPU Scheduling", "🔍 BFS Traversal", "📞 Call Centers"].map((tag) => (
              <span
                key={tag}
                className="px-2 sm:px-3 py-1 sm:py-1.5 bg-slate-800 border border-slate-700 rounded-full text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* ── 2. Definition & Characteristics ── */}
        <Section>
          <SectionTitle subtitle="Understanding the core FIFO principle and key terminology">
            Definition & Characteristics
          </SectionTitle>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6">
            <Card>
              <CardTitle>What is a Queue?</CardTitle>
              <p className="text-slate-300 text-[10px] sm:text-xs lg:text-sm leading-relaxed mb-4">
                A Queue is a linear data structure where elements are inserted at
                one end (Rear) and removed from the other end (Front). It models
                real-world queues — like a line at a ticket counter — where the
                person who arrives first is served first.
              </p>
              <BulletList
                items={[
                  "Insertion always happens at the REAR",
                  "Deletion always happens at the FRONT",
                  "Random access is NOT allowed",
                  "Can be implemented using arrays or linked lists",
                ]}
              />
            </Card>
            <Card>
              <CardTitle>Key Terminology</CardTitle>
              <div className="space-y-2 text-sm">
                {[
                  ["Front", "Pointer to the first element", "text-yellow-400"],
                  ["Rear", "Pointer to the last element", "text-purple-400"],
                  ["Enqueue", "Insert element at Rear", "text-cyan-400"],
                  ["Dequeue", "Remove element from Front", "text-red-400"],
                  ["Peek", "View Front element without removing", "text-green-400"],
                  ["isEmpty", "Check if queue has no elements", "text-yellow-400"],
                  ["isFull", "Check if queue has reached max size", "text-orange-400"],
                ].map(([term, desc, color]) => (
                  <div key={term} className="flex gap-3">
                    <span className={`${color} font-semibold w-20 shrink-0`}>{term}</span>
                    <span className="text-slate-400">{desc}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          {/* FIFO Diagram */}
          <Card>
            <CardTitle>FIFO Visual Diagram</CardTitle>
            <div className="flex items-center justify-center gap-1 sm:gap-2 flex-nowrap w-full max-w-full">
              <div className="flex flex-col items-center">
                <span className="text-yellow-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-bold mb-0.5 sm:mb-1">FRONT</span>
                <span className="text-yellow-400 text-[10px] sm:text-sm lg:text-lg">▶</span>
              </div>
              {[10, 20, 30, 40, 50].map((v, i) => (
                <div
                  key={i}
                  className="w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 sm:w-11 sm:h-11 lg:w-14 lg:h-14 bg-cyan-900 border border-cyan-500 sm:border-2 rounded-md sm:rounded-lg flex items-center justify-center font-mono font-bold text-[9px] sm:text-xs lg:text-base text-cyan-200 shrink-0"
                >
                  {v}
                </div>
              ))}
              <div className="flex flex-col items-center">
                <span className="text-purple-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-bold mb-0.5 sm:mb-1">REAR</span>
                <span className="text-purple-400 text-[10px] sm:text-sm lg:text-lg">◀</span>
              </div>
            </div>
            <div className="grid grid-cols-2 mt-2 sm:mt-3 gap-2 sm:gap-4 text-[7px] sm:text-[10px] lg:text-xs text-slate-400 leading-tight">
              <span>Dequeue ← removes from Front</span>
              <span className="border-l border-slate-700 pl-2 sm:pl-4">
                Enqueue → inserts at Rear
              </span>
            </div>
          </Card>
        </Section>

        {/* ── 3. Types Overview ── */}
        <Section>
          <SectionTitle subtitle="Four major variants of the Queue data structure">
            Types of Queues
          </SectionTitle>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
            {[
              {
                icon: "📋",
                title: "Simple Queue",
                desc: "Basic FIFO queue. Enqueue at rear, dequeue from front. Suffers from false overflow in array implementation.",
                color: "border-cyan-700",
              },
              {
                icon: "🔄",
                title: "Circular Queue",
                desc: "Rear wraps around to front using modular arithmetic. Solves false overflow, efficiently reuses array space.",
                color: "border-purple-700",
              },
              {
                icon: "↔️",
                title: "Double Ended Queue (Deque)",
                desc: "Insert and delete from both ends. Two variants: Input Restricted and Output Restricted Deque.",
                color: "border-green-700",
              },
              {
                icon: "⭐",
                title: "Priority Queue",
                desc: "Each element has a priority. Highest (or lowest) priority element is served first. Implemented using heaps.",
                color: "border-orange-700",
              },
            ].map((t) => (
              <Card key={t.title} className={`border-l-4 ${t.color}`}>
                <div className="text-2xl mb-2">{t.icon}</div>
                <CardTitle>{t.title}</CardTitle>
                <p className="text-slate-400 text-[10px] sm:text-xs lg:text-sm">{t.desc}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* ── 4. Simple Queue ── */}
        <Section>
          <SectionTitle subtitle="The fundamental queue — linear array or linked list based">
            Simple Queue
          </SectionTitle>
          <p className="text-slate-300 text-[10px] sm:text-xs lg:text-sm leading-relaxed mb-6">
            A simple queue maintains two pointers: <strong className="text-cyan-400">front</strong> (pointing to the first element) and{" "}
            <strong className="text-purple-400">rear</strong> (pointing to the last element). Enqueue increments rear and adds; dequeue increments front and removes. The main drawback is that once front advances, those positions cannot be reused in array implementation — leading to "false overflow."
          </p>

          <div className="mb-6">
            <h4 className="text-white font-semibold mb-3">Time & Space Complexity</h4>
            <ComplexityBar label="Enqueue" value="O(1)" color="bg-cyan-500" />
            <ComplexityBar label="Dequeue" value="O(1)" color="bg-cyan-500" />
            <ComplexityBar label="Peek" value="O(1)" color="bg-cyan-500" />
            <ComplexityBar label="Space" value="O(n)" color="bg-purple-500" />
          </div>

          <SimpleQueueVisualizer />

          {/* Array implementation in C */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
            <Card className="mb-0">
              <CardTitle>Array Implementation in C</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <stdio.h>
#include <stdlib.h>

#define MAX 5

// Queue structure
typedef struct {
    int arr[MAX];
    int front;
    int rear;
} Queue;

// Initialize queue
void initQueue(Queue *q) {
    q->front = -1;
    q->rear = -1;
}

// Check if queue is empty
int isEmpty(Queue *q) {
    return (q->front == -1);
}

// Check if queue is full
int isFull(Queue *q) {
    return (q->rear == MAX - 1);
}

// Enqueue: add element at rear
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

// Dequeue: remove element from front
int dequeue(Queue *q) {
    if (isEmpty(q)) {
        printf("Queue Underflow! Queue is empty.\\n");
        return -1;
    }
    int val = q->arr[q->front];
    if (q->front == q->rear) {
        // Queue becomes empty
        q->front = -1;
        q->rear = -1;
    } else {
        q->front++;
    }
    printf("Dequeued: %d\\n", val);
    return val;
}

// Peek: view front element
int peek(Queue *q) {
    if (isEmpty(q)) {
        printf("Queue is empty.\\n");
        return -1;
    }
    return q->arr[q->front];
}

// Display all elements
void display(Queue *q) {
    if (isEmpty(q)) {
        printf("Queue is empty.\\n");
        return;
    }
    printf("Queue [Front -> Rear]: ");
    for (int i = q->front; i <= q->rear; i++) {
        printf("%d ", q->arr[i]);
    }
    printf("\\n");
}

int main() {
    Queue q;
    initQueue(&q);

    enqueue(&q, 10);  // Enqueued: 10
    enqueue(&q, 20);  // Enqueued: 20
    enqueue(&q, 30);  // Enqueued: 30
    display(&q);      // Queue [Front -> Rear]: 10 20 30

    printf("Front element: %d\\n", peek(&q)); // Front element: 10

    dequeue(&q);      // Dequeued: 10
    dequeue(&q);      // Dequeued: 20
    display(&q);      // Queue [Front -> Rear]: 30

    return 0;
}
`}</pre>
            </Card>

            {/* Linked List implementation in C */}
            <Card className="mb-0">
              <CardTitle>Linked List Implementation in C</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <stdio.h>
#include <stdlib.h>

// Node structure
typedef struct Node {
    int data;
    struct Node *next;
} Node;

// Queue using linked list
typedef struct {
    Node *front;
    Node *rear;
    int size;
} Queue;

// Initialize
void initQueue(Queue *q) {
    q->front = NULL;
    q->rear = NULL;
    q->size = 0;
}

// Enqueue at rear
void enqueue(Queue *q, int data) {
    Node *newNode = (Node *)malloc(sizeof(Node));
    if (!newNode) {
        printf("Memory allocation failed!\\n");
        return;
    }
    newNode->data = data;
    newNode->next = NULL;

    if (q->rear == NULL) {
        // Empty queue: front and rear both point to new node
        q->front = q->rear = newNode;
    } else {
        q->rear->next = newNode;
        q->rear = newNode;
    }
    q->size++;
    printf("Enqueued: %d\\n", data);
}

// Dequeue from front
int dequeue(Queue *q) {
    if (q->front == NULL) {
        printf("Queue Underflow!\\n");
        return -1;
    }
    Node *temp = q->front;
    int val = temp->data;
    q->front = q->front->next;

    if (q->front == NULL) {
        q->rear = NULL; // Queue is now empty
    }
    free(temp);
    q->size--;
    printf("Dequeued: %d\\n", val);
    return val;
}

// Peek
int peek(Queue *q) {
    if (!q->front) return -1;
    return q->front->data;
}

// Display
void display(Queue *q) {
    Node *curr = q->front;
    printf("Queue: ");
    while (curr) {
        printf("%d -> ", curr->data);
        curr = curr->next;
    }
    printf("NULL\\n");
}

int main() {
    Queue q;
    initQueue(&q);

    enqueue(&q, 10);
    enqueue(&q, 20);
    enqueue(&q, 30);
    display(&q);    // Queue: 10 -> 20 -> 30 -> NULL

    dequeue(&q);    // Dequeued: 10
    display(&q);    // Queue: 20 -> 30 -> NULL

    printf("Peek: %d\\n", peek(&q)); // Peek: 20

    return 0;
}
`}</pre>
            </Card>
          </div>

          {/* C++ std::queue */}
          <Card className="mb-6">
            <CardTitle>C++ Implementation using std::queue</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> q;

    // Enqueue (push)
    q.push(10);
    q.push(20);
    q.push(30);

    cout << "Front: " << q.front() << endl; // Front: 10
    cout << "Rear:  " << q.back()  << endl; // Rear:  30
    cout << "Size:  " << q.size()  << endl; // Size:  3

    // Dequeue (pop)
    q.pop();  // Removes 10
    cout << "After pop, Front: " << q.front() << endl; // 20

    // Check empty
    cout << "Is empty: " << (q.empty() ? "Yes" : "No") << endl;

    // Traverse (by popping)
    cout << "Elements: ";
    while (!q.empty()) {
        cout << q.front() << " ";
        q.pop();
    }
    cout << endl; // Elements: 20 30

    return 0;
}
`}</pre>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            <Card>
              <CardTitle>✅ Advantages</CardTitle>
              <BulletList
                items={[
                  "Simple to implement and understand",
                  "O(1) enqueue and dequeue operations",
                  "Efficient for order-preserving processing",
                  "Linked list version has no size limit",
                ]}
                color="text-green-400"
              />
            </Card>
            <Card>
              <CardTitle>❌ Disadvantages</CardTitle>
              <BulletList
                items={[
                  "Array: false overflow after many operations",
                  "Array: fixed size, no dynamic resizing",
                  "No random access to middle elements",
                  "Linked list: extra memory for pointers",
                ]}
                color="text-red-400"
              />
            </Card>
          </div>
        </Section>

        {/* ── 5. Circular Queue ── */}
        <Section>
          <SectionTitle subtitle="Eliminating false overflow with modular arithmetic">
            Circular Queue
          </SectionTitle>
          <p className="text-slate-300 text-[10px] sm:text-xs lg:text-sm leading-relaxed mb-4">
            In a simple queue, once elements are dequeued from the front, those
            array slots remain empty but cannot be reused — even if there's
            space. This is called <strong className="text-red-400">false overflow</strong>.
          </p>
          <p className="text-slate-300 text-[10px] sm:text-xs lg:text-sm leading-relaxed mb-6">
            A Circular Queue treats the array as a ring: after the last index
            (N-1), the next position wraps back to index 0 using the formula{" "}
            <code className="text-cyan-400 bg-slate-800 px-2 py-0.5 rounded">
              rear = (rear + 1) % SIZE
            </code>. The queue is full when{" "}
            <code className="text-cyan-400 bg-slate-800 px-2 py-0.5 rounded">
              (rear + 1) % SIZE == front
            </code>.
          </p>

          <div className="mb-6">
            <h4 className="text-white font-semibold mb-3">Complexity</h4>
            <ComplexityBar label="Enqueue" value="O(1)" color="bg-purple-500" />
            <ComplexityBar label="Dequeue" value="O(1)" color="bg-purple-500" />
            <ComplexityBar label="Peek" value="O(1)" color="bg-purple-500" />
            <ComplexityBar label="Space" value="O(n)" color="bg-slate-500" />
          </div>

          <CircularQueueVisualizer />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
            <Card className="mb-0">
              <CardTitle>Array Implementation in C</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <stdio.h>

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

int isEmpty(CircularQueue *q) {
    return (q->count == 0);
}

int isFull(CircularQueue *q) {
    return (q->count == SIZE);
}

void enqueue(CircularQueue *q, int data) {
    if (isFull(q)) {
        printf("Queue FULL!\\n");
        return;
    }
    q->arr[q->rear] = data;
    q->rear = (q->rear + 1) % SIZE;  // Wrap around!
    q->count++;
    printf("Enqueued: %d  (rear now at %d)\\n", data, q->rear);
}

int dequeue(CircularQueue *q) {
    if (isEmpty(q)) {
        printf("Queue EMPTY!\\n");
        return -1;
    }
    int val = q->arr[q->front];
    q->front = (q->front + 1) % SIZE;  // Wrap around!
    q->count--;
    printf("Dequeued: %d  (front now at %d)\\n", val, q->front);
    return val;
}

int peek(CircularQueue *q) {
    if (isEmpty(q)) return -1;
    return q->arr[q->front];
}

void display(CircularQueue *q) {
    if (isEmpty(q)) { printf("Empty\\n"); return; }
    printf("Circular Queue: ");
    int idx = q->front;
    for (int i = 0; i < q->count; i++) {
        printf("%d ", q->arr[idx]);
        idx = (idx + 1) % SIZE;
    }
    printf("\\n");
}

int main() {
    CircularQueue cq;
    initQueue(&cq);

    enqueue(&cq, 10);
    enqueue(&cq, 20);
    enqueue(&cq, 30);
    enqueue(&cq, 40);
    enqueue(&cq, 50);  // Queue FULL after this

    dequeue(&cq);      // Removes 10, front wraps
    enqueue(&cq, 60);  // 60 fills the reused slot!
    display(&cq);      // 20 30 40 50 60

    return 0;
}
`}</pre>
            </Card>

            <Card className="mb-0">
              <CardTitle>C++ Implementation</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <iostream>
#include <queue>   // std::queue also works as circular internally
using namespace std;

// Manual circular queue in C++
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

    void display() {
        int idx = front;
        for (int i = 0; i < count; i++) {
            cout << arr[idx] << " ";
            idx = (idx + 1) % size;
        }
        cout << "\\n";
    }
};

int main() {
    CircularQueue cq(5);
    cq.enqueue(10); cq.enqueue(20); cq.enqueue(30);
    cq.dequeue();          // Removes 10
    cq.enqueue(40);
    cq.display();          // 20 30 40
    cout << cq.peek();     // 20
}
`}</pre>
            </Card>
          </div>

          <TipBox>
            Use Circular Queue when you need a fixed-size buffer that is
            continuously filled and drained — network packet buffers, audio
            streaming buffers, and real-time data logging systems are classic
            use cases.
          </TipBox>
        </Section>

        {/* ── 6. Deque ── */}
        <Section>
          <SectionTitle subtitle="Insert and delete from both ends in O(1)">
            Double Ended Queue (Deque)
          </SectionTitle>
          <p className="text-slate-300 text-[10px] sm:text-xs lg:text-sm leading-relaxed mb-4">
            A Deque (pronounced "deck") supports four primary operations:{" "}
            <strong className="text-cyan-400">insertFront</strong>,{" "}
            <strong className="text-cyan-400">insertRear</strong>,{" "}
            <strong className="text-red-400">deleteFront</strong>, and{" "}
            <strong className="text-red-400">deleteRear</strong>. It is a
            generalization of both Queue and Stack.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
            <Card>
              <CardTitle>Input Restricted Deque</CardTitle>
              <p className="text-slate-400 text-[10px] sm:text-xs lg:text-sm">
                Insertion is allowed only at one end (Rear), but deletion can
                happen from both Front and Rear. Useful when you need a queue
                with the ability to undo/remove from the back.
              </p>
            </Card>
            <Card>
              <CardTitle>Output Restricted Deque</CardTitle>
              <p className="text-slate-400 text-[10px] sm:text-xs lg:text-sm">
                Deletion is allowed only from one end (Front), but insertion can
                happen at both Front and Rear. Useful for priority-like access at
                the front.
              </p>
            </Card>
          </div>

          <div className="mb-6">
            <h4 className="text-white font-semibold mb-3">Complexity — All O(1)</h4>
            <ComplexityBar label="insertFront" value="O(1)" color="bg-green-500" />
            <ComplexityBar label="insertRear" value="O(1)" color="bg-green-500" />
            <ComplexityBar label="deleteFront" value="O(1)" color="bg-green-500" />
            <ComplexityBar label="deleteRear" value="O(1)" color="bg-green-500" />
            <ComplexityBar label="Space" value="O(n)" color="bg-slate-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
            <Card className="mb-0">
              <CardTitle>Array Implementation in C</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <stdio.h>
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

// Insert at Front
void insertFront(Deque *d, int val) {
    if (isFull(d)) { printf("Deque Full!\\n"); return; }
    if (isEmpty(d)) {
        d->front = d->rear = 0;
    } else if (d->front == 0) {
        d->front = MAX - 1;  // Wrap around
    } else {
        d->front--;
    }
    d->arr[d->front] = val;
    d->size++;
    printf("insertFront: %d\\n", val);
}

// Insert at Rear
void insertRear(Deque *d, int val) {
    if (isFull(d)) { printf("Deque Full!\\n"); return; }
    if (isEmpty(d)) {
        d->front = d->rear = 0;
    } else {
        d->rear = (d->rear + 1) % MAX;
    }
    d->arr[d->rear] = val;
    d->size++;
    printf("insertRear: %d\\n", val);
}

// Delete from Front
int deleteFront(Deque *d) {
    if (isEmpty(d)) { printf("Deque Empty!\\n"); return -1; }
    int val = d->arr[d->front];
    d->size--;
    if (d->size == 0) {
        d->front = d->rear = -1;
    } else {
        d->front = (d->front + 1) % MAX;
    }
    printf("deleteFront: %d\\n", val);
    return val;
}

// Delete from Rear
int deleteRear(Deque *d) {
    if (isEmpty(d)) { printf("Deque Empty!\\n"); return -1; }
    int val = d->arr[d->rear];
    d->size--;
    if (d->size == 0) {
        d->front = d->rear = -1;
    } else if (d->rear == 0) {
        d->rear = MAX - 1;
    } else {
        d->rear--;
    }
    printf("deleteRear: %d\\n", val);
    return val;
}

int getFront(Deque *d) { return isEmpty(d) ? -1 : d->arr[d->front]; }
int getRear(Deque *d)  { return isEmpty(d) ? -1 : d->arr[d->rear];  }

int main() {
    Deque d;
    initDeque(&d);

    insertRear(&d, 10);   // insertRear: 10
    insertRear(&d, 20);   // insertRear: 20
    insertFront(&d, 5);   // insertFront: 5
    // Deque: [5, 10, 20]

    printf("Front: %d\\n", getFront(&d));  // Front: 5
    printf("Rear:  %d\\n", getRear(&d));   // Rear:  20

    deleteRear(&d);        // deleteRear: 20
    deleteFront(&d);       // deleteFront: 5
    printf("Front: %d\\n", getFront(&d));  // Front: 10

    return 0;
}
`}</pre>
            </Card>

            <Card className="mb-0">
              <CardTitle>C++ Implementation using std::deque</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <iostream>
#include <deque>
using namespace std;

int main() {
    deque<int> dq;

    // Insert at both ends
    dq.push_back(10);    // Rear  → [10]
    dq.push_back(20);    // Rear  → [10, 20]
    dq.push_front(5);    // Front → [5, 10, 20]
    dq.push_front(1);    // Front → [1, 5, 10, 20]

    cout << "Front: " << dq.front() << endl;  // 1
    cout << "Rear:  " << dq.back()  << endl;  // 20
    cout << "Size:  " << dq.size()  << endl;  // 4

    // Delete from both ends
    dq.pop_front();  // Removes 1 → [5, 10, 20]
    dq.pop_back();   // Removes 20 → [5, 10]

    cout << "After pops: ";
    for (int x : dq) cout << x << " ";  // 5 10
    cout << endl;

    // Random access (unlike std::queue)
    cout << "Element at index 1: " << dq[1] << endl;  // 10

    // Sliding Window Maximum (Monotonic Deque pattern)
    // Keep deque in decreasing order of values
    deque<int> window;
    vector<int> nums = {3, 1, 2, 5, 4};
    int k = 3; // window size

    cout << "Window maximums: ";
    for (int i = 0; i < nums.size(); i++) {
        // Remove elements out of window
        while (!window.empty() && window.front() < i - k + 1)
            window.pop_front();
        // Remove smaller elements from back
        while (!window.empty() && nums[window.back()] < nums[i])
            window.pop_back();
        window.push_back(i);
        if (i >= k - 1)
            cout << nums[window.front()] << " ";
    }
    cout << endl;  // 3 5 5

    return 0;
}
`}</pre>
            </Card>
          </div>

          <NoteBox>
            Real-world uses of Deque: Browser back/forward history navigation,
            Undo/Redo in text editors, Sliding Window Maximum (LeetCode 239),
            and Palindrome checking where you compare from both ends.
          </NoteBox>
        </Section>

        {/* ── 7. Priority Queue ── */}
        <Section>
          <SectionTitle subtitle="Elements served by priority, not arrival order">
            Priority Queue
          </SectionTitle>
          <p className="text-slate-300 text-[10px] sm:text-xs lg:text-sm leading-relaxed mb-4">
            A Priority Queue is an abstract data type where each element has an
            associated <strong className="text-yellow-400">priority</strong>. The
            element with the <em>highest priority</em> (Max Priority Queue) or{" "}
            <em>lowest priority</em> (Min Priority Queue) is dequeued first,
            regardless of insertion order. The most efficient implementation uses
            a <strong className="text-cyan-400">Binary Heap</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
            <Card>
              <CardTitle>Max Priority Queue</CardTitle>
              <p className="text-slate-400 text-[10px] sm:text-xs lg:text-sm mb-3">
                Highest priority (largest value) element is removed first. Backed
                by a Max Heap where the root is always the maximum.
              </p>
              <BulletList
                items={["Root = Maximum element", "Parent ≥ Children always", "Used in: Dijkstra (max variant), task scheduling"]}
                color="text-orange-400"
              />
            </Card>
            <Card>
              <CardTitle>Min Priority Queue</CardTitle>
              <p className="text-slate-400 text-[10px] sm:text-xs lg:text-sm mb-3">
                Lowest priority (smallest value) element is removed first. Backed
                by a Min Heap where the root is always the minimum.
              </p>
              <BulletList
                items={["Root = Minimum element", "Parent ≤ Children always", "Used in: Dijkstra, Prim's, Huffman coding"]}
                color="text-yellow-400"
              />
            </Card>
          </div>

          <div className="mb-6">
            <h4 className="text-white font-semibold mb-3">Heap-based Complexity</h4>
            <ComplexityBar label="Insert" value="O(log n)" color="bg-orange-500" />
            <ComplexityBar label="Delete Max" value="O(log n)" color="bg-orange-500" />
            <ComplexityBar label="Peek Max" value="O(1)" color="bg-orange-500" />
            <ComplexityBar label="Build Heap" value="O(n)" color="bg-yellow-600" />
            <ComplexityBar label="Space" value="O(n)" color="bg-slate-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
            <Card className="mb-0">
              <CardTitle>Max Heap Priority Queue in C</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <stdio.h>

#define MAX 100

typedef struct {
    int arr[MAX];
    int size;
} MaxHeap;

void initHeap(MaxHeap *h) { h->size = 0; }

// Heapify up (after insert)
void heapifyUp(MaxHeap *h, int idx) {
    int parent = (idx - 1) / 2;
    if (idx > 0 && h->arr[idx] > h->arr[parent]) {
        int tmp = h->arr[idx];
        h->arr[idx] = h->arr[parent];
        h->arr[parent] = tmp;
        heapifyUp(h, parent);
    }
}

// Heapify down (after delete)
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

// Insert (Enqueue with priority)
void insert(MaxHeap *h, int val) {
    if (h->size == MAX) { printf("Heap Full!\\n"); return; }
    h->arr[h->size++] = val;
    heapifyUp(h, h->size - 1);
    printf("Inserted: %d\\n", val);
}

// Extract Max (Dequeue highest priority)
int extractMax(MaxHeap *h) {
    if (h->size == 0) { printf("Heap Empty!\\n"); return -1; }
    int max = h->arr[0];
    h->arr[0] = h->arr[--h->size];
    heapifyDown(h, 0);
    printf("Extracted Max: %d\\n", max);
    return max;
}

// Peek
int peek(MaxHeap *h) {
    return (h->size == 0) ? -1 : h->arr[0];
}

int main() {
    MaxHeap h;
    initHeap(&h);

    insert(&h, 15);
    insert(&h, 10);
    insert(&h, 30);
    insert(&h, 5);
    insert(&h, 20);

    printf("Max (peek): %d\\n", peek(&h));  // 30

    extractMax(&h);  // Extracted Max: 30
    extractMax(&h);  // Extracted Max: 20
    extractMax(&h);  // Extracted Max: 15

    return 0;
}
`}</pre>
            </Card>

            <Card className="mb-0">
              <CardTitle>C++ std::priority_queue (Max & Min)</CardTitle>
              <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <iostream>
#include <queue>
#include <vector>
#include <functional>
using namespace std;

int main() {
    // ── Max Priority Queue (default) ──
    priority_queue<int> maxPQ;
    maxPQ.push(15);
    maxPQ.push(10);
    maxPQ.push(30);
    maxPQ.push(5);
    maxPQ.push(20);

    cout << "Max PQ - Top: " << maxPQ.top() << endl;  // 30

    cout << "Max order: ";
    while (!maxPQ.empty()) {
        cout << maxPQ.top() << " ";  // 30 20 15 10 5
        maxPQ.pop();
    }
    cout << endl;

    // ── Min Priority Queue ──
    priority_queue<int, vector<int>, greater<int>> minPQ;
    minPQ.push(15);
    minPQ.push(10);
    minPQ.push(30);
    minPQ.push(5);
    minPQ.push(20);

    cout << "Min PQ - Top: " << minPQ.top() << endl;  // 5

    cout << "Min order: ";
    while (!minPQ.empty()) {
        cout << minPQ.top() << " ";  // 5 10 15 20 30
        minPQ.pop();
    }
    cout << endl;

    // ── Custom priority (pairs: priority, value) ──
    priority_queue<pair<int,string>> taskPQ;
    taskPQ.push({3, "Low priority task"});
    taskPQ.push({9, "Critical task"});
    taskPQ.push({6, "Medium task"});

    cout << "Task order:" << endl;
    while (!taskPQ.empty()) {
        auto [pri, task] = taskPQ.top();
        cout << "  [" << pri << "] " << task << endl;
        taskPQ.pop();
    }
    // [9] Critical task
    // [6] Medium task
    // [3] Low priority task

    return 0;
}
`}</pre>
            </Card>
          </div>

          <TipBox>
            Priority Queues power Dijkstra's shortest path, Prim's MST, Huffman
            encoding, A* search, and CPU process scheduling. Whenever you need
            "give me the best/cheapest/closest next item," reach for a priority
            queue.
          </TipBox>
        </Section>

        {/* ── 8. Queue Using Stacks ── */}
        <Section>
          <SectionTitle subtitle="Simulating FIFO behaviour using two LIFO structures">
            Queue Using Two Stacks
          </SectionTitle>
          <p className="text-slate-300 text-[10px] sm:text-xs lg:text-sm leading-relaxed mb-6">
            A classic interview problem: implement a Queue using only two Stacks.
            Two strategies exist, each making one operation costly.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
            <Card className="border-l-4 border-cyan-700">
              <CardTitle>Method 1: Enqueue Costly</CardTitle>
              <div className="text-sm text-slate-400 mb-3">Enqueue O(n) · Dequeue O(1)</div>
              <BulletList
                items={[
                  "On enqueue: move all from s1 to s2",
                  "Push new element to s1",
                  "Move all back from s2 to s1",
                  "On dequeue: simply pop from s1",
                  "Front is always at top of s1",
                ]}
              />
            </Card>
            <Card className="border-l-4 border-purple-700">
              <CardTitle>Method 2: Dequeue Costly</CardTitle>
              <div className="text-sm text-slate-400 mb-3">Enqueue O(1) · Dequeue O(n)</div>
              <BulletList
                items={[
                  "On enqueue: simply push to s1",
                  "On dequeue: if s2 is empty, move all from s1 to s2",
                  "Pop from s2",
                  "Amortized O(1) dequeue with lazy transfer",
                  "Method 2 is preferred in practice",
                ]}
              />
            </Card>
          </div>

          <Card className="mb-4">
            <CardTitle>C Implementation — Both Methods</CardTitle>
            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">{`#include <stdio.h>
#include <stdlib.h>
#define MAX 100

// ── Stack ──
typedef struct {
    int arr[MAX];
    int top;
} Stack;

void initStack(Stack *s)      { s->top = -1; }
int  isStackEmpty(Stack *s)   { return s->top == -1; }
void push(Stack *s, int val)  { s->arr[++s->top] = val; }
int  pop(Stack *s)            { return s->arr[s->top--]; }
int  peek_stack(Stack *s)     { return s->arr[s->top]; }

// ════════════════════════════════════════
// METHOD 1: Make Enqueue Costly — O(n)
// ════════════════════════════════════════
typedef struct { Stack s1, s2; } QueueM1;

void initM1(QueueM1 *q) { initStack(&q->s1); initStack(&q->s2); }

void enqueueM1(QueueM1 *q, int val) {
    // Move all from s1 to s2
    while (!isStackEmpty(&q->s1))
        push(&q->s2, pop(&q->s1));
    // Push new element to s1
    push(&q->s1, val);
    // Move all back from s2 to s1
    while (!isStackEmpty(&q->s2))
        push(&q->s1, pop(&q->s2));
    printf("[M1] Enqueued: %d\\n", val);
}

int dequeueM1(QueueM1 *q) {
    if (isStackEmpty(&q->s1)) { printf("Empty!\\n"); return -1; }
    int val = pop(&q->s1);
    printf("[M1] Dequeued: %d\\n", val);
    return val;
}

int peekM1(QueueM1 *q) {
    return isStackEmpty(&q->s1) ? -1 : peek_stack(&q->s1);
}

// ════════════════════════════════════════
// METHOD 2: Make Dequeue Costly — O(n)
// ════════════════════════════════════════
typedef struct { Stack s1, s2; } QueueM2;

void initM2(QueueM2 *q) { initStack(&q->s1); initStack(&q->s2); }

void enqueueM2(QueueM2 *q, int val) {
    push(&q->s1, val);  // Just push to s1
    printf("[M2] Enqueued: %d\\n", val);
}

int dequeueM2(QueueM2 *q) {
    if (isStackEmpty(&q->s1) && isStackEmpty(&q->s2)) {
        printf("Empty!\\n"); return -1;
    }
    // Transfer s1 to s2 only when s2 is empty
    if (isStackEmpty(&q->s2)) {
        while (!isStackEmpty(&q->s1))
            push(&q->s2, pop(&q->s1));
    }
    int val = pop(&q->s2);
    printf("[M2] Dequeued: %d\\n", val);
    return val;
}

int main() {
    printf("=== Method 1 ===\\n");
    QueueM1 q1; initM1(&q1);
    enqueueM1(&q1, 10);
    enqueueM1(&q1, 20);
    enqueueM1(&q1, 30);
    dequeueM1(&q1);   // 10
    dequeueM1(&q1);   // 20

    printf("\\n=== Method 2 ===\\n");
    QueueM2 q2; initM2(&q2);
    enqueueM2(&q2, 10);
    enqueueM2(&q2, 20);
    enqueueM2(&q2, 30);
    dequeueM2(&q2);   // 10
    dequeueM2(&q2);   // 20

    return 0;
}
/* Output:
=== Method 1 ===
[M1] Enqueued: 10
[M1] Enqueued: 20
[M1] Enqueued: 30
[M1] Dequeued: 10
[M1] Dequeued: 20

=== Method 2 ===
[M2] Enqueued: 10
[M2] Enqueued: 20
[M2] Enqueued: 30
[M2] Dequeued: 10
[M2] Dequeued: 20
*/
`}</pre>
          </Card>
        </Section>

        {/* ── 9. Complexity Table ── */}
        <Section>
          <SectionTitle subtitle="All queue variants at a glance">
            Time & Space Complexity Table
          </SectionTitle>
          <div className="overflow-hidden max-w-full">
            <table className="w-full table-fixed text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm border-collapse">
              <thead>
                <tr className="bg-slate-800">
                  <th className="text-left px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-slate-300 rounded-tl-lg">Queue Type</th>
                  <th className="text-center px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-cyan-400">Enqueue</th>
                  <th className="text-center px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-cyan-400">Dequeue</th>
                  <th className="text-center px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-cyan-400">Peek</th>
                  <th className="text-center px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-purple-400 rounded-tr-lg">Space</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Simple Queue (Array)", "O(1)", "O(1)", "O(1)", "O(n)"],
                  ["Simple Queue (LL)", "O(1)", "O(1)", "O(1)", "O(n)"],
                  ["Circular Queue", "O(1)", "O(1)", "O(1)", "O(n)"],
                  ["Deque (Array)", "O(1)", "O(1)", "O(1)", "O(n)"],
                  ["Priority Queue (Heap)", "O(log n)", "O(log n)", "O(1)", "O(n)"],
                  ["Queue via Stack M1", "O(n)", "O(1)", "O(1)", "O(n)"],
                  ["Queue via Stack M2", "O(1)", "O(n)*", "O(1)", "O(n)"],
                ].map(([type, en, de, pe, sp], i) => (
                  <tr
                    key={i}
                    className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-900" : "bg-slate-800/40"}`}
                  >
                    <td className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-slate-300 font-medium">{type}</td>
                    <td className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-center font-mono text-green-400">{en}</td>
                    <td className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-center font-mono text-green-400">{de}</td>
                    <td className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-center font-mono text-green-400">{pe}</td>
                    <td className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 lg:py-3 text-center font-mono text-yellow-400">{sp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-slate-500 text-xs mt-3">* Amortized O(1) with lazy transfer strategy</p>
        </Section>

        {/* ── 10. Applications ── */}
        <Section>
          <SectionTitle subtitle="Where queues appear in real systems">
            Applications of Queue
          </SectionTitle>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              {
                icon: "🔍",
                title: "BFS Traversal",
                desc: "Breadth First Search uses a queue to explore nodes level by level in graphs and trees.",
              },
              {
                icon: "⚙️",
                title: "CPU Scheduling",
                desc: "OS process schedulers use queues (round-robin, FCFS) to manage process execution order.",
              },
              {
                icon: "🖨️",
                title: "Printer Spooling",
                desc: "Print jobs are queued and processed in FIFO order, ensuring no job is skipped.",
              },
              {
                icon: "⌨️",
                title: "Keyboard Buffer",
                desc: "Keystrokes are buffered in a queue before the CPU can process them, preventing loss.",
              },
              {
                icon: "💾",
                title: "I/O Buffers",
                desc: "Disk read/write requests and network packet buffers use queues to manage data flow.",
              },
              {
                icon: "📞",
                title: "Call Center Systems",
                desc: "Customer calls wait in a queue and are routed to the next available agent (FIFO).",
              },
            ].map((app) => (
              <Card key={app.title}>
                <div className="text-2xl mb-2">{app.icon}</div>
                <CardTitle>{app.title}</CardTitle>
                <p className="text-slate-400 text-[10px] sm:text-xs lg:text-sm">{app.desc}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* ── 11. Quiz ── */}
        <Section>
          <SectionTitle subtitle="Test your Queue knowledge — 10 questions">
            MCQ Quiz
          </SectionTitle>
          <Quiz />
        </Section>

        {/* ── 12. Interview Questions ── */}
        <Section>
          <SectionTitle subtitle="Frequently asked in top tech interviews">
            Interview Questions
          </SectionTitle>
          <div className="grid lg:grid-cols-2 gap-3">
            {[
              "Explain FIFO and how it differs from LIFO (Stack). When would you use each?",
              "What is false overflow in a simple queue? How does a circular queue solve it?",
              "How would you implement a Queue using two Stacks? Discuss both methods.",
              "What is a Deque? How is it different from a regular queue and a stack?",
              "Explain how a Priority Queue works. What data structure backs it?",
              "What is the time complexity of insertion and deletion in a heap-based priority queue?",
              "How is BFS different from DFS in terms of data structure used?",
              "Design a circular queue with enqueue, dequeue, isEmpty, and isFull operations.",
              "How would you implement the Sliding Window Maximum using a Deque?",
              "What is the difference between std::queue, std::deque, and std::priority_queue in C++?",
            ].map((q, i) => (
              <div
                key={i}
                className="flex gap-1.5 sm:gap-3 lg:gap-4 bg-slate-800 border border-slate-700 rounded-md sm:rounded-lg px-2 py-2 sm:px-3 sm:py-2.5 lg:px-4 lg:py-3"
              >
                <span className="text-cyan-500 font-bold text-[8px] sm:text-[10px] lg:text-sm w-4 sm:w-5 lg:w-6 shrink-0 mt-0.5">
                  {i + 1}.
                </span>
                <p className="text-slate-300 text-[9px] min-[380px]:text-[10px] sm:text-xs lg:text-sm leading-4 sm:leading-5">{q}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 13. LeetCode Problems ── */}
        <Section>
          <SectionTitle subtitle="Practice these problems to master Queues">
            LeetCode Problems
          </SectionTitle>
          <div className="grid lg:grid-cols-2 gap-3">
            {[
              {
                num: 232,
                title: "Implement Queue using Stacks",
                diff: "Easy",
                tags: ["Queue", "Stack", "Design"],
              },
              {
                num: 225,
                title: "Implement Stack using Queues",
                diff: "Easy",
                tags: ["Queue", "Stack", "Design"],
              },
              {
                num: 933,
                title: "Number of Recent Calls",
                diff: "Easy",
                tags: ["Queue", "Sliding Window"],
              },
              {
                num: 622,
                title: "Design Circular Queue",
                diff: "Medium",
                tags: ["Queue", "Array", "Design"],
              },
              {
                num: 641,
                title: "Design Circular Deque",
                diff: "Medium",
                tags: ["Deque", "Design", "Array"],
              },
              {
                num: 994,
                title: "Rotting Oranges",
                diff: "Medium",
                tags: ["BFS", "Queue", "Grid"],
              },
              {
                num: 542,
                title: "01 Matrix",
                diff: "Medium",
                tags: ["BFS", "Queue", "DP"],
              },
              {
                num: 239,
                title: "Sliding Window Maximum",
                diff: "Hard",
                tags: ["Deque", "Sliding Window", "Monotonic Queue"],
              },
              {
                num: 1670,
                title: "Design Front Middle Back Queue",
                diff: "Medium",
                tags: ["Deque", "Design", "Linked List"],
              },
              {
                num: 103,
                title: "Binary Tree Zigzag Level Order Traversal",
                diff: "Medium",
                tags: ["BFS", "Queue", "Tree"],
              },
            ].map((p) => (
              <div
                key={p.num}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1.5 sm:gap-3 bg-slate-800 border border-slate-700 rounded-md sm:rounded-lg px-2 py-2 sm:px-3 sm:py-2.5 lg:px-4 lg:py-3 min-w-0"
              >
                <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
                  <span className="text-slate-500 font-mono text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm shrink-0 whitespace-nowrap">
                    #{p.num}
                  </span>
                  <span className="text-white text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">
                    {p.title}
                  </span>
                </div>
                <div className="flex items-center justify-end gap-1 sm:gap-2 shrink-0">
                <Badge
                  color={
                    p.diff === "Easy"
                      ? "bg-emerald-900 text-emerald-300"
                      : p.diff === "Medium"
                      ? "bg-yellow-900 text-yellow-300"
                      : "bg-rose-900 text-rose-300"
                  }
                >
                  {p.diff}
                </Badge>
                  <div className="hidden min-[380px]:flex gap-1 flex-wrap justify-end max-w-[105px] sm:max-w-none">
                    {p.tags.slice(0, 2).map((t) => (
                      <span key={t} className="px-1 sm:px-2 py-0.5 rounded text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-semibold bg-slate-700 text-slate-300 whitespace-nowrap">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 14. Quick Revision Notes ── */}
        <Section>
          <SectionTitle subtitle="Everything you need to remember about Queues">
            Quick Revision Notes
          </SectionTitle>
          <Card>
            <div className="grid lg:grid-cols-2 gap-x-8">
              <BulletList
                items={[
                  "Queue follows FIFO — First In, First Out. Enqueue at Rear, Dequeue from Front.",
                  "Simple Queue has O(1) enqueue/dequeue but suffers from false overflow in array form.",
                  "Circular Queue uses rear = (rear + 1) % SIZE to wrap around and reuse space. Full when (rear+1)%SIZE == front.",
                  "Deque supports O(1) insert/delete at both ends. Ideal for sliding window problems and undo/redo.",
                  "Priority Queue serves highest (or lowest) priority first. Implemented via Binary Heap — O(log n) insert/delete.",
                ]}
              />
              <BulletList
                items={[
                  "std::queue uses push/pop/front/back. std::priority_queue is Max Heap by default; use greater<T> for Min Heap.",
                  "Queue using 2 Stacks: Method 2 (lazy transfer) is preferred — O(1) enqueue, amortized O(1) dequeue.",
                  "BFS always uses a Queue to explore level by level. DFS uses a Stack (or recursion).",
                  "Heap Insert: add at end → heapify-up. Heap Delete: swap root with last → remove → heapify-down.",
                  "Key LeetCode patterns: BFS on grids (542, 994), Sliding Window (239), Design (622, 641, 232).",
                ]}
              />
            </div>
          </Card>
        </Section>
      </div>
    </div>
  );
}