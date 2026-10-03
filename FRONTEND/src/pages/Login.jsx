import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DISPLAY = "'Outfit', sans-serif";
const BODY = "'Inter', sans-serif";
const MONO = "'JetBrains Mono', monospace";

/* =========================================================
   ALGOFORGE LOGO
========================================================= */

function DsaLogo({ compact = false }) {
    return (
        <div className={`flex items-center ${compact ? "gap-2.5" : "gap-3.5"}`}>
            <div
                className={`relative shrink-0 ${
                    compact ? "h-[36px] w-[36px]" : "h-[44px] w-[44px]"
                }`}
            >
                <svg
                    viewBox="0 0 100 100"
                    className="h-full w-full"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M18 39C23 21 39 10 50 10C61 10 77 21 82 39"
                        stroke="#F1EFE8"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />

                    <path
                        d="M18 61C23 79 39 90 50 90C61 90 77 79 82 61"
                        stroke="#F1EFE8"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />

                    <path
                        d="M40 31L25 50L40 69"
                        stroke="#F1EFE8"
                        strokeWidth="7"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                    />

                    <path
                        d="M60 31L75 50L60 69"
                        stroke="#F1EFE8"
                        strokeWidth="7"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                    />

                    <path
                        d="M57 24L43 76"
                        stroke="#4D9CFF"
                        strokeWidth="8"
                        strokeLinecap="square"
                    />
                </svg>
            </div>

            <div className="min-w-0">
                <div
                    className={`flex items-baseline leading-none tracking-[-0.04em] ${
                        compact ? "text-[16px]" : "text-[20px]"
                    }`}
                    style={{ fontFamily: DISPLAY }}
                >
                    <span className="font-bold text-[#4D9CFF]">Algo</span>
                    <span className="font-semibold text-[#F1EFE8]">
                        Forge
                    </span>
                </div>

                <div
                    className={`mt-1 flex items-center tracking-[0.22em] text-white/35 ${
                        compact ? "text-[7px]" : "text-[8px]"
                    }`}
                    style={{ fontFamily: MONO }}
                >
                    <span>LEARN</span>
                    <span className="mx-1.5 text-[#4D9CFF]">•</span>
                    <span>VISUALIZE</span>
                    <span className="mx-1.5 text-[#4D9CFF]">•</span>
                    <span>SOLVE</span>
                </div>
            </div>
        </div>
    );
}

/* =========================================================
   GOOGLE ICON
========================================================= */

function GoogleIcon() {
    return (
        <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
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
    );
}

