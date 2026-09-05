import { useState, useRef, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { Bot, X, Trash2, Copy, Check } from "lucide-react";
import { chatWithAI } from "../../services/aiService";

const DISPLAY = "'Outfit', sans-serif";
const BODY = "'Inter', sans-serif";

/* ─────────────────────────────────────────────────────────
   Code Block Component with syntax presentation & copy
───────────────────────────────────────────────────────── */
function CodeBlock({ language, code, isDarkPage }) {
    const [copied, setCopied] = useState(false);
    const copy = () => {
        navigator.clipboard.writeText(code).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div
            className={`my-2.5 rounded-xl overflow-hidden border ${
                isDarkPage
                    ? "border-white/10 bg-[#060706]"
                    : "border-slate-800 bg-[#0F172A]"
            }`}
        >
            <div
                className={`flex items-center justify-between px-3 py-1.5 border-b text-[10.5px] font-mono uppercase tracking-wider ${
                    isDarkPage
                        ? "border-white/[0.08] bg-white/[0.04] text-slate-400"
                        : "border-slate-800 bg-[#1E293B] text-slate-300 font-bold"
                }`}
            >
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span>{language || "code"}</span>
                </div>
                <button
                    type="button"
                    onClick={copy}
                    className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                    {copied ? (
                        <Check size={12} className="text-emerald-400" />
                    ) : (
                        <Copy size={12} />
                    )}
                    <span className="capitalize">{copied ? "Copied" : "Copy"}</span>
                </button>
            </div>
            <pre className="overflow-x-auto p-3.5 text-[12px] sm:text-[12.5px] leading-relaxed text-slate-200 font-mono scrollbar-thin">
                <code>{code}</code>
            </pre>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────
   Lightweight LaTeX → readable text converter
───────────────────────────────────────────────────────── */
const SUP_MAP = {
    0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹",
    n: "ⁿ", "-": "⁻", "+": "⁺",
};
const SUB_MAP = {
    0: "₀", 1: "₁", 2: "₂", 3: "₃", 4: "₄", 5: "₅", 6: "₆", 7: "₇", 8: "₈", 9: "₉",
};

function toSup(str) {
    return [...str].map((c) => SUP_MAP[c] ?? `^${c}`).join("");
}
function toSub(str) {
    return [...str].map((c) => SUB_MAP[c] ?? `_${c}`).join("");
}

function latexToPlainText(input) {
    let s = input;

    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a, b) => `(${a}/${b})`);
    s = s.replace(/\\sqrt\{([^{}]*)\}/g, (_, a) => `√(${a})`);
    s = s.replace(/\\sqrt\s*([a-zA-Z0-9]+)/g, (_, a) => `√${a}`);

    s = s.replace(/\^\{([^{}]+)\}/g, (_, a) => toSup(a));
    s = s.replace(/\^([a-zA-Z0-9])/g, (_, a) => toSup(a));
    s = s.replace(/_\{([^{}]+)\}/g, (_, a) => toSub(a));
    s = s.replace(/_([a-zA-Z0-9])/g, (_, a) => toSub(a));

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

    s = s.replace(/\\[a-zA-Z]+\{([^{}]*)\}/g, (_, a) => a);
    s = s.replace(/\\[a-zA-Z]+/g, "");

    return s.trim();
}

function InlineFormat({ text, keyPrefix, isDarkPage }) {
    const parts = text
        .split(
            /(\*\*.+?\*\*|`.+?`|\$\$.+?\$\$|\$.+?\$|\\\(.+?\\\)|\\\[.+?\\\]|\*.+?\*)/g
        )
        .filter((p) => p !== undefined && p !== "");

    return parts.map((part, i) => {
        const k = `${keyPrefix}-${i}`;

        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
            return (
                <strong
                    key={k}
                    className={`font-bold ${
                        isDarkPage ? "text-white" : "text-slate-900"
                    }`}
                >
                    <InlineFormat
                        text={part.slice(2, -2)}
                        keyPrefix={`${k}-b`}
                        isDarkPage={isDarkPage}
                    />
                </strong>
            );
        }

        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
            return (
                <code
                    key={k}
                    className={`rounded px-1.5 py-0.5 text-[12px] font-mono font-semibold ${
                        isDarkPage
                            ? "bg-white/10 text-cyan-300"
                            : "bg-slate-200/80 text-blue-700 border border-slate-300/60"
                    }`}
                >
                    {part.slice(1, -1)}
                </code>
            );
        }

        if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
            return (
                <code
                    key={k}
                    className={`font-mono text-[12.5px] font-bold ${
                        isDarkPage ? "text-amber-300" : "text-amber-700"
                    }`}
                >
                    {latexToPlainText(part.slice(2, -2))}
                </code>
            );
        }

        if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
            return (
                <code
                    key={k}
                    className={`font-mono text-[12.5px] font-bold ${
                        isDarkPage ? "text-amber-300" : "text-amber-700"
                    }`}
                >
                    {latexToPlainText(part.slice(1, -1))}
                </code>
            );
        }

        if (part.startsWith("\\(") && part.endsWith("\\)") && part.length > 4) {
            return (
                <code
                    key={k}
                    className={`font-mono text-[12.5px] font-bold ${
                        isDarkPage ? "text-amber-300" : "text-amber-700"
                    }`}
                >
                    {latexToPlainText(part.slice(2, -2))}
                </code>
            );
        }

        if (part.startsWith("\\[") && part.endsWith("\\]") && part.length > 4) {
            return (
                <code
                    key={k}
                    className={`font-mono text-[12.5px] font-bold ${
                        isDarkPage ? "text-amber-300" : "text-amber-700"
                    }`}
                >
                    {latexToPlainText(part.slice(2, -2))}
                </code>
            );
        }

        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
            return (
                <em
                    key={k}
                    className={`italic ${
                        isDarkPage ? "text-slate-300" : "text-slate-700"
                    }`}
                >
                    <InlineFormat
                        text={part.slice(1, -1)}
                        keyPrefix={`${k}-i`}
                        isDarkPage={isDarkPage}
                    />
                </em>
            );
        }

        return <span key={k}>{latexToPlainText(part)}</span>;
    });
}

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

