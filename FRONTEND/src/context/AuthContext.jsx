import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase";

const AuthContext = createContext(null);


const API_URL =
    import.meta.env.VITE_API_URL
        ? `${import.meta.env.VITE_API_URL}/api`
        : "https://dsa-crash-course-backend.onrender.com/api";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check existing login when app opens
    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem("token");
            const loginTime = localStorage.getItem("loginTime");
            if (loginTime) {
                const elapsed = Date.now() - Number(loginTime);
                if (elapsed > 24 * 60 * 60 * 1000) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("loginTime");

                    setLoading(false);
                    return;
                }
            }

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await fetch(
                    `${API_URL}/auth/me`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("loginTime");
                    setUser(null);
                    return;
                }

                setUser(data.user);
            } 
            catch (error) {
                console.error("Auth check failed:", error);
                localStorage.removeItem("token");
                localStorage.removeItem("loginTime");
                setUser(null);
            }
            finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);
    useEffect(() => {
        const loginTime = localStorage.getItem("loginTime");
        if (!loginTime) return;
        const elapsed = Date.now() - Number(loginTime);

        const remaining =
            24 * 60 * 60 * 1000 - elapsed;

        if (remaining <= 0) {
            window.location.reload();
            return;
        }

        const timer = setTimeout(() => {
            window.location.reload();
        }, remaining);

        return () => clearTimeout(timer);
    }, []);
    

    // Register
    const register = async (name, email, password) => {
        const response = await fetch(
            `${API_URL}/auth/register`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Registration failed"
            );
        }

        return data;
    };

    // Login
    const login = async (email, password) => {
        const response = await fetch(
            `${API_URL}/auth/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    password,
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Login failed"
            );
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("loginTime", Date.now().toString());
        

        setUser(data.user);

        return data;
    };
    // Google Login
    const googleLogin = async () => {
        try {
            // Open Google login popup
            const result = await signInWithPopup(
                auth,
                googleProvider
            );

            // Get Firebase ID token
            const idToken = await result.user.getIdToken();

            // Send Firebase token to backend
            // Send Firebase token to backend
            console.log("1. Firebase login successful");
            console.log("2. Sending token to backend:", `${API_URL}/auth/google`);

            const startTime = Date.now();

            const response = await fetch(
                `${API_URL}/auth/google`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        idToken,
                    }),
                }
            );

            console.log(
                "3. Backend response received in:",
                ((Date.now() - startTime) / 1000).toFixed(2),
                "seconds"
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Google login failed"
                );
            }

            // Store backend JWT
            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "loginTime",
                Date.now().toString()
            );

            // Update application user
            setUser(data.user);

            return data;

        } catch (error) {
            console.error(
                "Google login failed:",
                error
            );

            throw new Error(
                error.message || "Google login failed"
            );
        }
    };

    // Logout
    const logout = async () => {
        const token = localStorage.getItem("token");

        try {
            if (token) {
                await fetch(`${API_URL}/auth/logout`, {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
            }
        } catch (error) {
            console.error("Logout failed:", error);
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("loginTime");
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                googleLogin,
                logout,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
}