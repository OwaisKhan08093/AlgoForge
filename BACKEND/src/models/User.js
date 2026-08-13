const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            minlength: 2,
            maxlength: 50,
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            minlength: 6,
            select: false,
        },

        authProvider: {
            type: String,
            enum: ["local", "google"],
            default: "local",
        },

        googleId: {
            type: String,
            unique: true,
            sparse: true,
        },

        role: {
            type: String,
            enum: ["student", "admin"],
            default: "student",
        },

        accountStatus: {
            type: String,
            enum: ["Active", "Blocked"],
            default: "Active",
        },

        lastLogin: {
            type: Date,
            default: null,
        },

        totalLogins: {
            type: Number,
            default: 0,
        },

        totalTimeSpent: {
            type: Number, // seconds
            default: 0,
        },

        currentSession: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "LoginHistory",
            default: null,
        },

        // Forgot Password
        resetPasswordToken: {
            type: String,
            select: false,
        },

        resetPasswordExpire: {
            type: Date,
            select: false,
        },
    },
    {
        timestamps: true,
    }
);

// HASH PASSWORD BEFORE SAVING

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    const salt = await bcrypt.genSalt(10);

    this.password = await bcrypt.hash(this.password, salt);
});

// COMPARE LOGIN PASSWORD

userSchema.methods.comparePassword = async function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

module.exports = User;
