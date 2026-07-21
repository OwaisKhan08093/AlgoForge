import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const DISPLAY = "'Outfit', sans-serif";
const MONO = "'JetBrains Mono', monospace";

const API_URL = `http://${window.location.hostname}:5000/api`;

function ForgotPassword() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        setError("");
        setSubmitting(true);

        try {
            const response = await fetch(
                `${API_URL}/auth/forgot-password`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        email: email.trim(),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                        "Unable to send reset email."
                );
            }

            setSuccess(true);
        } catch (error) {
            setError(
                error.message ||
                    "Unable to send reset email."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div
            className="min-h-screen bg-[#05070D] text-[#EDEFF7] relative overflow-hidden flex items-center justify-center px-4 py-10"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            {/* BACKGROUND */}

            <div className="fixed inset-0 pointer-events-none">
                <div
                    className="absolute inset-0 opacity-50"
                    style={{
                        backgroundImage:
                            "radial-gradient(#232B45 1px, transparent 1px)",
                        backgroundSize: "28px 28px",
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
                        background: "#A78BFA",
                    }}
                />
            </div>

            <div className="relative z-10 w-full max-w-[460px]">
                {/* LOGO */}

                <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2.5 mx-auto mb-8 bg-transparent border-0 cursor-pointer"
                >
                    <div className="w-10 h-10 rounded-xl bg-[#818CF8] flex items-center justify-center">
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
                        style={{ fontFamily: DISPLAY }}
                    >
                        DSA Crash Course
                    </span>
                </button>

                {/* CARD */}

                <div className="bg-[#0D1222]/90 backdrop-blur-xl border border-[#232B45] rounded-2xl p-5 sm:p-8 shadow-2xl">
                    {!success ? (
                        <>
                            <div className="w-12 h-12 rounded-xl bg-[#818CF8]/10 border border-[#818CF8]/30 flex items-center justify-center mb-5">
                                <svg
                                    width="22"
                                    height="22"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="#A5B4FC"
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
                                className="text-[#818CF8] text-[11px] mb-3"
                                style={{ fontFamily: MONO }}
                            >
                                forgot_password()
                            </p>

                            <h1
                                className="text-2xl sm:text-3xl font-semibold"
                                style={{ fontFamily: DISPLAY }}
                            >
                                Reset your password
                            </h1>

                            <p className="text-[#6B7383] text-sm leading-6 mt-3 mb-7">
                                Enter the email address linked to your
                                account. We will send you a secure
                                password reset link.
                            </p>

                            {error && (
                                <div className="mb-5 bg-[#FB7185]/10 border border-[#FB7185]/30 rounded-xl px-4 py-3">
                                    <p className="text-[#FB7185] text-sm">
                                        {error}
                                    </p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <label
                                    htmlFor="email"
                                    className="block text-[#AAB1C5] text-xs font-medium mb-2"
                                    style={{ fontFamily: MONO }}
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
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);

                                            if (error) {
                                                setError("");
                                            }
                                        }}
                                        required
                                        autoComplete="email"
                                        placeholder="you@example.com"
                                        className="w-full bg-[#080C16] border border-[#232B45] rounded-xl pl-11 pr-4 py-3.5
                                                   text-sm text-[#EDEFF7] placeholder:text-[#3A4260]
                                                   outline-none focus:border-[#818CF8]
                                                   focus:ring-2 focus:ring-[#818CF8]/10 transition"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full mt-5 text-[#080C16] font-semibold py-3.5 rounded-xl
                                               disabled:opacity-60 disabled:cursor-not-allowed
                                               transition-transform hover:scale-[1.01]
                                               active:scale-[0.99] cursor-pointer"
                                    style={{
                                        backgroundImage:
                                            "linear-gradient(135deg, #818CF8, #A78BFA)",
                                    }}
                                >
                                    {submitting
                                        ? "Sending reset link..."
                                        : "Send Reset Link →"}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-3">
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
                                style={{ fontFamily: MONO }}
                            >
                                email_sent()
                            </p>

                            <h1
                                className="text-2xl sm:text-3xl font-semibold"
                                style={{ fontFamily: DISPLAY }}
                            >
                                Check your inbox
                            </h1>

                            <p className="text-[#8890A8] text-sm leading-6 mt-3">
                                If an account exists for
                                <span className="text-[#EDEFF7]">
                                    {" "}
                                    {email}
                                </span>
                                , we sent a password reset link.
                            </p>

                            <p className="text-[#6B7383] text-xs leading-5 mt-4">
                                The link expires in 15 minutes. Also
                                check your spam folder.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setSuccess(false);
                                    setError("");
                                }}
                                className="w-full mt-6 bg-[#171D33] border border-[#2A3352] text-[#EDEFF7]
                                           font-semibold py-3 rounded-xl hover:bg-[#1C2340]
                                           transition cursor-pointer"
                            >
                                Try another email
                            </button>
                        </div>
                    )}

                    <div className="h-px bg-[#232B45] my-6" />

                    <Link
                        to="/login"
                        className="flex items-center justify-center gap-2 text-[#A5B4FC] hover:text-white text-sm no-underline transition"
                    >
                        ← Back to Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;