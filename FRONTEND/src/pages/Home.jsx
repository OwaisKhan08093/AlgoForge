


import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";

/* ─── DESIGN TOKENS ───────────────────────────────────────────────────────── */
const DISPLAY = "'Outfit', sans-serif";
const MONO    = "'JetBrains Mono', monospace";

/* ─── ONE container class used EVERYWHERE — no more mismatched max-widths ─── */
const WRAP =
    "w-full max-w-none px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14";

/* ─── Ambient background ──────────────────────────────────────────────────── */
function AmbientBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0" style={{ backgroundColor: "#05070D" }} />

      {/* dot grid */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage: "radial-gradient(#232B45 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 30%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 25%, black 30%, transparent 85%)",
        }}
      />

      {/* aurora blobs */}
      {[
        { c: "#818CF8", top: "-10%",  left: "5%",   w: "50vw", dur: "26s",  del: "0s"   },
        { c: "#FB923C", top: "5%",    right: "0%",  w: "42vw", dur: "32s",  del: "-8s"  },
        { c: "#34D399", top: "45%",   left: "-8%",  w: "46vw", dur: "29s",  del: "-14s" },
        { c: "#FB7185", bottom:"-15%",right: "10%", w: "48vw", dur: "35s",  del: "-4s"  },
        { c: "#38BDF8", top: "68%",   left: "38%",  w: "38vw", dur: "40s",  del: "-20s" },
      ].map((b, i) => (
        <div
          key={i}
          className="aurora-blob"
          style={{
            "--c": b.c,
            top: b.top, left: b.left, right: b.right, bottom: b.bottom,
            width: b.w, height: b.w,
            animationDuration: b.dur,
            animationDelay: b.del,
          }}
        />
      ))}

      {/* drifting particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 22 }).map((_, i) => {
          const left = (i * 47) % 100;
          const size = 2 + (i % 3);
          const dur = 14 + (i % 10) * 2;
          const del = -(i * 1.7);
          const colors = ["#818CF8", "#34D399", "#FB923C", "#FB7185", "#38BDF8"];
          const color = colors[i % colors.length];
          return (
            <span
              key={i}
              className="particle-dot"
              style={{
                left: `${left}%`,
                width: size,
                height: size,
                backgroundColor: color,
                animationDuration: `${dur}s`,
                animationDelay: `${del}s`,
              }}
            />
          );
        })}
      </div>

      {/* grain */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 20%, transparent 45%, #05070D 95%)",
        }}
      />
    </div>
  );
}

/* ─── Small helpers ───────────────────────────────────────────────────────── */
function Eyebrow({ children }) {
  return (
    <p
      className="flex items-center gap-3 text-[13px] text-[#818CF8] uppercase tracking-[0.18em] mb-3"
      style={{ fontFamily: MONO }}
    >
      <span className="w-6 h-px bg-[#818CF8]/60"></span>
      {children}
    </p>
  );
}

function StatCard({ number, label }) {
  return (
    <div className="text-center">
      <p
        className="text-[18px] sm:text-[22px] lg:text-[26px] font-semibold bg-clip-text text-transparent"
        style={{
          fontFamily: DISPLAY,
          backgroundImage: "linear-gradient(135deg, #818CF8, #A78BFA, #FB7185)",
        }}
      >
        {number}
      </p>
      <p
        className="text-[11px] text-[#6B7383] mt-1 tracking-wide"
        style={{ fontFamily: MONO }}
      >
        {label}
      </p>
    </div>
  );
}

