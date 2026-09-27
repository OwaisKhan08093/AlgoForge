import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
    theme: "dark",
    isDark: true,
    toggleTheme: () => {},
    setTheme: () => {},
});

const STORAGE_KEY = "algoforge-theme";

export function ThemeProvider({ children }) {
    const [theme, setThemeState] = useState(() => {
        try {
            const savedTheme = localStorage.getItem(STORAGE_KEY);
            if (savedTheme === "light" || savedTheme === "dark") {
                return savedTheme;
            }
            if (
                window.matchMedia &&
                window.matchMedia("(prefers-color-scheme: light)").matches
            ) {
                return "light";
            }
        } catch {
            // fallback if storage access fails
        }
        return "dark";
    });

    useEffect(() => {
        const root = document.documentElement;
        root.setAttribute("data-theme", theme);
        root.classList.remove("dark", "light");
        root.classList.add(theme);
        root.style.colorScheme = theme;

        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch {
            // ignore storage error
        }
    }, [theme]);

    const toggleTheme = () => {
        setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
    };

    const setTheme = (newTheme) => {
        if (newTheme === "light" || newTheme === "dark") {
            setThemeState(newTheme);
        }
    };

    const value = {
        theme,
        isDark: theme === "dark",
        toggleTheme,
        setTheme,
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
