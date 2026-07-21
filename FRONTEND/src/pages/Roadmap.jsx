// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// // ─── DATA ────────────────────────────────────────────────────────────────────

// const DAYS = [
//   {
//     day: 1,
//     title: "Arrays & Strings",
//     phase: "Foundation",
//     phaseColor: "blue",
//     icon: "🧱",
//     tagline: "The bedrock of every interview",
//     hours: "4–5 hrs",
//     problems: "8–10",
//     topics: [
//       {
//         name: "1D & 2D Arrays",
//         subtopics: ["Memory layout & row-major order", "Traversal, insertion, deletion", "Prefix sum, difference array"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "Strings",
//         subtopics: ["Reversal, palindrome, anagram detection", "Character frequency with hash map", "String rotation & pattern matching (KMP intro)"],
//         time: "1 hr",
//       },
//       {
//         name: "Two-Pointer Technique",
//         subtopics: ["Opposite ends: container with most water", "Same direction: remove duplicates", "3Sum, 4Sum patterns"],
//         time: "1 hr",
//       },
//       {
//         name: "Sliding Window",
//         subtopics: ["Fixed window: max sum subarray of size K", "Variable window: longest substring without repeat", "Min window substring"],
//         time: "1 hr",
//       },
//       {
//         name: "Binary Search",
//         subtopics: ["Iterative & recursive binary search O(log n)", "Search in rotated sorted array", "First/last occurrence"],
//         time: "0.5 hr",
//       },
//     ],
//     leetcode: [
//       { num: 1, name: "Two Sum", diff: "Easy" },
//       { num: 121, name: "Best Time to Buy and Sell Stock", diff: "Easy" },
//       { num: 53, name: "Maximum Subarray (Kadane's)", diff: "Medium" },
//       { num: 3, name: "Longest Substring Without Repeating Characters", diff: "Medium" },
//       { num: 11, name: "Container With Most Water", diff: "Medium" },
//       { num: 15, name: "3Sum", diff: "Medium" },
//       { num: 33, name: "Search in Rotated Sorted Array", diff: "Medium" },
//       { num: 76, name: "Minimum Window Substring", diff: "Hard" },
//     ],
//     concepts: [
//       "Array access is O(1), insert/delete at middle is O(n)",
//       "Prefix sum converts range-sum queries to O(1)",
//       "Two pointer reduces O(n²) brute force to O(n)",
//       "Sliding window avoids recomputing overlapping windows",
//       "Binary search works on any monotonic condition — not just sorted arrays",
//       "String immutability in many languages — know StringBuilder",
//     ],
//     gateNote: "Arrays and binary search appear in nearly every GATE paper. Know all binary search variants.",
//     complexities: [
//       ["Array Access", "O(1)", "O(n)"],
//       ["Array Search (unsorted)", "O(n)", "O(1)"],
//       ["Binary Search", "O(log n)", "O(1)"],
//       ["Sliding Window", "O(n)", "O(1) or O(k)"],
//     ],
//   },
//   {
//     day: 2,
//     title: "Linked Lists",
//     phase: "Foundation",
//     phaseColor: "blue",
//     icon: "🔗",
//     tagline: "Pointers, nodes, and dynamic memory",
//     hours: "4 hrs",
//     problems: "6–8",
//     topics: [
//       {
//         name: "Singly Linked List",
//         subtopics: ["Node struct in C: data + next pointer", "Insert at head O(1), tail O(n), position O(n)", "Delete node, search, length"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "Doubly & Circular Linked List",
//         subtopics: ["Prev + next pointers, sentinel head/tail", "Circular LL — no NULL terminator", "LRU Cache implementation with doubly LL + hash map"],
//         time: "1 hr",
//       },
//       {
//         name: "Two-Pointer on LL",
//         subtopics: ["Find middle (fast/slow pointer)", "Detect cycle — Floyd's algorithm", "Find cycle start, kth from end"],
//         time: "1 hr",
//       },
//       {
//         name: "LL Manipulation",
//         subtopics: ["Reverse a linked list (iterative & recursive)", "Merge two sorted linked lists", "Merge K sorted lists (heap approach)"],
//         time: "0.5 hr",
//       },
//     ],
//     leetcode: [
//       { num: 206, name: "Reverse Linked List", diff: "Easy" },
//       { num: 21, name: "Merge Two Sorted Lists", diff: "Easy" },
//       { num: 876, name: "Middle of the Linked List", diff: "Easy" },
//       { num: 141, name: "Linked List Cycle", diff: "Easy" },
//       { num: 142, name: "Linked List Cycle II", diff: "Medium" },
//       { num: 19, name: "Remove Nth Node From End", diff: "Medium" },
//       { num: 146, name: "LRU Cache", diff: "Medium" },
//       { num: 23, name: "Merge K Sorted Lists", diff: "Hard" },
//     ],
//     concepts: [
//       "LL insert at head = O(1) vs Array insert at start = O(n)",
//       "LL has no random access — O(n) to reach index k",
//       "Floyd's cycle detection: fast pointer moves 2x, slow 1x",
//       "Reversing a LL only needs 3 pointers: prev, curr, next",
//       "Doubly LL enables O(1) delete given a node reference",
//       "LRU Cache = Doubly LL (order) + HashMap (O(1) lookup)",
//     ],
//     gateNote: "Floyd's cycle detection and merge operations are GATE favorites. Know the pointer tricks.",
//     complexities: [
//       ["Insert at Head", "O(1)", "O(1)"],
//       ["Insert at Tail", "O(n) / O(1) with tail ptr", "O(1)"],
//       ["Search", "O(n)", "O(1)"],
//       ["Delete (given node)", "O(n) singly / O(1) doubly", "O(1)"],
//     ],
//   },
//   {
//     day: 3,
//     title: "Stacks & Queues",
//     phase: "Foundation",
//     phaseColor: "blue",
//     icon: "📚",
//     tagline: "LIFO, FIFO — and monotonic patterns",
//     hours: "4 hrs",
//     problems: "6–8",
//     topics: [
//       {
//         name: "Stack (LIFO)",
//         subtopics: ["Array & linked list implementation", "Push/pop/peek — all O(1)", "Balanced parentheses, infix→postfix conversion"],
//         time: "1 hr",
//       },
//       {
//         name: "Queue (FIFO)",
//         subtopics: ["Circular queue — avoid wasted space", "Deque (double-ended queue)", "Queue using two stacks & vice versa"],
//         time: "1 hr",
//       },
//       {
//         name: "Monotonic Stack",
//         subtopics: ["Next Greater Element (NGE) pattern", "Daily Temperatures, Largest Rectangle in Histogram", "Monotonic decreasing for stock spans"],
//         time: "1 hr",
//       },
//       {
//         name: "Priority Queue",
//         subtopics: ["Min-heap based priority queue", "Sliding window maximum (monotonic deque)", "K closest points, task scheduler"],
//         time: "1 hr",
//       },
//     ],
//     leetcode: [
//       { num: 20, name: "Valid Parentheses", diff: "Easy" },
//       { num: 155, name: "Min Stack", diff: "Medium" },
//       { num: 739, name: "Daily Temperatures", diff: "Medium" },
//       { num: 150, name: "Evaluate Reverse Polish Notation", diff: "Medium" },
//       { num: 239, name: "Sliding Window Maximum", diff: "Hard" },
//       { num: 84, name: "Largest Rectangle in Histogram", diff: "Hard" },
//       { num: 232, name: "Implement Queue using Stacks", diff: "Easy" },
//       { num: 496, name: "Next Greater Element I", diff: "Easy" },
//     ],
//     concepts: [
//       "Stack LIFO: last in, first out — push/pop at same end",
//       "Queue FIFO: enqueue at rear, dequeue at front",
//       "Circular queue reuses space — (rear+1) % n for wraparound",
//       "Monotonic stack: maintain increasing/decreasing order",
//       "NGE pattern: for each element, pop stack while top < current",
//       "Min Stack: keep auxiliary stack tracking minimums",
//     ],
//     gateNote: "Expression evaluation (infix/postfix) and queue implementations are classic GATE questions.",
//     complexities: [
//       ["Stack Push/Pop", "O(1)", "O(n)"],
//       ["Queue Enqueue/Dequeue", "O(1)", "O(n)"],
//       ["Monotonic Stack (NGE)", "O(n)", "O(n)"],
//       ["Priority Queue Insert", "O(log n)", "O(n)"],
//     ],
//   },
//   {
//     day: 4,
//     title: "Recursion & Sorting",
//     phase: "Core Algorithms",
//     phaseColor: "green",
//     icon: "🔄",
//     tagline: "Divide, conquer, and sort everything",
//     hours: "5 hrs",
//     problems: "5–7",
//     topics: [
//       {
//         name: "Recursion Fundamentals",
//         subtopics: ["Base case + recursive case structure", "Call stack visualization — trace recursion trees", "Fibonacci, factorial, Tower of Hanoi, power(x,n)"],
//         time: "1 hr",
//       },
//       {
//         name: "O(n²) Sorting",
//         subtopics: ["Bubble Sort — adjacent swaps, stable", "Selection Sort — min element to front, unstable", "Insertion Sort — best for nearly sorted O(n)"],
//         time: "0.5 hr",
//       },
//       {
//         name: "O(n log n) Sorting",
//         subtopics: ["Merge Sort — stable, divide & conquer, extra O(n) space", "Quick Sort — pivot, partition, avg O(n log n) worst O(n²)", "Quick Select — find kth element in O(n) avg"],
//         time: "2 hrs",
//       },
//       {
//         name: "Linear Sorting",
//         subtopics: ["Counting Sort — O(n+k), only non-negative integers", "Radix Sort — digit by digit, O(d·(n+k))", "Bucket Sort — uniform distribution O(n) avg"],
//         time: "0.5 hr",
//       },
//       {
//         name: "Divide & Conquer Patterns",
//         subtopics: ["Merge Sort for inversion count", "Binary search on answer space (capacity to ship packages)", "Closest pair of points"],
//         time: "1 hr",
//       },
//     ],
//     leetcode: [
//       { num: 912, name: "Sort an Array (implement merge sort)", diff: "Medium" },
//       { num: 75, name: "Sort Colors (Dutch National Flag)", diff: "Medium" },
//       { num: 215, name: "Kth Largest Element in an Array", diff: "Medium" },
//       { num: 56, name: "Merge Intervals", diff: "Medium" },
//       { num: 148, name: "Sort List (merge sort on LL)", diff: "Medium" },
//       { num: 315, name: "Count of Smaller Numbers After Self", diff: "Hard" },
//       { num: 23, name: "Merge K Sorted Lists", diff: "Hard" },
//     ],
//     concepts: [
//       "Merge Sort is stable (preserves equal elements' order), Quick Sort is not",
//       "Quick Sort has O(n²) worst case (sorted array + bad pivot) — randomize pivot",
//       "Insertion Sort beats Merge Sort for nearly-sorted small arrays",
//       "Tail recursion can be optimized to iteration — saves stack space",
//       "Recurrence T(n) = 2T(n/2) + O(n) → O(n log n) by Master Theorem",
//       "Quick Select finds kth element without full sort: O(n) average",
//     ],
//     gateNote: "Master Theorem applications and sorting stability are GATE staples. Know all recurrence solutions.",
//     complexities: [
//       ["Bubble/Selection/Insertion", "O(n²)", "O(1)"],
//       ["Merge Sort", "O(n log n) — stable", "O(n)"],
//       ["Quick Sort", "O(n log n) avg / O(n²) worst", "O(log n) stack"],
//       ["Counting Sort", "O(n+k)", "O(k)"],
//     ],
//   },
//   {
//     day: 5,
//     title: "Trees & Binary Search Trees",
//     phase: "Non-linear",
//     phaseColor: "amber",
//     icon: "🌳",
//     tagline: "Hierarchical structures and balanced trees",
//     hours: "5 hrs",
//     problems: "8–10",
//     topics: [
//       {
//         name: "Binary Tree Basics",
//         subtopics: ["Node struct: data, left, right", "Height, depth, diameter, leaf count", "Complete, full, perfect, balanced tree definitions"],
//         time: "0.5 hr",
//       },
//       {
//         name: "Tree Traversals",
//         subtopics: ["Inorder (Left-Root-Right) — BST gives sorted output", "Preorder (Root-Left-Right) — tree copy, prefix expression", "Postorder (Left-Right-Root) — tree deletion, postfix", "Level order (BFS) — queue-based, zigzag variation"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "Binary Search Tree",
//         subtopics: ["Insert, search O(h) — h=height", "Delete: leaf, one child, two children (inorder successor)", "Inorder traversal = sorted sequence"],
//         time: "1 hr",
//       },
//       {
//         name: "AVL Tree",
//         subtopics: ["Balance factor = height(left) - height(right) ∈ {-1,0,1}", "4 rotations: LL (right rotate), RR (left rotate), LR, RL", "Self-balancing ensures O(log n) always"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "B-Tree (GATE only)",
//         subtopics: ["Multi-way search tree — order m, max m-1 keys per node", "All leaves at same level, used in databases/OS", "Insertion: split when full"],
//         time: "0.5 hr",
//       },
//     ],
//     leetcode: [
//       { num: 104, name: "Maximum Depth of Binary Tree", diff: "Easy" },
//       { num: 226, name: "Invert Binary Tree", diff: "Easy" },
//       { num: 101, name: "Symmetric Tree", diff: "Easy" },
//       { num: 102, name: "Binary Tree Level Order Traversal", diff: "Medium" },
//       { num: 98, name: "Validate Binary Search Tree", diff: "Medium" },
//       { num: 236, name: "Lowest Common Ancestor of BST", diff: "Medium" },
//       { num: 543, name: "Diameter of Binary Tree", diff: "Easy" },
//       { num: 112, name: "Path Sum", diff: "Easy" },
//       { num: 105, name: "Construct Tree from Preorder+Inorder", diff: "Medium" },
//       { num: 124, name: "Binary Tree Maximum Path Sum", diff: "Hard" },
//     ],
//     concepts: [
//       "BST search is O(h) — O(log n) balanced, O(n) skewed",
//       "Inorder of BST = sorted array — use to validate BST",
//       "AVL balance factor must be -1, 0, or +1 at every node",
//       "LL imbalance → single right rotation; LR → left then right",
//       "Height of a complete binary tree with n nodes = ⌊log₂n⌋",
//       "Morris traversal: inorder traversal in O(1) space without stack",
//     ],
//     gateNote: "AVL rotations are extremely heavily tested in GATE. Practice drawing all 4 rotation cases.",
//     complexities: [
//       ["BST Search/Insert/Delete", "O(h) avg O(log n) balanced", "O(h)"],
//       ["AVL Search/Insert/Delete", "O(log n) guaranteed", "O(log n)"],
//       ["Tree Traversals", "O(n)", "O(h) stack"],
//       ["Level Order (BFS)", "O(n)", "O(w) max width"],
//     ],
//   },
//   {
//     day: 6,
//     title: "Heaps & Hashing",
//     phase: "Non-linear",
//     phaseColor: "amber",
//     icon: "⛏️",
//     tagline: "Priority queues and O(1) lookup",
//     hours: "4–5 hrs",
//     problems: "6–8",
//     topics: [
//       {
//         name: "Heap (Min & Max)",
//         subtopics: ["Array representation: parent=i, left=2i+1, right=2i+2", "Heapify up (insert) & heapify down (delete) — O(log n)", "Build heap from array: O(n) — not O(n log n)!"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "Heap Applications",
//         subtopics: ["Heap Sort: build heap O(n) + n extractions O(n log n)", "Priority Queue for Dijkstra's, Prim's MST", "Top-K pattern: min-heap of size K"],
//         time: "1 hr",
//       },
//       {
//         name: "Hash Tables",
//         subtopics: ["Hash function: key → index via mod", "Collision resolution: chaining (LL at bucket) vs open addressing (linear/quadratic probing)", "Load factor α = n/m, rehashing when α > threshold"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "Hashing Applications",
//         subtopics: ["Frequency counting, anagram grouping", "Two Sum in O(n) via hash map", "Sliding window with char frequency map"],
//         time: "0.5 hr",
//       },
//     ],
//     leetcode: [
//       { num: 703, name: "Kth Largest Element in a Stream", diff: "Easy" },
//       { num: 347, name: "Top K Frequent Elements", diff: "Medium" },
//       { num: 1, name: "Two Sum (HashMap)", diff: "Easy" },
//       { num: 49, name: "Group Anagrams", diff: "Medium" },
//       { num: 295, name: "Find Median from Data Stream", diff: "Hard" },
//       { num: 692, name: "Top K Frequent Words", diff: "Medium" },
//       { num: 767, name: "Reorganize String", diff: "Medium" },
//       { num: 128, name: "Longest Consecutive Sequence", diff: "Medium" },
//     ],
//     concepts: [
//       "Build heap is O(n) — heapify runs on n/2 nodes with decreasing work",
//       "Heap guarantees O(log n) insert/delete — not O(1)",
//       "Perfect hash: no collisions — impossible in general",
//       "Open addressing: deleted slots marked as DELETED, not empty",
//       "Chaining has worst-case O(n) lookup if all keys hash same bucket",
//       "Two heaps trick: median in O(log n) — max-heap + min-heap",
//     ],
//     gateNote: "Build heap O(n) proof and hash collision resolution are frequent GATE topics.",
//     complexities: [
//       ["Heap Insert", "O(log n)", "O(n)"],
//       ["Heap Delete Max/Min", "O(log n)", "O(n)"],
//       ["Build Heap", "O(n)", "O(n)"],
//       ["Hash Table Get/Set", "O(1) avg / O(n) worst", "O(n)"],
//     ],
//   },
//   {
//     day: 7,
//     title: "Graphs — BFS, DFS & Topological Sort",
//     phase: "Advanced",
//     phaseColor: "purple",
//     icon: "🕸️",
//     tagline: "Traversals, connectivity, and ordering",
//     hours: "5 hrs",
//     problems: "7–9",
//     topics: [
//       {
//         name: "Graph Representations",
//         subtopics: ["Adjacency List: O(V+E) space — sparse graphs", "Adjacency Matrix: O(V²) space — O(1) edge lookup", "Edge List: O(E) — used in Kruskal's"],
//         time: "0.5 hr",
//       },
//       {
//         name: "BFS (Breadth-First Search)",
//         subtopics: ["Queue-based, level-by-level traversal", "Shortest path in unweighted graph O(V+E)", "Multi-source BFS — Rotten Oranges pattern"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "DFS (Depth-First Search)",
//         subtopics: ["Stack/recursive, explores deep first", "Connected components — restart DFS for each unvisited node", "Cycle detection: parent tracking (undirected) / 3-color marking (directed)"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "Topological Sort",
//         subtopics: ["Only valid on DAGs (Directed Acyclic Graphs)", "Kahn's algorithm: BFS + in-degree array", "DFS-based: post-order push to stack"],
//         time: "1.5 hrs",
//       },
//     ],
//     leetcode: [
//       { num: 200, name: "Number of Islands", diff: "Medium" },
//       { num: 994, name: "Rotting Oranges", diff: "Medium" },
//       { num: 133, name: "Clone Graph", diff: "Medium" },
//       { num: 207, name: "Course Schedule (Cycle Detection)", diff: "Medium" },
//       { num: 210, name: "Course Schedule II (Topo Sort)", diff: "Medium" },
//       { num: 130, name: "Surrounded Regions", diff: "Medium" },
//       { num: 323, name: "Number of Connected Components", diff: "Medium" },
//       { num: 1091, name: "Shortest Path in Binary Matrix", diff: "Medium" },
//       { num: 310, name: "Minimum Height Trees", diff: "Medium" },
//     ],
//     concepts: [
//       "BFS: O(V+E) time, O(V) space for queue — finds shortest unweighted path",
//       "DFS: O(V+E) time, O(V) space for stack — good for cycle detection",
//       "Topological sort requires DAG — if cycle exists, it's impossible",
//       "Kahn's: if result has < V nodes, graph has a cycle",
//       "Multi-source BFS: start all sources in queue simultaneously",
//       "3-color DFS: WHITE=unvisited, GRAY=in stack, BLACK=done — GRAY→GRAY = cycle",
//     ],
//     gateNote: "Topological sort and BFS shortest path are the most tested graph topics in GATE.",
//     complexities: [
//       ["BFS / DFS", "O(V+E)", "O(V)"],
//       ["Topological Sort (Kahn's)", "O(V+E)", "O(V)"],
//       ["Adj List Space", "O(V+E)", "—"],
//       ["Adj Matrix Space", "O(V²)", "—"],
//     ],
//   },
//   {
//     day: 8,
//     title: "Shortest Path & MST",
//     phase: "Advanced",
//     phaseColor: "purple",
//     icon: "🗺️",
//     tagline: "Dijkstra, Bellman-Ford, Kruskal, Prim",
//     hours: "5 hrs",
//     problems: "5–7",
//     topics: [
//       {
//         name: "Dijkstra's Algorithm",
//         subtopics: ["Single-source shortest path, no negative weights", "Min-heap (priority queue) implementation O((V+E) log V)", "Relaxation: dist[v] = min(dist[v], dist[u] + w(u,v))"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "Bellman-Ford",
//         subtopics: ["Handles negative weight edges — relax all E edges V-1 times", "Detect negative cycles: if still relaxing after V-1 rounds", "O(V·E) — slower than Dijkstra's"],
//         time: "1 hr",
//       },
//       {
//         name: "Floyd-Warshall",
//         subtopics: ["All-pairs shortest path — O(V³) time, O(V²) space", "DP: dp[i][j][k] = min(dp[i][j][k-1], dp[i][k][k-1]+dp[k][j][k-1])", "Detects negative cycles: negative value on diagonal"],
//         time: "0.5 hr",
//       },
//       {
//         name: "Kruskal's MST",
//         subtopics: ["Sort all edges by weight — O(E log E)", "Add edge if it doesn't create cycle — use Union-Find", "Path compression + union by rank — near O(1) per operation"],
//         time: "1 hr",
//       },
//       {
//         name: "Prim's MST",
//         subtopics: ["Start from any vertex, expand MST greedily", "Min-heap of cut edges O((V+E) log V)", "Better than Kruskal's for dense graphs with adjacency matrix O(V²)"],
//         time: "1 hr",
//       },
//     ],
//     leetcode: [
//       { num: 743, name: "Network Delay Time (Dijkstra's)", diff: "Medium" },
//       { num: 787, name: "Cheapest Flights Within K Stops", diff: "Medium" },
//       { num: 1584, name: "Min Cost to Connect All Points (MST)", diff: "Medium" },
//       { num: 684, name: "Redundant Connection (Union-Find)", diff: "Medium" },
//       { num: 1631, name: "Path With Minimum Effort", diff: "Medium" },
//       { num: 778, name: "Swim in Rising Water", diff: "Hard" },
//       { num: 332, name: "Reconstruct Itinerary (Eulerian Path)", diff: "Hard" },
//     ],
//     concepts: [
//       "Dijkstra's: greedy, use priority queue, fails on negative weights",
//       "Bellman-Ford: DP-based, V-1 relaxation rounds, detects negative cycles",
//       "Floyd-Warshall: triple nested loop, works with negative edges (no neg cycles)",
//       "Kruskal's: edge-centric, Union-Find to check cycles",
//       "Prim's: vertex-centric, grows MST from a starting node",
//       "Both Kruskal's and Prim's produce the same MST (not unique if equal weights)",
//     ],
//     gateNote: "Know when each algorithm fails. Dijkstra vs Bellman-Ford is a classic GATE question type.",
//     complexities: [
//       ["Dijkstra's", "O((V+E) log V)", "O(V+E)"],
//       ["Bellman-Ford", "O(V·E)", "O(V)"],
//       ["Floyd-Warshall", "O(V³)", "O(V²)"],
//       ["Kruskal's MST", "O(E log E)", "O(V)"],
//       ["Prim's MST", "O((V+E) log V)", "O(V+E)"],
//     ],
//   },
//   {
//     day: 9,
//     title: "Dynamic Programming",
//     phase: "Advanced",
//     phaseColor: "purple",
//     icon: "🧠",
//     tagline: "Optimal substructure meets overlapping subproblems",
//     hours: "5–6 hrs",
//     problems: "8–10",
//     topics: [
//       {
//         name: "DP Foundations",
//         subtopics: ["Optimal substructure: solution built from optimal subproblems", "Overlapping subproblems: same sub-problems computed repeatedly", "Top-down (memoization) vs bottom-up (tabulation) — same complexity"],
//         time: "0.5 hr",
//       },
//       {
//         name: "1D DP",
//         subtopics: ["Fibonacci with memoization O(n) vs O(2ⁿ) naive", "Climbing Stairs, House Robber, Jump Game", "Coin Change — unbounded knapsack variant"],
//         time: "1 hr",
//       },
//       {
//         name: "2D DP — Strings",
//         subtopics: ["Longest Common Subsequence (LCS): dp[i][j] table", "Edit Distance (Levenshtein): insert/delete/replace", "Longest Palindromic Substring: expand from center or DP table"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "2D DP — Knapsack",
//         subtopics: ["0/1 Knapsack: each item used once — dp[i][w]", "Unbounded Knapsack: items reusable — Coin Change", "Subset Sum, Partition Equal Subset Sum"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "Interval & Matrix DP",
//         subtopics: ["Unique Paths, Minimum Path Sum in grid", "Matrix Chain Multiplication — O(n³) DP", "Burst Balloons, Palindrome Partitioning"],
//         time: "1.5 hrs",
//       },
//     ],
//     leetcode: [
//       { num: 70, name: "Climbing Stairs", diff: "Easy" },
//       { num: 198, name: "House Robber", diff: "Medium" },
//       { num: 322, name: "Coin Change", diff: "Medium" },
//       { num: 1143, name: "Longest Common Subsequence", diff: "Medium" },
//       { num: 5, name: "Longest Palindromic Substring", diff: "Medium" },
//       { num: 72, name: "Edit Distance", diff: "Medium" },
//       { num: 416, name: "Partition Equal Subset Sum", diff: "Medium" },
//       { num: 62, name: "Unique Paths", diff: "Medium" },
//       { num: 139, name: "Word Break", diff: "Medium" },
//       { num: 312, name: "Burst Balloons", diff: "Hard" },
//     ],
//     concepts: [
//       "DP = recursion + memoization (top-down) or table-filling (bottom-up)",
//       "LCS recurrence: if s[i]==t[j] then dp[i][j]=1+dp[i-1][j-1] else max(dp[i-1][j],dp[i][j-1])",
//       "0/1 Knapsack: dp[i][w] = max(dp[i-1][w], dp[i-1][w-wt[i]] + val[i])",
//       "Space optimization: 2D dp often reducible to 1D array",
//       "Interval DP: solve smaller intervals first, merge into larger",
//       "Identify DP by: 'minimum/maximum/count ways' + overlapping choices",
//     ],
//     gateNote: "DP is the single heaviest topic in GATE CS. Knapsack, LCS, and matrix chain are must-know.",
//     complexities: [
//       ["Fibonacci (DP)", "O(n)", "O(n) or O(1)"],
//       ["LCS", "O(m·n)", "O(m·n)"],
//       ["0/1 Knapsack", "O(n·W)", "O(n·W)"],
//       ["Edit Distance", "O(m·n)", "O(m·n)"],
//     ],
//   },
//   {
//     day: 10,
//     title: "Revision & Mock Test",
//     phase: "Consolidation",
//     phaseColor: "green",
//     icon: "🏆",
//     tagline: "No new topics — depth, not breadth",
//     hours: "5 hrs",
//     problems: "15–20 (mixed)",
//     topics: [
//       {
//         name: "Morning: Complexity Revision (1 hr)",
//         subtopics: ["Write ALL complexities from memory — every DS and algorithm", "Check: do you know O(n) build heap? O(n log n) merge sort? O(V·E) Bellman-Ford?", "Make a one-page cheat sheet for exam day"],
//         time: "1 hr",
//       },
//       {
//         name: "Afternoon: Full Mock Test (2 hrs)",
//         subtopics: ["20 GATE-style MCQs (30 min) — tree traversals, graph algorithms, DP recurrences", "3 coding problems (90 min) — 1 Medium + 1 Medium + 1 Hard", "Strict time limit — no peeking at solutions mid-test"],
//         time: "2 hrs",
//       },
//       {
//         name: "Post-Mock: Targeted Weak Areas (1.5 hrs)",
//         subtopics: ["Identify your 2 weakest topics from Days 1–9", "Re-solve 3–4 problems from those topics", "Re-read complexity proofs you got wrong"],
//         time: "1.5 hrs",
//       },
//       {
//         name: "Evening: Interview Verbal Practice (0.5 hr)",
//         subtopics: ["Explain Dijkstra's algorithm aloud in 2 minutes", "Explain BFS vs DFS — when to use which", "Walk through your DP approach for Coin Change verbally"],
//         time: "0.5 hr",
//       },
//     ],
//     leetcode: [
//       { num: 200, name: "Number of Islands (mixed review)", diff: "Medium" },
//       { num: 322, name: "Coin Change (DP review)", diff: "Medium" },
//       { num: 98, name: "Validate BST (tree review)", diff: "Medium" },
//       { num: 207, name: "Course Schedule (graph review)", diff: "Medium" },
//       { num: 239, name: "Sliding Window Maximum (stack review)", diff: "Hard" },
//       { num: 84, name: "Largest Rectangle in Histogram", diff: "Hard" },
//       { num: 312, name: "Burst Balloons (DP hard)", diff: "Hard" },
//     ],
//     concepts: [
//       "Build heap = O(n), NOT O(n log n) — common GATE trap",
//       "Dijkstra's fails on negative weights — use Bellman-Ford",
//       "Topological sort only on DAGs — cycle = impossible",
//       "AVL: balance factor ∈ {-1, 0, 1} at EVERY node",
//       "Merge Sort is stable, Quick Sort is not",
//       "Floyd-Warshall detects negative cycles via diagonal",
//     ],
//     gateNote: "Target score ≥ 75% on mock. If below, extend revision on Day 10 and push exam by 1 day.",
//     complexities: [
//       ["Arrays / Binary Search", "O(1) access / O(log n) search", "—"],
//       ["Linked List", "O(1) insert-head / O(n) search", "—"],
//       ["BST (balanced)", "O(log n) all ops", "—"],
//       ["Graph BFS/DFS", "O(V+E)", "—"],
//     ],
//   },
// ];

