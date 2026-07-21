import { useState, useEffect, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives
───────────────────────────────────────── */
function SectionTitle({ children }) {
    return <h2 className="text-lg sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-5">{children}</h2>;
}
function Card({ children, className = "" }) {
    return <div className={`bg-slate-800 p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 min-w-0 ${className}`}>{children}</div>;
}
function CardTitle({ children }) {
    return <h3 className="text-sm sm:text-lg lg:text-2xl font-bold text-cyan-300 mb-2 sm:mb-4">{children}</h3>;
}
function NoteBox({ children }) {
    return <div className="bg-yellow-500/10 border border-yellow-500 p-3 sm:p-5 rounded-xl sm:rounded-2xl mb-4 sm:mb-6">{children}</div>;
}
function TipBox({ children }) {
    return <div className="bg-cyan-500/10 border border-cyan-500 p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl">{children}</div>;
}
function BulletList({ items }) {
    return (
        <ul className="list-disc pl-4 sm:pl-6 lg:pl-8 text-slate-300 space-y-1 sm:space-y-2 lg:space-y-3 text-[10px] sm:text-sm lg:text-lg">
            {items.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
    );
}
function Section({ children, id }) {
    return <div id={id} className="bg-slate-900 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-7 lg:mb-10 scroll-mt-6 min-w-0 overflow-hidden">{children}</div>;
}
function ComplexityBar({ best, average, worst, space }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
                { label: "Best", val: best, color: "text-green-400", bg: "bg-green-500/10 border-green-600" },
                { label: "Average", val: average, color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                { label: "Worst", val: worst, color: "text-red-400", bg: "bg-red-500/10 border-red-600" },
                { label: "Space", val: space, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-600" },
            ].map(({ label, val, color, bg }) => (
                <div key={label} className={`border rounded-xl p-3 text-center ${bg}`}>
                    <p className="text-slate-400 text-xs mb-1">{label}</p>
                    <p className={`font-bold font-mono text-sm ${color}`}>{val}</p>
                </div>
            ))}
        </div>
    );
}
function VisualizerButtons({ onStart, onNext, onAuto, onPause, onReset, running, done, autoPlay }) {
    return (
        <div className="grid grid-cols-3 gap-1 sm:flex sm:flex-wrap sm:gap-3 mt-2 sm:mt-4">
            <button onClick={onStart} disabled={running}
                className="bg-green-600 hover:bg-green-500 disabled:bg-slate-600 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Start</button>
            <button onClick={onNext} disabled={!running || autoPlay || done}
                className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Next Step</button>
            <button onClick={onAuto} disabled={!running || done || autoPlay}
                className="bg-yellow-500 hover:bg-yellow-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Auto Play</button>
            <button onClick={onPause} disabled={!autoPlay}
                className="bg-orange-500 hover:bg-orange-400 disabled:bg-slate-600 text-white disabled:text-slate-400 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Pause</button>
            <button onClick={onReset}
                className="bg-slate-700 hover:bg-slate-600 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Reset</button>
        </div>
    );
}

/* ─────────────────────────────────────────
   Rat in a Maze Visualizer
───────────────────────────────────────── */
const MAZE4 = [
    [1,0,0,0],
    [1,1,0,1],
    [0,1,0,0],
    [0,1,1,1],
];
const MAZE5 = [
    [1,0,0,0,0],
    [1,1,0,1,0],
    [0,1,0,0,0],
    [0,1,1,1,0],
    [0,0,0,1,1],
];

function generateMazeSteps(maze) {
    const n = maze.length;
    const steps = [];
    const path = Array.from({ length: n }, () => Array(n).fill(0));
    const visited = Array.from({ length: n }, () => Array(n).fill(false));

    function solve(r, c) {
        if (r < 0 || c < 0 || r >= n || c >= n || maze[r][c] === 0 || visited[r][c]) {
            steps.push({ r, c, type: "dead", path: JSON.parse(JSON.stringify(path)), visited: JSON.parse(JSON.stringify(visited)) });
            return false;
        }
        visited[r][c] = true;
        path[r][c] = 1;
        steps.push({ r, c, type: "visit", path: JSON.parse(JSON.stringify(path)), visited: JSON.parse(JSON.stringify(visited)) });

        if (r === n - 1 && c === n - 1) {
            steps.push({ r, c, type: "solved", path: JSON.parse(JSON.stringify(path)), visited: JSON.parse(JSON.stringify(visited)) });
            return true;
        }
        if (solve(r + 1, c) || solve(r, c + 1)) return true;

        path[r][c] = 0;
        steps.push({ r, c, type: "backtrack", path: JSON.parse(JSON.stringify(path)), visited: JSON.parse(JSON.stringify(visited)) });
        return false;
    }
    solve(0, 0);
    return steps;
}

function RatMazeVisualizer() {
    const [size, setSize] = useState(4);
    const maze = size === 4 ? MAZE4 : MAZE5;
    const n = maze.length;
    const [steps, setSteps] = useState([]);
    const [stepIdx, setStepIdx] = useState(-1);
    const [running, setRunning] = useState(false);
    const [autoPlay, setAutoPlay] = useState(false);
    const [done, setDone] = useState(false);
    const timerRef = useRef(null);
    const stats = { depth: 0, backtracks: 0, visited: 0 };

    const reset = () => {
        clearInterval(timerRef.current);
        setSteps([]); setStepIdx(-1); setRunning(false); setAutoPlay(false); setDone(false);
    };
    const start = () => {
        const s = generateMazeSteps(maze);
        setSteps(s); setStepIdx(0); setRunning(true); setDone(false);
    };
    const next = () => {
        if (stepIdx < steps.length - 1) { const ns = stepIdx + 1; setStepIdx(ns); if (ns === steps.length - 1) setDone(true); }
    };
    useEffect(() => {
        if (autoPlay && running) {
            timerRef.current = setInterval(() => {
                setStepIdx(prev => {
                    if (prev >= steps.length - 1) { clearInterval(timerRef.current); setAutoPlay(false); setDone(true); return prev; }
                    return prev + 1;
                });
            }, 300);
        } else clearInterval(timerRef.current);
        return () => clearInterval(timerRef.current);
    }, [autoPlay, running, steps]);

    const cur = stepIdx >= 0 && steps[stepIdx] ? steps[stepIdx] : null;
    const pathGrid = cur ? cur.path : Array.from({ length: n }, () => Array(n).fill(0));
    const visitedGrid = cur ? cur.visited : Array.from({ length: n }, () => Array(n).fill(false));

    const backtracks = steps.slice(0, stepIdx + 1).filter(s => s.type === "backtrack").length;
    const visitedCount = steps.slice(0, stepIdx + 1).filter(s => s.type === "visit").length;

    return (
        <Card>
            <CardTitle>🐭 Rat in a Maze — Visualizer</CardTitle>
            <div className="flex flex-wrap gap-3 mb-4">
                <label className="text-slate-300 text-sm font-semibold self-center">Maze Size:</label>
                {[4, 5].map(s => (
                    <button key={s} onClick={() => { setSize(s); reset(); }}
                        className={`px-4 py-1.5 rounded-xl font-bold text-sm transition-all ${size === s ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        {s}×{s}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 min-w-0 w-full">
                <div>
                    <p className="text-slate-400 text-sm mb-2">Maze (1=open, 0=blocked):</p>
                    <div className="inline-grid gap-1 max-w-full" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
                        {maze.map((row, r) => row.map((cell, c) => {
                            const isPath = pathGrid[r] && pathGrid[r][c];
                            const isVisited = visitedGrid[r] && visitedGrid[r][c];
                            const isCurrent = cur && cur.r === r && cur.c === c;
                            const isBacktrack = cur && cur.type === "backtrack" && cur.r === r && cur.c === c;
                            const isSolved = cur && cur.type === "solved";
                            let bg = cell === 0 ? "bg-red-900 border-red-700" : "bg-slate-700 border-slate-500";
                            if (isPath && isSolved) bg = "bg-green-500 border-green-300";
                            else if (isCurrent && !isBacktrack) bg = "bg-cyan-500 border-cyan-300";
                            else if (isBacktrack) bg = "bg-orange-600 border-orange-400";
                            else if (isPath) bg = "bg-green-700 border-green-500";
                            else if (isVisited) bg = "bg-slate-600 border-slate-400";
                            return (
                                <div key={`${r}-${c}`}
                                    className={`w-8 h-8 min-[380px]:w-9 min-[380px]:h-9 sm:w-12 sm:h-12 rounded-md sm:rounded-lg border sm:border-2 flex items-center justify-center font-mono text-[8px] sm:text-xs font-bold transition-all duration-200 ${bg}`}>
                                    {r === 0 && c === 0 ? "🐭" : r === n - 1 && c === n - 1 ? "🧀" : cell === 0 ? "█" : ""}
                                </div>
                            );
                        }))}
                    </div>
                    <div className="flex gap-1.5 sm:gap-3 mt-2 sm:mt-3 text-[8px] sm:text-xs flex-wrap">
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-cyan-500 inline-block" />Current</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-700 inline-block" />Path</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-orange-600 inline-block" />Backtrack</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-900 inline-block" />Blocked</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { label: "Step", val: `${Math.max(0, stepIdx + 1)} / ${steps.length}`, color: "text-cyan-400" },
                            { label: "Backtracks", val: backtracks, color: "text-orange-400" },
                            { label: "Cells Visited", val: visitedCount, color: "text-yellow-300" },
                            { label: "Status", val: cur ? cur.type.toUpperCase() : "IDLE", color: cur?.type === "solved" ? "text-green-400" : "text-slate-300" },
                        ].map(({ label, val, color }) => (
                            <div key={label} className="bg-slate-950 rounded-lg sm:rounded-xl p-1.5 sm:p-3 text-center">
                                <p className="text-slate-400 text-[8px] sm:text-xs">{label}</p>
                                <p className={`font-bold font-mono ${color}`}>{val}</p>
                            </div>
                        ))}
                    </div>
                    {cur && (
                        <div className="bg-slate-950 rounded-xl p-3 text-sm">
                            <p className="text-cyan-400 font-semibold">Current Action:</p>
                            <p className="text-slate-300 font-mono">Position: ({cur.r}, {cur.c})</p>
                            <p className={`font-bold ${cur.type === "solved" ? "text-green-400" : cur.type === "backtrack" ? "text-orange-400" : "text-cyan-300"}`}>
                                {cur.type === "visit" ? "▶ Visiting cell" :
                                 cur.type === "backtrack" ? "↩ Backtracking" :
                                 cur.type === "solved" ? "✓ Path Found!" : "✗ Dead end"}
                            </p>
                        </div>
                    )}
                    {done && cur?.type === "solved" && (
                        <div className="bg-green-900/40 border border-green-500 rounded-xl p-3 text-center">
                            <p className="text-green-400 font-bold text-lg">🎉 Maze Solved!</p>
                            <p className="text-slate-300 text-sm">{backtracks} backtracks needed</p>
                        </div>
                    )}
                </div>
            </div>
            <VisualizerButtons onStart={start} onNext={next} onAuto={() => setAutoPlay(true)} onPause={() => setAutoPlay(false)} onReset={reset} running={running} done={done} autoPlay={autoPlay} />
        </Card>
    );
}

/* ─────────────────────────────────────────
   N Queens Visualizer
───────────────────────────────────────── */
function generateNQueensSteps(n) {
    const steps = [];
    const board = Array.from({ length: n }, () => Array(n).fill(0));

    function isSafe(row, col) {
        for (let i = 0; i < row; i++) if (board[i][col]) return false;
        for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) if (board[i][j]) return false;
        for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) if (board[i][j]) return false;
        return true;
    }

    let solutions = 0;
    let backtracks = 0;

    function solve(row) {
        if (row === n) {
            solutions++;
            steps.push({ board: board.map(r => [...r]), row, col: -1, type: "solved", solutions, backtracks });
            return;
        }
        for (let col = 0; col < n; col++) {
            steps.push({ board: board.map(r => [...r]), row, col, type: "try", solutions, backtracks });
            if (isSafe(row, col)) {
                board[row][col] = 1;
                steps.push({ board: board.map(r => [...r]), row, col, type: "place", solutions, backtracks });
                solve(row + 1);
                board[row][col] = 0;
                backtracks++;
                steps.push({ board: board.map(r => [...r]), row, col, type: "remove", solutions, backtracks });
            } else {
                steps.push({ board: board.map(r => [...r]), row, col, type: "conflict", solutions, backtracks });
            }
        }
    }
    solve(0);
    return steps;
}

function NQueensVisualizer() {
    const [n, setN] = useState(4);
    const [steps, setSteps] = useState([]);
    const [stepIdx, setStepIdx] = useState(-1);
    const [running, setRunning] = useState(false);
    const [autoPlay, setAutoPlay] = useState(false);
    const [done, setDone] = useState(false);
    const timerRef = useRef(null);

    const reset = () => { clearInterval(timerRef.current); setSteps([]); setStepIdx(-1); setRunning(false); setAutoPlay(false); setDone(false); };
    const start = () => { const s = generateNQueensSteps(n); setSteps(s); setStepIdx(0); setRunning(true); setDone(false); };
    const next = () => { if (stepIdx < steps.length - 1) { const ns = stepIdx + 1; setStepIdx(ns); if (ns === steps.length - 1) setDone(true); } };

    useEffect(() => {
        if (autoPlay && running) {
            timerRef.current = setInterval(() => {
                setStepIdx(prev => {
                    if (prev >= steps.length - 1) { clearInterval(timerRef.current); setAutoPlay(false); setDone(true); return prev; }
                    return prev + 1;
                });
            }, 200);
        } else clearInterval(timerRef.current);
        return () => clearInterval(timerRef.current);
    }, [autoPlay, running, steps]);

    const cur = stepIdx >= 0 && steps[stepIdx] ? steps[stepIdx] : null;
    const board = cur ? cur.board : Array.from({ length: n }, () => Array(n).fill(0));

    function getCellColor(r, c) {
        if (!cur) return (r + c) % 2 === 0 ? "bg-slate-200" : "bg-slate-400";
        if (board[r][c] === 1) return "bg-yellow-400 border-yellow-200";
        if (cur.row === r && cur.col === c) {
            if (cur.type === "conflict") return "bg-red-500";
            if (cur.type === "try") return "bg-cyan-400";
        }
        return (r + c) % 2 === 0 ? "bg-slate-200" : "bg-slate-400";
    }

    return (
        <Card>
            <CardTitle>♛ N-Queens — Visualizer</CardTitle>
            <div className="flex flex-wrap gap-3 mb-4">
                <label className="text-slate-300 text-sm font-semibold self-center">Board Size:</label>
                {[4, 5, 6, 8].map(s => (
                    <button key={s} onClick={() => { setN(s); reset(); }}
                        className={`px-4 py-1.5 rounded-xl font-bold text-sm transition-all ${n === s ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        {s}×{s}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 min-w-0 w-full">
                <div>
                    <div className="inline-grid gap-0.5 max-w-full" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
                        {board.map((row, r) => row.map((cell, c) => (
                            <div key={`${r}-${c}`}
                                className={`flex items-center justify-center text-lg font-bold border transition-all duration-150 rounded-sm ${getCellColor(r, c)}`}
                                style={{ width: `${Math.min(52, 200 / n)}px`, height: `${Math.min(52, 200 / n)}px` }}>
                                {cell === 1 ? "♛" : ""}
                            </div>
                        )))}
                    </div>
                    <div className="flex gap-1.5 sm:gap-3 mt-2 sm:mt-3 text-[8px] sm:text-xs flex-wrap">
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-400 inline-block" />Queen</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-cyan-400 inline-block" />Trying</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500 inline-block" />Conflict</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { label: "Step", val: `${Math.max(0, stepIdx + 1)} / ${steps.length}`, color: "text-cyan-400" },
                            { label: "Solutions", val: cur?.solutions ?? 0, color: "text-green-400" },
                            { label: "Backtracks", val: cur?.backtracks ?? 0, color: "text-orange-400" },
                            { label: "Row", val: cur ? cur.row + 1 : 0, color: "text-yellow-300" },
                        ].map(({ label, val, color }) => (
                            <div key={label} className="bg-slate-950 rounded-lg sm:rounded-xl p-1.5 sm:p-3 text-center">
                                <p className="text-slate-400 text-[8px] sm:text-xs">{label}</p>
                                <p className={`font-bold font-mono ${color}`}>{val}</p>
                            </div>
                        ))}
                    </div>
                    {cur && (
                        <div className="bg-slate-950 rounded-xl p-3 text-sm">
                            <p className="text-cyan-400 font-semibold">Action:</p>
                            <p className={`font-bold mt-1 ${
                                cur.type === "place"    ? "text-green-400"  :
                                cur.type === "conflict" ? "text-red-400"    :
                                cur.type === "remove"   ? "text-orange-400" :
                                cur.type === "solved"   ? "text-yellow-300" : "text-cyan-300"}`}>
                                {cur.type === "place"    ? `✓ Queen placed at (${cur.row+1},${cur.col+1})` :
                                 cur.type === "conflict" ? `✗ Conflict at (${cur.row+1},${cur.col+1})` :
                                 cur.type === "remove"   ? `↩ Removing queen from (${cur.row+1},${cur.col+1})` :
                                 cur.type === "solved"   ? `🎉 Solution #${cur.solutions} found!` :
                                 `? Trying (${cur.row+1},${cur.col+1})`}
                            </p>
                        </div>
                    )}
                </div>
            </div>
            <VisualizerButtons onStart={start} onNext={next} onAuto={() => setAutoPlay(true)} onPause={() => setAutoPlay(false)} onReset={reset} running={running} done={done} autoPlay={autoPlay} />
        </Card>
    );
}

/* ─────────────────────────────────────────
   Sudoku Solver Visualizer
───────────────────────────────────────── */
const SUDOKU_PUZZLE = [
    [5,3,0,0,7,0,0,0,0],
    [6,0,0,1,9,5,0,0,0],
    [0,9,8,0,0,0,0,6,0],
    [8,0,0,0,6,0,0,0,3],
    [4,0,0,8,0,3,0,0,1],
    [7,0,0,0,2,0,0,0,6],
    [0,6,0,0,0,0,2,8,0],
    [0,0,0,4,1,9,0,0,5],
    [0,0,0,0,8,0,0,7,9],
];

function generateSudokuSteps(puzzle) {
    const board = puzzle.map(r => [...r]);
    const fixed = puzzle.map(r => r.map(c => c !== 0));
    const steps = [];
    let backtracks = 0;

    function isValid(r, c, num) {
        for (let i = 0; i < 9; i++) if (board[r][i] === num || board[i][c] === num) return false;
        const br = Math.floor(r / 3) * 3, bc = Math.floor(c / 3) * 3;
        for (let i = br; i < br + 3; i++) for (let j = bc; j < bc + 3; j++) if (board[i][j] === num) return false;
        return true;
    }

    function solve() {
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                if (board[r][c] === 0) {
                    for (let num = 1; num <= 9; num++) {
                        steps.push({ board: board.map(row => [...row]), r, c, num, type: "try", backtracks });
                        if (isValid(r, c, num)) {
                            board[r][c] = num;
                            steps.push({ board: board.map(row => [...row]), r, c, num, type: "place", backtracks });
                            if (solve()) return true;
                            board[r][c] = 0;
                            backtracks++;
                            steps.push({ board: board.map(row => [...row]), r, c, num: 0, type: "backtrack", backtracks });
                        }
                    }
                    return false;
                }
            }
        }
        steps.push({ board: board.map(row => [...row]), r: -1, c: -1, num: 0, type: "solved", backtracks });
        return true;
    }
    solve();
    return steps;
}

function SudokuVisualizer() {
    const [steps, setSteps] = useState([]);
    const [stepIdx, setStepIdx] = useState(-1);
    const [running, setRunning] = useState(false);
    const [autoPlay, setAutoPlay] = useState(false);
    const [done, setDone] = useState(false);
    const timerRef = useRef(null);
    const fixed = SUDOKU_PUZZLE.map(r => r.map(c => c !== 0));

    const reset = () => { clearInterval(timerRef.current); setSteps([]); setStepIdx(-1); setRunning(false); setAutoPlay(false); setDone(false); };
    const start = () => { const s = generateSudokuSteps(SUDOKU_PUZZLE); setSteps(s); setStepIdx(0); setRunning(true); setDone(false); };
    const next = () => { if (stepIdx < steps.length - 1) { const ns = stepIdx + 1; setStepIdx(ns); if (ns === steps.length - 1) setDone(true); } };

    useEffect(() => {
        if (autoPlay && running) {
            timerRef.current = setInterval(() => {
                setStepIdx(prev => {
                    if (prev >= steps.length - 1) { clearInterval(timerRef.current); setAutoPlay(false); setDone(true); return prev; }
                    return prev + 1;
                });
            }, 50);
        } else clearInterval(timerRef.current);
        return () => clearInterval(timerRef.current);
    }, [autoPlay, running, steps]);

    const cur = stepIdx >= 0 && steps[stepIdx] ? steps[stepIdx] : null;
    const board = cur ? cur.board : SUDOKU_PUZZLE.map(r => [...r]);

    function getCellStyle(r, c) {
        if (fixed[r][c]) return "bg-slate-600 text-white font-bold";
        if (!cur) return "bg-slate-800 text-slate-400";
        if (cur.r === r && cur.c === c) {
            if (cur.type === "place") return "bg-green-600 text-white font-bold";
            if (cur.type === "try") return "bg-cyan-600 text-white";
            if (cur.type === "backtrack") return "bg-red-600 text-white";
        }
        if (board[r][c] !== 0 && !fixed[r][c]) return "bg-blue-900 text-cyan-300";
        return "bg-slate-800 text-slate-400";
    }

    return (
        <Card>
            <CardTitle>🔢 Sudoku Solver — Visualizer</CardTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 min-w-0 w-full">
                <div>
                    <div className="inline-grid gap-0 border-2 border-slate-400 max-w-full">
                        {board.map((row, r) => (
                            <div key={r} className="flex">
                                {row.map((cell, c) => (
                                    <div key={c}
                                        className={`w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 sm:w-9 sm:h-9 flex items-center justify-center text-[9px] sm:text-sm transition-all duration-100 ${getCellStyle(r, c)}
                                        ${c % 3 === 2 && c < 8 ? "border-r-2 border-slate-400" : "border-r border-slate-600"}
                                        ${r % 3 === 2 && r < 8 ? "border-b-2 border-slate-400" : "border-b border-slate-600"}`}>
                                        {cell !== 0 ? cell : ""}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-1.5 sm:gap-3 mt-2 sm:mt-3 text-[8px] sm:text-xs flex-wrap">
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-slate-600 inline-block" />Given</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-cyan-600 inline-block" />Trying</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-600 inline-block" />Placed</span>
                        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-600 inline-block" />Backtrack</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { label: "Step", val: `${Math.max(0, stepIdx + 1)} / ${steps.length}`, color: "text-cyan-400" },
                            { label: "Backtracks", val: cur?.backtracks ?? 0, color: "text-orange-400" },
                            { label: "Trying #", val: cur?.num ?? "-", color: "text-yellow-300" },
                            { label: "Status", val: cur?.type?.toUpperCase() ?? "IDLE", color: cur?.type === "solved" ? "text-green-400" : "text-slate-300" },
                        ].map(({ label, val, color }) => (
                            <div key={label} className="bg-slate-950 rounded-lg sm:rounded-xl p-1.5 sm:p-3 text-center">
                                <p className="text-slate-400 text-[8px] sm:text-xs">{label}</p>
                                <p className={`font-bold font-mono ${color}`}>{val}</p>
                            </div>
                        ))}
                    </div>
                    {cur && (
                        <div className="bg-slate-950 rounded-xl p-3 text-sm">
                            <p className="text-cyan-400 font-semibold">Action:</p>
                            <p className={`font-bold mt-1 ${cur.type === "place" ? "text-green-400" : cur.type === "backtrack" ? "text-red-400" : cur.type === "solved" ? "text-yellow-300" : "text-cyan-300"}`}>
                                {cur.type === "place"     ? `✓ Placed ${cur.num} at (${cur.r+1},${cur.c+1})` :
                                 cur.type === "backtrack" ? `↩ Backtrack at (${cur.r+1},${cur.c+1})` :
                                 cur.type === "solved"    ? "🎉 Sudoku Solved!" :
                                 `? Trying ${cur.num} at (${cur.r+1},${cur.c+1})`}
                            </p>
                        </div>
                    )}
                </div>
            </div>
            <VisualizerButtons onStart={start} onNext={next} onAuto={() => setAutoPlay(true)} onPause={() => setAutoPlay(false)} onReset={reset} running={running} done={done} autoPlay={autoPlay} />
        </Card>
    );
}

/* ─────────────────────────────────────────
   Subsets Visualizer
───────────────────────────────────────── */
function SubsetsVisualizer() {
    const [arr] = useState([1, 2, 3]);
    const [subsets, setSubsets] = useState([]);
    const [current, setCurrent] = useState([]);
    const [step, setStep] = useState(0);
    const stepsRef = useRef([]);

    const generateSteps = () => {
        const steps = [];
        function bt(idx, path) {
            steps.push({ path: [...path], idx, type: "add" });
            for (let i = idx; i < arr.length; i++) {
                path.push(arr[i]);
                bt(i + 1, path);
                path.pop();
                steps.push({ path: [...path], idx: i, type: "back" });
            }
        }
        bt(0, []);
        return steps;
    };

    const start = () => {
        const s = generateSteps();
        stepsRef.current = s;
        setStep(0);
        setSubsets([]);
        setCurrent([]);
    };

    const next = () => {
        if (step >= stepsRef.current.length) return;
        const s = stepsRef.current[step];
        if (s.type === "add") setSubsets(prev => {
            const key = JSON.stringify(s.path);
            if (!prev.find(p => JSON.stringify(p) === key)) return [...prev, s.path];
            return prev;
        });
        setCurrent(s.path);
        setStep(p => p + 1);
    };

    const reset = () => { stepsRef.current = []; setStep(0); setSubsets([]); setCurrent([]); };

    return (
        <Card>
            <CardTitle>⊆ Subsets — Include / Exclude Visualizer</CardTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 min-w-0 w-full">
                <div>
                    <p className="text-slate-400 text-sm mb-2">Array: [{arr.join(", ")}]</p>
                    <p className="text-slate-400 text-sm mb-3">Current path: <span className="text-cyan-400 font-mono font-bold">[{current.join(", ")}]</span></p>
                    <svg viewBox="0 0 300 280" className="w-full max-w-[280px] sm:max-w-sm mx-auto sm:mx-0">
                        {/* Root */}
                        <rect x="110" y="5" width="80" height="28" rx="6" fill="#164e63" stroke="#0891b2" strokeWidth="1.5"/>
                        <text x="150" y="23" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="monospace">[ ]</text>
                        {/* Level 1 */}
                        <line x1="150" y1="33" x2="75" y2="68" stroke="#475569" strokeWidth="1"/>
                        <line x1="150" y1="33" x2="225" y2="68" stroke="#475569" strokeWidth="1"/>
                        <text x="100" y="58" fill="#94a3b8" fontSize="9">+1</text>
                        <text x="195" y="58" fill="#94a3b8" fontSize="9">skip</text>
                        <rect x="35" y="68" width="80" height="28" rx="6" fill="#164e63" stroke="#0891b2" strokeWidth="1.5"/>
                        <text x="75" y="86" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="monospace">[1]</text>
                        <rect x="185" y="68" width="80" height="28" rx="6" fill="#1e293b" stroke="#475569" strokeWidth="1.5"/>
                        <text x="225" y="86" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">[ ]</text>
                        {/* Level 2 */}
                        <line x1="75" y1="96" x2="40" y2="130" stroke="#475569" strokeWidth="1"/>
                        <line x1="75" y1="96" x2="110" y2="130" stroke="#475569" strokeWidth="1"/>
                        <line x1="225" y1="96" x2="190" y2="130" stroke="#475569" strokeWidth="1"/>
                        <line x1="225" y1="96" x2="260" y2="130" stroke="#475569" strokeWidth="1"/>
                        <text x="48" y="122" fill="#94a3b8" fontSize="8">+2</text>
                        <text x="102" y="122" fill="#94a3b8" fontSize="8">skip</text>
                        <text x="195" y="122" fill="#94a3b8" fontSize="8">+2</text>
                        <text x="252" y="122" fill="#94a3b8" fontSize="8">skip</text>
                        {[
                            {x:5,y:130,label:"[1,2]"},{x:80,y:130,label:"[1]"},
                            {x:155,y:130,label:"[2]"},{x:230,y:130,label:"[ ]"},
                        ].map(({x,y,label},i)=>(
                            <g key={i}>
                                <rect x={x} y={y} width="70" height="26" rx="6" fill="#164e63" stroke="#0891b2" strokeWidth="1.5"/>
                                <text x={x+35} y={y+17} textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">{label}</text>
                            </g>
                        ))}
                        {/* Level 3 - leaves */}
                        {[
                            {x:5,lx:20,label:"[1,2,3]",px:40,py:156},{x:45,lx:60,label:"[1,2]",px:80,py:156},
                            {x:87,lx:102,label:"[1,3]",px:120,py:156},{x:130,lx:145,label:"[1]",px:155,py:156},
                            {x:155,lx:170,label:"[2,3]",px:190,py:156},{x:197,lx:212,label:"[2]",px:225,py:156},
                            {x:222,lx:237,label:"[3]",px:260,py:156},{x:260,lx:275,label:"[ ]",px:265,py:156},
                        ].map(({x,lx,label,px,py},i)=>(
                            <g key={i}>
                                <line x1={px} y1={py} x2={lx} y2={py+34} stroke="#475569" strokeWidth="1"/>
                                <rect x={x} y={py+34} width={label.length*7+8} height="24" rx="5" fill="#14532d" stroke="#16a34a" strokeWidth="1"/>
                                <text x={lx} y={py+50} textAnchor="middle" fill="#86efac" fontSize="9" fontFamily="monospace">{label}</text>
                            </g>
                        ))}
                    </svg>
                </div>
                <div>
                    <p className="text-slate-400 text-sm mb-2">Generated Subsets ({subsets.length}):</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
                        {subsets.map((s, i) => (
                            <div key={i} className="bg-slate-950 rounded-lg px-3 py-1.5 font-mono text-xs text-green-400 border border-slate-700">
                                [{s.join(", ")}]
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-3 mt-4">
                        <button onClick={start} className="bg-green-600 hover:bg-green-500 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Start</button>
                        <button onClick={next} disabled={stepsRef.current.length === 0 || step >= stepsRef.current.length}
                            className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Next Step</button>
                        <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Reset</button>
                    </div>
                </div>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Permutations Visualizer
───────────────────────────────────────── */
function PermutationsVisualizer() {
    const [input] = useState("ABC");
    const [perms, setPerms] = useState([]);
    const [current, setCurrent] = useState([]);
    const stepsRef = useRef([]);
    const [step, setStep] = useState(0);

    const generateSteps = () => {
        const steps = [];
        const arr = input.split("");
        function bt(start) {
            if (start === arr.length) {
                steps.push({ arr: [...arr], type: "result", swap: null });
                return;
            }
            for (let i = start; i < arr.length; i++) {
                steps.push({ arr: [...arr], type: "swap", swap: [start, i] });
                [arr[start], arr[i]] = [arr[i], arr[start]];
                bt(start + 1);
                [arr[start], arr[i]] = [arr[i], arr[start]];
                steps.push({ arr: [...arr], type: "unswap", swap: [start, i] });
            }
        }
        bt(0);
        return steps;
    };

    const start = () => { const s = generateSteps(); stepsRef.current = s; setStep(0); setPerms([]); setCurrent([]); };
    const next = () => {
        if (step >= stepsRef.current.length) return;
        const s = stepsRef.current[step];
        setCurrent(s.arr);
        if (s.type === "result") setPerms(prev => [...prev, s.arr.join("")]);
        setStep(p => p + 1);
    };
    const reset = () => { stepsRef.current = []; setStep(0); setPerms([]); setCurrent([]); };

    return (
        <Card>
            <CardTitle>🔄 Permutations — Swap Visualizer</CardTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6 min-w-0 w-full">
                <div>
                    <p className="text-slate-400 text-sm mb-3">Input: <span className="text-cyan-400 font-mono font-bold">{input}</span></p>
                    <div className="flex gap-3 mb-4">
                        {(current.length ? current : input.split("")).map((ch, i) => (
                            <div key={i} className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-cyan-800 border sm:border-2 border-cyan-400 flex items-center justify-center font-mono font-bold text-cyan-200 text-sm sm:text-lg">
                                {ch}
                            </div>
                        ))}
                    </div>
                    <p className="text-slate-400 text-sm mb-2">All Permutations of {input}:</p>
                    <div className="bg-slate-950 rounded-xl p-3 text-sm text-slate-300 leading-7">
                        <p>n! = {input.length}! = {[...Array(input.length)].reduce((a,_,i)=>a*(i+1),1)} permutations</p>
                    </div>
                    <div className="flex gap-3 mt-4">
                        <button onClick={start} className="bg-green-600 hover:bg-green-500 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Start</button>
                        <button onClick={next} disabled={stepsRef.current.length === 0 || step >= stepsRef.current.length}
                            className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-black disabled:text-slate-400 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Next Step</button>
                        <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-[9px] sm:text-sm">Reset</button>
                    </div>
                </div>
                <div>
                    <p className="text-slate-400 text-sm mb-2">Generated ({perms.length}):</p>
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                        {perms.map((p, i) => (
                            <div key={i} className="bg-slate-950 rounded-lg px-3 py-1.5 font-mono text-sm text-green-400 border border-slate-700 text-center">
                                {p}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */
const questions = [
    {
        question: "What is the key difference between Recursion and Backtracking?",
        options: ["Backtracking uses loops", "Backtracking undoes choices when they lead to dead ends", "Recursion is faster", "Backtracking doesn't use a call stack"],
        answer: "Backtracking undoes choices when they lead to dead ends",
        explanation: "Backtracking = Recursion + Choice + Undo. When a path doesn't lead to a solution, we undo the last choice (backtrack) and try a different option.",
    },
    {
        question: "What is the time complexity of generating all subsets of n elements?",
        options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n!)"],
        answer: "O(2ⁿ)",
        explanation: "Each element has 2 choices — include or exclude. With n elements, total subsets = 2ⁿ.",
    },
    {
        question: "What is the minimum number of queens that can attack a 4×4 board with exactly 2 solutions?",
        options: ["2", "3", "4", "5"],
        answer: "4",
        explanation: "The 4-Queens problem has exactly 2 solutions for a 4×4 board with 4 queens placed so none attack each other.",
    },
    {
        question: "In backtracking, 'pruning' means:",
        options: ["Cutting tree branches", "Skipping paths that cannot lead to a solution", "Removing duplicate results", "Sorting the candidates"],
        answer: "Skipping paths that cannot lead to a solution",
        explanation: "Pruning is the optimization that stops exploring a path as soon as we know it cannot lead to a valid solution — avoiding unnecessary work.",
    },
    {
        question: "What is the time complexity of generating all permutations of n elements?",
        options: ["O(n)", "O(n²)", "O(2ⁿ)", "O(n!)"],
        answer: "O(n!)",
        explanation: "There are n! permutations of n distinct elements. The first position has n choices, second n-1, etc. → n × (n-1) × ... × 1 = n!",
    },
    {
        question: "The 'state space tree' in backtracking represents:",
        options: ["A binary tree", "All possible choices and their outcomes at each decision point", "The call stack", "Memory layout"],
        answer: "All possible choices and their outcomes at each decision point",
        explanation: "The state space tree shows all possible decisions (branches) and outcomes. Backtracking DFS-traverses this tree, pruning dead branches.",
    },
    {
        question: "What is the worst case time complexity of solving Sudoku by backtracking?",
        options: ["O(9!)", "O(9⁸¹)", "O(9^81)", "O(81!)"],
        answer: "O(9^81)",
        explanation: "In the worst case, each of the 81 cells could try 9 digits → O(9^81). In practice, constraint checking prunes this dramatically.",
    },
    {
        question: "Which of these is NOT a backtracking problem?",
        options: ["N-Queens", "Sudoku", "Binary Search", "Rat in a Maze"],
        answer: "Binary Search",
        explanation: "Binary Search is a divide-and-conquer algorithm that doesn't explore multiple choices and undo them. N-Queens, Sudoku, and Rat in Maze all use backtracking.",
    },
    {
        question: "In the Rat in a Maze problem, backtracking occurs when:",
        options: ["The rat reaches the exit", "All cells are visited", "No valid move exists from current position", "The maze is unsolvable"],
        answer: "No valid move exists from current position",
        explanation: "When the rat is stuck (all neighbors are blocked, visited, or out of bounds), it undoes its last step (removes from path) and tries a different direction.",
    },
    {
        question: "What does 'unchoose' mean in the backtracking template?",
        options: ["Delete the variable", "Mark cell as unvisited", "Undo the last choice to restore previous state", "Skip to next iteration"],
        answer: "Undo the last choice to restore previous state",
        explanation: "The backtracking template is: Choose → Explore → Unchoose. 'Unchoose' restores state to what it was before the choice — e.g., removing a queen, unvisiting a cell, or popping from path.",
    },
];

function Quiz() {
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [selected, setSelected] = useState(null);
    const [done, setDone] = useState(false);
    const q = questions[current];
    const choose = (opt) => { if (selected) return; setSelected(opt); if (opt === q.answer) setScore(s => s + 1); };
    const next = () => { setSelected(null); if (current + 1 < questions.length) setCurrent(c => c + 1); else setDone(true); };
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
                <button onClick={restart} className="bg-cyan-500 hover:bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold text-lg">Restart Quiz</button>
            </div>
        );
    }
    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 bg-slate-800 rounded-full h-2">
                    <div className="bg-cyan-500 h-2 rounded-full transition-all duration-500" style={{ width: `${(current / questions.length) * 100}%` }} />
                </div>
                <span className="text-slate-400 text-sm whitespace-nowrap">{current + 1} / {questions.length}</span>
            </div>
            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">Question {current + 1}</p>
            <h3 className="text-sm sm:text-base lg:text-xl text-white mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">{q.question}</h3>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-3">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-2 sm:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[9px] sm:text-sm font-medium ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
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
export default function Backtracking() {
    return (
        <div className="bg-slate-950 min-h-screen text-white ">
            <Navbar />
            <div className="w-full max-w-none px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-7 sm:mb-10 lg:mb-14">
                    <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">Algorithms</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-6">Backtracking</h1>
                    <p className="text-sm sm:text-base lg:text-xl text-slate-300 leading-6 sm:leading-7 lg:leading-9 max-w-3xl">
                        Systematically explore all possibilities by
                        <span className="text-cyan-400 font-semibold"> trying</span>,
                        <span className="text-yellow-400 font-semibold"> undoing</span>, and
                        <span className="text-green-400 font-semibold"> trying again</span>.
                    </p>
                    <div className="mt-6 bg-slate-800 rounded-2xl p-5 inline-block">
                        <p className="text-cyan-300 font-mono text-lg font-bold">
                            Backtracking = Recursion + Choice + Undo
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-6">
                        {["🧩 Maze Solving", "♛ N-Queens", "🔢 Sudoku", "🗺️ Graph Coloring", "♞ Knight's Tour"].map(a => (
                            <span key={a} className="bg-slate-800 border border-slate-600 text-slate-300 px-4 py-2 rounded-xl text-sm">{a}</span>
                        ))}
                    </div>
                </div>

                {/* WHAT IS BACKTRACKING */}
                <Section id="what">
                    <SectionTitle>What is Backtracking?</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Backtracking is an algorithmic technique that builds a solution
                        <span className="text-cyan-400 font-semibold"> incrementally</span>, one step at a time,
                        and <span className="text-cyan-400 font-semibold">abandons</span> a path as soon as it
                        determines the path cannot lead to a valid solution. It then
                        <span className="text-cyan-400 font-semibold"> backtracks</span> to the previous step
                        and tries a different option. It is essentially a
                        <span className="text-cyan-400 font-semibold"> depth-first search</span> through all possible solutions.
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <p className="text-cyan-300 font-bold text-lg mb-3">The Three Steps</p>
                            <div className="space-y-3">
                                {[
                                    { step: "1. Choose", desc: "Make a choice from available options", color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-600" },
                                    { step: "2. Explore", desc: "Recursively explore consequences of this choice", color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                                    { step: "3. Unchoose", desc: "Undo the choice — restore previous state", color: "text-orange-400", bg: "bg-orange-500/10 border-orange-600" },
                                ].map(({ step, desc, color, bg }) => (
                                    <div key={step} className={`border rounded-xl p-3 ${bg}`}>
                                        <p className={`font-bold ${color}`}>{step}</p>
                                        <p className="text-slate-300 text-sm">{desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <p className="text-cyan-300 font-bold text-lg mb-3">State Space Tree</p>
                            <svg viewBox="0 0 200 160" className="w-full">
                                <rect x="80" y="5" width="40" height="22" rx="4" fill="#164e63" stroke="#0891b2" strokeWidth="1.5"/>
                                <text x="100" y="20" textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">Start</text>
                                <line x1="100" y1="27" x2="55" y2="55" stroke="#475569"/>
                                <line x1="100" y1="27" x2="100" y2="55" stroke="#475569"/>
                                <line x1="100" y1="27" x2="145" y2="55" stroke="#475569"/>
                                {[{x:35,y:55,label:"A"},{x:80,y:55,label:"B"},{x:125,y:55,label:"C"}].map(({x,y,label})=>(
                                    <g key={label}>
                                        <rect x={x} y={y} width="40" height="22" rx="4" fill="#164e63" stroke="#0891b2" strokeWidth="1.5"/>
                                        <text x={x+20} y={y+15} textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">{label}</text>
                                    </g>
                                ))}
                                <line x1="55" y1="77" x2="25" y2="105" stroke="#475569"/>
                                <line x1="55" y1="77" x2="65" y2="105" stroke="#475569"/>
                                <rect x="5" y="105" width="40" height="22" rx="4" fill="#14532d" stroke="#16a34a" strokeWidth="1.5"/>
                                <text x="25" y="120" textAnchor="middle" fill="#86efac" fontSize="8" fontFamily="monospace">✓ Sol</text>
                                <rect x="50" y="105" width="40" height="22" rx="4" fill="#7f1d1d" stroke="#dc2626" strokeWidth="1.5"/>
                                <text x="70" y="120" textAnchor="middle" fill="#fca5a5" fontSize="8" fontFamily="monospace">✗ Dead</text>
                                <line x1="100" y1="77" x2="100" y2="105" stroke="#475569"/>
                                <rect x="80" y="105" width="40" height="22" rx="4" fill="#7f1d1d" stroke="#dc2626" strokeWidth="1.5"/>
                                <text x="100" y="120" textAnchor="middle" fill="#fca5a5" fontSize="8" fontFamily="monospace">✗ Dead</text>
                                <line x1="145" y1="77" x2="155" y2="105" stroke="#475569"/>
                                <rect x="135" y="105" width="40" height="22" rx="4" fill="#14532d" stroke="#16a34a" strokeWidth="1.5"/>
                                <text x="155" y="120" textAnchor="middle" fill="#86efac" fontSize="8" fontFamily="monospace">✓ Sol</text>
                                <text x="100" y="150" textAnchor="middle" fill="#64748b" fontSize="8">Green=Solution, Red=Dead end</text>
                            </svg>
                        </div>
                    </div>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">When to use Backtracking?</h3>
                        <p className="text-slate-300 leading-7">
                            Use backtracking when you need to find <span className="text-cyan-400 font-semibold">all solutions</span> or
                            <span className="text-cyan-400 font-semibold"> one valid solution</span> among many possible configurations,
                            and when a partial solution can be quickly evaluated to determine if it can be extended to a complete solution.
                            If a partial solution is already invalid — <span className="text-red-400 font-semibold">prune</span> it immediately.
                        </p>
                    </NoteBox>
                </Section>

                {/* TEMPLATE */}
                <Section id="template">
                    <SectionTitle>Generic Backtracking Template</SectionTitle>

                    <Card>
                        <CardTitle>C Code — Generic Template</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`void backtrack(State current, Choices choices) {

    // BASE CASE — solution found or constraints violated
    if (isSolution(current)) {
        recordSolution(current);
        return;
    }

    // Try each available choice
    for each choice in choices(current) {

        if (isValid(current, choice)) {

            // 1. CHOOSE — make the choice, update state
            applyChoice(current, choice);

            // 2. EXPLORE — recurse with updated state
            backtrack(current, choices);

            // 3. UNCHOOSE — undo the choice, restore state
            undoChoice(current, choice);
        }
    }
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>Concrete Example — Finding all paths in a maze</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>

#define N 4
int maze[N][N] = {
    {1,0,0,0},
    {1,1,0,1},
    {0,1,0,0},
    {0,1,1,1}
};
int sol[N][N] = {0};

int isSafe(int r, int c) {
    return r>=0 && c>=0 && r<N && c<N && maze[r][c]==1 && sol[r][c]==0;
}

void solveMaze(int r, int c) {
    // BASE CASE — reached destination
    if (r == N-1 && c == N-1) {
        sol[r][c] = 1;
        // print solution
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++)
                printf("%d ", sol[i][j]);
            printf("\\n");
        }
        printf("\\n");
        sol[r][c] = 0;
        return;
    }

    if (!isSafe(r, c)) return;

    // CHOOSE
    sol[r][c] = 1;

    // EXPLORE — try moving right and down
    solveMaze(r+1, c);
    solveMaze(r, c+1);

    // UNCHOOSE — backtrack
    sol[r][c] = 0;
}

int main() {
    solveMaze(0, 0);
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* RAT IN MAZE */}
                <Section id="maze">
                    <SectionTitle>🐭 Rat in a Maze</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        A rat starts at position (0,0) and must reach (N-1, N-1).
                        It can move <span className="text-cyan-400 font-semibold">right or down</span>.
                        Cells with value 1 are open, 0 are blocked.
                        If a path hits a dead end, the rat backtracks.
                    </p>
                    <ComplexityBar best="O(2^(n²))" average="O(2^(n²))" worst="O(2^(n²))" space="O(n²)" />
                    <RatMazeVisualizer />
                    <Card>
                        <CardTitle>C Code — Rat in a Maze</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>
#define N 4

int maze[N][N] = {
    {1,0,0,0},
    {1,1,0,1},
    {0,1,0,0},
    {0,1,1,1}
};
int sol[N][N] = {0};

int isSafe(int r, int c) {
    return (r >= 0 && r < N && c >= 0 && c < N &&
            maze[r][c] == 1 && sol[r][c] == 0);
}

int solveMaze(int r, int c) {
    if (r == N-1 && c == N-1 && maze[r][c] == 1) {
        sol[r][c] = 1;
        return 1;  // solution found
    }

    if (isSafe(r, c)) {
        sol[r][c] = 1;  // CHOOSE

        if (solveMaze(r+1, c)) return 1;  // move down
        if (solveMaze(r, c+1)) return 1;  // move right

        sol[r][c] = 0;  // UNCHOOSE — backtrack!
        return 0;
    }
    return 0;
}

void printSol() {
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++)
            printf("%d ", sol[i][j]);
        printf("\\n");
    }
}

int main() {
    if (solveMaze(0, 0)) printSol();
    else printf("No solution exists\\n");
    return 0;
}
// Output:
// 1 0 0 0
// 1 1 0 0
// 0 1 0 0
// 0 1 1 1`}
                        </pre>
                    </Card>
                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-2">AKTU / GATE Key Points</h3>
                        <ul className="list-disc pl-6 text-slate-300 space-y-1">
                            <li>Time: O(2^(n²)) — each cell has 2 choices in worst case</li>
                            <li>Space: O(n²) for the solution matrix + O(n) recursion stack</li>
                            <li>The UNCHOOSE step (sol[r][c] = 0) is critical — without it, paths contaminate each other</li>
                            <li>Can be extended to allow all 4 directions: up, down, left, right</li>
                        </ul>
                    </TipBox>
                </Section>

                {/* N QUEENS */}
                <Section id="nqueens">
                    <SectionTitle>♛ N-Queens Problem</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Place N queens on an N×N chessboard such that no two queens
                        attack each other. Queens attack in the same
                        <span className="text-cyan-400 font-semibold"> row, column, or diagonal</span>.
                    </p>
                    <ComplexityBar best="O(n!)" average="O(n!)" worst="O(n!)" space="O(n)" />
                    <NQueensVisualizer />
                    <Card>
                        <CardTitle>C Code — N-Queens</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>
#define N 8

int board[N][N] = {0};

int isSafe(int row, int col) {
    // Check column above
    for (int i = 0; i < row; i++)
        if (board[i][col]) return 0;

    // Check upper-left diagonal
    for (int i=row-1, j=col-1; i>=0 && j>=0; i--, j--)
        if (board[i][j]) return 0;

    // Check upper-right diagonal
    for (int i=row-1, j=col+1; i>=0 && j<N; i--, j++)
        if (board[i][j]) return 0;

    return 1;  // safe!
}

int solutions = 0;

void solveNQueens(int row) {
    if (row == N) {
        solutions++;
        // print board here
        return;
    }

    for (int col = 0; col < N; col++) {
        if (isSafe(row, col)) {
            board[row][col] = 1;      // CHOOSE — place queen

            solveNQueens(row + 1);    // EXPLORE

            board[row][col] = 0;      // UNCHOOSE — remove queen
        }
    }
}

int main() {
    solveNQueens(0);
    printf("Total solutions for %d-Queens: %d\\n", N, solutions);
    // N=4 → 2, N=8 → 92
    return 0;
}`}
                        </pre>
                    </Card>
                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">Solutions Count</h3>
                        <div className="grid grid-cols-4 gap-3">
                            {[[4,2],[5,10],[6,4],[7,40],[8,92],[9,352]].map(([n,sol]) => (
                                <div key={n} className="bg-slate-950 rounded-lg sm:rounded-xl p-1.5 sm:p-3 text-center">
                                    <p className="text-slate-400 text-[8px] sm:text-xs">N={n}</p>
                                    <p className="text-cyan-400 font-bold font-mono">{sol}</p>
                                </div>
                            ))}
                        </div>
                    </TipBox>
                </Section>

                {/* SUDOKU */}
                <Section id="sudoku">
                    <SectionTitle>🔢 Sudoku Solver</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Fill a 9×9 grid so each row, column, and 3×3 box contains digits 1–9 exactly once.
                        Try each number 1-9 in empty cells, validate, recurse. If stuck, backtrack.
                    </p>
                    <ComplexityBar best="O(1)" average="O(9^m)" worst="O(9^81)" space="O(81)" />
                    <SudokuVisualizer />
                    <Card>
                        <CardTitle>C Code — Sudoku Solver</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>
#define N 9

int board[N][N] = {
    {5,3,0,0,7,0,0,0,0}, {6,0,0,1,9,5,0,0,0},
    {0,9,8,0,0,0,0,6,0}, {8,0,0,0,6,0,0,0,3},
    {4,0,0,8,0,3,0,0,1}, {7,0,0,0,2,0,0,0,6},
    {0,6,0,0,0,0,2,8,0}, {0,0,0,4,1,9,0,0,5},
    {0,0,0,0,8,0,0,7,9}
};

int isValid(int r, int c, int num) {
    // Check row and column
    for (int i = 0; i < N; i++)
        if (board[r][i] == num || board[i][c] == num) return 0;

    // Check 3x3 box
    int br = (r/3)*3, bc = (c/3)*3;
    for (int i = br; i < br+3; i++)
        for (int j = bc; j < bc+3; j++)
            if (board[i][j] == num) return 0;

    return 1;
}

int solveSudoku() {
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            if (board[r][c] == 0) {
                for (int num = 1; num <= 9; num++) {
                    if (isValid(r, c, num)) {
                        board[r][c] = num;       // CHOOSE

                        if (solveSudoku()) return 1;  // EXPLORE

                        board[r][c] = 0;         // UNCHOOSE
                    }
                }
                return 0;  // no valid number — backtrack!
            }
        }
    }
    return 1;  // all cells filled — solved!
}

int main() {
    if (solveSudoku()) {
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++)
                printf("%d ", board[i][j]);
            printf("\\n");
        }
    }
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* SUBSETS */}
                <Section id="subsets">
                    <SectionTitle>⊆ Subsets Generation</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Generate all 2ⁿ subsets of an array using include/exclude pattern.
                        At each element: either <span className="text-cyan-400 font-semibold">include</span> it in the current subset or
                        <span className="text-cyan-400 font-semibold"> exclude</span> it and move to the next.
                    </p>
                    <ComplexityBar best="O(2ⁿ)" average="O(2ⁿ)" worst="O(2ⁿ)" space="O(n)" />
                    <SubsetsVisualizer />
                    <Card>
                        <CardTitle>C Code — Generate All Subsets</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>

void subsets(int arr[], int n, int subset[], int subLen, int idx) {
    // BASE CASE — print current subset
    if (idx == n) {
        printf("{ ");
        for (int i = 0; i < subLen; i++)
            printf("%d ", subset[i]);
        printf("}\\n");
        return;
    }

    // CHOICE 1: INCLUDE arr[idx]
    subset[subLen] = arr[idx];
    subsets(arr, n, subset, subLen + 1, idx + 1);

    // CHOICE 2: EXCLUDE arr[idx] (implicit unchoose — subLen not incremented)
    subsets(arr, n, subset, subLen, idx + 1);
}

int main() {
    int arr[] = {1, 2, 3};
    int subset[10];
    subsets(arr, 3, subset, 0, 0);
    // { 1 2 3 }  { 1 2 }  { 1 3 }  { 1 }
    // { 2 3 }  { 2 }  { 3 }  {  }
    // Total: 2^3 = 8 subsets
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* PERMUTATIONS */}
                <Section id="permutations">
                    <SectionTitle>🔄 Permutations</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Generate all n! arrangements of n elements by swapping elements at each position.
                        For each position, try every remaining element — swap, recurse, swap back.
                    </p>
                    <ComplexityBar best="O(n!)" average="O(n!)" worst="O(n!)" space="O(n)" />
                    <PermutationsVisualizer />
                    <Card>
                        <CardTitle>C Code — All Permutations</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>
#include <string.h>

void swap(char* a, char* b) { char t = *a; *a = *b; *b = t; }

void permute(char arr[], int start, int n) {
    if (start == n) {
        printf("%s\\n", arr);  // BASE CASE — print permutation
        return;
    }

    for (int i = start; i < n; i++) {
        swap(&arr[start], &arr[i]);   // CHOOSE — swap to position
        permute(arr, start + 1, n);   // EXPLORE
        swap(&arr[start], &arr[i]);   // UNCHOOSE — swap back
    }
}

int main() {
    char arr[] = "ABC";
    int n = strlen(arr);
    permute(arr, 0, n);
    // ABC  ACB  BAC  BCA  CAB  CBA
    printf("Total: %d permutations\\n", 6);  // 3! = 6
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* COMBINATION SUM */}
                <Section id="combsum">
                    <SectionTitle>➕ Combination Sum</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Find all combinations of numbers from candidates that sum to target.
                        Same number can be used multiple times. Key: explore with same index (allow reuse),
                        subtract from target, backtrack when target {"<"} 0.
                    </p>
                    <ComplexityBar best="O(2^target)" average="O(2^target)" worst="O(2^target)" space="O(target)" />
                    <Card>
                        <CardTitle>C Code — Combination Sum</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>

int candidates[] = {2, 3, 6, 7};
int n = 4;
int target = 7;
int current[100];
int depth = 0;

void combinationSum(int start, int remaining) {
    if (remaining == 0) {
        // SOLUTION FOUND
        printf("[ ");
        for (int i = 0; i < depth; i++) printf("%d ", current[i]);
        printf("]\\n");
        return;
    }

    for (int i = start; i < n; i++) {
        if (candidates[i] > remaining) continue;  // PRUNE

        current[depth++] = candidates[i];          // CHOOSE
        combinationSum(i, remaining - candidates[i]); // EXPLORE (i not i+1 — allow reuse)
        depth--;                                   // UNCHOOSE
    }
}

int main() {
    combinationSum(0, target);
    // [2, 2, 3]
    // [7]
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* WORD SEARCH */}
                <Section id="wordsearch">
                    <SectionTitle>🔍 Word Search</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Given a 2D character grid and a word, find if the word exists by moving
                        in all 4 directions (up, down, left, right). Mark cells as visited, recurse,
                        unmark on backtrack.
                    </p>
                    <ComplexityBar best="O(m×n×4^L)" average="O(m×n×4^L)" worst="O(m×n×4^L)" space="O(L)" />
                    <Card>
                        <CardTitle>C Code — Word Search</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>
#include <string.h>
#include <stdbool.h>

#define ROWS 4
#define COLS 4

char board[ROWS][COLS] = {
    {'A','B','C','E'},
    {'S','F','C','S'},
    {'A','D','E','E'},
    {'A','B','C','E'}
};
bool visited[ROWS][COLS] = {false};

int dr[] = {-1, 1, 0, 0};
int dc[] = {0, 0, -1, 1};

bool dfs(int r, int c, char* word, int idx) {
    if (idx == strlen(word)) return true;  // BASE CASE

    if (r<0||r>=ROWS||c<0||c>=COLS||visited[r][c]||board[r][c]!=word[idx])
        return false;  // PRUNE

    visited[r][c] = true;  // CHOOSE

    for (int d = 0; d < 4; d++) {
        if (dfs(r+dr[d], c+dc[d], word, idx+1)) {
            visited[r][c] = false;
            return true;
        }
    }

    visited[r][c] = false;  // UNCHOOSE — backtrack
    return false;
}

bool wordSearch(char* word) {
    for (int r = 0; r < ROWS; r++)
        for (int c = 0; c < COLS; c++)
            if (dfs(r, c, word, 0)) return true;
    return false;
}

int main() {
    printf("ABCCED: %s\\n", wordSearch("ABCCED") ? "Found" : "Not found");  // Found
    printf("SEE:    %s\\n", wordSearch("SEE")     ? "Found" : "Not found");  // Found
    printf("ABCB:   %s\\n", wordSearch("ABCB")    ? "Found" : "Not found");  // Not found
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* GRAPH COLORING */}
                <Section id="coloring">
                    <SectionTitle>🎨 Graph Coloring</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Assign colors to graph vertices such that no two adjacent vertices share the same color.
                        Classic backtracking: try a color, check conflicts, recurse, backtrack.
                    </p>
                    <ComplexityBar best="O(m^V)" average="O(m^V)" worst="O(m^V)" space="O(V)" />
                    <Card>
                        <CardTitle>C Code — Graph Coloring (m-coloring)</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>
#define V 4
#define m 3  // number of colors

int graph[V][V] = {
    {0,1,1,1},
    {1,0,1,0},
    {1,1,0,1},
    {1,0,1,0}
};
int color[V] = {0};
char* colorNames[] = {"Red", "Green", "Blue"};

int isSafe(int vertex, int c) {
    for (int i = 0; i < V; i++)
        if (graph[vertex][i] && color[i] == c) return 0;
    return 1;
}

int graphColor(int vertex) {
    if (vertex == V) {
        // BASE CASE — all vertices colored
        for (int i = 0; i < V; i++)
            printf("Vertex %d: %s\\n", i+1, colorNames[color[i]-1]);
        return 1;
    }

    for (int c = 1; c <= m; c++) {
        if (isSafe(vertex, c)) {
            color[vertex] = c;            // CHOOSE

            if (graphColor(vertex + 1))   // EXPLORE
                return 1;

            color[vertex] = 0;            // UNCHOOSE
        }
    }
    return 0;  // no valid color — backtrack
}

int main() {
    if (!graphColor(0))
        printf("No solution with %d colors\\n", m);
    return 0;
}
// Output:
// Vertex 1: Red
// Vertex 2: Green
// Vertex 3: Blue
// Vertex 4: Green`}
                        </pre>
                    </Card>
                </Section>

                {/* KNIGHT'S TOUR */}
                <Section id="knights">
                    <SectionTitle>♞ Knight's Tour</SectionTitle>
                    <p className="text-slate-300 text-[10px] min-[380px]:text-[11px] sm:text-sm lg:text-lg mb-3 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Move a knight on an N×N chessboard so it visits every square exactly once.
                        The knight can move in an L-shape (8 possible moves). Uses Warnsdorff's heuristic
                        for optimization: move to the square with fewest onward moves.
                    </p>
                    <ComplexityBar best="O(8^(n²))" average="O(8^(n²))" worst="O(8^(n²))" space="O(n²)" />
                    <Card>
                        <CardTitle>C Code — Knight's Tour</CardTitle>
                        <pre className="bg-slate-950 px-1.5 py-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl overflow-hidden w-full max-w-full text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-[11px] lg:text-sm leading-[1.55] sm:leading-5 lg:leading-7 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">
{`#include <stdio.h>
#define N 5

int board[N][N];
// Knight's 8 possible moves
int dx[] = {2,1,-1,-2,-2,-1,1,2};
int dy[] = {1,2,2,1,-1,-2,-2,-1};
int moves = 0;

int isSafe(int x, int y) {
    return x>=0 && y>=0 && x<N && y<N && board[x][y]==-1;
}

int knightTour(int x, int y, int moveNum) {
    if (moveNum == N*N) return 1;  // BASE CASE — all squares visited

    for (int i = 0; i < 8; i++) {
        int nx = x + dx[i];
        int ny = y + dy[i];

        if (isSafe(nx, ny)) {
            board[nx][ny] = moveNum;   // CHOOSE

            if (knightTour(nx, ny, moveNum+1)) return 1;  // EXPLORE

            board[nx][ny] = -1;        // UNCHOOSE — backtrack
        }
    }
    return 0;
}

int main() {
    // Initialize board
    for (int i=0; i<N; i++) for (int j=0; j<N; j++) board[i][j]=-1;
    board[0][0] = 0;  // start position

    if (knightTour(0, 0, 1)) {
        for (int i=0; i<N; i++) {
            for (int j=0; j<N; j++) printf("%3d", board[i][j]);
            printf("\\n");
        }
    } else printf("No solution\\n");
    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* COMPLEXITY TABLE */}
                <Section id="complexity">
                    <SectionTitle>Complexity Analysis</SectionTitle>
                    <div className="overflow-hidden">
                        <table className="w-full table-fixed border border-slate-700 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Problem", "Time Complexity", "Space Complexity", "Solutions"].map(h => (
                                        <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 break-words whitespace-normal leading-tight sm:leading-normal text-cyan-400 text-left">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["N-Queens",         "O(n!)",        "O(n)",    "92 for n=8"],
                                    ["Sudoku",           "O(9^81)",      "O(81)",   "Unique or none"],
                                    ["Subsets",          "O(2ⁿ)",        "O(n)",    "2ⁿ subsets"],
                                    ["Permutations",     "O(n!)",        "O(n)",    "n! perms"],
                                    ["Combination Sum",  "O(2^target)",  "O(target)","Multiple"],
                                    ["Rat in Maze",      "O(2^(n²))",    "O(n²)",   "One path"],
                                    ["Word Search",      "O(m×n×4^L)",   "O(L)",    "True/False"],
                                    ["Knight's Tour",    "O(8^(n²))",    "O(n²)",   "≥1 for n≥5"],
                                    ["Graph Coloring",   "O(m^V)",       "O(V)",    "Multiple"],
                                ].map(([prob, time, space, note], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 break-words whitespace-normal leading-tight sm:leading-normal text-white font-semibold">{prob}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 break-words whitespace-normal leading-tight sm:leading-normal text-red-400 font-mono">{time}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 break-words whitespace-normal leading-tight sm:leading-normal text-cyan-400 font-mono">{space}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 break-words whitespace-normal leading-tight sm:leading-normal text-slate-400">{note}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* RECURSION VS BACKTRACKING */}
                <Section id="vs">
                    <SectionTitle>Recursion vs Backtracking</SectionTitle>
                    <div className="overflow-hidden">
                        <table className="w-full border border-slate-700 text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Aspect", "Recursion", "Backtracking"].map(h => (
                                        <th key={h} className="p-3 border border-slate-700 text-cyan-400 text-left">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Goal",              "Solve a problem by reducing to smaller subproblems", "Find all / one valid solution among candidates"],
                                    ["Undo Step",         "Not required",                                        "REQUIRED — unchoose after each exploration"],
                                    ["State Space Tree",  "Linear chain or simple tree",                        "Full decision tree with pruning"],
                                    ["Pruning",           "Usually no pruning",                                  "Essential — skip invalid paths early"],
                                    ["Use Cases",         "Factorial, Fibonacci, Merge Sort",                    "N-Queens, Sudoku, Maze, Permutations"],
                                    ["Complexity",        "Often O(n) or O(n log n)",                           "Often O(n!) or O(2ⁿ) worst case"],
                                ].map(([asp, rec, bt], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-3 border border-slate-700 text-yellow-300 font-semibold">{asp}</td>
                                        <td className="p-3 border border-slate-700 text-slate-300">{rec}</td>
                                        <td className="p-3 border border-slate-700 text-slate-300">{bt}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Section>

                {/* COMMON MISTAKES */}
                <Section id="mistakes">
                    <SectionTitle>Common Mistakes</SectionTitle>
                    {[
                        {
                            title: "1. Forgetting the Unchoose (Undo) Step",
                            wrong: `// WRONG — path never cleared!
void solve(int r, int c) {
    if (!isSafe(r,c)) return;
    sol[r][c] = 1;      // choose
    solve(r+1, c);
    solve(r, c+1);
    // Missing: sol[r][c] = 0 ← BUG!
}`,
                            right: `// CORRECT — always undo!
void solve(int r, int c) {
    if (!isSafe(r,c)) return;
    sol[r][c] = 1;      // CHOOSE
    solve(r+1, c);
    solve(r, c+1);
    sol[r][c] = 0;      // UNCHOOSE ← critical
}`,
                        },
                        {
                            title: "2. Missing Base Case → Infinite Recursion",
                            wrong: `// WRONG — no base case!
void permute(char arr[], int start, int n) {
    // Missing: if (start == n) { print; return; }
    for (int i = start; i < n; i++) {
        swap(&arr[start], &arr[i]);
        permute(arr, start+1, n);  // never stops!
        swap(&arr[start], &arr[i]);
    }
}`,
                            right: `// CORRECT — base case first
void permute(char arr[], int start, int n) {
    if (start == n) {       // ✓ Base case
        printf("%s\\n", arr);
        return;
    }
    for (int i = start; i < n; i++) {
        swap(&arr[start], &arr[i]);
        permute(arr, start+1, n);
        swap(&arr[start], &arr[i]);
    }
}`,
                        },
                        {
                            title: "3. Not Marking / Unmarking Visited Cells",
                            wrong: `// WRONG — revisits cells!
bool dfs(int r, int c, char* word, int idx) {
    if (idx == len) return true;
    if (outOfBounds(r,c)) return false;
    if (board[r][c] != word[idx]) return false;
    // Missing: visited[r][c] = true
    // This causes infinite loops and wrong results
    return dfs(r+1,c,word,idx+1) || dfs(r,c+1,word,idx+1);
}`,
                            right: `// CORRECT — mark and unmark
bool dfs(int r, int c, char* word, int idx) {
    if (idx == len) return true;
    if (outOfBounds(r,c)||visited[r][c]) return false;
    if (board[r][c] != word[idx]) return false;
    visited[r][c] = true;   // ✓ CHOOSE
    bool found = dfs(r+1,c,word,idx+1)||dfs(r,c+1,word,idx+1);
    visited[r][c] = false;  // ✓ UNCHOOSE
    return found;
}`,
                        },
                    ].map(({ title, wrong, right }) => (
                        <Card key={title}>
                            <CardTitle>{title}</CardTitle>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 min-w-0 w-full">
                                <div className="min-w-0 w-full">
                                    <p className="text-red-400 text-[9px] sm:text-sm font-semibold mb-1 sm:mb-2">❌ Wrong</p>
                                    <pre className="bg-slate-950 w-full max-w-full min-w-0 overflow-hidden px-1.5 py-2.5 sm:p-4 rounded-lg sm:rounded-xl text-red-300 font-mono text-[8px] min-[380px]:text-[9px] sm:text-xs leading-[1.55] sm:leading-6 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">{wrong}</pre>
                                </div>
                                <div className="min-w-0 w-full">
                                    <p className="text-green-400 text-[9px] sm:text-sm font-semibold mb-1 sm:mb-2">✅ Correct</p>
                                    <pre className="bg-slate-950 w-full max-w-full min-w-0 overflow-hidden px-1.5 py-2.5 sm:p-4 rounded-lg sm:rounded-xl text-green-400 font-mono text-[8px] min-[380px]:text-[9px] sm:text-xs leading-[1.55] sm:leading-6 whitespace-pre-wrap break-words [tab-size:1] sm:[tab-size:2]">{right}</pre>
                                </div>
                            </div>
                        </Card>
                    ))}
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>Backtracking MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">{questions.length} questions covering all backtracking concepts.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "Solve N-Queens and print all solutions",
                        "Solve Sudoku using backtracking",
                        "Find all paths in a maze (Rat in a Maze)",
                        "Generate all subsets / power set of an array",
                        "Generate all permutations of a string",
                        "Combination Sum — find all combinations that add to target",
                        "Word Search — find word in a 2D character grid",
                        "Generate all valid parentheses combinations for n pairs",
                        "Solve graph m-coloring problem",
                        "Find Hamiltonian path / Knight's Tour in a chessboard",
                    ]} />
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                            { num: 78,  title: "Subsets",                       diff: "Medium", tag: "Backtracking" },
                            { num: 46,  title: "Permutations",                  diff: "Medium", tag: "Backtracking" },
                            { num: 39,  title: "Combination Sum",               diff: "Medium", tag: "Backtracking" },
                            { num: 79,  title: "Word Search",                   diff: "Medium", tag: "DFS + Backtracking" },
                            { num: 51,  title: "N-Queens",                      diff: "Hard",   tag: "Backtracking" },
                            { num: 131, title: "Palindrome Partitioning",       diff: "Medium", tag: "Backtracking" },
                            { num: 93,  title: "Restore IP Addresses",          diff: "Medium", tag: "Backtracking" },
                            { num: 17,  title: "Letter Combinations of Phone",  diff: "Medium", tag: "Backtracking" },
                            { num: 22,  title: "Generate Parentheses",          diff: "Medium", tag: "Backtracking" },
                            { num: 40,  title: "Combination Sum II",            diff: "Medium", tag: "Backtracking" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl px-1.5 py-1.5 sm:p-3 lg:p-4 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <span className="text-slate-500 font-mono text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-sm w-8">#{num}</span>
                                    <span className="text-white text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm font-medium leading-tight">{title}</span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                    <span className="text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded">{tag}</span>
                                    <span className={`text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs font-bold px-2 py-0.5 rounded ${
                                        diff === "Easy"   ? "bg-green-500/20 text-green-400"  :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                        "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-7 lg:mb-10">
                    <h2 className="text-base min-[380px]:text-lg sm:text-xl lg:text-4xl font-bold text-cyan-400 mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            "Backtracking = Recursion + Choice + Undo",
                            "Template: Choose → Explore → Unchoose (always!)",
                            "Pruning: stop exploring when partial solution is invalid",
                            "State Space Tree: all decisions form a tree — DFS with backtrack",
                            "N-Queens: O(n!), 4×4→2 solutions, 8×8→92 solutions",
                            "Subsets: O(2ⁿ) — include or exclude each element",
                            "Permutations: O(n!) — swap, recurse, swap back",
                            "Sudoku: O(9^m) where m = empty cells",
                            "Rat in Maze: sol[r][c]=0 is the critical UNCHOOSE step",
                            "Word Search: mark visited before DFS, unmark after",
                            "Graph Coloring: m-coloring, check row/col/diag/adjacent",
                            "Knight's Tour: 8 moves, O(8^(n²)) brute force",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1 sm:gap-2 text-slate-300 text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm">
                                <span className="text-cyan-400 mt-0.5">✓</span>
                                <span>{note}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}