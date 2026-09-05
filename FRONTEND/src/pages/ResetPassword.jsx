import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Lock, Eye, EyeOff, CheckCircle2, ArrowLeft } from "lucide-react";

const DISPLAY = "'Outfit', sans-serif";
const BODY = "'Inter', sans-serif";
const MONO = "'JetBrains Mono', monospace";

const API_URL =
    import.meta.env.VITE_API_URL
        ? `${import.meta.env.VITE_API_URL}/api`
        : `http://${window.location.hostname}:5000/api`;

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
   RESET PASSWORD PAGE
========================================================= */

function ResetPassword() {
    const navigate = useNavigate();
    const { token } = useParams();

    const [formData, setFormData] = useState({
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [submitting, setSubmitting] = useState(false);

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
            return {
                score: 0,
                label: "Enter a password",
                color: "#3A4260",
            };
        }

        if (score <= 1) {
            return {
                score: 1,
                label: "Weak",
                color: "#FB7185",
            };
        }

        if (score <= 3) {
            return {
                score: 3,
                label: "Good",
                color: "#FBBF24",
            };
        }

        return {
            score: 5,
            label: "Strong",
            color: "#34D399",
        };
    };

    const passwordStrength = getPasswordStrength();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.password) {
            setError("Please enter a new password.");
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
            const response = await fetch(
                `${API_URL}/auth/reset-password/${token}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        password: formData.password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to reset password.");
            }

            setSuccess(true);
        } catch (err) {
            setError(err.message || "Unable to reset password.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden bg-[#0a0a0a] text-[#F1EFE8] selection:bg-[#4D9CFF]/30 selection:text-white font-sans">
            {/* Inline CSS Utilities & Keyframes */}
            <style>{`
                .reset-grid {
                    background-image:
                        linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
                    background-size: 52px 52px;
                }

                .reset-glow-top {
                    position: absolute;
                    top: -120px;
                    right: 15%;
                    width: 580px;
                    height: 480px;
                    background: radial-gradient(circle, rgba(77, 156, 255, 0.12) 0%, transparent 70%);
                    filter: blur(80px);
                    pointer-events: none;
                }

                .reset-glow-bottom {
                    position: absolute;
                    bottom: -100px;
                    left: 10%;
                    width: 520px;
                    height: 420px;
                    background: radial-gradient(circle, rgba(117, 104, 255, 0.08) 0%, transparent 70%);
                    filter: blur(85px);
                    pointer-events: none;
                }

                .reset-card-reveal {
                    animation: resetFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
                }

                .reset-side-reveal {
                    animation: resetFadeUp 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.08s both;
                }

                @keyframes resetFadeUp {
                    from {
                        opacity: 0;
                        transform: translateY(18px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .reset-card-reveal,
                    .reset-side-reveal {
                        animation: none;
                    }
                }
            `}</style>

            {/* =====================================================
                BACKGROUND GRAPHICS
            ====================================================== */}
            <div className="pointer-events-none fixed inset-0 z-0">
                <div className="reset-grid absolute inset-0 opacity-70" />
                <div className="reset-glow-top" />
                <div className="reset-glow-bottom" />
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
                            SECURITY / 04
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
                MAIN CONTENT (SPLIT HERO + RESET CARD)
            ====================================================== */}
            <main className="relative z-10 mx-auto flex w-full flex-1 items-center px-5 sm:px-8 lg:px-14 xl:px-20 py-6 sm:py-8 lg:py-0">
                <div className="grid w-full items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] xl:grid-cols-[1.15fr_0.85fr] xl:gap-16 2xl:gap-24">
                    {/* =================================================
                        LEFT SHOWCASE (Desktop)
                    ================================================== */}
                    <div className="reset-side-reveal hidden flex-col justify-center lg:flex">
                        {/* Section Marker */}
                        <div
                            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-white/35"
                            style={{ fontFamily: MONO }}
                        >
                            <span className="h-px w-8 bg-white/30" />
                            PASSWORD SECURITY
                        </div>

                        {/* Title matching Home.jsx outline aesthetic */}
                        <h1
                            className="mt-5 text-[clamp(44px,5.2vw,74px)] font-semibold uppercase leading-[0.88] tracking-[-0.065em]"
                            style={{ fontFamily: DISPLAY }}
                        >
                            <span className="block text-[#F1EFE8]">Create.</span>
                            <span className="block text-[#F1EFE8]">Secure.</span>
                            <span
                                className="block text-transparent"
                                style={{
                                    WebkitTextStroke: "1px rgba(241,239,232,0.6)",
                                    textShadow: "0 0 28px rgba(241,239,232,0.04)",
                                }}
                            >
                                Restore.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/45 md:text-[15px]">
                            Choose a strong, unique password to safeguard your AlgoForge learning progress, roadmap milestones, and solved challenges.
                        </p>

                        {/* Feature Badges */}
                        <div className="mt-6 flex flex-wrap items-center gap-2">
                            <span
                                className="rounded-md border border-[#4D9CFF]/30 bg-[#4D9CFF]/10 px-2.5 py-1 text-[10px] font-semibold text-[#4D9CFF]"
                                style={{ fontFamily: MONO }}
                            >
                                256-BIT HASHED
                            </span>

                            <span
                                className="rounded-md border border-[#8BE35C]/30 bg-[#8BE35C]/10 px-2.5 py-1 text-[10px] font-semibold text-[#9AE866]"
                                style={{ fontFamily: MONO }}
                            >
                                INSTANT SYNC
                            </span>

                            <span
                                className="rounded-md border border-[#7568FF]/30 bg-[#7568FF]/10 px-2.5 py-1 text-[10px] font-semibold text-[#A78BFA]"
                                style={{ fontFamily: MONO }}
                            >
                                ALL SESSIONS PROTECTED
                            </span>
                        </div>

                        {/* Step Sequence Footnote */}
                        <div className="mt-8 border-t border-white/[.08] pt-5">
                            <div
                                className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-white/35"
                                style={{ fontFamily: MONO }}
                            >
                                <span className="font-semibold text-[#4D9CFF]">01</span> REQUEST LINK
                                <span className="text-white/20">→</span>
                                <span className="font-semibold text-[#4D9CFF]">02</span> VERIFY TOKEN
                                <span className="text-white/20">→</span>
                                <span className="font-semibold text-[#4D9CFF]">03</span> NEW CREDENTIALS
                            </div>
                        </div>
                    </div>

                    {/* =================================================
                        RIGHT / RESET PASSWORD CARD
                    ================================================== */}
                    <div className="reset-card-reveal mx-auto w-full max-w-[480px] xl:max-w-[500px]">
                        <div className="relative overflow-hidden border border-white/10 bg-[#0d0e0e] p-6 sm:p-8 xl:p-9 shadow-[0_25px_70px_rgba(0,0,0,0.55)] transition-all duration-500 hover:border-white/20">
                            {/* Card Ambient Glow Highlight */}
                            <div className="pointer-events-none absolute -top-24 left-1/2 h-36 w-64 -translate-x-1/2 rounded-full bg-[#4D9CFF]/10 blur-2xl" />

                            {!success ? (
                                <>
                                    {/* Top System Tag */}
                                    <div className="relative z-10 mb-5 flex items-center justify-between">
                                        <div
                                            className="flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-[#4D9CFF]"
                                            style={{ fontFamily: MONO }}
                                        >
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#4D9CFF]" />
                                            PASSWORD RESET
                                        </div>

                                        <span
                                            className="text-[8px] uppercase tracking-[0.22em] text-white/30"
                                            style={{ fontFamily: MONO }}
                                        >
                                            AUTH / 04
                                        </span>
                                    </div>

                                    {/* Header */}
                                    <div className="relative z-10 mb-6">
                                        <h2
                                            className="text-3xl sm:text-4xl font-semibold uppercase leading-[0.9] tracking-[-0.045em] text-[#F1EFE8]"
                                            style={{ fontFamily: DISPLAY }}
                                        >
                                            New <span className="text-[#4D9CFF]">Password</span>
                                        </h2>

                                        <p className="mt-2 text-xs sm:text-sm text-white/40 leading-relaxed">
                                            Choose a strong password that you haven't used before.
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

                                    {/* Form */}
                                    <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                                        {/* New Password */}
                                        <div>
                                            <label
                                                htmlFor="password"
                                                className="mb-1.5 block text-[9px] font-medium uppercase tracking-[0.2em] text-white/40"
                                                style={{ fontFamily: MONO }}
                                            >
                                                01 New Password
                                            </label>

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
                                                    autoComplete="new-password"
                                                    placeholder="Enter new password"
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

                                            {/* Password Strength Meter */}
                                            <div className="mt-2.5">
                                                <div className="flex gap-1.5">
                                                    {[1, 2, 3, 4, 5].map((level) => (
                                                        <div
                                                            key={level}
                                                            className="h-1 flex-1 rounded-full transition-all"
                                                            style={{
                                                                backgroundColor:
                                                                    level <= passwordStrength.score
                                                                        ? passwordStrength.color
                                                                        : "rgba(255, 255, 255, 0.1)",
                                                            }}
                                                        />
                                                    ))}
                                                </div>

                                                <div className="flex justify-between mt-1.5 gap-3">
                                                    <span className="text-white/30 text-[10px]">
                                                        Use 8+ characters, number & symbol
                                                    </span>

                                                    <span
                                                        className="text-[10px] font-medium"
                                                        style={{
                                                            color: passwordStrength.color,
                                                            fontFamily: MONO,
                                                        }}
                                                    >
                                                        {passwordStrength.label}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Confirm Password */}
                                        <div>
                                            <label
                                                htmlFor="confirmPassword"
                                                className="mb-1.5 block text-[9px] font-medium uppercase tracking-[0.2em] text-white/40"
                                                style={{ fontFamily: MONO }}
                                            >
                                                02 Confirm Password
                                            </label>

                                            <div className="relative">
                                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-white/30">
                                                    <Lock size={15} strokeWidth={1.8} />
                                                </div>

                                                <input
                                                    id="confirmPassword"
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    name="confirmPassword"
                                                    value={formData.confirmPassword}
                                                    onChange={handleChange}
                                                    required
                                                    autoComplete="new-password"
                                                    placeholder="Enter password again"
                                                    className="w-full border border-white/10 bg-[#141615]/80 py-2.5 pl-10 pr-10 text-sm text-[#F1EFE8] placeholder-white/20 outline-none transition-all duration-200 focus:border-[#4D9CFF] focus:bg-black/60 focus:ring-1 focus:ring-[#4D9CFF]/30"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                                                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-white/30 transition-colors hover:text-white cursor-pointer"
                                                >
                                                    {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                                </button>
                                            </div>

                                            {formData.confirmPassword && (
                                                <p
                                                    className="text-[10px] mt-1.5"
                                                    style={{
                                                        color:
                                                            formData.password === formData.confirmPassword
                                                                ? "#34D399"
                                                                : "#FB7185",
                                                        fontFamily: MONO,
                                                    }}
                                                >
                                                    {formData.password === formData.confirmPassword
                                                        ? "✓ Passwords match"
                                                        : "✕ Passwords do not match"}
                                                </p>
                                            )}
                                        </div>

                                        {/* Submit Button — SIGNATURE LIQUID FILL BUTTON */}
                                        <div className="pt-2">
                                            <button
                                                type="submit"
                                                disabled={submitting}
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

                                                <span className="relative z-10 font-bold transition-colors duration-300 group-hover:text-white">
                                                    {submitting ? "Updating Password..." : "Update Password"}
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
                                </>
                            ) : (
                                /* Success State */
                                <div className="relative z-10 py-2 text-center">
                                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8BE35C]/30 bg-[#8BE35C]/10 text-[#8BE35C]">
                                        <CheckCircle2 size={28} strokeWidth={2.2} />
                                    </div>

                                    <div
                                        className="mb-2 text-[9px] uppercase tracking-[0.24em] text-[#8BE35C]"
                                        style={{ fontFamily: MONO }}
                                    >
                                        CREDENTIALS_UPDATED / 01
                                    </div>

                                    <h2
                                        className="text-2xl sm:text-3xl font-semibold uppercase leading-tight tracking-[-0.04em] text-[#F1EFE8]"
                                        style={{ fontFamily: DISPLAY }}
                                    >
                                        Password <span className="text-[#8BE35C]">Updated</span>
                                    </h2>

                                    <p className="mt-2.5 text-xs sm:text-sm text-white/50 leading-relaxed">
                                        Your password has been reset successfully. You can now sign in with your new credentials.
                                    </p>

                                    <div className="mt-6">
                                        <button
                                            type="button"
                                            onClick={() => navigate("/login")}
                                            className="
                                                group cursor-pointer relative isolate inline-flex h-12 w-full items-center justify-between
                                                overflow-hidden
                                                bg-[#F1EFE8] px-6
                                                text-sm font-semibold text-black
                                                [clip-path:polygon(0_0,100%_0,100%_78%,96%_100%,0_100%)]
                                                transition-all duration-300
                                                hover:shadow-[0_0_25px_rgba(241,239,232,0.15)]
                                            "
                                        >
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
                                            <span className="relative z-10 font-bold transition-colors duration-300 group-hover:text-white">
                                                Proceed to Sign In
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
                                                ↗
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Divider */}
                            <div className="relative z-10 my-5 flex items-center gap-3">
                                <div className="h-px flex-1 bg-white/10" />
                                <span
                                    className="text-[8px] uppercase tracking-[0.24em] text-white/30"
                                    style={{ fontFamily: MONO }}
                                >
                                    BACK
                                </span>
                                <div className="h-px flex-1 bg-white/10" />
                            </div>

                            {/* Back to Sign In Link */}
                            <div className="relative z-10 text-center text-xs text-white/40">
                                Remember your password?{" "}
                                <Link
                                    to="/login"
                                    className="font-semibold text-[#4D9CFF] no-underline transition-colors hover:text-white"
                                >
                                    Back to Sign in ↗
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

export default ResetPassword;