// // ─── COLORS ──────────────────────────────────────────────────────────────────

// const PHASE_COLORS = {
//   blue: { bg: "bg-blue-900/30", border: "border-blue-800", text: "text-blue-300", dot: "bg-blue-500", badge: "bg-blue-900 text-blue-300" },
//   green: { bg: "bg-green-900/30", border: "border-green-800", text: "text-green-300", dot: "bg-green-500", badge: "bg-green-900 text-green-300" },
//   amber: { bg: "bg-amber-900/20", border: "border-amber-800", text: "text-amber-300", dot: "bg-amber-500", badge: "bg-amber-900 text-amber-300" },
//   purple: { bg: "bg-purple-900/20", border: "border-purple-800", text: "text-purple-300", dot: "bg-purple-500", badge: "bg-purple-900 text-purple-300" },
// };

// const DIFF_COLORS = {
//   Easy: "bg-green-900 text-green-300",
//   Medium: "bg-yellow-900 text-yellow-300",
//   Hard: "bg-red-900 text-red-300",
// };

// // ─── HOME PAGE ────────────────────────────────────────────────────────────────

// // function HomePage({ onViewRoadmap, onDayClick }) {
// //   return (
// //     <div className="min-h-screen bg-slate-950 text-white">
// //       {/* Hero */}
// //       <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
// //         <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-full px-4 py-1.5 text-cyan-400 text-sm font-medium mb-8">
// //           <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
// //           AKTU &amp; GATE Ready
// //         </div>

