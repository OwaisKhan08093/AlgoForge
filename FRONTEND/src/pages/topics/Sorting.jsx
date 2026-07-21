


import { useState, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives
───────────────────────────────────────── */

function SectionTitle({ children }) {
    return <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-5 leading-tight">{children}</h2>;
}

function Card({ children, className = "" }) {
    return (
        <div className={`bg-slate-800 p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 min-w-0 ${className}`}>
            {children}
        </div>
    );
}

function CardTitle({ children }) {
    return <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-300 mb-3 sm:mb-4 leading-tight">{children}</h3>;
}

function NoteBox({ children }) {
    return (
        <div className="bg-yellow-500/10 border border-yellow-500 p-5 rounded-2xl mb-6">
            {children}
        </div>
    );
}

function TipBox({ children }) {
    return (
        <div className="bg-cyan-500/10 border border-cyan-500 p-6 rounded-2xl">
            {children}
        </div>
    );
}

function BulletList({ items }) {
    return (
        <ul className="list-disc pl-8 text-slate-300 space-y-3 text-lg">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    );
}

function Section({ children, id }) {
    return (
        <div id={id} className="bg-slate-900 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-8 lg:mb-10 scroll-mt-6 min-w-0 overflow-hidden">
            {children}
        </div>
    );
}

function ComplexityBar({ best, average, worst, space, stable, inPlace }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-3 mb-4 sm:mb-6">
            {[
                { label: "Best Case",    val: best,    color: "text-green-400",  bg: "bg-green-500/10 border-green-600" },
                { label: "Average Case", val: average, color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                { label: "Worst Case",   val: worst,   color: "text-red-400",    bg: "bg-red-500/10 border-red-600" },
                { label: "Space",        val: space,   color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-600" },
                { label: "Stable",       val: stable,  color: stable === "Yes" ? "text-green-400" : "text-red-400", bg: stable === "Yes" ? "bg-green-500/10 border-green-600" : "bg-red-500/10 border-red-600" },
                { label: "In-Place",     val: inPlace, color: inPlace === "Yes" ? "text-green-400" : "text-red-400", bg: inPlace === "Yes" ? "bg-green-500/10 border-green-600" : "bg-red-500/10 border-red-600" },
            ].map(({ label, val, color, bg }) => (
                <div key={label} className={`border rounded-lg sm:rounded-xl p-1.5 sm:p-3 text-center ${bg}`}>
                    <p className="text-slate-400 text-[9px] sm:text-xs mb-0.5 sm:mb-1">{label}</p>
                    <p className={`font-bold font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs ${color}`}>{val}</p>
                </div>
            ))}
        </div>
    );
}

/* ─────────────────────────────────────────
   Generic Sort Visualizer (Array Box Style)
───────────────────────────────────────── */

function SortVisualizer({ title, sortFn }) {
    const INIT = [64, 34, 25, 12, 22, 11, 90, 45];
    const [arr, setArr] = useState([...INIT]);
    const [comparing, setComparing] = useState([]);
    const [swapping, setSwapping] = useState([]);
    const [sorted, setSorted] = useState([]);
    const [labels, setLabels] = useState({}); // { index: "min" | "key" | "j" }
    const [running, setRunning] = useState(false);
    const [done, setDone] = useState(false);
    const stopRef = useRef(false);

    const reset = () => {
        stopRef.current = true;
        setTimeout(() => {
            setArr([...INIT]);
            setComparing([]);
            setSwapping([]);
            setSorted([]);
            setLabels({});
            setDone(false);
            setRunning(false);
            stopRef.current = false;
        }, 100);
    };

    const delay = (ms) => new Promise((r) => setTimeout(r, ms));

    const run = async () => {
        stopRef.current = false;
        setRunning(true);
        setDone(false);
        setSorted([]);
        setLabels({});
        const a = [...INIT];
        await sortFn(a, setArr, setComparing, setSwapping, setSorted, delay, stopRef, setLabels);
        if (!stopRef.current) {
            setComparing([]);
            setSwapping([]);
            setLabels({});
            setSorted([...Array(a.length).keys()]);
            setDone(true);
        }
        setRunning(false);
    };

    const labelStyle = {
        min:  "bg-purple-500 text-white",
        key:  "bg-pink-500 text-white",
        j:    "bg-orange-500 text-black",
    };

    return (
        <Card>
            <CardTitle>{title} — Live Visualizer</CardTitle>

            {/* ARRAY BOXES */}
            <div className="grid grid-cols-8 gap-[2px] min-[380px]:gap-1 sm:gap-2 lg:gap-2 mb-3 sm:mb-4 w-full max-w-full lg:w-fit lg:mx-auto">
                {arr.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-0.5 sm:gap-1 min-w-0 w-full lg:w-16">
                        {/* label tag (min / key / j) sits above the box */}
                        <div className="h-3 sm:h-5 flex items-center justify-center w-full">
                            {labels[i] && (
                                <span className={`text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-1.5 py-px sm:py-0.5 rounded-full ${labelStyle[labels[i]] || "bg-slate-500 text-white"}`}>
                                    {labels[i]}
                                </span>
                            )}
                        </div>
                        <div
                            className={`w-[24px] h-[24px] min-[380px]:w-[28px] min-[380px]:h-[28px] sm:w-12 sm:h-12 lg:w-14 lg:h-14 flex items-center justify-center rounded-md sm:rounded-lg border sm:border-2 font-mono font-bold text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs lg:text-lg transition-all duration-200 mx-auto
                            ${sorted.includes(i)    ? "bg-green-500/20 border-green-500 text-green-300"   :
                              swapping.includes(i)  ? "bg-red-500/20 border-red-500 text-red-300 scale-110" :
                              comparing.includes(i) ? "bg-yellow-500/20 border-yellow-500 text-yellow-300" :
                              labels[i]             ? "bg-slate-700 border-purple-400 text-cyan-300" :
                              "bg-slate-700 border-slate-600 text-cyan-300"}`}
                        >
                            {val}
                        </div>
                        <span className="text-[6px] min-[380px]:text-[7px] sm:text-[10px] text-slate-500 font-mono w-full text-center">{i}</span>
                    </div>
                ))}
            </div>

            <div className="flex gap-x-2 gap-y-1 sm:gap-4 mb-3 sm:mb-4 text-[8px] sm:text-xs text-slate-400 flex-wrap">
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-slate-700 border border-slate-600 inline-block" />Unsorted</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-500/20 border border-yellow-500 inline-block" />Comparing</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500/20 border border-red-500 inline-block" />Swapping</span>
                <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500/20 border border-green-500 inline-block" />Sorted</span>
                {title === "Selection Sort" && (
                    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-purple-500 inline-block" />min (current minimum found so far)</span>
                )}
                {title === "Insertion Sort" && (
                    <>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-pink-500 inline-block" />key (element being inserted)</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-orange-500 inline-block" />j (element being compared/shifted)</span>
                    </>
                )}
            </div>

            <div className="flex gap-3">
                <button onClick={run} disabled={running}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-5 py-2 rounded-xl font-bold text-sm transition-all">
                    {running ? "Sorting..." : "▶ Sort"}
                </button>
                <button onClick={reset}
                    className="bg-slate-700 hover:bg-slate-600 text-white px-5 py-2 rounded-xl font-bold text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs transition-all">
                    Reset
                </button>
            </div>
            {done && <p className="text-green-400 text-sm font-semibold mt-3">✓ Array sorted successfully!</p>}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Sort Algorithm Functions
───────────────────────────────────────── */

async function bubbleSortFn(a, setArr, setComparing, setSwapping, setSorted, delay, stopRef) {
    const n = a.length;
    const sortedIdx = [];
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (stopRef.current) return;
            setComparing([j, j + 1]);
            await delay(300);
            if (a[j] > a[j + 1]) {
                setSwapping([j, j + 1]);
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                setArr([...a]);
                await delay(300);
                swapped = true;
            }
        }
        sortedIdx.push(n - 1 - i);
        setSorted([...sortedIdx]);
        if (!swapped) break;
    }
    sortedIdx.push(0);
    setSorted([...sortedIdx]);
}

async function selectionSortFn(a, setArr, setComparing, setSwapping, setSorted, delay, stopRef, setLabels) {
    const n = a.length;
    const sortedIdx = [];
    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        setLabels({ [minIdx]: "min" });           // start of pass: current element is the min so far
        for (let j = i + 1; j < n; j++) {
            if (stopRef.current) return;
            setComparing([minIdx, j]);
            await delay(300);
            if (a[j] < a[minIdx]) {
                minIdx = j;
                setLabels({ [minIdx]: "min" });   // found a new minimum — move the "min" tag to it
                await delay(150);
            }
        }
        if (minIdx !== i) {
            setSwapping([i, minIdx]);
            [a[i], a[minIdx]] = [a[minIdx], a[i]];
            setArr([...a]);
            await delay(300);
        }
        setLabels({});                             // clear "min" tag once this pass's minimum is placed
        sortedIdx.push(i);
        setSorted([...sortedIdx]);
    }
    sortedIdx.push(n - 1);
    setSorted([...sortedIdx]);
}

