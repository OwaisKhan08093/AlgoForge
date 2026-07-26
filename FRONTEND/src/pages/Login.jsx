import { useState } from "react";
import {
    Link,
    useLocation,
    useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DISPLAY = "'Outfit', sans-serif";
const MONO = "'JetBrains Mono', monospace";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();

    const { login, loading } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [showPassword, setShowPassword] =
        useState(false);

    const [rememberMe, setRememberMe] =
        useState(true);

    const [error, setError] = useState("");

    const [submitting, setSubmitting] =
        useState(false);

    // If user clicked Trees before login:
    // destination = "/trees"
    //
    // If user opened Login directly:
    // destination = "/"
    const destination =
        location.state?.from || "/";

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

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !formData.email.trim() ||
            !formData.password
        ) {
            setError(
                "Please enter your email and password."
            );

            return;
        }

        setError("");
        setSubmitting(true);

        try {
            // Uses your exact AuthContext function:
            // login(email, password)
            const data = await login(
                formData.email.trim(),
                formData.password
            );

            // Open originally clicked page
            if (data.user.role === "admin") {
                navigate("/admin/dashboard", {
                    replace: true,
                });
            } else {
                navigate(destination, {
                    replace: true,
                });
            }
        } catch (error) {
            console.error(
                "Login page error:",
                error
            );

            setError(
                error.message ||
                    "Unable to sign in. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#05070D] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-10 h-10 border-2 border-[#232B45] border-t-[#818CF8] rounded-full animate-spin mx-auto" />

                    <p
                        className="text-[#6B7383] text-xs mt-4"
                        style={{
                            fontFamily: MONO,
                        }}
                    >
                        checking_session...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div
            className="min-h-screen bg-[#05070D] text-[#EDEFF7] relative overflow-hidden"
            style={{
                fontFamily:
                    "'Inter', sans-serif",
            }}
        >
            {/* BACKGROUND */}

            <div className="fixed inset-0 pointer-events-none">
                <div
                    className="absolute inset-0 opacity-50"
                    style={{
                        backgroundImage:
                            "radial-gradient(#232B45 1px, transparent 1px)",
                        backgroundSize:
                            "28px 28px",
                        maskImage:
                            "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 85%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 85%)",
                    }}
                />

                <div
                    className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full opacity-20 blur-[100px]"
                    style={{
                        background: "#818CF8",
                    }}
                />

                <div
                    className="absolute -bottom-48 -right-32 w-[520px] h-[520px] rounded-full opacity-15 blur-[110px]"
                    style={{
                        background: "#FB7185",
                    }}
                />
            </div>

            <div className="relative z-10 min-h-screen grid lg:grid-cols-[1.05fr_0.95fr]">

                {/* LEFT DESKTOP SIDE */}

                <section className="hidden lg:flex relative border-r border-[#161B2E] p-10 xl:p-14 flex-col justify-between overflow-hidden">

                    {/* LOGO */}

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/")
                        }
                        className="flex items-center gap-3 w-fit bg-transparent border-0 cursor-pointer"
                    >
                        <div className="w-11 h-11 rounded-xl bg-[#818CF8] flex items-center justify-center">
                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#05070D"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />

                                <path d="M2 17l10 5 10-5" />

                                <path d="M2 12l10 5 10-5" />
                            </svg>
                        </div>

                        <div className="text-left">
                            <p
                                className="text-white font-semibold"
                                style={{
                                    fontFamily:
                                        DISPLAY,
                                }}
                            >
                                DSA Crash Course
                            </p>

                            <p
                                className="text-[#6B7383] text-[10px] mt-0.5"
                                style={{
                                    fontFamily:
                                        MONO,
                                }}
                            >
                                learn · visualize ·
                                practice
                            </p>
                        </div>
                    </button>

                    {/* LEFT CONTENT */}

                    <div className="max-w-xl">
                        <p
                            className="text-[#818CF8] text-xs mb-5"
                            style={{
                                fontFamily: MONO,
                            }}
                        >
                            <span className="text-[#3A4260]">
                                //{" "}
                            </span>

                            welcome back
                        </p>

                        <h1
                            className="text-[48px] xl:text-[58px] font-semibold leading-[1.06] tracking-tight"
                            style={{
                                fontFamily:
                                    DISPLAY,
                            }}
                        >
                            Continue your
                            <br />

                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(135deg, #818CF8, #A78BFA, #FB7185)",
                                }}
                            >
                                DSA journey
                            </span>
                        </h1>

                        <p className="text-[#8890A8] text-base leading-8 mt-6 max-w-lg">
                            Pick up exactly where you
                            left off. Explore visual
                            lessons, solve quizzes,
                            and keep building your
                            problem-solving skills.
                        </p>

                        <div className="grid grid-cols-3 gap-3 mt-10">
                            {[
                                [
                                    "25+",
                                    "topics",
                                ],

                                [
                                    "500+",
                                    "mcqs",
                                ],

                                [
                                    "10",
                                    "day plan",
                                ],
                            ].map(
                                ([
                                    number,
                                    label,
                                ]) => (
                                    <div
                                        key={
                                            label
                                        }
                                        className="bg-[#12172A]/70 border border-[#232B45] rounded-xl px-4 py-4"
                                    >
                                        <p
                                            className="text-[#EDEFF7] text-xl font-semibold"
                                            style={{
                                                fontFamily:
                                                    DISPLAY,
                                            }}
                                        >
                                            {
                                                number
                                            }
                                        </p>

                                        <p
                                            className="text-[#6B7383] text-[10px] mt-1"
                                            style={{
                                                fontFamily:
                                                    MONO,
                                            }}
                                        >
                                            {
                                                label
                                            }
                                        </p>
                                    </div>
                                )
                            )}
                        </div>
                    </div>

                    <p
                        className="text-[#3A4260] text-xs"
                        style={{
                            fontFamily: MONO,
                        }}
                    >
                        built for AKTU & GATE
                        students
                    </p>
                </section>

                {/* RIGHT SIDE */}

                <main className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">

                    <div className="w-full max-w-[460px]">

                        {/* MOBILE LOGO */}

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/")
                            }
                            className="lg:hidden flex items-center gap-2.5 mx-auto mb-8 bg-transparent border-0 cursor-pointer"
                        >
                            <div className="w-10 h-10 rounded-xl bg-[#818CF8] flex items-center justify-center">
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#05070D"
                                    strokeWidth="2.5"
                                >
                                    <path d="M12 2L2 7l10 5 10-5-10-5z" />

                                    <path d="M2 17l10 5 10-5" />

                                    <path d="M2 12l10 5 10-5" />
                                </svg>
                            </div>

                            <span
                                className="text-white font-semibold"
                                style={{
                                    fontFamily:
                                        DISPLAY,
                                }}
                            >
                                DSA Crash Course
                            </span>
                        </button>

                        {/* LOGIN CARD */}

                        <div className="bg-[#0D1222]/90 backdrop-blur-xl border border-[#232B45] rounded-2xl p-5 sm:p-8 shadow-2xl">

                            {/* HEADER */}

                            <div className="mb-7">
                                <p
                                    className="text-[#818CF8] text-[11px] mb-3"
                                    style={{
                                        fontFamily:
                                            MONO,
                                    }}
                                >
                                    sign_in()
                                </p>

                                <h2
                                    className="text-2xl sm:text-3xl font-semibold"
                                    style={{
                                        fontFamily:
                                            DISPLAY,
                                    }}
                                >
                                    Welcome back
                                </h2>

                                <p className="text-[#6B7383] text-sm mt-2">
                                    Enter your details
                                    to continue
                                    learning.
                                </p>
                            </div>

                            {/* ERROR */}

                            {error && (
                                <div className="mb-5 bg-[#FB7185]/10 border border-[#FB7185]/30 rounded-xl px-4 py-3 flex items-start gap-3">
                                    <svg
                                        className="shrink-0 mt-0.5"
                                        width="17"
                                        height="17"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="#FB7185"
                                        strokeWidth="2"
                                    >
                                        <circle
                                            cx="12"
                                            cy="12"
                                            r="10"
                                        />

                                        <path d="M12 8v4M12 16h.01" />
                                    </svg>

                                    <p className="text-[#FB7185] text-sm leading-5">
                                        {error}
                                    </p>
                                </div>
                            )}

                            {/* FORM */}

                            <form
                                onSubmit={
                                    handleSubmit
                                }
                                className="space-y-5"
                            >

                                {/* EMAIL */}

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-[#AAB1C5] text-xs font-medium mb-2"
                                        style={{
                                            fontFamily:
                                                MONO,
                                        }}
                                    >
                                        email
                                    </label>

                                    <div className="relative">
                                        <svg
                                            className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                                            width="18"
                                            height="18"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="#6B7383"
                                            strokeWidth="2"
                                        >
                                            <rect
                                                x="3"
                                                y="5"
                                                width="18"
                                                height="14"
                                                rx="2"
                                            />

                                            <path d="m3 7 9 6 9-6" />
                                        </svg>

                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            value={
                                                formData.email
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            required
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            className="w-full bg-[#080C16] border border-[#232B45] rounded-xl pl-11 pr-4 py-3.5
                                                       text-sm text-[#EDEFF7] placeholder:text-[#3A4260]
                                                       outline-none focus:border-[#818CF8] focus:ring-2 focus:ring-[#818CF8]/10 transition"
                                        />
                                    </div>
                                </div>

                                {/* PASSWORD */}

                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <label
                                            htmlFor="password"
                                            className="text-[#AAB1C5] text-xs font-medium"
                                            style={{
                                                fontFamily:
                                                    MONO,
                                            }}
                                        >
                                            password
                                        </label>

                                        <Link
                                            to="/forgot-password"
                                            className="text-[#818CF8] hover:text-[#A5B4FC] text-xs no-underline transition"
                                        >
                                            Forgot
                                            password?
                                        </Link>
                                    </div>

                                    <div className="relative">
                                        <svg
                                            className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                                            width="18"
                                            height="18"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="#6B7383"
                                            strokeWidth="2"
                                        >
                                            <rect
                                                x="5"
                                                y="11"
                                                width="14"
                                                height="10"
                                                rx="2"
                                            />

                                            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                        </svg>

                                        <input
                                            id="password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="password"
                                            value={
                                                formData.password
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            required
                                            autoComplete="current-password"
                                            placeholder="Enter your password"
                                            className="w-full bg-[#080C16] border border-[#232B45] rounded-xl pl-11 pr-12 py-3.5
                                                       text-sm text-[#EDEFF7] placeholder:text-[#3A4260]
                                                       outline-none focus:border-[#818CF8] focus:ring-2 focus:ring-[#818CF8]/10 transition"
                                        />

                                        {/* EYE BUTTON */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(
                                                    (
                                                        prev
                                                    ) =>
                                                        !prev
                                                )
                                            }
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            className="absolute right-2 top-1/2 -translate-y-1/2
                                                       w-10 h-10 flex items-center justify-center
                                                       text-[#8890A8] hover:text-[#A5B4FC]
                                                       hover:bg-[#171D33] rounded-lg
                                                       transition cursor-pointer"
                                        >
                                            {showPassword ? (
                                                <svg
                                                    width="20"
                                                    height="20"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="m3 3 18 18" />

                                                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />

                                                    <path d="M9.9 4.2A10.4 10.4 0 0 1 12 4c5 0 9 4 10 8a11.8 11.8 0 0 1-2 3.8" />

                                                    <path d="M6.6 6.6C4.7 7.8 3.3 9.7 2 12c1 4 5 8 10 8 1.6 0 3-.4 4.3-1" />
                                                </svg>
                                            ) : (
                                                <svg
                                                    width="20"
                                                    height="20"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />

                                                    <circle
                                                        cx="12"
                                                        cy="12"
                                                        r="3"
                                                    />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* REMEMBER ME */}

                                <label className="flex items-center gap-2.5 w-fit cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        checked={
                                            rememberMe
                                        }
                                        onChange={(
                                            e
                                        ) =>
                                            setRememberMe(
                                                e
                                                    .target
                                                    .checked
                                            )
                                        }
                                        className="w-4 h-4 accent-[#818CF8]"
                                    />

                                    <span className="text-[#6B7383] text-xs">
                                        Keep me signed
                                        in
                                    </span>
                                </label>

                                {/* SIGN IN BUTTON */}

                                <button
                                    type="submit"
                                    disabled={
                                        submitting
                                    }
                                    className="w-full text-[#080C16] font-semibold py-3.5 rounded-xl
                                               disabled:opacity-60 disabled:cursor-not-allowed
                                               transition-transform hover:scale-[1.01]
                                               active:scale-[0.99] cursor-pointer"
                                    style={{
                                        backgroundImage:
                                            "linear-gradient(135deg, #818CF8, #A78BFA)",
                                    }}
                                >
                                    {submitting ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="w-4 h-4 border-2 border-[#080C16]/30 border-t-[#080C16] rounded-full animate-spin" />

                                            Signing
                                            in...
                                        </span>
                                    ) : (
                                        "Sign In →"
                                    )}
                                </button>
                            </form>

                            {/* DIVIDER */}

                            <div className="flex items-center gap-3 my-6">
                                <div className="h-px flex-1 bg-[#232B45]" />

                                <span
                                    className="text-[#3A4260] text-[10px]"
                                    style={{
                                        fontFamily:
                                            MONO,
                                    }}
                                >
                                    new_here?
                                </span>

                                <div className="h-px flex-1 bg-[#232B45]" />
                            </div>

                            {/* SIGN UP LINK */}

                            <p className="text-center text-[#6B7383] text-sm">
                                Don't have an
                                account?{" "}

                                <Link
                                    to="/signup"
                                    state={{
                                        from: destination,
                                    }}
                                    className="text-[#A5B4FC] hover:text-white font-semibold no-underline transition"
                                >
                                    Create account
                                </Link>
                            </p>
                        </div>

                        {/* BACK HOME */}

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/")
                            }
                            className="flex items-center gap-2 mx-auto mt-6 text-[#6B7383] hover:text-[#A5B4FC] text-sm transition cursor-pointer"
                        >
                            ← Back to home
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Login;