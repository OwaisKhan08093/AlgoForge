// // import { useState, useEffect, useRef } from "react";
// // import Navbar from "../components/Navbar";

// // /* ─────────────────────────────────────────
// //    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// // ───────────────────────────────────────── */

// // const QUESTION_BANK = {

// //   arrays: {
// //     label: "Arrays",
// //     icon: "📦",
// //     color: "cyan",
// //     questions: [
// //       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
// //       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
// //       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
// //       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
// //       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
// //       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
// //       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
// //       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
// //       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
// //       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
// //       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
// //       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
// //       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
// //       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
// //       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
// //       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
// //       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
// //       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
// //       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
// //       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
// //     ]
// //   },

// //   sorting: {
// //     label: "Sorting",
// //     icon: "🔢",
// //     color: "yellow",
// //     questions: [
// //       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
// //       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
// //       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
// //       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
// //       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
// //       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
// //       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
// //       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
// //       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
// //       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
// //       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
// //       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
// //       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
// //       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
// //       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
// //       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
// //       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
// //       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
// //       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
// //       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
// //     ]
// //   },

// //   stackqueue: {
// //     label: "Stack & Queue",
// //     icon: "📚",
// //     color: "purple",
// //     questions: [
// //       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
// //       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
// //       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
// //       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
// //       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
// //       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
// //       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
// //       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
// //       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
// //       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
// //       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
// //       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
// //       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
// //       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
// //       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
// //       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
// //       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
// //       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
// //       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
// //       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
// //     ]
// //   },

// //   linkedlist: {
// //     label: "Linked List",
// //     icon: "🔗",
// //     color: "green",
// //     questions: [
// //       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
// //       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
// //       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
// //       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
// //       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
// //       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
// //       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
// //       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
// //       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed. This is impossible in O(1) for a singly linked list without the previous node." },
// //       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
// //       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
// //       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
// //       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
// //       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
// //       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
// //       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices — wrapping back to the first after the last." },
// //       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation. Quick Sort's partition is O(n²) on worst-case linked lists." },
// //       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
// //       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original (O(n) pass), set random pointers using original.next.random = original.random.next, then separate the lists." },
// //       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
// //     ]
// //   },

// //   trees: {
// //     label: "Trees & BST",
// //     icon: "🌳",
// //     color: "emerald",
// //     questions: [
// //       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
// //       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
// //       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
// //       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
// //       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
// //       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
// //       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST (AVL, Red-Black) keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
// //       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
// //       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
// //       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
// //       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations (single/double) restore balance after insert/delete." },
// //       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
// //       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations without strict AVL balance." },
// //       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
// //       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
// //       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
// //       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
// //       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
// //       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
// //       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
// //     ]
// //   },

// //   graphs: {
// //     label: "Graphs",
// //     icon: "🕸️",
// //     color: "orange",
// //     questions: [
// //       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
// //       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
// //       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) for vertices + O(E) for edges = O(V+E)." },
// //       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
// //       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
// //       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (checked via Union-Find) until n-1 edges added." },
// //       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut (current MST vs rest)." },
// //       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
// //       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
// //       { q: "A graph with V vertices in a tree (spanning tree) has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges (one more would create a cycle)." },
// //       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both find all SCCs in O(V+E)." },
// //       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized (inverse Ackermann function)." },
// //       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. BFS/DFS coloring runs in O(V+E)." },
// //       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
// //       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
// //       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E) — no weights needed." },
// //       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit (visits all edges exactly once, returns to start) exists iff the graph is connected and every vertex has even degree." },
// //       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
// //       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
// //       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
// //     ]
// //   },

// //   dp: {
// //     label: "Dynamic Programming",
// //     icon: "🧩",
// //     color: "pink",
// //     questions: [
// //       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
// //       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
// //       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
// //       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
// //       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
// //       { q: "Edit Distance (Levenshtein) dp[i][j] = min edits to convert X[1..i] to Y[1..j]. When X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
// //       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
// //       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
// //       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
// //       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
// //       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once (reads previous row values). Left-to-right allows reusing items (reads current row)." },
// //       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused (same length cut multiple times) = Unbounded Knapsack." },
// //       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
// //       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases, bottom), fill iteratively until reaching the final answer (top)." },
// //       { q: "Which DP pattern does the 'Partition Equal Subset Sum' problem use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
// //       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
// //       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1] (one less egg, floors below), if survives → dp[e][f-x] (same eggs, floors above). Worst case = max, minimize over all x." },
// //       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
// //       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
// //       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows (O(n) instead of O(n²)). Fibonacci needs just 2 variables (O(1) instead of O(n))." },
// //     ]
// //   },

// //   hashing: {
// //     label: "Hashing",
// //     icon: "#️⃣",
// //     color: "violet",
// //     questions: [
// //       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
// //       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
// //       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
// //       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
// //       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
// //       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash (resize) when α exceeds a threshold (e.g. 0.75)." },
// //       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
// //       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
// //       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
// //       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
// //       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n). Store visited elements in the set." },
// //       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
// //       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
// //       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
// //       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect. Hash functions must handle this." },
// //       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify character-by-character only on hash match." },
// //       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
// //       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams. O(n) time O(1) space (26 chars)." },
// //       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
// //       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray. O(1) per element." },
// //     ]
// //   },

// // };

// // const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
// //     id, label, icon, color,
// //     count: QUESTION_BANK[id].questions.length,
// // }));

// // const TIMER_SECONDS = 30;

// // const colorMap = {
// //     cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",  text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500" },
// //     yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30",text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500" },
// //     purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30",text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500" },
// //     green:   { bg: "bg-green-500/10",   border: "border-green-500/30", text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500" },
// //     emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400",btn: "bg-emerald-500", ring: "bg-emerald-500" },
// //     orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30",text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500" },
// //     pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",  text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500" },
// //     violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30",text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500" },
// // };

// // /* ─────────────────────────────────────────
// //    Hub — topic selection
// // ───────────────────────────────────────── */
// // function QuizHub({ onStart }) {
// //     return (
// //         <div className="max-w-5xl mx-auto px-8 py-16">
// //             <div className="text-center mb-14">
// //                 <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">🎯</div>
// //                 <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">AKTU &amp; GATE Focused</p>
// //                 <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
// //                 <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
// //                     20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
// //                     detailed results, and personalized study suggestions.
// //                 </p>
// //             </div>

// //             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
// //                 {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
// //                     const c = colorMap[color];
// //                     return (
// //                         <button key={id} onClick={() => onStart(id)}
// //                             className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}>
// //                             <div className="text-4xl mb-4">{icon}</div>
// //                             <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
// //                             <p className="text-slate-400 text-sm">{count} questions</p>
// //                             <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
// //                             <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
// //                                 Start Quiz
// //                                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
// //                             </div>
// //                         </button>
// //                     );
// //                 })}
// //             </div>

// //             <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
// //                 {[
// //                     { num: `${Object.keys(QUESTION_BANK).length}`, label: "Topics" },
// //                     { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`, label: "Total Questions" },
// //                     { num: "30s", label: "Per Question" },
// //                     { num: "100%", label: "GATE & AKTU Focused" },
// //                 ].map(({ num, label }) => (
// //                     <div key={label}>
// //                         <p className="text-2xl font-bold text-cyan-400">{num}</p>
// //                         <p className="text-slate-400 text-sm mt-1">{label}</p>
// //                     </div>
// //                 ))}
// //             </div>
// //         </div>
// //     );
// // }

// // /* ─────────────────────────────────────────
// //    Active Quiz
// // ───────────────────────────────────────── */
// // function ActiveQuiz({ topicId, onFinish }) {
// //     const topic = QUESTION_BANK[topicId];
// //     const questions = topic.questions;
// //     const [idx, setIdx] = useState(0);
// //     const [selected, setSelected] = useState(null);
// //     const [answers, setAnswers] = useState([]);
// //     const [timer, setTimer] = useState(TIMER_SECONDS);
// //     const [expired, setExpired] = useState(false);
// //     const timerRef = useRef(null);
// //     const c = colorMap[topic.color] || colorMap.cyan;

// //     const q = questions[idx];

// //     const startTimer = () => {
// //         clearInterval(timerRef.current);
// //         setTimer(TIMER_SECONDS);
// //         setExpired(false);
// //         timerRef.current = setInterval(() => {
// //             setTimer((t) => {
// //                 if (t <= 1) {
// //                     clearInterval(timerRef.current);
// //                     setExpired(true);
// //                     return 0;
// //                 }
// //                 return t - 1;
// //             });
// //         }, 1000);
// //     };

// //     useEffect(() => {
// //         startTimer();
// //         return () => clearInterval(timerRef.current);
// //     }, [idx]);

// //     const choose = (opt) => {
// //         if (selected || expired) return;
// //         clearInterval(timerRef.current);
// //         setSelected(opt);
// //     };

// //     const next = () => {
// //         const newAnswers = [...answers, {
// //             question: q.q,
// //             selected: selected || "⏱ Time up",
// //             correct: q.ans,
// //             explanation: q.exp,
// //             isCorrect: selected === q.ans,
// //         }];
// //         setAnswers(newAnswers);
// //         setSelected(null);
// //         setExpired(false);
// //         if (idx + 1 < questions.length) {
// //             setIdx(idx + 1);
// //         } else {
// //             onFinish(newAnswers);
// //         }
// //     };

// //     const timerPct = (timer / TIMER_SECONDS) * 100;
// //     const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
// //     const answered = selected || expired;

// //     return (
// //         <div className="max-w-3xl mx-auto px-8 py-12">
// //             {/* Header */}
// //             <div className="flex items-center justify-between mb-6">
// //                 <div>
// //                     <span className="text-2xl mr-2">{topic.icon}</span>
// //                     <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
// //                 </div>
// //                 <div className="text-slate-400 text-sm font-mono">
// //                     {idx + 1} / {questions.length}
// //                 </div>
// //             </div>

// //             {/* Progress bar */}
// //             <div className="bg-slate-800 rounded-full h-2 mb-6">
// //                 <div className={`${c.ring} h-2 rounded-full transition-all duration-300`}
// //                     style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
// //             </div>

// //             {/* Timer */}
// //             <div className="flex items-center gap-3 mb-6">
// //                 <div className="flex-1 bg-slate-800 rounded-full h-3">
// //                     <div className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
// //                         style={{ width: `${timerPct}%` }} />
// //                 </div>
// //                 <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
// //                     {timer}s
// //                 </span>
// //             </div>

// //             {/* Question */}
// //             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
// //                 <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
// //                 <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
// //             </div>

// //             {/* Options */}
// //             <div className="grid gap-3 mb-6">
// //                 {q.opts.map((opt, i) => {
// //                     let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
// //                     if (answered) {
// //                         if (opt === q.ans) style = "bg-green-500/20 border-green-500 text-green-300";
// //                         else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
// //                         else style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
// //                     }
// //                     return (
// //                         <button key={i} onClick={() => choose(opt)}
// //                             className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}>
// //                             <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
// //                             {opt}
// //                         </button>
// //                     );
// //                 })}
// //             </div>

// //             {/* Explanation */}
// //             {answered && (
// //                 <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
// //                     <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
// //                         {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
// //                         {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
// //                     </p>
// //                     <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
// //                 </div>
// //             )}

// //             {/* Next button */}
// //             {answered && (
// //                 <button onClick={next}
// //                     className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
// //                     {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
// //                 </button>
// //             )}
// //         </div>
// //     );
// // }

// // /* ─────────────────────────────────────────
// //    Results & Analysis
// // ───────────────────────────────────────── */
// // function Results({ topicId, answers, onRetry, onHub }) {
// //     const topic = QUESTION_BANK[topicId];
// //     const score = answers.filter((a) => a.isCorrect).length;
// //     const total = answers.length;
// //     const pct = Math.round((score / total) * 100);
// //     const c = colorMap[topic.color] || colorMap.cyan;

// //     const grade =
// //         pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
// //         pct >= 75 ? { label: "Excellent",    emoji: "🌟", color: "text-green-400" } :
// //         pct >= 60 ? { label: "Good",         emoji: "👍", color: "text-cyan-400" }  :
// //         pct >= 40 ? { label: "Fair",         emoji: "📖", color: "text-yellow-400" } :
// //                     { label: "Needs Work",   emoji: "💪", color: "text-red-400" };

// //     const wrongOnes = answers.filter((a) => !a.isCorrect);

// //     // Suggestions based on score
// //     const suggestions = [];
// //     if (pct < 60) {
// //         suggestions.push(`📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`);
// //         suggestions.push("📝 Focus on definitions and recurrences first before solving problems.");
// //         suggestions.push("🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.");
// //     } else if (pct < 80) {
// //         suggestions.push(`✅ Good foundation in ${topic.label}! Practice more edge cases.`);
// //         suggestions.push("📖 Review the questions you got wrong — explanations are shown below.");
// //         suggestions.push("🚀 Try LeetCode easy and medium problems on this topic.");
// //     } else {
// //         suggestions.push(`🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`);
// //         suggestions.push("⚡ Try GATE Previous Year Questions on this topic.");
// //         suggestions.push("🔗 Connect this topic to related areas for interview preparation.");
// //     }

// //     // Weak sub-topics from wrong answers
// //     const weakTopics = wrongOnes.length > 0
// //         ? wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...")
// //         : [];

// //     return (
// //         <div className="max-w-3xl mx-auto px-8 py-12">
// //             {/* Score card */}
// //             <div className="text-center mb-10">
// //                 <div className="text-6xl mb-3">{grade.emoji}</div>
// //                 <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
// //                 <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
// //                 <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
// //                 <p className="text-slate-400">{score} / {total} correct</p>
// //             </div>

// //             {/* Stats row */}
// //             <div className="grid grid-cols-3 gap-4 mb-8">
// //                 {[
// //                     { label: "Correct",   val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
// //                     { label: "Wrong",     val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600" },
// //                     { label: "Accuracy",  val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600" },
// //                 ].map(({ label, val, color, bg }) => (
// //                     <div key={label} className={`border rounded-2xl p-5 text-center ${bg}`}>
// //                         <p className={`text-3xl font-bold ${color}`}>{val}</p>
// //                         <p className="text-slate-400 text-sm mt-1">{label}</p>
// //                     </div>
// //                 ))}
// //             </div>

// //             {/* Score bar */}
// //             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
// //                 <div className="flex justify-between text-sm text-slate-400 mb-2">
// //                     <span>Score</span><span>{score}/{total}</span>
// //                 </div>
// //                 <div className="bg-slate-800 rounded-full h-4 mb-4">
// //                     <div
// //                         className={`h-4 rounded-full transition-all duration-1000 ${
// //                             pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
// //                         style={{ width: `${pct}%` }} />
// //                 </div>
// //                 <div className="flex justify-between text-xs text-slate-500">
// //                     <span>0%</span><span className="text-yellow-400">50% Pass</span><span className="text-green-400">75% Good</span><span>100%</span>
// //                 </div>
// //             </div>

// //             {/* Suggestions */}
// //             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
// //                 <h3 className="text-white font-bold mb-4 flex items-center gap-2">
// //                     <span>🎯</span> Personalized Study Suggestions
// //                 </h3>
// //                 <ul className="space-y-3">
// //                     {suggestions.map((s, i) => (
// //                         <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
// //                             <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
// //                         </li>
// //                     ))}
// //                 </ul>
// //                 {weakTopics.length > 0 && (
// //                     <div className="mt-5 pt-5 border-t border-slate-800">
// //                         <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
// //                         <ul className="space-y-2">
// //                             {weakTopics.map((t, i) => (
// //                                 <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
// //                                     <span className="text-red-400 shrink-0">•</span>{t}
// //                                 </li>
// //                             ))}
// //                         </ul>
// //                     </div>
// //                 )}
// //             </div>

// //             {/* Detailed breakdown */}
// //             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
// //                 <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
// //                 <div className="space-y-4">
// //                     {answers.map((a, i) => (
// //                         <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
// //                             <div className="flex items-start gap-3">
// //                                 <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
// //                                     {a.isCorrect ? "✓" : "✗"}
// //                                 </span>
// //                                 <div className="flex-1">
// //                                     <p className="text-white text-sm font-medium mb-2 leading-5">Q{i + 1}. {a.question}</p>
// //                                     <p className="text-xs text-slate-400 mb-1">
// //                                         Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
// //                                     </p>
// //                                     {!a.isCorrect && (
// //                                         <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>
// //                                     )}
// //                                     <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
// //                                 </div>
// //                             </div>
// //                         </div>
// //                     ))}
// //                 </div>
// //             </div>

// //             {/* Action buttons */}
// //             <div className="flex gap-4">
// //                 <button onClick={onRetry}
// //                     className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
// //                     🔁 Retry Same Topic
// //                 </button>
// //                 <button onClick={onHub}
// //                     className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all">
// //                     ← All Topics
// //                 </button>
// //             </div>
// //         </div>
// //     );
// // }

// // /* ─────────────────────────────────────────
// //    Main Quiz Page
// // ───────────────────────────────────────── */
// // export default function Quiz() {
// //     const [phase, setPhase] = useState("hub");      // "hub" | "quiz" | "results"
// //     const [topicId, setTopicId] = useState(null);
// //     const [answers, setAnswers] = useState([]);

// //     const startQuiz = (id) => {
// //         setTopicId(id);
// //         setAnswers([]);
// //         setPhase("quiz");
// //     };

// //     const finishQuiz = (ans) => {
// //         setAnswers(ans);
// //         setPhase("results");
// //     };

// //     const retry = () => {
// //         setAnswers([]);
// //         setPhase("quiz");
// //     };

// //     return (
// //         <div className="bg-slate-950 min-h-screen text-white">
// //             <Navbar />
// //             {phase === "hub"     && <QuizHub onStart={startQuiz} />}
// //             {phase === "quiz"    && <ActiveQuiz topicId={topicId} onFinish={finishQuiz} />}
// //             {phase === "results" && <Results topicId={topicId} answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
// //         </div>
// //     );
// // }




























// // import { useState, useEffect, useRef } from "react";
// // import Navbar from "../components/Navbar";

// // /* ─── ONE container used everywhere — matches Home.jsx ─── */
// // const WRAP_WIDE   = "w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12";  // hub
// // const WRAP_NARROW = "w-full max-w-3xl  mx-auto px-4 sm:px-6 lg:px-8";  // quiz & results

// // /* ─────────────────────────────────────────
// //    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// // ───────────────────────────────────────── */

// // const QUESTION_BANK = {

// //   arrays: {
// //     label: "Arrays",
// //     icon: "📦",
// //     color: "cyan",
// //     questions: [
// //       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
// //       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
// //       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
// //       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
// //       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
// //       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
// //       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
// //       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
// //       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
// //       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
// //       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
// //       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
// //       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
// //       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
// //       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
// //       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
// //       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
// //       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
// //       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
// //       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
// //     ]
// //   },

// //   sorting: {
// //     label: "Sorting",
// //     icon: "🔢",
// //     color: "yellow",
// //     questions: [
// //       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
// //       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
// //       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
// //       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
// //       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
// //       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
// //       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
// //       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
// //       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
// //       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
// //       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
// //       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
// //       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
// //       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
// //       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
// //       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
// //       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
// //       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
// //       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
// //       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
// //     ]
// //   },

// //   stackqueue: {
// //     label: "Stack & Queue",
// //     icon: "📚",
// //     color: "purple",
// //     questions: [
// //       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
// //       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
// //       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
// //       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
// //       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
// //       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
// //       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
// //       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
// //       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
// //       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
// //       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
// //       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
// //       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
// //       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
// //       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
// //       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
// //       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
// //       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
// //       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
// //       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
// //     ]
// //   },

// //   linkedlist: {
// //     label: "Linked List",
// //     icon: "🔗",
// //     color: "green",
// //     questions: [
// //       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
// //       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
// //       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
// //       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
// //       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
// //       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
// //       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
// //       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
// //       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed." },
// //       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
// //       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
// //       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
// //       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
// //       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
// //       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
// //       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices." },
// //       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation." },
// //       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
// //       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original, set random pointers using original.next.random = original.random.next, then separate the lists." },
// //       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
// //     ]
// //   },

// //   trees: {
// //     label: "Trees & BST",
// //     icon: "🌳",
// //     color: "emerald",
// //     questions: [
// //       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
// //       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
// //       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
// //       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
// //       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
// //       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
// //       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
// //       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
// //       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
// //       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
// //       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations restore balance after insert/delete." },
// //       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
// //       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations." },
// //       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
// //       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
// //       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
// //       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
// //       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
// //       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
// //       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
// //     ]
// //   },

// //   graphs: {
// //     label: "Graphs",
// //     icon: "🕸️",
// //     color: "orange",
// //     questions: [
// //       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
// //       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
// //       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) + O(E) = O(V+E)." },
// //       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
// //       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
// //       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (Union-Find) until n-1 edges added." },
// //       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut." },
// //       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
// //       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
// //       { q: "A graph with V vertices in a spanning tree has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges." },
// //       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both O(V+E)." },
// //       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized." },
// //       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. Runs in O(V+E)." },
// //       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
// //       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
// //       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E)." },
// //       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit exists iff the graph is connected and every vertex has even degree." },
// //       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
// //       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
// //       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
// //     ]
// //   },

// //   dp: {
// //     label: "Dynamic Programming",
// //     icon: "🧩",
// //     color: "pink",
// //     questions: [
// //       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
// //       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
// //       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
// //       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
// //       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
// //       { q: "Edit Distance dp[i][j] when X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
// //       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
// //       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
// //       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
// //       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
// //       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once. Left-to-right allows reusing items." },
// //       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused = Unbounded Knapsack." },
// //       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
// //       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases), fill iteratively until reaching the final answer." },
// //       { q: "Which DP pattern does 'Partition Equal Subset Sum' use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
// //       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
// //       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1], if survives → dp[e][f-x]. Worst case = max, minimize over all x." },
// //       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
// //       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
// //       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows. Fibonacci needs just 2 variables (O(1) instead of O(n))." },
// //     ]
// //   },

// //   hashing: {
// //     label: "Hashing",
// //     icon: "#️⃣",
// //     color: "violet",
// //     questions: [
// //       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
// //       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
// //       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
// //       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
// //       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
// //       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash when α exceeds a threshold (e.g. 0.75)." },
// //       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
// //       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
// //       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
// //       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
// //       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n)." },
// //       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
// //       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
// //       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
// //       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect." },
// //       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify on hash match." },
// //       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
// //       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams." },
// //       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
// //       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray." },
// //     ]
// //   },

// // };

// // const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
// //   id, label, icon, color,
// //   count: QUESTION_BANK[id].questions.length,
// // }));

// // const TIMER_SECONDS = 30;

// // const colorMap = {
// //   cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",   text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500"    },
// //   yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30", text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500"  },
// //   purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30", text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500"  },
// //   green:   { bg: "bg-green-500/10",   border: "border-green-500/30",  text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500"   },
// //   emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400", btn: "bg-emerald-500", ring: "bg-emerald-500" },
// //   orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30", text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500"  },
// //   pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",   text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500"    },
// //   violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30", text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500"  },
// // };

// // /* ─────────────────────────────────────────
// //    Hub — topic selection
// // ───────────────────────────────────────── */
// // function QuizHub({ onStart }) {
// //   return (
// //     /* ✅ FIXED: was max-w-5xl px-8 */
// //     <div className={`${WRAP_WIDE} py-16`}>
// //       <div className="text-center mb-14">
// //         <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">
// //           🎯
// //         </div>
// //         <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">
// //           AKTU &amp; GATE Focused
// //         </p>
// //         <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
// //         <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
// //           20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
// //           detailed results, and personalized study suggestions.
// //         </p>
// //       </div>

// //       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
// //         {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
// //           const c = colorMap[color];
// //           return (
// //             <button
// //               key={id}
// //               onClick={() => onStart(id)}
// //               className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}
// //             >
// //               <div className="text-4xl mb-4">{icon}</div>
// //               <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
// //               <p className="text-slate-400 text-sm">{count} questions</p>
// //               <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
// //               <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
// //                 Start Quiz
// //                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
// //                   <path d="M5 12h14M12 5l7 7-7 7" />
// //                 </svg>
// //               </div>
// //             </button>
// //           );
// //         })}
// //       </div>

// //       <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
// //         {[
// //           { num: `${Object.keys(QUESTION_BANK).length}`,                                                        label: "Topics"              },
// //           { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`,                label: "Total Questions"     },
// //           { num: "30s",                                                                                          label: "Per Question"        },
// //           { num: "100%",                                                                                         label: "GATE & AKTU Focused" },
// //         ].map(({ num, label }) => (
// //           <div key={label}>
// //             <p className="text-2xl font-bold text-cyan-400">{num}</p>
// //             <p className="text-slate-400 text-sm mt-1">{label}</p>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // /* ─────────────────────────────────────────
// //    Active Quiz
// // ───────────────────────────────────────── */
// // function ActiveQuiz({ topicId, onFinish }) {
// //   const topic     = QUESTION_BANK[topicId];
// //   const questions = topic.questions;
// //   const [idx,      setIdx]      = useState(0);
// //   const [selected, setSelected] = useState(null);
// //   const [answers,  setAnswers]  = useState([]);
// //   const [timer,    setTimer]    = useState(TIMER_SECONDS);
// //   const [expired,  setExpired]  = useState(false);
// //   const timerRef = useRef(null);
// //   const c = colorMap[topic.color] || colorMap.cyan;
// //   const q = questions[idx];

// //   const startTimer = () => {
// //     clearInterval(timerRef.current);
// //     setTimer(TIMER_SECONDS);
// //     setExpired(false);
// //     timerRef.current = setInterval(() => {
// //       setTimer((t) => {
// //         if (t <= 1) { clearInterval(timerRef.current); setExpired(true); return 0; }
// //         return t - 1;
// //       });
// //     }, 1000);
// //   };

// //   useEffect(() => { startTimer(); return () => clearInterval(timerRef.current); }, [idx]);

// //   const choose = (opt) => {
// //     if (selected || expired) return;
// //     clearInterval(timerRef.current);
// //     setSelected(opt);
// //   };

// //   const next = () => {
// //     const newAnswers = [...answers, {
// //       question:    q.q,
// //       selected:    selected || "⏱ Time up",
// //       correct:     q.ans,
// //       explanation: q.exp,
// //       isCorrect:   selected === q.ans,
// //     }];
// //     setAnswers(newAnswers);
// //     setSelected(null);
// //     setExpired(false);
// //     if (idx + 1 < questions.length) { setIdx(idx + 1); }
// //     else                             { onFinish(newAnswers); }
// //   };

// //   const timerPct   = (timer / TIMER_SECONDS) * 100;
// //   const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
// //   const answered   = selected || expired;

// //   return (
// //     /* ✅ FIXED: was max-w-3xl px-8 */
// //     <div className={`${WRAP_NARROW} py-12`}>
// //       {/* Header */}
// //       <div className="flex items-center justify-between mb-6">
// //         <div>
// //           <span className="text-2xl mr-2">{topic.icon}</span>
// //           <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
// //         </div>
// //         <div className="text-slate-400 text-sm font-mono">{idx + 1} / {questions.length}</div>
// //       </div>

// //       {/* Progress bar */}
// //       <div className="bg-slate-800 rounded-full h-2 mb-6">
// //         <div
// //           className={`${c.ring} h-2 rounded-full transition-all duration-300`}
// //           style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
// //         />
// //       </div>

// //       {/* Timer */}
// //       <div className="flex items-center gap-3 mb-6">
// //         <div className="flex-1 bg-slate-800 rounded-full h-3">
// //           <div
// //             className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
// //             style={{ width: `${timerPct}%` }}
// //           />
// //         </div>
// //         <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
// //           {timer}s
// //         </span>
// //       </div>

// //       {/* Question */}
// //       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
// //         <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
// //         <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
// //       </div>

// //       {/* Options */}
// //       <div className="grid gap-3 mb-6">
// //         {q.opts.map((opt, i) => {
// //           let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
// //           if (answered) {
// //             if (opt === q.ans)      style = "bg-green-500/20 border-green-500 text-green-300";
// //             else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
// //             else                    style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
// //           }
// //           return (
// //             <button
// //               key={i}
// //               onClick={() => choose(opt)}
// //               className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}
// //             >
// //               <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
// //               {opt}
// //             </button>
// //           );
// //         })}
// //       </div>

// //       {/* Explanation */}
// //       {answered && (
// //         <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
// //           <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
// //             {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
// //             {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
// //           </p>
// //           <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
// //         </div>
// //       )}

// //       {/* Next */}
// //       {answered && (
// //         <button
// //           onClick={next}
// //           className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
// //         >
// //           {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
// //         </button>
// //       )}
// //     </div>
// //   );
// // }