function FeatureCard({ icon, title, desc, glow }) {
  return (
    <div className="bg-[#12172A]/80 backdrop-blur-sm border border-[#232B45]
         rounded-2xl p-5 min-h-[270px]
         transition-all duration-300
         hover:-translate-y-1
         hover:border-[#818CF8]/40
         hover:shadow-[0_12px_30px_rgba(129,140,248,0.15)]">
      <div className="flex items-start justify-between">

    <div
        className="w-12 h-12 rounded-xl flex items-center justify-center border"
        style={{
            backgroundColor: `${glow}18`,
            borderColor: `${glow}40`
        }}
    >
        {icon}
    </div>

    <span
        className="text-xs px-2 py-1 rounded-full"
        style={{
            backgroundColor: `${glow}15`,
            color: glow
        }}
    >
        NEW
    </span>

</div>
      <p className="text-[#8890A8] text-xs sm:text-sm leading-5 sm:leading-6">{desc}</p>
    </div>
  );
}

const COMPLEXITY = {
  Easy:   { label: "O(n)",       color: "#34D399" },
  Medium: { label: "O(n log n)", color: "#38BDF8" },
  Hard:   { label: "O(n²)",      color: "#FB7185" },
};

function TopicCard({ title, desc, path, difficulty, onProtectedNavigate }) {
  const c = COMPLEXITY[difficulty];
  return (
    <button
      type="button"
      onClick={() => onProtectedNavigate(path)}
      className="w-full text-left bg-[#12172A]/80 backdrop-blur-sm border border-[#232B45] rounded-xl sm:rounded-2xl p-3 sm:p-5 flex flex-col gap-2 sm:gap-3 group cursor-pointer
      transition-all duration-300
      hover:-translate-y-1
    hover:border-[#818CF8]/40
    hover:bg-[#141a30]
      hover:shadow-[0_12px_30px_rgba(129,140,248,0.18)]"
    >
      <div className="flex items-center justify-between gap-2">
        <h3
          className="text-[#EDEFF7] font-bold text-base sm:text-lg leading-tight group-hover:text-[#A5B4FC] transition-colors"
          style={{ fontFamily: DISPLAY }}
        >
          {title}
        </h3>
        <span className="text-[9px] sm:text-[11px] font-medium px-1.5 sm:px-2 py-0.5 rounded-md border whitespace-nowrap shrink-0" style={{ fontFamily: MONO, color: c.color, backgroundColor: `${c.color}1A`, borderColor: `${c.color}40` }}>{c.label}</span>
      </div>
      <p className="text-[#6B7383] text-xs leading-5 flex-1">{desc}</p>
      <div className="flex items-center gap-1 text-[#818CF8] text-xs font-medium" style={{ fontFamily: MONO }}>
        explore()
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
      </div>
    </button>
  );
}

function AuthRequiredModal({ onClose, onSignIn, onSignUp }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm px-4" onMouseDown={onClose}>
      <div className="w-full max-w-md bg-[#0D1222] border border-[#2A3352] rounded-2xl p-5 sm:p-7 shadow-2xl" onMouseDown={(e) => e.stopPropagation()}>
        <div className="w-12 h-12 rounded-xl bg-[#818CF8]/10 border border-[#818CF8]/30 flex items-center justify-center mx-auto mb-4">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A5B4FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
        </div>
        <h2 className="text-[#EDEFF7] text-xl sm:text-2xl font-semibold text-center" style={{ fontFamily: DISPLAY }}>Sign in to continue</h2>
        <p className="text-[#8890A8] text-sm leading-6 text-center mt-3">Sign in or create an account to access DSA lessons, the full roadmap, and quizzes.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          <button type="button" onClick={onSignIn} className="w-full bg-[#171D33] border border-[#2A3352] text-[#EDEFF7] font-semibold py-3 rounded-xl hover:bg-[#1C2340] transition cursor-pointer">Sign In</button>
          <button type="button" onClick={onSignUp} className="w-full text-[#0A0E1A] font-semibold py-3 rounded-xl transition-transform hover:scale-[1.02] cursor-pointer" style={{ backgroundImage: "linear-gradient(135deg, #818CF8, #A78BFA)" }}>Sign Up</button>
        </div>
        <button type="button" onClick={onClose} className="w-full mt-3 text-[#6B7383] hover:text-[#EDEFF7] text-sm py-2 transition cursor-pointer">Maybe later</button>
      </div>
    </div>
  );
}

function DayCard({ day, topics, accent }) {
  return (
    <div className=" group relative flex flex-col bg-[#12172A]/80 backdrop-blur-sm border border-[#2B3555]
         rounded-2xl p-5 
         min-h-[165px]
         transition-all duration-300
         hover:-translate-y-1
         hover:scale-[1.015]
        
         hover:border-white/15
         hover:shadow-[0_20px_50px_rgba(129,140,248,0.18)]">
      <div className="flex items-center gap-2">
          <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: accent }}
          />
          <div
              className="absolute top-0 left-0 w-full h-[3px] rounded-t-2xl transition-all duration-300 group-hover:h-1"
              style={{ backgroundColor: accent }}
          />
          <p
              className="uppercase tracking-[0.18em] text-[11px] font-bold"
              style={{ fontFamily: MONO, color: accent }}
          >
              DAY {String(day).padStart(2, "0")}
          </p>
      </div>
      <div className="mt-4 space-y-1.5">
          {topics.map((t, i) => (
              <p
                  key={i}
                  className="flex items-center gap-2 text-[18px] font-semibold tracking-[-0.02em] text-[#EDEFF7]"
              >
                  <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: accent }}
                  />
                  {t}
              </p>
          ))}
      </div>
      <div className="mt-auto pt-6 border-t border-white/5">

          <div className="flex items-center justify-between">

              <span className="text-xs text-[#6B7383]">
                  {topics.length} Topics
              </span>

              <button
                  className="group px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{
                      color: accent,
                      backgroundColor: `${accent}15`,
                  }}
              >
                  <span>Start</span>

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                  </span>
              </button>

          </div>

      </div>
    </div>
  );
}

