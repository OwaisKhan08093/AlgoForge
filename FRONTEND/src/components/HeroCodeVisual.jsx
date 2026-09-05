import { useState } from "react";

const MONO = "'JetBrains Mono', monospace";
const CAVEAT = "'Caveat', cursive, sans-serif";

const CODE_LINES = [
    { num: 1, content: <span className="text-[#64748B] italic">// DSA in action</span> },
    {
        num: 2,
        content: (
            <>
                <span className="text-[#E879F9] font-medium">class </span>
                <span className="text-[#38BDF8]">Solution</span>
                <span className="text-white/80"> {'{'}</span>
            </>
        ),
    },
    {
        num: 3,
        content: (
            <>
                <span className="text-[#E879F9] font-medium">public</span>
                <span className="text-white/80">:</span>
            </>
        ),
    },
    {
        num: 4,
        indent: 1,
        content: (
            <>
                <span className="text-[#38BDF8]">vector</span>
                <span className="text-white/70">&lt;</span>
                <span className="text-[#38BDF8]">int</span>
                <span className="text-white/70">&gt; </span>
                <span className="text-[#FCD34D]">twoSum</span>
                <span className="text-white/70">(</span>
                <span className="text-[#38BDF8]">vector</span>
                <span className="text-white/70">&lt;</span>
                <span className="text-[#38BDF8]">int</span>
                <span className="text-white/70">&gt;&amp; </span>
                <span className="text-white">nums</span>
                <span className="text-white/70">, </span>
                <span className="text-[#38BDF8]">int </span>
                <span className="text-white">target</span>
                <span className="text-white/70">) {'{'}</span>
            </>
        ),
    },
    {
        num: 5,
        indent: 2,
        content: (
            <>
                <span className="text-[#38BDF8]">unordered_map</span>
                <span className="text-white/70">&lt;</span>
                <span className="text-[#38BDF8]">int</span>
                <span className="text-white/70">, </span>
                <span className="text-[#38BDF8]">int</span>
                <span className="text-white/70">&gt; </span>
                <span className="text-white">mp</span>
                <span className="text-white/70">;</span>
            </>
        ),
    },
    {
        num: 6,
        indent: 2,
        content: (
            <>
                <span className="text-[#E879F9]">for </span>
                <span className="text-white/70">(</span>
                <span className="text-[#38BDF8]">int </span>
                <span className="text-white">i</span>
                <span className="text-white/70"> = </span>
                <span className="text-[#F472B6]">0</span>
                <span className="text-white/70">; </span>
                <span className="text-white">i</span>
                <span className="text-white/70"> &lt; </span>
                <span className="text-white">nums</span>
                <span className="text-white/70">.</span>
                <span className="text-[#FCD34D]">size</span>
                <span className="text-white/70">(); </span>
                <span className="text-white">i</span>
                <span className="text-white/70">++) {'{'}</span>
            </>
        ),
    },
    {
        num: 7,
        indent: 3,
        content: (
            <>
                <span className="text-[#38BDF8]">int </span>
                <span className="text-white">complement</span>
                <span className="text-white/70"> = </span>
                <span className="text-white">target</span>
                <span className="text-white/70"> - </span>
                <span className="text-white">nums</span>
                <span className="text-white/70">[</span>
                <span className="text-white">i</span>
                <span className="text-white/70">];</span>
            </>
        ),
    },
    {
        num: 8,
        indent: 3,
        content: (
            <>
                <span className="text-[#E879F9]">if </span>
                <span className="text-white/70">(</span>
                <span className="text-white">mp</span>
                <span className="text-white/70">.</span>
                <span className="text-[#FCD34D]">count</span>
                <span className="text-white/70">(</span>
                <span className="text-white">complement</span>
                <span className="text-white/70">)) {'{'}</span>
            </>
        ),
    },
    {
        num: 9,
        indent: 4,
        content: (
            <>
                <span className="text-[#E879F9]">return </span>
                <span className="text-white/70">{'{'}</span>
                <span className="text-white">mp</span>
                <span className="text-white/70">[</span>
                <span className="text-white">complement</span>
                <span className="text-white/70">], </span>
                <span className="text-white">i</span>
                <span className="text-white/70">{'}'};</span>
            </>
        ),
    },
    { num: 10, indent: 3, content: <span className="text-white/70">{'}'}</span> },
    {
        num: 11,
        indent: 3,
        content: (
            <>
                <span className="text-white">mp</span>
                <span className="text-white/70">[</span>
                <span className="text-white">nums</span>
                <span className="text-white/70">[</span>
                <span className="text-white">i</span>
                <span className="text-white/70">]] = </span>
                <span className="text-white">i</span>
                <span className="text-white/70">;</span>
            </>
        ),
    },
    { num: 12, indent: 2, content: <span className="text-white/70">{'}'}</span> },
    {
        num: 13,
        indent: 2,
        content: (
            <>
                <span className="text-[#E879F9]">return </span>
                <span className="text-white/70">{'{}'};</span>
            </>
        ),
    },
    { num: 14, indent: 1, content: <span className="text-white/70">{'}'}</span> },
    {
        num: 15,
        content: (
            <>
                <span className="inline-block w-2 h-2 rounded-full bg-[#00D2FF] mr-1.5 shadow-[0_0_6px_#00D2FF]" />
                <span className="text-white/70">{'};'}</span>
            </>
        ),
    },
];

const TOPICS = [
    {
        name: "Arrays",
        icon: (
            <div className="w-6 h-6 rounded-md bg-[#2563EB] flex items-center justify-center text-white shrink-0 shadow-sm">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="8" />
                    <circle cx="12" cy="12" r="3" fill="currentColor" />
                </svg>
            </div>
        ),
    },
    {
        name: "Trees",
        icon: (
            <div className="w-6 h-6 rounded-md bg-[#16A34A] flex items-center justify-center text-white shrink-0 shadow-sm">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L4.5 13h3.5v7h8v-7h3.5L12 2z" />
                </svg>
            </div>
        ),
    },
    {
        name: "Graphs",
        icon: (
            <div className="w-6 h-6 rounded-md bg-[#9333EA] flex items-center justify-center text-white shrink-0 shadow-sm">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="6" cy="6" r="2.5" />
                    <circle cx="18" cy="6" r="2.5" />
                    <circle cx="6" cy="18" r="2.5" />
                    <circle cx="18" cy="18" r="2.5" />
                    <path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="1.8" />
                </svg>
            </div>
        ),
    },
    {
        name: "Dynamic Programming",
        icon: (
            <div className="w-6 h-6 rounded-md bg-[#EA580C] flex items-center justify-center text-white shrink-0 shadow-sm">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="3" y="3" width="7" height="7" rx="1" fill="currentColor" />
                    <rect x="14" y="3" width="7" height="7" rx="1" fill="currentColor" />
                    <rect x="3" y="14" width="7" height="7" rx="1" fill="currentColor" />
                    <rect x="14" y="14" width="7" height="7" rx="1" fill="currentColor" />
                </svg>
            </div>
        ),
    },
    {
        name: "Greedy",
        icon: (
            <div className="w-6 h-6 rounded-md bg-[#DC2626] flex items-center justify-center text-white shrink-0 shadow-sm">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 2L4 14h7l-2 8 10-12h-7l2-8z" />
                </svg>
            </div>
        ),
    },
];

export default function HeroCodeVisual() {
    const [isSolved, setIsSolved] = useState(false);

    return (
        <div className="relative w-full max-w-[690px] xl:max-w-[725px] select-none pt-1 pb-1 lg:-translate-x-8 xl:-translate-x-14">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&display=swap');

                @media (max-width: 767px) {
                    .hero-code-visual-container {
                        flex-direction: column !important;
                        align-items: center !important;
                        gap: 2.5rem !important;
                    }
                    .hero-editor-scaler {
                        width: 100% !important;
                        display: flex !important;
                        justify-content: center !important;
                        overflow: visible !important;
                    }
                    .hero-editor-wrapper {
                        margin-top: 0.5rem !important;
                        transform-origin: top center !important;
                        transform: scale(min(1, calc((100vw - 32px) / 475))) !important;
                        margin-bottom: calc(min(0px, (460px * (1 - min(1, (100vw - 32px) / 475))) * -1 + 10px)) !important;
                    }
                    .hero-notes-wrapper {
                        margin-top: 0.5rem !important;
                    }
                }
                @media (max-width: 480px) {
                    .hero-editor-wrapper {
                        transform: scale(calc((100vw - 32px) / 475)) !important;
                        margin-bottom: calc((460px * (1 - (100vw - 32px) / 475)) * -1 + 10px) !important;
                    }
                }
            `}</style>

            <div className="hero-code-visual-container relative flex items-start justify-center gap-5 xl:gap-6">
                {/* ── 1. CODE EDITOR WITH REFERENCE 3D PERSPECTIVE TILT ── */}
                <div className="hero-editor-scaler">
                    <div
                        className="hero-editor-wrapper relative w-[450px] xl:w-[475px] shrink-0 mt-7 xl:mt-8"
                        style={{
                            perspective: "1100px",
                        }}
                    >
                    <div
                        className="relative rounded-[24px] border border-[#1E293B] backdrop-blur-2xl transition-transform duration-500"
                        style={{
                            transform: "rotateY(-8.5deg) rotateX(4.5deg) rotateZ(-1.2deg)",
                            transformStyle: "preserve-3d",
                            background: "linear-gradient(180deg, #0D1322 0%, #060912 100%)",
                            boxShadow: "0 35px 70px -15px rgba(0, 0, 0, 0.95)",
                        }}
                    >
                        {/* Window Header */}
                        <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.08] bg-[#0E162B]/80 rounded-t-[24px]">
                            {/* macOS Window Controls: solid, fully opaque circles - no glow, no ring */}
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                                <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                                <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                            </div>

                            {/* "Solve" Pill Button: white pill button, bold black text 'Solve', plain black arrow icon */}
                            <button
                                type="button"
                                onClick={() => setIsSolved((prev) => !prev)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold text-black bg-white hover:bg-neutral-100 transition-colors cursor-pointer shadow-sm border-0 outline-none"
                            >
                                <span className="font-bold text-black select-none">Solve</span>
                                <span className="text-black font-bold text-xs leading-none select-none bg-transparent p-0 m-0">↗</span>
                            </button>
                        </div>

                        {/* Code Body */}
                        <div
                            className="px-4.5 py-3.5 pb-5 text-[10.5px] xl:text-[11px] leading-[1.6] overflow-hidden"
                            style={{ fontFamily: MONO }}
                        >
                            {CODE_LINES.map((line) => (
                                <div key={line.num} className="flex items-start">
                                    <span className="inline-block w-4 mr-3 text-right text-slate-500 select-none shrink-0 font-mono text-[10px]">
                                        {line.num}
                                    </span>
                                    <span
                                        className="whitespace-pre overflow-hidden text-ellipsis"
                                        style={{
                                            paddingLeft: line.indent ? `${line.indent * 11}px` : "0",
                                        }}
                                    >
                                        {line.content}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* ── 2. "Problem Solved!" FLOATING NOTIFICATION CARD ── */}
                        <div
                            className="absolute -bottom-8 -right-2 sm:-right-3 z-30 flex items-center gap-3.5 px-4 py-3 rounded-[18px] border border-[#1E293B] backdrop-blur-2xl shadow-[0_18px_45px_rgba(0,0,0,0.95)]"
                            style={{
                                background: "linear-gradient(135deg, rgba(7, 15, 30, 0.98) 0%, rgba(4, 8, 18, 0.98) 100%)",
                                width: "262px",
                                transform: "rotateY(-5deg) rotateX(2.5deg)",
                            }}
                        >
                            {/* Solid blue rounded-square icon container with white bar-chart icon */}
                            <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white shrink-0 shadow-sm">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M18 20V10M12 20V4M6 20v-6" />
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[13px] font-bold text-white tracking-wide leading-tight">
                                    Problem Solved!
                                </span>
                                <span className="text-[10.5px] text-slate-400 tracking-tight leading-tight mt-0.5">
                                    Keep going. You're doing great.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                </div>

                {/* ── 3. FLOATING TOPIC CARDS & HANDWRITTEN NOTES ── */}
                <div
                    className="hero-notes-wrapper flex flex-col items-start shrink-0"
                    style={{
                        perspective: "1100px",
                    }}
                >
                    {/* Top Handwritten Note: Think / Code / Improve / Repeat — */}
                    <div
                        className="text-sky-300 text-[19px] xl:text-[20px] leading-[1.14] select-none transform -rotate-[8deg] pl-3 pb-1.5 drop-shadow-[0_0_10px_rgba(56,189,248,0.45)]"
                        style={{ fontFamily: CAVEAT }}
                    >
                        <div>Think</div>
                        <div className="pl-1.5">Code</div>
                        <div className="pl-3">Improve</div>
                        <div className="pl-4.5 flex items-center gap-1.5">
                            <span>Repeat</span>
                            <span className="tracking-widest">—</span>
                        </div>
                    </div>

                    {/* Stack of 5 Topic Cards */}
                    <div
                        className="flex flex-col gap-2 w-[185px] xl:w-[195px]"
                        style={{
                            transform: "rotateY(-7deg) rotateX(3deg)",
                            transformStyle: "preserve-3d",
                        }}
                    >
                        {TOPICS.map((topic) => (
                            <div
                                key={topic.name}
                                className="group flex items-center gap-3 px-3.5 py-2 rounded-[14px] border border-white/10 bg-[#0B0E17]/90 backdrop-blur-md hover:border-sky-500/40 hover:bg-[#0F1526] transition-all duration-200 shadow-[0_5px_20px_rgba(0,0,0,0.55)]"
                            >
                                {topic.icon}
                                <span className="text-[12px] xl:text-[12.5px] font-medium text-white tracking-tight whitespace-nowrap">
                                    {topic.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Handwritten Note: "Small \n Steps \n Big \n Progress \n — \n —" */}
                    <div
                        className="text-sky-300 text-[18px] xl:text-[19px] leading-[1.08] select-none transform -rotate-[14deg] pl-3 pt-2.5 drop-shadow-[0_0_8px_rgba(56,189,248,0.4)]"
                        style={{ fontFamily: CAVEAT }}
                    >
                        <div>Small</div>
                        <div className="pl-2">Steps</div>
                        <div className="pl-3.5">Big</div>
                        <div className="pl-5">Progress</div>
                        <div className="pl-2.5 tracking-widest text-sky-400">—</div>
                        <div className="pl-4.5 tracking-widest text-sky-400">—</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