// // /* ─────────────────────────────────────────
// //    Results & Analysis
// // ───────────────────────────────────────── */
// // function Results({ topicId, answers, onRetry, onHub }) {
// //   const topic = QUESTION_BANK[topicId];
// //   const score = answers.filter((a) => a.isCorrect).length;
// //   const total = answers.length;
// //   const pct   = Math.round((score / total) * 100);
// //   const c     = colorMap[topic.color] || colorMap.cyan;

// //   const grade =
// //     pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
// //     pct >= 75 ? { label: "Excellent",   emoji: "🌟", color: "text-green-400"  } :
// //     pct >= 60 ? { label: "Good",        emoji: "👍", color: "text-cyan-400"   } :
// //     pct >= 40 ? { label: "Fair",        emoji: "📖", color: "text-yellow-400" } :
// //                 { label: "Needs Work",  emoji: "💪", color: "text-red-400"    };

// //   const wrongOnes  = answers.filter((a) => !a.isCorrect);
// //   const suggestions =
// //     pct < 60 ? [
// //       `📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`,
// //       "📝 Focus on definitions and recurrences first before solving problems.",
// //       "🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.",
// //     ] : pct < 80 ? [
// //       `✅ Good foundation in ${topic.label}! Practice more edge cases.`,
// //       "📖 Review the questions you got wrong — explanations are shown below.",
// //       "🚀 Try LeetCode easy and medium problems on this topic.",
// //     ] : [
// //       `🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`,
// //       "⚡ Try GATE Previous Year Questions on this topic.",
// //       "🔗 Connect this topic to related areas for interview preparation.",
// //     ];

// //   const weakTopics = wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...");

// //   return (
// //     /* ✅ FIXED: was max-w-3xl px-8 */
// //     <div className={`${WRAP_NARROW} py-12`}>
// //       {/* Score card */}
// //       <div className="text-center mb-10">
// //         <div className="text-6xl mb-3">{grade.emoji}</div>
// //         <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
// //         <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
// //         <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
// //         <p className="text-slate-400">{score} / {total} correct</p>
// //       </div>

// //       {/* Stats */}
// //       <div className="grid grid-cols-3 gap-4 mb-8">
// //         {[
// //           { label: "Correct",  val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
// //           { label: "Wrong",    val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600"     },
// //           { label: "Accuracy", val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600"   },
// //         ].map(({ label, val, color, bg }) => (
// //           <div key={label} className={`border rounded-2xl p-5 text-center ${bg}`}>
// //             <p className={`text-3xl font-bold ${color}`}>{val}</p>
// //             <p className="text-slate-400 text-sm mt-1">{label}</p>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Score bar */}
// //       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
// //         <div className="flex justify-between text-sm text-slate-400 mb-2">
// //           <span>Score</span><span>{score}/{total}</span>
// //         </div>
// //         <div className="bg-slate-800 rounded-full h-4 mb-4">
// //           <div
// //             className={`h-4 rounded-full transition-all duration-1000 ${pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
// //             style={{ width: `${pct}%` }}
// //           />
// //         </div>
// //         <div className="flex justify-between text-xs text-slate-500">
// //           <span>0%</span>
// //           <span className="text-yellow-400">50% Pass</span>
// //           <span className="text-green-400">75% Good</span>
// //           <span>100%</span>
// //         </div>
// //       </div>

// //       {/* Suggestions */}
// //       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
// //         <h3 className="text-white font-bold mb-4 flex items-center gap-2">
// //           <span>🎯</span> Personalized Study Suggestions
// //         </h3>
// //         <ul className="space-y-3">
// //           {suggestions.map((s, i) => (
// //             <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
// //               <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
// //             </li>
// //           ))}
// //         </ul>
// //         {weakTopics.length > 0 && (
// //           <div className="mt-5 pt-5 border-t border-slate-800">
// //             <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
// //             <ul className="space-y-2">
// //               {weakTopics.map((t, i) => (
// //                 <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
// //                   <span className="text-red-400 shrink-0">•</span>{t}
// //                 </li>
// //               ))}
// //             </ul>
// //           </div>
// //         )}
// //       </div>

// //       {/* Breakdown */}
// //       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
// //         <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
// //         <div className="space-y-4">
// //           {answers.map((a, i) => (
// //             <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
// //               <div className="flex items-start gap-3">
// //                 <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
// //                   {a.isCorrect ? "✓" : "✗"}
// //                 </span>
// //                 <div className="flex-1">
// //                   <p className="text-white text-sm font-medium mb-2 leading-5">Q{i + 1}. {a.question}</p>
// //                   <p className="text-xs text-slate-400 mb-1">
// //                     Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
// //                   </p>
// //                   {!a.isCorrect && <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>}
// //                   <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Actions */}
// //       <div className="flex gap-4">
// //         <button
// //           onClick={onRetry}
// //           className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
// //         >
// //           🔁 Retry Same Topic
// //         </button>
// //         <button
// //           onClick={onHub}
// //           className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all"
// //         >
// //           ← All Topics
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// // /* ─────────────────────────────────────────
// //    Main Quiz Page
// // ───────────────────────────────────────── */
// // export default function Quiz() {
// //   const [phase,   setPhase]   = useState("hub");
// //   const [topicId, setTopicId] = useState(null);
// //   const [answers, setAnswers] = useState([]);

// //   const startQuiz  = (id)  => { setTopicId(id); setAnswers([]); setPhase("quiz"); };
// //   const finishQuiz = (ans) => { setAnswers(ans); setPhase("results"); };
// //   const retry      = ()    => { setAnswers([]); setPhase("quiz"); };

// //   return (
// //     <div className="bg-slate-950 min-h-screen text-white">
// //       <Navbar />
// //       {phase === "hub"     && <QuizHub   onStart={startQuiz} />}
// //       {phase === "quiz"    && <ActiveQuiz topicId={topicId}  onFinish={finishQuiz} />}
// //       {phase === "results" && <Results   topicId={topicId}  answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
// //     </div>
// //   );
// // }


// import { useState, useEffect, useRef } from "react";
// import Navbar from "../components/Navbar";

// /* ─── Containers — matches Home.jsx rhythm ─── */
// const WRAP_WIDE   = "w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12";  // hub & results
// const WRAP_NARROW = "w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-12";  // active quiz

// /* ─────────────────────────────────────────
//    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// ───────────────────────────────────────── */

// const QUESTION_BANK = {

//   arrays: {
//     label: "Arrays",
//     icon: "📦",
//     color: "cyan",
//     questions: [
//       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
//       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
//       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
//       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
//       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
//       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
//       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
//       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
//       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
//       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
//       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
//       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
//       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
//       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
//       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
//       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
//       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
//       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
//       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
//       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
//     ]
//   },

//   sorting: {
//     label: "Sorting",
//     icon: "🔢",
//     color: "yellow",
//     questions: [
//       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
//       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
//       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
//       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
//       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
//       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
//       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
//       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
//       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
//       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
//       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
//       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
//       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
//       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
//       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
//       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
//       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
//       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
//       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
//       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
//     ]
//   },

//   stackqueue: {
//     label: "Stack & Queue",
//     icon: "📚",
//     color: "purple",
//     questions: [
//       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
//       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
//       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
//       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
//       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
//       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
//       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
//       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
//       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
//       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
//       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
//       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
//       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
//       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
//       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
//       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
//       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
//       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
//       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
//       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
//     ]
//   },

//   linkedlist: {
//     label: "Linked List",
//     icon: "🔗",
//     color: "green",
//     questions: [
//       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
//       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
//       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
//       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
//       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
//       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
//       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
//       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
//       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed." },
//       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
//       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
//       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
//       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
//       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
//       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
//       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices." },
//       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation." },
//       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
//       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original, set random pointers using original.next.random = original.random.next, then separate the lists." },
//       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
//     ]
//   },

//   trees: {
//     label: "Trees & BST",
//     icon: "🌳",
//     color: "emerald",
//     questions: [
//       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
//       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
//       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
//       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
//       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
//       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
//       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
//       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
//       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
//       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
//       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations restore balance after insert/delete." },
//       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
//       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations." },
//       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
//       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
//       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
//       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
//       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
//       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
//       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
//     ]
//   },

//   graphs: {
//     label: "Graphs",
//     icon: "🕸️",
//     color: "orange",
//     questions: [
//       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
//       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
//       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) + O(E) = O(V+E)." },
//       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
//       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
//       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (Union-Find) until n-1 edges added." },
//       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut." },
//       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
//       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
//       { q: "A graph with V vertices in a spanning tree has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges." },
//       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both O(V+E)." },
//       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized." },
//       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. Runs in O(V+E)." },
//       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
//       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
//       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E)." },
//       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit exists iff the graph is connected and every vertex has even degree." },
//       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
//       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
//       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
//     ]
//   },

//   dp: {
//     label: "Dynamic Programming",
//     icon: "🧩",
//     color: "pink",
//     questions: [
//       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
//       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
//       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
//       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
//       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
//       { q: "Edit Distance dp[i][j] when X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
//       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
//       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
//       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
//       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
//       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once. Left-to-right allows reusing items." },
//       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused = Unbounded Knapsack." },
//       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
//       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases), fill iteratively until reaching the final answer." },
//       { q: "Which DP pattern does 'Partition Equal Subset Sum' use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
//       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
//       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1], if survives → dp[e][f-x]. Worst case = max, minimize over all x." },
//       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
//       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
//       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows. Fibonacci needs just 2 variables (O(1) instead of O(n))." },
//     ]
//   },

//   hashing: {
//     label: "Hashing",
//     icon: "#️⃣",
//     color: "violet",
//     questions: [
//       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
//       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
//       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
//       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
//       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
//       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash when α exceeds a threshold (e.g. 0.75)." },
//       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
//       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
//       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
//       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
//       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n)." },
//       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
//       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
//       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
//       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect." },
//       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify on hash match." },
//       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
//       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams." },
//       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
//       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray." },
//     ]
//   },

// };

// const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
//   id, label, icon, color,
//   count: QUESTION_BANK[id].questions.length,
// }));

// const TIMER_SECONDS = 30;

// const colorMap = {
//   cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",   text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500"    },
//   yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30", text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500"  },
//   purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30", text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500"  },
//   green:   { bg: "bg-green-500/10",   border: "border-green-500/30",  text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500"   },
//   emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400", btn: "bg-emerald-500", ring: "bg-emerald-500" },
//   orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30", text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500"  },
//   pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",   text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500"    },
//   violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30", text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500"  },
// };

// /* ─────────────────────────────────────────
//    Hub — topic selection
// ───────────────────────────────────────── */
// function QuizHub({ onStart }) {
//   return (
//     /* ✅ FIXED: was max-w-5xl px-8 */
//     <div className={`${WRAP_WIDE} py-16`}>
//       <div className="text-center mb-14">
//         <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">
//           🎯
//         </div>
//         <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">
//           AKTU &amp; GATE Focused
//         </p>
//         <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
//         <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
//           20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
//           detailed results, and personalized study suggestions.
//         </p>
//       </div>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
//           const c = colorMap[color];
//           return (
//             <button
//               key={id}
//               onClick={() => onStart(id)}
//               className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}
//             >
//               <div className="text-4xl mb-4">{icon}</div>
//               <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
//               <p className="text-slate-400 text-sm">{count} questions</p>
//               <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
//               <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
//                 Start Quiz
//                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//                   <path d="M5 12h14M12 5l7 7-7 7" />
//                 </svg>
//               </div>
//             </button>
//           );
//         })}
//       </div>

//       <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
//         {[
//           { num: `${Object.keys(QUESTION_BANK).length}`,                                                        label: "Topics"              },
//           { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`,                label: "Total Questions"     },
//           { num: "30s",                                                                                          label: "Per Question"        },
//           { num: "100%",                                                                                         label: "GATE & AKTU Focused" },
//         ].map(({ num, label }) => (
//           <div key={label}>
//             <p className="text-2xl font-bold text-cyan-400">{num}</p>
//             <p className="text-slate-400 text-sm mt-1">{label}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Active Quiz
// ───────────────────────────────────────── */
// function ActiveQuiz({ topicId, onFinish }) {
//   const topic     = QUESTION_BANK[topicId];
//   const questions = topic.questions;
//   const [idx,      setIdx]      = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [answers,  setAnswers]  = useState([]);
//   const [timer,    setTimer]    = useState(TIMER_SECONDS);
//   const [expired,  setExpired]  = useState(false);
//   const timerRef = useRef(null);
//   const c = colorMap[topic.color] || colorMap.cyan;
//   const q = questions[idx];

//   const startTimer = () => {
//     clearInterval(timerRef.current);
//     setTimer(TIMER_SECONDS);
//     setExpired(false);
//     timerRef.current = setInterval(() => {
//       setTimer((t) => {
//         if (t <= 1) { clearInterval(timerRef.current); setExpired(true); return 0; }
//         return t - 1;
//       });
//     }, 1000);
//   };

//   useEffect(() => { startTimer(); return () => clearInterval(timerRef.current); }, [idx]);

//   const choose = (opt) => {
//     if (selected || expired) return;
//     clearInterval(timerRef.current);
//     setSelected(opt);
//   };

//   const next = () => {
//     const newAnswers = [...answers, {
//       question:    q.q,
//       selected:    selected || "⏱ Time up",
//       correct:     q.ans,
//       explanation: q.exp,
//       isCorrect:   selected === q.ans,
//     }];
//     setAnswers(newAnswers);
//     setSelected(null);
//     setExpired(false);
//     if (idx + 1 < questions.length) { setIdx(idx + 1); }
//     else                             { onFinish(newAnswers); }
//   };

//   const timerPct   = (timer / TIMER_SECONDS) * 100;
//   const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
//   const answered   = selected || expired;

//   return (
//     <div className={`${WRAP_NARROW} py-12`}>
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <span className="text-2xl mr-2">{topic.icon}</span>
//           <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
//         </div>
//         <div className="text-slate-400 text-sm font-mono">{idx + 1} / {questions.length}</div>
//       </div>

//       {/* Progress bar */}
//       <div className="bg-slate-800 rounded-full h-2 mb-6">
//         <div
//           className={`${c.ring} h-2 rounded-full transition-all duration-300`}
//           style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
//         />
//       </div>

//       {/* Timer */}
//       <div className="flex items-center gap-3 mb-6">
//         <div className="flex-1 bg-slate-800 rounded-full h-3">
//           <div
//             className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
//             style={{ width: `${timerPct}%` }}
//           />
//         </div>
//         <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
//           {timer}s
//         </span>
//       </div>

//       {/* Question */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
//         <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
//         <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
//       </div>

//       {/* Options — 2 columns on wide screens */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-6">
//         {q.opts.map((opt, i) => {
//           let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
//           if (answered) {
//             if (opt === q.ans)      style = "bg-green-500/20 border-green-500 text-green-300";
//             else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
//             else                    style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
//           }
//           return (
//             <button
//               key={i}
//               onClick={() => choose(opt)}
//               className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}
//             >
//               <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
//               {opt}
//             </button>
//           );
//         })}
//       </div>

//       {/* Explanation */}
//       {answered && (
//         <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
//           <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
//             {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
//             {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
//           </p>
//           <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
//         </div>
//       )}

//       {/* Next */}
//       {answered && (
//         <button
//           onClick={next}
//           className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
//         >
//           {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
//         </button>
//       )}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Results & Analysis
// ───────────────────────────────────────── */
// function Results({ topicId, answers, onRetry, onHub }) {
//   const topic = QUESTION_BANK[topicId];
//   const score = answers.filter((a) => a.isCorrect).length;
//   const total = answers.length;
//   const pct   = Math.round((score / total) * 100);
//   const c     = colorMap[topic.color] || colorMap.cyan;

//   const grade =
//     pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
//     pct >= 75 ? { label: "Excellent",   emoji: "🌟", color: "text-green-400"  } :
//     pct >= 60 ? { label: "Good",        emoji: "👍", color: "text-cyan-400"   } :
//     pct >= 40 ? { label: "Fair",        emoji: "📖", color: "text-yellow-400" } :
//                 { label: "Needs Work",  emoji: "💪", color: "text-red-400"    };

//   const wrongOnes  = answers.filter((a) => !a.isCorrect);
//   const suggestions =
//     pct < 60 ? [
//       `📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`,
//       "📝 Focus on definitions and recurrences first before solving problems.",
//       "🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.",
//     ] : pct < 80 ? [
//       `✅ Good foundation in ${topic.label}! Practice more edge cases.`,
//       "📖 Review the questions you got wrong — explanations are shown below.",
//       "🚀 Try LeetCode easy and medium problems on this topic.",
//     ] : [
//       `🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`,
//       "⚡ Try GATE Previous Year Questions on this topic.",
//       "🔗 Connect this topic to related areas for interview preparation.",
//     ];

//   const weakTopics = wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...");

//   return (
//     <div className={`${WRAP_WIDE} py-12`}>
//       {/* Score card */}
//       <div className="text-center mb-10">
//         <div className="text-6xl mb-3">{grade.emoji}</div>
//         <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
//         <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
//         <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
//         <p className="text-slate-400">{score} / {total} correct</p>
//       </div>

//       {/* Two-column layout on large screens */}
//       <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-6 items-start">

//         {/* ── LEFT COLUMN: score + stats + suggestions ── */}
//         <div className="space-y-5">

//           {/* Stats */}
//           <div className="grid grid-cols-3 gap-3">
//             {[
//               { label: "Correct",  val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
//               { label: "Wrong",    val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600"     },
//               { label: "Accuracy", val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600"   },
//             ].map(({ label, val, color, bg }) => (
//               <div key={label} className={`border rounded-2xl p-4 text-center ${bg}`}>
//                 <p className={`text-2xl font-bold ${color}`}>{val}</p>
//                 <p className="text-slate-400 text-xs mt-1">{label}</p>
//               </div>
//             ))}
//           </div>

//           {/* Score bar */}
//           <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
//             <div className="flex justify-between text-sm text-slate-400 mb-2">
//               <span>Score</span><span>{score}/{total}</span>
//             </div>
//             <div className="bg-slate-800 rounded-full h-4 mb-3">
//               <div
//                 className={`h-4 rounded-full transition-all duration-1000 ${pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
//                 style={{ width: `${pct}%` }}
//               />
//             </div>
//             <div className="flex justify-between text-xs text-slate-500">
//               <span>0%</span>
//               <span className="text-yellow-400">50%</span>
//               <span className="text-green-400">75%</span>
//               <span>100%</span>
//             </div>
//           </div>

//           {/* Suggestions */}
//           <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
//             <h3 className="text-white font-bold mb-4 flex items-center gap-2">
//               <span>🎯</span> Study Suggestions
//             </h3>
//             <ul className="space-y-3">
//               {suggestions.map((s, i) => (
//                 <li key={i} className="flex items-start gap-2 text-sm text-slate-300 leading-6">
//                   <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
//                 </li>
//               ))}
//             </ul>
//             {weakTopics.length > 0 && (
//               <div className="mt-4 pt-4 border-t border-slate-800">
//                 <p className="text-red-400 text-xs font-bold mb-2">⚠ Weak areas:</p>
//                 <ul className="space-y-1.5">
//                   {weakTopics.map((t, i) => (
//                     <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
//                       <span className="text-red-400 shrink-0">•</span>{t}
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             )}
//           </div>

//           {/* Actions */}
//           <div className="flex gap-3">
//             <button
//               onClick={onRetry}
//               className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90 text-sm`}
//             >
//               🔁 Retry
//             </button>
//             <button
//               onClick={onHub}
//               className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all text-sm"
//             >
//               ← All Topics
//             </button>
//           </div>
//         </div>

//         {/* ── RIGHT COLUMN: question-by-question breakdown ── */}
//         <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
//           <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
//           <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
//             {answers.map((a, i) => (
//               <div
//                 key={i}
//                 className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}
//               >
//                 <div className="flex items-start gap-3">
//                   <span className={`text-base shrink-0 mt-0.5 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
//                     {a.isCorrect ? "✓" : "✗"}
//                   </span>
//                   <div className="flex-1">
//                     <p className="text-white text-sm font-medium mb-1.5 leading-5">Q{i + 1}. {a.question}</p>
//                     <p className="text-xs text-slate-400 mb-0.5">
//                       Your answer:{" "}
//                       <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
//                     </p>
//                     {!a.isCorrect && (
//                       <p className="text-xs text-green-400 mb-1">Correct: {a.correct}</p>
//                     )}
//                     <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>{/* end two-column grid */}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Main Quiz Page
// ───────────────────────────────────────── */
// export default function Quiz() {
//   const [phase,   setPhase]   = useState("hub");
//   const [topicId, setTopicId] = useState(null);
//   const [answers, setAnswers] = useState([]);

//   const startQuiz  = (id)  => { setTopicId(id); setAnswers([]); setPhase("quiz"); };
//   const finishQuiz = (ans) => { setAnswers(ans); setPhase("results"); };
//   const retry      = ()    => { setAnswers([]); setPhase("quiz"); };

//   return (
//     <div className="bg-slate-950 min-h-screen text-white">
//       <Navbar />
//       {phase === "hub"     && <QuizHub   onStart={startQuiz} />}
//       {phase === "quiz"    && <ActiveQuiz topicId={topicId}  onFinish={finishQuiz} />}
//       {phase === "results" && <Results   topicId={topicId}  answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
//     </div>
//   );
// }












































// import { useState, useEffect, useRef } from "react";
// import Navbar from "../components/Navbar";

// /* ─────────────────────────────────────────
//    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// ───────────────────────────────────────── */

// const QUESTION_BANK = {

//   arrays: {
//     label: "Arrays",
//     icon: "📦",
//     color: "cyan",
//     questions: [
//       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
//       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
//       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
//       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
//       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
//       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
//       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
//       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
//       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
//       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
//       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
//       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
//       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
//       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
//       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
//       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
//       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
//       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
//       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
//       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
//     ]
//   },

//   sorting: {
//     label: "Sorting",
//     icon: "🔢",
//     color: "yellow",
//     questions: [
//       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
//       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
//       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
//       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
//       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
//       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
//       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
//       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
//       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
//       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
//       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
//       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
//       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
//       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
//       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
//       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
//       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
//       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
//       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
//       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
//     ]
//   },

//   stackqueue: {
//     label: "Stack & Queue",
//     icon: "📚",
//     color: "purple",
//     questions: [
//       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
//       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
//       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
//       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
//       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
//       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
//       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
//       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
//       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
//       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
//       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
//       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
//       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
//       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
//       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
//       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
//       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
//       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
//       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
//       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
//     ]
//   },

//   linkedlist: {
//     label: "Linked List",
//     icon: "🔗",
//     color: "green",
//     questions: [
//       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
//       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
//       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
//       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
//       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
//       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
//       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
//       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
//       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed. This is impossible in O(1) for a singly linked list without the previous node." },
//       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
//       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
//       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
//       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
//       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
//       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
//       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices — wrapping back to the first after the last." },
//       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation. Quick Sort's partition is O(n²) on worst-case linked lists." },
//       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
//       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original (O(n) pass), set random pointers using original.next.random = original.random.next, then separate the lists." },
//       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
//     ]
//   },

//   trees: {
//     label: "Trees & BST",
//     icon: "🌳",
//     color: "emerald",
//     questions: [
//       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
//       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
//       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
//       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
//       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
//       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
//       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST (AVL, Red-Black) keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
//       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
//       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
//       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
//       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations (single/double) restore balance after insert/delete." },
//       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
//       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations without strict AVL balance." },
//       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
//       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
//       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
//       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
//       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
//       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
//       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
//     ]
//   },

//   graphs: {
//     label: "Graphs",
//     icon: "🕸️",
//     color: "orange",
//     questions: [
//       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
//       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
//       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) for vertices + O(E) for edges = O(V+E)." },
//       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
//       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
//       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (checked via Union-Find) until n-1 edges added." },
//       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut (current MST vs rest)." },
//       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
//       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
//       { q: "A graph with V vertices in a tree (spanning tree) has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges (one more would create a cycle)." },
//       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both find all SCCs in O(V+E)." },
//       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized (inverse Ackermann function)." },
//       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. BFS/DFS coloring runs in O(V+E)." },
//       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
//       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
//       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E) — no weights needed." },
//       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit (visits all edges exactly once, returns to start) exists iff the graph is connected and every vertex has even degree." },
//       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
//       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
//       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
//     ]
//   },

//   dp: {
//     label: "Dynamic Programming",
//     icon: "🧩",
//     color: "pink",
//     questions: [
//       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
//       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
//       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
//       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
//       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
//       { q: "Edit Distance (Levenshtein) dp[i][j] = min edits to convert X[1..i] to Y[1..j]. When X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
//       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
//       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
//       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
//       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
//       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once (reads previous row values). Left-to-right allows reusing items (reads current row)." },
//       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused (same length cut multiple times) = Unbounded Knapsack." },
//       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
//       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases, bottom), fill iteratively until reaching the final answer (top)." },
//       { q: "Which DP pattern does the 'Partition Equal Subset Sum' problem use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
//       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
//       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1] (one less egg, floors below), if survives → dp[e][f-x] (same eggs, floors above). Worst case = max, minimize over all x." },
//       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
//       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
//       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows (O(n) instead of O(n²)). Fibonacci needs just 2 variables (O(1) instead of O(n))." },
//     ]
//   },

//   hashing: {
//     label: "Hashing",
//     icon: "#️⃣",
//     color: "violet",
//     questions: [
//       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
//       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
//       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
//       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
//       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
//       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash (resize) when α exceeds a threshold (e.g. 0.75)." },
//       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
//       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
//       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
//       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
//       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n). Store visited elements in the set." },
//       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
//       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
//       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
//       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect. Hash functions must handle this." },
//       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify character-by-character only on hash match." },
//       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
//       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams. O(n) time O(1) space (26 chars)." },
//       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
//       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray. O(1) per element." },
//     ]
//   },

// };

// const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
//     id, label, icon, color,
//     count: QUESTION_BANK[id].questions.length,
// }));

// const TIMER_SECONDS = 30;

// const colorMap = {
//     cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",  text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500" },
//     yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30",text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500" },
//     purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30",text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500" },
//     green:   { bg: "bg-green-500/10",   border: "border-green-500/30", text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500" },
//     emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400",btn: "bg-emerald-500", ring: "bg-emerald-500" },
//     orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30",text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500" },
//     pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",  text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500" },
//     violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30",text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500" },
// };

// /* ─────────────────────────────────────────
//    Hub — topic selection
// ───────────────────────────────────────── */
// function QuizHub({ onStart }) {
//     return (
//         <div className="max-w-5xl mx-auto px-8 py-16">
//             <div className="text-center mb-14">
//                 <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">🎯</div>
//                 <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">AKTU &amp; GATE Focused</p>
//                 <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
//                 <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
//                     20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
//                     detailed results, and personalized study suggestions.
//                 </p>
//             </div>

//             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                 {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
//                     const c = colorMap[color];
//                     return (
//                         <button key={id} onClick={() => onStart(id)}
//                             className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}>
//                             <div className="text-4xl mb-4">{icon}</div>
//                             <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
//                             <p className="text-slate-400 text-sm">{count} questions</p>
//                             <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
//                             <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
//                                 Start Quiz
//                                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
//                             </div>
//                         </button>
//                     );
//                 })}
//             </div>

//             <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
//                 {[
//                     { num: `${Object.keys(QUESTION_BANK).length}`, label: "Topics" },
//                     { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`, label: "Total Questions" },
//                     { num: "30s", label: "Per Question" },
//                     { num: "100%", label: "GATE & AKTU Focused" },
//                 ].map(({ num, label }) => (
//                     <div key={label}>
//                         <p className="text-2xl font-bold text-cyan-400">{num}</p>
//                         <p className="text-slate-400 text-sm mt-1">{label}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Active Quiz
// ───────────────────────────────────────── */
// function ActiveQuiz({ topicId, onFinish }) {
//     const topic = QUESTION_BANK[topicId];
//     const questions = topic.questions;
//     const [idx, setIdx] = useState(0);
//     const [selected, setSelected] = useState(null);
//     const [answers, setAnswers] = useState([]);
//     const [timer, setTimer] = useState(TIMER_SECONDS);
//     const [expired, setExpired] = useState(false);
//     const timerRef = useRef(null);
//     const c = colorMap[topic.color] || colorMap.cyan;

//     const q = questions[idx];

//     const startTimer = () => {
//         clearInterval(timerRef.current);
//         setTimer(TIMER_SECONDS);
//         setExpired(false);
//         timerRef.current = setInterval(() => {
//             setTimer((t) => {
//                 if (t <= 1) {
//                     clearInterval(timerRef.current);
//                     setExpired(true);
//                     return 0;
//                 }
//                 return t - 1;
//             });
//         }, 1000);
//     };

//     useEffect(() => {
//         startTimer();
//         return () => clearInterval(timerRef.current);
//     }, [idx]);

//     const choose = (opt) => {
//         if (selected || expired) return;
//         clearInterval(timerRef.current);
//         setSelected(opt);
//     };

