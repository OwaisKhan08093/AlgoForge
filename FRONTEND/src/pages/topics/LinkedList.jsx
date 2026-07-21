


import { useEffect, useState } from "react";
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
        <ul className="list-disc pl-4 sm:pl-6 lg:pl-8 text-slate-300 space-y-1.5 sm:space-y-2 lg:space-y-3 text-[10px] sm:text-xs lg:text-lg leading-relaxed">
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

function ComplexityBar({ access, insertHead, insertTail, deleteHead, space }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 sm:gap-2 lg:gap-3 mb-4 sm:mb-6">
            {[
                { label: "Access(i)",     val: access,     color: "text-red-400",    bg: "bg-red-500/10 border-red-600" },
                { label: "Insert Head",   val: insertHead, color: "text-green-400",  bg: "bg-green-500/10 border-green-600" },
                { label: "Insert Tail",   val: insertTail, color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                { label: "Delete Head",   val: deleteHead, color: "text-green-400",  bg: "bg-green-500/10 border-green-600" },
                { label: "Space",         val: space,      color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-600" },
            ].map(({ label, val, color, bg }) => (
                <div key={label} className={`border rounded-lg sm:rounded-xl p-2 sm:p-3 text-center ${bg}`}>
                    <p className="text-slate-400 text-[7px] sm:text-[10px] lg:text-xs mb-1">{label}</p>
                    <p className={`font-bold font-mono text-[9px] sm:text-xs lg:text-sm ${color}`}>{val}</p>
                </div>
            ))}
        </div>
    );
}

/* ─────────────────────────────────────────
   Interactive Linked List Visualizer
   (covers Singly / Doubly / Circular Singly / Circular Doubly)
───────────────────────────────────────── */

function LinkedListVisualizer() {
    const [type, setType] = useState("singly");
    const [nodes, setNodes] = useState(["10", "20", "30"]);
    const [inputVal, setInputVal] = useState("");
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("info");

    const isDoubly = type === "doubly" || type === "circular-doubly";
    const isCircular = type === "circular-singly" || type === "circular-doubly";

    const typeLabels = {
        "singly":           "Singly",
        "doubly":            "Doubly",
        "circular-singly":   "Circular Singly",
        "circular-doubly":   "Circular Doubly",
    };

    const insertHead = () => {
        const val = inputVal.trim();
        if (!val) { setMessage("Enter a value first."); setMessageType("error"); return; }
        setNodes([val, ...nodes]);
        setMessage(`Inserted "${val}" at the HEAD. New node's next points to the old head${isDoubly ? ", and old head's prev points back to it" : ""}.`);
        setMessageType("success");
        setInputVal("");
    };

    const insertTail = () => {
        const val = inputVal.trim();
        if (!val) { setMessage("Enter a value first."); setMessageType("error"); return; }
        setNodes([...nodes, val]);
        setMessage(`Inserted "${val}" at the TAIL.${isCircular ? " Its next now points back to HEAD." : ""}`);
        setMessageType("success");
        setInputVal("");
    };

    const deleteHead = () => {
        if (nodes.length === 0) { setMessage("List is empty — nothing to delete."); setMessageType("error"); return; }
        const removed = nodes[0];
        setNodes(nodes.slice(1));
        setMessage(`Deleted HEAD node "${removed}". The next node becomes the new HEAD.`);
        setMessageType("success");
    };

    const deleteTail = () => {
        if (nodes.length === 0) { setMessage("List is empty — nothing to delete."); setMessageType("error"); return; }
        const removed = nodes[nodes.length - 1];
        setNodes(nodes.slice(0, -1));
        setMessage(`Deleted TAIL node "${removed}".`);
        setMessageType("success");
    };

    const clearList = () => {
        setNodes([]);
        setMessage("List cleared.");
        setMessageType("info");
    };

    const msgColor =
        messageType === "error"   ? "text-red-400"   :
        messageType === "success" ? "text-green-400" : "text-cyan-300";

    return (
        <Card>
            <CardTitle>Linked List — Live Visualizer</CardTitle>

            {/* type tabs */}
            <div className="grid grid-cols-2 sm:flex gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                {Object.entries(typeLabels).map(([key, label]) => (
                    <button key={key} onClick={() => setType(key)}
                        className={`px-2 sm:px-3 py-1.5 rounded-md sm:rounded-lg text-[8px] sm:text-[10px] lg:text-xs font-bold transition-all ${
                            type === key ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        {label}
                    </button>
                ))}
            </div>

            {/* visualization */}
            <div className="overflow-hidden max-w-full pb-2 sm:pb-3 mb-3 sm:mb-4">
                <div className="flex items-center justify-center gap-0.5 sm:gap-1 min-h-[72px] sm:min-h-[90px] lg:min-h-[110px] w-full px-0 sm:px-2">
                    {isCircular && nodes.length > 0 && (
                        <span className="text-purple-400 text-[9px] sm:text-sm lg:text-lg font-mono mr-0.5 sm:mr-2 shrink-0" title="wraps around">⟲</span>
                    )}
                    {nodes.length === 0 && <p className="text-slate-600 text-sm">empty list — HEAD = NULL</p>}
                    {nodes.map((val, i) => (
                        <div key={i} className="flex items-center">
                            <div className="flex flex-col items-center">
                                <span className="h-4 text-[10px] font-bold mb-1">
                                    {i === 0 ? <span className="text-cyan-400">HEAD</span> : <span>&nbsp;</span>}
                                </span>
                                <div className="w-9 h-8 min-[380px]:w-10 min-[380px]:h-9 sm:w-12 sm:h-10 lg:w-16 lg:h-12 flex items-center justify-center rounded-md sm:rounded-lg border sm:border-2 border-cyan-500 bg-cyan-500/10 text-cyan-200 font-mono font-bold text-[8px] sm:text-xs lg:text-base shrink-0">
                                    {val}
                                </div>
                                <span className="h-4 text-[10px] font-bold mt-1">
                                    {i === nodes.length - 1 ? <span className="text-purple-400">TAIL</span> : <span>&nbsp;</span>}
                                </span>
                            </div>
                            {i !== nodes.length - 1 && (
                                <span className="text-slate-500 font-mono text-[8px] sm:text-sm lg:text-lg px-0.5 sm:px-1 shrink-0">{isDoubly ? "⇄" : "→"}</span>
                            )}
                        </div>
                    ))}
                    {nodes.length > 0 && !isCircular && (
                        <span className="text-slate-600 font-mono text-[6px] sm:text-[9px] lg:text-xs ml-0.5 sm:ml-2 shrink-0">→ NULL</span>
                    )}
                    {nodes.length > 0 && isCircular && (
                        <span className="text-purple-400 font-mono text-[6px] sm:text-[9px] lg:text-xs ml-0.5 sm:ml-2 leading-tight shrink min-w-0">⟲ back to HEAD{isDoubly ? " (and HEAD's prev ⟲ back to TAIL)" : ""}</span>
                    )}
                </div>
            </div>

            {/* controls */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-3 sm:mb-4">
                <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && insertTail()}
                    placeholder="Value to insert"
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-sm font-mono focus:outline-none focus:border-cyan-500"
                />
                <div className="grid grid-cols-2 sm:flex gap-1.5 sm:gap-2">
                    <button onClick={insertHead} className="bg-cyan-500 hover:bg-cyan-400 text-black px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-[10px] lg:text-xs transition-all">Insert Head</button>
                    <button onClick={insertTail} className="bg-cyan-600 hover:bg-cyan-500 text-black px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-[10px] lg:text-xs transition-all">Insert Tail</button>
                    <button onClick={deleteHead} className="bg-red-500/20 hover:bg-red-500/30 border border-red-500 text-red-300 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-[10px] lg:text-xs transition-all">Delete Head</button>
                    <button onClick={deleteTail} className="bg-red-500/20 hover:bg-red-500/30 border border-red-500 text-red-300 px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-[10px] lg:text-xs transition-all">Delete Tail</button>
                    <button onClick={clearList} className="bg-slate-700 hover:bg-slate-600 text-white px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[8px] sm:text-[10px] lg:text-xs transition-all">Clear</button>
                </div>
            </div>

            <div className="bg-slate-950 border border-slate-700 rounded-lg sm:rounded-xl p-2.5 sm:p-4 min-h-[44px] sm:min-h-[56px] flex items-center">
                <p className={`text-[8px] sm:text-xs lg:text-sm font-medium leading-relaxed ${msgColor}`}>
                    {message || `Currently viewing: ${typeLabels[type]} Linked List. Try inserting and deleting nodes, and switch tabs to compare structures.`}
                </p>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */

const questions = [
    {
        question: "What does each node in a Singly Linked List contain?",
        options: ["Data and two pointers", "Only data", "Data and a pointer to the next node", "An index and a value"],
        answer: "Data and a pointer to the next node",
        explanation: "A singly linked list node stores its data plus a single pointer ('next') referencing the following node in the sequence.",
    },
    {
        question: "What is the time complexity of accessing the i-th element in a Linked List?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: "O(n)",
        explanation: "Unlike arrays, linked lists don't support random access — you must traverse node by node from the head, making access O(n) in the worst case.",
    },
    {
        question: "What is the time complexity of inserting a new node at the HEAD of a linked list?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: "O(1)",
        explanation: "Inserting at the head just requires creating a new node and updating one pointer (and the head reference) — constant time regardless of list size.",
    },
    {
        question: "Why is inserting at the TAIL of a singly linked list O(n) if you don't maintain a tail pointer?",
        options: [
            "Because memory must be reallocated",
            "Because you must traverse the entire list to find the last node",
            "Because tail insertion is mathematically impossible",
            "Because the list must be sorted first",
        ],
        answer: "Because you must traverse the entire list to find the last node",
        explanation: "Without a stored tail pointer, you must walk from the head until next == NULL to find the last node — an O(n) traversal before the O(1) insertion itself.",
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
        explanation: "Each doubly linked node stores both 'next' and 'prev' pointers, enabling backward traversal — something a singly linked list cannot do without extra work.",
    },
    {
        question: "What is the main disadvantage of a Doubly Linked List compared to a Singly Linked List?",
        options: [
            "Slower access time",
            "Extra memory per node for the 'prev' pointer, and more pointer updates per operation",
            "It cannot store integers",
            "It cannot be traversed forward",
        ],
        answer: "Extra memory per node for the 'prev' pointer, and more pointer updates per operation",
        explanation: "Each node needs additional memory for the prev pointer, and insert/delete operations must update both next and prev pointers instead of just one.",
    },
    {
        question: "In a Circular Singly Linked List, what does the last node's 'next' pointer reference?",
        options: ["NULL", "The head node (forming a loop)", "Itself", "The second-to-last node"],
        answer: "The head node (forming a loop)",
        explanation: "Instead of pointing to NULL like a standard list, the last node's next pointer wraps back around to the head, creating a continuous loop.",
    },
    {
        question: "Why must traversal of a Circular Linked List use a different loop condition than a standard linked list?",
        options: [
            "Because circular lists cannot be traversed",
            "Because checking 'current != NULL' would cause an infinite loop — you must check 'current != head' instead",
            "Because circular lists have no head",
            "Because circular lists are always doubly linked",
        ],
        answer: "Because checking 'current != NULL' would cause an infinite loop — you must check 'current != head' instead",
        explanation: "Since no node's next pointer is ever NULL in a circular list, the traditional NULL-check loop never terminates — you must stop when you return to the head (often using a do-while loop).",
    },
    {
        question: "What combines the properties of both Circular and Doubly Linked Lists?",
        options: [
            "A Circular Doubly Linked List — last node's next points to head, AND head's prev points to last",
            "A Singly Linked List with two heads",
            "An array-based list",
            "A Doubly Linked List with no tail",
        ],
        answer: "A Circular Doubly Linked List — last node's next points to head, AND head's prev points to last",
        explanation: "This combines circular wrap-around (no NULL termination) with bidirectional traversal (next AND prev pointers) — useful for structures like music playlists.",
    },
    {
        question: "Which real-world feature is commonly implemented using a Circular Linked List?",
        options: ["Undo/Redo history", "A music player's 'repeat playlist' feature", "Binary search", "Browser back button"],
        answer: "A music player's 'repeat playlist' feature",
        explanation: "After the last song, playback can loop back to the first song seamlessly — exactly the wrap-around behavior a circular linked list provides.",
    },
    {
        question: "Which OS scheduling algorithm commonly uses a Circular Linked List?",
        options: ["First-Come-First-Served", "Round Robin Scheduling", "Shortest Job First", "Priority Scheduling"],
        answer: "Round Robin Scheduling",
        explanation: "Round Robin cycles through processes giving each a time slice, then moves to the next — a circular linked list naturally models this continuous cycling.",
    },
    {
        question: "What is the key advantage of a Linked List over an Array for insertions and deletions?",
        options: [
            "Linked lists allow O(1) random access",
            "Linked lists don't require shifting elements — insertion/deletion at known positions is O(1)",
            "Linked lists use less total memory",
            "Linked lists are always sorted",
        ],
        answer: "Linked lists don't require shifting elements — insertion/deletion at known positions is O(1)",
        explanation: "Arrays require shifting all subsequent elements on insert/delete (O(n)), while a linked list just rewires a few pointers once you have a reference to the right node.",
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
        explanation: "Because array elements are stored contiguously, you can jump directly to any index in O(1) — linked lists require O(n) traversal to reach the same position.",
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
        explanation: "Each node may be allocated anywhere in memory, so traversing a linked list often causes cache misses, unlike an array's contiguous, cache-friendly layout.",
    },
    {
        question: "What additional memory overhead does every linked list node have compared to a plain array element?",
        options: [
            "None — they use identical memory",
            "One or more pointer fields (next, and prev for doubly lists)",
            "A sorting flag",
            "A timestamp",
        ],
        answer: "One or more pointer fields (next, and prev for doubly lists)",
        explanation: "Each node must store extra pointer(s) alongside its data, which array elements don't need — this is the per-node space trade-off for flexible insertion/deletion.",
    },
    {
        question: "What technique is used to detect a cycle in a linked list in O(n) time and O(1) space?",
        options: ["Binary Search", "Floyd's Cycle Detection (Tortoise and Hare)", "Depth-First Search", "Dynamic Programming"],
        answer: "Floyd's Cycle Detection (Tortoise and Hare)",
        explanation: "Two pointers move at different speeds (slow moves 1 step, fast moves 2); if there's a cycle, they will eventually meet inside the loop — using only O(1) extra space.",
    },
    {
        question: "How do you find the middle node of a linked list in a single pass?",
        options: [
            "Count all nodes first, then traverse again to the middle",
            "Use two pointers — slow moves 1 step, fast moves 2 steps; when fast reaches the end, slow is at the middle",
            "Sort the list first",
            "It's impossible in a single pass",
        ],
        answer: "Use two pointers — slow moves 1 step, fast moves 2 steps; when fast reaches the end, slow is at the middle",
        explanation: "This classic 'slow/fast pointer' technique finds the middle in one pass without needing to know the list's length in advance.",
    },
    {
        question: "What is the standard approach to reverse a singly linked list iteratively?",
        options: [
            "Swap the data values from both ends moving inward",
            "Maintain prev, current, and next pointers, and redirect each node's next pointer backward as you traverse",
            "Convert it to an array, sort it, then convert it back",
            "Use recursion only — iterative reversal is impossible",
        ],
        answer: "Maintain prev, current, and next pointers, and redirect each node's next pointer backward as you traverse",
        explanation: "At each step you save next, point current->next to prev, then advance prev and current forward — by the end, what was the tail becomes the new head.",
    },
    {
        question: "Which data structure is commonly combined with a Doubly Linked List to implement an LRU (Least Recently Used) Cache in O(1)?",
        options: ["A Stack", "A Hash Map", "A Binary Search Tree", "A Queue"],
        answer: "A Hash Map",
        explanation: "The hash map gives O(1) lookup of any node by key, while the doubly linked list lets you move that node to the front/back in O(1) — together giving O(1) get/put operations.",
    },
    {
        question: "In an array-based (static) linked list representation, what does the 'next[]' array typically store?",
        options: [
            "The value stored at each node",
            "The array index of the next logical node (or -1/sentinel if none)",
            "The total number of nodes",
            "A boolean indicating if the node is deleted",
        ],
        answer: "The array index of the next logical node (or -1/sentinel if none)",
        explanation: "Instead of memory pointers, a static/array-based linked list uses an index into the same array to simulate the 'next' relationship — data[] holds values, next[] holds the linking indices.",
    },
    {
        question: "What is a 'sentinel' or 'dummy' node sometimes used for in linked list implementations?",
        options: [
            "To store the largest value in the list",
            "To simplify edge cases (like empty list or head deletion) by avoiding special-case NULL checks",
            "To act as a backup copy of the head",
            "To speed up sorting",
        ],
        answer: "To simplify edge cases (like empty list or head deletion) by avoiding special-case NULL checks",
        explanation: "A dummy head node that never holds real data lets insert/delete code treat the 'first real node' uniformly, removing many special-case branches for empty lists or head operations.",
    },
    {
        question: "Which problem asks you to merge two sorted linked lists into one sorted linked list?",
        options: ["Reverse Linked List", "Merge Two Sorted Lists", "Detect Cycle", "Flatten a Linked List"],
        answer: "Merge Two Sorted Lists",
        explanation: "This classic problem merges two already-sorted linked lists by repeatedly comparing heads and relinking nodes — similar in spirit to the merge step of Merge Sort.",
    },
    {
        question: "How can you check if a singly linked list is a palindrome using O(1) extra space?",
        options: [
            "Convert it to a string and use string functions",
            "Find the middle, reverse the second half, then compare both halves node by node",
            "Sort the list and check if it's unchanged",
            "It's impossible without extra space",
        ],
        answer: "Find the middle, reverse the second half, then compare both halves node by node",
        explanation: "Using fast/slow pointers to find the midpoint, reversing the second half in place, and comparing both halves avoids needing an array copy — O(1) extra space.",
    },
    {
        question: "What happens if you forget to update the 'prev' pointer when deleting a node from a Doubly Linked List?",
        options: [
            "Nothing — prev pointers are optional",
            "The list becomes corrupted — backward traversal will produce incorrect or dangling references",
            "The program automatically fixes it",
            "It only affects circular doubly linked lists",
        ],
        answer: "The list becomes corrupted — backward traversal will produce incorrect or dangling references",
        explanation: "Both next and prev must be kept consistent on every insert/delete in a doubly linked list, or backward traversal will break or point to freed memory.",
    },
    {
        question: "Which of these is a disadvantage shared by ALL types of Linked Lists compared to Arrays?",
        options: [
            "They cannot store duplicate values",
            "No O(1) random access — traversal is required to reach a specific position",
            "They cannot be used in recursion",
            "They cannot be traversed at all",
        ],
        answer: "No O(1) random access — traversal is required to reach a specific position",
        explanation: "Regardless of singly, doubly, or circular variants, all linked lists require sequential traversal to reach a given position — this is fundamentally different from array indexing.",
    },
    {
        question: "What is the term for a linked list problem where each node may have an additional pointer to a separate sub-list (used in 'Flatten a Multilevel Doubly Linked List')?",
        options: ["Skip List", "Multilevel/Nested Linked List", "B-Tree", "Hash Chain"],
        answer: "Multilevel/Nested Linked List",
        explanation: "Some linked list variants add a 'child' pointer per node, pointing to a nested sub-list — flattening means merging all levels into a single-level linked list.",
    },
    {
        question: "In C, what does the struct definition `struct Node { int data; struct Node* next; };` represent?",
        options: ["An array element", "A node of a singly linked list", "A node of a binary tree", "A stack frame"],
        answer: "A node of a singly linked list",
        explanation: "This is the canonical singly linked list node: a data field plus a single self-referential pointer ('next') to the following node.",
    },
    {
        question: "Which linked list operation does 'Remove Nth Node From End of List' (a common LeetCode problem) typically use?",
        options: [
            "Sorting the list first",
            "Two pointers with a fixed gap of n, moving together until the front pointer reaches the end",
            "Binary search on the list",
            "Converting to a doubly linked list",
        ],
        answer: "Two pointers with a fixed gap of n, moving together until the front pointer reaches the end",
        explanation: "Advance a 'fast' pointer n steps ahead first, then move both pointers together — when fast hits the end, 'slow' is just before the node to remove, all in one pass.",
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
            <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4 mb-6">
                <div className="flex-1 bg-slate-800 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full transition-all duration-500" style={{ width: `${(current / questions.length) * 100}%` }} />
                </div>
                <span className="text-slate-400 text-sm break-words">{current + 1} / {questions.length}</span>
            </div>
            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">Question {current + 1}</p>
            <h3 className="text-xs sm:text-sm lg:text-xl text-white mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">{q.question}</h3>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-3 lg:gap-1.5 sm:gap-3 lg:gap-4 mb-3 sm:mb-4">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[8px] sm:text-xs lg:text-sm font-medium leading-snug ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
                            <span className="text-slate-500 mr-1 sm:mr-2 lg:mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>{opt}
                        </button>
                    );
                })}
            </div>
            {selected && (
                <div className="bg-slate-950 border border-slate-700 rounded-lg sm:rounded-xl p-2.5 sm:p-4 mb-4 sm:mb-5">
                    <p className="text-[9px] sm:text-xs lg:text-sm text-slate-400 leading-4 sm:leading-5 lg:leading-6">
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

function LinkedList() {
    
    return (
        <div className="bg-slate-950 min-h-screen text-white ">
            <Navbar />
            <div className="w-full max-w-none px-3 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-6 sm:mb-9 lg:mb-14">
                    <p className="text-cyan-500 text-[9px] sm:text-xs lg:text-sm font-semibold tracking-widest uppercase mb-2 sm:mb-3">Data Structures</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 lg:mb-6">Linked List</h1>
                    <p className="text-[11px] sm:text-sm lg:text-xl text-slate-300 leading-5 sm:leading-6 lg:leading-9 max-w-3xl">
                        A Linked List is a linear data structure where elements (called <span className="text-cyan-400 font-semibold">nodes</span>)
                        are not stored in contiguous memory like an array — instead, each node holds its data plus a
                        <span className="text-cyan-400 font-semibold"> pointer/reference</span> to the next node.
                        This gives flexible, dynamic size and O(1) insertion/deletion at known positions, at the cost of
                        losing O(1) random access.
                    </p>
                </div>

                {/* OVERVIEW */}
                <Section id="overview">
                    <SectionTitle>Linked List — At a Glance</SectionTitle>
                    <ComplexityBar access="O(n)" insertHead="O(1)" insertTail="O(n)*" deleteHead="O(1)" space="O(n)" />
                    <p className="text-slate-500 text-xs mb-6">* O(1) if a tail pointer is maintained; otherwise O(n) to find the last node.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-1.5 sm:gap-3 lg:gap-4">
                        <div className="bg-slate-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">🔗 What is a Node?</h3>
                            <p className="text-slate-300 text-[9px] sm:text-xs lg:text-sm leading-5 sm:leading-6 lg:leading-7">
                                The basic building block of a linked list. Every node stores:<br />
                                <span className="text-cyan-400 font-semibold">• data</span> — the actual value<br />
                                <span className="text-cyan-400 font-semibold">• next</span> — pointer to the following node<br />
                                <span className="text-cyan-400 font-semibold">• prev</span> (doubly only) — pointer to the previous node
                            </p>
                        </div>
                        <div className="bg-slate-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">📦 Array vs Linked List (Memory)</h3>
                            <p className="text-slate-300 text-[9px] sm:text-xs lg:text-sm leading-5 sm:leading-6 lg:leading-7">
                                Arrays store elements in one <span className="text-cyan-400 font-semibold">contiguous</span> memory block.
                                Linked lists scatter nodes anywhere in memory, connected only via pointers —
                                trading cache-friendliness for flexible, dynamic growth without resizing.
                            </p>
                        </div>
                    </div>
                </Section>

                {/* LIVE VISUALIZER */}
                <Section id="visualizer">
                    <SectionTitle>Try It Yourself</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Switch between all four linked list types and insert/delete nodes to see how the structure —
                        and its pointers — actually change.
                    </p>
                    <LinkedListVisualizer />
                </Section>

                {/* TYPES OVERVIEW TABLE */}
                <Section id="types-overview">
                    <SectionTitle>Types of Linked Lists — At a Glance</SectionTitle>
                    <div className="overflow-hidden max-w-full">
                        <table className="w-full table-fixed border border-slate-700 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Type", "Last Node's Next", "Traversal", "Extra Pointer", "Typical Use Case"].map((h) => (
                                        <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400 text-left break-words">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Singly Linked List",          "NULL",           "Forward only",          "—",     "Simple lists, stacks, basic traversal"],
                                    ["Doubly Linked List",          "NULL",           "Forward & Backward",    "prev",  "Browser history, LRU Cache, text editors"],
                                    ["Circular Singly Linked List", "Head (loops)",   "Forward only (loops)",  "—",     "Round-robin scheduling, repeating playlists"],
                                    ["Circular Doubly Linked List", "Head (loops)",   "Forward & Backward (loops)", "prev", "Complex playlists, multi-directional cyclic data"],
                                ].map(([type, lastNext, traversal, extra, use], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-white font-semibold">{type}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-yellow-300 font-mono">{lastNext}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400">{traversal}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-purple-300 font-mono">{extra}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-slate-400">{use}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* ══════════════════════════════════════
                    1. SINGLY LINKED LIST
                ══════════════════════════════════════ */}
                <Section id="singly">
                    <SectionTitle>1. Singly Linked List</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        The simplest form. Each node points only <span className="text-cyan-400 font-semibold">forward</span> to
                        the next node. The last node's pointer is <span className="text-cyan-400 font-semibold">NULL</span>,
                        marking the end of the list.
                    </p>

                    <Card>
                        <CardTitle>Structure</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-5 lg:leading-7 text-slate-300 font-mono overflow-hidden max-w-full break-words">
                            <p className="text-cyan-400">HEAD → [10|•] → [20|•] → [30|•] → NULL</p>
                            <p className="text-slate-500 mt-2">Each [data|•] box is one node; '•' is the next pointer.</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>Array-Based (Static) Representation</CardTitle>
                        <p className="text-slate-400 text-[9px] sm:text-xs lg:text-sm mb-3 sm:mb-4 leading-5 sm:leading-6">
                            Instead of using memory pointers, you can simulate a linked list with two parallel arrays:
                            <span className="text-cyan-400 font-semibold"> data[]</span> holds values, and
                            <span className="text-cyan-400 font-semibold"> next[]</span> holds the array index of the next logical node
                            (<span className="font-mono text-yellow-300">-1</span> means "end of list"). A separate
                            <span className="text-cyan-400 font-semibold"> head</span> variable stores the starting index.
                        </p>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
#define MAX 100

int data[MAX];
int next[MAX];   // next[i] = index of the next node, -1 if none
int head = -1;   // index of the first node, -1 if list is empty
int freeIdx = 0; // next free slot in the arrays

// insert val at the head — O(1)
void insertHead(int val) {
    int newIdx = freeIdx++;
    data[newIdx] = val;
    next[newIdx] = head;
    head = newIdx;
}

// traverse and print the list — O(n)
void display() {
    int curr = head;
    while (curr != -1) {
        printf("%d -> ", data[curr]);
        curr = next[curr];
    }
    printf("NULL\\n");
}

int main() {
    insertHead(30);
    insertHead(20);
    insertHead(10);
    display();  // 10 -> 20 -> 30 -> NULL
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Pointer-Based Singly Linked List</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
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
    while (temp->next != NULL) temp = temp->next;  // walk to last node
    temp->next = newNode;
}

void deleteAtHead() {
    if (head == NULL) return;
    struct Node* temp = head;
    head = head->next;
    free(temp);
}

void display() {
    struct Node* temp = head;
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\\n");
}

// reverse the list in place — O(n) time, O(1) space
void reverse() {
    struct Node *prev = NULL, *curr = head, *nextNode;
    while (curr != NULL) {
        nextNode   = curr->next;  // save next before overwriting
        curr->next = prev;        // reverse the pointer
        prev       = curr;
        curr       = nextNode;
    }
    head = prev;  // prev is the new head
}

int main() {
    insertAtTail(10);
    insertAtTail(20);
    insertAtTail(30);
    display();   // 10 -> 20 -> 30 -> NULL
    reverse();
    display();   // 30 -> 20 -> 10 -> NULL
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Pointer-Based Singly Linked List (Class)</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

class SinglyLinkedList {
    Node* head;

public:
    SinglyLinkedList() : head(nullptr) {}

    void insertAtHead(int val) {
        Node* newNode = new Node(val);
        newNode->next = head;
        head = newNode;
    }

    void insertAtTail(int val) {
        Node* newNode = new Node(val);
        if (!head) { head = newNode; return; }
        Node* temp = head;
        while (temp->next) temp = temp->next;
        temp->next = newNode;
    }

    void deleteAtHead() {
        if (!head) return;
        Node* temp = head;
        head = head->next;
        delete temp;
    }

    void display() {
        Node* temp = head;
        while (temp) {
            cout << temp->data << " -> ";
            temp = temp->next;
        }
        cout << "NULL" << endl;
    }
};

int main() {
    SinglyLinkedList list;
    list.insertAtTail(10);
    list.insertAtTail(20);
    list.insertAtTail(30);
    list.display();  // 10 -> 20 -> 30 -> NULL
    return 0;
}`}
                        </pre>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>Insert/Delete at head is always O(1) — no traversal needed</li>
                            <li>Insert/Delete at tail is O(n) unless a tail pointer is separately maintained</li>
                            <li>No backward traversal — once you move forward, you can't go back</li>
                            <li>Each node has exactly 1 extra pointer field ('next')</li>
                            <li>Reversal: maintain prev/curr/next, redirect pointers — O(n) time, O(1) space</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    2. DOUBLY LINKED LIST
                ══════════════════════════════════════ */}
                <Section id="doubly">
                    <SectionTitle>2. Doubly Linked List</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Each node stores TWO pointers — <span className="text-cyan-400 font-semibold">next</span> AND
                        <span className="text-cyan-400 font-semibold"> prev</span> — allowing traversal in
                        both directions. The head's prev and the tail's next are both NULL.
                    </p>

                    <Card>
                        <CardTitle>Structure</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-5 lg:leading-7 text-slate-300 font-mono overflow-hidden max-w-full break-words">
                            <p className="text-cyan-400">NULL ← [10] ⇄ [20] ⇄ [30] → NULL</p>
                            <p className="text-slate-500 mt-2">Each node has both a 'next' (forward) and 'prev' (backward) pointer.</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>Array-Based Representation</CardTitle>
                        <p className="text-slate-400 text-[9px] sm:text-xs lg:text-sm mb-3 sm:mb-4 leading-5 sm:leading-6">
                            Same idea as the singly linked list's array form, but with a third parallel array
                            <span className="text-cyan-400 font-semibold"> prev[]</span> to track backward links.
                        </p>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#define MAX 100

int data[MAX];
int next[MAX];   // next[i] = index of next node, -1 if none
int prev[MAX];   // prev[i] = index of previous node, -1 if none
int head = -1;
int freeIdx = 0;

void insertAtHead(int val) {
    int newIdx = freeIdx++;
    data[newIdx] = val;
    next[newIdx] = head;
    prev[newIdx] = -1;
    if (head != -1) prev[head] = newIdx;  // old head's prev now points to new node
    head = newIdx;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Pointer-Based Doubly Linked List</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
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

    if (head == NULL) { newNode->prev = NULL; head = newNode; return; }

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
}

void displayForward() {
    struct Node* temp = head;
    while (temp != NULL) {
        printf("%d <-> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\\n");
}

void displayBackward(struct Node* tail) {
    struct Node* temp = tail;
    while (temp != NULL) {
        printf("%d <-> ", temp->data);
        temp = temp->prev;
    }
    printf("NULL\\n");
}

int main() {
    insertAtTail(10);
    insertAtTail(20);
    insertAtTail(30);
    displayForward();  // 10 <-> 20 <-> 30 <-> NULL
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Pointer-Based Doubly Linked List (Class)</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node* prev;
    Node(int val) : data(val), next(nullptr), prev(nullptr) {}
};

class DoublyLinkedList {
    Node* head;
    Node* tail;

public:
    DoublyLinkedList() : head(nullptr), tail(nullptr) {}

    void insertAtHead(int val) {
        Node* newNode = new Node(val);
        newNode->next = head;
        if (head) head->prev = newNode;
        head = newNode;
        if (!tail) tail = newNode;
    }

    void insertAtTail(int val) {
        Node* newNode = new Node(val);
        newNode->prev = tail;
        if (tail) tail->next = newNode;
        tail = newNode;
        if (!head) head = newNode;
    }

    void deleteAtHead() {
        if (!head) return;
        Node* temp = head;
        head = head->next;
        if (head) head->prev = nullptr;
        else tail = nullptr;
        delete temp;
    }

    void displayForward() {
        Node* temp = head;
        while (temp) { cout << temp->data << " <-> "; temp = temp->next; }
        cout << "NULL" << endl;
    }

    void displayBackward() {
        Node* temp = tail;
        while (temp) { cout << temp->data << " <-> "; temp = temp->prev; }
        cout << "NULL" << endl;
    }
};

int main() {
    DoublyLinkedList list;
    list.insertAtTail(10);
    list.insertAtTail(20);
    list.insertAtTail(30);
    list.displayForward();   // 10 <-> 20 <-> 30 <-> NULL
    list.displayBackward();  // 30 <-> 20 <-> 10 <-> NULL
    return 0;
}`}
                        </pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why keep a 'tail' pointer here?</h3>
                        <p className="text-slate-300 leading-7">
                            With a maintained <span className="text-cyan-400 font-semibold">tail</span> reference,
                            insertAtTail() becomes O(1) instead of O(n) — no traversal needed to find the last node.
                            This is the standard approach used in real-world doubly linked list implementations
                            (including LRU Caches).
                        </p>
                    </NoteBox>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>Each node has 2 extra pointer fields ('next' and 'prev')</li>
                            <li>Supports bidirectional traversal — forward and backward</li>
                            <li>Deletion of a known node is O(1) (no need to find its predecessor)</li>
                            <li>Used in LRU Cache design — O(1) move-to-front with a hash map</li>
                            <li>More memory overhead per node than a singly linked list</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    3. CIRCULAR SINGLY LINKED LIST
                ══════════════════════════════════════ */}
                <Section id="circular-singly">
                    <SectionTitle>3. Circular Singly Linked List</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Identical to a singly linked list, except the <span className="text-cyan-400 font-semibold">last
                        node's next pointer points back to the head</span> instead of NULL — forming a continuous loop
                        with no true "end".
                    </p>

                    <Card>
                        <CardTitle>Structure</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-5 lg:leading-7 text-slate-300 font-mono overflow-hidden max-w-full break-words">
                            <p className="text-cyan-400">HEAD → [10] → [20] → [30] ⟲ (back to 10)</p>
                            <p className="text-slate-500 mt-2">No NULL anywhere — the last node always points back to HEAD.</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C Code — Circular Singly Linked List</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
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
        newNode->next = newNode;  // points to itself — single-node loop
        head = newNode;
        return;
    }

    struct Node* temp = head;
    while (temp->next != head) temp = temp->next;  // find the last node
    temp->next = newNode;
    newNode->next = head;   // close the loop back to head
}

void display() {
    if (head == NULL) { printf("Empty list\\n"); return; }

    struct Node* temp = head;
    do {                              // do-while: must visit head once before checking
        printf("%d -> ", temp->data);
        temp = temp->next;
    } while (temp != head);          // stop when we loop back to head
    printf("(back to head)\\n");
}

int main() {
    insertAtTail(10);
    insertAtTail(20);
    insertAtTail(30);
    display();  // 10 -> 20 -> 30 -> (back to head)
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Circular Singly Linked List (Class)</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

class CircularLinkedList {
    Node* head;

public:
    CircularLinkedList() : head(nullptr) {}

    void insertAtTail(int val) {
        Node* newNode = new Node(val);
        if (!head) {
            newNode->next = newNode;
            head = newNode;
            return;
        }
        Node* temp = head;
        while (temp->next != head) temp = temp->next;
        temp->next = newNode;
        newNode->next = head;
    }

    void display() {
        if (!head) { cout << "Empty list" << endl; return; }
        Node* temp = head;
        do {
            cout << temp->data << " -> ";
            temp = temp->next;
        } while (temp != head);
        cout << "(back to head)" << endl;
    }
};

int main() {
    CircularLinkedList list;
    list.insertAtTail(10);
    list.insertAtTail(20);
    list.insertAtTail(30);
    list.display();  // 10 -> 20 -> 30 -> (back to head)
    return 0;
}`}
                        </pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Adapting the array-based technique</h3>
                        <p className="text-slate-300 leading-7">
                            The same <span className="font-mono text-cyan-400">data[]</span> / <span className="font-mono text-cyan-400">next[]</span> array
                            technique from the Singly Linked List works here too — simply set the
                            last node's <span className="font-mono text-cyan-400">next[lastIdx] = head</span> (the head's array index)
                            instead of <span className="font-mono text-yellow-300">-1</span>. Traversal must then stop when the
                            current index equals <span className="font-mono text-cyan-400">head</span>, not when it equals -1.
                        </p>
                    </NoteBox>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>No NULL pointer anywhere in the structure — true end doesn't exist</li>
                            <li>Traversal MUST use a do-while loop (or check before the first iteration) to avoid infinite loops</li>
                            <li>A single-node circular list points to itself</li>
                            <li>Useful for round-robin scheduling and repeating sequences</li>
                            <li>Insertion at tail still needs traversal to find the last node, unless a tail pointer is kept</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ══════════════════════════════════════
                    4. CIRCULAR DOUBLY LINKED LIST
                ══════════════════════════════════════ */}
                <Section id="circular-doubly">
                    <SectionTitle>4. Circular Doubly Linked List</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Combines both ideas: every node has <span className="text-cyan-400 font-semibold">next</span> AND
                        <span className="text-cyan-400 font-semibold"> prev</span> pointers, AND the list wraps around —
                        the last node's next points to the head, and the head's prev points to the last node.
                    </p>

                    <Card>
                        <CardTitle>Structure</CardTitle>
                        <div className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl text-[8px] sm:text-xs lg:text-sm leading-4 sm:leading-5 lg:leading-7 text-slate-300 font-mono overflow-hidden max-w-full break-words">
                            <p className="text-cyan-400">⟲ [10] ⇄ [20] ⇄ [30] ⟲ (wraps both ways — no NULL anywhere)</p>
                            <p className="text-slate-500 mt-2">HEAD's prev points to [30] (the tail), and [30]'s next points back to HEAD.</p>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>C++ Code — Circular Doubly Linked List (Class)</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden max-w-full whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <iostream>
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

        Node* tail = head->prev;       // O(1) — tail is always head->prev

        tail->next = newNode;
        newNode->prev = tail;
        newNode->next = head;
        head->prev = newNode;          // close the loop backward too
    }

    void display() {
        if (!head) { cout << "Empty list" << endl; return; }
        Node* temp = head;
        do {
            cout << temp->data << " <-> ";
            temp = temp->next;
        } while (temp != head);
        cout << "(back to head)" << endl;
    }
};

