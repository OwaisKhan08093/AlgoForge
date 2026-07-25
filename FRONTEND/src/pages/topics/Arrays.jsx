







import ArrayVisualizer from "../../components/ArrayVisualizer";
import TraversalVisualizer from "../../components/TraversalVisualizer";
import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";


/* ─── Shared container — same as Home.jsx & Quiz.jsx ─── */
const WRAP = "w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14";

/* ═══════════════════════════════════════════════════════════
   PRIMITIVE COMPONENTS
═══════════════════════════════════════════════════════════ */

function SectionTitle({ children }) {
  return (
    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-cyan-400 mb-3 sm:mb-4 lg:mb-5 flex items-center gap-2 sm:gap-3 leading-tight">
      {children}
    </h2>
  );
}

function Card({ children, className = "" }) {
  return (
    <div className={`bg-slate-800/60 border border-slate-700/50 p-3.5 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl mb-3 sm:mb-5 ${className}`}>
      {children}
    </div>
  );
}

function CardTitle({ children }) {
  return (
    <h3 className="text-base sm:text-lg lg:text-xl font-bold text-cyan-300 mb-2.5 sm:mb-4">{children}</h3>
  );
}

function CodeBlock({ children, className = "" }) {
  return (
    <div className={`bg-slate-950 border border-slate-800 p-3 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl font-mono text-[11px] sm:text-xs lg:text-sm overflow-x-auto leading-5 sm:leading-6 lg:leading-7 ${className}`}>
      {children}
    </div>
  );
}

function NoteBox({ children }) {
  return (
    <div className="bg-yellow-500/8 border border-yellow-500/60 p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl mb-3 sm:mb-5">
      {children}
    </div>
  );
}

function TipBox({ children }) {
  return (
    <div className="bg-cyan-500/8 border border-cyan-500/60 p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl">
      {children}
    </div>
  );
}