async function insertionSortFn(a, setArr, setComparing, setSwapping, setSorted, delay, stopRef, setLabels) {
    const n = a.length;
    for (let i = 1; i < n; i++) {
        if (stopRef.current) return;
        let key = a[i];
        let j = i - 1;
        setLabels({ [i]: "key" });          // "key" tag starts on the element being picked up
        setComparing([i]);
        await delay(300);
        while (j >= 0 && a[j] > key) {
            if (stopRef.current) return;
            setLabels({ [j + 1]: "key", [j]: "j" });  // key's empty slot is j+1, j is being compared/shifted
            setSwapping([j, j + 1]);
            a[j + 1] = a[j];
            setArr([...a]);
            await delay(300);
            j--;
        }
        setLabels({ [j + 1]: "key" });      // key is about to drop into its final slot for this pass
        await delay(150);
        a[j + 1] = key;
        setArr([...a]);
        setLabels({});                      // clear tags once key is placed
        await delay(200);
    }
    setSorted([...Array(n).keys()]);
}

async function quickSortFn(a, setArr, setComparing, setSwapping, setSorted, delay, stopRef) {
    const sortedIdx = new Set();
    async function partition(low, high) {
        let pivot = a[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
            if (stopRef.current) return low;
            setComparing([j, high]);
            await delay(300);
            if (a[j] <= pivot) {
                i++;
                setSwapping([i, j]);
                [a[i], a[j]] = [a[j], a[i]];
                setArr([...a]);
                await delay(300);
            }
        }
        [a[i + 1], a[high]] = [a[high], a[i + 1]];
        setArr([...a]);
        sortedIdx.add(i + 1);
        setSorted([...sortedIdx]);
        await delay(300);
        return i + 1;
    }
    async function qs(low, high) {
        if (low < high) {
            const pi = await partition(low, high);
            await qs(low, pi - 1);
            await qs(pi + 1, high);
        } else if (low === high) {
            sortedIdx.add(low);
            setSorted([...sortedIdx]);
        }
    }
    await qs(0, a.length - 1);
}

async function mergeSortFn(a, setArr, setComparing, setSwapping, setSorted, delay, stopRef) {
    async function merge(left, mid, right) {
        const L = a.slice(left, mid + 1);
        const R = a.slice(mid + 1, right + 1);
        let i = 0, j = 0, k = left;
        while (i < L.length && j < R.length) {
            if (stopRef.current) return;
            setComparing([left + i, mid + 1 + j]);
            await delay(300);
            if (L[i] <= R[j]) { a[k++] = L[i++]; }
            else               { a[k++] = R[j++]; }
            setSwapping([k - 1]);
            setArr([...a]);
            await delay(200);
        }
        while (i < L.length) { a[k++] = L[i++]; setArr([...a]); await delay(100); }
        while (j < R.length) { a[k++] = R[j++]; setArr([...a]); await delay(100); }
    }
    async function ms(left, right) {
        if (left < right) {
            const mid = Math.floor((left + right) / 2);
            await ms(left, mid);
            await ms(mid + 1, right);
            await merge(left, mid, right);
        }
    }
    await ms(0, a.length - 1);
    setSorted([...Array(a.length).keys()]);
}

async function heapSortFn(a, setArr, setComparing, setSwapping, setSorted, delay, stopRef) {
    const n = a.length;
    async function heapify(size, i) {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        setComparing([i, l, r]);
        await delay(250);
        if (l < size && a[l] > a[largest]) largest = l;
        if (r < size && a[r] > a[largest]) largest = r;
        if (largest !== i) {
            setSwapping([i, largest]);
            [a[i], a[largest]] = [a[largest], a[i]];
            setArr([...a]);
            await delay(300);
            await heapify(size, largest);
        }
    }
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i);
    const sortedIdx = [];
    for (let i = n - 1; i > 0; i--) {
        if (stopRef.current) return;
        setSwapping([0, i]);
        [a[0], a[i]] = [a[i], a[0]];
        setArr([...a]);
        sortedIdx.push(i);
        setSorted([...sortedIdx]);
        await delay(300);
        await heapify(i, 0);
    }
    sortedIdx.push(0);
    setSorted([...sortedIdx]);
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */

