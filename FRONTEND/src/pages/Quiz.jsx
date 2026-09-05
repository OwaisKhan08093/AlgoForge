



import { useState, useEffect, useRef, useCallback } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Zap,
  Check,
  RotateCcw,
  Copy,
  Trophy,
  Target,
  Sparkles,
  Flame,
  CheckCircle2,
  XCircle,
  Clock,
  BookOpen,
} from "lucide-react";

/* =========================================================
   TYPOGRAPHY CONSTANTS (MATCHING HOME.JSX)
========================================================= */
const DISPLAY = "'Outfit', sans-serif";
const MONO = "'JetBrains Mono', monospace";
const BODY = "'Inter', sans-serif";

/* =========================================================
   QUESTION BANK — 20+ per topic, GATE/AKTU focused
========================================================= */

const QUESTION_BANK = {

  arrays: {
    label: "Arrays",
    icon: "📦",
    color: "cyan",
    questions: [
      { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
      { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
      { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
      { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
      { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
      { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
      { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
      { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
      { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
      { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
      { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
      { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
      { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
      { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
      { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
      { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
      { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
      { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
      { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
      { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
    ]
  },

  sorting: {
    label: "Sorting",
    icon: "🔢",
    color: "yellow",
    questions: [
      { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
      { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
      { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
      { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
      { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
      { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
      { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
      { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
      { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
      { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
      { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
      { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
      { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
      { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
      { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
      { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
      { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
      { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
      { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
      { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
    ]
  },

  stackqueue: {
    label: "Stack & Queue",
    icon: "📚",
    color: "purple",
    questions: [
      { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
      { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
      { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
      { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
      { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
      { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
      { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
      { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
      { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
      { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
      { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
      { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
      { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
      { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
      { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
      { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
      { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
      { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
      { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
      { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
    ]
  },

  linkedlist: {
    label: "Linked List",
    icon: "🔗",
    color: "green",
    questions: [
      { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
      { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
      { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
      { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
      { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
      { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
      { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
      { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
      { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed." },
      { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
      { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
      { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
      { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
      { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
      { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
      { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices." },
      { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation." },
      { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
      { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original, set random pointers using original.next.random = original.random.next, then separate the lists." },
      { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
    ]
  },

  trees: {
    label: "Trees & BST",
    icon: "🌳",
    color: "emerald",
    questions: [
      { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
      { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
      { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
      { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
      { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
      { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
      { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
      { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
      { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
      { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
      { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations restore balance after insert/delete." },
      { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
      { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations." },
      { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
      { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
      { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
      { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
      { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
      { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
      { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
    ]
  },

  graphs: {
    label: "Graphs",
    icon: "🕸️",
    color: "orange",
    questions: [
      { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
      { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
      { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) + O(E) = O(V+E)." },
      { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
      { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
      { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (Union-Find) until n-1 edges added." },
      { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut." },
      { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
      { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
      { q: "A graph with V vertices in a spanning tree has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges." },
      { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both O(V+E)." },
      { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized." },
      { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. Runs in O(V+E)." },
      { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
      { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
      { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E)." },
      { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit exists iff the graph is connected and every vertex has even degree." },
      { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
      { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
      { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
    ]
  },

  dp: {
    label: "Dynamic Programming",
    icon: "🧩",
    color: "pink",
    questions: [
      { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
      { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
      { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
      { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
      { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
      { q: "Edit Distance dp[i][j] when X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
      { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
      { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
      { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
      { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
      { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once. Left-to-right allows reusing items." },
      { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused = Unbounded Knapsack." },
      { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
      { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases), fill iteratively until reaching the final answer." },
      { q: "Which DP pattern does 'Partition Equal Subset Sum' use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
      { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
      { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1], if survives → dp[e][f-x]. Worst case = max, minimize over all x." },
      { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
      { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
      { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows. Fibonacci needs just 2 variables (O(1) instead of O(n))." },
    ]
  },

  hashing: {
    label: "Hashing",
    icon: "#️⃣",
    color: "violet",
    questions: [
      { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
      { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
      { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
      { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
      { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
      { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash when α exceeds a threshold (e.g. 0.75)." },
      { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
      { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
      { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
      { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
      { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n)." },
      { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
      { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
      { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
      { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect." },
      { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify on hash match." },
      { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
      { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams." },
      { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
      { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray." },
    ]
  },

  "bellman-ford": {
    label: "Bellman-Ford",
    icon: "⚡",
    color: "yellow",
    questions: [
      { q: "What is the primary purpose of the Bellman-Ford algorithm?", opts: ["All-pairs shortest paths", "Single-source shortest paths on graphs with positive or negative edge weights", "Minimum spanning tree", "Bipartite graph verification"], ans: "Single-source shortest paths on graphs with positive or negative edge weights", exp: "Bellman-Ford computes single-source shortest paths from a designated source to all other vertices and detects negative-weight cycles." },
      { q: "Why does Dijkstra's algorithm fail on graphs containing negative edge weights?", opts: ["It causes an infinite loop immediately", "Greedy assumption fails: a finalized vertex's distance might be further reduced via a negative edge later", "Priority queue cannot hold negative values", "It throws a syntax error"], ans: "Greedy assumption fails: a finalized vertex's distance might be further reduced via a negative edge later", exp: "Dijkstra marks a vertex as settled once popped from the min-heap, assuming its distance is final. Negative edges violate this monotonic property." },
      { q: "What is a negative-weight cycle?", opts: ["A cycle with an odd number of edges", "A directed cycle where the sum of edge weights is strictly less than 0", "A cycle containing at least one negative edge regardless of sum", "A disconnected subgraph"], ans: "A directed cycle where the sum of edge weights is strictly less than 0", exp: "A negative cycle is a closed loop whose edge weights sum to a negative value. Looping infinitely yields an unbounded distance (-∞)." },
      { q: "Why does Bellman-Ford require exactly V - 1 relaxation iterations in a graph with V vertices?", opts: ["Because each vertex has at most V - 1 neighbors", "A simple path without cycles in a graph with V vertices contains at most V - 1 edges", "Because edges must be relaxed in reverse alphabetical order", "Because V - 1 is the diameter of an undirected tree"], ans: "A simple path without cycles in a graph with V vertices contains at most V - 1 edges", exp: "A simple path without cycles in a graph of V vertices contains at most V - 1 edges. Each relaxation round extends the shortest path by at least one edge." },
      { q: "What is the standard relaxation condition for a directed edge from u to v with weight w?", opts: ["dist[v] = dist[u] + w", "dist[v] = min(dist[v], dist[u] + w) provided dist[u] != INF", "dist[u] = min(dist[u], dist[v] + w)", "dist[v] = max(dist[v], dist[u] - w)"], ans: "dist[v] = min(dist[v], dist[u] + w) provided dist[u] != INF", exp: "The relaxation formula is dist[v] = min(dist[v], dist[u] + w). We must also verify that dist[u] is not infinite so we do not relax through an unreachable vertex." },
      { q: "How does Bellman-Ford detect a reachable negative-weight cycle?", opts: ["By checking if dist[source] becomes negative during iteration 1", "By running a V-th iteration: if any edge u → v can STILL be relaxed, a negative cycle exists", "By verifying if any edge has a negative weight in the initial edge list", "By running Depth-First Search before the algorithm starts"], ans: "By running a V-th iteration: if any edge u → v can STILL be relaxed, a negative cycle exists", exp: "If after V - 1 full relaxation rounds an edge can STILL decrease in distance during the V-th round, a reachable negative cycle exists." },
      { q: "What is the time complexity of the standard Bellman-Ford algorithm on a graph with V vertices and E edges?", opts: ["O(V + E)", "O((V + E) log V)", "O(V · E)", "O(V³)"], ans: "O(V · E)", exp: "The algorithm executes V - 1 outer rounds, each iterating through all E edges. Hence, the overall time complexity is O(V · E)." },
      { q: "What is the space complexity of Bellman-Ford when using an edge list representation?", opts: ["O(V²)", "O(V)", "O(V · E)", "O(1)"], ans: "O(V)", exp: "Bellman-Ford only requires an auxiliary distance array dist[] of size V and a predecessor array parent[] of size V. The auxiliary space complexity is O(V)." },
      { q: "What data structure is naturally most convenient and cache-friendly for Bellman-Ford?", opts: ["An Adjacency Matrix", "A Simple Edge List (array or vector of Edge {u, v, weight})", "A Priority Queue / Min-Heap", "A Disjoint Set Union (DSU)"], ans: "A Simple Edge List (array or vector of Edge {u, v, weight})", exp: "Because Bellman-Ford simply scans all edges repeatedly without needing neighbor lookups, a flat array/vector of edges is the most direct and cache-friendly representation." },
      { q: "What is the early termination optimization in Bellman-Ford?", opts: ["Stopping if dist[target] is reached", "Stopping if an entire iteration over all edges produces NO distance updates", "Stopping after V / 2 iterations", "Skipping all edges with positive weights"], ans: "Stopping if an entire iteration over all edges produces NO distance updates", exp: "If a complete round over all E edges occurs without modifying any entry in dist[], the distances have converged early, and the loop terminates." },
      { q: "What is the best-case time complexity of Bellman-Ford when early termination is implemented?", opts: ["O(1)", "O(E)", "O(V)", "O(V log V)"], ans: "O(E)", exp: "If shortest paths are resolved in round 1, round 2 makes zero updates and triggers early termination, taking O(E) total time." },
      { q: "Can Bellman-Ford detect a negative-weight cycle that is UNREACHABLE from the source vertex?", opts: ["Yes, it detects all negative cycles anywhere in the graph", "No, because dist[u] remains infinity for all vertices in that disconnected component", "Yes, but only if the graph is undirected", "Yes, if early termination is disabled"], ans: "No, because dist[u] remains infinity for all vertices in that disconnected component", exp: "Bellman-Ford only updates vertices reachable from the chosen source (where dist[u] != INF). An unreachable component with a negative cycle is not detected." },
      { q: "How is an undirected graph with negative edges handled by Bellman-Ford?", opts: ["It handles it normally without any issues", "Every negative undirected edge u — v is effectively two directed edges u → v and v → u, immediately creating a 2-cycle of negative weight", "It automatically converts negative edges to positive edges", "It runs in O(V) time"], ans: "Every negative undirected edge u — v is effectively two directed edges u → v and v → u, immediately creating a 2-cycle of negative weight", exp: "In an undirected graph, an edge (u, v, -w) allows ping-ponging back and forth: u → v → u with cost -2w < 0. Thus, any negative edge in an undirected graph constitutes an immediate negative cycle." },
      { q: "Why must we check 'dist[u] != INF' before computing 'dist[u] + weight' in C++?", opts: ["To avoid runtime syntax errors", "To prevent arithmetic integer overflow if INF is chosen near INT_MAX", "Because negative weights cannot be added to positive numbers", "It is an optional aesthetic check with no practical effect"], ans: "To prevent arithmetic integer overflow if INF is chosen near INT_MAX", exp: "If INF is set to INT_MAX, adding a positive weight results in integer overflow (wrapping around to negative numbers), erroneously appearing as a tiny distance." },
      { q: "How do we reconstruct the shortest path from the source to a target vertex v after Bellman-Ford completes?", opts: ["By re-running Bellman-Ford in reverse", "By following parent pointers backwards from target v: curr = parent[curr] until source, then reversing the path", "By sorting all edges by weight", "By checking which edges were relaxed during iteration 1"], ans: "By following parent pointers backwards from target v: curr = parent[curr] until source, then reversing the path", exp: "Each relaxation sets parent[v] = u. Tracing parent pointers backward from target v to source and reversing gives the exact reconstructed path." },
      { q: "In what real-world networking protocol is the Bellman-Ford algorithm fundamentally used?", opts: ["Border Gateway Protocol (BGP)", "Routing Information Protocol (RIP) via the Distributed Distance-Vector algorithm", "Open Shortest Path First (OSPF)", "Address Resolution Protocol (ARP)"], ans: "Routing Information Protocol (RIP) via the Distributed Distance-Vector algorithm", exp: "RIP (Routing Information Protocol) is based on the distributed Bellman-Ford (Distance-Vector) algorithm, where routers iteratively exchange distance vectors with neighbors." },
      { q: "How can Bellman-Ford be used to identify foreign exchange currency arbitrage opportunities?", opts: ["By maximizing edge weights directly", "By transforming exchange rates using negative logarithms: -log(rate), so products become additive sums", "By multiplying currency values with vertex degrees", "By finding the minimum spanning tree of currency nodes"], ans: "By transforming exchange rates using negative logarithms: -log(rate), so products become additive sums", exp: "An arbitrage cycle has product of rates > 1. Taking negative logarithms transforms this into -log(r1) - log(r2) ... < 0, a negative cycle detectable by Bellman-Ford." },
      { q: "What is the Shortest Path Faster Algorithm (SPFA)?", opts: ["A randomized heuristic for Bellman-Ford", "A queue-based optimization of Bellman-Ford that only relaxes edges from vertices whose distances changed in the previous round", "An alternative name for A* search", "A parallel version of Dijkstra"], ans: "A queue-based optimization of Bellman-Ford that only relaxes edges from vertices whose distances changed in the previous round", exp: "SPFA maintains a FIFO queue of candidate vertices whose distances were relaxed. On typical graphs it achieves O(E) average runtime, though worst-case remains O(V · E)." },
      { q: "In a Directed Acyclic Graph (DAG) with negative edges, what is faster than Bellman-Ford?", opts: ["Floyd-Warshall in O(V³)", "Topological Sort relaxation in O(V + E) time", "Prim's Algorithm", "Binary Search on answers"], ans: "Topological Sort relaxation in O(V + E) time", exp: "In a DAG, vertices can be topologically sorted in O(V + E). Relaxing outgoing edges in topological order guarantees optimal shortest paths in a single pass of O(V + E)." },
      { q: "On a dense graph where E ≈ V², how does Bellman-Ford compare to Floyd-Warshall for single-source shortest path?", opts: ["Bellman-Ford is O(V³) which matches Floyd-Warshall", "Bellman-Ford is always O(V log V)", "Floyd-Warshall is faster for single-source", "Bellman-Ford cannot run on dense graphs"], ans: "Bellman-Ford is O(V³) which matches Floyd-Warshall", exp: "When E = O(V²), Bellman-Ford takes O(V · V²) = O(V³) time, asymptotically matching the All-Pairs complexity of Floyd-Warshall." },
    ]
  },

};

const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
  id, label, icon, color,
  count: QUESTION_BANK[id].questions.length,
}));

const TIMER_SECONDS = 30;
const BEST_SCORES_KEY = "dsa_quiz_best_scores_v1";

const TOPIC_THEMES = {
  cyan: {
    badge: "border-blue-200 bg-blue-50 text-blue-700",
    dot: "#3B82F6",
    border: "border-blue-200",
    text: "text-blue-700",
    bg: "bg-blue-50",
    btn: "bg-blue-600",
  },
  yellow: {
    badge: "border-amber-200 bg-amber-50 text-amber-800",
    dot: "#F59E0B",
    border: "border-amber-200",
    text: "text-amber-700",
    bg: "bg-amber-50",
    btn: "bg-amber-600",
  },
  purple: {
    badge: "border-purple-200 bg-purple-50 text-purple-700",
    dot: "#8B5CF6",
    border: "border-purple-200",
    text: "text-purple-700",
    bg: "bg-purple-50",
    btn: "bg-purple-600",
  },
  green: {
    badge: "border-emerald-200 bg-emerald-50 text-emerald-800",
    dot: "#10B981",
    border: "border-emerald-200",
    text: "text-emerald-700",
    bg: "bg-emerald-50",
    btn: "bg-emerald-600",
  },
  emerald: {
    badge: "border-emerald-200 bg-emerald-50 text-emerald-800",
    dot: "#10B981",
    border: "border-emerald-200",
    text: "text-emerald-700",
    bg: "bg-emerald-50",
    btn: "bg-emerald-600",
  },
  orange: {
    badge: "border-orange-200 bg-orange-50 text-orange-800",
    dot: "#F97316",
    border: "border-orange-200",
    text: "text-orange-700",
    bg: "bg-orange-50",
    btn: "bg-orange-600",
  },
  pink: {
    badge: "border-rose-200 bg-rose-50 text-rose-700",
    dot: "#F43F5E",
    border: "border-rose-200",
    text: "text-rose-700",
    bg: "bg-rose-50",
    btn: "bg-rose-600",
  },
  violet: {
    badge: "border-purple-200 bg-purple-50 text-purple-700",
    dot: "#8B5CF6",
    border: "border-purple-200",
    text: "text-purple-700",
    bg: "bg-purple-50",
    btn: "bg-purple-600",
  },
};

/* =========================================================
   LOCAL PERSISTENCE HELPERS (PER-BROWSER BEST SCORES)
========================================================= */
function loadBestScores() {
  try {
    const raw = localStorage.getItem(BEST_SCORES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveBestScore(topicId, pct) {
  try {
    const all = loadBestScores();
    const isNewBest = all[topicId] === undefined || pct > all[topicId];
    if (isNewBest) {
      all[topicId] = pct;
      localStorage.setItem(BEST_SCORES_KEY, JSON.stringify(all));
    }
    return isNewBest;
  } catch {
    return false;
  }
}

function masteryFor(pct) {
  if (pct == null) return null;
  if (pct >= 90) return { label: "Mastered", className: "text-amber-800 border-amber-300 bg-amber-50" };
  if (pct >= 75) return { label: "Strong", className: "text-emerald-800 border-emerald-300 bg-emerald-50" };
  if (pct >= 50) return { label: "Learning", className: "text-blue-700 border-blue-300 bg-blue-50" };
  return { label: "Needs Work", className: "text-rose-700 border-rose-300 bg-rose-50" };
}

/* =========================================================
   REUSABLE SECTION MARKER (MATCHING TOPIC PAGES)
========================================================= */
function SectionMarker({ children }) {
  return (
    <div
      className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-slate-500 font-mono font-bold mb-2.5"
    >
      <span className="h-px w-8 bg-slate-300" />
      {children}
    </div>
  );
}

/* =========================================================
   GLOBAL QUIZ STYLES
========================================================= */
function GlobalQuizStyles() {
  return (
    <style>{`
      @keyframes quizFadeIn {
        from { opacity: 0; transform: translateY(8px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      @keyframes quizConfettiFall {
        to { transform: translateY(110vh) rotate(360deg); opacity: 0.15; }
      }

      @keyframes quizPop {
        0%   { transform: scale(0.94); opacity: 0; }
        60%  { transform: scale(1.01); opacity: 1; }
        100% { transform: scale(1); }
      }
    `}</style>
  );
}

/* =========================================================
   QUIZ HUB (TOPIC SELECTION)
========================================================= */
function QuizHub({ onStart, bestScores }) {
  const [query, setQuery] = useState("");
  const filtered = TOPIC_LIST.filter((t) =>
    t.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const attemptedIds = Object.keys(bestScores);
  const avgBest = attemptedIds.length
    ? Math.round(
        attemptedIds.reduce((sum, id) => sum + bestScores[id], 0) /
          attemptedIds.length
      )
    : null;

  return (
    <div className="w-full">
      {/* Editorial Header */}
      <header className="mb-8 sm:mb-12">
        <SectionMarker>EXAM & INTERVIEW MCQ SIMULATOR</SectionMarker>

        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 mb-4"
          style={{ fontFamily: DISPLAY }}
        >
          TOPIC-WISE <span className="text-blue-700">DSA QUIZZES</span>
        </h1>

        <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-3xl leading-relaxed font-sans">
          20+ GATE & AKTU-style questions per topic with a 30-second timer, instant feedback, detailed results, and personalized study suggestions.
        </p>

        {/* Clean Editorial Stats Chips */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-semibold text-slate-700 shadow-2xs">
            <span className="text-slate-400 font-normal">TOPICS:</span>
            <span className="text-slate-900 font-bold">{TOPIC_LIST.length} MODULES</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-semibold text-slate-700 shadow-2xs">
            <span className="text-slate-400 font-normal">QUESTION BANK:</span>
            <span className="text-blue-700 font-bold">{TOPIC_LIST.reduce((sum, t) => sum + t.count, 0)}+ MCQS</span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-semibold text-slate-700 shadow-2xs">
            <span className="text-slate-400 font-normal">PACE:</span>
            <span className="text-emerald-700 font-bold">30S / Q</span>
          </div>

          {avgBest !== null && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-mono font-semibold text-slate-700 shadow-2xs">
              <span className="text-slate-400 font-normal">AVG BEST:</span>
              <span className="text-amber-700 font-bold">{avgBest}%</span>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <div className="mt-8 relative max-w-xl">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topic — e.g. Trees, Dynamic Programming, Graphs…"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-xs sm:text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 shadow-2xs font-sans"
          />
        </div>
      </header>

      {/* Clean Topic List / Editorial Rows */}
      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
        {filtered.map(({ id, label, icon, color, count }) => {
          const best = bestScores[id];
          const mastery = masteryFor(best);

          return (
            <div
              key={id}
              className="group p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-slate-50/80"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-2xl shadow-2xs group-hover:scale-105 transition-transform">
                  {icon}
                </span>

                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3
                      className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors"
                      style={{ fontFamily: DISPLAY }}
                    >
                      {label}
                    </h3>

                    {best !== undefined && mastery && (
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-mono font-bold ${mastery.className}`}
                      >
                        {best}% · {mastery.label}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 font-mono mt-0.5">
                    {count} Questions · GATE & AKTU Curated
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                <button
                  type="button"
                  onClick={() => onStart(id)}
                  className="cursor-pointer inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-xs font-mono font-semibold text-white transition-all duration-150 hover:bg-blue-600 hover:shadow-xs active:scale-[0.98]"
                >
                  <span>{best !== undefined ? "Retake Quiz" : "Start Quiz"}</span>
                  <span className="text-blue-300 font-bold transition-transform group-hover:translate-x-0.5">→</span>
                </button>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="p-10 text-center text-slate-500 font-mono text-xs sm:text-sm">
            No topics match "{query}". Try a different keyword.
          </div>
        )}
      </div>

      {/* Footer Matching Topic Pages */}
      <footer className="w-full pt-10 pb-4 border-t border-slate-200 mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div>
          <p className="text-[11px] uppercase tracking-[.2em] font-bold text-slate-800">
            AlgoForge
          </p>
          <p className="mt-1 text-[10px] text-slate-400">
            Learn · Visualize · Solve
          </p>
        </div>

        <div className="text-[10px] uppercase tracking-[.15em] text-slate-400 text-center">
          GATE & AKTU MCQ Simulator • Built for the next problem
        </div>

        <div className="text-[10px] text-slate-400">
          © 2026
        </div>
      </footer>
    </div>
  );
}

/* =========================================================
   ACTIVE QUIZ (QUESTION & TIMER EXPERIENCE)
========================================================= */
function ActiveQuiz({ topicId, onFinish, onBack }) {
  const topic = QUESTION_BANK[topicId];
  const questions = topic.questions;
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [timer, setTimer] = useState(TIMER_SECONDS);
  const [expired, setExpired] = useState(false);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);
  const theme = TOPIC_THEMES[topic.color] || TOPIC_THEMES.cyan;
  const q = questions[idx];

  const scoreSoFar = answers.filter((a) => a.isCorrect).length;
  let streak = 0;
  for (let i = answers.length - 1; i >= 0; i--) {
    if (answers[i].isCorrect) streak++;
    else break;
  }

  const startTimer = () => {
    clearInterval(timerRef.current);
    setTimer(TIMER_SECONDS);
    setExpired(false);
    timerRef.current = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setExpired(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    startTimer();
    setVisible(false);
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => {
      clearInterval(timerRef.current);
      cancelAnimationFrame(raf);
    };
  }, [idx]);

  const choose = useCallback(
    (opt) => {
      if (selected || expired) return;
      clearInterval(timerRef.current);
      setSelected(opt);
    },
    [selected, expired]
  );

  const next = useCallback(() => {
    const newAnswers = [
      ...answers,
      {
        question: q.q,
        selected: selected || "⏱ Time up",
        correct: q.ans,
        explanation: q.exp,
        isCorrect: selected === q.ans,
      },
    ];
    setAnswers(newAnswers);
    setSelected(null);
    setExpired(false);
    if (idx + 1 < questions.length) {
      setIdx(idx + 1);
    } else {
      onFinish(newAnswers);
    }
  }, [answers, q, selected, idx, questions.length, onFinish]);

  // Keyboard shortcuts: 1-4 / A-D to answer, Enter or Space to advance
  useEffect(() => {
    const handler = (e) => {
      const isAnswered = selected || expired;
      if (!isAnswered) {
        const numIdx = ["1", "2", "3", "4"].indexOf(e.key);
        const letterIdx = ["a", "b", "c", "d"].indexOf(e.key.toLowerCase());
        const optIdx = numIdx !== -1 ? numIdx : letterIdx;
        if (optIdx !== -1 && q.opts[optIdx] != null) choose(q.opts[optIdx]);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, expired, q, choose, next]);

  const timerPct = (timer / TIMER_SECONDS) * 100;
  const answered = selected || expired;

  return (
    <div className="w-full max-w-5xl mx-auto py-4 sm:py-8">
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4 border-b border-slate-200 pb-5">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-mono font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-300 transition-colors"
        >
          <ArrowLeft
            size={14}
            className="transition-transform group-hover:-translate-x-0.5 text-blue-700 font-bold"
          />
          <span>Quiz Hub</span>
        </button>

        <div className="flex items-center gap-2.5">
          <span className="text-2xl">{topic.icon}</span>
          <span
            className="font-bold text-base sm:text-lg text-slate-900 tracking-tight"
            style={{ fontFamily: DISPLAY }}
          >
            {topic.label}
          </span>
        </div>

        {/* Live Score & Counter */}
        <div className="flex items-center gap-2 text-xs font-mono">
          {streak >= 2 && (
            <span className="flex items-center gap-1 text-amber-800 font-bold border border-amber-300 bg-amber-50 px-2.5 py-1 rounded-lg">
              <Flame size={13} className="text-amber-600" /> {streak} Streak
            </span>
          )}

          <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-600 shadow-2xs">
            Score: <span className="text-slate-900 font-bold">{scoreSoFar}</span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-slate-600 shadow-2xs">
            Q {idx + 1} / {questions.length}
          </div>
        </div>
      </div>

      {/* Progress & Countdown Bar */}
      <div className="mb-6 sm:mb-8 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
          <span>
            QUESTION PROGRESS ({Math.round(((idx + 1) / questions.length) * 100)}%)
          </span>
          <span
            className={
              timer <= 8 && !answered
                ? "text-rose-600 font-bold animate-pulse"
                : "text-slate-600 font-semibold"
            }
          >
            ⏱ {timer}s LEFT
          </span>
        </div>

        {/* Question Progress Tracker */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* 30-Second Countdown Bar */}
        <div className="h-1 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full transition-all duration-1000 ${
              timer > 15
                ? "bg-emerald-500"
                : timer > 8
                ? "bg-amber-500"
                : "bg-rose-500"
            }`}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      </div>

      {/* Main Quiz Card */}
      <div
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 lg:p-8 shadow-xs transition-all duration-300"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(6px)",
        }}
      >
        <div className="flex items-center justify-between mb-3">
          <SectionMarker>
            QUESTION {idx + 1 < 10 ? `0${idx + 1}` : idx + 1} OF {questions.length < 10 ? `0${questions.length}` : questions.length}
          </SectionMarker>
          <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border border-slate-200 bg-slate-50 text-slate-600">
            GATE & AKTU MCQ
          </span>
        </div>

        <h2
          className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 leading-relaxed mb-6 font-sans"
        >
          {q.q}
        </h2>

        {/* Options List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {q.opts.map((opt, i) => {
            const letter = String.fromCharCode(65 + i);
            let btnStyle = "border-slate-200 bg-white text-slate-800 hover:border-blue-500 hover:bg-blue-50/40";
            let badgeStyle = "border-slate-300 bg-slate-100 text-slate-700";

            if (answered) {
              if (opt === q.ans) {
                btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500 font-semibold";
                badgeStyle = "border-emerald-400 bg-emerald-100 text-emerald-900";
              } else if (opt === selected) {
                btnStyle = "border-rose-400 bg-rose-50 text-rose-950 ring-1 ring-rose-300 font-semibold";
                badgeStyle = "border-rose-300 bg-red-100 text-rose-900";
              } else {
                btnStyle = "border-slate-200 bg-slate-50 text-slate-400 opacity-60";
                badgeStyle = "border-slate-200 bg-transparent text-slate-400";
              }
            }

            return (
              <button
                key={i}
                type="button"
                onClick={() => choose(opt)}
                disabled={answered}
                className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150 text-xs sm:text-sm font-medium min-h-[52px] ${btnStyle} ${!answered ? "cursor-pointer" : "cursor-default"}`}
              >
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold font-mono transition-colors ${badgeStyle}`}>
                  {letter}
                </span>
                <span className="flex-1 leading-snug">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation Alert when Answered */}
        {answered && (
          <div
            className={`rounded-xl border p-4 sm:p-5 mb-6 text-xs sm:text-sm leading-relaxed ${
              selected === q.ans
                ? "border-emerald-200 bg-emerald-50/80 text-emerald-950"
                : "border-rose-200 bg-rose-50/80 text-rose-950"
            }`}
          >
            <div className="flex items-center gap-2 mb-2 font-mono font-bold text-xs uppercase tracking-wider">
              {selected === q.ans ? (
                <span className="text-emerald-800">✓ CORRECT ANSWER</span>
              ) : expired ? (
                <span className="text-amber-800">⏱ TIME EXPIRED · CORRECT: {q.ans}</span>
              ) : (
                <span className="text-rose-800">✗ INCORRECT · CORRECT: {q.ans}</span>
              )}
            </div>
            <p className="font-sans leading-relaxed">{q.exp}</p>
          </div>
        )}

        {/* Bottom Bar: Keyboard Hint & Next Button */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 flex-wrap gap-3">
          <p className="text-xs text-slate-400 font-mono">
            Keyboard: <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px]">1-4</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px]">A-D</kbd> to pick · <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px]">Enter</kbd> for next
          </p>

          <button
            type="button"
            onClick={next}
            disabled={!answered}
            className={`cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl px-6 text-xs sm:text-sm font-semibold transition-all duration-150 font-mono active:scale-[0.98] ${
              answered
                ? "bg-slate-900 text-white hover:bg-black shadow-xs"
                : "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
            }`}
          >
            <span>{idx + 1 === questions.length ? "FINISH QUIZ" : "NEXT QUESTION"}</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   RESULTS & DETAILED PERFORMANCE ANALYSIS
========================================================= */
function Results({ topicId, answers, isNewBest, previousBest, onRetry, onHub }) {
  const topic = QUESTION_BANK[topicId];
  const score = answers.filter((a) => a.isCorrect).length;
  const total = answers.length;
  const pct = Math.round((score / total) * 100);
  const theme = TOPIC_THEMES[topic.color] || TOPIC_THEMES.cyan;
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  const grade =
    pct >= 90
      ? { label: "Outstanding Mastery", emoji: "🏆", color: "text-[#FFB800]" }
      : pct >= 75
      ? { label: "Excellent Performance", emoji: "🌟", color: "text-[#8BE35C]" }
      : pct >= 60
      ? { label: "Good Foundation", emoji: "👍", color: "text-[#4D9CFF]" }
      : pct >= 40
      ? { label: "Fair Progress", emoji: "📖", color: "text-[#FFB800]" }
      : { label: "Needs Practice", emoji: "💪", color: "text-[#FF6464]" };

  const wrongOnes = answers.filter((a) => !a.isCorrect);
  const suggestions =
    pct < 60
      ? [
          `📚 Re-read ${topic.label} fundamentals — focus on core algorithmic properties.`,
          "📝 Focus on definitions and recurrence relations first before attempting hard problems.",
          "🔁 Retake this quiz after reviewing — aim for 75%+ before moving forward.",
        ]
      : pct < 80
      ? [
          `✅ Solid foundation in ${topic.label}! Practice more edge cases and variations.`,
          "📖 Review the questions you got wrong — full explanations are provided below.",
          "🚀 Solve LeetCode Easy and Medium problems in this topic to build speed.",
        ]
      : [
          `🎯 Outstanding command over ${topic.label}! Focus on complex interview problems.`,
          "⚡ Practice GATE previous year questions to master tricky conceptual twists.",
          "🔗 Connect this topic to advanced graph and DP patterns.",
        ];

  const weakTopics = wrongOnes
    .slice(0, 3)
    .map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...");
  const visibleAnswers = filter === "wrong" ? wrongOnes : answers;

  const copyResult = useCallback(async () => {
    const text = `I scored ${pct}% (${score}/${total}) on "${topic.label}" in the AlgoForge MCQ Simulator! ${grade.emoji}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }, [pct, score, total, topic.label, grade.emoji]);

  // Keyboard shortcut listener for results
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (["INPUT", "TEXTAREA"].includes(e.target?.tagName)) return;

      const key = e.key.toLowerCase();
      if (key === "r") {
        e.preventDefault();
        onRetry();
      } else if (key === "escape" || key === "a" || key === "h") {
        e.preventDefault();
        onHub();
      } else if (key === "s" || key === "c") {
        e.preventDefault();
        copyResult();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onRetry, onHub, copyResult]);

  return (
    <div className="w-full max-w-4xl mx-auto py-4 sm:py-8 relative">
      {/* Confetti celebration for score >= 90% */}
      {pct >= 90 && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
          {Array.from({ length: 28 }).map((_, i) => (
            <span
              key={i}
              className="absolute -top-6 text-lg select-none"
              style={{
                left: `${Math.random() * 100}%`,
                animation: `quizConfettiFall ${2 + Math.random() * 2}s linear ${
                  Math.random() * 1.2
                }s forwards`,
              }}
            >
              {["🎉", "✨", "🏆", "⭐"][i % 4]}
            </span>
          ))}
        </div>
      )}

      {/* Main Score Hero Card */}
      <div className="text-center rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="text-4xl sm:text-5xl mb-2.5">{grade.emoji}</div>
        <SectionMarker>QUIZ COMPLETE</SectionMarker>

        <h1
          className="mt-2.5 text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900"
          style={{ fontFamily: DISPLAY }}
        >
          {topic.label} Quiz Results
        </h1>

        <div
          className="mt-3 text-5xl sm:text-6xl font-black tracking-tight text-blue-700"
          style={{ fontFamily: DISPLAY }}
        >
          {pct}%
        </div>

        <p className="mt-1 text-xs sm:text-sm font-bold uppercase tracking-wider font-mono text-slate-700">
          {grade.label}
        </p>

        <p className="mt-1.5 text-xs text-slate-500 font-mono">
          {score} / {total} Correct Answers
        </p>

        {/* Best Score Badge */}
        <div className="flex items-center justify-center gap-2 mt-3.5">
          {isNewBest ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-800 font-mono">
              🏅 NEW PERSONAL BEST
            </span>
          ) : previousBest != null ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs text-slate-600 font-mono">
              Previous Best: {previousBest}%
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs text-slate-600 font-mono">
              First Attempt Recorded
            </span>
          )}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 text-center shadow-xs">
          <p className="text-2xl sm:text-3xl font-bold font-mono text-emerald-700">
            {score}
          </p>
          <p className="text-[10px] sm:text-xs uppercase tracking-wider font-mono text-slate-500 mt-1">
            Correct
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 text-center shadow-xs">
          <p className="text-2xl sm:text-3xl font-bold font-mono text-rose-700">
            {total - score}
          </p>
          <p className="text-[10px] sm:text-xs uppercase tracking-wider font-mono text-slate-500 mt-1">
            Incorrect
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 text-center shadow-xs">
          <p className="text-2xl sm:text-3xl font-bold font-mono text-blue-700">
            {pct}%
          </p>
          <p className="text-[10px] sm:text-xs uppercase tracking-wider font-mono text-slate-500 mt-1">
            Accuracy
          </p>
        </div>
      </div>

      {/* Progress Milestones Bar */}
      <div className="mt-4 sm:mt-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs">
        <div className="flex justify-between text-xs text-slate-500 font-mono mb-2">
          <span>PROGRESS TARGET</span>
          <span className="font-semibold text-slate-800">{score} / {total}</span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 mb-2.5">
          <div
            className={`h-full transition-all duration-1000 ${
              pct >= 75
                ? "bg-emerald-500"
                : pct >= 50
                ? "bg-amber-500"
                : "bg-rose-500"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex justify-between text-[10px] text-slate-400 font-mono">
          <span>0%</span>
          <span className="text-amber-700">50% Pass</span>
          <span className="text-emerald-700">75% Good</span>
          <span className="text-slate-700">100% Mastery</span>
        </div>
      </div>

      {/* Study Suggestions */}
      <div className="mt-4 sm:mt-5 rounded-2xl border border-blue-200 bg-blue-50/50 p-4 sm:p-5 shadow-xs">
        <SectionMarker>PERSONALIZED STUDY SUGGESTIONS</SectionMarker>

        <ul className="mt-3.5 space-y-2.5">
          {suggestions.map((s, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed font-sans"
            >
              <span className="text-blue-700 font-bold shrink-0 mt-0.5">→</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>

        {weakTopics.length > 0 && (
          <div className="mt-4 border-t border-blue-200/80 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider font-mono text-rose-700">
              ⚠️ Priority Topics for Revision:
            </p>
            <ul className="mt-2 space-y-1.5">
              {weakTopics.map((t, i) => (
                <li
                  key={i}
                  className="text-xs text-slate-600 flex items-start gap-2 font-mono"
                >
                  <span className="text-rose-600 shrink-0">•</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Question Breakdown Filter */}
      <div className="mt-4 sm:mt-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <SectionMarker>QUESTION-BY-QUESTION BREAKDOWN</SectionMarker>

          <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-1 text-xs font-mono">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-3 py-1 rounded-md transition-colors ${
                filter === "all"
                  ? "bg-white text-slate-900 font-bold shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All ({total})
            </button>
            <button
              type="button"
              onClick={() => setFilter("wrong")}
              disabled={wrongOnes.length === 0}
              className={`px-3 py-1 rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                filter === "wrong"
                  ? "bg-white text-rose-700 font-bold shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Wrong Only ({wrongOnes.length})
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {visibleAnswers.length === 0 && (
            <p className="text-center text-slate-400 text-xs sm:text-sm py-6 font-mono">
              🎉 Perfect score! No incorrect questions to review.
            </p>
          )}

          {visibleAnswers.map((a, i) => {
            const originalIndex = answers.indexOf(a) + 1;
            return (
              <div
                key={i}
                className={`rounded-xl border p-4 sm:p-5 ${
                  a.isCorrect
                    ? "border-emerald-200 bg-emerald-50/40"
                    : "border-rose-200 bg-rose-50/40"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`text-base font-bold shrink-0 mt-0.5 ${
                      a.isCorrect ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {a.isCorrect ? "✓" : "✗"}
                  </span>

                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 mb-2 leading-relaxed font-sans">
                      Q{originalIndex}. {a.question}
                    </p>

                    <p className="text-xs text-slate-500 mb-1 font-mono">
                      Your answer:{" "}
                      <span
                        className={
                          a.isCorrect ? "text-emerald-700 font-bold" : "text-rose-700 font-bold"
                        }
                      >
                        {a.selected}
                      </span>
                    </p>

                    {!a.isCorrect && (
                      <p className="text-xs text-emerald-700 mb-2 font-mono font-semibold">
                        Correct: {a.correct}
                      </p>
                    )}

                    <p className="text-xs text-slate-600 leading-relaxed mt-2 border-t border-slate-200/60 pt-2 font-sans">
                      {a.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
        {/* Primary Button: Retry Same Topic */}
        <button
          type="button"
          onClick={onRetry}
          className="group cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 sm:px-6 text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:bg-black active:scale-[0.98] w-full sm:w-auto font-mono"
        >
          <RotateCcw
            size={15}
            className="shrink-0 transition-transform duration-300 group-hover:-rotate-45"
          />
          <span>RETRY SAME TOPIC</span>
        </button>

        {/* Secondary Button: All Topics */}
        <button
          type="button"
          onClick={onHub}
          className="group cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 sm:px-6 text-xs sm:text-sm font-medium text-slate-800 transition-all duration-200 hover:bg-slate-50 active:scale-[0.98] w-full sm:w-auto font-mono"
        >
          <ArrowLeft
            size={15}
            className="shrink-0 transition-transform duration-300 group-hover:-translate-x-1"
          />
          <span>ALL TOPICS</span>
        </button>

        {/* Compact Button: Share Result */}
        <button
          type="button"
          onClick={copyResult}
          className={`group cursor-pointer inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 sm:px-5 text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.98] w-full sm:w-auto font-mono ${
            copied
              ? "border-emerald-300 bg-emerald-50 text-emerald-800"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          {copied ? (
            <Check size={15} className="shrink-0 text-emerald-700" />
          ) : (
            <Copy size={15} className="shrink-0 text-slate-400 group-hover:text-slate-700" />
          )}
          <span>{copied ? "COPIED" : "SHARE"}</span>
        </button>
      </div>

      {/* Keyboard Shortcut Hint */}
      <div className="mt-3.5 pt-3 border-t border-slate-200 flex items-center justify-center">
        <p className="text-xs text-slate-400 font-mono flex items-center justify-center gap-1.5 flex-wrap text-center">
          <span>Press</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] sm:text-[11px] text-slate-700 font-mono">
            R
          </kbd>
          <span>to retry</span>
          <span className="text-slate-300">·</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] sm:text-[11px] text-slate-700 font-mono">
            ESC
          </kbd>
          <span>or</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] sm:text-[11px] text-slate-700 font-mono">
            A
          </kbd>
          <span>for all topics</span>
          <span className="text-slate-300">·</span>
          <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] sm:text-[11px] text-slate-700 font-mono">
            S
          </kbd>
          <span>to share</span>
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   MAIN QUIZ PAGE COMPONENT
========================================================= */
export default function Quiz() {
  const { topicId: routeTopicId } = useParams();
  const [phase, setPhase] = useState("hub");
  const [topicId, setTopicId] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [bestScores, setBestScores] = useState({});
  const [isNewBest, setIsNewBest] = useState(false);
  const [previousBest, setPreviousBest] = useState(null);

  useEffect(() => {
    setBestScores(loadBestScores());
  }, []);

  useEffect(() => {
    if (routeTopicId && QUESTION_BANK[routeTopicId]) {
      setTopicId(routeTopicId);
      setAnswers([]);
      setPhase("quiz");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [routeTopicId]);

  const startQuiz = (id) => {
    setTopicId(id);
    setAnswers([]);
    setPhase("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const finishQuiz = (ans) => {
    const score = ans.filter((a) => a.isCorrect).length;
    const pct = Math.round((score / ans.length) * 100);
    const prior = bestScores[topicId] ?? null;
    const newBest = saveBestScore(topicId, pct);

    setAnswers(ans);
    setPreviousBest(prior);
    setIsNewBest(newBest);
    setBestScores(loadBestScores());
    setPhase("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const retry = () => {
    setAnswers([]);
    setIsNewBest(false);
    setPhase("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FAFAF9] text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-900">
      <GlobalQuizStyles />
      <Navbar />

      <main className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 py-8 sm:py-12 pb-32 sm:pb-40">
        {phase === "hub" && (
          <QuizHub onStart={startQuiz} bestScores={bestScores} />
        )}

        {phase === "quiz" && (
          <ActiveQuiz
            topicId={topicId}
            onFinish={finishQuiz}
            onBack={() => {
              setPhase("hub");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {phase === "results" && (
          <Results
            topicId={topicId}
            answers={answers}
            isNewBest={isNewBest}
            previousBest={previousBest}
            onRetry={retry}
            onHub={() => {
              setPhase("hub");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}
      </main>
    </div>
  );
}