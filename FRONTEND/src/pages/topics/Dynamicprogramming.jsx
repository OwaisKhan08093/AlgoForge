



import { useState, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives
───────────────────────────────────────── */

function SectionTitle({ children }) {
    return <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-5 leading-tight">{children}</h2>;
}
function Card({ children, className = "" }) {
    return (
        <div className={`bg-slate-800 p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 min-w-0 ${className}`}>
            {children}
        </div>
    );
}
function CardTitle({ children }) {
    return <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-300 mb-3 sm:mb-4 leading-tight">{children}</h3>;
}
function NoteBox({ children }) {
    return (
        <div className="bg-yellow-500/10 border border-yellow-500 p-5 rounded-2xl mb-6">
            {children}
        </div>
    );
}
function TipBox({ children }) {
    return (
        <div className="bg-cyan-500/10 border border-cyan-500 p-6 rounded-2xl">
            {children}
        </div>
    );
}
function BulletList({ items }) {
    return (
        <ul className="list-disc pl-4 sm:pl-8 text-slate-300 space-y-1.5 sm:space-y-3 text-[9px] min-[380px]:text-[10px] sm:text-lg leading-4 sm:leading-normal">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    );
}
function Section({ children, id }) {
    return (
        <div id={id} className="bg-slate-900 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-8 lg:mb-10 scroll-mt-6 min-w-0 overflow-hidden">
            {children}
        </div>
    );
}

/* ─────────────────────────────────────────
   Fibonacci Visualizer (Memoization vs Tabulation)
───────────────────────────────────────── */
function FibVisualizer() {
    const [n, setN] = useState(7);
    const [mode, setMode] = useState("memo");
    const [steps, setSteps] = useState([]);
    const [stepIdx, setStepIdx] = useState(-1);
    const [running, setRunning] = useState(false);
    const stopRef = useRef(false);
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));

    const runMemo = async () => {
        const memo = {};
        const stepList = [];
        const fib = (k) => {
            if (k <= 1) { stepList.push({ k, val: k, memo: { ...memo }, type: "base" }); return k; }
            if (memo[k] !== undefined) { stepList.push({ k, val: memo[k], memo: { ...memo }, type: "hit" }); return memo[k]; }
            stepList.push({ k, val: null, memo: { ...memo }, type: "compute" });
            const res = fib(k - 1) + fib(k - 2);
            memo[k] = res;
            stepList.push({ k, val: res, memo: { ...memo }, type: "store" });
            return res;
        };
        fib(n);
        return stepList;
    };

    const runTab = () => {
        const stepList = [];
        const dp = Array(n + 1).fill(0);
        dp[0] = 0; if (n >= 1) dp[1] = 1;
        stepList.push({ dp: [...dp], curr: 0, type: "init" });
        stepList.push({ dp: [...dp], curr: 1, type: "init" });
        for (let i = 2; i <= n; i++) {
            dp[i] = dp[i - 1] + dp[i - 2];
            stepList.push({ dp: [...dp], curr: i, type: "fill" });
        }
        return stepList;
    };

    const run = async () => {
        stopRef.current = false;
        setRunning(true);
        setStepIdx(-1);
        const stepList = mode === "memo" ? await runMemo() : runTab();
        setSteps(stepList);
        for (let i = 0; i < stepList.length; i++) {
            if (stopRef.current) break;
            setStepIdx(i);
            await delay(450);
        }
        setRunning(false);
    };

    const reset = () => { stopRef.current = true; setSteps([]); setStepIdx(-1); setRunning(false); };

    const curr = steps[stepIdx];

    return (
        <Card className="w-full">
            <CardTitle>Fibonacci — Memoization vs Tabulation Visualizer</CardTitle>
            <div className="flex flex-wrap gap-1.5 sm:gap-3 mb-2.5 sm:mb-5 items-center">
                <div className="flex items-center gap-2">
                    <label className="text-slate-400 text-xs font-semibold">N:</label>
                    <input type="number" min={2} max={12} value={n}
                        onChange={(e) => { setN(Number(e.target.value)); reset(); }}
                        className="w-16 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-cyan-300 text-sm font-mono" />
                </div>
                <div className="flex gap-1">
                    {["memo", "tab"].map((m) => (
                        <button key={m} onClick={() => { setMode(m); reset(); }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === m ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300"}`}>
                            {m === "memo" ? "Memoization (Top-Down)" : "Tabulation (Bottom-Up)"}
                        </button>
                    ))}
                </div>
                <button onClick={run} disabled={running}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                    {running ? "Running..." : "▶ Visualize"}
                </button>
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Reset</button>
            </div>

            {mode === "tab" && curr && (
                <div className="mb-4">
                    <p className="text-slate-400 text-xs mb-2 font-semibold uppercase">dp[] table (bottom-up):</p>
                    <div className="flex flex-wrap gap-1 sm:gap-2 w-full justify-center">
                        {curr.dp.map((val, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className={`w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex items-center justify-center rounded-md sm:rounded-lg border font-mono font-bold text-[9px] sm:text-xs lg:text-sm transition-all duration-200
                                    ${curr.curr === i ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 scale-110" : val !== 0 ? "bg-green-500/20 border-green-600 text-green-300" : "bg-slate-700 border-slate-600 text-slate-500"}`}>
                                    {val}
                                </div>
                                <span className="text-[10px] text-slate-500 font-mono mt-1">F({i})</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {mode === "memo" && curr && (
                <div className="mb-4">
                    <p className="text-slate-400 text-xs mb-2 font-semibold uppercase">Memo cache:</p>
                    <div className="flex gap-2 flex-wrap">
                        {Object.entries(curr.memo).map(([k, v]) => (
                            <div key={k} className="bg-purple-500/20 border border-purple-500 rounded-lg px-3 py-1 text-xs font-mono text-purple-300">
                                F({k}) = {v}
                            </div>
                        ))}
                        {Object.keys(curr.memo).length === 0 && <span className="text-slate-500 text-xs">Cache is empty</span>}
                    </div>
                </div>
            )}

            <div className={`border rounded-lg sm:rounded-xl p-2 sm:p-4 text-[9px] sm:text-sm font-medium transition-all min-h-[44px] ${
                curr?.type === "hit"     ? "bg-green-500/10 border-green-500 text-green-300" :
                curr?.type === "store"   ? "bg-purple-500/10 border-purple-500 text-purple-300" :
                curr?.type === "base"    ? "bg-yellow-500/10 border-yellow-400 text-yellow-300" :
                curr?.type === "fill"    ? "bg-cyan-500/10 border-cyan-500 text-cyan-300" :
                "bg-slate-800 border-slate-700 text-slate-400"}`}>
                {!curr && "Press ▶ Visualize to watch the algorithm run step by step."}
                {curr?.type === "base"    && `Base case: F(${curr.k}) = ${curr.val}`}
                {curr?.type === "compute" && `Computing F(${curr.k})... calling F(${curr.k - 1}) + F(${curr.k - 2})`}
                {curr?.type === "hit"     && `✓ Cache HIT! F(${curr.k}) = ${curr.val} already computed — skipping`}
                {curr?.type === "store"   && `Stored F(${curr.k}) = ${curr.val} in memo cache`}
                {curr?.type === "fill"    && `dp[${curr.k}] = dp[${curr.k - 1}] + dp[${curr.k - 2}] = ${curr.dp[curr.k - 1]} + ${curr.dp[curr.k - 2]} = ${curr.dp[curr.k]}`}
                {curr?.type === "init"    && `Base case initialized: dp[${curr.curr}] = ${curr.dp[curr.curr]}`}
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   0/1 Knapsack Visualizer
───────────────────────────────────────── */
function KnapsackVisualizer() {
    const weights = [2, 3, 4, 5];
    const values  = [3, 4, 5, 6];
    const W = 8;
    const n = weights.length;

    const [dpTable, setDpTable] = useState(null);
    const [highlighted, setHighlighted] = useState(null);
    const [stepIdx, setStepIdx] = useState(-1);
    const [running, setRunning] = useState(false);
    const stopRef = useRef(false);
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));

    const run = async () => {
        stopRef.current = false;
        setRunning(true);
        const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
        setDpTable(dp.map((r) => [...r]));
        setStepIdx(0);
        await delay(400);
        for (let i = 1; i <= n; i++) {
            for (let w = 0; w <= W; w++) {
                if (stopRef.current) { setRunning(false); return; }
                setHighlighted([i, w]);
                dp[i][w] = weights[i - 1] <= w
                    ? Math.max(dp[i - 1][w], dp[i - 1][w - weights[i - 1]] + values[i - 1])
                    : dp[i - 1][w];
                setDpTable(dp.map((r) => [...r]));
                setStepIdx(i * (W + 1) + w);
                await delay(120);
            }
        }
        setHighlighted(null);
        setRunning(false);
    };

    const reset = () => { stopRef.current = true; setDpTable(null); setHighlighted(null); setStepIdx(-1); setRunning(false); };

    const maxVal = dpTable ? dpTable[n][W] : null;

    return (
        <Card className="w-full">
            <CardTitle>0/1 Knapsack — DP Table Visualizer</CardTitle>
            <div className="grid sm:grid-cols-2 gap-2 sm:gap-4 mb-3 sm:mb-5">
                <div className="bg-slate-950 rounded-lg sm:rounded-xl p-2 sm:p-4 text-[8px] sm:text-xs font-mono">
                    <p className="text-cyan-400 mb-2 font-semibold">Items:</p>
                    <table className="w-full text-slate-300">
                        <thead><tr>{["Item","Weight","Value"].map(h=><th key={h} className="text-left pb-1 text-cyan-400">{h}</th>)}</tr></thead>
                        <tbody>{weights.map((w,i)=>(
                            <tr key={i}><td>Item {i+1}</td><td>{w} kg</td><td>₹{values[i]}</td></tr>
                        ))}</tbody>
                    </table>
                    <p className="text-yellow-300 mt-3">Knapsack Capacity W = {W} kg</p>
                </div>
                <div className="bg-slate-950 rounded-lg sm:rounded-xl p-2 sm:p-4 text-[8px] sm:text-sm text-slate-300 leading-4 sm:leading-6">
                    <p className="text-cyan-400 font-semibold mb-2">Recurrence:</p>
                    <p className="font-mono text-xs leading-7">
                        if w[i] &gt; W:<br />
                        &nbsp;&nbsp;dp[i][W] = dp[i-1][W]<br />
                        else:<br />
                        &nbsp;&nbsp;dp[i][W] = max(<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;dp[i-1][W],<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;dp[i-1][W-w[i]] + v[i]<br />
                        &nbsp;&nbsp;)
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:gap-3 mb-2.5 sm:mb-5">
                <button onClick={run} disabled={running}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                    {running ? "Filling table..." : "▶ Fill DP Table"}
                </button>
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Reset</button>
            </div>

            {dpTable && (
                <div className="overflow-hidden mb-4">
                    <p className="text-slate-400 text-xs mb-2 font-semibold uppercase">dp[item][capacity] table:</p>
                    <table className="w-full table-fixed text-[6px] min-[380px]:text-[7px] sm:text-xs font-mono border border-slate-700 leading-none">
                        <thead>
                            <tr className="bg-slate-800">
                                <th className="p-[2px] sm:p-2 border border-slate-700 break-words  text-slate-500">i\W</th>
                                {Array.from({ length: W + 1 }, (_, w) => (
                                    <th key={w} className="p-[2px] sm:p-2 border border-slate-700 break-words  text-slate-400">{w}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {dpTable.map((row, i) => (
                                <tr key={i}>
                                    <td className="p-[2px] sm:p-2 border border-slate-700 break-words  text-cyan-400 font-bold">
                                        {i === 0 ? "0" : `I${i}`}
                                    </td>
                                    {row.map((val, w) => (
                                        <td key={w} className={`p-[2px] sm:p-2 border border-slate-700 text-center transition-all duration-150
                                            ${highlighted && highlighted[0] === i && highlighted[1] === w ? "bg-yellow-500/30 border-yellow-400 text-yellow-300 font-bold" :
                                              i === n && w === W ? "bg-green-500/20 border-green-500 text-green-400 font-bold" :
                                              val > 0 ? "text-cyan-300" : "text-slate-600"}`}>
                                            {val}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {maxVal !== null && !running && (
                <div className="bg-green-500/10 border border-green-500 rounded-xl p-4">
                    <p className="text-green-400 font-bold">✓ Maximum value that fits in the knapsack = <span className="text-2xl">₹{maxVal}</span></p>
                    <p className="text-slate-400 text-[9px] sm:text-sm mt-1">Answer is at dp[{n}][{W}] — bottom-right cell of the table.</p>
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   LCS Visualizer
───────────────────────────────────────── */
function LCSVisualizer() {
    const [str1, setStr1] = useState("ABCBDAB");
    const [str2, setStr2] = useState("BDCAB");
    const [dpTable, setDpTable] = useState(null);
    const [highlighted, setHighlighted] = useState(null);
    const [lcs, setLcs] = useState("");
    const [running, setRunning] = useState(false);
    const stopRef = useRef(false);
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));

    const run = async () => {
        stopRef.current = false;
        setRunning(true);
        setLcs("");
        const m = str1.length, k = str2.length;
        const dp = Array.from({ length: m + 1 }, () => Array(k + 1).fill(0));
        setDpTable(dp.map((r) => [...r]));
        await delay(300);

        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= k; j++) {
                if (stopRef.current) { setRunning(false); return; }
                setHighlighted([i, j]);
                if (str1[i - 1] === str2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                setDpTable(dp.map((r) => [...r]));
                await delay(80);
            }
        }
        setHighlighted(null);

        // reconstruct LCS
        let res = "", i = m, j = k;
        while (i > 0 && j > 0) {
            if (str1[i - 1] === str2[j - 1]) { res = str1[i - 1] + res; i--; j--; }
            else if (dp[i - 1][j] > dp[i][j - 1]) i--;
            else j--;
        }
        setLcs(res);
        setRunning(false);
    };

    const reset = () => { stopRef.current = true; setDpTable(null); setHighlighted(null); setLcs(""); setRunning(false); };

    return (
        <Card className="w-full">
            <CardTitle>Longest Common Subsequence (LCS) — DP Table Visualizer</CardTitle>
            <div className="flex flex-wrap gap-1.5 sm:gap-3 mb-2.5 sm:mb-5 items-center">
                <input value={str1} onChange={(e) => { setStr1(e.target.value.toUpperCase()); reset(); }}
                    placeholder="String 1" maxLength={10}
                    className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-[9px] sm:text-sm font-mono w-full sm:w-36 focus:outline-none focus:border-cyan-500" />
                <input value={str2} onChange={(e) => { setStr2(e.target.value.toUpperCase()); reset(); }}
                    placeholder="String 2" maxLength={10}
                    className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-[9px] sm:text-sm font-mono w-full sm:w-36 focus:outline-none focus:border-cyan-500" />
                <button onClick={run} disabled={running}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                    {running ? "Running..." : "▶ Find LCS"}
                </button>
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Reset</button>
            </div>

            {dpTable && (
                <div className="overflow-hidden mb-4">
                    <table className="w-full table-fixed text-[6px] min-[380px]:text-[7px] sm:text-xs font-mono border border-slate-700 leading-none">
                        <thead>
                            <tr className="bg-slate-800">
                                <th className="p-[2px] sm:p-2 border border-slate-700 break-words  text-slate-500"></th>
                                <th className="p-[2px] sm:p-2 border border-slate-700 break-words  text-slate-500">""</th>
                                {str2.split("").map((c, j) => (
                                    <th key={j} className="p-[2px] sm:p-2 border border-slate-700 break-words  text-cyan-400">{c}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {dpTable.map((row, i) => (
                                <tr key={i}>
                                    <td className="p-[2px] sm:p-2 border border-slate-700 break-words  text-cyan-400 font-bold">
                                        {i === 0 ? '""' : str1[i - 1]}
                                    </td>
                                    {row.map((val, j) => (
                                        <td key={j} className={`p-[2px] sm:p-2 border border-slate-700 text-center transition-all duration-100
                                            ${highlighted && highlighted[0] === i && highlighted[1] === j ? "bg-yellow-500/30 border-yellow-400 text-yellow-300 font-bold" :
                                              lcs && i > 0 && j > 0 && str1[i-1] === str2[j-1] && val === dpTable[i-1][j-1]+1 ? "bg-green-500/20 text-green-400 font-bold" :
                                              val > 0 ? "text-cyan-300" : "text-slate-600"}`}>
                                            {val}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {lcs && (
                <div className="bg-green-500/10 border border-green-500 rounded-xl p-4">
                    <p className="text-green-400 font-bold text-lg">LCS = "<span className="text-cyan-400">{lcs}</span>" &nbsp; (length: {lcs.length})</p>
                    <p className="text-slate-400 text-[9px] sm:text-sm mt-1">Answer is dp[{str1.length}][{str2.length}] = {lcs.length}</p>
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   LIS Visualizer
───────────────────────────────────────── */
function LISVisualizer() {
    const [arr] = useState([10, 9, 2, 5, 3, 7, 101, 18]);
    const [dp, setDp] = useState(null);
    const [active, setActive] = useState(-1);
    const [running, setRunning] = useState(false);
    const [lisLen, setLisLen] = useState(null);
    const stopRef = useRef(false);
    const delay = (ms) => new Promise((r) => setTimeout(r, ms));

    const run = async () => {
        stopRef.current = false;
        setRunning(true);
        setLisLen(null);
        const d = Array(arr.length).fill(1);
        setDp([...d]);
        await delay(400);
        for (let i = 1; i < arr.length; i++) {
            if (stopRef.current) { setRunning(false); return; }
            setActive(i);
            for (let j = 0; j < i; j++) {
                if (arr[j] < arr[i]) d[i] = Math.max(d[i], d[j] + 1);
            }
            setDp([...d]);
            await delay(400);
        }
        setActive(-1);
        setLisLen(Math.max(...d));
        setRunning(false);
    };

    const reset = () => { stopRef.current = true; setDp(null); setActive(-1); setLisLen(null); setRunning(false); };

    return (
        <Card className="w-full">
            <CardTitle>Longest Increasing Subsequence (LIS) — Visualizer</CardTitle>
            <p className="text-slate-400 text-[9px] sm:text-sm mb-4">Array: [{arr.join(", ")}]</p>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-1 mb-3 sm:mb-5 w-full">
                {arr.map((val, i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <div className={`w-full aspect-square max-w-9 sm:max-w-12 lg:max-w-14 flex items-center justify-center rounded-md sm:rounded-lg border font-mono font-bold text-[9px] sm:text-sm lg:text-base transition-all duration-200
                            ${active === i ? "bg-yellow-500/20 border-yellow-400 text-yellow-300 scale-110" :
                              dp && dp[i] > 1 ? "bg-cyan-500/20 border-cyan-500 text-cyan-300" :
                              "bg-slate-700 border-slate-600 text-slate-300"}`}>
                            {val}
                        </div>
                        <div className={`text-[7px] sm:text-xs font-mono px-1 sm:px-2 py-0.5 rounded font-bold ${dp ? "bg-purple-500/20 text-purple-300" : "text-slate-600"}`}>
                            {dp ? `dp=${dp[i]}` : "dp=?"}
                        </div>
                        <span className="text-[7px] sm:text-[10px] text-slate-600">[{i}]</span>
                    </div>
                ))}
            </div>
            <div className="flex flex-wrap gap-1.5 sm:gap-3 mb-2 sm:mb-4">
                <button onClick={run} disabled={running}
                    className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm transition-all">
                    {running ? "Computing..." : "▶ Find LIS"}
                </button>
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Reset</button>
            </div>
            {lisLen !== null && (
                <div className="bg-green-500/10 border border-green-500 rounded-xl p-4">
                    <p className="text-green-400 font-bold">✓ Length of Longest Increasing Subsequence = <span className="text-2xl">{lisLen}</span></p>
                    <p className="text-slate-400 text-[9px] sm:text-sm mt-1">dp[i] = length of LIS ending at index i. Answer = max(dp[])</p>
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */
const questions = [
    {
        question: "What are the two mandatory properties a problem must have to be solved by Dynamic Programming?",
        options: ["Greedy Choice + Optimal Substructure", "Optimal Substructure + Overlapping Subproblems", "Divide + Conquer", "Recursion + Sorting"],
        answer: "Optimal Substructure + Overlapping Subproblems",
        explanation: "Optimal Substructure means the optimal solution can be built from optimal solutions of subproblems. Overlapping Subproblems means the same subproblems are solved multiple times — DP saves these to avoid recomputation.",
    },
    {
        question: "What is Memoization in Dynamic Programming?",
        options: [
            "A bottom-up table-filling approach",
            "A top-down recursive approach that caches results of subproblems to avoid recomputation",
            "A greedy approach that always picks the best option",
            "A sorting-based optimization technique",
        ],
        answer: "A top-down recursive approach that caches results of subproblems to avoid recomputation",
        explanation: "Memoization is top-down DP: write a recursive solution and add a cache (usually a hash map or array). If a subproblem was already solved, return the cached answer immediately.",
    },
    {
        question: "What is Tabulation in Dynamic Programming?",
        options: [
            "A top-down recursive approach with caching",
            "A greedy algorithm that fills tables",
            "A bottom-up iterative approach that fills a DP table from base cases to the final answer",
            "A sorting technique for DP problems",
        ],
        answer: "A bottom-up iterative approach that fills a DP table from base cases to the final answer",
        explanation: "Tabulation is bottom-up DP: start from the simplest subproblems (base cases), fill the table iteratively, and build up to the final answer — no recursion needed.",
    },
    {
        question: "What is the time complexity of computing the nth Fibonacci number using DP (memoization or tabulation)?",
        options: ["O(2ⁿ)", "O(n log n)", "O(n)", "O(log n)"],
        answer: "O(n)",
        explanation: "DP computes each Fibonacci number exactly once and stores it — O(n) subproblems × O(1) work each = O(n) total. The naive recursive approach is O(2ⁿ) without DP.",
    },
    {
        question: "In the 0/1 Knapsack Problem, what does dp[i][w] represent?",
        options: [
            "The weight of item i",
            "The maximum value achievable using the first i items with weight capacity w",
            "The minimum weight to achieve value w using i items",
            "The number of items that fit in capacity w",
        ],
        answer: "The maximum value achievable using the first i items with weight capacity w",
        explanation: "dp[i][w] = best value you can achieve by choosing from the first i items with a knapsack of capacity w — the core subproblem definition of the 0/1 Knapsack.",
    },
    {
        question: "What is the time and space complexity of the standard 0/1 Knapsack DP solution?",
        options: ["O(nW) time, O(1) space", "O(nW) time, O(nW) space", "O(n²) time, O(n) space", "O(2ⁿ) time, O(n) space"],
        answer: "O(nW) time, O(nW) space",
        explanation: "The DP table has n×W cells, each computed in O(1) — giving O(nW) time and O(nW) space. Space can be optimized to O(W) by using a 1D rolling array.",
    },
    {
        question: "What is the recurrence for the 0/1 Knapsack?",
        options: [
            "dp[i][w] = dp[i-1][w] + dp[i-1][w-1]",
            "dp[i][w] = max(dp[i-1][w], dp[i-1][w-weight[i]] + value[i]) if weight[i] ≤ w",
            "dp[i][w] = min(dp[i-1][w], dp[i-1][w-weight[i]] + value[i])",
            "dp[i][w] = dp[i-1][w] * value[i]",
        ],
        answer: "dp[i][w] = max(dp[i-1][w], dp[i-1][w-weight[i]] + value[i]) if weight[i] ≤ w",
        explanation: "For each item i and capacity w: either skip item i (take dp[i-1][w]) or include it (take dp[i-1][w-weight[i]] + value[i]) — choose whichever gives higher value.",
    },
    {
        question: "What does LCS stand for and what problem does it solve?",
        options: [
            "Least Common Subsequence — finds the shortest common part",
            "Longest Common Subsequence — finds the longest subsequence present in both strings",
            "Longest Consecutive Substring — finds the longest matching block",
            "Largest Common Substring — finds the widest matching window",
        ],
        answer: "Longest Common Subsequence — finds the longest subsequence present in both strings",
        explanation: "LCS finds the longest sequence of characters that appears in the same relative order in both strings — characters don't have to be contiguous, unlike a substring.",
    },
    {
        question: "What is the LCS recurrence relation for strings X and Y?",
        options: [
            "dp[i][j] = dp[i-1][j-1] + 1 always",
            "dp[i][j] = dp[i-1][j-1]+1 if X[i]=Y[j], else max(dp[i-1][j], dp[i][j-1])",
            "dp[i][j] = min(dp[i-1][j], dp[i][j-1])",
            "dp[i][j] = dp[i-1][j] + dp[i][j-1]",
        ],
        answer: "dp[i][j] = dp[i-1][j-1]+1 if X[i]=Y[j], else max(dp[i-1][j], dp[i][j-1])",
        explanation: "If the current characters match, extend the LCS by 1 (dp[i-1][j-1]+1). If they don't match, take the best from either skipping the current character of X or Y.",
    },
    {
        question: "What is the time complexity of the standard LCS DP algorithm for strings of lengths m and n?",
        options: ["O(m + n)", "O(m × n)", "O(m²)", "O(2^(m+n))"],
        answer: "O(m × n)",
        explanation: "The DP table has m×n cells, each computed in O(1) — giving O(m×n) time and O(m×n) space. Space can be reduced to O(min(m,n)) with a rolling array.",
    },
    {
        question: "What does LIS stand for?",
        options: ["Largest Integer Sequence", "Longest Increasing Subsequence", "Least Integer Sum", "Longest Index Search"],
        answer: "Longest Increasing Subsequence",
        explanation: "LIS finds the length of the longest subsequence of a given array in which the elements are in strictly increasing order — elements don't have to be contiguous.",
    },
    {
        question: "What is dp[i] in the standard O(n²) LIS algorithm?",
        options: [
            "The i-th element of the array",
            "The length of the LIS ending exactly at index i",
            "The total LIS length",
            "The number of elements smaller than arr[i]",
        ],
        answer: "The length of the LIS ending exactly at index i",
        explanation: "dp[i] = 1 + max(dp[j]) for all j < i where arr[j] < arr[i]. The final LIS length is max(dp[0..n-1]).",
    },
    {
        question: "What is the time complexity of the DP solution for LIS?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
        answer: "O(n²)",
        explanation: "For each index i, we scan all j < i to find dp[i] — giving O(n²) total. An optimized approach using binary search achieves O(n log n).",
    },
    {
        question: "In the Coin Change Problem (minimum coins), what does dp[amount] represent?",
        options: [
            "The coin denomination at position 'amount'",
            "The minimum number of coins needed to make up 'amount'",
            "The number of ways to make 'amount'",
            "The maximum value of coins that fit",
        ],
        answer: "The minimum number of coins needed to make up 'amount'",
        explanation: "dp[amount] = min coins to form 'amount'. Base case dp[0] = 0; for each coin c, dp[a] = min(dp[a], dp[a-c]+1) for all amounts a ≥ c.",
    },
    {
        question: "What is the difference between 0/1 Knapsack and Unbounded Knapsack?",
        options: [
            "0/1 Knapsack is faster; Unbounded is slower",
            "In 0/1 Knapsack each item can be used at most once; in Unbounded Knapsack each item can be used unlimited times",
            "Unbounded Knapsack cannot be solved with DP",
            "0/1 Knapsack allows fractional items; Unbounded does not",
        ],
        answer: "In 0/1 Knapsack each item can be used at most once; in Unbounded Knapsack each item can be used unlimited times",
        explanation: "0/1 means each item is either taken (1) or not (0). Unbounded relaxes this — items can be reused. The recurrence changes from dp[i-1][w-wt] to dp[i][w-wt] for Unbounded.",
    },
    {
        question: "Which DP problem is used to solve the 'Edit Distance' (Levenshtein Distance) problem?",
        options: ["LCS", "LIS", "A variant of LCS/string DP where dp[i][j] = min edits to convert X[1..i] to Y[1..j]", "Knapsack"],
        answer: "A variant of LCS/string DP where dp[i][j] = min edits to convert X[1..i] to Y[1..j]",
        explanation: "Edit Distance DP: if X[i]=Y[j], dp[i][j]=dp[i-1][j-1]; else dp[i][j]=1+min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]) for insert/delete/replace respectively.",
    },
    {
        question: "What is the key difference between memoization and tabulation in practice?",
        options: [
            "Memoization is always faster",
            "Memoization is top-down (only computes needed subproblems); tabulation is bottom-up (fills all subproblems)",
            "Tabulation uses recursion; memoization uses iteration",
            "There is no practical difference",
        ],
        answer: "Memoization is top-down (only computes needed subproblems); tabulation is bottom-up (fills all subproblems)",
        explanation: "Memoization only computes subproblems that are actually needed — useful when many subproblems are never reached. Tabulation always fills every cell, but avoids recursion overhead and stack overflow risk.",
    },
    {
        question: "What is the Matrix Chain Multiplication DP problem trying to minimize?",
        options: [
            "The number of matrices multiplied",
            "The total number of scalar multiplications required to multiply a chain of matrices",
            "The size of the resulting matrix",
            "The number of additions needed",
        ],
        answer: "The total number of scalar multiplications required to multiply a chain of matrices",
        explanation: "Matrix multiplication is associative (order of grouping doesn't change the result), but different parenthesizations have wildly different computation costs. DP finds the optimal parenthesization.",
    },
    {
        question: "What is a 'Bottom-Up DP with space optimization' technique?",
        options: [
            "Using only O(1) space always",
            "Reducing a 2D dp[i][j] table to a 1D array by observing that dp[i] only depends on dp[i-1]",
            "Sorting the input before applying DP",
            "Using pointers instead of arrays",
        ],
        answer: "Reducing a 2D dp[i][j] table to a 1D array by observing that dp[i] only depends on dp[i-1]",
        explanation: "When dp[i][j] only depends on the previous row (dp[i-1][j], dp[i-1][j-1], etc.), you can use a single 1D array of size W instead of the full 2D table — reducing space from O(nW) to O(W).",
    },
    {
        question: "Which of the following is NOT a Dynamic Programming problem?",
        options: ["Longest Common Subsequence", "Dijkstra's Shortest Path", "0/1 Knapsack", "Edit Distance"],
        answer: "Dijkstra's Shortest Path",
        explanation: "Dijkstra is a Greedy algorithm, not a DP problem — it greedily selects the nearest unvisited node each step. LCS, Knapsack, and Edit Distance all use DP's overlapping subproblems property.",
    },
    {
        question: "What is the time complexity of the Bellman-Ford algorithm, which IS a DP-based shortest path algorithm?",
        options: ["O(V log V)", "O(V²)", "O(VE)", "O(V³)"],
        answer: "O(VE)",
        explanation: "Bellman-Ford relaxes all E edges V-1 times (V-1 rounds guarantees the shortest path in a graph with V nodes) — O(VE) total. It's DP because each round builds on the previous round's results.",
    },
    {
        question: "What does the 'Optimal Substructure' property mean?",
        options: [
            "The problem can be solved in polynomial time",
            "The optimal solution to the whole problem can always be constructed from optimal solutions to its subproblems",
            "The problem has at most one solution",
            "The problem must be solved greedily",
        ],
        answer: "The optimal solution to the whole problem can always be constructed from optimal solutions to its subproblems",
        explanation: "If you know the optimal solutions to all sub-instances, you can combine them to get the optimal solution for the full instance. Without this, DP doesn't work — breaking a problem into parts and optimizing each doesn't guarantee a globally optimal answer.",
    },
    {
        question: "In the Egg Drop Problem solved with DP, what are the two decisions at each step?",
        options: [
            "Whether to use an egg or skip a floor",
            "Drop the egg from floor f: it either breaks (check floors below) or survives (check floors above) — dp must account for the worst case of both outcomes",
            "Which egg to choose first",
            "How many floors to skip",
        ],
        answer: "Drop the egg from floor f: it either breaks (check floors below) or survives (check floors above) — dp must account for the worst case of both outcomes",
        explanation: "dp[e][f] = minimum trials needed with e eggs and f floors. Dropping from floor x: worst case = 1 + max(dp[e-1][x-1], dp[e][f-x]). Minimize over all choices of x.",
    },
    {
        question: "What is the Catalan Number and which DP problems involve it?",
        options: [
            "A sorting number — used in Merge Sort analysis",
            "A combinatorial number (Cₙ = C(2n,n)/(n+1)) appearing in counting BSTs, valid bracket sequences, triangulations, etc.",
            "The nth Fibonacci number squared",
            "The number of edges in a complete graph",
        ],
        answer: "A combinatorial number (Cₙ = C(2n,n)/(n+1)) appearing in counting BSTs, valid bracket sequences, triangulations, etc.",
        explanation: "Catalan numbers count distinct BSTs with n keys, valid parenthesizations of n+1 matrices, valid bracket sequences of length 2n, and more — all solved efficiently with DP or the closed-form formula.",
    },
    {
        question: "Which technique solves DP problems on intervals, like 'Burst Balloons' or 'Minimum Cost Polygon Triangulation'?",
        options: [
            "Greedy scanning",
            "Interval DP — dp[i][j] represents the optimal answer for the subarray/range from i to j",
            "Binary search DP",
            "Digit DP",
        ],
        answer: "Interval DP — dp[i][j] represents the optimal answer for the subarray/range from i to j",
        explanation: "Interval DP considers all possible 'split points' k within [i, j] and combines results of [i,k] and [k+1,j] subproblems — used for Matrix Chain Multiplication, Burst Balloons, Optimal BST, and Polygon Triangulation.",
    },
];

function Quiz() {
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState(null);
    const [done, setDone] = useState(false);

    const q = questions[current];
    const choose = (opt) => {
        if (selected) return;
        setSelected(opt);
        if (opt === q.answer) setScore((s) => s + 1);
    };
    const next = () => {
        setSelected(null);
        if (current + 1 < questions.length) setCurrent((c) => c + 1);
        else setDone(true);
    };
    const restart = () => { setCurrent(0); setScore(0); setSelected(null); setDone(false); };

    if (done) {
        const pct = Math.round((score / questions.length) * 100);
        const color = pct >= 80 ? "text-green-400" : pct >= 50 ? "text-yellow-400" : "text-red-400";
        return (
            <div className="text-center py-6">
                <div className="text-6xl mb-4">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "📖"}</div>
                <h3 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h3>
                <p className={`text-5xl font-bold mb-2 ${color}`}>{pct}%</p>
                <p className="text-slate-400 mb-8 text-lg">{score} / {questions.length} correct</p>
                {pct < 80 && <p className="text-slate-300 mb-6 text-sm max-w-md mx-auto">Review the sections above and try again — aim for 80%+!</p>}
                <button onClick={restart} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-8 py-3 rounded-xl font-bold text-lg transition-all">Restart Quiz</button>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 bg-slate-800 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full transition-all duration-500" style={{ width: `${(current / questions.length) * 100}%` }} />
                </div>
                <span className="text-slate-400 text-[9px] sm:text-sm whitespace-nowrap">{current + 1} / {questions.length}</span>
            </div>
            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">Question {current + 1}</p>
            <h3 className="text-sm sm:text-lg lg:text-xl text-white mb-3 sm:mb-6 leading-5 sm:leading-8">{q.question}</h3>
            <div className="grid grid-cols-2 gap-1 sm:gap-3 mb-3 sm:mb-4">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-1.5 sm:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[8px] min-[380px]:text-[9px] sm:text-sm leading-tight sm:leading-normal font-medium ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
                            <span className="text-slate-500 mr-3 font-mono">{String.fromCharCode(65 + i)}.</span>{opt}
                        </button>
                    );
                })}
            </div>
            {selected && (
                <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-5">
                    <p className="text-sm text-slate-400 leading-6">
                        <span className={`font-bold mr-2 ${selected === q.answer ? "text-green-400" : "text-red-400"}`}>
                            {selected === q.answer ? "✓ Correct!" : "✗ Incorrect."}
                        </span>
                        {q.explanation}
                    </p>
                </div>
            )}
            {selected && (
                <button onClick={next} className="bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-black px-6 py-2.5 rounded-xl font-bold transition-all">
                    {current + 1 < questions.length ? "Next Question →" : "See Results"}
                </button>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Main Page
───────────────────────────────────────── */
function DynamicProgramming() {
    return (
        <div className="bg-slate-950 min-h-screen text-white">
            <Navbar />
            <div className="w-full max-w-none px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-7 sm:mb-10 lg:mb-14">
                    <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">Algorithm Paradigm</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-6">Dynamic Programming</h1>
                    <p className="text-[11px] sm:text-sm lg:text-xl text-slate-300 leading-5 sm:leading-6 lg:leading-9 max-w-3xl">
                        Dynamic Programming (DP) is an optimization technique that solves complex problems by breaking
                        them into <span className="text-cyan-400 font-semibold">overlapping subproblems</span>, solving
                        each subproblem only once, and <span className="text-cyan-400 font-semibold">storing the results</span>
                        to avoid redundant computation. It transforms exponential-time brute-force solutions into
                        polynomial-time masterpieces.
                    </p>
                </div>

                {/* OVERVIEW */}
                <Section id="overview">
                    <SectionTitle>When to Use DP?</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">✅ Two Required Properties</h3>
                            <p className="text-slate-300 text-[9px] sm:text-sm leading-4 sm:leading-7">
                                <span className="text-cyan-400 font-semibold">1. Optimal Substructure</span> — the optimal
                                solution is built from optimal solutions of subproblems.<br /><br />
                                <span className="text-cyan-400 font-semibold">2. Overlapping Subproblems</span> — the
                                same subproblems recur many times (not just once like in Divide &amp; Conquer).
                            </p>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">🆚 DP vs Other Paradigms</h3>
                            <ul className="text-slate-300 text-[9px] sm:text-sm leading-4 sm:leading-7 list-disc pl-5">
                                <li><span className="text-red-400">Brute Force</span> — tries all possibilities, exponential</li>
                                <li><span className="text-yellow-300">Greedy</span> — locally optimal choices, no backtracking</li>
                                <li><span className="text-purple-300">Divide &amp; Conquer</span> — non-overlapping subproblems</li>
                                <li><span className="text-cyan-400">DP</span> — overlapping subproblems + memoized results</li>
                            </ul>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                            { label: "Fibonacci (naive)", val: "O(2ⁿ)", color: "text-red-400",    bg: "bg-red-500/10 border-red-600" },
                            { label: "Fibonacci (DP)",   val: "O(n)",  color: "text-green-400",  bg: "bg-green-500/10 border-green-600" },
                            { label: "LCS / Knapsack",   val: "O(mn)", color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                            { label: "LIS (DP)",         val: "O(n²)", color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-600" },
                        ].map(({ label, val, color, bg }) => (
                            <div key={label} className={`border rounded-xl p-3 text-center ${bg}`}>
                                <p className="text-slate-400 text-xs mb-1">{label}</p>
                                <p className={`font-bold font-mono text-sm ${color}`}>{val}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* MEMOIZATION vs TABULATION */}
                <Section id="approaches">
                    <SectionTitle>Two Approaches to DP</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        <div className="bg-slate-800 rounded-2xl p-5 border border-cyan-800">
                            <h3 className="text-cyan-300 font-bold mb-3">📥 Memoization (Top-Down)</h3>
                            <ul className="text-slate-300 text-[9px] sm:text-sm leading-4 sm:leading-7 list-disc pl-5">
                                <li>Start from the original problem, recurse down</li>
                                <li>Cache results in a map/array on the way</li>
                                <li>Only computes needed subproblems</li>
                                <li>Natural recursive structure — easier to write</li>
                                <li>Risk of stack overflow for very large n</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5 border border-purple-800">
                            <h3 className="text-purple-300 font-bold mb-3">📤 Tabulation (Bottom-Up)</h3>
                            <ul className="text-slate-300 text-[9px] sm:text-sm leading-4 sm:leading-7 list-disc pl-5">
                                <li>Start from base cases, build up iteratively</li>
                                <li>Fill a DP table in a defined order</li>
                                <li>Always computes all subproblems</li>
                                <li>No recursion — no stack overflow risk</li>
                                <li>Usually faster in practice (no function call overhead)</li>
                            </ul>
                        </div>
                    </div>
                    <FibVisualizer />
                </Section>

                {/* FIBONACCI CODE */}
                <Section id="fibonacci">
                    <SectionTitle>Fibonacci — Code Comparison</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <Card>
                            <CardTitle>Memoization (C++)</CardTitle>
                            <pre className="bg-slate-950 p-4 rounded-xl overflow-hidden text-green-400 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs leading-6 max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">
{`#include <iostream>
#include <unordered_map>
using namespace std;

unordered_map<int,long long> memo;

long long fib(int n) {
    if (n <= 1) return n;
    if (memo.count(n)) return memo[n]; // cache hit
    memo[n] = fib(n-1) + fib(n-2);    // compute + cache
    return memo[n];
}

int main() {
    cout << fib(10) << endl;  // 55
    cout << fib(50) << endl;  // 12586269025
}`}
                            </pre>
                        </Card>
                        <Card>
                            <CardTitle>Tabulation (C++)</CardTitle>
                            <pre className="bg-slate-950 p-4 rounded-xl overflow-hidden text-green-400 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs leading-6 max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">
{`#include <iostream>
#include <vector>
using namespace std;

long long fib(int n) {
    if (n <= 1) return n;
    vector<long long> dp(n+1);
    dp[0] = 0;
    dp[1] = 1;
    for (int i = 2; i <= n; i++)
        dp[i] = dp[i-1] + dp[i-2];
    return dp[n];
}

// Space-optimized: O(1) space
long long fibOpt(int n) {
    if (n <= 1) return n;
    long long a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        long long c = a + b;
        a = b; b = c;
    }
    return b;
}`}
                            </pre>
                        </Card>
                    </div>
                </Section>

                {/* KNAPSACK */}
                <Section id="knapsack">
                    <SectionTitle>0/1 Knapsack Problem</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-4 sm:leading-6 lg:leading-8">
                        Given <span className="text-cyan-400 font-semibold">n items</span> each with a weight and value,
                        and a knapsack of capacity W — find the maximum value you can carry.
                        Each item can be taken <span className="text-cyan-400 font-semibold">at most once</span> (0 or 1 times).
                    </p>
                    <KnapsackVisualizer />
                    <Card>
                        <CardTitle>C++ Code — 0/1 Knapsack</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs leading-7 max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">
{`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int knapsack(int W, vector<int>& wt, vector<int>& val, int n) {
    // dp[i][w] = max value with first i items and capacity w
    vector<vector<int>> dp(n+1, vector<int>(W+1, 0));

    for (int i = 1; i <= n; i++) {
        for (int w = 0; w <= W; w++) {
            // Option 1: don't include item i
            dp[i][w] = dp[i-1][w];
            // Option 2: include item i (if it fits)
            if (wt[i-1] <= w)
                dp[i][w] = max(dp[i][w],
                               dp[i-1][w - wt[i-1]] + val[i-1]);
        }
    }
    return dp[n][W];
}

// Space-optimized: O(W) using 1D array
int knapsack1D(int W, vector<int>& wt, vector<int>& val, int n) {
    vector<int> dp(W+1, 0);
    for (int i = 0; i < n; i++)
        // traverse RIGHT to LEFT to avoid using same item twice
        for (int w = W; w >= wt[i]; w--)
            dp[w] = max(dp[w], dp[w - wt[i]] + val[i]);
    return dp[W];
}

int main() {
    vector<int> wt  = {2, 3, 4, 5};
    vector<int> val = {3, 4, 5, 6};
    int W = 8, n = 4;
    cout << knapsack(W, wt, val, n);  // 10
}`}
                        </pre>
                    </Card>
                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why traverse RIGHT to LEFT in the 1D optimization?</h3>
                        <p className="text-slate-300 leading-7">
                            In the 2D table, dp[i][w] uses dp[i-1][w-wt[i]] — the PREVIOUS row. If we traverse left-to-right in a 1D array, dp[w-wt[i]] may already be updated in this round, letting us pick the same item twice (turning it into Unbounded Knapsack!). Right-to-left traversal ensures we always read the previous iteration's values.
                        </p>
                    </NoteBox>
                </Section>

                {/* LCS */}
                <Section id="lcs">
                    <SectionTitle>Longest Common Subsequence (LCS)</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-4 sm:leading-6 lg:leading-8">
                        Find the longest sequence of characters that appears in both strings in the
                        <span className="text-cyan-400 font-semibold"> same relative order</span> — characters don't need
                        to be contiguous. Classic DP on two strings.
                    </p>
                    <LCSVisualizer />
                    <Card>
                        <CardTitle>C++ Code — LCS</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs leading-7 max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">
{`#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;

string lcs(string X, string Y) {
    int m = X.size(), n = Y.size();
    vector<vector<int>> dp(m+1, vector<int>(n+1, 0));

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (X[i-1] == Y[j-1])
                dp[i][j] = dp[i-1][j-1] + 1;  // match!
            else
                dp[i][j] = max(dp[i-1][j], dp[i][j-1]);
        }
    }

    // reconstruct LCS string by backtracking
    string result = "";
    int i = m, j = n;
    while (i > 0 && j > 0) {
        if (X[i-1] == Y[j-1]) {
            result = X[i-1] + result;
            i--; j--;
        } else if (dp[i-1][j] > dp[i][j-1]) i--;
        else j--;
    }
    return result;  // dp[m][n] = length, result = actual LCS
}

int main() {
    cout << lcs("ABCBDAB", "BDCAB") << endl;  // BCAB or BDAB (len=4)
}`}
                        </pre>
                    </Card>
                </Section>

                {/* LIS */}
                <Section id="lis">
                    <SectionTitle>Longest Increasing Subsequence (LIS)</SectionTitle>
                    <p className="text-slate-300 text-[10px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-4 sm:leading-6 lg:leading-8">
                        Find the length of the longest strictly increasing subsequence in an array.
                        The elements don't need to be contiguous — just in increasing order.
                    </p>
                    <LISVisualizer />
                    <Card>
                        <CardTitle>C++ Code — LIS (O(n²) DP + O(n log n) optimized)</CardTitle>
                        <pre className="bg-slate-950 p-5 rounded-xl overflow-hidden text-green-400 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs leading-7 max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">
{`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// O(n²) DP approach
int lis_n2(vector<int>& arr) {
    int n = arr.size();
    vector<int> dp(n, 1);  // dp[i] = LIS length ending at i

    for (int i = 1; i < n; i++)
        for (int j = 0; j < i; j++)
            if (arr[j] < arr[i])
                dp[i] = max(dp[i], dp[j] + 1);

    return *max_element(dp.begin(), dp.end());
}

// O(n log n) optimized using binary search + patience sort idea
int lis_nlogn(vector<int>& arr) {
    vector<int> tails;  // tails[i] = smallest tail of all IS of length i+1

    for (int x : arr) {
        // find position to replace or extend
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);  // extend
        else                   *it = x;              // replace (maintain smallest tail)
    }

    return tails.size();  // tails.size() = LIS length
}

int main() {
    vector<int> arr = {10, 9, 2, 5, 3, 7, 101, 18};
    cout << lis_n2(arr)    << endl;  // 4
    cout << lis_nlogn(arr) << endl;  // 4
}`}
                        </pre>
                    </Card>
                </Section>

                {/* COIN CHANGE */}
                <Section id="coinchange">
                    <SectionTitle>Coin Change Problem</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                        <Card className="mb-0">
                            <CardTitle>Minimum Coins (C++)</CardTitle>
                            <pre className="bg-slate-950 p-4 rounded-xl overflow-hidden text-green-400 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs leading-6 max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">
{`int coinChange(vector<int>& coins, int amount) {
    vector<int> dp(amount+1, INT_MAX);
    dp[0] = 0;  // 0 coins to make amount 0

    for (int a = 1; a <= amount; a++)
        for (int c : coins)
            if (c <= a && dp[a-c] != INT_MAX)
                dp[a] = min(dp[a], dp[a-c] + 1);

    return dp[amount] == INT_MAX ? -1 : dp[amount];
}
// coinChange({1,5,6,9}, 11) = 2 (5+6)`}
                            </pre>
                        </Card>
                        <Card className="mb-0">
                            <CardTitle>Count Ways (C++)</CardTitle>
                            <pre className="bg-slate-950 p-4 rounded-xl overflow-hidden text-green-400 text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-xs leading-6 max-w-full whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2] leading-[1.5]">
{`int countWays(vector<int>& coins, int amount) {
    vector<int> dp(amount+1, 0);
    dp[0] = 1;  // 1 way to make 0 (use no coins)

    for (int c : coins)
        for (int a = c; a <= amount; a++)
            dp[a] += dp[a - c];  // unbounded: reuse coins

    return dp[amount];
}
// countWays({1,2,5}, 5) = 4
// (5),(2+2+1),(2+1+1+1),(1+1+1+1+1)`}
                            </pre>
                        </Card>
                    </div>
                </Section>

                {/* DP PATTERNS */}
                <Section id="patterns">
                    <SectionTitle>Common DP Patterns</SectionTitle>
                    <div className="overflow-hidden mb-6">
                        <table className="w-full table-fixed border border-slate-700 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Pattern", "Key Idea", "Classic Problems"].map((h) => (
                                        <th key={h} className="p-1 sm:p-3 border border-slate-700 break-words  text-cyan-400 text-left">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["1D DP (Linear)",         "dp[i] depends on dp[i-1] or a few previous values",      "Fibonacci, Climbing Stairs, House Robber, Decode Ways"],
                                    ["2D DP (Grid)",           "dp[i][j] depends on adjacent cells",                     "Unique Paths, Minimum Path Sum, Dungeon Game"],
                                    ["Knapsack Pattern",       "Include or exclude each item, dp[i][w]",                 "0/1 Knapsack, Subset Sum, Partition Equal Subset"],
                                    ["String DP",             "dp[i][j] = optimal result on s1[0..i] and s2[0..j]",    "LCS, Edit Distance, Interleaving String"],
                                    ["Interval DP",           "dp[i][j] = optimal for subarray [i..j], try all splits", "Matrix Chain Mult, Burst Balloons, Palindrome Partitioning"],
                                    ["Tree DP",               "dp on tree nodes, combine results from children",        "Binary Tree Max Path Sum, House Robber III"],
                                    ["Digit DP",              "Count numbers in [L, R] with a property, digit by digit", "Count Numbers with Unique Digits, Digit DP problems"],
                                    ["Bitmask DP",            "dp[mask] = optimal using the set of items in 'mask'",    "TSP (Travelling Salesman), Assignment Problem"],
                                ].map(([pattern, idea, problems], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-1 sm:p-3 border border-slate-700 break-words  text-cyan-400 font-semibold whitespace-nowrap">{pattern}</td>
                                        <td className="p-1 sm:p-3 border border-slate-700 break-words  text-slate-300 text-xs">{idea}</td>
                                        <td className="p-1 sm:p-3 border border-slate-700 break-words  text-yellow-300 text-xs">{problems}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-2">
                            <li>DP requires: Optimal Substructure + Overlapping Subproblems</li>
                            <li>Memoization = Top-Down (recursive + cache) | Tabulation = Bottom-Up (iterative + table)</li>
                            <li>0/1 Knapsack: O(nW) time and space; space-optimizable to O(W)</li>
                            <li>LCS of two strings of length m, n: O(mn) time and space</li>
                            <li>LIS: O(n²) with plain DP, O(n log n) with binary search optimization</li>
                            <li>Coin Change (min coins): classic 1D unbounded knapsack variant</li>
                            <li>Floyd-Warshall (all-pairs shortest path) is also a DP algorithm</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>Dynamic Programming MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">{questions.length} questions covering DP fundamentals, Knapsack, LCS, LIS, Coin Change, and advanced patterns.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "What is Dynamic Programming? How is it different from Divide & Conquer and Greedy?",
                        "Explain Memoization vs Tabulation with an example",
                        "Solve 0/1 Knapsack — code it in C++ with and without space optimization",
                        "Find the Longest Common Subsequence of two strings",
                        "Find the Longest Increasing Subsequence (O(n²) and O(n log n))",
                        "Coin Change — minimum number of coins to make a given amount",
                        "Count all subsets with a given sum",
                        "Minimum Edit Distance between two strings",
                        "Longest Palindromic Subsequence",
                        "Matrix Chain Multiplication — find the optimal parenthesization",
                        "Egg Drop Problem — minimum trials with k eggs and n floors",
                        "Climbing Stairs — how many distinct ways to reach the top?",
                        "House Robber — maximum money without robbing adjacent houses",
                        "Unique Paths in a grid (with and without obstacles)",
                        "Word Break Problem — can the string be segmented into dictionary words?",
                    ]} />
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            { num: 70,   title: "Climbing Stairs",                           diff: "Easy",   tag: "1D DP" },
                            { num: 198,  title: "House Robber",                              diff: "Medium", tag: "1D DP" },
                            { num: 300,  title: "Longest Increasing Subsequence",             diff: "Medium", tag: "LIS" },
                            { num: 1143, title: "Longest Common Subsequence",                diff: "Medium", tag: "LCS" },
                            { num: 322,  title: "Coin Change",                               diff: "Medium", tag: "Unbounded Knapsack" },
                            { num: 416,  title: "Partition Equal Subset Sum",                diff: "Medium", tag: "0/1 Knapsack" },
                            { num: 72,   title: "Edit Distance",                             diff: "Medium", tag: "String DP" },
                            { num: 64,   title: "Minimum Path Sum",                          diff: "Medium", tag: "Grid DP" },
                            { num: 62,   title: "Unique Paths",                              diff: "Medium", tag: "Grid DP" },
                            { num: 139,  title: "Word Break",                                diff: "Medium", tag: "1D DP" },
                            { num: 516,  title: "Longest Palindromic Subsequence",           diff: "Medium", tag: "Interval DP" },
                            { num: 312,  title: "Burst Balloons",                            diff: "Hard",   tag: "Interval DP" },
                            { num: 115,  title: "Distinct Subsequences",                     diff: "Hard",   tag: "String DP" },
                            { num: 32,   title: "Longest Valid Parentheses",                 diff: "Hard",   tag: "1D DP / Stack" },
                            { num: 97,   title: "Interleaving String",                       diff: "Medium", tag: "2D String DP" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-1.5 py-1.5 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-0.5 sm:gap-3 min-w-0">
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-sm w-6 sm:w-8 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span  className="text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[4px] min-[380px]:text-[5px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap ${
                                        diff === "Easy"   ? "bg-green-500/20 text-green-400"  :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                        "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-10">
                    <h2 className="text-lg sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            "DP = Optimal Substructure + Overlapping Subproblems",
                            "Memoization = Top-Down recursive + cache (hash/array)",
                            "Tabulation = Bottom-Up iterative + DP table",
                            "Fibonacci: O(2ⁿ) naive → O(n) DP → O(1) space optimized",
                            "0/1 Knapsack: dp[i][w] = max value, O(nW) time/space",
                            "Knapsack space opt: 1D array, traverse RIGHT to LEFT",
                            "LCS: dp[i][j]=dp[i-1][j-1]+1 if match, else max(left,up)",
                            "LIS: dp[i]=1+max(dp[j]) for j<i where arr[j]<arr[i]",
                            "Coin Change (min): dp[a]=min(dp[a], dp[a-coin]+1)",
                            "Floyd-Warshall, Bellman-Ford are also DP algorithms",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm leading-4 sm:leading-5">
                                <span className="text-cyan-400 mt-0.5">✓</span>
                                <span className="font-mono">{note}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

export default DynamicProgramming;