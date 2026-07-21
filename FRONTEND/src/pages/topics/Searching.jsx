import { useState } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives
───────────────────────────────────────── */

function SectionTitle({ children }) {
    return <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-4 lg:mb-5">{children}</h2>;
}

function Card({ children, className = "" }) {
    return (
        <div className={`bg-slate-800 p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 min-w-0 ${className}`}>
            {children}
        </div>
    );
}

function CardTitle({ children }) {
    return <h3 className="text-base sm:text-lg lg:text-2xl font-bold text-cyan-300 mb-2 sm:mb-3 lg:mb-4">{children}</h3>;
}

function NoteBox({ children }) {
    return (
        <div className="bg-yellow-500/10 border border-yellow-500 p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl mb-4 sm:mb-6">
            {children}
        </div>
    );
}

function TipBox({ children }) {
    return (
        <div className="bg-cyan-500/10 border border-cyan-500 p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl">
            {children}
        </div>
    );
}

function BulletList({ items }) {
    return (
        <ul className="list-disc pl-4 sm:pl-6 lg:pl-8 text-slate-300 space-y-1.5 sm:space-y-2 lg:space-y-3 text-[9px] sm:text-xs lg:text-lg leading-relaxed">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    );
}

function Section({ children, id }) {
    return (
        <div id={id} className="bg-slate-900 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-4 sm:mb-6 lg:mb-10 scroll-mt-20 min-w-0 overflow-hidden">
            {children}
        </div>
    );
}

/* ─────────────────────────────────────────
   Linear Search Visualizer
───────────────────────────────────────── */

