import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./index.css";

import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <ThemeProvider>
                <AuthProvider>

                    <App />

                <Toaster
                    position="top-right"
                    reverseOrder={false}
                    gutter={12}
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: "#111827",
                            color: "#ffffff",
                            border: "1px solid #334155",
                            borderRadius: "12px",
                            padding: "16px",
                            fontSize: "15px",
                        },
                        success: {
                            iconTheme: {
                                primary: "#22c55e",
                                secondary: "#ffffff",
                            },
                        },
                        error: {
                            iconTheme: {
                                primary: "#ef4444",
                                secondary: "#ffffff",
                            },
                        },
                    }}
                />
            </AuthProvider>
        </ThemeProvider>
    </BrowserRouter>
</StrictMode>
);