import React from "react";

const Topbar = () => {
    return (
        <header className="h-20 bg-[#0B1020] border-b border-cyan-500/20 flex items-center justify-between px-8">

            {/* Left */}
            <div>
                <h1 className="text-2xl font-bold text-white">
                    Admin Dashboard
                </h1>

                <p className="text-gray-400 text-sm">
                    Welcome back 👋
                </p>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4">

                <div className="w-11 h-11 rounded-xl bg-cyan-500 flex items-center justify-center font-bold text-white">
                    A
                </div>

                <div>
                    <h3 className="text-white font-semibold">
                        Admin
                    </h3>

                    <p className="text-gray-400 text-sm">
                        Administrator
                    </p>
                </div>

            </div>

        </header>
    );
};

export default Topbar;