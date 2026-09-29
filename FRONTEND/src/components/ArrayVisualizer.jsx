import { useState } from "react";

const OP_COMPLEXITY = [
  ["Insertion", "O(n)", "Shifting elements"],
  ["Deletion", "O(n)", "Shifting elements"],
  ["Access", "O(1)", "Direct indexing"],
  ["Search", "O(n)", "Linear scan"],
];

function ArrayVisualizer() {
  const [array, setArray] = useState([10, 20, 30, 40, 50]);
  const [value, setValue] = useState("");
  const [index, setIndex] = useState("");
  const [validationError, setValidationError] = useState(null);

  const handleValueChange = (e) => {
    setValue(e.target.value);
    if (validationError) setValidationError(null);
  };

  const handleIndexChange = (e) => {
    setIndex(e.target.value);
    if (validationError) setValidationError(null);
  };

  const insertElement = () => {
    const trimmedVal = String(value).trim();
    const trimmedIdx = String(index).trim();

    if (trimmedVal === "" && trimmedIdx === "") {
      setValidationError({
        title: "Invalid input",
        message: "Please enter a valid value and index.",
      });
      return;
    }

    if (trimmedVal === "") {
      setValidationError({
        title: "Invalid input",
        message: "Please enter a valid value.",
      });
      return;
    }

    if (trimmedIdx === "") {
      setValidationError({
        title: "Invalid input",
        message: "Please enter a valid index.",
      });
      return;
    }

    const valNum = Number(trimmedVal);
    if (Number.isNaN(valNum)) {
      setValidationError({
        title: "Invalid input",
        message: "Value must be a valid number.",
      });
      return;
    }

    const idx = Number(trimmedIdx);
    if (!Number.isInteger(idx)) {
      setValidationError({
        title: "Invalid index",
        message: "Index must be an integer.",
      });
      return;
    }

    if (idx < 0) {
      setValidationError({
        title: "Invalid index",
        message:
          array.length === 0
            ? "Index must be 0."
            : `Index cannot be negative. Choose an index from 0 to ${array.length}.`,
      });
      return;
    }

    if (idx > array.length) {
      setValidationError({
        title: "Index out of range",
        message:
          array.length === 0
            ? "Index must be 0."
            : `Choose an index from 0 to ${array.length}.`,
      });
      return;
    }

    const newArray = [...array];
    newArray.splice(idx, 0, valNum);
    setArray(newArray);
    setValue("");
    setIndex("");
    setValidationError(null);
  };

  const deleteElement = () => {
    if (array.length === 0) {
      setValidationError({
        title: "Array is empty",
        message: "Cannot delete from an empty array.",
      });
      return;
    }

    const trimmedIdx = String(index).trim();
    if (trimmedIdx === "") {
      setValidationError({
        title: "Invalid input",
        message: "Please enter a valid index.",
      });
      return;
    }

    const idx = Number(trimmedIdx);
    if (!Number.isInteger(idx)) {
      setValidationError({
        title: "Invalid index",
        message: "Index must be an integer.",
      });
      return;
    }

    if (idx < 0) {
      const maxIdx = array.length - 1;
      setValidationError({
        title: "Invalid index",
        message:
          maxIdx === 0
            ? "Index must be 0."
            : `Index cannot be negative. Choose an index from 0 to ${maxIdx}.`,
      });
      return;
    }

    if (idx >= array.length) {
      const maxIdx = array.length - 1;
      setValidationError({
        title: "Index out of range",
        message:
          maxIdx === 0
            ? "Choose index 0."
            : `Choose an index from 0 to ${maxIdx}.`,
      });
      return;
    }

    const newArray = [...array];
    newArray.splice(idx, 1);
    setArray(newArray);
    setIndex("");
    setValidationError(null);
  };

  const resetArray = () => {
    setArray([10, 20, 30, 40, 50]);
    setValue("");
    setIndex("");
    setValidationError(null);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs my-4">
      <div className="mb-5 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-slate-600 mb-1.5 font-mono font-bold">
          <span className="h-px w-8 bg-slate-400" />
          INTERACTIVE SIMULATOR
        </div>
        <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
          Interactive Array Visualizer
        </h3>
      </div>

      <div className={`grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 ${validationError ? "mb-3" : "mb-6"}`}>
        <input
          type="number"
          placeholder="Value"
          value={value}
          onChange={handleValueChange}
          className="w-full sm:w-28 lg:w-32 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-500 px-3 py-2 text-xs sm:text-sm font-mono outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
        />
        <input
          type="number"
          placeholder="Index"
          value={index}
          onChange={handleIndexChange}
          className="w-full sm:w-28 lg:w-32 rounded-lg border border-slate-300 bg-white text-slate-900 placeholder-slate-500 px-3 py-2 text-xs sm:text-sm font-mono outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
        />
        <button
          type="button"
          onClick={insertElement}
          className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center rounded-lg bg-slate-900 hover:bg-black px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-all duration-150 active:scale-[0.98] font-mono shadow-xs"
        >
          + Insert
        </button>
        <button
          type="button"
          onClick={deleteElement}
          className="cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-150 active:scale-[0.98] font-mono"
        >
          − Delete
        </button>
        <button
          type="button"
          onClick={resetArray}
          className="col-span-2 sm:col-span-1 cursor-pointer inline-flex h-9 sm:h-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-150 active:scale-[0.98] font-mono"
        >
          ↻ Reset
        </button>
      </div>

      {validationError && (
        <div
          role="alert"
          aria-live="polite"
          className="mb-5 flex items-start sm:items-center gap-2 rounded-lg border border-amber-200 bg-amber-50/90 dark:border-amber-500/30 dark:bg-amber-950/30 px-3.5 py-2 text-xs text-amber-900 dark:text-amber-200 transition-all duration-150"
        >
          <span className="font-bold text-amber-950 dark:text-amber-100 font-mono shrink-0 flex items-center gap-1.5">
            <span>⚠</span>
            <span>{validationError.title}</span>
          </span>
          <span className="hidden sm:inline text-amber-400 dark:text-amber-600 font-mono select-none">•</span>
          <span className="text-amber-800 dark:text-amber-300 font-mono font-medium">
            {validationError.message}
          </span>
        </div>
      )}

      <div className="w-full overflow-x-auto py-3">
        <div className="flex justify-start sm:justify-center items-center gap-2 sm:gap-3 lg:gap-4 min-w-max mx-auto px-2">
          {array.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-11 h-11 min-[400px]:w-12 min-[400px]:h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl border border-blue-200 bg-blue-50/80 text-blue-700 font-bold font-mono flex items-center justify-center text-xs sm:text-base lg:text-lg shadow-2xs hover:scale-105 hover:bg-blue-100 transition-all duration-150">
                {item}
              </div>
              <span className="mt-1.5 text-xs text-slate-700 font-mono font-semibold">
                idx {idx}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 text-center">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 font-mono">
          Current Array State
        </h4>
        <div className="inline-block max-w-full overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs sm:text-sm text-emerald-800 font-mono shadow-2xs font-bold">
          [{array.join(", ")}]
        </div>
      </div>

      <div className="mt-6 pt-5 border-t border-slate-100">
        <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-3 font-mono uppercase tracking-wider">
          Operation Complexity
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {OP_COMPLEXITY.map(([op, tc, desc]) => (
            <div key={op} className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-left">
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-slate-900 text-xs font-bold">{op}</span>
                <span className="text-blue-700 font-mono text-xs font-bold">{tc}</span>
              </div>
              <span className="text-slate-700 text-xs font-medium">{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ArrayVisualizer;