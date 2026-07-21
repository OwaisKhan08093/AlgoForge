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
        <div className="bg-slate-900 p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl mt-0 mb-5 sm:mb-8">

            {/* Heading */}
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-400 mb-3 sm:mb-5">
                Array Traversal Visualization
            </h2>

            {/* Array Boxes */}
            <div className="flex justify-center gap-1.5 sm:gap-3 lg:gap-4 flex-wrap mb-4 sm:mb-6">

                {arr.map((item, idx) => (
                    <div
                        key={idx}
                        className={`
                            w-9 h-9
                            min-[400px]:w-10 min-[400px]:h-10
                            sm:w-14 sm:h-14
                            lg:w-16 lg:h-16
                            rounded-md sm:rounded-xl
                            flex items-center justify-center
                            text-[11px]
                            min-[400px]:text-xs
                            sm:text-base
                            lg:text-lg
                            font-bold
                            transition duration-300
                            ${
                                idx === current
                                    ? "bg-green-500 text-black scale-105"
                                    : "bg-cyan-500 text-black"
                            }
                        `}
                    >
                        {item}
                    </div>
                ))}

            </div>

            {/* Current Step + Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">

                <p className="text-xs sm:text-sm lg:text-base text-slate-300">
                    Current Index:
                    <span className="text-cyan-400 font-bold ml-2">
                        {current}
                    </span>
                </p>

                <div className="flex items-center gap-2">

                    <button
                        onClick={nextStep}
                        disabled={current === arr.length - 1}
                        className="
                            bg-green-500
                            hover:bg-green-400
                            disabled:opacity-50
                            disabled:cursor-not-allowed
                            text-black
                            px-3 sm:px-4
                            py-2
                            rounded-lg
                            text-xs sm:text-sm
                            font-bold
                            transition
                        "
                    >
                        Next Step
                    </button>

                    <button
                        onClick={resetTraversal}
                        className="
                            bg-red-500
                            hover:bg-red-400
                            text-white
                            px-3 sm:px-4
                            py-2
                            rounded-lg
                            text-xs sm:text-sm
                            font-bold
                            transition
                        "
                    >
                        Reset
                    </button>

                </div>

            </div>

        </div>
    );
}

export default TraversalVisualizer;