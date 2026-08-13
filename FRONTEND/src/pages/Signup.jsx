import { useState, useEffect, useMemo, useCallback } from "react";
import {
    Link,
    useLocation,
    useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Terminal,
    Check,
} from "lucide-react";

const DISPLAY = "'Fraunces', serif";
const MONO = "'Cascadia Code', monospace";

// ── Type/erase effect for the hero headline ─────────────────────────────
// A narrower, cooler palette than Login's — reads as deliberate branding
// rather than a rainbow effect.
const TYPE_COLORS = ["#8B7FF5", "#6C5CE7", "#38BDF8"];

function useTypeErase(
    text,
    { typeSpeed = 80, eraseSpeed = 45, holdTime = 1600, pauseTime = 500 } = {}
) {
    const [display, setDisplay] = useState("");
    const [colorIndex, setColorIndex] = useState(0);

    useEffect(() => {
        let phase = "typing"; // typing | holding | erasing | pausing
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
            } else if (phase === "pausing") {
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
        <span
            style={{
                color,
                transition: "color 0.25s ease, text-shadow 0.25s ease",
                textShadow: `0 0 12px ${color}99, 0 0 28px ${color}55, 0 0 48px ${color}33`,
            }}
        >
            {display}
            <span
                className="inline-block w-[3px] ml-1 animate-pulse align-middle"
                style={{
                    backgroundColor: color,
                    height: "0.8em",
                    boxShadow: `0 0 10px ${color}, 0 0 20px ${color}99`,
                }}
            />
        </span>
    );
}

function Signup() {
    const navigate = useNavigate();
    const location = useLocation();

    const { register, login, googleLogin, loading } = useAuth();

    const destination = location.state?.from || "/";

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [googleSubmitting, setGoogleSubmitting] = useState(false);

    // ── Signature background: a live traversal graph ────────────────────
    // Purely cosmetic — a sparse node/edge network is generated once
    // (so it never reshuffles while typing), styled to look like an
    // algorithm quietly traversing itself: nodes pulse, edges glow,
    // and small light-packets travel along a subset of connections.
    // Fitting subject matter for a DSA product instead of a stock blur.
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
            const nearest = nodes
                .map((m, j) => ({
                    j,
                    d: i === j ? Infinity : Math.hypot(n.x - m.x, n.y - m.y),
                }))
                .sort((a, b) => a.d - b.d)
                .slice(0, 2);

            nearest.forEach(({ j }) => {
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
                color: i % 2 === 0 ? "#38BDF8" : "#8B7FF5",
            }));

        return { nodes, edges, packets };
    }, []);

    // Cursor-reactive spotlight — sets CSS vars directly on the element
    // (no re-render) so it stays smooth while the form is being typed in.
    const handlePointerMove = useCallback((e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        e.currentTarget.style.setProperty("--pointer-x", `${x}%`);
        e.currentTarget.style.setProperty("--pointer-y", `${y}%`);
        // subtle parallax on the graph layer — foreground reacts more than background
        const px = x - 50;
        const py = y - 50;
        e.currentTarget.style.setProperty("--parallax-x", `${px * 0.06}px`);
        e.currentTarget.style.setProperty("--parallax-y", `${py * 0.06}px`);
    }, []);

    // Glass-card tilt on hover — separate element from the entrance
    // animation so the two transforms never fight each other.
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

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (error) {
            setError("");
        }
    };

    const getPasswordStrength = () => {
        const password = formData.password;

        let score = 0;

        if (password.length >= 6) score++;
        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (!password) {
            return { score: 0, label: "Enter a password", color: "#3A4149" };
        }

        if (score <= 1) {
            return { score: 1, label: "Weak", color: "#E2726E" };
        }

        if (score <= 3) {
            return { score: 3, label: "Good", color: "#E8A33D" };
        }

        return { score: 5, label: "Strong", color: "#6FCF97" };
    };

    const passwordStrength = getPasswordStrength();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const name = formData.name.trim();
        const email = formData.email.trim();

        if (!name || !email || !formData.password || !formData.confirmPassword) {
            setError("Please fill in all fields.");
            return;
        }

        if (name.length < 2) {
            setError("Please enter a valid name.");
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setError("");
        setSubmitting(true);

        try {
            await register(name, email, formData.password);

            // Your current register() does not set the user
            // in AuthContext, so sign in immediately after signup.
            await login(email, formData.password);

            navigate(destination, { replace: true });
        } catch (error) {
            console.error("Signup page error:", error);

            setError(error.message || "Unable to create your account.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleGoogleSignup = async () => {
        setError("");
        setGoogleSubmitting(true);

        try {
            const data = await googleLogin();

            if (data.user.role === "admin") {
                navigate("/admin/dashboard", { replace: true });
            } else {
                navigate(destination, { replace: true });
            }
        } catch (error) {
            console.error("Google signup error:", error);

            setError(error.message || "Unable to sign up with Google.");
        } finally {
            setGoogleSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0A0C11] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-8 h-8 border-2 border-[#232830] border-t-[#6C5CE7] rounded-full animate-spin mx-auto" />
                    <p className="text-[#565D68] text-xs mt-4 tracking-wide" style={{ fontFamily: MONO }}>
                        checking_session...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div
            className="h-screen bg-[#0A0C11] text-[#E7E9EE] relative overflow-hidden"
            style={{ fontFamily: "'Inter', sans-serif" }}
            onMouseMove={handlePointerMove}
        >
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,450;9..144,560&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Cascadia+Code:wght@400;500;600&display=swap"
            />

            {/* BACKGROUND — a quiet, restrained traversal graph: one accent, small scale, text always wins */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden bg-[#0A0C11]">
                {/* a single, muted color grade — no rainbow, no wash */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse 70% 55% at 15% 0%, rgba(91,103,199,0.14), transparent 60%), radial-gradient(ellipse 60% 50% at 100% 100%, rgba(69,94,140,0.10), transparent 60%)",
                    }}
                />
                <div
                    className="absolute -top-[25%] -left-[15%] w-[55%] h-[55%] rounded-full opacity-[0.10]"
                    style={{ background: "#5B67C7", filter: "blur(150px)", animation: "coreBreathe 14s ease-in-out infinite" }}
                />

                {/* the signature element — a quiet network, sized like a real constellation, not a lava lamp */}
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 w-full h-full"
                    style={{
                        transform: "translate(var(--parallax-x, 0px), var(--parallax-y, 0px))",
                        transition: "transform 0.2s ease-out",
                        maskImage: "linear-gradient(100deg, transparent 0%, rgba(0,0,0,0.5) 40%, black 62%)",
                        WebkitMaskImage: "linear-gradient(100deg, transparent 0%, rgba(0,0,0,0.5) 40%, black 62%)",
                    }}
                >
                    <defs>
                        <filter id="softGlow" x="-300%" y="-300%" width="700%" height="700%">
                            <feGaussianBlur stdDeviation="0.45" result="blur1" />
                            <feMerge>
                                <feMergeNode in="blur1" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {graph.edges.map((e) => (
                        <line
                            key={e.key}
                            x1={e.from.x}
                            y1={e.from.y}
                            x2={e.to.x}
                            y2={e.to.y}
                            stroke="#6B76B0"
                            strokeWidth="0.09"
                            vectorEffect="non-scaling-stroke"
                            style={{
                                opacity: 0.14,
                                animation: `edgePulse ${e.duration}s ease-in-out ${e.delay}s infinite`,
                            }}
                        />
                    ))}

                    {graph.packets.slice(0, Math.ceil(graph.packets.length / 2)).map((p) => (
                        <circle key={p.key} r="0.32" fill="#8B96E0" filter="url(#softGlow)" opacity="0.8">
                            <animateMotion
                                dur={`${p.dur + 2}s`}
                                begin={`${p.delay}s`}
                                repeatCount="indefinite"
                                path={`M ${p.from.x} ${p.from.y} L ${p.to.x} ${p.to.y}`}
                            />
                            <animate
                                attributeName="opacity"
                                values="0;0.8;0.8;0"
                                dur={`${p.dur + 2}s`}
                                begin={`${p.delay}s`}
                                repeatCount="indefinite"
                            />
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

                {/* faint Big-O watermarks — a quiet nod to the subject, not decoration for its own sake */}
                <div
                    className="absolute left-[68%] top-[18%] text-[11px] opacity-[0.09] tracking-wide"
                    style={{ fontFamily: MONO, animation: "labelFloat 9s ease-in-out infinite" }}
                >
                    O(log n)
                </div>
                <div
                    className="absolute left-[80%] top-[62%] text-[11px] opacity-[0.08] tracking-wide"
                    style={{ fontFamily: MONO, animation: "labelFloat 11s ease-in-out infinite 1.5s" }}
                >
                    O(n)
                </div>
                <div
                    className="absolute left-[72%] top-[85%] text-[11px] opacity-[0.07] tracking-wide"
                    style={{ fontFamily: MONO, animation: "labelFloat 10s ease-in-out infinite 3s" }}
                >
                    O(1)
                </div>

                {/* film grain — quiet texture so the dark base doesn't read as a flat fill */}
                <svg className="absolute inset-0 w-full h-full opacity-[0.045] mix-blend-overlay">
                    <filter id="grain">
                        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#grain)" />
                </svg>

                {/* cursor-reactive spotlight — subtle, not neon */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(600px circle at var(--pointer-x, 25%) var(--pointer-y, 30%), rgba(91,103,199,0.08), transparent 60%)",
                    }}
                />

                {/* content scrim — guarantees the copy always sits on a clean, dark, readable field */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(100deg, rgba(10,12,17,0.95) 0%, rgba(10,12,17,0.82) 38%, rgba(10,12,17,0.35) 60%, transparent 78%)",
                    }}
                />

                {/* vignette for depth so edges recede and the card reads forward */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse 90% 80% at 50% 45%, transparent 40%, #0A0C11 100%)",
                    }}
                />
            </div>
            <style>{`
                @keyframes coreBreathe {
                    0%, 100% { opacity: 0.14; transform: scale(1); }
                    50%      { opacity: 0.26; transform: scale(1.08); }
                }
                @keyframes nodeCorePulse {
                    0%, 100% { opacity: 0.5; transform: scale(1); }
                    50%      { opacity: 1;   transform: scale(1.6); }
                }
                @keyframes edgePulse {
                    0%, 100% { opacity: 0.12; }
                    50%      { opacity: 0.5; }
                }
                @keyframes labelFloat {
                    0%, 100% { transform: translateY(0); opacity: 0.12; }
                    50%      { transform: translateY(-10px); opacity: 0.24; }
                }
                @keyframes cardIn {
                    0%   { opacity: 0; transform: translateY(14px) scale(0.985); }
                    100% { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes logoIn {
                    0%   { opacity: 0; transform: scale(0.8) rotate(-8deg); }
                    60%  { opacity: 1; transform: scale(1.08) rotate(2deg); }
                    100% { opacity: 1; transform: scale(1) rotate(0deg); }
                }
                @keyframes shimmerText {
                    to { background-position: 200% center; }
                }
                .gradient-text {
                    background: linear-gradient(90deg, #E7E9EE, #AEB6EA, #8B96E0, #E7E9EE);
                    background-size: 250% auto;
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                    animation: shimmerText 7s linear infinite;
                }
                .shine-btn { position: relative; overflow: hidden; }
                .shine-btn::after {
                    content: "";
                    position: absolute;
                    top: 0; left: -150%;
                    width: 55%; height: 100%;
                    background: linear-gradient(115deg, transparent, rgba(255,255,255,0.4), transparent);
                    transform: skewX(-18deg);
                    transition: left 0.65s ease;
                }
                .shine-btn:hover::after { left: 150%; }

                @media (prefers-reduced-motion: reduce) {
                    [style*="animation"] {
                        animation-duration: 0.001ms !important;
                        animation-iteration-count: 1 !important;
                    }
                }
            `}</style>

            <div className="relative z-10 h-screen grid lg:grid-cols-[1fr_1fr] overflow-hidden">
                {/* LEFT — pitch panel */}
                <section className="hidden lg:flex relative border-r border-[#161A21] p-10 xl:p-14 flex-col justify-between overflow-hidden">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="flex items-center gap-3 w-fit bg-transparent border-0 cursor-pointer"
                    >
                        <div
                            className="w-9 h-9 rounded-md bg-[#6C5CE7] flex items-center justify-center"
                            style={{ animation: "logoIn 0.7s cubic-bezier(0.34,1.56,0.64,1) both" }}
                        >
                            <Terminal size={17} strokeWidth={2.25} color="#0A0C10" />
                        </div>
                        <div className="text-left">
                            <p className="text-[#E7E9EE] font-medium leading-none" style={{ fontFamily: DISPLAY }}>
                                DSA Crash Course
                            </p>
                            <p className="text-[#565D68] text-[10px] mt-1 tracking-wide" style={{ fontFamily: MONO }}>
                                learn · visualize · practice
                            </p>
                        </div>
                    </button>

                    <div className="max-w-lg">
                        

                        <h1
                            className="text-[42px] xl:text-[50px] font-medium leading-[1.1] tracking-tight mb-5"
                            style={{ fontFamily: DISPLAY }}
                        >
                            Start learning
                            <br />
                            <TypeEraseHeadline text="DSA visually...." />
                        </h1>

                        <p className="text-[#8B92A0] text-[15px] leading-7 mb-9 max-w-md">
                            One account, full access — interactive
                            algorithm walkthroughs, topic quizzes, and
                            a structured 10-day roadmap.
                        </p>

                        <div className="space-y-3">
                            {[
                                "Interactive DSA visualizers",
                                "Topic-wise quizzes and practice",
                                "Complete learning roadmap",
                            ].map((item, index) => (
                                <div key={item} className="flex items-center gap-3">
                                    <div className="w-7 h-7 rounded-md bg-[#6FCF97]/10 border border-[#6FCF97]/20 flex items-center justify-center shrink-0">
                                        <Check size={13} strokeWidth={2.5} color="#6FCF97" />
                                    </div>
                                    <span className="text-[#AAB1C5] text-sm">{item}</span>
                                    <span className="text-[#3A4149] text-[10px] ml-auto" style={{ fontFamily: MONO }}>
                                        0{index + 1}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <p className="text-[#3A4149] text-xs" style={{ fontFamily: MONO }}>
                        free to start · built for students
                    </p>
                </section>

                {/* RIGHT — form */}
                <main className="h-screen flex items-center justify-center px-4 sm:px-6 py-4 overflow-hidden">
                    <div className="w-full max-w-[480px]">
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="lg:hidden flex items-center gap-2.5 mx-auto mb-4 bg-transparent border-0 cursor-pointer"
                        >
                            <div className="w-8 h-8 rounded-md bg-[#6C5CE7] flex items-center justify-center">
                                <Terminal size={15} strokeWidth={2.25} color="#0A0C10" />
                            </div>
                            <span className="text-[#E7E9EE] font-medium" style={{ fontFamily: DISPLAY }}>
                                DSA Crash Course
                            </span>
                        </button>

                        <div style={{ animation: "cardIn 0.6s cubic-bezier(0.16,1,0.3,1) both" }}>
                        <div
                            onMouseMove={handleCardTilt}
                            onMouseLeave={resetCardTilt}
                            style={{
                                background:
                                    "linear-gradient(155deg, rgba(139,150,224,0.4), rgba(91,103,199,0.12) 45%, rgba(107,118,176,0.28))",
                                borderRadius: "14px",
                                padding: "1px",
                                transform:
                                    "perspective(1200px) rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))",
                                transition: "transform 0.2s ease-out",
                                boxShadow:
                                    "0 30px 60px -20px rgba(0,0,0,0.75), 0 0 60px -12px rgba(108,92,231,0.35), 0 0 100px -25px rgba(56,189,248,0.25)",
                            }}
                        >
                        <div
                            className="rounded-[13px] p-5 sm:p-6 relative overflow-hidden"
                            style={{
                                background: "rgba(11,13,20,0.92)",
                                backdropFilter: "blur(20px)",
                            }}
                        >
                            {/* glow that tracks the cursor within the card, giving it a glass-catching-light feel */}
                            <div
                                className="absolute inset-0 pointer-events-none opacity-70"
                                style={{
                                    background:
                                        "radial-gradient(320px circle at var(--glow-x, 50%) var(--glow-y, 20%), rgba(139,127,245,0.16), transparent 65%)",
                                }}
                            />
                            <div className="relative">
                            <div className="mb-4">
                                <p
                                className="text-[30px] mb-3 tracking-[0.08em] font-semibold
                                            bg-gradient-to-r from-[#A78BFA] via-[#8B7FF5] to-[#C4B5FD]
                                            bg-clip-text text-transparent
                                            drop-shadow-[0_0_18px_rgba(139,127,245,0.35)]"
                                style={{ fontFamily: MONO }}
                                >
                                Start_learning
                                </p>
                                <h2 className="gradient-text text-[24px] sm:text-[26px] font-medium" style={{ fontFamily: DISPLAY }}>
                                    Join the journey
                                </h2>
                                <p className="text-[#6B7383] text-sm mt-1.5">
                                    Create your account and start learning.
                                </p>
                            </div>

                            {error && (
                                <div className="mb-4 bg-[#E2726E]/[0.08] border border-[#E2726E]/25 rounded-lg px-3.5 py-2.5">
                                    <p className="text-[#E2726E] text-sm leading-5">{error}</p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-3.5">
                                {/* NAME + EMAIL — stacked, single column */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-[#8B92A0] text-[11px] font-medium mb-1.5 tracking-wide"
                                        style={{ fontFamily: MONO }}
                                    >
                                        FULL NAME
                                    </label>
                                    <div className="relative">
                                        <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#565D68] pointer-events-none" />
                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            autoComplete="name"
                                            placeholder="Your full name"
                                            className="w-full bg-[#0A0C10] border border-[#232830] rounded-lg pl-10 pr-4 py-2.5
                                                       text-sm text-[#E7E9EE] placeholder:text-[#3A4149]
                                                       outline-none focus:border-[#6C5CE7]
                                                       focus:shadow-[0_0_0_3px_rgba(232,163,61,0.15),0_0_16px_rgba(232,163,61,0.25)]
                                                       transition-all duration-300"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-[#8B92A0] text-[11px] font-medium mb-1.5 tracking-wide"
                                        style={{ fontFamily: MONO }}
                                    >
                                        EMAIL
                                    </label>
                                    <div className="relative">
                                        <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#565D68] pointer-events-none" />
                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            className="w-full bg-[#0A0C10] border border-[#232830] rounded-lg pl-10 pr-4 py-2.5
                                                       text-sm text-[#E7E9EE] placeholder:text-[#3A4149]
                                                       outline-none focus:border-[#6C5CE7]
                                                       focus:shadow-[0_0_0_3px_rgba(232,163,61,0.15),0_0_16px_rgba(232,163,61,0.25)]
                                                       transition-all duration-300"
                                        />
                                    </div>
                                </div>

                                {/* PASSWORD + CONFIRM — side by side to save vertical space */}
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label
                                            htmlFor="password"
                                            className="block text-[#8B92A0] text-[11px] font-medium mb-1.5 tracking-wide"
                                            style={{ fontFamily: MONO }}
                                        >
                                            PASSWORD
                                        </label>
                                        <div className="relative">
                                            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#565D68] pointer-events-none" />
                                            <input
                                                id="password"
                                                type={showPassword ? "text" : "password"}
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                                autoComplete="new-password"
                                                placeholder="6+ chars"
                                                className="w-full bg-[#0A0C10] border border-[#232830] rounded-lg pl-9 pr-9 py-2.5
                                                           text-sm text-[#E7E9EE] placeholder:text-[#3A4149]
                                                           outline-none focus:border-[#6C5CE7]
                                                           focus:shadow-[0_0_0_3px_rgba(232,163,61,0.15),0_0_16px_rgba(232,163,61,0.25)]
                                                           transition-all duration-300"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                aria-label={showPassword ? "Hide password" : "Show password"}
                                                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7
                                                           flex items-center justify-center text-[#8B92A0] hover:text-[#E7E9EE]
                                                           hover:bg-[#161A21] rounded-md transition-colors cursor-pointer"
                                            >
                                                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                            </button>
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="confirmPassword"
                                            className="block text-[#8B92A0] text-[11px] font-medium mb-1.5 tracking-wide"
                                            style={{ fontFamily: MONO }}
                                        >
                                            CONFIRM
                                        </label>
                                        <div className="relative">
                                            <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#565D68] pointer-events-none" />
                                            <input
                                                id="confirmPassword"
                                                type={showConfirmPassword ? "text" : "password"}
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                required
                                                autoComplete="new-password"
                                                placeholder="Re-enter"
                                                className="w-full bg-[#0A0C10] border border-[#232830] rounded-lg pl-9 pr-9 py-2.5
                                                           text-sm text-[#E7E9EE] placeholder:text-[#3A4149]
                                                           outline-none focus:border-[#6C5CE7]
                                                           focus:shadow-[0_0_0_3px_rgba(232,163,61,0.15),0_0_16px_rgba(232,163,61,0.25)]
                                                           transition-all duration-300"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7
                                                           flex items-center justify-center text-[#8B92A0] hover:text-[#E7E9EE]
                                                           hover:bg-[#161A21] rounded-md transition-colors cursor-pointer"
                                            >
                                                {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* STRENGTH + MATCH — compact single row under the pair */}
                                <div>
                                    <div className="flex gap-1.5">
                                        {[1, 2, 3, 4, 5].map((level) => (
                                            <div
                                                key={level}
                                                className="h-1 flex-1 rounded-full transition-all"
                                                style={{
                                                    backgroundColor:
                                                        level <= passwordStrength.score
                                                            ? passwordStrength.color
                                                            : "#1F232B",
                                                }}
                                            />
                                        ))}
                                    </div>

                                    <div className="flex justify-between mt-1.5">
                                        <span
                                            className="text-[10px]"
                                            style={{
                                                fontFamily: MONO,
                                                color:
                                                    formData.confirmPassword.length > 0
                                                        ? formData.password === formData.confirmPassword
                                                            ? "#6FCF97"
                                                            : "#E2726E"
                                                        : "#4E5560",
                                            }}
                                        >
                                            {formData.confirmPassword.length > 0
                                                ? formData.password === formData.confirmPassword
                                                    ? "✓ passwords match"
                                                    : "✕ no match"
                                                : "8+ chars, a number & symbol"}
                                        </span>

                                        <span
                                            className="text-[10px] font-medium"
                                            style={{ color: passwordStrength.color, fontFamily: MONO }}
                                        >
                                            {passwordStrength.label}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting || googleSubmitting}
                                    className="
                                        shine-btn
                                        w-full
                                        bg-[#0A0C10]
                                        border border-[#232830]
                                        text-[#E7E9EE]
                                        font-semibold
                                        py-2.5
                                        rounded-lg
                                        flex items-center justify-center gap-2
                                        cursor-pointer
                                        outline-none

                                        transition-all duration-300

                                        hover:border-[#6C5CE7]
                                        hover:bg-[#10121A]

                                        hover:shadow-[0_0_0_3px_rgba(108,92,231,0.15),0_0_16px_rgba(108,92,231,0.25)]

                                        hover:-translate-y-0.5

                                        focus:border-[#6C5CE7]
                                        focus:shadow-[0_0_0_3px_rgba(108,92,231,0.15),0_0_16px_rgba(108,92,231,0.25)]

                                        active:translate-y-0
                                        active:shadow-[0_0_0_3px_rgba(108,92,231,0.15)]

                                        disabled:opacity-50
                                        disabled:cursor-not-allowed
                                    "
                                >
                                    {submitting ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-[#6C5CE7]/30 border-t-[#6C5CE7] rounded-full animate-spin" />
                                            Creating account...
                                        </>
                                    ) : (
                                        <>
                                            Create account
                                            <ArrowRight size={16} strokeWidth={2.5} />
                                        </>
                                    )}
                                </button>
                            </form>

                            <div className="flex items-center gap-3 my-4">
                                <div className="h-px flex-1 bg-[#1F232B]" />
                                <span className="text-[#3A4149] text-[10px] tracking-wide" style={{ fontFamily: MONO }}>
                                    OR
                                </span>
                                <div className="h-px flex-1 bg-[#1F232B]" />
                            </div>

                            <button
                                type="button"
                                onClick={handleGoogleSignup}
                                disabled={submitting || googleSubmitting}
                                className="
                                    shine-btn
                                    w-full
                                    flex items-center justify-center gap-3
                                    py-2.5
                                    rounded-lg
                                    bg-[#0A0C10]
                                    border border-[#232830]
                                    text-[#E7E9EE]
                                    font-medium text-sm

                                    transition-all duration-300

                                    hover:border-[#6C5CE7]
                                    hover:bg-[#10121A]
                                    hover:shadow-[0_0_0_3px_rgba(108,92,231,0.15),0_0_16px_rgba(108,92,231,0.25)]
                                    hover:-translate-y-0.5

                                    focus:outline-none
                                    focus:border-[#6C5CE7]
                                    focus:shadow-[0_0_0_3px_rgba(108,92,231,0.15),0_0_16px_rgba(108,92,231,0.25)]

                                    active:translate-y-0

                                    disabled:opacity-50
                                    disabled:cursor-not-allowed
                                "
                            >
                                {googleSubmitting ? (
                                    <span className="w-4 h-4 border-2 border-[#6C5CE7]/30 border-t-[#6C5CE7] rounded-full animate-spin" />
                                ) : (
                                    <svg width="17" height="17" viewBox="0 0 24 24">
                                        <path
                                            fill="#4285F4"
                                            d="M21.35 12.23c0-.79-.07-1.55-.22-2.27H12v4.3h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.42Z"
                                        />
                                        <path
                                            fill="#34A853"
                                            d="M12 21.75c2.63 0 4.84-.87 6.45-2.35l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.29v2.53A9.74 9.74 0 0 0 12 21.75Z"
                                        />
                                        <path
                                            fill="#FBBC05"
                                            d="M6.54 13.84a5.86 5.86 0 0 1 0-3.68V7.63H3.29a9.75 9.75 0 0 0 0 8.74l3.25-2.53Z"
                                        />
                                        <path
                                            fill="#EA4335"
                                            d="M12 6.13c1.43 0 2.72.49 3.73 1.46l2.8-2.8C16.84 3.17 14.63 2.25 12 2.25a9.74 9.74 0 0 0-8.71 5.38l3.25 2.53C7.31 7.85 9.46 6.13 12 6.13Z"
                                        />
                                    </svg>
                                )}
                                {googleSubmitting ? "Signing up..." : "Continue with Google"}
                            </button>

                            <p className="text-center text-[#6B7383] text-sm mt-4">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    state={{ from: destination }}
                                    className="text-[#6C5CE7] hover:text-[#F2B65A] font-medium no-underline transition-colors"
                                >
                                    Sign in
                                </Link>
                            </p>
                            </div>
                        </div>
                        </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="flex items-center gap-2 mx-auto mt-4 text-[#6B7383] hover:text-[#AAB1C5] text-sm transition-colors cursor-pointer bg-transparent border-0"
                        >
                            ← Back to home
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Signup;