import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ShieldCheck, CheckCircle2 } from "lucide-react";

const DISPLAY = "'Fraunces', serif";
const MONO = "'Cascadia Code', monospace";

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
            className="min-h-screen bg-[#0A0C10] text-[#E7E9EE] relative overflow-hidden flex items-center justify-center px-4 py-10"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,450;9..144,560&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Cascadia+Code:wght@400;500;600&display=swap"
            />

            {/* BACKGROUND — animated indigo mesh */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute w-[600px] h-[600px] rounded-full opacity-25 blur-[100px]"
                    style={{
                        background: "#6C5CE7",
                        top: "-10%",
                        left: "-10%",
                        animation: "meshFloat1 26s ease-in-out infinite alternate",
                    }}
                />
                <div
                    className="absolute w-[520px] h-[520px] rounded-full opacity-20 blur-[110px]"
                    style={{
                        background: "#8B7FF5",
                        top: "40%",
                        right: "-15%",
                        animation: "meshFloat2 32s ease-in-out infinite alternate",
                    }}
                />
                <div
                    className="absolute w-[480px] h-[480px] rounded-full opacity-15 blur-[100px]"
                    style={{
                        background: "#4338CA",
                        bottom: "-15%",
                        left: "20%",
                        animation: "meshFloat3 38s ease-in-out infinite alternate",
                    }}
                />
            </div>
            <style>{`
                @keyframes meshFloat1 {
                    0%   { transform: translate(0, 0) scale(1); }
                    100% { transform: translate(120px, 80px) scale(1.15); }
                }
                @keyframes meshFloat2 {
                    0%   { transform: translate(0, 0) scale(1); }
                    100% { transform: translate(-100px, 60px) scale(1.1); }
                }
                @keyframes meshFloat3 {
                    0%   { transform: translate(0, 0) scale(1); }
                    100% { transform: translate(80px, -70px) scale(1.2); }
                }
            `}</style>

            <div className="relative z-10 w-full max-w-[420px]">
                {/* LOGO */}

                <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2.5 mx-auto mb-8 bg-transparent border-0 cursor-pointer"
                >
                    <div className="w-9 h-9 rounded-md bg-[#6C5CE7] flex items-center justify-center">
                        <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#0A0C10"
                            strokeWidth="2.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="4 17 10 11 4 5" />
                            <line x1="12" y1="19" x2="20" y2="19" />
                        </svg>
                    </div>

                    <span
                        className="text-[#E7E9EE] font-medium"
                        style={{ fontFamily: DISPLAY }}
                    >
                        DSA Crash Course
                    </span>
                </button>

                {/* CARD */}

                <div className="bg-[#0D1015] border border-[#1F232B] rounded-xl p-6 sm:p-8">
                    {!success ? (
                        <>
                            <div className="w-12 h-12 rounded-xl bg-[#6C5CE7]/10 border border-[#6C5CE7]/30 flex items-center justify-center mb-5">
                                <ShieldCheck
                                    size={22}
                                    color="#6C5CE7"
                                    strokeWidth={2}
                                />
                            </div>

                            <p
                                className="text-[#6C5CE7] text-[11px] mb-3 tracking-wide"
                                style={{ fontFamily: MONO }}
                            >
                                forgot_password()
                            </p>

                            <h1
                                className="text-[26px] sm:text-[28px] font-medium"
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
                                <div className="mb-5 bg-[#E2726E]/[0.08] border border-[#E2726E]/25 rounded-lg px-4 py-3">
                                    <p className="text-[#E2726E] text-sm">
                                        {error}
                                    </p>
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <label
                                    htmlFor="email"
                                    className="block text-[#8B92A0] text-[11px] font-medium mb-2 tracking-wide"
                                    style={{ fontFamily: MONO }}
                                >
                                    EMAIL
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={16}
                                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#565D68] pointer-events-none"
                                    />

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
                                        className="w-full bg-[#0A0C10] border border-[#232830] rounded-lg pl-10 pr-4 py-3
                                                   text-sm text-[#E7E9EE] placeholder:text-[#3A4149]
                                                   outline-none focus:border-[#6C5CE7]
                                                   focus:shadow-[0_0_0_3px_rgba(232,163,61,0.15),0_0_16px_rgba(232,163,61,0.25)]
                                                   transition-all duration-300"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full mt-5 bg-[#6C5CE7] hover:bg-[#F2B65A] text-[#0A0C10] font-semibold py-3 rounded-lg
                                               disabled:opacity-50 disabled:cursor-not-allowed
                                               transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer
                                               shadow-[0_0_0_rgba(242,182,90,0)]
                                               hover:shadow-[0_0_28px_rgba(242,182,90,0.5),0_0_8px_rgba(242,182,90,0.65)]
                                               hover:-translate-y-0.5
                                               active:translate-y-0 active:shadow-[0_0_10px_rgba(242,182,90,0.3)]"
                                >
                                    {submitting
                                        ? "Sending reset link..."
                                        : "Send Reset Link →"}
                                </button>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-3">
                            <div className="w-16 h-16 rounded-2xl bg-[#6FCF97]/10 border border-[#6FCF97]/30 flex items-center justify-center mx-auto mb-5">
                                <CheckCircle2
                                    size={30}
                                    color="#6FCF97"
                                    strokeWidth={2.5}
                                />
                            </div>

                            <p
                                className="text-[#6FCF97] text-[11px] mb-3 tracking-wide"
                                style={{ fontFamily: MONO }}
                            >
                                email_sent()
                            </p>

                            <h1
                                className="text-[26px] sm:text-[28px] font-medium"
                                style={{ fontFamily: DISPLAY }}
                            >
                                Check your inbox
                            </h1>

                            <p className="text-[#8B92A0] text-sm leading-6 mt-3">
                                If an account exists for
                                <span className="text-[#E7E9EE]">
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
                                className="w-full mt-6 bg-[#12151C] border border-[#232830] text-[#E7E9EE]
                                           font-semibold py-3 rounded-lg hover:bg-[#161A21]
                                           transition-colors cursor-pointer"
                            >
                                Try another email
                            </button>
                        </div>
                    )}

                    <div className="h-px bg-[#1F232B] my-6" />

                    <Link
                        to="/login"
                        className="flex items-center justify-center gap-2 text-[#6C5CE7] hover:text-[#F2B65A] text-sm no-underline transition-colors"
                    >
                        ← Back to Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default ForgotPassword;