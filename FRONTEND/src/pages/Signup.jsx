import { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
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
   SIGNUP PAGE
========================================================= */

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

    /* =========================================================
       INPUT HANDLER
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
       PASSWORD STRENGTH CALCULATION
    ========================================================= */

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

    /* =========================================================
       SIGNUP SUBMISSION
    ========================================================= */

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

            // Sign in immediately after signup
            await login(email, formData.password);

            navigate(destination, { replace: true });
        } catch (err) {
            console.error("Signup page error:", err);

            setError(err.message || "Unable to create your account.");
        } finally {
            setSubmitting(false);
        }
    };

    /* =========================================================
       GOOGLE SIGNUP
    ========================================================= */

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
        } catch (err) {
            console.error("Google signup error:", err);

            setError(err.message || "Unable to sign up with Google.");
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
                .signup-grid {
                    background-image:
                        linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
                    background-size: 56px 56px;
                    mask-image: linear-gradient(to bottom, black 0%, rgba(0,0,0,.6) 65%, transparent 100%);
                }

                /* ===============================================
                   AMBIENT GLOWS
                =============================================== */
                .signup-glow-top {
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

                .signup-glow-bottom {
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
                .signup-card-reveal {
                    animation: cardFadeUp 0.85s cubic-bezier(.76, 0, .24, 1) both;
                }

                .signup-side-reveal {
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
                    .signup-card-reveal,
                    .signup-side-reveal {
                        animation: none;
                    }
                }
            `}</style>

            {/* =====================================================
                BACKGROUND GRAPHICS
            ====================================================== */}
            <div className="pointer-events-none fixed inset-0 z-0">
                <div className="signup-grid absolute inset-0 opacity-70" />
                <div className="signup-glow-top" />
                <div className="signup-glow-bottom" />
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
                            AUTHENTICATION / 02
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
                MAIN CONTENT (SPLIT HERO + SIGNUP CARD)
            ====================================================== */}
            <main className="relative z-10 mx-auto flex w-full flex-1 items-center px-5 sm:px-8 lg:px-14 xl:px-20 py-6 sm:py-8 lg:py-0">
                <div className="grid w-full items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] xl:grid-cols-[1.15fr_0.85fr] xl:gap-16 2xl:gap-24">

                    {/* =================================================
                        LEFT SHOWCASE (Desktop)
                    ================================================== */}
                    <div className="signup-side-reveal hidden flex-col justify-center lg:flex">
                        {/* Section Marker */}
                        <div
                            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-white/35"
                            style={{ fontFamily: MONO }}
                        >
                            <span className="h-px w-8 bg-white/30" />
                            JOIN THE PLATFORM
                        </div>

                        {/* Title matching Home.jsx outline aesthetic */}
                        <h1
                            className="mt-5 text-[clamp(44px,5.2vw,74px)] font-semibold uppercase leading-[0.88] tracking-[-0.065em]"
                            style={{ fontFamily: DISPLAY }}
                        >
                            <span className="block text-[#F1EFE8]">Start.</span>
                            <span className="block text-[#F1EFE8]">Practice.</span>
                            <span
                                className="block text-transparent"
                                style={{
                                    WebkitTextStroke: "1px rgba(241,239,232,0.6)",
                                    textShadow: "0 0 28px rgba(241,239,232,0.04)",
                                }}
                            >
                                Master.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/45 md:text-[15px]">
                            Create your free student account for full access to 20+ topic deep-dives, interactive visualizers, curated problem sets, and GATE mock tests.
                        </p>

                        {/* Complexity & Topic Badges */}
                        <div className="mt-6 flex flex-wrap items-center gap-2">
                            <span
                                className="rounded-md border border-[#4D9CFF]/30 bg-[#4D9CFF]/10 px-2.5 py-1 text-[10px] font-semibold text-[#4D9CFF]"
                                style={{ fontFamily: MONO }}
                            >
                                FULL ACCESS
                            </span>

                            <span
                                className="rounded-md border border-[#8BE35C]/30 bg-[#8BE35C]/10 px-2.5 py-1 text-[10px] font-semibold text-[#9AE866]"
                                style={{ fontFamily: MONO }}
                            >
                                PROGRESS SYNC
                            </span>

                            <span
                                className="rounded-md border border-[#7568FF]/30 bg-[#7568FF]/10 px-2.5 py-1 text-[10px] font-semibold text-[#A78BFA]"
                                style={{ fontFamily: MONO }}
                            >
                                LEETCODE ROADMAP
                            </span>

                            <span
                                className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-white/60"
                                style={{ fontFamily: MONO }}
                            >
                                QUIZ ENGINE
                            </span>
                        </div>

                        {/* Step Sequence Footnote */}
                        <div className="mt-8 border-t border-white/[.08] pt-5">
                            <div
                                className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/35"
                                style={{ fontFamily: MONO }}
                            >
                                <span className="font-semibold text-[#4D9CFF]">01</span> REGISTER
                                <span className="text-white/20">→</span>
                                <span className="font-semibold text-[#4D9CFF]">02</span> EXPLORE
                                <span className="text-white/20">→</span>
                                <span className="font-semibold text-[#4D9CFF]">03</span> CRACK IT
                            </div>
                        </div>
                    </div>

                    {/* =================================================
                        RIGHT / SIGNUP CARD (Home.jsx Card Aesthetic)
                    ================================================== */}
                    <div className="signup-card-reveal mx-auto w-full max-w-[480px] xl:max-w-[500px]">
                        <div className="relative overflow-hidden border border-white/10 bg-[#0d0e0e] p-6 sm:p-7 xl:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.55)] transition-all duration-500 hover:border-white/20">

                            {/* Card Ambient Glow Highlight */}
                            <div className="pointer-events-none absolute -top-24 left-1/2 h-36 w-64 -translate-x-1/2 rounded-full bg-[#4D9CFF]/10 blur-2xl" />

                            {/* Top System Tag */}
                            <div className="relative z-10 mb-4 flex items-center justify-between">
                                <div
                                    className="flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-[#4D9CFF]"
                                    style={{ fontFamily: MONO }}
                                >
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#4D9CFF]" />
                                    NEW ACCOUNT
                                </div>

                                <span
                                    className="text-[8px] uppercase tracking-[0.22em] text-white/30"
                                    style={{ fontFamily: MONO }}
                                >
                                    AUTH / 02
                                </span>
                            </div>

                            {/* Header */}
                            <div className="relative z-10 mb-5">
                                <h2
                                    className="text-2xl sm:text-3xl font-semibold uppercase leading-[0.95] tracking-[-0.045em] text-[#F1EFE8]"
                                    style={{ fontFamily: DISPLAY }}
                                >
                                    Create <span className="text-[#4D9CFF]">Account</span>
                                </h2>

                                <p className="mt-1.5 text-xs sm:text-[13px] text-white/40 leading-relaxed">
                                    Join AlgoForge and start mastering algorithms.
                                </p>
                            </div>

                            {/* Error Banner */}
                            {error && (
                                <div className="relative z-10 mb-4 border border-[#FF6464]/30 bg-[#FF6464]/[0.08] p-2.5 text-xs text-red-200">
                                    <div className="flex items-start gap-2">
                                        <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6464]" />
                                        <p className="leading-relaxed">{error}</p>
                                    </div>
                                </div>
                            )}

                            {/* Signup Form */}
                            <form onSubmit={handleSubmit} className="relative z-10 space-y-3.5">
                                {/* Name Field */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-1 block text-[9px] font-medium uppercase tracking-[0.2em] text-white/40"
                                        style={{ fontFamily: MONO }}
                                    >
                                        01 Full Name
                                    </label>

                                    <div className="relative">
                                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-white/30">
                                            <User size={15} strokeWidth={1.8} />
                                        </div>

                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            autoComplete="name"
                                            placeholder="Your full name"
                                            className="w-full border border-white/10 bg-[#141615]/80 py-2 pl-10 pr-3.5 text-sm text-[#F1EFE8] placeholder-white/20 outline-none transition-all duration-200 focus:border-[#4D9CFF] focus:bg-black/60 focus:ring-1 focus:ring-[#4D9CFF]/30"
                                        />
                                    </div>
                                </div>

                                {/* Email Field */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1 block text-[9px] font-medium uppercase tracking-[0.2em] text-white/40"
                                        style={{ fontFamily: MONO }}
                                    >
                                        02 Email Address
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
                                            className="w-full border border-white/10 bg-[#141615]/80 py-2 pl-10 pr-3.5 text-sm text-[#F1EFE8] placeholder-white/20 outline-none transition-all duration-200 focus:border-[#4D9CFF] focus:bg-black/60 focus:ring-1 focus:ring-[#4D9CFF]/30"
                                        />
                                    </div>
                                </div>

                                {/* Password + Confirm Password in Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {/* Password */}
                                    <div>
                                        <label
                                            htmlFor="password"
                                            className="mb-1 block text-[9px] font-medium uppercase tracking-[0.2em] text-white/40"
                                            style={{ fontFamily: MONO }}
                                        >
                                            03 Password
                                        </label>

                                        <div className="relative">
                                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-white/30">
                                                <Lock size={14} strokeWidth={1.8} />
                                            </div>

                                            <input
                                                id="password"
                                                type={showPassword ? "text" : "password"}
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                                autoComplete="new-password"
                                                placeholder="6+ chars"
                                                className="w-full border border-white/10 bg-[#141615]/80 py-2 pl-9 pr-9 text-sm text-[#F1EFE8] placeholder-white/20 outline-none transition-all duration-200 focus:border-[#4D9CFF] focus:bg-black/60 focus:ring-1 focus:ring-[#4D9CFF]/30"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                aria-label={showPassword ? "Hide password" : "Show password"}
                                                className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-white/30 transition-colors hover:text-white cursor-pointer"
                                            >
                                                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Confirm Password */}
                                    <div>
                                        <label
                                            htmlFor="confirmPassword"
                                            className="mb-1 block text-[9px] font-medium uppercase tracking-[0.2em] text-white/40"
                                            style={{ fontFamily: MONO }}
                                        >
                                            04 Confirm
                                        </label>

                                        <div className="relative">
                                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-white/30">
                                                <Lock size={14} strokeWidth={1.8} />
                                            </div>

                                            <input
                                                id="confirmPassword"
                                                type={showConfirmPassword ? "text" : "password"}
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                required
                                                autoComplete="new-password"
                                                placeholder="Re-enter"
                                                className="w-full border border-white/10 bg-[#141615]/80 py-2 pl-9 pr-9 text-sm text-[#F1EFE8] placeholder-white/20 outline-none transition-all duration-200 focus:border-[#4D9CFF] focus:bg-black/60 focus:ring-1 focus:ring-[#4D9CFF]/30"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                                className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-white/30 transition-colors hover:text-white cursor-pointer"
                                            >
                                                {showConfirmPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Password Strength & Match Bar */}
                                <div className="pt-0.5">
                                    <div className="flex gap-1.5">
                                        {[1, 2, 3, 4, 5].map((level) => (
                                            <div
                                                key={level}
                                                className="h-1 flex-1 rounded-full transition-all duration-300"
                                                style={{
                                                    backgroundColor:
                                                        level <= passwordStrength.score
                                                            ? passwordStrength.color
                                                            : "rgba(255,255,255,0.08)",
                                                }}
                                            />
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between mt-1.5">
                                        <span
                                            className="text-[10px]"
                                            style={{
                                                fontFamily: MONO,
                                                color:
                                                    formData.confirmPassword.length > 0
                                                        ? formData.password === formData.confirmPassword
                                                            ? "#8BE35C"
                                                            : "#FF6464"
                                                        : "rgba(255,255,255,0.35)",
                                            }}
                                        >
                                            {formData.confirmPassword.length > 0
                                                ? formData.password === formData.confirmPassword
                                                    ? "✓ Passwords match"
                                                    : "✕ Passwords do not match"
                                                : "Min 6+ chars required"}
                                        </span>

                                        <span
                                            className="text-[10px] font-medium"
                                            style={{ color: passwordStrength.color, fontFamily: MONO }}
                                        >
                                            {passwordStrength.label}
                                        </span>
                                    </div>
                                </div>

                                {/* Sign Up Button — EXACT HOME.JSX PRIMARY BUTTON STYLE */}
                                <div className="pt-1.5">
                                    <button
                                        type="submit"
                                        disabled={submitting || googleSubmitting}
                                        className="
                                            group cursor-pointer relative isolate inline-flex h-12 w-full items-center justify-between
                                            overflow-hidden
                                            bg-[#F1EFE8] px-5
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
                                            {submitting ? "Creating Account..." : "Create Account"}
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
                            <div className="relative z-10 my-3 flex items-center gap-3">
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
                                    onClick={handleGoogleSignup}
                                    disabled={submitting || googleSubmitting}
                                    className="
                                        group cursor-pointer relative isolate inline-flex h-11 w-full items-center justify-center gap-3
                                        overflow-hidden
                                        bg-[#11110F] px-5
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

                            {/* Sign In Link */}
                            <div className="relative z-10 mt-4 text-center text-xs text-white/40">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    state={{ from: destination }}
                                    className="font-medium text-[#4D9CFF] no-underline transition-colors hover:text-white"
                                >
                                    Sign in ↗
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* =====================================================
                BOTTOM MINIMAL FOOTER
            ====================================================== */}
            <footer className="relative z-20 border-t border-white/[.08] py-3 px-5 sm:px-8 lg:px-14 xl:px-20">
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

export default Signup;