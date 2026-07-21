



import { useState, useRef } from "react";
import Navbar from "../../components/Navbar";

/* ─────────────────────────────────────────
   Reusable primitives
───────────────────────────────────────── */

function SectionTitle({ children }) {
    return <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-4 lg:mb-5">{children}</h2>;
}

function Card({ children, className = "" }) {
    return (
        <div className={`bg-slate-800/60 border border-slate-700/50 p-3 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 min-w-0 ${className}`}>
            {children}
        </div>
    );
}

function CardTitle({ children }) {
    return <h3 className="text-base sm:text-lg lg:text-2xl font-bold text-cyan-300 mb-2 sm:mb-3 lg:mb-4">{children}</h3>;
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
        <ul className="list-disc pl-8 text-slate-300 space-y-3 text-lg">
            {items.map((item, i) => (
                <li key={i}>{item}</li>
            ))}
        </ul>
    );
}

function Section({ children, id }) {
    return (
        <div id={id} className="bg-slate-900/70 border border-slate-800/60 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-7 lg:mb-10 scroll-mt-20 min-w-0">
            {children}
        </div>
    );
}

function ComplexityBar({ push, pop, peek, space, structure }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
                { label: "Push",     val: push,  color: "text-green-400",  bg: "bg-green-500/10 border-green-600" },
                { label: "Pop",      val: pop,   color: "text-yellow-300", bg: "bg-yellow-500/10 border-yellow-600" },
                { label: "Peek/Top", val: peek,  color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-600" },
                { label: "Space",    val: space, color: "text-purple-300", bg: "bg-purple-500/10 border-purple-600" },
            ].map(({ label, val, color, bg }) => (
                <div key={label} className={`border rounded-xl p-3 text-center ${bg}`}>
                    <p className="text-slate-400 text-xs mb-1">{label}</p>
                    <p className={`font-bold font-mono text-sm ${color}`}>{val}</p>
                </div>
            ))}
            {structure && (
                <div className="col-span-2 sm:col-span-4 border rounded-xl p-3 text-center bg-slate-700/40 border-slate-600">
                    <p className="text-slate-400 text-xs mb-1">Underlying Structure</p>
                    <p className="font-bold font-mono text-sm text-white">{structure}</p>
                </div>
            )}
        </div>
    );
}

/* ─────────────────────────────────────────
   Interactive Stack Visualizer
───────────────────────────────────────── */

