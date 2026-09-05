import { useState } from "react";
import { Sparkles, Bot } from "lucide-react";
import { useLocation } from "react-router-dom";

function AIButton({ onClick, isOpen }) {
    const [hovered, setHovered] = useState(false);
    const { pathname } = useLocation();
    const isDarkPage =
        pathname === "/" ||
        pathname === "/topics" ||
        pathname === "/login" ||
        pathname === "/signup" ||
        pathname === "/forgot-password" ||
        pathname.startsWith("/reset-password");

    if (isOpen) return null;

    return (
        <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5">
            {/* Tooltip */}
            <span
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold shadow-md whitespace-nowrap transition-all duration-200 pointer-events-none ${
                    isDarkPage
                        ? "bg-[#141714] border border-white/10 text-slate-200"
                        : "bg-white border border-slate-200/90 text-slate-800"
                } ${
                    hovered
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 translate-x-2"
                }`}
            >
                <Sparkles size={13} className="text-blue-500" />
                <span>Ask AlgoForge AI</span>
            </span>

            {/* Launcher Button */}
            <button
                type="button"
                onClick={onClick}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                aria-label="Open AlgoForge AI"
                className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/25 border border-blue-400/30 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            >
                <Bot size={22} className="relative z-10" />

                {/* Subtle ring */}
                <span className="absolute inset-0 rounded-full ring-2 ring-blue-400/30" />

                {/* Online status indicator */}
                <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
            </button>
        </div>
    );
}

export default AIButton;