const questions = [
    {
        question: "What is the worst case time complexity of Bubble Sort?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        answer: "O(n²)",
        explanation: "Bubble Sort has two nested loops each running up to n times — giving O(n²) comparisons in the worst case (reverse sorted array).",
    },
    {
        question: "Which sorting algorithm is best for nearly sorted arrays?",
        options: ["Quick Sort", "Merge Sort", "Insertion Sort", "Selection Sort"],
        answer: "Insertion Sort",
        explanation: "Insertion Sort is O(n) on nearly sorted arrays since very few shifts are needed — it is the only comparison sort with O(n) best case.",
    },
    {
        question: "What is the best case time complexity of Quick Sort?",
        options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
        answer: "O(n log n)",
        explanation: "Best case occurs when pivot always divides the array into two equal halves, giving a balanced recursion tree of depth log n.",
    },
    {
        question: "Which sorting algorithm is stable?",
        options: ["Quick Sort", "Heap Sort", "Selection Sort", "Merge Sort"],
        answer: "Merge Sort",
        explanation: "Merge Sort is stable — equal elements maintain their original relative order. Quick Sort and Heap Sort are NOT stable.",
    },
    {
        question: "What is the space complexity of Merge Sort?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(n)",
        explanation: "Merge Sort requires O(n) auxiliary space for the temporary arrays used during the merge step.",
    },
    {
        question: "What is the worst case time complexity of Quick Sort?",
        options: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"],
        answer: "O(n²)",
        explanation: "Worst case occurs when pivot is always the smallest or largest element (sorted/reverse-sorted array with last-element pivot). Leads to n-1 recursive calls.",
    },
    {
        question: "Counting Sort is most efficient when:",
        options: [
            "Elements are large integers",
            "Range of elements (k) is small compared to n",
            "Array is nearly sorted",
            "Array has many duplicates",
        ],
        answer: "Range of elements (k) is small compared to n",
        explanation: "Counting Sort is O(n + k). When k = O(n), it runs in linear O(n) time — faster than any comparison-based sort.",
    },
    {
        question: "What is the time complexity of Heap Sort?",
        options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
        answer: "O(n log n)",
        explanation: "Building the max heap takes O(n). Each of the n extractions requires O(log n) heapify. Total: O(n) + O(n log n) = O(n log n).",
    },
    {
        question: "Radix Sort processes digits from:",
        options: [
            "Most significant to least significant",
            "Least significant to most significant",
            "Random order",
            "Middle digit outward",
        ],
        answer: "Least significant to most significant",
        explanation: "LSD Radix Sort starts from the rightmost (least significant) digit and moves left, using a stable sort at each pass.",
    },
    {
        question: "Which sort has O(1) auxiliary space and O(n log n) guaranteed time?",
        options: ["Merge Sort", "Counting Sort", "Quick Sort", "Heap Sort"],
        answer: "Heap Sort",
        explanation: "Heap Sort is in-place (O(1) space) and always O(n log n). Merge Sort uses O(n) space. Quick Sort degrades to O(n²) in worst case.",
    },
    {
        question: "What is the time complexity of Selection Sort in the best case?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        answer: "O(n²)",
        explanation: "Selection Sort always scans the entire unsorted portion to find the minimum, regardless of input order — so even the best case is O(n²).",
    },
    {
        question: "Which of the following sorting algorithms is NOT stable?",
        options: ["Insertion Sort", "Bubble Sort", "Selection Sort", "Merge Sort"],
        answer: "Selection Sort",
        explanation: "Selection Sort can swap a far-away minimum past equal elements, changing their relative order — making it unstable.",
    },
    {
        question: "How many swaps does Selection Sort perform at most for an array of size n?",
        options: ["n(n-1)/2", "n-1", "n²", "log n"],
        answer: "n-1",
        explanation: "Selection Sort performs at most one swap per pass, and there are n-1 passes — giving at most n-1 swaps, far fewer than Bubble Sort.",
    },
    {
        question: "In Quick Sort using the Lomuto partition scheme, the pivot is usually chosen as:",
        options: ["The first element", "The middle element", "The last element", "A random element from the sorted part"],
        answer: "The last element",
        explanation: "The classic Lomuto partition scheme picks arr[high] (the last element) as the pivot and partitions around it.",
    },
    {
        question: "What does the partition step in Quick Sort return?",
        options: ["The sorted array", "The index of the pivot's final position", "The smallest element", "The number of swaps made"],
        answer: "The index of the pivot's final position",
        explanation: "Partition places the pivot in its correct sorted position and returns that index, which is then used to recursively sort both sides.",
    },
    {
        question: "Which technique helps avoid Quick Sort's O(n²) worst case on sorted arrays?",
        options: ["Always picking the first element as pivot", "Using a random or median-of-three pivot", "Increasing array size", "Using more comparisons"],
        answer: "Using a random or median-of-three pivot",
        explanation: "Randomizing the pivot or using median-of-three avoids consistently picking the smallest/largest element as pivot, preventing the O(n²) degradation.",
    },
    {
        question: "Merge Sort follows which algorithmic paradigm?",
        options: ["Greedy", "Dynamic Programming", "Divide and Conquer", "Backtracking"],
        answer: "Divide and Conquer",
        explanation: "Merge Sort divides the array into halves, recursively sorts each half, then conquers by merging the sorted halves back together.",
    },
    {
        question: "In Merge Sort, what is the recursion depth for an array of size n?",
        options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
        answer: "O(log n)",
        explanation: "Each recursive call halves the array, so the recursion tree has a depth of log n, requiring O(log n) stack space.",
    },
    {
        question: "Why is Merge Sort preferred over Quick Sort for linked lists?",
        options: [
            "Merge Sort is always faster",
            "Merge Sort doesn't need random access to elements",
            "Linked lists cannot be sorted with Quick Sort",
            "Merge Sort uses less memory on linked lists",
        ],
        answer: "Merge Sort doesn't need random access to elements",
        explanation: "Quick Sort's partitioning relies on efficient random access (array indexing), which linked lists lack. Merge Sort only needs sequential access.",
    },
    {
        question: "What is the index of the last non-leaf node used to start building a max heap for an array of size n?",
        options: ["n - 1", "n / 2", "n/2 - 1", "log n"],
        answer: "n/2 - 1",
        explanation: "The last non-leaf (internal) node in a 0-indexed array-based heap is at index n/2 - 1; heapify starts from there going up to the root.",
    },
    {
        question: "Why is Heap Sort generally slower in practice than Quick Sort despite having the same average time complexity?",
        options: [
            "Heap Sort uses more comparisons in total",
            "Heap Sort has poor cache locality due to non-contiguous memory access",
            "Heap Sort is not in-place",
            "Heap Sort requires extra O(n) memory",
        ],
        answer: "Heap Sort has poor cache locality due to non-contiguous memory access",
        explanation: "Heap operations jump between parent and child indices (i, 2i+1, 2i+2), which are often far apart in memory, hurting cache performance compared to Quick Sort's contiguous scans.",
    },
    {
        question: "In Heap Sort, after building the max heap, how is the array sorted?",
        options: [
            "By repeatedly inserting new elements",
            "By repeatedly swapping the root with the last element and re-heapifying",
            "By merging two heaps",
            "By counting digit occurrences",
        ],
        answer: "By repeatedly swapping the root with the last element and re-heapifying",
        explanation: "The maximum (root) is swapped to the end of the heap, the heap size is reduced by 1, and heapify is called again on the root — repeated until sorted.",
    },
    {
        question: "What is the time complexity of building a max heap from an unsorted array of n elements?",
        options: ["O(n log n)", "O(n)", "O(log n)", "O(n²)"],
        answer: "O(n)",
        explanation: "Although a single heapify call is O(log n), building the entire heap bottom-up amortizes to O(n) total time due to most nodes being near the bottom.",
    },
    {
        question: "Counting Sort cannot be used directly on which type of data?",
        options: ["Small positive integers", "Negative or floating-point numbers without modification", "Characters (ASCII values)", "Array indices"],
        answer: "Negative or floating-point numbers without modification",
        explanation: "Counting Sort relies on using values as direct array indices, so it needs modification (offsetting) to handle negative numbers, and cannot directly handle floats.",
    },
    {
        question: "What does the prefix sum step in Counting Sort calculate?",
        options: [
            "The total number of elements",
            "The cumulative count, giving each value's correct output position",
            "The average of all elements",
            "The number of duplicate elements",
        ],
        answer: "The cumulative count, giving each value's correct output position",
        explanation: "After counting occurrences, the prefix sum transforms count[i] into 'how many elements are ≤ i', which directly maps to output array positions.",
    },
    {
        question: "Why must Counting Sort build its output array by iterating from right to left (last to first)?",
        options: [
            "It's faster that way",
            "To preserve stability — maintaining the relative order of equal elements",
            "To reduce memory usage",
            "It has no real reason, either direction works the same",
        ],
        answer: "To preserve stability — maintaining the relative order of equal elements",
        explanation: "Iterating right to left ensures that when multiple equal elements exist, the one appearing later in the input is placed later in the output, preserving original order.",
    },
    {
        question: "What determines the number of passes Radix Sort performs?",
        options: [
            "The size of the array (n)",
            "The number of digits in the maximum element",
            "The range of values (k)",
            "Whether the array is already sorted",
        ],
        answer: "The number of digits in the maximum element",
        explanation: "Radix Sort performs one pass per digit position, so an element with d digits requires d total passes through Counting Sort.",
    },
    {
        question: "Which sorting algorithm is typically used as a subroutine inside Radix Sort?",
        options: ["Quick Sort", "Merge Sort", "Counting Sort", "Heap Sort"],
        answer: "Counting Sort",
        explanation: "Radix Sort applies a stable Counting Sort on each digit position (units, tens, hundreds, etc.) to incrementally build the fully sorted order.",
    },
    {
        question: "What is a key limitation of Radix Sort compared to comparison-based sorts?",
        options: [
            "It cannot be made stable",
            "It typically only works well on integers or fixed-format data, and needs modification for negative numbers",
            "It always runs slower than O(n log n)",
            "It cannot sort large datasets",
        ],
        answer: "It typically only works well on integers or fixed-format data, and needs modification for negative numbers",
        explanation: "Radix Sort depends on extracting digits, so it's naturally suited to non-negative integers or fixed-width data; negative numbers and arbitrary objects require extra handling.",
    },
    {
        question: "Which sorting algorithms are described as 'comparison sorts'?",
        options: [
            "Algorithms that only work on sorted arrays",
            "Algorithms that determine order by comparing pairs of elements",
            "Algorithms that count element frequencies",
            "Algorithms that use hashing",
        ],
        answer: "Algorithms that determine order by comparing pairs of elements",
        explanation: "Bubble, Selection, Insertion, Quick, Merge, and Heap Sort are comparison sorts — they decide ordering using comparisons, which bounds them at Ω(n log n) in the worst case.",
    },
    {
        question: "What is the theoretical lower bound for any comparison-based sorting algorithm?",
        options: ["O(n)", "O(log n)", "Ω(n log n)", "O(n²)"],
        answer: "Ω(n log n)",
        explanation: "Comparison sorts cannot beat Ω(n log n) in the worst case — this is proven using a decision-tree argument on the n! possible orderings of the input.",
    },
    {
        question: "Which non-comparison sorts can beat the Ω(n log n) lower bound?",
        options: ["Quick Sort and Merge Sort", "Counting Sort and Radix Sort", "Heap Sort and Bubble Sort", "Insertion Sort only"],
        answer: "Counting Sort and Radix Sort",
        explanation: "Counting Sort (O(n+k)) and Radix Sort (O(nk)) don't rely on pairwise comparisons, so they can achieve linear time under the right conditions, bypassing the comparison-sort lower bound.",
    },
    {
        question: "Which sorting algorithm is considered an 'online' algorithm, meaning it can sort data as it arrives?",
        options: ["Quick Sort", "Heap Sort", "Insertion Sort", "Counting Sort"],
        answer: "Insertion Sort",
        explanation: "Insertion Sort can process and insert each new element into the sorted portion as it arrives, without needing the full dataset upfront — making it naturally online.",
    },
    {
        question: "Which sorting algorithm is generally the best choice for external sorting (data too large to fit in RAM)?",
        options: ["Quick Sort", "Merge Sort", "Selection Sort", "Heap Sort"],
        answer: "Merge Sort",
        explanation: "Merge Sort's sequential merge step works naturally on sorted chunks ('runs') read from disk, making it the standard choice for external sorting of huge datasets.",
    },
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
    const restart = () => { setCurrent(0); setScore(0); setSelected(null); setDone(false); };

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
                <button onClick={restart} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-8 py-3 rounded-xl font-bold text-lg transition-all">Restart Quiz</button>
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
            <h3 className="text-sm sm:text-lg lg:text-xl text-white mb-4 sm:mb-6 leading-5 sm:leading-8">{q.question}</h3>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-3">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-2 sm:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[9px] min-[380px]:text-[10px] sm:text-sm font-medium ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
                            <span className="text-slate-500 mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>{opt}
                        </button>
                    );
                })}
            </div>
            {selected && (
                <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-5">
                    <p className="text-sm text-slate-400 leading-6">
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

function Sorting() {
    return (
        <div className="bg-slate-950 min-h-screen text-white">
            <Navbar />
            <div className="w-full max-w-none px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-7 sm:mb-10 lg:mb-14">
                    <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">Algorithms</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-6 leading-tight">Sorting Algorithms</h1>
                    <p className="text-sm sm:text-base lg:text-xl text-slate-300 leading-6 sm:leading-7 lg:leading-9 max-w-3xl">
                        Sorting rearranges elements in a specific order — ascending or descending.
                        It is the most fundamental operation in computer science and forms the
                        foundation for searching, databases, compilers, and most real-world systems.
                    </p>
                </div>

                {/* OVERVIEW TABLE */}
                <Section id="overview">
                    <SectionTitle>All Sorting Algorithms — At a Glance</SectionTitle>
                    <div className="w-full max-w-full overflow-hidden">
                        <table className="w-full table-fixed border border-slate-700 text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Algorithm", "Best", "Average", "Worst", "Space", "Stable?", "In-Place?", "Method"].map((h) => (
                                        <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400 text-left break-words leading-tight">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Bubble Sort",    "O(n)",       "O(n²)",      "O(n²)",      "O(1)",   "✅ Yes", "✅ Yes", "Comparison"],
                                    ["Selection Sort", "O(n²)",      "O(n²)",      "O(n²)",      "O(1)",   "❌ No",  "✅ Yes", "Comparison"],
                                    ["Insertion Sort", "O(n)",       "O(n²)",      "O(n²)",      "O(1)",   "✅ Yes", "✅ Yes", "Comparison"],
                                    ["Quick Sort",     "O(n log n)", "O(n log n)", "O(n²)",      "O(log n)","❌ No", "✅ Yes", "Divide & Conquer"],
                                    ["Merge Sort",     "O(n log n)", "O(n log n)", "O(n log n)", "O(n)",   "✅ Yes", "❌ No",  "Divide & Conquer"],
                                    ["Heap Sort",      "O(n log n)", "O(n log n)", "O(n log n)", "O(1)",   "❌ No",  "✅ Yes", "Comparison"],
                                    ["Counting Sort",  "O(n+k)",     "O(n+k)",     "O(n+k)",     "O(k)",   "✅ Yes", "❌ No",  "Non-comparison"],
                                    ["Radix Sort",     "O(nk)",      "O(nk)",      "O(nk)",      "O(n+k)", "✅ Yes", "❌ No",  "Non-comparison"],
                                ].map(([algo, best, avg, worst, space, stable, inPlace, method], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-white font-semibold">{algo}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-green-400 font-mono">{best}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-yellow-300 font-mono">{avg}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-red-400 font-mono">{worst}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400 font-mono">{space}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700">{stable}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700">{inPlace}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-slate-400">{method}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 grid sm:grid-cols-2 gap-4">
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">✅ Stable Sorts</h3>
                            <p className="text-slate-300 text-sm leading-7">
                                A sort is <span className="text-cyan-400 font-semibold">stable</span> if equal elements
                                maintain their original relative order after sorting.<br />
                                <span className="text-green-400">Stable: </span>Bubble, Insertion, Merge, Counting, Radix
                            </p>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">📦 In-Place Sorts</h3>
                            <p className="text-slate-300 text-sm leading-7">
                                An <span className="text-cyan-400 font-semibold">in-place</span> sort uses O(1) extra memory
                                — it sorts within the original array.<br />
                                <span className="text-green-400">In-Place: </span>Bubble, Selection, Insertion, Quick, Heap
                            </p>
                        </div>
                    </div>
                </Section>

                {/* ══════════════════════════════════════
                    1. BUBBLE SORT
                ══════════════════════════════════════ */}
                <Section id="bubble">
                    <SectionTitle>1. Bubble Sort</SectionTitle>

                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        The simplest sorting algorithm. Repeatedly scans the array and
                        <span className="text-cyan-400 font-semibold"> swaps adjacent elements</span> that are out of order.
                        After each pass, the largest unsorted element "bubbles up" to its final position at the end.
                        Named after the way larger elements rise to the top like bubbles.
                    </p>

                    <ComplexityBar
                        best="O(n)" average="O(n²)" worst="O(n²)"
                        space="O(1)" stable="Yes" inPlace="Yes"
                    />

                    <SortVisualizer title="Bubble Sort" sortFn={bubbleSortFn} />

                    <Card>
                        <CardTitle>How It Works — Step by Step</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-5 rounded-lg sm:rounded-xl text-[9px] min-[380px]:text-[10px] sm:text-sm leading-4 sm:leading-7 text-slate-300">
                            <p className="text-cyan-400 font-semibold mb-2">Array: [64, 34, 25, 12, 22]</p>
                            <p className="text-yellow-300">Pass 1:</p>
                            <p>[<span className="text-red-400">64,34</span>,25,12,22] → swap → [34,<span className="text-red-400">64,25</span>,12,22] → swap → [34,25,<span className="text-red-400">64,12</span>,22] → swap → [34,25,12,<span className="text-red-400">64,22</span>] → swap → [34,25,12,22,<span className="text-green-400">64</span>]</p>
                            <p className="text-yellow-300 mt-2">Pass 2:</p>
                            <p>[<span className="text-red-400">34,25</span>,12,22,64] → swap → [25,<span className="text-red-400">34,12</span>,22,64] → swap → [25,12,<span className="text-red-400">34,22</span>,64] → swap → [25,12,22,<span className="text-green-400">34</span>,64]</p>
                            <p className="text-slate-500 mt-2">... continues until fully sorted</p>
                            <p className="text-green-400 mt-2">Final: [12, 22, 25, 34, 64]</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>Algorithm — Pseudocode</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`BubbleSort(arr, n):
    for i = 0 to n-2:
        swapped = false
        for j = 0 to n-i-2:
            if arr[j] > arr[j+1]:
                swap(arr[j], arr[j+1])
                swapped = true
        if swapped == false:
            break  // array already sorted — early exit`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Bubble Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <stdio.h>

void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {

        int swapped = 0;  // optimisation flag

        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // swap arr[j] and arr[j+1]
                int temp  = arr[j];
                arr[j]    = arr[j + 1];
                arr[j + 1]= temp;
                swapped   = 1;
            }
        }

        // no swap in this pass → already sorted
        if (swapped == 0) break;
    }
}

void printArr(int arr[], int n) {
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);
    printf("\\n");
}

int main() {
    int arr[] = {64, 34, 25, 12, 22, 11, 90};
    int n = 7;

    printf("Before: "); printArr(arr, n);
    bubbleSort(arr, n);
    printf("After:  "); printArr(arr, n);
    // After: 11 12 22 25 34 64 90

    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Bubble Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <iostream>
#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    vector<int> arr = {64, 34, 25, 12, 22, 11, 90};
    bubbleSort(arr);
    for (int x : arr) cout << x << " ";  // 11 12 22 25 34 64 90
    return 0;
}`}
                        </pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-3">Why Best Case is O(n)?</h3>
                        <p className="text-slate-300 leading-7">
                            With the <span className="text-cyan-400 font-semibold">swapped flag optimisation</span>:
                            if no swaps occur in a complete pass, the array is already sorted and we break out immediately.
                            On an already-sorted array, only 1 pass is needed → O(n).
                            Without the flag, best case is still O(n²).
                        </p>
                    </NoteBox>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>After pass i, the last i elements are in their final sorted position</li>
                            <li>Maximum comparisons = n(n-1)/2</li>
                            <li>Maximum swaps = n(n-1)/2 (each comparison may lead to a swap)</li>
                            <li>Stable — equal elements are never swapped</li>
                            <li>In-place — O(1) extra memory</li>
                            <li>Practically useless for large n — only useful for educational purposes</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    2. SELECTION SORT
                ══════════════════════════════════════ */}
                <Section id="selection">
                    <SectionTitle>2. Selection Sort</SectionTitle>

                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        Divides the array into a <span className="text-cyan-400 font-semibold">sorted</span> and
                        <span className="text-cyan-400 font-semibold"> unsorted</span> part.
                        In each iteration, finds the <span className="text-cyan-400 font-semibold">minimum element</span> from
                        the unsorted part and swaps it with the first element of the unsorted part.
                        Makes exactly n-1 swaps regardless of input.
                    </p>

                    <ComplexityBar
                        best="O(n²)" average="O(n²)" worst="O(n²)"
                        space="O(1)" stable="No" inPlace="Yes"
                    />

                    <SortVisualizer title="Selection Sort" sortFn={selectionSortFn} />

                    <Card>
                        <CardTitle>How It Works — Step by Step</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-5 rounded-lg sm:rounded-xl text-[9px] min-[380px]:text-[10px] sm:text-sm leading-4 sm:leading-7 text-slate-300">
                            <p className="text-cyan-400 font-semibold mb-2">Array: [64, 25, 12, 22, 11]</p>
                            <p><span className="text-yellow-300">Pass 1:</span> Find min in [64,25,12,22,11] = 11. Swap 64↔11 → [<span className="text-green-400">11</span>,25,12,22,64]</p>
                            <p><span className="text-yellow-300">Pass 2:</span> Find min in [25,12,22,64] = 12. Swap 25↔12 → [11,<span className="text-green-400">12</span>,25,22,64]</p>
                            <p><span className="text-yellow-300">Pass 3:</span> Find min in [25,22,64] = 22. Swap 25↔22 → [11,12,<span className="text-green-400">22</span>,25,64]</p>
                            <p><span className="text-yellow-300">Pass 4:</span> Find min in [25,64] = 25. No swap needed → [11,12,22,<span className="text-green-400">25</span>,64]</p>
                            <p className="text-green-400 mt-2">Final: [11, 12, 22, 25, 64]</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Selection Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <stdio.h>

void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {

        // find the minimum element in unsorted part
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx])
                minIdx = j;
        }

        // swap minimum with the first unsorted element
        if (minIdx != i) {
            int temp     = arr[i];
            arr[i]       = arr[minIdx];
            arr[minIdx]  = temp;
        }
    }
}

int main() {
    int arr[] = {64, 25, 12, 22, 11};
    int n = 5;
    selectionSort(arr, n);
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);  // 11 12 22 25 64
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Selection Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++)
            if (arr[j] < arr[minIdx]) minIdx = j;
        if (minIdx != i) swap(arr[i], arr[minIdx]);
    }
}

int main() {
    vector<int> arr = {64, 25, 12, 22, 11};
    selectionSort(arr);
    for (int x : arr) cout << x << " ";  // 11 12 22 25 64
    return 0;
}`}
                        </pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why Selection Sort is NOT Stable?</h3>
                        <p className="text-slate-300 leading-7">
                            Example: [<span className="text-cyan-400">5a</span>, 3, <span className="text-cyan-400">5b</span>, 2, 1]
                            After pass 1: swap 5a with 1 → [1, 3, 5b, 2, <span className="text-red-400">5a</span>]
                            Now 5b comes before 5a — relative order changed → NOT stable.
                        </p>
                    </NoteBox>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>Always O(n²) — no early termination possible</li>
                            <li>Minimum number of swaps among O(n²) sorts — at most n-1 swaps</li>
                            <li>Good when write operations are expensive (e.g., flash memory)</li>
                            <li>Total comparisons = n(n-1)/2 — same for all inputs</li>
                            <li>NOT stable</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    3. INSERTION SORT
                ══════════════════════════════════════ */}
                <Section id="insertion">
                    <SectionTitle>3. Insertion Sort</SectionTitle>

                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        Builds the sorted array <span className="text-cyan-400 font-semibold">one element at a time</span>.
                        Like sorting playing cards in your hand — pick a card and insert it in the right position
                        among the already-sorted cards to the left.
                        Very efficient for small arrays and nearly sorted data.
                    </p>

                    <ComplexityBar
                        best="O(n)" average="O(n²)" worst="O(n²)"
                        space="O(1)" stable="Yes" inPlace="Yes"
                    />

                    <SortVisualizer title="Insertion Sort" sortFn={insertionSortFn} />

                    <Card>
                        <CardTitle>How It Works — Step by Step</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-5 rounded-lg sm:rounded-xl text-[9px] min-[380px]:text-[10px] sm:text-sm leading-4 sm:leading-7 text-slate-300">
                            <p className="text-cyan-400 font-semibold mb-2">Array: [12, 11, 13, 5, 6]</p>
                            <p><span className="text-yellow-300">i=1:</span> key=11. 12&gt;11 → shift 12 right. Insert 11. → [<span className="text-green-400">11,12</span>,13,5,6]</p>
                            <p><span className="text-yellow-300">i=2:</span> key=13. 12&lt;13 → no shift. Insert 13. → [<span className="text-green-400">11,12,13</span>,5,6]</p>
                            <p><span className="text-yellow-300">i=3:</span> key=5. Shift 13,12,11 right. Insert 5. → [<span className="text-green-400">5,11,12,13</span>,6]</p>
                            <p><span className="text-yellow-300">i=4:</span> key=6. Shift 13,12,11 right. Insert 6. → [<span className="text-green-400">5,6,11,12,13</span>]</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Insertion Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <stdio.h>