/* ─── Hero Graph ──────────────────────────────────────────────────────────── */
function HeroGraph() {
  const PALETTE = ["#818CF8", "#34D399", "#FB923C", "#FB7185"];
  const nodes = [
    { id: 0, x: 60,  y: 40,  color: PALETTE[0] },
    { id: 1, x: 170, y: 25,  color: PALETTE[1] },
    { id: 2, x: 260, y: 90,  color: PALETTE[0] },
    { id: 3, x: 40,  y: 150, color: PALETTE[1] },
    { id: 4, x: 150, y: 160, color: PALETTE[2] },
    { id: 5, x: 250, y: 210, color: PALETTE[3] },
    { id: 6, x: 100, y: 250, color: PALETTE[0] },
  ];
  const edges = [[0,1],[1,2],[0,3],[1,4],[3,4],[4,5],[3,6]];
  const visitDelay = { 0:0, 1:0.15, 3:0.15, 2:0.3, 4:0.3, 6:0.3, 5:0.45 };

  return (
    <svg viewBox="0 0 300 290" className="w-full h-full" aria-hidden="true">
      {edges.map(([a, b], i) => {
        const n1 = nodes[a], n2 = nodes[b];
        return (
          <line key={i} x1={n1.x} y1={n1.y} x2={n2.x} y2={n2.y}
            stroke="#232B45" strokeWidth="1.5" />
        );
      })}
      {nodes.map((n) => (
        <circle
          key={n.id} cx={n.x} cy={n.y} r="6"
          className="graph-node"
          style={{ "--node-color": n.color, animationDelay: `${visitDelay[n.id]}s` }}
        />
      ))}
    </svg>
  );
}

/* ─── Decorative SVGs ─────────────────────────────────────────────────────── */
function ArrayViz({ className, color = "#818CF8" }) {
  const boxes = [0,1,2,3,4,5];
  return (
    <svg viewBox="0 0 340 110" className={className} aria-hidden="true">
      <g stroke={color} strokeWidth="2" fill={color} fillOpacity="0.18">
        {boxes.map((i) => <rect key={i} x={10+i*54} y={20} width={46} height={46} rx="6" />)}
      </g>
      <g fill={color} fontFamily="'JetBrains Mono', monospace" fontSize="12" fontWeight="600">
        {boxes.map((i) => <text key={i} x={10+i*54+23} y={90} textAnchor="middle">{i}</text>)}
      </g>
    </svg>
  );
}

function TreeViz({ className, color = "#A78BFA" }) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden="true">
      <g stroke={color} strokeWidth="2">
        <line x1="100" y1="30" x2="50" y2="80" />
        <line x1="100" y1="30" x2="150" y2="80" />
        <line x1="50" y1="80" x2="25" y2="130" />
        <line x1="50" y1="80" x2="75" y2="130" />
        <line x1="150" y1="80" x2="175" y2="130" />
      </g>
      <g fill={color} fillOpacity="0.25" stroke={color} strokeWidth="2">
        <circle cx="100" cy="30" r="11" />
        <circle cx="50" cy="80" r="11" />
        <circle cx="150" cy="80" r="11" />
        <circle cx="25" cy="130" r="9" />
        <circle cx="75" cy="130" r="9" />
        <circle cx="175" cy="130" r="9" />
      </g>
    </svg>
  );
}

