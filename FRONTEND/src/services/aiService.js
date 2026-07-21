import axios from "axios";

// Prefer an explicit build-time API URL. Fall back to the site's own origin
// (same-origin) instead of "localhost" — localhost only ever means "this device",
// so a phone or any other visitor's browser can never reach your dev machine with it.
const API_URL = import.meta.env.VITE_API_URL || window.location.origin;

export const chatWithAI = async (message, topic, history = []) => {
    const token = localStorage.getItem("token");

    // Fail fast with a clear message instead of letting the request 401 and
    // surface a generic "Something went wrong."
    if (!token) {
        throw {
            success: false,
            code: "NO_AUTH",
            message: "Please log in to use the AI Assistant.",
        };
    }

    try {
        const response = await axios.post(
            `${API_URL}/api/ai/chat`,
            {
                message,
                topic,
                history,
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                timeout: 20000,
            }
        );

        return response.data;
    } catch (error) {
        console.error("AI Service Error:", error);

        // Request never reached the server (no internet, wrong host,
        // backend down, CORS block, DNS failure, etc.)
        if (!error.response) {
            throw {
                success: false,
                code: "NETWORK_ERROR",
                message:
                    "Couldn't reach the AI server. Check your internet connection and try again.",
            };
        }

        // Server responded, but rejected the request
        if (error.response.status === 401) {
            throw {
                success: false,
                code: "NO_AUTH",
                message: "Your session has expired. Please log in again.",
            };
        }

        if (error.response.status === 429) {
            throw {
                success: false,
                code: "RATE_LIMITED",
                message:
                    "Too many requests — please wait a moment and try again.",
            };
        }

        if (
            error.response.status === 503 ||
            error.response.data?.code === "AI_OVERLOADED"
        ) {
            throw {
                success: false,
                code: "AI_OVERLOADED",
                message:
                    "The AI is currently busy handling a lot of requests. Please try again in a few seconds.",
            };
        }

        throw (
            error.response?.data || {
                success: false,
                code: "UNKNOWN",
                message: "Something went wrong. Please try again.",
            }
        );
    }
};
