const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Quick retry configuration: at most 1 short retry (500ms) on 503 high demand
// instead of multiple long retries that stall the user interface.
const MAX_RETRIES = 1;
const RETRY_DELAY_MS = 500;

const is503Overloaded = (error) => {
    const status = error?.status || error?.response?.status || error?.statusCode;
    if (status === 503) return true;
    const msg = (error?.message || "").toLowerCase();
    return (
        msg.includes("503") ||
        msg.includes("unavailable") ||
        msg.includes("high demand") ||
        msg.includes("overloaded")
    );
};

const is429RateLimited = (error) => {
    const status = error?.status || error?.response?.status || error?.statusCode;
    if (status === 429) return true;
    const msg = (error?.message || "").toLowerCase();
    return (
        msg.includes("429") ||
        msg.includes("quota") ||
        msg.includes("resource_exhausted") ||
        msg.includes("rate limit")
    );
};

const is404NotFound = (error) => {
    const status = error?.status || error?.response?.status || error?.statusCode;
    if (status === 404) return true;
    const msg = (error?.message || "").toLowerCase();
    return msg.includes("404") || msg.includes("not found");
};

const isAuthError = (error) => {
    const status = error?.status || error?.response?.status || error?.statusCode;
    if (status === 401 || status === 403) return true;
    const msg = (error?.message || "").toLowerCase();
    return (
        msg.includes("unauthenticated") ||
        msg.includes("permission_denied") ||
        msg.includes("api_key_invalid")
    );
};

const askGemini = async (message, topic = "General DSA", history = []) => {
    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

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

            const isOverloaded = is503Overloaded(error);

            console.error(
                `Gemini error on attempt ${attempt + 1}:`,
                error?.message || error
            );

            // Only retry once on 503 (high demand). Anything else fails immediately.
            const isLastAttempt = attempt === MAX_RETRIES;
            if (!isOverloaded || isLastAttempt) {
                break;
            }

            console.log(`Model overloaded — quick retry in ${RETRY_DELAY_MS}ms...`);
            await sleep(RETRY_DELAY_MS);
        }
    }

    console.error("FULL GEMINI ERROR (final):");
    console.dir(lastError, { depth: null });

    // Categorize error so the controller can return precise HTTP status and messages
    if (is503Overloaded(lastError)) {
        const overloadError = new Error(
            "AI service is temporarily unavailable due to high demand. Please try again in a moment."
        );
        overloadError.code = "AI_OVERLOADED";
        overloadError.status = 503;
        overloadError.cause = lastError;
        throw overloadError;
    }

    if (is429RateLimited(lastError)) {
        const rateLimitError = new Error(
            "AI request limit reached. Please wait a moment before asking again."
        );
        rateLimitError.code = "AI_RATE_LIMITED";
        rateLimitError.status = 429;
        rateLimitError.cause = lastError;
        throw rateLimitError;
    }

    if (is404NotFound(lastError)) {
        const notFoundError = new Error("AI model resource not found.");
        notFoundError.code = "AI_NOT_FOUND";
        notFoundError.status = 404;
        notFoundError.cause = lastError;
        throw notFoundError;
    }

    if (isAuthError(lastError)) {
        const authError = new Error("AI authentication or permission failed.");
        authError.code = "AI_AUTH_ERROR";
        authError.status = 403;
        authError.cause = lastError;
        throw authError;
    }

    throw lastError;
};

module.exports = { askGemini };
