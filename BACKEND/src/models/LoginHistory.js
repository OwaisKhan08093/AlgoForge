const mongoose = require("mongoose");

const loginHistorySchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true, // fast lookup by user
        },

        name: {
            type: String,
        },

        email: {
            type: String,
        },

        // ── Network ───────────────────────────────────────────────
        ipAddress: {
            type: String,
            default: "Unknown",
        },

        country: {
            type: String,
            default: "Unknown",
        },

        city: {
            type: String,
            default: "Unknown",
        },

        // ── Device / Client ───────────────────────────────────────
        browser: {
            type: String,
            default: "Unknown",
        },

        operatingSystem: {
            type: String,
            default: "Unknown",
        },

        device: {
            type: String,
            default: "Desktop",
        },

        // ── Session Timing ────────────────────────────────────────
        loginTime: {
            type: Date,
            default: Date.now,
          
        },

        logoutTime: {
            type: Date,
            default: null,
        },

        sessionDuration: {
            type: Number, // in seconds
            default: 0,
        },

        // ── Status ────────────────────────────────────────────────
        status: {
            type: String,
            enum: ["Online", "Offline"],
            default: "Online",
           
        },
    },
    {
        timestamps: true,
    }
);

// ── Indexes for admin dashboard queries ────────────────────────────

// Count today's logins fast
loginHistorySchema.index({ loginTime: -1 });

// Count online users fast
loginHistorySchema.index({ status: 1 });

// Get all sessions for one user fast
loginHistorySchema.index({ user: 1, loginTime: -1 });

// TTL index — auto-delete sessions older than 180 days
// Keeps Atlas storage lean forever
// Remove this if you want to keep all history
loginHistorySchema.index(
    { loginTime: 1 },
    { expireAfterSeconds: 180 * 24 * 60 * 60 }
);



module.exports = mongoose.model("LoginHistory", loginHistorySchema);
