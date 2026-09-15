const { askGemini } = require("../services/geminiService");

const chatWithAI = async (req, res) => {
    try {
        const { message, topic, history } = req.body;

        if (!message || message.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Message is required.",
            });
        }

        const reply = await askGemini(
            message,
            topic || "General DSA",
            history || []
        );

        return res.status(200).json({
            success: true,
            reply,
        });
    } catch (error) {
        console.error("AI Controller Error:", error);

        if (error.code === "AI_OVERLOADED" || error.status === 503) {
            return res.status(503).json({
                success: false,
                code: "AI_OVERLOADED",
                message:
                    "AI service is temporarily unavailable due to high demand. Please try again in a moment.",
            });
        }

        if (error.code === "AI_RATE_LIMITED" || error.status === 429) {
            return res.status(429).json({
                success: false,
                code: "AI_RATE_LIMITED",
                message:
                    "AI request limit reached. Please wait a moment before asking again.",
            });
        }

        if (error.code === "AI_AUTH_ERROR" || error.status === 401 || error.status === 403) {
            return res.status(403).json({
                success: false,
                code: "AI_AUTH_ERROR",
                message: "AI authentication or permission failed.",
            });
        }

        if (error.code === "AI_NOT_FOUND" || error.status === 404) {
            return res.status(404).json({
                success: false,
                code: "AI_NOT_FOUND",
                message: "AI model resource not found.",
            });
        }

        return res.status(500).json({
            success: false,
            code: "AI_SERVER_ERROR",
            message: "Failed to generate AI response.",
        });
    }
};

module.exports = {
    chatWithAI,
};
