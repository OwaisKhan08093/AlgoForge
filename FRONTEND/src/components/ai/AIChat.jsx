import { useState, useRef, useEffect, useCallback } from "react";
import { FaRobot, FaTimes, FaPaperPlane, FaRegCopy, FaCheck, FaTrash } from "react-icons/fa";
import { chatWithAI } from "../../services/aiService";

/* ─────────────────────────────────────────────────────────
   Tiny markdown renderer (no extra deps needed)
   Supports: fenced code blocks, inline code, **bold**,
   *italic*, bullet lists, numbered lists, paragraphs, line breaks.
───────────────────────────────────────────────────────── */
function CodeBlock({ language, code }) {
    const [copied, setCopied] = useState(false);
    const copy = () => {
        navigator.clipboard.writeText(code).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };
    return (
        <div className="my-2 rounded-lg overflow-hidden border border-slate-700/80 bg-[#0d1117]">
            <div className="flex items-center justify-between px-3 py-1.5 bg-slate-800/80 text-[11px] text-slate-400 font-mono">
                <span>{language || "code"}</span>
                <button
                    onClick={copy}
                    className="flex items-center gap-1 text-slate-400 hover:text-cyan-300 transition-colors"
                >
                    {copied ? <FaCheck className="text-green-400" /> : <FaRegCopy />}
                    {copied ? "Copied" : "Copy"}
                </button>
            </div>
            <pre className="overflow-x-auto p-3 text-[13px] leading-6 text-slate-200 font-mono">
                <code>{code}</code>
            </pre>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────
   Lightweight LaTeX → readable text converter
   Not a full LaTeX engine — covers the common Big-O / algebra
   commands an LLM emits (\log, \times, \frac, \sqrt, ^2, _n, ...)
   so chat replies read as plain text/unicode instead of raw
   LaTeX source.
───────────────────────────────────────────────────────── */
const SUP_MAP = { 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹", n: "ⁿ", "-": "⁻", "+": "⁺" };
const SUB_MAP = { 0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉" };

function toSup(str) {
    return [...str].map((c) => SUP_MAP[c] ?? `^${c}`).join("");
}
function toSub(str) {
    return [...str].map((c) => SUB_MAP[c] ?? `_${c}`).join("");
}

function latexToPlainText(input) {
    let s = input;

    // \frac{a}{b} -> (a/b)
    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a, b) => `(${a}/${b})`);
    // \sqrt{x} or \sqrt x -> √(x)
    s = s.replace(/\\sqrt\{([^{}]*)\}/g, (_, a) => `√(${a})`);
    s = s.replace(/\\sqrt\s*([a-zA-Z0-9]+)/g, (_, a) => `√${a}`);

    // superscript / subscript: ^{...} ^x  and  _{...} _x
    s = s.replace(/\^\{([^{}]+)\}/g, (_, a) => toSup(a));
    s = s.replace(/\^([a-zA-Z0-9])/g, (_, a) => toSup(a));
    s = s.replace(/_\{([^{}]+)\}/g, (_, a) => toSub(a));
    s = s.replace(/_([a-zA-Z0-9])/g, (_, a) => toSub(a));

    // symbol / operator commands
    const symbolMap = {
        "\\times": "×", "\\cdot": "·", "\\div": "÷",
        "\\le": "≤", "\\leq": "≤", "\\ge": "≥", "\\geq": "≥",
        "\\neq": "≠", "\\approx": "≈", "\\infty": "∞",
        "\\pm": "±", "\\to": "→", "\\rightarrow": "→",
        "\\sum": "Σ", "\\prod": "Π", "\\log": "log",
        "\\ln": "ln", "\\lg": "lg", "\\sin": "sin", "\\cos": "cos",
        "\\alpha": "α", "\\beta": "β", "\\theta": "θ", "\\lambda": "λ",
        "\\Omega": "Ω", "\\omega": "ω", "\\Theta": "Θ",
        "\\{": "{", "\\}": "}", "\\,": " ", "\\;": " ", "\\ ": " ",
    };
    s = s.replace(
        /\\(times|cdot|div|leq|le|geq|ge|neq|approx|infty|pm|rightarrow|to|sum|prod|log|ln|lg|sin|cos|alpha|beta|theta|lambda|Omega|omega|Theta|\{|\}|,|;|\s)/g,
        (m) => symbolMap[m] ?? m
    );

    // \text{...} or any other \command{...} -> just the inner text
    s = s.replace(/\\[a-zA-Z]+\{([^{}]*)\}/g, (_, a) => a);
    // strip any remaining unhandled bare backslash-commands
    s = s.replace(/\\[a-zA-Z]+/g, "");

    return s.trim();
}

function InlineFormat({ text, keyPrefix }) {
    // Handle **bold**, *italic*, `inline code`, and math ($...$, $$...$$, \(...\), \[...\])
    const parts = text
        .split(
            /(\*\*.+?\*\*|`.+?`|\$\$.+?\$\$|\$.+?\$|\\\(.+?\\\)|\\\[.+?\\\]|\*.+?\*)/g
        )
        .filter((p) => p !== undefined && p !== "");

    return parts.map((part, i) => {
        const k = `${keyPrefix}-${i}`;

        // **bold** — recurse so nested math/code inside bold still gets formatted
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
            return (
                <strong key={k} className="font-semibold text-white">
                    <InlineFormat text={part.slice(2, -2)} keyPrefix={`${k}-b`} />
                </strong>
            );
        }

        // `inline code` — content stays literal (no nested markdown inside code)
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
            return (
                <code
                    key={k}
                    className="bg-slate-800 text-cyan-300 rounded px-1.5 py-0.5 text-[13px] font-mono"
                >
                    {part.slice(1, -1)}
                </code>
            );
        }

        // $$O(n)$$ block-style math
        if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
            return (
                <code key={k} className="text-amber-300 font-mono text-[13px]">
                    {latexToPlainText(part.slice(2, -2))}
                </code>
            );
        }

        // $O(n)$ inline math
        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
            return (
                <code key={k} className="text-amber-300 font-mono text-[13px]">
                    {latexToPlainText(part.slice(1, -1))}
                </code>
            );
        }

        // \(O(n)\) inline LaTeX math
        if (part.startsWith("\\(") && part.endsWith("\\)") && part.length > 4) {
            return (
                <code key={k} className="text-amber-300 font-mono text-[13px]">
                    {latexToPlainText(part.slice(2, -2))}
                </code>
            );
        }

        // \[O(n)\] block LaTeX math
        if (part.startsWith("\\[") && part.endsWith("\\]") && part.length > 4) {
            return (
                <code key={k} className="text-amber-300 font-mono text-[13px]">
                    {latexToPlainText(part.slice(2, -2))}
                </code>
            );
        }

        // *italic* — recurse too, for consistency
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
            return (
                <em key={k} className="italic text-slate-200">
                    <InlineFormat text={part.slice(1, -1)} keyPrefix={`${k}-i`} />
                </em>
            );
        }

        // Plain text segment — still run through the LaTeX cleanup as a safety
        // net, in case the model emitted bare \times / \log / ^2 etc. without
        // wrapping it in $...$ delimiters at all.
        return <span key={k}>{latexToPlainText(part)}</span>;
    });
}

