import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ArrayVisualizer from "../../components/ArrayVisualizer";
import TraversalVisualizer from "../../components/TraversalVisualizer";
import Navbar from "../../components/Navbar";

/* ── LIGHT THEME SYNTAX HIGHLIGHTING & EDITORIAL CODE ── */

const KW_LIST = "int|void|struct|for|if|else|return|using|namespace|NULL|sizeof|malloc|printf|cout|cin|endl";
const KW = new RegExp(`^(?:${KW_LIST})$`);
const TOKEN_SPLIT = new RegExp(`(#include\\s*<[^>]+>|"[^"]*"|\\b(?:${KW_LIST}|\\d+)\\b)`, "g");

function highlightTokens(text) {
  if (!text) return null;
  return text.split(TOKEN_SPLIT).map((p, i) => {
    if (!p) return null;
    const c = p[0];
    const cls =
      c === "#"
        ? "text-blue-700 font-semibold"
        : c === '"'
        ? "text-emerald-700 font-semibold"
        : /\d/.test(c)
        ? "text-amber-800 font-semibold"
        : KW.test(p)
        ? "text-blue-700 font-semibold"
        : "text-slate-900";
    return <span key={i} className={cls}>{p}</span>;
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
    <div className="w-full py-5 border-t border-slate-200 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between gap-4 pb-3 mb-2">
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
          <span className="text-slate-500 group-hover:text-slate-950 transition-colors text-xs">↗</span>
        </button>
      </div>

      <div className="w-full font-mono text-xs sm:text-[13px] leading-6 select-text overflow-hidden">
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

/* ── LIGHT THEME PRIMITIVES & EDITORIAL HELPERS ── */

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
    <div className={`rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:p-7 shadow-xs ${className}`}>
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

function CalcBlock({ children }) {
  return (
    <pre className="font-mono text-xs sm:text-sm text-emerald-800 font-bold leading-relaxed whitespace-pre-wrap py-2 select-text">
      {children}
    </pre>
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

function Formula({ children }) {
  return (
    <div className="rounded-xl border border-emerald-300 bg-emerald-50/80 p-3.5 sm:p-4 font-mono text-emerald-900 font-bold text-xs sm:text-sm max-w-full overflow-x-auto leading-relaxed shadow-2xs">
      {children}
    </div>
  );
}

function FormulaCard({ title, formula, example, calc }) {
  return (
    <EditorialCard>
      <CardTitle>{title}</CardTitle>
      {formula && <Formula>{formula}</Formula>}
      {calc && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          {example && <p className="text-xs text-slate-700 font-semibold mb-2 font-mono">{example}</p>}
          <CalcBlock>{calc}</CalcBlock>
        </div>
      )}
    </EditorialCard>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-slate-800 text-sm sm:text-base leading-relaxed">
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
  };
  return (
    <span className={`text-[10px] sm:text-xs font-mono font-bold px-2.5 py-0.5 rounded-md border ${colors[color] || colors.cyan}`}>
      {children}
    </span>
  );
}

/* ── PRESERVED CODE SNIPPETS ── */

const CODE_TRIPLET_ARRAY = `#include <stdio.h>

int main() {
  int mat[5][5] = {
    {3,0,0,5,0}, {0,0,2,0,0}, {0,4,0,0,0}, {0,0,0,7,0}, {0,0,1,0,6}
  };
  int sparse[25][3], k = 1;
  sparse[0][0] = 5; sparse[0][1] = 5;

  for (int i = 0; i < 5; i++) {
    for (int j = 0; j < 5; j++) {
      if (mat[i][j] != 0) {
        sparse[k][0] = i;
        sparse[k][1] = j;
        sparse[k][2] = mat[i][j];
        k++;
      }
    }
  }
  sparse[0][2] = k - 1;

  for (int i = 0; i < k; i++) {
    printf("%d %d %d\\n", sparse[i][0], sparse[i][1], sparse[i][2]);
  }
  return 0;
}`;

const CODE_SPARSE_LL = `struct Node {
  int row, col, value;
  struct Node* next;
};

struct Node* createNode(int r, int c, int v) {
  struct Node* n = (struct Node*)malloc(sizeof(struct Node));
  n->row = r; n->col = c; n->value = v; n->next = NULL;
  return n;
}

// Build list from mat[5][5]:
struct Node *head = NULL, *tail = NULL;
for (int i = 0; i < 5; i++) {
  for (int j = 0; j < 5; j++) {
    if (mat[i][j] != 0) {
      struct Node* nd = createNode(i, j, mat[i][j]);
      if (!head) head = tail = nd;
      else { tail->next = nd; tail = nd; }
    }
  }
} `;

const CODE_TRIPLET_STRUCT = `int sparse[8][3] = {
  { 5, 5, 7 }, // 5×5, 7 non-zero
  { 0, 0, 3 }, { 0, 3, 5 }, { 1, 2, 2 },
  { 2, 1, 4 }, { 3, 3, 7 }, { 4, 2, 1 }, { 4, 4, 6 }
};`;

const CODE_CPP_TRAVERSAL = `#include <iostream>
using namespace std;

int main() {
  int arr[5] = {10, 20, 30, 40, 50};

  // Traversal — O(n)
  cout << "Elements: ";
  for (int i = 0; i < 5; i++) cout << arr[i] << " ";
  cout << endl;

  // Access — O(1)
  cout << "Index 2: " << arr[2] << endl;
  return 0;
}`;

const CODE_CPP_INSERT_DELETE = `// Insert at position pos — O(n)
void insert(int arr[], int &n, int pos, int val) {
  for (int i = n; i > pos; i--) arr[i] = arr[i - 1];
  arr[pos] = val;
  n++;
}

// Delete at position pos — O(n)
void deleteAt(int arr[], int &n, int pos) {
  for (int i = pos; i < n - 1; i++) arr[i] = arr[i + 1];
  n--;
}`;

/* ── PRESERVED QUIZ QUESTIONS & COMPONENT ── */

const questions = [
  ["What is the time complexity of accessing the i-th element of an array?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], "O(1)", "Direct index calculation gives O(1) constant time."],
  ["Arrays store elements in which type of memory locations?", ["Random Memory", "Contiguous Memory", "Virtual Memory", "Fragmented Memory"], "Contiguous Memory", "Contiguous allocation enables O(1) random access."],
  ["Worst-case time complexity of inserting at the beginning of an array of size n?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], "O(n)", "All n elements must shift right to make room."],
  ["Worst-case time complexity of deleting an element from the middle of an array?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], "O(n)", "Elements after the deleted position shift left in O(n)."],
  ["Which data structure provides direct access to elements using an index?", ["Stack", "Queue", "Array", "Linked List"], "Array", "Arrays provide direct O(1) index access."],
  ["What is the address formula for A[i] in a one-dimensional array?", ["Base + i × Size", "Base + (i − LB) × Size", "Base × i", "Base + Size"], "Base + (i − LB) × Size", "Subtract LB then multiply by element size."],
  ["Which searching technique requires the array to be sorted?", ["Linear Search", "Sequential Search", "Binary Search", "Hash Search"], "Binary Search", "Binary search requires sorted data."],
  ["Which array operation is generally the fastest?", ["Insertion", "Deletion", "Traversal", "Access"], "Access", "Access is O(1) constant time."],
  ["Which of the following is NOT a disadvantage of arrays?", ["Fixed Size", "Costly Insertion", "Random Access", "Costly Deletion"], "Random Access", "Random access in O(1) is an advantage."],
  ["What is the space complexity of an array containing n elements?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], "O(n)", "Memory scales proportionally with n."],
].map(([question, options, answer, explanation]) => ({ question, options, answer, explanation }));

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [done, setDone] = useState(false);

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

  const restart = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / questions.length) * 100);
    const color = pct >= 80 ? "text-emerald-700" : pct >= 50 ? "text-amber-800" : "text-red-700";
    const emoji = pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖";
    return (
      <div className="text-center py-8 sm:py-10 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="text-4xl sm:text-5xl mb-3">{emoji}</div>
        <SectionMarker>TEST COMPLETE</SectionMarker>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 mb-2">
          Quiz Finished!
        </h3>
        <p className={`text-5xl sm:text-6xl font-extrabold mb-2 ${color}`}>{pct}%</p>
        <p className="text-slate-700 mb-6 text-sm font-mono font-semibold">
          {score} / {questions.length} correct answers
        </p>
        {pct < 80 && (
          <p className="text-slate-700 mb-6 text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-medium">
            Review the sections above and retake the quiz — aim for 80%+ to master Arrays!
          </p>
        )}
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
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-700 text-xs whitespace-nowrap font-mono font-semibold">
          {current + 1} / {questions.length}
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
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 text-xs sm:text-sm font-medium min-h-[50px] ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}
            >
              <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono transition-colors ${badgeStyle}`}>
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
            <span className={`font-bold mr-2 ${selected === q.answer ? "text-emerald-700" : "text-red-700"}`}>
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
            <span>{current + 1 < questions.length ? "Next Question →" : "See Results"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ── CONSTANTS FOR SECTIONS ── */

const JUMP_LINKS = [
  ["Definition", "#definition"],
  ["Visualizers", "#visualizers"],
  ["Characteristics", "#characteristics"],
  ["Pros & Cons", "#adv-disadv"],
  ["Types", "#types"],
  ["1D Memory", "#1d"],
  ["Row vs Col", "#row-col"],
  ["2D Formulas", "#2d-row"],
  ["3D Formulas", "#3d-row"],
  ["4D Formulas", "#4d"],
  ["Sparse Matrix", "#sparse"],
  ["Complexity", "#operations"],
  ["Code", "#code"],
  ["Quiz", "#quiz"],
  ["Algorithms", "#algorithms"],
  ["Interview", "#interview"],
  ["LeetCode", "#leetcode"],
];

const TYPES_DATA = [
  ["1D Array", "int arr[10]", "Single linear sequence of elements indexed from 0 to N-1."],
  ["2D Array", "int mat[3][4]", "Matrix representation arranged in rows and columns."],
  ["3D Array", "int cube[2][3][4]", "Multi-dimensional volume composed of layers, rows, and cols."],
  ["Dynamic Array", "vector<int> v", "Auto-resizing contiguous container with amortized O(1) push."],
];

const OPERATIONS_DATA = [
  ["Traversal", "O(n)", "Visit every array element sequentially."],
  ["Access", "O(1)", "Direct index arithmetic: BA + i × size."],
  ["Search (Linear)", "O(n)", "Scan elements one by one until target is found."],
  ["Search (Binary)", "O(log n)", "Repeatedly halving search space; requires sorted array."],
  ["Insertion", "O(n)", "Shift subsequent elements to make room."],
  ["Deletion", "O(n)", "Shift subsequent elements to fill vacant position."],
];

const ALGORITHMS_DATA = [
  ["Prefix Sum", "Calculate range sum queries in O(1) after O(n) precomputation."],
  ["Sliding Window", "Find optimal subarrays with fixed or dynamically expanding windows."],
  ["Two Pointer", "Solve sorted pair, triplet, or partition problems in linear time."],
  ["Kadane's Algorithm", "Find the maximum subarray sum in a single O(n) pass."],
  ["Binary Search", "Find elements or boundary conditions in sorted arrays in O(log n)."],
  ["Dutch National Flag", "Partition three classes of elements (0s, 1s, 2s) in O(n) one-pass."],
  ["Moore's Voting", "Find majority element (> n/2 occurrences) in O(n) time and O(1) space."],
  ["Hashing Frequency", "Count frequencies, detect duplicates, and evaluate subarray sums."],
];

const INTERVIEW_DATA = [
  [1, "Find the Largest Element in an Array", null],
  [2, "Second Largest Element (one pass)", null],
  [3, "Reverse an Array In-place", null],
  [4, "Move All Zeros to End", "move-zeroes"],
  [5, "Two Sum (HashMap approach)", "two-sum"],
  [6, "Rotate Array by K Positions (three reversal trick)", "rotate-array"],
  [7, "Maximum Subarray — Kadane's Algorithm", "maximum-subarray"],
  [8, "Find Majority Element — Moore's Voting", "majority-element"],
  [9, "Best Time to Buy and Sell Stock", "best-time-to-buy-and-sell-stock"],
  [10, "Trapping Rain Water (two pointer / prefix max)", "trapping-rain-water"],
];

const LEETCODE_DATA = [
  [1, "Two Sum", "Easy", "Hashing", "two-sum"],
  [121, "Best Time to Buy & Sell Stock", "Easy", "Sliding Window", "best-time-to-buy-and-sell-stock"],
  [53, "Maximum Subarray (Kadane's)", "Medium", "DP / Greedy", "maximum-subarray"],
  [189, "Rotate Array", "Medium", "Two Pointer", "rotate-array"],
  [238, "Product of Array Except Self", "Medium", "Prefix Product", "product-of-array-except-self"],
  [75, "Sort Colors (Dutch National Flag)", "Medium", "Two Pointer", "sort-colors"],
  [42, "Trapping Rain Water", "Hard", "Two Pointer", "trapping-rain-water"],
  [41, "First Missing Positive", "Hard", "Hashing", "first-missing-positive"],
];

const REVISION_DATA = [
  "Array = Contiguous Memory locations in RAM",
  "Access = O(1) constant time via index arithmetic",
  "Traversal = O(n) linear scan",
  "Insertion/Deletion = O(n) due to element shifting",
  "Linear Search = O(n) (valid on unsorted arrays)",
  "Binary Search = O(log n) (requires sorted array)",
  "Row Major multiplies row offset by n2 (columns)",
  "Column Major multiplies column offset by n1 (rows)",
  "Sparse: zeros > 2/3 of total elements",
  "Kadane, Sliding Window, Two Pointer, Prefix Sum are core paradigms",
  "Triplet array stores (nz + 1) × 3 integers",
  "Dynamic arrays double capacity on overflow — amortized O(1) append",
];

/* ── MAIN ARRAYS PAGE COMPONENT (LIGHT / WHITE THEME) ── */

function Arrays() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-[#FAFAF9] text-slate-900 selection:bg-blue-600 selection:text-white relative">
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {/* ── HERO / HEADER AREA ── */}
        <header className="w-full pb-10 sm:pb-12 border-b border-slate-200">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
            <SectionMarker>DATA STRUCTURES · LINEAR</SectionMarker>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md border border-slate-300 bg-white text-slate-800">
              TOPIC · 01
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-4">
            Arrays
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-slate-700 leading-relaxed max-w-4xl mb-6">
            Arrays are linear data structures that store multiple elements of the same data type in{" "}
            <span className="text-blue-700 font-bold">contiguous memory locations</span>,
            enabling O(1) direct access by index.
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-2.5 mb-8">
            {[
              ["Access", "O(1)", "cyan"],
              ["Search (Linear)", "O(n)", "yellow"],
              ["Search (Binary)", "O(log n)", "green"],
              ["Insert / Delete", "O(n)", "red"],
              ["Space", "O(n)", "cyan"],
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

          {/* JUMP TO NAVIGATION (NATURALLY WRAPPING, NO HORIZONTAL SCROLLBAR) */}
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

        {/* ── DEFINITION ── */}
        <Section id="definition">
          <SectionTitle marker="FOUNDATION">Definition</SectionTitle>
          <p className="text-sm sm:text-base lg:text-lg text-slate-800 leading-relaxed max-w-5xl">
            An array is a collection of elements stored at contiguous memory locations. Each element can be
            accessed directly using its index, making it one of the most fundamental and efficient data
            structures in computer science.
          </p>
        </Section>

        {/* ── INTERACTIVE VISUALIZERS ── */}
        <Section id="visualizers">
          <SectionTitle marker="INTERACTIVE SIMULATORS">Interactive Array Visualizers</SectionTitle>
          <div className="space-y-6 w-full">
            <ArrayVisualizer />
            <TraversalVisualizer />
          </div>
        </Section>

        {/* ── CHARACTERISTICS ── */}
        <Section id="characteristics">
          <SectionTitle marker="CORE PROPERTIES">Characteristics</SectionTitle>
          <div className="max-w-4xl">
            <BulletList
              items={[
                "Fixed Size — size is determined at declaration time (in static arrays)",
                "Homogeneous — all elements must be of the same data type",
                "Contiguous Memory Allocation — elements are stored back-to-back in RAM",
                "Random Access Using Index — direct address arithmetic yields O(1) access time",
                "Efficient Traversal — excellent CPU cache performance due to spatial locality",
              ]}
            />
          </div>
        </Section>

        {/* ── ADVANTAGES & DISADVANTAGES ── */}
        <Section id="adv-disadv">
          <SectionTitle marker="TRADE-OFF ANALYSIS">Advantages &amp; Disadvantages</SectionTitle>
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/50 p-5 sm:p-6 shadow-2xs">
              <h3 className="text-base sm:text-lg font-bold text-emerald-950 mb-4 flex items-center gap-2 font-mono">
                <span className="text-emerald-700">✓</span> Advantages
              </h3>
              <ul className="space-y-3">
                {[
                  "Fast Access — O(1) constant time random access via index",
                  "Easy Traversal — simple loops iterate through contiguous memory",
                  "Memory Efficient — stores raw data without extra pointer overhead",
                  "Excellent Cache Locality — contiguous storage optimizes CPU prefetching",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-slate-800 text-xs sm:text-sm font-medium">
                    <span className="text-emerald-700 font-bold mt-0.5 shrink-0">▸</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-red-300 bg-red-50/50 p-5 sm:p-6 shadow-2xs">
              <h3 className="text-base sm:text-lg font-bold text-red-950 mb-4 flex items-center gap-2 font-mono">
                <span className="text-red-700">✗</span> Disadvantages
              </h3>
              <ul className="space-y-3">
                {[
                  "Fixed Capacity — static arrays cannot dynamically resize on overflow",
                  "Costly Insertion — O(n) element shifting required to create space",
                  "Costly Deletion — O(n) element shifting required to close the gap",
                  "Potential Memory Wastage — allocated memory remains unused if array is sparse",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5 text-slate-800 text-xs sm:text-sm font-medium">
                    <span className="text-red-700 font-bold mt-0.5 shrink-0">▸</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* ── TYPES OF ARRAYS ── */}
        <Section id="types">
          <SectionTitle marker="CLASSIFICATION">Types of Arrays</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TYPES_DATA.map(([type, eg, desc]) => (
              <EditorialCard key={type}>
                <p className="text-slate-900 font-bold text-sm sm:text-base mb-1">{type}</p>
                <p className="font-mono text-blue-700 font-bold text-xs mb-2.5">{eg}</p>
                <p className="text-slate-700 text-xs font-medium leading-relaxed">{desc}</p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── 1D ADDRESS CALCULATION ── */}
        <Section id="1d">
          <SectionTitle marker="MEMORY LAYOUT">1D Array — Address Calculation</SectionTitle>
          <p className="text-slate-800 text-sm sm:text-base mb-6 leading-relaxed max-w-4xl">
            To locate the physical memory address of any element, direct address arithmetic is used.
            Each element occupies <code className="text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded text-xs font-mono font-semibold">w</code> bytes,
            and elements are stored consecutively starting from the base address.
          </p>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-6">
            <EditorialCard>
              <CardTitle>Important Variables</CardTitle>
              <div className="space-y-3">
                {[
                  ["BA", "Base Address (memory address of first element)"],
                  ["i", "Index of the target element"],
                  ["LB", "Lower Bound (typically 0 in C/C++/Java)"],
                  ["w", "Size of one element in bytes (e.g. 4 for 32-bit int)"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-start gap-3 text-xs sm:text-sm">
                    <code className="text-blue-700 font-bold w-8 shrink-0 font-mono">{k}</code>
                    <span className="text-slate-700 font-medium">— {v}</span>
                  </div>
                ))}
              </div>
            </EditorialCard>

            <FormulaCard
              title="Formula"
              formula="LOC(A[i]) = BA + (i − LB) × w"
              example="Example: A[0...9], BA = 1000, LB = 0, w = 4 bytes → Find LOC(A[5])"
              calc="LOC(A[5]) = 1000 + (5 − 0) × 4 = 1000 + 20 = 1020"
            />
          </div>
        </Section>

        {/* ── ROW vs COLUMN MAJOR ORDER ── */}
        <Section id="row-col">
          <SectionTitle marker="STORAGE ORDERS">Row Major vs Column Major Order</SectionTitle>
          <p className="text-slate-800 text-sm sm:text-base mb-6 leading-relaxed max-w-4xl">
            A 2D array is stored in physical memory as a single continuous 1D block. The storage order determines whether rows or columns are placed sequentially in RAM.
          </p>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            <EditorialCard>
              <h3 className="text-base sm:text-lg font-bold text-blue-700 mb-1 font-mono">
                Row Major Order
              </h3>
              <p className="text-slate-700 text-xs mb-4 leading-relaxed font-medium">
                Stored row by row — all elements of Row 0, followed by Row 1, Row 2, etc.
              </p>
              <div className="grid grid-cols-3 gap-1.5 w-fit mb-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <div
                    key={n}
                    className="bg-blue-50 border border-blue-300 text-blue-700 w-9 h-9 flex items-center justify-center rounded-lg font-bold text-xs font-mono"
                  >
                    {n}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1 text-amber-800 font-bold text-xs font-mono">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => (
                  <span key={n}>{n}{i < 8 ? " →" : ""}{" "}</span>
                ))}
              </div>
              <p className="text-slate-600 text-xs mt-3 font-mono font-semibold">Languages: C, C++, Java, Python</p>
            </EditorialCard>

            <EditorialCard>
              <h3 className="text-base sm:text-lg font-bold text-purple-700 mb-1 font-mono">
                Column Major Order
              </h3>
              <p className="text-slate-700 text-xs mb-4 leading-relaxed font-medium">
                Stored column by column — all elements of Column 0, followed by Column 1, etc.
              </p>
              <div className="grid grid-cols-3 gap-1.5 w-fit mb-4">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <div
                    key={n}
                    className="bg-purple-50 border border-purple-300 text-purple-800 w-9 h-9 flex items-center justify-center rounded-lg font-bold text-xs font-mono"
                  >
                    {n}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1 text-amber-800 font-bold text-xs font-mono">
                {[1, 4, 7, 2, 5, 8, 3, 6, 9].map((n, i) => (
                  <span key={i}>{n}{i < 8 ? " →" : ""}{" "}</span>
                ))}
              </div>
              <p className="text-slate-600 text-xs mt-3 font-mono font-semibold">Languages: FORTRAN, MATLAB</p>
            </EditorialCard>
          </div>
        </Section>

        {/* ── 2D ROW MAJOR ── */}
        <Section id="2d-row">
          <SectionTitle marker="2D MATRICES">2D Array — Row Major Address Calculation</SectionTitle>
          <p className="text-slate-800 text-sm sm:text-base mb-5 leading-relaxed max-w-4xl">
            In Row Major order, the number of columns <span className="text-blue-700 font-bold font-mono">n2</span> is used as the stride multiplier because to advance by one row, you skip all columns in that row.
          </p>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-5">
            <EditorialCard>
              <CardTitle>Array Bounds</CardTitle>
              <div className="font-mono text-amber-800 font-bold mb-3 text-sm">A[L1:U1 , L2:U2]</div>
              <div className="space-y-2 text-xs sm:text-sm text-slate-800 font-mono font-medium">
                <p><span className="text-blue-700 font-bold">n1</span> = U1 − L1 + 1 &nbsp;(Total Rows)</p>
                <p><span className="text-blue-700 font-bold">n2</span> = U2 − L2 + 1 &nbsp;(Total Columns)</p>
              </div>
            </EditorialCard>

            <FormulaCard
              title="Formula"
              formula="LOC(A[i,j]) = BA + w × [ (i − L1) × n2 + (j − L2) ]"
            />
          </div>

          <NoteBox>
            <p className="text-amber-950 font-bold text-xs sm:text-sm font-mono">
              📝 Convention Note: If lower bounds are not explicitly given, assume standard zero-indexing: L1 = 0, L2 = 0.
            </p>
          </NoteBox>

          <FormulaCard
            title="Example — A[1:3, 1:4], BA = 1000, w = 2 bytes → Find LOC(A[2,3])"
            calc="n1 = 3 − 1 + 1 = 3 | n2 = 4 − 1 + 1 = 4&#10;LOC(A[2,3]) = 1000 + 2 × [ (2 − 1) × 4 + (3 − 1) ]&#10;            = 1000 + 2 × [ 4 + 2 ] = 1012"
          />

          <div className="mt-5">
            <TipBox>
              <p className="text-blue-950 font-bold text-xs sm:text-sm mb-1 font-mono">💡 GATE / University Exam Tip</p>
              <p className="text-slate-800 text-xs sm:text-sm leading-relaxed font-medium">
                Row Major multiplies index offset <code className="text-blue-700 font-bold font-mono">(i − L1)</code> by <strong>n2</strong> (columns) because each complete row contains exactly n2 elements.
              </p>
            </TipBox>
          </div>
        </Section>

        {/* ── 2D COLUMN MAJOR ── */}
        <Section id="2d-col">
          <SectionTitle marker="2D MATRICES">2D Array — Column Major Address Calculation</SectionTitle>
          <p className="text-slate-800 text-sm sm:text-base mb-5 leading-relaxed max-w-4xl">
            In Column Major order, the number of rows <span className="text-blue-700 font-bold font-mono">n1</span> is used as the stride multiplier because to advance by one column, you skip all rows in that column.
          </p>

          <NoteBox>
            <p className="text-amber-950 font-bold text-xs sm:text-sm font-mono">
              📝 Convention Note: If lower bounds are not given, assume L1 = 0, L2 = 0.
            </p>
          </NoteBox>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-5">
            <FormulaCard
              title="Formula"
              formula="LOC(A[i,j]) = BA + w × [ (j − L2) × n1 + (i − L1) ]"
            />

            <FormulaCard
              title="Example — A[1:3, 1:4], BA = 1000, w = 2 bytes → Find LOC(A[2,3])"
              calc="n1 = 3 − 1 + 1 = 3 | n2 = 4 − 1 + 1 = 4&#10;LOC(A[2,3]) = 1000 + 2 × [ (3 − 1) × 3 + (2 − 1) ]&#10;            = 1000 + 2 × [ 6 + 1 ] = 1014"
            />
          </div>

          <TipBox>
            <p className="text-blue-950 font-bold text-xs sm:text-sm mb-1 font-mono">💡 GATE / University Exam Tip</p>
            <p className="text-slate-800 text-xs sm:text-sm leading-relaxed font-medium">
              Column Major multiplies column offset <code className="text-blue-700 font-bold font-mono">(j − L2)</code> by <strong>n1</strong> (rows) because each full column spans across n1 rows.
            </p>
          </TipBox>
        </Section>

        {/* ── 3D ROW MAJOR ── */}
        <Section id="3d-row">
          <SectionTitle marker="3D TENSORS">3D Array — Row Major Address Calculation</SectionTitle>
          <p className="text-slate-800 text-sm sm:text-base mb-5 leading-relaxed max-w-4xl">
            A 3D array is conceptually stacked as: Layer → Row → Column. Think of it as a set of 2D matrix sheets stored consecutively.
          </p>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-5">
            <EditorialCard>
              <CardTitle>Dimensions Notation</CardTitle>
              <div className="font-mono text-amber-800 font-bold mb-3 text-sm">A[L1:U1 , L2:U2 , L3:U3]</div>
              <div className="space-y-1.5 text-xs sm:text-sm text-slate-800 font-mono font-medium">
                <p><span className="text-blue-700 font-bold">n1</span> = U1 − L1 + 1 &nbsp;(Layers)</p>
                <p><span className="text-blue-700 font-bold">n2</span> = U2 − L2 + 1 &nbsp;(Rows per layer)</p>
                <p><span className="text-blue-700 font-bold">n3</span> = U3 − L3 + 1 &nbsp;(Columns per row)</p>
              </div>
            </EditorialCard>

            <FormulaCard
              title="Formula"
              formula="LOC(A[i,j,k]) = BA + w × [ (i−L1)×n2×n3 + (j−L2)×n3 + (k−L3) ]"
            />
          </div>

          <NoteBox>
            <p className="text-amber-950 font-bold text-xs sm:text-sm font-mono">
              📝 Convention Note: If lower bounds are not given, assume L1 = L2 = L3 = 0.
            </p>
          </NoteBox>

          <FormulaCard
            title="Example — A[0:1, 0:2, 0:3], BA = 1000, w = 2 → Find LOC(A[1,2,3])"
            calc="n1 = 2, n2 = 3, n3 = 4&#10;LOC(A[1,2,3]) = 1000 + 2 × [ (1−0)×12 + (2−0)×4 + (3−0) ]&#10;              = 1000 + 2 × [ 12 + 8 + 3 ] = 1046"
          />
        </Section>

        {/* ── 3D COLUMN MAJOR ── */}
        <Section id="3d-col">
          <SectionTitle marker="3D TENSORS">3D Array — Column Major Address Calculation</SectionTitle>
          <p className="text-slate-800 text-sm sm:text-base mb-5 leading-relaxed max-w-4xl">
            In Column Major order, the traversal sequence is inverted: Column → Row → Layer.
          </p>

          <NoteBox>
            <p className="text-amber-950 font-bold text-xs sm:text-sm font-mono">
              📝 Convention Note: If lower bounds are not given, assume L1 = L2 = L3 = 0.
            </p>
          </NoteBox>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-5">
            <FormulaCard
              title="Formula"
              formula="LOC(A[i,j,k]) = BA + w × [ (k−L3)×n1×n2 + (j−L2)×n1 + (i−L1) ]"
            />

            <FormulaCard
              title="Example — A[0:1, 0:2, 0:3], BA = 1000, w = 2 → Find LOC(A[1,2,3])"
              calc="n1 = 2, n2 = 3, n3 = 4&#10;LOC(A[1,2,3]) = 1000 + 2 × [ (3−0)×6 + (2−0)×2 + (1−0) ]&#10;              = 1000 + 2 × [ 18 + 4 + 1 ] = 1046"
            />
          </div>

          <TipBox>
            <p className="text-blue-950 font-bold text-xs sm:text-sm mb-2 font-mono">💡 Quick Mental Multiplier Rule</p>
            <div className="space-y-1 text-xs sm:text-sm text-slate-800 font-mono font-medium">
              <p><code className="text-blue-700 font-bold">k</code> multiplies <strong>n1 × n2</strong></p>
              <p><code className="text-blue-700 font-bold">j</code> multiplies <strong>n1</strong></p>
              <p><code className="text-blue-700 font-bold">i</code> multiplies <strong>1</strong></p>
            </div>
          </TipBox>
        </Section>

        {/* ── 4D ARRAY ── */}
        <Section id="4d">
          <SectionTitle marker="HIGHER DIMENSIONS">4D Array — Address Calculation</SectionTitle>
          <p className="text-slate-800 text-sm sm:text-base mb-5 leading-relaxed max-w-4xl">
            Represented as <code className="text-amber-800 bg-amber-50 border border-amber-300 px-2 py-0.5 rounded text-xs font-mono font-bold">A[L1:U1, L2:U2, L3:U3, L4:U4]</code>.
            The dimensional pattern extends directly from 3D.
          </p>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-5">
            <FormulaCard
              title="4D Row Major Formula"
              formula="LOC(A[i,j,k,l]) = BA + w × [ (i−L1)×n2×n3×n4 + (j−L2)×n3×n4 + (k−L3)×n4 + (l−L4) ]"
            />

            <FormulaCard
              title="4D Column Major Formula"
              formula="LOC(A[i,j,k,l]) = BA + w × [ (l−L4)×n1×n2×n3 + (k−L3)×n1×n2 + (j−L2)×n1 + (i−L1) ]"
            />
          </div>

          <TipBox>
            <p className="text-blue-950 font-bold text-xs sm:text-sm mb-3 font-mono">💡 Leading Multiplier Trick</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-blue-700 font-bold text-xs mb-2 uppercase tracking-wide font-mono">
                  Row Major (forward)
                </p>
                <div className="space-y-1 text-xs sm:text-sm text-slate-800 font-mono font-medium">
                  <p>2D → <span className="text-amber-800 font-bold">n2</span></p>
                  <p>3D → <span className="text-amber-800 font-bold">n2 × n3</span></p>
                  <p>4D → <span className="text-amber-800 font-bold">n2 × n3 × n4</span></p>
                </div>
              </div>

              <div>
                <p className="text-blue-700 font-bold text-xs mb-2 uppercase tracking-wide font-mono">
                  Column Major (backward)
                </p>
                <div className="space-y-1 text-xs sm:text-sm text-slate-800 font-mono font-medium">
                  <p>2D → <span className="text-amber-800 font-bold">n1</span></p>
                  <p>3D → <span className="text-amber-800 font-bold">n1 × n2</span></p>
                  <p>4D → <span className="text-amber-800 font-bold">n1 × n2 × n3</span></p>
                </div>
              </div>
            </div>
          </TipBox>
        </Section>

        {/* ── SPARSE MATRIX ── */}
        <Section id="sparse">
          <SectionTitle marker="SPECIAL MATRICES">Sparse Matrix</SectionTitle>
          <p className="text-slate-800 text-sm sm:text-base mb-5 leading-relaxed max-w-4xl">
            A matrix where the vast majority of elements are zero. Instead of allocating memory for all <em>m × n</em> entries,
            we store only the non-zero elements to dramatically reduce storage and computation overhead.
          </p>

          <NoteBox>
            <p className="text-amber-950 font-bold mb-1 text-xs sm:text-sm font-mono">What constitutes a Sparse Matrix?</p>
            <p className="text-slate-800 text-xs sm:text-sm mb-1 leading-relaxed font-medium">
              A matrix is mathematically regarded as sparse when non-zero elements make up only a small fraction of the total entries.
            </p>
            <p className="text-amber-950 font-bold text-xs sm:text-sm font-mono">
              Academic rule of thumb: zeroes &gt; 2/3 of total elements → Sparse Matrix.
            </p>
          </NoteBox>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 mb-8">
            <EditorialCard>
              <CardTitle>5×5 Sparse Matrix Example</CardTitle>
              <div className="max-w-full overflow-x-auto flex justify-center mb-4 py-2">
                <table className="border-collapse">
                  <tbody>
                    {[
                      [3, 0, 0, 5, 0],
                      [0, 0, 2, 0, 0],
                      [0, 4, 0, 0, 0],
                      [0, 0, 0, 7, 0],
                      [0, 0, 1, 0, 6],
                    ].map((row, i) => (
                      <tr key={i}>
                        {row.map((val, j) => (
                          <td
                            key={j}
                            className={`w-10 h-10 sm:w-11 sm:h-11 text-center border text-xs sm:text-sm font-mono font-bold ${
                              val !== 0
                                ? "bg-blue-50 text-blue-700 border-blue-300 shadow-2xs font-extrabold"
                                : "bg-slate-50/70 text-slate-600 border-slate-200 font-semibold"
                            }`}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-center gap-4 text-xs font-mono">
                <span className="text-slate-700 font-medium">Total: <strong className="text-slate-900">25</strong></span>
                <span className="text-blue-700 font-bold">Non-zero: <strong>7</strong></span>
                <span className="text-slate-700 font-medium">Zero: <strong className="text-slate-900">18</strong> (72% → Sparse ✓)</span>
              </div>
            </EditorialCard>

            <div>
              <EditorialCode
                title="C — Triplet Array Representation"
                language="C"
                code={CODE_TRIPLET_STRUCT}
              />
            </div>
          </div>

          {/* EDITORIAL CODE SNIPPETS */}
          <div className="w-full my-6 border-t border-slate-200 pt-6">
            <SectionMarker>SOURCE CODE IMPLEMENTATIONS</SectionMarker>
            <EditorialCode
              title="C — Triplet Array Generator"
              language="C"
              code={CODE_TRIPLET_ARRAY}
            />

            <EditorialCode
              title="C — Linked List Sparse Representation"
              language="C"
              code={CODE_SPARSE_LL}
            />
          </div>

          <EditorialCard className="mb-6">
            <CardTitle>Linked List — Visual Chain</CardTitle>
            <div className="w-full max-w-full overflow-x-auto py-2">
              <div className="flex items-center justify-start sm:justify-center gap-2 min-w-max">
                <span className="text-blue-700 text-xs font-bold shrink-0 font-mono">HEAD</span>
                <span className="text-slate-400 text-xs shrink-0 font-bold">→</span>
                {[
                  ["0,0", "3"],
                  ["0,3", "5"],
                  ["1,2", "2"],
                  ["2,1", "4"],
                  ["...", "..."],
                ].map(([rc, v], i, arr) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl border border-slate-200 bg-white flex flex-col items-center justify-center text-center shadow-2xs">
                      <div className="text-blue-700 text-[10px] sm:text-xs font-mono font-bold">[{rc}]</div>
                      <div className="text-emerald-700 text-xs sm:text-sm font-bold font-mono">{v}</div>
                    </div>
                    {i < arr.length - 1 && <span className="text-slate-400 text-xs shrink-0 font-bold">→</span>}
                  </div>
                ))}
                <span className="text-slate-400 text-xs shrink-0 font-bold">→</span>
                <span className="text-slate-600 font-mono text-xs shrink-0 font-bold">NULL</span>
              </div>
            </div>
          </EditorialCard>

          <EditorialCard className="mb-6">
            <CardTitle>Array (Triplet) vs Linked List — Trade-off Comparison</CardTitle>
            <div className="w-full max-w-full overflow-x-auto">
              <table className="w-full min-w-[560px] text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="text-left p-3 text-slate-900 font-bold font-mono">Feature</th>
                    <th className="text-center p-3 text-amber-800 font-bold font-mono">Array (Triplet)</th>
                    <th className="text-center p-3 text-emerald-800 font-bold font-mono">Linked List</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Memory", "Fixed — pre-allocated array", "Dynamic — allocated per node"],
                    ["Insertion", "O(n) — element shifting required", "O(1) — append to tail"],
                    ["Deletion", "O(n) — element shifting required", "O(n) — search and unlink node"],
                    ["Access", "O(1) — direct array index", "O(n) — sequential traversal"],
                    ["Extra Space", "None (data values only)", "Pointer overhead per node"],
                    ["Implementation", "Simple and cache-friendly", "Moderate (pointer management)"],
                  ].map(([f, a, l], i) => (
                    <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/70 transition-colors">
                      <td className="p-3 text-slate-900 font-semibold">{f}</td>
                      <td className="p-3 text-center text-amber-800 font-bold text-xs font-mono">{a}</td>
                      <td className="p-3 text-center text-emerald-800 font-bold text-xs font-mono">{l}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </EditorialCard>

          <TipBox>
            <p className="text-blue-950 font-bold text-xs sm:text-sm mb-2 font-mono">💡 Academic Revision Points — Sparse Matrix</p>
            <ul className="space-y-1.5">
              {[
                "Sparse when zeros > 2/3 of total elements.",
                "Triplet array uses exactly (nz + 1) × 3 integers where row 0 stores matrix metadata (rows, cols, nz).",
                "Linked list uses nz nodes with 4 fields each (row, col, val, next).",
                "Array triplet is ideal for static arithmetic; linked list is superior for frequent insertions/deletions.",
              ].map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-800 text-xs sm:text-sm font-medium">
                  <span className="text-blue-700 font-bold shrink-0 mt-0.5">▸</span>
                  {t}
                </li>
              ))}
            </ul>
          </TipBox>
        </Section>

        {/* ── BASIC OPERATIONS COMPLEXITY ── */}
        <Section id="operations">
          <SectionTitle marker="TIME COMPLEXITIES">Basic Operations — Complexity</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {OPERATIONS_DATA.map(([op, tc, desc]) => (
              <EditorialCard key={op}>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-slate-900 font-bold text-sm sm:text-base">{op}</h4>
                  <span className="text-blue-700 font-mono font-bold text-xs bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md">
                    {tc}
                  </span>
                </div>
                <p className="text-slate-700 text-xs font-medium leading-relaxed">{desc}</p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── EDITORIAL CODE SECTION ── */}
        <Section id="code">
          <SectionTitle marker="IMPLEMENTATION">Array Code (C++)</SectionTitle>
          <div className="w-full">
            <EditorialCode
              title="C++ — Traversal & Access"
              language="C++"
              code={CODE_CPP_TRAVERSAL}
            />

            <EditorialCode
              title="C++ — Insertion & Deletion"
              language="C++"
              code={CODE_CPP_INSERT_DELETE}
            />
          </div>
        </Section>

        {/* ── MCQ QUIZ ── */}
        <Section id="quiz">
          <SectionTitle marker="KNOWLEDGE CHECK">Array MCQ Quiz</SectionTitle>
          <p className="text-slate-700 text-sm mb-6 leading-relaxed font-medium">
            Test your understanding — {questions.length} questions covering access complexities, address calculation formulas, and algorithmic trade-offs.
          </p>
          <Quiz />
        </Section>

        {/* ── IMPORTANT ALGORITHMS ── */}
        <Section id="algorithms">
          <SectionTitle marker="PATTERNS & PARADIGMS">Important Array Algorithms</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ALGORITHMS_DATA.map(([name, use]) => (
              <EditorialCard key={name}>
                <p className="text-slate-900 font-bold text-sm mb-1.5">{name}</p>
                <p className="text-slate-700 text-xs font-medium leading-relaxed">{use}</p>
              </EditorialCard>
            ))}
          </div>
        </Section>

        {/* ── INTERVIEW QUESTIONS ── */}
        <Section id="interview">
          <SectionTitle marker="INTERVIEW PREPARATION">Important Interview Questions</SectionTitle>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {INTERVIEW_DATA.map(([num, title, slug]) => {
              const content = (
                <div className="flex items-center justify-between gap-3 w-full">
                  <div className="flex items-center gap-3">
                    <span className="text-blue-700 font-mono text-xs font-bold shrink-0">
                      {String(num).padStart(2, "0")}.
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

        {/* ── RECOMMENDED LEETCODE PROBLEMS ── */}
        <Section id="leetcode">
          <SectionTitle marker="PRACTICE TARGETS">Recommended LeetCode Problems</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {LEETCODE_DATA.map(([num, title, diff, tag, slug]) => (
              <a
                key={num}
                href={`https://leetcode.com/problems/${slug}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-slate-200 bg-white px-4 py-3.5 flex items-center justify-between gap-3 hover:border-blue-400 hover:bg-blue-50/20 hover:shadow-xs transition-all duration-150"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-slate-600 font-mono text-xs w-9 shrink-0 font-semibold">#{num}</span>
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

        {/* ── QUICK REVISION NOTES ── */}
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

        {/* ── BOTTOM NAVIGATION ── */}
        <footer className="w-full pt-8 pb-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-20">
          <Link
            to="/roadmap"
            className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 transition-colors font-mono"
          >
            <span>← Back to Roadmap</span>
          </Link>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <Link
              to="/quiz"
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs sm:text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 active:scale-[0.98] font-mono"
            >
              <span>MCQ Simulator ↗</span>
            </Link>

            <Link
              to="/strings"
              onClick={() => navigate("/strings")}
              className="cursor-pointer inline-flex h-10 sm:h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-150 hover:bg-black hover:shadow-xs active:scale-[0.98] font-mono relative z-30"
            >
              <span>NEXT: STRINGS →</span>
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default Arrays;