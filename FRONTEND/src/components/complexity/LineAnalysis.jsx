import { useState } from "react";

export default function LineAnalysis({ lineAnalysis = [] }) {
  const [selectedLine, setSelectedLine] = useState(null);

  if (!lineAnalysis || lineAnalysis.length === 0) {
    return (
      <div className="text-center py-8 text-slate-400 font-mono text-xs">
        No lines analyzed yet.
      </div>
    );
  }

  // Filter only lines with substantive code or notes
  const activeLines = lineAnalysis.filter((l) => l.code && l.code.trim().length > 0);

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
      <div className="px-4 sm:px-6 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] sm:text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
            STEP-BY-STEP BREAKDOWN
          </span>
          <span className="text-slate-400 text-xs">/</span>
          <span className="text-xs font-mono font-semibold text-slate-700">
            {activeLines.length} active statements
          </span>
        </div>
        <div className="text-[11px] font-mono text-slate-500">
          Click any line to view detailed attribution
        </div>
      </div>

      <div className="w-full font-mono text-xs sm:text-[13px] leading-6 overflow-x-auto divide-y divide-slate-100">
        {lineAnalysis.map((item, idx) => {
          const isSelected = selectedLine === item.lineNumber;
          const hasTime = item.timeContrib && item.timeContrib !== "O(1)" && item.timeContrib !== "";
          const hasSpace = item.spaceContrib && item.spaceContrib !== "O(1)" && item.spaceContrib !== "";

          return (
            <div
              key={idx}
              onClick={() => setSelectedLine(isSelected ? null : item.lineNumber)}
              className={`flex flex-col sm:flex-row sm:items-center justify-between p-2 sm:px-4 cursor-pointer transition-colors ${
                isSelected
                  ? "bg-blue-50/80 border-l-4 border-l-blue-600"
                  : item.isDominant
                  ? "bg-amber-50/40 hover:bg-amber-50/80"
                  : "hover:bg-slate-50"
              }`}
            >
              <div className="flex items-start gap-3 flex-1 min-w-0 pr-2">
                <span className="text-slate-400 text-xs font-mono select-none w-7 sm:w-8 shrink-0 text-right pr-2 pt-0.5 font-medium">
                  {String(item.lineNumber).padStart(2, "0")}
                </span>
                <span className="text-slate-900 whitespace-pre-wrap break-all font-mono text-xs sm:text-sm">
                  {item.code || "\u00A0"}
                </span>
              </div>

              <div className="flex items-center gap-2 mt-1 sm:mt-0 pl-9 sm:pl-0 shrink-0">
                {hasTime && (
                  <span className="text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded border bg-blue-50 text-blue-700 border-blue-200">
                    Time: {item.timeContrib}
                  </span>
                )}
                {hasSpace && (
                  <span className="text-[10px] sm:text-xs font-mono font-bold px-2 py-0.5 rounded border bg-purple-50 text-purple-700 border-purple-200">
                    Space: {item.spaceContrib}
                  </span>
                )}
                {item.description && (
                  <span
                    title={item.description}
                    className="text-slate-400 text-xs hover:text-slate-700 hidden sm:inline-block"
                  >
                    ℹ️
                  </span>
                )}
              </div>

              {isSelected && item.description && (
                <div className="w-full mt-2 pl-9 sm:pl-10 text-xs text-blue-900 font-sans font-medium bg-blue-100/60 p-2 rounded-md">
                  💡 <strong>Analysis:</strong> {item.description}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