function LinearSearchVisualizer() {
    const arr = [8, 3, 15, 6, 2, 19, 7, 11];
    const [target, setTarget] = useState(19);
    const [current, setCurrent] = useState(-1);
    const [found, setFound] = useState(-1);
    const [searching, setSearching] = useState(false);
    const [done, setDone] = useState(false);

    const reset = () => {
        setCurrent(-1);
        setFound(-1);
        setDone(false);
    };

    const search = async () => {
        reset();
        setSearching(true);
        for (let i = 0; i < arr.length; i++) {
            setCurrent(i);
            await new Promise((r) => setTimeout(r, 600));
            if (arr[i] === target) {
                setFound(i);
                setDone(true);
                setSearching(false);
                return;
            }
        }
        setFound(-2);
        setDone(true);
        setSearching(false);
    };

    return (
        <Card>
            <CardTitle>Linear Search — Interactive Visualizer</CardTitle>
            <div className="grid grid-cols-8 gap-1 sm:gap-2 lg:gap-3 mb-3 sm:mb-6 w-full lg:w-fit lg:mx-auto">
                {arr.map((val, i) => (
                    <div key={i} className="text-center">
                        <div
                            className={`w-[24px] h-[24px] min-[380px]:w-[27px] min-[380px]:h-[27px] sm:w-12 sm:h-12 lg:w-12 lg:h-12 flex items-center justify-center mx-auto rounded sm:rounded-xl font-bold font-mono text-[5px] min-[380px]:text-[6px] sm:text-xs lg:text-sm border sm:border-2 transition-all duration-300
                            ${found === i ? "bg-green-500 border-green-400 text-black scale-110" :
                              current === i && !done ? "bg-yellow-400 border-yellow-300 text-black scale-110" :
                              current > i && found === -1 ? "bg-red-900/50 border-red-700 text-red-400" :
                              "bg-slate-700 border-slate-600 text-slate-200"}`}
                        >
                            {val}
                        </div>
                        <p className="text-slate-500 text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs mt-0.5 sm:mt-1">[{i}]</p>
                    </div>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-4 mb-3 sm:mb-4">
                <div className="flex items-center gap-1 sm:gap-2">
                    <label className="text-slate-400 text-[8px] sm:text-xs lg:text-sm">Target:</label>
                    <select
                        value={target}
                        onChange={(e) => { setTarget(Number(e.target.value)); reset(); }}
                        className="bg-slate-700 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg text-[8px] sm:text-xs lg:text-sm border border-slate-600"
                    >
                        {[...arr, 99].map((v) => (
                            <option key={v} value={v}>{v}</option>
                        ))}
                    </select>
                </div>
                <button
                    onClick={search}
                    disabled={searching}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2.5 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-xs lg:text-sm transition-all"
                >
                    {searching ? "Searching..." : "Search"}
                </button>
                <button
                    onClick={reset}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-xs lg:text-sm transition-all"
                >
                    Reset
                </button>
            </div>

            {done && (
                <p className={`text-[8px] sm:text-xs lg:text-sm font-semibold mt-2 ${found >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {found >= 0 ? `✓ Found ${target} at index [${found}]` : `✗ ${target} not found in array`}
                </p>
            )}

            <div className="flex flex-wrap gap-2 sm:gap-4 mt-3 sm:mt-4 text-[7px] sm:text-[10px] lg:text-xs">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-400 inline-block"></span> Checking</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500 inline-block"></span> Found</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-900/50 border border-red-700 inline-block"></span> Not matched</span>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Binary Search Visualizer
───────────────────────────────────────── */

function BinarySearchVisualizer() {
    const arr = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72];
    const [target, setTarget] = useState(23);
    const [low, setLow] = useState(-1);
    const [high, setHigh] = useState(-1);
    const [mid, setMid] = useState(-1);
    const [found, setFound] = useState(-1);
    const [searching, setSearching] = useState(false);
    const [done, setDone] = useState(false);

    const reset = () => {
        setLow(-1); setHigh(-1); setMid(-1);
        setFound(-1); setDone(false);
    };

    const search = async () => {
        reset();
        setSearching(true);
        let l = 0, h = arr.length - 1;
        setLow(l); setHigh(h);
        await new Promise((r) => setTimeout(r, 400));

        while (l <= h) {
            const m = Math.floor((l + h) / 2);
            setMid(m);
            await new Promise((r) => setTimeout(r, 800));

            if (arr[m] === target) {
                setFound(m);
                setDone(true);
                setSearching(false);
                return;
            } else if (arr[m] < target) {
                l = m + 1;
            } else {
                h = m - 1;
            }
            setLow(l); setHigh(h);
            await new Promise((r) => setTimeout(r, 400));
        }
        setFound(-2);
        setDone(true);
        setSearching(false);
    };

    return (
        <Card>
            <CardTitle>Binary Search — Interactive Visualizer</CardTitle>
            <p className="text-slate-400 text-sm mb-4">Array must be sorted. This array is already sorted.</p>
            <div className="grid grid-cols-10 gap-[2px] min-[380px]:gap-1 sm:gap-2 lg:gap-3 mb-3 sm:mb-6 w-full max-w-full lg:w-fit lg:mx-auto">
                {arr.map((val, i) => (
                    <div key={i} className="text-center">
                        <div
                            className={`w-[20px] h-[20px] min-[380px]:w-[23px] min-[380px]:h-[23px] sm:w-12 sm:h-12 lg:w-12 lg:h-12 flex items-center justify-center mx-auto rounded sm:rounded-xl font-bold font-mono text-[4px] min-[380px]:text-[5px] sm:text-xs lg:text-sm border sm:border-2 transition-all duration-300
                            ${found === i ? "bg-green-500 border-green-400 text-black scale-110" :
                              mid === i && !done ? "bg-yellow-400 border-yellow-300 text-black scale-110" :
                              (i >= low && i <= high && low !== -1) ? "bg-cyan-900/50 border-cyan-700 text-cyan-300" :
                              (low !== -1 && (i < low || i > high)) ? "bg-slate-900 border-slate-800 text-slate-600 opacity-40" :
                              "bg-slate-700 border-slate-600 text-slate-200"}`}
                        >
                            {val}
                        </div>
                        <p className="w-full text-center text-slate-500 text-[3px] min-[380px]:text-[4px] sm:text-[10px] lg:text-xs mt-0.5 sm:mt-1">[{i}]</p>
                        {mid === i && !done && <p className="w-full text-center text-yellow-400 text-[3px] min-[380px]:text-[4px] sm:text-[10px] lg:text-xs">mid</p>}
                        {low === i && !done && low !== -1 && <p className="w-full text-center text-cyan-400 text-[3px] min-[380px]:text-[4px] sm:text-[10px] lg:text-xs">lo</p>}
                        {high === i && !done && high !== -1 && <p className="w-full text-center text-cyan-400 text-[3px] min-[380px]:text-[4px] sm:text-[10px] lg:text-xs">hi</p>}
                    </div>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-4 mb-3 sm:mb-4">
                <div className="flex items-center gap-1 sm:gap-2">
                    <label className="text-slate-400 text-[8px] sm:text-xs lg:text-sm">Target:</label>
                    <select
                        value={target}
                        onChange={(e) => { setTarget(Number(e.target.value)); reset(); }}
                        className="bg-slate-700 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-md sm:rounded-lg text-[8px] sm:text-xs lg:text-sm border border-slate-600"
                    >
                        {[...arr, 99].map((v) => (
                            <option key={v} value={v}>{v}</option>
                        ))}
                    </select>
                </div>
                <button
                    onClick={search}
                    disabled={searching}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2.5 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-xs lg:text-sm transition-all"
                >
                    {searching ? "Searching..." : "Search"}
                </button>
                <button
                    onClick={reset}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-xs lg:text-sm transition-all"
                >
                    Reset
                </button>
            </div>

            {done && (
                <p className={`text-[8px] sm:text-xs lg:text-sm font-semibold mt-2 ${found >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {found >= 0 ? `✓ Found ${target} at index [${found}]` : `✗ ${target} not found in array`}
                </p>
            )}

            <div className="flex flex-wrap gap-2 sm:gap-4 mt-3 sm:mt-4 text-[7px] sm:text-[10px] lg:text-xs text-slate-400">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-400 inline-block"></span> Mid</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-cyan-900 border border-cyan-700 inline-block"></span> Search range</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500 inline-block"></span> Found</span>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */

const questions = [
    {
        question: "What is the time complexity of Linear Search in the worst case?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(n)",
        explanation: "In the worst case, the target is at the last position or not present — we check all n elements.",
    },
    {
        question: "What is the prerequisite for Binary Search?",
        options: ["Array must be sorted", "Array must have unique elements", "Array must be of even size", "Array must be of type int"],
        answer: "Array must be sorted",
        explanation: "Binary Search works by comparing the middle element and eliminating half the array — this only works if the array is sorted.",
    },
    {
        question: "What is the time complexity of Binary Search?",
        options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"],
        answer: "O(log n)",
        explanation: "Each step eliminates half the remaining elements — after k steps, n/2^k elements remain. So k = log₂(n) steps at most.",
    },
    {
        question: "Ternary Search divides the array into how many parts?",
        options: ["2", "3", "4", "n"],
        answer: "3",
        explanation: "Ternary Search divides the array into 3 equal parts using two mid points (m1 and m2) and eliminates one-third each step.",
    },
    {
        question: "What is the time complexity of Ternary Search?",
        options: ["O(n)", "O(log₂ n)", "O(log₃ n)", "O(n log n)"],
        answer: "O(log₃ n)",
        explanation: "Each step reduces the search space to 2/3 of its size — giving O(log₃ n) steps, which is actually slower than Binary Search in practice.",
    },
    {
        question: "Which searching algorithm is best for unsorted arrays?",
        options: ["Binary Search", "Ternary Search", "Jump Search", "Linear Search"],
        answer: "Linear Search",
        explanation: "Linear Search works on any array regardless of order. All other efficient search algorithms require sorted data.",
    },
    {
        question: "What is the best case time complexity of Linear Search?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: "O(1)",
        explanation: "Best case is when the target is at index 0 — found in the very first comparison.",
    },
    {
        question: "Binary Search can be implemented using which approaches?",
        options: ["Only iterative", "Only recursive", "Both iterative and recursive", "Neither"],
        answer: "Both iterative and recursive",
        explanation: "Binary Search has both iterative (O(1) space) and recursive (O(log n) space for call stack) implementations.",
    },
    {
        question: "What happens when low > high in Binary Search?",
        options: ["mid is recalculated", "Target is found", "Search space is empty — element not found", "Array is re-sorted"],
        answer: "Search space is empty — element not found",
        explanation: "When low > high, there are no elements left to check — the target does not exist in the array.",
    },
    {
        question: "Which is faster in practice — Binary Search or Ternary Search?",
        options: ["Ternary Search", "Binary Search", "Both are equal", "Depends on array size"],
        answer: "Binary Search",
        explanation: "Even though Ternary Search reduces the search space more per step, it makes more comparisons per step (2 vs 1). Binary Search is faster in practice.",
    },
    {
        question: "Which Binary Search formula avoids integer overflow?",
        options: ["(low + high) / 2", "low + (high - low) / 2", "high - low / 2", "low / 2 + high"],
        answer: "low + (high - low) / 2",
        explanation: "This formula avoids directly adding low and high, which can overflow for very large integer values.",
    },
    {
        question: "If arr[mid] < target in an ascending array, what should Binary Search do?",
        options: ["Set high = mid - 1", "Set low = mid + 1", "Return mid", "Restart the search"],
        answer: "Set low = mid + 1",
        explanation: "Since the target is larger than arr[mid], only the right half can contain it.",
    },
    {
        question: "If arr[mid] > target in an ascending array, what should Binary Search do?",
        options: ["Set low = mid + 1", "Set high = mid - 1", "Return low", "Search both halves"],
        answer: "Set high = mid - 1",
        explanation: "Since the target is smaller than arr[mid], the search continues only in the left half.",
    },
    {
        question: "How many elements remain after one Binary Search step on an array of 100 elements?",
        options: ["About 99", "About 75", "About 50", "About 10"],
        answer: "About 50",
        explanation: "Binary Search eliminates roughly half of the remaining search space after each step.",
    },
    {
        question: "What is the auxiliary space complexity of iterative Binary Search?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(1)",
        explanation: "The iterative version uses only a few variables such as low, high, and mid.",
    },
    {
        question: "What is the auxiliary space complexity of recursive Binary Search?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: "O(log n)",
        explanation: "Recursive calls use the call stack, whose depth is proportional to log n.",
    },
    {
        question: "Which technique can find the first occurrence of a duplicate value in a sorted array?",
        options: ["Normal Linear Search only", "Modified Binary Search", "Bubble Sort", "DFS"],
        answer: "Modified Binary Search",
        explanation: "After finding the target, continue searching the left half to locate its first occurrence.",
    },
    {
        question: "Which technique can find the last occurrence of a duplicate value in a sorted array?",
        options: ["Modified Binary Search", "Selection Sort", "BFS", "Hashing only"],
        answer: "Modified Binary Search",
        explanation: "After finding the target, continue searching the right half to locate its last occurrence.",
    },
    {
        question: "For a very small unsorted array, which search is usually the simplest choice?",
        options: ["Linear Search", "Binary Search directly", "Ternary Search", "Jump Search"],
        answer: "Linear Search",
        explanation: "Linear Search needs no preprocessing and works directly on unsorted data.",
    },
    {
        question: "What happens to the search space after every Binary Search comparison?",
        options: ["It doubles", "It stays unchanged", "It is reduced roughly by half", "It decreases by exactly one"],
        answer: "It is reduced roughly by half",
        explanation: "Each comparison discards one half of the current search interval.",
    }
];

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
        setCurrent(0); setScore(0); setSelected(null); setDone(false);
    };

    if (done) {
        const pct = Math.round((score / questions.length) * 100);
        const color = pct >= 80 ? "text-green-400" : pct >= 50 ? "text-yellow-400" : "text-red-400";
        return (
            <div className="text-center py-6">
                <div className="text-6xl mb-4">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
                <h3 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h3>
                <p className={`text-5xl font-bold mb-2 ${color}`}>{pct}%</p>
                <p className="text-slate-400 mb-8 text-lg">{score} / {questions.length} correct</p>
                {pct < 80 && <p className="text-slate-300 mb-6 text-sm max-w-md mx-auto">Review the sections above and try again — aim for 80%+!</p>}
                <button onClick={restart} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-8 py-3 rounded-xl font-bold text-lg transition-all">
                    Restart Quiz
                </button>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 bg-slate-800 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full transition-all duration-500" style={{ width: `${(current / questions.length) * 100}%` }} />
                </div>
                <span className="text-slate-400 text-sm whitespace-nowrap">{current + 1} / {questions.length}</span>
            </div>

            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">Question {current + 1}</p>
            <h3 className="text-xs sm:text-sm lg:text-xl text-white mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">{q.question}</h3>

            <div className="grid grid-cols-2 gap-1.5 sm:gap-3">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)} className={`p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm font-medium leading-snug ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
                            <span className="w-full text-center text-slate-500 mr-1 sm:mr-2 lg:mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>
                            {opt}
                        </button>
                    );
                })}
            </div>

            {selected && (
                <div className="bg-slate-950 border border-slate-700 rounded-lg sm:rounded-xl p-2.5 sm:p-4 mb-4 sm:mb-5">
                    <p className="text-[8px] sm:text-xs lg:text-sm text-slate-400 leading-4 sm:leading-5 lg:leading-6">
                        <span className={`font-bold mr-2 ${selected === q.answer ? "text-green-400" : "text-red-400"}`}>
                            {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
                        </span>
                        {q.explanation}
                    </p>
                </div>
            )}

            {selected && (
                <button onClick={next} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-6 py-2.5 rounded-xl font-bold transition-all">
                    {current + 1 < questions.length ? "Next Question →" : "See Results"}
                </button>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Main Page
───────────────────────────────────────── */

function Searching() {
    return (
        <div className="bg-slate-950 min-h-screen text-white ">
            <Navbar />

            <div className="w-full max-w-none px-3 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-6 sm:mb-9 lg:mb-14">
                    <p className="text-cyan-500 text-[9px] sm:text-xs lg:text-sm font-semibold tracking-widest uppercase mb-2 sm:mb-3">
                        Algorithms
                    </p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 lg:mb-6">
                        Searching Algorithms
                    </h1>
                    <p className="text-[11px] sm:text-sm lg:text-xl text-slate-300 leading-5 sm:leading-6 lg:leading-9 max-w-3xl">
                        Searching algorithms find the position of a{" "}
                        <span className="text-cyan-400 font-semibold">target element</span>{" "}
                        in a data structure. The right algorithm depends on whether your data is{" "}
                        <span className="text-cyan-400 font-semibold">sorted or unsorted</span>.
                    </p>
                </div>

                {/* OVERVIEW */}
                <Section id="overview">
                    <SectionTitle>Overview</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
                        {[
                            { name: "Linear Search", tc: "O(n)", sorted: "Not required", best: "O(1)" },
                            { name: "Binary Search", tc: "O(log n)", sorted: "Required", best: "O(1)" },
                            { name: "Ternary Search", tc: "O(log₃ n)", sorted: "Required", best: "O(1)" },
                        ].map(({ name, tc, sorted, best }) => (
                            <div key={name} className="bg-slate-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-5 border border-slate-700">
                                <h3 className="text-cyan-300 font-bold text-sm sm:text-base lg:text-lg mb-2 sm:mb-3">{name}</h3>
                                <div className="space-y-1 sm:space-y-2 text-[8px] sm:text-xs lg:text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Worst Case</span>
                                        <span className="text-yellow-300 font-mono">{tc}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Best Case</span>
                                        <span className="text-green-400 font-mono">{best}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-slate-400">Sorted?</span>
                                        <span className={`font-semibold ${sorted === "Required" ? "text-red-400" : "text-green-400"}`}>{sorted}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* LINEAR SEARCH */}
                <Section id="linear">
                    <SectionTitle>Linear Search</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        The simplest searching algorithm. Start from the first element and check
                        each element one by one until the target is found or the array ends.
                        Works on both <span className="text-cyan-400 font-semibold">sorted and unsorted</span> arrays.
                    </p>

                    <LinearSearchVisualizer />

                    <Card>
                        <CardTitle>Algorithm Steps</CardTitle>
                        <ol className="list-decimal pl-5 sm:pl-8 text-slate-300 space-y-1 sm:space-y-2 text-[9px] sm:text-xs lg:text-base">
                            <li>Start from index 0</li>
                            <li>Compare current element with target</li>
                            <li>If match found → return index</li>
                            <li>If not → move to next element</li>
                            <li>If end of array reached → return -1 (not found)</li>
                        </ol>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Linear Search</CardTitle>
                        <pre className="bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`#include <stdio.h>

int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target)
            return i;  // found at index i
    }
    return -1;  // not found
}

int main() {
    int arr[] = {8, 3, 15, 6, 2, 19, 7, 11};
    int n = 8;
    int target = 19;

    int result = linearSearch(arr, n, target);

    if (result != -1)
        printf("Found at index %d\\n", result);  // Found at index 5
    else
        printf("Not found\\n");

    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Linear Search</CardTitle>
                        <pre className="bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`#include <iostream>
using namespace std;

int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target)
            return i;
    }
    return -1;
}

int main() {
    int arr[] = {8, 3, 15, 6, 2, 19, 7, 11};
    int n = 8;
    int result = linearSearch(arr, n, 19);
    cout << (result != -1 ? "Found at index " + to_string(result) : "Not found") << endl;
    return 0;
}`}
                        </pre>
                    </Card>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 lg:gap-6 mb-4 sm:mb-6">
                        <div className="bg-green-500/10 border border-green-600 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6">
                            <h3 className="text-sm sm:text-base lg:text-xl font-bold text-green-400 mb-2 sm:mb-4">✅ Advantages</h3>
                            <ul className="list-disc pl-5 text-slate-300 space-y-1 sm:space-y-2 text-[8px] sm:text-xs lg:text-sm">
                                <li>Works on unsorted arrays</li>
                                <li>Simple to implement</li>
                                <li>No preprocessing needed</li>
                                <li>Works on any data structure</li>
                            </ul>
                        </div>
                        <div className="bg-red-500/10 border border-red-600 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6">
                            <h3 className="text-sm sm:text-base lg:text-xl font-bold text-red-400 mb-2 sm:mb-4">❌ Disadvantages</h3>
                            <ul className="list-disc pl-5 text-slate-300 space-y-1 sm:space-y-2 text-[8px] sm:text-xs lg:text-sm">
                                <li>Slow for large arrays — O(n)</li>
                                <li>Not suitable for sorted data</li>
                                <li>Checks every element unnecessarily</li>
                            </ul>
                        </div>
                    </div>

                    <TipBox>
                        <h3 className="text-sm sm:text-base lg:text-xl font-bold text-cyan-400 mb-2">AKTU / GATE Tip</h3>
                        <ul className="list-disc pl-4 sm:pl-6 text-slate-300 space-y-1 text-[8px] sm:text-xs lg:text-base">
                            <li>Best case O(1) — element at index 0</li>
                            <li>Worst case O(n) — element at last index or not present</li>
                            <li>Average case O(n/2) = O(n)</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* BINARY SEARCH */}
                <Section id="binary">
                    <SectionTitle>Binary Search</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Efficient search on <span className="text-cyan-400 font-semibold">sorted arrays</span>.
                        Compare target with the middle element — if smaller, search left half;
                        if larger, search right half. Eliminates half the elements each step.
                    </p>

                    <BinarySearchVisualizer />

                    <Card>
                        <CardTitle>Algorithm Steps</CardTitle>
                        <ol className="list-decimal pl-5 sm:pl-8 text-slate-300 space-y-1 sm:space-y-2 text-[9px] sm:text-xs lg:text-base">
                            <li>Set low = 0, high = n-1</li>
                            <li>Calculate mid = (low + high) / 2</li>
                            <li>If arr[mid] == target → return mid</li>
                            <li>If arr[mid] {"<"} target → low = mid + 1 (search right)</li>
                            <li>If arr[mid] {">"} target → high = mid - 1 (search left)</li>
                            <li>Repeat until low {">"} high → return -1</li>
                        </ol>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Important Note — Overflow Fix</h3>
                        <p className="text-slate-300 mb-2">
                            Never write <code className="text-red-400 bg-slate-900 px-1 rounded">mid = (low + high) / 2</code> — it can cause integer overflow for large arrays.
                        </p>
                        <p className="text-cyan-400 font-semibold font-mono">
                            mid = low + (high - low) / 2  ✓ Safe
                        </p>
                    </NoteBox>

                    <Card>
                        <CardTitle>Iterative Binary Search — C Code</CardTitle>
                        <pre className="bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`#include <stdio.h>

int binarySearch(int arr[], int n, int target) {
    int low = 0, high = n - 1;

    while (low <= high) {
        int mid = low + (high - low) / 2;  // safe mid calculation

        if (arr[mid] == target)
            return mid;
        else if (arr[mid] < target)
            low = mid + 1;   // search right half
        else
            high = mid - 1;  // search left half
    }
    return -1;  // not found
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 45, 56, 72};
    int n = 10;
    int target = 23;

    int result = binarySearch(arr, n, target);

    if (result != -1)
        printf("Found at index %d\\n", result);  // Found at index 5
    else
        printf("Not found\\n");

    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>Recursive Binary Search — C Code</CardTitle>
                        <pre className="bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`#include <stdio.h>

int binarySearchRec(int arr[], int low, int high, int target) {
    if (low > high)
        return -1;  // base case — not found

    int mid = low + (high - low) / 2;

    if (arr[mid] == target)
        return mid;
    else if (arr[mid] < target)
        return binarySearchRec(arr, mid + 1, high, target);  // right
    else
        return binarySearchRec(arr, low, mid - 1, target);   // left
}

int main() {
    int arr[] = {2, 5, 8, 12, 16, 23, 38, 45, 56, 72};
    int n = 10;

    int result = binarySearchRec(arr, 0, n - 1, 23);
    printf("Found at index %d\\n", result);  // Found at index 5

    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>Iterative vs Recursive — Binary Search</CardTitle>
                        <div className="overflow-hidden max-w-full">
                            <table className="w-full table-fixed text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm border-collapse">
                                <thead>
                                    <tr className="bg-slate-950">
                                        <th className="text-left p-3 text-cyan-400 border-b border-slate-700">Feature</th>
                                        <th className="text-center p-3 text-cyan-400 border-b border-slate-700">Iterative</th>
                                        <th className="text-center p-3 text-cyan-400 border-b border-slate-700">Recursive</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["Time Complexity", "O(log n)", "O(log n)"],
                                        ["Space Complexity", "O(1)", "O(log n) — call stack"],
                                        ["Preferred for", "Memory efficiency", "Clean readable code"],
                                        ["Risk", "None", "Stack overflow for huge n"],
                                    ].map(([feat, it, rec], i) => (
                                        <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-700/30">
                                            <td className="p-1 sm:p-2 lg:p-3 text-slate-300 font-semibold">{feat}</td>
                                            <td className="p-1 sm:p-2 lg:p-3 text-center text-yellow-300">{it}</td>
                                            <td className="p-1 sm:p-2 lg:p-3 text-center text-green-400">{rec}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    <TipBox>
                        <h3 className="text-sm sm:text-base lg:text-xl font-bold text-cyan-400 mb-2">AKTU / GATE Tip</h3>
                        <ul className="list-disc pl-4 sm:pl-6 text-slate-300 space-y-1 text-[8px] sm:text-xs lg:text-base">
                            <li>Binary Search only works on <strong>sorted arrays</strong></li>
                            <li>Always use <code className="text-cyan-300">mid = low + (high - low) / 2</code></li>
                            <li>Iterative is preferred — O(1) space vs O(log n) recursive</li>
                            <li>Number of comparisons = ⌊log₂(n)⌋ + 1</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* TERNARY SEARCH */}
                <Section id="ternary">
                    <SectionTitle>Ternary Search</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Similar to Binary Search but divides the array into{" "}
                        <span className="text-cyan-400 font-semibold">three parts</span> using
                        two mid points. Eliminates one-third of the search space each step.
                        Requires a <span className="text-cyan-400 font-semibold">sorted array</span>.
                    </p>

                    <Card>
                        <CardTitle>How Ternary Search Works</CardTitle>
                        <div className="bg-slate-950 p-5 rounded-xl text-slate-300 text-sm leading-7 mb-4">
                            <p className="text-cyan-400 font-semibold mb-2">Given sorted array A[low...high], find target:</p>
                            <p>m1 = low + (high - low) / 3</p>
                            <p>m2 = high - (high - low) / 3</p>
                            <br />
                            <p>If A[m1] == target → found at m1</p>
                            <p>If A[m2] == target → found at m2</p>
                            <p>If target {"<"} A[m1] → search [low, m1-1]</p>
                            <p>If target {">"} A[m2] → search [m2+1, high]</p>
                            <p>Else → search [m1+1, m2-1]</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Ternary Search</CardTitle>
                        <pre className="bg-slate-950 p-2 sm:p-3 lg:p-5 rounded-lg sm:rounded-xl max-w-full overflow-hidden whitespace-pre-wrap break-words text-green-400 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm leading-3 sm:leading-4 lg:leading-7">
{`#include <stdio.h>

int ternarySearch(int arr[], int low, int high, int target) {
    if (low > high)
        return -1;  // not found

    int m1 = low + (high - low) / 3;
    int m2 = high - (high - low) / 3;

    if (arr[m1] == target) return m1;
    if (arr[m2] == target) return m2;

    if (target < arr[m1])
        return ternarySearch(arr, low, m1 - 1, target);      // left third
    else if (target > arr[m2])
        return ternarySearch(arr, m2 + 1, high, target);     // right third
    else
        return ternarySearch(arr, m1 + 1, m2 - 1, target);  // middle third
}

int main() {
    int arr[] = {1, 3, 5, 7, 9, 11, 13, 15, 17, 19};
    int n = 10;
    int target = 11;

    int result = ternarySearch(arr, 0, n - 1, target);

    if (result != -1)
        printf("Found at index %d\\n", result);  // Found at index 5
    else
        printf("Not found\\n");

    return 0;
}`}
                        </pre>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">Binary vs Ternary — Which is better?</h3>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-300">
                            <div>
                                <p className="text-cyan-300 font-semibold mb-2">Binary Search</p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>1 comparison per step</li>
                                    <li>O(log₂ n) steps</li>
                                    <li>Faster in practice</li>
                                </ul>
                            </div>
                            <div>
                                <p className="text-cyan-300 font-semibold mb-2">Ternary Search</p>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>2 comparisons per step</li>
                                    <li>O(log₃ n) steps</li>
                                    <li>More comparisons overall</li>
                                </ul>
                            </div>
                        </div>
                        <p className="text-yellow-300 mt-4 font-semibold text-sm">
                            ⚠ Binary Search is preferred over Ternary Search for arrays. Ternary Search is useful for unimodal functions in mathematics.
                        </p>
                    </TipBox>
                </Section>

                {/* COMPARISON TABLE */}
                <Section id="comparison">
                    <SectionTitle>Complete Comparison</SectionTitle>
                    <div className="overflow-hidden max-w-full">
                        <table className="w-full table-fixed border border-slate-700 text-[5px] min-[380px]:text-[6px] sm:text-[9px] lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    <th className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-left text-cyan-400">Algorithm</th>
                                    <th className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-center text-cyan-400">Best</th>
                                    <th className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-center text-cyan-400">Average</th>
                                    <th className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-center text-cyan-400">Worst</th>
                                    <th className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-center text-cyan-400">Space</th>
                                    <th className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-center text-cyan-400">Sorted?</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Linear Search",  "O(1)", "O(n)",      "O(n)",      "O(1)", "No"],
                                    ["Binary Search",  "O(1)", "O(log n)",  "O(log n)",  "O(1)", "Yes"],
                                    ["Ternary Search", "O(1)", "O(log₃ n)", "O(log₃ n)", "O(1)", "Yes"],
                                ].map(([algo, best, avg, worst, space, sorted], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-white font-semibold">{algo}</td>
                                        <td className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-center text-green-400 font-mono">{best}</td>
                                        <td className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-center text-yellow-300 font-mono">{avg}</td>
                                        <td className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-center text-red-400 font-mono">{worst}</td>
                                        <td className="p-1 sm:p-2 lg:p-4 border border-slate-700 text-center text-cyan-400 font-mono">{space}</td>
                                        <td className={`p-4 border border-slate-700 text-center font-semibold ${sorted === "Yes" ? "text-red-400" : "text-green-400"}`}>{sorted}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>Searching Algorithms MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">
                        {questions.length} questions covering Linear Search, Binary Search, and Ternary Search.
                    </p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "Find first and last position of element in sorted array",
                        "Search in rotated sorted array",
                        "Find minimum in rotated sorted array",
                        "Find peak element in array",
                        "Search in a 2D sorted matrix",
                        "Find square root using Binary Search",
                        "Find Kth smallest element",
                        "Count occurrences of element in sorted array",
                        "Find target in infinite sorted array",
                        "Aggressive cows — Binary Search on answer",
                    ]} />
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            { num: 704, title: "Binary Search",                             diff: "Easy",   tag: "Binary Search" },
                            { num: 278, title: "First Bad Version",                         diff: "Easy",   tag: "Binary Search" },
                            { num: 35,  title: "Search Insert Position",                    diff: "Easy",   tag: "Binary Search" },
                            { num: 33,  title: "Search in Rotated Sorted Array",            diff: "Medium", tag: "Binary Search" },
                            { num: 34,  title: "Find First and Last Position",              diff: "Medium", tag: "Binary Search" },
                            { num: 153, title: "Find Minimum in Rotated Sorted Array",      diff: "Medium", tag: "Binary Search" },
                            { num: 162, title: "Find Peak Element",                         diff: "Medium", tag: "Binary Search" },
                            { num: 74,  title: "Search a 2D Matrix",                        diff: "Medium", tag: "Binary Search" },
                            { num: 69,  title: "Sqrt(x)",                                   diff: "Easy",   tag: "Binary Search" },
                            { num: 4,   title: "Median of Two Sorted Arrays",               diff: "Hard",   tag: "Binary Search" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-1.5 py-1.5 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-0.5 sm:gap-3 min-w-0">
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-sm w-6 sm:w-8 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap ${
                                        diff === "Easy" ? "bg-green-500/20 text-green-400" :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                        "bg-red-500/20 text-red-400"
                                    }`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-7 lg:mb-10">
                    <h2 className="text-base min-[380px]:text-lg sm:text-xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-4 lg:mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            "Linear Search = O(n) — works on any array",
                            "Binary Search = O(log n) — sorted array only",
                            "Ternary Search = O(log₃ n) — slower than binary in practice",
                            "Binary Search: mid = low + (high - low) / 2",
                            "Iterative Binary Search: O(1) space",
                            "Recursive Binary Search: O(log n) space",
                            "low > high → element not found",
                            "Binary Search on answer — powerful GATE technique",
                            "Search in rotated array — most common interview problem",
                            "Always check if array is sorted before choosing algorithm",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm leading-4 sm:leading-5">
                                <span className="text-cyan-400 mt-0.5">✓</span>
                                <span>{note}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Searching;