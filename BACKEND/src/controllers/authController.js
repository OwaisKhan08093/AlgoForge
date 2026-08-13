const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const axios = require("axios");
const firebaseAdmin = require("../config/firebaseAdmin");
const { getAuth } = require("firebase-admin/auth");


const User = require("../models/User");
const sendEmail = require("../utils/sendEmail");
const LoginHistory = require("../models/LoginHistory");
const UAParser = require("ua-parser-js");


// ======================================================
// HELPER — GET REAL IP (fixes localhost + proxy issues)
// ======================================================

const getRealIP = (req) => {
    const forwarded = req.headers["x-forwarded-for"];
    const raw = forwarded
        ? forwarded.split(",")[0].trim()
        : req.socket?.remoteAddress || req.ip || "";

    // Remove IPv6-mapped IPv4 prefix (::ffff:192.168.x.x → 192.168.x.x)
    return raw.replace("::ffff:", "").trim();
};

// ======================================================
// GENERATE JWT TOKEN
// ======================================================

const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });
};

// ======================================================
// REGISTER USER
// ======================================================

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide name, email and password",
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password,
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error("Register Error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Server error while registering user",
        });
    }
};

// ======================================================
// LOGIN USER
// ======================================================

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({ email: normalizedEmail }).select(
            "+password"
        );

        if (user && user.accountStatus === "Blocked") {
            return res.status(403).json({
                success: false,
                message:
                    "Your account has been blocked. Please contact the administrator.",
            });
        }

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        const isPasswordCorrect = await user.comparePassword(password);

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // ── Get Real IP (handles proxy, localhost, IPv6) ──────────
        const ipAddress = getRealIP(req);
        console.log("Real IP:", ipAddress);
        console.log("Forwarded:", req.headers["x-forwarded-for"]);
        console.log("req.ip:", req.ip);

        // ── Parse Browser, OS, Device from User-Agent ─────────────
        const parser = new UAParser(req.headers["user-agent"]);

        const browser =
            [parser.getBrowser().name, parser.getBrowser().version]
                .filter(Boolean)
                .join(" ") || "Unknown";

        const operatingSystem =
            [parser.getOS().name, parser.getOS().version]
                .filter(Boolean)
                .join(" ") || "Unknown";

        const device = parser.getDevice().type || "Desktop";

        // ── Geo Location from IP ───────────────────────────────────
        let country = "Unknown";
        let city = "Unknown";

        try {
            const { data } = await axios.get(
                `https://ipinfo.io/${ipAddress}?token=${process.env.IPINFO_TOKEN}`
            );

            country = data.country || "Unknown";
            city = data.city || "Unknown";
        } catch (error) {
            console.error(
                "IPinfo Error:",
                error.response?.data || error.message
            );
        }

        // ── If user already has an open session, close it first ────
        // (handles tab-closed / no-logout situations)
        if (user.currentSession) {
            const prevSession = await LoginHistory.findById(
                user.currentSession
            );

            if (prevSession && prevSession.status === "Online") {
                const now = new Date();
                const duration = Math.floor(
                    (now - prevSession.loginTime) / 1000
                );

                await LoginHistory.findByIdAndUpdate(user.currentSession, {
                    status: "Offline",
                    logoutTime: now,
                    sessionDuration: duration,
                });

                // Add that session's duration to total time spent
                await User.findByIdAndUpdate(user._id, {
                    $inc: { totalTimeSpent: duration },
                });
            }
        }

        // ── Create new Login History record ────────────────────────
        const loginHistory = await LoginHistory.create({
            user: user._id,
            name: user.name,
            email: user.email,
            ipAddress,
            browser,
            operatingSystem,
            device,
            country,
            city,
            loginTime: new Date(),
            logoutTime: null,
            sessionDuration: 0,
            status: "Online",
        });

        // ── Update User stats ──────────────────────────────────────
        await User.findByIdAndUpdate(user._id, {
            $inc: { totalLogins: 1 },
            $set: {
                lastLogin: new Date(),
                currentSession: loginHistory._id,
            },
        });

        const token = generateToken(user._id);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error) {
        console.error("Login Error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Server error while logging in",
        });
    }
};