void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];  // element to be inserted
        int j   = i - 1;

        // shift elements greater than key to the right
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }

        arr[j + 1] = key;  // insert key at correct position
    }
}

int main() {
    int arr[] = {12, 11, 13, 5, 6};
    int n = 5;
    insertionSort(arr, n);
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);  // 5 6 11 12 13
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Insertion Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j   = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    vector<int> arr = {12, 11, 13, 5, 6};
    insertionSort(arr);
    for (int x : arr) cout << x << " ";  // 5 6 11 12 13
    return 0;
}`}
                        </pre>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>Best case O(n) — when array is already sorted (no shifts needed)</li>
                            <li>Stable — equal elements are never moved past each other</li>
                            <li>Online algorithm — can sort elements as they arrive one by one</li>
                            <li>Used inside Timsort and Introsort for small subarrays (n &lt; 16)</li>
                            <li>Number of inversions = number of shifts performed</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    4. QUICK SORT
                ══════════════════════════════════════ */}
                <Section id="quick">
                    <SectionTitle>4. Quick Sort</SectionTitle>

                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        A <span className="text-cyan-400 font-semibold">Divide and Conquer</span> algorithm.
                        Picks a <span className="text-cyan-400 font-semibold">pivot</span> element and
                        partitions the array so all elements smaller than pivot go to the left
                        and all larger elements go to the right.
                        Recursively sorts both sides. Fastest in practice for most real-world data.
                    </p>

                    <ComplexityBar
                        best="O(n log n)" average="O(n log n)" worst="O(n²)"
                        space="O(log n)" stable="No" inPlace="Yes"
                    />

                    <SortVisualizer title="Quick Sort" sortFn={quickSortFn} />

                    <Card>
                        <CardTitle>Partition — The Core Step (Lomuto Scheme)</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-5 rounded-lg sm:rounded-xl text-[9px] min-[380px]:text-[10px] sm:text-sm leading-4 sm:leading-7 text-slate-300 mb-4">
                            <p className="text-cyan-400 font-semibold mb-2">Array: [10, 80, 30, 90, 40, 50, 70], pivot = 70 (last)</p>
                            <p>i = -1 (pointer for smaller elements)</p>
                            <p>j=0: 10 &lt; 70 → i=0, swap arr[0]↔arr[0] → [10,80,30,90,40,50,70]</p>
                            <p>j=1: 80 &gt; 70 → skip</p>
                            <p>j=2: 30 &lt; 70 → i=1, swap arr[1]↔arr[2] → [10,30,80,90,40,50,70]</p>
                            <p>j=3: 90 &gt; 70 → skip</p>
                            <p>j=4: 40 &lt; 70 → i=2, swap arr[2]↔arr[4] → [10,30,40,90,80,50,70]</p>
                            <p>j=5: 50 &lt; 70 → i=3, swap arr[3]↔arr[5] → [10,30,40,50,80,90,70]</p>
                            <p>Place pivot: swap arr[i+1]↔arr[6] → [10,30,40,50,<span className="text-green-400">70</span>,90,80]</p>
                            <p className="text-green-400 mt-1">Pivot 70 is now at index 4 — its final position!</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Quick Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <stdio.h>

void swap(int* a, int* b) {
    int temp = *a; *a = *b; *b = temp;
}

// Lomuto partition scheme — pivot = last element
int partition(int arr[], int low, int high) {
    int pivot = arr[high];  // choose last element as pivot
    int i     = low - 1;   // index of smaller element

    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);  // place pivot at correct position
    return i + 1;                   // return pivot index
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);  // pi = pivot index
        quickSort(arr, low, pi - 1);          // sort left of pivot
        quickSort(arr, pi + 1, high);         // sort right of pivot
    }
}

int main() {
    int arr[] = {10, 80, 30, 90, 40, 50, 70};
    int n = 7;
    quickSort(arr, 0, n - 1);
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);  // 10 30 40 50 70 80 90
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Quick Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <iostream>
#include <vector>
using namespace std;

int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

int main() {
    vector<int> arr = {10, 80, 30, 90, 40, 50, 70};
    quickSort(arr, 0, arr.size() - 1);
    for (int x : arr) cout << x << " ";
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>Pivot Selection Strategies</CardTitle>
                        <div className="grid sm:grid-cols-3 gap-3">
                            {[
                                { title: "Last Element", desc: "Simplest. Worst case O(n²) on sorted arrays.", color: "border-red-600 bg-red-500/10" },
                                { title: "First Element", desc: "Same worst case issue as last element.", color: "border-red-600 bg-red-500/10" },
                                { title: "Random Element", desc: "Avoids worst case in practice. O(n log n) expected.", color: "border-yellow-600 bg-yellow-500/10" },
                                { title: "Median of Three", desc: "Take median of first, mid, last. Best practical choice.", color: "border-green-600 bg-green-500/10" },
                                { title: "Median of Medians", desc: "Guaranteed O(n log n) worst case. Complex to implement.", color: "border-cyan-600 bg-cyan-500/10" },
                            ].map(({ title, desc, color }) => (
                                <div key={title} className={`border rounded-xl p-4 ${color}`}>
                                    <p className="text-white font-semibold text-sm mb-1">{title}</p>
                                    <p className="text-slate-400 text-xs leading-5">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">When does Quick Sort degrade to O(n²)?</h3>
                        <p className="text-slate-300 leading-7">
                            When the pivot is always the smallest or largest element — e.g., on an
                            already <span className="text-red-400 font-semibold">sorted or reverse-sorted array</span> with
                            last-element pivot. The partition produces one empty subarray and one of size n-1 every time.
                            Fix: use random pivot or median-of-three.
                        </p>
                    </NoteBox>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>Fastest sorting algorithm in practice — small constant factors</li>
                            <li>Cache-friendly — accesses contiguous memory during partition</li>
                            <li>NOT stable — swap during partition can change relative order</li>
                            <li>Space: O(log n) average for call stack, O(n) worst case</li>
                            <li>Worst case O(n²) — occurs on sorted arrays with bad pivot choice</li>
                            <li>Preferred for arrays; Merge Sort preferred for linked lists</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    5. MERGE SORT
                ══════════════════════════════════════ */}
                <Section id="merge">
                    <SectionTitle>5. Merge Sort</SectionTitle>

                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        A <span className="text-cyan-400 font-semibold">Divide and Conquer</span> algorithm that
                        recursively splits the array in half, sorts each half, then
                        <span className="text-cyan-400 font-semibold"> merges</span> the two sorted halves.
                        Guarantees O(n log n) in ALL cases — no worst case degradation unlike Quick Sort.
                    </p>

                    <ComplexityBar
                        best="O(n log n)" average="O(n log n)" worst="O(n log n)"
                        space="O(n)" stable="Yes" inPlace="No"
                    />

                    <SortVisualizer title="Merge Sort" sortFn={mergeSortFn} />

                    <Card>
                        <CardTitle>Divide and Conquer Tree</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-5 rounded-lg sm:rounded-xl text-[9px] min-[380px]:text-[10px] sm:text-sm leading-4 sm:leading-7 text-slate-300 font-mono overflow-x-auto">
                            <p className="text-cyan-400">                [38,27,43,3,9,82]</p>
                            <p className="text-cyan-400">          ┌──────────────────────────┐</p>
                            <p className="text-yellow-300">      [38,27,43]              [3,9,82]</p>
                            <p className="text-yellow-300">    ┌──────────┐             ┌────────┐</p>
                            <p className="text-green-400">  [38,27]    [43]          [3,9]    [82]</p>
                            <p className="text-green-400"> ┌───────┐                 ┌────┐</p>
                            <p className="text-slate-300">[38]   [27]              [3]   [9]</p>
                            <p className="text-slate-500 mt-3">↑ Split phase (divide)</p>
                            <p className="text-slate-500">↓ Merge phase (conquer)</p>
                            <p className="text-green-400 mt-2">Merged: [3, 9, 27, 38, 43, 82]</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Merge Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <stdio.h>
#include <stdlib.h>

void merge(int arr[], int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    // create temporary arrays
    int* L = (int*)malloc(n1 * sizeof(int));
    int* R = (int*)malloc(n2 * sizeof(int));

    // copy data to temp arrays
    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    int i = 0, j = 0, k = left;

    // merge temp arrays back in sorted order
    while (i < n1 && j < n2) {
        if (L[i] <= R[j])  arr[k++] = L[i++];  // <= preserves stability
        else               arr[k++] = R[j++];
    }

    // copy remaining elements
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];

    free(L);
    free(R);
}

void mergeSort(int arr[], int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;  // avoid overflow
        mergeSort(arr, left, mid);              // sort left half
        mergeSort(arr, mid + 1, right);         // sort right half
        merge(arr, left, mid, right);           // merge both halves
    }
}

int main() {
    int arr[] = {38, 27, 43, 3, 9, 82, 10};
    int n = 7;
    mergeSort(arr, 0, n - 1);
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);  // 3 9 10 27 38 43 82
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Merge Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <iostream>
#include <vector>
using namespace std;

void merge(vector<int>& arr, int left, int mid, int right) {
    vector<int> L(arr.begin() + left, arr.begin() + mid + 1);
    vector<int> R(arr.begin() + mid + 1, arr.begin() + right + 1);

    int i = 0, j = 0, k = left;
    while (i < L.size() && j < R.size()) {
        if (L[i] <= R[j]) arr[k++] = L[i++];
        else               arr[k++] = R[j++];
    }
    while (i < L.size()) arr[k++] = L[i++];
    while (j < R.size()) arr[k++] = R[j++];
}

void mergeSort(vector<int>& arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
}

int main() {
    vector<int> arr = {38, 27, 43, 3, 9, 82, 10};
    mergeSort(arr, 0, arr.size() - 1);
    for (int x : arr) cout << x << " ";
    return 0;
}`}
                        </pre>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>Guaranteed O(n log n) — no worst case degradation</li>
                            <li>Stable sort — best choice when stability is required</li>
                            <li>O(n) extra space — main disadvantage vs Quick/Heap Sort</li>
                            <li>Best sort for linked lists — doesn't need random access</li>
                            <li>Used in external sorting — when data doesn't fit in RAM</li>
                            <li>Recursion depth = O(log n) — O(log n) call stack space</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    6. HEAP SORT
                ══════════════════════════════════════ */}
                <Section id="heap">
                    <SectionTitle>6. Heap Sort</SectionTitle>

                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        Uses the <span className="text-cyan-400 font-semibold">Max Heap</span> data structure.
                        Phase 1: Build a max heap (largest element at root).
                        Phase 2: Repeatedly extract the maximum and place it at the end.
                        Achieves O(n log n) in all cases with O(1) space — best of both worlds.
                    </p>

                    <ComplexityBar
                        best="O(n log n)" average="O(n log n)" worst="O(n log n)"
                        space="O(1)" stable="No" inPlace="Yes"
                    />

                    <SortVisualizer title="Heap Sort" sortFn={heapSortFn} />

                    <Card>
                        <CardTitle>Max Heap Property</CardTitle>
                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="bg-slate-950 p-4 rounded-xl text-sm text-slate-300 leading-6">
                                <p className="text-cyan-400 font-semibold mb-2">Array as Binary Tree:</p>
                                <p>For node at index i:</p>
                                <p>Parent = (i-1) / 2</p>
                                <p>Left child  = 2i + 1</p>
                                <p>Right child = 2i + 2</p>
                                <p className="text-yellow-300 mt-2">Max Heap: parent ≥ children</p>
                            </div>
                            <div className="bg-slate-950 p-4 rounded-xl text-sm font-mono text-slate-300 leading-6">
                                <p className="text-cyan-400">arr = [90, 64, 45, 34, 22, 25, 11]</p>
                                <p className="mt-2 text-yellow-300">Max Heap Tree:</p>
                                <p className="text-green-400">          90</p>
                                <p className="text-green-400">        /    \</p>
                                <p className="text-green-400">      64      45</p>
                                <p className="text-green-400">     /  \   /  \</p>
                                <p className="text-green-400">   34   22 25   11</p>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Heap Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <stdio.h>

