import { useState, useEffect, useMemo, useCallback } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Terminal } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DISPLAY = "'Fraunces', serif";
const MONO = "'Cascadia Code', monospace";

const ARRAY = [2, 5, 8, 12, 16, 19, 23, 27, 31, 36];
const TARGET = 39;
const STEPS = [
    { l: 0, r: 9 },
    { l: 1, r: 9 },
    { l: 1, r: 8 },
    { l: 2, r: 8 },
];

function useTwoPointerDemo() {
    const [stepIndex, setStepIndex] = useState(0);
    const [found, setFound] = useState(false);

    useEffect(() => {
        const isLast = stepIndex === STEPS.length - 1;
        const delay = found ? 2600 : isLast ? 750 : 1150;
        const t = setTimeout(() => {
            if (found) {
                setFound(false);
                setStepIndex(0);
            } else if (isLast) {
                setFound(true);
            } else {
                setStepIndex((i) => i + 1);
            }
        }, delay);
        return () => clearTimeout(t);
    }, [stepIndex, found]);

    const { l, r } = STEPS[stepIndex];
    return { l, r, sum: ARRAY[l] + ARRAY[r], found, stepIndex };
}

function TwoPointerVisualizer() {
    const { l, r, found, stepIndex } = useTwoPointerDemo();

    const lines = STEPS.slice(0, stepIndex + 1).map((s, i) => {
        const stepSum = ARRAY[s.l] + ARRAY[s.r];
        const isCurrent = i === stepIndex;
        const cmp = stepSum === TARGET ? "==" : stepSum < TARGET ? "<" : ">";
        return { ...s, sum: stepSum, cmp, dim: !isCurrent };
    });

    return (
        <div className="rounded-xl border border-[#232830] bg-[#0D1015] overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1B1F27] bg-[#101319]">
                <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2A2F38]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2A2F38]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2A2F38]" />
                </div>
                <div className="ml-2 flex items-center gap-2 text-[#8B92A0] text-xs" style={{ fontFamily: MONO }}>
                    <Terminal size={12} />
                    two_pointer.py
                </div>
            </div>
            <div className="p-5 sm:p-6">
                <p className="text-[#565D68] text-xs mb-1" style={{ fontFamily: MONO }}>
                    # find a pair that sums to target
                </p>
                <p className="text-xs mb-5" style={{ fontFamily: MONO }}>
                    <span className="text-[#8B92A0]">target</span>
                    <span className="text-[#565D68]"> = </span>
                    <span className="text-[#E8A33D]">{TARGET}</span>
                </p>
                <div className="flex gap-1.5 mb-2 overflow-x-auto pb-1">
                    {ARRAY.map((val, i) => {
                        const active = i === l || i === r;
                        const isFound = found && active;
                        return (
                            <div key={i} className="flex flex-col items-center gap-1.5 shrink-0">
                                <div
                                    className="w-9 h-9 rounded-md flex items-center justify-center text-sm font-medium transition-colors duration-300 border"
                                    style={{
                                        fontFamily: MONO,
                                        backgroundColor: isFound ? "rgba(111,207,151,0.12)" : active ? "rgba(232,163,61,0.12)" : "#12151C",
                                        borderColor: isFound ? "#6FCF97" : active ? "#E8A33D" : "#1F232B",
                                        color: isFound ? "#6FCF97" : active ? "#E8A33D" : "#8B92A0",
                                    }}
                                >
                                    {val}
                                </div>
                                <span className="text-[9px] h-3" style={{ fontFamily: MONO, color: isFound ? "#6FCF97" : "#E8A33D", opacity: i === l || i === r ? 1 : 0 }}>
                                    {i === l && i === r ? "l,r" : i === l ? "l" : i === r ? "r" : ""}
                                </span>
                            </div>
                        );
                    })}
                </div>
                <div className="mt-5 pt-4 border-t border-[#1B1F27] space-y-1.5 min-h-[92px]">
                    {lines.map((line, i) => (
                        <p key={i} className="text-xs transition-opacity duration-300" style={{ fontFamily: MONO, color: line.cmp === "==" && found && !line.dim ? "#6FCF97" : !line.dim ? "#AAB1C5" : "#4E5560" }}>
                            {"> "}arr[{line.l}] + arr[{line.r}] = {ARRAY[line.l]} + {ARRAY[line.r]} = {line.sum}
                            {line.cmp === "==" && found ? "  →  match found" : line.cmp === "<" ? "  →  move l right" : line.cmp === ">" ? "  →  move r left" : ""}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    );
}

const TYPE_COLORS = ["#8B7FF5", "#6C5CE7", "#38BDF8"];

function useTypeErase(text, { typeSpeed = 80, eraseSpeed = 45, holdTime = 1600, pauseTime = 500 } = {}) {
    const [display, setDisplay] = useState("");
    const [colorIndex, setColorIndex] = useState(0);

    useEffect(() => {
        let phase = "typing";
        let charIndex = 0;
        let timer;

        const tick = () => {
            if (phase === "typing") {
                charIndex += 1;
                setDisplay(text.slice(0, charIndex));
                if (charIndex >= text.length) {
                    phase = "holding";
                    timer = setTimeout(tick, holdTime);
                    return;
                }
                timer = setTimeout(tick, typeSpeed);
            } else if (phase === "holding") {
                phase = "erasing";
                timer = setTimeout(tick, eraseSpeed);
            } else if (phase === "erasing") {
                charIndex -= 1;
                setDisplay(text.slice(0, charIndex));
                if (charIndex <= 0) {
                    phase = "pausing";
                    timer = setTimeout(tick, pauseTime);
                    return;
                }
                timer = setTimeout(tick, eraseSpeed);
            } else {
                setColorIndex((i) => (i + 1) % TYPE_COLORS.length);
                phase = "typing";
                timer = setTimeout(tick, typeSpeed);
            }
        };

        timer = setTimeout(tick, typeSpeed);
        return () => clearTimeout(timer);
    }, [text]);

    return { display, color: TYPE_COLORS[colorIndex] };
}

function TypeEraseHeadline({ text }) {
    const { display, color } = useTypeErase(text);
    return (
        <span style={{ color, transition: "color 0.25s ease, text-shadow 0.25s ease", textShadow: `0 0 12px ${color}99, 0 0 28px ${color}55, 0 0 48px ${color}33` }}>
            {display}
            <span className="inline-block w-[3px] ml-1 animate-pulse align-middle" style={{ backgroundColor: color, height: "0.8em", boxShadow: `0 0 10px ${color}, 0 0 20px ${color}99` }} />
        </span>
    );
}

function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login, googleLogin, loading } = useAuth();

    const [formData, setFormData] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const destination = location.state?.from || "/";

    const graph = useMemo(() => {
        const NODE_COUNT = 26;
        const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
            id: i,
            x: 4 + Math.random() * 92,
            y: 4 + Math.random() * 92,
            r: 0.55 + Math.random() * 0.55,
            delay: Math.random() * 6,
            duration: 3.5 + Math.random() * 4,
        }));

        const edgeMap = new Map();
        nodes.forEach((n, i) => {
            nodes
                .map((m, j) => ({
                    j,
                    d: i === j ? Infinity : Math.hypot(n.x - m.x, n.y - m.y),
                }))
                .sort((a, b) => a.d - b.d)
                .slice(0, 2)
                .forEach(({ j }) => {
                    const key = i < j ? `${i}-${j}` : `${j}-${i}`;
                    if (!edgeMap.has(key)) {
                        edgeMap.set(key, {
                            key,
                            from: nodes[Math.min(i, j)],
                            to: nodes[Math.max(i, j)],
                            delay: Math.random() * 8,
                            duration: 5 + Math.random() * 3,
                        });
                    }
                });
        });

        const edges = Array.from(edgeMap.values());
        const packets = edges
            .filter((_, i) => i % 3 === 0)
            .map((e, i) => ({
                ...e,
                key: `packet-${e.key}`,
                dur: 3 + Math.random() * 2.5,
                delay: Math.random() * 4,
            }));

        return { nodes, edges, packets };
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.email.trim() || !formData.password) {
            setError("Please enter your email and password.");
            return;
        }
        setError("");
        setSubmitting(true);
        try {
            const data = await login(formData.email.trim(), formData.password);
            if (data.user.role === "admin") {
                navigate("/admin/dashboard", { replace: true });
            } else {
                navigate(destination, { replace: true });
            }
        } catch (err) {
            console.error("Login page error:", err);
            setError(err.message || "Unable to sign in. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleGoogleLogin = async () => {
        setError("");
        setSubmitting(true);
        try {
            const data = await googleLogin();
            if (data.user.role === "admin") {
                navigate("/admin/dashboard", { replace: true });
            } else {
                navigate(destination, { replace: true });
            }
        } catch (error) {
            console.error("Google login error:", error);
            setError(error.message || "Unable to sign in with Google.");
        } finally {
            setSubmitting(false);
        }
    };

    const handlePointerMove = useCallback((e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        e.currentTarget.style.setProperty("--pointer-x", `${x}%`);
        e.currentTarget.style.setProperty("--pointer-y", `${y}%`);
        e.currentTarget.style.setProperty("--parallax-x", `${(x - 50) * 0.06}px`);
        e.currentTarget.style.setProperty("--parallax-y", `${(y - 50) * 0.06}px`);
    }, []);

    const handleCardTilt = useCallback((e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", `${py * -5}deg`);
        card.style.setProperty("--tilt-y", `${px * 5}deg`);
        card.style.setProperty("--glow-x", `${(px + 0.5) * 100}%`);
        card.style.setProperty("--glow-y", `${(py + 0.5) * 100}%`);
    }, []);

    const resetCardTilt = useCallback((e) => {
        e.currentTarget.style.setProperty("--tilt-x", "0deg");
        e.currentTarget.style.setProperty("--tilt-y", "0deg");
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0A0C11] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-8 h-8 border-2 border-[#232830] border-t-[#6C5CE7] rounded-full animate-spin mx-auto" />
                    <p className="text-[#565D68] text-xs mt-4 tracking-wide" style={{ fontFamily: MONO }}>checking_session...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-screen bg-[#0A0C11] text-[#E7E9EE] relative overflow-hidden" style={{ fontFamily: "'Inter', sans-serif" }} onMouseMove={handlePointerMove}>
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,450;9..144,560&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Cascadia+Code:wght@400;500;600&display=swap" />

            {/* EXACT SIGNUP-STYLE BACKGROUND FLOW */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[#0A0C11]">
                <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 55% at 15% 0%, rgba(91,103,199,0.14), transparent 60%), radial-gradient(ellipse 60% 50% at 100% 100%, rgba(69,94,140,0.10), transparent 60%)" }} />
                <div className="absolute -top-[25%] -left-[15%] w-[55%] h-[55%] rounded-full opacity-[0.10]" style={{ background: "#5B67C7", filter: "blur(150px)", animation: "coreBreathe 14s ease-in-out infinite" }} />

                <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" style={{ transform: "translate(var(--parallax-x, 0px), var(--parallax-y, 0px))", transition: "transform 0.2s ease-out", maskImage: "linear-gradient(100deg, transparent 0%, rgba(0,0,0,0.5) 40%, black 62%)", WebkitMaskImage: "linear-gradient(100deg, transparent 0%, rgba(0,0,0,0.5) 40%, black 62%)" }}>
                    <defs>
                        <filter id="softGlow" x="-300%" y="-300%" width="700%" height="700%">
                            <feGaussianBlur stdDeviation="0.45" result="blur1" />
                            <feMerge><feMergeNode in="blur1" /><feMergeNode in="SourceGraphic" /></feMerge>
                        </filter>
                    </defs>

                    {graph.edges.map((e) => (
                        <line key={e.key} x1={e.from.x} y1={e.from.y} x2={e.to.x} y2={e.to.y} stroke="#6B76B0" strokeWidth="0.09" vectorEffect="non-scaling-stroke" style={{ opacity: 0.14, animation: `edgePulse ${e.duration}s ease-in-out ${e.delay}s infinite` }} />
                    ))}

                    {graph.packets.slice(0, Math.ceil(graph.packets.length / 2)).map((p) => (
                        <circle key={p.key} r="0.32" fill="#8B96E0" filter="url(#softGlow)" opacity="0.8">
                            <animateMotion dur={`${p.dur + 2}s`} begin={`${p.delay}s`} repeatCount="indefinite" path={`M ${p.from.x} ${p.from.y} L ${p.to.x} ${p.to.y}`} />
                            <animate attributeName="opacity" values="0;0.8;0.8;0" dur={`${p.dur + 2}s`} begin={`${p.delay}s`} repeatCount="indefinite" />
                        </circle>
                    ))}

                    {graph.nodes.map((n) => (
                        <circle
                            key={n.id}
                            cx={n.x}
                            cy={n.y}
                            r={n.r * 0.34}
                            fill="#AEB6EA"
                            filter="url(#softGlow)"
                            style={{
                                transformOrigin: `${n.x}px ${n.y}px`,
                                animation: `nodeCorePulse ${n.duration}s ease-in-out ${n.delay}s infinite`,
                            }}
                        />
                    ))}
                </svg>

                <div className="absolute left-[68%] top-[18%] text-[11px] opacity-[0.09] tracking-wide" style={{ fontFamily: MONO, animation: "labelFloat 9s ease-in-out infinite" }}>O(log n)</div>
                <div className="absolute left-[80%] top-[62%] text-[11px] opacity-[0.08] tracking-wide" style={{ fontFamily: MONO, animation: "labelFloat 11s ease-in-out infinite 1.5s" }}>O(n)</div>
                <div className="absolute left-[72%] top-[85%] text-[11px] opacity-[0.07] tracking-wide" style={{ fontFamily: MONO, animation: "labelFloat 10s ease-in-out infinite 3s" }}>O(1)</div>

                <div className="absolute inset-0" style={{ background: "radial-gradient(600px circle at var(--pointer-x, 25%) var(--pointer-y, 30%), rgba(91,103,199,0.08), transparent 60%)" }} />
                <div className="absolute inset-0" style={{ background: "linear-gradient(100deg, rgba(10,12,17,0.95) 0%, rgba(10,12,17,0.82) 38%, rgba(10,12,17,0.35) 60%, transparent 78%)" }} />
                <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 40%, #0A0C11 100%)" }} />
            </div>

            <style>{`
                @keyframes coreBreathe {
                    0%,100% { opacity:.14; transform:scale(1); }
                    50% { opacity:.26; transform:scale(1.08); }
                }
                @keyframes nodeCorePulse {
                    0%,100% { opacity:.5; transform:scale(1); }
                    50% { opacity:1; transform:scale(1.6); }
                }
                @keyframes edgePulse {
                    0%,100% { opacity:.12; }
                    50% { opacity:.5; }
                }
                @keyframes labelFloat {
                    0%,100% { transform:translateY(0); opacity:.12; }
                    50% { transform:translateY(-10px); opacity:.24; }
                }
                @keyframes cardIn {
                    0% { opacity:0; transform:translateY(14px) scale(.985); }
                    100% { opacity:1; transform:translateY(0) scale(1); }
                }
                @keyframes logoIn {
                    0% { opacity:0; transform:scale(.8) rotate(-8deg); }
                    60% { opacity:1; transform:scale(1.08) rotate(2deg); }
                    100% { opacity:1; transform:scale(1) rotate(0deg); }
                }
                @keyframes shimmerText { to { background-position:200% center; } }
                .gradient-text {
                    background:linear-gradient(90deg,#E7E9EE,#AEB6EA,#8B96E0,#E7E9EE);
                    background-size:250% auto;
                    -webkit-background-clip:text;
                    background-clip:text;
                    color:transparent;
                    animation:shimmerText 7s linear infinite;
                }
                .shine-btn { position:relative; overflow:hidden; }
                .shine-btn::after {
                    content:""; position:absolute; top:0; left:-150%;
                    width:55%; height:100%;
                    background:linear-gradient(115deg,transparent,rgba(255,255,255,.4),transparent);
                    transform:skewX(-18deg);
                    transition:left .65s ease;
                }
                .shine-btn:hover::after { left:150%; }
                @media (prefers-reduced-motion:reduce) {
                    [style*="animation"] { animation-duration:.001ms!important; animation-iteration-count:1!important; }
                }
            `}</style>

            <div className="relative z-10 h-screen grid lg:grid-cols-[1fr_1fr] overflow-hidden">
                {/* LEFT — same signup flow */}
                <section className="hidden lg:flex relative border-r border-[#161A21] p-10 xl:p-14 flex-col justify-between overflow-hidden">
                    <button type="button" onClick={() => navigate("/")} className="flex items-center gap-3 w-fit bg-transparent border-0 cursor-pointer">
                        <div className="w-9 h-9 rounded-md bg-[#6C5CE7] flex items-center justify-center" style={{ animation: "logoIn .7s cubic-bezier(.34,1.56,.64,1) both" }}>
                            <Terminal size={17} strokeWidth={2.25} color="#0A0C10" />
                        </div>
                        <div className="text-left">
                            <p className="text-[#E7E9EE] font-medium leading-none" style={{ fontFamily: DISPLAY }}>DSA Crash Course</p>
                            <p className="text-[#565D68] text-[10px] mt-1 tracking-wide" style={{ fontFamily: MONO }}>learn · visualize · practice</p>
                        </div>
                    </button>

                    <div className="max-w-lg">
                        <h1 className="text-[42px] xl:text-[50px] font-medium leading-[1.1] tracking-tight mb-5" style={{ fontFamily: DISPLAY }}>
                            Continue learning
                            <br />
                            <TypeEraseHeadline text="DSA visually...." />
                        </h1>
                        <p className="text-[#8B92A0] text-[15px] leading-7 mb-9 max-w-md">
                            Welcome back — pick up your learning journey with interactive algorithm walkthroughs, quizzes, and practice.
                        </p>
                        <TwoPointerVisualizer />
                    </div>

                    <p className="text-[#3A4149] text-xs" style={{ fontFamily: MONO }}>
                        keep learning · built for students
                    </p>
                </section>

                {/* RIGHT — exact signup card flow */}
                <main className="h-screen flex items-center justify-center px-4 sm:px-6 py-4 overflow-hidden">
                    <div className="w-full max-w-[480px]">
                        <button type="button" onClick={() => navigate("/")} className="lg:hidden flex items-center gap-2.5 mx-auto mb-4 bg-transparent border-0 cursor-pointer">
                            <div className="w-8 h-8 rounded-md bg-[#6C5CE7] flex items-center justify-center">
                                <Terminal size={15} strokeWidth={2.25} color="#0A0C10" />
                            </div>
                            <span className="text-[#E7E9EE] font-medium" style={{ fontFamily: DISPLAY }}>DSA Crash Course</span>
                        </button>

                        <div style={{ animation: "cardIn .6s cubic-bezier(.16,1,.3,1) both" }}>
                            <div
                                onMouseMove={handleCardTilt}
                                onMouseLeave={resetCardTilt}
                                style={{
                                    background: "linear-gradient(155deg, rgba(139,150,224,.4), rgba(91,103,199,.12) 45%, rgba(107,118,176,.28))",
                                    borderRadius: "14px",
                                    padding: "1px",
                                    transform: "perspective(1200px) rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg))",
                                    transition: "transform .2s ease-out",
                                    boxShadow: "0 30px 60px -20px rgba(0,0,0,.75),0 0 60px -12px rgba(108,92,231,.35),0 0 100px -25px rgba(56,189,248,.25)",
                                }}
                            >
                                <div className="rounded-[13px] p-5 sm:p-6 relative overflow-hidden" style={{ background: "rgba(11,13,20,.92)", backdropFilter: "blur(20px)" }}>
                                    <div className="absolute inset-0 pointer-events-none opacity-70" style={{ background: "radial-gradient(320px circle at var(--glow-x,50%) var(--glow-y,20%), rgba(139,127,245,.16), transparent 65%)" }} />

                                    <div className="relative">
                                        <div className="mb-4">
                                            <p className="text-[30px] mb-3 tracking-[0.08em] font-semibold bg-gradient-to-r from-[#A78BFA] via-[#8B7FF5] to-[#C4B5FD] bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(139,127,245,0.35)]" style={{ fontFamily: MONO }}>
                                                Sign_in
                                            </p>
                                            <h2 className="gradient-text text-[24px] sm:text-[26px] font-medium" style={{ fontFamily: DISPLAY }}>Welcome back</h2>
                                            <p className="text-[#6B7383] text-sm mt-1.5">Enter your details to continue learning.</p>
                                        </div>

                                        {error && (
                                            <div className="mb-4 bg-[#E2726E]/[0.08] border border-[#E2726E]/25 rounded-lg px-3.5 py-2.5">
                                                <p className="text-[#E2726E] text-sm leading-5">{error}</p>
                                            </div>
                                        )}

                                        <form onSubmit={handleSubmit} className="space-y-3.5">
                                            <div>
                                                <label htmlFor="email" className="block text-[#8B92A0] text-[11px] font-medium mb-1.5 tracking-wide" style={{ fontFamily: MONO }}>EMAIL</label>
                                                <div className="relative">
                                                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#565D68] pointer-events-none" />
                                                    <input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" placeholder="you@example.com"
                                                        className="w-full bg-[#0A0C10] border border-[#232830] rounded-lg pl-10 pr-4 py-2.5 text-sm text-[#E7E9EE] placeholder:text-[#3A4149] outline-none focus:border-[#6C5CE7] focus:shadow-[0_0_0_3px_rgba(232,163,61,0.15),0_0_16px_rgba(232,163,61,0.25)] transition-all duration-300"
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <div className="flex items-center justify-between mb-1.5">
                                                    <label htmlFor="password" className="text-[#8B92A0] text-[11px] font-medium tracking-wide" style={{ fontFamily: MONO }}>PASSWORD</label>
                                                    <Link to="/forgot-password" className="text-[#6C5CE7] hover:text-[#F2B65A] text-xs no-underline transition-colors">Forgot password?</Link>
                                                </div>
                                                <div className="relative">
                                                    <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#565D68] pointer-events-none" />
                                                    <input id="password" type={showPassword ? "text" : "password"} name="password" value={formData.password} onChange={handleChange} required autoComplete="current-password" placeholder="Enter your password"
                                                        className="w-full bg-[#0A0C10] border border-[#232830] rounded-lg pl-10 pr-11 py-2.5 text-sm text-[#E7E9EE] placeholder:text-[#3A4149] outline-none focus:border-[#6C5CE7] focus:shadow-[0_0_0_3px_rgba(232,163,61,0.15),0_0_16px_rgba(232,163,61,0.25)] transition-all duration-300"
                                                    />
                                                    <button type="button" onClick={() => setShowPassword((prev) => !prev)} aria-label={showPassword ? "Hide password" : "Show password"}
                                                        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#8B92A0] hover:text-[#E7E9EE] hover:bg-[#161A21] rounded-md transition-colors cursor-pointer"
                                                    >
                                                        {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                                    </button>
                                                </div>
                                            </div>

                                            <label className="flex items-center gap-2.5 w-fit cursor-pointer select-none">
                                                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-3.5 h-3.5 accent-[#6C5CE7]" />
                                                <span className="text-[#6B7383] text-xs">Keep me signed in</span>
                                            </label>

                                            <button type="submit" disabled={submitting}
                                                className="shine-btn w-full bg-[#0A0C10] border border-[#232830] text-[#E7E9EE] font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer outline-none transition-all duration-300 hover:border-[#6C5CE7] hover:bg-[#10121A] hover:shadow-[0_0_0_3px_rgba(108,92,231,.15),0_0_16px_rgba(108,92,231,.25)] hover:-translate-y-0.5 focus:border-[#6C5CE7] focus:shadow-[0_0_0_3px_rgba(108,92,231,.15),0_0_16px_rgba(108,92,231,.25)] active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                {submitting ? (
                                                    <>
                                                        <span className="w-4 h-4 border-2 border-[#6C5CE7]/30 border-t-[#6C5CE7] rounded-full animate-spin" />
                                                        Signing in...
                                                    </>
                                                ) : (
                                                    <>Sign in <ArrowRight size={16} strokeWidth={2.5} /></>
                                                )}
                                            </button>
                                        </form>

                                        <div className="flex items-center gap-3 my-4">
                                            <div className="h-px flex-1 bg-[#1F232B]" />
                                            <span className="text-[#3A4149] text-[10px] tracking-wide" style={{ fontFamily: MONO }}>OR</span>
                                            <div className="h-px flex-1 bg-[#1F232B]" />
                                        </div>

                                        <button type="button" onClick={handleGoogleLogin} disabled={submitting}
                                            className="shine-btn w-full flex items-center justify-center gap-3 py-2.5 rounded-lg bg-[#0A0C10] border border-[#232830] text-[#E7E9EE] font-medium text-sm transition-all duration-300 hover:border-[#6C5CE7] hover:bg-[#10121A] hover:shadow-[0_0_0_3px_rgba(108,92,231,.15),0_0_16px_rgba(108,92,231,.25)] hover:-translate-y-0.5 focus:outline-none focus:border-[#6C5CE7] disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {submitting ? (
                                                <span className="w-4 h-4 border-2 border-[#6C5CE7]/30 border-t-[#6C5CE7] rounded-full animate-spin" />
                                            ) : (
                                                <svg width="17" height="17" viewBox="0 0 24 24">
                                                    <path fill="#4285F4" d="M21.35 12.23c0-.79-.07-1.55-.22-2.27H12v4.3h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.42Z" />
                                                    <path fill="#34A853" d="M12 21.75c2.63 0 4.84-.87 6.45-2.35l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.29v2.53A9.74 9.74 0 0 0 12 21.75Z" />
                                                    <path fill="#FBBC05" d="M6.54 13.84a5.86 5.86 0 0 1 0-3.68V7.63H3.29a9.75 9.75 0 0 0 0 8.74l3.25-2.53Z" />
                                                    <path fill="#EA4335" d="M12 6.13c1.43 0 2.72.49 3.73 1.46l2.8-2.8C16.84 3.17 14.63 2.25 12 2.25a9.74 9.74 0 0 0-8.71 5.38l3.25 2.53C7.31 7.85 9.46 6.13 12 6.13Z" />
                                                </svg>
                                            )}
                                            Continue with Google
                                        </button>

                                        <p className="text-center text-[#6B7383] text-sm mt-4">
                                            Don't have an account?{" "}
                                            <Link to="/signup" state={{ from: destination }} className="text-[#6C5CE7] hover:text-[#F2B65A] font-medium no-underline transition-colors">Create account</Link>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button type="button" onClick={() => navigate("/")} className="flex items-center gap-2 mx-auto mt-4 text-[#6B7383] hover:text-[#AAB1C5] text-sm transition-colors cursor-pointer bg-transparent border-0">
                            ← Back to home
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Login;