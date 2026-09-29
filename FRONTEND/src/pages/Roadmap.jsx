import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
    ArrowLeft,
    ArrowRight,
    Clock,
    BookOpen,
    Code2,
    Check,
    Zap,
    Sparkles,
    ChevronRight,
    Layers,
    ExternalLink,
    CheckCircle2,
    Circle,
    RotateCcw,
    Trophy,
    Target,
} from "lucide-react";

const DISPLAY = "'Outfit', sans-serif";
const BODY = "'Inter', sans-serif";
const MONO = "'JetBrains Mono', monospace";

/* =========================================================
   ROADMAP DATA (10 DAYS)
========================================================= */

const DAYS = [
    {
        day: 1,
        title: "Arrays & Strings",
        phase: "Foundation",
        phaseColor: "blue",
        icon: "🧱",
        tagline: "The bedrock of every technical interview",
        hours: "4–5 hrs",
        problems: "8–10",
        topics: [
            {
                name: "Programming Mathematics",
                subtopics: [
                    "Number logic, prime testing, GCD & modulo arithmetic",
                    "Bitwise operations, binary masks & fast power",
                    "Loop growth equations & coordinate geometry",
                ],
                time: "1 hr",
            },
            {
                name: "1D & 2D Arrays",
                subtopics: [
                    "Memory layout & row-major order",
                    "Traversal, insertion, deletion",
                    "Prefix sum & difference array techniques",
                ],
                time: "1.5 hrs",
            },
            {
                name: "Strings",
                subtopics: [
                    "Reversal, palindrome & anagram detection",
                    "Character frequency with hash map",
                    "String rotation & pattern matching (KMP intro)",
                ],
                time: "1 hr",
            },
            {
                name: "Two-Pointer Technique",
                subtopics: [
                    "Opposite ends: container with most water",
                    "Same direction: remove duplicates",
                    "3Sum & 4Sum patterns",
                ],
                time: "1 hr",
            },
            {
                name: "Sliding Window",
                subtopics: [
                    "Fixed window: max sum subarray of size K",
                    "Variable window: longest substring without repeat",
                    "Min window substring",
                ],
                time: "1 hr",
            },
            {
                name: "Binary Search",
                subtopics: [
                    "Iterative & recursive binary search O(log n)",
                    "Search in rotated sorted array",
                    "First and last occurrence",
                ],
                time: "0.5 hr",
            },
        ],
        leetcode: [
            { num: 1, name: "Two Sum", diff: "Easy" },
            { num: 121, name: "Best Time to Buy and Sell Stock", diff: "Easy" },
            { num: 53, name: "Maximum Subarray (Kadane's)", diff: "Medium" },
            { num: 3, name: "Longest Substring Without Repeating Characters", diff: "Medium" },
            { num: 11, name: "Container With Most Water", diff: "Medium" },
            { num: 15, name: "3Sum", diff: "Medium" },
            { num: 33, name: "Search in Rotated Sorted Array", diff: "Medium" },
            { num: 76, name: "Minimum Window Substring", diff: "Hard" },
        ],
        concepts: [
            "Array access is O(1), insert/delete at middle is O(n)",
            "Prefix sum converts range-sum queries to O(1)",
            "Two pointer reduces O(n²) brute force to O(n)",
            "Sliding window avoids recomputing overlapping windows",
            "Binary search works on any monotonic condition — not just sorted arrays",
            "String immutability in many languages — know StringBuilder",
        ],
        gateNote:
            "Arrays and binary search appear in nearly every GATE paper. Know all binary search variants.",
        complexities: [
            ["Array Access", "O(1)", "O(1)"],
            ["Array Search (unsorted)", "O(n)", "O(1)"],
            ["Binary Search", "O(log n)", "O(1)"],
            ["Sliding Window", "O(n)", "O(1) or O(k)"],
        ],
    },
    {
        day: 2,
        title: "Linked Lists",
        phase: "Foundation",
        phaseColor: "blue",
        icon: "🔗",
        tagline: "Pointers, dynamic memory, and node references",
        hours: "4 hrs",
        problems: "6–8",
        topics: [
            {
                name: "Singly Linked List",
                subtopics: [
                    "Node structure: data + next pointer",
                    "Insert at head O(1), tail O(n), position O(n)",
                    "Delete node, search, and calculate length",
                ],
                time: "1.5 hrs",
            },
            {
                name: "Doubly & Circular Linked List",
                subtopics: [
                    "Prev + next pointers, sentinel head/tail",
                    "Circular LL — no NULL terminator",
                    "LRU Cache implementation with doubly LL + hash map",
                ],
                time: "1 hr",
            },
            {
                name: "Two-Pointer on LL",
                subtopics: [
                    "Find middle (fast/slow pointer)",
                    "Detect cycle — Floyd's algorithm",
                    "Find cycle start and kth node from end",
                ],
                time: "1 hr",
            },
            {
                name: "LL Manipulation",
                subtopics: [
                    "Reverse a linked list (iterative & recursive)",
                    "Merge two sorted linked lists",
                    "Merge K sorted lists (heap approach)",
                ],
                time: "0.5 hr",
            },
        ],
        leetcode: [
            { num: 206, name: "Reverse Linked List", diff: "Easy" },
            { num: 21, name: "Merge Two Sorted Lists", diff: "Easy" },
            { num: 876, name: "Middle of the Linked List", diff: "Easy" },
            { num: 141, name: "Linked List Cycle", diff: "Easy" },
            { num: 142, name: "Linked List Cycle II", diff: "Medium" },
            { num: 19, name: "Remove Nth Node From End", diff: "Medium" },
            { num: 146, name: "LRU Cache", diff: "Medium" },
            { num: 23, name: "Merge K Sorted Lists", diff: "Hard" },
        ],
        concepts: [
            "LL insert at head = O(1) vs Array insert at start = O(n)",
            "LL has no random access — O(n) to reach index k",
            "Floyd's cycle detection: fast pointer moves 2x, slow 1x",
            "Reversing a LL only needs 3 pointers: prev, curr, next",
            "Doubly LL enables O(1) delete given a node reference",
            "LRU Cache = Doubly LL (order) + HashMap (O(1) lookup)",
        ],
        gateNote:
            "Floyd's cycle detection and merge operations are GATE favorites. Know the pointer mechanics thoroughly.",
        complexities: [
            ["Insert at Head", "O(1)", "O(1)"],
            ["Insert at Tail", "O(n) / O(1) with tail ptr", "O(1)"],
            ["Search", "O(n)", "O(1)"],
            ["Delete (given node)", "O(n) singly / O(1) doubly", "O(1)"],
        ],
    },
    {
        day: 3,
        title: "Stacks & Queues",
        phase: "Foundation",
        phaseColor: "blue",
        icon: "📚",
        tagline: "LIFO, FIFO — and monotonic patterns",
        hours: "4 hrs",
        problems: "6–8",
        topics: [
            {
                name: "Stack (LIFO)",
                subtopics: [
                    "Array & linked list implementation",
                    "Push/pop/peek — all O(1)",
                    "Balanced parentheses & infix-to-postfix conversion",
                ],
                time: "1 hr",
            },
            {
                name: "Queue (FIFO)",
                subtopics: [
                    "Circular queue — avoid wasted memory",
                    "Deque (double-ended queue)",
                    "Queue using two stacks & vice versa",
                ],
                time: "1 hr",
            },
            {
                name: "Monotonic Stack",
                subtopics: [
                    "Next Greater Element (NGE) pattern",
                    "Daily Temperatures & Largest Rectangle in Histogram",
                    "Monotonic decreasing for stock spans",
                ],
                time: "1 hr",
            },
            {
                name: "Priority Queue",
                subtopics: [
                    "Min-heap based priority queue",
                    "Sliding window maximum (monotonic deque)",
                    "K closest points & task scheduler",
                ],
                time: "1 hr",
            },
        ],
        leetcode: [
            { num: 20, name: "Valid Parentheses", diff: "Easy" },
            { num: 155, name: "Min Stack", diff: "Medium" },
            { num: 739, name: "Daily Temperatures", diff: "Medium" },
            { num: 150, name: "Evaluate Reverse Polish Notation", diff: "Medium" },
            { num: 239, name: "Sliding Window Maximum", diff: "Hard" },
            { num: 84, name: "Largest Rectangle in Histogram", diff: "Hard" },
            { num: 232, name: "Implement Queue using Stacks", diff: "Easy" },
            { num: 496, name: "Next Greater Element I", diff: "Easy" },
        ],
        concepts: [
            "Stack LIFO: last in, first out — push/pop at same end",
            "Queue FIFO: enqueue at rear, dequeue at front",
            "Circular queue reuses space — (rear+1) % n for wraparound",
            "Monotonic stack: maintain strictly increasing or decreasing order",
            "NGE pattern: pop stack while top is smaller than current element",
            "Min Stack: keep auxiliary stack tracking minimum values",
        ],
        gateNote:
            "Expression evaluation (infix/postfix) and circular queue implementations are classic GATE questions.",
        complexities: [
            ["Stack Push/Pop", "O(1)", "O(1)"],
            ["Queue Enqueue/Dequeue", "O(1)", "O(1)"],
            ["Monotonic Stack (NGE)", "O(n)", "O(n)"],
            ["Priority Queue Insert", "O(log n)", "O(n)"],
        ],
    },
    {
        day: 4,
        title: "Recursion & Sorting",
        phase: "Core Algorithms",
        phaseColor: "green",
        icon: "🔄",
        tagline: "Divide, conquer, and sort efficiently",
        hours: "5 hrs",
        problems: "5–7",
        topics: [
            {
                name: "Recursion Fundamentals",
                subtopics: [
                    "Base case + recursive step structure",
                    "Call stack visualization — trace recursion trees",
                    "Fibonacci, factorial, Tower of Hanoi, power(x,n)",
                ],
                time: "1 hr",
            },
            {
                name: "O(n²) Sorting",
                subtopics: [
                    "Bubble Sort — adjacent swaps, stable",
                    "Selection Sort — min element to front, unstable",
                    "Insertion Sort — best for nearly sorted arrays O(n)",
                ],
                time: "0.5 hr",
            },
            {
                name: "O(n log n) Sorting",
                subtopics: [
                    "Merge Sort — stable, divide & conquer, extra O(n) space",
                    "Quick Sort — pivot, partition, avg O(n log n) worst O(n²)",
                    "Quick Select — find kth element in O(n) avg",
                ],
                time: "2 hrs",
            },
            {
                name: "Linear Sorting",
                subtopics: [
                    "Counting Sort — O(n+k), non-negative integers",
                    "Radix Sort — digit by digit, O(d·(n+k))",
                    "Bucket Sort — uniform distribution O(n) avg",
                ],
                time: "0.5 hr",
            },
            {
                name: "Divide & Conquer Patterns",
                subtopics: [
                    "Merge Sort for inversion count",
                    "Binary search on answer space",
                    "Closest pair of points",
                ],
                time: "1 hr",
            },
        ],
        leetcode: [
            { num: 912, name: "Sort an Array (implement merge sort)", diff: "Medium" },
            { num: 75, name: "Sort Colors (Dutch National Flag)", diff: "Medium" },
            { num: 215, name: "Kth Largest Element in an Array", diff: "Medium" },
            { num: 56, name: "Merge Intervals", diff: "Medium" },
            { num: 148, name: "Sort List (merge sort on LL)", diff: "Medium" },
            { num: 315, name: "Count of Smaller Numbers After Self", diff: "Hard" },
            { num: 23, name: "Merge K Sorted Lists", diff: "Hard" },
        ],
        concepts: [
            "Merge Sort is stable (preserves original order of equals); Quick Sort is not",
            "Quick Sort worst case is O(n²) on sorted inputs without random pivot",
            "Insertion Sort outperforms Merge Sort on small or nearly-sorted datasets",
            "Tail recursion can be optimized into iteration to preserve stack space",
            "Master Theorem: T(n) = 2T(n/2) + O(n) resolves to O(n log n)",
            "Quick Select finds kth element without full array sort in O(n) average",
        ],
        gateNote:
            "Master Theorem applications and sorting stability are GATE staples. Practice solving recurrence relations.",
        complexities: [
            ["Bubble/Selection/Insertion", "O(n²)", "O(1)"],
            ["Merge Sort", "O(n log n)", "O(n)"],
            ["Quick Sort", "O(n log n) avg / O(n²) worst", "O(log n)"],
            ["Counting Sort", "O(n+k)", "O(k)"],
        ],
    },
    {
        day: 5,
        title: "Trees & Binary Search Trees",
        phase: "Non-Linear",
        phaseColor: "amber",
        icon: "🌳",
        tagline: "Hierarchical structures and self-balancing trees",
        hours: "5 hrs",
        problems: "8–10",
        topics: [
            {
                name: "Binary Tree Basics",
                subtopics: [
                    "Node struct: data, left, right",
                    "Height, depth, diameter, leaf count",
                    "Full, complete, perfect, balanced tree properties",
                ],
                time: "0.5 hr",
            },
            {
                name: "Tree Traversals",
                subtopics: [
                    "Inorder (L-Root-R) — BST yields sorted sequence",
                    "Preorder (Root-L-R) — tree serialization / copy",
                    "Postorder (L-R-Root) — bottom-up evaluation",
                    "Level Order (BFS) — queue-based, zigzag pattern",
                ],
                time: "1.5 hrs",
            },
            {
                name: "Binary Search Tree",
                subtopics: [
                    "Insert, search O(h) — h = tree height",
                    "Delete: leaf, single child, two children (inorder successor)",
                    "Validation and LCA properties",
                ],
                time: "1 hr",
            },
            {
                name: "AVL Tree",
                subtopics: [
                    "Balance factor = height(left) - height(right) ∈ {-1,0,1}",
                    "4 rotations: LL, RR, LR, RL",
                    "Self-balancing guarantees O(log n) operations",
                ],
                time: "1.5 hrs",
            },
            {
                name: "B-Tree (GATE & Systems)",
                subtopics: [
                    "Multi-way search tree — order m, disk block alignment",
                    "All leaves at same level, database indexing",
                    "Insertion splits and node balance",
                ],
                time: "0.5 hr",
            },
        ],
        leetcode: [
            { num: 104, name: "Maximum Depth of Binary Tree", diff: "Easy" },
            { num: 226, name: "Invert Binary Tree", diff: "Easy" },
            { num: 101, name: "Symmetric Tree", diff: "Easy" },
            { num: 102, name: "Binary Tree Level Order Traversal", diff: "Medium" },
            { num: 98, name: "Validate Binary Search Tree", diff: "Medium" },
            { num: 236, name: "Lowest Common Ancestor of Binary Tree", diff: "Medium" },
            { num: 543, name: "Diameter of Binary Tree", diff: "Easy" },
            { num: 112, name: "Path Sum", diff: "Easy" },
            { num: 105, name: "Construct Tree from Preorder + Inorder", diff: "Medium" },
            { num: 124, name: "Binary Tree Maximum Path Sum", diff: "Hard" },
        ],
        concepts: [
            "BST search is O(h) — O(log n) balanced, O(n) skewed",
            "Inorder traversal of BST produces strictly sorted array",
            "AVL balance factor must remain -1, 0, or +1 at every node",
            "LL imbalance requires single right rotation; LR requires left then right",
            "Height of complete binary tree with n nodes is ⌊log₂n⌋",
            "Morris traversal performs inorder traversal in O(1) extra space",
        ],
        gateNote:
            "AVL rotations are tested in almost every GATE exam. Practice drawing all four rotation scenarios.",
        complexities: [
            ["BST Search/Insert/Delete", "O(h) avg O(log n)", "O(h)"],
            ["AVL Search/Insert/Delete", "O(log n) guaranteed", "O(log n)"],
            ["Tree Traversals", "O(n)", "O(h) stack"],
            ["Level Order (BFS)", "O(n)", "O(w) max width"],
        ],
    },
    {
        day: 6,
        title: "Heaps & Hashing",
        phase: "Non-Linear",
        phaseColor: "amber",
        icon: "⛏️",
        tagline: "Priority queues and instant O(1) hash lookups",
        hours: "4–5 hrs",
        problems: "6–8",
        topics: [
            {
                name: "Heap (Min & Max)",
                subtopics: [
                    "Array representation: parent=i, left=2i+1, right=2i+2",
                    "Heapify up (insert) & heapify down (extract) — O(log n)",
                    "Build heap from arbitrary array in O(n) time",
                ],
                time: "1.5 hrs",
            },
            {
                name: "Heap Applications",
                subtopics: [
                    "Heap Sort: build heap O(n) + n extractions O(n log n)",
                    "Priority Queue in Dijkstra and Prim's MST",
                    "Top-K elements with min-heap of size K",
                ],
                time: "1 hr",
            },
            {
                name: "Hash Tables",
                subtopics: [
                    "Hash function: key → index modulo table size",
                    "Collision resolution: separate chaining vs open addressing",
                    "Load factor α = n/m, dynamic resizing and rehashing",
                ],
                time: "1.5 hrs",
            },
            {
                name: "Hashing Applications",
                subtopics: [
                    "Frequency maps and anagram grouping",
                    "Two Sum in O(n) via hash map",
                    "Longest consecutive sequence tracking",
                ],
                time: "0.5 hr",
            },
        ],
        leetcode: [
            { num: 703, name: "Kth Largest Element in a Stream", diff: "Easy" },
            { num: 347, name: "Top K Frequent Elements", diff: "Medium" },
            { num: 1, name: "Two Sum (HashMap)", diff: "Easy" },
            { num: 49, name: "Group Anagrams", diff: "Medium" },
            { num: 295, name: "Find Median from Data Stream", diff: "Hard" },
            { num: 692, name: "Top K Frequent Words", diff: "Medium" },
            { num: 767, name: "Reorganize String", diff: "Medium" },
            { num: 128, name: "Longest Consecutive Sequence", diff: "Medium" },
        ],
        concepts: [
            "Build Heap runs in O(n) — not O(n log n) — due to geometric node heights",
            "Heaps guarantee O(log n) push/pop, not O(1) arbitrary search",
            "Open addressing marks deleted slots as DELETED, not empty",
            "Chaining has worst-case O(n) lookup if all keys hash to same bucket",
            "Dual-heap pattern: track streaming median via max-heap and min-heap",
        ],
        gateNote:
            "The mathematical proof for Build Heap O(n) and hash collision probing are frequent GATE topics.",
        complexities: [
            ["Heap Insert", "O(log n)", "O(1)"],
            ["Heap Delete Min/Max", "O(log n)", "O(1)"],
            ["Build Heap", "O(n)", "O(1)"],
            ["Hash Table Get/Set", "O(1) avg / O(n) worst", "O(n)"],
        ],
    },
    {
        day: 7,
        title: "Graphs — BFS, DFS & Topo Sort",
        phase: "Advanced",
        phaseColor: "purple",
        icon: "🕸️",
        tagline: "Traversals, connectivity, and dependency ordering",
        hours: "5 hrs",
        problems: "7–9",
        topics: [
            {
                name: "Graph Representations",
                subtopics: [
                    "Adjacency List: O(V+E) space — standard for sparse graphs",
                    "Adjacency Matrix: O(V²) space — O(1) edge lookup",
                    "Edge List: O(E) space — Kruskal algorithm",
                ],
                time: "0.5 hr",
            },
            {
                name: "BFS (Breadth-First Search)",
                subtopics: [
                    "Queue-based level-by-level exploration",
                    "Shortest path in unweighted graph O(V+E)",
                    "Multi-source BFS (Rotting Oranges pattern)",
                ],
                time: "1.5 hrs",
            },
            {
                name: "DFS (Depth-First Search)",
                subtopics: [
                    "Stack / recursive deep exploration",
                    "Connected components identification",
                    "Cycle detection in directed and undirected graphs",
                ],
                time: "1.5 hrs",
            },
            {
                name: "Topological Sort",
                subtopics: [
                    "Valid only on Directed Acyclic Graphs (DAGs)",
                    "Kahn's algorithm: BFS with in-degree array",
                    "DFS post-order stack reversal",
                ],
                time: "1.5 hrs",
            },
        ],
        leetcode: [
            { num: 200, name: "Number of Islands", diff: "Medium" },
            { num: 994, name: "Rotting Oranges", diff: "Medium" },
            { num: 133, name: "Clone Graph", diff: "Medium" },
            { num: 207, name: "Course Schedule (Cycle Detection)", diff: "Medium" },
            { num: 210, name: "Course Schedule II (Topo Sort)", diff: "Medium" },
            { num: 130, name: "Surrounded Regions", diff: "Medium" },
            { num: 323, name: "Number of Connected Components", diff: "Medium" },
            { num: 1091, name: "Shortest Path in Binary Matrix", diff: "Medium" },
            { num: 310, name: "Minimum Height Trees", diff: "Medium" },
        ],
        concepts: [
            "BFS finds the shortest path in unweighted graphs in O(V+E) time",
            "DFS is ideal for backtracking, connectivity, and cycle detection",
            "Topological sorting is impossible if the graph contains any cycle",
            "Kahn's algorithm: if output length < V, a cycle exists in the graph",
            "Multi-source BFS initializes the queue with all source nodes simultaneously",
            "Three-color DFS: WHITE (unvisited), GRAY (visiting), BLACK (visited)",
        ],
        gateNote:
            "Topological sorting and BFS shortest path are the most heavily tested graph topics in GATE.",
        complexities: [
            ["BFS / DFS", "O(V+E)", "O(V)"],
            ["Topological Sort (Kahn's)", "O(V+E)", "O(V)"],
            ["Adj List Space", "O(V+E)", "—"],
            ["Adj Matrix Space", "O(V²)", "—"],
        ],
    },
    {
        day: 8,
        title: "Shortest Path & MST",
        phase: "Advanced",
        phaseColor: "purple",
        icon: "🗺️",
        tagline: "Dijkstra, Floyd-Warshall, Bellman-Ford, Kruskal, and Prim",
        hours: "5 hrs",
        problems: "5–7",
        topics: [
            {
                name: "Dijkstra's Algorithm",
                path: "/dijkstra",
                subtopics: [
                    "Single-source shortest path without negative weights",
                    "Min-heap implementation O((V+E) log V)",
                    "Edge relaxation: dist[v] = min(dist[v], dist[u] + w(u,v))",
                ],
                time: "1.5 hrs",
            },
            {
                name: "Floyd-Warshall Algorithm",
                path: "/floyd-warshall",
                subtopics: [
                    "All-pairs shortest path in O(V³) time and O(V²) space",
                    "Dynamic programming matrix relaxation",
                    "Detects negative cycles when diagonal dp[i][i] < 0",
                ],
                time: "0.5 hr",
            },
            {
                name: "Bellman-Ford",
                path: "/bellman-ford",
                subtopics: [
                    "Handles negative weights — relax all E edges V-1 times",
                    "Negative cycle detection on V-th iteration",
                    "O(V·E) time complexity",
                ],
                time: "1 hr",
            },
            {
                name: "Kruskal's MST",
                path: "/mst",
                subtopics: [
                    "Sort all edges by weight O(E log E)",
                    "Union-Find with path compression + rank",
                    "Greedy edge inclusion without creating cycles",
                ],
                time: "1 hr",
            },
            {
                name: "Prim's MST",
                path: "/mst",
                subtopics: [
                    "Start from seed vertex and grow tree greedily",
                    "Min-heap of crossing cut edges O((V+E) log V)",
                    "Best for dense graphs with adjacency matrix O(V²)",
                ],
                time: "1 hr",
            },
        ],
        leetcode: [
            { num: 743, name: "Network Delay Time (Dijkstra's)", diff: "Medium" },
            { num: 787, name: "Cheapest Flights Within K Stops", diff: "Medium" },
            { num: 1584, name: "Min Cost to Connect All Points (MST)", diff: "Medium" },
            { num: 684, name: "Redundant Connection (Union-Find)", diff: "Medium" },
            { num: 1631, name: "Path With Minimum Effort", diff: "Medium" },
            { num: 778, name: "Swim in Rising Water", diff: "Hard" },
            { num: 332, name: "Reconstruct Itinerary (Eulerian Path)", diff: "Hard" },
        ],
        concepts: [
            "Dijkstra fails with negative weight edges — use Bellman-Ford instead",
            "Floyd-Warshall solves all-pairs shortest paths via dynamic programming",
            "Bellman-Ford runs V-1 rounds because the longest simple path has V-1 edges",
            "Kruskal is edge-centric (Union-Find); Prim is vertex-centric (cut property)",
            "Both Kruskal and Prim yield identical total MST weight",
        ],
        gateNote:
            "Knowing when each algorithm fails (e.g., Dijkstra vs Bellman-Ford) is a classic GATE question pattern.",
        complexities: [
            ["Dijkstra's", "O((V+E) log V)", "O(V+E)"],
            ["Floyd-Warshall", "O(V³)", "O(V²)"],
            ["Bellman-Ford", "O(V·E)", "O(V)"],
            ["Kruskal's MST", "O(E log E)", "O(V)"],
            ["Prim's MST", "O((V+E) log V)", "O(V+E)"],
        ],
    },
    {
        day: 9,
        title: "Dynamic Programming",
        phase: "Advanced",
        phaseColor: "purple",
        icon: "🧠",
        tagline: "Optimal substructure and overlapping subproblems",
        hours: "5–6 hrs",
        problems: "8–10",
        topics: [
            {
                name: "DP Foundations",
                subtopics: [
                    "Optimal substructure & overlapping subproblems",
                    "Top-down (memoization) vs Bottom-up (tabulation)",
                    "State definition, base cases, and state transitions",
                ],
                time: "0.5 hr",
            },
            {
                name: "1D DP Patterns",
                subtopics: [
                    "Fibonacci memoization O(n) vs O(2ⁿ) naive",
                    "Climbing Stairs, House Robber, Jump Game",
                    "Coin Change — unbounded knapsack pattern",
                ],
                time: "1 hr",
            },
            {
                name: "2D DP — String Patterns",
                subtopics: [
                    "Longest Common Subsequence (LCS) matrix",
                    "Edit Distance (Levenshtein distance)",
                    "Longest Palindromic Substring",
                ],
                time: "1.5 hrs",
            },
            {
                name: "2D DP — Knapsack Variants",
                subtopics: [
                    "0/1 Knapsack: items used at most once",
                    "Unbounded Knapsack: reusable items",
                    "Subset Sum & Partition Equal Subset Sum",
                ],
                time: "1.5 hrs",
            },
            {
                name: "Interval & Grid DP",
                subtopics: [
                    "Unique Paths & Minimum Path Sum",
                    "Matrix Chain Multiplication (MCM) O(n³)",
                    "Burst Balloons and Palindrome Partitioning",
                ],
                time: "1.5 hrs",
            },
        ],
        leetcode: [
            { num: 70, name: "Climbing Stairs", diff: "Easy" },
            { num: 198, name: "House Robber", diff: "Medium" },
            { num: 322, name: "Coin Change", diff: "Medium" },
            { num: 1143, name: "Longest Common Subsequence", diff: "Medium" },
            { num: 5, name: "Longest Palindromic Substring", diff: "Medium" },
            { num: 72, name: "Edit Distance", diff: "Medium" },
            { num: 416, name: "Partition Equal Subset Sum", diff: "Medium" },
            { num: 62, name: "Unique Paths", diff: "Medium" },
            { num: 139, name: "Word Break", diff: "Medium" },
            { num: 312, name: "Burst Balloons", diff: "Hard" },
        ],
        concepts: [
            "DP combines recursion with memory to eliminate redundant computation",
            "LCS recurrence: if s[i]==t[j] then 1+dp[i-1][j-1], else max(dp[i-1][j], dp[i][j-1])",
            "0/1 Knapsack: choose max(exclude, include + val) for each item weight",
            "2D DP space can often be optimized to a single 1D rolling array",
            "Interval DP solves smaller sub-ranges first and combines them into larger spans",
        ],
        gateNote:
            "Dynamic Programming carries the highest weightage in GATE CS algorithms. Knapsack, LCS, and MCM are must-know.",
        complexities: [
            ["Fibonacci (DP)", "O(n)", "O(1)"],
            ["LCS", "O(m·n)", "O(m·n)"],
            ["0/1 Knapsack", "O(n·W)", "O(n·W)"],
            ["Edit Distance", "O(m·n)", "O(m·n)"],
        ],
    },
    {
        day: 10,
        title: "Revision & Mock Test",
        phase: "Consolidation",
        phaseColor: "green",
        icon: "🏆",
        tagline: "Comprehensive revision, speed drills, and mock testing",
        hours: "5 hrs",
        problems: "15–20",
        topics: [
            {
                name: "Morning: Complexity Revision (1 hr)",
                subtopics: [
                    "Write all time and space complexities from memory",
                    "Verify tricky bounds: Build Heap O(n), Bellman-Ford O(V·E)",
                    "Create a one-page formula sheet for revision",
                ],
                time: "1 hr",
            },
            {
                name: "Afternoon: Full Mock Exam (2 hrs)",
                subtopics: [
                    "20 GATE-style MCQs — tree traversals, graph algos, DP recurrences",
                    "3 coding challenges under timed conditions (1 Med + 1 Med + 1 Hard)",
                    "Strict no-solution policy during test duration",
                ],
                time: "2 hrs",
            },
            {
                name: "Post-Mock: Weak Area Drill (1.5 hrs)",
                subtopics: [
                    "Identify your 2 weakest topics from Days 1–9",
                    "Re-solve 3–4 classic problem variations",
                    "Re-derive complexity proofs you struggled with",
                ],
                time: "1.5 hrs",
            },
            {
                name: "Evening: Technical Interview Practice (0.5 hr)",
                subtopics: [
                    "Explain Dijkstra algorithm aloud in under 2 minutes",
                    "Compare BFS vs DFS trade-offs verbally",
                    "Walk through DP state transition for Coin Change",
                ],
                time: "0.5 hr",
            },
        ],
        leetcode: [
            { num: 200, name: "Number of Islands (mixed review)", diff: "Medium" },
            { num: 322, name: "Coin Change (DP review)", diff: "Medium" },
            { num: 98, name: "Validate BST (tree review)", diff: "Medium" },
            { num: 207, name: "Course Schedule (graph review)", diff: "Medium" },
            { num: 239, name: "Sliding Window Maximum (stack review)", diff: "Hard" },
            { num: 84, name: "Largest Rectangle in Histogram", diff: "Hard" },
            { num: 312, name: "Burst Balloons (DP hard)", diff: "Hard" },
        ],
        concepts: [
            "Build heap is O(n), NOT O(n log n) — common GATE trap",
            "Dijkstra fails on negative edge weights — use Bellman-Ford",
            "Topological sorting works only on DAGs — cycles make it impossible",
            "AVL balance factor must be in {-1, 0, 1} at every node",
            "Merge Sort is stable; Quick Sort is not",
            "Floyd-Warshall detects negative cycles via negative diagonal entries",
        ],
        gateNote:
            "Target score is ≥ 75% on the mock exam. If below, spend an extra day revising weak areas before taking your test.",
        complexities: [
            ["Arrays / Binary Search", "O(1) access / O(log n) search", "—"],
            ["Linked List", "O(1) insert-head / O(n) search", "—"],
            ["BST (balanced)", "O(log n) all operations", "—"],
            ["Graph BFS/DFS", "O(V+E)", "—"],
        ],
    },
];