//     const next = () => {
//         const newAnswers = [...answers, {
//             question: q.q,
//             selected: selected || "⏱ Time up",
//             correct: q.ans,
//             explanation: q.exp,
//             isCorrect: selected === q.ans,
//         }];
//         setAnswers(newAnswers);
//         setSelected(null);
//         setExpired(false);
//         if (idx + 1 < questions.length) {
//             setIdx(idx + 1);
//         } else {
//             onFinish(newAnswers);
//         }
//     };

//     const timerPct = (timer / TIMER_SECONDS) * 100;
//     const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
//     const answered = selected || expired;

//     return (
//         <div className="max-w-3xl mx-auto px-8 py-12">
//             {/* Header */}
//             <div className="flex items-center justify-between mb-6">
//                 <div>
//                     <span className="text-2xl mr-2">{topic.icon}</span>
//                     <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
//                 </div>
//                 <div className="text-slate-400 text-sm font-mono">
//                     {idx + 1} / {questions.length}
//                 </div>
//             </div>

//             {/* Progress bar */}
//             <div className="bg-slate-800 rounded-full h-2 mb-6">
//                 <div className={`${c.ring} h-2 rounded-full transition-all duration-300`}
//                     style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
//             </div>

//             {/* Timer */}
//             <div className="flex items-center gap-3 mb-6">
//                 <div className="flex-1 bg-slate-800 rounded-full h-3">
//                     <div className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
//                         style={{ width: `${timerPct}%` }} />
//                 </div>
//                 <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
//                     {timer}s
//                 </span>
//             </div>

//             {/* Question */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
//                 <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
//                 <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
//             </div>

//             {/* Options */}
//             <div className="grid gap-3 mb-6">
//                 {q.opts.map((opt, i) => {
//                     let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
//                     if (answered) {
//                         if (opt === q.ans) style = "bg-green-500/20 border-green-500 text-green-300";
//                         else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
//                         else style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
//                     }
//                     return (
//                         <button key={i} onClick={() => choose(opt)}
//                             className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}>
//                             <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
//                             {opt}
//                         </button>
//                     );
//                 })}
//             </div>

//             {/* Explanation */}
//             {answered && (
//                 <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
//                     <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
//                         {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
//                         {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
//                     </p>
//                     <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
//                 </div>
//             )}

//             {/* Next button */}
//             {answered && (
//                 <button onClick={next}
//                     className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
//                     {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
//                 </button>
//             )}
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Results & Analysis
// ───────────────────────────────────────── */
// function Results({ topicId, answers, onRetry, onHub }) {
//     const topic = QUESTION_BANK[topicId];
//     const score = answers.filter((a) => a.isCorrect).length;
//     const total = answers.length;
//     const pct = Math.round((score / total) * 100);
//     const c = colorMap[topic.color] || colorMap.cyan;

//     const grade =
//         pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
//         pct >= 75 ? { label: "Excellent",    emoji: "🌟", color: "text-green-400" } :
//         pct >= 60 ? { label: "Good",         emoji: "👍", color: "text-cyan-400" }  :
//         pct >= 40 ? { label: "Fair",         emoji: "📖", color: "text-yellow-400" } :
//                     { label: "Needs Work",   emoji: "💪", color: "text-red-400" };

//     const wrongOnes = answers.filter((a) => !a.isCorrect);

//     // Suggestions based on score
//     const suggestions = [];
//     if (pct < 60) {
//         suggestions.push(`📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`);
//         suggestions.push("📝 Focus on definitions and recurrences first before solving problems.");
//         suggestions.push("🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.");
//     } else if (pct < 80) {
//         suggestions.push(`✅ Good foundation in ${topic.label}! Practice more edge cases.`);
//         suggestions.push("📖 Review the questions you got wrong — explanations are shown below.");
//         suggestions.push("🚀 Try LeetCode easy and medium problems on this topic.");
//     } else {
//         suggestions.push(`🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`);
//         suggestions.push("⚡ Try GATE Previous Year Questions on this topic.");
//         suggestions.push("🔗 Connect this topic to related areas for interview preparation.");
//     }

//     // Weak sub-topics from wrong answers
//     const weakTopics = wrongOnes.length > 0
//         ? wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...")
//         : [];

//     return (
//         <div className="max-w-3xl mx-auto px-8 py-12">
//             {/* Score card */}
//             <div className="text-center mb-10">
//                 <div className="text-6xl mb-3">{grade.emoji}</div>
//                 <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
//                 <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
//                 <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
//                 <p className="text-slate-400">{score} / {total} correct</p>
//             </div>

//             {/* Stats row */}
//             <div className="grid grid-cols-3 gap-4 mb-8">
//                 {[
//                     { label: "Correct",   val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
//                     { label: "Wrong",     val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600" },
//                     { label: "Accuracy",  val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600" },
//                 ].map(({ label, val, color, bg }) => (
//                     <div key={label} className={`border rounded-2xl p-5 text-center ${bg}`}>
//                         <p className={`text-3xl font-bold ${color}`}>{val}</p>
//                         <p className="text-slate-400 text-sm mt-1">{label}</p>
//                     </div>
//                 ))}
//             </div>

//             {/* Score bar */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//                 <div className="flex justify-between text-sm text-slate-400 mb-2">
//                     <span>Score</span><span>{score}/{total}</span>
//                 </div>
//                 <div className="bg-slate-800 rounded-full h-4 mb-4">
//                     <div
//                         className={`h-4 rounded-full transition-all duration-1000 ${
//                             pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
//                         style={{ width: `${pct}%` }} />
//                 </div>
//                 <div className="flex justify-between text-xs text-slate-500">
//                     <span>0%</span><span className="text-yellow-400">50% Pass</span><span className="text-green-400">75% Good</span><span>100%</span>
//                 </div>
//             </div>

//             {/* Suggestions */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//                 <h3 className="text-white font-bold mb-4 flex items-center gap-2">
//                     <span>🎯</span> Personalized Study Suggestions
//                 </h3>
//                 <ul className="space-y-3">
//                     {suggestions.map((s, i) => (
//                         <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
//                             <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
//                         </li>
//                     ))}
//                 </ul>
//                 {weakTopics.length > 0 && (
//                     <div className="mt-5 pt-5 border-t border-slate-800">
//                         <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
//                         <ul className="space-y-2">
//                             {weakTopics.map((t, i) => (
//                                 <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
//                                     <span className="text-red-400 shrink-0">•</span>{t}
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>
//                 )}
//             </div>

//             {/* Detailed breakdown */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
//                 <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
//                 <div className="space-y-4">
//                     {answers.map((a, i) => (
//                         <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
//                             <div className="flex items-start gap-3">
//                                 <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
//                                     {a.isCorrect ? "✓" : "✗"}
//                                 </span>
//                                 <div className="flex-1">
//                                     <p className="text-white text-sm font-medium mb-2 leading-5">Q{i + 1}. {a.question}</p>
//                                     <p className="text-xs text-slate-400 mb-1">
//                                         Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
//                                     </p>
//                                     {!a.isCorrect && (
//                                         <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>
//                                     )}
//                                     <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* Action buttons */}
//             <div className="flex gap-4">
//                 <button onClick={onRetry}
//                     className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
//                     🔁 Retry Same Topic
//                 </button>
//                 <button onClick={onHub}
//                     className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all">
//                     ← All Topics
//                 </button>
//             </div>
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Main Quiz Page
// ───────────────────────────────────────── */
// export default function Quiz() {
//     const [phase, setPhase] = useState("hub");      // "hub" | "quiz" | "results"
//     const [topicId, setTopicId] = useState(null);
//     const [answers, setAnswers] = useState([]);

//     const startQuiz = (id) => {
//         setTopicId(id);
//         setAnswers([]);
//         setPhase("quiz");
//     };

//     const finishQuiz = (ans) => {
//         setAnswers(ans);
//         setPhase("results");
//     };

//     const retry = () => {
//         setAnswers([]);
//         setPhase("quiz");
//     };

//     return (
//         <div className="bg-slate-950 min-h-screen text-white">
//             <Navbar />
//             {phase === "hub"     && <QuizHub onStart={startQuiz} />}
//             {phase === "quiz"    && <ActiveQuiz topicId={topicId} onFinish={finishQuiz} />}
//             {phase === "results" && <Results topicId={topicId} answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
//         </div>
//     );
// }




























// import { useState, useEffect, useRef } from "react";
// import Navbar from "../components/Navbar";

// /* ─── ONE container used everywhere — matches Home.jsx ─── */
// const WRAP_WIDE   = "w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12";  // hub
// const WRAP_NARROW = "w-full max-w-3xl  mx-auto px-4 sm:px-6 lg:px-8";  // quiz & results

// /* ─────────────────────────────────────────
//    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// ───────────────────────────────────────── */

// const QUESTION_BANK = {

//   arrays: {
//     label: "Arrays",
//     icon: "📦",
//     color: "cyan",
//     questions: [
//       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
//       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
//       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
//       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
//       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
//       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
//       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
//       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
//       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
//       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
//       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
//       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
//       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
//       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
//       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
//       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
//       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
//       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
//       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
//       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
//     ]
//   },

//   sorting: {
//     label: "Sorting",
//     icon: "🔢",
//     color: "yellow",
//     questions: [
//       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
//       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
//       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
//       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
//       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
//       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
//       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
//       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
//       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
//       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
//       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
//       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
//       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
//       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
//       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
//       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
//       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
//       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
//       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
//       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
//     ]
//   },

//   stackqueue: {
//     label: "Stack & Queue",
//     icon: "📚",
//     color: "purple",
//     questions: [
//       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
//       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
//       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
//       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
//       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
//       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
//       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
//       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
//       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
//       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
//       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
//       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
//       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
//       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
//       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
//       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
//       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
//       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
//       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
//       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
//     ]
//   },

//   linkedlist: {
//     label: "Linked List",
//     icon: "🔗",
//     color: "green",
//     questions: [
//       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
//       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
//       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
//       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
//       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
//       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
//       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
//       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
//       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed." },
//       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
//       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
//       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
//       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
//       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
//       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
//       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices." },
//       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation." },
//       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
//       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original, set random pointers using original.next.random = original.random.next, then separate the lists." },
//       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
//     ]
//   },

//   trees: {
//     label: "Trees & BST",
//     icon: "🌳",
//     color: "emerald",
//     questions: [
//       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
//       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
//       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
//       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
//       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
//       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
//       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
//       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
//       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
//       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
//       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations restore balance after insert/delete." },
//       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
//       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations." },
//       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
//       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
//       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
//       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
//       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
//       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
//       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
//     ]
//   },

//   graphs: {
//     label: "Graphs",
//     icon: "🕸️",
//     color: "orange",
//     questions: [
//       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
//       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
//       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) + O(E) = O(V+E)." },
//       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
//       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
//       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (Union-Find) until n-1 edges added." },
//       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut." },
//       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
//       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
//       { q: "A graph with V vertices in a spanning tree has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges." },
//       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both O(V+E)." },
//       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized." },
//       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. Runs in O(V+E)." },
//       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
//       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
//       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E)." },
//       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit exists iff the graph is connected and every vertex has even degree." },
//       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
//       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
//       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
//     ]
//   },

//   dp: {
//     label: "Dynamic Programming",
//     icon: "🧩",
//     color: "pink",
//     questions: [
//       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
//       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
//       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
//       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
//       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
//       { q: "Edit Distance dp[i][j] when X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
//       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
//       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
//       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
//       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
//       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once. Left-to-right allows reusing items." },
//       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused = Unbounded Knapsack." },
//       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
//       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases), fill iteratively until reaching the final answer." },
//       { q: "Which DP pattern does 'Partition Equal Subset Sum' use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
//       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
//       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1], if survives → dp[e][f-x]. Worst case = max, minimize over all x." },
//       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
//       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
//       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows. Fibonacci needs just 2 variables (O(1) instead of O(n))." },
//     ]
//   },

//   hashing: {
//     label: "Hashing",
//     icon: "#️⃣",
//     color: "violet",
//     questions: [
//       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
//       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
//       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
//       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
//       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
//       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash when α exceeds a threshold (e.g. 0.75)." },
//       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
//       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
//       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
//       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
//       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n)." },
//       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
//       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
//       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
//       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect." },
//       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify on hash match." },
//       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
//       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams." },
//       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
//       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray." },
//     ]
//   },

// };

// const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
//   id, label, icon, color,
//   count: QUESTION_BANK[id].questions.length,
// }));

// const TIMER_SECONDS = 30;

// const colorMap = {
//   cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",   text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500"    },
//   yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30", text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500"  },
//   purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30", text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500"  },
//   green:   { bg: "bg-green-500/10",   border: "border-green-500/30",  text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500"   },
//   emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400", btn: "bg-emerald-500", ring: "bg-emerald-500" },
//   orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30", text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500"  },
//   pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",   text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500"    },
//   violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30", text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500"  },
// };

// /* ─────────────────────────────────────────
//    Hub — topic selection
// ───────────────────────────────────────── */
// function QuizHub({ onStart }) {
//   return (
//     /* ✅ FIXED: was max-w-5xl px-8 */
//     <div className={`${WRAP_WIDE} py-16`}>
//       <div className="text-center mb-14">
//         <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">
//           🎯
//         </div>
//         <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">
//           AKTU &amp; GATE Focused
//         </p>
//         <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
//         <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
//           20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
//           detailed results, and personalized study suggestions.
//         </p>
//       </div>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
//           const c = colorMap[color];
//           return (
//             <button
//               key={id}
//               onClick={() => onStart(id)}
//               className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}
//             >
//               <div className="text-4xl mb-4">{icon}</div>
//               <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
//               <p className="text-slate-400 text-sm">{count} questions</p>
//               <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
//               <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
//                 Start Quiz
//                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//                   <path d="M5 12h14M12 5l7 7-7 7" />
//                 </svg>
//               </div>
//             </button>
//           );
//         })}
//       </div>

//       <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
//         {[
//           { num: `${Object.keys(QUESTION_BANK).length}`,                                                        label: "Topics"              },
//           { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`,                label: "Total Questions"     },
//           { num: "30s",                                                                                          label: "Per Question"        },
//           { num: "100%",                                                                                         label: "GATE & AKTU Focused" },
//         ].map(({ num, label }) => (
//           <div key={label}>
//             <p className="text-2xl font-bold text-cyan-400">{num}</p>
//             <p className="text-slate-400 text-sm mt-1">{label}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Active Quiz
// ───────────────────────────────────────── */
// function ActiveQuiz({ topicId, onFinish }) {
//   const topic     = QUESTION_BANK[topicId];
//   const questions = topic.questions;
//   const [idx,      setIdx]      = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [answers,  setAnswers]  = useState([]);
//   const [timer,    setTimer]    = useState(TIMER_SECONDS);
//   const [expired,  setExpired]  = useState(false);
//   const timerRef = useRef(null);
//   const c = colorMap[topic.color] || colorMap.cyan;
//   const q = questions[idx];

//   const startTimer = () => {
//     clearInterval(timerRef.current);
//     setTimer(TIMER_SECONDS);
//     setExpired(false);
//     timerRef.current = setInterval(() => {
//       setTimer((t) => {
//         if (t <= 1) { clearInterval(timerRef.current); setExpired(true); return 0; }
//         return t - 1;
//       });
//     }, 1000);
//   };

//   useEffect(() => { startTimer(); return () => clearInterval(timerRef.current); }, [idx]);

//   const choose = (opt) => {
//     if (selected || expired) return;
//     clearInterval(timerRef.current);
//     setSelected(opt);
//   };

//   const next = () => {
//     const newAnswers = [...answers, {
//       question:    q.q,
//       selected:    selected || "⏱ Time up",
//       correct:     q.ans,
//       explanation: q.exp,
//       isCorrect:   selected === q.ans,
//     }];
//     setAnswers(newAnswers);
//     setSelected(null);
//     setExpired(false);
//     if (idx + 1 < questions.length) { setIdx(idx + 1); }
//     else                             { onFinish(newAnswers); }
//   };

//   const timerPct   = (timer / TIMER_SECONDS) * 100;
//   const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
//   const answered   = selected || expired;

//   return (
//     /* ✅ FIXED: was max-w-3xl px-8 */
//     <div className={`${WRAP_NARROW} py-12`}>
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <span className="text-2xl mr-2">{topic.icon}</span>
//           <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
//         </div>
//         <div className="text-slate-400 text-sm font-mono">{idx + 1} / {questions.length}</div>
//       </div>

//       {/* Progress bar */}
//       <div className="bg-slate-800 rounded-full h-2 mb-6">
//         <div
//           className={`${c.ring} h-2 rounded-full transition-all duration-300`}
//           style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
//         />
//       </div>

//       {/* Timer */}
//       <div className="flex items-center gap-3 mb-6">
//         <div className="flex-1 bg-slate-800 rounded-full h-3">
//           <div
//             className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
//             style={{ width: `${timerPct}%` }}
//           />
//         </div>
//         <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
//           {timer}s
//         </span>
//       </div>

//       {/* Question */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
//         <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
//         <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
//       </div>

//       {/* Options */}
//       <div className="grid gap-3 mb-6">
//         {q.opts.map((opt, i) => {
//           let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
//           if (answered) {
//             if (opt === q.ans)      style = "bg-green-500/20 border-green-500 text-green-300";
//             else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
//             else                    style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
//           }
//           return (
//             <button
//               key={i}
//               onClick={() => choose(opt)}
//               className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}
//             >
//               <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
//               {opt}
//             </button>
//           );
//         })}
//       </div>

//       {/* Explanation */}
//       {answered && (
//         <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
//           <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
//             {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
//             {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
//           </p>
//           <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
//         </div>
//       )}

//       {/* Next */}
//       {answered && (
//         <button
//           onClick={next}
//           className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
//         >
//           {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
//         </button>
//       )}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Results & Analysis
// ───────────────────────────────────────── */
// function Results({ topicId, answers, onRetry, onHub }) {
//   const topic = QUESTION_BANK[topicId];
//   const score = answers.filter((a) => a.isCorrect).length;
//   const total = answers.length;
//   const pct   = Math.round((score / total) * 100);
//   const c     = colorMap[topic.color] || colorMap.cyan;

//   const grade =
//     pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
//     pct >= 75 ? { label: "Excellent",   emoji: "🌟", color: "text-green-400"  } :
//     pct >= 60 ? { label: "Good",        emoji: "👍", color: "text-cyan-400"   } :
//     pct >= 40 ? { label: "Fair",        emoji: "📖", color: "text-yellow-400" } :
//                 { label: "Needs Work",  emoji: "💪", color: "text-red-400"    };

//   const wrongOnes  = answers.filter((a) => !a.isCorrect);
//   const suggestions =
//     pct < 60 ? [
//       `📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`,
//       "📝 Focus on definitions and recurrences first before solving problems.",
//       "🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.",
//     ] : pct < 80 ? [
//       `✅ Good foundation in ${topic.label}! Practice more edge cases.`,
//       "📖 Review the questions you got wrong — explanations are shown below.",
//       "🚀 Try LeetCode easy and medium problems on this topic.",
//     ] : [
//       `🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`,
//       "⚡ Try GATE Previous Year Questions on this topic.",
//       "🔗 Connect this topic to related areas for interview preparation.",
//     ];

//   const weakTopics = wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...");

//   return (
//     /* ✅ FIXED: was max-w-3xl px-8 */
//     <div className={`${WRAP_NARROW} py-12`}>
//       {/* Score card */}
//       <div className="text-center mb-10">
//         <div className="text-6xl mb-3">{grade.emoji}</div>
//         <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
//         <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
//         <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
//         <p className="text-slate-400">{score} / {total} correct</p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-3 gap-4 mb-8">
//         {[
//           { label: "Correct",  val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
//           { label: "Wrong",    val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600"     },
//           { label: "Accuracy", val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600"   },
//         ].map(({ label, val, color, bg }) => (
//           <div key={label} className={`border rounded-2xl p-5 text-center ${bg}`}>
//             <p className={`text-3xl font-bold ${color}`}>{val}</p>
//             <p className="text-slate-400 text-sm mt-1">{label}</p>
//           </div>
//         ))}
//       </div>

//       {/* Score bar */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//         <div className="flex justify-between text-sm text-slate-400 mb-2">
//           <span>Score</span><span>{score}/{total}</span>
//         </div>
//         <div className="bg-slate-800 rounded-full h-4 mb-4">
//           <div
//             className={`h-4 rounded-full transition-all duration-1000 ${pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
//             style={{ width: `${pct}%` }}
//           />
//         </div>
//         <div className="flex justify-between text-xs text-slate-500">
//           <span>0%</span>
//           <span className="text-yellow-400">50% Pass</span>
//           <span className="text-green-400">75% Good</span>
//           <span>100%</span>
//         </div>
//       </div>

//       {/* Suggestions */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//         <h3 className="text-white font-bold mb-4 flex items-center gap-2">
//           <span>🎯</span> Personalized Study Suggestions
//         </h3>
//         <ul className="space-y-3">
//           {suggestions.map((s, i) => (
//             <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
//               <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
//             </li>
//           ))}
//         </ul>
//         {weakTopics.length > 0 && (
//           <div className="mt-5 pt-5 border-t border-slate-800">
//             <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
//             <ul className="space-y-2">
//               {weakTopics.map((t, i) => (
//                 <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
//                   <span className="text-red-400 shrink-0">•</span>{t}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>

//       {/* Breakdown */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
//         <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
//         <div className="space-y-4">
//           {answers.map((a, i) => (
//             <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
//               <div className="flex items-start gap-3">
//                 <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
//                   {a.isCorrect ? "✓" : "✗"}
//                 </span>
//                 <div className="flex-1">
//                   <p className="text-white text-sm font-medium mb-2 leading-5">Q{i + 1}. {a.question}</p>
//                   <p className="text-xs text-slate-400 mb-1">
//                     Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
//                   </p>
//                   {!a.isCorrect && <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>}
//                   <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="flex gap-4">
//         <button
//           onClick={onRetry}
//           className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
//         >
//           🔁 Retry Same Topic
//         </button>
//         <button
//           onClick={onHub}
//           className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all"
//         >
//           ← All Topics
//         </button>
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Main Quiz Page
// ───────────────────────────────────────── */
// export default function Quiz() {
//   const [phase,   setPhase]   = useState("hub");
//   const [topicId, setTopicId] = useState(null);
//   const [answers, setAnswers] = useState([]);

//   const startQuiz  = (id)  => { setTopicId(id); setAnswers([]); setPhase("quiz"); };
//   const finishQuiz = (ans) => { setAnswers(ans); setPhase("results"); };
//   const retry      = ()    => { setAnswers([]); setPhase("quiz"); };

//   return (
//     <div className="bg-slate-950 min-h-screen text-white">
//       <Navbar />
//       {phase === "hub"     && <QuizHub   onStart={startQuiz} />}
//       {phase === "quiz"    && <ActiveQuiz topicId={topicId}  onFinish={finishQuiz} />}
//       {phase === "results" && <Results   topicId={topicId}  answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
//     </div>
//   );
// }









// import { useState, useEffect, useRef } from "react";
// import Navbar from "../components/Navbar";

// /* ─────────────────────────────────────────
//    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// ───────────────────────────────────────── */

// const QUESTION_BANK = {

//   arrays: {
//     label: "Arrays",
//     icon: "📦",
//     color: "cyan",
//     questions: [
//       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
//       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
//       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
//       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
//       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
//       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
//       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
//       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
//       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
//       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
//       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
//       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
//       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
//       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
//       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
//       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
//       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
//       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
//       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
//       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
//     ]
//   },

//   sorting: {
//     label: "Sorting",
//     icon: "🔢",
//     color: "yellow",
//     questions: [
//       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
//       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
//       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
//       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
//       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
//       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
//       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
//       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
//       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
//       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
//       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
//       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
//       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
//       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
//       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
//       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
//       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
//       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
//       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
//       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
//     ]
//   },

//   stackqueue: {
//     label: "Stack & Queue",
//     icon: "📚",
//     color: "purple",
//     questions: [
//       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
//       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
//       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
//       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
//       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
//       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
//       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
//       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
//       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
//       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
//       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
//       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
//       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
//       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
//       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
//       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
//       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
//       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
//       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
//       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
//     ]
//   },

//   linkedlist: {
//     label: "Linked List",
//     icon: "🔗",
//     color: "green",
//     questions: [
//       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
//       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
//       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
//       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
//       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
//       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
//       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
//       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
//       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed. This is impossible in O(1) for a singly linked list without the previous node." },
//       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
//       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
//       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
//       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
//       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
//       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
//       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices — wrapping back to the first after the last." },
//       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation. Quick Sort's partition is O(n²) on worst-case linked lists." },
//       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
//       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original (O(n) pass), set random pointers using original.next.random = original.random.next, then separate the lists." },
//       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
//     ]
//   },

//   trees: {
//     label: "Trees & BST",
//     icon: "🌳",
//     color: "emerald",
//     questions: [
//       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
//       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
//       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
//       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
//       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
//       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
//       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST (AVL, Red-Black) keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
//       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
//       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
//       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
//       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations (single/double) restore balance after insert/delete." },
//       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
//       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations without strict AVL balance." },
//       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
//       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
//       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
//       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
//       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
//       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
//       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
//     ]
//   },

//   graphs: {
//     label: "Graphs",
//     icon: "🕸️",
//     color: "orange",
//     questions: [
//       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
//       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
//       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) for vertices + O(E) for edges = O(V+E)." },
//       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
//       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
//       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (checked via Union-Find) until n-1 edges added." },
//       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut (current MST vs rest)." },
//       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
//       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
//       { q: "A graph with V vertices in a tree (spanning tree) has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges (one more would create a cycle)." },
//       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both find all SCCs in O(V+E)." },
//       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized (inverse Ackermann function)." },
//       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. BFS/DFS coloring runs in O(V+E)." },
//       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
//       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
//       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E) — no weights needed." },
//       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit (visits all edges exactly once, returns to start) exists iff the graph is connected and every vertex has even degree." },
//       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
//       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
//       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
//     ]
//   },

//   dp: {
//     label: "Dynamic Programming",
//     icon: "🧩",
//     color: "pink",
//     questions: [
//       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
//       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
//       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
//       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
//       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
//       { q: "Edit Distance (Levenshtein) dp[i][j] = min edits to convert X[1..i] to Y[1..j]. When X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
//       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
//       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
//       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
//       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
//       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once (reads previous row values). Left-to-right allows reusing items (reads current row)." },
//       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused (same length cut multiple times) = Unbounded Knapsack." },
//       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
//       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases, bottom), fill iteratively until reaching the final answer (top)." },
//       { q: "Which DP pattern does the 'Partition Equal Subset Sum' problem use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
//       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
//       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1] (one less egg, floors below), if survives → dp[e][f-x] (same eggs, floors above). Worst case = max, minimize over all x." },
//       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
//       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
//       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows (O(n) instead of O(n²)). Fibonacci needs just 2 variables (O(1) instead of O(n))." },
//     ]
//   },

//   hashing: {
//     label: "Hashing",
//     icon: "#️⃣",
//     color: "violet",
//     questions: [
//       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
//       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
//       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
//       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
//       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
//       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash (resize) when α exceeds a threshold (e.g. 0.75)." },
//       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
//       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
//       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
//       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
//       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n). Store visited elements in the set." },
//       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
//       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
//       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
//       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect. Hash functions must handle this." },
//       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify character-by-character only on hash match." },
//       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
//       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams. O(n) time O(1) space (26 chars)." },
//       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
//       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray. O(1) per element." },
//     ]
//   },

// };

// const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
//     id, label, icon, color,
//     count: QUESTION_BANK[id].questions.length,
// }));

// const TIMER_SECONDS = 30;

// const colorMap = {
//     cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",  text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500" },
//     yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30",text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500" },
//     purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30",text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500" },
//     green:   { bg: "bg-green-500/10",   border: "border-green-500/30", text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500" },
//     emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400",btn: "bg-emerald-500", ring: "bg-emerald-500" },
//     orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30",text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500" },
//     pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",  text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500" },
//     violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30",text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500" },
// };

// /* ─────────────────────────────────────────
//    Hub — topic selection
// ───────────────────────────────────────── */
// function QuizHub({ onStart }) {
//     return (
//         <div className="max-w-5xl mx-auto px-8 py-16">
//             <div className="text-center mb-14">
//                 <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">🎯</div>
//                 <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">AKTU &amp; GATE Focused</p>
//                 <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
//                 <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
//                     20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
//                     detailed results, and personalized study suggestions.
//                 </p>
//             </div>

//             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                 {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
//                     const c = colorMap[color];
//                     return (
//                         <button key={id} onClick={() => onStart(id)}
//                             className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}>
//                             <div className="text-4xl mb-4">{icon}</div>
//                             <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
//                             <p className="text-slate-400 text-sm">{count} questions</p>
//                             <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
//                             <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
//                                 Start Quiz
//                                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
//                             </div>
//                         </button>
//                     );
//                 })}
//             </div>