// //         <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
// //           Master DSA{" "}
// //           <span className="text-cyan-400">before exams</span>
// //         </h1>

// //         <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
// //           Learn Data Structures and Algorithms with step-by-step visualizations,
// //           topic-wise MCQs, and a structured 10-day study roadmap.
// //         </p>

// //         <div className="flex flex-wrap gap-4 justify-center">
// //           <button
// //             onClick={() => onDayClick(DAYS[0])}
// //             className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-lg rounded-xl transition-all hover:scale-105"
// //           >
// //             Start learning →
// //           </button>
// //           <button
// //             onClick={onViewRoadmap}
// //             className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-lg rounded-xl transition-all hover:scale-105"
// //           >
// //             View roadmap
// //           </button>
// //         </div>

// //         {/* Stats */}
// //         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 w-full max-w-3xl">
// //           {[
// //             { n: "10", l: "Days" },
// //             { n: "60+", l: "Problems" },
// //             { n: "100%", l: "GATE Syllabus" },
// //             { n: "4–5h", l: "Per Day" },
// //           ].map((s) => (
// //             <div key={s.l} className="text-center">
// //               <div className="text-3xl font-extrabold text-cyan-400">{s.n}</div>
// //               <div className="text-slate-500 text-sm mt-1">{s.l}</div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // ─── ROADMAP PAGE ─────────────────────────────────────────────────────────────

