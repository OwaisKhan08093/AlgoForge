import { Link, useLocation } from "react-router-dom";

export default function DatabaseNavbar() {
    const location = useLocation();

    const isDBMS = location.pathname.startsWith("/dbms");

    return (
        <nav className="sticky top-0 z-50 border-b border-[#161B2E] bg-[#05070D]/80 backdrop-blur-xl">
            <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14">
                <div className="min-h-[72px] flex items-center justify-between gap-4">

                    {/* Logo / Brand */}
                    <Link
                        to="/dbms"
                        className="flex items-center gap-3"
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                            🗄️
                        </div>

                        <div className="hidden sm:block">
                            <p className="text-[#EDEFF7] font-semibold">
                                DBMS Crash Course
                            </p>
                            <p className="text-[10px] text-[#6B7383]">
                                Learn • Practice • Master
                            </p>
                        </div>
                    </Link>

                    {/* Switch */}
                    <div className="flex items-center gap-1 p-1 rounded-xl bg-[#12172A] border border-[#232B45]">

                        <Link
                            to="/"
                            className="px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm text-[#8890A8] hover:text-white hover:bg-[#1A2036] transition-all"
                        >
                            🧠 DSA
                        </Link>

                        <Link
                            to="/dbms"
                            className={`px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm transition-all ${
                                isDBMS
                                    ? "text-cyan-300 bg-cyan-500/10 border border-cyan-500/20"
                                    : "text-[#8890A8] hover:text-white hover:bg-[#1A2036]"
                            }`}
                        >
                            🗄️ DBMS
                        </Link>

                    </div>
                </div>
            </div>
        </nav>
    );
}