//             <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
//                 {[
//                     { num: `${Object.keys(QUESTION_BANK).length}`, label: "Topics" },
//                     { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`, label: "Total Questions" },
//                     { num: "30s", label: "Per Question" },
//                     { num: "100%", label: "GATE & AKTU Focused" },
//                 ].map(({ num, label }) => (
//                     <div key={label}>
//                         <p className="text-2xl font-bold text-cyan-400">{num}</p>
//                         <p className="text-slate-400 text-sm mt-1">{label}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Active Quiz
// ───────────────────────────────────────── */
// function ActiveQuiz({ topicId, onFinish }) {
//     const topic = QUESTION_BANK[topicId];
//     const questions = topic.questions;
//     const [idx, setIdx] = useState(0);
//     const [selected, setSelected] = useState(null);
//     const [answers, setAnswers] = useState([]);
//     const [timer, setTimer] = useState(TIMER_SECONDS);
//     const [expired, setExpired] = useState(false);
//     const timerRef = useRef(null);
//     const c = colorMap[topic.color] || colorMap.cyan;

//     const q = questions[idx];

//     const startTimer = () => {
//         clearInterval(timerRef.current);
//         setTimer(TIMER_SECONDS);
//         setExpired(false);
//         timerRef.current = setInterval(() => {
//             setTimer((t) => {
//                 if (t <= 1) {
//                     clearInterval(timerRef.current);
//                     setExpired(true);
//                     return 0;
//                 }
//                 return t - 1;
//             });
//         }, 1000);
//     };

//     useEffect(() => {
//         startTimer();
//         return () => clearInterval(timerRef.current);
//     }, [idx]);

//     const choose = (opt) => {
//         if (selected || expired) return;
//         clearInterval(timerRef.current);
//         setSelected(opt);
//     };

//     const next = () => {
//         const newAnswers = [...answers, {
//             question: q.q,
//             selected: selected || "⏱ Time up",
//             correct: q.ans,
//             explanation: q.exp,
//             isCorrect: selected === q.ans,
//         }];
//         setAnswers(newAnswers);
//         setSelected(null);
//         setExpired(false);
//         if (idx + 1 < questions.length) {
//             setIdx(idx + 1);
//         } else {
//             onFinish(newAnswers);
//         }
//     };

//     const timerPct = (timer / TIMER_SECONDS) * 100;
//     const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
//     const answered = selected || expired;

//     return (
//         <div className="max-w-3xl mx-auto px-8 py-12">
//             {/* Header */}
//             <div className="flex items-center justify-between mb-6">
//                 <div>
//                     <span className="text-2xl mr-2">{topic.icon}</span>
//                     <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
//                 </div>
//                 <div className="text-slate-400 text-sm font-mono">
//                     {idx + 1} / {questions.length}
//                 </div>
//             </div>

//             {/* Progress bar */}
//             <div className="bg-slate-800 rounded-full h-2 mb-6">
//                 <div className={`${c.ring} h-2 rounded-full transition-all duration-300`}
//                     style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
//             </div>

//             {/* Timer */}
//             <div className="flex items-center gap-3 mb-6">
//                 <div className="flex-1 bg-slate-800 rounded-full h-3">
//                     <div className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
//                         style={{ width: `${timerPct}%` }} />
//                 </div>
//                 <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
//                     {timer}s
//                 </span>
//             </div>

//             {/* Question */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
//                 <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
//                 <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
//             </div>

//             {/* Options */}
//             <div className="grid gap-3 mb-6">
//                 {q.opts.map((opt, i) => {
//                     let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
//                     if (answered) {
//                         if (opt === q.ans) style = "bg-green-500/20 border-green-500 text-green-300";
//                         else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
//                         else style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
//                     }
//                     return (
//                         <button key={i} onClick={() => choose(opt)}
//                             className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}>
//                             <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
//                             {opt}
//                         </button>
//                     );
//                 })}
//             </div>

//             {/* Explanation */}
//             {answered && (
//                 <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
//                     <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
//                         {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
//                         {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
//                     </p>
//                     <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
//                 </div>
//             )}

//             {/* Next button */}
//             {answered && (
//                 <button onClick={next}
//                     className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
//                     {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
//                 </button>
//             )}
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Results & Analysis
// ───────────────────────────────────────── */
// function Results({ topicId, answers, onRetry, onHub }) {
//     const topic = QUESTION_BANK[topicId];
//     const score = answers.filter((a) => a.isCorrect).length;
//     const total = answers.length;
//     const pct = Math.round((score / total) * 100);
//     const c = colorMap[topic.color] || colorMap.cyan;

//     const grade =
//         pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
//         pct >= 75 ? { label: "Excellent",    emoji: "🌟", color: "text-green-400" } :
//         pct >= 60 ? { label: "Good",         emoji: "👍", color: "text-cyan-400" }  :
//         pct >= 40 ? { label: "Fair",         emoji: "📖", color: "text-yellow-400" } :
//                     { label: "Needs Work",   emoji: "💪", color: "text-red-400" };

//     const wrongOnes = answers.filter((a) => !a.isCorrect);

//     // Suggestions based on score
//     const suggestions = [];
//     if (pct < 60) {
//         suggestions.push(`📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`);
//         suggestions.push("📝 Focus on definitions and recurrences first before solving problems.");
//         suggestions.push("🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.");
//     } else if (pct < 80) {
//         suggestions.push(`✅ Good foundation in ${topic.label}! Practice more edge cases.`);
//         suggestions.push("📖 Review the questions you got wrong — explanations are shown below.");
//         suggestions.push("🚀 Try LeetCode easy and medium problems on this topic.");
//     } else {
//         suggestions.push(`🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`);
//         suggestions.push("⚡ Try GATE Previous Year Questions on this topic.");
//         suggestions.push("🔗 Connect this topic to related areas for interview preparation.");
//     }

//     // Weak sub-topics from wrong answers
//     const weakTopics = wrongOnes.length > 0
//         ? wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...")
//         : [];

//     return (
//         <div className="max-w-3xl mx-auto px-8 py-12">
//             {/* Score card */}
//             <div className="text-center mb-10">
//                 <div className="text-6xl mb-3">{grade.emoji}</div>
//                 <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
//                 <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
//                 <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
//                 <p className="text-slate-400">{score} / {total} correct</p>
//             </div>

//             {/* Stats row */}
//             <div className="grid grid-cols-3 gap-4 mb-8">
//                 {[
//                     { label: "Correct",   val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
//                     { label: "Wrong",     val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600" },
//                     { label: "Accuracy",  val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600" },
//                 ].map(({ label, val, color, bg }) => (
//                     <div key={label} className={`border rounded-2xl p-5 text-center ${bg}`}>
//                         <p className={`text-3xl font-bold ${color}`}>{val}</p>
//                         <p className="text-slate-400 text-sm mt-1">{label}</p>
//                     </div>
//                 ))}
//             </div>

//             {/* Score bar */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//                 <div className="flex justify-between text-sm text-slate-400 mb-2">
//                     <span>Score</span><span>{score}/{total}</span>
//                 </div>
//                 <div className="bg-slate-800 rounded-full h-4 mb-4">
//                     <div
//                         className={`h-4 rounded-full transition-all duration-1000 ${
//                             pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
//                         style={{ width: `${pct}%` }} />
//                 </div>
//                 <div className="flex justify-between text-xs text-slate-500">
//                     <span>0%</span><span className="text-yellow-400">50% Pass</span><span className="text-green-400">75% Good</span><span>100%</span>
//                 </div>
//             </div>

//             {/* Suggestions */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//                 <h3 className="text-white font-bold mb-4 flex items-center gap-2">
//                     <span>🎯</span> Personalized Study Suggestions
//                 </h3>
//                 <ul className="space-y-3">
//                     {suggestions.map((s, i) => (
//                         <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
//                             <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
//                         </li>
//                     ))}
//                 </ul>
//                 {weakTopics.length > 0 && (
//                     <div className="mt-5 pt-5 border-t border-slate-800">
//                         <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
//                         <ul className="space-y-2">
//                             {weakTopics.map((t, i) => (
//                                 <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
//                                     <span className="text-red-400 shrink-0">•</span>{t}
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>
//                 )}
//             </div>

//             {/* Detailed breakdown */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
//                 <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
//                 <div className="space-y-4">
//                     {answers.map((a, i) => (
//                         <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
//                             <div className="flex items-start gap-3">
//                                 <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
//                                     {a.isCorrect ? "✓" : "✗"}
//                                 </span>
//                                 <div className="flex-1">
//                                     <p className="text-white text-sm font-medium mb-2 leading-5">Q{i + 1}. {a.question}</p>
//                                     <p className="text-xs text-slate-400 mb-1">
//                                         Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
//                                     </p>
//                                     {!a.isCorrect && (
//                                         <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>
//                                     )}
//                                     <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* Action buttons */}
//             <div className="flex gap-4">
//                 <button onClick={onRetry}
//                     className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
//                     🔁 Retry Same Topic
//                 </button>
//                 <button onClick={onHub}
//                     className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all">
//                     ← All Topics
//                 </button>
//             </div>
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Main Quiz Page
// ───────────────────────────────────────── */
// export default function Quiz() {
//     const [phase, setPhase] = useState("hub");      // "hub" | "quiz" | "results"
//     const [topicId, setTopicId] = useState(null);
//     const [answers, setAnswers] = useState([]);

//     const startQuiz = (id) => {
//         setTopicId(id);
//         setAnswers([]);
//         setPhase("quiz");
//     };

//     const finishQuiz = (ans) => {
//         setAnswers(ans);
//         setPhase("results");
//     };

//     const retry = () => {
//         setAnswers([]);
//         setPhase("quiz");
//     };

//     return (
//         <div className="bg-slate-950 min-h-screen text-white">
//             <Navbar />
//             {phase === "hub"     && <QuizHub onStart={startQuiz} />}
//             {phase === "quiz"    && <ActiveQuiz topicId={topicId} onFinish={finishQuiz} />}
//             {phase === "results" && <Results topicId={topicId} answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
//         </div>
//     );
// }




























// import { useState, useEffect, useRef } from "react";
// import Navbar from "../components/Navbar";

// /* ─── ONE container used everywhere — matches Home.jsx ─── */
// const WRAP_WIDE   = "w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12";  // hub
// const WRAP_NARROW = "w-full max-w-3xl  mx-auto px-4 sm:px-6 lg:px-8";  // quiz & results

// /* ─────────────────────────────────────────
//    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// ───────────────────────────────────────── */

// const QUESTION_BANK = {

//   arrays: {
//     label: "Arrays",
//     icon: "📦",
//     color: "cyan",
//     questions: [
//       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
//       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
//       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
//       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
//       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
//       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
//       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
//       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
//       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
//       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
//       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
//       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
//       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
//       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
//       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
//       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
//       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
//       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
//       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
//       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
//     ]
//   },

//   sorting: {
//     label: "Sorting",
//     icon: "🔢",
//     color: "yellow",
//     questions: [
//       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
//       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
//       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
//       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
//       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
//       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
//       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
//       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
//       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
//       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
//       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
//       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
//       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
//       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
//       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
//       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
//       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
//       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
//       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
//       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
//     ]
//   },

//   stackqueue: {
//     label: "Stack & Queue",
//     icon: "📚",
//     color: "purple",
//     questions: [
//       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
//       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
//       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
//       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
//       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
//       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
//       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
//       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
//       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
//       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
//       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
//       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
//       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
//       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
//       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
//       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
//       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
//       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
//       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
//       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
//     ]
//   },

//   linkedlist: {
//     label: "Linked List",
//     icon: "🔗",
//     color: "green",
//     questions: [
//       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
//       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
//       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
//       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
//       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
//       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
//       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
//       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
//       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed." },
//       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
//       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
//       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
//       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
//       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
//       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
//       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices." },
//       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation." },
//       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
//       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original, set random pointers using original.next.random = original.random.next, then separate the lists." },
//       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
//     ]
//   },

//   trees: {
//     label: "Trees & BST",
//     icon: "🌳",
//     color: "emerald",
//     questions: [
//       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
//       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
//       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
//       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
//       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
//       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
//       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
//       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
//       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
//       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
//       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations restore balance after insert/delete." },
//       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
//       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations." },
//       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
//       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
//       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
//       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
//       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
//       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
//       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
//     ]
//   },

//   graphs: {
//     label: "Graphs",
//     icon: "🕸️",
//     color: "orange",
//     questions: [
//       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
//       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
//       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) + O(E) = O(V+E)." },
//       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
//       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
//       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (Union-Find) until n-1 edges added." },
//       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut." },
//       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
//       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
//       { q: "A graph with V vertices in a spanning tree has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges." },
//       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both O(V+E)." },
//       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized." },
//       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. Runs in O(V+E)." },
//       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
//       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
//       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E)." },
//       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit exists iff the graph is connected and every vertex has even degree." },
//       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
//       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
//       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
//     ]
//   },

//   dp: {
//     label: "Dynamic Programming",
//     icon: "🧩",
//     color: "pink",
//     questions: [
//       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
//       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
//       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
//       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
//       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
//       { q: "Edit Distance dp[i][j] when X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
//       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
//       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
//       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
//       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
//       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once. Left-to-right allows reusing items." },
//       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused = Unbounded Knapsack." },
//       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
//       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases), fill iteratively until reaching the final answer." },
//       { q: "Which DP pattern does 'Partition Equal Subset Sum' use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
//       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
//       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1], if survives → dp[e][f-x]. Worst case = max, minimize over all x." },
//       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
//       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
//       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows. Fibonacci needs just 2 variables (O(1) instead of O(n))." },
//     ]
//   },

//   hashing: {
//     label: "Hashing",
//     icon: "#️⃣",
//     color: "violet",
//     questions: [
//       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
//       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
//       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
//       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
//       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
//       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash when α exceeds a threshold (e.g. 0.75)." },
//       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
//       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
//       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
//       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
//       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n)." },
//       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
//       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
//       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
//       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect." },
//       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify on hash match." },
//       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
//       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams." },
//       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
//       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray." },
//     ]
//   },

// };

// const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
//   id, label, icon, color,
//   count: QUESTION_BANK[id].questions.length,
// }));

// const TIMER_SECONDS = 30;

// const colorMap = {
//   cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",   text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500"    },
//   yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30", text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500"  },
//   purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30", text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500"  },
//   green:   { bg: "bg-green-500/10",   border: "border-green-500/30",  text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500"   },
//   emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400", btn: "bg-emerald-500", ring: "bg-emerald-500" },
//   orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30", text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500"  },
//   pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",   text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500"    },
//   violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30", text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500"  },
// };

// /* ─────────────────────────────────────────
//    Hub — topic selection
// ───────────────────────────────────────── */
// function QuizHub({ onStart }) {
//   return (
//     /* ✅ FIXED: was max-w-5xl px-8 */
//     <div className={`${WRAP_WIDE} py-16`}>
//       <div className="text-center mb-14">
//         <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">
//           🎯
//         </div>
//         <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">
//           AKTU &amp; GATE Focused
//         </p>
//         <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
//         <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
//           20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
//           detailed results, and personalized study suggestions.
//         </p>
//       </div>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
//           const c = colorMap[color];
//           return (
//             <button
//               key={id}
//               onClick={() => onStart(id)}
//               className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}
//             >
//               <div className="text-4xl mb-4">{icon}</div>
//               <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
//               <p className="text-slate-400 text-sm">{count} questions</p>
//               <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
//               <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
//                 Start Quiz
//                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//                   <path d="M5 12h14M12 5l7 7-7 7" />
//                 </svg>
//               </div>
//             </button>
//           );
//         })}
//       </div>

//       <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
//         {[
//           { num: `${Object.keys(QUESTION_BANK).length}`,                                                        label: "Topics"              },
//           { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`,                label: "Total Questions"     },
//           { num: "30s",                                                                                          label: "Per Question"        },
//           { num: "100%",                                                                                         label: "GATE & AKTU Focused" },
//         ].map(({ num, label }) => (
//           <div key={label}>
//             <p className="text-2xl font-bold text-cyan-400">{num}</p>
//             <p className="text-slate-400 text-sm mt-1">{label}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Active Quiz
// ───────────────────────────────────────── */
// function ActiveQuiz({ topicId, onFinish }) {
//   const topic     = QUESTION_BANK[topicId];
//   const questions = topic.questions;
//   const [idx,      setIdx]      = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [answers,  setAnswers]  = useState([]);
//   const [timer,    setTimer]    = useState(TIMER_SECONDS);
//   const [expired,  setExpired]  = useState(false);
//   const timerRef = useRef(null);
//   const c = colorMap[topic.color] || colorMap.cyan;
//   const q = questions[idx];

//   const startTimer = () => {
//     clearInterval(timerRef.current);
//     setTimer(TIMER_SECONDS);
//     setExpired(false);
//     timerRef.current = setInterval(() => {
//       setTimer((t) => {
//         if (t <= 1) { clearInterval(timerRef.current); setExpired(true); return 0; }
//         return t - 1;
//       });
//     }, 1000);
//   };

//   useEffect(() => { startTimer(); return () => clearInterval(timerRef.current); }, [idx]);

//   const choose = (opt) => {
//     if (selected || expired) return;
//     clearInterval(timerRef.current);
//     setSelected(opt);
//   };

//   const next = () => {
//     const newAnswers = [...answers, {
//       question:    q.q,
//       selected:    selected || "⏱ Time up",
//       correct:     q.ans,
//       explanation: q.exp,
//       isCorrect:   selected === q.ans,
//     }];
//     setAnswers(newAnswers);
//     setSelected(null);
//     setExpired(false);
//     if (idx + 1 < questions.length) { setIdx(idx + 1); }
//     else                             { onFinish(newAnswers); }
//   };

//   const timerPct   = (timer / TIMER_SECONDS) * 100;
//   const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
//   const answered   = selected || expired;

//   return (
//     /* ✅ FIXED: was max-w-3xl px-8 */
//     <div className={`${WRAP_NARROW} py-12`}>
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <span className="text-2xl mr-2">{topic.icon}</span>
//           <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
//         </div>
//         <div className="text-slate-400 text-sm font-mono">{idx + 1} / {questions.length}</div>
//       </div>

//       {/* Progress bar */}
//       <div className="bg-slate-800 rounded-full h-2 mb-6">
//         <div
//           className={`${c.ring} h-2 rounded-full transition-all duration-300`}
//           style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
//         />
//       </div>

//       {/* Timer */}
//       <div className="flex items-center gap-3 mb-6">
//         <div className="flex-1 bg-slate-800 rounded-full h-3">
//           <div
//             className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
//             style={{ width: `${timerPct}%` }}
//           />
//         </div>
//         <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
//           {timer}s
//         </span>
//       </div>

//       {/* Question */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
//         <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
//         <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
//       </div>

//       {/* Options */}
//       <div className="grid gap-3 mb-6">
//         {q.opts.map((opt, i) => {
//           let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
//           if (answered) {
//             if (opt === q.ans)      style = "bg-green-500/20 border-green-500 text-green-300";
//             else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
//             else                    style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
//           }
//           return (
//             <button
//               key={i}
//               onClick={() => choose(opt)}
//               className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}
//             >
//               <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
//               {opt}
//             </button>
//           );
//         })}
//       </div>

//       {/* Explanation */}
//       {answered && (
//         <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
//           <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
//             {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
//             {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
//           </p>
//           <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
//         </div>
//       )}

//       {/* Next */}
//       {answered && (
//         <button
//           onClick={next}
//           className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
//         >
//           {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
//         </button>
//       )}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Results & Analysis
// ───────────────────────────────────────── */
// function Results({ topicId, answers, onRetry, onHub }) {
//   const topic = QUESTION_BANK[topicId];
//   const score = answers.filter((a) => a.isCorrect).length;
//   const total = answers.length;
//   const pct   = Math.round((score / total) * 100);
//   const c     = colorMap[topic.color] || colorMap.cyan;

//   const grade =
//     pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
//     pct >= 75 ? { label: "Excellent",   emoji: "🌟", color: "text-green-400"  } :
//     pct >= 60 ? { label: "Good",        emoji: "👍", color: "text-cyan-400"   } :
//     pct >= 40 ? { label: "Fair",        emoji: "📖", color: "text-yellow-400" } :
//                 { label: "Needs Work",  emoji: "💪", color: "text-red-400"    };

//   const wrongOnes  = answers.filter((a) => !a.isCorrect);
//   const suggestions =
//     pct < 60 ? [
//       `📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`,
//       "📝 Focus on definitions and recurrences first before solving problems.",
//       "🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.",
//     ] : pct < 80 ? [
//       `✅ Good foundation in ${topic.label}! Practice more edge cases.`,
//       "📖 Review the questions you got wrong — explanations are shown below.",
//       "🚀 Try LeetCode easy and medium problems on this topic.",
//     ] : [
//       `🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`,
//       "⚡ Try GATE Previous Year Questions on this topic.",
//       "🔗 Connect this topic to related areas for interview preparation.",
//     ];

//   const weakTopics = wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...");

//   return (
//     /* ✅ FIXED: was max-w-3xl px-8 */
//     <div className={`${WRAP_NARROW} py-12`}>
//       {/* Score card */}
//       <div className="text-center mb-10">
//         <div className="text-6xl mb-3">{grade.emoji}</div>
//         <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
//         <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
//         <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
//         <p className="text-slate-400">{score} / {total} correct</p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-3 gap-4 mb-8">
//         {[
//           { label: "Correct",  val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
//           { label: "Wrong",    val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600"     },
//           { label: "Accuracy", val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600"   },
//         ].map(({ label, val, color, bg }) => (
//           <div key={label} className={`border rounded-2xl p-5 text-center ${bg}`}>
//             <p className={`text-3xl font-bold ${color}`}>{val}</p>
//             <p className="text-slate-400 text-sm mt-1">{label}</p>
//           </div>
//         ))}
//       </div>

//       {/* Score bar */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//         <div className="flex justify-between text-sm text-slate-400 mb-2">
//           <span>Score</span><span>{score}/{total}</span>
//         </div>
//         <div className="bg-slate-800 rounded-full h-4 mb-4">
//           <div
//             className={`h-4 rounded-full transition-all duration-1000 ${pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
//             style={{ width: `${pct}%` }}
//           />
//         </div>
//         <div className="flex justify-between text-xs text-slate-500">
//           <span>0%</span>
//           <span className="text-yellow-400">50% Pass</span>
//           <span className="text-green-400">75% Good</span>
//           <span>100%</span>
//         </div>
//       </div>

//       {/* Suggestions */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//         <h3 className="text-white font-bold mb-4 flex items-center gap-2">
//           <span>🎯</span> Personalized Study Suggestions
//         </h3>
//         <ul className="space-y-3">
//           {suggestions.map((s, i) => (
//             <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
//               <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
//             </li>
//           ))}
//         </ul>
//         {weakTopics.length > 0 && (
//           <div className="mt-5 pt-5 border-t border-slate-800">
//             <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
//             <ul className="space-y-2">
//               {weakTopics.map((t, i) => (
//                 <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
//                   <span className="text-red-400 shrink-0">•</span>{t}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>

//       {/* Breakdown */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
//         <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
//         <div className="space-y-4">
//           {answers.map((a, i) => (
//             <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
//               <div className="flex items-start gap-3">
//                 <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
//                   {a.isCorrect ? "✓" : "✗"}
//                 </span>
//                 <div className="flex-1">
//                   <p className="text-white text-sm font-medium mb-2 leading-5">Q{i + 1}. {a.question}</p>
//                   <p className="text-xs text-slate-400 mb-1">
//                     Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
//                   </p>
//                   {!a.isCorrect && <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>}
//                   <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="flex gap-4">
//         <button
//           onClick={onRetry}
//           className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
//         >
//           🔁 Retry Same Topic
//         </button>
//         <button
//           onClick={onHub}
//           className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all"
//         >
//           ← All Topics
//         </button>
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Main Quiz Page
// ───────────────────────────────────────── */
// export default function Quiz() {
//   const [phase,   setPhase]   = useState("hub");
//   const [topicId, setTopicId] = useState(null);
//   const [answers, setAnswers] = useState([]);

//   const startQuiz  = (id)  => { setTopicId(id); setAnswers([]); setPhase("quiz"); };
//   const finishQuiz = (ans) => { setAnswers(ans); setPhase("results"); };
//   const retry      = ()    => { setAnswers([]); setPhase("quiz"); };

//   return (
//     <div className="bg-slate-950 min-h-screen text-white">
//       <Navbar />
//       {phase === "hub"     && <QuizHub   onStart={startQuiz} />}
//       {phase === "quiz"    && <ActiveQuiz topicId={topicId}  onFinish={finishQuiz} />}
//       {phase === "results" && <Results   topicId={topicId}  answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
//     </div>
//   );
// }

// import { useState, useEffect, useRef } from "react";
// import Navbar from "../components/Navbar";

// /* ─────────────────────────────────────────
//    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// ───────────────────────────────────────── */

// const QUESTION_BANK = {

//   arrays: {
//     label: "Arrays",
//     icon: "📦",
//     color: "cyan",
//     questions: [
//       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
//       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
//       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
//       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
//       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
//       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
//       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
//       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
//       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
//       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
//       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
//       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
//       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
//       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
//       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
//       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
//       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
//       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
//       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
//       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
//     ]
//   },

//   sorting: {
//     label: "Sorting",
//     icon: "🔢",
//     color: "yellow",
//     questions: [
//       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
//       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
//       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
//       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
//       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
//       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
//       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
//       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
//       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
//       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
//       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
//       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
//       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
//       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
//       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
//       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
//       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
//       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
//       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
//       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
//     ]
//   },

//   stackqueue: {
//     label: "Stack & Queue",
//     icon: "📚",
//     color: "purple",
//     questions: [
//       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
//       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
//       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
//       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
//       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
//       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
//       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
//       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
//       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
//       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
//       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
//       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
//       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
//       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
//       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
//       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
//       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
//       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
//       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
//       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
//     ]
//   },

//   linkedlist: {
//     label: "Linked List",
//     icon: "🔗",
//     color: "green",
//     questions: [
//       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
//       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
//       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
//       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
//       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
//       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
//       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
//       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
//       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed. This is impossible in O(1) for a singly linked list without the previous node." },
//       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
//       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
//       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
//       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
//       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
//       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
//       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices — wrapping back to the first after the last." },
//       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation. Quick Sort's partition is O(n²) on worst-case linked lists." },
//       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
//       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original (O(n) pass), set random pointers using original.next.random = original.random.next, then separate the lists." },
//       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
//     ]
//   },

//   trees: {
//     label: "Trees & BST",
//     icon: "🌳",
//     color: "emerald",
//     questions: [
//       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
//       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
//       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
//       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
//       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
//       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
//       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST (AVL, Red-Black) keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
//       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
//       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
//       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
//       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations (single/double) restore balance after insert/delete." },
//       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
//       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations without strict AVL balance." },
//       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
//       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
//       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
//       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
//       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
//       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
//       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
//     ]
//   },

//   graphs: {
//     label: "Graphs",
//     icon: "🕸️",
//     color: "orange",
//     questions: [
//       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
//       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
//       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) for vertices + O(E) for edges = O(V+E)." },
//       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
//       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
//       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (checked via Union-Find) until n-1 edges added." },
//       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut (current MST vs rest)." },
//       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
//       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
//       { q: "A graph with V vertices in a tree (spanning tree) has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges (one more would create a cycle)." },
//       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both find all SCCs in O(V+E)." },
//       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized (inverse Ackermann function)." },
//       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. BFS/DFS coloring runs in O(V+E)." },
//       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
//       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
//       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E) — no weights needed." },
//       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit (visits all edges exactly once, returns to start) exists iff the graph is connected and every vertex has even degree." },
//       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
//       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
//       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
//     ]
//   },

//   dp: {
//     label: "Dynamic Programming",
//     icon: "🧩",
//     color: "pink",
//     questions: [
//       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
//       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
//       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
//       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
//       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
//       { q: "Edit Distance (Levenshtein) dp[i][j] = min edits to convert X[1..i] to Y[1..j]. When X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
//       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
//       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
//       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
//       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
//       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once (reads previous row values). Left-to-right allows reusing items (reads current row)." },
//       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused (same length cut multiple times) = Unbounded Knapsack." },
//       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
//       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases, bottom), fill iteratively until reaching the final answer (top)." },
//       { q: "Which DP pattern does the 'Partition Equal Subset Sum' problem use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
//       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
//       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1] (one less egg, floors below), if survives → dp[e][f-x] (same eggs, floors above). Worst case = max, minimize over all x." },
//       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
//       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
//       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows (O(n) instead of O(n²)). Fibonacci needs just 2 variables (O(1) instead of O(n))." },
//     ]
//   },

