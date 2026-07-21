import { useState } from "react";
import { FaRobot } from "react-icons/fa";

function AIButton({ onClick, isOpen }) {
    const [hovered, setHovered] = useState(false);

    if (isOpen) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
            {/* Tooltip */}
            <span
                className={`hidden sm:block bg-slate-900/95 border border-slate-700/80 text-slate-200 text-sm font-medium
                            px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap transition-all duration-200
                            ${hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"}`}
            >
                Ask the DSA Assistant
            </span>

            <button
                onClick={onClick}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                aria-label="Open DSA AI Assistant"
                className="relative w-16 h-16 rounded-full flex items-center justify-center
                           bg-gradient-to-br from-cyan-400 to-blue-600 text-white
                           shadow-2xl shadow-cyan-500/30
                           transition-transform duration-300 hover:scale-110 active:scale-95"
            >
                {/* Glow / pulse ring */}
                <span className="absolute inset-0 rounded-full bg-cyan-400 opacity-30 animate-ping" />
                <span className="absolute inset-0 rounded-full ring-2 ring-cyan-300/40" />

                <FaRobot size={26} className="relative z-10" />

                {/* Online status dot */}
                <span className="absolute top-1 right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-slate-900" />
            </button>
        </div>
    );
}

export default AIButton;