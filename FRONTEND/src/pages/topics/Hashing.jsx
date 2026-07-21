import { useState, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives (same as Tree/Heap)
───────────────────────────────────────── */

function SectionTitle({ children }) {
    return <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-5">{children}</h2>;
}

function Card({ children, className = "" }) {
    return (
        <div className={`bg-slate-800 p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 min-w-0 ${className}`}>
            {children}
        </div>
    );
}

function CardTitle({ children }) {
    return <h3 className="text-base sm:text-xl lg:text-2xl font-bold text-cyan-300 mb-3 sm:mb-4">{children}</h3>;
}

function NoteBox({ children }) {
    return (
        <div className="bg-yellow-500/10 border border-yellow-500 p-3 sm:p-4 lg:p-5 rounded-xl sm:rounded-2xl mb-4 sm:mb-6">
            {children}
        </div>
    );
}

function TipBox({ children }) {
    return (
        <div className="bg-cyan-500/10 border border-cyan-500 p-3 sm:p-4 lg:p-6 rounded-xl sm:rounded-2xl">
            {children}
        </div>
    );
}

function BulletList({ items }) {
    return (
        <ul className="list-disc pl-4 sm:pl-6 lg:pl-8 text-slate-300 space-y-1.5 sm:space-y-2 lg:space-y-3 text-[9px] min-[380px]:text-[10px] sm:text-sm lg:text-lg leading-4 sm:leading-5 lg:leading-7">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    );
}

function Section({ children, id }) {
    return (
        <div id={id} className="bg-slate-900 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-8 lg:mb-10 scroll-mt-20 min-w-0">
            {children}
        </div>
    );
}

function ComplexityBar({ search, insert, remove, space }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-3 mb-4 sm:mb-6">
            {[
                { label: "Search (avg)",  val: search, color: "text-green-400",  bg: "bg-green-500/10 border-green-600" },
                { label: "Insert (avg)",  val: insert, color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                { label: "Delete (avg)",  val: remove, color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-600" },
                { label: "Worst Case",    val: "O(n)", color: "text-red-400",    bg: "bg-red-500/10 border-red-600" },
            ].map(({ label, val, color, bg }) => (
                <div key={label} className={`border rounded-lg sm:rounded-xl p-2 sm:p-3 text-center ${bg}`}>
                    <p className="text-slate-400 text-[9px] sm:text-xs mb-1">{label}</p>
                    <p className={`font-bold font-mono text-[10px] sm:text-sm ${color}`}>{val}</p>
                </div>
            ))}
            {space && (
                <div className="col-span-2 sm:col-span-4 border rounded-lg sm:rounded-xl p-2 sm:p-3 text-center bg-slate-700/40 border-slate-600">
                    <p className="text-slate-400 text-[9px] sm:text-xs mb-1">Space Complexity</p>
                    <p className="font-bold font-mono text-[10px] sm:text-sm text-white">{space}</p>
                </div>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Shared hash functions
───────────────────────────────────────── */

function simpleHash(key, size) {
    // Division method: sum of char codes % size
    let hash = 0;
    for (let i = 0; i < key.length; i++) hash += key.charCodeAt(i);
    return hash % size;
}

function polynomialHash(key, size) {
    // Polynomial rolling hash (base 31)
    let hash = 0;
    const P = 31;
    let pow = 1;
    for (let i = 0; i < key.length; i++) {
        hash = (hash + (key.charCodeAt(i) - 96) * pow) % size;
        pow = (pow * P) % size;
    }
    return hash;
}

function djb2Hash(key, size) {
    let hash = 5381;
    for (let i = 0; i < key.length; i++) {
        hash = ((hash << 5) + hash) + key.charCodeAt(i);
        hash = hash & 0x7fffffff; // keep positive 32-bit
    }
    return hash % size;
}

/* ─────────────────────────────────────────
   Hash Function Visualizer
───────────────────────────────────────── */

function HashFunctionVisualizer() {
    const TABLE_SIZE = 11;
    const [keyInput, setKeyInput] = useState("hello");
    const [hashFn, setHashFn] = useState("division");
    const [computed, setComputed] = useState(null);
    const [steps, setSteps] = useState([]);

    const compute = () => {
        const key = keyInput.trim();
        if (!key) return;
        let idx, stepsArr = [];

        if (hashFn === "division") {
            let sum = 0;
            for (let i = 0; i < key.length; i++) {
                sum += key.charCodeAt(i);
                stepsArr.push(`'${key[i]}' → ASCII ${key.charCodeAt(i)} → running sum = ${sum}`);
            }
            idx = sum % TABLE_SIZE;
            stepsArr.push(`Sum ${sum} % ${TABLE_SIZE} = ${idx}  ← bucket index`);
        } else if (hashFn === "polynomial") {
            let hash = 0, pow = 1;
            const P = 31;
            for (let i = 0; i < key.length; i++) {
                const v = key.charCodeAt(i) - 96;
                hash = (hash + v * pow) % TABLE_SIZE;
                stepsArr.push(`'${key[i]}': (${v} × ${P}^${i}) mod ${TABLE_SIZE} → running hash = ${hash}`);
                pow = (pow * P) % TABLE_SIZE;
            }
            idx = hash;
            stepsArr.push(`Final hash = ${idx}  ← bucket index`);
        } else {
            let hash = 5381;
            stepsArr.push(`Start: hash = 5381`);
            for (let i = 0; i < key.length; i++) {
                hash = ((hash << 5) + hash) + key.charCodeAt(i);
                hash = hash & 0x7fffffff;
                stepsArr.push(`'${key[i]}': hash = ((hash << 5) + hash) + ${key.charCodeAt(i)} = ${hash}`);
            }
            idx = hash % TABLE_SIZE;
            stepsArr.push(`${hash} % ${TABLE_SIZE} = ${idx}  ← bucket index`);
        }

        setComputed(idx);
        setSteps(stepsArr);
    };

    return (
        <Card>
            <CardTitle>Hash Function — Step-by-Step</CardTitle>
            <p className="text-slate-400 text-sm mb-4">Table size = {TABLE_SIZE} (prime). Enter a key to see exactly how it maps to a bucket index.</p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-3 mb-4">
                <input
                    value={keyInput}
                    onChange={e => setKeyInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && compute()}
                    className="w-full sm:w-auto bg-slate-950 border border-slate-600 text-slate-200 text-[10px] sm:text-sm rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 font-mono flex-1 min-w-0"
                    placeholder="Enter a key (e.g. hello)"
                />
                <div className="grid grid-cols-3 sm:flex gap-1.5 sm:gap-2">
                    {[
                        { id: "division",   label: "Division" },
                        { id: "polynomial", label: "Polynomial" },
                        { id: "djb2",       label: "DJB2" },
                    ].map(({ id, label }) => (
                        <button key={id} onClick={() => setHashFn(id)}
                            className={`px-2 sm:px-3 py-1.5 rounded-lg text-[9px] sm:text-xs font-bold transition-all ${hashFn === id ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                            {label}
                        </button>
                    ))}
                </div>
                <button onClick={compute}
                    className="w-full sm:w-auto bg-purple-500 hover:bg-purple-400 text-white px-4 sm:px-5 py-2 rounded-lg sm:rounded-xl font-bold text-[10px] sm:text-sm transition-all">
                    Hash It
                </button>
            </div>

            {/* Hash Table Buckets */}
            <div className="grid grid-cols-6 min-[420px]:grid-cols-11 gap-1 sm:gap-2 mb-5">
                {Array.from({ length: TABLE_SIZE }, (_, i) => (
                    <div key={i}
                        className={`w-full aspect-square max-w-12 rounded-lg sm:rounded-xl border-2 flex flex-col items-center justify-center transition-all ${
                            computed === i
                                ? "bg-cyan-500 border-cyan-400 scale-110 shadow-lg shadow-cyan-500/30"
                                : "bg-slate-800 border-slate-600"}`}>
                        <span className={`font-mono font-bold text-[9px] sm:text-sm ${computed === i ? "text-black" : "text-slate-400"}`}>{i}</span>
                    </div>
                ))}
            </div>

            {steps.length > 0 && (
                <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 mb-2">
                    <p className="text-xs text-slate-500 mb-2 uppercase tracking-wide">Computation steps</p>
                    {steps.map((s, i) => (
                        <p key={i} className={`font-mono text-xs leading-6 ${i === steps.length - 1 ? "text-cyan-400 font-bold" : "text-slate-400"}`}>
                            {i === steps.length - 1 ? "→ " : `${i + 1}. `}{s}
                        </p>
                    ))}
                </div>
            )}

            {computed !== null && (
                <div className="bg-cyan-500/10 border border-cyan-500 rounded-xl p-3 text-center">
                    <span className="text-slate-300 text-sm">Key <span className="text-white font-bold font-mono">"{keyInput}"</span> hashes to bucket </span>
                    <span className="text-cyan-400 font-bold font-mono text-xl"> [{computed}]</span>
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Chaining (Separate Chaining) Visualizer
───────────────────────────────────────── */

function ChainingVisualizer() {
    const TABLE_SIZE = 7;
    const [table, setTable] = useState(Array.from({ length: TABLE_SIZE }, () => []));
    const [keyInput, setKeyInput] = useState("");
    const [lastOp, setLastOp] = useState(null);
    const [highlight, setHighlight] = useState(null);
    const [searchResult, setSearchResult] = useState(null);

    const getIdx = key => simpleHash(key, TABLE_SIZE);

    const insert = () => {
        const key = keyInput.trim();
        if (!key) return;
        const idx = getIdx(key);
        setTable(prev => {
            const next = prev.map(b => [...b]);
            if (!next[idx].includes(key)) next[idx].push(key);
            return next;
        });
        setHighlight(idx);
        setLastOp({ type: "insert", key, idx });
        setSearchResult(null);
        setKeyInput("");
        setTimeout(() => setHighlight(null), 1200);
    };

    const search = () => {
        const key = keyInput.trim();
        if (!key) return;
        const idx = getIdx(key);
        const found = table[idx].includes(key);
        setHighlight(idx);
        setLastOp({ type: "search", key, idx });
        setSearchResult({ found, key, idx });
        setTimeout(() => setHighlight(null), 1500);
    };

    const remove = () => {
        const key = keyInput.trim();
        if (!key) return;
        const idx = getIdx(key);
        setTable(prev => {
            const next = prev.map(b => [...b]);
            next[idx] = next[idx].filter(k => k !== key);
            return next;
        });
        setHighlight(idx);
        setLastOp({ type: "delete", key, idx });
        setSearchResult(null);
        setKeyInput("");
        setTimeout(() => setHighlight(null), 1200);
    };

    const reset = () => {
        setTable(Array.from({ length: TABLE_SIZE }, () => []));
        setLastOp(null); setHighlight(null); setSearchResult(null); setKeyInput("");
    };

    const loadDemo = () => {
        reset();
        const keys = ["apple", "banana", "cat", "dog", "ant", "bat", "cow"];
        const newTable = Array.from({ length: TABLE_SIZE }, () => []);
        keys.forEach(k => {
            const idx = simpleHash(k, TABLE_SIZE);
            if (!newTable[idx].includes(k)) newTable[idx].push(k);
        });
        setTable(newTable);
        setLastOp({ type: "demo", key: "", idx: -1 });
    };

    return (
        <Card>
            <CardTitle>Separate Chaining — Interactive Visualizer</CardTitle>
            <p className="text-slate-400 text-sm mb-4 leading-6">
                Table size = {TABLE_SIZE}. Each bucket holds a linked list of keys that hash to the same index.
                Hash function: sum of ASCII values % {TABLE_SIZE}.
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
                <input
                    value={keyInput}
                    onChange={e => setKeyInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && insert()}
                    className="w-full sm:w-auto bg-slate-950 border border-slate-600 text-slate-200 text-[10px] sm:text-sm rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 font-mono flex-1 min-w-0"
                    placeholder="Enter key (e.g. apple)"
                />
                <button onClick={insert} className="bg-green-500 hover:bg-green-400 text-black px-4 py-2 rounded-xl font-bold text-sm transition-all">Insert</button>
                <button onClick={search} className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-xl font-bold text-sm transition-all">Search</button>
                <button onClick={remove} className="bg-red-500/80 hover:bg-red-400 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all">Delete</button>
                <button onClick={loadDemo} className="bg-purple-500 hover:bg-purple-400 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all">Load Demo</button>
                <button onClick={reset} className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all">Reset</button>
            </div>

            {/* Table visual */}
            <div className="space-y-2 mb-4">
                {table.map((bucket, i) => (
                    <div key={i} className="flex items-center gap-2">
                        {/* Index box */}
                        <div className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center shrink-0 transition-all ${
                            highlight === i ? "bg-cyan-500 border-cyan-400" : "bg-slate-800 border-slate-600"}`}>
                            <span className={`font-mono font-bold text-sm ${highlight === i ? "text-black" : "text-slate-400"}`}>{i}</span>
                        </div>
                        {/* Arrow */}
                        <span className="text-slate-600 font-mono text-sm shrink-0">→</span>
                        {/* Chain */}
                        <div className="flex items-center gap-1 flex-wrap">
                            {bucket.length === 0 ? (
                                <span className="text-slate-700 font-mono text-xs italic">NULL</span>
                            ) : (
                                bucket.map((key, j) => (
                                    <div key={j} className="flex items-center gap-1">
                                        <span className={`font-mono text-sm px-3 py-1 rounded-lg border transition-all ${
                                            highlight === i && lastOp?.key === key
                                                ? "bg-cyan-500/30 border-cyan-400 text-cyan-300"
                                                : "bg-slate-700 border-slate-500 text-slate-200"}`}>
                                            {key}
                                        </span>
                                        {j < bucket.length - 1 && <span className="text-slate-600 text-xs">→</span>}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Status */}
            {lastOp && (
                <div className={`rounded-xl p-3 text-sm font-mono border ${
                    searchResult
                        ? searchResult.found ? "bg-green-500/10 border-green-500 text-green-300" : "bg-red-500/10 border-red-500 text-red-300"
                        : "bg-slate-950 border-slate-700 text-cyan-300"}`}>
                    {lastOp.type === "insert"  && `Inserted "${lastOp.key}" → bucket [${lastOp.idx}]`}
                    {lastOp.type === "delete"  && `Deleted "${lastOp.key}" from bucket [${lastOp.idx}]`}
                    {lastOp.type === "demo"    && `Demo loaded — 7 keys inserted. Notice collisions in some buckets!`}
                    {lastOp.type === "search"  && searchResult && (
                        searchResult.found
                            ? `✓ Found "${searchResult.key}" in bucket [${searchResult.idx}]`
                            : `✗ "${searchResult.key}" not found (bucket [${searchResult.idx}] checked)`
                    )}
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Open Addressing Visualizer
   Supports: Linear, Quadratic, Double Hashing
───────────────────────────────────────── */

const DELETED = "__DELETED__";

function OpenAddressingVisualizer() {
    const TABLE_SIZE = 11;
    const [table, setTable] = useState(Array(TABLE_SIZE).fill(null));
    const [probeType, setProbeType] = useState("linear");
    const [keyInput, setKeyInput] = useState("");
    const [probeSeq, setProbeSeq] = useState([]);
    const [lastOp, setLastOp] = useState(null);
    const [searchResult, setSearchResult] = useState(null);

    const h1 = key => simpleHash(key, TABLE_SIZE);
    const h2 = key => 7 - (simpleHash(key, TABLE_SIZE) % 7);  // for double hashing

    const getProbeIndex = (key, i) => {
        const base = h1(key);
        if (probeType === "linear")    return (base + i) % TABLE_SIZE;
        if (probeType === "quadratic") return (base + i * i) % TABLE_SIZE;
        if (probeType === "double")    return (base + i * h2(key)) % TABLE_SIZE;
        return base;
    };

    const insert = () => {
        const key = keyInput.trim();
        if (!key) return;
        const tbl = [...table];
        const seq = [];
        for (let i = 0; i < TABLE_SIZE; i++) {
            const idx = getProbeIndex(key, i);
            seq.push(idx);
            if (tbl[idx] === null || tbl[idx] === DELETED) {
                tbl[idx] = key;
                setTable(tbl);
                setProbeSeq(seq);
                setLastOp({ type: "insert", key, idx, probes: seq.length });
                setSearchResult(null);
                setKeyInput("");
                return;
            }
            if (tbl[idx] === key) {
                setProbeSeq(seq);
                setLastOp({ type: "duplicate", key, idx: seq[0], probes: seq.length });
                setKeyInput("");
                return;
            }
        }
        setProbeSeq(seq);
        setLastOp({ type: "full", key, idx: -1, probes: TABLE_SIZE });
    };

    const search = () => {
        const key = keyInput.trim();
        if (!key) return;
        const seq = [];
        for (let i = 0; i < TABLE_SIZE; i++) {
            const idx = getProbeIndex(key, i);
            seq.push(idx);
            if (table[idx] === null) { setProbeSeq(seq); setSearchResult({ found: false, key, probes: seq.length }); setLastOp({ type: "search", key }); return; }
            if (table[idx] === key)  { setProbeSeq(seq); setSearchResult({ found: true,  key, idx, probes: seq.length }); setLastOp({ type: "search", key }); return; }
        }
        setProbeSeq(seq);
        setSearchResult({ found: false, key, probes: TABLE_SIZE });
        setLastOp({ type: "search", key });
    };

    const remove = () => {
        const key = keyInput.trim();
        if (!key) return;
        const tbl = [...table];
        const seq = [];
        for (let i = 0; i < TABLE_SIZE; i++) {
            const idx = getProbeIndex(key, i);
            seq.push(idx);
            if (tbl[idx] === null) break;
            if (tbl[idx] === key) {
                tbl[idx] = DELETED;
                setTable(tbl);
                setProbeSeq(seq);
                setLastOp({ type: "delete", key, idx, probes: seq.length });
                setSearchResult(null);
                setKeyInput("");
                return;
            }
        }
        setProbeSeq(seq);
        setLastOp({ type: "not-found", key, idx: -1, probes: seq.length });
    };

    const reset = () => {
        setTable(Array(TABLE_SIZE).fill(null));
        setProbeSeq([]); setLastOp(null); setSearchResult(null); setKeyInput("");
    };

    const loadDemo = () => {
        const keys = ["cat", "dog", "rat", "bat", "ant", "fox"];
        const tbl = Array(TABLE_SIZE).fill(null);
        const seqs = [];
        keys.forEach(key => {
            for (let i = 0; i < TABLE_SIZE; i++) {
                const base = simpleHash(key, TABLE_SIZE);
                let idx;
                if (probeType === "linear")    idx = (base + i) % TABLE_SIZE;
                else if (probeType === "quadratic") idx = (base + i * i) % TABLE_SIZE;
                else idx = (base + i * (7 - (simpleHash(key, TABLE_SIZE) % 7))) % TABLE_SIZE;
                if (tbl[idx] === null) { tbl[idx] = key; break; }
            }
        });
        setTable(tbl); setProbeSeq([]); setLastOp({ type: "demo" }); setSearchResult(null);
    };

    return (
        <Card>
            <CardTitle>Open Addressing — Interactive Visualizer</CardTitle>
            <p className="text-slate-400 text-sm mb-4 leading-6">
                Table size = {TABLE_SIZE}. When a collision occurs the probe sequence finds the next open slot.
                <span className="text-yellow-400"> Gray</span> = empty, <span className="text-red-400">Red</span> = tombstone (deleted),
                <span className="text-cyan-400"> Cyan</span> = probed, <span className="text-green-400"> Green</span> = inserted/found.
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
                {["linear", "quadratic", "double"].map(t => (
                    <button key={t} onClick={() => { setProbeType(t); reset(); }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${probeType === t ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        {t === "linear" ? "Linear Probing" : t === "quadratic" ? "Quadratic Probing" : "Double Hashing"}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-1.5 sm:gap-2 mb-5">
                <input
                    value={keyInput}
                    onChange={e => setKeyInput(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && insert()}
                    className="col-span-3 w-full sm:w-auto bg-slate-950 border border-slate-600 text-slate-200 text-[10px] sm:text-sm rounded-lg sm:rounded-xl px-3 sm:px-4 py-2 font-mono flex-1 min-w-0"
                    placeholder="Enter key (e.g. cat)"
                />
                <button onClick={insert}   className="bg-green-500 hover:bg-green-400 text-black px-4 py-2 rounded-xl font-bold text-sm transition-all">Insert</button>
                <button onClick={search}   className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-xl font-bold text-sm transition-all">Search</button>
                <button onClick={remove}   className="bg-red-500/80 hover:bg-red-400 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all">Delete</button>
                <button onClick={loadDemo} className="bg-purple-500 hover:bg-purple-400 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all">Load Demo</button>
                <button onClick={reset}    className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all">Reset</button>
            </div>

            {/* Table grid */}
            <div className="grid grid-cols-11 gap-[2px] sm:gap-1.5 mb-4 min-w-0">
                {table.map((val, i) => {
                    const isProbed  = probeSeq.includes(i);
                    const isLast    = probeSeq[probeSeq.length - 1] === i && val && val !== DELETED;
                    const isDeleted = val === DELETED;
                    return (
                        <div key={i}
                            className={`min-w-0 rounded sm:rounded-xl border sm:border-2 p-0 sm:p-1 flex flex-col items-center justify-center min-h-[38px] sm:min-h-[56px] transition-all ${
                                isDeleted ? "bg-red-500/10 border-red-500" :
                                isLast    ? "bg-green-500/20 border-green-500 scale-105" :
                                isProbed  ? "bg-cyan-500/15 border-cyan-500" :
                                val       ? "bg-slate-700 border-slate-500" :
                                            "bg-slate-800/50 border-slate-700"}`}>
                            <span className="text-slate-500 font-mono text-[6px] min-[380px]:text-[7px] sm:text-[10px]">[{i}]</span>
                            <span className={`font-mono font-bold text-[6px] min-[380px]:text-[7px] sm:text-[10px] text-center break-all leading-[8px] sm:leading-3 mt-0.5 ${
                                isDeleted ? "text-red-400" :
                                isLast    ? "text-green-300" :
                                isProbed  ? "text-cyan-300" :
                                val       ? "text-slate-200" : "text-slate-700"}`}>
                                {isDeleted ? "DEL" : val || "·"}
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* Probe sequence display */}
            {probeSeq.length > 0 && (
                <div className="bg-slate-950 border border-slate-700 rounded-xl p-3 mb-3">
                    <p className="text-xs text-slate-500 mb-1">Probe sequence:</p>
                    <div className="flex flex-wrap gap-1.5">
                        {probeSeq.map((idx, i) => (
                            <span key={i} className={`font-mono text-xs px-2 py-1 rounded border ${
                                i === probeSeq.length - 1
                                    ? "bg-green-500/20 border-green-500 text-green-300"
                                    : "bg-slate-800 border-slate-600 text-slate-400"}`}>
                                [{idx}]
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Status */}
            {lastOp && (
                <div className={`rounded-xl p-3 text-sm font-mono border ${
                    searchResult
                        ? searchResult.found ? "bg-green-500/10 border-green-500 text-green-300" : "bg-red-500/10 border-red-500 text-red-300"
                        : "bg-slate-950 border-slate-700 text-cyan-300"}`}>
                    {lastOp.type === "insert"    && `Inserted "${lastOp.key}" at slot [${lastOp.idx}] after ${lastOp.probes} probe(s)`}
                    {lastOp.type === "duplicate" && `"${lastOp.key}" already exists — skipped`}
                    {lastOp.type === "full"      && `Table full! Could not insert "${lastOp.key}"`}
                    {lastOp.type === "delete"    && `Deleted "${lastOp.key}" from [${lastOp.idx}] — marked as tombstone (DEL)`}
                    {lastOp.type === "not-found" && `"${lastOp.key}" not found`}
                    {lastOp.type === "demo"      && `Demo loaded with ${probeType} probing`}
                    {lastOp.type === "search"    && searchResult && (
                        searchResult.found
                            ? `✓ Found "${searchResult.key}" at [${searchResult.idx}] after ${searchResult.probes} probe(s)`
                            : `✗ "${searchResult.key}" not found after ${searchResult.probes} probe(s)`
                    )}
                </div>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Load Factor Visualizer
───────────────────────────────────────── */

function LoadFactorVisualizer() {
    const sizes = [7, 11, 13, 17, 23];
    const [tableSize, setTableSize] = useState(11);
    const [filled, setFilled] = useState(0);
    const lf = filled / tableSize;
    const lfColor = lf < 0.5 ? "text-green-400" : lf < 0.7 ? "text-yellow-400" : "text-red-400";
    const barColor = lf < 0.5 ? "bg-green-500" : lf < 0.7 ? "bg-yellow-500" : "bg-red-500";

    return (
        <Card>
            <CardTitle>Load Factor — Interactive Calculator</CardTitle>
            <p className="text-slate-400 text-sm mb-4 leading-6">
                Load Factor α = n / m, where n = number of keys stored, m = table size.
                Most implementations resize (rehash) when α exceeds 0.7–0.75.
            </p>

            <div className="flex flex-wrap gap-4 mb-5 items-end">
                <div>
                    <p className="text-slate-400 text-[9px] sm:text-xs mb-1">Table Size (m)</p>
                    <div className="flex gap-2">
                        {sizes.map(s => (
                            <button key={s} onClick={() => { setTableSize(s); setFilled(Math.min(filled, s)); }}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${tableSize === s ? "bg-cyan-500 text-black" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                                {s}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex-1 min-w-[180px]">
                    <p className="text-slate-400 text-[9px] sm:text-xs mb-1">Keys Stored (n) = {filled}</p>
                    <input type="range" min={0} max={tableSize} value={filled}
                        onChange={e => setFilled(Number(e.target.value))}
                        className="w-full accent-cyan-500" />
                </div>
            </div>

            {/* Load factor bar */}
            <div className="bg-slate-950 rounded-xl p-4 mb-4">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>0</span>
                    <span className="text-green-400">0.5 ← Good</span>
                    <span className="text-yellow-400">0.75 ← Resize!</span>
                    <span>1.0</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-6 relative overflow-hidden">
                    <div className={`h-6 rounded-full transition-all duration-300 ${barColor}`}
                        style={{ width: `${Math.min(lf * 100, 100)}%` }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-mono font-bold text-sm text-white drop-shadow">
                            α = {lf.toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
                {[
                    { range: "α < 0.5",       status: "Excellent",          color: "text-green-400", desc: "Very few collisions, fast operations. Table may be over-allocated." },
                    { range: "0.5 ≤ α < 0.75", status: "Good",               color: "text-yellow-400", desc: "Balanced trade-off between memory and performance. Typical target zone." },
                    { range: "α ≥ 0.75",       status: "Rehash Needed!",     color: "text-red-400",   desc: "Too many collisions degrade O(1) to O(n). Resize the table now." },
                ].map(({ range, status, color, desc }) => (
                    <div key={range} className="bg-slate-800 rounded-xl p-3">
                        <p className="font-mono text-xs text-slate-400 mb-1">{range}</p>
                        <p className={`font-bold text-sm mb-1 ${color}`}>{status}</p>
                        <p className="text-slate-500 text-xs leading-5">{desc}</p>
                    </div>
                ))}
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */

const questions = [
    {
        question: "What is the purpose of a hash function?",
        options: [
            "To sort data in ascending order",
            "To map a key of arbitrary size to a fixed-size index within a table",
            "To encrypt data for secure storage",
            "To balance a binary search tree",
        ],
        answer: "To map a key of arbitrary size to a fixed-size index within a table",
        explanation: "A hash function takes a key (string, integer, object, etc.) and computes an integer index into the hash table's array. The goal is to distribute keys uniformly to minimize collisions.",
    },
    {
        question: "What is the average-case time complexity of search, insert, and delete in a well-implemented hash table?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
        answer: "O(1)",
        explanation: "A good hash function distributes keys uniformly, giving O(1) average-case for all three operations. The worst case (all keys collide) degrades to O(n), but this is extremely rare with a good hash function.",
    },
    {
        question: "What is a 'collision' in hashing?",
        options: [
            "When the hash table runs out of memory",
            "When two different keys produce the same hash index",
            "When a key is deleted from the table",
            "When the hash function returns a negative number",
        ],
        answer: "When two different keys produce the same hash index",
        explanation: "A collision occurs when hash(key1) == hash(key2) even though key1 ≠ key2. Since the number of possible keys is usually far greater than the table size, collisions are inevitable (Pigeonhole Principle) and must be handled.",
    },
    {
        question: "What is 'Separate Chaining' as a collision resolution technique?",
        options: [
            "Each table slot stores a pointer to a linked list of all keys that hash to that index",
            "The key is rehashed with a second hash function when a collision occurs",
            "The table is doubled in size upon every insertion",
            "Collisions are resolved by sorting all keys",
        ],
        answer: "Each table slot stores a pointer to a linked list of all keys that hash to that index",
        explanation: "In Separate Chaining, every table slot maintains a linked list (or other secondary structure). All keys that hash to the same index are stored in that list. This handles unlimited collisions but requires extra memory for pointers.",
    },
    {
        question: "What is 'Open Addressing' as a collision resolution strategy?",
        options: [
            "All collisions are stored in a separate overflow table",
            "When a collision occurs, the algorithm probes other slots in the SAME table until an empty one is found",
            "The table grows dynamically on every collision",
            "A second hash function maps colliding keys to a different table",
        ],
        answer: "When a collision occurs, the algorithm probes other slots in the SAME table until an empty one is found",
        explanation: "In Open Addressing, all keys are stored within the table itself — no external lists. On collision, a probing sequence (linear, quadratic, double hashing) is followed until an empty slot is found. This avoids pointer overhead but requires the load factor to stay well below 1.",
    },
    {
        question: "What is 'Linear Probing'?",
        options: [
            "probe(i) = (h(key) + i²) % m",
            "probe(i) = (h(key) + i) % m  — check the next slot sequentially",
            "probe(i) = (h(key) + i * h2(key)) % m",
            "probe(i) = h(key) / i % m",
        ],
        answer: "probe(i) = (h(key) + i) % m  — check the next slot sequentially",
        explanation: "Linear Probing checks slots h, h+1, h+2, ... (wrapping around) until an empty slot is found. It's simple and cache-friendly, but suffers from primary clustering — long runs of filled slots form and slow down operations.",
    },
    {
        question: "What is the main disadvantage of Linear Probing?",
        options: [
            "It requires a second hash function",
            "It cannot handle deletions at all",
            "Primary clustering — filled slots group together, making probing increasingly slow",
            "It uses twice as much memory as chaining",
        ],
        answer: "Primary clustering — filled slots group together, making probing increasingly slow",
        explanation: "When many keys hash to nearby indices, linear probing fills contiguous runs of slots. This makes future insertions and searches probe longer and longer sequences. Quadratic probing and double hashing reduce clustering.",
    },
    {
        question: "What is 'Quadratic Probing'?",
        options: [
            "probe(i) = (h(key) + i) % m",
            "probe(i) = (h(key) + i²) % m  — probe offsets grow quadratically",
            "probe(i) = (h(key) × i) % m",
            "probe(i) = (h1(key) + i × h2(key)) % m",
        ],
        answer: "probe(i) = (h(key) + i²) % m  — probe offsets grow quadratically",
        explanation: "Quadratic Probing uses offsets 0, 1, 4, 9, 16, ... (i²) to spread probes further apart, reducing primary clustering. It can suffer from secondary clustering (different keys sharing the same probe sequence if they hash to the same initial index).",
    },
    {
        question: "What is 'Double Hashing'?",
        options: [
            "Hashing the table twice for error checking",
            "Using two separate hash tables",
            "probe(i) = (h1(key) + i × h2(key)) % m — step size is key-dependent",
            "Chaining with a second array instead of linked lists",
        ],
        answer: "probe(i) = (h1(key) + i × h2(key)) % m — step size is key-dependent",
        explanation: "Double Hashing uses a second hash function h2(key) to determine the step size for probing. Since each key gets its own unique step size, both primary and secondary clustering are eliminated — it's the best open-addressing method in practice.",
    },
    {
        question: "What is the 'Load Factor' (α) of a hash table?",
        options: [
            "The number of collisions divided by the table size",
            "α = n / m, where n is the number of stored keys and m is the table size",
            "The ratio of empty slots to total slots",
            "The average chain length minus 1",
        ],
        answer: "α = n / m, where n is the number of stored keys and m is the table size",
        explanation: "Load factor α = n/m measures how full the table is. For separate chaining, α can exceed 1 (chains grow longer). For open addressing, α must stay below 1 (can't have more keys than slots). Typical resize threshold is α ≈ 0.7–0.75.",
    },
    {
        question: "Why is the table size chosen as a prime number in many hash table implementations?",
        options: [
            "Prime numbers use less memory",
            "To ensure h(key) % m distributes keys more uniformly and avoids clustering patterns",
            "Primes are required for the mod operation to work",
            "It speeds up the hash function computation",
        ],
        answer: "To ensure h(key) % m distributes keys more uniformly and avoids clustering patterns",
        explanation: "When m is a power of 2 or has many small factors, keys with common patterns (multiples of 2, 4, etc.) tend to cluster in the same slots. Prime table sizes reduce this problem by having no small common factors with typical key distributions.",
    },
    {
        question: "What is a 'Tombstone' (also called a lazy deletion marker) in open addressing?",
        options: [
            "A special key indicating the slot was never used",
            "A marker placed in a deleted slot so probing sequences for other keys aren't broken",
            "A backup copy of deleted data",
            "A sentinel node at the end of a chain",
        ],
        answer: "A marker placed in a deleted slot so probing sequences for other keys aren't broken",
        explanation: "In open addressing, simply nulling a deleted slot would cause searches to stop prematurely (incorrectly reporting a key as absent). A tombstone ('DELETED') marks the slot as deleted but keeps the probe chain intact — future searches skip over it, future insertions can reuse it.",
    },
    {
        question: "What is 'Rehashing'?",
        options: [
            "Changing the hash function after a security breach",
            "When the load factor exceeds a threshold, allocating a larger table and reinserting all existing keys",
            "Sorting all keys in the hash table",
            "Combining two hash tables into one",
        ],
        answer: "When the load factor exceeds a threshold, allocating a larger table and reinserting all existing keys",
        explanation: "Rehashing (resize + reinsert) is triggered when α exceeds ~0.7–0.75. The table size is typically doubled (then rounded to the next prime). All existing keys must be re-inserted since their new index = hash(key) % new_size, which differs from the old index.",
    },
    {
        question: "What is the amortized time complexity of insertion into a dynamic hash table that rehashes?",
        options: ["O(n) per insert", "O(log n) per insert", "O(1) amortized per insert", "O(n²) total"],
        answer: "O(1) amortized per insert",
        explanation: "Individual inserts are O(1) except during rehash (O(n)). But since the table doubles each time, a rehash at size n followed by n more inserts means O(n) cost spread over n operations = O(1) amortized per insert, same logic as dynamic arrays.",
    },
    {
        question: "What does it mean for a hash function to be 'uniform'?",
        options: [
            "All keys produce the same hash value",
            "Each possible table index is equally likely to be the output for a random key",
            "The hash function runs in O(1) time",
            "The hash function never produces collisions",
        ],
        answer: "Each possible table index is equally likely to be the output for a random key",
        explanation: "A uniform hash function distributes keys evenly across all buckets. This minimizes expected collision rates and keeps chains short / probing sequences short, maintaining O(1) average performance.",
    },
    {
        question: "In Separate Chaining, what is the expected length of a chain when load factor α = 1?",
        options: ["0", "log n", "1", "n"],
        answer: "1",
        explanation: "With α = n/m = 1 (equal keys and slots) and a uniform hash, each bucket receives exactly 1 key on average. So the expected chain length = α = 1. Search time is O(1 + α) = O(1).",
    },
    {
        question: "Which collision resolution method requires a load factor strictly less than 1?",
        options: [
            "Separate Chaining",
            "Open Addressing (all variants)",
            "Both Chaining and Open Addressing",
            "Neither — both work at any load factor",
        ],
        answer: "Open Addressing (all variants)",
        explanation: "In Open Addressing, every key is stored in the table itself. If n = m (α = 1), the table is completely full and no new key can be inserted. Separate Chaining can theoretically store arbitrarily many keys per bucket since chains grow externally.",
    },
    {
        question: "What is the worst-case time complexity for search in a hash table?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(n)",
        explanation: "The worst case occurs when all n keys hash to the same index (perfect adversarial collision). In chaining this degrades to traversing a single chain of n nodes; in open addressing it means probing n slots. This is O(n) — though extremely rare with a good hash function.",
    },
    {
        question: "What property of a hash function means it must always produce the same output for the same input?",
        options: ["Uniformity", "Determinism", "Invertibility", "Collision-resistance"],
        answer: "Determinism",
        explanation: "A hash function must be deterministic: hash(key) must always return the same index for the same key. Non-deterministic functions would make retrieval impossible since the stored index and the query index would differ.",
    },
    {
        question: "The 'Birthday Paradox' is relevant to hashing because:",
        options: [
            "Hash tables work best for birthday-related data",
            "Collisions occur far sooner than intuition suggests — even with a table of size m, collisions appear after about √m insertions",
            "The best hash functions use birthday arithmetic",
            "It proves that hash tables always degrade to O(n)",
        ],
        answer: "Collisions occur far sooner than intuition suggests — even with a table of size m, collisions appear after about √m insertions",
        explanation: "By the Birthday Paradox, the expected number of insertions before the first collision in a table of size m is approximately √(πm/2) ≈ √m. For m=365 days, it's ~23 people. This underscores why good collision handling is always required, not optional.",
    },
    {
        question: "What is 'Cuckoo Hashing'?",
        options: [
            "A hash function inspired by bird sounds",
            "A scheme using two hash functions where every key has exactly two candidate slots; on collision the existing key is 'evicted' to its alternative slot",
            "Chaining where each chain grows in both directions",
            "A hash table that stores keys externally on disk",
        ],
        answer: "A scheme using two hash functions where every key has exactly two candidate slots; on collision the existing key is 'evicted' to its alternative slot",
        explanation: "Cuckoo Hashing uses h1 and h2; every key lives in slot h1(key) or h2(key). On collision, the displaced key is kicked to its other slot (like a cuckoo bird), possibly triggering a chain of evictions. It guarantees O(1) worst-case lookup.",
    },
    {
        question: "What is a 'Perfect Hash Function'?",
        options: [
            "A hash function that always runs in O(1)",
            "A function that maps a static set of n keys to exactly n distinct indices with zero collisions",
            "A hash function that never needs to be changed",
            "A cryptographically secure hash function",
        ],
        answer: "A function that maps a static set of n keys to exactly n distinct indices with zero collisions",
        explanation: "A perfect hash function produces zero collisions for a known static set of keys, giving guaranteed O(1) lookup. It's possible only when the key set is fixed and known in advance. GPerfHash and FKS hashing are common implementations.",
    },
    {
        question: "Why is using user data (like the key's value directly) as the hash function a bad idea?",
        options: [
            "It is always the best approach",
            "It can create exploitable patterns — adversaries can craft keys that all hash to the same bucket, causing DoS via hash flooding",
            "User data cannot be converted to integers",
            "It produces hash values that are too large",
        ],
        answer: "It can create exploitable patterns — adversaries can craft keys that all hash to the same bucket, causing DoS via hash flooding",
        explanation: "Hash flooding attacks craft many keys that all map to the same bucket, degrading performance to O(n) per operation. Modern languages (Python, Java, Ruby) use randomized or salted hash seeds (hash randomization) to prevent this.",
    },
    {
        question: "How does C++ std::unordered_map differ from std::map?",
        options: [
            "unordered_map is sorted, map is not",
            "unordered_map uses hashing → O(1) avg operations; map uses a Red-Black Tree → O(log n) all operations",
            "map allows duplicate keys, unordered_map does not",
            "unordered_map can only store integers",
        ],
        answer: "unordered_map uses hashing → O(1) avg operations; map uses a Red-Black Tree → O(log n) all operations",
        explanation: "std::map maintains sorted order via a balanced BST (Red-Black Tree) — O(log n) operations, supports ordered traversal. std::unordered_map uses a hash table — O(1) average operations, no ordering, keys must be hashable.",
    },
    {
        question: "What is the primary advantage of Separate Chaining over Open Addressing?",
        options: [
            "It uses less memory overall",
            "The load factor can exceed 1 and performance degrades more gracefully as α grows",
            "It never produces collisions",
            "It is faster when the table is almost full",
        ],
        answer: "The load factor can exceed 1 and performance degrades more gracefully as α grows",
        explanation: "Chaining chains grow linearly with α — even at α = 2 or α = 3, average chain length is 2 or 3 (O(1) still). Open addressing requires α < 1 and performance degrades sharply as α approaches 1 due to clustering.",
    },
    {
        question: "What is the primary advantage of Open Addressing over Separate Chaining?",
        options: [
            "Open addressing is always faster regardless of load factor",
            "No dynamic memory allocation for pointers/nodes — better cache locality and lower memory overhead",
            "Open addressing handles higher load factors",
            "Open addressing has O(1) worst-case guarantee",
        ],
        answer: "No dynamic memory allocation for pointers/nodes — better cache locality and lower memory overhead",
        explanation: "Open addressing stores everything in a contiguous array — no pointer chasing, excellent cache performance. Chaining allocates individual linked list nodes on the heap, causing pointer indirection and poor cache utilization.",
    },
    {
        question: "If a hash table of size 10 stores 7 keys, what is its load factor?",
        options: ["0.3", "0.7", "7.0", "1.7"],
        answer: "0.7",
        explanation: "Load factor α = n / m = 7 / 10 = 0.7. This is right at the typical resize threshold — many implementations would trigger rehashing here (or just above) to keep performance at O(1).",
    },
    {
        question: "What happens to all existing keys when a hash table is rehashed (resized)?",
        options: [
            "They retain their original indices from the old table",
            "They are all deleted and must be re-inserted by the user",
            "All existing keys are re-inserted into the new table using hash(key) % new_size as their new index",
            "They are moved to an overflow buffer",
        ],
        answer: "All existing keys are re-inserted into the new table using hash(key) % new_size as their new index",
        explanation: "Since the table size changes, all indices change (index = hash(key) % size depends on size). Every key must be re-hashed with the new size. This is O(n) work but is amortized over many future insertions.",
    },
    {
        question: "What is 'Universal Hashing'?",
        options: [
            "A hash function that works for all data types simultaneously",
            "Randomly selecting a hash function from a family at runtime, so no adversary can predict which keys collide",
            "The same as a cryptographic hash function",
            "Hashing with a table size equal to the universe of all possible keys",
        ],
        answer: "Randomly selecting a hash function from a family at runtime, so no adversary can predict which keys collide",
        explanation: "Universal hashing selects h randomly from a family of hash functions at program start. This guarantees that for any fixed set of keys, the expected number of collisions is minimal — no adversary can exploit patterns because they don't know which function was chosen.",
    },
    {
        question: "Which data structure does Java's HashMap use for chaining when a bucket's chain exceeds 8 elements?",
        options: [
            "A Stack",
            "A Red-Black Tree (TreeMap) instead of a Linked List",
            "A secondary hash table",
            "A sorted array",
        ],
        answer: "A Red-Black Tree (TreeMap) instead of a Linked List",
        explanation: "Since Java 8, when a bucket's linked list grows beyond 8 nodes, Java automatically converts it to a Red-Black Tree. This gives O(log n) worst-case per bucket instead of O(n), protecting against hash flooding attacks.",
    },
    {
        question: "In the context of hashing, what does 'hash flooding' or 'hash DoS' mean?",
        options: [
            "Filling a hash table until it runs out of memory",
            "An attack where an adversary crafts input keys that all hash to the same bucket, degrading performance to O(n)",
            "A distributed denial-of-service attack on a web server's database",
            "Overwriting the hash function with malicious code",
        ],
        answer: "An attack where an adversary crafts input keys that all hash to the same bucket, degrading performance to O(n)",
        explanation: "Hash flooding exploits predictable hash functions by submitting many keys that all collide in one bucket — turning O(1) operations into O(n). Mitigations include randomized hash seeds (Python's PYTHONHASHSEED, Java's hashCode randomization) and tree-based bucket overflow (Java 8+).",
    },
];

function Quiz() {
    const [current, setCurrent] = useState(0);
    const [score, setScore]     = useState(0);
    const [selected, setSelected] = useState(null);
    const [done, setDone]       = useState(false);

    const q = questions[current];
    const choose = (opt) => {
        if (selected) return;
        setSelected(opt);
        if (opt === q.answer) setScore(s => s + 1);
    };
    const next = () => {
        setSelected(null);
        if (current + 1 < questions.length) setCurrent(c => c + 1);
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
                <span className="text-slate-400 text-sm whitespace-nowrap">{current + 1} / {questions.length}</span>
            </div>
            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">Question {current + 1}</p>
            <h3 className="text-xl text-white mb-6 leading-8">{q.question}</h3>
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
                            className={`p-4 rounded-xl text-left transition-all text-sm font-medium ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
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

function Hashing() {
    return (
        <div className="bg-slate-950 min-h-screen text-white">
            <Navbar />
            <div className="w-full max-w-none min-w-0 overflow-x-hidden px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-7 sm:mb-10 lg:mb-14">
                    <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">Data Structures</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-6">Hashing</h1>
                    <p className="text-sm sm:text-base lg:text-xl text-slate-300 leading-6 sm:leading-7 lg:leading-9 max-w-3xl">
                        Hashing maps keys to array indices via a <span className="text-cyan-400 font-semibold">hash function</span>,
                        enabling <span className="text-cyan-400 font-semibold">O(1) average-case</span> search, insert, and delete.
                        It powers <span className="text-cyan-400 font-semibold">hash tables</span>,
                        <span className="text-cyan-400 font-semibold"> dictionaries</span>,
                        <span className="text-cyan-400 font-semibold"> sets</span>, caches, and is the backbone of
                        every modern programming language's built-in map type.
                    </p>
                </div>

                {/* OVERVIEW */}
                <Section id="overview">
                    <SectionTitle>Hashing — At a Glance</SectionTitle>
                    <ComplexityBar
                        search="O(1)"
                        insert="O(1)"
                        remove="O(1)"
                        space="O(n) — array of m buckets + n stored keys"
                    />

                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">🔑 Core Concepts</h3>
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5">
                                <li><span className="text-cyan-400 font-semibold">Hash Function</span> — maps key → integer index in [0, m)</li>
                                <li><span className="text-cyan-400 font-semibold">Hash Table</span> — array of m buckets/slots indexed by hash values</li>
                                <li><span className="text-cyan-400 font-semibold">Collision</span> — two distinct keys produce the same hash index</li>
                                <li><span className="text-cyan-400 font-semibold">Load Factor α</span> — n/m; ratio of keys to table size</li>
                                <li><span className="text-cyan-400 font-semibold">Chaining</span> — collision resolution via linked lists per bucket</li>
                                <li><span className="text-cyan-400 font-semibold">Open Addressing</span> — probe alternative slots within the same array</li>
                                <li><span className="text-cyan-400 font-semibold">Rehashing</span> — resize + reinsert when load factor exceeds threshold</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">📐 How Hashing Works</h3>
                            <div className="bg-slate-950 p-4 rounded-xl text-sm font-mono text-slate-300 leading-7">
                                <p className="text-cyan-400">Key → Hash Function → Index</p>
                                <p className="mt-2">hash("apple") = 530 % 11 = <span className="text-green-400">3</span></p>
                                <p>hash("banana") = 609 % 11 = <span className="text-green-400">4</span></p>
                                <p>hash("cat")   = 312 % 11 = <span className="text-yellow-400">3</span>  ← collision!</p>
                                <p className="text-slate-500 mt-3">[0]  →  NULL</p>
                                <p className="text-slate-500">[3]  →  "apple" → "cat"  (chaining)</p>
                                <p className="text-slate-500">[4]  →  "banana"</p>
                            </div>
                        </div>
                    </div>
                </Section>

                {/* HASH FUNCTION VISUALIZER */}
                <Section id="hashfn">
                    <SectionTitle>Hash Functions — Try It Yourself</SectionTitle>
                    <p className="text-[10px] sm:text-sm lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Enter any key and see exactly how three different hash functions compute its bucket index.
                        Compare how the same key maps differently across functions.
                    </p>
                    <HashFunctionVisualizer />

                    <Card>
                        <CardTitle>Common Hash Functions</CardTitle>
                        <div className="mb-4 min-w-0">
                            <table className="w-full table-fixed border-collapse border border-slate-700 text-[5px] min-[380px]:text-[6px] sm:text-xs lg:text-sm">
                                <thead>
                                    <tr className="bg-slate-900">
                                        {["Name", "Formula", "Pros", "Cons"].map(h => (
                                            <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400 text-left break-words">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["Division Method",  "h(k) = k % m",              "Simple, fast",                     "Bad if m has small factors; use prime m"],
                                        ["Multiplication",   "h(k) = ⌊m(kA mod 1)⌋",       "Works for any m, A≈0.6180",         "Slightly slower, less intuitive"],
                                        ["Polynomial Roll.", "h = Σ(ci × p^i) % m",        "Excellent for strings, low collision","Overflow risk without careful modular arith."],
                                        ["DJB2",             "hash = hash*33 + c",          "Fast, well-distributed for strings", "Not cryptographic; predictable"],
                                        ["FNV-1a",           "hash ^= byte; hash *= prime", "Excellent avalanche effect",        "Not cryptographic"],
                                        ["MurmurHash3",      "mixing + finalizer",          "Very fast, great distribution",     "Complex implementation"],
                                    ].map(([name, formula, pros, cons], i) => (
                                        <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                            <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-white font-semibold break-words">{name}</td>
                                            <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-green-400 font-mono text-[6px] sm:text-[10px] lg:text-xs break-all">{formula}</td>
                                            <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-slate-300 text-[6px] sm:text-[10px] lg:text-xs break-words">{pros}</td>
                                            <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-yellow-400 text-[6px] sm:text-[10px] lg:text-xs break-words">{cons}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    <Card>
                        <CardTitle>Hash Function Implementation — C &amp; C++</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`// ── Division Method (for integer keys) ──
int hashInt(int key, int m) {
    return ((key % m) + m) % m;  // +m handles negative keys
}

// ── Polynomial Rolling Hash (for string keys) ──
int hashString(const char* key, int m) {
    long long hash = 0;
    long long p = 31, pow = 1;
    for (int i = 0; key[i] != '\\0'; i++) {
        hash = (hash + (key[i] - 'a' + 1) * pow) % m;
        pow  = (pow * p) % m;
    }
    return (int)hash;
}

// ── DJB2 Hash (popular for strings) ──
unsigned long djb2(const char* key) {
    unsigned long hash = 5381;
    int c;
    while ((c = *key++))
        hash = ((hash << 5) + hash) + c;  // hash * 33 + c
    return hash;
}

// ── C++ std::hash wrapper (use with unordered_map) ──
#include <functional>
#include <string>
size_t hashKey(const std::string& key, size_t m) {
    return std::hash<std::string>{}(key) % m;
}`}
                        </pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Properties of a Good Hash Function</h3>
                        <div className="grid sm:grid-cols-2 gap-3 text-sm text-slate-300">
                            {[
                                { prop: "Deterministic",   desc: "Same key always produces the same index" },
                                { prop: "Uniform",         desc: "Distributes keys evenly across all buckets" },
                                { prop: "Fast",            desc: "Computes in O(|key|) or O(1) for fixed-size keys" },
                                { prop: "Avalanche Effect",desc: "Small change in key causes large change in hash" },
                                { prop: "Low Collision Rate", desc: "Minimizes the probability two distinct keys collide" },
                                { prop: "Table-Size Independent", desc: "Good before the final % m step" },
                            ].map(({ prop, desc }) => (
                                <div key={prop} className="bg-slate-900 rounded-xl p-3">
                                    <p className="text-cyan-400 font-bold">{prop}</p>
                                    <p className="text-slate-400 text-xs mt-1">{desc}</p>
                                </div>
                            ))}
                        </div>
                    </NoteBox>
                </Section>

                {/* COLLISION RESOLUTION */}
                <Section id="collision">
                    <SectionTitle>Collision Resolution</SectionTitle>
                    <p className="text-[10px] sm:text-sm lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Collisions are <span className="text-cyan-400 font-semibold">inevitable</span> (Pigeonhole Principle) and must be handled.
                        Two major strategies: store colliding keys <span className="text-cyan-400 font-semibold">externally</span> (Chaining)
                        or find another slot <span className="text-cyan-400 font-semibold">inside</span> the same table (Open Addressing).
                    </p>

                    {/* Chaining */}
                    <Card>
                        <CardTitle>Strategy 1 — Separate Chaining</CardTitle>
                        <p className="text-slate-400 text-sm mb-4 leading-6">
                            Each slot holds a linked list. All keys that hash to the same index are chained together.
                            Load factor α can exceed 1; search traverses the chain at the target bucket.
                        </p>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`// ── Separate Chaining — C ──
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define TABLE_SIZE 11

typedef struct Node {
    char* key;
    int   value;
    struct Node* next;
} Node;

Node* table[TABLE_SIZE] = {NULL};

int hash(const char* key) {
    int h = 0;
    while (*key) h += *key++;
    return h % TABLE_SIZE;
}

void insert(const char* key, int value) {
    int idx = hash(key);
    Node* node = (Node*)malloc(sizeof(Node));
    node->key   = strdup(key);
    node->value = value;
    node->next  = table[idx];   // prepend to chain
    table[idx]  = node;
}

int search(const char* key) {
    int idx = hash(key);
    Node* cur = table[idx];
    while (cur) {
        if (strcmp(cur->key, key) == 0) return cur->value;
        cur = cur->next;
    }
    return -1;  // not found
}

void delete(const char* key) {
    int idx = hash(key);
    Node **cur = &table[idx];
    while (*cur) {
        if (strcmp((*cur)->key, key) == 0) {
            Node* tmp = *cur;
            *cur = (*cur)->next;
            free(tmp->key); free(tmp);
            return;
        }
        cur = &(*cur)->next;
    }
}`}
                        </pre>
                    </Card>

                    <ChainingVisualizer />

                    {/* Open Addressing */}
                    <Card>
                        <CardTitle>Strategy 2 — Open Addressing</CardTitle>
                        <p className="text-slate-400 text-sm mb-4 leading-6">
                            All keys live in the table itself. On collision, a probe sequence finds the next available slot.
                            Three probing strategies are shown below.
                        </p>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#define TABLE_SIZE 11
#define EMPTY   -1
#define DELETED -2

int table[TABLE_SIZE];   // initialized to EMPTY

// ── Hash functions ──
int h1(int key) { return key % TABLE_SIZE; }
int h2(int key) { return 7 - (key % 7); }   // for double hashing

// ── Probe index for the i-th probe ──
int probeLinear(int key, int i)    { return (h1(key) + i)          % TABLE_SIZE; }
int probeQuadratic(int key, int i) { return (h1(key) + i*i)        % TABLE_SIZE; }
int probeDouble(int key, int i)    { return (h1(key) + i * h2(key))% TABLE_SIZE; }

// ── Insert (Linear Probing shown) ──
void insert(int key) {
    for (int i = 0; i < TABLE_SIZE; i++) {
        int idx = probeLinear(key, i);
        if (table[idx] == EMPTY || table[idx] == DELETED) {
            table[idx] = key;
            return;
        }
    }
    printf("Table full!\\n");
}

// ── Search ──
int search(int key) {
    for (int i = 0; i < TABLE_SIZE; i++) {
        int idx = probeLinear(key, i);
        if (table[idx] == EMPTY)  return -1;          // definitely not present
        if (table[idx] == key)    return idx;          // found
        // if DELETED, keep probing (tombstone)
    }
    return -1;
}

// ── Delete (mark as DELETED — tombstone) ──
void delete(int key) {
    for (int i = 0; i < TABLE_SIZE; i++) {
        int idx = probeLinear(key, i);
        if (table[idx] == EMPTY)  return;
        if (table[idx] == key)  { table[idx] = DELETED; return; }
    }
}`}
                        </pre>
                    </Card>

                    <OpenAddressingVisualizer />

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why can't we just set deleted slots to NULL in Open Addressing?</h3>
                        <p className="text-slate-300 leading-7">
                            If a key K was inserted at index i+1 (because index i was occupied), and we later delete the key at i
                            and set it to NULL, searching for K would stop at i (NULL = end of probe chain) and incorrectly report K as absent.
                            The <span className="text-cyan-400 font-semibold">tombstone (DELETED)</span> marker signals "keep probing" during
                            searches, but allows future insertions to reuse the slot.
                        </p>
                    </NoteBox>
                </Section>

                {/* PROBING COMPARISON */}
                <Section id="probing">
                    <SectionTitle>Probing Strategies — Compared</SectionTitle>
                    <div className="mb-6 min-w-0">
                        <table className="w-full table-fixed border-collapse border border-slate-700 text-[5px] min-[380px]:text-[6px] sm:text-xs lg:text-sm">
                            <thead>
                                <tr className="bg-slate-800">
                                    {["Strategy", "Formula", "Clustering", "Cache", "Notes"].map(h => (
                                        <th key={h} className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-cyan-400 text-left break-words">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Linear Probing",    "(h + i) % m",          "Primary (severe)",    "Excellent", "Simplest; cache-friendly but clusters badly at high load"],
                                    ["Quadratic Probing", "(h + i²) % m",         "Secondary (moderate)","Good",      "Needs m = prime or power of 2 to guarantee full coverage"],
                                    ["Double Hashing",    "(h1 + i×h2) % m",      "None",                "Fair",      "Best distribution; requires h2 ≠ 0 and coprime to m"],
                                    ["Separate Chaining", "N/A (external list)",  "None",                "Poor",      "Simplest to implement; handles α > 1 gracefully"],
                                ].map(([strat, formula, cluster, cache, notes], i) => (
                                    <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-white font-semibold break-words">{strat}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-green-400 font-mono text-[6px] sm:text-[10px] lg:text-xs break-all">{formula}</td>
                                        <td className={`p-1 sm:p-2 lg:p-3 border border-slate-700 text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs font-semibold break-words leading-tight ${cluster.includes("severe") ? "text-red-400" : cluster.includes("moderate") ? "text-yellow-400" : "text-green-400"}`}>{cluster}</td>
                                        <td className={`p-1 sm:p-2 lg:p-3 border border-slate-700 text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs break-words leading-tight ${cache === "Excellent" ? "text-green-400" : cache === "Good" ? "text-yellow-400" : "text-slate-400"}`}>{cache}</td>
                                        <td className="p-1 sm:p-2 lg:p-3 border border-slate-700 text-slate-400 text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs break-words leading-tight">{notes}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <Card>
                        <CardTitle>Chaining vs Open Addressing — Side by Side</CardTitle>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm">
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-3">Separate Chaining</p>
                                <ul className="text-slate-300 space-y-2 list-disc pl-4">
                                    <li>Keys stored in external linked lists per bucket</li>
                                    <li>Load factor α can exceed 1</li>
                                    <li>Performance degrades gracefully: O(1 + α)</li>
                                    <li>Deletion is simple — just remove list node</li>
                                    <li>Extra memory for pointers/nodes</li>
                                    <li>Poor cache locality (pointer chasing)</li>
                                    <li>Used by: Java HashMap, Python dict (before 3.6)</li>
                                </ul>
                            </div>
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-3">Open Addressing</p>
                                <ul className="text-slate-300 space-y-2 list-disc pl-4">
                                    <li>All keys stored inside the table array</li>
                                    <li>Load factor α must stay below 1</li>
                                    <li>Performance degrades sharply near α = 1</li>
                                    <li>Deletion requires tombstone markers</li>
                                    <li>No pointer overhead — compact memory</li>
                                    <li>Excellent cache locality (contiguous array)</li>
                                    <li>Used by: Python dict (3.6+), C++ unordered_map</li>
                                </ul>
                            </div>
                        </div>
                    </Card>
                </Section>

                {/* LOAD FACTOR & REHASHING */}
                <Section id="loadfactor">
                    <SectionTitle>Load Factor &amp; Rehashing</SectionTitle>
                    <p className="text-[10px] sm:text-sm lg:text-lg mb-4 sm:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        The <span className="text-cyan-400 font-semibold">load factor α = n/m</span> controls the trade-off between
                        memory usage and performance. When α grows too large, collisions increase and O(1) degrades.
                        <span className="text-cyan-400 font-semibold"> Rehashing</span> restores performance by rebuilding the table at a larger size.
                    </p>

                    <LoadFactorVisualizer />

                    <Card>
                        <CardTitle>Rehashing — C++ Implementation</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <iostream>
#include <vector>
#include <string>
#include <list>
using namespace std;

class HashTable {
    int m;                          // current table size
    int n;                          // current number of keys
    vector<list<pair<string,int>>> buckets;

    int hash(const string& key) const {
        size_t h = 0;
        for (char c : key) h = h * 31 + c;
        return (int)(h % m);
    }

    bool shouldRehash() const {
        return (double)n / m > 0.75;   // threshold
    }

    void rehash() {
        int oldM = m;
        m = m * 2 + 1;              // approximately double, keep odd
        vector<list<pair<string,int>>> old = move(buckets);
        buckets.assign(m, {});
        n = 0;
        // re-insert ALL existing keys with new table size
        for (auto& bucket : old)
            for (auto& [k, v] : bucket)
                insert(k, v);
        cout << "Rehashed: " << oldM << " → " << m << "\\n";
    }

public:
    HashTable(int size = 11) : m(size), n(0), buckets(size) {}

    void insert(const string& key, int value) {
        if (shouldRehash()) rehash();
        int idx = hash(key);
        for (auto& [k, v] : buckets[idx])
            if (k == key) { v = value; return; }  // update existing
        buckets[idx].push_front({key, value});
        n++;
    }

    int search(const string& key) {
        int idx = hash(key);
        for (auto& [k, v] : buckets[idx])
            if (k == key) return v;
        return -1;   // not found
    }

    void remove(const string& key) {
        int idx = hash(key);
        buckets[idx].remove_if([&](auto& p){ return p.first == key; });
        n--;
    }

    double loadFactor() const { return (double)n / m; }
};

int main() {
    HashTable ht(5);
    ht.insert("alice", 90); ht.insert("bob", 85);
    ht.insert("carol", 92); ht.insert("dave", 78);
    ht.insert("eve", 95);   // triggers rehash at α > 0.75

    cout << "alice: " << ht.search("alice") << "\\n";    // 90
    cout << "Load:  " << ht.loadFactor() << "\\n";
    return 0;
}`}
                        </pre>
                    </Card>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why is rehashing O(1) amortized, not O(n)?</h3>
                        <p className="text-slate-300 leading-7">
                            Each rehash (O(n)) doubles the table. The next rehash won't happen until another n insertions occur —
                            so O(n) cost is spread over n operations = <span className="text-cyan-400 font-semibold">O(1) per insert amortized</span>.
                            Same argument as dynamic arrays (std::vector): total work is O(n + n/2 + n/4 + ...) = O(2n) = O(n).
                        </p>
                    </NoteBox>
                </Section>

                {/* HASH TABLE IMPLEMENTATIONS */}
                <Section id="implementations">
                    <SectionTitle>Hash Table — Full Implementations</SectionTitle>

                    <Card>
                        <CardTitle>C — Hash Map with Open Addressing (Linear Probing)</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
#include <string.h>
#include <stdlib.h>
#define SIZE 17

typedef enum { EMPTY, OCCUPIED, DELETED } SlotState;

typedef struct {
    char     key[64];
    int      value;
    SlotState state;
} Slot;

Slot table[SIZE];

void initTable() {
    for (int i = 0; i < SIZE; i++) table[i].state = EMPTY;
}

int hash(const char* key) {
    unsigned long h = 5381;
    while (*key) h = h * 33 + *key++;
    return (int)(h % SIZE);
}

int probe(const char* key, int i) {
    return (hash(key) + i) % SIZE;   // linear probing
}

void insert(const char* key, int value) {
    for (int i = 0; i < SIZE; i++) {
        int idx = probe(key, i);
        if (table[idx].state != OCCUPIED) {
            strncpy(table[idx].key, key, 63);
            table[idx].value = value;
            table[idx].state = OCCUPIED;
            return;
        }
        if (strcmp(table[idx].key, key) == 0) {
            table[idx].value = value;   // update
            return;
        }
    }
    printf("Table full\\n");
}

int search(const char* key) {
    for (int i = 0; i < SIZE; i++) {
        int idx = probe(key, i);
        if (table[idx].state == EMPTY)     return -1;
        if (table[idx].state == OCCUPIED &&
            strcmp(table[idx].key, key) == 0) return table[idx].value;
        // DELETED → keep probing (tombstone)
    }
    return -1;
}

void delete(const char* key) {
    for (int i = 0; i < SIZE; i++) {
        int idx = probe(key, i);
        if (table[idx].state == EMPTY) return;
        if (table[idx].state == OCCUPIED &&
            strcmp(table[idx].key, key) == 0) {
            table[idx].state = DELETED;   // tombstone
            return;
        }
    }
}

int main() {
    initTable();
    insert("name", 1); insert("age", 2); insert("city", 3);
    printf("name → %d\\n", search("name"));   // 1
    delete("name");
    printf("name → %d\\n", search("name"));   // -1
    return 0;
}`}
                        </pre>
                    </Card>

                    <Card>
                        <CardTitle>C++ STL — unordered_map &amp; unordered_set (Ready-to-Use)</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[7px] min-[380px]:text-[8px] sm:text-xs lg:text-sm leading-3.5 sm:leading-5 lg:leading-7">
{`#include <iostream>
#include <unordered_map>
#include <unordered_set>
#include <string>
using namespace std;

int main() {
    // ── unordered_map<Key, Value> ── O(1) avg
    unordered_map<string, int> freq;

    // Insert / update
    freq["apple"]  = 3;
    freq["banana"] = 5;
    freq["apple"]++;   // update

    // Search
    if (freq.count("apple"))
        cout << "apple: " << freq["apple"] << "\n";   // 4

    // Iterate
    for (auto& [key, val] : freq)
        cout << key << " → " << val << "\n";

    // Delete
    freq.erase("banana");

    // ── unordered_set<Key> ── O(1) membership check
    unordered_set<int> seen;
    vector<int> nums = {1, 2, 3, 2, 4, 1};
    vector<int> unique_nums;

    for (int x : nums) {
        if (!seen.count(x)) {
            seen.insert(x);
            unique_nums.push_back(x);
        }
    }
    // unique_nums = {1, 2, 3, 4}

    // ── Custom hash for pair<int,int> ──
    struct PairHash {
        size_t operator()(const pair<int,int>& p) const {
            return hash<int>{}(p.first) ^ (hash<int>{}(p.second) << 32);
        }
    };
    unordered_map<pair<int,int>, string, PairHash> grid;
    grid[{0, 0}] = "origin";

    return 0;
}

// Key operations:
// map[key] = val;    insert/update — O(1) avg
// map.at(key);       safe access (throws if absent) — O(1) avg
// map.count(key);    0 or 1 — O(1) avg
// map.find(key);     returns iterator — O(1) avg
// map.erase(key);    delete — O(1) avg
// map.size();        number of keys — O(1)
// map.clear();       remove all — O(n)`}
                        </pre>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">Language Built-in Hash Maps</h3>
                        <div className="min-w-0">
                            <table className="w-full table-fixed border-collapse border border-slate-700 text-[6px] min-[380px]:text-[7px] sm:text-xs lg:text-sm">
                                <thead>
                                    <tr className="bg-slate-900">
                                        {["Language", "Hash Map", "Hash Set", "Ordered Alternative"].map(h => (
                                            <th key={h} className="p-1 sm:p-2 border border-slate-700 text-cyan-400 text-left break-words leading-tight">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["C++",    "unordered_map<K,V>",  "unordered_set<K>", "map<K,V> (Red-Black Tree)"],
                                        ["Java",   "HashMap<K,V>",        "HashSet<K>",       "TreeMap<K,V>"],
                                        ["Python", "dict {}",             "set {}",           "sorted() / SortedDict"],
                                        ["JS",     "Map",                 "Set",              "No built-in (manual sort)"],
                                        ["Go",     "map[K]V",             "map[K]struct{}",   "No built-in (use sort)"],
                                        ["Rust",   "HashMap<K,V>",        "HashSet<K>",       "BTreeMap<K,V>"],
                                    ].map(([lang, map, set, ord], i) => (
                                        <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/50">
                                            <td className="p-1 sm:p-2 border border-slate-700 text-white font-semibold break-words leading-tight">{lang}</td>
                                            <td className="p-1 sm:p-2 border border-slate-700 text-green-400 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs break-all leading-tight">{map}</td>
                                            <td className="p-1 sm:p-2 border border-slate-700 text-cyan-400 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs break-all leading-tight">{set}</td>
                                            <td className="p-1 sm:p-2 border border-slate-700 text-slate-400 font-mono text-[5px] min-[380px]:text-[6px] sm:text-[10px] lg:text-xs break-words leading-tight">{ord}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </TipBox>
                </Section>

                {/* APPLICATIONS */}
                <Section id="applications">
                    <SectionTitle>Real-World Applications</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { title: "Dictionaries / Maps",        desc: "Every programming language's built-in dictionary or map type (Python dict, Java HashMap, C++ unordered_map) is backed by a hash table." },
                            { title: "Database Indexing",          desc: "Hash indexes in databases (PostgreSQL, MySQL) provide O(1) point lookups — much faster than B-Tree indexes for exact-match queries." },
                            { title: "Compiler Symbol Tables",     desc: "Compilers store variable names, function names, and their metadata in hash tables for fast O(1) lookup during parsing and code generation." },
                            { title: "Caches (LRU Cache)",         desc: "LRU caches combine a hash map (O(1) lookup) with a doubly linked list (O(1) eviction) to implement the world's most common caching policy." },
                            { title: "Deduplication",              desc: "Detecting duplicate files, URLs, or records is done by hashing the content and checking for collisions — used in crawlers, databases, and Git." },
                            { title: "Cryptographic Hashing",      desc: "SHA-256, bcrypt, and MD5 use specialized hash functions designed for one-way security — passwords, digital signatures, and blockchain." },
                            { title: "Distributed Systems",        desc: "Consistent hashing partitions data across servers in systems like Cassandra, Redis, and CDNs — changing one server minimally reshuffles keys." },
                            { title: "Frequency Counting",         desc: "Counting word frequencies, element occurrences, and anagram detection are solved in O(n) using a hash map, vs O(n log n) with sorting." },
                        ].map(({ title, desc }) => (
                            <div key={title} className="bg-slate-800 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-1">{title}</p>
                                <p className="text-slate-400 text-sm leading-6">{desc}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* WHEN TO USE */}
                <Section id="when">
                    <SectionTitle>When to Use Hashing?</SectionTitle>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {[
                            { cond: "Need O(1) average lookup by key",                     use: "Hash Map / Hash Table",        reason: "The defining strength of hashing — unbeatable average-case performance" },
                            { cond: "Need to count frequencies of elements",                use: "Hash Map (key → count)",       reason: "O(n) pass over array, O(1) update per element" },
                            { cond: "Need to check membership / detect duplicates",         use: "Hash Set",                     reason: "O(1) insert + O(1) lookup; O(n) total over n elements" },
                            { cond: "Need data in sorted order or range queries",           use: "BST / Sorted Array (not Hash)", reason: "Hash tables destroy ordering — no O(log n) range queries" },
                            { cond: "Need O(1) worst-case (not just average)",              use: "Balanced BST or Array (not Hash)", reason: "Hash worst-case is O(n); BST gives O(log n) guaranteed" },
                            { cond: "Need to implement a cache with eviction",              use: "Hash Map + Doubly Linked List", reason: "HashMap for O(1) access + DLL for O(1) LRU eviction" },
                            { cond: "Need prefix matching or autocomplete",                 use: "Trie (not Hash Map)",          reason: "Tries support prefix queries natively; hash maps do not" },
                            { cond: "Need to map string/object keys to values at O(1)",    use: "Hash Map",                     reason: "Perfect fit — hash function handles arbitrary key types" },
                        ].map(({ cond, use, reason }) => (
                            <div key={cond} className="bg-slate-800 rounded-xl p-4">
                                <p className="text-yellow-300 text-sm font-semibold mb-1">📌 {cond}</p>
                                <p className="text-cyan-400 font-bold">→ Use {use}</p>
                                <p className="text-slate-400 text-xs mt-1">{reason}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>Hashing MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">{questions.length} questions covering hash functions, collision resolution, load factor, open addressing, chaining, and applications.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <BulletList items={[
                        "Implement a hash map from scratch (with chaining or open addressing)",
                        "Two Sum — find two numbers that add to a target (classic hash map O(n) solution)",
                        "Find the first non-repeating character in a string",
                        "Check if two strings are anagrams of each other",
                        "Group anagrams together from a list of strings",
                        "Find all duplicates in an array",
                        "Longest substring without repeating characters (sliding window + hash set)",
                        "Implement an LRU Cache (HashMap + Doubly Linked List)",
                        "Find the intersection of two arrays",
                        "Subarray sum equals K (prefix sum + hash map)",
                        "Design a data structure supporting insert, delete, and getRandom in O(1)",
                        "Top K frequent elements (hash map + heap or bucket sort)",
                        "Copy list with random pointer (hash map for node mapping)",
                        "Explain load factor, rehashing, and why it's O(1) amortized",
                        "Compare open addressing vs separate chaining — when would you choose each?",
                    ]} />
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            { num: 1,    title: "Two Sum",                                           diff: "Easy",   tag: "Hash Map" },
                            { num: 49,   title: "Group Anagrams",                                    diff: "Medium", tag: "Hash Map" },
                            { num: 128,  title: "Longest Consecutive Sequence",                       diff: "Medium", tag: "Hash Set" },
                            { num: 146,  title: "LRU Cache",                                         diff: "Medium", tag: "Hash Map + DLL" },
                            { num: 383,  title: "Ransom Note",                                       diff: "Easy",   tag: "Hash Map" },
                            { num: 205,  title: "Isomorphic Strings",                                diff: "Easy",   tag: "Hash Map" },
                            { num: 290,  title: "Word Pattern",                                      diff: "Easy",   tag: "Hash Map" },
                            { num: 242,  title: "Valid Anagram",                                     diff: "Easy",   tag: "Hash Map" },
                            { num: 202,  title: "Happy Number",                                      diff: "Easy",   tag: "Hash Set" },
                            { num: 3,    title: "Longest Substring Without Repeating Characters",    diff: "Medium", tag: "Hash Set + Sliding Window" },
                            { num: 560,  title: "Subarray Sum Equals K",                             diff: "Medium", tag: "Hash Map + Prefix Sum" },
                            { num: 347,  title: "Top K Frequent Elements",                           diff: "Medium", tag: "Hash Map + Heap" },
                            { num: 380,  title: "Insert Delete GetRandom O(1)",                      diff: "Medium", tag: "Hash Map + Array" },
                            { num: 138,  title: "Copy List with Random Pointer",                     diff: "Medium", tag: "Hash Map" },
                            { num: 76,   title: "Minimum Window Substring",                          diff: "Hard",   tag: "Hash Map + Sliding Window" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800 rounded-lg sm:rounded-xl p-1.5 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 sm:gap-3 min-w-0">
                                <div className="flex items-center gap-1 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[7px] min-[380px]:text-[8px] sm:text-[10px] lg:text-sm w-7 sm:w-10 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0">{title}</span>
                                </div>
                                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                                    <span className="text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded whitespace-nowrap">{tag}</span>
                                    <span className={`text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded whitespace-nowrap ${
                                        diff === "Easy"   ? "bg-green-500/20 text-green-400"   :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400"  :
                                        "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-10">
                    <h2 className="text-lg sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-3">
                        {[
                            "Hash function maps key → index in [0, m) via key % m or similar",
                            "Average case: O(1) search, insert, delete — worst case O(n)",
                            "Collision = two different keys → same index (inevitable by pigeonhole)",
                            "Chaining: linked list per bucket; α can exceed 1; O(1 + α) search",
                            "Open Addressing: all keys in same array; α must stay < 1",
                            "Linear: (h+i)%m — fast but primary clustering",
                            "Quadratic: (h+i²)%m — reduces clustering; needs prime m",
                            "Double Hashing: (h1+i×h2)%m — best distribution, no clustering",
                            "Tombstone (DELETED): needed for deletion in open addressing",
                            "Load factor α = n/m; rehash when α > 0.7–0.75",
                            "Rehashing: O(n) but O(1) amortized per insert (doubling strategy)",
                            "Use prime table size to reduce clustering patterns",
                            "unordered_map (C++) / HashMap (Java) / dict (Python) — all hash tables",
                            "Hash Set → O(1) membership; prefer over sorting for duplicates/lookup",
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

export default Hashing;