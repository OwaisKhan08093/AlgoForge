import { useState } from "react";

function TraversalVisualizer() {
    const arr = [10, 20, 30, 40, 50];
    const [current, setCurrent] = useState(-1);

    const nextStep = () => {
        if (current < arr.length - 1) {
            setCurrent(current + 1);
        }
    };

    const resetTraversal = () => {
        setCurrent(-1);
    };

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs my-4">
            <div className="mb-5 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-slate-600 mb-1.5 font-mono font-bold">
                    <span className="h-px w-8 bg-slate-400" />
                    STEP-BY-STEP ITERATION
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                    Array Traversal Visualization
                </h3>
            </div>

            <div className="w-full overflow-x-auto py-3 mb-4">
                <div className="flex justify-start sm:justify-center items-center gap-2 sm:gap-3 lg:gap-4 min-w-max mx-auto px-2">
                    {arr.map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center">
                            <div
                                className={`
                                    w-11 h-11
                                    min-[400px]:w-12 min-[400px]:h-12
                                    sm:w-14 sm:h-14
                                    lg:w-16 lg:h-16
                                    rounded-xl
                                    border
                                    font-bold
                                    font-mono
                                    flex items-center justify-center
                                    text-xs sm:text-base lg:text-lg
                                    transition-all duration-200
                                    ${
                                        idx === current
                                            ? "border-emerald-500 bg-emerald-50 text-emerald-800 scale-105 shadow-md ring-2 ring-emerald-400/30"
                                            : "border-slate-200 bg-slate-50/80 text-slate-800"
                                    }
                                `}
                            >
                                {item}
                            </div>
                            <span
                                className={`mt-1.5 text-xs font-mono font-semibold transition-colors ${
                                    idx === current ? "text-emerald-700 font-bold" : "text-slate-700"
                                }`}
                            >
                                idx {idx}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono">
                    <span className="text-slate-700 font-semibold">Current Index:</span>
                    <span className="text-blue-700 font-bold px-2.5 py-0.5 rounded bg-blue-50 border border-blue-200">
                        {current >= 0 ? `arr[${current}] = ${arr[current]}` : "Not started (-1)"}
                    </span>
                </div>

                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={nextStep}
                        disabled={current === arr.length - 1}
                        className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center rounded-lg bg-slate-900 hover:bg-black disabled:opacity-40 disabled:cursor-not-allowed px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98] font-mono shadow-xs"
                    >
                        Next Step →
                    </button>

                    <button
                        type="button"
                        onClick={resetTraversal}
                        className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-150 active:scale-[0.98] font-mono"
                    >
                        ↻ Reset
                    </button>
                </div>
            </div>
        </div>
    );
}

export default TraversalVisualizer;