void swap(int* a, int* b) {
    int temp = *a; *a = *b; *b = temp;
}

// heapify subtree rooted at index i, heap size = n
void heapify(int arr[], int n, int i) {
    int largest = i;       // assume root is largest
    int left    = 2*i + 1;
    int right   = 2*i + 2;

    // check if left child is larger than root
    if (left < n && arr[left] > arr[largest])
        largest = left;

    // check if right child is larger than current largest
    if (right < n && arr[right] > arr[largest])
        largest = right;

    // if largest is not root, swap and continue heapifying
    if (largest != i) {
        swap(&arr[i], &arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(int arr[], int n) {
    // Phase 1: Build max heap — O(n)
    // start from last non-leaf node = n/2 - 1
    for (int i = n/2 - 1; i >= 0; i--)
        heapify(arr, n, i);

    // Phase 2: Extract max one by one — O(n log n)
    for (int i = n - 1; i > 0; i--) {
        // move current max (root) to end
        swap(&arr[0], &arr[i]);
        // heapify the reduced heap (size = i)
        heapify(arr, i, 0);
    }
}

int main() {
    int arr[] = {12, 11, 13, 5, 6, 7};
    int n = 6;
    heapSort(arr, n);
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);  // 5 6 7 11 12 13
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Heap Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void heapify(vector<int>& arr, int n, int i) {
    int largest = i;
    int l = 2*i + 1, r = 2*i + 2;
    if (l < n && arr[l] > arr[largest]) largest = l;
    if (r < n && arr[r] > arr[largest]) largest = r;
    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify(arr, n, largest);
    }
}

void heapSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = n/2 - 1; i >= 0; i--) heapify(arr, n, i);
    for (int i = n - 1; i > 0; i--) {
        swap(arr[0], arr[i]);
        heapify(arr, i, 0);
    }
}

