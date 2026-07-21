const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const sendEmail = require("../utils/sendEmail");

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

        const existingUser = await User.findOne({
            email: normalizedEmail,
        });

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

        const user = await User.findOne({
            email: normalizedEmail,
        }).select("+password");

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

// ======================================================
// GET CURRENT USER
// ======================================================

const getMe = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,

            user: {
                id: req.user._id,
                name: req.user.name,
                email: req.user.email,
                role: req.user.role,
                createdAt: req.user.createdAt,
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

        const user = await User.findOne({
            email: normalizedEmail,
        });

        /*
            Security:
            We return the same response even when
            the email does not exist.

            This prevents people from checking which
            email addresses are registered.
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

        // Store only hashed token in MongoDB
        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordToken = hashedToken;

        // Token valid for 15 minutes
        user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

        await user.save({
            validateBeforeSave: false,
        });

        // Link sent to user's email
        const resetUrl =
            `${process.env.FRONTEND_URL}` + `/reset-password/${resetToken}`;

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

                            <p
                                style="
                                    color: #8890a8;
                                    line-height: 1.7;
                                "
                            >
                                We received a request to reset
                                your password. Click the button
                                below to create a new password.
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
                                This link expires in 15 minutes.
                                If you did not request a password
                                reset, you can ignore this email.
                            </p>
                        </div>
                    </div>
                `,
            });
        } catch (emailError) {
            // Remove reset token if email sending fails
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;

            await user.save({
                validateBeforeSave: false,
            });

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

        // Hash token from URL
        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        // Find user with matching non-expired token
        const user = await User.findOne({
            resetPasswordToken: hashedToken,

            resetPasswordExpire: {
                $gt: Date.now(),
            },
        }).select("+resetPasswordToken +resetPasswordExpire");

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Reset link is invalid or has expired",
            });
        }

        // Set new password
        user.password = password;

        // Remove reset token
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;

        /*
            Your existing User pre-save hook will
            automatically hash the new password.
        */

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

module.exports = {
    registerUser,
    loginUser,
    getMe,
    forgotPassword,
    resetPassword,
};