const googleLogin = async (req, res) => {
    try {
        const { idToken } = req.body;

        if (!idToken) {
            return res.status(400).json({
                success: false,
                message: "Google ID token is required.",
            });
        }

        // Verify Google/Firebase ID token
        const decodedToken = await getAuth().verifyIdToken(idToken);

        const email = decodedToken.email;
        const name =
            decodedToken.name ||
            decodedToken.email?.split("@")[0] ||
            "Google User";

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Google account email not available.",
            });
        }

        // Find existing user
        let user = await User.findOne({
            email: email.toLowerCase(),
        });

        // Create user if this is their first Google login
        if (!user) {
            user = await User.create({
                name,
                email: email.toLowerCase(),
                authProvider: "google",
                googleId: decodedToken.uid,
                role: "student",
                accountStatus: "Active",
                lastLogin: new Date(),
                totalLogins: 1,
            });
        } 
        else {
            if (user.authProvider === "local") {
                // Existing email/password account.
                // Allow Google login to link to the same account.
                user.authProvider = "google";
                user.googleId = decodedToken.uid;
            }
            // Blocked account check
            if (user.accountStatus === "Blocked") {
                return res.status(403).json({
                    success: false,
                    message:
                        "Your account has been blocked. Please contact the administrator.",
                });
            }

            user.lastLogin = new Date();
            user.totalLogins += 1;

            await user.save();
        }

        // Generate your existing JWT
        const token = generateToken(user._id);

        return res.status(200).json({
            success: true,
            message: "Google login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                accountStatus: user.accountStatus,
            },
        });
    } catch (error) {
        console.error("Google login error:", error);

        return res.status(401).json({
            success: false,
            message: "Google authentication failed.",
        });
    }
};

// ======================================================
// LOGOUT USER
// ======================================================

const logoutUser = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // ── Close the current open session ─────────────────────────
        if (user.currentSession) {
            const session = await LoginHistory.findById(user.currentSession);

            if (session && session.status === "Online") {
                const logoutTime = new Date();
                const sessionDuration = Math.floor(
                    (logoutTime - session.loginTime) / 1000 // seconds
                );

                // Mark session as closed
                await LoginHistory.findByIdAndUpdate(user.currentSession, {
                    status: "Offline",
                    logoutTime,
                    sessionDuration,
                });

                // Accumulate total time spent on site
                await User.findByIdAndUpdate(user._id, {
                    $inc: { totalTimeSpent: sessionDuration },
                    $set: { currentSession: null },
                });
            } else {
                // Session already closed — just clear the reference
                await User.findByIdAndUpdate(user._id, {
                    $set: { currentSession: null },
                });
            }
        }

        return res.status(200).json({
            success: true,
            message: "Logged out successfully",
        });
    } catch (error) {
        console.error("Logout Error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Server error while logging out",
        });
    }
};

// ======================================================
// GET CURRENT USER
// ======================================================

const getMe = async (req, res) => {
    try {
        // Re-fetch with updated stats (totalLogins, totalTimeSpent etc.)
        const user = await User.findById(req.user._id);

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                createdAt: user.createdAt,
                lastLogin: user.lastLogin,
                totalLogins: user.totalLogins,
                totalTimeSpent: user.totalTimeSpent, // seconds
            },
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error while fetching profile",
        });
    }
};