//   hashing: {
//     label: "Hashing",
//     icon: "#️⃣",
//     color: "violet",
//     questions: [
//       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
//       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
//       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
//       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
//       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
//       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash (resize) when α exceeds a threshold (e.g. 0.75)." },
//       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
//       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
//       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
//       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
//       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n). Store visited elements in the set." },
//       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
//       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
//       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
//       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect. Hash functions must handle this." },
//       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify character-by-character only on hash match." },
//       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
//       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams. O(n) time O(1) space (26 chars)." },
//       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
//       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray. O(1) per element." },
//     ]
//   },

// };

// const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
//     id, label, icon, color,
//     count: QUESTION_BANK[id].questions.length,
// }));

// const TIMER_SECONDS = 30;

// const colorMap = {
//     cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",  text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500" },
//     yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30",text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500" },
//     purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30",text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500" },
//     green:   { bg: "bg-green-500/10",   border: "border-green-500/30", text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500" },
//     emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400",btn: "bg-emerald-500", ring: "bg-emerald-500" },
//     orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30",text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500" },
//     pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",  text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500" },
//     violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30",text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500" },
// };

// /* ─────────────────────────────────────────
//    Hub — topic selection
// ───────────────────────────────────────── */
// function QuizHub({ onStart }) {
//     return (
//         <div className="max-w-5xl mx-auto px-8 py-16">
//             <div className="text-center mb-14">
//                 <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">🎯</div>
//                 <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">AKTU &amp; GATE Focused</p>
//                 <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
//                 <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
//                     20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
//                     detailed results, and personalized study suggestions.
//                 </p>
//             </div>

//             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                 {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
//                     const c = colorMap[color];
//                     return (
//                         <button key={id} onClick={() => onStart(id)}
//                             className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}>
//                             <div className="text-4xl mb-4">{icon}</div>
//                             <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
//                             <p className="text-slate-400 text-sm">{count} questions</p>
//                             <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
//                             <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
//                                 Start Quiz
//                                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
//                             </div>
//                         </button>
//                     );
//                 })}
//             </div>

//             <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
//                 {[
//                     { num: `${Object.keys(QUESTION_BANK).length}`, label: "Topics" },
//                     { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`, label: "Total Questions" },
//                     { num: "30s", label: "Per Question" },
//                     { num: "100%", label: "GATE & AKTU Focused" },
//                 ].map(({ num, label }) => (
//                     <div key={label}>
//                         <p className="text-2xl font-bold text-cyan-400">{num}</p>
//                         <p className="text-slate-400 text-sm mt-1">{label}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Active Quiz
// ───────────────────────────────────────── */
// function ActiveQuiz({ topicId, onFinish }) {
//     const topic = QUESTION_BANK[topicId];
//     const questions = topic.questions;
//     const [idx, setIdx] = useState(0);
//     const [selected, setSelected] = useState(null);
//     const [answers, setAnswers] = useState([]);
//     const [timer, setTimer] = useState(TIMER_SECONDS);
//     const [expired, setExpired] = useState(false);
//     const timerRef = useRef(null);
//     const c = colorMap[topic.color] || colorMap.cyan;

//     const q = questions[idx];

//     const startTimer = () => {
//         clearInterval(timerRef.current);
//         setTimer(TIMER_SECONDS);
//         setExpired(false);
//         timerRef.current = setInterval(() => {
//             setTimer((t) => {
//                 if (t <= 1) {
//                     clearInterval(timerRef.current);
//                     setExpired(true);
//                     return 0;
//                 }
//                 return t - 1;
//             });
//         }, 1000);
//     };

//     useEffect(() => {
//         startTimer();
//         return () => clearInterval(timerRef.current);
//     }, [idx]);

//     const choose = (opt) => {
//         if (selected || expired) return;
//         clearInterval(timerRef.current);
//         setSelected(opt);
//     };

//     const next = () => {
//         const newAnswers = [...answers, {
//             question: q.q,
//             selected: selected || "⏱ Time up",
//             correct: q.ans,
//             explanation: q.exp,
//             isCorrect: selected === q.ans,
//         }];
//         setAnswers(newAnswers);
//         setSelected(null);
//         setExpired(false);
//         if (idx + 1 < questions.length) {
//             setIdx(idx + 1);
//         } else {
//             onFinish(newAnswers);
//         }
//     };

//     const timerPct = (timer / TIMER_SECONDS) * 100;
//     const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
//     const answered = selected || expired;

//     return (
//         <div className="max-w-3xl mx-auto px-8 py-12">
//             {/* Header */}
//             <div className="flex items-center justify-between mb-6">
//                 <div>
//                     <span className="text-2xl mr-2">{topic.icon}</span>
//                     <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
//                 </div>
//                 <div className="text-slate-400 text-sm font-mono">
//                     {idx + 1} / {questions.length}
//                 </div>
//             </div>

//             {/* Progress bar */}
//             <div className="bg-slate-800 rounded-full h-2 mb-6">
//                 <div className={`${c.ring} h-2 rounded-full transition-all duration-300`}
//                     style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
//             </div>

//             {/* Timer */}
//             <div className="flex items-center gap-3 mb-6">
//                 <div className="flex-1 bg-slate-800 rounded-full h-3">
//                     <div className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
//                         style={{ width: `${timerPct}%` }} />
//                 </div>
//                 <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
//                     {timer}s
//                 </span>
//             </div>

//             {/* Question */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
//                 <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
//                 <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
//             </div>

//             {/* Options */}
//             <div className="grid gap-3 mb-6">
//                 {q.opts.map((opt, i) => {
//                     let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
//                     if (answered) {
//                         if (opt === q.ans) style = "bg-green-500/20 border-green-500 text-green-300";
//                         else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
//                         else style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
//                     }
//                     return (
//                         <button key={i} onClick={() => choose(opt)}
//                             className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}>
//                             <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
//                             {opt}
//                         </button>
//                     );
//                 })}
//             </div>

//             {/* Explanation */}
//             {answered && (
//                 <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
//                     <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
//                         {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
//                         {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
//                     </p>
//                     <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
//                 </div>
//             )}

//             {/* Next button */}
//             {answered && (
//                 <button onClick={next}
//                     className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
//                     {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
//                 </button>
//             )}
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Results & Analysis
// ───────────────────────────────────────── */
// function Results({ topicId, answers, onRetry, onHub }) {
//     const topic = QUESTION_BANK[topicId];
//     const score = answers.filter((a) => a.isCorrect).length;
//     const total = answers.length;
//     const pct = Math.round((score / total) * 100);
//     const c = colorMap[topic.color] || colorMap.cyan;

//     const grade =
//         pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
//         pct >= 75 ? { label: "Excellent",    emoji: "🌟", color: "text-green-400" } :
//         pct >= 60 ? { label: "Good",         emoji: "👍", color: "text-cyan-400" }  :
//         pct >= 40 ? { label: "Fair",         emoji: "📖", color: "text-yellow-400" } :
//                     { label: "Needs Work",   emoji: "💪", color: "text-red-400" };

//     const wrongOnes = answers.filter((a) => !a.isCorrect);

//     // Suggestions based on score
//     const suggestions = [];
//     if (pct < 60) {
//         suggestions.push(`📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`);
//         suggestions.push("📝 Focus on definitions and recurrences first before solving problems.");
//         suggestions.push("🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.");
//     } else if (pct < 80) {
//         suggestions.push(`✅ Good foundation in ${topic.label}! Practice more edge cases.`);
//         suggestions.push("📖 Review the questions you got wrong — explanations are shown below.");
//         suggestions.push("🚀 Try LeetCode easy and medium problems on this topic.");
//     } else {
//         suggestions.push(`🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`);
//         suggestions.push("⚡ Try GATE Previous Year Questions on this topic.");
//         suggestions.push("🔗 Connect this topic to related areas for interview preparation.");
//     }

//     // Weak sub-topics from wrong answers
//     const weakTopics = wrongOnes.length > 0
//         ? wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...")
//         : [];

//     return (
//         <div className="max-w-3xl mx-auto px-8 py-12">
//             {/* Score card */}
//             <div className="text-center mb-10">
//                 <div className="text-6xl mb-3">{grade.emoji}</div>
//                 <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
//                 <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
//                 <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
//                 <p className="text-slate-400">{score} / {total} correct</p>
//             </div>

//             {/* Stats row */}
//             <div className="grid grid-cols-3 gap-4 mb-8">
//                 {[
//                     { label: "Correct",   val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
//                     { label: "Wrong",     val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600" },
//                     { label: "Accuracy",  val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600" },
//                 ].map(({ label, val, color, bg }) => (
//                     <div key={label} className={`border rounded-2xl p-5 text-center ${bg}`}>
//                         <p className={`text-3xl font-bold ${color}`}>{val}</p>
//                         <p className="text-slate-400 text-sm mt-1">{label}</p>
//                     </div>
//                 ))}
//             </div>

//             {/* Score bar */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//                 <div className="flex justify-between text-sm text-slate-400 mb-2">
//                     <span>Score</span><span>{score}/{total}</span>
//                 </div>
//                 <div className="bg-slate-800 rounded-full h-4 mb-4">
//                     <div
//                         className={`h-4 rounded-full transition-all duration-1000 ${
//                             pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
//                         style={{ width: `${pct}%` }} />
//                 </div>
//                 <div className="flex justify-between text-xs text-slate-500">
//                     <span>0%</span><span className="text-yellow-400">50% Pass</span><span className="text-green-400">75% Good</span><span>100%</span>
//                 </div>
//             </div>

//             {/* Suggestions */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//                 <h3 className="text-white font-bold mb-4 flex items-center gap-2">
//                     <span>🎯</span> Personalized Study Suggestions
//                 </h3>
//                 <ul className="space-y-3">
//                     {suggestions.map((s, i) => (
//                         <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
//                             <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
//                         </li>
//                     ))}
//                 </ul>
//                 {weakTopics.length > 0 && (
//                     <div className="mt-5 pt-5 border-t border-slate-800">
//                         <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
//                         <ul className="space-y-2">
//                             {weakTopics.map((t, i) => (
//                                 <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
//                                     <span className="text-red-400 shrink-0">•</span>{t}
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>
//                 )}
//             </div>

//             {/* Detailed breakdown */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
//                 <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
//                 <div className="space-y-4">
//                     {answers.map((a, i) => (
//                         <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
//                             <div className="flex items-start gap-3">
//                                 <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
//                                     {a.isCorrect ? "✓" : "✗"}
//                                 </span>
//                                 <div className="flex-1">
//                                     <p className="text-white text-sm font-medium mb-2 leading-5">Q{i + 1}. {a.question}</p>
//                                     <p className="text-xs text-slate-400 mb-1">
//                                         Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
//                                     </p>
//                                     {!a.isCorrect && (
//                                         <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>
//                                     )}
//                                     <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* Action buttons */}
//             <div className="flex gap-4">
//                 <button onClick={onRetry}
//                     className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
//                     🔁 Retry Same Topic
//                 </button>
//                 <button onClick={onHub}
//                     className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all">
//                     ← All Topics
//                 </button>
//             </div>
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Main Quiz Page
// ───────────────────────────────────────── */
// export default function Quiz() {
//     const [phase, setPhase] = useState("hub");      // "hub" | "quiz" | "results"
//     const [topicId, setTopicId] = useState(null);
//     const [answers, setAnswers] = useState([]);

//     const startQuiz = (id) => {
//         setTopicId(id);
//         setAnswers([]);
//         setPhase("quiz");
//     };

//     const finishQuiz = (ans) => {
//         setAnswers(ans);
//         setPhase("results");
//     };

//     const retry = () => {
//         setAnswers([]);
//         setPhase("quiz");
//     };

//     return (
//         <div className="bg-slate-950 min-h-screen text-white">
//             <Navbar />
//             {phase === "hub"     && <QuizHub onStart={startQuiz} />}
//             {phase === "quiz"    && <ActiveQuiz topicId={topicId} onFinish={finishQuiz} />}
//             {phase === "results" && <Results topicId={topicId} answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
//         </div>
//     );
// }




























// import { useState, useEffect, useRef } from "react";
// import Navbar from "../components/Navbar";

// /* ─── ONE container used everywhere — matches Home.jsx ─── */
// const WRAP_WIDE   = "w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12";  // hub
// const WRAP_NARROW = "w-full max-w-3xl  mx-auto px-4 sm:px-6 lg:px-8";  // quiz & results

// /* ─────────────────────────────────────────
//    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// ───────────────────────────────────────── */

// const QUESTION_BANK = {

//   arrays: {
//     label: "Arrays",
//     icon: "📦",
//     color: "cyan",
//     questions: [
//       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
//       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
//       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
//       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
//       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
//       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
//       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
//       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
//       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
//       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
//       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
//       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
//       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
//       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
//       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
//       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
//       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
//       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
//       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
//       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
//     ]
//   },

//   sorting: {
//     label: "Sorting",
//     icon: "🔢",
//     color: "yellow",
//     questions: [
//       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
//       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
//       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
//       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
//       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
//       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
//       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
//       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
//       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
//       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
//       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
//       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
//       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
//       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
//       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
//       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
//       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
//       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
//       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
//       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
//     ]
//   },

//   stackqueue: {
//     label: "Stack & Queue",
//     icon: "📚",
//     color: "purple",
//     questions: [
//       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
//       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
//       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
//       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
//       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
//       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
//       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
//       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
//       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
//       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
//       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
//       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
//       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
//       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
//       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
//       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
//       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
//       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
//       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
//       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
//     ]
//   },

//   linkedlist: {
//     label: "Linked List",
//     icon: "🔗",
//     color: "green",
//     questions: [
//       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
//       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
//       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
//       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
//       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
//       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
//       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
//       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
//       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed." },
//       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
//       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
//       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
//       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
//       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
//       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
//       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices." },
//       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation." },
//       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
//       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original, set random pointers using original.next.random = original.random.next, then separate the lists." },
//       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
//     ]
//   },

//   trees: {
//     label: "Trees & BST",
//     icon: "🌳",
//     color: "emerald",
//     questions: [
//       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
//       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
//       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
//       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
//       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
//       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
//       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
//       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
//       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
//       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
//       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations restore balance after insert/delete." },
//       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
//       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations." },
//       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
//       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
//       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
//       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
//       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
//       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
//       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
//     ]
//   },

//   graphs: {
//     label: "Graphs",
//     icon: "🕸️",
//     color: "orange",
//     questions: [
//       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
//       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
//       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) + O(E) = O(V+E)." },
//       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
//       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
//       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (Union-Find) until n-1 edges added." },
//       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut." },
//       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
//       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
//       { q: "A graph with V vertices in a spanning tree has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges." },
//       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both O(V+E)." },
//       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized." },
//       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. Runs in O(V+E)." },
//       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
//       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
//       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E)." },
//       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit exists iff the graph is connected and every vertex has even degree." },
//       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
//       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
//       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
//     ]
//   },

//   dp: {
//     label: "Dynamic Programming",
//     icon: "🧩",
//     color: "pink",
//     questions: [
//       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
//       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
//       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
//       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
//       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
//       { q: "Edit Distance dp[i][j] when X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
//       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
//       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
//       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
//       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
//       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once. Left-to-right allows reusing items." },
//       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused = Unbounded Knapsack." },
//       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
//       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases), fill iteratively until reaching the final answer." },
//       { q: "Which DP pattern does 'Partition Equal Subset Sum' use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
//       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
//       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1], if survives → dp[e][f-x]. Worst case = max, minimize over all x." },
//       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
//       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
//       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows. Fibonacci needs just 2 variables (O(1) instead of O(n))." },
//     ]
//   },

//   hashing: {
//     label: "Hashing",
//     icon: "#️⃣",
//     color: "violet",
//     questions: [
//       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
//       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
//       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
//       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
//       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
//       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash when α exceeds a threshold (e.g. 0.75)." },
//       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
//       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
//       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
//       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
//       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n)." },
//       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
//       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
//       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
//       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect." },
//       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify on hash match." },
//       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
//       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams." },
//       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
//       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray." },
//     ]
//   },

// };

// const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
//   id, label, icon, color,
//   count: QUESTION_BANK[id].questions.length,
// }));

// const TIMER_SECONDS = 30;

// const colorMap = {
//   cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",   text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500"    },
//   yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30", text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500"  },
//   purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30", text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500"  },
//   green:   { bg: "bg-green-500/10",   border: "border-green-500/30",  text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500"   },
//   emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400", btn: "bg-emerald-500", ring: "bg-emerald-500" },
//   orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30", text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500"  },
//   pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",   text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500"    },
//   violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30", text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500"  },
// };

// /* ─────────────────────────────────────────
//    Hub — topic selection
// ───────────────────────────────────────── */
// function QuizHub({ onStart }) {
//   return (
//     /* ✅ FIXED: was max-w-5xl px-8 */
//     <div className={`${WRAP_WIDE} py-16`}>
//       <div className="text-center mb-14">
//         <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">
//           🎯
//         </div>
//         <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">
//           AKTU &amp; GATE Focused
//         </p>
//         <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
//         <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
//           20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
//           detailed results, and personalized study suggestions.
//         </p>
//       </div>

//       <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//         {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
//           const c = colorMap[color];
//           return (
//             <button
//               key={id}
//               onClick={() => onStart(id)}
//               className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}
//             >
//               <div className="text-4xl mb-4">{icon}</div>
//               <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
//               <p className="text-slate-400 text-sm">{count} questions</p>
//               <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
//               <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
//                 Start Quiz
//                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
//                   <path d="M5 12h14M12 5l7 7-7 7" />
//                 </svg>
//               </div>
//             </button>
//           );
//         })}
//       </div>

//       <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
//         {[
//           { num: `${Object.keys(QUESTION_BANK).length}`,                                                        label: "Topics"              },
//           { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`,                label: "Total Questions"     },
//           { num: "30s",                                                                                          label: "Per Question"        },
//           { num: "100%",                                                                                         label: "GATE & AKTU Focused" },
//         ].map(({ num, label }) => (
//           <div key={label}>
//             <p className="text-2xl font-bold text-cyan-400">{num}</p>
//             <p className="text-slate-400 text-sm mt-1">{label}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Active Quiz
// ───────────────────────────────────────── */
// function ActiveQuiz({ topicId, onFinish }) {
//   const topic     = QUESTION_BANK[topicId];
//   const questions = topic.questions;
//   const [idx,      setIdx]      = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [answers,  setAnswers]  = useState([]);
//   const [timer,    setTimer]    = useState(TIMER_SECONDS);
//   const [expired,  setExpired]  = useState(false);
//   const timerRef = useRef(null);
//   const c = colorMap[topic.color] || colorMap.cyan;
//   const q = questions[idx];

//   const startTimer = () => {
//     clearInterval(timerRef.current);
//     setTimer(TIMER_SECONDS);
//     setExpired(false);
//     timerRef.current = setInterval(() => {
//       setTimer((t) => {
//         if (t <= 1) { clearInterval(timerRef.current); setExpired(true); return 0; }
//         return t - 1;
//       });
//     }, 1000);
//   };

//   useEffect(() => { startTimer(); return () => clearInterval(timerRef.current); }, [idx]);

//   const choose = (opt) => {
//     if (selected || expired) return;
//     clearInterval(timerRef.current);
//     setSelected(opt);
//   };

//   const next = () => {
//     const newAnswers = [...answers, {
//       question:    q.q,
//       selected:    selected || "⏱ Time up",
//       correct:     q.ans,
//       explanation: q.exp,
//       isCorrect:   selected === q.ans,
//     }];
//     setAnswers(newAnswers);
//     setSelected(null);
//     setExpired(false);
//     if (idx + 1 < questions.length) { setIdx(idx + 1); }
//     else                             { onFinish(newAnswers); }
//   };

//   const timerPct   = (timer / TIMER_SECONDS) * 100;
//   const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
//   const answered   = selected || expired;

//   return (
//     /* ✅ FIXED: was max-w-3xl px-8 */
//     <div className={`${WRAP_NARROW} py-12`}>
//       {/* Header */}
//       <div className="flex items-center justify-between mb-6">
//         <div>
//           <span className="text-2xl mr-2">{topic.icon}</span>
//           <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
//         </div>
//         <div className="text-slate-400 text-sm font-mono">{idx + 1} / {questions.length}</div>
//       </div>

//       {/* Progress bar */}
//       <div className="bg-slate-800 rounded-full h-2 mb-6">
//         <div
//           className={`${c.ring} h-2 rounded-full transition-all duration-300`}
//           style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
//         />
//       </div>

//       {/* Timer */}
//       <div className="flex items-center gap-3 mb-6">
//         <div className="flex-1 bg-slate-800 rounded-full h-3">
//           <div
//             className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
//             style={{ width: `${timerPct}%` }}
//           />
//         </div>
//         <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
//           {timer}s
//         </span>
//       </div>

//       {/* Question */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
//         <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
//         <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
//       </div>

//       {/* Options */}
//       <div className="grid gap-3 mb-6">
//         {q.opts.map((opt, i) => {
//           let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
//           if (answered) {
//             if (opt === q.ans)      style = "bg-green-500/20 border-green-500 text-green-300";
//             else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
//             else                    style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
//           }
//           return (
//             <button
//               key={i}
//               onClick={() => choose(opt)}
//               className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}
//             >
//               <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
//               {opt}
//             </button>
//           );
//         })}
//       </div>

//       {/* Explanation */}
//       {answered && (
//         <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
//           <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
//             {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
//             {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
//           </p>
//           <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
//         </div>
//       )}

//       {/* Next */}
//       {answered && (
//         <button
//           onClick={next}
//           className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
//         >
//           {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
//         </button>
//       )}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Results & Analysis
// ───────────────────────────────────────── */
// function Results({ topicId, answers, onRetry, onHub }) {
//   const topic = QUESTION_BANK[topicId];
//   const score = answers.filter((a) => a.isCorrect).length;
//   const total = answers.length;
//   const pct   = Math.round((score / total) * 100);
//   const c     = colorMap[topic.color] || colorMap.cyan;

//   const grade =
//     pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
//     pct >= 75 ? { label: "Excellent",   emoji: "🌟", color: "text-green-400"  } :
//     pct >= 60 ? { label: "Good",        emoji: "👍", color: "text-cyan-400"   } :
//     pct >= 40 ? { label: "Fair",        emoji: "📖", color: "text-yellow-400" } :
//                 { label: "Needs Work",  emoji: "💪", color: "text-red-400"    };

//   const wrongOnes  = answers.filter((a) => !a.isCorrect);
//   const suggestions =
//     pct < 60 ? [
//       `📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`,
//       "📝 Focus on definitions and recurrences first before solving problems.",
//       "🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.",
//     ] : pct < 80 ? [
//       `✅ Good foundation in ${topic.label}! Practice more edge cases.`,
//       "📖 Review the questions you got wrong — explanations are shown below.",
//       "🚀 Try LeetCode easy and medium problems on this topic.",
//     ] : [
//       `🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`,
//       "⚡ Try GATE Previous Year Questions on this topic.",
//       "🔗 Connect this topic to related areas for interview preparation.",
//     ];

//   const weakTopics = wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...");

//   return (
//     /* ✅ FIXED: was max-w-3xl px-8 */
//     <div className={`${WRAP_NARROW} py-12`}>
//       {/* Score card */}
//       <div className="text-center mb-10">
//         <div className="text-6xl mb-3">{grade.emoji}</div>
//         <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
//         <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
//         <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
//         <p className="text-slate-400">{score} / {total} correct</p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-3 gap-4 mb-8">
//         {[
//           { label: "Correct",  val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
//           { label: "Wrong",    val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600"     },
//           { label: "Accuracy", val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600"   },
//         ].map(({ label, val, color, bg }) => (
//           <div key={label} className={`border rounded-2xl p-5 text-center ${bg}`}>
//             <p className={`text-3xl font-bold ${color}`}>{val}</p>
//             <p className="text-slate-400 text-sm mt-1">{label}</p>
//           </div>
//         ))}
//       </div>

//       {/* Score bar */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//         <div className="flex justify-between text-sm text-slate-400 mb-2">
//           <span>Score</span><span>{score}/{total}</span>
//         </div>
//         <div className="bg-slate-800 rounded-full h-4 mb-4">
//           <div
//             className={`h-4 rounded-full transition-all duration-1000 ${pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
//             style={{ width: `${pct}%` }}
//           />
//         </div>
//         <div className="flex justify-between text-xs text-slate-500">
//           <span>0%</span>
//           <span className="text-yellow-400">50% Pass</span>
//           <span className="text-green-400">75% Good</span>
//           <span>100%</span>
//         </div>
//       </div>

//       {/* Suggestions */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//         <h3 className="text-white font-bold mb-4 flex items-center gap-2">
//           <span>🎯</span> Personalized Study Suggestions
//         </h3>
//         <ul className="space-y-3">
//           {suggestions.map((s, i) => (
//             <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
//               <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
//             </li>
//           ))}
//         </ul>
//         {weakTopics.length > 0 && (
//           <div className="mt-5 pt-5 border-t border-slate-800">
//             <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
//             <ul className="space-y-2">
//               {weakTopics.map((t, i) => (
//                 <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
//                   <span className="text-red-400 shrink-0">•</span>{t}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         )}
//       </div>

//       {/* Breakdown */}
//       <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
//         <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
//         <div className="space-y-4">
//           {answers.map((a, i) => (
//             <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
//               <div className="flex items-start gap-3">
//                 <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
//                   {a.isCorrect ? "✓" : "✗"}
//                 </span>
//                 <div className="flex-1">
//                   <p className="text-white text-sm font-medium mb-2 leading-5">Q{i + 1}. {a.question}</p>
//                   <p className="text-xs text-slate-400 mb-1">
//                     Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
//                   </p>
//                   {!a.isCorrect && <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>}
//                   <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Actions */}
//       <div className="flex gap-4">
//         <button
//           onClick={onRetry}
//           className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
//         >
//           🔁 Retry Same Topic
//         </button>
//         <button
//           onClick={onHub}
//           className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all"
//         >
//           ← All Topics
//         </button>
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────
//    Main Quiz Page
// ───────────────────────────────────────── */
// export default function Quiz() {
//   const [phase,   setPhase]   = useState("hub");
//   const [topicId, setTopicId] = useState(null);
//   const [answers, setAnswers] = useState([]);

//   const startQuiz  = (id)  => { setTopicId(id); setAnswers([]); setPhase("quiz"); };
//   const finishQuiz = (ans) => { setAnswers(ans); setPhase("results"); };
//   const retry      = ()    => { setAnswers([]); setPhase("quiz"); };

//   return (
//     <div className="bg-slate-950 min-h-screen text-white">
//       <Navbar />
//       {phase === "hub"     && <QuizHub   onStart={startQuiz} />}
//       {phase === "quiz"    && <ActiveQuiz topicId={topicId}  onFinish={finishQuiz} />}
//       {phase === "results" && <Results   topicId={topicId}  answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
//     </div>
//   );
// }




















































// import { useState, useEffect, useRef } from "react";
// import Navbar from "../components/Navbar";

// /* ─────────────────────────────────────────
//    QUESTION BANK — 20+ per topic, GATE/AKTU focused
// ───────────────────────────────────────── */

// const QUESTION_BANK = {

