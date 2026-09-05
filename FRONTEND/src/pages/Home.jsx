

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import HeroCodeVisual from "../components/HeroCodeVisual";

const DISPLAY = "'Outfit', sans-serif";
const MONO = "'JetBrains Mono', monospace";

const TOPICS = [
    [
        "01",
        "Arrays",
        "Build the foundation for efficient problem solving.",
        "/arrays",
    ],
    ["02", "Strings", "Turn characters into structure and logic.", "/strings"],
    [
        "03",
        "Searching Algorithms",
        "Reduce the search space. Find faster.",
        "/searching",
    ],
    [
        "04",
        "Sorting Algorithms",
        "Order information. Reveal the pattern.",
        "/sorting",
    ],
    ["05", "Stack", "Understand last-in, first-out thinking.", "/stack"],
    [
        "06",
        "Queue",
        "Model ordered flow with first-in, first-out logic.",
        "/queue",
    ],
    [
        "07",
        "Linked List",
        "Follow pointers. Understand the flow.",
        "/linked-list",
    ],
    [
        "08",
        "Recursion",
        "Solve a problem by solving smaller versions.",
        "/recursion",
    ],
    [
        "09",
        "Backtracking",
        "Explore possibilities, then undo intelligently.",
        "/backtracking",
    ],
    ["10", "Trees", "Move from root to leaf with purpose.", "/trees"],
    ["11", "BST", "Use ordered structure to search efficiently.", "/bst"],
    ["12", "Heap", "Work with priority and hierarchical order.", "/heap"],
    [
        "13",
        "Hashing",
        "Turn lookup into near-constant-time thinking.",
        "/hashing",
    ],
    ["14", "Graphs", "See relationships. Trace every path.", "/graphs"],
    [
        "15",
        "MST Algorithms",
        "Connect everything with minimum total cost.",
        "/mst",
    ],
    [
        "16",
        "Dijkstra Algorithm",
        "Find shortest paths through weighted graphs.",
        "/dijkstra",
    ],
    [
        "17",
        "Floyd Warshall",
        "Think about shortest paths between every pair.",
        "/floyd-warshall",
    ],
    [
        "18",
        "Bellman-Ford",
        "Single-source shortest paths with negative weight support.",
        "/bellman-ford",
    ],
    [
        "19",
        "Dynamic Programming",
        "Break complex problems into reusable states.",
        "/dynamic-programming",
    ],
    [
        "20",
        "Greedy Algorithms",
        "Make the best local choice with a bigger goal.",
        "/greedy",
    ],
    ["21", "Trie", "Represent prefixes for fast string operations.", "/trie"],
];

const TOPIC_COLORS = [
    "#6FD8FF",
    "#C6A7FF",
    "#FFD27A",
    "#FF8BCB",
    "#FFB15C",
    "#FF75B8",
    "#B98CFF",
    "#7EA7FF",
    "#FF6F91",
    "#B9E58C",
    "#D7C27A",
    "#FF9D6C",
    "#71C8FF",
    "#8CB6FF",
    "#BFA7FF",
    "#FF8FAD",
    "#E4C66A",
    "#72D9C7",
    "#FFD080",
    "#C08BFF",
];

function TopicIcon({ index, color, size = 34 }) {
    const common = {
        stroke: color,
        strokeWidth: 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        fill: "none",
    };

    const icons = [
        <>
            <rect x="5" y="5" width="24" height="24" rx="2" {...common} />
            <path d="M13 5v24M21 5v24M5 13h24M5 21h24" {...common} />
        </>,
        <>
            <path d="M9 7c6-4 13 1 13 7s-7 11-13 13" {...common} />
            <path d="M8 7h10" {...common} />
        </>,
        <>
            <circle cx="14" cy="14" r="8" {...common} />
            <path d="m20 20 6 6" {...common} />
        </>,
        <>
            <path d="M5 9h24M5 15h24M5 21h24" {...common} />
            <circle cx="11" cy="9" r="2" fill={color} />
            <circle cx="21" cy="15" r="2" fill={color} />
            <circle cx="15" cy="21" r="2" fill={color} />
        </>,
        <>
            <path d="m8 10 8-5 8 5-8 5-8-5Z" {...common} />
            <path d="m8 16 8 5 8-5M8 22l8 5 8-5" {...common} />
        </>,
        <>
            <circle cx="7" cy="16" r="3" {...common} />
            <circle cx="16" cy="16" r="3" {...common} />
            <circle cx="25" cy="16" r="3" {...common} />
            <path d="M10 16h3M19 16h3" {...common} />
        </>,
        <>
            <circle cx="8" cy="16" r="3" {...common} />
            <circle cx="24" cy="8" r="3" {...common} />
            <circle cx="24" cy="24" r="3" {...common} />
            <path d="m11 15 10-6M11 17l10 6" {...common} />
        </>,
        <>
            <circle cx="16" cy="7" r="3" {...common} />
            <circle cx="9" cy="23" r="3" {...common} />
            <circle cx="23" cy="23" r="3" {...common} />
            <path d="M14 9 10 20M18 9l4 11" {...common} />
        </>,
        <>
            <rect x="7" y="7" width="18" height="18" rx="3" {...common} />
            <path
                d="M11 11h10v10H11zM16 7v4M16 21v4M7 16h4M21 16h4"
                {...common}
            />
        </>,
        <>
            <path
                d="M16 5 25 10v7c0 6-4 10-9 12-5-2-9-6-9-12v-7l9-5Z"
                {...common}
            />
            <path d="m12 16 3 3 6-7" {...common} />
        </>,
    ];

    return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
            {icons[index % icons.length]}
        </svg>
    );
}

const ROADMAP = [
    "Arrays + Strings",
    "Searching + Sorting",
    "Stack + Queue",
    "Linked List + Recursion",
    "Trees + Backtracking",
    "BST + Heap + Hashing",
    "Graphs + BFS + DFS",
    "MST + Shortest Paths",
    "Dynamic Programming + Greedy",
    "Trie + Revision + Mock Test",
];

function SectionMarker({ children, light = false }) {
    return (
        <div
            className={`flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase ${
                light ? "text-black/45" : "text-white/35"
            }`}
            style={{ fontFamily: MONO }}
        >
            <span
                className={`h-px w-8 ${light ? "bg-black/35" : "bg-white/30"}`}
            />
            {children}
        </div>
    );
}

function AlgorithmOrbit() {
    return (
        <div className="orbit relative aspect-square w-full max-w-[620px]">
            <div className="absolute inset-[7%] rounded-full border border-black/10" />
            <div className="absolute inset-[19%] rounded-full border border-black/10" />
            <div className="absolute inset-[31%] rounded-full border border-black/10" />
            <div className="absolute inset-[43%] rounded-full border border-black/15" />

            <div className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black" />

            <span className="orbit-label absolute left-[10%] top-[27%]">
                O(n)
            </span>
            <span className="orbit-label absolute right-[10%] top-[40%]">
                O(log n)
            </span>
            <span className="orbit-label absolute left-[26%] bottom-[15%]">
                O(n²)
            </span>
            <span className="orbit-label absolute right-[22%] bottom-[24%]">
                O(1)
            </span>

            <div className="absolute left-1/2 top-[7%] h-2 w-2 -translate-x-1/2 rounded-full bg-black" />
            <div className="absolute right-[8%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-black" />
            <div className="absolute left-[16%] bottom-[19%] h-2 w-2 rounded-full bg-black" />
        </div>
    );
}

function AuthPrompt({ onClose, onLogin, onSignup }) {
    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-5 backdrop-blur-md"
            onMouseDown={onClose}
        >
            <div
                className="w-full max-w-md border border-white/15 bg-[#0A0A09] p-8 md:p-10"
                onMouseDown={(e) => e.stopPropagation()}
            >
                <SectionMarker>ACCESS</SectionMarker>

                <h2
                    className="mt-7 text-4xl leading-none text-[#F1EFE8]"
                    style={{ fontFamily: DISPLAY }}
                >
                    Continue
                    <br />
                    learning.
                </h2>

                <p className="mt-6 text-sm leading-6 text-white/40">
                    Sign in to access the complete lessons, roadmap and quizzes.
                </p>

                <div className="mt-9 flex gap-3">
                    <button
                        onClick={onLogin}
                        className="flex-1 border border-white/15 py-3 text-sm text-white/70 transition hover:border-white/40 hover:text-white"
                    >
                        Sign in
                    </button>
                    <button
                        onClick={onSignup}
                        className="flex-1 bg-[#F1EFE8] py-3 text-sm font-semibold text-black transition hover:bg-white"
                    >
                        Create account
                    </button>
                </div>
            </div>
        </div>
    );
}