int main() {
    CircularDoublyLinkedList list;
    list.insertAtTail(10);
    list.insertAtTail(20);
    list.insertAtTail(30);
    list.display();  // 10 <-> 20 <-> 30 <-> (back to head)
    return 0;
}`}
                        </pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">A neat trick: tail = head-&gt;prev</h3>
                        <p className="text-slate-300 leading-7">
                            Because the structure is circular AND doubly linked, you never need a separate
                            <span className="text-cyan-400 font-semibold"> tail</span> pointer — the tail is always just
                            <span className="font-mono text-cyan-400"> head-&gt;prev</span>, accessible in O(1).
                            This makes tail insertion O(1) without any extra bookkeeping.
                        </p>
                    </NoteBox>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>Most flexible variant — bidirectional traversal AND circular wrap-around</li>
                            <li>tail is always accessible as head-&gt;prev in O(1), no extra pointer needed</li>
                            <li>Highest memory overhead per node (2 pointers) among all linked list types</li>
                            <li>Used for complex cyclic structures — multi-directional playlists, circular buffers</li>
                            <li>Traversal must always use a do-while / 'until back to head' termination check</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* ARRAY VS LINKED LIST COMPARISON */}
                <Section id="comparison">
                    <SectionTitle>Array vs Linked List — Detailed Comparison</SectionTitle>
                    <div className="overflow-hidden max-w-full">
                        <table className="w-full table-fixed border border-slate-700 text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Aspect", "Array", "Linked List"].map((h) => (
                                        <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400 text-left break-words">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Memory Layout",        "Contiguous",                      "Scattered (linked via pointers)"],
                                    ["Access by index",      "O(1)",                            "O(n)"],
                                    ["Insert/Delete at head", "O(n) — must shift elements",      "O(1)"],
                                    ["Insert/Delete at end",  "O(1) amortized (dynamic array)",  "O(1) with tail pointer, else O(n)"],
                                    ["Size",                  "Fixed (or amortized resize)",     "Fully dynamic"],
                                    ["Memory overhead",       "None extra per element",          "1–2 pointers per node"],
                                    ["Cache performance",     "Excellent (sequential access)",   "Poor (scattered access)"],
                                    ["Best for",              "Frequent random access/reads",    "Frequent insert/delete at known positions"],
                                ].map(([aspect, arr, ll], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-white font-semibold">{aspect}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-yellow-300">{arr}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400">{ll}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* WHEN TO USE WHICH */}
                <Section id="when">
                    <SectionTitle>When to Use Which Type?</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
                        {[
                            { cond: "Need fast random access by index",            use: "Array (not Linked List)",        reason: "O(1) indexing vs O(n) traversal" },
                            { cond: "Frequent insertions/deletions at the head",    use: "Singly Linked List",             reason: "O(1) head operations, simplest variant" },
                            { cond: "Need to traverse both forward and backward",   use: "Doubly Linked List",             reason: "Has both next and prev pointers" },
                            { cond: "Implementing an LRU Cache",                   use: "Doubly Linked List + Hash Map",  reason: "O(1) move-to-front/back and O(1) lookup" },
                            { cond: "Repeating/cyclic sequences (e.g. playlists)",  use: "Circular Linked List",           reason: "Natural wrap-around with no NULL termination" },
                            { cond: "Round-robin CPU scheduling",                  use: "Circular Singly Linked List",    reason: "Cycles through processes endlessly" },
                            { cond: "Memory is very constrained",                  use: "Singly Linked List or Array",    reason: "Fewer pointers = less per-node overhead" },
                            { cond: "Undo/redo with bidirectional browsing",       use: "Doubly Linked List",             reason: "Move backward and forward through history" },
                        ].map(({ cond, use, reason }) => (
                            <div key={cond} className="bg-slate-800 rounded-lg sm:rounded-xl p-2.5 sm:p-4">
                                <p className="text-yellow-300 text-sm font-semibold mb-1">📌 {cond}</p>
                                <p className="text-cyan-400 font-bold">→ Use {use}</p>
                                <p className="text-slate-400 text-xs mt-1">{reason}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>Linked List MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">{questions.length} questions covering all linked list types, complexity, and classic interview techniques.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                {/* <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "Reverse a singly linked list (iterative and recursive)",
                        "Detect a cycle in a linked list (Floyd's Tortoise and Hare)",
                        "Find the starting node of a cycle in a linked list",
                        "Find the middle node of a linked list in one pass",
                        "Merge two sorted linked lists into one sorted list",
                        "Remove the Nth node from the end of a list",
                        "Check if a linked list is a palindrome",
                        "Detect and remove a loop in a linked list",
                        "Find the intersection point of two linked lists",
                        "Clone a linked list with random pointers",
                        "Flatten a multilevel (doubly) linked list",
                        "Design and implement an LRU Cache using a Doubly Linked List + Hash Map",
                        "Add two numbers represented as linked lists (digit by digit)",
                        "Reverse a linked list in groups of k nodes",
                        "Convert a Binary Tree to a Doubly Linked List (in-order)",
                    ]} />
                </Section> */}
  {/* INTERVIEW QUESTIONS */}
<Section id="interview">
    <SectionTitle>Important Interview Questions</SectionTitle>

    <p className="text-slate-400 text-[10px] sm:text-xs lg:text-lg mb-4 sm:mb-8">
        Frequently asked in top tech interviews
    </p>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
        {[
            "Reverse a singly linked list (iterative and recursive)",
            "Detect a cycle in a linked list (Floyd's Tortoise and Hare)",
            "Find the starting node of a cycle in a linked list",
            "Find the middle node of a linked list in one pass",
            "Merge two sorted linked lists into one sorted list",
            "Remove the Nth node from the end of a list",
            "Check if a linked list is a palindrome",
            "Detect and remove a loop in a linked list",
            "Find the intersection point of two linked lists",
            "Clone a linked list with random pointers",
            "Flatten a multilevel (doubly) linked list",
            "Design and implement an LRU Cache using a Doubly Linked List + Hash Map",
            "Add two numbers represented as linked lists (digit by digit)",
            "Reverse a linked list in groups of k nodes",
            "Convert a Binary Tree to a Doubly Linked List (in-order)",
        ].map((question, i) => (
            <div
                key={i}
                className="bg-slate-800/70 border border-slate-700 rounded-lg sm:rounded-xl px-2.5 sm:px-4 lg:px-5 py-2 sm:py-3 lg:py-4 flex items-start gap-2 sm:gap-3 lg:gap-4 min-h-0 lg:min-h-[64px]"
            >
                <span className="text-cyan-400 text-[8px] sm:text-[10px] lg:text-sm font-bold shrink-0 w-5 sm:w-6 lg:w-8">
                    {i + 1}.
                </span>

                <p className="text-slate-100 text-[9px] sm:text-xs lg:text-base leading-4 sm:leading-5 lg:leading-6">
                    {question}
                </p>
            </div>
        ))}
    </div>
</Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-3 lg:gap-4">
                        {[
                            { num: 206, title: "Reverse Linked List",                 diff: "Easy",   tag: "Singly LL" },
                            { num: 141, title: "Linked List Cycle",                   diff: "Easy",   tag: "Floyd's Algorithm" },
                            { num: 142, title: "Linked List Cycle II",                diff: "Medium", tag: "Floyd's Algorithm" },
                            { num: 21,  title: "Merge Two Sorted Lists",              diff: "Easy",   tag: "Singly LL" },
                            { num: 19,  title: "Remove Nth Node From End of List",     diff: "Medium", tag: "Two Pointer" },
                            { num: 876, title: "Middle of the Linked List",            diff: "Easy",   tag: "Two Pointer" },
                            { num: 234, title: "Palindrome Linked List",               diff: "Easy",   tag: "Two Pointer" },
                            { num: 138, title: "Copy List with Random Pointer",        diff: "Medium", tag: "Hash Map + LL" },
                            { num: 146, title: "LRU Cache",                            diff: "Medium", tag: "Doubly LL + Hash Map" },
                            { num: 23,  title: "Merge k Sorted Lists",                 diff: "Hard",   tag: "Heap + LL" },
                            { num: 2,   title: "Add Two Numbers",                      diff: "Medium", tag: "Singly LL" },
                            { num: 25,  title: "Reverse Nodes in k-Group",             diff: "Hard",   tag: "Singly LL" },
                            { num: 143, title: "Reorder List",                         diff: "Medium", tag: "Two Pointer + Reverse" },
                            { num: 92,  title: "Reverse Linked List II",               diff: "Medium", tag: "Singly LL" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-2 py-2 sm:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 sm:gap-4 min-w-0">
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm w-6 sm:w-10 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center justify-end gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap ${
                                        diff === "Easy"   ? "bg-green-500/20 text-green-400"  :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                        "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-8 rounded-3xl mb-10">
                    <h2 className="text-base min-[380px]:text-lg sm:text-xl lg:text-4xl font-bold text-cyan-400 mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid sm:grid-cols-2 gap-3">
                        {[
                            "Linked List → dynamic size, no contiguous memory needed",
                            "Access by index → O(n) (no random access, unlike arrays)",
                            "Insert/Delete at head → O(1) for all types",
                            "Singly → only 'next' pointer, forward traversal only",
                            "Doubly → 'next' + 'prev', bidirectional traversal",
                            "Circular → last node's next wraps back to head (no NULL)",
                            "Circular Doubly → tail is always head->prev in O(1)",
                            "Array-based LL → data[] + next[] (+ prev[] for doubly), simulate pointers with indices",
                            "Cycle detection → Floyd's Tortoise and Hare (O(n) time, O(1) space)",
                            "LRU Cache → Doubly Linked List + Hash Map for O(1) get/put",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm">
                                <span className="text-cyan-400 mt-0.5">✓</span>
                                <span className="font-mono">{note}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>{/* end WRAP */}

        </div>
    );
}

export default LinkedList;