int main() {
    vector<int> arr = {12, 11, 13, 5, 6, 7};
    heapSort(arr);
    for (int x : arr) cout << x << " ";
    return 0;
}`}
                        </pre>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>Build heap = O(n), each heapify = O(log n), total = O(n log n)</li>
                            <li>O(1) space — the only O(n log n) sort that is also in-place</li>
                            <li>NOT stable — long-distance swaps can change relative order</li>
                            <li>Poor cache performance — accesses non-contiguous memory</li>
                            <li>Start from index n/2-1 for build-heap (last non-leaf node)</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    7. COUNTING SORT
                ══════════════════════════════════════ */}
                <Section id="counting">
                    <SectionTitle>7. Counting Sort</SectionTitle>

                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        A <span className="text-cyan-400 font-semibold">non-comparison</span> based sorting algorithm.
                        Instead of comparing elements, it counts how many times each value appears,
                        then uses prefix sums to determine each element's correct position.
                        Achieves linear time when the range of values k is small.
                    </p>

                    <ComplexityBar
                        best="O(n+k)" average="O(n+k)" worst="O(n+k)"
                        space="O(k)" stable="Yes" inPlace="No"
                    />

                    <Card>
                        <CardTitle>How It Works — Complete Walkthrough</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-5 rounded-lg sm:rounded-xl text-[9px] min-[380px]:text-[10px] sm:text-sm leading-4 sm:leading-7 text-slate-300">
                            <p className="text-cyan-400 font-semibold">Input: [4, 2, 2, 8, 3, 3, 1]  →  max = 8</p>
                            <br />
                            <p className="text-yellow-300">Step 1 — Count array (size = max+1 = 9):</p>
                            <p>index: [0, 1, 2, 3, 4, 5, 6, 7, 8]</p>
                            <p>count: [0, 1, 2, 2, 1, 0, 0, 0, 1]</p>
                            <br />
                            <p className="text-yellow-300">Step 2 — Prefix Sum (cumulative count):</p>
                            <p>count: [0, 1, 3, 5, 6, 6, 6, 6, 7]</p>
                            <p className="text-slate-500 ml-4">count[i] = how many elements are ≤ i</p>
                            <br />
                            <p className="text-yellow-300">Step 3 — Build output (traverse right to left for stability):</p>
                            <p>arr[6]=1 → output[count[1]-1=0]=1, count[1]-- → output=[1,_,_,_,_,_,_]</p>
                            <p>arr[5]=3 → output[count[3]-1=4]=3, count[3]-- → output=[1,_,_,_,3,_,_]</p>
                            <p className="text-slate-500">... continue for all elements ...</p>
                            <p className="text-green-400 mt-2">Output: [1, 2, 2, 3, 3, 4, 8]</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Counting Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <stdio.h>
#include <stdlib.h>

void countingSort(int arr[], int n) {
    // Step 1: find maximum element
    int max = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i] > max) max = arr[i];

    // Step 2: create count array, initialized to 0
    int* count = (int*)calloc(max + 1, sizeof(int));

    // Step 3: count occurrences
    for (int i = 0; i < n; i++)
        count[arr[i]]++;

    // Step 4: prefix sum (so count[i] = position of i in output)
    for (int i = 1; i <= max; i++)
        count[i] += count[i - 1];

    // Step 5: build output array (right to left for stability)
    int* output = (int*)malloc(n * sizeof(int));
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }

    // Step 6: copy output back
    for (int i = 0; i < n; i++)
        arr[i] = output[i];

    free(count);
    free(output);
}

int main() {
    int arr[] = {4, 2, 2, 8, 3, 3, 1};
    int n = 7;
    countingSort(arr, n);
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);  // 1 2 2 3 3 4 8
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Counting Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void countingSort(vector<int>& arr) {
    int max = *max_element(arr.begin(), arr.end());
    int n   = arr.size();

    vector<int> count(max + 1, 0);
    for (int x : arr) count[x]++;

    for (int i = 1; i <= max; i++) count[i] += count[i - 1];

    vector<int> output(n);
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }

    arr = output;
}

int main() {
    vector<int> arr = {4, 2, 2, 8, 3, 3, 1};
    countingSort(arr);
    for (int x : arr) cout << x << " ";  // 1 2 2 3 3 4 8
    return 0;
}`}
                        </pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Limitations of Counting Sort</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-1">
                            <li>Only works with <span className="text-cyan-400 font-semibold">non-negative integers</span></li>
                            <li>Wastes memory when range k is very large (e.g., sort [1, 1000000] needs 1M count array)</li>
                            <li>Cannot sort floating point numbers or strings directly</li>
                        </ul>
                    </NoteBox>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>O(n + k) time — faster than O(n log n) when k = O(n)</li>
                            <li>Stable — traverse right to left in step 5 (critical for correctness)</li>
                            <li>Used as subroutine in Radix Sort</li>
                            <li>Not comparison-based — bypasses the Ω(n log n) lower bound</li>
                            <li>k = range of input = max - min + 1</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    8. RADIX SORT
                ══════════════════════════════════════ */}
                <Section id="radix">
                    <SectionTitle>8. Radix Sort</SectionTitle>

                    <p className="text-slate-300 text-xs sm:text-base lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-7 lg:leading-8">
                        A <span className="text-cyan-400 font-semibold">non-comparison</span> sort that sorts numbers
                        digit by digit from <span className="text-cyan-400 font-semibold">least significant</span> to
                        <span className="text-cyan-400 font-semibold"> most significant</span>.
                        Uses Counting Sort as a stable subroutine at each digit position.
                        Avoids the O(n log n) lower bound of comparison sorts.
                    </p>

                    <ComplexityBar
                        best="O(nk)" average="O(nk)" worst="O(nk)"
                        space="O(n+k)" stable="Yes" inPlace="No"
                    />

                    <Card>
                        <CardTitle>How It Works — Complete Walkthrough</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-5 rounded-lg sm:rounded-xl text-[9px] min-[380px]:text-[10px] sm:text-sm leading-4 sm:leading-7 text-slate-300 overflow-x-auto">
                            <p className="text-cyan-400 font-semibold">Input: [170, 45, 75, 90, 802, 24, 2, 66]</p>
                            <p className="text-slate-500">Max = 802, so 3 digits → 3 passes</p>
                            <br />
                            <p className="text-yellow-300">Pass 1 — Sort by UNITS digit (exp=1):</p>
                            <p>170→0, 90→0, 802→2, 2→2, 24→4, 45→5, 75→5, 66→6</p>
                            <p className="text-green-400">[170, 90, 802, 2, 24, 45, 75, 66]</p>
                            <br />
                            <p className="text-yellow-300">Pass 2 — Sort by TENS digit (exp=10):</p>
                            <p>802→0, 2→0, 24→2, 45→4, 66→6, 170→7, 75→7, 90→9</p>
                            <p className="text-green-400">[802, 2, 24, 45, 66, 170, 75, 90]</p>
                            <br />
                            <p className="text-yellow-300">Pass 3 — Sort by HUNDREDS digit (exp=100):</p>
                            <p>2→0, 24→0, 45→0, 66→0, 75→0, 90→0, 170→1, 802→8</p>
                            <p className="text-green-400">[2, 24, 45, 66, 75, 90, 170, 802]  ✓ Sorted!</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Radix Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <stdio.h>