function Formula({ children }) {
  return (
    <div className="bg-slate-950 border border-slate-700 p-3 sm:p-4 rounded-lg sm:rounded-xl font-mono text-green-400 text-[11px] sm:text-xs lg:text-sm overflow-x-auto leading-5 sm:leading-6">
      {children}
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-1.5 sm:space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 sm:gap-3 text-slate-300 text-xs sm:text-sm lg:text-base leading-5 sm:leading-6 lg:leading-7">
          <span className="text-cyan-400 mt-1 shrink-0">▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({ children, id }) {
  return (
    <div id={id} className="bg-slate-900/70 border border-slate-800/60 p-4 sm:p-5 lg:p-7 rounded-2xl lg:rounded-3xl mb-4 sm:mb-6 lg:mb-8 scroll-mt-20">
      {children}
    </div>
  );
}

function Badge({ children, color = "cyan" }) {
  const colors = {
    cyan:   "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    yellow: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    green:  "bg-green-500/15 text-green-400 border-green-500/30",
    red:    "bg-red-500/15 text-red-400 border-red-500/30",
  };
  return (
    <span className={`text-xs font-mono font-semibold px-2 py-0.5 rounded border ${colors[color]}`}>
      {children}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   QUIZ
═══════════════════════════════════════════════════════════ */
const questions = [
  { question: "What is the time complexity of accessing the i-th element of an array?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: "O(1)", explanation: "Arrays use direct index → address calculation, so any element is reachable in constant time regardless of array size." },
  { question: "Arrays store elements in which type of memory locations?", options: ["Random Memory", "Contiguous Memory", "Virtual Memory", "Fragmented Memory"], answer: "Contiguous Memory", explanation: "Contiguous allocation is what makes index-based O(1) access possible — each element is at a fixed offset from the base address." },
  { question: "Worst-case time complexity of inserting at the beginning of an array of size n?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: "O(n)", explanation: "All n existing elements must shift one position to the right to make room at index 0." },
  { question: "Worst-case time complexity of deleting an element from the middle of an array?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: "O(n)", explanation: "After removal, all elements after the deleted position must shift left — up to n/2 shifts on average, O(n) worst case." },
  { question: "Which data structure provides direct access to elements using an index?", options: ["Stack", "Queue", "Array", "Linked List"], answer: "Array", explanation: "Arrays are the only structure here with O(1) random access via an integer index." },
  { question: "What is the address formula for A[i] in a one-dimensional array?", options: ["Base + i × Size", "Base + (i − LB) × Size", "Base × i", "Base + Size"], answer: "Base + (i − LB) × Size", explanation: "We subtract the lower bound (LB) to get the offset from the start, then multiply by element size." },
  { question: "Which searching technique requires the array to be sorted?", options: ["Linear Search", "Sequential Search", "Binary Search", "Hash Search"], answer: "Binary Search", explanation: "Binary search repeatedly halves the search space by comparing the middle element — only valid on sorted data." },
  { question: "Which array operation is generally the fastest?", options: ["Insertion", "Deletion", "Traversal", "Access"], answer: "Access", explanation: "Access is O(1) — the fastest possible time complexity." },
  { question: "Which of the following is NOT a disadvantage of arrays?", options: ["Fixed Size", "Costly Insertion", "Random Access", "Costly Deletion"], answer: "Random Access", explanation: "Random access in O(1) is an advantage of arrays, not a disadvantage." },
  { question: "What is the space complexity of an array containing n elements?", options: ["O(1)", "O(log n)", "O(n)", "O(n²)"], answer: "O(n)", explanation: "An array of n elements occupies memory proportional to n." },
];

function Quiz() {
  const [current, setCurrent]   = useState(0);
  const [score, setScore]       = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone]         = useState(false);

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

  const restart = () => { setCurrent(0); setScore(0); setSelected(null); setDone(false); };

  if (done) {
    const pct   = Math.round((score / questions.length) * 100);
    const color = pct >= 80 ? "text-green-400" : pct >= 50 ? "text-yellow-400" : "text-red-400";
    const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖";
    return (
      <div className="text-center py-4 sm:py-6 lg:py-8">
        <div className="text-4xl sm:text-5xl lg:text-6xl mb-2 sm:mb-4">{emoji}</div>
        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2">Quiz Complete!</h3>
        <p className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-2 ${color}`}>{pct}%</p>
        <p className="text-slate-400 mb-4 sm:mb-6 lg:mb-8 text-sm sm:text-base lg:text-lg">{score} / {questions.length} correct</p>
        {pct < 80 && (
          <p className="text-slate-300 mb-6 text-sm max-w-md mx-auto">
            Review the sections above and try again — aim for 80%+!
          </p>
        )}
        <button
          onClick={restart}
          className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-8 py-3 rounded-xl font-bold text-lg transition-all"
        >
          Restart Quiz
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center gap-2 sm:gap-4 mb-4 sm:mb-6">
        <div className="flex-1 bg-slate-800 rounded-full h-2">
          <div
            className="bg-cyan-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(current / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-400 text-sm whitespace-nowrap font-mono">{current + 1} / {questions.length}</span>
      </div>

      <p className="text-xs text-cyan-400 font-bold mb-2 tracking-widest uppercase">Question {current + 1}</p>
      <h3 className="text-sm sm:text-base lg:text-lg text-white mb-3 sm:mb-5 leading-5 sm:leading-6 lg:leading-8 font-medium">{q.question}</h3>

      {/* Options — 2 col on large screens */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-3 sm:mb-4">
        {q.options.map((opt, i) => {
          let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
          if (selected) {
            if (opt === q.answer)    style = "bg-green-500/20 border border-green-500 text-green-300";
            else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
            else style = "bg-slate-800 border border-transparent text-slate-500 opacity-50";
          }
          return (
            <button
              key={i}
              onClick={() => choose(opt)}
              className={`p-2.5 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[11px] sm:text-xs lg:text-sm font-medium min-h-[52px] sm:min-h-[58px] ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}
            >
              <span className="text-slate-500 mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>
              {opt}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="bg-slate-950 border border-slate-700 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-3 sm:mb-5">
          <p className="text-xs sm:text-sm text-slate-300 leading-5 sm:leading-6">
            <span className={`font-bold mr-2 ${selected === q.answer ? "text-green-400" : "text-red-400"}`}>
              {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
            </span>
            {q.explanation}
          </p>
        </div>
      )}

      {selected && (
        <button
          onClick={next}
          className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-6 py-2.5 rounded-xl font-bold transition-all"
        >
          {current + 1 < questions.length ? "Next Question →" : "See Results"}
        </button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════════════ */
function Arrays() {
  
  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <Navbar />

      <div className={`${WRAP} py-6 sm:py-8 lg:py-12 xl:py-14`}>

        {/* ── HERO ── */}
        <div className="mb-6 sm:mb-8 lg:mb-12 border-b border-slate-800 pb-6 sm:pb-8 lg:pb-12">
          <p className="text-cyan-500 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-2 sm:mb-3 font-mono">
            Data Structures · Linear
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-3 sm:mb-4 lg:mb-5 leading-tight">
            Arrays
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-slate-400 leading-6 sm:leading-7 lg:leading-8 max-w-3xl mb-5 sm:mb-6 lg:mb-8">
            Arrays are linear data structures that store multiple elements of the same data type in{" "}
            <span className="text-cyan-400 font-semibold">contiguous memory locations</span>,
            enabling O(1) direct access by index.
          </p>

          {/* Quick complexity chips */}
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {[
              ["Access", "O(1)", "cyan"],
              ["Search (Linear)", "O(n)", "yellow"],
              ["Search (Binary)", "O(log n)", "green"],
              ["Insert / Delete", "O(n)", "red"],
              ["Space", "O(n)", "cyan"],
            ].map(([op, tc, c]) => (
              <div key={op} className="bg-slate-900 border border-slate-700 rounded-lg sm:rounded-xl px-2.5 sm:px-4 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2">
                <span className="text-slate-400 text-xs">{op}</span>
                <Badge color={c}>{tc}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* ── DEFINITION ── */}
        <Section id="definition">
          <SectionTitle>Definition</SectionTitle>
          <p className="text-xs sm:text-sm lg:text-base text-slate-300 leading-5 sm:leading-6 lg:leading-8">
            An array is a collection of elements stored at contiguous memory locations. Each element can be
            accessed directly using its index, making it one of the most fundamental and efficient data
            structures in computer science.
          </p>
        </Section>

        {/* ── VISUALIZERS ── */}
        <div className="mb-0">
          <ArrayVisualizer />
        </div>

        <div className="mt-0 mb-4 sm:mb-6 lg:mb-8">
          <TraversalVisualizer />
        </div>

        {/* ── CHARACTERISTICS ── */}
        <Section id="characteristics">
          <SectionTitle>Characteristics</SectionTitle>
          <BulletList items={[
            "Fixed Size — size is determined at declaration time",
            "Homogeneous — all elements must be the same data type",
            "Contiguous Memory Allocation — elements stored back-to-back",
            "Random Access Using Index — O(1) access time",
            "Efficient Traversal — excellent cache performance (spatial locality)",
          ]} />
        </Section>

        {/* ── ADVANTAGES & DISADVANTAGES ── */}
        <Section id="adv-disadv">
          <SectionTitle>Advantages &amp; Disadvantages</SectionTitle>
          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
            <div className="bg-green-500/8 border border-green-600/50 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 lg:p-6">
              <h3 className="text-lg font-bold text-green-400 mb-4">✅ Advantages</h3>
              <ul className="space-y-2">
                {["Fast Access — O(1)", "Easy Traversal", "Memory Efficient (no pointer overhead)", "Good Cache Performance (spatial locality)"].map(t => (
                  <li key={t} className="flex items-start gap-2 text-slate-300 text-sm">
                    <span className="text-green-400 mt-0.5 shrink-0">▸</span>{t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-red-500/8 border border-red-600/50 rounded-xl sm:rounded-2xl p-3.5 sm:p-5 lg:p-6">
              <h3 className="text-lg font-bold text-red-400 mb-4">❌ Disadvantages</h3>
              <ul className="space-y-2">
                {["Fixed Size (static arrays)", "Costly Insertion — O(n) shifting", "Costly Deletion — O(n) shifting", "Memory Wastage if under-utilized"].map(t => (
                  <li key={t} className="flex items-start gap-2 text-slate-300 text-sm">
                    <span className="text-red-400 mt-0.5 shrink-0">▸</span>{t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* ── TYPES ── */}
        <Section id="types">
          <SectionTitle>Types of Arrays</SectionTitle>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            {[
              { type: "1D Array",        eg: "int arr[10]",           desc: "Single row of elements" },
              { type: "2D Array",        eg: "int mat[3][4]",         desc: "Matrix of rows × cols" },
              { type: "3D Array",        eg: "int cube[2][3][4]",     desc: "Layers × rows × cols" },
              { type: "Dynamic Array",   eg: "vector<int> v",         desc: "Resizable, amortized O(1) push" },
            ].map(({ type, eg, desc }) => (
              <div key={type} className="bg-slate-800/60 border border-slate-700/50 rounded-xl sm:rounded-2xl p-3 sm:p-5">
                <p className="text-white font-bold mb-1">{type}</p>
                <p className="font-mono text-cyan-400 text-xs mb-2">{eg}</p>
                <p className="text-slate-400 text-xs leading-5">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 1D ADDRESS CALCULATION ── */}
        <Section id="1d">
          <SectionTitle>1D Array — Address Calculation</SectionTitle>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-3 sm:mb-5 leading-5 sm:leading-6 lg:leading-8">
            To find the memory address of any element, we use the formula below.
            Each element occupies <code className="text-cyan-400 bg-slate-800 px-1.5 py-0.5 rounded">w</code> bytes,
            and elements are stored consecutively from the base address.
          </p>

          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 mb-3 sm:mb-5">
            <Card>
              <CardTitle>Important Terms</CardTitle>
              <div className="space-y-2">
                {[
                  ["BA", "Base Address (address of first element)"],
                  ["i",  "Index of the target element"],
                  ["LB", "Lower Bound (0 in C/C++/Java)"],
                  ["w",  "Size of one element in bytes"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-start gap-3 text-sm">
                    <code className="text-cyan-400 font-bold w-8 shrink-0">{k}</code>
                    <span className="text-slate-300">— {v}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <CardTitle>Formula</CardTitle>
              <Formula>LOC(A[i]) = BA + (i − LB) × w</Formula>
              <div className="mt-4">
                <p className="text-xs text-slate-500 mb-2">Example: A[0...9], BA=1000, LB=0, w=4 → Find A[5]</p>
                <CodeBlock className="text-green-400 text-xs">
{`LOC(A[5]) = 1000 + (5 − 0) × 4
          = 1000 + 20
          = 1020`}
                </CodeBlock>
              </div>
            </Card>
          </div>
        </Section>

        {/* ── ROW vs COLUMN MAJOR ── */}
        <Section id="row-col">
          <SectionTitle>Row Major vs Column Major Order</SectionTitle>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
            A 2D array is stored in memory as a flat linear sequence. The storage order determines which formula we use.
          </p>

          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
            {/* Row Major */}
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-cyan-300 mb-1">Row Major</h3>
              <p className="text-slate-400 text-xs mb-4 leading-5">Stored row by row — entire first row, then second row, etc.</p>
              <div className="grid grid-cols-3 gap-1.5 w-fit mb-4">
                {[1,2,3,4,5,6,7,8,9].map((n) => (
                  <div key={n} className="bg-cyan-600/80 text-black w-9 h-9 flex items-center justify-center rounded-lg font-bold text-sm">{n}</div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1 text-yellow-300 font-bold text-xs font-mono">
                {[1,2,3,4,5,6,7,8,9].map((n, i) => <span key={n}>{n}{i < 8 ? "→" : ""} </span>)}
              </div>
              <p className="text-slate-500 text-xs mt-3">Used in: C, C++, Java, Python</p>
            </div>

            {/* Column Major */}
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-cyan-300 mb-1">Column Major</h3>
              <p className="text-slate-400 text-xs mb-4 leading-5">Stored column by column — entire first column, then second, etc.</p>
              <div className="grid grid-cols-3 gap-1.5 w-fit mb-4">
                {[1,2,3,4,5,6,7,8,9].map((n) => (
                  <div key={n} className="bg-purple-600/80 text-white w-9 h-9 flex items-center justify-center rounded-lg font-bold text-sm">{n}</div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1 text-yellow-300 font-bold text-xs font-mono">
                {[1,4,7,2,5,8,3,6,9].map((n, i) => <span key={i}>{n}{i < 8 ? "→" : ""} </span>)}
              </div>
              <p className="text-slate-500 text-xs mt-3">Used in: FORTRAN, MATLAB</p>
            </div>
          </div>
        </Section>

        {/* ── 2D ROW MAJOR ── */}
        <Section id="2d-row">
          <SectionTitle>2D Array — Row Major Address Calculation</SectionTitle>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-3 sm:mb-5 leading-5 sm:leading-6 lg:leading-8">
            In Row Major, the number of columns <span className="text-cyan-400 font-bold">n2</span> is used
            because we skip entire rows to reach the correct row.
          </p>

          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 mb-3 sm:mb-5">
            <Card>
              <CardTitle>Array Notation</CardTitle>
              <CodeBlock className="text-yellow-300 mb-3">A[L1:U1 , L2:U2]</CodeBlock>
              <div className="space-y-1 text-sm text-slate-300">
                <p><span className="text-cyan-400 font-bold">n1</span> = U1 − L1 + 1 &nbsp;(Rows)</p>
                <p><span className="text-cyan-400 font-bold">n2</span> = U2 − L2 + 1 &nbsp;(Columns)</p>
              </div>
            </Card>
            <Card>
              <CardTitle>Formula</CardTitle>
              <Formula>LOC(A[i,j]) = BA + w × [ (i − L1) × n2 + (j − L2) ]</Formula>
            </Card>
          </div>

          <NoteBox>
            <p className="text-yellow-300 font-semibold text-sm">📝 If lower bounds not given, assume L1 = 0, L2 = 0</p>
          </NoteBox>

          <Card>
            <CardTitle>Example — A[1:3, 1:4], BA=1000, w=2 → Find A[2,3]</CardTitle>
            <CodeBlock className="text-green-400">
{`n1 = 3−1+1 = 3   |   n2 = 4−1+1 = 4

LOC(A[2,3]) = 1000 + 2 × [ (2−1) × 4 + (3−1) ]
            = 1000 + 2 × [ 4 + 2 ]
            = 1000 + 12
            = 1012`}
            </CodeBlock>
          </Card>

          <TipBox>
            <p className="text-cyan-300 font-bold text-sm mb-1">💡 AKTU / GATE Tip</p>
            <p className="text-slate-300 text-sm">
              Row Major uses <strong>n2</strong> (columns) — rows are stored sequentially,
              so to reach row i you skip i × n2 elements.
            </p>
          </TipBox>
        </Section>

        {/* ── 2D COLUMN MAJOR ── */}
        <Section id="2d-col">
          <SectionTitle>2D Array — Column Major Address Calculation</SectionTitle>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-3 sm:mb-5 leading-5 sm:leading-6 lg:leading-8">
            In Column Major, the number of rows <span className="text-cyan-400 font-bold">n1</span> is used
            because we skip entire columns to reach the correct column.
          </p>

          <NoteBox>
            <p className="text-yellow-300 font-semibold text-sm">📝 If lower bounds not given, assume L1 = 0, L2 = 0</p>
          </NoteBox>

          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 mb-3 sm:mb-5">
            <Card>
              <CardTitle>Formula</CardTitle>
              <Formula>LOC(A[i,j]) = BA + w × [ (j − L2) × n1 + (i − L1) ]</Formula>
            </Card>
            <Card>
              <CardTitle>Example — A[1:3, 1:4], BA=1000, w=2 → Find A[2,3]</CardTitle>
              <CodeBlock className="text-green-400">
{`n1 = 3   |   n2 = 4

LOC(A[2,3]) = 1000 + 2 × [ (3−1) × 3 + (2−1) ]
            = 1000 + 2 × [ 6 + 1 ]
            = 1000 + 14
            = 1014`}
              </CodeBlock>
            </Card>
          </div>

          <TipBox>
            <p className="text-cyan-300 font-bold text-sm mb-1">💡 AKTU / GATE Tip</p>
            <p className="text-slate-300 text-sm">
              Column Major uses <strong>n1</strong> (rows) — columns are stored sequentially,
              so to reach column j you skip j × n1 elements.
            </p>
          </TipBox>
        </Section>

        {/* ── 3D ROW MAJOR ── */}
        <Section id="3d-row">
          <SectionTitle>3D Array — Row Major Address Calculation</SectionTitle>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-3 sm:mb-5 leading-5 sm:leading-6 lg:leading-8">
            A 3D array is stored layer → row → column. Think of it as multiple 2D matrices stacked together.
          </p>

          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 mb-3 sm:mb-5">
            <Card>
              <CardTitle>Array Notation</CardTitle>
              <CodeBlock className="text-yellow-300 mb-3">A[L1:U1 , L2:U2 , L3:U3]</CodeBlock>
              <div className="space-y-1 text-sm text-slate-300">
                <p><span className="text-cyan-400 font-bold">n1</span> = U1−L1+1 &nbsp;(Layers)</p>
                <p><span className="text-cyan-400 font-bold">n2</span> = U2−L2+1 &nbsp;(Rows per layer)</p>
                <p><span className="text-cyan-400 font-bold">n3</span> = U3−L3+1 &nbsp;(Columns)</p>
              </div>
            </Card>
            <Card>
              <CardTitle>Formula</CardTitle>
              <Formula>LOC(A[i,j,k]) = BA + w × [ (i−L1)×n2×n3 + (j−L2)×n3 + (k−L3) ]</Formula>
            </Card>
          </div>

          <NoteBox>
            <p className="text-yellow-300 font-semibold text-sm">📝 If lower bounds not given, assume L1 = L2 = L3 = 0</p>
          </NoteBox>

          <Card>
            <CardTitle>Example — A[0:1, 0:2, 0:3], BA=1000, w=2 → Find A[1,2,3]</CardTitle>
            <CodeBlock className="text-green-400">
{`n1=2   n2=3   n3=4

LOC(A[1,2,3]) = 1000 + 2 × [ (1−0)×3×4 + (2−0)×4 + (3−0) ]
              = 1000 + 2 × [ 12 + 8 + 3 ]
              = 1000 + 2 × 23
              = 1046`}
            </CodeBlock>
          </Card>
        </Section>

        {/* ── 3D COLUMN MAJOR ── */}
        <Section id="3d-col">
          <SectionTitle>3D Array — Column Major Address Calculation</SectionTitle>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-3 sm:mb-5 leading-5 sm:leading-6 lg:leading-8">
            In Column Major, traversal order reverses: column → row → layer.
          </p>

          <NoteBox>
            <p className="text-yellow-300 font-semibold text-sm">📝 If lower bounds not given, assume L1 = L2 = L3 = 0</p>
          </NoteBox>

          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 mb-3 sm:mb-5">
            <Card>
              <CardTitle>Formula</CardTitle>
              <Formula>LOC(A[i,j,k]) = BA + w × [ (k−L3)×n1×n2 + (j−L2)×n1 + (i−L1) ]</Formula>
            </Card>
            <Card>
              <CardTitle>Example — A[0:1, 0:2, 0:3], BA=1000, w=2 → Find A[1,2,3]</CardTitle>
              <CodeBlock className="text-green-400">
{`n1=2   n2=3   n3=4

LOC(A[1,2,3]) = 1000 + 2 × [ (3−0)×2×3 + (2−0)×2 + (1−0) ]
              = 1000 + 2 × [ 18 + 4 + 1 ]
              = 1000 + 2 × 23
              = 1046`}
              </CodeBlock>
            </Card>
          </div>

          <TipBox>
            <p className="text-cyan-300 font-bold text-sm mb-2">💡 3D Column Major — Quick Pattern</p>
            <div className="space-y-1 text-sm text-slate-300">
              <p><code className="text-cyan-300">k</code> multiplies <strong>n1 × n2</strong></p>
              <p><code className="text-cyan-300">j</code> multiplies <strong>n1</strong></p>
              <p><code className="text-cyan-300">i</code> multiplies <strong>1</strong></p>
            </div>
          </TipBox>
        </Section>

        {/* ── 4D ARRAY ── */}
        <Section id="4d">
          <SectionTitle>4D Array — Address Calculation</SectionTitle>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-3 sm:mb-5 leading-5 sm:leading-6 lg:leading-8">
            Represented as <code className="text-yellow-300 bg-slate-800 px-2 py-0.5 rounded text-sm">A[L1:U1, L2:U2, L3:U3, L4:U4]</code>.
            The pattern extends naturally from 3D.
          </p>

          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 mb-3 sm:mb-5">
            <Card>
              <CardTitle>4D Row Major Formula</CardTitle>
              <Formula>LOC(A[i,j,k,l]) = BA + w × [ (i−L1)×n2×n3×n4 + (j−L2)×n3×n4 + (k−L3)×n4 + (l−L4) ]</Formula>
            </Card>
            <Card>
              <CardTitle>4D Column Major Formula</CardTitle>
              <Formula>LOC(A[i,j,k,l]) = BA + w × [ (l−L4)×n1×n2×n3 + (k−L3)×n1×n2 + (j−L2)×n1 + (i−L1) ]</Formula>
            </Card>
          </div>

          <TipBox>
            <p className="text-cyan-300 font-bold text-sm mb-3">💡 Quick Memory Trick — Leading Multiplier</p>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <p className="text-cyan-300 font-semibold text-xs mb-2 uppercase tracking-wide">Row Major</p>
                <div className="space-y-1 text-sm text-slate-300 font-mono">
                  <p>2D → <span className="text-yellow-300">n2</span></p>
                  <p>3D → <span className="text-yellow-300">n2 × n3</span></p>
                  <p>4D → <span className="text-yellow-300">n2 × n3 × n4</span></p>
                </div>
              </div>
              <div>
                <p className="text-cyan-300 font-semibold text-xs mb-2 uppercase tracking-wide">Column Major (reverse)</p>
                <div className="space-y-1 text-sm text-slate-300 font-mono">
                  <p>2D → <span className="text-yellow-300">n1</span></p>
                  <p>3D → <span className="text-yellow-300">n1 × n2</span></p>
                  <p>4D → <span className="text-yellow-300">n1 × n2 × n3</span></p>
                </div>
              </div>
            </div>
          </TipBox>
        </Section>

        {/* ── SPARSE MATRIX ── */}
        <Section id="sparse">
          <SectionTitle>Sparse Matrix</SectionTitle>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-3 sm:mb-5 leading-5 sm:leading-6 lg:leading-8">
            A matrix where most elements are zero. Instead of storing all <em>m×n</em> elements,
            we store only the non-zero ones to save memory and computation time.
          </p>

          <NoteBox>
            <p className="text-yellow-400 font-bold mb-1">What is a Sparse Matrix?</p>
            <p className="text-slate-300 text-sm mb-1">A matrix is considered sparse when most of its elements are zero.</p>
            <p className="text-yellow-300 font-semibold text-sm">Rule of thumb: zeros &gt; 2/3 of total elements → Sparse Matrix</p>
          </NoteBox>

          {/* Visual matrix + triplet side-by-side */}
          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 mb-3 sm:mb-5">
            <Card>
              <CardTitle>Example: 5×5 Sparse Matrix</CardTitle>
              <div className="overflow-x-auto flex justify-center mb-4">
                <table className="border-collapse">
                  <tbody>
                    {[[3,0,0,5,0],[0,0,2,0,0],[0,4,0,0,0],[0,0,0,7,0],[0,0,1,0,6]].map((row, i) => (
                      <tr key={i}>
                        {row.map((val, j) => (
                          <td
                            key={j}
                            className={`w-11 h-11 text-center border text-sm font-mono font-bold ${
                              val !== 0
                                ? "bg-blue-900/60 text-cyan-300 border-cyan-800"
                                : "bg-slate-900 text-slate-700 border-slate-700"
                            }`}
                          >{val}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex justify-center gap-4 text-xs">
                <span className="text-slate-400">Total: <strong className="text-white">25</strong></span>
                <span className="text-cyan-400">Non-zero: <strong>7</strong></span>
                <span className="text-slate-500">Zero: <strong>18</strong> (72% → Sparse ✓)</span>
              </div>
            </Card>

            <Card>
              <CardTitle>Triplet (Array) Representation</CardTitle>
              <p className="text-slate-400 text-xs mb-3 leading-5">
                Store only non-zero elements as <span className="text-cyan-400">(row, col, value)</span> triples.
                First row = matrix dimensions + count.
              </p>
              <pre className="bg-slate-950 p-3 sm:p-4 rounded-lg sm:rounded-xl overflow-x-auto text-green-400 text-[10px] sm:text-xs leading-5 sm:leading-6">
{`int sparse[8][3] = {
  { 5, 5, 7 }, // 5×5, 7 non-zero
  { 0, 0, 3 }, // A[0][0] = 3
  { 0, 3, 5 }, // A[0][3] = 5
  { 1, 2, 2 }, // A[1][2] = 2
  { 2, 1, 4 }, // A[2][1] = 4
  { 3, 3, 7 }, // A[3][3] = 7
  { 4, 2, 1 }, // A[4][2] = 1
  { 4, 4, 6 }  // A[4][4] = 6
};`}
              </pre>
            </Card>
          </div>

          {/* C code for sparse — two column */}
          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5 mb-3 sm:mb-5">
            <Card>
              <CardTitle>C Code — Triplet Array</CardTitle>
              <pre className="bg-slate-950 p-3 sm:p-4 rounded-lg sm:rounded-xl overflow-x-auto text-green-400 text-[10px] sm:text-xs leading-5 sm:leading-6">
{`#include <stdio.h>
int main() {
  int mat[5][5] = {
    {3,0,0,5,0},{0,0,2,0,0},
    {0,4,0,0,0},{0,0,0,7,0},
    {0,0,1,0,6}
  };
  int sparse[25][3], k = 1;
  sparse[0][0] = 5;
  sparse[0][1] = 5;
  for (int i = 0; i < 5; i++)
    for (int j = 0; j < 5; j++)
      if (mat[i][j] != 0) {
        sparse[k][0] = i;
        sparse[k][1] = j;
        sparse[k][2] = mat[i][j];
        k++;
      }
  sparse[0][2] = k - 1;
  for (int i = 0; i < k; i++)
    printf("%d %d %d\n",
      sparse[i][0],sparse[i][1],
      sparse[i][2]);
  return 0;
}`}
              </pre>
            </Card>

            <Card>
              <CardTitle>C Code — Linked List Representation</CardTitle>
              <pre className="bg-slate-950 p-3 sm:p-4 rounded-lg sm:rounded-xl overflow-x-auto text-green-400 text-[10px] sm:text-xs leading-5 sm:leading-6">
{`struct Node {
  int row, col, value;
  struct Node* next;
};

struct Node* createNode(int r,int c,int v){
  struct Node* n = malloc(sizeof(*n));
  n->row=r; n->col=c; n->value=v;
  n->next=NULL; return n;
}

// Build list from mat[5][5]:
struct Node *head=NULL, *tail=NULL;
for(int i=0;i<5;i++)
  for(int j=0;j<5;j++)
    if(mat[i][j]!=0){
      struct Node* nd=createNode(i,j,mat[i][j]);
      if(!head) head=tail=nd;
      else { tail->next=nd; tail=nd; }
    }`}
              </pre>
            </Card>
          </div>

          {/* LL visual */}
          <Card>
            <CardTitle>Linked List — Visual Chain</CardTitle>

            <div className="w-full overflow-hidden mb-3 sm:mb-4">
              <div className="flex items-center justify-center gap-[2px] sm:gap-1 lg:gap-2 w-full">
                <span className="text-cyan-400 text-[7px] sm:text-[9px] lg:text-xs font-bold shrink-0">
                  HEAD
                </span>

                <span className="text-slate-600 text-[8px] sm:text-[10px] lg:text-sm shrink-0">
                  →
                </span>

                {[
                  ["0,0", "3"],
                  ["0,3", "5"],
                  ["1,2", "2"],
                  ["2,1", "4"],
                  ["...", "..."],
                ].map(([rc, v], i, arr) => (
                  <div
                    key={i}
                    className="flex items-center gap-[2px] sm:gap-1 lg:gap-2 min-w-0"
                  >
                    <div
                      className="
                        w-[36px] h-[40px]
                        sm:w-[46px] sm:h-[48px]
                        lg:w-[64px] lg:h-[58px]
                        bg-slate-900
                        border border-slate-600
                        rounded-md sm:rounded-lg lg:rounded-xl
                        flex flex-col items-center justify-center
                        text-center
                        shrink
                      "
                    >
                      <div className="text-cyan-400 text-[6px] sm:text-[8px] lg:text-xs font-mono whitespace-nowrap">
                        [{rc}]
                      </div>

                      <div className="text-green-400 text-[8px] sm:text-[10px] lg:text-sm font-bold font-mono">
                        {v}
                      </div>
                    </div>

                    {i < arr.length - 1 && (
                      <span className="text-slate-600 text-[8px] sm:text-[10px] lg:text-sm shrink-0">
                        →
                      </span>
                    )}
                  </div>
                ))}

                <span className="text-slate-600 text-[8px] sm:text-[10px] lg:text-sm shrink-0">
                  →
                </span>

                <span className="text-slate-400 font-mono text-[6px] sm:text-[8px] lg:text-xs shrink-0">
                  NULL
                </span>
              </div>
            </div>
          </Card>

          {/* Comparison table */}
          <Card>
            <CardTitle>Array vs Linked List — Comparison</CardTitle>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-950">
                    <th className="text-left p-3 text-cyan-400 border-b border-slate-700">Feature</th>
                    <th className="text-center p-3 text-yellow-400 border-b border-slate-700">Array (Triplet)</th>
                    <th className="text-center p-3 text-green-400 border-b border-slate-700">Linked List</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Memory",     "Fixed — pre-allocated",       "Dynamic — allocated per node"],
                    ["Insertion",  "O(n) — shifting required",    "O(1) — append to tail"],
                    ["Deletion",   "O(n) — shifting required",    "O(n) — find the node"],
                    ["Access",     "O(1) — direct index",         "O(n) — traverse list"],
                    ["Extra Space","None (data only)",             "Pointer per node"],
                    ["Complexity", "Simple to implement",         "Moderate"],
                  ].map(([f, a, l], i) => (
                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-700/20 transition-colors">
                      <td className="p-3 text-slate-300 font-semibold">{f}</td>
                      <td className="p-3 text-center text-yellow-300 text-xs">{a}</td>
                      <td className="p-3 text-center text-green-400 text-xs">{l}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <TipBox>
            <p className="text-cyan-300 font-bold text-sm mb-2">💡 AKTU / GATE Tip — Sparse Matrix</p>
            <ul className="space-y-1.5">
              {[
                "Sparse when zeros > 2/3 of total elements",
                "Triplet array uses exactly (nz + 1) × 3 integers",
                "Linked list uses nz nodes with 4 fields each (row, col, val, next)",
                "Array is better for static data; linked list for frequent insert/delete",
              ].map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                  <span className="text-cyan-400 shrink-0 mt-0.5">▸</span>{t}
                </li>
              ))}
            </ul>
          </TipBox>
        </Section>

        {/* ── BASIC OPERATIONS ── */}
        <Section id="operations">
          <SectionTitle>Basic Operations — Complexity</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { op: "Traversal",       tc: "O(n)",      desc: "Visit every element once" },
              { op: "Access",          tc: "O(1)",      desc: "Direct index-based read/write" },
              { op: "Search (Linear)", tc: "O(n)",      desc: "Scan each element sequentially" },
              { op: "Search (Binary)", tc: "O(log n)",  desc: "Requires sorted array" },
              { op: "Insertion",       tc: "O(n)",      desc: "Shift elements to make room" },
              { op: "Deletion",        tc: "O(n)",      desc: "Shift elements to fill gap" },
            ].map(({ op, tc, desc }) => (
              <div key={op} className="bg-slate-800/60 border border-slate-700/50 rounded-xl sm:rounded-2xl p-3 sm:p-5">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white font-bold text-sm">{op}</h4>
                  <span className="text-cyan-400 font-mono text-xs bg-slate-900 border border-slate-700 px-2 py-0.5 rounded">{tc}</span>
                </div>
                <p className="text-slate-400 text-xs leading-5">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── TRAVERSAL CODE ── */}
        <Section id="code">
          <SectionTitle>Array Code (C++)</SectionTitle>
          <div className="grid md:grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
            <Card>
              <CardTitle>Traversal &amp; Access</CardTitle>
              <pre className="bg-slate-950 p-3 sm:p-4 rounded-lg sm:rounded-xl overflow-x-auto text-green-400 text-[10px] sm:text-xs leading-5 sm:leading-6">
{`#include <iostream>
using namespace std;

int main() {
  int arr[5] = {10, 20, 30, 40, 50};

  // Traversal — O(n)
  cout << "Elements: ";
  for (int i = 0; i < 5; i++)
    cout << arr[i] << " ";
  cout << endl;

  // Access — O(1)
  cout << "Index 2: " << arr[2] << endl;

  return 0;
}`}
              </pre>
            </Card>
            <Card>
              <CardTitle>Insertion &amp; Deletion</CardTitle>
              <pre className="bg-slate-950 p-3 sm:p-4 rounded-lg sm:rounded-xl overflow-x-auto text-green-400 text-[10px] sm:text-xs leading-5 sm:leading-6">
{`// Insert at position pos — O(n)
void insert(int arr[], int &n,
            int pos, int val) {
  for (int i = n; i > pos; i--)
    arr[i] = arr[i-1];  // shift right
  arr[pos] = val;
  n++;
}

// Delete at position pos — O(n)
void deleteAt(int arr[], int &n,
              int pos) {
  for (int i = pos; i < n-1; i++)
    arr[i] = arr[i+1];  // shift left
  n--;
}`}
              </pre>
            </Card>
          </div>
        </Section>

        {/* ── MCQ QUIZ ── */}
        <Section id="quiz">
          <SectionTitle>Array MCQ Quiz</SectionTitle>
          <p className="text-slate-400 text-sm mb-6">
            Test your understanding — {questions.length} questions covering access, formulas, and complexity.
          </p>
          <Quiz />
        </Section>

        {/* ── ALGORITHMS ── */}
        <Section id="algorithms">
          <SectionTitle>Important Array Algorithms</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { name: "Prefix Sum",          use: "Range sum queries in O(1) after O(n) build" },
              { name: "Sliding Window",       use: "Subarray with fixed or variable window" },
              { name: "Two Pointer",          use: "Sorted pair/triplet problems in O(n)" },
              { name: "Kadane's Algorithm",   use: "Maximum subarray sum in O(n)" },
              { name: "Binary Search",        use: "Search in sorted arrays in O(log n)" },
              { name: "Dutch National Flag",  use: "Sort 0s, 1s, 2s in one pass O(n)" },
              { name: "Moore Voting",         use: "Find majority element in O(n) O(1) space" },
              { name: "Hashing",              use: "Frequency count, duplicates, subarrays" },
            ].map(({ name, use }) => (
              <div key={name} className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4">
                <p className="text-white font-semibold text-sm mb-1">{name}</p>
                <p className="text-slate-400 text-xs leading-5">{use}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle>Important Interview Questions</SectionTitle>
          <BulletList items={[
            "Find the Largest Element in an Array",
            "Second Largest Element (one pass)",
            "Reverse an Array In-place",
            "Move All Zeros to End",
            "Two Sum (HashMap approach)",
            "Rotate Array by K Positions (three reversal trick)",
            "Maximum Subarray — Kadane's Algorithm",
            "Find Majority Element — Moore's Voting",
            "Best Time to Buy and Sell Stock",
            "Trapping Rain Water (two pointer / prefix max)",
          ]} />
        </Section>

        {/* ── LEETCODE ── */}
        <Section id="leetcode">
          <SectionTitle>Recommended LeetCode Problems</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { num: 1,   title: "Two Sum",                          diff: "Easy",   tag: "Hashing" },
              { num: 121, title: "Best Time to Buy & Sell Stock",    diff: "Easy",   tag: "Sliding Window" },
              { num: 53,  title: "Maximum Subarray (Kadane's)",      diff: "Medium", tag: "DP / Greedy" },
              { num: 189, title: "Rotate Array",                     diff: "Medium", tag: "Two Pointer" },
              { num: 238, title: "Product of Array Except Self",     diff: "Medium", tag: "Prefix Product" },
              { num: 75,  title: "Sort Colors (Dutch National Flag)", diff: "Medium", tag: "Two Pointer" },
              { num: 42,  title: "Trapping Rain Water",              diff: "Hard",   tag: "Two Pointer" },
              { num: 41,  title: "First Missing Positive",           diff: "Hard",   tag: "Hashing" },
            ].map(({ num, title, diff, tag }) => (
              <div key={num} className="bg-slate-800/60 border border-slate-700/50 rounded-lg sm:rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-slate-600 font-mono text-xs w-8 shrink-0">#{num}</span>
                  <span className="text-white text-xs sm:text-sm font-medium">{title}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded font-mono">{tag}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                    diff === "Easy"   ? "bg-green-500/20 text-green-400" :
                    diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                       "bg-red-500/20 text-red-400"
                  }`}>{diff}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ── QUICK REVISION ── */}
        <div className="bg-cyan-950/40 border border-cyan-500/40 p-4 sm:p-5 lg:p-7 rounded-2xl lg:rounded-3xl mb-4 sm:mb-6 lg:mb-8">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-400 mb-3 sm:mb-5">⚡ Quick Revision Notes</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-2.5">
            {[
              "Array = Contiguous Memory locations",
              "Access = O(1) — direct index arithmetic",
              "Traversal = O(n)",
              "Insertion/Deletion = O(n) — shifting",
              "Linear Search = O(n) (unsorted)",
              "Binary Search = O(log n) — sorted only",
              "Row Major uses n2 (cols); Column Major uses n1 (rows)",
              "Sparse: zeros > 2/3 of total elements",
              "Build Heap from array = O(n) — NOT O(n log n)",
              "Kadane, Sliding Window, Two Pointer, Prefix Sum = must know",
              "Triplet stores (nz+1)×3 integers",
              "Dynamic array doubles capacity — amortized O(1) push",
            ].map((note, i) => (
              <div key={i} className="flex items-start gap-2 text-slate-300 text-sm">
                <span className="text-cyan-400 mt-0.5 shrink-0">✓</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </div>


      </div>{/* end WRAP */}
    </div>
  );
}

export default Arrays;