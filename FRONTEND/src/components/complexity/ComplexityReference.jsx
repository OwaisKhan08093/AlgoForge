export default function ComplexityReference() {
  const COMPLEXITY_TABLE = [
    {
      notation: "O(1)",
      name: "Constant",
      color: "emerald",
      badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-300",
      n10: "1",
      n100: "1",
      n1000: "1",
      example: "Array index access, Hash map get (avg), Stack push/pop",
    },
    {
      notation: "O(log n)",
      name: "Logarithmic",
      color: "cyan",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      n10: "3",
      n100: "7",
      n1000: "10",
      example: "Binary search, Balanced BST lookup, Heap insertion",
    },
    {
      notation: "O(n)",
      name: "Linear",
      color: "blue",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-300",
      n10: "10",
      n100: "100",
      n1000: "1,000",
      example: "Linear array traversal, String search, Min/Max finding",
    },
    {
      notation: "O(n log n)",
      name: "Linearithmic",
      color: "purple",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      n10: "33",
      n100: "664",
      n1000: "9,965",
      example: "Merge sort, Quick sort (avg), Heap sort, Timsort",
    },
    {
      notation: "O(n²)",
      name: "Quadratic",
      color: "amber",
      badgeColor: "bg-amber-50 text-amber-800 border-amber-300",
      n10: "100",
      n100: "10,000",
      n1000: "1,000,000",
      example: "Bubble sort, Selection sort, Nested matrix comparisons",
    },
    {
      notation: "O(n³)",
      name: "Cubic",
      color: "red",
      badgeColor: "bg-red-50 text-red-700 border-red-200",
      n10: "1,000",
      n100: "1,000,000",
      n1000: "1,000,000,000",
      example: "Floyd-Warshall all-pairs shortest path, 3D Matrix math",
    },
    {
      notation: "O(2ⁿ)",
      name: "Exponential",
      color: "rose",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-300",
      n10: "1,024",
      n100: "1.26 × 10³⁰",
      n1000: "Uncomputable",
      example: "Naive Fibonacci recursion, Power set generation",
    },
    {
      notation: "O(n!)",
      name: "Factorial",
      color: "rose",
      badgeColor: "bg-rose-50 text-rose-800 border-rose-400",
      n10: "3,628,800",
      n100: "9.33 × 10¹⁵⁷",
      n1000: "Uncomputable",
      example: "Traveling Salesperson (brute force), Permutations",
    },
  ];

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 p-4 sm:p-6 lg:p-7 shadow-xs">
      <div className="mb-6">
        <span className="text-[10px] sm:text-xs font-mono font-bold text-blue-700 uppercase tracking-wider block mb-1">
          EDUCATIONAL REFERENCE
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight font-mono">
          Big-O Complexity Cheatsheet &amp; Growth Rates
        </h3>
        <p className="text-slate-600 text-xs sm:text-sm mt-1">
          Comparing runtime operation growth as input size <span className="font-mono font-bold">n</span> scales up.
        </p>
      </div>

      <div className="w-full overflow-x-auto rounded-lg border border-slate-200">
        <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold">
              <th className="py-3 px-3 sm:px-4">Complexity</th>
              <th className="py-3 px-3 sm:px-4">Class</th>
              <th className="py-3 px-3 sm:px-4 text-center">n = 10</th>
              <th className="py-3 px-3 sm:px-4 text-center">n = 100</th>
              <th className="py-3 px-3 sm:px-4 text-center">n = 1,000</th>
              <th className="py-3 px-3 sm:px-4 hidden md:table-cell">Common Examples</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COMPLEXITY_TABLE.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3 px-3 sm:px-4 font-bold text-slate-900">
                  <span className={`px-2 py-0.5 rounded border text-xs ${row.badgeColor}`}>
                    {row.notation}
                  </span>
                </td>
                <td className="py-3 px-3 sm:px-4 text-slate-800 font-semibold">{row.name}</td>
                <td className="py-3 px-3 sm:px-4 text-center text-slate-600">{row.n10}</td>
                <td className="py-3 px-3 sm:px-4 text-center text-slate-600">{row.n100}</td>
                <td className="py-3 px-3 sm:px-4 text-center text-slate-600 font-bold">
                  {row.n1000}
                </td>
                <td className="py-3 px-3 sm:px-4 text-slate-500 text-xs hidden md:table-cell font-sans">
                  {row.example}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-4 border-t border-slate-200">
        <div className="p-3.5 bg-blue-50/70 border border-blue-200 rounded-lg text-xs leading-relaxed text-blue-950 font-medium">
          💡 <strong className="font-bold">Dominant Term Rule:</strong> In asymptotic analysis, lower-order terms and constants are dropped. E.g., <span className="font-mono font-bold">O(3n² + 5n + 12) = O(n²)</span>.
        </div>
        <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-lg text-xs leading-relaxed text-amber-950 font-medium">
          ⚡ <strong className="font-bold">Logarithmic Rule:</strong> Any algorithm that repeatedly divides problem size by a constant ratio runs in <span className="font-mono font-bold">O(log n)</span>.
        </div>
        <div className="p-3.5 bg-emerald-50/70 border border-emerald-200 rounded-lg text-xs leading-relaxed text-emerald-950 font-medium sm:col-span-2 lg:col-span-1">
          💾 <strong className="font-bold">Auxiliary vs Input:</strong> Auxiliary space measures only the extra memory allocated by the algorithm, excluding the space taken by the input itself.
        </div>
      </div>
    </div>
  );
}