function LinkedListViz({ className, color = "#34D399" }) {
  const xs = [20,110,200,290];
  return (
    <svg viewBox="0 0 360 100" className={className} aria-hidden="true">
      <g stroke={color} strokeWidth="2" fill="none">
        {xs.slice(0,-1).map((x,i) => <line key={i} x1={x+44} y1={52} x2={xs[i+1]} y2={52} />)}
        <line x1={xs[3]+44} y1={52} x2={xs[3]+70} y2={52} />
      </g>
      <g stroke={color} strokeWidth="2" fill={color} fillOpacity="0.18">
        {xs.map((x,i) => <rect key={i} x={x} y={30} width={44} height={44} rx="8" />)}
      </g>
      <text x={xs[3]+78} y={57} fill={color}
        fontFamily="'JetBrains Mono', monospace" fontSize="13" fontWeight="600">null</text>
    </svg>
  );
}

function QueueViz({ className, color = "#38BDF8" }) {
  const boxes = [0,1,2,3,4];
  return (
    <svg viewBox="0 0 320 110" className={className} aria-hidden="true">
      <g stroke={color} strokeWidth="2" fill={color} fillOpacity="0.18">
        {boxes.map((i) => <rect key={i} x={40+i*50} y={30} width={44} height={44} rx="6" />)}
      </g>
      <g stroke={color} strokeWidth="2" fill="none">
        <path d="M0 52 L34 52" /><path d="M286 52 L320 52" />
      </g>
    </svg>
  );
}

function StackViz({ className, color = "#FB7185" }) {
  return (
    <svg viewBox="0 0 160 210" className={className} aria-hidden="true">
      <g stroke={color} strokeWidth="2" fill={color} fillOpacity="0.18">
        {[0,1,2,3].map((i) => <rect key={i} x={30} y={10+i*46} width={100} height={38} rx="6" />)}
      </g>
    </svg>
  );
}

/* ─── DATA ────────────────────────────────────────────────────────────────── */
const FEATURES = [
  { icon:"🎬", title:"Visual learning",    desc:"Watch algorithms run step-by-step with animated, interactive visualizations.", glow:"#818CF8" },
  { icon:"⚡", title:"Quick revision",     desc:"Compact formula sheets and key points — perfect the night before your exam.",   glow:"#FB923C" },
  { icon:"✅", title:"Practice MCQs",      desc:"20–30 AKTU & GATE-pattern questions per topic with instant explanations.",       glow:"#34D399" },
  { icon:"🗺️", title:"Structured roadmap", desc:"A focused 10-day plan from basics to advanced — never feel lost again.",        glow:"#FB7185" },
];