// ======================================================
// FORGOT PASSWORD
// ======================================================

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Please provide your email",
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail });

        /*
            Security: return the same response whether or not
            the email exists — prevents account enumeration.
        */
        if (!user) {
            return res.status(200).json({
                success: true,
                message:
                    "If an account exists with this email, a reset link has been sent.",
            });
        }

        // Create random reset token
        const resetToken = crypto.randomBytes(32).toString("hex");

        // Store only the hashed version in MongoDB
        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 minutes

        await user.save({ validateBeforeSave: false });

        const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

        try {
            await sendEmail({
                to: user.email,
                subject: "Reset your DSA Crash Course password",
                html: `
                    <div
                        style="
                            background: #05070d;
                            padding: 40px 20px;
                            font-family: Arial, sans-serif;
                        "
                    >
                        <div
                            style="
                                max-width: 560px;
                                margin: 0 auto;
                                background: #0d1222;
                                border: 1px solid #232b45;
                                border-radius: 16px;
                                padding: 32px;
                            "
                        >
                            <div
                                style="
                                    display: inline-block;
                                    background: #818cf8;
                                    color: #05070d;
                                    font-weight: bold;
                                    padding: 10px 14px;
                                    border-radius: 10px;
                                    margin-bottom: 24px;
                                "
                            >
                                DSA Crash Course
                            </div>

                            <h1
                                style="
                                    color: #edeff7;
                                    font-size: 26px;
                                    margin-bottom: 12px;
                                "
                            >
                                Reset your password
                            </h1>

                            <p style="color: #8890a8; line-height: 1.7;">
                                We received a request to reset your password.
                                Click the button below to create a new password.
                            </p>

                            <a
                                href="${resetUrl}"
                                style="
                                    display: inline-block;
                                    margin: 20px 0;
                                    padding: 14px 24px;
                                    background: #818cf8;
                                    color: #05070d;
                                    text-decoration: none;
                                    font-weight: bold;
                                    border-radius: 10px;
                                "
                            >
                                Reset Password
                            </a>

                            <p
                                style="
                                    color: #6b7383;
                                    font-size: 13px;
                                    line-height: 1.7;
                                "
                            >
                                This link expires in 15 minutes. If you did not
                                request a password reset, you can safely ignore
                                this email.
                            </p>
                        </div>
                    </div>
                `,
            });
        } catch (emailError) {
            // Clean up token if email fails
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save({ validateBeforeSave: false });

            console.error("Reset Email Error:", emailError.message);

            return res.status(500).json({
                success: false,
                message: "Unable to send reset email. Please try again.",
            });
        }

        return res.status(200).json({
            success: true,
            message:
                "If an account exists with this email, a reset link has been sent.",
        });
    } catch (error) {
        console.error("Forgot Password Error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Server error while requesting password reset",
        });
    }
};

// ======================================================
// RESET PASSWORD
// ======================================================

const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                success: false,
                message: "Please provide a new password",
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters",
            });
        }

        // Hash the token from the URL to compare with stored hash
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpire: { $gt: Date.now() },
        }).select("+resetPasswordToken +resetPasswordExpire");

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Reset link is invalid or has expired",
            });
        }

        // Set new password (pre-save hook will hash it)
        user.password = password;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password reset successfully. You can now sign in.",
        });
    } catch (error) {
        console.error("Reset Password Error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Server error while resetting password",
        });
    }
};


const logoutOnUnload = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        if (user.currentSession) {
            const session = await LoginHistory.findById(user.currentSession);
            
            if (session && session.status === "Online") {
                const logoutTime = new Date();
                const sessionDuration = Math.floor(
                    (logoutTime - session.loginTime) / 1000
                );

                await LoginHistory.findByIdAndUpdate(user.currentSession, {
                    status: "Offline",
                    logoutTime,
                    sessionDuration,
                });
                
                await User.findByIdAndUpdate(user._id, {
                    $inc: { totalTimeSpent: sessionDuration },
                    $set: { currentSession: null },
                });
            }
        }
        return res.status(200).json({
            success: true,
            message: "Session closed successfully",
        });
        
    } catch (error) {
        console.error("Unload Logout Error:", error.message);
        
        return res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
};



// ======================================================
// EXPORTS
// ======================================================

module.exports = {
    registerUser,
    loginUser,
    googleLogin,
    logoutUser,
    logoutOnUnload,
    getMe,
    forgotPassword,
    resetPassword,
};