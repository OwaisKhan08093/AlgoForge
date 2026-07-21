import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import { useAuth } from "./AuthContext";

const ProgressContext = createContext(null);

const API_URL =
    `http://${window.location.hostname}:5000/api`;

export function ProgressProvider({ children }) {
    const { user, loading: authLoading } = useAuth();

    const [progress, setProgress] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ==================================================
    // FETCH LOGGED-IN USER'S PROGRESS
    // ==================================================

    const fetchProgress = async () => {
        const token = localStorage.getItem("token");

        if (!token || !user) {
            setProgress(null);
            setLoading(false);
            return;
        }

        try {
            setError("");

            const response = await fetch(
                `${API_URL}/progress`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                        "Unable to fetch progress"
                );
            }



            setProgress(data.progress);
        } catch (error) {
            console.error(
                "Fetch Progress Error:",
                error
            );

            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    // ==================================================
    // FETCH WHEN LOGIN STATE CHANGES
    // ==================================================

    useEffect(() => {
        if (authLoading) {
            return;
        }

        if (user) {
            setLoading(true);
            fetchProgress();
        } else {
            setProgress(null);
            setLoading(false);
        }
    }, [user, authLoading]);

    // ==================================================
    // UPDATE CURRENT TOPIC
    // ==================================================

    const setCurrentTopic = async (topic) => {
        const token = localStorage.getItem("token");

        if (!token || !user || !topic) {
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/progress/current`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",

                        Authorization:
                            `Bearer ${token}`,
                    },

                    body: JSON.stringify({
                        topic,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                        "Unable to update current topic"
                );
            }

            setProgress(data.progress);

            return data.progress;
        } catch (error) {
            console.error(
                "Current Topic Error:",
                error
            );

            setError(error.message);
        }
    };

    // ==================================================
    // MARK TOPIC AS COMPLETED
    // ==================================================

    const completeTopic = async (topic) => {
        const token = localStorage.getItem("token");

        if (!token || !user || !topic) {
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/progress/complete`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",

                        Authorization:
                            `Bearer ${token}`,
                    },

                    body: JSON.stringify({
                        topic,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                        "Unable to complete topic"
                );
            }

            setProgress(data.progress);

            return data.progress;
        } catch (error) {
            console.error(
                "Complete Topic Error:",
                error
            );

            setError(error.message);

            throw error;
        }
    };

    // ==================================================
    // CHECK IF TOPIC IS COMPLETED
    // ==================================================

    const isTopicCompleted = (topic) => {
        return (
            progress?.completedTopics?.includes(
                topic.toLowerCase()
            ) || false
        );
    };

    return (
        <ProgressContext.Provider
            value={{
                progress,
                loading,
                error,

                fetchProgress,
                setCurrentTopic,
                completeTopic,
                isTopicCompleted,
            }}
        >
            {children}
        </ProgressContext.Provider>
    );
}

export function useProgress() {
    const context = useContext(ProgressContext);

    if (!context) {
        throw new Error(
            "useProgress must be used inside ProgressProvider"
        );
    }

    return context;
}