const TOPICS = [
  { title:"Arrays",             desc:"Operations, two-pointer, sliding window, prefix sums.",             path:"/arrays",              difficulty:"Easy"   },
  { title:"Strings",            desc:"Pattern matching, palindrome, anagram, KMP algorithm.",             path:"/strings",             difficulty:"Easy"   },
  { title:"Stack",              desc:"Infix/postfix, monotonic stack, next greater element.",             path:"/stack",               difficulty:"Easy"   },
  { title:"Queue",              desc:"Circular queue, deque, priority queue, BFS applications.",          path:"/queue",               difficulty:"Easy"   },
  { title:"Linked List",        desc:"Singly, doubly, circular, reversal, Floyd's cycle detection.",      path:"/linked-list",         difficulty:"Medium" },
  { title:"Recursion",          desc:"Head/tail recursion, Tower of Hanoi, backtracking, memoization.",   path:"/recursion",           difficulty:"Medium" },
  { title:"Searching",          desc:"Linear, binary, ternary search with step-by-step visualization.",   path:"/searching",           difficulty:"Easy"   },
  { title:"Sorting",            desc:"Bubble, merge, quick, heap sort with animations and comparisons.",  path:"/sorting",             difficulty:"Medium" },
  { title:"BST",                desc:"Insert, delete, validate, all traversals with visualizations.",     path:"/bst",                 difficulty:"Medium" },
  { title:"Trees",              desc:"Binary tree, AVL, B-Tree, construction from traversals.",           path:"/trees",               difficulty:"Medium" },
  { title:"Heap",               desc:"Min/max heap, heapify, heap sort, priority queue internals.",       path:"/heap",                difficulty:"Medium" },
  { title:"Backtracking",       desc:"N-Queens, sudoku solver, rat in a maze, subset generation.",        path:"/backtracking",        difficulty:"Hard"   },
  { title:"Graphs",             desc:"BFS, DFS, Dijkstra, MST, topological sort, cycle detection.",       path:"/graphs",              difficulty:"Hard"   },
  { title:"Dynamic Programming",desc:"Memoization, tabulation, knapsack, LCS, LIS, matrix chain.",        path:"/dynamic-programming", difficulty:"Hard"   },
  { title:"Hashing",            desc:"HashMap, HashSet, frequency counting, collision handling.",          path:"/hashing",             difficulty:"Medium" },
  { title:"Trie",               desc:"Prefix trees, autocomplete, word search, compressed trie.",          path:"/trie",                difficulty:"Hard"   },
  { title:"Greedy Algorithms",  desc:"Activity selection, Huffman coding, fractional knapsack.",           path:"/greedy",              difficulty:"Hard"   },
  { title:"Floyd Warshall",     desc:"All-pairs shortest path with dynamic programming approach.",         path:"/floyd-warshall",      difficulty:"Hard"   },
  { title:"Dijkstra Algorithm", desc:"Visualize shortest path finding using Dijkstra step-by-step.",       path:"/dijkstra",            difficulty:"Hard"   },
  { title:"MST Algorithms",     desc:"Prim's and Kruskal's Algorithm with graph visualizations.",          path:"/mst",                 difficulty:"Hard"   },
];

const ROADMAP = [
  { day:1,  topics:["Arrays","Strings"],                 accent:"#818CF8" },
  { day:2,  topics:["Searching","Sorting"],              accent:"#34D399" },
  { day:3,  topics:["Stack","Queue"],                    accent:"#FB923C" },
  { day:4,  topics:["Linked List","Recursion"],          accent:"#FB7185" },
  { day:5,  topics:["Backtracking","Trees"],             accent:"#818CF8" },
  { day:6,  topics:["BST","Heap","Hashing"],             accent:"#34D399" },
  { day:7,  topics:["Graphs","BFS","DFS"],               accent:"#FB923C" },
  { day:8,  topics:["MST","Dijkstra","Floyd Warshall"],  accent:"#FB7185" },
  { day:9,  topics:["Dynamic Prog.","Greedy"],           accent:"#818CF8" },
  { day:10, topics:["Trie","Revision","Mock Test"],      accent:"#34D399" },
];

