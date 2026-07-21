const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Gemini's free/shared tier occasionally returns 503 "UNAVAILABLE" when the
// model is under high demand. This is transient — retrying after a short
// delay usually succeeds within a couple of attempts.
const MAX_RETRIES = 3;
const BASE_DELAY_MS = 1000; // 1s, 2s, 4s (exponential backoff)

const askGemini = async (message, topic = "General DSA", history = []) => {
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash";

    // Build a system-style instruction plus prior turns so Gemini has
    // context on the topic and the conversation so far.
    const systemInstruction = `You are a helpful Data Structures & Algorithms tutor. The current topic being studied is: "${topic}". Answer clearly, use markdown (bold, code blocks, tables) where useful, and keep explanations beginner-friendly unless asked for depth.`;

    // Map prior chat messages into Gemini's expected turn format.
    // Frontend roles are "user" | "assistant" — Gemini expects "user" | "model".
    const contents = [
        ...history
            .filter((m) => m && m.text)
            .map((m) => ({
                role: m.role === "assistant" ? "model" : "user",
                parts: [{ text: m.text }],
            })),
        { role: "user", parts: [{ text: message }] },
    ];

    let lastError;

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        try {
            console.log(
                `Using model: ${model} (attempt ${attempt + 1}/${MAX_RETRIES + 1})`
            );

            const response = await ai.models.generateContent({
                model,
                contents,
                config: {
                    systemInstruction,
                },
            });

            return response.text;
        } catch (error) {
            lastError = error;

            const status = error?.status || error?.response?.status;
            const isOverloaded = status === 503;

            console.error(
                `Gemini error on attempt ${attempt + 1}:`,
                error?.message || error
            );

            // Only retry on 503 (overloaded). Anything else (bad API key,
            // invalid request, etc.) should fail immediately — retrying
            // won't help and just wastes time.
            const isLastAttempt = attempt === MAX_RETRIES;
            if (!isOverloaded || isLastAttempt) {
                break;
            }

            const delay = BASE_DELAY_MS * Math.pow(2, attempt);
            console.log(`Model overloaded — retrying in ${delay}ms...`);
            await sleep(delay);
        }
    }

    console.error("FULL GEMINI ERROR (final):");
    console.dir(lastError, { depth: null });

    // Tag the error so the controller can tell "overloaded" apart from
    // other failures (bad key, invalid request, etc.) without re-parsing
    // the raw Gemini error shape.
    const status = lastError?.status || lastError?.response?.status;
    if (status === 503) {
        const overloadError = new Error("AI_OVERLOADED");
        overloadError.code = "AI_OVERLOADED";
        overloadError.cause = lastError;
        throw overloadError;
    }

    throw lastError;
};

module.exports = { askGemini };