function QuizVisual() {
    const MONO = "'JetBrains Mono', 'Courier New', monospace";

    return (
        <div className="quiz-visual relative mx-auto h-[620px] w-full max-w-[720px] overflow-visible">
            {/* =========================================================
          PREMIUM REALISTIC 3D ENVIRONMENT
      ========================================================= */}

            {/* Deep central atmosphere */}
            <div
                className="
          pointer-events-none
          absolute
          left-[50%]
          top-[46%]
          h-[500px]
          w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[radial-gradient(circle,rgba(72,86,255,.10)_0%,rgba(45,55,160,.045)_38%,transparent_72%)]
          blur-[35px]
        "
            />

            {/* Violet light behind upper-left */}
            <div
                className="
          pointer-events-none
          absolute
          left-[18%]
          top-[5%]
          h-[280px]
          w-[280px]
          rounded-full
          bg-[#7568FF]/[.055]
          blur-[110px]
        "
            />

            {/* Cool blue rim light */}
            <div
                className="
          pointer-events-none
          absolute
          right-[3%]
          top-[22%]
          h-[240px]
          w-[240px]
          rounded-full
          bg-[#4D9CFF]/[.045]
          blur-[105px]
        "
            />

            {/* Soft ground reflection */}
            <div
                className="
          pointer-events-none
          absolute
          bottom-[2%]
          left-[12%]
          h-[145px]
          w-[78%]
          rounded-[50%]
          bg-[#315CFF]/[.12]
          blur-[80px]
        "
            />

            {/* Subtle green reflection from MASTER */}
            <div
                className="
          pointer-events-none
          absolute
          right-[10%]
          top-[30%]
          h-[150px]
          w-[150px]
          rounded-full
          bg-[#8BE35C]/[.025]
          blur-[80px]
        "
            />

            {/* =========================================================
          FLOOR GLOW
      ========================================================= */}
            <div
                className="
          pointer-events-none
          absolute
          bottom-[2%]
          left-[17%]
          h-36
          w-[72%]
          rounded-full
          bg-[#315CFF]/15
          blur-[75px]
        "
            />

            {/* =========================================================
          CONNECTION THREADS
          SVG IS USED SO THE ARROWS ARE ACTUALLY CONNECTED
          TO THE DOTTED LINES.
      ========================================================= */}
            <svg
                className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-visible"
                viewBox="0 0 650 560"
                fill="none"
                preserveAspectRatio="none"
            >
                <defs>
                    {/* PURPLE ARROW */}
                    <marker
                        id="quizArrowPurple"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto-start-reverse"
                    >
                        <path d="M 0 0 L 10 5 L 0 10 Z" fill="#695CFF" />
                    </marker>

                    {/* GREEN ARROW */}
                    <marker
                        id="quizArrowGreen"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto-start-reverse"
                    >
                        <path d="M 0 0 L 10 5 L 0 10 Z" fill="#8BE35C" />
                    </marker>

                    {/* BLUE ARROW */}
                    <marker
                        id="quizArrowBlue"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto-start-reverse"
                    >
                        <path d="M 0 0 L 10 5 L 0 10 Z" fill="#38A8FF" />
                    </marker>

                    {/* GLOWS */}
                    <filter id="purpleGlow">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    <filter id="greenGlow">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    <filter id="blueGlow">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* =====================================================
            CHALLENGE → CLIPBOARD
        ===================================================== */}
                <path
                    d="M 76 105
             C 103 118, 119 140, 139 161
             C 154 177, 163 191, 184 205"
                    stroke="#695CFF"
                    strokeWidth="1"
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                    markerEnd="url(#quizArrowPurple)"
                    opacity=".75"
                    filter="url(#purpleGlow)"
                />

                <circle
                    cx="184"
                    cy="205"
                    r="3"
                    fill="#695CFF"
                    filter="url(#purpleGlow)"
                />

                {/* =====================================================
            MASTER → CLIPBOARD
        ===================================================== */}
                <path
                    d="M 574 125
             C 550 138, 535 163, 523 185
             C 514 201, 506 218, 492 229"
                    stroke="#8BE35C"
                    strokeWidth="1"
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                    markerEnd="url(#quizArrowGreen)"
                    opacity=".75"
                    filter="url(#greenGlow)"
                />

                <circle
                    cx="492"
                    cy="229"
                    r="3"
                    fill="#8BE35C"
                    filter="url(#greenGlow)"
                />

                {/* =====================================================
            LEARN → CLIPBOARD
        ===================================================== */}
                <path
                    d="M 82 445
             C 108 431, 130 416, 151 397
             C 168 382, 182 367, 202 350"
                    stroke="#38A8FF"
                    strokeWidth="1"
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                    markerEnd="url(#quizArrowBlue)"
                    opacity=".75"
                    filter="url(#blueGlow)"
                />

                <circle
                    cx="202"
                    cy="350"
                    r="3"
                    fill="#38A8FF"
                    filter="url(#blueGlow)"
                />
            </svg>

            {/* =========================================================
          CHALLENGE
      ========================================================= */}
            <div className="absolute left-[1%] top-[5%] z-40 flex flex-col items-center">
                <div
                    className="
            flex
            h-[76px]
            w-[76px]
            items-center
            justify-center
            rounded-full
            border
            border-[#695CFF]/40
            bg-black/30
            shadow-[0_0_35px_rgba(105,92,255,.12)]
          "
                >
                    <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#7668FF"
                        strokeWidth="1.5"
                    >
                        <path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4Z" />
                        <path d="M7 5H4a2 2 0 0 0 0 4h1M17 5h3a2 2 0 0 1 0 4h-1" />
                    </svg>
                </div>

                <span
                    className="
            mt-3
            text-[9px]
            font-medium
            uppercase
            tracking-[.22em]
            text-[#8377FF]
          "
                    style={{ fontFamily: MONO }}
                >
                    CHALLENGE
                </span>
            </div>

            {/* =========================================================
          MASTER
      ========================================================= */}
            <div className="absolute right-[0%] top-[9%] z-40 flex flex-col items-center">
                <div
                    className="
            flex
            h-[76px]
            w-[76px]
            items-center
            justify-center
            rounded-full
            border
            border-[#8BE35C]/40
            bg-black/30
            shadow-[0_0_35px_rgba(139,227,92,.08)]
          "
                >
                    <svg
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#9AE866"
                        strokeWidth="1.5"
                    >
                        <circle cx="12" cy="12" r="7" />
                        <circle cx="12" cy="12" r="3" />
                        <path d="M12 2v3M20 4l-5 5" />
                    </svg>
                </div>

                <span
                    className="
            mt-3
            text-[9px]
            font-medium
            uppercase
            tracking-[.22em]
            text-[#9AE866]
          "
                    style={{ fontFamily: MONO }}
                >
                    MASTER
                </span>
            </div>

            {/* =========================================================
          LEARN
      ========================================================= */}
            <div className="absolute bottom-[12%] left-[-1%] z-40 flex flex-col items-center">
                <div
                    className="
            flex
            h-[76px]
            w-[76px]
            items-center
            justify-center
            rounded-full
            border
            border-[#38A8FF]/40
            bg-black/30
            shadow-[0_0_35px_rgba(56,168,255,.08)]
          "
                >
                    <svg
                        width="30"
                        height="30"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#4AAEFF"
                        strokeWidth="1.5"
                    >
                        <path d="M9.5 3a3.5 3.5 0 0 0-3.4 4.3A3 3 0 0 0 5 12.7 3.5 3.5 0 0 0 7.5 19a3 3 0 0 0 5.5-1.5V6A3 3 0 0 0 9.5 3Z" />
                        <path d="M14.5 3a3.5 3.5 0 0 1 3.4 4.3A3 3 0 0 1 19 12.7 3.5 3.5 0 0 1 16.5 19a3 3 0 0 1-5.5-1.5" />
                    </svg>
                </div>

                <span
                    className="
            mt-3
            text-[9px]
            font-medium
            uppercase
            tracking-[.22em]
            text-[#4AAEFF]
          "
                    style={{ fontFamily: MONO }}
                >
                    LEARN
                </span>
            </div>

            {/* =========================================================
          CLIPBOARD SHADOW
      ========================================================= */}
            <div
                className="
          absolute
          left-[25%]
          top-[12%]
          z-10
          h-[450px]
          w-[330px]
          rotate-[-7deg]
          rounded-[22px]
          bg-black
          opacity-80
          blur-[22px]
        "
            />

            {/* =========================================================
          CLIPBOARD
      ========================================================= */}
            <div
                className="
          group
          absolute
          left-[25%]
          top-[8%]
          z-20
          overflow-hidden
          h-[450px]
          w-[330px]
          rotate-[-7deg]
          rounded-[20px]
          border
          border-white/[.08]
          bg-[#111313]
          transition-all
          duration-500
          ease-[cubic-bezier(.76,0,.24,1)]
          hover:bg-[#F1EFE8]
          hover:border-[#F1EFE8]
          hover:shadow-[12px_25px_45px_rgba(0,0,0,.7),0_0_35px_rgba(241,239,232,.12)]
        "
            >
                {/* =====================================================
            INNER PAPER
        ===================================================== */}
                <div
                    className="
            group
            absolute
            inset-[18px]
            rounded-[4px]
            border
            border-white/[.04]
            bg-[#151817]
            shadow-[inset_0_0_30px_rgba(0,0,0,.35)]
          "
                >
                    {/* LIQUID HOVER */}
                    {/* LIQUID HOVER */}
                    <span
                        className="
              pointer-events-none
              absolute
              left-1/2
              top-1/2
              z-0
              h-5
              w-5
              -translate-x-1/2
              -translate-y-1/2
              scale-0
              rounded-full
              bg-[#F1EFE8]
              transition-transform
              duration-700
              ease-[cubic-bezier(.76,0,.24,1)]
              group-hover:scale-[45]
            "
                    />

                    {/* PAPER TEXTURE */}
                    <div
                        className="
              pointer-events-none
              absolute
              inset-0
              opacity-30
              bg-[radial-gradient(rgba(255,255,255,.06)_1px,transparent_1px)]
              bg-[size:5px_5px]
            "
                    />

                    {/* =================================================
              QUIZ CONTENT
          ================================================= */}
                    <div className="relative z-10 px-6 pt-6 transition-colors duration-300 group-hover:text-black  [&_*]:group-hover:text-black  ">
                        {/* QUIZ MODE */}
                        <div
                            className="
                text-[9px]
                uppercase
                tracking-[.18em]
                text-[#7D70FF]
              "
                            style={{ fontFamily: MONO }}
                        >
                            QUIZ MODE
                        </div>

                        {/* NUMBER */}
                        <div className="mt-2 flex items-baseline gap-2">
                            <span
                                className="
                  text-3xl
                  font-medium
                  tracking-[-.05em]
                  text-[#8175FF]
                "
                            >
                                01
                            </span>

                            <span
                                className="text-xs text-white/30"
                                style={{ fontFamily: MONO }}
                            >
                                / 20
                            </span>
                        </div>

                        {/* DIVIDER */}
                        <div className="mt-5 h-px bg-white/10" />

                        {/* QUESTION */}
                        <div className="mt-6">
                            <span
                                className="
                  text-[8px]
                  uppercase
                  tracking-[.2em]
                  text-[#786CFF]
                "
                                style={{ fontFamily: MONO }}
                            >
                                QUESTION
                            </span>

                            <p
                                className="
                  mt-3
                  max-w-[245px]
                  text-[12px]
                  leading-5
                  text-white/85
                "
                                style={{ fontFamily: MONO }}
                            >
                                What is the time complexity
                                <br />
                                of binary search?
                            </p>
                        </div>

                        {/* =================================================
                ANSWERS
            ================================================= */}
                        <div className="mt-5 space-y-2">
                            {/* A */}
                            <div
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-md
                  border
                  border-white/[.07]
                  px-3
                  py-2
                  text-[10px]
                  text-white/40
                "
                                style={{ fontFamily: MONO }}
                            >
                                <span>A.</span>
                                <span>O(1)</span>
                            </div>

                            {/* B */}
                            <div
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-md
                  border
                  border-[#695CFF]/70
                  bg-[#695CFF]/10
                  px-3
                  py-2
                  text-[10px]
                  text-[#B1AAFF]
                  shadow-[0_0_18px_rgba(105,92,255,.08)]
                "
                                style={{ fontFamily: MONO }}
                            >
                                <span>B.</span>
                                <span>O(log n)</span>
                            </div>

                            {/* C */}
                            <div
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-md
                  border
                  border-white/[.07]
                  px-3
                  py-2
                  text-[10px]
                  text-white/40
                "
                                style={{ fontFamily: MONO }}
                            >
                                <span>C.</span>
                                <span>O(n)</span>
                            </div>

                            {/* D */}
                            <div
                                className="
                  flex
                  items-center
                  gap-3
                  rounded-md
                  border
                  border-white/[.07]
                  px-3
                  py-2
                  text-[10px]
                  text-white/40
                "
                                style={{ fontFamily: MONO }}
                            >
                                <span>D.</span>
                                <span>O(n log n)</span>
                            </div>
                        </div>

                        {/* =================================================
                HANDWRITTEN TEXT
                MOVED SLIGHTLY LEFT SO PEN CROSSES BESIDE IT
            ================================================= */}
                        <div
                            className="
                mt-4
                ml-3
                text-[18px]
                italic
                text-[#7568FF]
                opacity-90
                transition-colors
                duration-500
                ease-[cubic-bezier(.76,0,.24,1)]
                group-hover:text-black
              "
                            style={{ fontFamily: "cursive" }}
                        >
                            You got this! ♡
                        </div>

                        <div
                            className="
                ml-[-1px]
                mt-[-2px]
                h-px
                w-[108px]
                rotate-[-2deg]
                bg-[#7568FF]/70
              "
                        />
                    </div>
                </div>

                {/* =====================================================
            METAL CLIP
        ===================================================== */}
                <div
                    className="
            absolute
            left-1/2
            top-[-22px]
            z-40
            h-[54px]
            w-[170px]
            -translate-x-1/2
            rounded-t-[13px]
            rounded-b-[7px]
            border
            border-white/10
            bg-gradient-to-b
            from-[#5C5E5B]
            via-[#202321]
            to-[#080909]
            shadow-[0_8px_12px_rgba(0,0,0,.7)]
          "
                >
                    {/* CLIP HANDLE */}
                    <div
                        className="
              absolute
              left-1/2
              top-[-17px]
              h-[32px]
              w-[48px]
              -translate-x-1/2
              rounded-t-[18px]
              border-[8px]
              border-b-0
              border-[#3D403E]
            "
                    />

                    <div className="absolute left-4 right-4 top-2 h-px bg-white/20" />
                </div>
            </div>

            {/* =========================================================
          PEN
      ========================================================= */}
            <div
                className="
          absolute
          left-[61%]
          top-[53%]
          z-50
          h-[220px]
          w-[12px]
          rotate-[29deg]
          rounded-full
          bg-gradient-to-r
          from-[#090A0A]
          via-[#292D2D]
          to-[#050606]
          shadow-[5px_8px_15px_rgba(0,0,0,.7)]
        "
            >
                <div
                    className="
            absolute
            left-[3px]
            top-4
            h-[150px]
            w-px
            bg-white/20
          "
                />

                <div
                    className="
            absolute
            bottom-[-11px]
            left-[2px]
            h-0
            w-0
            border-l-[4px]
            border-r-[4px]
            border-t-[14px]
            border-l-transparent
            border-r-transparent
            border-t-[#080909]
          "
                />
            </div>

            {/* =========================================================
          RUBIK CUBE
      ========================================================= */}
            <div
                className="
          absolute
          bottom-[5%]
          right-[-2%]
          z-40
          h-[155px]
          w-[155px]
        "
                style={{ perspective: "700px" }}
            >
                <div
                    className="relative h-full w-full"
                    style={{
                        transformStyle: "preserve-3d",
                        transform:
                            "rotateX(-15deg) rotateY(-30deg) rotateZ(2deg)",
                    }}
                >
                    {(() => {
                        const front = [
                            "#171433",
                            "#0A0A12",
                            "#211D42",
                            "#0C0B16",
                            "#27224F",
                            "#0A0A12",
                            "#171330",
                            "#3D6B4A",
                            "#0C0B16",
                        ];

                        const top = [
                            "#282744",
                            "#4C7A52",
                            "#171433",
                            "#3D6B4A",
                            "#11101C",
                            "#282744",
                            "#4C7A52",
                            "#151230",
                            "#0E0D1C",
                        ];

                        const right = [
                            "#100F1C",
                            "#3D6B4A",
                            "#171433",
                            "#4C7A52",
                            "#0A0A12",
                            "#3D6B4A",
                            "#151230",
                            "#0C0B16",
                            "#4C7A52",
                        ];

                        const cellStyle = (color) => ({
                            background: color,
                            boxShadow:
                                "inset 0 0 5px rgba(0,0,0,.65), 0 0 0 1px rgba(0,0,0,.65)",
                        });

                        return (
                            <>
                                {/* FRONT FACE */}
                                <div
                                    className="
                    absolute
                    grid
                    h-[100px]
                    w-[100px]
                    grid-cols-3
                    gap-[3px]
                    rounded-[5px]
                    bg-[#08070F]
                    p-[4px]
                    shadow-[0_20px_34px_rgba(0,0,0,.7)]
                  "
                                    style={{
                                        top: 30,
                                        left: 28,
                                        transform: "translateZ(50px)",
                                    }}
                                >
                                    {front.map((color, i) => (
                                        <span
                                            key={i}
                                            className="rounded-[3px]"
                                            style={cellStyle(color)}
                                        />
                                    ))}
                                </div>

                                {/* TOP FACE */}
                                <div
                                    className="
                    absolute
                    grid
                    h-[100px]
                    w-[100px]
                    grid-cols-3
                    gap-[3px]
                    rounded-[5px]
                    bg-[#08070F]
                    p-[4px]
                  "
                                    style={{
                                        top: 30,
                                        left: 28,
                                        transform:
                                            "rotateX(90deg) translateZ(50px)",
                                    }}
                                >
                                    {top.map((color, i) => (
                                        <span
                                            key={i}
                                            className="rounded-[3px]"
                                            style={cellStyle(color)}
                                        />
                                    ))}
                                </div>

                                {/* RIGHT FACE */}
                                <div
                                    className="
                    absolute
                    grid
                    h-[100px]
                    w-[100px]
                    grid-cols-3
                    gap-[3px]
                    rounded-[5px]
                    bg-[#08070F]
                    p-[4px]
                  "
                                    style={{
                                        top: 30,
                                        left: 28,
                                        transform:
                                            "rotateY(90deg) translateZ(50px)",
                                    }}
                                >
                                    {right.map((color, i) => (
                                        <span
                                            key={i}
                                            className="rounded-[3px]"
                                            style={cellStyle(color)}
                                        />
                                    ))}
                                </div>
                            </>
                        );
                    })()}
                </div>
            </div>

            {/* =========================================================
          PURPLE DOT MATRIX
      ========================================================= */}
            <div
                className="
          absolute
          bottom-[25%]
          right-[13%]
          z-10
          grid
          grid-cols-5
          gap-3
          opacity-60
        "
            >
                {Array.from({ length: 25 }).map((_, i) => (
                    <span
                        key={i}
                        className="
              h-1
              w-1
              rounded-full
              bg-[#6659FF]
              shadow-[0_0_6px_rgba(102,89,255,.5)]
            "
                    />
                ))}
            </div>
        </div>
    );
}

export default function Home() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const topicRef = useRef(null);

    const [heroAnimate, setHeroAnimate] = useState(() => {
        return (
            typeof window !== "undefined" &&
            window.__ALGOFORGE_INTRO_COMPLETE__ === true
        );
    });

    const hasStartedRef = useRef(heroAnimate);

    useEffect(() => {
        if (hasStartedRef.current) return;

        const triggerHeroOnce = () => {
            if (hasStartedRef.current) return;
            hasStartedRef.current = true;
            setHeroAnimate(true);
        };

        if (
            typeof window !== "undefined" &&
            window.__ALGOFORGE_INTRO_COMPLETE__ === true
        ) {
            triggerHeroOnce();
            return;
        }

        window.addEventListener(
            "algoforge:intro-complete",
            triggerHeroOnce,
            { once: true }
        );

        return () => {
            window.removeEventListener(
                "algoforge:intro-complete",
                triggerHeroOnce
            );
        };
    }, []);

    useEffect(() => {
        const reveal = [...document.querySelectorAll("[data-reveal]")];

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting)
                        entry.target.classList.add("is-visible");
                });
            },
            { threshold: 0.12 }
        );

        reveal.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    const protectedNavigate = (path) => {
        if (user) navigate(path);
        else navigate("/login", { state: { from: path } });
    };

    return (
        <main className="dsa-home overflow-x-hidden bg-[#090A08] text-[#F1EFE8]">
            <style>{`
        html { scroll-behavior: smooth; }

        * { box-sizing: border-box; }

        ::selection {
          background: #F1EFE8;
          color: #090A08;
        }

        /*
          PAGE STACK
          Navbar      : 106px
          Topic strip : 106px
          Hero        : remaining viewport height
        */
        .dsa-home {
          padding-top: 106px;
          zoom: 0.9;
        }

        .topic-strip {
          height: 106px;
        }

        .hero-screen {
          min-height: calc(100vh / 0.9 - 212px);
          min-height: calc(100svh / 0.9 - 212px);
        }

        .hero-screen-inner {
          height: auto;
        }

        .display {
          font-family: ${DISPLAY};
        }

        .mono {
          font-family: ${MONO};
        }

        .hero-grid {
          background-image:
            linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
          background-size: 56px 56px;
          mask-image: linear-gradient(to bottom, black 0%, rgba(0,0,0,.55) 65%, transparent 100%);
        }

        .hero-main-title {
          font-family: ${DISPLAY};
          font-size: clamp(3.8rem, 7.3vw, 7.7rem);
          line-height: .82;
          letter-spacing: -.075em;
          font-weight: 600;
          max-width: 900px;
        }

        .hero-main-title span {
          color: #F1EFE8;
        }

        .hero-outline {
          color: transparent !important;
          -webkit-text-stroke: 1px rgba(241,239,232,.65);
          text-shadow: 0 0 28px rgba(241,239,232,.04);
        }

        .hero-primary {
          box-shadow: 0 15px 50px rgba(255,255,255,.06);
        }

        .hero-orbit {
          animation: none;
        }

        .hero-orbit-node {
          animation: nodePulse 4.5s ease-in-out infinite;
        }

        @keyframes heroFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }

        @keyframes nodePulse {
          0%, 100% { box-shadow: 0 0 0 rgba(255,255,255,0); }
          50% { box-shadow: 0 0 35px rgba(255,255,255,.035); }
        }

        .topic-strip {
          box-shadow: 0 14px 40px rgba(0,0,0,.22);
        }

        .topic-marquee-top {
          will-change: transform;
          animation: topicMarqueeTop 42s linear infinite;
        }

        .topic-strip:hover .topic-marquee-top {
          animation-play-state: paused;
        }

        .topic-strip-fade {
          background: linear-gradient(90deg, #090A08, transparent);
        }

        .topic-strip-fade-right {
          background: linear-gradient(270deg, #090A08, transparent);
        }

        .topic-top-item {
          white-space: normal;
        }

        @keyframes topicMarqueeTop {
          from {
            transform: translate3d(0, 0, 0);
          }
          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .hero-title {
          font-family: ${DISPLAY};
          font-size: clamp(5.2rem, 15vw, 15rem);
          line-height: .72;
          letter-spacing: -.095em;
          font-weight: 500;
        }

        .massive {
          font-family: ${DISPLAY};
          font-size: clamp(4rem, 10vw, 10rem);
          line-height: .78;
          letter-spacing: -.085em;
          font-weight: 500;
        }

        .reveal {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity 1s cubic-bezier(.2,.7,.2,1),
                      transform 1s cubic-bezier(.2,.7,.2,1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .topic-line {
          transition: padding-left .55s cubic-bezier(.2,.7,.2,1);
        }

        .topic-line:hover {
          padding-left: 18px;
        }

        .topic-line .arrow {
          transition: transform .5s cubic-bezier(.2,.7,.2,1);
        }

        .topic-line:hover .arrow {
          transform: translateX(9px) translateY(-5px);
        }

        .topic-line .topic-title {
          transition: color .4s ease;
        }

        .topic-line:hover .topic-title {
          color: #090A08;
        }

        .marquee {
          animation: marquee 24s linear infinite;
          will-change: transform;
        }

        .marquee:hover {
          animation-play-state: paused;
        }

        .marquee-word:hover {
          letter-spacing: -.035em;
          text-shadow: 0 0 28px rgba(241,239,232,.12);
        }

        .marquee-progress {
          animation: progressMove 24s linear infinite;
          will-change: transform;
        }

        @keyframes progressMove {
          from { transform: translateX(-100%); }
          to { transform: translateX(500%); }
        }

        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .orbit {
          animation: orbitFloat 9s ease-in-out infinite;
        }

        @keyframes orbitFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(2deg); }
        }

        .orbit-label {
          font: 600 10px ${MONO};
          letter-spacing: .12em;
          opacity: .45;
        }

        .number-line {
          position: relative;
        }

        .number-line::before {
          content: "";
          position: absolute;
          left: 5px;
          top: 24px;
          bottom: -24px;
          width: 1px;
          background: rgba(0,0,0,.12);
        }

        .number-line:last-child::before {
          display: none;
        }

        @media (max-width: 767px) {
          .dsa-home {
            padding-top: 92px;
            zoom: 1 !important;
          }

          .topic-strip {
            height: 92px;
          }

          .hero-screen {
            min-height: calc(100vh - 184px);
            min-height: calc(100svh - 184px);
          }

          .hero-screen-inner {
            height: auto;
            min-height: auto;
          }

          .hero-main-title {
            font-size: clamp(2.35rem, 11vw, 3.8rem);
            line-height: 0.88;
            letter-spacing: -0.055em;
            word-break: break-word;
          }

          .hero-screen .reveal {
            opacity: 1 !important;
            transform: none !important;
          }

          .hero-screen .hero-line {
            opacity: 1;
            transform: none;
            filter: none;
          }

          .hero-screen .hero-description,
          .hero-screen .hero-actions,
          .hero-screen .hero-visual {
            opacity: 1;
            transform: none;
          }

          .hero-animate .hero-line {
            animation: heroTextReveal 900ms cubic-bezier(.76, 0, .24, 1) forwards;
          }

          .hero-animate .hero-description {
            animation: heroFadeUp 800ms cubic-bezier(.76, 0, .24, 1) 520ms forwards;
          }

          .hero-animate .hero-actions {
            animation: heroFadeUp 800ms cubic-bezier(.76, 0, .24, 1) 680ms forwards;
          }

          .massive {
            font-size: clamp(2.35rem, 11.5vw, 4.2rem);
            line-height: 0.86;
            letter-spacing: -0.055em;
            word-break: break-word;
          }

          .home-tree-scaler {
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            overflow: visible !important;
          }

          .home-tree-box {
            width: 650px !important;
            height: 390px !important;
            transform-origin: top center !important;
            transform: scale(min(1, calc((100vw - 40px) / 650))) !important;
            margin-bottom: calc(min(0px, (390px * (1 - (100vw - 40px) / 650)) * -1)) !important;
          }

          .quiz-visual-scaler {
            width: 100% !important;
            display: flex !important;
            justify-content: center !important;
            align-items: center !important;
            overflow: visible !important;
          }

          .quiz-visual {
            width: 660px !important;
            max-width: 660px !important;
            transform-origin: top center !important;
            transform: scale(min(1, calc((100vw - 32px) / 660))) !important;
            margin-bottom: calc(min(0px, (620px * (1 - (100vw - 32px) / 660)) * -1)) !important;
          }
        }

        @media (max-width: 640px) {
          .hero-title {
            font-size: clamp(3rem, 18vw, 6rem);
          }
        }

        @media (max-width: 480px) {
          .hero-actions {
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 12px !important;
            width: 100% !important;
          }

          .hero-actions > button {
            width: 100% !important;
            justify-content: space-between !important;
          }

          .home-tree-box {
            transform: scale(calc((100vw - 36px) / 650)) !important;
            margin-bottom: calc((390px * (1 - (100vw - 36px) / 650)) * -1) !important;
          }

          .quiz-visual {
            transform: scale(calc((100vw - 32px) / 660)) !important;
            margin-bottom: calc((620px * (1 - (100vw - 32px) / 660)) * -1) !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee,
          .orbit,
          .hero-orbit,
          .hero-orbit-node,
          .topic-marquee-top {
            animation: none;
          }
        }
        
        @keyframes heroOrbitRotate {
        from {
            transform: rotate(0deg);
        }

        to {
            transform: rotate(360deg);
        }
        }

        .hero-orbit-rotate {
        animation: heroOrbitRotate 25s linear infinite !important;
        transform-origin: center center;
        will-change: transform;
        }


        /* =========================================================
           HERO LOAD ANIMATION
        ========================================================= */
        
        .hero-line-mask {
          overflow: hidden;
          display: block;
        }
        
        .hero-line {
          display: block;
          opacity: 0;
          transform: translateY(110%);
          filter: blur(6px);
        }

        .hero-animate .hero-line {
          animation: heroTextReveal 900ms cubic-bezier(.76, 0, .24, 1) forwards;
        }
        
        .hero-animate .hero-line:nth-child(1),
        .hero-animate .hero-line-mask:nth-child(1) .hero-line {
          animation-delay: 100ms;
        }
        
        .hero-animate .hero-line:nth-child(2),
        .hero-animate .hero-line-mask:nth-child(2) .hero-line {
          animation-delay: 220ms;
        }
        
        .hero-animate .hero-line:nth-child(3),
        .hero-animate .hero-line-mask:nth-child(3) .hero-line {
          animation-delay: 340ms;
        }
        
        .hero-description {
          opacity: 0;
          transform: translateY(20px);
        }

        .hero-animate .hero-description {
          animation: heroFadeUp 800ms cubic-bezier(.76, 0, .24, 1) 520ms forwards;
        }
        
        .hero-actions {
          opacity: 0;
          transform: translateY(20px);
        }

        .hero-animate .hero-actions {
          animation: heroFadeUp 800ms cubic-bezier(.76, 0, .24, 1) 680ms forwards;
        }
        
        .hero-visual {
          opacity: 0;
          transform: translateY(20px) scale(.96);
        }

        .hero-animate .hero-visual {
          animation: heroVisualReveal 1000ms cubic-bezier(.76, 0, .24, 1) 300ms forwards;
        }
        
        @keyframes heroTextReveal {
          0% {
            opacity: 0;
            transform: translateY(110%);
            filter: blur(6px);
          }
        
          60% {
            opacity: 1;
            filter: blur(0);
          }
        
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
        
        @keyframes heroFadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
        
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes heroVisualReveal {
          from {
            opacity: 0;
            transform: translateY(20px) scale(.96);
          }
        
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        /* Respect reduced-motion preference */
        @media (prefers-reduced-motion: reduce) {
          .hero-line,
          .hero-description,
          .hero-actions,
          .hero-visual {
            animation: none;
            opacity: 1;
            transform: none;
            filter: none;
          }
        }
      `}</style>

            <Navbar />
            {/* TOPIC MARQUEE — DIRECTLY UNDER NAVBAR */}
            <section
                data-navbar-theme="dark"
                className="topic-strip relative z-20 overflow-hidden border-b border-white/[.08] bg-[#090A08]"
            >
                <div className="topic-strip-fade pointer-events-none absolute inset-y-0 left-0 z-10 w-16" />
                <div className="topic-strip-fade topic-strip-fade-right pointer-events-none absolute inset-y-0 right-0 z-10 w-16" />

                <div className="topic-marquee-top flex w-max items-center">
                    {[...Array(2)]
                        .flatMap(() => TOPICS)
                        .map(([no, title], i) => {
                            const index = i % TOPICS.length;
                            return (
                                <button
                                    key={`top-topic-${i}`}
                                    type="button"
                                    onClick={() =>
                                        protectedNavigate(TOPICS[index][3])
                                    }
                                    className="topic-top-item group flex h-full min-w-[104px] shrink-0 flex-col items-center justify-center gap-3 border-r border-white/[.045] px-4 transition-colors duration-300 hover:bg-white/[.035]"
                                    aria-label={`Open ${title}`}
                                >
                                    <span className="topic-top-icon transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                                        <TopicIcon
                                            index={index}
                                            color={TOPIC_COLORS[index % TOPIC_COLORS.length]}
                                            size={31}
                                        />
                                    </span>
                                    <span className="max-w-[96px] text-center text-[12px] font-medium leading-tight text-white/75 transition-colors group-hover:text-white">
                                        {title === "Dynamic Programming"
                                            ? "DP"
                                            : title === "MST Algorithms"
                                              ? "MST"
                                              : title === "Floyd Warshall"
                                                ? "Floyd\nWarshall"
                                                : title === "Bellman-Ford"
                                                  ? "Bellman\nFord"
                                                  : title === "Dijkstra Algorithm"
                                                    ? "Dijkstra"
                                                    : title.replace(
                                                          " Algorithms",
                                                          ""
                                                      )}
                                    </span>
                                </button>
                            );
                        })}
                </div>
            </section>

            {/* HERO */}
            <section
                data-navbar-theme="dark"
                className={`hero-screen relative overflow-hidden border-b border-white/10 px-5 sm:px-8 lg:px-14 xl:px-20 pb-2 sm:pb-3 ${
                    heroAnimate ? "hero-animate" : ""
                }`}
            >
                <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" />

                <div className="hero-screen-inner relative z-10 flex flex-col justify-start pt-2">
                    <div>
                        <div data-reveal className="reveal is-visible">
                            <SectionMarker>
                                MASTER DSA. BUILD CONFIDENCE. CRACK ANY PROBLEM.
                            </SectionMarker>
                        </div>

                        <div className="mt-4 grid items-center lg:items-end gap-8 lg:grid-cols-[1.05fr_.95fr] xl:mt-5">
                            <div data-reveal className="reveal is-visible">
                                <h1 className="hero-main-title uppercase">
                                    <span className="hero-line-mask">
                                        <span className="hero-line">
                                            Visualize.
                                        </span>
                                    </span>

                                    <span className="hero-line-mask">
                                        <span className="hero-line">
                                            Understand.
                                        </span>
                                    </span>

                                    <span className="hero-line-mask">
                                        <span className="hero-line hero-outline">
                                            Solve.
                                        </span>
                                    </span>
                                </h1>

                                <p className="hero-description mt-7 max-w-xl text-sm leading-7 text-white/42 md:text-base">
                                    An interactive DSA learning experience built
                                    around visual explanations, structured
                                    practice and the patterns behind every
                                    algorithm.
                                </p>

                                <div className="hero-actions mt-7 flex flex-wrap items-center gap-5">
                                    {/* START LEARNING */}
                                    <button
                                        onClick={() =>
                                            protectedNavigate("/arrays")
                                        }
                                        className="
                        group cursor-pointer relative isolate inline-flex h-14 items-center gap-8
                        overflow-hidden
                        bg-[#F1EFE8] px-7 pr-5
                        text-sm font-semibold text-black
                        [clip-path:polygon(0_0,100%_0,100%_78%,92%_100%,0_100%)]
                      "
                                    >
                                        {/* BLACK LIQUID FILL */}
                                        <span
                                            className="
                          pointer-events-none absolute
                          left-1/2 top-1/2
                          z-0 h-5 w-5
                          -translate-x-1/2 -translate-y-1/2
                          scale-0 rounded-full
                          bg-black
                          transition-transform duration-700
                          ease-[cubic-bezier(.76,0,.24,1)]
                          group-hover:scale-[12]
                        "
                                        />

                                        <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                                            Start Learning
                                        </span>

                                        <span
                                            className="
                          relative z-10
                          flex h-6 w-6 items-center justify-center
                          bg-[#4D9CFF] text-white text-sm
                          transition-transform duration-300
                          group-hover:translate-x-1
                        "
                                        >
                                            ↗
                                        </span>
                                    </button>

                                    {/* EXPLORE ROADMAP */}
                                    <button
                                        onClick={() =>
                                            document
                                                .getElementById("roadmap")
                                                ?.scrollIntoView({
                                                    behavior: "smooth",
                                                })
                                        }
                                        className="
                        group cursor-pointer relative isolate inline-flex h-14 items-center gap-4
                        overflow-hidden
                        bg-[#11110F] px-7
                        text-sm font-medium text-white
                        border border-white/10
                        [clip-path:polygon(0_0,100%_0,100%_78%,92%_100%,0_100%)]
                      "
                                    >
                                        {/* WHITE LIQUID FILL */}
                                        <span
                                            className="
                          pointer-events-none absolute
                          left-1/2 top-1/2
                          z-0 h-5 w-5
                          -translate-x-1/2 -translate-y-1/2
                          scale-0 rounded-full
                          bg-[#F1EFE8]
                          transition-transform duration-700
                          ease-[cubic-bezier(.76,0,.24,1)]
                          group-hover:scale-[12]
                        "
                                        />

                                        <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                                            Explore Roadmap
                                        </span>

                                        <span
                                            className="
                          relative z-10
                          flex h-6 w-6 items-center justify-center
                          bg-[#4D9CFF] text-white text-sm
                          transition-transform duration-300
                          group-hover:translate-x-1
                        "
                                        >
                                            ↗
                                        </span>
                                    </button>
                                </div>
                            </div>

                            <div
                                data-reveal
                                className="hero-visual reveal is-visible flex justify-center lg:justify-end"
                            >
                                <HeroCodeVisual />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* STATEMENT / TYPOGRAPHY */}
            <section
                data-navbar-theme="dark"
                className="px-5 py-24 sm:px-8 md:py-32 lg:px-14 xl:px-20"
            >
                <div className="w-full">
                    {/* TOP LABEL */}
                    <div data-reveal className="reveal">
                        <SectionMarker>THE IDEA</SectionMarker>
                    </div>

                    {/* MAIN GRID */}
                    <div className="mt-10 grid items-center gap-12 lg:grid-cols-[0.72fr_1.28fr] xl:gap-16">
                        {/* ================= LEFT ================= */}
                        <div data-reveal className="reveal">
                            <h2 className="massive uppercase leading-[0.84]">
                                UNDERSTAND
                                <br />
                                <span className="text-white/20">THE</span>
                                <br />
                                PATTERN.
                            </h2>

                            <p className="mt-8 max-w-md text-sm leading-7 text-white/40 md:text-[15px]">
                                Every topic is arranged around one simple goal:
                                understand the underlying pattern well enough to
                                solve a problem you have never seen before.
                            </p>

                            {/* START EXPLORING — EXACT SAME AS START LEARNING */}
                            {/* EXPLORE ROADMAP */}
                            <button
                                onClick={() =>
                                    document
                                        .getElementById("roadmap")
                                        ?.scrollIntoView({
                                            behavior: "smooth",
                                        })
                                }
                                className="
                 group cursor-pointer relative isolate inline-flex h-14 items-center gap-8
                 overflow-hidden
                 bg-[#F1EFE8] px-7 pr-5
                 text-sm font-semibold text-black
                 [clip-path:polygon(0_0,100%_0,100%_78%,92%_100%,0_100%)]
               "
                            >
                                {/* EXACT SAME BLACK LIQUID FILL AS START LEARNING */}
                                <span
                                    className="
                   pointer-events-none absolute
                   left-1/2 top-1/2
                   z-0 h-5 w-5
                   -translate-x-1/2 -translate-y-1/2
                   scale-0 rounded-full
                   bg-black
                   transition-transform duration-700
                   ease-[cubic-bezier(.76,0,.24,1)]
                   group-hover:scale-[12]
                 "
                                />

                                {/* TEXT */}
                                <span
                                    className="
                   relative z-10
                   transition-colors duration-300
                   group-hover:text-white
                 "
                                >
                                    Explore Roadmap
                                </span>

                                {/* EXACT SAME ARROW AS START LEARNING */}
                                <span
                                    className="
                   relative z-10
                   flex h-6 w-6
                   items-center justify-center
                   bg-[#4D9CFF]
                   text-white text-sm
                   transition-transform duration-300
                   group-hover:translate-x-1
                 "
                                >
                                    ↗
                                </span>
                            </button>
                        </div>

                        {/* ================= RIGHT VISUAL ================= */}
                        <div data-reveal className="reveal">
                            <div
                                className="
               relative
               overflow-hidden
               rounded-xl
               border
               border-white/[.10]
               bg-[#090A08]
               p-4
               shadow-[0_0_80px_rgba(255,255,255,.025)]
               md:p-5
             "
                            >
                                {/* SUBTLE GRID */}
                                <div
                                    className="
                 pointer-events-none
                 absolute
                 inset-0
                 opacity-30
                 [background-image:linear-gradient(rgba(255,255,255,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.035)_1px,transparent_1px)]
                 [background-size:32px_32px]
               "
                                />

                                {/* CARD CONTENT */}
                                <div className="relative z-10">
                                    {/* TOP LABEL */}
                                    <div className="mb-5 flex items-center justify-between">
                                        <span
                                            className="
                       rounded
                       border
                       border-violet-400/20
                       bg-violet-400/[.06]
                       px-2
                       py-1
                       text-[7px]
                       uppercase
                       tracking-[0.15em]
                       text-violet-300/80
                     "
                                        >
                                            EXAMPLE: BUBBLE SORT
                                        </span>

                                        <span
                                            className="
                       text-[8px]
                       uppercase
                       tracking-[.15em]
                       text-white/20
                     "
                                        >
                                            VISUAL ALGORITHM
                                        </span>
                                    </div>

                                    {/* FIRST ARRAY */}
                                    <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
                                        {["12", "7", "19", "4", "8", "16"].map(
                                            (num, i) => (
                                                <div
                                                    key={num}
                                                    className={`
                          flex
                          h-9
                          sm:h-10
                          min-w-0
                          items-center
                          justify-center
                          rounded-md
                          border
                          text-xs
                          sm:text-sm
                          font-medium
                          ${
                              i === 2
                                  ? "border-violet-400/50 bg-violet-500/15 text-violet-300 shadow-[0_0_25px_rgba(139,92,246,.15)]"
                                  : "border-white/[.08] bg-white/[.025] text-white/80"
                          }
                        `}
                                                >
                                                    {num}
                                                </div>
                                            )
                                        )}
                                    </div>

                                    {/* ARROW */}
                                    <div className="flex justify-center py-4">
                                        <div className="flex flex-col items-center">
                                            <span className="text-lg text-white/50">
                                                ↓
                                            </span>

                                            <span
                                                className="
                          text-[7px]
                          uppercase
                          tracking-[.15em]
                          text-white/25
                        "
                                            >
                                                compare
                                            </span>
                                        </div>
                                    </div>

                                    {/* SECOND ARRAY */}
                                    <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
                                        {["12", "7", "4", "19", "8", "16"].map(
                                            (num, i) => (
                                                <div
                                                    key={`${num}-${i}`}
                                                    className={`
                          flex
                          h-9
                          sm:h-10
                          min-w-0
                          items-center
                          justify-center
                          rounded-md
                          border
                          text-xs
                          sm:text-sm
                          font-medium
                          ${
                              i === 2 || i === 3
                                  ? "border-blue-400/40 bg-blue-500/10 text-blue-300"
                                  : "border-white/[.08] bg-white/[.025] text-white/80"
                          }
                        `}
                                                >
                                                    {num}
                                                </div>
                                            )
                                        )}
                                    </div>

                                    {/* ACTION LABELS */}
                                    <div className="mt-3 grid grid-cols-3 text-center">
                                        <span
                                            className="
                        text-[7px]
                        uppercase
                        tracking-[.15em]
                        text-white/25
                      "
                                        >
                                            COMPARE
                                        </span>

                                        <span
                                            className="
                        text-[7px]
                        uppercase
                        tracking-[.15em]
                        text-blue-300/60
                      "
                                        >
                                            SWAP
                                        </span>

                                        <span
                                            className="
                        text-[7px]
                        uppercase
                        tracking-[.15em]
                        text-white/25
                      "
                                        >
                                            CONTINUE
                                        </span>
                                    </div>

                                    {/* PATTERN BOX */}
                                    <div
                                        className="
                      mt-6
                      rounded-lg
                      border
                      border-white/[.08]
                      bg-white/[.018]
                      p-3
                      sm:p-4
                    "
                                    >
                                        <div
                                            className="
                        mb-4
                        text-[8px]
                        uppercase
                        tracking-[.15em]
                        text-emerald-300/70
                      "
                                        >
                                            PATTERN RECOGNITION
                                        </div>

                                        <div className="flex items-center justify-between gap-1 sm:gap-2">
                                            <div
                                                className="
                          flex-1
                          min-w-0
                          rounded-md
                          border
                          border-white/10
                          px-1
                          py-2
                          text-center
                          text-[6.5px]
                          uppercase
                          text-white/50
                          sm:px-2
                          sm:text-[7px]
                        "
                                            >
                                                COMPARE
                                            </div>

                                            <span className="text-white/20 text-[10px]">
                                                →
                                            </span>

                                            <div
                                                className="
                          flex-1
                          min-w-0
                          rounded-md
                          border
                          border-white/10
                          px-1
                          py-2
                          text-center
                          text-[6.5px]
                          uppercase
                          text-white/50
                          sm:px-2
                          sm:text-[7px]
                        "
                                            >
                                                SWAP
                                            </div>

                                            <span className="text-white/20 text-[10px]">
                                                →
                                            </span>

                                            <div
                                                className="
                          flex-1
                          min-w-0
                          rounded-md
                          border
                          border-white/10
                          px-1
                          py-2
                          text-center
                          text-[6.5px]
                          uppercase
                          text-white/50
                          sm:px-2
                          sm:text-[7px]
                        "
                                            >
                                                ADVANCE
                                            </div>

                                            <span className="text-white/20 text-[10px]">
                                                →
                                            </span>

                                            <div
                                                className="
                          flex-1
                          min-w-0
                          rounded-md
                          border
                          border-emerald-400/40
                          px-1
                          py-2
                          text-center
                          text-[6.5px]
                          uppercase
                          text-emerald-300
                          sm:px-2
                          sm:text-[7px]
                        "
                                            >
                                                REPEAT
                                            </div>
                                        </div>
                                    </div>

                                    {/* BOTTOM INFO */}
                                    <div className="mt-4 flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <span className="flex items-center gap-1 text-[7px] text-white/35">
                                                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                                                CURRENT
                                            </span>

                                            <span className="flex items-center gap-1 text-[7px] text-white/35">
                                                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                                                SELECTED
                                            </span>

                                            <span className="flex items-center gap-1 text-[7px] text-white/35">
                                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                                SORTED
                                            </span>
                                        </div>

                                        <div className="text-right">
                                            <div
                                                className="
                         text-[7px]
                         uppercase
                         tracking-[.15em]
                         text-white/25
                       "
                                            >
                                                TIME COMPLEXITY
                                            </div>

                                            <div className="mt-1 font-mono text-lg text-red-400">
                                                O(n²)
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* LIGHT VISUAL BREAK */}

            {/* =========================================================
      VISUALIZE THE COMPLEXITY
      ========================================================= */}
            <section
                data-navbar-theme="light"
                className="
          relative flex min-h-screen items-center
          overflow-hidden
          bg-[#FFFFFF]
          px-5
          py-20
          text-[#090A08]
          sm:px-8
          lg:px-14
          xl:px-20
        "
            >
                {/* =======================================================
            SUBTLE BACKGROUND GRID
            ======================================================= */}
                <div
                    className="
            pointer-events-none
            absolute inset-0
            opacity-[0.32]
            [background-image:linear-gradient(rgba(9,10,8,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(9,10,8,.035)_1px,transparent_1px)]
            [background-size:44px_44px]
          "
                />

                {/* =======================================================
            TOP SYSTEM BAR
            ======================================================= */}
                <div
                    className="
            absolute left-5 right-5 top-6
            flex items-center gap-5
            sm:left-8 sm:right-8
            lg:left-14 lg:right-14
            xl:left-20 xl:right-20
          "
                >
                    <div
                        className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              border border-black/20
              text-[11px] font-medium
            "
                        style={{ fontFamily: MONO }}
                    >
                        01
                    </div>

                    <span
                        className="
              text-[8px]
              uppercase
              tracking-[.28em]
              text-black/55
            "
                        style={{ fontFamily: MONO }}
                    >
                        VISUAL SYSTEM
                    </span>

                    <span className="h-px flex-1 bg-black/15" />

                    <span
                        className="
              hidden
              text-[8px]
              uppercase
              tracking-[.25em]
              text-black/45
              md:block
            "
                        style={{ fontFamily: MONO }}
                    >
                        STRUCTURE&nbsp;&nbsp;→&nbsp;&nbsp;PATTERN&nbsp;&nbsp;→&nbsp;&nbsp;SOLUTION
                    </span>
                </div>

                {/* =======================================================
            MAIN CONTENT
            ======================================================= */}
                <div
                    className="
            relative z-10 mx-auto w-full max-w-[1500px]
            pt-12
          "
                >
                    <div
                        className="
              grid
              items-center
              gap-12
              lg:grid-cols-[.72fr_1.65fr_.55fr]
              xl:gap-16
            "
                    >
                        {/* ===================================================
                LEFT — TYPOGRAPHY
                =================================================== */}
                        <div data-reveal className="reveal">
                            <SectionMarker light>
                                VISUALIZE THE COMPLEXITY
                            </SectionMarker>

                            <h2
                                className="
                  massive
                  mt-9
                  uppercase
                  leading-[.78]
                  tracking-[-.055em]
                "
                            >
                                MAKE
                                <br />
                                <span className="text-black">LOGIC</span>
                                <br />
                                <span className="text-black/25">VISIBLE.</span>
                            </h2>

                            <p
                                className="
                  mt-9
                  max-w-[350px]
                  text-sm
                  leading-7
                  text-black/50
                  md:text-[15px]
                "
                            >
                                Complex problems become simple when you see the
                                structure, flow and pattern behind the code.
                            </p>

                            {/* STRUCTURE → FLOW → PATTERN */}
                            <div
                                className="
                  mt-9
                  flex
                  items-center
                  gap-3
                  text-[8px]
                  uppercase
                  tracking-[.18em]
                  text-black/55
                "
                                style={{ fontFamily: MONO }}
                            >
                                <span>STRUCTURE</span>

                                <span className="relative h-px w-8 bg-black/20">
                                    <span className="absolute -right-1 -top-[2px] h-1 w-1 rounded-full bg-black/70" />
                                </span>

                                <span>FLOW</span>

                                <span className="relative h-px w-8 bg-black/20">
                                    <span className="absolute -right-1 -top-[2px] h-1 w-1 rounded-full bg-black/70" />
                                </span>

                                <span>PATTERN</span>
                            </div>

                            {/* BUTTON — SAME STYLE FAMILY AS START LEARNING */}
                            {/* EXPLORE VISUALS — SAME AS START LEARNING */}
                            <button
                                onClick={() =>
                                    document
                                        .getElementById("topics")
                                        ?.scrollIntoView({
                                            behavior: "smooth",
                                        })
                                }
                                className="
                  group
                  cursor-pointer
                  relative
                  isolate
                  inline-flex
                  h-14
                  items-center
                  gap-8
                  overflow-hidden
                  bg-[#090A08]
                  px-7
                  pr-5
                  text-sm
                  font-semibold
                  text-white
                  [clip-path:polygon(0_0,100%_0,100%_78%,92%_100%,0_100%)]
                "
                            >
                                {/* EXACT SAME LIQUID EFFECT */}
                                <span
                                    className="
                    pointer-events-none
                    absolute
                    left-1/2
                    top-1/2
                    z-0
                    h-5
                    w-5
                    -translate-x-1/2
                    -translate-y-1/2
                    scale-0
                    rounded-full
                    bg-[#F1EFE8]
                    transition-transform
                    duration-700
                    ease-[cubic-bezier(.76,0,.24,1)]
                    group-hover:scale-[12]
                  "
                                />

                                {/* TEXT */}
                                <span
                                    className="
                    relative
                    z-10
                    transition-colors
                    duration-300
                    group-hover:text-black
                  "
                                >
                                    EXPLORE VISUALS
                                </span>

                                {/* SAME BLUE ARROW */}
                                <span
                                    className="
                    relative
                    z-10
                    flex
                    h-6
                    w-6
                    items-center
                    justify-center
                    bg-[#4D9CFF]
                    text-sm
                    text-white
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                                >
                                    ↗
                                </span>
                            </button>
                        </div>

                        {/* ===================================================
                CENTER — BINARY TREE VISUALIZATION
                =================================================== */}
                        <div
                            data-reveal
                            className="
                reveal
                relative
                flex
                min-h-[500px]
                items-center
                justify-center
              "
                        >
                            {/* DATA STRUCTURE LABEL */}
                            <div
                                className="
                  absolute
                  left-[5%]
                  top-[3%]
                  flex
                  items-center
                  gap-3
                "
                            >
                                <span className="h-2 w-2 rounded-full bg-[#1769E0]" />

                                <div>
                                    <div
                                        className="
                      text-[8px]
                      uppercase
                      tracking-[.2em]
                      text-black/50
                    "
                                        style={{ fontFamily: MONO }}
                                    >
                                        DATA STRUCTURE
                                    </div>

                                    <div
                                        className="
                      mt-1
                      text-lg
                      font-semibold
                      uppercase
                      tracking-[.05em]
                    "
                                        style={{ fontFamily: MONO }}
                                    >
                                        BINARY TREE
                                    </div>
                                </div>
                            </div>

                            {/* TREE AREA */}
                            <div className="home-tree-scaler w-full flex justify-center">
                                <div
                                    className="
                      home-tree-box
                      relative
                      mt-12
                      h-[390px]
                      w-full
                      max-w-[650px]
                    "
                                >
                                {/* TREE CONNECTIONS */}
                                <svg
                                    className="absolute inset-0 h-full w-full overflow-visible"
                                    viewBox="0 0 650 390"
                                    fill="none"
                                    preserveAspectRatio="none"
                                >
                                    {/* ROOT → LEVEL 2 */}
                                    <path
                                        d="M325 55 L195 135"
                                        stroke="#1769E0"
                                        strokeWidth="1.5"
                                    />

                                    <path
                                        d="M325 55 L455 135"
                                        stroke="#F06A00"
                                        strokeWidth="1.5"
                                    />

                                    {/* LEVEL 2 → LEVEL 3 */}
                                    <path
                                        d="M195 135 L125 220"
                                        stroke="#1769E0"
                                        strokeWidth="1.4"
                                    />

                                    <path
                                        d="M195 135 L265 220"
                                        stroke="#1769E0"
                                        strokeWidth="1.4"
                                    />

                                    <path
                                        d="M455 135 L385 220"
                                        stroke="#F06A00"
                                        strokeWidth="1.4"
                                    />

                                    <path
                                        d="M455 135 L525 220"
                                        stroke="#F06A00"
                                        strokeWidth="1.4"
                                    />

                                    {/* LEVEL 3 → LEVEL 4 */}
                                    <path
                                        d="M125 220 L85 305"
                                        stroke="#16A34A"
                                        strokeWidth="1.2"
                                    />

                                    <path
                                        d="M125 220 L165 305"
                                        stroke="#7C3AED"
                                        strokeWidth="1.2"
                                    />

                                    <path
                                        d="M265 220 L225 305"
                                        stroke="#16A34A"
                                        strokeWidth="1.2"
                                    />

                                    <path
                                        d="M265 220 L305 305"
                                        stroke="#F06A00"
                                        strokeWidth="1.2"
                                    />

                                    <path
                                        d="M385 220 L345 305"
                                        stroke="#16A34A"
                                        strokeWidth="1.2"
                                    />

                                    <path
                                        d="M385 220 L425 305"
                                        stroke="#7C3AED"
                                        strokeWidth="1.2"
                                    />

                                    <path
                                        d="M525 220 L485 305"
                                        stroke="#16A34A"
                                        strokeWidth="1.2"
                                    />

                                    <path
                                        d="M525 220 L565 305"
                                        stroke="#F06A00"
                                        strokeWidth="1.2"
                                    />
                                </svg>

                                {/* ROOT */}
                                <div
                                    className="
                    absolute left-1/2 top-0
                    flex h-14 w-14
                    -translate-x-1/2
                    items-center justify-center
                    rounded-full
                    bg-[#090A08]
                    text-base
                    font-semibold
                    text-white
                    shadow-[0_10px_30px_rgba(0,0,0,.15)]
                  "
                                >
                                    50
                                </div>

                                {/* LEVEL 2 */}
                                <div
                                    className="
                    absolute left-[30%] top-[95px]
                    flex h-12 w-12
                    -translate-x-1/2
                    items-center justify-center
                    rounded-full
                    bg-[#090A08]
                    text-sm
                    font-semibold
                    text-white
                  "
                                >
                                    30
                                </div>

                                <div
                                    className="
                    absolute left-[70%] top-[95px]
                    flex h-12 w-12
                    -translate-x-1/2
                    items-center justify-center
                    rounded-full
                    bg-[#090A08]
                    text-sm
                    font-semibold
                    text-white
                  "
                                >
                                    70
                                </div>

                                {/* LEVEL 3 */}
                                {[
                                    ["20", "19%", "190px"],
                                    ["40", "41%", "190px"],
                                    ["60", "59%", "190px"],
                                    ["80", "81%", "190px"],
                                ].map(([value, left, top]) => (
                                    <div
                                        key={value}
                                        className="
                      absolute
                      flex h-11 w-11
                      -translate-x-1/2
                      items-center justify-center
                      rounded-full
                      bg-[#090A08]
                      text-xs
                      font-semibold
                      text-white
                    "
                                        style={{
                                            left,
                                            top,
                                        }}
                                    >
                                        {value}
                                    </div>
                                ))}

                                {/* LEAF NODES */}
                                {[
                                    ["10", "12%", "278px"],
                                    ["25", "26%", "278px"],
                                    ["35", "36%", "278px"],
                                    ["45", "48%", "278px"],
                                    ["55", "52%", "278px"],
                                    ["65", "64%", "278px"],
                                    ["75", "74%", "278px"],
                                    ["90", "88%", "278px"],
                                ].map(([value, left, top]) => (
                                    <div
                                        key={value}
                                        className="
                      absolute
                      flex h-10 w-10
                      -translate-x-1/2
                      items-center justify-center
                      rounded-full
                      border
                      border-black/30
                      bg-[#F1EFE8]
                      text-xs
                      font-semibold
                      text-black
                    "
                                        style={{
                                            left,
                                            top,
                                        }}
                                    >
                                        {value}
                                    </div>
                                ))}

                                {/* NODE LABEL */}
                                <span
                                    className="
                    absolute
                    -left-2
                    top-[18%]
                    text-[8px]
                    uppercase
                    tracking-[.2em]
                    text-black/30
                  "
                                    style={{ fontFamily: MONO }}
                                >
                                    NODE
                                </span>

                                <span
                                    className="
                    absolute
                    -right-2
                    top-[38%]
                    text-[8px]
                    uppercase
                    tracking-[.2em]
                    text-black/30
                  "
                                    style={{ fontFamily: MONO }}
                                >
                                    EDGE
                                </span>
                            </div>
                            </div>

                            {/* TRAVERSAL */}
                            <div
                                className="
                  absolute
                  bottom-0
                  left-[5%]
                  right-0
                  flex
                  items-center
                  gap-5
                  border-t
                  border-black/15
                  pt-4
                "
                            >
                                <div
                                    className="
                    shrink-0
                    text-[8px]
                    uppercase
                    tracking-[.18em]
                    text-black/45
                  "
                                    style={{ fontFamily: MONO }}
                                >
                                    TRAVERSAL
                                </div>

                                <div className="h-8 w-px bg-black/15" />

                                <span
                                    className="
                    text-xs
                    font-medium
                  "
                                >
                                    Inorder
                                </span>

                                <span className="text-black/30">→</span>

                                <div className="flex flex-1 items-center justify-between gap-2">
                                    {[
                                        "10",
                                        "20",
                                        "25",
                                        "30",
                                        "35",
                                        "40",
                                        "45",
                                        "50",
                                        "55",
                                        "60",
                                        "65",
                                        "70",
                                        "75",
                                        "80",
                                        "90",
                                    ].map((num) => (
                                        <span
                                            key={num}
                                            className={`
                          hidden
                          text-[9px]
                          font-medium
                          sm:block
                          ${
                              num === "50"
                                  ? "flex h-7 w-7 items-center justify-center rounded-md bg-[#090A08] text-white"
                                  : "text-black/60"
                          }
                        `}
                                        >
                                            {num}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ===================================================
                RIGHT — PROPERTIES + COMPLEXITY
                =================================================== */}
                        <div
                            data-reveal
                            className="
                reveal
                border-l
                border-black/10
                pl-7
              "
                        >
                            {/* LIVE VISUALIZATION */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="text-lg">⌁</span>

                                    <span
                                        className="
                      text-[9px]
                      font-semibold
                      uppercase
                      tracking-[.14em]
                    "
                                        style={{ fontFamily: MONO }}
                                    >
                                        LIVE VISUALIZATION
                                    </span>
                                </div>

                                <span className="text-lg leading-none">⋮</span>
                            </div>

                            {/* PROPERTIES */}
                            <div className="mt-10">
                                <div className="flex items-center gap-3">
                                    <span className="text-[#1769E0]">☷</span>

                                    <span
                                        className="
                      text-[9px]
                      font-semibold
                      uppercase
                      tracking-[.15em]
                    "
                                        style={{ fontFamily: MONO }}
                                    >
                                        PROPERTIES
                                    </span>
                                </div>

                                <div className="mt-6 space-y-5">
                                    {[
                                        ["Nodes", "15"],
                                        ["Edges", "14"],
                                        ["Height", "3"],
                                    ].map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="flex items-center justify-between"
                                        >
                                            <span className="text-sm text-black/60">
                                                {label}
                                            </span>

                                            <span className="text-sm font-semibold">
                                                {value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* DIVIDER */}
                            <div className="my-8 h-px bg-black/10" />

                            {/* COMPLEXITY */}
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="text-[#1769E0]">⌁</span>

                                    <span
                                        className="
                      text-[9px]
                      font-semibold
                      uppercase
                      tracking-[.15em]
                    "
                                        style={{ fontFamily: MONO }}
                                    >
                                        COMPLEXITY
                                    </span>
                                </div>

                                <div className="mt-6 space-y-5">
                                    {[
                                        ["#1769E0", "Search", "O(log n)"],
                                        ["#16A34A", "Insert", "O(log n)"],
                                        ["#F06A00", "Delete", "O(log n)"],
                                    ].map(([color, label, value]) => (
                                        <div
                                            key={label}
                                            className="flex items-center justify-between gap-4"
                                        >
                                            <div className="flex items-center gap-3">
                                                <span
                                                    className="h-2 w-2 rounded-full"
                                                    style={{
                                                        backgroundColor: color,
                                                    }}
                                                />

                                                <span className="text-sm text-black/60">
                                                    {label}
                                                </span>
                                            </div>

                                            <span className="text-xs font-semibold">
                                                {value}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* MINI GRAPH */}
                                <div className="mt-8">
                                    <svg
                                        viewBox="0 0 220 100"
                                        className="h-auto w-full"
                                        fill="none"
                                    >
                                        <path
                                            d="M20 82H205"
                                            stroke="rgba(0,0,0,.15)"
                                        />

                                        <path
                                            d="M20 82C55 78 65 67 92 58C120 49 140 36 198 14"
                                            stroke="#1769E0"
                                            strokeWidth="2"
                                        />

                                        <path
                                            d="M20 82C55 78 65 67 92 58C120 49 140 36 198 14V82H20Z"
                                            fill="rgba(23,105,224,.08)"
                                        />

                                        {[20, 80, 125, 160, 198].map((x, i) => (
                                            <circle
                                                key={x}
                                                cx={x}
                                                cy={[82, 68, 55, 39, 14][i]}
                                                r="4"
                                                fill="#1769E0"
                                            />
                                        ))}
                                    </svg>

                                    <div className="flex justify-between text-[7px] uppercase tracking-[.12em] text-black/35">
                                        <span>Input Size (n)</span>
                                        <span>Time</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TOPICS */}
            <section
                id="topics"
                data-navbar-theme="dark"
                ref={topicRef}
                className="relative overflow-hidden px-5 py-32 sm:px-8 md:py-44 lg:px-14 xl:px-20"
            >
                {/* =========================================================
            CURRICULUM HEADER
        ========================================================= */}
                <div className="relative z-10 mb-20 flex flex-col justify-between gap-10 md:flex-row md:items-end">
                    {/* LEFT */}
                    <div data-reveal className="reveal">
                        <SectionMarker>THE CURRICULUM</SectionMarker>

                        <h2 className="massive mt-10 uppercase leading-[0.84]">
                            LEARN
                            <br />
                            <span className="text-white/20">BY</span>
                            <br />
                            LAYER.
                        </h2>
                    </div>

                    {/* RIGHT INFO */}
                    <div
                        data-reveal
                        className="reveal flex max-w-sm items-end justify-between gap-10 md:pb-2"
                    >
                        <p
                            className="max-w-xs text-xs uppercase leading-6 tracking-[.08em] text-white/30"
                            style={{ fontFamily: MONO }}
                        >
                            21 topics
                            <br />
                            visual explanations
                            <br />
                            practice + revision
                        </p>

                        <div
                            className="hidden text-right text-[9px] uppercase tracking-[.18em] text-white/20 sm:block"
                            style={{ fontFamily: MONO }}
                        >
                            <div>CURRICULUM</div>
                            <div className="mt-1 text-white/40">01 — 21</div>
                        </div>
                    </div>
                </div>

                {/* =========================================================
            TOPIC SYSTEM
        ========================================================= */}
                <div className="relative z-10">
                    {/* TOP LINE */}
                    <div
                        className="
              mb-3
              hidden
              grid-cols-[75px_1fr_100px]
              items-center
              gap-4
              border-b
              border-white/[.06]
              pb-3
              text-[8px]
              uppercase
              tracking-[.2em]
              text-white/20
              md:grid
            "
                        style={{ fontFamily: MONO }}
                    >
                        <span>INDEX</span>
                        <span>MODULE</span>
                        <span className="text-right">OPEN</span>
                    </div>

                    {/* =======================================================
              TOPICS
          ======================================================= */}
                    <div>
                        {TOPICS.map(([no, title, desc, path]) => (
                            <button
                                key={title}
                                onClick={() => protectedNavigate(path)}
                                data-reveal
                                className="
                  reveal
                  
                  topic-line
                  group
                  relative
                  grid
                  w-full
                  grid-cols-[36px_1fr_42px]
                  items-center
                  gap-2.5
                  overflow-hidden
                  border-t
                  border-white/10
                  py-6
                  text-left
                  transition-colors
                  duration-500
                  sm:grid-cols-[45px_1fr_50px]
                  sm:gap-4
                  sm:py-7
                  md:grid-cols-[75px_1fr_110px]
                  md:py-8
                "
                            >
                                {/* =================================================
                    LIQUID / HOVER BACKGROUND
                ================================================= */}
                                <span
                                    className="
                    pointer-events-none
                    absolute
                    inset-y-0
                    left-0
                    z-0
                    w-full
                    origin-left
                    scale-x-0
                    bg-[#F1EFE8]
                    transition-transform
                    duration-700
                    ease-[cubic-bezier(.76,0,.24,1)]
                    group-hover:scale-x-100
                  "
                                />

                                {/* SUBTLE SECONDARY SWEEP */}
                                <span
                                    className="
                    pointer-events-none
                    absolute
                    left-[-15%]
                    top-0
                    z-0
                    h-full
                    w-[18%]
                    -skew-x-12
                    bg-white/20
                    opacity-0
                    blur-xl
                    transition-all
                    duration-700
                    group-hover:left-[105%]
                    group-hover:opacity-100
                  "
                                />

                                {/* =================================================
                    NUMBER
                ================================================= */}
                                <span
                                    className="
                    relative
                    z-10
                    text-[10px]
                    text-white/25
                    transition-colors
                    duration-500
                    group-hover:text-black/40
                  "
                                    style={{ fontFamily: MONO }}
                                >
                                    {no}
                                </span>

                                {/* =================================================
                    TITLE + DESCRIPTION
                ================================================= */}
                                <div className="relative z-10 min-w-0">
                                    <h3
                                        className="
                      topic-title
                      text-2xl
                      font-medium
                      uppercase
                      tracking-[-.04em]
                      text-white
                      transition-all
                      duration-500
                      ease-[cubic-bezier(.76,0,.24,1)]
                      group-hover:translate-x-3
                      group-hover:text-black
                      break-words
                      sm:text-3xl
                      md:text-5xl
                      lg:text-6xl
                    "
                                    >
                                        {title}
                                    </h3>

                                    <p
                                        className="
                      mt-2
                      max-w-lg
                      text-xs
                      leading-5
                      text-white/30
                      transition-colors
                      duration-500
                      group-hover:text-black/50
                      md:text-sm
                    "
                                    >
                                        {desc}
                                    </p>
                                </div>

                                {/* =================================================
                    ARROW
                ================================================= */}
                                <span
                                    className="
                    arrow
                    relative
                    z-10
                    mr-0
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    justify-self-end
                    border
                    border-white/10
                    text-sm
                    text-white/35
                    transition-all
                    duration-500
                    group-hover:translate-x-1
                    group-hover:border-black/20
                    group-hover:bg-[#4D9CFF]
                    group-hover:text-white
                    sm:mr-5
                    md:mr-7
                    md:h-11
                    md:w-11
                  "
                                >
                                    ↗
                                </span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* =========================================================
            BOTTOM SYSTEM STATUS
        ========================================================= */}
                <div
                    data-reveal
                    className="
            reveal
            mt-10
            flex
            items-center
            justify-between
            border-t
            border-white/[.06]
            pt-5
            text-[8px]
            uppercase
            tracking-[.2em]
            text-white/20
          "
                    style={{ fontFamily: MONO }}
                >
                    <span>VISUAL LEARNING SYSTEM</span>

                    <span className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4D9CFF]" />
                        READY TO EXPLORE
                    </span>
                </div>
            </section>

            {/* ROADMAP */}
            <section
                id="roadmap"
                data-navbar-theme="light"
                className="
          relative
          overflow-hidden
          bg-[#FFFFFF]
          px-5
          py-32
          text-[#090A08]
          sm:px-8
          md:py-44
          lg:px-14
          xl:px-20
        "
            >
                <div
                    className="
            relative
            z-10
            grid
            gap-16
            lg:grid-cols-[.7fr_1.3fr]
            lg:gap-20
          "
                >
                    {/* =====================================================
              LEFT — INTRO
          ===================================================== */}
                    <div
                        data-reveal
                        className="
              reveal
              lg:sticky
              lg:top-28
              lg:h-fit
            "
                    >
                        <SectionMarker light>THE ROADMAP</SectionMarker>

                        <h2
                            className="
                massive
                mt-10
                uppercase
                leading-[.82]
                tracking-[-.055em]
              "
                        >
                            TEN
                            <br />
                            <span className="text-black/20">DAYS.</span>
                        </h2>

                        <p
                            className="
                mt-10
                max-w-sm
                text-sm
                leading-7
                text-black/45
                md:text-[15px]
              "
                        >
                            A focused sequence designed to move from
                            fundamentals to confident problem solving.
                        </p>

                        {/* FULL ROADMAP BUTTON */}
                        <button
                            onClick={() => protectedNavigate("/roadmap")}
                            className="
                group
                cursor-pointer
                relative
                isolate
                mt-9
                inline-flex
                h-14
                items-center
                gap-8
                overflow-hidden
                bg-[#090A08]
                px-7
                pr-5
                text-sm
                font-semibold
                text-white
                [clip-path:polygon(0_0,100%_0,100%_78%,92%_100%,0_100%)]
              "
                        >
                            {/* MILK-WHITE LIQUID — CENTER SPREAD */}
                            <span
                                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-1/2
                  z-0
                  h-5
                  w-5
                  -translate-x-1/2
                  -translate-y-1/2
                  scale-0
                  rounded-full
                  bg-[#F1EFE8]
                  transition-transform
                  duration-700
                  ease-[cubic-bezier(.76,0,.24,1)]
                  group-hover:scale-[20]
                "
                            />

                            {/* TEXT */}
                            <span
                                className="
                  relative
                  z-10
                  transition-colors
                  duration-300
                  group-hover:text-black
                "
                                style={{ fontFamily: MONO }}
                            >
                                OPEN FULL ROADMAP
                            </span>

                            {/* BLUE ARROW */}
                            <span
                                className="
                  relative
                  z-10
                  flex
                  h-6
                  w-6
                  items-center
                  justify-center
                  bg-[#4D9CFF]
                  text-sm
                  text-white
                  transition-transform
                  duration-300
                  group-hover:translate-x-1
                "
                            >
                                ↗
                            </span>
                        </button>
                    </div>

                    {/* =====================================================
              RIGHT — TIMELINE
          ===================================================== */}
                    <div className="relative">
                        {/* TOP LABEL */}
                        <div
                            className="
                mb-8
                flex
                items-center
                justify-between
                border-b
                border-black/10
                pb-4
                text-[8px]
                uppercase
                tracking-[.2em]
                text-black/30
              "
                            style={{ fontFamily: MONO }}
                        >
                            <span>10 DAY SYSTEM</span>

                            <span>FUNDAMENTALS → MASTERY</span>
                        </div>

                        {/* ===================================================
                TIMELINE
            =================================================== */}
                        <div className="relative">
                            {/* VERTICAL LINE */}
                            <div
                                className="
                  absolute
                  bottom-0
                  left-[13px]
                  top-0
                  w-px
                  bg-black/10
                  sm:left-[17px]
                  md:left-[22px]
                "
                            />

                            {ROADMAP.map((item, index) => (
                                <button
                                    key={item}
                                    onClick={() =>
                                        protectedNavigate("/roadmap")
                                    }
                                    data-reveal
                                    className="
                    reveal
                    group
                    relative
                    flex
                    w-full
                    items-stretch
                    gap-3
                    py-2
                    text-left
                    sm:gap-6
                    md:gap-8
                  "
                                >
                                    {/* ============================================
                      TIMELINE NODE
                  ============================================ */}
                                    <div className="relative z-10 flex w-7 shrink-0 justify-center sm:w-9 md:w-11">
                                        <span
                                            className="
                        mt-6
                        flex
                        h-3
                        w-3
                        items-center
                        justify-center
                        border
                        border-black/25
                        bg-[#F1EFE8]
                        transition-all
                        duration-500
                        group-hover:scale-125
                        group-hover:border-[#4D9CFF]
                        group-hover:bg-[#4D9CFF]
                        md:h-4
                        md:w-4
                      "
                                        />
                                    </div>

                                    {/* ============================================
                      DAY CARD
                  ============================================ */}
                                    <div
                                        className="
                      relative
                      mb-4
                      flex
                      min-h-[84px]
                      flex-1
                      items-center
                      overflow-hidden
                      border
                      border-black/10
                      px-3.5
                      py-4
                      transition-all
                      duration-500
                      ease-[cubic-bezier(.76,0,.24,1)]
                      group-hover:border-black
                      group-hover:bg-[#090A08]
                      sm:min-h-[92px]
                      sm:px-5
                      sm:py-5
                      md:px-7
                      md:py-6
                    "
                                    >
                                        {/* SUBTLE HOVER SWEEP */}
                                        <span
                                            className="
                        pointer-events-none
                        absolute
                        inset-y-0
                        left-[-20%]
                        w-[20%]
                        -skew-x-12
                        bg-white/10
                        opacity-0
                        transition-all
                        duration-700
                        group-hover:left-[110%]
                        group-hover:opacity-100
                      "
                                        />

                                        {/* CONTENT */}
                                        <div className="relative z-10 min-w-0 flex-1">
                                            {/* DAY */}
                                            <span
                                                className="
                          block
                          text-[8px]
                          uppercase
                          tracking-[.2em]
                          text-black/30
                          transition-colors
                          duration-300
                          group-hover:text-white/35
                        "
                                                style={{ fontFamily: MONO }}
                                            >
                                                DAY{" "}
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0"
                                                )}
                                            </span>

                                            {/* TITLE */}
                                            <h3
                                                className="
                          mt-2
                          text-base
                          font-medium
                          uppercase
                          tracking-[-.035em]
                          transition-all
                          duration-500
                          ease-[cubic-bezier(.76,0,.24,1)]
                          group-hover:translate-x-2
                          group-hover:text-white
                          break-words
                          sm:text-xl
                          md:text-3xl
                        "
                                            >
                                                {item}
                                            </h3>
                                        </div>

                                        {/* ========================================
                        ARROW
                    ======================================== */}
                                        <span
                                            className="
                        relative
                        z-10
                        mr-0
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        border
                        border-black/10
                        text-xs
                        text-black/30
                        transition-all
                        duration-300
                        group-hover:translate-x-1
                        group-hover:border-[#4D9CFF]
                        group-hover:bg-[#4D9CFF]
                        group-hover:text-white
                        sm:mr-1
                        sm:h-10
                        sm:w-10
                        sm:text-sm
                        md:mr-2
                        md:h-11
                        md:w-11
                      "
                                        >
                                            ↗
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* =====================================================
                BOTTOM STATUS
            ===================================================== */}
                        <div
                            data-reveal
                            className="
                reveal
                mt-5
                flex
                items-center
                justify-between
                border-t
                border-black/[.08]
                pt-5
                text-[8px]
                uppercase
                tracking-[.2em]
                text-black/25
              "
                            style={{ fontFamily: MONO }}
                        >
                            <span>START → BUILD → SOLVE</span>

                            <span className="flex items-center gap-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#4D9CFF]" />
                                10 DAYS
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* =========================================================
          QUIZ — THE FINAL STEP
      ========================================================= */}
            <section
                id="quiz"
                data-navbar-theme="dark"
                className="
          relative
          overflow-hidden
          px-5
          py-24
          sm:px-8
          md:py-32
          lg:px-14
          xl:px-20
        "
            >
                <div
                    data-reveal
                    className="
            reveal
            mx-auto
            max-w-[1500px]
          "
                >
                    {/* SECTION LABEL */}
                    <SectionMarker>THE FINAL STEP</SectionMarker>

                    <div
                        className="
              mt-12
              grid
              items-start
              gap-16
              lg:grid-cols-[.85fr_1.15fr]
              lg:gap-10
              xl:grid-cols-[.8fr_1.2fr]
            "
                    >
                        {/* =====================================================
                LEFT — QUIZ CONTENT
            ===================================================== */}
                        <div className="relative z-20">
                            <h2
                                className="
                  massive
                  uppercase
                  leading-[.82]
                  tracking-[-.055em]
                "
                            >
                                <span className="block whitespace-nowrap">
                                    KNOW IT?
                                </span>

                                <span className="block whitespace-nowrap text-white/20">
                                    PROVE IT.
                                </span>
                            </h2>

                            {/* SYSTEM LINE */}
                            <div
                                className="
                  mt-9
                  flex
                  flex-wrap
                  items-center
                  gap-3
                  text-[8px]
                  uppercase
                  tracking-[.2em]
                  text-white/25
                "
                                style={{ fontFamily: MONO }}
                            >
                                <span>UNDERSTAND</span>

                                <span className="h-px w-6 bg-white/15" />

                                <span>APPLY</span>

                                <span className="h-px w-6 bg-white/15" />

                                <span>MASTER</span>
                            </div>

                            <p
                                className="
                  mt-10
                  max-w-md
                  text-sm
                  leading-7
                  text-white/40
                  md:text-[15px]
                "
                            >
                                Test your understanding with topic-wise
                                questions and immediate explanations.
                            </p>

                            {/* =================================================
                  START QUIZ BUTTON
              ================================================= */}
                            <button
                                onClick={() => protectedNavigate("/quiz")}
                                className="
                  group
                  cursor-pointer
                  relative
                  isolate
                  mt-9
                  inline-flex
                  h-16
                  items-center
                  gap-10
                  overflow-hidden
                  bg-[#F1EFE8]
                  px-8
                  pr-6
                  text-sm
                  font-semibold
                  text-black
                  [clip-path:polygon(0_0,100%_0,100%_78%,92%_100%,0_100%)]
                "
                            >
                                {/* LIQUID HOVER */}
                                <span
                                    className="
                    pointer-events-none
                    absolute
                    left-1/2
                    top-1/2
                    z-0
                    h-5
                    w-5
                    -translate-x-1/2
                    -translate-y-1/2
                    scale-0
                    rounded-full
                    bg-black
                    transition-transform
                    duration-700
                    ease-[cubic-bezier(.76,0,.24,1)]
                    group-hover:scale-[14]
                  "
                                />

                                {/* TEXT */}
                                <span
                                    className="
                    relative
                    z-10
                    whitespace-nowrap
                    transition-colors
                    duration-300
                    group-hover:text-white
                  "
                                    style={{ fontFamily: MONO }}
                                >
                                    START THE QUIZ
                                </span>

                                {/* ARROW */}
                                <span
                                    className="
                    relative
                    z-10
                    flex
                    h-8
                    w-8
                    shrink-0
                    items-center
                    justify-center
                    bg-[#4D9CFF]
                    text-sm
                    text-white
                    transition-transform
                    duration-300
                    group-hover:translate-x-1
                  "
                                >
                                    ↗
                                </span>
                            </button>
                        </div>

                        {/* =====================================================
                RIGHT — CODED QUIZ VISUAL
                
                IMPORTANT:
                QuizVisual is ALREADY defined above Home().
                Do NOT define it again here.
            ===================================================== */}
                        <div
                            className="
                quiz-visual-scaler
                relative
                min-h-[300px]
                sm:min-h-[440px]
                md:min-h-[620px]
                w-full
                -translate-y-4
                lg:min-h-[720px]
              "
                        >
                            <QuizVisual />
                        </div>
                    </div>
                </div>
            </section>

            {/* FEEDBACK */}
            <section
                data-navbar-theme="dark"
                className="border-t border-white/10 px-5 py-28 sm:px-8 md:py-36 lg:px-14 xl:px-20"
            >
                <div
                    data-reveal
                    className="reveal flex flex-col justify-between gap-12 md:flex-row md:items-end"
                >
                    <div>
                        <SectionMarker>FEEDBACK / 01</SectionMarker>

                        <h2 className="massive mt-10 uppercase leading-[0.78] tracking-[-0.055em]">
                            TELL
                            <br />
                            <span className="text-white/15 transition-colors duration-500 hover:text-white/35">
                                US
                            </span>
                            <br />
                            <span className="massive block scale-[1.02] origin-left sm:scale-[1.06]">
                                MORE.
                            </span>
                        </h2>
                    </div>

                    <div
                        className="
              group
              relative
              w-full
              max-w-md
              overflow-hidden
              border
              border-white/10
              bg-[#0d0e0e]
              p-5
              transition-all
              duration-500
              ease-[cubic-bezier(.76,0,.24,1)]
              hover:-translate-y-1
              hover:border-white/20
              hover:shadow-[0_25px_70px_rgba(0,0,0,.45)]
              sm:p-7
            "
                    >
                        {/* HOVER LIGHT SPREAD */}
                        <div
                            className="
                pointer-events-none
                absolute
                left-1/2
                top-1/2
                h-[20px]
                w-[20px]
                -translate-x-1/2
                -translate-y-1/2
                scale-0
                rounded-full
                bg-[#EDEBE4]
                transition-transform
                duration-900
                ease-[cubic-bezier(.76,0,.24,1)]
                group-hover:scale-[35]
              "
                        />

                        {/* CONTENT */}
                        <div className="relative z-10">
                            {/* TOP LABEL */}
                            <div className="flex items-center justify-between">
                                <span
                                    className="
                    text-[10px]
                    uppercase
                    tracking-[.22em]
                    text-white/35
                    transition-colors
                    duration-500
                    group-hover:text-black/50
                  "
                                    style={{ fontFamily: MONO }}
                                >
                                    HAVE AN IDEA?
                                </span>

                                <span
                                    className="
                    text-xs
                    text-[#7568FF]
                    transition-colors
                    duration-500
                    group-hover:text-black
                  "
                                >
                                    ↗
                                </span>
                            </div>

                            {/* DESCRIPTION */}
                            <p
                                className="
                  mt-8
                  text-sm
                  leading-7
                  text-white/45
                  transition-colors
                  duration-500
                  group-hover:text-black/65
                "
                            >
                                Found a bug? Have an idea? Want another
                                visualization? Your feedback helps shape the
                                next version of the course.
                            </p>

                            {/* DIVIDER */}
                            <div
                                className="
                  mt-8
                  h-px
                  w-full
                  bg-white/10
                  transition-colors
                  duration-500
                  group-hover:bg-black/15
                "
                            />

                            {/* CTA */}
                            <a
                                href="https://forms.gle/23X3R91Qbzj5bVVCA"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                  mt-6
                  inline-flex
                  flex-wrap
                  items-center
                  gap-2
                  text-xs
                  uppercase
                  tracking-[.14em]
                  text-white
                  transition-colors
                  duration-500
                  group-hover:text-black
                  sm:gap-3
                  sm:tracking-[.18em]
                "
                                style={{ fontFamily: MONO }}
                            >
                                <span>Share your feedback</span>

                                <span
                                    className="
                    inline-flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    border
                    border-white/20
                    bg-[#7568FF]
                    text-white
                    transition-all
                    duration-500
                    group-hover:border-black/20
                    group-hover:bg-black
                    group-hover:text-white
                  "
                                >
                                    ↗
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer
                data-navbar-theme="dark"
                className="relative overflow-hidden border-t border-white/10 px-5 py-10 sm:px-8 lg:px-14 xl:px-20"
            >
                {/* subtle ambient glow */}
                <div className="pointer-events-none absolute -bottom-20 left-1/2 h-40 w-96 -translate-x-1/2 rounded-full bg-[#7568FF]/5 blur-3xl" />

                <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
                    {/* BRAND */}
                    <div>
                        <p
                            className="text-[10px] uppercase tracking-[.25em] text-white/60"
                            style={{ fontFamily: MONO }}
                        >
                            AlgoForge
                        </p>

                        <p className="mt-2 text-[10px] uppercase tracking-[.18em] text-white/20">
                            Learn · Visualize · Solve
                        </p>
                    </div>

                    {/* CENTER */}
                    <div
                        className="text-[9px] uppercase tracking-[.2em] text-white/20"
                        style={{ fontFamily: MONO }}
                    >
                        Built for the next problem.
                    </div>

                    {/* COPYRIGHT */}
                    <div
                        className="text-[9px] uppercase tracking-[.2em] text-white/25"
                        style={{ fontFamily: MONO }}
                    >
                        © 2026
                    </div>
                </div>
            </footer>
        </main>
    );
}