/* ─── MAIN ────────────────────────────────────────────────────────────────── */
export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [pendingPath, setPendingPath] = useState("/");

  useEffect(() => {
    if (location.state?.scrollTo === "topics") {
        document.getElementById("topics")?.scrollIntoView({
            behavior: "smooth",
        });

        navigate(location.pathname, {
            replace: true,
            state: {},
        });
    }
  }, [location, navigate]);



  const protectedNavigate = (path) => {

      // Public Topics
      if (path === "/arrays" || path === "/strings") {
          navigate(path);
          return;
      }

      // Logged in users
      if (user) {
          navigate(path);
          return;
      }

      // Protected topics
      setPendingPath(path);
      setAuthModalOpen(true);
  };

  const goToAuth = (path) => {
    setAuthModalOpen(false);
    navigate(path, { state: { from: pendingPath } });
  };

  return (
    <div
      className="min-h-screen text-[#EDEFF7] relative"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <AmbientBackground />

      {/* ── global keyframes ── */}
      <style>{`
        @keyframes nodePulse {
          0%   { r:6; fill:#05070D; filter:drop-shadow(0 0 0 transparent); }
          15%  { r:9; fill:var(--node-color); filter:drop-shadow(0 0 7px var(--node-color)); }
          35%  { r:6; fill:#05070D; filter:drop-shadow(0 0 0 transparent); }
          100% { r:6; fill:#05070D; filter:drop-shadow(0 0 0 transparent); }
        }
        .graph-node {
          stroke:var(--node-color); stroke-width:1.5;
          animation:nodePulse 4s ease-in-out infinite;
          transform-box:fill-box; transform-origin:center;
        }
        .aurora-blob {
          position:absolute; border-radius:9999px;
          background:radial-gradient(circle, var(--c) 0%, transparent 68%);
          opacity:0.28; filter:blur(60px);
          animation-name:auroraDrift; animation-timing-function:ease-in-out;
          animation-iteration-count:infinite; will-change:transform;
        }
        @keyframes auroraDrift {
          0%   { transform:translate(0,0) scale(1); }
          33%  { transform:translate(6%,8%) scale(1.12); }
          66%  { transform:translate(-5%,4%) scale(0.94); }
          100% { transform:translate(0,0) scale(1); }
        }
        .particle-dot {
          position:absolute; top:110%; border-radius:9999px;
          opacity:0; animation-name:particleRise; animation-timing-function:linear;
          animation-iteration-count:infinite; will-change:transform, opacity;
        }
        @keyframes particleRise {
          0%   { transform:translateY(0) translateX(0); opacity:0; }
          8%   { opacity:0.55; }
          92%  { opacity:0.35; }
          100% { transform:translateY(-120vh) translateX(24px); opacity:0; }
        }
        .decor-float {
          animation:decorFloat 9s ease-in-out infinite;
          transform-box:fill-box;
        }
        @keyframes decorFloat {
          0%, 100% { transform:translateY(0) rotate(0deg); }
          50%      { transform:translateY(-14px) rotate(1.2deg); }
        }
        @media (prefers-reduced-motion:reduce) {
          .graph-node { animation:none; fill:var(--node-color); }
          .aurora-blob { animation:none; }
          .particle-dot { animation:none; opacity:0; }
          .decor-float { animation:none; }
        }
      `}</style>

      <Navbar />

      {authModalOpen && (
        <AuthRequiredModal
          onClose={() => setAuthModalOpen(false)}
          onSignIn={() => goToAuth("/login")}
          onSignUp={() => goToAuth("/signup")}
        />
      )}

      {/* ════════════════════════════════════════════════════════════
          HERO
          Uses the shared WRAP container. The grid splits 55/45
          so the graph panel is meaningful but text dominates.
      ════════════════════════════════════════════════════════════ */}
      <div className="border-b border-[#161B2E]">
        <div className={`${WRAP} py-10 sm:py-14 lg:py-20 xl:py-24 grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-12 xl:gap-16 items-center`}>

          {/* ── left: text ── */}
          <div>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border"
              style={{ fontFamily:MONO, color:"#FB923C", backgroundColor:"#FB923C1A", borderColor:"#FB923C40" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor:"#FB923C" }} />
              AKTU &amp; GATE ready
            </span>

            <h1
              className="mt-5 sm:mt-6 text-[30px] min-[400px]:text-[34px] sm:text-[44px] md:text-[52px] lg:text-[58px] font-semibold leading-[1.06] tracking-tight text-[#EDEFF7]"
              style={{ fontFamily:DISPLAY }}
            >
              Master DSA<br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage:"linear-gradient(135deg, #818CF8, #A78BFA, #FB7185)" }}
              >
                before exams
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 text-[#8890A8] text-[13px] sm:text-[15px] lg:text-[17px] leading-7 sm:leading-8 max-w-xl">
              Step-by-step visualizations, topic-wise MCQs, and a structured
              10-day study plan — built for AKTU and GATE prep.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row gap-3">
              
              
          <button 
              type="button"
              onClick={() => {
                  if (user) {
                      navigate("/topics", {
                          state: {
                              scrollTo: "topics",
                          },
                      });
                  } else {
                      navigate("/arrays");
                  }
              }}
             className="w-full sm:w-auto text-center text-[#0A0E1A] font-semibold px-6 sm:px-7 py-3 rounded-xl text-sm
             transition-all duration-300
             hover:scale-[1.03]
             hover:-translate-y-1
             hover:shadow-[0_12px_30px_rgba(129,140,248,0.35)]
             active:scale-95
             cursor-pointer"
              style={{
                  backgroundImage:"linear-gradient(135deg, #818CF8, #A78BFA)",
              }}
              
          >
              Start Learning →
          </button>


              <button
                type="button"
                onClick={() => protectedNavigate("/roadmap")}
                className="w-full sm:w-auto text-center bg-[#12172A]/80 backdrop-blur-sm border border-[#232B45]
               text-[#EDEFF7] font-medium px-7 py-3 rounded-xl text-xs sm:text-sm
                transition-all duration-300
               hover:bg-[#171D33]
                hover:-translate-y-1
              hover:border-[#818CF8]/40
                hover:shadow-[0_12px_30px_rgba(129,140,248,0.15)]
                active:scale-95
                cursor-pointer"
              >
                 View roadmap
              </button>
            </div>

            {/* stats */}
            <div className="mt-8 sm:mt-12 lg:mt-14 pt-7 sm:pt-9 lg:pt-10 border-t border-[#161B2E] grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6">
              <StatCard number="25+"  label="topics"   />
              <StatCard number="500+" label="mcqs"     />
              <StatCard number="10"   label="day plan" />
              <StatCard number="free" label="forever"  />
            </div>
          </div>

          {/* ── right: hero graph ── */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="w-full max-w-xs">
              <HeroGraph />
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════
          FEATURES — same WRAP, same horizontal rhythm
      ════════════════════════════════════════════════════════════ */}
      <div className="relative overflow-hidden">
        <TreeViz className="hidden sm:block absolute -top-6 -right-10 w-64 opacity-[0.3] pointer-events-none select-none decor-float" />
        <div className={`${WRAP} py-7 sm:py-12 lg:py-16 relative z-10`}>
          <Eyebrow>why this platform</Eyebrow>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#EDEFF7] mb-2" style={{ fontFamily:DISPLAY }}>
            Everything you need to crack DSA
          </h2>
          <p className="text-[#6B7383] text-xs sm:text-sm mb-5 sm:mb-8">
            Built specifically for AKTU and GATE exam preparation.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
            {FEATURES.map(f => <FeatureCard key={f.title} {...f} />)}
          </div>
        </div>
      </div>

      <div className="border-t border-[#161B2E]" />

      {/* ════════════════════════════════════════════════════════════
          TOPICS — same WRAP
      ════════════════════════════════════════════════════════════ */}
      <div id="topics" className="relative overflow-hidden">
        <ArrayViz className="hidden sm:block absolute -top-4 -right-6 w-80 opacity-[0.3] pointer-events-none select-none decor-float" />
        <div className={`${WRAP} py-7 sm:py-12 lg:py-16 relative z-10`}>
          <Eyebrow>all topics</Eyebrow>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#EDEFF7] mb-2" style={{ fontFamily:DISPLAY }}>
            Complete DSA curriculum
          </h2>
          <p className="text-[#6B7383] text-xs sm:text-sm mb-5 sm:mb-8">
            Click any topic to open the full lesson with visualizations, code, and MCQs.
          </p>
          {/* 4 columns on wide screens so cards fill the row */}
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3">
            {TOPICS.map(t => <TopicCard key={t.title} {...t} onProtectedNavigate={protectedNavigate} />)}
          </div>
        </div>
      </div>

      <div className="border-t border-[#161B2E]" />

      {/* ════════════════════════════════════════════════════════════
          ROADMAP — same WRAP
      ════════════════════════════════════════════════════════════ */}
      <div id="roadmap" className="relative overflow-hidden">
        <LinkedListViz className="hidden sm:block absolute -bottom-2 -left-10 w-96 opacity-[0.3] pointer-events-none select-none decor-float" />
        <div className={`${WRAP} py-7 sm:py-12 lg:py-16 relative z-10`}>
          <Eyebrow>study plan</Eyebrow>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#EDEFF7] mb-2" style={{ fontFamily:DISPLAY }}>
            10-day DSA roadmap
          </h2>
          <p className="text-[#6B7383] text-xs sm:text-sm mb-5 sm:mb-8">
            A structured roadmap that takes you from Arrays to Dynamic Programming in just 10 focused days.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3">
            {ROADMAP.map(d => <DayCard key={d.day} {...d} />)}
          </div>
        </div>
      </div>

      <div className="border-t border-[#161B2E]" />

      {/* ════════════════════════════════════════════════════════════
          QUIZ BANNER — same WRAP
      ════════════════════════════════════════════════════════════ */}
      <div id="quiz" className={`${WRAP} py-7 sm:py-12 lg:py-16`}>
        <div className="relative overflow-hidden bg-[#12172A]/80
            backdrop-blur-sm border border-[#232B45]
            rounded-2xl px-5 py-7 sm:p-8 lg:p-10 text-center
            transition-all duration-300
            hover:-translate-y-1
            hover:border-[#34D399]/40
            hover:shadow-[0_0_35px_rgba(52,211,153,0.12)]">
          <QueueViz className="hidden md:block absolute -top-4 -right-8 w-64 opacity-[0.3] pointer-events-none select-none decor-float" />
          <StackViz className="hidden md:block absolute -bottom-6 -left-6 w-28 opacity-[0.3] pointer-events-none select-none decor-float" />
          <div className="relative z-10">
            <div
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-2xl mx-auto mb-4 sm:mb-5 border"
              style={{ backgroundColor:"#34D3991A", borderColor:"#34D39940" }}
            >
              🎯
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-[#EDEFF7] mb-3" style={{ fontFamily:DISPLAY }}>
              Topic-wise MCQ quizzes
            </h2>
            <p className="text-[#8890A8] text-[13px] sm:text-sm leading-6 sm:leading-7 max-w-md mx-auto mb-5 sm:mb-6">
              Every topic includes 20–30 AKTU &amp; GATE-style questions with
              instant feedback, explanations, and score tracking.
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 justify-center mb-6 sm:mb-8">
              {["Arrays — 25 Qs","Trees — 20 Qs","Graphs — 20 Qs",
                "Sorting — 15 Qs","DP — 20 Qs","+ more"].map(chip => (
                <span
                  key={chip}
                  className="bg-[#171D33] border border-[#232B45] text-[#6B7383] text-[10px] sm:text-xs px-2.5 sm:px-3 py-1.5 sm:py-1 rounded-full whitespace-nowrap"
                  style={{ fontFamily:MONO }}
                >
                  {chip}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => protectedNavigate("/quiz")}
              className="inline-flex w-full sm:w-auto items-center justify-center text-[#0A0E1A] font-semibold px-7 sm:px-8 py-3 rounded-xl text-sm transition-transform hover:scale-[1.03] cursor-pointer"
              style={{ backgroundImage:"linear-gradient(135deg, #34D399, #38BDF8)" }}
            >
              Start a quiz →
            </button>
          </div>
        </div>
      </div>






      {/* ════════════════════════════════════════════════════════════
          FEEDBACK
      ════════════════════════════════════════════════════════════ */}
      <div className={`${WRAP}py-6 sm:py-8 lg:py-10`}>

          <div className="bg-[#12172A]/80 backdrop-blur-sm border border-[#232B45] rounded-2xl p-6 sm:p-8 text-center
           hover:border-[#818CF8]/40
            hover:shadow-[0_0_35px_rgba(129,140,248,0.12)]
            hover:-translate-y-1
            transition-all
            duration-300">

            <div className="text-5xl mb-4">
                💬
            </div>

            <h2
                className="text-2xl sm:text-3xl font-semibold text-[#EDEFF7]"
                style={{ fontFamily: DISPLAY }}
            >
                Help Us Improve
            </h2>

            <p className="mt-4 text-[#8890A8] max-w-2xl mx-auto leading-7">
                Help us build the best DSA learning platform. Share your ideas,
                report bugs, or suggest new features. Every response helps us
                improve.
            </p>

            <p className="mt-3 text-sm text-[#A5B4FC] font-medium">
                ⭐ Takes less than 1 minute
            </p>

            <a
                href="https://forms.gle/23X3R91Qbzj5bVVCA"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 mt-8 px-8 py-3 rounded-xl font-semibold text-[#0A0E1A]
                transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(129,140,248,0.35)]
                active:scale-95"
                style={{
                    backgroundImage:
                        "linear-gradient(135deg, #818CF8, #A78BFA)",
                }}
            >
                💬 Share Your Feedback
            </a>

        </div>

      </div>

      {/* ════════════════════════════════════════════════════════════
          FOOTER — same WRAP
      ════════════════════════════════════════════════════════════ */}
      




      <div className="border-t border-[#161B2E] bg-[#05070D]/60 backdrop-blur-sm">
        <div className={`${WRAP} py-6 flex justify-center items-center`}>
          <p className="text-xs text-[#586075]">
            © 2026 DSA Crash Course • Built with ❤️ by OK
          </p>
          
        </div>
      </div>
    </div>
  );
}