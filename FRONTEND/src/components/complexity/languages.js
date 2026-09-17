export const SUPPORTED_LANGUAGES = [
  { id: "cpp", name: "C++", extension: "cpp", badgeColor: "cyan" },
  { id: "c", name: "C", extension: "c", badgeColor: "cyan" },
  { id: "java", name: "Java", extension: "java", badgeColor: "purple" },
  { id: "python", name: "Python", extension: "py", badgeColor: "green" },
  { id: "javascript", name: "JavaScript", extension: "js", badgeColor: "yellow" },
  { id: "csharp", name: "C#", extension: "cs", badgeColor: "purple" },
  { id: "go", name: "Go", extension: "go", badgeColor: "cyan" },
];

export const LANGUAGE_EXAMPLES = {
  cpp: [
    {
      id: "cpp-nested",
      name: "Nested Loops (Bubble Sort)",
      complexity: "O(n²)",
      code: `#include <vector>
#include <iostream>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`,
    },
    {
      id: "cpp-binary-search",
      name: "Binary Search",
      complexity: "O(log n)",
      code: `#include <vector>
using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int low = 0, high = arr.size() - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}`,
    },
    {
      id: "cpp-sort",
      name: "STL Sort (Introsort)",
      complexity: "O(n log n)",
      code: `#include <vector>
#include <algorithm>
using namespace std;

void sortNumbers(vector<int>& nums) {
    // std::sort uses Introsort (QuickSort + HeapSort + InsertionSort)
    sort(nums.begin(), nums.end());
}`,
    },
    {
      id: "cpp-hashmap",
      name: "Unordered Map Frequency Count",
      complexity: "O(n) avg",
      code: `#include <vector>
#include <unordered_map>
using namespace std;

unordered_map<int, int> countFrequency(const vector<int>& nums) {
    unordered_map<int, int> freq;
    for (int num : nums) {
        freq[num]++; // O(1) average hash lookup and insertion
    }
    return freq;
}`,
    },
    {
      id: "cpp-recursion",
      name: "Fibonacci (Exponential Recursion)",
      complexity: "O(2ⁿ)",
      code: `int fibonacci(int n) {
    if (n <= 1) return n;
    // Two recursive branches for each state
    return fibonacci(n - 1) + fibonacci(n - 2);
}`,
    },
    {
      id: "cpp-two-pointers",
      name: "Two Pointers (Target Pair Sum)",
      complexity: "O(n)",
      code: `#include <vector>
using namespace std;

bool hasPairWithSum(const vector<int>& sortedArr, int target) {
    int left = 0;
    int right = sortedArr.size() - 1;
    while (left < right) {
        int currentSum = sortedArr[left] + sortedArr[right];
        if (currentSum == target) return true;
        if (currentSum < target) left++;
        else right--;
    }
    return false;
}`,
    },
    {
      id: "cpp-floyd",
      name: "Floyd-Warshall (Triple Nested Loop)",
      complexity: "O(V³)",
      code: `#include <vector>
#include <algorithm>
using namespace std;

void floydWarshall(vector<vector<int>>& dist, int V) {
    for (int k = 0; k < V; k++) {
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
}`,
    },
  ],
  c: [
    {
      id: "c-traversal",
      name: "Linear Array Traversal",
      complexity: "O(n)",
      code: `#include <stdio.h>

int findMax(int arr[], int n) {
    int maxVal = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > maxVal) {
            maxVal = arr[i];
        }
    }
    return maxVal;
}`,
    },
    {
      id: "c-nested",
      name: "Matrix Multiplication",
      complexity: "O(n³)",
      code: `#include <stdio.h>

void multiplyMatrices(int A[100][100], int B[100][100], int C[100][100], int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            C[i][j] = 0;
            for (int k = 0; k < n; k++) {
                C[i][j] += A[i][k] * B[k][j];
            }
        }
    }
}`,
    },
    {
      id: "c-qsort",
      name: "C Standard qsort",
      complexity: "O(n log n)",
      code: `#include <stdlib.h>

int compareInts(const void* a, const void* b) {
    return (*(int*)a - *(int*)b);
}

void sortArray(int arr[], int n) {
    qsort(arr, n, sizeof(int), compareInts);
}`,
    },
  ],
  java: [
    {
      id: "java-hashmap",
      name: "HashMap Frequency Counting",
      complexity: "O(n) avg",
      code: `import java.util.HashMap;
import java.util.Map;

public class Solution {
    public Map<Integer, Integer> countOccurrences(int[] nums) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int num : nums) {
            map.put(num, map.getOrDefault(num, 0) + 1);
        }
        return map;
    }
}`,
    },
    {
      id: "java-sort",
      name: "Dual-Pivot Quicksort (Arrays.sort)",
      complexity: "O(n log n)",
      code: `import java.util.Arrays;

public class Solution {
    public void sortArray(int[] arr) {
        // Dual-Pivot Quicksort: O(n log n) average time
        Arrays.sort(arr);
    }
}`,
    },
    {
      id: "java-nested",
      name: "Nested Selection Sort",
      complexity: "O(n²)",
      code: `public class Solution {
    public void selectionSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            int temp = arr[minIdx];
            arr[minIdx] = arr[i];
            arr[i] = temp;
        }
    }
}`,
    },
  ],
  python: [
    {
      id: "py-binary-search",
      name: "Binary Search",
      complexity: "O(log n)",
      code: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
    },
    {
      id: "py-dict",
      name: "Dictionary / Set Frequency Counting",
      complexity: "O(n) avg",
      code: `def count_frequencies(elements):
    freq = {}
    for item in elements:
        freq[item] = freq.get(item, 0) + 1
    return freq`,
    },
    {
      id: "py-timsort",
      name: "Python Timsort (sorted)",
      complexity: "O(n log n)",
      code: `def get_sorted_numbers(nums):
    # Python built-in sorted() utilizes Timsort O(n log n)
    return sorted(nums)`,
    },
    {
      id: "py-nested",
      name: "Nested Pair Generation",
      complexity: "O(n²)",
      code: `def find_all_pairs(arr):
    n = len(arr)
    pairs = []
    for i in range(n):
        for j in range(i + 1, n):
            pairs.append((arr[i], arr[j]))
    return pairs`,
    },
  ],
  javascript: [
    {
      id: "js-nested",
      name: "Nested Loop Matrix Check",
      complexity: "O(n²)",
      code: `function containsDuplicatePairs(matrix) {
    const n = matrix.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i !== j && matrix[i] === matrix[j]) {
                return true;
            }
        }
    }
    return false;
}`,
    },
    {
      id: "js-map",
      name: "Map Two Sum",
      complexity: "O(n) avg",
      code: `function twoSum(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) {
            return [seen.get(complement), i];
        }
        seen.set(nums[i], i);
    }
    return [];
}`,
    },
    {
      id: "js-sort",
      name: "Array.prototype.sort",
      complexity: "O(n log n)",
      code: `function sortAscending(arr) {
    return arr.slice().sort((a, b) => a - b);
}`,
    },
  ],
  csharp: [
    {
      id: "cs-sort",
      name: "Array.Sort / List.Sort",
      complexity: "O(n log n)",
      code: `using System;

public class Solution {
    public void SortData(int[] numbers) {
        // Uses Introsort: O(n log n)
        Array.Sort(numbers);
    }
}`,
    },
    {
      id: "cs-hashset",
      name: "HashSet Lookup",
      complexity: "O(n) avg",
      code: `using System.Collections.Generic;

public class Solution {
    public bool ContainsDuplicate(int[] nums) {
        HashSet<int> seen = new HashSet<int>();
        foreach (int x in nums) {
            if (seen.Contains(x)) return true;
            seen.Add(x);
        }
        return false;
    }
}`,
    },
  ],
  go: [
    {
      id: "go-map",
      name: "Map Frequency Counting",
      complexity: "O(n) avg",
      code: `package main

func countFrequencies(nums []int) map[int]int {
    freq := make(map[int]int)
    for _, num := range nums {
        freq[num]++ // O(1) avg map lookup and update
    }
    return freq
}`,
    },
    {
      id: "go-sort",
      name: "Go Pattern Slices Sort",
      complexity: "O(n log n)",
      code: `package main

import "sort"

func sortItems(arr []int) {
    // sort.Ints uses Pattern-defeating Quicksort O(n log n)
    sort.Ints(arr)
}`,
    },
    {
      id: "go-nested",
      name: "Nested Matrix Traversal",
      complexity: "O(n²)",
      code: `package main

func processMatrix(grid [][]int) int {
    n := len(grid)
    sum := 0
    for i := 0; i < n; i++ {
        for j := 0; j < n; j++ {
            sum += grid[i][j]
        }
    }
    return sum
}`,
    },
  ],
};