// function RoadmapPage({ onBack, onDayClick }) {
//   const phases = [
//     { label: "Foundation", days: "1–3", color: "blue" },
//     { label: "Core Algorithms", days: "4", color: "green" },
//     { label: "Non-linear", days: "5–6", color: "amber" },
//     { label: "Advanced", days: "7–9", color: "purple" },
//     { label: "Consolidation", days: "10", color: "green" },
//   ];

//   return (
//     <div className="min-h-screen bg-slate-950 text-white">
//       {/* Header */}
//       <div className="sticky top-0 z-10 bg-slate-950/90 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center gap-4">
//         <button
//           onClick={onBack}
//           className="text-slate-400 hover:text-white text-sm flex items-center gap-2 transition-colors"
//         >
//           ← Back
//         </button>
//         <h1 className="text-white font-bold text-lg">10-Day DSA Roadmap</h1>
//         <div className="ml-auto flex gap-2">
//           <span className="bg-cyan-900 text-cyan-300 text-xs px-2 py-1 rounded">AKTU</span>
//           <span className="bg-green-900 text-green-300 text-xs px-2 py-1 rounded">GATE</span>
//         </div>
//       </div>

//       <div className="max-w-4xl mx-auto px-4 py-10">
//         {/* Phase Legend */}
//         <div className="flex flex-wrap gap-3 mb-10">
//           {phases.map((p) => {
//             const c = PHASE_COLORS[p.color];
//             return (
//               <div key={p.label} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${c.bg} ${c.border} ${c.text}`}>
//                 <span className={`w-2 h-2 rounded-full ${c.dot}`}></span>
//                 {p.label} (Day {p.days})
//               </div>
//             );
//           })}
//         </div>

//         {/* Timeline */}
//         <div className="relative">
//           {/* Vertical line */}
//           <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-800"></div>

//           <div className="space-y-6">
//             {DAYS.map((day) => {
//               const c = PHASE_COLORS[day.phaseColor];
//               return (
//                 <div key={day.day} className="flex gap-6">
//                   {/* Day number + dot */}
//                   <div className="flex flex-col items-center w-16 flex-shrink-0">
//                     <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 ${c.dot} border-slate-950 text-white z-10`}>
//                       {day.day}
//                     </div>
//                   </div>

//                   {/* Card */}
//                   <div
//                     onClick={() => onDayClick(day)}
//                     className={`flex-1 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-2xl p-5 cursor-pointer transition-all hover:bg-slate-800/70 hover:-translate-y-0.5 group`}
//                   >
//                     <div className="flex items-start justify-between gap-3 flex-wrap">
//                       <div className="flex items-center gap-3">
//                         <span className="text-2xl">{day.icon}</span>
//                         <div>
//                           <h3 className="text-white font-semibold text-base group-hover:text-cyan-300 transition-colors">
//                             {day.title}
//                           </h3>
//                           <p className="text-slate-500 text-xs mt-0.5">{day.tagline}</p>
//                         </div>
//                       </div>
//                       <div className="flex items-center gap-2 flex-wrap">
//                         <span className={`text-xs px-2 py-1 rounded ${c.badge}`}>{day.phase}</span>
//                         <span className="text-xs text-slate-500">{day.hours}</span>
//                         <span className="text-slate-600 group-hover:text-cyan-400 transition-colors text-lg">→</span>
//                       </div>
//                     </div>

//                     <div className="mt-3 flex flex-wrap gap-2">
//                       {day.topics.slice(0, 4).map((t) => (
//                         <span key={t.name} className="text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
//                           {t.name}
//                         </span>
//                       ))}
//                       {day.topics.length > 4 && (
//                         <span className="text-xs text-slate-600">+{day.topics.length - 4} more</span>
//                       )}
//                     </div>

//                     <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
//                       <span>📝 {day.problems} problems</span>
//                       <span>⏱ {day.hours}</span>
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── DAY DETAIL PAGE ──────────────────────────────────────────────────────────

// function DayPage({ day, onBack, onNext, onPrev, totalDays }) {
//   const [activeTab, setActiveTab] = useState("topics");
//   const c = PHASE_COLORS[day.phaseColor];
//   const tabs = ["topics", "problems", "concepts", "complexities"];

//   return (
//     <div className="min-h-screen bg-slate-950 text-white">
//       {/* Header */}
//       <div className="sticky top-0 z-10 bg-slate-950/95 backdrop-blur border-b border-slate-800 px-4 py-3">
//         <div className="max-w-4xl mx-auto flex items-center gap-4">
//           <button onClick={onBack} className="text-slate-400 hover:text-white text-sm transition-colors">
//             ← Roadmap
//           </button>
//           <div className="h-4 w-px bg-slate-700"></div>
//           <span className={`text-xs px-2 py-1 rounded ${c.badge}`}>{day.phase}</span>
//           <span className="text-slate-400 text-sm hidden md:block">{day.title}</span>
//           <div className="ml-auto flex items-center gap-2">
//             <button
//               onClick={onPrev}
//               disabled={day.day === 1}
//               className="px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 disabled:opacity-30 rounded-lg transition-colors"
//             >
//               ← Day {day.day - 1}
//             </button>
//             <button
//               onClick={onNext}
//               disabled={day.day === totalDays}
//               className="px-3 py-1.5 text-sm bg-slate-800 hover:bg-slate-700 disabled:opacity-30 rounded-lg transition-colors"
//             >
//               Day {day.day + 1} →
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Hero Banner */}
//       <div className={`border-b border-slate-800 ${c.bg}`}>
//         <div className="max-w-4xl mx-auto px-4 py-10">
//           <div className="flex items-center gap-4 mb-3">
//             <span className="text-5xl">{day.icon}</span>
//             <div>
//               <div className="text-slate-400 text-sm font-mono">DAY {day.day} of 10</div>
//               <h1 className="text-3xl md:text-4xl font-extrabold text-white">{day.title}</h1>
//             </div>
//           </div>
//           <p className={`text-lg ${c.text} mt-2`}>{day.tagline}</p>

//           <div className="flex flex-wrap gap-3 mt-6">
//             <div className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2">
//               <div className="text-xs text-slate-500">Duration</div>
//               <div className="text-white font-semibold">{day.hours}</div>
//             </div>
//             <div className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2">
//               <div className="text-xs text-slate-500">Problems</div>
//               <div className="text-white font-semibold">{day.problems}</div>
//             </div>
//             <div className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2">
//               <div className="text-xs text-slate-500">Topics</div>
//               <div className="text-white font-semibold">{day.topics.length}</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* GATE Note */}
//       <div className="max-w-4xl mx-auto px-4 mt-6">
//         <div className="bg-yellow-950/40 border border-yellow-800/50 rounded-xl px-4 py-3 flex gap-3">
//           <span className="text-yellow-400 text-lg flex-shrink-0">⚡</span>
//           <p className="text-yellow-200 text-sm">{day.gateNote}</p>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="max-w-4xl mx-auto px-4 mt-8">
//         <div className="flex gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1 w-fit mb-8">
//           {tabs.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
//                 activeTab === tab
//                   ? "bg-cyan-500 text-slate-950"
//                   : "text-slate-400 hover:text-white"
//               }`}
//             >
//               {tab === "complexities" ? "Complexity" : tab}
//             </button>
//           ))}
//         </div>

