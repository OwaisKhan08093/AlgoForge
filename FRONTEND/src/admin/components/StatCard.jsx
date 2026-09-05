import React from "react";

const StatCard = ({ title, value, icon, description, accent = "text-[#F1EFE8]" }) => {
    return (
        <div className="bg-[#0D0E0E] border border-white/10 hover:border-white/20 rounded-xl p-4 sm:p-5 transition-all duration-300 group flex flex-col justify-between relative overflow-hidden">
            {/* Subtle top-corner accent indicator */}
            <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45 truncate">
                    {title}
                </span>

                {icon && (
                    <span className="text-white/40 group-hover:text-[#4D9CFF] transition-colors text-sm">
                        {icon}
                    </span>
                )}
            </div>

            {/* Large numeric value */}
            <div>
                <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight font-['Outfit',sans-serif] ${accent}`}>
                    {value}
                </h2>

                {/* Subtle divider & optional description */}
                <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-white/40 font-mono">
                    <span>{description || "Metric"}</span>
                    <span className="text-[#4D9CFF] opacity-0 group-hover:opacity-100 transition-opacity">●</span>
                </div>
            </div>
        </div>
    );
};

export default StatCard;