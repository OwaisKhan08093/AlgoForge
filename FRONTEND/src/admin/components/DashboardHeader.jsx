import React from "react";

const DashboardHeader = ({ eyebrow, title, description, badge, actions }) => {
    return (
        <div className="mb-8 pb-6 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                {eyebrow && (
                    <div className="flex items-center gap-2 mb-2">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#4D9CFF] animate-pulse" />
                        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#4D9CFF] font-medium">
                            {eyebrow}
                        </span>
                    </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#F1EFE8] font-['Outfit',sans-serif]">
                        {title}
                    </h1>

                    {badge && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded border border-white/15 bg-white/[0.04] text-white/70">
                            {badge}
                        </span>
                    )}
                </div>

                {description && (
                    <p className="text-xs sm:text-sm text-white/50 mt-1.5 max-w-2xl leading-relaxed">
                        {description}
                    </p>
                )}
            </div>

            {actions && (
                <div className="flex items-center gap-2.5 shrink-0">
                    {actions}
                </div>
            )}
        </div>
    );
};

export default DashboardHeader;