/* ─────────────────────────────────────────────────────────
   Markdown table renderer
   Detects blocks like:
   | Header | Header |
   |--------|--------|
   | cell   | cell   |
───────────────────────────────────────────────────────── */
function isTableSeparatorLine(line) {
    const t = line.trim();
    if (!t.includes("-") || !t.includes("|")) return false;
    return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(t);
}

function parseTableRow(line) {
    let t = line.trim();
    if (t.startsWith("|")) t = t.slice(1);
    if (t.endsWith("|")) t = t.slice(0, -1);
    return t.split("|").map((c) => c.trim());
}

function MarkdownTable({ rows, keyPrefix }) {
    const [header, ...body] = rows;
    return (
        <div className="my-2 overflow-x-auto rounded-lg border border-slate-700/70">
            <table className="w-full text-[13px] border-collapse">
                <thead>
                    <tr className="bg-slate-800/90">
                        {header.map((cell, ci) => (
                            <th
                                key={ci}
                                className="text-left font-semibold text-cyan-300 px-3 py-2 border-b border-slate-700/70 whitespace-nowrap"
                            >
                                <InlineFormat text={cell} keyPrefix={`${keyPrefix}-th-${ci}`} />
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {body.map((row, ri) => (
                        <tr key={ri} className={ri % 2 === 0 ? "bg-slate-900/40" : "bg-slate-800/30"}>
                            {row.map((cell, ci) => (
                                <td
                                    key={ci}
                                    className="px-3 py-2 border-b border-slate-800 align-top text-slate-200"
                                >
                                    <InlineFormat text={cell} keyPrefix={`${keyPrefix}-td-${ri}-${ci}`} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function MarkdownText({ text }) {
    // Split into fenced code blocks vs regular text
    const segments = text.split(/```(\w*)\n?([\s\S]*?)```/g);
    // segments alternate: [text, lang, code, text, lang, code, ...]
    const blocks = [];
    for (let i = 0; i < segments.length; i += 3) {
        const textChunk = segments[i];
        const lang = segments[i + 1];
        const code = segments[i + 2];
        if (textChunk) blocks.push({ type: "text", content: textChunk });
        if (code !== undefined) blocks.push({ type: "code", lang, content: code.replace(/\n$/, "") });
    }

    return (
        <div className="space-y-2">
            {blocks.map((block, bi) => {
                if (block.type === "code") {
                    return <CodeBlock key={bi} language={block.lang} code={block.content} />;
                }
                // Break plain text into paragraphs / lists by line
                const lines = block.content.split("\n");
                const elements = [];
                let listBuffer = [];
                let listType = null; // "ul" | "ol"

                const flushList = () => {
                    if (listBuffer.length === 0) return;
                    const items = listBuffer;
                    listBuffer = [];
                    if (listType === "ol") {
                        elements.push(
                            <ol key={`ol-${elements.length}`} className="list-decimal pl-5 space-y-1 my-1.5">
                                {items.map((it, ii) => (
                                    <li key={ii}>
                                        <InlineFormat text={it} keyPrefix={`ol-${elements.length}-${ii}`} />
                                    </li>
                                ))}
                            </ol>
                        );
                    } else {
                        elements.push(
                            <ul key={`ul-${elements.length}`} className="list-disc pl-5 space-y-1 my-1.5">
                                {items.map((it, ii) => (
                                    <li key={ii}>
                                        <InlineFormat text={it} keyPrefix={`ul-${elements.length}-${ii}`} />
                                    </li>
                                ))}
                            </ul>
                        );
                    }
                    listType = null;
                };

                let li = 0;
                while (li < lines.length) {
                    const line = lines[li];
                    const trimmed = line.trim();

                    // Table: current line has pipes, next line is a separator row
                    if (
                        trimmed.includes("|") &&
                        lines[li + 1] &&
                        isTableSeparatorLine(lines[li + 1])
                    ) {
                        flushList();
                        const tableLines = [line];
                        let j = li + 2;
                        while (j < lines.length && lines[j].trim().includes("|")) {
                            tableLines.push(lines[j]);
                            j++;
                        }
                        const rows = [parseTableRow(tableLines[0]), ...tableLines.slice(1).map(parseTableRow)];
                        elements.push(
                            <MarkdownTable key={`tbl-${li}`} rows={rows} keyPrefix={`tbl-${li}`} />
                        );
                        li = j;
                        continue;
                    }

                    const bulletMatch = /^[-*]\s+(.*)/.exec(trimmed);
                    const numberedMatch = /^\d+[.)]\s+(.*)/.exec(trimmed);

                    if (bulletMatch) {
                        if (listType && listType !== "ul") flushList();
                        listType = "ul";
                        listBuffer.push(bulletMatch[1]);
                        li++;
                        continue;
                    }
                    if (numberedMatch) {
                        if (listType && listType !== "ol") flushList();
                        listType = "ol";
                        listBuffer.push(numberedMatch[1]);
                        li++;
                        continue;
                    }
                    // Heading-ish line (## Something)
                    const headingMatch = /^#{1,4}\s+(.*)/.exec(trimmed);
                    if (headingMatch) {
                        flushList();
                        elements.push(
                            <p key={`h-${li}`} className="font-semibold text-cyan-300 text-[14px] mt-2 mb-1">
                                <InlineFormat text={headingMatch[1]} keyPrefix={`h-${li}`} />
                            </p>
                        );
                        li++;
                        continue;
                    }

                    flushList();
                    if (trimmed === "") {
                        elements.push(<div key={`sp-${li}`} className="h-1.5" />);
                    } else {
                        elements.push(
                            <p key={`p-${li}`} className="leading-6">
                                <InlineFormat text={line} keyPrefix={`p-${li}`} />
                            </p>
                        );
                    }
                    li++;
                }
                flushList();

                return (
                    <div key={bi} className="text-[14px] text-slate-100">
                        {elements}
                    </div>
                );
            })}
        </div>
    );
}

/* ─────────────────────────────────────────────────────────
   Typing indicator
───────────────────────────────────────────────────────── */
function TypingDots() {
    return (
        <div className="flex items-center gap-1.5 py-1">
            {[0, 1, 2].map((i) => (
                <span
                    key={i}
                    className="w-2 h-2 rounded-full bg-slate-400/70 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                />
            ))}
        </div>
    );
}

/* ─────────────────────────────────────────────────────────
   Main component
───────────────────────────────────────────────────────── */
function AIChat({ isOpen, onClose, topic = "General DSA" }) {
    const WELCOME = {
        role: "assistant",
        text:
            "👋 **Hi! I'm your DSA AI Assistant.**\n\nAsk me anything about Data Structures & Algorithms — traversals, complexity, tricky interview problems, or debugging your own logic. I can also format code and explain step by step.",
    };

    const [messages, setMessages] = useState([WELCOME]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const scrollRef = useRef(null);
    const textareaRef = useRef(null);
    const inputWrapRef = useRef(null);

    // Auto-scroll to bottom whenever messages change or loading toggles
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: "smooth",
            });
        }
    }, [messages, loading]);

    // Autofocus when panel opens
    useEffect(() => {
        if (isOpen && textareaRef.current) {
            setTimeout(() => textareaRef.current?.focus(), 150);
        }
    }, [isOpen]);

    // Auto-resize textarea
    const autoResize = useCallback(() => {
        const el = textareaRef.current;
        if (!el) return;
        el.style.height = "auto";
        el.style.height = Math.min(el.scrollHeight, 120) + "px";
    }, []);

    useEffect(() => {
        autoResize();
    }, [input, autoResize]);

    const sendMessage = async () => {
        const trimmed = input.trim();
        if (!trimmed || loading) return;

        setError(null);
        const userMessage = { role: "user", text: trimmed };
        const updatedMessages = [...messages, userMessage];

        setMessages(updatedMessages);
        setInput("");
        setLoading(true);

        try {
            const res = await chatWithAI(trimmed, topic, updatedMessages);
            setMessages([...updatedMessages, { role: "assistant", text: res.reply }]);
        } catch (err) {
            const msg = err?.message || "Something went wrong. Please try again.";
            setError(msg);
            setMessages([
                ...updatedMessages,
                { role: "assistant", text: `⚠️ ${msg}` },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const clearChat = () => {
        setMessages([WELCOME]);
        setError(null);
    };

    if (!isOpen) return null;

    return (
        <div
            className="fixed bottom-24 left-3 right-3 sm:left-auto sm:right-6
                       w-auto sm:w-[560px] h-[70vh] sm:h-[600px] max-h-[75vh] sm:max-h-[80vh]
                       bg-slate-900/95 backdrop-blur-xl border border-slate-700/80
                       rounded-2xl shadow-2xl shadow-black/50 flex flex-col z-50
                       animate-[fadeIn_0.15s_ease-out]"
        >
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-3.5 border-b border-slate-700/70 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
                        <FaRobot className="text-white text-base" />
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-slate-900" />
                    </div>
                    <div className="leading-tight">
                        <h2 className="font-semibold text-white text-[15px]">DSA AI Assistant</h2>
                        <p className="text-[11px] text-slate-400">
                            {topic} · <span className="text-cyan-400">Gemini 3.5</span>
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-1">
                    <button
                        onClick={clearChat}
                        title="Clear conversation"
                        className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                    >
                        <FaTrash className="text-xs" />
                    </button>
                    <button
                        onClick={onClose}
                        title="Close"
                        className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
                    >
                        <FaTimes className="text-sm" />
                    </button>
                </div>
            </div>

            {/* Messages */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-4 py-4 space-y-5 scroll-smooth
                           [scrollbar-width:thin] [scrollbar-color:#334155_transparent]"
            >
                {messages.map((msg, index) => {
                    const isUser = msg.role === "user";
                    return (
                        <div
                            key={index}
                            className={`flex gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                        >
                            {/* Avatar */}
                            <div
                                className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold mt-0.5
                                    ${isUser
                                        ? "bg-slate-700 text-slate-200"
                                        : "bg-gradient-to-br from-cyan-400 to-blue-600 text-white"}`}
                            >
                                {isUser ? "You" : <FaRobot className="text-[11px]" />}
                            </div>

                            {/* Bubble */}
                            <div
                                className={`max-w-[82%] rounded-2xl px-4 py-2.5 ${
                                    isUser
                                        ? "bg-cyan-600 text-white rounded-tr-sm"
                                        : "bg-slate-800/90 text-slate-100 rounded-tl-sm"
                                }`}
                            >
                                {isUser ? (
                                    <p className="text-[15px] leading-7 whitespace-pre-wrap break-words">
                                        {msg.text}
                                    </p>
                                ) : (
                                    <MarkdownText text={msg.text} />
                                )}
                            </div>
                        </div>
                    );
                })}

                {loading && (
                    <div className="flex gap-2.5">
                        <div className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-gradient-to-br from-cyan-400 to-blue-600 text-white mt-0.5">
                            <FaRobot className="text-[11px]" />
                        </div>
                        <div className="bg-slate-800/90 rounded-2xl rounded-tl-sm px-4 py-3">
                            <TypingDots />
                        </div>
                    </div>
                )}
            </div>

            {/* Input */}
            <div ref={inputWrapRef} className="border-t border-slate-700/70 p-3 shrink-0">
                {error && (
                    <p className="text-[11px] text-red-400 mb-1.5 px-1">{error}</p>
                )}
                <div className="flex items-end gap-2 bg-slate-800 rounded-2xl px-3 py-2 border border-slate-700 focus-within:border-cyan-500/60 transition-colors">
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask a DSA question…"
                        rows={1}
                        disabled={loading}
                        className="flex-1 bg-transparent text-white text-[15px] leading-6 outline-none resize-none
                                   placeholder:text-slate-500 max-h-[120px] py-1 disabled:opacity-60"
                    />
                    <button
                        onClick={sendMessage}
                        disabled={loading || !input.trim()}
                        className="shrink-0 flex items-center justify-center w-9 h-9 rounded-xl
                                   bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-700 disabled:text-slate-500
                                   text-white transition-colors"
                    >
                        <FaPaperPlane className="text-sm" />
                    </button>
                </div>
                <p className="text-[10.5px] text-slate-500 mt-1.5 px-1">
                    Press Enter to send · Shift+Enter for a new line
                </p>
            </div>
        </div>
    );
}

export default AIChat;