#include <stdlib.h>

int getMax(int arr[], int n) {
    int max = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i] > max) max = arr[i];
    return max;
}

// stable counting sort based on digit at position exp
void countSortByDigit(int arr[], int n, int exp) {
    int* output = (int*)malloc(n * sizeof(int));
    int  count[10] = {0};

    // count occurrences of digits at position exp
    for (int i = 0; i < n; i++)
        count[(arr[i] / exp) % 10]++;

    // prefix sum
    for (int i = 1; i < 10; i++)
        count[i] += count[i - 1];

    // build output right to left (for stability)
    for (int i = n - 1; i >= 0; i--) {
        int digit = (arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
    }

    for (int i = 0; i < n; i++)
        arr[i] = output[i];

    free(output);
}

void radixSort(int arr[], int n) {
    int max = getMax(arr, n);

    // do counting sort for each digit position
    // exp = 1 (units), 10 (tens), 100 (hundreds), ...
    for (int exp = 1; max / exp > 0; exp *= 10)
        countSortByDigit(arr, n, exp);
}

int main() {
    int arr[] = {170, 45, 75, 90, 802, 24, 2, 66};
    int n = 8;
    radixSort(arr, n);
    for (int i = 0; i < n; i++)
        printf("%d ", arr[i]);  // 2 24 45 66 75 90 170 802
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Radix Sort</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3 sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words">
{`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

void countSortByDigit(vector<int>& arr, int exp) {
    int n = arr.size();
    vector<int> output(n);
    int count[10] = {0};

    for (int x : arr) count[(x / exp) % 10]++;
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) {
        int d = (arr[i] / exp) % 10;
        output[count[d] - 1] = arr[i];
        count[d]--;
    }
    arr = output;
}

void radixSort(vector<int>& arr) {
    int maxVal = *max_element(arr.begin(), arr.end());
    for (int exp = 1; maxVal / exp > 0; exp *= 10)
        countSortByDigit(arr, exp);
}

int main() {
    vector<int> arr = {170, 45, 75, 90, 802, 24, 2, 66};
    radixSort(arr);
    for (int x : arr) cout << x << " ";
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>LSD vs MSD Radix Sort</CardTitle>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-300">
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-2">LSD (Least Significant Digit)</p>
                                <ul className="list-disc pl-4 space-y-1">
                                    <li>Processes from rightmost digit</li>
                                    <li>Iterative — easy to implement</li>
                                    <li>Works well for fixed-length integers</li>
                                    <li>Most common variant</li>
                                </ul>
                            </div>
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-2">MSD (Most Significant Digit)</p>
                                <ul className="list-disc pl-4 space-y-1">
                                    <li>Processes from leftmost digit</li>
                                    <li>Recursive — like Quick Sort</li>
                                    <li>Better for variable-length strings</li>
                                    <li>Used in string sorting</li>
                                </ul>
                            </div>
                        </div>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>O(nk) where k = number of digits in max element</li>
                            <li>When k = O(log n), Radix Sort = O(n log n) — same as comparison sorts</li>
                            <li>When k = O(1) (fixed-width integers), Radix Sort = O(n) — linear!</li>
                            <li>Stable sort — MUST use stable counting sort as subroutine</li>
                            <li>Cannot sort negative numbers without modification</li>
                            <li>Bases other than 10 can be used — base 256 for byte-level sorting</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* WHEN TO USE WHICH */}
                <Section id="when">
                    <SectionTitle>When to Use Which Sort?</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { cond: "Small array (n < 20)",           use: "Insertion Sort",   reason: "Low overhead, O(1) space, fast for tiny n" },
                            { cond: "Nearly sorted array",             use: "Insertion Sort",   reason: "O(n) best case — minimal shifts needed" },
                            { cond: "General purpose (large n)",       use: "Quick Sort",       reason: "Fastest in practice, cache-friendly" },
                            { cond: "Guaranteed O(n log n) needed",    use: "Merge Sort",       reason: "No worst case degradation unlike Quick Sort" },
                            { cond: "Stability required",              use: "Merge Sort",       reason: "Only stable O(n log n) comparison sort" },
                            { cond: "Memory is very limited",          use: "Heap Sort",        reason: "O(1) space with O(n log n) guaranteed" },
                            { cond: "Integer range k is small",        use: "Counting Sort",    reason: "O(n+k) — beats O(n log n) when k = O(n)" },
                            { cond: "Integers with fixed digit count",  use: "Radix Sort",       reason: "O(nk) linear time for fixed-width integers" },
                            { cond: "Sorting linked list",             use: "Merge Sort",       reason: "No random access needed, works node-by-node" },
                            { cond: "External sort (huge file)",       use: "Merge Sort",       reason: "Natural for external merge of sorted runs" },
                        ].map(({ cond, use, reason }) => (
                            <div key={cond} className="bg-slate-800 rounded-xl p-4">
                                <p className="text-yellow-300 text-sm font-semibold mb-1">📌 {cond}</p>
                                <p className="text-cyan-400 font-bold">→ Use {use}</p>
                                <p className="text-slate-400 text-xs mt-1">{reason}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>Sorting Algorithms MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">{questions.length} questions covering all sorting algorithms — time complexity, stability, and space.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <div className="[&_li]:!text-[8px] min-[380px]:[&_li]:!text-[9px] sm:[&_li]:!text-xs lg:[&_li]:!text-sm [&_li]:leading-4 sm:[&_li]:leading-5 [&_ul]:!space-y-1 sm:[&_ul]:!space-y-2">
                    <BulletList items={[
                        "Sort an array of 0s, 1s, and 2s — Dutch National Flag Problem",
                        "Find the Kth largest element in an array",
                        "Sort array by frequency of elements",
                        "Merge two sorted arrays without extra space",
                        "Count inversions in an array using Merge Sort",
                        "Sort a nearly sorted (k-sorted) array efficiently",
                        "Merge K sorted arrays",
                        "Find minimum number of swaps to sort an array",
                        "Sort array of strings by length",
                        "Find the largest number that can be formed from array digits",
                    ]} />
                    </div>
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            { num: 912, title: "Sort an Array",                        diff: "Medium", tag: "Merge / Quick Sort" },
                            { num: 75,  title: "Sort Colors (Dutch National Flag)",    diff: "Medium", tag: "Two Pointer" },
                            { num: 215, title: "Kth Largest Element in Array",         diff: "Medium", tag: "Quick Select / Heap" },
                            { num: 347, title: "Top K Frequent Elements",              diff: "Medium", tag: "Counting / Heap" },
                            { num: 56,  title: "Merge Intervals",                      diff: "Medium", tag: "Sorting" },
                            { num: 148, title: "Sort List",                            diff: "Medium", tag: "Merge Sort on LL" },
                            { num: 315, title: "Count of Smaller Numbers After Self",  diff: "Hard",   tag: "Merge Sort" },
                            { num: 493, title: "Reverse Pairs",                        diff: "Hard",   tag: "Merge Sort" },
                            { num: 179, title: "Largest Number",                       diff: "Medium", tag: "Custom Sort" },
                            { num: 164, title: "Maximum Gap",                          diff: "Hard",   tag: "Radix / Bucket Sort" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-1.5 py-1.5 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-0.5 sm:gap-3 min-w-0">
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-sm w-6 sm:w-8 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap ${
                                        diff === "Easy"   ? "bg-green-500/20 text-green-400"  :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                        "bg-red-500/20 text-red-400"}`}>{diff}</span>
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
                            "Bubble Sort   → O(n²), Stable, O(1) space, best O(n) with flag",
                            "Selection Sort→ O(n²), NOT stable, O(1) space, min swaps",
                            "Insertion Sort→ O(n²), Stable, O(1) space, best O(n)",
                            "Quick Sort    → O(n log n) avg, O(n²) worst, NOT stable, O(log n) space",
                            "Merge Sort    → O(n log n) always, Stable, O(n) space",
                            "Heap Sort     → O(n log n) always, NOT stable, O(1) space",
                            "Counting Sort → O(n+k), Stable, O(k) space, integers only",
                            "Radix Sort    → O(nk), Stable, O(n+k) space, non-comparison",
                            "Stable: Bubble, Insertion, Merge, Counting, Radix",
                            "In-place: Bubble, Selection, Insertion, Quick, Heap",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm leading-4 sm:leading-5">
                                <span className="text-cyan-400 mt-0.5">✓</span>
                                <span className="font-mono">{note}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Sorting;