/* =========================================================
   LOGIN PAGE
========================================================= */

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const { login, googleLogin, loading } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [googleSubmitting, setGoogleSubmitting] = useState(false);

    const destination = location.state?.from || "/";

    /* =========================================================
       INPUT
    ========================================================= */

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

    /* =========================================================
       LOGIN
    ========================================================= */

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
                navigate("/admin/dashboard", {
                    replace: true,
                });
            } else {
                navigate(destination, {
                    replace: true,
                });
            }
        } catch (err) {
            console.error("Login page error:", err);
            setError(err.message || "Unable to sign in. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    /* =========================================================
       GOOGLE LOGIN
    ========================================================= */

    const handleGoogleLogin = async () => {
        setError("");
        setGoogleSubmitting(true);

        try {
            const data = await googleLogin();

            if (data.user.role === "admin") {
                navigate("/admin/dashboard", {
                    replace: true,
                });
            } else {
                navigate(destination, {
                    replace: true,
                });
            }
        } catch (err) {
            console.error("Google login error:", err);
            setError(err.message || "Unable to sign in with Google.");
        } finally {
            setGoogleSubmitting(false);
        }
    };

    /* =========================================================
       SESSION LOADING
    ========================================================= */

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#090A08] text-[#F1EFE8]">
                <div className="text-center">
                    <div className="relative mx-auto mb-5 h-10 w-10">
                        <div className="absolute inset-0 rounded-full border border-white/10" />
                        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#4D9CFF]" />
                    </div>

                    <p
                        className="text-[10px] uppercase tracking-[0.24em] text-white/40"
                        style={{ fontFamily: MONO }}
                    >
                        checking_session...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div
            className="dsa-home relative min-h-screen lg:h-screen lg:overflow-hidden bg-[#090A08] text-[#F1EFE8] flex flex-col justify-between selection:bg-[#F1EFE8] selection:text-[#090A08]"
            style={{ fontFamily: BODY }}
        >
            <style>{`
                /* ===============================================
                   GRID PATTERN (EXACT HOME.JSX MASK)
                =============================================== */
                .login-grid {
                    background-image:
                        linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
                    background-size: 56px 56px;
                    mask-image: linear-gradient(to bottom, black 0%, rgba(0,0,0,.6) 65%, transparent 100%);
                }

                /* ===============================================
                   AMBIENT GLOWS
                =============================================== */
                .login-glow-top {
                    position: absolute;
                    left: 5%;
                    top: -120px;
                    width: 550px;
                    height: 550px;
                    border-radius: 999px;
                    background: radial-gradient(circle, rgba(77,156,255,0.065) 0%, transparent 70%);
                    filter: blur(90px);
                    pointer-events: none;
                }

                .login-glow-bottom {
                    position: absolute;
                    right: 0;
                    bottom: -120px;
                    width: 650px;
                    height: 650px;
                    border-radius: 999px;
                    background: radial-gradient(circle, rgba(117,104,255,0.055) 0%, transparent 70%);
                    filter: blur(100px);
                    pointer-events: none;
                }

                /* ===============================================
                   ENTRANCE ANIMATIONS
                =============================================== */
                .login-card-reveal {
                    animation: cardFadeUp 0.85s cubic-bezier(.76, 0, .24, 1) both;
                }

                .login-side-reveal {
                    animation: sideFadeIn 0.85s cubic-bezier(.76, 0, .24, 1) both;
                }

                @keyframes cardFadeUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px) scale(0.985);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }

                @keyframes sideFadeIn {
                    from {
                        opacity: 0;
                        transform: translateX(-16px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .login-card-reveal,
                    .login-side-reveal {
                        animation: none;
                    }
                }
            `}</style>

            {/* =====================================================
                BACKGROUND GRAPHICS
            ====================================================== */}
            <div className="pointer-events-none fixed inset-0 z-0">
                <div className="login-grid absolute inset-0 opacity-70" />
                <div className="login-glow-top" />
                <div className="login-glow-bottom" />
            </div>

            {/* =====================================================
                HEADER NAVBAR
            ====================================================== */}
            <header className="relative z-20 h-[68px] sm:h-[72px] border-b border-white/[.08] px-5 sm:px-8 lg:px-14 xl:px-20">
                <div className="mx-auto flex h-full w-full items-center justify-between">
                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        aria-label="Go to AlgoForge home"
                        className="cursor-pointer border-0 bg-transparent p-0 text-left transition-opacity hover:opacity-85"
                    >
                        <DsaLogo compact />
                    </button>

                    <div className="flex items-center gap-4 sm:gap-6">
                        <span
                            className="hidden text-[9px] uppercase tracking-[0.26em] text-white/30 sm:inline-block"
                            style={{ fontFamily: MONO }}
                        >
                            AUTHENTICATION / 01
                        </span>

                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="group flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/[.03] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/60 transition-all duration-300 hover:border-white/25 hover:bg-white/[.08] hover:text-white"
                            style={{ fontFamily: MONO }}
                        >
                            <ArrowLeft
                                size={13}
                                strokeWidth={2}
                                className="transition-transform duration-300 group-hover:-translate-x-1 text-[#4D9CFF]"
                            />
                            Back Home
                        </button>
                    </div>
                </div>
            </header>

            {/* =====================================================
                MAIN CONTENT (SPLIT HERO + LOGIN CARD)
            ====================================================== */}
            <main className="relative z-10 mx-auto flex w-full flex-1 items-center px-5 sm:px-8 lg:px-14 xl:px-20 py-6 sm:py-8 lg:py-0">
                <div className="grid w-full items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] xl:grid-cols-[1.15fr_0.85fr] xl:gap-16 2xl:gap-24">

                    {/* =================================================
                        LEFT SHOWCASE (Desktop)
                    ================================================== */}
                    <div className="login-side-reveal hidden flex-col justify-center lg:flex">
                        {/* Section Marker */}
                        <div
                            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-white/35"
                            style={{ fontFamily: MONO }}
                        >
                            <span className="h-px w-8 bg-white/30" />
                            MASTER DSA. CRACK ANY PROBLEM.
                        </div>

                        {/* Title matching Home.jsx outline aesthetic */}
                        <h1
                            className="mt-5 text-[clamp(44px,5.2vw,74px)] font-semibold uppercase leading-[0.88] tracking-[-0.065em]"
                            style={{ fontFamily: DISPLAY }}
                        >
                            <span className="block text-[#F1EFE8]">Visualize.</span>
                            <span className="block text-[#F1EFE8]">Understand.</span>
                            <span
                                className="block text-transparent"
                                style={{
                                    WebkitTextStroke: "1px rgba(241,239,232,0.6)",
                                    textShadow: "0 0 28px rgba(241,239,232,0.04)",
                                }}
                            >
                                Solve.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/45 md:text-[15px]">
                            An interactive DSA learning platform built around visual explanations, structured practice and the core patterns behind every algorithm.
                        </p>

                        {/* Complexity & Topic Badges */}
                        <div className="mt-6 flex flex-wrap items-center gap-2">
                            <span
                                className="rounded-md border border-[#4D9CFF]/30 bg-[#4D9CFF]/10 px-2.5 py-1 text-[10px] font-semibold text-[#4D9CFF]"
                                style={{ fontFamily: MONO }}
                            >
                                O(1) CONSTANT
                            </span>

                            <span
                                className="rounded-md border border-[#8BE35C]/30 bg-[#8BE35C]/10 px-2.5 py-1 text-[10px] font-semibold text-[#9AE866]"
                                style={{ fontFamily: MONO }}
                            >
                                O(log n) BINARY
                            </span>

                            <span
                                className="rounded-md border border-[#7568FF]/30 bg-[#7568FF]/10 px-2.5 py-1 text-[10px] font-semibold text-[#A78BFA]"
                                style={{ fontFamily: MONO }}
                            >
                                O(V+E) GRAPHS
                            </span>

                            <span
                                className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-white/60"
                                style={{ fontFamily: MONO }}
                            >
                                21 TOPICS
                            </span>
                        </div>

                        {/* Step Sequence Footnote */}
                        <div className="mt-8 border-t border-white/[.08] pt-5">
                            <div
                                className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/35"
                                style={{ fontFamily: MONO }}
                            >
                                <span className="font-semibold text-[#4D9CFF]">01</span> VISUALIZE
                                <span className="text-white/20">→</span>
                                <span className="font-semibold text-[#4D9CFF]">02</span> UNDERSTAND
                                <span className="text-white/20">→</span>
                                <span className="font-semibold text-[#4D9CFF]">03</span> SOLVE
                            </div>
                        </div>
                    </div>

                    {/* =================================================
                        RIGHT / LOGIN CARD (Home.jsx Card Aesthetic)
                    ================================================== */}
                    <div className="login-card-reveal mx-auto w-full max-w-[480px] xl:max-w-[500px]">
                        <div className="relative overflow-hidden border border-white/10 bg-[#0d0e0e] p-6 sm:p-8 xl:p-9 shadow-[0_25px_70px_rgba(0,0,0,0.55)] transition-all duration-500 hover:border-white/20">

                            {/* Card Ambient Glow Highlight */}
                            <div className="pointer-events-none absolute -top-24 left-1/2 h-36 w-64 -translate-x-1/2 rounded-full bg-[#4D9CFF]/10 blur-2xl" />

                            {/* Top System Tag */}
                            <div className="relative z-10 mb-5 flex items-center justify-between">
                                <div
                                    className="flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-[#4D9CFF]"
                                    style={{ fontFamily: MONO }}
                                >
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#4D9CFF]" />
                                    STUDENT ACCESS
                                </div>

                                <span
                                    className="text-[8px] uppercase tracking-[0.22em] text-white/30"
                                    style={{ fontFamily: MONO }}
                                >
                                    AUTH / 01
                                </span>
                            </div>

                            {/* Header */}
                            <div className="relative z-10 mb-6">
                                <h2
                                    className="text-3xl sm:text-4xl font-semibold uppercase leading-[0.9] tracking-[-0.045em] text-[#F1EFE8]"
                                    style={{ fontFamily: DISPLAY }}
                                >
                                    Welcome <span className="text-[#4D9CFF]">Back</span>
                                </h2>

                                <p className="mt-2 text-xs sm:text-sm text-white/40 leading-relaxed">
                                    Sign in to resume your learning progress, roadmaps, and quizzes.
                                </p>
                            </div>

                            {/* Error Banner */}
                            {error && (
                                <div className="relative z-10 mb-5 border border-[#FF6464]/30 bg-[#FF6464]/[0.08] p-3 text-xs text-red-200">
                                    <div className="flex items-start gap-2.5">
                                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6464]" />
                                        <p className="leading-relaxed">{error}</p>
                                    </div>
                                </div>
                            )}

                            {/* Login Form */}
                            <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                                {/* Email Field */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1.5 block text-[9px] font-medium uppercase tracking-[0.2em] text-white/40"
                                        style={{ fontFamily: MONO }}
                                    >
                                        01 Email Address
                                    </label>

                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-white/30">
                                            <Mail size={15} strokeWidth={1.8} />
                                        </div>

                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            className="w-full border border-white/10 bg-[#141615]/80 py-2.5 pl-10 pr-3.5 text-sm text-[#F1EFE8] placeholder-white/20 outline-none transition-all duration-200 focus:border-[#4D9CFF] focus:bg-black/60 focus:ring-1 focus:ring-[#4D9CFF]/30"
                                        />
                                    </div>
                                </div>

                                {/* Password Field */}
                                <div>
                                    <div className="mb-1.5 flex items-center justify-between">
                                        <label
                                            htmlFor="password"
                                            className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/40"
                                            style={{ fontFamily: MONO }}
                                        >
                                            02 Password
                                        </label>

                                        <Link
                                            to="/forgot-password"
                                            className="text-[10px] text-[#4D9CFF]/80 no-underline transition-colors hover:text-[#4D9CFF] hover:underline"
                                            style={{ fontFamily: MONO }}
                                        >
                                            Forgot password?
                                        </Link>
                                    </div>

                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-white/30">
                                            <Lock size={15} strokeWidth={1.8} />
                                        </div>

                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                            autoComplete="current-password"
                                            placeholder="Enter your password"
                                            className="w-full border border-white/10 bg-[#141615]/80 py-2.5 pl-10 pr-10 text-sm text-[#F1EFE8] placeholder-white/20 outline-none transition-all duration-200 focus:border-[#4D9CFF] focus:bg-black/60 focus:ring-1 focus:ring-[#4D9CFF]/30"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((prev) => !prev)}
                                            aria-label={showPassword ? "Hide password" : "Show password"}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-white/30 transition-colors hover:text-white cursor-pointer"
                                        >
                                            {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                        </button>
                                    </div>
                                </div>

                                {/* Remember Me */}
                                <div className="pt-0.5">
                                    <label className="flex w-fit cursor-pointer select-none items-center gap-2 text-xs text-white/40 hover:text-white/60 transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="h-3.5 w-3.5 rounded border-white/20 bg-black/40 text-[#4D9CFF] accent-[#4D9CFF] cursor-pointer"
                                        />
                                        <span className="text-[11px]" style={{ fontFamily: MONO }}>
                                            Keep me signed in
                                        </span>
                                    </label>
                                </div>

                                {/* Sign In Button — EXACT HOME.JSX PRIMARY BUTTON STYLE */}
                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        disabled={submitting || googleSubmitting}
                                        className="
                                            group cursor-pointer relative isolate inline-flex h-13 w-full items-center justify-between
                                            overflow-hidden
                                            bg-[#F1EFE8] px-6
                                            text-sm font-semibold text-black
                                            [clip-path:polygon(0_0,100%_0,100%_78%,96%_100%,0_100%)]
                                            transition-all duration-300
                                            hover:shadow-[0_0_25px_rgba(241,239,232,0.15)]
                                            disabled:cursor-not-allowed disabled:opacity-50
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
                                                group-hover:scale-[25]
                                            "
                                        />

                                        <span className="relative z-10 font-bold text-black transition-colors duration-300 group-hover:text-white">
                                            {submitting ? "Signing In..." : "Sign In to Account"}
                                        </span>

                                        <span
                                            className="
                                                relative z-10
                                                flex h-6 w-6 items-center justify-center
                                                bg-[#4D9CFF] text-white text-xs font-bold
                                                transition-transform duration-300
                                                group-hover:translate-x-1
                                            "
                                        >
                                            {submitting ? (
                                                <span className="h-3 w-3 animate-spin rounded-full border border-white border-t-transparent" />
                                            ) : (
                                                "↗"
                                            )}
                                        </span>
                                    </button>
                                </div>
                            </form>

                            {/* Divider */}
                            <div className="relative z-10 my-4 flex items-center gap-3">
                                <div className="h-px flex-1 bg-white/10" />
                                <span
                                    className="text-[8px] uppercase tracking-[0.24em] text-white/30"
                                    style={{ fontFamily: MONO }}
                                >
                                    OR
                                </span>
                                <div className="h-px flex-1 bg-white/10" />
                            </div>

                            {/* Google Sign In Button — EXACT HOME.JSX SECONDARY BUTTON STYLE */}
                            <div className="relative z-10">
                                <button
                                    type="button"
                                    onClick={handleGoogleLogin}
                                    disabled={submitting || googleSubmitting}
                                    className="
                                        group cursor-pointer relative isolate inline-flex h-12 w-full items-center justify-center gap-3
                                        overflow-hidden
                                        bg-[#11110F] px-6
                                        text-xs font-semibold text-white/90
                                        border border-white/10
                                        [clip-path:polygon(0_0,100%_0,100%_78%,96%_100%,0_100%)]
                                        transition-all duration-300
                                        hover:border-white/25
                                        disabled:cursor-not-allowed disabled:opacity-50
                                    "
                                >
                                    {/* WHITE/CREAM LIQUID FILL */}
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
                                            group-hover:scale-[25]
                                        "
                                    />

                                    <span className="relative z-10 flex items-center gap-2.5 transition-colors duration-300 group-hover:text-black">
                                        {googleSubmitting ? (
                                            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                        ) : (
                                            <GoogleIcon />
                                        )}
                                        <span>{googleSubmitting ? "Connecting to Google..." : "Continue with Google"}</span>
                                    </span>
                                </button>
                            </div>

                            {/* Create Account Link */}
                            <div className="relative z-10 mt-5 text-center text-xs text-white/40">
                                Don't have an account?{" "}
                                <Link
                                    to="/signup"
                                    state={{ from: destination }}
                                    className="font-medium text-[#4D9CFF] no-underline transition-colors hover:text-white"
                                >
                                    Create account ↗
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* =====================================================
                BOTTOM MINIMAL FOOTER
            ====================================================== */}
            <footer className="relative z-20 border-t border-white/[.08] py-3.5 px-5 sm:px-8 lg:px-14 xl:px-20">
                <div className="mx-auto flex w-full items-center justify-between">
                    <p
                        className="text-[9px] uppercase tracking-[0.22em] text-white/25"
                        style={{ fontFamily: MONO }}
                    >
                        © 2026 AlgoForge
                    </p>

                    <p
                        className="hidden sm:block text-[9px] uppercase tracking-[0.22em] text-white/20"
                        style={{ fontFamily: MONO }}
                    >
                        LEARN · VISUALIZE · SOLVE
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default Login;
