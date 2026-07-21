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

        // Gemini was overloaded and retries were exhausted (see geminiService.js)
        if (error.code === "AI_OVERLOADED") {
            return res.status(503).json({
                success: false,
                code: "AI_OVERLOADED",
                message:
                    "The AI is currently busy handling a lot of requests. Please try again in a few seconds.",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to generate AI response.",
        });
    }
};

module.exports = {
    chatWithAI,
};
