import { useState } from "react";

function ArrayVisualizer() {
    const [array, setArray] = useState([10, 20, 30, 40, 50]);
    const [value, setValue] = useState("");
    const [index, setIndex] = useState("");

    const insertElement = () => {
        if (value === "" || index === "") {
            alert("Enter Value and Index");
            return;
        }

        const idx = Number(index);

        if (idx < 0 || idx > array.length) {
            alert("Invalid Index");
            return;
        }

        const newArray = [...array];
        newArray.splice(idx, 0, Number(value));

        setArray(newArray);
        setValue("");
        setIndex("");
    };

    const deleteElement = () => {
        if (index === "") {
            alert("Enter Index");
            return;
        }

        const idx = Number(index);

        if (idx < 0 || idx >= array.length) {
            alert("Invalid Index");
            return;
        }

        const newArray = [...array];
        newArray.splice(idx, 1);

        setArray(newArray);
        setIndex("");
    };

    const resetArray = () => {
        setArray([10, 20, 30, 40, 50]);
        setValue("");
        setIndex("");
    };

    return (
        <div className="bg-slate-900 p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl mt-4 sm:mt-6 lg:mt-8 mb-2 sm:mb-3">

            {/* Heading */}
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-400 mb-3 sm:mb-5">
                Interactive Array Visualizer
            </h2>

            {/* Controls */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-6">

                <input
                    type="number"
                    placeholder="Value"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="w-full sm:w-28 lg:w-32 bg-slate-800 border border-cyan-500 text-white placeholder-slate-400 px-2.5 sm:px-3 py-2 text-xs sm:text-sm rounded-lg outline-none focus:ring-2 focus:ring-cyan-400"
                />

                <input
                    type="number"
                    placeholder="Index"
                    value={index}
                    onChange={(e) => setIndex(e.target.value)}
                    className="w-full sm:w-28 lg:w-32 bg-slate-800 border border-cyan-500 text-white placeholder-slate-400 px-2.5 sm:px-3 py-2 text-xs sm:text-sm rounded-lg outline-none focus:ring-2 focus:ring-cyan-400"
                />

                <button
                    onClick={insertElement}
                    className="bg-green-500 hover:bg-green-400 text-black px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition"
                >
                    Insert
                </button>

                <button
                    onClick={deleteElement}
                    className="bg-red-500 hover:bg-red-400 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition"
                >
                    Delete
                </button>

                <button
                    onClick={resetArray}
                    className="col-span-2 sm:col-span-1 bg-cyan-500 hover:bg-cyan-400 text-black px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition"
                >
                    Reset
                </button>

            </div>

            {/* Visualization */}
            <div className="flex justify-center gap-1.5 sm:gap-3 lg:gap-4 flex-wrap">

                {array.map((item, idx) => (
                    <div
                        key={idx}
                        className="flex flex-col items-center"
                    >
                        <div
                            className="
                                w-9 h-9
                                min-[400px]:w-10 min-[400px]:h-10
                                sm:w-14 sm:h-14
                                lg:w-16 lg:h-16
                                bg-cyan-500
                                text-black
                                rounded-md sm:rounded-xl
                                flex items-center justify-center
                                text-[11px]
                                min-[400px]:text-xs
                                sm:text-base
                                lg:text-lg
                                font-bold
                                shadow-md
                                hover:scale-105
                                transition duration-300
                            "
                        >
                            {item}
                        </div>

                        <div className="mt-1 text-[8px] min-[400px]:text-[9px] sm:text-[10px] lg:text-xs text-cyan-300 font-semibold">
                            Index {idx}
                        </div>
                    </div>
                ))}

            </div>

            {/* Current Array */}
            <div className="mt-4 sm:mt-7 text-center">

                <h3 className="text-sm sm:text-base lg:text-lg font-bold text-cyan-400 mb-2">
                    Current Array
                </h3>

                <div className="bg-slate-800 inline-block max-w-full overflow-x-auto px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm text-white font-mono">
                    [{array.join(", ")}]
                </div>

            </div>

            {/* Complexity */}
            <div className="mt-4 sm:mt-7 bg-slate-800 p-3 sm:p-4 rounded-xl">

                <h3 className="text-sm sm:text-base lg:text-lg font-bold text-cyan-400 mb-2 sm:mb-3">
                    Operation Complexity
                </h3>

                <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[10px] sm:text-xs lg:text-sm text-slate-300">
                    <li>Insertion → O(n)</li>
                    <li>Deletion → O(n)</li>
                    <li>Access → O(1)</li>
                    <li>Search → O(n)</li>
                </ul>

            </div>

        </div>
    );
}

export default ArrayVisualizer;