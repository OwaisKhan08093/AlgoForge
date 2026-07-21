const Progress = require("../models/Progress");

// ======================================================
// GET LOGGED-IN USER'S PROGRESS
// ======================================================

const getMyProgress = async (req, res) => {
    try {
        let progress = await Progress.findOne({
            user: req.user._id,
        });

        // First time user → automatically create progress
        if (!progress) {
            progress = await Progress.create({
                user: req.user._id,
            });
        }

        return res.status(200).json({
            success: true,
            progress,
        });
    } catch (error) {
        console.error("Get Progress Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching progress",
        });
    }
};

// ======================================================
// UPDATE CURRENT TOPIC
// ======================================================

const updateCurrentTopic = async (req, res) => {
    try {
        const { topic } = req.body;

        if (!topic) {
            return res.status(400).json({
                success: false,
                message: "Topic is required",
            });
        }

        const normalizedTopic = topic.trim().toLowerCase();

        const progress = await Progress.findOneAndUpdate(
            {
                user: req.user._id,
            },
            {
                $set: {
                    currentTopic: normalizedTopic,

                    lastActivity: normalizedTopic,
                },
            },
            {
                returnDocument: "after",
                upsert: true,
                setDefaultsOnInsert: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: "Current topic updated successfully",
            progress,
        });
    } catch (error) {
        console.error("Update Current Topic Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while updating current topic",
        });
    }
};

// ======================================================
// MARK TOPIC AS COMPLETED
// ======================================================

const completeTopic = async (req, res) => {
    try {
        const { topic } = req.body;

        if (!topic) {
            return res.status(400).json({
                success: false,
                message: "Topic is required",
            });
        }

        const normalizedTopic = topic.trim().toLowerCase();

        const progress = await Progress.findOneAndUpdate(
            {
                user: req.user._id,
            },
            {
                // Prevent duplicate topic names
                $addToSet: {
                    completedTopics: normalizedTopic,
                },

                $set: {
                    currentTopic: normalizedTopic,

                    lastActivity: normalizedTopic,
                },
            },
            {
                returnDocument: "after",
                upsert: true,
                setDefaultsOnInsert: true,
            }
        );

        return res.status(200).json({
            success: true,
            message: `${normalizedTopic} marked as completed`,
            progress,
        });
    } catch (error) {
        console.error("Complete Topic Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Server error while completing topic",
        });
    }
};

module.exports = {
    getMyProgress,
    updateCurrentTopic,
    completeTopic,
};