//         {/* Topics Tab */}
//         {activeTab === "topics" && (
//           <div className="space-y-4 pb-16">
//             {day.topics.map((topic, i) => (
//               <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
//                 <div className={`px-5 py-4 border-b border-slate-800 flex items-center justify-between ${c.bg}`}>
//                   <div className="flex items-center gap-3">
//                     <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${c.dot} text-white`}>
//                       {i + 1}
//                     </span>
//                     <h3 className="font-semibold text-white">{topic.name}</h3>
//                   </div>
//                   <span className="text-xs text-slate-500 font-mono">{topic.time}</span>
//                 </div>
//                 <div className="px-5 py-4 space-y-2">
//                   {topic.subtopics.map((sub, j) => (
//                     <div key={j} className="flex items-start gap-3 text-sm text-slate-300">
//                       <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`}></span>
//                       <span>{sub}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         {/* Problems Tab */}
//         {activeTab === "problems" && (
//           <div className="pb-16">
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
//               <div className="px-5 py-4 border-b border-slate-800">
//                 <h3 className="font-semibold text-white">LeetCode Problems</h3>
//                 <p className="text-slate-500 text-xs mt-1">Target: {day.problems} problems today</p>
//               </div>
//               <div className="divide-y divide-slate-800">
//                 {day.leetcode.map((p, i) => (
//                   <div key={i} className="flex items-center gap-4 px-5 py-3 hover:bg-slate-800/50 transition-colors">
//                     <span className="text-slate-600 font-mono text-xs w-10 flex-shrink-0">#{p.num}</span>
//                     <span className="text-slate-200 text-sm flex-1">{p.name}</span>
//                     <span className={`text-xs px-2 py-0.5 rounded font-medium flex-shrink-0 ${DIFF_COLORS[p.diff]}`}>
//                       {p.diff}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Concepts Tab */}
//         {activeTab === "concepts" && (
//           <div className="pb-16">
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
//               <div className="px-5 py-4 border-b border-slate-800">
//                 <h3 className="font-semibold text-white">Key Concepts to Know</h3>
//               </div>
//               <div className="p-5 space-y-3">
//                 {day.concepts.map((c, i) => (
//                   <div key={i} className="flex items-start gap-3">
//                     <span className="text-cyan-400 font-bold mt-0.5 flex-shrink-0">✓</span>
//                     <span className="text-slate-300 text-sm leading-relaxed">{c}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Complexities Tab */}
//         {activeTab === "complexities" && (
//           <div className="pb-16">
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
//               <div className="px-5 py-4 border-b border-slate-800">
//                 <h3 className="font-semibold text-white">Time & Space Complexities</h3>
//               </div>
//               <div className="overflow-x-auto">
//                 <table className="w-full text-sm">
//                   <thead>
//                     <tr className="border-b border-slate-800">
//                       <th className="text-left px-5 py-3 text-slate-400 font-medium">Operation</th>
//                       <th className="text-left px-5 py-3 text-cyan-400 font-medium">Time</th>
//                       <th className="text-left px-5 py-3 text-purple-400 font-medium">Space</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {day.complexities.map(([op, time, space], i) => (
//                       <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
//                         <td className="px-5 py-3 text-slate-300">{op}</td>
//                         <td className="px-5 py-3 font-mono text-cyan-300 text-xs">{time}</td>
//                         <td className="px-5 py-3 font-mono text-purple-300 text-xs">{space}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Progress to next day */}
//             {day.day < 10 && (
//               <div className="mt-6 bg-slate-900 border border-slate-800 rounded-2xl p-5">
//                 <p className="text-slate-400 text-sm mb-3">Ready for the next day?</p>
//                 <div className="flex items-center gap-4">
//                   <div className="flex-1">
//                     <div className="text-white font-semibold">Day {day.day + 1}: {DAYS[day.day].title}</div>
//                     <div className="text-slate-500 text-xs mt-1">{DAYS[day.day].tagline}</div>
//                   </div>
//                   <button
//                     onClick={onNext}
//                     className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm rounded-xl transition-all"
//                   >
//                     Next Day →
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// // ─── APP ROOT ─────────────────────────────────────────────────────────────────

// export default function Roadmap() {
//   const navigate = useNavigate();
//   const [page, setPage] = useState("roadmap"); // "roadmap" | "day"
//   const [currentDay, setCurrentDay] = useState(null);

//   const goToDay = (day) => {
//     setCurrentDay(day);
//     setPage("day");
//   };

//   const goNext = () => {
//     if (currentDay && currentDay.day < DAYS.length) {
//       setCurrentDay(DAYS[currentDay.day]); // day is 1-indexed, array is 0-indexed
//     }
//   };

//   const goPrev = () => {
//     if (currentDay && currentDay.day > 1) {
//       setCurrentDay(DAYS[currentDay.day - 2]);
//     }
//   };

//  if (page === "roadmap") {
//     return (
//       <RoadmapPage
//         onBack={() => navigate("/")}
//         onDayClick={goToDay}
//       />
//     );
//   }

//   if (page === "day" && currentDay) {
//     return (
//       <DayPage
//         day={currentDay}
//         onBack={() => setPage("roadmap")}
//         onNext={goNext}
//         onPrev={goPrev}
//         totalDays={DAYS.length}
//       />
//     );
//   }

//   return null;
// }




























import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ─── DATA ────────────────────────────────────────────────────────────────────

