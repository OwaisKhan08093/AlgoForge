import { useState } from "react";
import {
    Link,
    useNavigate,
    useParams,
} from "react-router-dom";

const DISPLAY = "'Outfit', sans-serif";
const MONO = "'JetBrains Mono', monospace";

const API_URL =
    `http://${window.location.hostname}:5000/api`;

function ResetPassword() {
    const navigate = useNavigate();
    const { token } = useParams();

    const [formData, setFormData] = useState({
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] =
        useState(false);

    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [submitting, setSubmitting] =
        useState(false);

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

    const passwordStrength =
        getPasswordStrength();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.password) {
            setError(
                "Please enter a new password."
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
            const response = await fetch(
                `${API_URL}/auth/reset-password/${token}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type":
                            "application/json",
                    },
                    body: JSON.stringify({
                        password:
                            formData.password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                        "Unable to reset password."
                );
            }

            setSuccess(true);
        } catch (error) {
            setError(
                error.message ||
                    "Unable to reset password."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div
            className="min-h-screen bg-[#05070D] text-[#EDEFF7] relative overflow-hidden flex items-center justify-center px-4 py-10"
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
                        background: "#34D399",
                    }}
                />
            </div>

            <div className="relative z-10 w-full max-w-[480px]">

                {/* LOGO */}

                <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2.5 mx-auto mb-8 bg-transparent border-0 cursor-pointer"
                >
                    <div className="w-10 h-10 rounded-xl bg-[#A78BFA] flex items-center justify-center">
                        <svg
                            width="20"
                            height="20"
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

                    <span
                        className="text-white font-semibold"
                        style={{
                            fontFamily: DISPLAY,
                        }}
                    >
                        DSA Crash Course
                    </span>
                </button>

                {/* CARD */}

                <div className="bg-[#0D1222]/90 backdrop-blur-xl border border-[#232B45] rounded-2xl p-5 sm:p-8 shadow-2xl">

                    {!success ? (
                        <>
                            <div className="w-12 h-12 rounded-xl bg-[#A78BFA]/10 border border-[#A78BFA]/30 flex items-center justify-center mb-5">
                                <svg
                                    width="23"
                                    height="23"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#C4B5FD"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <rect
                                        x="3"
                                        y="11"
                                        width="18"
                                        height="10"
                                        rx="2"
                                    />

                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />

                                    <path d="M12 15v2" />
                                </svg>
                            </div>

                            <p
                                className="text-[#A78BFA] text-[11px] mb-3"
                                style={{
                                    fontFamily: MONO,
                                }}
                            >
                                reset_password()
                            </p>

                            <h1
                                className="text-2xl sm:text-3xl font-semibold"
                                style={{
                                    fontFamily:
                                        DISPLAY,
                                }}
                            >
                                Create new password
                            </h1>

                            <p className="text-[#6B7383] text-sm leading-6 mt-3 mb-7">
                                Choose a strong password
                                that you have not used
                                before.
                            </p>

                            {error && (
                                <div className="mb-5 bg-[#FB7185]/10 border border-[#FB7185]/30 rounded-xl px-4 py-3">
                                    <p className="text-[#FB7185] text-sm">
                                        {error}
                                    </p>
                                </div>
                            )}

                            <form
                                onSubmit={
                                    handleSubmit
                                }
                                className="space-y-5"
                            >
                                {/* NEW PASSWORD */}

                                <div>
                                    <label
                                        htmlFor="password"
                                        className="block text-[#AAB1C5] text-xs font-medium mb-2"
                                        style={{
                                            fontFamily:
                                                MONO,
                                        }}
                                    >
                                        new_password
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
                                            value={
                                                formData.password
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            required
                                            autoComplete="new-password"
                                            placeholder="Enter new password"
                                            className="w-full bg-[#080C16] border border-[#232B45] rounded-xl px-4 pr-12 py-3.5
                                                       text-sm text-[#EDEFF7] placeholder:text-[#3A4260]
                                                       outline-none focus:border-[#A78BFA]
                                                       focus:ring-2 focus:ring-[#A78BFA]/10 transition"
                                        />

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
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10
                                                       flex items-center justify-center text-[#8890A8]
                                                       hover:text-[#C4B5FD] hover:bg-[#171D33]
                                                       rounded-lg transition cursor-pointer"
                                        >
                                            {showPassword
                                                ? "🙈"
                                                : "👁"}
                                        </button>
                                    </div>

                                    {/* STRENGTH */}

                                    <div className="mt-2.5">
                                        <div className="flex gap-1.5">
                                            {[
                                                1,
                                                2,
                                                3,
                                                4,
                                                5,
                                            ].map(
                                                (
                                                    level
                                                ) => (
                                                    <div
                                                        key={
                                                            level
                                                        }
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

                                        <div className="flex justify-between mt-1.5 gap-3">
                                            <span className="text-[#4E566E] text-[10px]">
                                                Use 8+
                                                characters,
                                                number &
                                                symbol
                                            </span>

                                            <span
                                                className="text-[10px] font-medium"
                                                style={{
                                                    color:
                                                        passwordStrength.color,
                                                    fontFamily:
                                                        MONO,
                                                }}
                                            >
                                                {
                                                    passwordStrength.label
                                                }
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
                                            fontFamily:
                                                MONO,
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
                                            onChange={
                                                handleChange
                                            }
                                            required
                                            autoComplete="new-password"
                                            placeholder="Enter password again"
                                            className="w-full bg-[#080C16] border border-[#232B45] rounded-xl px-4 pr-12 py-3.5
                                                       text-sm text-[#EDEFF7] placeholder:text-[#3A4260]
                                                       outline-none focus:border-[#A78BFA]
                                                       focus:ring-2 focus:ring-[#A78BFA]/10 transition"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    (
                                                        prev
                                                    ) =>
                                                        !prev
                                                )
                                            }
                                            className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10
                                                       flex items-center justify-center text-[#8890A8]
                                                       hover:text-[#C4B5FD] hover:bg-[#171D33]
                                                       rounded-lg transition cursor-pointer"
                                        >
                                            {showConfirmPassword
                                                ? "🙈"
                                                : "👁"}
                                        </button>
                                    </div>

                                    {formData.confirmPassword && (
                                        <p
                                            className="text-[10px] mt-2"
                                            style={{
                                                color:
                                                    formData.password ===
                                                    formData.confirmPassword
                                                        ? "#34D399"
                                                        : "#FB7185",

                                                fontFamily:
                                                    MONO,
                                            }}
                                        >
                                            {formData.password ===
                                            formData.confirmPassword
                                                ? "✓ passwords match"
                                                : "✕ passwords do not match"}
                                        </p>
                                    )}
                                </div>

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
                                            "linear-gradient(135deg, #A78BFA, #818CF8)",
                                    }}
                                >
                                    {submitting
                                        ? "Updating password..."
                                        : "Reset Password →"}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-4">
                            <div className="w-16 h-16 rounded-2xl bg-[#34D399]/10 border border-[#34D399]/30 flex items-center justify-center mx-auto mb-5">
                                <svg
                                    width="30"
                                    height="30"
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

                            <p
                                className="text-[#34D399] text-[11px] mb-3"
                                style={{
                                    fontFamily: MONO,
                                }}
                            >
                                password_updated()
                            </p>

                            <h1
                                className="text-2xl sm:text-3xl font-semibold"
                                style={{
                                    fontFamily:
                                        DISPLAY,
                                }}
                            >
                                Password changed
                            </h1>

                            <p className="text-[#8890A8] text-sm leading-6 mt-3">
                                Your password has been
                                reset successfully. You
                                can now sign in with your
                                new password.
                            </p>

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/login")
                                }
                                className="w-full mt-7 text-[#080C16] font-semibold py-3.5 rounded-xl
                                           transition-transform hover:scale-[1.01] cursor-pointer"
                                style={{
                                    backgroundImage:
                                        "linear-gradient(135deg, #34D399, #38BDF8)",
                                }}
                            >
                                Continue to Sign In →
                            </button>
                        </div>
                    )}

                    {!success && (
                        <>
                            <div className="h-px bg-[#232B45] my-6" />

                            <Link
                                to="/login"
                                className="flex items-center justify-center gap-2 text-[#A5B4FC]
                                           hover:text-white text-sm no-underline transition"
                            >
                                ← Back to Sign In
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ResetPassword;