function MarkdownTable({ rows, keyPrefix, isDarkPage }) {
    const [header, ...body] = rows;
    return (
        <div
            className={`my-2.5 overflow-x-auto rounded-lg border ${
                isDarkPage ? "border-white/10" : "border-slate-200"
            }`}
        >
            <table className="w-full text-[12.5px] border-collapse">
                <thead>
                    <tr
                        className={
                            isDarkPage ? "bg-white/[0.05]" : "bg-slate-100"
                        }
                    >
                        {header.map((cell, ci) => (
                            <th
                                key={ci}
                                className={`text-left font-semibold px-3 py-2 border-b whitespace-nowrap ${
                                    isDarkPage
                                        ? "text-cyan-300 border-white/10"
                                        : "text-blue-800 border-slate-200"
                                }`}
                            >
                                <InlineFormat
                                    text={cell}
                                    keyPrefix={`${keyPrefix}-th-${ci}`}
                                    isDarkPage={isDarkPage}
                                />
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {body.map((row, ri) => (
                        <tr
                            key={ri}
                            className={
                                isDarkPage
                                    ? ri % 2 === 0
                                        ? "bg-white/[0.02]"
                                        : "bg-transparent"
                                    : ri % 2 === 0
                                      ? "bg-slate-50/50"
                                      : "bg-white"
                            }
                        >
                            {row.map((cell, ci) => (
                                <td
                                    key={ci}
                                    className={`px-3 py-2 border-b align-top ${
                                        isDarkPage
                                            ? "border-white/[0.06] text-slate-200"
                                            : "border-slate-100 text-slate-700"
                                    }`}
                                >
                                    <InlineFormat
                                        text={cell}
                                        keyPrefix={`${keyPrefix}-td-${ri}-${ci}`}
                                        isDarkPage={isDarkPage}
                                    />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function MarkdownText({ text, isDarkPage }) {
    const segments = text.split(/```(\w*)\n?([\s\S]*?)```/g);
    const blocks = [];
    for (let i = 0; i < segments.length; i += 3) {
        const textChunk = segments[i];
        const lang = segments[i + 1];
        const code = segments[i + 2];
        if (textChunk) blocks.push({ type: "text", content: textChunk });
        if (code !== undefined) {
            blocks.push({
                type: "code",
                lang,
                content: code.replace(/\n$/, ""),
            });
        }
    }

    return (
        <div className="space-y-2">
            {blocks.map((block, bi) => {
                if (block.type === "code") {
                    return (
                        <CodeBlock
                            key={bi}
                            language={block.lang}
                            code={block.content}
                            isDarkPage={isDarkPage}
                        />
                    );
                }

                const lines = block.content.split("\n");
                const elements = [];
                let listBuffer = [];
                let listType = null;

                const flushList = () => {
                    if (listBuffer.length === 0) return;
                    const items = listBuffer;
                    listBuffer = [];
                    if (listType === "ol") {
                        elements.push(
                            <ol
                                key={`ol-${elements.length}`}
                                className="list-decimal pl-5 space-y-1 my-1.5"
                            >
                                {items.map((it, ii) => (
                                    <li key={ii}>
                                        <InlineFormat
                                            text={it}
                                            keyPrefix={`ol-${elements.length}-${ii}`}
                                            isDarkPage={isDarkPage}
                                        />
                                    </li>
                                ))}
                            </ol>
                        );
                    } else {
                        elements.push(
                            <ul
                                key={`ul-${elements.length}`}
                                className="list-disc pl-5 space-y-1 my-1.5"
                            >
                                {items.map((it, ii) => (
                                    <li key={ii}>
                                        <InlineFormat
                                            text={it}
                                            keyPrefix={`ul-${elements.length}-${ii}`}
                                            isDarkPage={isDarkPage}
                                        />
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

                    if (
                        trimmed.includes("|") &&
                        lines[li + 1] &&
                        isTableSeparatorLine(lines[li + 1])
                    ) {
                        flushList();
                        const tableLines = [line];
                        let j = li + 2;
                        while (
                            j < lines.length &&
                            lines[j].trim().includes("|")
                        ) {
                            tableLines.push(lines[j]);
                            j++;
                        }
                        const rows = [
                            parseTableRow(tableLines[0]),
                            ...tableLines.slice(1).map(parseTableRow),
                        ];
                        elements.push(
                            <MarkdownTable
                                key={`tbl-${li}`}
                                rows={rows}
                                keyPrefix={`tbl-${li}`}
                                isDarkPage={isDarkPage}
                            />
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

                    const headingMatch = /^#{1,4}\s+(.*)/.exec(trimmed);
                    if (headingMatch) {
                        flushList();
                        elements.push(
                            <p
                                key={`h-${li}`}
                                className={`font-bold text-[13.5px] mt-2 mb-1 ${
                                    isDarkPage
                                        ? "text-cyan-400"
                                        : "text-blue-700"
                                }`}
                            >
                                <InlineFormat
                                    text={headingMatch[1]}
                                    keyPrefix={`h-${li}`}
                                    isDarkPage={isDarkPage}
                                />
                            </p>
                        );
                        li++;
                        continue;
                    }

                    flushList();
                    if (trimmed === "") {
                        elements.push(
                            <div key={`sp-${li}`} className="h-1.5" />
                        );
                    } else {
                        elements.push(
                            <p
                                key={`p-${li}`}
                                className={`leading-relaxed ${
                                    isDarkPage
                                        ? "text-slate-200"
                                        : "text-slate-700"
                                }`}
                            >
                                <InlineFormat
                                    text={line}
                                    keyPrefix={`p-${li}`}
                                    isDarkPage={isDarkPage}
                                />
                            </p>
                        );
                    }
                    li++;
                }
                flushList();

                return (
                    <div
                        key={bi}
                        className={`text-[13.5px] ${
                            isDarkPage ? "text-slate-100" : "text-slate-800"
                        }`}
                    >
                        {elements}
                    </div>
                );
            })}
        </div>
    );
}

/* ─────────────────────────────────────────────────────────
   Main AIChat Component
───────────────────────────────────────────────────────── */
function AIChat({ isOpen, onClose, topic = "General DSA" }) {
    const { pathname } = useLocation();
    const isDarkPage =
        pathname === "/" ||
        pathname === "/topics" ||
        pathname === "/login" ||
        pathname === "/signup" ||
        pathname === "/forgot-password" ||
        pathname.startsWith("/reset-password");

    const WELCOME = {
        role: "assistant",
        text: "👋 **AlgoForge AI Assistant**\n\nAsk me about data structures, algorithm paradigms, complexity analysis, interview problems, or debugging your solution code. I can provide structured explanations, code templates, and complexity targets.",
    };

    const [messages, setMessages] = useState([WELCOME]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const scrollRef = useRef(null);
    const textareaRef = useRef(null);

    /* =========================================================
       USER-RESIZABLE WIDTH (ANCHORED RIGHT, DRAG LEFT EDGE)
    ========================================================= */
    const DEFAULT_WIDTH = 440;
    const MIN_WIDTH = 360;

    const [panelWidth, setPanelWidth] = useState(DEFAULT_WIDTH);
    const [isDragging, setIsDragging] = useState(false);
    const isDraggingRef = useRef(false);
    const dragStartXRef = useRef(0);
    const dragStartWidthRef = useRef(DEFAULT_WIDTH);

    // Keep panel width within max 50vw on window resize
    useEffect(() => {
        const handleWindowResize = () => {
            if (typeof window !== "undefined" && window.innerWidth >= 640) {
                const maxAllowed = Math.floor(window.innerWidth * 0.50);
                setPanelWidth((prev) =>
                    Math.max(MIN_WIDTH, Math.min(prev, maxAllowed))
                );
            }
        };

        window.addEventListener("resize", handleWindowResize);
        return () => window.removeEventListener("resize", handleWindowResize);
    }, []);

    // Drag resize handlers (Mouse)
    const handleResizeMouseDown = (e) => {
        if (e.button !== 0) return;
        if (typeof window !== "undefined" && window.innerWidth < 640) return;

        e.preventDefault();
        e.stopPropagation();

        isDraggingRef.current = true;
        setIsDragging(true);
        dragStartXRef.current = e.clientX;
        dragStartWidthRef.current = panelWidth;

        document.body.style.userSelect = "none";
        document.body.style.cursor = "ew-resize";

        const handleMouseMove = (moveEvent) => {
            if (!isDraggingRef.current) return;
            moveEvent.preventDefault();

            // Dragging to the left increases width
            const deltaX = dragStartXRef.current - moveEvent.clientX;
            const maxAllowed = Math.floor(window.innerWidth * 0.50);
            const clamped = Math.max(
                MIN_WIDTH,
                Math.min(maxAllowed, dragStartWidthRef.current + deltaX)
            );
            setPanelWidth(clamped);
        };

        const handleMouseUp = () => {
            isDraggingRef.current = false;
            setIsDragging(false);
            document.body.style.userSelect = "";
            document.body.style.cursor = "";
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
    };

    // Drag resize handlers (Touch - hybrid devices)
    const handleResizeTouchStart = (e) => {
        if (typeof window !== "undefined" && window.innerWidth < 640) return;
        const touch = e.touches[0];
        if (!touch) return;

        isDraggingRef.current = true;
        setIsDragging(true);
        dragStartXRef.current = touch.clientX;
        dragStartWidthRef.current = panelWidth;

        const handleTouchMove = (moveEvent) => {
            if (!isDraggingRef.current) return;
            const moveTouch = moveEvent.touches[0];
            if (!moveTouch) return;

            const deltaX = dragStartXRef.current - moveTouch.clientX;
            const maxAllowed = Math.floor(window.innerWidth * 0.50);
            const clamped = Math.max(
                MIN_WIDTH,
                Math.min(maxAllowed, dragStartWidthRef.current + deltaX)
            );
            setPanelWidth(clamped);
        };

        const handleTouchEnd = () => {
            isDraggingRef.current = false;
            setIsDragging(false);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchend", handleTouchEnd);
        };

        window.addEventListener("touchmove", handleTouchMove, { passive: false });
        window.addEventListener("touchend", handleTouchEnd);
    };

    // Clean up document body styles on unmount
    useEffect(() => {
        return () => {
            document.body.style.userSelect = "";
            document.body.style.cursor = "";
        };
    }, []);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: "smooth",
            });
        }
    }, [messages, loading]);

    // Autofocus on open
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
            setMessages([
                ...updatedMessages,
                { role: "assistant", text: res.reply },
            ]);
        } catch (err) {
            const msg =
                err?.message || "Something went wrong. Please try again.";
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
            style={{
                width:
                    typeof window !== "undefined" && window.innerWidth >= 640
                        ? `${panelWidth}px`
                        : undefined,
                maxWidth: "calc(100vw - 24px)",
            }}
            className={`fixed bottom-4 right-3 sm:bottom-6 sm:right-6
                       w-[calc(100vw-24px)] sm:w-auto h-[580px] max-h-[calc(100vh-5rem)]
                       rounded-2xl flex flex-col z-50 overflow-hidden
                       ${isDragging ? "select-none" : "transition-[width] duration-150 ease-out"} animate-[fadeIn_0.15s_ease-out] ${
                isDarkPage
                    ? "bg-[#090A08] border border-white/10 text-white shadow-[0_25px_60px_rgba(0,0,0,0.75)]"
                    : "bg-white border border-slate-200/90 text-slate-900 shadow-[0_20px_50px_rgba(0,0,0,0.14)]"
            }`}
        >
            {/* Left Edge Resize Handle (Desktop/Tablet) */}
            <div
                onMouseDown={handleResizeMouseDown}
                onTouchStart={handleResizeTouchStart}
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize chatbot width"
                title="Drag to resize width"
                className="hidden sm:flex absolute top-0 bottom-0 left-0 w-3 z-30 cursor-ew-resize items-center justify-center group hover:bg-blue-500/10 active:bg-blue-500/20 transition-colors select-none"
            >
                {/* Subtle grip indicator */}
                <div
                    className={`w-[3px] h-8 rounded-full transition-all duration-200 ${
                        isDragging
                            ? "bg-blue-600 scale-y-125 opacity-100 shadow-[0_0_8px_rgba(37,99,235,0.6)]"
                            : isDarkPage
                              ? "bg-white/20 group-hover:bg-blue-400 group-hover:scale-y-110 opacity-40 group-hover:opacity-100"
                              : "bg-slate-300 group-hover:bg-blue-600 group-hover:scale-y-110 opacity-50 group-hover:opacity-100"
                    }`}
                />
            </div>

            {/* Header */}
            <div
                className={`flex justify-between items-center px-4 py-3 border-b shrink-0 ${
                    isDarkPage
                        ? "bg-[#0E100D] border-white/[0.08]"
                        : "bg-slate-50/90 border-slate-200/80"
                }`}
            >
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-2xs">
                        <Bot size={17} />
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h2
                                className={`text-xs sm:text-sm font-black tracking-tight leading-none ${
                                    isDarkPage
                                        ? "text-[#F1EFE8]"
                                        : "text-slate-900"
                                }`}
                                style={{ fontFamily: DISPLAY }}
                            >
                                ALGOFORGE{" "}
                                <span className="text-blue-600">AI</span>
                            </h2>
                            <span
                                className={`inline-flex items-center gap-1 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                                    isDarkPage
                                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                        : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                }`}
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                ONLINE
                            </span>
                        </div>
                        <p
                            className={`text-[10.5px] font-mono mt-0.5 ${
                                isDarkPage ? "text-slate-400" : "text-slate-500"
                            }`}
                        >
                            {topic} · Gemini 3.5
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={clearChat}
                        title="Clear conversation"
                        aria-label="Clear conversation"
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isDarkPage
                                ? "text-slate-400 hover:text-white hover:bg-white/10"
                                : "text-slate-400 hover:text-slate-700 hover:bg-slate-200/60"
                        }`}
                    >
                        <Trash2 size={14} />
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        title="Close Chat"
                        aria-label="Close Chat"
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            isDarkPage
                                ? "text-slate-400 hover:text-rose-400 hover:bg-white/10"
                                : "text-slate-400 hover:text-rose-600 hover:bg-slate-200/60"
                        }`}
                    >
                        <X size={16} />
                    </button>
                </div>
            </div>

            {/* Messages Container */}
            <div
                ref={scrollRef}
                className={`flex-1 overflow-y-auto px-4 py-4 space-y-4 scroll-smooth ${
                    isDarkPage
                        ? "[scrollbar-width:thin] [scrollbar-color:#334155_transparent]"
                        : "[scrollbar-width:thin] [scrollbar-color:#cbd5e1_transparent]"
                }`}
            >
                {messages.map((msg, index) => {
                    const isUser = msg.role === "user";
                    return (
                        <div
                            key={index}
                            className={`flex gap-2.5 items-start ${
                                isUser ? "flex-row-reverse" : "flex-row"
                            }`}
                        >
                            {/* Avatar */}
                            <div
                                className={`shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold font-mono mt-0.5 shadow-2xs ${
                                    isUser
                                        ? isDarkPage
                                            ? "bg-white/10 text-white"
                                            : "bg-slate-200 text-slate-700"
                                        : "bg-blue-600 text-white"
                                }`}
                            >
                                {isUser ? "ME" : <Bot size={13} />}
                            </div>

                            {/* Message Bubble */}
                            <div
                                className={`rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed break-words ${
                                    isUser
                                        ? "max-w-[85%] rounded-tr-xs bg-blue-600 text-white shadow-2xs whitespace-pre-wrap"
                                        : isDarkPage
                                          ? "max-w-[90%] rounded-tl-xs bg-[#111311] border border-white/[0.08] text-[#F1EFE8] shadow-2xs"
                                          : "max-w-[90%] rounded-tl-xs bg-slate-50 border border-slate-200/80 text-slate-800 shadow-2xs"
                                }`}
                                style={{ fontFamily: BODY }}
                            >
                                {isUser ? (
                                    <p>{msg.text}</p>
                                ) : (
                                    <MarkdownText
                                        text={msg.text}
                                        isDarkPage={isDarkPage}
                                    />
                                )}
                            </div>
                        </div>
                    );
                })}

                {loading && (
                    <div className="flex gap-2.5 items-start">
                        <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-2xs">
                            <Bot size={13} />
                        </div>
                        <div
                            className={`rounded-2xl rounded-tl-xs px-3.5 py-2 border text-xs font-mono flex items-center gap-2 ${
                                isDarkPage
                                    ? "bg-[#111311] border-white/[0.08] text-slate-300"
                                    : "bg-slate-50 border-slate-200 text-slate-600"
                            }`}
                        >
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" />
                            <span>AI is analyzing & formulating solution...</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div
                className={`p-3 border-t shrink-0 ${
                    isDarkPage
                        ? "bg-[#0A0C09] border-white/[0.08]"
                        : "bg-slate-50/80 border-slate-200/80"
                }`}
            >
                {error && (
                    <p className="text-[11px] font-mono text-rose-500 mb-1.5 px-1 flex items-center gap-1">
                        <span>⚠</span>
                        <span>{error}</span>
                    </p>
                )}
                <div
                    className={`flex items-end gap-2 rounded-xl p-2 border transition-all ${
                        isDarkPage
                            ? "bg-white/[0.04] border-white/10 focus-within:border-blue-500/80 focus-within:ring-1 focus-within:ring-blue-500/20"
                            : "bg-white border-slate-300 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-500/10"
                    }`}
                >
                    <textarea
                        ref={textareaRef}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask about DSA, algorithms, complexity..."
                        rows={1}
                        disabled={loading}
                        className={`flex-1 bg-transparent text-[13.5px] leading-snug outline-none resize-none max-h-[120px] py-1.5 px-1.5 disabled:opacity-60 ${
                            isDarkPage
                                ? "text-[#F1EFE8] placeholder:text-slate-500"
                                : "text-slate-900 placeholder:text-slate-400"
                        }`}
                        style={{ fontFamily: BODY }}
                    />
                    <button
                        type="button"
                        onClick={sendMessage}
                        disabled={loading || !input.trim()}
                        title="Send message (Enter)"
                        aria-label="Send message"
                        className="w-9 h-9 shrink-0 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed shadow-2xs active:scale-95"
                    >
                        <span className="font-mono text-base font-black leading-none select-none">
                            ↗
                        </span>
                    </button>
                </div>
                <div className="flex items-center justify-between mt-1.5 px-1 text-[10px] font-mono">
                    <span
                        className={
                            isDarkPage ? "text-slate-500" : "text-slate-400"
                        }
                    >
                        Enter to send · Shift+Enter for new line
                    </span>
                    <span
                        className={
                            isDarkPage ? "text-slate-600" : "text-slate-400"
                        }
                    >
                        DSA Assistant
                    </span>
                </div>
            </div>
        </div>
    );
}

export default AIChat;