const DAYS = [
  {
    day: 1,
    title: "Arrays & Strings",
    phase: "Foundation",
    phaseColor: "blue",
    icon: "🧱",
    tagline: "The bedrock of every interview",
    hours: "4–5 hrs",
    problems: "8–10",
    topics: [
      {
        name: "1D & 2D Arrays",
        subtopics: ["Memory layout & row-major order", "Traversal, insertion, deletion", "Prefix sum, difference array"],
        time: "1.5 hrs",
      },
      {
        name: "Strings",
        subtopics: ["Reversal, palindrome, anagram detection", "Character frequency with hash map", "String rotation & pattern matching (KMP intro)"],
        time: "1 hr",
      },
      {
        name: "Two-Pointer Technique",
        subtopics: ["Opposite ends: container with most water", "Same direction: remove duplicates", "3Sum, 4Sum patterns"],
        time: "1 hr",
      },
      {
        name: "Sliding Window",
        subtopics: ["Fixed window: max sum subarray of size K", "Variable window: longest substring without repeat", "Min window substring"],
        time: "1 hr",
      },
      {
        name: "Binary Search",
        subtopics: ["Iterative & recursive binary search O(log n)", "Search in rotated sorted array", "First/last occurrence"],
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
    gateNote: "Arrays and binary search appear in nearly every GATE paper. Know all binary search variants.",
    complexities: [
      ["Array Access", "O(1)", "O(n)"],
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
    tagline: "Pointers, nodes, and dynamic memory",
    hours: "4 hrs",
    problems: "6–8",
    topics: [
      {
        name: "Singly Linked List",
        subtopics: ["Node struct in C: data + next pointer", "Insert at head O(1), tail O(n), position O(n)", "Delete node, search, length"],
        time: "1.5 hrs",
      },
      {
        name: "Doubly & Circular Linked List",
        subtopics: ["Prev + next pointers, sentinel head/tail", "Circular LL — no NULL terminator", "LRU Cache implementation with doubly LL + hash map"],
        time: "1 hr",
      },
      {
        name: "Two-Pointer on LL",
        subtopics: ["Find middle (fast/slow pointer)", "Detect cycle — Floyd's algorithm", "Find cycle start, kth from end"],
        time: "1 hr",
      },
      {
        name: "LL Manipulation",
        subtopics: ["Reverse a linked list (iterative & recursive)", "Merge two sorted linked lists", "Merge K sorted lists (heap approach)"],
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
    gateNote: "Floyd's cycle detection and merge operations are GATE favorites. Know the pointer tricks.",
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
        subtopics: ["Array & linked list implementation", "Push/pop/peek — all O(1)", "Balanced parentheses, infix→postfix conversion"],
        time: "1 hr",
      },
      {
        name: "Queue (FIFO)",
        subtopics: ["Circular queue — avoid wasted space", "Deque (double-ended queue)", "Queue using two stacks & vice versa"],
        time: "1 hr",
      },
      {
        name: "Monotonic Stack",
        subtopics: ["Next Greater Element (NGE) pattern", "Daily Temperatures, Largest Rectangle in Histogram", "Monotonic decreasing for stock spans"],
        time: "1 hr",
      },
      {
        name: "Priority Queue",
        subtopics: ["Min-heap based priority queue", "Sliding window maximum (monotonic deque)", "K closest points, task scheduler"],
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
      "Monotonic stack: maintain increasing/decreasing order",
      "NGE pattern: for each element, pop stack while top < current",
      "Min Stack: keep auxiliary stack tracking minimums",
    ],
    gateNote: "Expression evaluation (infix/postfix) and queue implementations are classic GATE questions.",
    complexities: [
      ["Stack Push/Pop", "O(1)", "O(n)"],
      ["Queue Enqueue/Dequeue", "O(1)", "O(n)"],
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
    tagline: "Divide, conquer, and sort everything",
    hours: "5 hrs",
    problems: "5–7",
    topics: [
      {
        name: "Recursion Fundamentals",
        subtopics: ["Base case + recursive case structure", "Call stack visualization — trace recursion trees", "Fibonacci, factorial, Tower of Hanoi, power(x,n)"],
        time: "1 hr",
      },
      {
        name: "O(n²) Sorting",
        subtopics: ["Bubble Sort — adjacent swaps, stable", "Selection Sort — min element to front, unstable", "Insertion Sort — best for nearly sorted O(n)"],
        time: "0.5 hr",
      },
      {
        name: "O(n log n) Sorting",
        subtopics: ["Merge Sort — stable, divide & conquer, extra O(n) space", "Quick Sort — pivot, partition, avg O(n log n) worst O(n²)", "Quick Select — find kth element in O(n) avg"],
        time: "2 hrs",
      },
      {
        name: "Linear Sorting",
        subtopics: ["Counting Sort — O(n+k), only non-negative integers", "Radix Sort — digit by digit, O(d·(n+k))", "Bucket Sort — uniform distribution O(n) avg"],
        time: "0.5 hr",
      },
      {
        name: "Divide & Conquer Patterns",
        subtopics: ["Merge Sort for inversion count", "Binary search on answer space (capacity to ship packages)", "Closest pair of points"],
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
      "Merge Sort is stable (preserves equal elements' order), Quick Sort is not",
      "Quick Sort has O(n²) worst case (sorted array + bad pivot) — randomize pivot",
      "Insertion Sort beats Merge Sort for nearly-sorted small arrays",
      "Tail recursion can be optimized to iteration — saves stack space",
      "Recurrence T(n) = 2T(n/2) + O(n) → O(n log n) by Master Theorem",
      "Quick Select finds kth element without full sort: O(n) average",
    ],
    gateNote: "Master Theorem applications and sorting stability are GATE staples. Know all recurrence solutions.",
    complexities: [
      ["Bubble/Selection/Insertion", "O(n²)", "O(1)"],
      ["Merge Sort", "O(n log n) — stable", "O(n)"],
      ["Quick Sort", "O(n log n) avg / O(n²) worst", "O(log n) stack"],
      ["Counting Sort", "O(n+k)", "O(k)"],
    ],
  },
  {
    day: 5,
    title: "Trees & Binary Search Trees",
    phase: "Non-linear",
    phaseColor: "amber",
    icon: "🌳",
    tagline: "Hierarchical structures and balanced trees",
    hours: "5 hrs",
    problems: "8–10",
    topics: [
      {
        name: "Binary Tree Basics",
        subtopics: ["Node struct: data, left, right", "Height, depth, diameter, leaf count", "Complete, full, perfect, balanced tree definitions"],
        time: "0.5 hr",
      },
      {
        name: "Tree Traversals",
        subtopics: ["Inorder (Left-Root-Right) — BST gives sorted output", "Preorder (Root-Left-Right) — tree copy, prefix expression", "Postorder (Left-Right-Root) — tree deletion, postfix", "Level order (BFS) — queue-based, zigzag variation"],
        time: "1.5 hrs",
      },
      {
        name: "Binary Search Tree",
        subtopics: ["Insert, search O(h) — h=height", "Delete: leaf, one child, two children (inorder successor)", "Inorder traversal = sorted sequence"],
        time: "1 hr",
      },
      {
        name: "AVL Tree",
        subtopics: ["Balance factor = height(left) - height(right) ∈ {-1,0,1}", "4 rotations: LL (right rotate), RR (left rotate), LR, RL", "Self-balancing ensures O(log n) always"],
        time: "1.5 hrs",
      },
      {
        name: "B-Tree (GATE only)",
        subtopics: ["Multi-way search tree — order m, max m-1 keys per node", "All leaves at same level, used in databases/OS", "Insertion: split when full"],
        time: "0.5 hr",
      },
    ],
    leetcode: [
      { num: 104, name: "Maximum Depth of Binary Tree", diff: "Easy" },
      { num: 226, name: "Invert Binary Tree", diff: "Easy" },
      { num: 101, name: "Symmetric Tree", diff: "Easy" },
      { num: 102, name: "Binary Tree Level Order Traversal", diff: "Medium" },
      { num: 98, name: "Validate Binary Search Tree", diff: "Medium" },
      { num: 236, name: "Lowest Common Ancestor of BST", diff: "Medium" },
      { num: 543, name: "Diameter of Binary Tree", diff: "Easy" },
      { num: 112, name: "Path Sum", diff: "Easy" },
      { num: 105, name: "Construct Tree from Preorder+Inorder", diff: "Medium" },
      { num: 124, name: "Binary Tree Maximum Path Sum", diff: "Hard" },
    ],
    concepts: [
      "BST search is O(h) — O(log n) balanced, O(n) skewed",
      "Inorder of BST = sorted array — use to validate BST",
      "AVL balance factor must be -1, 0, or +1 at every node",
      "LL imbalance → single right rotation; LR → left then right",
      "Height of a complete binary tree with n nodes = ⌊log₂n⌋",
      "Morris traversal: inorder traversal in O(1) space without stack",
    ],
    gateNote: "AVL rotations are extremely heavily tested in GATE. Practice drawing all 4 rotation cases.",
    complexities: [
      ["BST Search/Insert/Delete", "O(h) avg O(log n) balanced", "O(h)"],
      ["AVL Search/Insert/Delete", "O(log n) guaranteed", "O(log n)"],
      ["Tree Traversals", "O(n)", "O(h) stack"],
      ["Level Order (BFS)", "O(n)", "O(w) max width"],
    ],
  },
  {
    day: 6,
    title: "Heaps & Hashing",
    phase: "Non-linear",
    phaseColor: "amber",
    icon: "⛏️",
    tagline: "Priority queues and O(1) lookup",
    hours: "4–5 hrs",
    problems: "6–8",
    topics: [
      {
        name: "Heap (Min & Max)",
        subtopics: ["Array representation: parent=i, left=2i+1, right=2i+2", "Heapify up (insert) & heapify down (delete) — O(log n)", "Build heap from array: O(n) — not O(n log n)!"],
        time: "1.5 hrs",
      },
      {
        name: "Heap Applications",
        subtopics: ["Heap Sort: build heap O(n) + n extractions O(n log n)", "Priority Queue for Dijkstra's, Prim's MST", "Top-K pattern: min-heap of size K"],
        time: "1 hr",
      },
      {
        name: "Hash Tables",
        subtopics: ["Hash function: key → index via mod", "Collision resolution: chaining (LL at bucket) vs open addressing (linear/quadratic probing)", "Load factor α = n/m, rehashing when α > threshold"],
        time: "1.5 hrs",
      },
      {
        name: "Hashing Applications",
        subtopics: ["Frequency counting, anagram grouping", "Two Sum in O(n) via hash map", "Sliding window with char frequency map"],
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
      "Build heap is O(n) — heapify runs on n/2 nodes with decreasing work",
      "Heap guarantees O(log n) insert/delete — not O(1)",
      "Perfect hash: no collisions — impossible in general",
      "Open addressing: deleted slots marked as DELETED, not empty",
      "Chaining has worst-case O(n) lookup if all keys hash same bucket",
      "Two heaps trick: median in O(log n) — max-heap + min-heap",
    ],
    gateNote: "Build heap O(n) proof and hash collision resolution are frequent GATE topics.",
    complexities: [
      ["Heap Insert", "O(log n)", "O(n)"],
      ["Heap Delete Max/Min", "O(log n)", "O(n)"],
      ["Build Heap", "O(n)", "O(n)"],
      ["Hash Table Get/Set", "O(1) avg / O(n) worst", "O(n)"],
    ],
  },
  {
    day: 7,
    title: "Graphs — BFS, DFS & Topological Sort",
    phase: "Advanced",
    phaseColor: "purple",
    icon: "🕸️",
    tagline: "Traversals, connectivity, and ordering",
    hours: "5 hrs",
    problems: "7–9",
    topics: [
      {
        name: "Graph Representations",
        subtopics: ["Adjacency List: O(V+E) space — sparse graphs", "Adjacency Matrix: O(V²) space — O(1) edge lookup", "Edge List: O(E) — used in Kruskal's"],
        time: "0.5 hr",
      },
      {
        name: "BFS (Breadth-First Search)",
        subtopics: ["Queue-based, level-by-level traversal", "Shortest path in unweighted graph O(V+E)", "Multi-source BFS — Rotten Oranges pattern"],
        time: "1.5 hrs",
      },
      {
        name: "DFS (Depth-First Search)",
        subtopics: ["Stack/recursive, explores deep first", "Connected components — restart DFS for each unvisited node", "Cycle detection: parent tracking (undirected) / 3-color marking (directed)"],
        time: "1.5 hrs",
      },
      {
        name: "Topological Sort",
        subtopics: ["Only valid on DAGs (Directed Acyclic Graphs)", "Kahn's algorithm: BFS + in-degree array", "DFS-based: post-order push to stack"],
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
      "BFS: O(V+E) time, O(V) space for queue — finds shortest unweighted path",
      "DFS: O(V+E) time, O(V) space for stack — good for cycle detection",
      "Topological sort requires DAG — if cycle exists, it's impossible",
      "Kahn's: if result has < V nodes, graph has a cycle",
      "Multi-source BFS: start all sources in queue simultaneously",
      "3-color DFS: WHITE=unvisited, GRAY=in stack, BLACK=done — GRAY→GRAY = cycle",
    ],
    gateNote: "Topological sort and BFS shortest path are the most tested graph topics in GATE.",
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
    tagline: "Dijkstra, Bellman-Ford, Kruskal, Prim",
    hours: "5 hrs",
    problems: "5–7",
    topics: [
      {
        name: "Dijkstra's Algorithm",
        subtopics: ["Single-source shortest path, no negative weights", "Min-heap (priority queue) implementation O((V+E) log V)", "Relaxation: dist[v] = min(dist[v], dist[u] + w(u,v))"],
        time: "1.5 hrs",
      },
      {
        name: "Bellman-Ford",
        subtopics: ["Handles negative weight edges — relax all E edges V-1 times", "Detect negative cycles: if still relaxing after V-1 rounds", "O(V·E) — slower than Dijkstra's"],
        time: "1 hr",
      },
      {
        name: "Floyd-Warshall",
        subtopics: ["All-pairs shortest path — O(V³) time, O(V²) space", "DP: dp[i][j][k] = min(dp[i][j][k-1], dp[i][k][k-1]+dp[k][j][k-1])", "Detects negative cycles: negative value on diagonal"],
        time: "0.5 hr",
      },
      {
        name: "Kruskal's MST",
        subtopics: ["Sort all edges by weight — O(E log E)", "Add edge if it doesn't create cycle — use Union-Find", "Path compression + union by rank — near O(1) per operation"],
        time: "1 hr",
      },
      {
        name: "Prim's MST",
        subtopics: ["Start from any vertex, expand MST greedily", "Min-heap of cut edges O((V+E) log V)", "Better than Kruskal's for dense graphs with adjacency matrix O(V²)"],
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
      "Dijkstra's: greedy, use priority queue, fails on negative weights",
      "Bellman-Ford: DP-based, V-1 relaxation rounds, detects negative cycles",
      "Floyd-Warshall: triple nested loop, works with negative edges (no neg cycles)",
      "Kruskal's: edge-centric, Union-Find to check cycles",
      "Prim's: vertex-centric, grows MST from a starting node",
      "Both Kruskal's and Prim's produce the same MST (not unique if equal weights)",
    ],
    gateNote: "Know when each algorithm fails. Dijkstra vs Bellman-Ford is a classic GATE question type.",
    complexities: [
      ["Dijkstra's", "O((V+E) log V)", "O(V+E)"],
      ["Bellman-Ford", "O(V·E)", "O(V)"],
      ["Floyd-Warshall", "O(V³)", "O(V²)"],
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
    tagline: "Optimal substructure meets overlapping subproblems",
    hours: "5–6 hrs",
    problems: "8–10",
    topics: [
      {
        name: "DP Foundations",
        subtopics: ["Optimal substructure: solution built from optimal subproblems", "Overlapping subproblems: same sub-problems computed repeatedly", "Top-down (memoization) vs bottom-up (tabulation) — same complexity"],
        time: "0.5 hr",
      },
      {
        name: "1D DP",
        subtopics: ["Fibonacci with memoization O(n) vs O(2ⁿ) naive", "Climbing Stairs, House Robber, Jump Game", "Coin Change — unbounded knapsack variant"],
        time: "1 hr",
      },
      {
        name: "2D DP — Strings",
        subtopics: ["Longest Common Subsequence (LCS): dp[i][j] table", "Edit Distance (Levenshtein): insert/delete/replace", "Longest Palindromic Substring: expand from center or DP table"],
        time: "1.5 hrs",
      },
      {
        name: "2D DP — Knapsack",
        subtopics: ["0/1 Knapsack: each item used once — dp[i][w]", "Unbounded Knapsack: items reusable — Coin Change", "Subset Sum, Partition Equal Subset Sum"],
        time: "1.5 hrs",
      },
      {
        name: "Interval & Matrix DP",
        subtopics: ["Unique Paths, Minimum Path Sum in grid", "Matrix Chain Multiplication — O(n³) DP", "Burst Balloons, Palindrome Partitioning"],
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
      "DP = recursion + memoization (top-down) or table-filling (bottom-up)",
      "LCS recurrence: if s[i]==t[j] then dp[i][j]=1+dp[i-1][j-1] else max(dp[i-1][j],dp[i][j-1])",
      "0/1 Knapsack: dp[i][w] = max(dp[i-1][w], dp[i-1][w-wt[i]] + val[i])",
      "Space optimization: 2D dp often reducible to 1D array",
      "Interval DP: solve smaller intervals first, merge into larger",
      "Identify DP by: 'minimum/maximum/count ways' + overlapping choices",
    ],
    gateNote: "DP is the single heaviest topic in GATE CS. Knapsack, LCS, and matrix chain are must-know.",
    complexities: [
      ["Fibonacci (DP)", "O(n)", "O(n) or O(1)"],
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
    tagline: "No new topics — depth, not breadth",
    hours: "5 hrs",
    problems: "15–20 (mixed)",
    topics: [
      {
        name: "Morning: Complexity Revision (1 hr)",
        subtopics: ["Write ALL complexities from memory — every DS and algorithm", "Check: do you know O(n) build heap? O(n log n) merge sort? O(V·E) Bellman-Ford?", "Make a one-page cheat sheet for exam day"],
        time: "1 hr",
      },
      {
        name: "Afternoon: Full Mock Test (2 hrs)",
        subtopics: ["20 GATE-style MCQs (30 min) — tree traversals, graph algorithms, DP recurrences", "3 coding problems (90 min) — 1 Medium + 1 Medium + 1 Hard", "Strict time limit — no peeking at solutions mid-test"],
        time: "2 hrs",
      },
      {
        name: "Post-Mock: Targeted Weak Areas (1.5 hrs)",
        subtopics: ["Identify your 2 weakest topics from Days 1–9", "Re-solve 3–4 problems from those topics", "Re-read complexity proofs you got wrong"],
        time: "1.5 hrs",
      },
      {
        name: "Evening: Interview Verbal Practice (0.5 hr)",
        subtopics: ["Explain Dijkstra's algorithm aloud in 2 minutes", "Explain BFS vs DFS — when to use which", "Walk through your DP approach for Coin Change verbally"],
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
      "Build heap = O(n), NOT O(n log n) — common GATE trap",
      "Dijkstra's fails on negative weights — use Bellman-Ford",
      "Topological sort only on DAGs — cycle = impossible",
      "AVL: balance factor ∈ {-1, 0, 1} at EVERY node",
      "Merge Sort is stable, Quick Sort is not",
      "Floyd-Warshall detects negative cycles via diagonal",
    ],
    gateNote: "Target score ≥ 75% on mock. If below, extend revision on Day 10 and push exam by 1 day.",
    complexities: [
      ["Arrays / Binary Search", "O(1) access / O(log n) search", "—"],
      ["Linked List", "O(1) insert-head / O(n) search", "—"],
      ["BST (balanced)", "O(log n) all ops", "—"],
      ["Graph BFS/DFS", "O(V+E)", "—"],
    ],
  },
];

// ─── COLORS ──────────────────────────────────────────────────────────────────

const PHASE_COLORS = {
  blue: { bg: "bg-blue-900/30", border: "border-blue-800", text: "text-blue-300", dot: "bg-blue-500", badge: "bg-blue-900 text-blue-300" },
  green: { bg: "bg-green-900/30", border: "border-green-800", text: "text-green-300", dot: "bg-green-500", badge: "bg-green-900 text-green-300" },
  amber: { bg: "bg-amber-900/20", border: "border-amber-800", text: "text-amber-300", dot: "bg-amber-500", badge: "bg-amber-900 text-amber-300" },
  purple: { bg: "bg-purple-900/20", border: "border-purple-800", text: "text-purple-300", dot: "bg-purple-500", badge: "bg-purple-900 text-purple-300" },
};

const DIFF_COLORS = {
  Easy: "bg-green-900 text-green-300",
  Medium: "bg-yellow-900 text-yellow-300",
  Hard: "bg-red-900 text-red-300",
};

// ─── HOME PAGE ────────────────────────────────────────────────────────────────

// function HomePage({ onViewRoadmap, onDayClick }) {
//   return (
//     <div className="min-h-screen bg-slate-950 text-white">
//       {/* Hero */}
//       <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
//         <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-full px-4 py-1.5 text-cyan-400 text-sm font-medium mb-8">
//           <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
//           AKTU &amp; GATE Ready
//         </div>

//         <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
//           Master DSA{" "}
//           <span className="text-cyan-400">before exams</span>
//         </h1>

//         <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
//           Learn Data Structures and Algorithms with step-by-step visualizations,
//           topic-wise MCQs, and a structured 10-day study roadmap.
//         </p>

//         <div className="flex flex-wrap gap-4 justify-center">
//           <button
//             onClick={() => onDayClick(DAYS[0])}
//             className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-lg rounded-xl transition-all hover:scale-105"
//           >
//             Start learning →
//           </button>
//           <button
//             onClick={onViewRoadmap}
//             className="px-8 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-lg rounded-xl transition-all hover:scale-105"
//           >
//             View roadmap
//           </button>
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 w-full max-w-3xl">
//           {[
//             { n: "10", l: "Days" },
//             { n: "60+", l: "Problems" },
//             { n: "100%", l: "GATE Syllabus" },
//             { n: "4–5h", l: "Per Day" },
//           ].map((s) => (
//             <div key={s.l} className="text-center">
//               <div className="text-3xl font-extrabold text-cyan-400">{s.n}</div>
//               <div className="text-slate-500 text-sm mt-1">{s.l}</div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// ─── ROADMAP PAGE ─────────────────────────────────────────────────────────────

function RoadmapPage({ onBack, onDayClick }) {
  const phases = [
    { label: "Foundation", days: "1–3", color: "blue" },
    { label: "Core Algorithms", days: "4", color: "green" },
    { label: "Non-linear", days: "5–6", color: "amber" },
    { label: "Advanced", days: "7–9", color: "purple" },
    { label: "Consolidation", days: "10", color: "green" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-950/90 backdrop-blur border-b border-slate-800 px-4 py-3 flex items-center gap-4">
        <button
          onClick={onBack}
          className="text-slate-400 hover:text-white text-sm flex items-center gap-2 transition-colors"
        >
          ← Back
        </button>
        <h1 className="text-white font-bold text-lg">10-Day DSA Roadmap</h1>
        <div className="ml-auto flex gap-2">
          <span className="bg-cyan-900 text-cyan-300 text-xs px-2 py-1 rounded">AKTU</span>
          <span className="bg-green-900 text-green-300 text-xs px-2 py-1 rounded">GATE</span>
        </div>
      </div>

      <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-6 sm:py-8 lg:py-10">
        {/* Phase Legend */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-10">
          {phases.map((p) => {
            const c = PHASE_COLORS[p.color];
            return (
              <div key={p.label} className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${c.bg} ${c.border} ${c.text}`}>
                <span className={`w-2 h-2 rounded-full ${c.dot}`}></span>
                {p.label} (Day {p.days})
              </div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-6 lg:left-8 top-0 bottom-0 w-px bg-slate-800"></div>

          <div className="space-y-3 sm:space-y-5 lg:space-y-6">
            {DAYS.map((day) => {
              const c = PHASE_COLORS[day.phaseColor];
              return (
                <div key={day.day} className="flex gap-2 sm:gap-4 lg:gap-6">
                  {/* Day number + dot */}
                  <div className="flex flex-col items-center w-8 sm:w-12 lg:w-16 flex-shrink-0">
                    <div className={`w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold border-2 ${c.dot} border-slate-950 text-white z-10`}>
                      {day.day}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    onClick={() => onDayClick(day)}
                    className={`flex-1 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-5 cursor-pointer transition-all hover:bg-slate-800/70 hover:-translate-y-0.5 group`}
                  >
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-3">
                        <span className="text-lg sm:text-xl lg:text-2xl">{day.icon}</span>
                        <div>
                          <h3 className="text-white font-semibold text-sm sm:text-base group-hover:text-cyan-300 transition-colors">
                            {day.title}
                          </h3>
                          <p className="text-slate-500 text-[10px] sm:text-xs mt-0.5">{day.tagline}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-xs px-2 py-1 rounded ${c.badge}`}>{day.phase}</span>
                        <span className="text-xs text-slate-500">{day.hours}</span>
                        <span className="text-slate-600 group-hover:text-cyan-400 transition-colors text-lg">→</span>
                      </div>
                    </div>

                    <div className="mt-2 sm:mt-3 flex flex-wrap gap-1.5 sm:gap-2">
                      {day.topics.slice(0, 4).map((t) => (
                        <span key={t.name} className="text-[10px] sm:text-xs bg-slate-800 text-slate-400 px-1.5 sm:px-2 py-0.5 rounded">
                          {t.name}
                        </span>
                      ))}
                      {day.topics.length > 4 && (
                        <span className="text-xs text-slate-600">+{day.topics.length - 4} more</span>
                      )}
                    </div>

                    <div className="mt-2 sm:mt-3 flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-slate-500">
                      <span>📝 {day.problems} problems</span>
                      <span>⏱ {day.hours}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DAY DETAIL PAGE ──────────────────────────────────────────────────────────

function DayPage({ day, onBack, onNext, onPrev, totalDays }) {
  const [activeTab, setActiveTab] = useState("topics");
  const c = PHASE_COLORS[day.phaseColor];
  const tabs = ["topics", "problems", "concepts", "complexities"];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-slate-950/95 backdrop-blur border-b border-slate-800 px-3 sm:px-4 py-2 sm:py-3">
        <div className="w-full max-w-none px-0 sm:px-2 md:px-6 lg:px-10 xl:px-14 flex items-center gap-2 sm:gap-4">
          <button onClick={onBack} className="text-slate-400 hover:text-white text-sm transition-colors">
            ← Roadmap
          </button>
          <div className="h-4 w-px bg-slate-700"></div>
          <span className={`text-xs px-2 py-1 rounded ${c.badge}`}>{day.phase}</span>
          <span className="text-slate-400 text-sm hidden md:block">{day.title}</span>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={onPrev}
              disabled={day.day === 1}
              className="px-2 sm:px-3 py-1.5 text-[10px] sm:text-sm bg-slate-800 hover:bg-slate-700 disabled:opacity-30 rounded-lg transition-colors"
            >
              ← Day {day.day - 1}
            </button>
            <button
              onClick={onNext}
              disabled={day.day === totalDays}
              className="px-2 sm:px-3 py-1.5 text-[10px] sm:text-sm bg-slate-800 hover:bg-slate-700 disabled:opacity-30 rounded-lg transition-colors"
            >
              Day {day.day + 1} →
            </button>
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <div className={`border-b border-slate-800 ${c.bg}`}>
        <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-6 sm:py-8 lg:py-10">
          <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-3">
            <span className="text-3xl sm:text-4xl lg:text-5xl">{day.icon}</span>
            <div>
              <div className="text-slate-400 text-[10px] sm:text-xs lg:text-sm font-mono">DAY {day.day} of 10</div>
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-white">{day.title}</h1>
            </div>
          </div>
          <p className={`text-xs sm:text-sm lg:text-lg ${c.text} mt-1 sm:mt-2`}>{day.tagline}</p>

          <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3 mt-4 sm:mt-6">
            <div className="bg-slate-900 border border-slate-700 rounded-lg px-2 sm:px-3 py-2">
              <div className="text-xs text-slate-500">Duration</div>
              <div className="text-white font-semibold">{day.hours}</div>
            </div>
            <div className="bg-slate-900 border border-slate-700 rounded-lg px-2 sm:px-3 py-2">
              <div className="text-xs text-slate-500">Problems</div>
              <div className="text-white font-semibold">{day.problems}</div>
            </div>
            <div className="bg-slate-900 border border-slate-700 rounded-lg px-2 sm:px-3 py-2">
              <div className="text-xs text-slate-500">Topics</div>
              <div className="text-white font-semibold">{day.topics.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* GATE Note */}
      <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 mt-4 sm:mt-6">
        <div className="bg-yellow-950/40 border border-yellow-800/50 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 flex gap-2 sm:gap-3">
          <span className="text-yellow-400 text-lg flex-shrink-0">⚡</span>
          <p className="text-yellow-200 text-xs sm:text-sm leading-5">{day.gateNote}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 mt-5 sm:mt-8">
        <div className="grid grid-cols-4 sm:flex gap-1 bg-slate-900 border border-slate-800 rounded-xl p-1 w-full sm:w-fit mb-5 sm:mb-8 overflow-hidden">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2 sm:px-4 py-2 rounded-lg text-[10px] sm:text-sm font-medium capitalize transition-all ${
                activeTab === tab
                  ? "bg-cyan-500 text-slate-950"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab === "complexities" ? "Complexity" : tab}
            </button>
          ))}
        </div>

        {/* Topics Tab */}
        {activeTab === "topics" && (
          <div className="space-y-3 sm:space-y-4 pb-10 sm:pb-16">
            {day.topics.map((topic, i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                <div className={`px-3 sm:px-5 py-3 sm:py-4 border-b border-slate-800 flex items-center justify-between gap-2 ${c.bg}`}>
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${c.dot} text-white`}>
                      {i + 1}
                    </span>
                    <h3 className="font-semibold text-white">{topic.name}</h3>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">{topic.time}</span>
                </div>
                <div className="px-3 sm:px-5 py-3 sm:py-4 space-y-2">
                  {topic.subtopics.map((sub, j) => (
                    <div key={j} className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-slate-300 leading-5">
                      <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`}></span>
                      <span>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Problems Tab */}
        {activeTab === "problems" && (
          <div className="pb-16">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-800">
                <h3 className="font-semibold text-white">LeetCode Problems</h3>
                <p className="text-slate-500 text-xs mt-1">Target: {day.problems} problems today</p>
              </div>
              <div className="divide-y divide-slate-800">
                {day.leetcode.map((p, i) => (
                  <div key={i} className="flex items-center gap-2 sm:gap-4 px-3 sm:px-5 py-2.5 sm:py-3 hover:bg-slate-800/50 transition-colors">
                    <span className="text-slate-600 font-mono text-[10px] sm:text-xs w-8 sm:w-10 flex-shrink-0">#{p.num}</span>
                    <span className="text-slate-200 text-xs sm:text-sm flex-1 min-w-0">{p.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded font-medium flex-shrink-0 ${DIFF_COLORS[p.diff]}`}>
                      {p.diff}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Concepts Tab */}
        {activeTab === "concepts" && (
          <div className="pb-16">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-800">
                <h3 className="font-semibold text-white">Key Concepts to Know</h3>
              </div>
              <div className="p-3 sm:p-5 space-y-2.5 sm:space-y-3">
                {day.concepts.map((c, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-cyan-400 font-bold mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-slate-300 text-xs sm:text-sm leading-relaxed">{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Complexities Tab */}
        {activeTab === "complexities" && (
          <div className="pb-16">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-800">
                <h3 className="font-semibold text-white">Time & Space Complexities</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="text-left px-3 sm:px-5 py-2.5 sm:py-3 text-slate-400 font-medium">Operation</th>
                      <th className="text-left px-3 sm:px-5 py-2.5 sm:py-3 text-cyan-400 font-medium">Time</th>
                      <th className="text-left px-3 sm:px-5 py-2.5 sm:py-3 text-purple-400 font-medium">Space</th>
                    </tr>
                  </thead>
                  <tbody>
                    {day.complexities.map(([op, time, space], i) => (
                      <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                        <td className="px-3 sm:px-5 py-2.5 sm:py-3 text-slate-300">{op}</td>
                        <td className="px-3 sm:px-5 py-2.5 sm:py-3 font-mono text-cyan-300 text-[10px] sm:text-xs">{time}</td>
                        <td className="px-3 sm:px-5 py-2.5 sm:py-3 font-mono text-purple-300 text-[10px] sm:text-xs">{space}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Progress to next day */}
            {day.day < 10 && (
              <div className="mt-6 bg-slate-900 border border-slate-800 rounded-2xl p-5">
                <p className="text-slate-400 text-sm mb-3">Ready for the next day?</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="text-white font-semibold">Day {day.day + 1}: {DAYS[day.day].title}</div>
                    <div className="text-slate-500 text-xs mt-1">{DAYS[day.day].tagline}</div>
                  </div>
                  <button
                    onClick={onNext}
                    className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm rounded-xl transition-all"
                  >
                    Next Day →
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function Roadmap() {
  const navigate = useNavigate();
  const [page, setPage] = useState("roadmap"); // "roadmap" | "day"
  const [currentDay, setCurrentDay] = useState(null);

  const goToDay = (day) => {
    setCurrentDay(day);
    setPage("day");
  };

  const goNext = () => {
    if (currentDay && currentDay.day < DAYS.length) {
      setCurrentDay(DAYS[currentDay.day]); // day is 1-indexed, array is 0-indexed
    }
  };

  const goPrev = () => {
    if (currentDay && currentDay.day > 1) {
      setCurrentDay(DAYS[currentDay.day - 2]);
    }
  };

 if (page === "roadmap") {
    return (
      <RoadmapPage
        onBack={() => navigate("/")}
        onDayClick={goToDay}
      />
    );
  }

  if (page === "day" && currentDay) {
    return (
      <DayPage
        day={currentDay}
        onBack={() => setPage("roadmap")}
        onNext={goNext}
        onPrev={goPrev}
        totalDays={DAYS.length}
      />
    );
  }

  return null;
}