//   arrays: {
//     label: "Arrays",
//     icon: "📦",
//     color: "cyan",
//     questions: [
//       { q: "What is the time complexity of accessing an element at index i in an array?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Arrays store elements in contiguous memory — index-based access uses base_address + i×size, a single arithmetic operation." },
//       { q: "What is the worst-case time complexity of linear search?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "In the worst case the element is at the last position or not present, requiring n comparisons." },
//       { q: "For an array of size n, how many passes does Bubble Sort make in the worst case?", opts: ["n", "n-1", "n/2", "log n"], ans: "n-1", exp: "After n-1 passes, the largest n-1 elements are in their correct positions — the last one is automatically correct." },
//       { q: "What is the time complexity of reversing an array in-place?", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Each element is swapped once using two pointers moving toward the center — n/2 swaps = O(n)." },
//       { q: "Which technique is used to find the maximum subarray sum in O(n)?", opts: ["Divide and Conquer", "Kadane's Algorithm", "Binary Search", "Sliding Window"], ans: "Kadane's Algorithm", exp: "Kadane's Algorithm maintains a running max_current and max_global, processing each element once in O(n)." },
//       { q: "What is the space complexity of the standard merge sort on arrays?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge sort requires an auxiliary array of size n for the merge step." },
//       { q: "In a 2D array stored in row-major order, element A[i][j] is at position:", opts: ["i*n + j", "j*m + i", "i*j + n", "n*j + i"], ans: "i*n + j", exp: "Row-major: A[i][j] = base + (i × number_of_columns + j). For n columns: i*n + j." },
//       { q: "What is the time complexity of rotating an array of n elements by k positions?", opts: ["O(1)", "O(k)", "O(n)", "O(n*k)"], ans: "O(n)", exp: "Using the three-reversal algorithm: reverse first k, reverse remaining n-k, reverse all — each reversal is O(n) total." },
//       { q: "Which data structure is best for implementing a dynamic array?", opts: ["Linked List", "Stack", "ArrayList / Vector", "Queue"], ans: "ArrayList / Vector", exp: "ArrayList/Vector doubles capacity when full (amortized O(1) append) while maintaining O(1) random access." },
//       { q: "What is the best case time complexity of insertion sort?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], ans: "O(n)", exp: "When the array is already sorted, insertion sort makes one comparison per element with no shifts — O(n) total." },
//       { q: "The two-pointer technique is most effective for problems on:", opts: ["Unsorted arrays only", "Sorted arrays or when sum/product conditions apply", "Arrays with duplicates only", "Multi-dimensional arrays"], ans: "Sorted arrays or when sum/product conditions apply", exp: "Two pointers moving inward work on sorted arrays (pair sum, triplets) or with monotonic properties." },
//       { q: "What is the time complexity of finding the second largest element in an unsorted array in a single pass?", opts: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"], ans: "O(n)", exp: "Track both max and second_max in one traversal — each element requires at most 2 comparisons." },
//       { q: "Prefix sum array allows range sum queries in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "After O(n) preprocessing to build prefix[], range sum [l, r] = prefix[r] - prefix[l-1] in O(1)." },
//       { q: "Which algorithm finds the majority element (appears > n/2 times) in O(n) time and O(1) space?", opts: ["Linear search", "Moore's Voting Algorithm", "Binary search", "Kadane's Algorithm"], ans: "Moore's Voting Algorithm", exp: "Moore's Voting maintains a candidate and count — correct majority element survives all cancellations." },
//       { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "Each step eliminates half the remaining elements — maximum iterations = log₂(n)." },
//       { q: "Merge of two sorted arrays of sizes m and n requires how much extra space?", opts: ["O(1)", "O(m)", "O(n)", "O(m+n)"], ans: "O(m+n)", exp: "A third auxiliary array of size m+n is needed to hold all merged elements." },
//       { q: "The sliding window technique reduces time complexity of subarray problems from:", opts: ["O(n) to O(log n)", "O(n²) to O(n)", "O(n³) to O(n²)", "O(2ⁿ) to O(n)"], ans: "O(n²) to O(n)", exp: "Instead of recomputing each window from scratch (O(n²)), a sliding window extends/shrinks in O(1) per step." },
//       { q: "Dutch National Flag algorithm sorts an array of 0s, 1s, 2s in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(1) space", "O(n) time O(n) space"], ans: "O(n) time O(1) space", exp: "Three pointers (low, mid, high) partition in a single pass — exactly n-1 comparisons." },
//       { q: "What is the maximum number of elements in an array of size n that can be stored in a stack-allocated array in C?", opts: ["Depends on heap size", "Depends on stack size limit (usually 1–8 MB)", "Unlimited", "Exactly n"], ans: "Depends on stack size limit (usually 1–8 MB)", exp: "Stack memory is limited (typically 1–8 MB in most systems). Large arrays should use heap allocation (malloc/new)." },
//       { q: "In-place partitioning (as in Quick Sort) achieves space complexity of:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "In-place partitioning only swaps elements within the existing array — no extra array needed, O(1) auxiliary space." },
//     ]
//   },

//   sorting: {
//     label: "Sorting",
//     icon: "🔢",
//     color: "yellow",
//     questions: [
//       { q: "Which sorting algorithm has the best average-case time complexity?", opts: ["Bubble Sort", "Selection Sort", "Quick Sort", "Insertion Sort"], ans: "Quick Sort", exp: "Quick Sort's average case is O(n log n) with small constants — faster in practice than Merge Sort for most inputs." },
//       { q: "Which sort is stable AND in-place?", opts: ["Merge Sort", "Heap Sort", "Quick Sort", "Insertion Sort"], ans: "Insertion Sort", exp: "Insertion Sort is both stable (equal elements keep original order) and in-place (O(1) extra space)." },
//       { q: "What is the worst-case time complexity of Quick Sort?", opts: ["O(n log n)", "O(n)", "O(n²)", "O(log n)"], ans: "O(n²)", exp: "Worst case occurs when the pivot is always the smallest or largest element — each partition produces one empty and one n-1 subarray." },
//       { q: "Counting Sort is NOT suitable when:", opts: ["Array has duplicates", "Array is nearly sorted", "Range of values is very large compared to n", "Array has negative numbers without modification"], ans: "Range of values is very large compared to n", exp: "Counting Sort uses O(k) space where k is the range. If k >> n, space and time become impractical." },
//       { q: "Which sorting algorithm is based on the concept of a binary heap?", opts: ["Merge Sort", "Quick Sort", "Heap Sort", "Shell Sort"], ans: "Heap Sort", exp: "Heap Sort builds a Max Heap, then repeatedly extracts the maximum to sort the array in O(n log n)." },
//       { q: "The number of inversions in an array measures:", opts: ["The array's sum", "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", "The number of duplicates", "The maximum element"], ans: "How far the array is from sorted — how many (i,j) pairs have i<j but arr[i]>arr[j]", exp: "Inversions count pairs that are out of order. 0 inversions = sorted, n(n-1)/2 = reverse sorted. Merge Sort counts inversions in O(n log n)." },
//       { q: "Merge Sort is preferred over Quick Sort for linked lists because:", opts: ["Merge Sort is always faster", "Merge Sort doesn't require random access — only sequential traversal", "Merge Sort uses less memory", "Linked lists cannot be sorted by Quick Sort"], ans: "Merge Sort doesn't require random access — only sequential traversal", exp: "Quick Sort's partition relies on index-based random access which is O(n) on linked lists. Merge Sort only needs sequential traversal." },
//       { q: "What is the time complexity of Radix Sort for n numbers each having d digits?", opts: ["O(n)", "O(nd)", "O(n log n)", "O(d × n log n)"], ans: "O(nd)", exp: "Radix Sort applies a stable counting sort (O(n)) d times — once per digit position — giving O(nd) total." },
//       { q: "Timsort (used in Python and Java) is a hybrid of:", opts: ["Bubble Sort + Quick Sort", "Insertion Sort + Merge Sort", "Heap Sort + Counting Sort", "Shell Sort + Quick Sort"], ans: "Insertion Sort + Merge Sort", exp: "Timsort splits the array into small runs (sorted with insertion sort) and merges them — combining the best of both algorithms." },
//       { q: "Shell Sort is an improvement over which basic sorting algorithm?", opts: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], ans: "Insertion Sort", exp: "Shell Sort reduces the inversion count quickly by comparing elements far apart (gap sequence), then finishes with a standard insertion sort pass." },
//       { q: "What makes a sorting algorithm 'stable'?", opts: ["It sorts in O(n log n) always", "Equal elements maintain their original relative order after sorting", "It uses O(1) extra space", "It works on any data type"], ans: "Equal elements maintain their original relative order after sorting", exp: "Stability matters when sorting by multiple keys — e.g. sort by name, then by age; a stable sort preserves name order among equal ages." },
//       { q: "Which sort performs the fewest swaps among O(n²) sorting algorithms?", opts: ["Bubble Sort", "Insertion Sort", "Selection Sort", "Shell Sort"], ans: "Selection Sort", exp: "Selection Sort performs exactly n-1 swaps regardless of input — it always swaps the minimum directly to its position." },
//       { q: "The lower bound for comparison-based sorting is:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: "O(n log n)", exp: "Proven using decision tree analysis: n! possible orderings require at least log₂(n!) ≈ n log n comparisons in the worst case." },
//       { q: "Bucket Sort achieves O(n) average time when:", opts: ["Input is sorted", "Input is uniformly distributed across the range", "All elements are equal", "Input is reverse sorted"], ans: "Input is uniformly distributed across the range", exp: "With uniform distribution, each bucket gets O(1) elements on average, making the per-bucket sorting negligible." },
//       { q: "What is the space complexity of Merge Sort?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: "O(n)", exp: "Merge Sort requires an auxiliary array of size n for the merge step, plus O(log n) recursion stack — dominant term is O(n)." },
//       { q: "Which pivot selection strategy helps avoid Quick Sort's O(n²) worst case?", opts: ["Always first element", "Always last element", "Median of three (first, middle, last)", "Always second element"], ans: "Median of three (first, middle, last)", exp: "Median-of-three avoids picking the extreme as pivot on sorted/reverse-sorted inputs, giving more balanced partitions." },
//       { q: "Insertion Sort outperforms Quick Sort when:", opts: ["n is large", "Array is nearly sorted or n is small (n < 10-20)", "Array has many duplicates", "Array is reverse sorted"], ans: "Array is nearly sorted or n is small (n < 10-20)", exp: "For nearly sorted arrays, insertion sort is O(n). For small n, its simplicity beats Quick Sort's recursion overhead. That's why Timsort uses it for small runs." },
//       { q: "Which algorithm sorts integers in O(n + k) where k is the maximum value?", opts: ["Radix Sort", "Bucket Sort", "Counting Sort", "Merge Sort"], ans: "Counting Sort", exp: "Counting Sort counts occurrences (O(n)), builds prefix sums (O(k)), and places elements (O(n)) — total O(n+k)." },
//       { q: "Heap Sort has guaranteed O(n log n) but is less popular than Quick Sort in practice because:", opts: ["It's not stable", "Poor cache performance — heap operations access non-contiguous memory", "It uses O(n) extra space", "It cannot sort all data types"], ans: "Poor cache performance — heap operations access non-contiguous memory", exp: "Heap's parent-child index jumps (i, 2i+1, 2i+2) cause frequent cache misses, while Quick Sort's sequential scans are cache-friendly." },
//       { q: "What is the best case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], ans: "O(n log n)", exp: "Merge Sort always divides and merges regardless of input order — O(n log n) in best, average, and worst cases." },
//     ]
//   },

//   stackqueue: {
//     label: "Stack & Queue",
//     icon: "📚",
//     color: "purple",
//     questions: [
//       { q: "Which principle does a Stack follow?", opts: ["FIFO", "LIFO", "Random", "Priority"], ans: "LIFO", exp: "Stack = Last In First Out. The last element pushed is the first one popped." },
//       { q: "Which principle does a Queue follow?", opts: ["LIFO", "FIFO", "Random", "Sorted order"], ans: "FIFO", exp: "Queue = First In First Out. Elements are dequeued in the same order they were enqueued." },
//       { q: "What is the time complexity of push and pop operations on a Stack?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Both push and pop only operate on the top element — no traversal needed, constant time." },
//       { q: "Which data structure is used to implement BFS traversal?", opts: ["Stack", "Queue", "Heap", "Hash Map"], ans: "Queue", exp: "BFS explores level by level — enqueue all neighbours, dequeue to process. FIFO order matches level-order traversal." },
//       { q: "Which data structure is used to implement DFS traversal?", opts: ["Queue", "Stack", "Heap", "Linked List"], ans: "Stack", exp: "DFS explores as deep as possible — push neighbours, pop to go deeper. Recursion implicitly uses the call stack." },
//       { q: "What is Stack Overflow?", opts: ["Popping from an empty stack", "Pushing onto a full (fixed-size) stack", "Accessing middle element", "Sorting the stack"], ans: "Pushing onto a full (fixed-size) stack", exp: "Stack Overflow occurs when you try to push onto a stack that has reached its maximum capacity — no more space." },
//       { q: "What is Stack Underflow?", opts: ["Pushing onto a full stack", "Popping from an empty stack", "Peek on a non-empty stack", "Creating a new stack"], ans: "Popping from an empty stack", exp: "Stack Underflow occurs when you try to pop from a stack that has no elements — nothing to remove." },
//       { q: "How many stacks are needed to implement a Queue using stacks?", opts: ["1", "2", "3", "4"], ans: "2", exp: "One stack for enqueue, one for dequeue. Transfer elements from enqueue stack to dequeue stack when dequeue stack is empty." },
//       { q: "In a circular queue of capacity n, the maximum number of elements that can be stored is:", opts: ["n", "n-1", "n+1", "n/2"], ans: "n-1", exp: "To distinguish between full and empty conditions without extra flags, one slot is kept empty. Actual capacity = n-1." },
//       { q: "The 'next greater element' problem is most efficiently solved using:", opts: ["Two nested loops O(n²)", "Monotonic Stack in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Monotonic Stack in O(n)", exp: "A monotonic decreasing stack: push elements; when current > stack top, top's 'next greater' is the current element. One pass = O(n)." },
//       { q: "Which traversal of a Binary Tree naturally uses a Queue?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Level Order", exp: "Level Order visits nodes level by level — enqueueing children of each processed node gives FIFO = top-to-bottom, left-to-right order." },
//       { q: "Infix to Postfix conversion uses which data structure?", opts: ["Queue", "Stack", "Array only", "Heap"], ans: "Stack", exp: "An operator stack holds pending operators; when a higher-precedence operator arrives or brackets close, operators are popped to output." },
//       { q: "Evaluating a Postfix expression uses:", opts: ["Two stacks", "One operand stack", "A queue", "Recursion only"], ans: "One operand stack", exp: "Push operands; when an operator is encountered, pop two operands, compute, push result back. One stack is sufficient." },
//       { q: "A Deque (Double-Ended Queue) supports:", opts: ["Insert/Delete at front only", "Insert/Delete at rear only", "Insert/Delete at both front and rear", "Insert anywhere, Delete from front"], ans: "Insert/Delete at both front and rear", exp: "Deque = Double-Ended Queue. It generalizes both stack (LIFO) and queue (FIFO) by allowing operations at both ends." },
//       { q: "The 'Min Stack' problem asks for a stack that returns the minimum in:", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Use an auxiliary stack that tracks the current minimum — push min(current, aux.top()) onto the aux stack with every push. O(1) getMin." },
//       { q: "What is the best C++ STL container for implementing a stack?", opts: ["std::queue", "std::stack", "std::deque used directly", "std::list"], ans: "std::stack", exp: "std::stack is the dedicated container adapter for stack operations (push, pop, top) — internally uses std::deque by default." },
//       { q: "A Priority Queue dequeues elements based on:", opts: ["Insertion order (FIFO)", "Reverse insertion order (LIFO)", "Priority (highest or lowest first)", "Alphabetical order always"], ans: "Priority (highest or lowest first)", exp: "Priority Queue always dequeues the element with the highest (or lowest) priority — typically implemented with a heap for O(log n) operations." },
//       { q: "Undo functionality in a text editor is best implemented using:", opts: ["Queue", "Stack", "Linked List", "Array"], ans: "Stack", exp: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it — LIFO perfectly models undo." },
//       { q: "The Balanced Parentheses problem using a stack runs in:", opts: ["O(n²)", "O(n log n)", "O(n) time O(n) space", "O(1) time O(1) space"], ans: "O(n) time O(n) space", exp: "One pass through the string (O(n)), with the stack potentially holding all opening brackets (O(n) space)." },
//       { q: "In a standard Queue implemented using a circular array, front and rear pointers advance using:", opts: ["front++, rear++", "(front+1)%n, (rear+1)%n (modulo arithmetic)", "front--, rear--", "front=0, rear++"], ans: "(front+1)%n, (rear+1)%n (modulo arithmetic)", exp: "Modulo arithmetic wraps the pointer around to index 0 after reaching the end — enabling circular reuse of the array." },
//     ]
//   },

//   linkedlist: {
//     label: "Linked List",
//     icon: "🔗",
//     color: "green",
//     questions: [
//       { q: "What is the time complexity of inserting a node at the head of a singly linked list?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "Just create a new node, point it to the current head, and update head — no traversal needed." },
//       { q: "What algorithm detects a cycle in a linked list in O(n) time and O(1) space?", opts: ["Binary Search", "Floyd's Tortoise and Hare", "Merge Sort", "Hash Set approach"], ans: "Floyd's Tortoise and Hare", exp: "Slow moves 1 step, fast moves 2 steps. If a cycle exists, they must eventually meet inside the loop." },
//       { q: "What is the time complexity of finding the middle of a linked list in a single pass?", opts: ["O(n²)", "O(n)", "O(log n)", "O(1)"], ans: "O(n)", exp: "Using slow/fast pointers: fast moves 2 steps per iteration, slow moves 1 — when fast reaches end, slow is at the middle." },
//       { q: "What is the main advantage of a Doubly Linked List over a Singly Linked List?", opts: ["Uses less memory", "Allows O(1) random access", "Allows backward traversal", "Cannot form cycles"], ans: "Allows backward traversal", exp: "Each doubly linked node has a prev pointer, enabling traversal in both directions — useful for LRU cache, undo/redo." },
//       { q: "Which linked list type has its last node pointing back to the head?", opts: ["Singly Linked List", "Doubly Linked List", "Circular Linked List", "Skip List"], ans: "Circular Linked List", exp: "In a circular linked list, the last node's next pointer points to the head instead of NULL — forming a loop." },
//       { q: "To reverse a singly linked list iteratively, you need how many pointers?", opts: ["1 (just current)", "2 (prev and current)", "3 (prev, current, next)", "4"], ans: "3 (prev, current, next)", exp: "prev to track the reversed part, current to traverse, next to save the next node before reversing the link." },
//       { q: "Detecting the start of a cycle (after finding it exists) requires:", opts: ["Another Floyd's run only", "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", "Count steps in the cycle", "Reverse the list"], ans: "Move one pointer to head, keep other at meeting point, both advance one step at a time — they meet at cycle start", exp: "Mathematical proof: distance from head to cycle start equals distance from meeting point to cycle start at same speed." },
//       { q: "An LRU Cache is most efficiently implemented using:", opts: ["Array + sorting", "Doubly Linked List + Hash Map", "Stack", "Binary Search Tree"], ans: "Doubly Linked List + Hash Map", exp: "Hash Map gives O(1) node lookup; Doubly Linked List gives O(1) move-to-front and deletion — combined O(1) get and put." },
//       { q: "What is the time complexity of deleting a node in a doubly linked list given a pointer to that node?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With prev and next pointers, just update neighbour links — no traversal needed. This is impossible in O(1) for a singly linked list without the previous node." },
//       { q: "The 'Merge Two Sorted Linked Lists' problem runs in:", opts: ["O(n²)", "O(n log n)", "O(m+n)", "O(m×n)"], ans: "O(m+n)", exp: "One pointer on each list — compare heads and advance the smaller one each step. Total steps = m+n comparisons." },
//       { q: "To check if a linked list is a palindrome in O(1) space:", opts: ["Copy to array", "Use a stack", "Find middle, reverse second half, compare both halves", "Recursion"], ans: "Find middle, reverse second half, compare both halves", exp: "Find middle (slow/fast), reverse second half in-place, compare — both O(n) time and O(1) extra space." },
//       { q: "In a singly linked list, what does a tail pointer maintain?", opts: ["Nothing useful", "O(1) tail insertion instead of O(n)", "O(1) deletion from tail", "O(1) random access"], ans: "O(1) tail insertion instead of O(n)", exp: "Without a tail pointer, insertAtTail requires O(n) traversal. A maintained tail pointer makes it O(1)." },
//       { q: "Floyd's cycle detection algorithm uses what approach pattern?", opts: ["Greedy", "Dynamic Programming", "Two-pointer (slow and fast)", "Backtracking"], ans: "Two-pointer (slow and fast)", exp: "Two pointers at different speeds — if there's a cycle, the fast pointer loops and eventually catches the slow pointer." },
//       { q: "Removing the Nth node from the end of a linked list in one pass uses:", opts: ["Recursion only", "Two pointers with a gap of N between them", "Counting the length first", "Reversing the list"], ans: "Two pointers with a gap of N between them", exp: "Advance fast N steps ahead, then move both — when fast reaches end, slow is just before the node to remove." },
//       { q: "What is the extra memory overhead of a doubly linked list compared to an array of the same n elements?", opts: ["No overhead", "One pointer per node (prev only)", "Two pointers per node (next + prev)", "Three pointers per node"], ans: "Two pointers per node (next + prev)", exp: "Each doubly linked node needs two extra pointer fields compared to an array element — 2n extra pointer-sized values." },
//       { q: "Which real-world OS concept directly uses a circular linked list?", opts: ["Memory paging", "Round-Robin CPU scheduling", "File system B-trees", "Virtual memory"], ans: "Round-Robin CPU scheduling", exp: "Processes arranged in a circular linked list; the scheduler cycles through them giving equal time slices — wrapping back to the first after the last." },
//       { q: "Sorting a linked list most efficiently uses:", opts: ["Quick Sort", "Bubble Sort", "Merge Sort", "Heap Sort"], ans: "Merge Sort", exp: "Merge Sort on linked lists is O(n log n) and requires no random access — just pointer manipulation. Quick Sort's partition is O(n²) on worst-case linked lists." },
//       { q: "Flattening a multilevel doubly linked list is best done using:", opts: ["Queue-based BFS", "Recursion/Stack-based DFS to inline child lists", "Sorting", "Binary search"], ans: "Recursion/Stack-based DFS to inline child lists", exp: "DFS: process each node; if it has a child, recursively flatten the child and insert it between current and next." },
//       { q: "Copy List with Random Pointer efficiently in O(n) time O(1) space uses:", opts: ["Hash Map approach", "Interleaving original and cloned nodes in the list", "Two separate passes", "Sorting by address"], ans: "Interleaving original and cloned nodes in the list", exp: "Insert each clone after its original (O(n) pass), set random pointers using original.next.random = original.random.next, then separate the lists." },
//       { q: "The 'find intersection of two linked lists' problem is solved in O(m+n) time by:", opts: ["Hashing all nodes", "Finding lengths, advancing the longer list, then moving together", "Reversing both lists", "Sorting both lists"], ans: "Finding lengths, advancing the longer list, then moving together", exp: "Get lengths m and n, advance the longer by |m-n| steps, then traverse both together — they meet at intersection or both reach NULL." },
//     ]
//   },

//   trees: {
//     label: "Trees & BST",
//     icon: "🌳",
//     color: "emerald",
//     questions: [
//       { q: "In a Binary Tree, what is the maximum number of nodes at level l (root is level 0)?", opts: ["l", "2l", "2^l", "l²"], ans: "2^l", exp: "At level 0: 1 node (2⁰). At level 1: 2 nodes (2¹). At level l: 2^l nodes maximum." },
//       { q: "Inorder traversal of a Binary Search Tree gives:", opts: ["Reverse sorted order", "Sorted ascending order", "Level order", "Random order"], ans: "Sorted ascending order", exp: "BST property: left < root < right. Inorder (Left-Root-Right) visits in strictly increasing order." },
//       { q: "What is the height of a perfect binary tree with n nodes?", opts: ["n-1", "log₂(n)", "n/2", "2n"], ans: "log₂(n)", exp: "A perfect binary tree with n = 2^(h+1) - 1 nodes has height h = log₂(n+1) - 1 ≈ log₂(n)." },
//       { q: "A Complete Binary Tree has a special property that allows it to be stored efficiently in:", opts: ["A linked list", "A plain array using index formulas (left=2i+1, right=2i+2)", "A hash map", "A queue"], ans: "A plain array using index formulas (left=2i+1, right=2i+2)", exp: "Complete trees fill left-to-right with no gaps, so indices map perfectly: parent=(i-1)/2, left=2i+1, right=2i+2." },
//       { q: "The Lowest Common Ancestor (LCA) of two BST nodes p and q (with p.val < q.val) is:", opts: ["Always the root", "The deepest node where p is in left subtree and q is in right subtree", "The node whose value equals (p+q)/2", "The parent of p"], ans: "The deepest node where p is in left subtree and q is in right subtree", exp: "In BST: if both < root, go left; if both > root, go right; if split or equal, current node is LCA." },
//       { q: "What traversal order is safe for deleting all nodes in a binary tree?", opts: ["Preorder", "Inorder", "Postorder", "Level Order"], ans: "Postorder", exp: "Postorder (Left-Right-Root) deletes children before the parent — you never lose access to a subtree before it's freed." },
//       { q: "Time complexity of search, insert, delete in a balanced BST is:", opts: ["O(n)", "O(log n)", "O(1)", "O(n log n)"], ans: "O(log n)", exp: "A balanced BST (AVL, Red-Black) keeps height O(log n) — all operations traverse at most one root-to-leaf path." },
//       { q: "What is the worst-case time complexity of BST operations on an unbalanced (skewed) tree?", opts: ["O(log n)", "O(n)", "O(n²)", "O(1)"], ans: "O(n)", exp: "A skewed BST degenerates to a linked list (height = n-1) — search/insert/delete traverse all n nodes in worst case." },
//       { q: "Level Order traversal of a tree uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Hash Map"], ans: "Queue", exp: "Enqueue the root; dequeue a node, process it, enqueue its children. FIFO order produces left-to-right, top-to-bottom traversal." },
//       { q: "The diameter of a binary tree is:", opts: ["Height × 2", "The longest path between any two nodes (may not pass through root)", "Number of leaf nodes", "Number of internal nodes"], ans: "The longest path between any two nodes (may not pass through root)", exp: "Diameter can bypass the root entirely — found by tracking max(left_height + right_height + 2) at each node during height computation." },
//       { q: "An AVL Tree is a self-balancing BST where:", opts: ["All leaves are at the same level", "Height difference between left and right subtrees of any node is at most 1", "Every node has exactly 2 children", "Keys are stored only in leaf nodes"], ans: "Height difference between left and right subtrees of any node is at most 1", exp: "AVL balance factor = |height(left) - height(right)| ≤ 1. Rotations (single/double) restore balance after insert/delete." },
//       { q: "Constructing a Binary Tree from Preorder and Inorder traversals requires which technique?", opts: ["Binary Search", "Recursion + splitting inorder at root found in preorder", "BFS", "Dynamic Programming"], ans: "Recursion + splitting inorder at root found in preorder", exp: "Preorder's first element is root. Find it in inorder — left part = left subtree, right part = right subtree. Recurse." },
//       { q: "A Red-Black Tree guarantees worst-case O(log n) for all operations because:", opts: ["All leaves are black and at the same depth", "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", "Every node is colored red", "It's always a complete binary tree"], ans: "No red node has a red child AND all root-to-null paths have equal black nodes — limits height to 2log n", exp: "Red-Black constraints guarantee height ≤ 2log₂(n+1), ensuring O(log n) operations without strict AVL balance." },
//       { q: "B-Trees are used in databases and file systems primarily because:", opts: ["They are binary trees", "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", "They use less memory", "They can store only strings"], ans: "Nodes can hold many keys — minimizing disk I/O by keeping the tree shallow", exp: "B-Tree nodes hold m/2 to m keys, keeping height extremely small (log_m(n)) — one disk block per node = minimal I/O." },
//       { q: "What is the time complexity of checking if a binary tree is height-balanced?", opts: ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], ans: "O(n)", exp: "A single post-order traversal checks height and balance simultaneously — O(1) work per node, O(n) total." },
//       { q: "The number of binary trees possible with n nodes is given by:", opts: ["n!", "2ⁿ", "Catalan number Cₙ", "n × (n-1)"], ans: "Catalan number Cₙ", exp: "Cₙ = C(2n,n)/(n+1) = 1,1,2,5,14,42... counts structurally distinct binary trees with n nodes." },
//       { q: "Segment Trees are used for:", opts: ["Sorting arrays", "Range queries (sum, min, max) with point updates in O(log n)", "Graph traversal", "String matching"], ans: "Range queries (sum, min, max) with point updates in O(log n)", exp: "Segment Trees precompute interval results — range queries and point updates both run in O(log n)." },
//       { q: "A Trie (Prefix Tree) is most efficient for:", opts: ["Integer sorting", "Prefix-based string searches (autocomplete, spell check)", "Shortest path", "Range queries"], ans: "Prefix-based string searches (autocomplete, spell check)", exp: "Trie stores strings character by character — prefix lookup is O(length) regardless of number of stored strings." },
//       { q: "Binary Search on a sorted array mimics traversal of:", opts: ["A Random Binary Tree", "A balanced BST with elements at exact positions", "A heap", "A linked list"], ans: "A balanced BST with elements at exact positions", exp: "Each binary search step eliminates half the remaining elements — exactly the same decision as going left/right in a balanced BST." },
//       { q: "Morris Traversal for Inorder traversal achieves:", opts: ["O(n) time O(n) space", "O(n) time O(1) space (no stack or recursion)", "O(log n) time", "O(n²) time"], ans: "O(n) time O(1) space (no stack or recursion)", exp: "Morris Traversal uses threaded binary trees — temporarily links rightmost node of left subtree to current node, allowing backtracking without a stack." },
//     ]
//   },