/* =========================================================
   TOPIC NAVIGATION & LEETCODE URL HELPERS
========================================================= */

function getTopicRoute(topicName) {
    if (!topicName) return null;
    const lower = topicName.toLowerCase();
    if (lower.includes("math")) return "/programming-math";
    if (lower.includes("array")) return "/arrays";
    if (lower.includes("string")) return "/strings";
    if (lower.includes("search") && !lower.includes("tree")) return "/searching";
    if (lower.includes("linked list") || lower.includes("ll")) return "/linked-list";
    if (lower.includes("stack")) return "/stack";
    if (lower.includes("queue") && !lower.includes("priority queue")) return "/queue";
    if (lower.includes("recursion")) return "/recursion";
    if (lower.includes("backtracking")) return "/backtracking";
    if (lower.includes("sort") || lower.includes("divide & conquer")) return "/sorting";
    if (lower.includes("bst") || lower.includes("binary search tree")) return "/bst";
    if (lower.includes("tree")) return "/trees";
    if (lower.includes("heap") || lower.includes("priority queue")) return "/heap";
    if (lower.includes("hash")) return "/hashing";
    if (lower.includes("dijkstra")) return "/dijkstra";
    if (lower.includes("floyd")) return "/floyd-warshall";
    if (lower.includes("bellman")) return "/bellman-ford";
    if (lower.includes("spanning tree") || lower.includes("mst") || lower.includes("kruskal") || lower.includes("prim")) return "/mst";
    if (lower.includes("graph")) return "/graphs";
    if (lower.includes("dynamic programming") || lower.includes("dp")) return "/dynamic-programming";
    if (lower.includes("greedy") || lower.includes("interval")) return "/greedy";
    if (lower.includes("trie")) return "/trie";
    if (lower.includes("mock") || lower.includes("exam") || lower.includes("quiz")) return "/quiz";
    return null;
}

