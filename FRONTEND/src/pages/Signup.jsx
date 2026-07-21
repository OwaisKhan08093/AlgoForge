import { useState } from "react";
import {
    Link,
    useLocation,
    useNavigate,
} from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DISPLAY = "'Outfit', sans-serif";
const MONO = "'JetBrains Mono', monospace";

function Signup() {
    const navigate = useNavigate();
    const location = useLocation();

    const { register, login, loading } = useAuth();

    const destination = location.state?.from || "/";

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] =
        useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [error, setError] = useState("");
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

        const name = formData.name.trim();
        const email = formData.email.trim();

        if (
            !name ||
            !email ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            setError("Please fill in all fields.");
            return;
        }

        if (name.length < 2) {
            setError(
                "Please enter a valid name."
            );
            return;
        }

        if (formData.password.length < 6) {
            setError(
                "Password must be at least 6 characters."
            );
            return;
        }

        if (
            formData.password !==
            formData.confirmPassword
        ) {
            setError("Passwords do not match.");
            return;
        }

        setError("");
        setSubmitting(true);

        try {
            await register(
                name,
                email,
                formData.password
            );

            // Your current register() does not set the user
            // in AuthContext, so sign in immediately after signup.
            await login(
                email,
                formData.password
            );

            navigate(destination, {
                replace: true,
            });
        } catch (error) {
            console.error(
                "Signup page error:",
                error
            );

            setError(
                error.message ||
                    "Unable to create your account."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#05070D] flex items-center justify-center">
                <div className="text-center">
                    <div className="w-10 h-10 border-2 border-[#232B45] border-t-[#A78BFA] rounded-full animate-spin mx-auto" />

                    <p
                        className="text-[#6B7383] text-xs mt-4"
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
            className="min-h-screen bg-[#05070D] text-[#EDEFF7] relative overflow-hidden"
            style={{
                fontFamily: "'Inter', sans-serif",
            }}
        >
            {/* BACKGROUND */}

            <div className="fixed inset-0 pointer-events-none">
                <div
                    className="absolute inset-0 opacity-50"
                    style={{
                        backgroundImage:
                            "radial-gradient(#232B45 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
                        maskImage:
                            "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 85%)",
                        WebkitMaskImage:
                            "radial-gradient(ellipse 80% 70% at 50% 30%, black 20%, transparent 85%)",
                    }}
                />

                <div
                    className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full opacity-20 blur-[100px]"
                    style={{
                        background: "#A78BFA",
                    }}
                />

                <div
                    className="absolute -bottom-48 -right-32 w-[520px] h-[520px] rounded-full opacity-15 blur-[110px]"
                    style={{
                        background: "#38BDF8",
                    }}
                />
            </div>

            <div className="relative z-10 min-h-screen grid lg:grid-cols-[1.05fr_0.95fr]">

                {/* LEFT DESKTOP SIDE */}

                <section className="hidden lg:flex relative border-r border-[#161B2E] p-10 xl:p-14 flex-col justify-between overflow-hidden">

                    {/* LOGO */}

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="flex items-center gap-3 w-fit bg-transparent border-0 cursor-pointer"
                    >
                        <div className="w-11 h-11 rounded-xl bg-[#A78BFA] flex items-center justify-center">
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
                                    fontFamily: DISPLAY,
                                }}
                            >
                                DSA Crash Course
                            </p>

                            <p
                                className="text-[#6B7383] text-[10px] mt-0.5"
                                style={{
                                    fontFamily: MONO,
                                }}
                            >
                                learn · visualize · practice
                            </p>
                        </div>
                    </button>

                    {/* CONTENT */}

                    <div className="max-w-xl">
                        <p
                            className="text-[#A78BFA] text-xs mb-5"
                            style={{
                                fontFamily: MONO,
                            }}
                        >
                            <span className="text-[#3A4260]">
                                //{" "}
                            </span>
                            create your account
                        </p>

                        <h1
                            className="text-[48px] xl:text-[58px] font-semibold leading-[1.06] tracking-tight"
                            style={{
                                fontFamily: DISPLAY,
                            }}
                        >
                            Start learning
                            <br />

                            <span
                                className="bg-clip-text text-transparent"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(135deg, #818CF8, #A78BFA, #38BDF8)",
                                }}
                            >
                                DSA visually
                            </span>
                        </h1>

                        <p className="text-[#8890A8] text-base leading-8 mt-6 max-w-lg">
                            Create your account and unlock visual
                            lessons, interactive algorithms, quizzes,
                            and the complete 10-day learning roadmap.
                        </p>

                        <div className="space-y-3 mt-10">
                            {[
                                "Interactive DSA visualizers",
                                "Topic-wise quizzes and practice",
                                "Complete learning roadmap",
                            ].map((item, index) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-3"
                                >
                                    <div className="w-7 h-7 rounded-lg bg-[#34D399]/10 border border-[#34D399]/20 flex items-center justify-center shrink-0">
                                        <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="#34D399"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="m5 12 4 4L19 6" />
                                        </svg>
                                    </div>

                                    <span className="text-[#AAB1C5] text-sm">
                                        {item}
                                    </span>

                                    <span
                                        className="text-[#3A4260] text-[10px] ml-auto"
                                        style={{
                                            fontFamily: MONO,
                                        }}
                                    >
                                        0{index + 1}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <p
                        className="text-[#3A4260] text-xs"
                        style={{ fontFamily: MONO }}
                    >
                        free to start · built for students
                    </p>
                </section>

                {/* RIGHT SIDE */}

                <main className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
                    <div className="w-full max-w-[480px]">

                        {/* MOBILE LOGO */}

                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="lg:hidden flex items-center gap-2.5 mx-auto mb-7 bg-transparent border-0 cursor-pointer"
                        >
                            <div className="w-10 h-10 rounded-xl bg-[#A78BFA] flex items-center justify-center">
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
                                    fontFamily: DISPLAY,
                                }}
                            >
                                DSA Crash Course
                            </span>
                        </button>

                        {/* SIGNUP CARD */}

                        <div className="bg-[#0D1222]/90 backdrop-blur-xl border border-[#232B45] rounded-2xl p-5 sm:p-8 shadow-2xl">

                            <div className="mb-6">
                                <p
                                    className="text-[#A78BFA] text-[11px] mb-3"
                                    style={{
                                        fontFamily: MONO,
                                    }}
                                >
                                    create_account()
                                </p>

                                <h2
                                    className="text-2xl sm:text-3xl font-semibold"
                                    style={{
                                        fontFamily: DISPLAY,
                                    }}
                                >
                                    Join the journey
                                </h2>

                                <p className="text-[#6B7383] text-sm mt-2">
                                    Create your account and start learning.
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

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-4"
                            >
                                {/* NAME */}

                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-[#AAB1C5] text-xs font-medium mb-2"
                                        style={{
                                            fontFamily: MONO,
                                        }}
                                    >
                                        full_name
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
                                            <circle
                                                cx="12"
                                                cy="8"
                                                r="4"
                                            />
                                            <path d="M4 21a8 8 0 0 1 16 0" />
                                        </svg>

                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            autoComplete="name"
                                            placeholder="Your full name"
                                            className="w-full bg-[#080C16] border border-[#232B45] rounded-xl pl-11 pr-4 py-3.5
                                                       text-sm text-[#EDEFF7] placeholder:text-[#3A4260]
                                                       outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/10 transition"
                                        />
                                    </div>
                                </div>

                                {/* EMAIL */}

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-[#AAB1C5] text-xs font-medium mb-2"
                                        style={{
                                            fontFamily: MONO,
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
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            className="w-full bg-[#080C16] border border-[#232B45] rounded-xl pl-11 pr-4 py-3.5
                                                       text-sm text-[#EDEFF7] placeholder:text-[#3A4260]
                                                       outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/10 transition"
                                        />
                                    </div>
                                </div>

                                {/* PASSWORD */}

                                <div>
                                    <label
                                        htmlFor="password"
                                        className="block text-[#AAB1C5] text-xs font-medium mb-2"
                                        style={{
                                            fontFamily: MONO,
                                        }}
                                    >
                                        password
                                    </label>

                                    <div className="relative">
                                        <input
                                            id="password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                            autoComplete="new-password"
                                            placeholder="Minimum 6 characters"
                                            className="w-full bg-[#080C16] border border-[#232B45] rounded-xl px-4 pr-12 py-3.5
                                                       text-sm text-[#EDEFF7] placeholder:text-[#3A4260]
                                                       outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/10 transition"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(
                                                    (prev) => !prev
                                                )
                                            }
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10
                                                       flex items-center justify-center text-[#8890A8]
                                                       hover:text-[#A5B4FC] hover:bg-[#171D33]
                                                       rounded-lg transition cursor-pointer"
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

                                    {/* PASSWORD STRENGTH */}

                                    <div className="mt-2.5">
                                        <div className="flex gap-1.5">
                                            {[1, 2, 3, 4, 5].map(
                                                (level) => (
                                                    <div
                                                        key={level}
                                                        className="h-1 flex-1 rounded-full transition-all"
                                                        style={{
                                                            backgroundColor:
                                                                level <=
                                                                passwordStrength.score
                                                                    ? passwordStrength.color
                                                                    : "#232B45",
                                                        }}
                                                    />
                                                )
                                            )}
                                        </div>

                                        <div className="flex justify-between mt-1.5">
                                            <span className="text-[#4E566E] text-[10px]">
                                                Use 8+ characters, a number,
                                                and a symbol
                                            </span>

                                            <span
                                                className="text-[10px] font-medium"
                                                style={{
                                                    color:
                                                        passwordStrength.color,
                                                    fontFamily: MONO,
                                                }}
                                            >
                                                {passwordStrength.label}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* CONFIRM PASSWORD */}

                                <div>
                                    <label
                                        htmlFor="confirmPassword"
                                        className="block text-[#AAB1C5] text-xs font-medium mb-2"
                                        style={{
                                            fontFamily: MONO,
                                        }}
                                    >
                                        confirm_password
                                    </label>

                                    <div className="relative">
                                        <input
                                            id="confirmPassword"
                                            type={
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="confirmPassword"
                                            value={
                                                formData.confirmPassword
                                            }
                                            onChange={handleChange}
                                            required
                                            autoComplete="new-password"
                                            placeholder="Enter password again"
                                            className="w-full bg-[#080C16] border border-[#232B45] rounded-xl px-4 pr-12 py-3.5
                                                       text-sm text-[#EDEFF7] placeholder:text-[#3A4260]
                                                       outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/10 transition"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    (prev) => !prev
                                                )
                                            }
                                            aria-label={
                                                showConfirmPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10
                                                       flex items-center justify-center text-[#8890A8]
                                                       hover:text-[#A5B4FC] hover:bg-[#171D33]
                                                       rounded-lg transition cursor-pointer"
                                        >
                                            {showConfirmPassword ? (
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

                                    {formData.confirmPassword && (
                                        <p
                                            className="text-[10px] mt-1.5"
                                            style={{
                                                color:
                                                    formData.password ===
                                                    formData.confirmPassword
                                                        ? "#34D399"
                                                        : "#FB7185",
                                                fontFamily: MONO,
                                            }}
                                        >
                                            {formData.password ===
                                            formData.confirmPassword
                                                ? "✓ passwords match"
                                                : "✕ passwords do not match"}
                                        </p>
                                    )}
                                </div>

                                {/* SUBMIT */}

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full text-[#080C16] font-semibold py-3.5 rounded-xl
                                               disabled:opacity-60 disabled:cursor-not-allowed
                                               transition-transform hover:scale-[1.01]
                                               active:scale-[0.99] cursor-pointer"
                                    style={{
                                        backgroundImage:
                                            "linear-gradient(135deg, #A78BFA, #818CF8)",
                                    }}
                                >
                                    {submitting ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="w-4 h-4 border-2 border-[#080C16]/30 border-t-[#080C16] rounded-full animate-spin" />
                                            Creating account...
                                        </span>
                                    ) : (
                                        "Create Account →"
                                    )}
                                </button>
                            </form>

                            <div className="flex items-center gap-3 my-6">
                                <div className="h-px flex-1 bg-[#232B45]" />

                                <span
                                    className="text-[#3A4260] text-[10px]"
                                    style={{
                                        fontFamily: MONO,
                                    }}
                                >
                                    already_registered?
                                </span>

                                <div className="h-px flex-1 bg-[#232B45]" />
                            </div>

                            <p className="text-center text-[#6B7383] text-sm">
                                Already have an account?{" "}

                                <Link
                                    to="/login"
                                    state={{
                                        from: destination,
                                    }}
                                    className="text-[#A5B4FC] hover:text-white font-semibold no-underline transition"
                                >
                                    Sign in
                                </Link>
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate("/")}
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

export default Signup;