import React from "react";

const Topbar = () => {
    return (
        <header className="h-16 bg-[#0D0E0E] border-b border-white/10 flex items-center justify-between px-6">
            {/* Left */}
            <div>
                <span className="text-[10px] font-mono tracking-widest text-[#4D9CFF] uppercase">
                    Admin
                </span>
                <h1 className="text-base font-semibold tracking-tight text-[#F1EFE8] font-['Outfit']">
                    Control Center
                </h1>
            </div>

            {/* Right */}
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center font-mono font-bold text-xs text-[#4D9CFF]">
                    AD
                </div>

                <div className="hidden sm:block">
                    <h3 className="text-xs font-mono font-medium text-[#F1EFE8]">
                        root@algoforge
                    </h3>
                    <p className="text-[10px] font-mono text-white/40 uppercase">
                        Super Admin
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Topbar;