//   graphs: {
//     label: "Graphs",
//     icon: "🕸️",
//     color: "orange",
//     questions: [
//       { q: "BFS traversal uses which data structure?", opts: ["Stack", "Queue", "Priority Queue", "Heap"], ans: "Queue", exp: "BFS explores all neighbors at current depth before going deeper — Queue's FIFO ensures level-by-level processing." },
//       { q: "DFS traversal uses which data structure (explicitly or implicitly)?", opts: ["Queue", "Stack", "Hash Map", "Heap"], ans: "Stack", exp: "DFS goes as deep as possible before backtracking — a stack (or recursion call stack) supports this LIFO exploration." },
//       { q: "Time complexity of BFS and DFS on a graph with V vertices and E edges?", opts: ["O(V)", "O(E)", "O(V + E)", "O(V × E)"], ans: "O(V + E)", exp: "Each vertex is visited once and each edge is traversed once — giving O(V) for vertices + O(E) for edges = O(V+E)." },
//       { q: "Dijkstra's Algorithm works correctly only when:", opts: ["Graph is directed", "All edge weights are non-negative", "Graph has no cycles", "Graph is connected"], ans: "All edge weights are non-negative", exp: "Dijkstra's greedy property — finalized nodes have their shortest distance — breaks with negative edges." },
//       { q: "Which algorithm detects negative-weight cycles in a directed graph?", opts: ["Dijkstra", "Prim's", "Bellman-Ford", "Floyd-Warshall"], ans: "Bellman-Ford", exp: "Bellman-Ford: if any distance can still be relaxed after V-1 rounds, a negative cycle exists." },
//       { q: "Kruskal's Algorithm builds a Minimum Spanning Tree by:", opts: ["Adding the cheapest edge from current tree", "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", "Running DFS with edge weights", "Using a priority queue starting from vertex 0"], ans: "Sorting all edges and adding them if they don't form a cycle (using Union-Find)", exp: "Kruskal: sort edges by weight, add each if it connects two different components (checked via Union-Find) until n-1 edges added." },
//       { q: "Prim's Algorithm builds a MST by:", opts: ["Sorting all edges globally", "Always adding the minimum-weight edge from the current MST to an unvisited vertex", "Using BFS", "Using topological sort"], ans: "Always adding the minimum-weight edge from the current MST to an unvisited vertex", exp: "Prim's is greedy: grow the MST one vertex at a time by picking the cheapest edge crossing the cut (current MST vs rest)." },
//       { q: "Topological Sort is only possible on:", opts: ["Undirected Graphs", "Directed Acyclic Graphs (DAGs)", "Graphs with negative edges", "Complete Graphs"], ans: "Directed Acyclic Graphs (DAGs)", exp: "Topological sort requires a well-defined order with no circular dependencies — only DAGs guarantee this." },
//       { q: "Floyd-Warshall Algorithm finds:", opts: ["Single-source shortest path", "Minimum Spanning Tree", "All-pairs shortest paths", "Topological order"], ans: "All-pairs shortest paths", exp: "Floyd-Warshall computes shortest paths between every pair (i,j) in O(V³) — handles negative edges but not negative cycles." },
//       { q: "A graph with V vertices in a tree (spanning tree) has exactly:", opts: ["V edges", "V+1 edges", "V-1 edges", "2V edges"], ans: "V-1 edges", exp: "A spanning tree is a connected acyclic subgraph — n vertices connected with exactly n-1 edges (one more would create a cycle)." },
//       { q: "Strongly Connected Components (SCCs) in a directed graph are found using:", opts: ["BFS only", "Kosaraju's or Tarjan's Algorithm", "Dijkstra's Algorithm", "Prim's Algorithm"], ans: "Kosaraju's or Tarjan's Algorithm", exp: "Kosaraju: DFS + transpose graph + DFS in finish-order. Tarjan: single DFS using low-link values. Both find all SCCs in O(V+E)." },
//       { q: "Union-Find (Disjoint Set Union) supports which operations efficiently?", opts: ["Find minimum, Insert, Delete", "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", "Sort elements, Binary search", "BFS, DFS"], ans: "Find(x) — which set contains x, and Union(x,y) — merge sets of x and y", exp: "With union-by-rank and path compression, both Find and Union run in nearly O(1) amortized (inverse Ackermann function)." },
//       { q: "Bipartite Graph can be checked using:", opts: ["DFS/BFS with 2-coloring", "Topological Sort", "Floyd-Warshall", "Prim's Algorithm"], ans: "DFS/BFS with 2-coloring", exp: "Color graph with 2 colors — if any edge connects same-colored nodes, it's not bipartite. BFS/DFS coloring runs in O(V+E)." },
//       { q: "The total degree sum of all vertices in an undirected graph with E edges is:", opts: ["E", "2E", "E/2", "E²"], ans: "2E", exp: "Each edge contributes 1 to each endpoint's degree — so total degree = 2E. This is the Handshaking Lemma." },
//       { q: "In Dijkstra with a Min-Heap, the time complexity is:", opts: ["O(V²)", "O(V log V)", "O((V+E) log V)", "O(VE)"], ans: "O((V+E) log V)", exp: "V extractions (each O(log V)) + E relaxations each potentially pushing to heap (O(log V)) = O((V+E) log V)." },
//       { q: "Which graph traversal algorithm is used to find shortest path in an unweighted graph?", opts: ["DFS", "BFS", "Dijkstra", "Bellman-Ford"], ans: "BFS", exp: "BFS explores level by level — the first time a node is visited is via the shortest (fewest-edge) path. O(V+E) — no weights needed." },
//       { q: "An Euler Circuit exists in a connected undirected graph if and only if:", opts: ["All vertices have odd degree", "Exactly 2 vertices have odd degree", "All vertices have even degree", "No vertex has degree 1"], ans: "All vertices have even degree", exp: "Euler's theorem: an Euler Circuit (visits all edges exactly once, returns to start) exists iff the graph is connected and every vertex has even degree." },
//       { q: "Articulation points in a graph are vertices whose removal:", opts: ["Increases the number of edges", "Increases the connected components (disconnects the graph)", "Creates a cycle", "Makes all degrees equal"], ans: "Increases the connected components (disconnects the graph)", exp: "Removing an articulation point splits the graph — found using Tarjan's bridge-finding algorithm in O(V+E)." },
//       { q: "The space complexity of storing a graph as an Adjacency Matrix vs Adjacency List is:", opts: ["Both O(V+E)", "Matrix: O(V²), List: O(V+E)", "Matrix: O(V+E), List: O(V²)", "Both O(V²)"], ans: "Matrix: O(V²), List: O(V+E)", exp: "Adjacency Matrix always uses V×V space. Adjacency List only stores actual edges — O(V+E), much better for sparse graphs." },
//       { q: "Bellman-Ford Algorithm runs in:", opts: ["O(V log V)", "O(V + E)", "O(VE)", "O(V³)"], ans: "O(VE)", exp: "Bellman-Ford relaxes all E edges in V-1 rounds — giving O(V×E) total. Slower than Dijkstra but handles negative weights." },
//     ]
//   },

//   dp: {
//     label: "Dynamic Programming",
//     icon: "🧩",
//     color: "pink",
//     questions: [
//       { q: "Two mandatory conditions for Dynamic Programming are:", opts: ["Greedy Choice + Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"], ans: "Optimal Substructure + Overlapping Subproblems", exp: "Optimal Substructure: best solution built from best sub-solutions. Overlapping Subproblems: same sub-problems recur — DP stores them." },
//       { q: "Time complexity of Fibonacci using DP vs naive recursion:", opts: ["Both O(n)", "DP: O(n), Naive: O(2ⁿ)", "DP: O(log n), Naive: O(n)", "Both O(2ⁿ)"], ans: "DP: O(n), Naive: O(2ⁿ)", exp: "Naive computes each Fibonacci twice, growing exponentially. DP computes each once and stores it — O(n) total." },
//       { q: "0/1 Knapsack DP solution has time complexity:", opts: ["O(n²)", "O(nW)", "O(n log n)", "O(2ⁿ)"], ans: "O(nW)", exp: "n×W table, each cell filled in O(1) = O(nW). Space: O(nW) or O(W) with 1D rolling array." },
//       { q: "In LCS of two strings of length m and n, dp[i][j] means:", opts: ["Length of strings up to i+j", "LCS of first i chars of X and first j chars of Y", "Number of mismatches", "Edit distance"], ans: "LCS of first i chars of X and first j chars of Y", exp: "dp[i][j] = LCS(X[1..i], Y[1..j]). If X[i]=Y[j]: dp[i-1][j-1]+1. Else: max(dp[i-1][j], dp[i][j-1])." },
//       { q: "The time complexity of standard LCS for strings of length m and n is:", opts: ["O(m+n)", "O(m×n)", "O(m²)", "O(2^(m+n))"], ans: "O(m×n)", exp: "m×n DP table, each cell computed in O(1) — O(mn) time, O(mn) space (reducible to O(min(m,n)))." },
//       { q: "Edit Distance (Levenshtein) dp[i][j] = min edits to convert X[1..i] to Y[1..j]. When X[i] ≠ Y[j]:", opts: ["dp[i-1][j-1] + 1 only", "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", "dp[i][j-1] + 1 only", "dp[i-1][j] + 1 only"], ans: "min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) + 1", exp: "Three operations: delete (dp[i-1][j]+1), insert (dp[i][j-1]+1), replace (dp[i-1][j-1]+1). Take minimum." },
//       { q: "Longest Increasing Subsequence (LIS) standard DP has time complexity:", opts: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"], ans: "O(n²)", exp: "For each i, scan all j<i to find dp[i]=1+max(dp[j]) where arr[j]<arr[i]. O(n) per element × n elements = O(n²)." },
//       { q: "LIS can be solved in O(n log n) using:", opts: ["Merge Sort", "Binary Search on a patience sort 'tails' array", "Hash Map", "Heap"], ans: "Binary Search on a patience sort 'tails' array", exp: "Maintain a 'tails' array where tails[i] = smallest tail of all IS of length i+1. Binary search to find insertion/replacement point." },
//       { q: "In Coin Change (minimum coins), dp[0] is initialized to:", opts: ["1", "Infinity", "0", "-1"], ans: "0", exp: "dp[0] = 0 means 0 coins needed to make amount 0. All others start at infinity (impossible until proven)." },
//       { q: "Matrix Chain Multiplication DP minimizes:", opts: ["Number of matrices", "Total scalar multiplications needed", "Memory usage", "Number of additions"], ans: "Total scalar multiplications needed", exp: "Matrix multiplication is associative but different parenthesizations have wildly different costs. DP finds the optimal grouping." },
//       { q: "The key difference between 0/1 and Unbounded Knapsack in the 1D DP solution is:", opts: ["Different recurrence", "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", "Unbounded doesn't use DP", "0/1 is faster always"], ans: "0/1 traverses capacity RIGHT to LEFT; Unbounded traverses LEFT to RIGHT", exp: "Right-to-left ensures each item is used at most once (reads previous row values). Left-to-right allows reusing items (reads current row)." },
//       { q: "Rod Cutting Problem is similar to which classic DP problem?", opts: ["LCS", "LIS", "Unbounded Knapsack", "Matrix Chain Multiplication"], ans: "Unbounded Knapsack", exp: "Rod cutting: cut rod of length n into pieces to maximize price. Pieces can be reused (same length cut multiple times) = Unbounded Knapsack." },
//       { q: "Memoization is 'Top-Down' because:", opts: ["It starts from the base case", "It starts with the original large problem and recursively breaks it down, caching results", "It uses bottom-up iteration", "It sorts first"], ans: "It starts with the original large problem and recursively breaks it down, caching results", exp: "Top-Down = start from the full problem (top), recurse down to sub-problems, cache on the way back up." },
//       { q: "Tabulation is 'Bottom-Up' because:", opts: ["It uses recursion", "It fills the DP table starting from base cases, building toward the final answer", "It starts from the largest subproblem", "It uses a stack"], ans: "It fills the DP table starting from base cases, building toward the final answer", exp: "Bottom-Up = start from simplest sub-problems (base cases, bottom), fill iteratively until reaching the final answer (top)." },
//       { q: "Which DP pattern does the 'Partition Equal Subset Sum' problem use?", opts: ["LCS pattern", "LIS pattern", "0/1 Knapsack (can we achieve sum W/2?)", "Matrix Chain"], ans: "0/1 Knapsack (can we achieve sum W/2?)", exp: "Partition: can we pick a subset summing to total/2? This is 0/1 Knapsack where W=sum/2 and each item can be taken once." },
//       { q: "Bellman-Ford is a DP algorithm because:", opts: ["It uses a hash map", "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", "It uses recursion", "It sorts edges"], ans: "Each round builds on previous rounds — dp[v][k] = shortest path using at most k edges", exp: "After k rounds, we know shortest paths using ≤ k edges. Round k uses round k-1 results — classic DP structure." },
//       { q: "The Egg Drop Problem DP recurrence at state (eggs, floors) is:", opts: ["dp[e][f] = dp[e][f-1] + 1", "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", "dp[e][f] = dp[e-1][f] + dp[e][f-1]", "dp[e][f] = dp[e][f/2]"], ans: "dp[e][f] = 1 + min over x of (max(dp[e-1][x-1], dp[e][f-x]))", exp: "Drop from floor x: if breaks → dp[e-1][x-1] (one less egg, floors below), if survives → dp[e][f-x] (same eggs, floors above). Worst case = max, minimize over all x." },
//       { q: "Interval DP (like Burst Balloons, Matrix Chain) has general time complexity:", opts: ["O(n)", "O(n²)", "O(n³)", "O(2ⁿ)"], ans: "O(n³)", exp: "O(n²) subproblems (all intervals [i,j]) × O(n) split points k each = O(n³) total for typical interval DP." },
//       { q: "Floyd-Warshall is a DP algorithm with the recurrence:", opts: ["dp[i][j] = dp[i][j] + dp[j][k]", "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", "dp[i][j] = max(dp[i][j], dp[i][k])", "dp[i][j] = dp[k][j] - dp[i][k]"], ans: "dp[i][j] = min(dp[i][j], dp[i][k] + dp[k][j])", exp: "For each intermediate k: can we improve the i→j path by going through k? DP builds up from 0 intermediates to V-1." },
//       { q: "Space optimization in DP is possible when:", opts: ["Always", "The current row/state only depends on a fixed number of previous rows/states", "Only for 1D problems", "Only with memoization"], ans: "The current row/state only depends on a fixed number of previous rows/states", exp: "If dp[i][j] only uses dp[i-1][...], you need just 2 rows (O(n) instead of O(n²)). Fibonacci needs just 2 variables (O(1) instead of O(n))." },
//     ]
//   },

//   hashing: {
//     label: "Hashing",
//     icon: "#️⃣",
//     color: "violet",
//     questions: [
//       { q: "What is the average time complexity of search, insert, delete in a Hash Table?", opts: ["O(n)", "O(log n)", "O(1)", "O(n²)"], ans: "O(1)", exp: "With a good hash function and low load factor, each operation involves one hash computation + one array access = O(1) average." },
//       { q: "What is a Hash Collision?", opts: ["When the hash table is full", "When two different keys produce the same hash value", "When a key is deleted", "When the hash table is resized"], ans: "When two different keys produce the same hash value", exp: "Collision: hash(key1) = hash(key2) despite key1 ≠ key2. All hash tables must handle this." },
//       { q: "Chaining (Open Hashing) resolves collisions by:", opts: ["Finding the next empty slot", "Storing colliding elements in a linked list at each bucket", "Doubling the table size", "Removing the old element"], ans: "Storing colliding elements in a linked list at each bucket", exp: "Each bucket holds a linked list — all keys hashing to the same index are chained together in that list." },
//       { q: "Linear Probing resolves collisions by:", opts: ["Using a linked list", "Checking the next slot (index+1, index+2,...) until an empty slot is found", "Using a secondary hash function", "Deleting the existing key"], ans: "Checking the next slot (index+1, index+2,...) until an empty slot is found", exp: "Linear Probing: if slot h(key) is taken, try h(key)+1, h(key)+2, etc. (mod table size). Suffers from primary clustering." },
//       { q: "Double Hashing uses:", opts: ["Two hash tables", "A second hash function to determine the step size when a collision occurs", "Two linked lists", "Two keys per slot"], ans: "A second hash function to determine the step size when a collision occurs", exp: "Step size = h2(key). Probe sequence: (h1(key) + i×h2(key)) mod m. Avoids clustering better than linear/quadratic probing." },
//       { q: "Load Factor of a hash table is:", opts: ["Number of buckets", "Number of elements / Number of buckets", "Number of collisions", "Hash function output"], ans: "Number of elements / Number of buckets", exp: "Load factor α = n/m. Low α → few collisions. Most implementations rehash (resize) when α exceeds a threshold (e.g. 0.75)." },
//       { q: "The worst-case time complexity for search in a hash table using chaining is:", opts: ["O(1)", "O(log n)", "O(n)", "O(n²)"], ans: "O(n)", exp: "Worst case: all n keys hash to the same bucket, creating a chain of length n — search degenerates to O(n) linked list scan." },
//       { q: "Which hash collision resolution technique suffers from 'Primary Clustering'?", opts: ["Chaining", "Double Hashing", "Linear Probing", "Quadratic Probing"], ans: "Linear Probing", exp: "Long runs of filled slots form (clusters) causing many probes for new insertions — worsens as load factor increases." },
//       { q: "A perfect hash function is one that:", opts: ["Runs in O(1)", "Produces no collisions for a specific set of known keys", "Uses minimal space", "Works for any data type"], ans: "Produces no collisions for a specific set of known keys", exp: "Perfect hashing maps n known keys to n distinct positions — zero collisions. Only achievable when all keys are known in advance." },
//       { q: "Which technique is used to count frequency of elements in an array efficiently?", opts: ["Sorting O(n log n)", "Hash Map in O(n)", "Nested loops O(n²)", "Binary Search O(n log n)"], ans: "Hash Map in O(n)", exp: "One pass through the array, incrementing map[element] for each occurrence — O(1) per element, O(n) total." },
//       { q: "Two Sum problem (find two numbers that add to target) is solved in O(n) using:", opts: ["Sorting + Two Pointers", "Hash Set / Hash Map", "Binary Search", "Brute Force"], ans: "Hash Set / Hash Map", exp: "For each element x, check if (target - x) is in the hash set (O(1)). One pass = O(n). Store visited elements in the set." },
//       { q: "Rehashing is triggered when:", opts: ["A collision occurs", "The load factor exceeds a threshold (typically 0.7-0.75)", "A key is deleted", "The table is empty"], ans: "The load factor exceeds a threshold (typically 0.7-0.75)", exp: "When load factor is too high, collision rate rises. Rehashing creates a larger table (typically 2× size) and re-inserts all elements." },
//       { q: "Which data structure provides O(1) average insertion, deletion, and search?", opts: ["Sorted Array", "Balanced BST", "Hash Table", "Linked List"], ans: "Hash Table", exp: "Hash Table: O(1) average for all three. Balanced BST: O(log n). Sorted Array: O(log n) search but O(n) insert/delete." },
//       { q: "A HashSet differs from a HashMap in that:", opts: ["HashSet is faster", "HashSet only stores keys (no values) — used for membership testing", "HashSet allows duplicates", "HashSet is ordered"], ans: "HashSet only stores keys (no values) — used for membership testing", exp: "HashSet: O(1) contains/add/remove, only stores unique keys. HashMap: stores key-value pairs. Both use hashing internally." },
//       { q: "The Birthday Paradox relates to hashing because:", opts: ["It proves hashing is impossible", "It shows that collisions become likely with surprisingly few elements (~√table_size)", "It guarantees no collisions", "It applies only to integer keys"], ans: "It shows that collisions become likely with surprisingly few elements (~√table_size)", exp: "With ~√n elements in a table of size n, collision probability exceeds 50% — much sooner than most expect. Hash functions must handle this." },
//       { q: "Rabin-Karp Algorithm uses hashing for:", opts: ["Sorting", "String Pattern Matching in O(n+m) average", "Graph traversal", "Shortest path"], ans: "String Pattern Matching in O(n+m) average", exp: "Rabin-Karp: compute rolling hash of the pattern and each text window. Compare hashes first (O(1)), then verify character-by-character only on hash match." },
//       { q: "Consistent Hashing is used in:", opts: ["Sorting databases", "Distributed systems to minimize key remapping when servers are added/removed", "Graph algorithms", "String matching"], ans: "Distributed systems to minimize key remapping when servers are added/removed", exp: "Consistent Hashing arranges servers and keys on a ring — adding/removing a server only remaps keys from one neighbor, not all keys." },
//       { q: "To find if two strings are anagrams, the most efficient approach is:", opts: ["Sort both O(n log n)", "Count character frequencies using hash map in O(n)", "Check all permutations O(n!)", "Two nested loops O(n²)"], ans: "Count character frequencies using hash map in O(n)", exp: "Build frequency map for string 1, subtract frequencies for string 2 — if all frequencies are 0, they are anagrams. O(n) time O(1) space (26 chars)." },
//       { q: "C++ unordered_map vs map: which has O(1) average and which has O(log n) guaranteed?", opts: ["Both O(1)", "map: O(1), unordered_map: O(log n)", "unordered_map: O(1) avg, map: O(log n) guaranteed", "Both O(log n)"], ans: "unordered_map: O(1) avg, map: O(log n) guaranteed", exp: "unordered_map uses hashing (O(1) avg, O(n) worst). map uses Red-Black Tree — guaranteed O(log n) for all operations." },
//       { q: "The Longest Subarray with Sum K problem is most efficiently solved using:", opts: ["Brute force O(n²)", "Prefix Sum + Hash Map in O(n)", "Binary Search O(n log n)", "Sorting O(n log n)"], ans: "Prefix Sum + Hash Map in O(n)", exp: "Store prefix sums in a hash map. For each index i, check if (prefix[i] - K) exists in the map — if yes, found a valid subarray. O(1) per element." },
//     ]
//   },

// };

// const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
//     id, label, icon, color,
//     count: QUESTION_BANK[id].questions.length,
// }));

// const TIMER_SECONDS = 30;

// const colorMap = {
//     cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",  text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500" },
//     yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30",text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500" },
//     purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30",text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500" },
//     green:   { bg: "bg-green-500/10",   border: "border-green-500/30", text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500" },
//     emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400",btn: "bg-emerald-500", ring: "bg-emerald-500" },
//     orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30",text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500" },
//     pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",  text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500" },
//     violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30",text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500" },
// };

// /* ─────────────────────────────────────────
//    Hub — topic selection
// ───────────────────────────────────────── */
// function QuizHub({ onStart }) {
//     return (
//         <div className="max-w-5xl mx-auto px-8 py-16">
//             <div className="text-center mb-14">
//                 <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-5">🎯</div>
//                 <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">AKTU &amp; GATE Focused</p>
//                 <h1 className="text-5xl font-bold text-white mb-5">Topic-wise MCQ Quizzes</h1>
//                 <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-8">
//                     20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
//                     detailed results, and personalized study suggestions.
//                 </p>
//             </div>

//             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
//                 {TOPIC_LIST.map(({ id, label, icon, color, count }) => {
//                     const c = colorMap[color];
//                     return (
//                         <button key={id} onClick={() => onStart(id)}
//                             className={`${c.bg} ${c.border} border rounded-2xl p-6 text-left hover:scale-105 transition-all duration-200 group`}>
//                             <div className="text-4xl mb-4">{icon}</div>
//                             <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
//                             <p className="text-slate-400 text-sm">{count} questions</p>
//                             <p className="text-slate-500 text-xs mt-1">GATE &amp; AKTU pattern</p>
//                             <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
//                                 Start Quiz
//                                 <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
//                             </div>
//                         </button>
//                     );
//                 })}
//             </div>

//             <div className="mt-12 bg-slate-900 border border-slate-800 rounded-2xl p-6 grid sm:grid-cols-4 gap-6 text-center">
//                 {[
//                     { num: `${Object.keys(QUESTION_BANK).length}`, label: "Topics" },
//                     { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`, label: "Total Questions" },
//                     { num: "30s", label: "Per Question" },
//                     { num: "100%", label: "GATE & AKTU Focused" },
//                 ].map(({ num, label }) => (
//                     <div key={label}>
//                         <p className="text-2xl font-bold text-cyan-400">{num}</p>
//                         <p className="text-slate-400 text-sm mt-1">{label}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Active Quiz
// ───────────────────────────────────────── */
// function ActiveQuiz({ topicId, onFinish }) {
//     const topic = QUESTION_BANK[topicId];
//     const questions = topic.questions;
//     const [idx, setIdx] = useState(0);
//     const [selected, setSelected] = useState(null);
//     const [answers, setAnswers] = useState([]);
//     const [timer, setTimer] = useState(TIMER_SECONDS);
//     const [expired, setExpired] = useState(false);
//     const timerRef = useRef(null);
//     const c = colorMap[topic.color] || colorMap.cyan;

//     const q = questions[idx];

//     const startTimer = () => {
//         clearInterval(timerRef.current);
//         setTimer(TIMER_SECONDS);
//         setExpired(false);
//         timerRef.current = setInterval(() => {
//             setTimer((t) => {
//                 if (t <= 1) {
//                     clearInterval(timerRef.current);
//                     setExpired(true);
//                     return 0;
//                 }
//                 return t - 1;
//             });
//         }, 1000);
//     };

//     useEffect(() => {
//         startTimer();
//         return () => clearInterval(timerRef.current);
//     }, [idx]);

//     const choose = (opt) => {
//         if (selected || expired) return;
//         clearInterval(timerRef.current);
//         setSelected(opt);
//     };

//     const next = () => {
//         const newAnswers = [...answers, {
//             question: q.q,
//             selected: selected || "⏱ Time up",
//             correct: q.ans,
//             explanation: q.exp,
//             isCorrect: selected === q.ans,
//         }];
//         setAnswers(newAnswers);
//         setSelected(null);
//         setExpired(false);
//         if (idx + 1 < questions.length) {
//             setIdx(idx + 1);
//         } else {
//             onFinish(newAnswers);
//         }
//     };

//     const timerPct = (timer / TIMER_SECONDS) * 100;
//     const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
//     const answered = selected || expired;

//     return (
//         <div className="max-w-3xl mx-auto px-8 py-12">
//             {/* Header */}
//             <div className="flex items-center justify-between mb-6">
//                 <div>
//                     <span className="text-2xl mr-2">{topic.icon}</span>
//                     <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
//                 </div>
//                 <div className="text-slate-400 text-sm font-mono">
//                     {idx + 1} / {questions.length}
//                 </div>
//             </div>

//             {/* Progress bar */}
//             <div className="bg-slate-800 rounded-full h-2 mb-6">
//                 <div className={`${c.ring} h-2 rounded-full transition-all duration-300`}
//                     style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
//             </div>

//             {/* Timer */}
//             <div className="flex items-center gap-3 mb-6">
//                 <div className="flex-1 bg-slate-800 rounded-full h-3">
//                     <div className={`${timerColor} h-3 rounded-full transition-all duration-1000`}
//                         style={{ width: `${timerPct}%` }} />
//                 </div>
//                 <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
//                     {timer}s
//                 </span>
//             </div>

//             {/* Question */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-6">
//                 <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
//                 <h2 className="text-xl text-white font-semibold leading-8">{q.q}</h2>
//             </div>

//             {/* Options */}
//             <div className="grid gap-3 mb-6">
//                 {q.opts.map((opt, i) => {
//                     let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
//                     if (answered) {
//                         if (opt === q.ans) style = "bg-green-500/20 border-green-500 text-green-300";
//                         else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
//                         else style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
//                     }
//                     return (
//                         <button key={i} onClick={() => choose(opt)}
//                             className={`p-4 rounded-xl text-left border-2 transition-all text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}>
//                             <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
//                             {opt}
//                         </button>
//                     );
//                 })}
//             </div>

//             {/* Explanation */}
//             {answered && (
//                 <div className={`rounded-xl p-5 mb-6 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}>
//                     <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
//                         {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
//                         {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
//                     </p>
//                     <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
//                 </div>
//             )}

//             {/* Next button */}
//             {answered && (
//                 <button onClick={next}
//                     className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
//                     {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
//                 </button>
//             )}
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Results & Analysis
// ───────────────────────────────────────── */
// function Results({ topicId, answers, onRetry, onHub }) {
//     const topic = QUESTION_BANK[topicId];
//     const score = answers.filter((a) => a.isCorrect).length;
//     const total = answers.length;
//     const pct = Math.round((score / total) * 100);
//     const c = colorMap[topic.color] || colorMap.cyan;

//     const grade =
//         pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
//         pct >= 75 ? { label: "Excellent",    emoji: "🌟", color: "text-green-400" } :
//         pct >= 60 ? { label: "Good",         emoji: "👍", color: "text-cyan-400" }  :
//         pct >= 40 ? { label: "Fair",         emoji: "📖", color: "text-yellow-400" } :
//                     { label: "Needs Work",   emoji: "💪", color: "text-red-400" };

//     const wrongOnes = answers.filter((a) => !a.isCorrect);