function getLeetCodeUrl(name) {
    return `https://leetcode.com/problemset/all/?search=${encodeURIComponent(name)}`;
}

const PHASE_BADGES = {
    Foundation: "border-blue-200 bg-blue-50 text-blue-800",
    "Core Algorithms": "border-emerald-200 bg-emerald-50 text-emerald-800",
    "Non-Linear": "border-amber-200 bg-amber-50 text-amber-800",
    Advanced: "border-purple-200 bg-purple-50 text-purple-800",
    Consolidation: "border-teal-200 bg-teal-50 text-teal-800",
};

const DIFF_BADGES = {
    Easy: "border-emerald-200 bg-emerald-50 text-emerald-700",
    Medium: "border-amber-200 bg-amber-50 text-amber-800",
    Hard: "border-rose-200 bg-rose-50 text-rose-700",
};

/* =========================================================
   EDITORIAL PRIMITIVES
========================================================= */

function SectionMarker({ children }) {
    return (
        <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-slate-500 mb-2.5 font-mono font-bold">
            <span className="h-px w-8 bg-slate-300" />
            {children}
        </div>
    );
}

/* =========================================================
   10-DAY DSA ROADMAP — TWO-LEVEL EDITORIAL EXPERIENCE
========================================================= */

export default function Roadmap() {
    const navigate = useNavigate();
    const STORAGE_KEY = "dsa_roadmap_completed_v1";

    // Level 1 vs Level 2 state
    const [selectedDayNum, setSelectedDayNum] = useState(null);
    const [activeTab, setActiveTab] = useState("overview");

    // Completion persistence
    const [completedDays, setCompletedDays] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const toggleDayCompletion = (dayNum) => {
        setCompletedDays((prev) => {
            const next = prev.includes(dayNum)
                ? prev.filter((d) => d !== dayNum)
                : [...prev, dayNum];
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            } catch {}
            return next;
        });
    };

    const resetProgress = () => {
        if (window.confirm("Are you sure you want to reset your 10-day roadmap progress?")) {
            setCompletedDays([]);
            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch {}
        }
    };

    const progressPercent = Math.round((completedDays.length / DAYS.length) * 100);
    const totalProblems = DAYS.reduce((sum, d) => sum + d.leetcode.length, 0);
    const totalTopics = DAYS.reduce((sum, d) => sum + d.topics.length, 0);

    const openDay = (dayNum) => {
        setSelectedDayNum(dayNum);
        setActiveTab("overview");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const backToAllDays = () => {
        setSelectedDayNum(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const goToPrevDay = () => {
        if (selectedDayNum && selectedDayNum > 1) {
            setSelectedDayNum(selectedDayNum - 1);
            setActiveTab("overview");
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const goToNextDay = () => {
        if (selectedDayNum && selectedDayNum < DAYS.length) {
            setSelectedDayNum(selectedDayNum + 1);
            setActiveTab("overview");
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const activeDay = selectedDayNum ? DAYS.find((d) => d.day === selectedDayNum) : null;
    const isDayDone = activeDay ? completedDays.includes(activeDay.day) : false;

    return (
        <div className="min-h-screen bg-[#FAFAF9] text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
            <Navbar />

            <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
                {/* =========================================================
                    LEVEL 1: ALL 10 DAYS OVERVIEW (NO FULL DAY CONTENT)
                   ========================================================= */}
                {!activeDay && (
                    <div>
                        {/* Header */}
                        <header className="mb-10 sm:mb-12">
                            <SectionMarker>STRUCTURED LEARNING PATH • 10-DAY SPRINT</SectionMarker>

                            <h1
                                className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-4"
                                style={{ fontFamily: DISPLAY }}
                            >
                                10-DAY DSA <span className="text-blue-700">ROADMAP</span>
                            </h1>

                            <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-3xl leading-relaxed font-sans">
                                A high-yield, interview &amp; GATE-focused 10-day structured preparation roadmap. Master core linear structures, algorithmic paradigms, non-linear hierarchies, dynamic programming, and graph theory. Select a day below to open its dedicated curriculum, practice problems, core takeaways, and complexity targets.
                            </p>

                            {/* Summary Chips */}
                            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-6">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-semibold text-slate-700 shadow-2xs">
                                    <span className="text-slate-400 font-normal">CURRICULUM:</span>
                                    <span className="text-slate-900 font-bold">10 DAYS SPRINT</span>
                                </div>

                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-semibold text-slate-700 shadow-2xs">
                                    <span className="text-slate-400 font-normal">PRACTICE:</span>
                                    <span className="text-blue-700 font-bold">{totalProblems}+ CURATED PROBLEMS</span>
                                </div>

                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-semibold text-slate-700 shadow-2xs">
                                    <span className="text-slate-400 font-normal">COVERAGE:</span>
                                    <span className="text-emerald-700 font-bold">{totalTopics} TOPIC MODULES</span>
                                </div>

                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-semibold text-slate-700 shadow-2xs">
                                    <span className="text-slate-400 font-normal">COMPLETION:</span>
                                    <span className="text-amber-700 font-bold">
                                        {completedDays.length} / {DAYS.length} DAYS ({progressPercent}%)
                                    </span>
                                </div>
                            </div>

                            {/* Progress Bar & Reset Control */}
                            <div className="mt-6 pt-5 border-t border-slate-200/80">
                                <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-2">
                                    <span className="font-semibold text-slate-700">
                                        SPRINT PROGRESSION: {completedDays.length} of {DAYS.length} Days Complete
                                    </span>
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-blue-700">{progressPercent}%</span>
                                        {completedDays.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={resetProgress}
                                                className="cursor-pointer text-[11px] font-mono text-slate-400 hover:text-rose-600 transition-colors inline-flex items-center gap-1"
                                                title="Reset roadmap progress"
                                            >
                                                <RotateCcw size={11} />
                                                <span>Reset</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
                                    <div
                                        className="h-full bg-blue-600 transition-all duration-500 rounded-full"
                                        style={{ width: `${progressPercent}%` }}
                                    />
                                </div>
                            </div>

                            {/* Jump / Select Day Bar */}
                            <nav className="w-full pt-6 pb-2 border-t border-slate-200 mt-8">
                                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2.5 font-bold">
                                    Jump Directly To Section:
                                </span>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                    {DAYS.map((d) => {
                                        const isDone = completedDays.includes(d.day);
                                        return (
                                            <button
                                                key={d.day}
                                                type="button"
                                                onClick={() => openDay(d.day)}
                                                className={`cursor-pointer text-[11px] font-mono font-semibold px-3 py-1.5 rounded-lg border transition-all duration-150 inline-flex items-center gap-1.5 ${
                                                    isDone
                                                        ? "border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100/70"
                                                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700 hover:bg-blue-50/30 shadow-2xs"
                                                }`}
                                            >
                                                <span>Day {d.day < 10 ? `0${d.day}` : d.day}</span>
                                                {isDone ? (
                                                    <span className="text-emerald-600 font-bold">✓</span>
                                                ) : (
                                                    <span className="text-slate-400 font-normal">
                                                        · {d.title.split("&")[0].split("/")[0].trim()}
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </nav>
                        </header>

                        {/* Clean 10-Day Editorial Topic Navigation List (NOT large cards, NO full content underneath) */}
                        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200 shadow-2xs overflow-hidden">
                            {DAYS.map((d) => {
                                const isDone = completedDays.includes(d.day);
                                const phaseClass = PHASE_BADGES[d.phase] || "border-slate-200 bg-slate-100 text-slate-700";

                                return (
                                    <div
                                        key={d.day}
                                        onClick={() => openDay(d.day)}
                                        className="group p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors hover:bg-slate-50/80 cursor-pointer"
                                    >
                                        <div className="flex items-start sm:items-center gap-4 flex-1">
                                            {/* Monospace Day Number */}
                                            <div className="flex flex-col items-center shrink-0 w-12 sm:w-14">
                                                <span className="text-2xl sm:text-3xl font-black font-mono text-slate-400 group-hover:text-blue-700 transition-colors">
                                                    {d.day < 10 ? `0${d.day}` : d.day}
                                                </span>
                                                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                                                    DAY
                                                </span>
                                            </div>

                                            {/* Day Information */}
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2.5 flex-wrap mb-1">
                                                    <span className="text-xl sm:text-2xl">{d.icon}</span>
                                                    <h3
                                                        className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors"
                                                        style={{ fontFamily: DISPLAY }}
                                                    >
                                                        {d.title}
                                                    </h3>
                                                    <span className={`rounded-md border px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider ${phaseClass}`}>
                                                        {d.phase}
                                                    </span>
                                                    {isDone && (
                                                        <span className="rounded-md border border-emerald-300 bg-emerald-50 text-emerald-800 px-2 py-0.5 text-[10px] font-mono font-bold flex items-center gap-1">
                                                            <CheckCircle2 size={11} className="text-emerald-600" />
                                                            Completed
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed line-clamp-1">
                                                    {d.tagline}
                                                </p>

                                                {/* Mini topics chips */}
                                                <div className="flex items-center gap-2 flex-wrap mt-2 text-[11px] font-mono text-slate-500">
                                                    <span className="text-slate-400">Modules:</span>
                                                    {d.topics.map((t, idx) => (
                                                        <span key={idx} className="bg-slate-100 border border-slate-200/80 px-2 py-0.5 rounded text-slate-700">
                                                            {t.name.split("(")[0].trim()}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right Controls: Duration, Problems & Open Day Button */}
                                        <div className="flex items-center gap-3 sm:gap-4 shrink-0 self-end lg:self-center pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100 w-full lg:w-auto justify-between lg:justify-end">
                                            <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                                                <span className="inline-flex items-center gap-1">
                                                    <Clock size={12} className="text-slate-400" />
                                                    {d.hours}
                                                </span>
                                                <span>·</span>
                                                <span className="inline-flex items-center gap-1 text-blue-700 font-semibold">
                                                    <Code2 size={12} />
                                                    {d.problems} Probs
                                                </span>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openDay(d.day);
                                                }}
                                                className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 text-xs font-mono font-semibold text-white transition-all duration-150 hover:bg-blue-600 hover:shadow-xs active:scale-[0.98]"
                                            >
                                                <span>Open Day</span>
                                                <span className="text-blue-300 font-bold">→</span>
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Footer Matching Topic Pages */}
                        <footer className="w-full pt-12 pb-4 border-t border-slate-200 mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
                            <div>
                                <p className="text-[11px] uppercase tracking-[.2em] font-bold text-slate-800">
                                    AlgoForge
                                </p>
                                <p className="mt-1 text-[10px] text-slate-400">
                                    10-Day Accelerated Learning Path
                                </p>
                            </div>

                            <div className="flex items-center gap-3 flex-wrap justify-center">
                                <Link
                                    to="/topics"
                                    className="cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-xs font-semibold text-slate-800 shadow-2xs transition-all duration-150 hover:border-slate-400 hover:bg-slate-50 font-mono"
                                >
                                    <span>Explore Topics ↗</span>
                                </Link>

                                <Link
                                    to="/quiz"
                                    className="cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-xs font-semibold text-white transition-all duration-150 hover:bg-black font-mono"
                                >
                                    <span>Topic-wise Quiz Simulator →</span>
                                </Link>
                            </div>

                            <div className="text-[10px] text-slate-400">
                                © 2026
                            </div>
                        </footer>
                    </div>
                )}

                {/* =========================================================
                    LEVEL 2: SELECTED DAY COMPLETE CONTENT & TABS
                   ========================================================= */}
                {activeDay && (
                    <div>
                        {/* Top Stepper & Navigation Bar */}
                        <div className="flex items-center justify-between gap-4 flex-wrap pb-6 mb-8 border-b border-slate-200">
                            <button
                                type="button"
                                onClick={backToAllDays}
                                className="group cursor-pointer inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-700 hover:text-blue-700 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-2xs hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-[0.98]"
                            >
                                <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-0.5 text-blue-700" />
                                <span>← ALL DAYS</span>
                            </button>

                            {/* Stepper Controls */}
                            <div className="flex items-center gap-2 sm:gap-3">
                                <button
                                    type="button"
                                    onClick={goToPrevDay}
                                    disabled={activeDay.day === 1}
                                    className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed shadow-2xs"
                                >
                                    <ArrowLeft size={12} />
                                    <span className="hidden sm:inline">Previous Day</span>
                                </button>

                                <span className="text-xs font-mono font-bold px-3 py-1 rounded-md border border-slate-200 bg-slate-100 text-slate-800">
                                    Day {activeDay.day < 10 ? `0${activeDay.day}` : activeDay.day} / {DAYS.length}
                                </span>

                                <button
                                    type="button"
                                    onClick={goToNextDay}
                                    disabled={activeDay.day === DAYS.length}
                                    className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed shadow-2xs"
                                >
                                    <span className="hidden sm:inline">Next Day</span>
                                    <ArrowRight size={12} />
                                </button>
                            </div>

                            {/* Mark Complete Action Button */}
                            <button
                                type="button"
                                onClick={() => toggleDayCompletion(activeDay.day)}
                                className={`cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-xs font-mono font-semibold transition-all duration-150 ${
                                    isDayDone
                                        ? "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 shadow-2xs"
                                        : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-400 shadow-2xs active:scale-[0.98]"
                                }`}
                            >
                                {isDayDone ? (
                                    <>
                                        <CheckCircle2 size={15} className="text-emerald-600" />
                                        <span>Completed ✓</span>
                                    </>
                                ) : (
                                    <>
                                        <Circle size={14} className="text-slate-400" />
                                        <span>Mark Complete</span>
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Day Header */}
                        <header className="mb-8">
                            <div className="flex items-center gap-3 mb-2.5 flex-wrap">
                                <span className="text-2xl sm:text-3xl font-black font-mono text-slate-400">
                                    Day {activeDay.day < 10 ? `0${activeDay.day}` : activeDay.day}
                                </span>
                                <span className={`rounded-md border px-2.5 py-0.5 text-[11px] font-mono font-bold uppercase tracking-wider ${PHASE_BADGES[activeDay.phase] || "border-slate-200 bg-slate-100 text-slate-700"}`}>
                                    {activeDay.phase}
                                </span>
                                <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-500 border border-slate-200 bg-white px-2.5 py-0.5 rounded-md">
                                    <Clock size={12} className="text-slate-400" />
                                    {activeDay.hours}
                                </span>
                                <span className="inline-flex items-center gap-1 text-xs font-mono text-blue-700 border border-blue-200/80 bg-blue-50/60 px-2.5 py-0.5 rounded-md font-semibold">
                                    <Code2 size={12} />
                                    {activeDay.problems} Problems
                                </span>
                            </div>

                            <h1
                                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3 mb-3"
                                style={{ fontFamily: DISPLAY }}
                            >
                                <span className="text-4xl">{activeDay.icon}</span>
                                <span>{activeDay.title}</span>
                            </h1>

                            <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-3xl leading-relaxed font-sans">
                                {activeDay.tagline}
                            </p>

                            {/* GATE & Interview Strategy Note Callout */}
                            {activeDay.gateNote && (
                                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 mt-6 text-xs sm:text-sm text-amber-950 font-sans leading-relaxed shadow-2xs">
                                    <div className="flex items-start gap-3">
                                        <Zap size={18} className="shrink-0 text-amber-600 mt-0.5" />
                                        <div>
                                            <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 mb-1">
                                                EXAM &amp; INTERVIEW STRATEGY NOTE
                                            </span>
                                            <p>{activeDay.gateNote}</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* TAB-STYLE NAVIGATION ("JUMP DIRECTLY TO SECTION" Style) */}
                            <nav className="w-full pt-6 pb-2 border-t border-slate-200 mt-8">
                                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-2.5 font-bold">
                                    Jump Directly To Section:
                                </span>
                                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                    {[
                                        { id: "overview", label: "Overview & Plan" },
                                        { id: "topics", label: `Core Topics (${activeDay.topics.length})` },
                                        { id: "practice", label: `Practice Problems (${activeDay.leetcode.length})` },
                                        { id: "takeaways", label: `Core Takeaways (${activeDay.concepts.length})` },
                                        { id: "complexity", label: "Complexity Targets" },
                                    ].map((tab) => {
                                        const isActive = activeTab === tab.id;
                                        return (
                                            <button
                                                key={tab.id}
                                                type="button"
                                                onClick={() => setActiveTab(tab.id)}
                                                className={`cursor-pointer text-[11px] font-mono font-semibold px-3 py-1.5 rounded-lg border transition-all duration-100 inline-flex items-center gap-1.5 ${
                                                    isActive
                                                        ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                                                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700 hover:bg-blue-50/30 shadow-2xs"
                                                }`}
                                            >
                                                <span>{tab.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </nav>
                        </header>

                        {/* =========================================================
                            TAB CONTENT: ALL CONTENT DIRECTLY VISIBLE
                            (No accordions, no nested cards, editorial typography)
                           ========================================================= */}

                        {/* TAB 1: OVERVIEW */}
                        {activeTab === "overview" && (
                            <div className="pt-2 pb-8 space-y-8">
                                <div>
                                    <SectionMarker>DAY {activeDay.day < 10 ? `0${activeDay.day}` : activeDay.day} ROADMAP OVERVIEW</SectionMarker>
                                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
                                        Learning Objectives &amp; Study Schedule
                                    </h2>
                                    <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-3xl mb-6">
                                        Welcome to Day {activeDay.day} of the 10-day structured DSA curriculum. Today's focus is on mastering <strong className="text-slate-900 font-semibold">{activeDay.title}</strong>, a core pillar in technical interviews and competitive examinations.
                                    </p>

                                    {/* Schedule Summary List */}
                                    <div className="border border-slate-200 rounded-xl bg-white p-5 sm:p-6 shadow-2xs">
                                        <h3 className="text-xs font-mono uppercase tracking-wider font-bold text-slate-700 mb-4">
                                            Curated Time Allocation &amp; Modules
                                        </h3>
                                        <div className="divide-y divide-slate-100">
                                            {activeDay.topics.map((t, idx) => (
                                                <div key={idx} className="py-3 flex items-center justify-between gap-4 flex-wrap first:pt-0 last:pb-0">
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-xs font-mono font-bold text-slate-400 w-6">
                                                            {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}.
                                                        </span>
                                                        <span className="text-sm font-semibold text-slate-900">
                                                            {t.name}
                                                        </span>
                                                    </div>
                                                    <span className="text-xs font-mono font-medium text-slate-500 bg-slate-50 px-2.5 py-0.5 rounded border border-slate-200">
                                                        ⏱ {t.time}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Shortcuts */}
                                <div className="grid sm:grid-cols-3 gap-4 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setActiveTab("topics")}
                                        className="cursor-pointer text-left p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-2xs transition-all group"
                                    >
                                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block mb-1">
                                            SECTION 01
                                        </span>
                                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors flex items-center justify-between">
                                            <span>Read Core Topics</span>
                                            <span>→</span>
                                        </h4>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {activeDay.topics.length} curated modules with subtopics.
                                        </p>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setActiveTab("practice")}
                                        className="cursor-pointer text-left p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-2xs transition-all group"
                                    >
                                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block mb-1">
                                            SECTION 02
                                        </span>
                                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors flex items-center justify-between">
                                            <span>Practice Problems</span>
                                            <span>→</span>
                                        </h4>
                                        <p className="text-xs text-slate-500 mt-1">
                                            {activeDay.leetcode.length} LeetCode challenges.
                                        </p>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setActiveTab("takeaways")}
                                        className="cursor-pointer text-left p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-2xs transition-all group"
                                    >
                                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block mb-1">
                                            SECTION 03
                                        </span>
                                        <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors flex items-center justify-between">
                                            <span>Core Takeaways</span>
                                            <span>→</span>
                                        </h4>
                                        <p className="text-xs text-slate-500 mt-1">
                                            Key concepts and complexity bounds.
                                        </p>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* TAB 2: CORE TOPICS */}
                        {activeTab === "topics" && (
                            <div className="pt-2 pb-8">
                                <SectionMarker>01 / CORE TOPICS &amp; TIME ALLOCATION</SectionMarker>
                                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
                                    Comprehensive Topic Breakdown
                                </h2>

                                <div className="space-y-6">
                                    {activeDay.topics.map((topic, tIdx) => {
                                        const topicRoute = getTopicRoute(topic.name);

                                        return (
                                            <div
                                                key={tIdx}
                                                className="border-b border-slate-200/90 pb-6 last:border-b-0"
                                            >
                                                <div className="flex items-center justify-between gap-4 flex-wrap mb-3">
                                                    <div className="flex items-center gap-3 flex-wrap">
                                                        <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded border border-blue-200/80">
                                                            MODULE {tIdx + 1 < 10 ? `0${tIdx + 1}` : tIdx + 1}
                                                        </span>
                                                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-sans">
                                                            {topic.name}
                                                        </h3>
                                                        {topicRoute && (
                                                            <Link
                                                                to={topicRoute}
                                                                className="cursor-pointer inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-blue-700 hover:text-blue-900 bg-blue-50/70 border border-blue-200/80 px-2.5 py-0.5 rounded-md hover:bg-blue-100/60 transition-colors"
                                                            >
                                                                <span>Open Topic Module</span>
                                                                <span>↗</span>
                                                            </Link>
                                                        )}
                                                    </div>

                                                    <span className="text-xs font-mono font-semibold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
                                                        ⏱ Estimated: {topic.time}
                                                    </span>
                                                </div>

                                                {/* Subtopics List (Full text visible) */}
                                                <div className="pl-2 mt-3 space-y-2">
                                                    {topic.subtopics.map((sub, sIdx) => (
                                                        <div
                                                            key={sIdx}
                                                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium leading-relaxed"
                                                        >
                                                            <span className="text-blue-600 mt-1 shrink-0 text-xs font-bold">▸</span>
                                                            <span>{sub}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* TAB 3: PRACTICE PROBLEMS */}
                        {activeTab === "practice" && (
                            <div className="pt-2 pb-8">
                                <SectionMarker>02 / RECOMMENDED PRACTICE PROBLEMS</SectionMarker>
                                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                                    Curated LeetCode Problem Set
                                </h2>
                                <p className="text-slate-600 text-xs sm:text-sm font-sans mb-6">
                                    Target: Solve all {activeDay.problems} challenges to solidify today's algorithm patterns and data structure manipulation.
                                </p>

                                <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl bg-white shadow-2xs overflow-hidden">
                                    {activeDay.leetcode.map((prob, pIdx) => {
                                        const diffClass = DIFF_BADGES[prob.diff] || "border-slate-200 bg-slate-50 text-slate-700";
                                        const url = getLeetCodeUrl(prob.name);

                                        return (
                                            <div
                                                key={pIdx}
                                                className="p-4 sm:p-5 flex items-center justify-between gap-4 flex-wrap hover:bg-slate-50/80 transition-colors"
                                            >
                                                <div className="flex items-center gap-3.5">
                                                    <span className="text-xs font-mono font-bold text-slate-400 w-10 shrink-0">
                                                        #{prob.num}
                                                    </span>
                                                    <h4 className="text-sm sm:text-base font-semibold text-slate-900">
                                                        {prob.name}
                                                    </h4>
                                                </div>

                                                <div className="flex items-center gap-3">
                                                    <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded border ${diffClass}`}>
                                                        {prob.diff}
                                                    </span>

                                                    <a
                                                        href={url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-700 hover:text-blue-700 bg-slate-50 hover:bg-blue-50/60 border border-slate-200 hover:border-blue-300 px-3 py-1.5 rounded-lg transition-all"
                                                    >
                                                        <span>Solve on LeetCode</span>
                                                        <ExternalLink size={12} />
                                                    </a>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* TAB 4: CORE TAKEAWAYS */}
                        {activeTab === "takeaways" && (
                            <div className="pt-2 pb-8">
                                <SectionMarker>03 / CORE ENGINEERING TAKEAWAYS</SectionMarker>
                                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                                    Key Theoretical &amp; Interview Intuitions
                                </h2>
                                <p className="text-slate-600 text-xs sm:text-sm font-sans mb-6">
                                    High-yield takeaways frequently queried in technical rounds and competitive entrance examinations.
                                </p>

                                <div className="space-y-3">
                                    {activeDay.concepts.map((concept, cIdx) => (
                                        <div
                                            key={cIdx}
                                            className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-white shadow-2xs text-xs sm:text-sm text-slate-800 font-medium leading-relaxed"
                                        >
                                            <span className="text-blue-700 font-bold mt-0.5 shrink-0 text-sm">✓</span>
                                            <span>{concept}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* TAB 5: COMPLEXITY TARGETS */}
                        {activeTab === "complexity" && (
                            <div className="pt-2 pb-8">
                                <SectionMarker>04 / TIME &amp; SPACE COMPLEXITY TARGETS</SectionMarker>
                                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                                    Big-O Complexity Bounds
                                </h2>
                                <p className="text-slate-600 text-xs sm:text-sm font-sans mb-6">
                                    Memorize these asymptotic time and memory bounds for quick analysis during problem-solving and coding interviews.
                                </p>

                                <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
                                            <thead>
                                                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                                                    <th className="py-3 px-5">Operation / Structure</th>
                                                    <th className="py-3 px-5">Time Complexity</th>
                                                    <th className="py-3 px-5">Space Complexity</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-slate-100 text-slate-800">
                                                {activeDay.complexities.map(([op, time, space], oIdx) => (
                                                    <tr key={oIdx} className="hover:bg-slate-50/70 transition-colors">
                                                        <td className="py-3 px-5 font-semibold text-slate-900">{op}</td>
                                                        <td className="py-3 px-5 text-blue-700 font-bold">{time}</td>
                                                        <td className="py-3 px-5 text-slate-600">{space}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Day Bottom Navigation & Stepper */}
                        <div className="flex items-center justify-between gap-4 pt-8 mt-12 border-t border-slate-200 flex-wrap">
                            <button
                                type="button"
                                onClick={backToAllDays}
                                className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                            >
                                <ArrowLeft size={13} />
                                <span>Return to All 10 Days</span>
                            </button>

                            <div className="flex items-center gap-3">
                                {activeDay.day > 1 && (
                                    <button
                                        type="button"
                                        onClick={goToPrevDay}
                                        className="cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-mono font-semibold text-slate-800 shadow-2xs hover:bg-slate-50"
                                    >
                                        <span>← Day {activeDay.day - 1}</span>
                                    </button>
                                )}

                                {activeDay.day < DAYS.length && (
                                    <button
                                        type="button"
                                        onClick={goToNextDay}
                                        className="cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-xs font-mono font-semibold text-white transition-all hover:bg-black"
                                    >
                                        <span>Day {activeDay.day + 1} →</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Footer Matching Topic Pages */}
                        <footer className="w-full pt-10 pb-4 border-t border-slate-200 mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
                            <div>
                                <p className="text-[11px] uppercase tracking-[.2em] font-bold text-slate-800">
                                    AlgoForge
                                </p>
                                <p className="mt-1 text-[10px] text-slate-400">
                                    10-Day Accelerated Learning Path
                                </p>
                            </div>

                            <div className="flex items-center gap-3 flex-wrap justify-center">
                                <button
                                    type="button"
                                    onClick={backToAllDays}
                                    className="cursor-pointer text-xs font-mono text-slate-700 hover:text-blue-700 underline"
                                >
                                    View All Days
                                </button>
                                <span className="text-slate-300">·</span>
                                <Link
                                    to="/quiz"
                                    className="text-xs font-mono text-slate-700 hover:text-blue-700 underline"
                                >
                                    Topic-wise Quiz Simulator ↗
                                </Link>
                            </div>

                            <div className="text-[10px] text-slate-400">
                                © 2026
                            </div>
                        </footer>
                    </div>
                )}
            </main>
        </div>
    );
}
