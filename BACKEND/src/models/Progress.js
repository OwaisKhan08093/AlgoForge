const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
    {
        // Each progress document belongs to one user
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },

        // Topics completed by this user
        completedTopics: {
            type: [String],
            default: [],
        },

        // Topic the user was learning most recently
        currentTopic: {
            type: String,
            default: null,
        },

        // Last page/topic visited
        lastActivity: {
            type: String,
            default: null,
        },

        // Quiz results will be added properly later
        quizResults: {
            type: [
                {
                    topic: {
                        type: String,
                        required: true,
                    },

                    score: {
                        type: Number,
                        required: true,
                    },

                    totalQuestions: {
                        type: Number,
                        required: true,
                    },

                    percentage: {
                        type: Number,
                        required: true,
                    },

                    bestScore: {
                        type: Number,
                        required: true,
                    },

                    attempts: {
                        type: Number,
                        default: 1,
                    },

                    lastAttemptAt: {
                        type: Date,
                        default: Date.now,
                    },
                },
            ],
            default: [],
        },
    },
    {
        timestamps: true,
    }
);

const Progress = mongoose.model("Progress", progressSchema);

module.exports = Progress;