function StackVisualizer() {
    const MAX_SIZE = 8;
    const [stack, setStack] = useState(["10", "20", "30"]);
    const [inputVal, setInputVal] = useState("");
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("info");
    const [flashTop, setFlashTop] = useState(false);
    const flashTimeout = useRef(null);

    const flash = () => {
        setFlashTop(true);
        clearTimeout(flashTimeout.current);
        flashTimeout.current = setTimeout(() => setFlashTop(false), 400);
    };

    const push = () => {
        const val = inputVal.trim();
        if (!val) { setMessage("Enter a value first, then click Push."); setMessageType("error"); return; }
        if (stack.length >= MAX_SIZE) { setMessage("⚠ Stack Overflow! Maximum capacity reached."); setMessageType("error"); return; }
        setStack([...stack, val]);
        setMessage(`Pushed "${val}" onto the top of the stack.`);
        setMessageType("success");
        setInputVal("");
        flash();
    };

    const pop = () => {
        if (stack.length === 0) { setMessage("⚠ Stack Underflow! Cannot pop — the stack is empty."); setMessageType("error"); return; }
        const top = stack[stack.length - 1];
        setStack(stack.slice(0, -1));
        setMessage(`Popped "${top}" from the top of the stack.`);
        setMessageType("success");
        flash();
    };

    const peek = () => {
        if (stack.length === 0) { setMessage("Stack is empty — nothing to peek at."); setMessageType("error"); return; }
        setMessage(`Top element is "${stack[stack.length - 1]}" (not removed).`);
        setMessageType("info");
        flash();
    };

    const clearStack = () => { setStack([]); setMessage("Stack cleared."); setMessageType("info"); };

    const msgColor = messageType === "error" ? "text-red-400" : messageType === "success" ? "text-green-400" : "text-cyan-300";

    return (
        <Card>
            <CardTitle>Stack — Live Visualizer</CardTitle>
            <div className="flex flex-col md:flex-row gap-3 sm:gap-4 lg:gap-6">
                <div className="flex-1 flex flex-col items-center">
                    <span className="text-xs text-slate-500 font-mono mb-2">capacity: {stack.length} / {MAX_SIZE}</span>
                    <div className="relative flex flex-col-reverse items-center gap-1.5 min-h-[190px] sm:min-h-[230px] lg:min-h-[280px] justify-start w-28 sm:w-36 lg:w-40 border-x-4 border-b-4 border-slate-700 rounded-b-xl pb-2 pt-1">
                        {stack.length === 0 && <p className="text-slate-600 text-sm absolute top-1/2 -translate-y-1/2">empty stack</p>}
                        {stack.map((val, i) => {
                            const isTop = i === stack.length - 1;
                            return (
                                <div key={i} className="relative flex items-center">
                                    {isTop && <span className="absolute -right-11 sm:-right-14 lg:-right-16 text-[9px] sm:text-[10px] lg:text-xs font-bold text-cyan-400 whitespace-nowrap">← TOP</span>}
                                    <div className={`w-20 sm:w-28 lg:w-32 h-8 sm:h-10 lg:h-11 flex items-center justify-center rounded-md border-2 font-mono font-bold text-base transition-all duration-300
                                        ${isTop ? `border-cyan-400 bg-cyan-500/20 text-cyan-200 ${flashTop ? "scale-110" : ""}` : "border-slate-600 bg-slate-700 text-slate-200"}`}>
                                        {val}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    <p className="text-slate-500 text-xs mt-2 font-mono">↓ base of stack</p>
                </div>
                <div className="flex-1 flex flex-col gap-3">
                    <div className="flex gap-2">
                        <input type="text" value={inputVal} onChange={(e) => setInputVal(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && push()} placeholder="Value to push"
                            className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white text-sm font-mono focus:outline-none focus:border-cyan-500" />
                        <button onClick={push} className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-xl font-bold text-sm transition-all">Push</button>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        <button onClick={pop} className="bg-red-500/20 hover:bg-red-500/30 border border-red-500 text-red-300 px-4 py-2 rounded-xl font-bold text-sm transition-all">Pop</button>
                        <button onClick={peek} className="bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500 text-yellow-300 px-4 py-2 rounded-xl font-bold text-sm transition-all">Peek</button>
                        <button onClick={clearStack} className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-xl font-bold text-sm transition-all">Clear</button>
                    </div>
                    <div className="bg-slate-950 border border-slate-700 rounded-xl p-4 min-h-[64px] flex items-center">
                        <p className={`text-sm font-medium ${msgColor}`}>{message || "Push, pop, or peek to see the stack in action — LIFO: Last In, First Out."}</p>
                    </div>
                    <div className="text-xs text-slate-500 leading-6">
                        Notice: every push adds to the <span className="text-cyan-400">top</span>, and every pop removes from the <span className="text-cyan-400">top</span> — you can never touch elements underneath without removing what's above them first.
                    </div>
                </div>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Expression Engine (shared logic)
───────────────────────────────────────── */

const PRECEDENCE = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
const isOperand = (ch) => /[a-zA-Z0-9]/.test(ch);
const isOperator = (ch) => ch in PRECEDENCE;
const isOpenParen = (ch) => ch === "(" || ch === "[" || ch === "{";
const isCloseParen = (ch) => ch === ")" || ch === "]" || ch === "}";
const matchParen = (o) => ({ "(": ")", "[": "]", "{": "}" }[o]);

// Tokenise a simple expression into single-char tokens (handles multi-digit numbers)
function tokenise(expr) {
    const tokens = [];
    let num = "";
    for (const ch of expr.replace(/\s+/g, "")) {
        if (/\d/.test(ch)) { num += ch; }
        else { if (num) { tokens.push(num); num = ""; } tokens.push(ch); }
    }
    if (num) tokens.push(num);
    return tokens;
}

// Tokenise a space-separated expression (for postfix/prefix numeric evaluation)
function tokeniseSpaced(expr) {
    return expr.trim().split(/\s+/).filter(Boolean);
}

// Infix → Postfix (returns { result, steps })
function infixToPostfix(expr) {
    const tokens = tokenise(expr);
    const stack = [];
    const output = [];
    const steps = [];

    for (const tok of tokens) {
        if (/^[a-zA-Z0-9]+$/.test(tok)) {
            output.push(tok);
            steps.push({ token: tok, action: "Output", stack: [...stack], output: [...output], note: `Operand → directly to output` });
        } else if (isOpenParen(tok)) {
            stack.push(tok);
            steps.push({ token: tok, action: "Push", stack: [...stack], output: [...output], note: `'(' → push to stack` });
        } else if (isCloseParen(tok)) {
            while (stack.length && !isOpenParen(stack[stack.length - 1])) {
                output.push(stack.pop());
            }
            stack.pop(); // discard '('
            steps.push({ token: tok, action: "Pop until (", stack: [...stack], output: [...output], note: `')' → pop until matching '('` });
        } else if (isOperator(tok)) {
            while (stack.length && isOperator(stack[stack.length - 1]) &&
                ((tok !== "^" && PRECEDENCE[stack[stack.length - 1]] >= PRECEDENCE[tok]) ||
                 (tok === "^" && PRECEDENCE[stack[stack.length - 1]] > PRECEDENCE[tok]))) {
                output.push(stack.pop());
            }
            stack.push(tok);
            steps.push({ token: tok, action: "Push", stack: [...stack], output: [...output], note: `Operator → pop higher/equal precedence, then push` });
        }
    }
    while (stack.length) { output.push(stack.pop()); }
    steps.push({ token: "END", action: "Flush", stack: [], output: [...output], note: `Pop remaining operators from stack` });
    return { result: output.join(" "), steps };
}

// Infix → Prefix (reverse trick)
function infixToPrefix(expr) {
    // Reverse expr, swap parens, run postfix algo, reverse result
    const reversed = expr.replace(/\s+/g, "").split("").reverse().join("")
        .replace(/\(|\)/g, (c) => c === "(" ? ")" : "(")
        .replace(/\[|\]/g, (c) => c === "[" ? "]" : "[")
        .replace(/\{|\}/g, (c) => c === "{" ? "}" : "{");

    const { result } = infixToPostfix(reversed);
    const prefix = result.split(" ").reverse().join(" ");

    // Build steps for educational display
    const tokens = tokenise(expr);
    const steps = [];
    const stack = [];
    const revTokens = tokenise(reversed);
    const output = [];

    steps.push({ token: "—", action: "Reverse", stack: [], output: [], note: `Reverse expression: "${reversed}"` });
    for (const tok of revTokens) {
        if (/^[a-zA-Z0-9]+$/.test(tok)) {
            output.push(tok);
            steps.push({ token: tok, action: "Output", stack: [...stack], output: [...output], note: `Operand → output` });
        } else if (isOpenParen(tok)) {
            stack.push(tok);
            steps.push({ token: tok, action: "Push", stack: [...stack], output: [...output], note: `Push '('` });
        } else if (isCloseParen(tok)) {
            while (stack.length && !isOpenParen(stack[stack.length - 1])) output.push(stack.pop());
            stack.pop();
            steps.push({ token: tok, action: "Pop until (", stack: [...stack], output: [...output], note: `Pop until '('` });
        } else if (isOperator(tok)) {
            while (stack.length && isOperator(stack[stack.length - 1]) &&
                PRECEDENCE[stack[stack.length - 1]] > PRECEDENCE[tok]) output.push(stack.pop());
            stack.push(tok);
            steps.push({ token: tok, action: "Push", stack: [...stack], output: [...output], note: `Push operator` });
        }
    }
    while (stack.length) output.push(stack.pop());
    steps.push({ token: "END", action: "Flush+Reverse", stack: [], output: output.reverse(), note: `Flush stack, then reverse result → Prefix` });
    return { result: prefix, steps };
}

// Postfix → Infix
function postfixToInfix(expr) {
    const tokens = tokenise(expr);
    const stack = [];
    const steps = [];
    for (const tok of tokens) {
        if (/^[a-zA-Z0-9]+$/.test(tok)) {
            stack.push(tok);
            steps.push({ token: tok, action: "Push", stack: [...stack], note: `Operand → push as-is` });
        } else if (isOperator(tok)) {
            const b = stack.pop(), a = stack.pop();
            const combined = `(${a}${tok}${b})`;
            stack.push(combined);
            steps.push({ token: tok, action: "Combine", stack: [...stack], note: `Pop "${a}", "${b}" → push "(${a}${tok}${b})"` });
        }
    }
    return { result: stack[0] || "", steps };
}

// Prefix → Infix
function prefixToInfix(expr) {
    const tokens = tokenise(expr).reverse();
    const stack = [];
    const steps = [];
    for (const tok of tokens) {
        if (/^[a-zA-Z0-9]+$/.test(tok)) {
            stack.push(tok);
            steps.push({ token: tok, action: "Push", stack: [...stack], note: `Operand → push` });
        } else if (isOperator(tok)) {
            const a = stack.pop(), b = stack.pop();
            const combined = `(${a}${tok}${b})`;
            stack.push(combined);
            steps.push({ token: tok, action: "Combine", stack: [...stack], note: `Pop "${a}", "${b}" → push "(${a}${tok}${b})"` });
        }
    }
    return { result: stack[0] || "", steps };
}

// Postfix Evaluation (numeric)
function evaluatePostfix(expr) {
    const tokens = tokeniseSpaced(expr);
    const stack = [];
    const steps = [];
    for (const tok of tokens) {
        if (/^-?\d+(\.\d+)?$/.test(tok)) {
            stack.push(parseFloat(tok));
            steps.push({ token: tok, action: "Push", stack: [...stack], note: `Number → push ${tok}` });
        } else if (isOperator(tok)) {
            const b = stack.pop(), a = stack.pop();
            let res;
            if (tok === "+") res = a + b;
            else if (tok === "-") res = a - b;
            else if (tok === "*") res = a * b;
            else if (tok === "/") res = a / b;
            else if (tok === "^") res = Math.pow(a, b);
            stack.push(res);
            steps.push({ token: tok, action: "Evaluate", stack: [...stack], note: `${a} ${tok} ${b} = ${res}` });
        }
    }
    return { result: stack[0] ?? "Error", steps };
}

// Prefix Evaluation (numeric)
function evaluatePrefix(expr) {
    const tokens = tokeniseSpaced(expr).reverse();
    const stack = [];
    const steps = [];
    for (const tok of tokens) {
        if (/^-?\d+(\.\d+)?$/.test(tok)) {
            stack.push(parseFloat(tok));
            steps.push({ token: tok, action: "Push", stack: [...stack], note: `Number → push ${tok}` });
        } else if (isOperator(tok)) {
            const a = stack.pop(), b = stack.pop();
            let res;
            if (tok === "+") res = a + b;
            else if (tok === "-") res = a - b;
            else if (tok === "*") res = a * b;
            else if (tok === "/") res = a / b;
            else if (tok === "^") res = Math.pow(a, b);
            stack.push(res);
            steps.push({ token: tok, action: "Evaluate", stack: [...stack], note: `${a} ${tok} ${b} = ${res}` });
        }
    }
    return { result: stack[0] ?? "Error", steps };
}

/* ─────────────────────────────────────────
   Step Table — shared trace display
───────────────────────────────────────── */
function StepTable({ steps, hasOutput = true }) {
    if (!steps || steps.length === 0) return null;
    return (
        <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden mt-4">
            <table className="w-full text-sm border-collapse">
                <thead>
                    <tr className="bg-slate-700 text-left">
                        <th className="px-3 py-2 text-slate-300 font-semibold rounded-tl-lg">#</th>
                        <th className="px-3 py-2 text-slate-300 font-semibold">Token</th>
                        <th className="px-3 py-2 text-slate-300 font-semibold">Action</th>
                        <th className="px-3 py-2 text-slate-300 font-semibold">Stack</th>
                        {hasOutput && <th className="px-3 py-2 text-slate-300 font-semibold">Output</th>}
                        <th className="px-3 py-2 text-slate-300 font-semibold rounded-tr-lg">Note</th>
                    </tr>
                </thead>
                <tbody>
                    {steps.map((s, i) => (
                        <tr key={i} className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-800/60" : "bg-slate-800/20"}`}>
                            <td className="px-3 py-2 text-slate-500 font-mono">{i + 1}</td>
                            <td className="px-3 py-2">
                                <span className="font-mono font-bold text-cyan-300 bg-cyan-950 px-2 py-0.5 rounded">{s.token}</span>
                            </td>
                            <td className="px-3 py-2">
                                <span className={`text-xs font-semibold px-2 py-0.5 rounded font-mono
                                    ${s.action === "Output" ? "bg-green-900 text-green-300"
                                    : s.action === "Push" ? "bg-blue-900 text-blue-300"
                                    : s.action.startsWith("Pop") ? "bg-rose-900 text-rose-300"
                                    : s.action === "Evaluate" || s.action === "Combine" ? "bg-orange-900 text-orange-300"
                                    : "bg-slate-700 text-slate-300"}`}>
                                    {s.action}
                                </span>
                            </td>
                            <td className="px-3 py-2 font-mono text-yellow-300 text-xs">
                                [{(s.stack || []).join(", ")}]
                            </td>
                            {hasOutput && (
                                <td className="px-3 py-2 font-mono text-emerald-300 text-xs">
                                    {s.output ? s.output.join(" ") : ""}
                                </td>
                            )}
                            <td className="px-3 py-2 text-slate-400 text-xs">{s.note}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/* ─────────────────────────────────────────
   Stack Animation Strip
───────────────────────────────────────── */
function StackStrip({ stack, label }) {
    return (
        <div className="flex flex-col items-start gap-1">
            <span className="text-xs text-slate-500 font-mono mb-1">{label}</span>
            <div className="flex flex-col-reverse gap-1 min-h-[48px] border-l-2 border-b-2 border-slate-600 rounded-bl-lg px-2 pb-1 pt-1">
                {stack.length === 0 && <span className="text-slate-600 text-xs font-mono">empty</span>}
                {stack.map((v, i) => (
                    <div key={i} className={`px-3 py-1 rounded font-mono text-xs font-bold border
                        ${i === stack.length - 1 ? "bg-cyan-900 border-cyan-400 text-cyan-200" : "bg-slate-700 border-slate-500 text-slate-300"}`}>
                        {typeof v === "number" ? (Number.isInteger(v) ? v : v.toFixed(2)) : v}
                        {i === stack.length - 1 && <span className="ml-2 text-cyan-500 text-xs">← top</span>}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────
   Infix ↔ Postfix Visualizer
───────────────────────────────────────── */

const INFIX_EXAMPLES = [
    { label: "Basic", expr: "A+B*C" },
    { label: "Parens", expr: "(A+B)*C" },
    { label: "Mixed", expr: "A*(B+C)-D/E" },
    { label: "Nested", expr: "((A+B)*(C-D))+E" },
    { label: "Power", expr: "A^B+C*D" },
];

function InfixPostfixVisualizer() {
    const [input, setInput] = useState("A+B*C");
    const [stepIdx, setStepIdx] = useState(0);
    const [ran, setRan] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState("");

    function run() {
        try {
            const res = infixToPostfix(input.trim());
            setData(res);
            setStepIdx(0);
            setRan(true);
            setError("");
        } catch {
            setError("Invalid expression. Use operators + - * / ^ and operands A-Z or 0-9.");
            setRan(false);
        }
    }

    const step = data ? data.steps[stepIdx] : null;

    return (
        <Card>
            <CardTitle>Infix → Postfix — Step-by-Step</CardTitle>

            {/* Input row */}
            <div className="flex flex-wrap gap-2 mb-4">
                <input value={input} onChange={(e) => { setInput(e.target.value); setRan(false); }}
                    className="flex-1 min-w-0 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-cyan-500"
                    placeholder="e.g. A+B*C or (A+B)*(C-D)" />
                <button onClick={run} className="bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2 rounded-xl font-bold text-sm transition-all">Convert</button>
            </div>

            {/* Quick examples */}
            <div className="flex flex-wrap gap-2 mb-5">
                {INFIX_EXAMPLES.map((ex) => (
                    <button key={ex.label} onClick={() => { setInput(ex.expr); setRan(false); }}
                        className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-full font-mono transition">
                        {ex.label}: {ex.expr}
                    </button>
                ))}
            </div>

            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

            {ran && data && (
                <>
                    {/* Result banner */}
                    <div className="bg-slate-950 border border-cyan-700 rounded-xl p-4 mb-5 flex flex-wrap gap-6 items-center">
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Infix</p>
                            <p className="font-mono text-white font-bold">{input}</p>
                        </div>
                        <div className="text-cyan-500 text-xl">→</div>
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Postfix</p>
                            <p className="font-mono text-cyan-300 font-bold text-lg">{data.result}</p>
                        </div>
                    </div>

                    {/* Step navigator */}
                    <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-slate-400 text-sm font-semibold">
                                Step {stepIdx + 1} / {data.steps.length}
                            </span>
                            <div className="flex gap-2">
                                <button onClick={() => setStepIdx(0)} disabled={stepIdx === 0}
                                    className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏮</button>
                                <button onClick={() => setStepIdx((s) => Math.max(0, s - 1))} disabled={stepIdx === 0}
                                    className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">◀ Prev</button>
                                <button onClick={() => setStepIdx((s) => Math.min(data.steps.length - 1, s + 1))} disabled={stepIdx === data.steps.length - 1}
                                    className="px-3 py-1 bg-cyan-700 hover:bg-cyan-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">Next ▶</button>
                                <button onClick={() => setStepIdx(data.steps.length - 1)} disabled={stepIdx === data.steps.length - 1}
                                    className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏭</button>
                            </div>
                        </div>
                        {/* Progress bar */}
                        <div className="w-full bg-slate-700 rounded-full h-1.5 mb-4">
                            <div className="bg-cyan-500 h-1.5 rounded-full transition-all duration-300"
                                style={{ width: `${((stepIdx + 1) / data.steps.length) * 100}%` }} />
                        </div>

                        {/* Current step panel */}
                        {step && (
                            <div className="bg-slate-950 rounded-xl p-4 border border-slate-700">
                                <div className="flex flex-wrap gap-6 mb-4">
                                    <div className="flex items-center gap-2">
                                        <span className="text-slate-500 text-xs">Token:</span>
                                        <span className="font-mono font-bold text-cyan-300 text-lg bg-cyan-950 px-3 py-1 rounded">{step.token}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-slate-500 text-xs">Action:</span>
                                        <span className={`text-xs font-bold px-3 py-1 rounded font-mono
                                            ${step.action === "Output" ? "bg-green-900 text-green-300"
                                            : step.action === "Push" ? "bg-blue-900 text-blue-300"
                                            : step.action.startsWith("Pop") ? "bg-rose-900 text-rose-300"
                                            : "bg-slate-700 text-slate-300"}`}>
                                            {step.action}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-8 mb-3">
                                    <StackStrip stack={step.stack} label="Operator Stack" />
                                    <div>
                                        <span className="text-xs text-slate-500 font-mono mb-1 block">Output Queue</span>
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {(step.output || []).length === 0
                                                ? <span className="text-slate-600 text-xs font-mono">empty</span>
                                                : (step.output || []).map((t, i) => (
                                                    <span key={i} className="font-mono text-xs bg-emerald-900 border border-emerald-600 text-emerald-200 px-2 py-0.5 rounded">{t}</span>
                                                ))}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-slate-400 text-xs italic">{step.note}</p>
                            </div>
                        )}
                    </div>

                    {/* Full step table */}
                    <details className="mt-2">
                        <summary className="cursor-pointer text-cyan-400 text-sm font-semibold hover:text-cyan-300 select-none">
                            📋 Show full conversion trace
                        </summary>
                        <StepTable steps={data.steps} hasOutput={true} />
                    </details>
                </>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Infix → Prefix Visualizer
───────────────────────────────────────── */

function InfixPrefixVisualizer() {
    const [input, setInput] = useState("A+B*C");
    const [ran, setRan] = useState(false);
    const [data, setData] = useState(null);

    function run() {
        const res = infixToPrefix(input.trim());
        setData(res);
        setRan(true);
    }

    return (
        <Card>
            <CardTitle>Infix → Prefix — Step-by-Step</CardTitle>
            <div className="flex gap-2 mb-4">
                <input value={input} onChange={(e) => { setInput(e.target.value); setRan(false); }}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-cyan-500"
                    placeholder="e.g. A+B*C" />
                <button onClick={run} className="bg-purple-500 hover:bg-purple-400 text-black px-5 py-2 rounded-xl font-bold text-sm transition-all">Convert</button>
            </div>
            <div className="flex flex-wrap gap-2 mb-5">
                {INFIX_EXAMPLES.map((ex) => (
                    <button key={ex.label} onClick={() => { setInput(ex.expr); setRan(false); }}
                        className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-full font-mono transition">
                        {ex.label}: {ex.expr}
                    </button>
                ))}
            </div>

            {ran && data && (
                <>
                    <div className="bg-slate-950 border border-purple-700 rounded-xl p-4 mb-5 flex flex-wrap gap-6 items-center">
                        <div><p className="text-xs text-slate-500 mb-1">Infix</p><p className="font-mono text-white font-bold">{input}</p></div>
                        <div className="text-purple-400 text-xl">→</div>
                        <div><p className="text-xs text-slate-500 mb-1">Prefix</p><p className="font-mono text-purple-300 font-bold text-lg">{data.result}</p></div>
                    </div>
                    <NoteBox>
                        <p className="text-yellow-300 font-bold mb-1">Algorithm for Infix → Prefix</p>
                        <ol className="text-slate-300 text-sm space-y-1 list-decimal pl-5">
                            <li>Reverse the infix expression (swap <code className="text-cyan-400">( ↔ )</code>)</li>
                            <li>Apply the Infix → Postfix algorithm on the reversed string</li>
                            <li>Reverse the resulting postfix string to get the prefix</li>
                        </ol>
                    </NoteBox>
                    <details>
                        <summary className="cursor-pointer text-purple-400 text-sm font-semibold hover:text-purple-300 select-none">
                            📋 Show full conversion trace
                        </summary>
                        <StepTable steps={data.steps} hasOutput={true} />
                    </details>
                </>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Postfix ↔ Infix  /  Prefix ↔ Infix
───────────────────────────────────────── */

function PostfixPrefixToInfix() {
    const [mode, setMode] = useState("postfix"); // postfix | prefix
    const [input, setInput] = useState("ABC*+");
    const [ran, setRan] = useState(false);
    const [data, setData] = useState(null);

    const EXAMPLES = mode === "postfix"
        ? [{ label: "A+B*C", expr: "ABC*+" }, { label: "(A+B)*C", expr: "AB+C*" }, { label: "A*B+C*D", expr: "AB*CD*+" }]
        : [{ label: "A+B*C", expr: "+A*BC" }, { label: "(A+B)*C", expr: "*+ABC" }, { label: "A*B+C*D", expr: "+*AB*CD" }];

    function run() {
        const res = mode === "postfix" ? postfixToInfix(input.trim()) : prefixToInfix(input.trim());
        setData(res);
        setRan(true);
    }

    const color = mode === "postfix" ? "text-emerald-300" : "text-purple-300";
    const btnColor = mode === "postfix"
        ? "bg-emerald-600 hover:bg-emerald-500"
        : "bg-purple-600 hover:bg-purple-500";

    return (
        <Card>
            <CardTitle>Postfix / Prefix → Infix Conversion</CardTitle>
            <div className="flex gap-2 mb-4">
                {["postfix", "prefix"].map((m) => (
                    <button key={m} onClick={() => { setMode(m); setRan(false); }}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition capitalize
                            ${mode === m ? (m === "postfix" ? "bg-emerald-700 text-white" : "bg-purple-700 text-white") : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        {m} → Infix
                    </button>
                ))}
            </div>
            <div className="flex gap-2 mb-4">
                <input value={input} onChange={(e) => { setInput(e.target.value); setRan(false); }}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono text-sm focus:outline-none focus:border-cyan-500"
                    placeholder={mode === "postfix" ? "e.g. AB+C*" : "e.g. *+ABC"} />
                <button onClick={run} className={`${btnColor} text-white px-5 py-2 rounded-xl font-bold text-sm transition-all`}>Convert</button>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
                {EXAMPLES.map((ex) => (
                    <button key={ex.expr} onClick={() => { setInput(ex.expr); setRan(false); }}
                        className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-full font-mono transition">
                        {ex.label} → {ex.expr}
                    </button>
                ))}
            </div>

            {ran && data && (
                <>
                    <div className="bg-slate-950 border border-slate-600 rounded-xl p-4 mb-4 flex flex-wrap gap-6 items-center">
                        <div>
                            <p className="text-xs text-slate-500 mb-1 capitalize">{mode}</p>
                            <p className={`font-mono font-bold ${color}`}>{input}</p>
                        </div>
                        <div className="text-slate-400 text-xl">→</div>
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Infix</p>
                            <p className="font-mono font-bold text-white text-lg">{data.result}</p>
                        </div>
                    </div>
                    <details>
                        <summary className="cursor-pointer text-cyan-400 text-sm font-semibold hover:text-cyan-300 select-none">
                            📋 Show stack trace
                        </summary>
                        <StepTable steps={data.steps} hasOutput={false} />
                    </details>
                </>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Expression Evaluation Visualizer
───────────────────────────────────────── */

const EVAL_EXAMPLES = {
    postfix: [
        { label: "2+3", expr: "2 3 +" },
        { label: "3+4*2", expr: "3 4 2 * +" },
        { label: "(2+3)*(4-1)", expr: "2 3 + 4 1 - *" },
        { label: "2^3+4", expr: "2 3 ^ 4 +" },
    ],
    prefix: [
        { label: "2+3", expr: "+ 2 3" },
        { label: "3+4*2", expr: "+ 3 * 4 2" },
        { label: "(2+3)*(4-1)", expr: "* + 2 3 - 4 1" },
        { label: "2^3+4", expr: "+ ^ 2 3 4" },
    ],
};

function EvaluationVisualizer() {
    const [mode, setMode] = useState("postfix");
    const [input, setInput] = useState("3 4 2 * +");
    const [stepIdx, setStepIdx] = useState(0);
    const [ran, setRan] = useState(false);
    const [data, setData] = useState(null);
    const [error, setError] = useState("");

    function reset(newInput) {
        setRan(false);
        setData(null);
        setError("");
        setStepIdx(0);
        if (newInput !== undefined) setInput(newInput);
    }

    function run() {
        const expr = input.trim();
        if (!expr) { setError("Please enter an expression first."); return; }
        try {
            const res = mode === "postfix" ? evaluatePostfix(expr) : evaluatePrefix(expr);
            if (res.result === undefined || res.result === null || (typeof res.result === "number" && isNaN(res.result))) {
                throw new Error();
            }
            setData(res);
            setStepIdx(0);
            setRan(true);
            setError("");
        } catch {
            setError("Invalid expression. Use numeric operands and operators + - * / ^, space-separated.");
            setRan(false);
            setData(null);
        }
    }

    const step = data ? data.steps[stepIdx] : null;
    const examples = EVAL_EXAMPLES[mode];

    return (
        <Card>
            <CardTitle>Evaluate Postfix / Prefix — Animated</CardTitle>
            <div className="flex gap-2 mb-4">
                {["postfix", "prefix"].map((m) => (
                    <button key={m}
                        onClick={() => { setMode(m); reset(EVAL_EXAMPLES[m][0].expr); }}
                        className={`px-4 py-2 rounded-xl text-sm font-bold transition capitalize
                            ${mode === m ? "bg-orange-700 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                        Evaluate {m}
                    </button>
                ))}
            </div>

            <div className="flex gap-2 mb-4 flex-wrap">
                {examples.map((ex) => (
                    <button key={ex.expr} onClick={() => reset(ex.expr)}
                        className="text-xs px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-full font-mono transition">
                        {ex.label}
                    </button>
                ))}
            </div>

            <div className="flex gap-2 mb-4">
                <input
                    value={input}
                    onChange={(e) => { setInput(e.target.value); reset(); }}
                    onKeyDown={(e) => e.key === "Enter" && run()}
                    className={`flex-1 bg-slate-950 border rounded-xl px-3 py-2 text-white font-mono text-sm focus:outline-none transition
                        ${error ? "border-red-500 focus:border-red-400" : "border-slate-700 focus:border-orange-500"}`}
                    placeholder={mode === "postfix" ? "e.g. 3 4 2 * +" : "e.g. + 3 * 4 2"} />
                <button onClick={run} className="bg-orange-500 hover:bg-orange-400 text-black px-5 py-2 rounded-xl font-bold text-sm transition-all">Evaluate</button>
            </div>

            {error && (
                <div className="flex items-start gap-2 bg-red-950 border border-red-700 rounded-xl px-4 py-3 mb-4">
                    <span className="text-red-400 mt-0.5">⚠</span>
                    <p className="text-red-300 text-sm">{error}
                        <span className="block text-red-400/70 text-xs mt-1">
                            {mode === "postfix"
                                ? "Example postfix: 3 4 2 * +   (tokens separated by spaces)"
                                : "Example prefix:  + 3 * 4 2   (tokens separated by spaces)"}
                        </span>
                    </p>
                </div>
            )}

            {ran && data && (
                <>
                    <div className="bg-slate-950 border border-orange-700 rounded-xl p-4 mb-5 flex flex-wrap gap-8 items-center">
                        <div>
                            <p className="text-xs text-slate-500 mb-1 capitalize">{mode} expression</p>
                            <p className="font-mono text-white font-bold">{input}</p>
                        </div>
                        <div className="text-orange-400 text-2xl">=</div>
                        <div>
                            <p className="text-xs text-slate-500 mb-1">Result</p>
                            <p className="font-mono text-orange-300 font-bold text-3xl">{
                                typeof data.result === "number"
                                    ? (Number.isInteger(data.result) ? data.result : data.result.toFixed(4))
                                    : data.result
                            }</p>
                        </div>
                    </div>

                    {/* Step controller */}
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-slate-400 text-sm">Step {stepIdx + 1} / {data.steps.length}</span>
                        <div className="flex gap-2">
                            <button onClick={() => setStepIdx(0)} disabled={stepIdx === 0}
                                className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏮</button>
                            <button onClick={() => setStepIdx((s) => Math.max(0, s - 1))} disabled={stepIdx === 0}
                                className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">◀</button>
                            <button onClick={() => setStepIdx((s) => Math.min(data.steps.length - 1, s + 1))} disabled={stepIdx === data.steps.length - 1}
                                className="px-3 py-1 bg-orange-700 hover:bg-orange-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">▶</button>
                            <button onClick={() => setStepIdx(data.steps.length - 1)} disabled={stepIdx === data.steps.length - 1}
                                className="px-3 py-1 bg-slate-700 hover:bg-slate-600 disabled:opacity-30 text-white rounded-lg text-xs font-bold">⏭</button>
                        </div>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-1.5 mb-4">
                        <div className="bg-orange-500 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${((stepIdx + 1) / data.steps.length) * 100}%` }} />
                    </div>

                    {step && (
                        <div className="bg-slate-950 rounded-xl p-4 border border-slate-700 mb-4">
                            <div className="flex flex-wrap gap-6 mb-4 items-start">
                                <div className="flex items-center gap-2">
                                    <span className="text-slate-500 text-xs">Token:</span>
                                    <span className="font-mono font-bold text-orange-300 text-xl bg-orange-950 px-3 py-1 rounded">{step.token}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-slate-500 text-xs">Action:</span>
                                    <span className={`text-xs font-bold px-3 py-1 rounded font-mono
                                        ${step.action === "Push" ? "bg-blue-900 text-blue-300" : "bg-orange-900 text-orange-300"}`}>
                                        {step.action}
                                    </span>
                                </div>
                                <div className="text-slate-400 text-sm italic flex-1">{step.note}</div>
                            </div>
                            <StackStrip stack={step.stack} label="Operand Stack (numbers)" />
                        </div>
                    )}

                    <details>
                        <summary className="cursor-pointer text-orange-400 text-sm font-semibold hover:text-orange-300 select-none">
                            📋 Show full evaluation trace
                        </summary>
                        <StepTable steps={data.steps} hasOutput={false} />
                    </details>
                </>
            )}
        </Card>
    );
}

/* ─────────────────────────────────────────
   Notation Cheat Sheet
───────────────────────────────────────── */
function NotationCheatSheet() {
    const rows = [
        { infix: "A + B",       postfix: "A B +",     prefix: "+ A B" },
        { infix: "A + B * C",   postfix: "A B C * +", prefix: "+ A * B C" },
        { infix: "(A + B) * C", postfix: "A B + C *", prefix: "* + A B C" },
        { infix: "A * B + C * D", postfix: "A B * C D * +", prefix: "+ * A B * C D" },
        { infix: "A ^ B + C",   postfix: "A B ^ C +", prefix: "+ ^ A B C" },
        { infix: "(A + B) * (C - D)", postfix: "A B + C D - *", prefix: "* + A B - C D" },
    ];
    return (
        <Card>
            <CardTitle>Notation Comparison Table</CardTitle>
            <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <table className="w-full text-[7px] min-[380px]:text-[8px] sm:text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs lg:text-sm border-collapse">
                    <thead>
                        <tr className="bg-slate-700">
                            <th className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 text-left text-white font-semibold rounded-tl-lg">Infix</th>
                            <th className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 text-left text-cyan-300 font-semibold">Postfix (RPN)</th>
                            <th className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 text-left text-purple-300 font-semibold rounded-tr-lg">Prefix (Polish)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((r, i) => (
                            <tr key={i} className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-800/60" : "bg-slate-800/20"}`}>
                                <td className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 font-mono text-white">{r.infix}</td>
                                <td className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 font-mono text-cyan-300">{r.postfix}</td>
                                <td className="px-1 py-1.5 sm:px-2 sm:py-2 lg:px-4 font-mono text-purple-300">{r.prefix}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-4 grid sm:grid-cols-3 gap-3 text-xs text-slate-400">
                <div className="bg-slate-950 rounded-lg p-3">
                    <p className="text-white font-bold mb-1">Infix</p>
                    Operator between operands. Natural for humans, needs parentheses for disambiguation.
                </div>
                <div className="bg-slate-950 rounded-lg p-3">
                    <p className="text-cyan-300 font-bold mb-1">Postfix (RPN)</p>
                    Operator after operands. No parentheses needed. Used by calculators (HP), stack machines.
                </div>
                <div className="bg-slate-950 rounded-lg p-3">
                    <p className="text-purple-300 font-bold mb-1">Prefix (Polish)</p>
                    Operator before operands. Used in LISP, functional languages. Evaluated right-to-left with stack.
                </div>
            </div>
        </Card>
    );
}

/* ─────────────────────────────────────────
   Algorithms Summary Cards
───────────────────────────────────────── */
function AlgoSummary() {
    const algos = [
        {
            title: "Infix → Postfix (Shunting-Yard)",
            color: "border-cyan-600",
            steps: [
                "Scan left to right token by token",
                "Operand → immediately append to output",
                "Operator → pop stack while top has ≥ precedence (left-assoc) or > (right-assoc like ^), then push",
                "( → push onto stack",
                ") → pop and output until matching ( found; discard both parens",
                "End → pop all remaining operators to output",
            ],
            complexity: "O(n) time, O(n) space",
        },
        {
            title: "Infix → Prefix (Reverse trick)",
            color: "border-purple-600",
            steps: [
                "Reverse the infix string (swap ( ↔ ))",
                "Apply Infix → Postfix algorithm on reversed string",
                "Reverse the postfix result → this is the prefix",
            ],
            complexity: "O(n) time, O(n) space",
        },
        {
            title: "Postfix Evaluation",
            color: "border-emerald-600",
            steps: [
                "Scan left to right",
                "Number → push onto stack",
                "Operator → pop top two values (b then a), compute a OP b, push result",
                "End → stack top is the answer",
            ],
            complexity: "O(n) time, O(n) space",
        },
        {
            title: "Prefix Evaluation",
            color: "border-orange-600",
            steps: [
                "Scan right to left (or push tokens, process from back)",
                "Number → push onto stack",
                "Operator → pop top two values (a then b), compute a OP b, push result",
                "End → stack top is the answer",
            ],
            complexity: "O(n) time, O(n) space",
        },
        {
            title: "Postfix → Infix",
            color: "border-yellow-600",
            steps: [
                "Scan left to right",
                "Operand → push as string",
                "Operator → pop b then a, push \"(a OP b)\" as string",
                "Final stack item is the infix expression",
            ],
            complexity: "O(n) time, O(n) space",
        },
        {
            title: "Prefix → Infix",
            color: "border-pink-600",
            steps: [
                "Scan right to left",
                "Operand → push as string",
                "Operator → pop a then b, push \"(a OP b)\" as string",
                "Final stack item is the infix expression",
            ],
            complexity: "O(n) time, O(n) space",
        },
    ];

    return (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {algos.map((a) => (
                <div key={a.title} className={`bg-slate-800/60 border border-slate-700/50 rounded-xl p-4 border-l-4 ${a.color}`}>
                    <p className="text-white font-bold text-sm mb-3">{a.title}</p>
                    <ol className="text-slate-400 text-xs space-y-1 list-decimal pl-4 mb-3">
                        {a.steps.map((s, i) => <li key={i}>{s}</li>)}
                    </ol>
                    <p className="text-xs font-mono text-slate-500">⏱ {a.complexity}</p>
                </div>
            ))}
        </div>
    );
}

/* ─────────────────────────────────────────
   Quiz
───────────────────────────────────────── */

const questions = [
    {
        question: "What ordering principle does a Stack follow?",
        options: ["FIFO (First In First Out)", "LIFO (Last In First Out)", "Random Order", "Priority Order"],
        answer: "LIFO (Last In First Out)",
        explanation: "A Stack follows LIFO — the last element pushed onto the stack is the first one to be popped off, like a stack of plates.",
    },
    {
        question: "What is the time complexity of the Push operation on a stack?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
        answer: "O(1)",
        explanation: "Push only adds an element at the top — whether array-based (write + increment index) or linked-list based (new head node) — both are constant time.",
    },
    {
        question: "What is the time complexity of the Pop operation on a stack?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        answer: "O(1)",
        explanation: "Pop only removes the top element — a constant-time operation regardless of how many elements are below it.",
    },
    {
        question: "What happens when you try to Push onto a stack that has reached its maximum capacity?",
        options: ["Stack Underflow", "Stack Overflow", "Segmentation fault always", "Nothing, it auto-resizes"],
        answer: "Stack Overflow",
        explanation: "Attempting to push onto a full, fixed-size stack causes a Stack Overflow condition.",
    },
    {
        question: "What happens when you try to Pop from an empty stack?",
        options: ["Stack Overflow", "Stack Underflow", "It returns 0 silently", "Stack doubles in size"],
        answer: "Stack Underflow",
        explanation: "Popping from an empty stack is called Stack Underflow — there's nothing to remove.",
    },
    {
        question: "Which operation lets you view the top element WITHOUT removing it?",
        options: ["Pop", "Push", "Peek (or Top)", "isEmpty"],
        answer: "Peek (or Top)",
        explanation: "Peek/Top returns the value at the top of the stack but leaves the stack unchanged.",
    },
    {
        question: "Which real-world data structure naturally models a stack?",
        options: ["A queue at a ticket counter", "A stack of plates", "A circular roundabout", "A phone book"],
        answer: "A stack of plates",
        explanation: "You can only add or remove a plate from the top — a perfect physical analogy for LIFO behavior.",
    },
    {
        question: "Which built-in mechanism in programming languages is itself implemented using a stack?",
        options: ["The heap (dynamic memory)", "The function call stack (for recursion)", "Hash tables", "Linked lists"],
        answer: "The function call stack (for recursion)",
        explanation: "Each function call pushes a new stack frame; returning pops that frame — why deep recursion can cause a real Stack Overflow.",
    },
    {
        question: "What is the main disadvantage of implementing a stack using a fixed-size array?",
        options: [
            "Push and Pop become O(n)",
            "The stack has a maximum capacity and can overflow",
            "It cannot store integers",
            "It requires more memory than a linked list always",
        ],
        answer: "The stack has a maximum capacity and can overflow",
        explanation: "An array-based stack is allocated with a fixed size upfront, so once full, further pushes cause overflow.",
    },
    {
        question: "What is an advantage of implementing a stack using a linked list instead of an array?",
        options: [
            "Push and Pop are faster (O(1) vs O(n))",
            "No fixed size limit — it can grow dynamically without resizing",
            "It uses less memory per element",
            "It allows random access to any element in O(1)",
        ],
        answer: "No fixed size limit — it can grow dynamically without resizing",
        explanation: "A linked-list stack allocates a new node for each push, naturally growing and shrinking with demand.",
    },
    {
        question: "In a linked-list implementation of a stack, where does Push insert the new node?",
        options: ["At the end (tail) of the list", "At the beginning (head) of the list", "In the middle", "In sorted order"],
        answer: "At the beginning (head) of the list",
        explanation: "Inserting at the head keeps Push and Pop both O(1) — the head always represents the top of the stack.",
    },
    {
        question: "Which classic problem is most efficiently solved using a stack?",
        options: ["Finding the shortest path in a graph", "Checking for balanced parentheses in an expression", "Sorting an array", "Finding the median of a dataset"],
        answer: "Checking for balanced parentheses in an expression",
        explanation: "Push opening brackets and pop when a matching closing bracket appears — if the stack empties exactly when the expression ends, the brackets are balanced.",
    },
    {
        question: "Which graph/tree traversal algorithm commonly uses a stack?",
        options: ["Breadth-First Search (BFS)", "Depth-First Search (DFS)", "Dijkstra's Algorithm", "Binary Search"],
        answer: "Depth-First Search (DFS)",
        explanation: "DFS explores as deep as possible before backtracking — exactly the LIFO behavior a stack provides.",
    },
    {
        question: "Which algorithm converts Infix to Postfix expressions using a stack?",
        options: ["Shunting-yard algorithm (operator stack)", "Dijkstra's shortest path", "Binary search", "Merge sort"],
        answer: "Shunting-yard algorithm (operator stack)",
        explanation: "The Shunting-yard algorithm uses a stack to hold operators temporarily while building the postfix output based on operator precedence.",
    },
    {
        question: "How is a Postfix expression like \"2 3 4 * +\" evaluated using a stack?",
        options: [
            "Push all operators first, then numbers",
            "Push operands; when an operator is seen, pop the top two operands, apply it, and push the result back",
            "Use two separate stacks for numbers and operators always",
            "Postfix expressions cannot be evaluated with a stack",
        ],
        answer: "Push operands; when an operator is seen, pop the top two operands, apply it, and push the result back",
        explanation: "Scanning left to right: push 2, push 3, push 4, see '*' → pop 4,3 → push 12, see '+' → pop 12,2 → push 14. Final top (14) is the answer.",
    },
    {
        question: "Which everyday software feature is implemented using a stack?",
        options: ["Browser's Back button history", "Auto-complete suggestions", "Spell checker", "File compression"],
        answer: "Browser's Back button history",
        explanation: "Each visited page is pushed onto a history stack; clicking 'Back' pops the most recently visited page.",
    },
    {
        question: "Undo functionality in text editors (Ctrl+Z) is typically implemented using:",
        options: ["A queue", "A stack of previous states/actions", "A hash map", "A binary search tree"],
        answer: "A stack of previous states/actions",
        explanation: "Each edit is pushed onto an undo stack; pressing Ctrl+Z pops the most recent action and reverses it.",
    },
    {
        question: "What is the space complexity of a stack holding n elements?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(n)",
        explanation: "A stack must store all n elements currently pushed onto it, so its space usage scales linearly.",
    },
    {
        question: "Can you access the 3rd element from the bottom of a stack directly?",
        options: ["Yes, in O(1) using indexing", "No — only the top element is accessible at any time", "Yes, but only in linked-list stacks", "Yes, using binary search"],
        answer: "No — only the top element is accessible at any time",
        explanation: "A stack strictly restricts access to the top element only — to reach one below, you must pop everything above it.",
    },
    {
        question: "In C++, which header provides the built-in stack container?",
        options: ["<vector>", "<stack>", "<queue>", "<list>"],
        answer: "<stack>",
        explanation: "The C++ STL provides std::stack in the <stack> header, offering push(), pop(), top(), empty(), and size().",
    },
    {
        question: "By default, what underlying container does C++'s std::stack use?",
        options: ["std::vector", "std::list", "std::deque", "std::array"],
        answer: "std::deque",
        explanation: "std::stack is an adapter that uses std::deque internally by default.",
    },
    {
        question: "Which of these is NOT a standard stack operation?",
        options: ["Push", "Pop", "Peek/Top", "Enqueue"],
        answer: "Enqueue",
        explanation: "Enqueue is a Queue operation. Stacks use Push, Pop, and Peek/Top — there is no 'enqueue' in a stack.",
    },
    {
        question: "What does isEmpty() typically check in a stack implementation?",
        options: ["If the top pointer/index is at its initial 'empty' position (e.g., -1)", "If all elements are zero", "If the stack is sorted", "If push() was ever called"],
        answer: "If the top pointer/index is at its initial 'empty' position (e.g., -1)",
        explanation: "Array-based stacks track a 'top' index starting at -1; isEmpty() returns true when top == -1.",
    },
    {
        question: "What is the correct order of operations when evaluating postfix \"5 1 2 + 4 * + 3 -\"?",
        options: ["14", "17", "10", "20"],
        answer: "14",
        explanation: "Step by step: push 5, push 1, push 2; '+' → 3; push 4; '*' → 12; '+' → 17; push 3; '-' → 14.",
    },
    {
        question: "In Infix → Postfix, what happens when we encounter a '(' ?",
        options: ["Output it immediately", "Push it onto the operator stack", "Pop until '(' is found", "Discard it"],
        answer: "Push it onto the operator stack",
        explanation: "'(' is pushed onto the stack and acts as a sentinel — operators are NOT popped past it until the matching ')' is found.",
    },
    {
        question: "In Infix → Postfix, when does the '^' (power) operator NOT pop the previous '^' on the stack?",
        options: ["Never — always pop", "When ^ is right-associative (always)", "When ^ has lower precedence", "When stack is empty"],
        answer: "When ^ is right-associative (always)",
        explanation: "'^' is right-associative: A^B^C = A^(B^C). So we only pop operators with STRICTLY higher precedence, not equal, preserving right-to-left grouping.",
    },
    {
        question: "Which of the following problems is commonly solved with a 'Monotonic Stack' technique?",
        options: ["Finding the Next Greater Element for each array element", "Sorting an array", "Finding the median of a stream", "Binary search on a rotated array"],
        answer: "Finding the Next Greater Element for each array element",
        explanation: "A monotonic stack maintains elements in increasing or decreasing order, letting you efficiently find the next/previous greater or smaller element in O(n) total time.",
    },
    {
        question: "What is the time complexity of evaluating a fully formed postfix expression using a stack?",
        options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
        answer: "O(n)",
        explanation: "Each token is processed exactly once with O(1) push/pop work, giving O(n) total for n tokens.",
    },
    {
        question: "Which of the following is TRUE about a stack's memory usage compared to a queue?",
        options: [
            "A stack always uses more memory than a queue",
            "Both use O(n) memory — depends on implementation, not the ADT type",
            "A stack always uses less memory than a queue",
            "Stacks cannot use linked lists",
        ],
        answer: "Both use O(n) memory — depends on implementation, not the ADT type",
        explanation: "Both stacks and queues store n elements requiring O(n) space; exact overhead depends on array vs linked list, not on the abstract type.",
    },
    {
        question: "Why is recursion sometimes described as an 'implicit stack' technique?",
        options: [
            "Because recursive calls use a hash map internally",
            "Because each call automatically pushes a frame onto the call stack, and returning pops it — mirroring manual stack push/pop",
            "Because recursion is always slower than loops",
            "Because recursive functions cannot use local variables",
        ],
        answer: "Because each call automatically pushes a frame onto the call stack, and returning pops it — mirroring manual stack push/pop",
        explanation: "Any recursive algorithm can be rewritten iteratively using an explicit stack to manually manage the same push/pop behavior the call stack handles automatically.",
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
                <span className="text-slate-400 text-sm whitespace-nowrap">{current + 1} / {questions.length}</span>
            </div>
            <p className="text-sm text-cyan-400 font-semibold mb-2 tracking-wide uppercase">Question {current + 1}</p>
            <h3 className="text-sm sm:text-base lg:text-xl text-white mb-3 sm:mb-4 lg:mb-6 leading-5 sm:leading-6 lg:leading-8">{q.question}</h3>
            <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4">
                {q.options.map((opt, i) => {
                    let style = "bg-slate-800 hover:bg-slate-700 border border-transparent text-slate-200";
                    if (selected) {
                        if (opt === q.answer) style = "bg-green-500/20 border border-green-500 text-green-300";
                        else if (opt === selected) style = "bg-red-500/20 border border-red-500 text-red-300";
                        else style = "bg-slate-800 border border-transparent text-slate-500 opacity-60";
                    }
                    return (
                        <button key={i} onClick={() => choose(opt)}
                            className={`p-2 sm:p-3 lg:p-4 rounded-lg sm:rounded-xl text-left transition-all text-[9px] sm:text-xs lg:text-sm font-medium leading-snug ${style} ${!selected ? "cursor-pointer" : "cursor-default"}`}>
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

function Stack() {
    return (
        <div className="bg-slate-950 min-h-screen text-white ">
            <Navbar />
            <div className="w-full max-w-none px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 lg:py-16">

                {/* HERO */}
                <div className="mb-14">
                    <p className="text-cyan-500 text-sm font-semibold tracking-widest uppercase mb-3">Data Structures</p>
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 lg:mb-6">Stack</h1>
                    <p className="text-sm sm:text-base lg:text-xl text-slate-300 leading-6 sm:leading-7 lg:leading-9 max-w-3xl">
                        A Stack is a linear data structure that follows the
                        <span className="text-cyan-400 font-semibold"> LIFO (Last In, First Out)</span> principle.
                        The last element inserted is the first one removed — just like a stack of plates,
                        you can only add or remove from the top. It powers function calls, undo features,
                        expression evaluation, and backtracking algorithms across computer science.
                    </p>

                    <div className="flex flex-wrap gap-2 mt-6">
                        {["Push O(1)", "Pop O(1)", "Peek O(1)", "Space O(n)", "LIFO order"].map((chip) => (
                            <span key={chip} className="bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-semibold px-3 py-1.5 rounded-full">
                                {chip}
                            </span>
                        ))}
                    </div>
                </div>

                {/* OVERVIEW */}
                <Section id="overview">
                    <SectionTitle>Stack — At a Glance</SectionTitle>
                    <ComplexityBar push="O(1)" pop="O(1)" peek="O(1)" space="O(n)" structure="Array or Linked List" />
                    <div className="grid lg:grid-cols-2 gap-4">
                        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">📚 Core Operations</h3>
                            <ul className="text-slate-300 text-sm leading-7 list-disc pl-5">
                                <li><span className="text-cyan-400 font-semibold">push(x)</span> — add element x to the top</li>
                                <li><span className="text-cyan-400 font-semibold">pop()</span> — remove and return the top element</li>
                                <li><span className="text-cyan-400 font-semibold">peek() / top()</span> — view the top without removing it</li>
                                <li><span className="text-cyan-400 font-semibold">isEmpty()</span> — check if the stack has no elements</li>
                                <li><span className="text-cyan-400 font-semibold">isFull()</span> — check capacity (array-based only)</li>
                            </ul>
                        </div>
                        <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-5">
                            <h3 className="text-cyan-300 font-bold mb-3">⚠️ Error States</h3>
                            <p className="text-slate-300 text-sm leading-7">
                                <span className="text-red-400 font-semibold">Stack Overflow</span> — pushing onto a full (fixed-size) stack.<br /><br />
                                <span className="text-red-400 font-semibold">Stack Underflow</span> — popping from an empty stack.<br /><br />
                                Both must be explicitly checked in array-based implementations to avoid undefined behavior.
                            </p>
                        </div>
                    </div>
                </Section>

                {/* LIVE VISUALIZER */}
                <Section id="visualizer">
                    <SectionTitle>Try It Yourself</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-sm lg:text-lg mb-3 sm:mb-4 lg:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Push values onto the stack and pop them off — notice how you can only ever touch the
                        <span className="text-cyan-400 font-semibold"> top</span> element. This restriction is what
                        makes a stack a stack.
                    </p>
                    <StackVisualizer />
                </Section>

                {/* ARRAY IMPLEMENTATION */}
                <Section id="array-impl">
                    <SectionTitle>Array-Based Implementation</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-sm lg:text-lg mb-3 sm:mb-4 lg:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        The simplest way to implement a stack: use a fixed-size array and a
                        <span className="text-cyan-400 font-semibold"> top</span> index that tracks the position
                        of the most recently pushed element. Starts at <span className="font-mono text-cyan-400">-1</span> when empty.
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
                        <Card className="mb-0">
                            <CardTitle>C Code — Array-Based Stack</CardTitle>
                            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
#define MAX 100

int stack[MAX];
int top = -1;  // empty stack

int isEmpty() { return top == -1; }
int isFull()  { return top == MAX - 1; }

void push(int val) {
    if (isFull()) { printf("Stack Overflow!\\n"); return; }
    stack[++top] = val;   // increment top, then insert
}

int pop() {
    if (isEmpty()) { printf("Stack Underflow!\\n"); return -1; }
    return stack[top--];  // return value, then decrement top
}

int peek() {
    if (isEmpty()) { printf("Stack is empty!\\n"); return -1; }
    return stack[top];
}

int main() {
    push(10); push(20); push(30);
    printf("Top element: %d\\n", peek());  // 30
    printf("Popped: %d\\n", pop());         // 30
    printf("Popped: %d\\n", pop());         // 20
    printf("Top element: %d\\n", peek());  // 10
    return 0;
}`}
                            </pre>
                        </Card>

                        <Card className="mb-0">
                            <CardTitle>C++ Code — Array-Based Stack (Class)</CardTitle>
                            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <iostream>
using namespace std;
#define MAX 100

class Stack {
    int arr[MAX];
    int top;
public:
    Stack() { top = -1; }
    bool isEmpty() { return top == -1; }
    bool isFull()  { return top == MAX - 1; }
    void push(int val) {
        if (isFull()) { cout << "Stack Overflow!" << endl; return; }
        arr[++top] = val;
    }
    int pop() {
        if (isEmpty()) { cout << "Stack Underflow!" << endl; return -1; }
        return arr[top--];
    }
    int peek() { return isEmpty() ? -1 : arr[top]; }
};

int main() {
    Stack s;
    s.push(10); s.push(20); s.push(30);
    cout << "Top: " << s.peek() << endl;  // 30
    cout << "Pop: " << s.pop()  << endl;  // 30
    cout << "Pop: " << s.pop()  << endl;  // 20
    return 0;
}`}
                            </pre>
                        </Card>
                    </div>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Why <span className="font-mono">stack[++top]</span> and not <span className="font-mono">stack[top++]</span>?</h3>
                        <p className="text-slate-300 leading-7">
                            <span className="font-mono text-cyan-400">++top</span> increments <span className="font-mono">top</span> FIRST,
                            then uses the new value to index — correctly pointing to the next free slot before inserting.
                            Using <span className="font-mono text-red-400">top++</span> would insert at the OLD top first, overwriting the
                            current top element. The same logic applies in reverse for pop: <span className="font-mono text-cyan-400">stack[top--]</span> reads
                            the current top, then decrements.
                        </p>
                    </NoteBox>
                </Section>

                {/* LINKED LIST IMPLEMENTATION */}
                <Section id="linkedlist-impl">
                    <SectionTitle>Linked-List-Based Implementation</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-sm lg:text-lg mb-3 sm:mb-4 lg:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Instead of a fixed array, each element is a node with a pointer to the node below it.
                        The <span className="text-cyan-400 font-semibold">head</span> of the list always represents the
                        <span className="text-cyan-400 font-semibold"> top</span> of the stack — no size limit, no overflow
                        (until memory itself runs out).
                    </p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
                        <Card className="mb-0">
                            <CardTitle>C Code — Linked List Stack</CardTitle>
                            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* top = NULL;

int isEmpty()  { return top == NULL; }

void push(int val) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = top;   // new node points to old top
    top = newNode;         // new node becomes the top
}

int pop() {
    if (isEmpty()) { printf("Stack Underflow!\\n"); return -1; }
    struct Node* temp = top;
    int val = temp->data;
    top = top->next;       // move top pointer down
    free(temp);
    return val;
}

int peek() { return isEmpty() ? -1 : top->data; }

int main() {
    push(10); push(20); push(30);
    printf("Top: %d\\n", peek());  // 30
    printf("Pop: %d\\n", pop());   // 30
    printf("Pop: %d\\n", pop());   // 20
    return 0;
}`}
                            </pre>
                        </Card>

                        <Card className="mb-0">
                            <CardTitle>C++ Code — Linked List Stack</CardTitle>
                            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

class Stack {
    Node* top;
public:
    Stack() : top(nullptr) {}
    bool isEmpty() { return top == nullptr; }
    void push(int val) {
        Node* newNode = new Node(val);
        newNode->next = top;
        top = newNode;
    }
    int pop() {
        if (isEmpty()) { cout << "Stack Underflow!" << endl; return -1; }
        Node* temp = top;
        int val = temp->data;
        top = top->next;
        delete temp;
        return val;
    }
    int peek() { return isEmpty() ? -1 : top->data; }
};

int main() {
    Stack s;
    s.push(10); s.push(20); s.push(30);
    cout << "Top: " << s.peek() << endl;  // 30
    cout << "Pop: " << s.pop()  << endl;  // 30
    return 0;
}`}
                            </pre>
                        </Card>
                    </div>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">Array vs Linked List — Trade-offs</h3>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-300">
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-2">Array-Based</p>
                                <ul className="list-disc pl-4 space-y-1">
                                    <li>Fixed maximum size — can overflow</li>
                                    <li>Better cache locality (contiguous memory)</li>
                                    <li>No per-node pointer overhead</li>
                                    <li>Simple, fast for small/bounded stacks</li>
                                </ul>
                            </div>
                            <div className="bg-slate-950 rounded-xl p-4">
                                <p className="text-cyan-400 font-bold mb-2">Linked-List-Based</p>
                                <ul className="list-disc pl-4 space-y-1">
                                    <li>Dynamic size — grows as needed</li>
                                    <li>No overflow (until memory exhausted)</li>
                                    <li>Extra memory per node (pointer overhead)</li>
                                    <li>Worse cache locality (scattered memory)</li>
                                </ul>
                            </div>
                        </div>
                    </TipBox>
                </Section>

                {/* STL STACK */}
                <Section id="stl">
                    <SectionTitle>Using the Built-In Stack (C++ STL)</SectionTitle>
                    <p className="text-slate-300 text-xs sm:text-sm lg:text-lg mb-3 sm:mb-4 lg:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        In real-world C++ code, you rarely write a stack from scratch — the STL provides
                        <span className="text-cyan-400 font-semibold"> std::stack</span>, a ready-made, well-tested container adapter.
                    </p>
                    <Card>
                        <CardTitle>C++ Code — std::stack</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<int> s;       // uses std::deque internally by default

    s.push(10); s.push(20); s.push(30);

    cout << "Top:   " << s.top()  << endl;  // 30
    s.pop();
    cout << "Top:   " << s.top()  << endl;  // 20
    cout << "Size:  " << s.size() << endl;  // 2
    cout << "Empty? " << (s.empty() ? "Yes" : "No") << endl; // No

    return 0;
}`}
                        </pre>
                    </Card>
                </Section>

                {/* APPLICATIONS */}
                <Section id="applications">
                    <SectionTitle>Real-World Applications</SectionTitle>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[
                            { title: "Function Call Stack",      desc: "Every function call pushes a stack frame (locals, return address); returning pops it. This is also why deep/infinite recursion causes a real Stack Overflow." },
                            { title: "Undo / Redo",              desc: "Each action is pushed onto an undo stack. Ctrl+Z pops the most recent action and reverses it." },
                            { title: "Browser History",          desc: "Visited pages are pushed onto a history stack; the Back button pops the most recently visited page." },
                            { title: "Balanced Parentheses",     desc: "Push opening brackets; pop on matching closing brackets. Balanced if the stack is empty at the end." },
                            { title: "Expression Evaluation",    desc: "Postfix/prefix expressions are evaluated using a single stack of operands — no precedence rules needed at evaluation time." },
                            { title: "Infix → Postfix",          desc: "The Shunting-Yard algorithm uses an operator stack to reorder expressions based on precedence and associativity." },
                            { title: "DFS (Depth-First Search)", desc: "Explores as deep as possible before backtracking — naturally expressed with an explicit stack or recursive call stack." },
                            { title: "Backtracking Algorithms",  desc: "Maze solving, N-Queens, and Sudoku solvers use a stack (explicit or recursive) to try a path and undo it on failure." },
                        ].map(({ title, desc }) => (
                            <div key={title} className="bg-slate-800/60 border border-slate-700/50 rounded-lg sm:rounded-xl p-2.5 sm:p-3 lg:p-4 min-w-0">
                                <p className="text-cyan-400 font-bold mb-1">{title}</p>
                                <p className="text-slate-400 text-sm leading-6">{desc}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* BALANCED PARENTHESES WALKTHROUGH */}
                <Section id="balanced">
                    <SectionTitle>Balanced Parentheses — Step by Step</SectionTitle>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
                        <Card className="mb-0">
                            <CardTitle>Walkthrough</CardTitle>
                            <div className="bg-slate-950 p-5 rounded-xl text-sm leading-7 text-slate-300">
                                <p className="text-cyan-400 font-semibold mb-2">Input: {"{ ( a + b ) * [ c - d ] }"}</p>
                                <p>'{'{'}'  → push → stack: [ {'{'} ]</p>
                                <p>'('  → push → stack: [ {'{'}, ( ]</p>
                                <p>'a', '+', 'b' → ignored (not brackets)</p>
                                <p>')'  → pop, check it matches '(' ✓ → stack: [ {'{'} ]</p>
                                <p>'*'  → ignored</p>
                                <p>'['  → push → stack: [ {'{'}, [ ]</p>
                                <p>'c', '-', 'd' → ignored</p>
                                <p>']'  → pop, check it matches '[' ✓ → stack: [ {'{'} ]</p>
                                <p>'{'}'}'  → pop, check it matches '{'{'}' ✓ → stack: [ ] (empty)</p>
                                <p className="text-green-400 mt-2">✓ Stack is empty at the end → expression is BALANCED</p>
                            </div>
                        </Card>

                        <Card className="mb-0">
                            <CardTitle>C++ Code — Balanced Parentheses Check</CardTitle>
                            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <iostream>
#include <stack>
using namespace std;

bool isMatching(char open, char close) {
    return (open == '(' && close == ')') ||
           (open == '{' && close == '}') ||
           (open == '[' && close == ']');
}

bool isBalanced(string expr) {
    stack<char> st;
    for (char ch : expr) {
        if (ch == '(' || ch == '{' || ch == '[') {
            st.push(ch);
        } else if (ch == ')' || ch == '}' || ch == ']') {
            if (st.empty() || !isMatching(st.top(), ch))
                return false;
            st.pop();
        }
    }
    return st.empty();
}

int main() {
    cout << isBalanced("{(a+b)*[c-d]}") << endl;  // 1 (true)
    cout << isBalanced("[(])")          << endl;  // 0 (false)
    return 0;
}`}
                            </pre>
                        </Card>
                    </div>

                    <NoteBox>
                        <h3 className="text-xl font-bold text-yellow-400 mb-2">Two ways this check fails</h3>
                        <p className="text-slate-300 leading-7">
                            1) A closing bracket appears but the stack is <span className="text-red-400 font-semibold">empty</span> or its
                            top doesn't match — an unmatched closing bracket.<br />
                            2) The expression ends but the stack is <span className="text-red-400 font-semibold">not empty</span> — one or more
                            opening brackets were never closed.
                        </p>
                    </NoteBox>
                </Section>

                {/* ═══════════════════════════════════════════════════════════
                    EXPRESSION CONVERSIONS & EVALUATION  (NEW SECTION)
                ═══════════════════════════════════════════════════════════ */}
                <Section id="expressions">
                    <SectionTitle>Expression Notations, Conversions & Evaluation</SectionTitle>

                    {/* Why three notations */}
                    <p className="text-slate-300 text-xs sm:text-sm lg:text-lg mb-3 sm:mb-4 lg:mb-6 leading-5 sm:leading-6 lg:leading-8">
                        Arithmetic expressions can be written in three notations, each with different
                        advantages for compilers, calculators, and interpreters. The stack is the
                        universal tool for all conversions and evaluations.
                    </p>

                    <NotationCheatSheet />

                    {/* Precedence table */}
                    <Card>
                        <CardTitle>Operator Precedence & Associativity</CardTitle>
                        <div className="w-full overflow-hidden">
                            <table className="w-full table-fixed text-[8px] sm:text-xs lg:text-sm border-collapse">
                                <thead>
                                    <tr className="bg-slate-700">
                                        <th className="px-1 sm:px-2 lg:px-4 py-1.5 lg:py-2 text-left text-slate-300 rounded-tl-lg break-words">Operator</th>
                                        <th className="px-1 sm:px-2 lg:px-4 py-1.5 lg:py-2 text-left text-slate-300">Symbol</th>
                                        <th className="px-1 sm:px-2 lg:px-4 py-1.5 lg:py-2 text-left text-slate-300 break-words">Precedence</th>
                                        <th className="px-1 sm:px-2 lg:px-4 py-1.5 lg:py-2 text-left text-slate-300 rounded-tr-lg break-words">Associativity</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        ["Power / Exponent", "^", "3 (Highest)", "Right to Left"],
                                        ["Multiplication",   "*", "2",            "Left to Right"],
                                        ["Division",         "/", "2",            "Left to Right"],
                                        ["Addition",         "+", "1",            "Left to Right"],
                                        ["Subtraction",      "-", "1 (Lowest)",   "Left to Right"],
                                    ].map(([name, sym, prec, assoc], i) => (
                                        <tr key={i} className={`border-t border-slate-700 ${i % 2 === 0 ? "bg-slate-800/60" : "bg-slate-800/20"}`}>
                                            <td className="px-1 sm:px-2 lg:px-4 py-1.5 lg:py-2 text-slate-300 break-words leading-tight">{name}</td>
                                            <td className="px-1 sm:px-2 lg:px-4 py-1.5 lg:py-2 font-mono text-cyan-300 font-bold text-xs sm:text-sm lg:text-lg">{sym}</td>
                                            <td className="px-1 sm:px-2 lg:px-4 py-1.5 lg:py-2 text-yellow-300 font-mono break-words leading-tight">{prec}</td>
                                            <td className="px-1 sm:px-2 lg:px-4 py-1.5 lg:py-2 text-slate-400 text-[7px] sm:text-[10px] lg:text-xs break-words leading-tight">{assoc}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="text-slate-500 text-xs mt-3">Parentheses always override precedence regardless of the operator inside.</p>
                    </Card>

                    {/* Algorithm summaries */}
                    <h3 className="text-xl font-bold text-white mb-4 mt-2">Algorithm Summaries</h3>
                    <AlgoSummary />

                    {/* ── Interactive: Infix → Postfix ── */}
                    <h3 className="text-xl font-bold text-white mb-4">🎮 Interactive Conversions</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
                        <InfixPostfixVisualizer />
                        <InfixPrefixVisualizer />
                    </div>
                    <PostfixPrefixToInfix />

                    {/* ── Interactive: Evaluation ── */}
                    <h3 className="text-xl font-bold text-white mb-4 mt-2">🔢 Expression Evaluation</h3>
                    <EvaluationVisualizer />

                    {/* C code for all conversions */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 min-w-0">
                        <Card className="mb-0">
                            <CardTitle>C — Infix to Postfix (Shunting-Yard)</CardTitle>
                            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
#include <string.h>
#include <ctype.h>

#define MAX 100

char stack[MAX];
int top = -1;

void push(char c)    { stack[++top] = c; }
char pop_ch()        { return stack[top--]; }
char peek_ch()       { return stack[top]; }
int  isEmpty()       { return top == -1; }

int precedence(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

int isOperator(char c) {
    return c == '+' || c == '-' || c == '*' || c == '/' || c == '^';
}

/* Infix → Postfix */
void infixToPostfix(char* infix, char* postfix) {
    int k = 0;
    for (int i = 0; infix[i]; i++) {
        char c = infix[i];

        if (isalnum(c)) {
            postfix[k++] = c;  // operand → direct to output
        }
        else if (c == '(') {
            push(c);
        }
        else if (c == ')') {
            while (!isEmpty() && peek_ch() != '(')
                postfix[k++] = pop_ch();
            pop_ch();  // discard '('
        }
        else if (isOperator(c)) {
            // For left-assoc: pop >= prec. For ^ (right-assoc): pop > prec only
            while (!isEmpty() && peek_ch() != '(' &&
                   ((c != '^' && precedence(peek_ch()) >= precedence(c)) ||
                    (c == '^' && precedence(peek_ch()) >  precedence(c))))
            {
                postfix[k++] = pop_ch();
            }
            push(c);
        }
    }
    while (!isEmpty()) postfix[k++] = pop_ch();
    postfix[k] = '\\0';
}

int main() {
    char infix[]   = "A+B*C";
    char postfix[MAX];
    infixToPostfix(infix, postfix);
    printf("Infix:   %s\\n", infix);    // A+B*C
    printf("Postfix: %s\\n", postfix);  // ABC*+

    char infix2[] = "(A+B)*(C-D)";
    infixToPostfix(infix2, postfix);
    printf("Infix:   %s\\n", infix2);   // (A+B)*(C-D)
    printf("Postfix: %s\\n", postfix);  // AB+CD-*

    return 0;
}`}
                            </pre>
                        </Card>

                        <Card className="mb-0">
                            <CardTitle>C — Infix to Prefix</CardTitle>
                            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
#include <string.h>
#include <ctype.h>
#define MAX 100

/* --- reuse push/pop/precedence from above --- */

/* Reverse a string in-place */
void reverseStr(char* s) {
    int n = strlen(s);
    for (int i = 0; i < n / 2; i++) {
        char tmp = s[i]; s[i] = s[n-1-i]; s[n-1-i] = tmp;
    }
}

/* Swap '(' <-> ')' in string */
void swapParens(char* s) {
    for (int i = 0; s[i]; i++) {
        if (s[i] == '(') s[i] = ')';
        else if (s[i] == ')') s[i] = '(';
    }
}

void infixToPrefix(char* infix, char* prefix) {
    char temp[MAX];
    strcpy(temp, infix);

    reverseStr(temp);    // Step 1: reverse
    swapParens(temp);    // Step 2: swap parens

    infixToPostfix(temp, prefix); // Step 3: apply postfix algo

    reverseStr(prefix);  // Step 4: reverse result = prefix!
}

int main() {
    char infix[] = "A+B*C";
    char prefix[MAX];
    infixToPrefix(infix, prefix);
    printf("Infix:  %s\\n", infix);   // A+B*C
    printf("Prefix: %s\\n", prefix);  // +A*BC

    char infix2[] = "(A+B)*(C-D)";
    infixToPrefix(infix2, prefix);
    printf("Infix:  %s\\n", infix2);  // (A+B)*(C-D)
    printf("Prefix: %s\\n", prefix);  // *+AB-CD

    return 0;
}`}
                            </pre>
                        </Card>

                        <Card className="mb-0">
                            <CardTitle>C — Postfix Evaluation</CardTitle>
                            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
#include <stdlib.h>
#include <ctype.h>
#include <math.h>  // for pow()
// compile with: gcc expr.c -lm

#define MAX 100

double stk[MAX];
int top = -1;

void pushD(double v)  { stk[++top] = v; }
double popD()         { return stk[top--]; }

/* Evaluate a space-separated postfix expression */
double evalPostfix(char* expr) {
    char *token = strtok(expr, " ");
    while (token) {
        if (isdigit(token[0]) || (token[0] == '-' && token[1])) {
            pushD(atof(token));   // numeric operand
        } else {
            double b = popD(), a = popD();
            if      (token[0] == '+') pushD(a + b);
            else if (token[0] == '-') pushD(a - b);
            else if (token[0] == '*') pushD(a * b);
            else if (token[0] == '/') pushD(a / b);
            else if (token[0] == '^') pushD(pow(a, b));
        }
        token = strtok(NULL, " ");
    }
    return popD();
}

int main() {
    // Expression: 3 + 4 * 2  →  postfix: "3 4 2 * +"
    char e1[] = "3 4 2 * +";
    printf("3 + 4 * 2 = %.0f\\n", evalPostfix(e1));  // 11

    // Expression: (2 + 3) * (4 - 1)  →  "2 3 + 4 1 - *"
    char e2[] = "2 3 + 4 1 - *";
    printf("(2+3)*(4-1) = %.0f\\n", evalPostfix(e2)); // 15

    // Expression: 2^3 + 4  →  "2 3 ^ 4 +"
    char e3[] = "2 3 ^ 4 +";
    printf("2^3 + 4 = %.0f\\n", evalPostfix(e3));      // 12

    return 0;
}`}
                            </pre>
                        </Card>

                        <Card className="mb-0">
                            <CardTitle>C — Prefix Evaluation</CardTitle>
                            <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>
#include <math.h>
#define MAX 100

double stk[MAX];
int top = -1;
void pushD(double v) { stk[++top] = v; }
double popD()        { return stk[top--]; }

/* Evaluate a space-separated prefix expression.
   Strategy: scan RIGHT to LEFT, push operands,
   apply operator to top two operands when encountered. */
double evalPrefix(char* expr) {
    // Collect tokens
    char *tokens[MAX];
    int  n = 0;
    char buf[MAX];
    strcpy(buf, expr);
    char *tok = strtok(buf, " ");
    while (tok) { tokens[n++] = tok; tok = strtok(NULL, " "); }

    // Process right to left
    for (int i = n - 1; i >= 0; i--) {
        char* t = tokens[i];
        if (isdigit(t[0]) || (t[0] == '-' && t[1])) {
            pushD(atof(t));
        } else {
            double a = popD(), b = popD();
            if      (t[0] == '+') pushD(a + b);
            else if (t[0] == '-') pushD(a - b);
            else if (t[0] == '*') pushD(a * b);
            else if (t[0] == '/') pushD(a / b);
            else if (t[0] == '^') pushD(pow(a, b));
        }
    }
    return popD();
}

int main() {
    // Prefix of "3 + 4 * 2" is "+ 3 * 4 2"
    char e1[] = "+ 3 * 4 2";
    printf("3 + 4*2 = %.0f\\n", evalPrefix(e1));      // 11

    // Prefix of "(2+3)*(4-1)" is "* + 2 3 - 4 1"
    char e2[] = "* + 2 3 - 4 1";
    printf("(2+3)*(4-1) = %.0f\\n", evalPrefix(e2));  // 15

    return 0;
}`}
                            </pre>
                        </Card>
                    </div>

                    <Card>
                        <CardTitle>C++ — All Conversions using std::stack</CardTitle>
                        <pre className="bg-slate-950 p-2.5 sm:p-4 lg:p-5 rounded-lg sm:rounded-xl whitespace-pre-wrap break-words text-green-400 text-[8px] sm:text-[10px] lg:text-sm leading-4 sm:leading-5 lg:leading-7">
{`#include <iostream>
#include <stack>
#include <string>
#include <algorithm>
#include <cmath>
using namespace std;

int prec(char op) {
    if (op == '^') return 3;
    if (op == '*' || op == '/') return 2;
    if (op == '+' || op == '-') return 1;
    return 0;
}

bool isOp(char c) { return string("+-*/^").find(c) != string::npos; }

// ── Infix → Postfix ──────────────────────────────
string infixToPostfix(string expr) {
    stack<char> st;
    string result;
    for (char c : expr) {
        if (isalnum(c)) {
            result += c;
        } else if (c == '(') {
            st.push(c);
        } else if (c == ')') {
            while (!st.empty() && st.top() != '(') {
                result += st.top(); st.pop();
            }
            st.pop();
        } else if (isOp(c)) {
            while (!st.empty() && st.top() != '(' &&
                   ((c != '^' && prec(st.top()) >= prec(c)) ||
                    (c == '^' && prec(st.top()) >  prec(c))))
            {
                result += st.top(); st.pop();
            }
            st.push(c);
        }
    }
    while (!st.empty()) { result += st.top(); st.pop(); }
    return result;
}

// ── Infix → Prefix ───────────────────────────────
string infixToPrefix(string expr) {
    reverse(expr.begin(), expr.end());
    for (char& c : expr) {
        if      (c == '(') c = ')';
        else if (c == ')') c = '(';
    }
    string postfix = infixToPostfix(expr);
    reverse(postfix.begin(), postfix.end());
    return postfix;
}

// ── Postfix Evaluation ───────────────────────────
double evalPostfix(string expr) {
    stack<double> st;
    for (char c : expr) {
        if (isdigit(c)) {
            st.push(c - '0');
        } else if (isOp(c)) {
            double b = st.top(); st.pop();
            double a = st.top(); st.pop();
            if      (c == '+') st.push(a + b);
            else if (c == '-') st.push(a - b);
            else if (c == '*') st.push(a * b);
            else if (c == '/') st.push(a / b);
            else if (c == '^') st.push(pow(a, b));
        }
    }
    return st.top();
}

int main() {
    cout << "A+B*C  → Postfix: " << infixToPostfix("A+B*C")     << endl; // ABC*+
    cout << "(A+B)*C→ Postfix: " << infixToPostfix("(A+B)*C")   << endl; // AB+C*
    cout << "A+B*C  → Prefix:  " << infixToPrefix("A+B*C")      << endl; // +A*BC
    cout << "(A+B)*C→ Prefix:  " << infixToPrefix("(A+B)*C")    << endl; // *+ABC

    // Evaluate numeric postfix (single-digit operands)
    cout << "3+4*2  = " << evalPostfix("342*+") << endl;   // 11
    cout << "(2+3)*4= " << evalPostfix("23+4*") << endl;   // 20

    return 0;
}`}
                        </pre>
                    </Card>

                    <TipBox>
                        <h3 className="text-xl font-bold text-cyan-400 mb-3">Key Insight: Why No Precedence Needed at Evaluation?</h3>
                        <p className="text-slate-300 text-sm leading-7">
                            Postfix and prefix expressions already encode the correct evaluation order — parentheses
                            and precedence are baked in at <em>conversion time</em> by the Shunting-Yard algorithm.
                            The evaluator just processes tokens sequentially with a single operand stack, making it
                            extremely fast and simple. This is why most virtual machines, calculators (RPN), and
                            compilers use postfix internally.
                        </p>
                    </TipBox>
                </Section>

                {/* WHEN TO USE */}
                <Section id="when">
                    <SectionTitle>When to Use a Stack?</SectionTitle>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 lg:gap-4">
                        {[
                            { cond: "You need to reverse the order of processing",         use: "Stack",  reason: "LIFO naturally reverses insertion order on retrieval" },
                            { cond: "You need to track 'undo' history",                    use: "Stack",  reason: "Most recent action should be undone first" },
                            { cond: "You need to match nested structures (brackets/tags)",  use: "Stack",  reason: "Innermost pair must close before outer ones" },
                            { cond: "You need to evaluate postfix/prefix expressions",      use: "Stack",  reason: "Operands naturally combine in LIFO order with operators" },
                            { cond: "You need FIFO processing instead",                     use: "Queue (not Stack)", reason: "Stack is the wrong tool when order must be preserved" },
                            { cond: "You're implementing DFS or backtracking",              use: "Stack",  reason: "Explore deepest unexplored path first, backtrack on dead ends" },
                            { cond: "You need random access to any element",                use: "Array/List (not Stack)", reason: "Stack only exposes the top element" },
                            { cond: "You're simulating recursion iteratively",              use: "Stack",  reason: "An explicit stack replicates the call stack's push/pop behavior" },
                        ].map(({ cond, use, reason }) => (
                            <div key={cond} className="bg-slate-800/60 border border-slate-700/50 rounded-lg sm:rounded-xl p-2.5 sm:p-3 lg:p-4 min-w-0">
                                <p className="text-yellow-300 text-[9px] sm:text-xs lg:text-sm font-semibold mb-1">📌 {cond}</p>
                                <p className="text-cyan-400 font-bold">→ Use {use}</p>
                                <p className="text-slate-400 text-[8px] sm:text-[10px] lg:text-xs mt-1">{reason}</p>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUIZ */}
                <Section id="quiz">
                    <SectionTitle>Stack MCQ Quiz</SectionTitle>
                    <p className="text-slate-400 mb-6">{questions.length} questions covering operations, implementations, applications, expression conversions, and complexity.</p>
                    <Quiz />
                </Section>

                {/* INTERVIEW QUESTIONS */}
                <Section id="interview">
                    <SectionTitle>Important Interview Questions</SectionTitle>
                    <div className="
                        [&_ul]:pl-4 sm:[&_ul]:pl-6 lg:[&_ul]:pl-8
                        [&_ul]:space-y-1 sm:[&_ul]:space-y-2 lg:[&_ul]:space-y-3
                        [&_li]:text-[9px] min-[380px]:[&_li]:text-[10px]
                        sm:[&_li]:text-xs lg:[&_li]:text-base
                        [&_li]:leading-4 sm:[&_li]:leading-5 lg:[&_li]:leading-7
                    ">
                        <BulletList items={[
                            "Implement a stack that supports getMin() in O(1) (Min Stack)",
                            "Check for balanced parentheses in an expression",
                            "Evaluate a postfix (Reverse Polish) expression",
                            "Convert an Infix expression to Postfix using a stack",
                            "Convert an Infix expression to Prefix using a stack",
                            "Convert Postfix to Infix and Prefix to Infix",
                            "Implement a Queue using two Stacks",
                            "Sort a stack using only stack operations (no extra array)",
                            "Find the Next Greater Element for every array element (Monotonic Stack)",
                            "Reverse a string or linked list using a stack",
                            "Design a stack that supports push, pop, top, and retrieving the minimum in O(1) (LeetCode 'Min Stack')",
                            "Find the largest rectangular area in a histogram using a stack",
                        ]} />
                    </div>
                </Section>

                {/* LEETCODE */}
                <Section id="leetcode">
                    <SectionTitle>Recommended LeetCode Problems</SectionTitle>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-3">
                        {[
                            { num: 20,   title: "Valid Parentheses",                       diff: "Easy",   tag: "Stack" },
                            { num: 155,  title: "Min Stack",                               diff: "Medium", tag: "Stack Design" },
                            { num: 232,  title: "Implement Queue using Stacks",             diff: "Easy",   tag: "Stack" },
                            { num: 225,  title: "Implement Stack using Queues",             diff: "Easy",   tag: "Queue" },
                            { num: 150,  title: "Evaluate Reverse Polish Notation",         diff: "Medium", tag: "Postfix Eval" },
                            { num: 224,  title: "Basic Calculator",                         diff: "Hard",   tag: "Infix Eval" },
                            { num: 227,  title: "Basic Calculator II",                      diff: "Medium", tag: "Infix Eval" },
                            { num: 739,  title: "Daily Temperatures",                       diff: "Medium", tag: "Monotonic Stack" },
                            { num: 84,   title: "Largest Rectangle in Histogram",           diff: "Hard",   tag: "Monotonic Stack" },
                            { num: 42,   title: "Trapping Rain Water",                      diff: "Hard",   tag: "Stack / Two Pointer" },
                            { num: 394,  title: "Decode String",                            diff: "Medium", tag: "Stack" },
                            { num: 1047, title: "Remove All Adjacent Duplicates in String", diff: "Easy",   tag: "Stack" },
                        ].map(({ num, title, diff, tag }) => (
                            <div key={num} className="bg-slate-800/60 border border-slate-700/50 rounded-lg sm:rounded-xl px-2 py-2 sm:p-3 lg:p-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1.5 sm:gap-3 min-w-0">
                                <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
                                    <span className="text-slate-500 font-mono text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm w-7 sm:w-10 shrink-0 whitespace-nowrap">#{num}</span>
                                    <span className="text-white text-[8px] min-[380px]:text-[9px] sm:text-xs lg:text-sm font-medium leading-tight min-w-0 break-words">{title}</span>
                                </div>
                                <div className="flex items-center justify-end gap-1 sm:gap-2 shrink-0">
                                    <span className="whitespace-nowrap text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs bg-slate-700 text-slate-300 px-1 sm:px-2 py-0.5 rounded">{tag}</span>
                                    <span className={`whitespace-nowrap text-[6px] min-[380px]:text-[7px] sm:text-[10px] lg:text-xs font-bold px-1 sm:px-2 py-0.5 rounded ${
                                        diff === "Easy"   ? "bg-green-500/20 text-green-400"   :
                                        diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" :
                                        "bg-red-500/20 text-red-400"}`}>{diff}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* QUICK REVISION */}
                <div className="bg-cyan-950 border border-cyan-500 p-3 sm:p-5 lg:p-8 rounded-xl sm:rounded-2xl lg:rounded-3xl mb-5 sm:mb-7 lg:mb-10">
                    <h2 className="text-xl sm:text-2xl lg:text-4xl font-bold text-cyan-400 mb-3 sm:mb-4 lg:mb-6">⚡ Quick Revision Notes</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 sm:gap-2 lg:gap-3">
                        {[
                            "Stack → LIFO (Last In, First Out)",
                            "Push, Pop, Peek/Top → all O(1) time",
                            "Space complexity → O(n) for n elements",
                            "Array-based → fixed size, can Overflow",
                            "Linked-list-based → dynamic size, no Overflow (memory permitting)",
                            "Pop on empty stack → Underflow",
                            "Infix → Postfix: Shunting-Yard — pop when prec(stack.top) ≥ prec(token)",
                            "Infix → Prefix: reverse infix, swap parens, run postfix algo, reverse result",
                            "Postfix eval: scan L→R; push nums, operator pops two and pushes result",
                            "Prefix eval: scan R→L; push nums, operator pops two and pushes result",
                            "Postfix/Prefix need no parentheses — precedence baked in at conversion time",
                            "C++ STL: std::stack (uses std::deque internally by default)",
                            "Balanced brackets, postfix eval, undo/redo, DFS, backtracking → all use stack",
                            "Cannot randomly access elements — only the top is reachable",
                        ].map((note, i) => (
                            <div key={i} className="flex items-start gap-1.5 sm:gap-2 text-slate-300 text-[9px] sm:text-[11px] lg:text-sm leading-4 sm:leading-5">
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

export default Stack;