//     // Suggestions based on score
//     const suggestions = [];
//     if (pct < 60) {
//         suggestions.push(`📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`);
//         suggestions.push("📝 Focus on definitions and recurrences first before solving problems.");
//         suggestions.push("🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.");
//     } else if (pct < 80) {
//         suggestions.push(`✅ Good foundation in ${topic.label}! Practice more edge cases.`);
//         suggestions.push("📖 Review the questions you got wrong — explanations are shown below.");
//         suggestions.push("🚀 Try LeetCode easy and medium problems on this topic.");
//     } else {
//         suggestions.push(`🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`);
//         suggestions.push("⚡ Try GATE Previous Year Questions on this topic.");
//         suggestions.push("🔗 Connect this topic to related areas for interview preparation.");
//     }

//     // Weak sub-topics from wrong answers
//     const weakTopics = wrongOnes.length > 0
//         ? wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...")
//         : [];

//     return (
//         <div className="max-w-3xl mx-auto px-8 py-12">
//             {/* Score card */}
//             <div className="text-center mb-10">
//                 <div className="text-6xl mb-3">{grade.emoji}</div>
//                 <h1 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
//                 <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
//                 <p className={`text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
//                 <p className="text-slate-400">{score} / {total} correct</p>
//             </div>

//             {/* Stats row */}
//             <div className="grid grid-cols-3 gap-4 mb-8">
//                 {[
//                     { label: "Correct",   val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
//                     { label: "Wrong",     val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600" },
//                     { label: "Accuracy",  val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600" },
//                 ].map(({ label, val, color, bg }) => (
//                     <div key={label} className={`border rounded-2xl p-5 text-center ${bg}`}>
//                         <p className={`text-3xl font-bold ${color}`}>{val}</p>
//                         <p className="text-slate-400 text-sm mt-1">{label}</p>
//                     </div>
//                 ))}
//             </div>

//             {/* Score bar */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//                 <div className="flex justify-between text-sm text-slate-400 mb-2">
//                     <span>Score</span><span>{score}/{total}</span>
//                 </div>
//                 <div className="bg-slate-800 rounded-full h-4 mb-4">
//                     <div
//                         className={`h-4 rounded-full transition-all duration-1000 ${
//                             pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
//                         style={{ width: `${pct}%` }} />
//                 </div>
//                 <div className="flex justify-between text-xs text-slate-500">
//                     <span>0%</span><span className="text-yellow-400">50% Pass</span><span className="text-green-400">75% Good</span><span>100%</span>
//                 </div>
//             </div>

//             {/* Suggestions */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
//                 <h3 className="text-white font-bold mb-4 flex items-center gap-2">
//                     <span>🎯</span> Personalized Study Suggestions
//                 </h3>
//                 <ul className="space-y-3">
//                     {suggestions.map((s, i) => (
//                         <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
//                             <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
//                         </li>
//                     ))}
//                 </ul>
//                 {weakTopics.length > 0 && (
//                     <div className="mt-5 pt-5 border-t border-slate-800">
//                         <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
//                         <ul className="space-y-2">
//                             {weakTopics.map((t, i) => (
//                                 <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
//                                     <span className="text-red-400 shrink-0">•</span>{t}
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>
//                 )}
//             </div>

//             {/* Detailed breakdown */}
//             <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
//                 <h3 className="text-white font-bold mb-5">📋 Question-by-Question Breakdown</h3>
//                 <div className="space-y-4">
//                     {answers.map((a, i) => (
//                         <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
//                             <div className="flex items-start gap-3">
//                                 <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
//                                     {a.isCorrect ? "✓" : "✗"}
//                                 </span>
//                                 <div className="flex-1">
//                                     <p className="text-white text-sm font-medium mb-2 leading-5">Q{i + 1}. {a.question}</p>
//                                     <p className="text-xs text-slate-400 mb-1">
//                                         Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
//                                     </p>
//                                     {!a.isCorrect && (
//                                         <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>
//                                     )}
//                                     <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>

//             {/* Action buttons */}
//             <div className="flex gap-4">
//                 <button onClick={onRetry}
//                     className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}>
//                     🔁 Retry Same Topic
//                 </button>
//                 <button onClick={onHub}
//                     className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all">
//                     ← All Topics
//                 </button>
//             </div>
//         </div>
//     );
// }

// /* ─────────────────────────────────────────
//    Main Quiz Page
// ───────────────────────────────────────── */
// export default function Quiz() {
//     const [phase, setPhase] = useState("hub");      // "hub" | "quiz" | "results"
//     const [topicId, setTopicId] = useState(null);
//     const [answers, setAnswers] = useState([]);

//     const startQuiz = (id) => {
//         setTopicId(id);
//         setAnswers([]);
//         setPhase("quiz");
//     };

//     const finishQuiz = (ans) => {
//         setAnswers(ans);
//         setPhase("results");
//     };

//     const retry = () => {
//         setAnswers([]);
//         setPhase("quiz");
//     };

//     return (
//         <div className="bg-slate-950 min-h-screen text-white">
//             <Navbar />
//             {phase === "hub"     && <QuizHub onStart={startQuiz} />}
//             {phase === "quiz"    && <ActiveQuiz topicId={topicId} onFinish={finishQuiz} />}
//             {phase === "results" && <Results topicId={topicId} answers={answers} onRetry={retry} onHub={() => setPhase("hub")} />}
//         </div>
//     );
// }




























import { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "../components/Navbar";

/* ─── ONE container used everywhere — matches Home.jsx ─── */
const WRAP_WIDE   = "w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14";  // hub
const WRAP_NARROW =
    "w-full max-w-3xl lg:max-w-6xl mx-auto px-3 sm:px-6 lg:px-8";  // quiz & results

/* ─────────────────────────────────────────
   QUESTION BANK — 20+ per topic, GATE/AKTU focused
───────────────────────────────────────── */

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

};

const TOPIC_LIST = Object.entries(QUESTION_BANK).map(([id, { label, icon, color }]) => ({
  id, label, icon, color,
  count: QUESTION_BANK[id].questions.length,
}));

const TIMER_SECONDS = 30;
const BEST_SCORES_KEY = "dsa_quiz_best_scores_v1";

const colorMap = {
  cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",   text: "text-cyan-400",    btn: "bg-cyan-500",    ring: "bg-cyan-500",    glow: "hover:shadow-cyan-500/20"    },
  yellow:  { bg: "bg-yellow-500/10",  border: "border-yellow-500/30", text: "text-yellow-400",  btn: "bg-yellow-500",  ring: "bg-yellow-500",  glow: "hover:shadow-yellow-500/20"  },
  purple:  { bg: "bg-purple-500/10",  border: "border-purple-500/30", text: "text-purple-400",  btn: "bg-purple-500",  ring: "bg-purple-500",  glow: "hover:shadow-purple-500/20"  },
  green:   { bg: "bg-green-500/10",   border: "border-green-500/30",  text: "text-green-400",   btn: "bg-green-500",   ring: "bg-green-500",   glow: "hover:shadow-green-500/20"   },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30",text: "text-emerald-400", btn: "bg-emerald-500", ring: "bg-emerald-500", glow: "hover:shadow-emerald-500/20" },
  orange:  { bg: "bg-orange-500/10",  border: "border-orange-500/30", text: "text-orange-400",  btn: "bg-orange-500",  ring: "bg-orange-500",  glow: "hover:shadow-orange-500/20"  },
  pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",   text: "text-pink-400",    btn: "bg-pink-500",    ring: "bg-pink-500",    glow: "hover:shadow-pink-500/20"    },
  violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30", text: "text-violet-400",  btn: "bg-violet-500",  ring: "bg-violet-500",  glow: "hover:shadow-violet-500/20"  },
};

/* ─────────────────────────────────────────
   Local persistence helpers (per-browser best scores)
───────────────────────────────────────── */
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
  if (pct >= 90) return { label: "Mastered",   className: "text-yellow-400"  };
  if (pct >= 75) return { label: "Strong",     className: "text-green-400"   };
  if (pct >= 50) return { label: "Learning",   className: "text-cyan-400"    };
  return             { label: "Needs Work", className: "text-red-400"     };
}

/* ─────────────────────────────────────────
   Shared keyframes (mounted once)
───────────────────────────────────────── */
function GlobalQuizStyles() {
  return (
    <style>{`
      @keyframes quizFadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes quizConfettiFall {
        to { transform: translateY(110vh) rotate(360deg); opacity: 0.15; }
      }
      @keyframes quizPop {
        0%   { transform: scale(0.9); opacity: 0; }
        60%  { transform: scale(1.03); opacity: 1; }
        100% { transform: scale(1); }
      }
    `}</style>
  );
}

/* ─────────────────────────────────────────
   Hub — topic selection
───────────────────────────────────────── */
function QuizHub({ onStart, bestScores }) {
  const [query, setQuery] = useState("");
  const filtered = TOPIC_LIST.filter((t) => t.label.toLowerCase().includes(query.trim().toLowerCase()));

  const attemptedIds = Object.keys(bestScores);
  const avgBest = attemptedIds.length
    ? Math.round(attemptedIds.reduce((sum, id) => sum + bestScores[id], 0) / attemptedIds.length)
    : null;

  return (
    <div className={`${WRAP_WIDE} py-8 sm:py-12 lg:py-16`}>
      <div className="text-center mb-7 sm:mb-10 lg:mb-12">
        <div className="w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-xl sm:rounded-2xl flex items-center justify-center text-base sm:text-lg lg:text-xl lg:text-2xl sm:text-3xl mx-auto mb-3 sm:mb-3 sm:mb-4">
          🎯
        </div>
        <p className="text-cyan-500 text-[10px] sm:text-xs lg:text-sm font-semibold tracking-widest uppercase mb-2 sm:mb-3">
          AKTU &amp; GATE Focused
        </p>
        <h1 className="text-lg sm:text-xl lg:text-2xl lg:text-5xl font-bold text-white mb-3 sm:mb-3 sm:mb-4">Topic-wise MCQ Quizzes</h1>
        <p className="text-slate-400 text-xs sm:text-sm lg:text-lg max-w-2xl mx-auto leading-5 sm:leading-6 lg:leading-5 sm:leading-6">
          20+ GATE &amp; AKTU-style questions per topic with a 30-second timer, instant feedback,
          detailed results, and personalized study suggestions.
        </p>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto mb-3 sm:mb-4 sm:mb-10 relative">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a topic — e.g. Graphs, DP, Hashing…"
          className="w-full bg-slate-900 border border-slate-800 focus:border-cyan-500/50 focus:outline-none rounded-xl py-2.5 sm:py-3 pl-10 sm:pl-11 pr-3 sm:pr-4 text-xs sm:text-sm text-white placeholder-slate-500 transition-colors"
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2 sm:gap-3">
        {filtered.map(({ id, label, icon, color, count }, i) => {
          const c = colorMap[color];
          const best = bestScores[id];
          const mastery = masteryFor(best);
          return (
            <button
              key={id}
              onClick={() => onStart(id)}
              style={{ animation: `quizFadeIn 0.4s ease both`, animationDelay: `${i * 35}ms` }}
              className={`relative ${c.bg} ${c.border} border rounded-xl p-3 sm:p-4 text-left transition-all duration-200 group hover:-translate-y-1 hover:shadow-xl ${c.glow}`}
            >
              {best !== undefined && (
                <span className={`absolute top-4 right-4 text-[11px] font-bold ${mastery.className} bg-slate-950/70 border border-slate-800 rounded-full px-2 py-0.5`}>
                  {best}%
                </span>
              )}
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className={`text-lg font-bold ${c.text} mb-1`}>{label}</h3>
              <p className="text-slate-400 text-sm">{count} questions</p>
              <p className="text-slate-500 text-xs mt-1">
                {mastery ? `${mastery.label} · GATE & AKTU pattern` : "GATE & AKTU pattern"}
              </p>
              <div className={`mt-4 ${c.text} text-xs font-bold flex items-center gap-1`}>
                {best !== undefined ? "Retake Quiz" : "Start Quiz"}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          );
        })}

        {filtered.length === 0 && (
          <p className="col-span-full text-center text-slate-500 py-10">
            No topics match "{query}". Try a different search.
          </p>
        )}
      </div>

      <div className="mt-12 bg-slate-900 border border-slate-800 rounded-xl p-3 sm:p-4 grid sm:grid-cols-4 gap-6 text-center">
        {[
          { num: `${Object.keys(QUESTION_BANK).length}`, label: "Topics" },
          { num: `${Object.values(QUESTION_BANK).reduce((a, t) => a + t.questions.length, 0)}+`, label: "Total Questions" },
          { num: "30s", label: "Per Question" },
          avgBest !== null
            ? { num: `${avgBest}%`, label: "Your Avg Best Score" }
            : { num: "100%", label: "GATE & AKTU Focused" },
        ].map(({ num, label }) => (
          <div key={label}>
            <p className="text-base sm:text-lg lg:text-xl font-bold text-cyan-400">{num}</p>
            <p className="text-slate-400 text-sm mt-1">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Active Quiz
───────────────────────────────────────── */
function ActiveQuiz({ topicId, onFinish }) {
  const topic     = QUESTION_BANK[topicId];
  const questions = topic.questions;
  const [idx,      setIdx]      = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers,  setAnswers]  = useState([]);
  const [timer,    setTimer]    = useState(TIMER_SECONDS);
  const [expired,  setExpired]  = useState(false);
  const [visible,  setVisible]  = useState(false);
  const timerRef = useRef(null);
  const c = colorMap[topic.color] || colorMap.cyan;
  const q = questions[idx];

  const scoreSoFar = answers.filter((a) => a.isCorrect).length;
  let streak = 0;
  for (let i = answers.length - 1; i >= 0; i--) {
    if (answers[i].isCorrect) streak++; else break;
  }

  const startTimer = () => {
    clearInterval(timerRef.current);
    setTimer(TIMER_SECONDS);
    setExpired(false);
    timerRef.current = setInterval(() => {
      setTimer((t) => {
        if (t <= 1) { clearInterval(timerRef.current); setExpired(true); return 0; }
        return t - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    startTimer();
    setVisible(false);
    const raf = requestAnimationFrame(() => setVisible(true));
    return () => { clearInterval(timerRef.current); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  const choose = useCallback((opt) => {
    if (selected || expired) return;
    clearInterval(timerRef.current);
    setSelected(opt);
  }, [selected, expired]);

  const next = useCallback(() => {
    const newAnswers = [...answers, {
      question:    q.q,
      selected:    selected || "⏱ Time up",
      correct:     q.ans,
      explanation: q.exp,
      isCorrect:   selected === q.ans,
    }];
    setAnswers(newAnswers);
    setSelected(null);
    setExpired(false);
    if (idx + 1 < questions.length) { setIdx(idx + 1); }
    else                             { onFinish(newAnswers); }
  }, [answers, q, selected, idx, questions.length, onFinish]);

  // Keyboard shortcuts: 1-4 / A-D to answer, Enter or Space to advance
  useEffect(() => {
    const handler = (e) => {
      const answered = selected || expired;
      if (!answered) {
        const numIdx    = ["1", "2", "3", "4"].indexOf(e.key);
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

  const timerPct   = (timer / TIMER_SECONDS) * 100;
  const timerColor = timer > 15 ? "bg-green-500" : timer > 8 ? "bg-yellow-500" : "bg-red-500";
  const answered   = selected || expired;

  return (
    <div className={`${WRAP_NARROW} py-3 sm:py-5 lg:py-6`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3 sm:mb-4 flex-wrap gap-y-2">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{topic.icon}</span>
          <span className={`font-bold text-lg ${c.text}`}>{topic.label}</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 text-sm">
          {streak >= 2 && (
            <span className="flex items-center gap-1 text-orange-400 font-bold" title="Current streak">
              🔥 {streak}
            </span>
          )}
          <span className="text-slate-400">
            Score <span className="text-white font-semibold">{scoreSoFar}</span>
          </span>
          <span className="text-slate-400 font-mono">{idx + 1} / {questions.length}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-slate-800 rounded-full h-2 mb-3 sm:mb-4">
        <div
          className={`${c.ring} h-2 rounded-full transition-all duration-300`}
          style={{ width: `${((idx + 1) / questions.length) * 100}%` }}
        />
      </div>

      {/* Timer */}
      <div className="flex items-center gap-3 mb-3 sm:mb-4">
        <div className="flex-1 bg-slate-800 rounded-full h-3">
          <div
            className={`${timerColor} h-3 rounded-full transition-all duration-1000 ${timer <= 8 && !answered ? "animate-pulse" : ""}`}
            style={{ width: `${timerPct}%` }}
          />
        </div>
        <span className={`font-mono text-sm font-bold w-8 text-right ${timer <= 8 ? "text-red-400" : "text-slate-400"}`}>
          {timer}s
        </span>
      </div>

      <div
        className="transition-all duration-300"
        style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(6px)" }}
      >
        {/* Question */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-3 sm:mb-4">
          <p className="text-xs text-cyan-500 font-bold uppercase tracking-widest mb-4">Question {idx + 1}</p>
          <h2 className="text-xl text-white font-semibold leading-5 sm:leading-6">{q.q}</h2>
        </div>

        {/* Options */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {q.opts.map((opt, i) => {
            let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-600";
            if (answered) {
              if (opt === q.ans)         style = "bg-green-500/20 border-green-500 text-green-300";
              else if (opt === selected) style = "bg-red-500/20 border-red-500 text-red-300";
              else                       style = "bg-slate-900 border-slate-800 text-slate-500 opacity-50";
            }
            return (
              <button
                key={i}
                onClick={() => choose(opt)}
                className={`p-2.5 sm:p-3 rounded-lg sm:rounded-xl text-left border-2 transition-all text-xs sm:text-sm font-medium ${style} ${!answered ? "cursor-pointer" : "cursor-default"}`}
              >
                <span className="font-mono text-slate-500 mr-3">{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            );
          })}
        </div>

        <p className="text-center text-slate-600 text-xs mb-3 sm:mb-4">
          Press <span className="text-slate-400 font-mono">1–4</span> or <span className="text-slate-400 font-mono">A–D</span> to answer · <span className="text-slate-400 font-mono">Enter</span> to continue
        </p>

        {/* Explanation */}
        {answered && (
          <div
            style={{ animation: "quizFadeIn 0.3s ease both" }}
            className={`rounded-xl p-5 mb-3 sm:mb-4 border ${selected === q.ans ? "bg-green-500/10 border-green-500" : "bg-red-500/10 border-red-500"}`}
          >
            <p className={`text-sm font-bold mb-2 ${selected === q.ans ? "text-green-400" : "text-red-400"}`}>
              {expired ? "⏱ Time's up!" : selected === q.ans ? "✓ Correct!" : "✗ Incorrect."}
              {!expired && selected !== q.ans && ` Correct answer: ${q.ans}`}
            </p>
            <p className="text-slate-300 text-sm leading-6">{q.exp}</p>
          </div>
        )}

        {/* Next */}
        {answered && (
          <button
            onClick={next}
            className={`w-full ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
          >
            {idx + 1 < questions.length ? "Next Question →" : "See Results 🎯"}
          </button>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Results & Analysis
───────────────────────────────────────── */
function Results({ topicId, answers, isNewBest, previousBest, onRetry, onHub }) {
  const topic = QUESTION_BANK[topicId];
  const score = answers.filter((a) => a.isCorrect).length;
  const total = answers.length;
  const pct   = Math.round((score / total) * 100);
  const c     = colorMap[topic.color] || colorMap.cyan;
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  const grade =
    pct >= 90 ? { label: "Outstanding", emoji: "🏆", color: "text-yellow-400" } :
    pct >= 75 ? { label: "Excellent",   emoji: "🌟", color: "text-green-400"  } :
    pct >= 60 ? { label: "Good",        emoji: "👍", color: "text-cyan-400"   } :
    pct >= 40 ? { label: "Fair",        emoji: "📖", color: "text-yellow-400" } :
                { label: "Needs Work",  emoji: "💪", color: "text-red-400"    };

  const wrongOnes  = answers.filter((a) => !a.isCorrect);
  const suggestions =
    pct < 60 ? [
      `📚 Re-read the ${topic.label} fundamentals — your score suggests concept gaps.`,
      "📝 Focus on definitions and recurrences first before solving problems.",
      "🔁 Redo this quiz after reviewing — aim for 75%+ to proceed.",
    ] : pct < 80 ? [
      `✅ Good foundation in ${topic.label}! Practice more edge cases.`,
      "📖 Review the questions you got wrong — explanations are shown below.",
      "🚀 Try LeetCode easy and medium problems on this topic.",
    ] : [
      `🎯 Strong in ${topic.label}! Focus on advanced and hard problems now.`,
      "⚡ Try GATE Previous Year Questions on this topic.",
      "🔗 Connect this topic to related areas for interview preparation.",
    ];

  const weakTopics = wrongOnes.slice(0, 3).map((a) => a.question.split(" ").slice(0, 6).join(" ") + "...");
  const visibleAnswers = filter === "wrong" ? wrongOnes : answers;

  const copyResult = async () => {
    const text = `I scored ${pct}% (${score}/${total}) on "${topic.label}" — a GATE & AKTU DSA MCQ quiz! ${grade.emoji}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — silently ignore */
    }
  };

  return (
    <div className={`${WRAP_NARROW} py-12 relative`}>
      {/* Confetti for outstanding scores */}
      {pct >= 90 && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-50">
          {Array.from({ length: 28 }).map((_, i) => (
            <span
              key={i}
              className="absolute -top-6 text-lg select-none"
              style={{
                left: `${Math.random() * 100}%`,
                animation: `quizConfettiFall ${2 + Math.random() * 2}s linear ${Math.random() * 1.2}s forwards`,
              }}
            >
              {["🎉", "✨", "🏆", "⭐"][i % 4]}
            </span>
          ))}
        </div>
      )}

      {/* Score card */}
      <div className="text-center mb-10" style={{ animation: "quizPop 0.5s ease both" }}>
        <div className="text-6xl mb-3">{grade.emoji}</div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">Quiz Complete!</h1>
        <p className={`text-5xl font-bold mb-1 ${grade.color}`}>{pct}%</p>
        <p className={`text-sm sm:text-lg font-semibold ${grade.color} mb-1`}>{grade.label}</p>
        <p className="text-slate-400">{score} / {total} correct</p>

        <div className="flex items-center justify-center gap-2 mt-3">
          {isNewBest && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-yellow-400 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-3 py-1">
              🏅 New Best Score
            </span>
          )}
          {!isNewBest && previousBest != null && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 bg-slate-900 border border-slate-800 rounded-full px-3 py-1">
              Your best on this topic: {previousBest}%
            </span>
          )}
          {previousBest == null && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 bg-slate-900 border border-slate-800 rounded-full px-3 py-1">
              First attempt on this topic
            </span>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-6">
        {[
          { label: "Correct",  val: score,         color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
          { label: "Wrong",    val: total - score, color: "text-red-400",   bg: "bg-red-500/10 border-red-600"     },
          { label: "Accuracy", val: `${pct}%`,     color: "text-cyan-400",  bg: "bg-cyan-500/10 border-cyan-600"   },
        ].map(({ label, val, color, bg }) => (
          <div key={label} className={`border rounded-xl p-2.5 sm:p-3.5 text-center ${bg}`}>
            <p className={`text-2xl sm:text-3xl font-bold ${color}`}>{val}</p>
            <p className="text-slate-400 text-sm mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Score bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 sm:p-4 mb-3 sm:mb-4">
        <div className="flex justify-between text-sm text-slate-400 mb-2">
          <span>Score</span><span>{score}/{total}</span>
        </div>
        <div className="bg-slate-800 rounded-full h-4 mb-4">
          <div
            className={`h-4 rounded-full transition-all duration-1000 ${pct >= 75 ? "bg-green-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500"}`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-slate-500">
          <span>0%</span>
          <span className="text-yellow-400">50% Pass</span>
          <span className="text-green-400">75% Good</span>
          <span>100%</span>
        </div>
      </div>

      {/* Suggestions */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 sm:p-4 mb-3 sm:mb-4">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <span>🎯</span> Personalized Study Suggestions
        </h3>
        <ul className="space-y-3">
          {suggestions.map((s, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-6">
              <span className="text-cyan-400 mt-0.5 shrink-0">→</span>{s}
            </li>
          ))}
        </ul>
        {weakTopics.length > 0 && (
          <div className="mt-5 pt-5 border-t border-slate-800">
            <p className="text-red-400 text-sm font-bold mb-3">⚠ Weak areas (review these concepts):</p>
            <ul className="space-y-2">
              {weakTopics.map((t, i) => (
                <li key={i} className="text-slate-400 text-xs flex items-start gap-2">
                  <span className="text-red-400 shrink-0">•</span>{t}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Breakdown */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 sm:p-4 mb-4 sm:mb-3 sm:mb-4">
        <div className="flex items-center justify-between mb-3 sm:mb-4 flex-wrap gap-3">
          <h3 className="text-white font-bold">📋 Question-by-Question Breakdown</h3>
          <div className="flex bg-slate-950 border border-slate-800 rounded-lg p-1 text-xs font-semibold">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 rounded-md transition-colors ${filter === "all" ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-300"}`}
            >
              All ({total})
            </button>
            <button
              onClick={() => setFilter("wrong")}
              disabled={wrongOnes.length === 0}
              className={`px-3 py-1.5 rounded-md transition-colors disabled:opacity-30 disabled:cursor-not-allowed ${filter === "wrong" ? "bg-red-500/20 text-red-300" : "text-slate-500 hover:text-slate-300"}`}
            >
              Wrong only ({wrongOnes.length})
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {visibleAnswers.length === 0 && (
            <p className="text-center text-slate-500 text-sm py-6">🎉 No wrong answers to review — perfect run!</p>
          )}
          {visibleAnswers.map((a, i) => (
            <div key={i} className={`rounded-xl p-4 border ${a.isCorrect ? "bg-green-500/5 border-green-800" : "bg-red-500/5 border-red-800"}`}>
              <div className="flex items-start gap-3">
                <span className={`text-lg shrink-0 ${a.isCorrect ? "text-green-400" : "text-red-400"}`}>
                  {a.isCorrect ? "✓" : "✗"}
                </span>
                <div className="flex-1">
                  <p className="text-white text-xs sm:text-sm font-medium mb-2 leading-5">
                    Q{answers.indexOf(a) + 1}. {a.question}
                  </p>
                  <p className="text-xs text-slate-400 mb-1">
                    Your answer: <span className={a.isCorrect ? "text-green-400" : "text-red-400"}>{a.selected}</span>
                  </p>
                  {!a.isCorrect && <p className="text-xs text-green-400 mb-2">Correct: {a.correct}</p>}
                  <p className="text-xs text-slate-500 leading-5">{a.explanation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 sm:gap-3 mb-4">
        <button
          onClick={onRetry}
          className={`flex-1 ${c.btn} text-black font-bold py-3 rounded-xl transition-all hover:opacity-90`}
        >
          🔁 Retry Same Topic
        </button>
        <button
          onClick={onHub}
          className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 rounded-xl transition-all"
        >
          ← All Topics
        </button>
      </div>
      <button
        onClick={copyResult}
        className="w-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-sm font-semibold py-2.5 rounded-xl transition-all"
      >
        {copied ? "✓ Copied to clipboard" : "📋 Copy result to share"}
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────
   Main Quiz Page
───────────────────────────────────────── */
export default function Quiz() {
  const [phase,        setPhase]        = useState("hub");
  const [topicId,      setTopicId]      = useState(null);
  const [answers,      setAnswers]      = useState([]);
  const [bestScores,   setBestScores]   = useState({});
  const [isNewBest,    setIsNewBest]    = useState(false);
  const [previousBest, setPreviousBest] = useState(null);

  useEffect(() => { setBestScores(loadBestScores()); }, []);

  const startQuiz = (id) => { setTopicId(id); setAnswers([]); setPhase("quiz"); };

  const finishQuiz = (ans) => {
    const score = ans.filter((a) => a.isCorrect).length;
    const pct   = Math.round((score / ans.length) * 100);
    const prior = bestScores[topicId] ?? null;
    const newBest = saveBestScore(topicId, pct);

    setAnswers(ans);
    setPreviousBest(prior);
    setIsNewBest(newBest);
    setBestScores(loadBestScores());
    setPhase("results");
  };

  const retry = () => { setAnswers([]); setIsNewBest(false); setPhase("quiz"); };

  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <GlobalQuizStyles />
      <Navbar />
      {phase === "hub"     && <QuizHub    onStart={startQuiz} bestScores={bestScores} />}
      {phase === "quiz"    && <ActiveQuiz topicId={topicId}  onFinish={finishQuiz} />}
      {phase === "results" && (
        <Results
          topicId={topicId}
          answers={answers}
          isNewBest={isNewBest}
          previousBest={previousBest}
          onRetry={retry}
          onHub={() => setPhase("hub")}
        />
      )}
    </div>
  );
}