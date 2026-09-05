import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function AdminNavbar() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const userInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "A";

    const navClass = ({ isActive }) =>
        `relative px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase font-mono transition-all duration-200 ${
            isActive
                ? "text-white bg-white/[0.06] border border-white/15 rounded"
                : "text-white/50 hover:text-white hover:bg-white/[0.03] rounded"
        }`;

    return (
        <nav className="sticky top-0 z-50 bg-[#090A08]/90 backdrop-blur-xl border-b border-white/10">
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-16 flex items-center justify-between">
                    {/* Brand / Logo */}
                    <div
                        onClick={() => navigate("/admin/dashboard")}
                        className="flex items-center gap-3 cursor-pointer group"
                    >
                        <div className="w-7 h-7 rounded border border-white/20 bg-white/[0.06] flex items-center justify-center text-xs font-mono font-bold text-[#4D9CFF] group-hover:border-[#4D9CFF]/50 transition-colors">
                            AF
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold tracking-[0.16em] uppercase text-[#F1EFE8] font-mono">
                                AlgoForge
                            </span>
                            <span className="text-[9px] uppercase tracking-[0.2em] font-mono px-1.5 py-0.5 rounded border border-[#4D9CFF]/30 bg-[#4D9CFF]/10 text-[#4D9CFF] font-medium">
                                Admin
                            </span>
                        </div>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center gap-1.5">
                        <NavLink to="/admin/dashboard" className={navClass}>
                            Dashboard
                        </NavLink>

                        <NavLink to="/admin/users" className={navClass}>
                            Users
                        </NavLink>

                        <NavLink to="/admin/login-history" className={navClass}>
                            Login History
                        </NavLink>

                        <NavLink to="/admin/active-sessions" className={navClass}>
                            Active Sessions
                        </NavLink>
                    </div>

                    {/* Right Side Info & Actions */}
                    <div className="hidden md:flex items-center gap-3">
                        {/* User Identity */}
                        <div className="flex items-center gap-2.5 pr-2 border-r border-white/10">
                            <div className="w-7 h-7 rounded border border-white/15 bg-white/[0.04] flex items-center justify-center text-white/90 font-mono text-xs font-semibold">
                                {userInitial}
                            </div>

                            <div className="leading-tight">
                                <p className="text-xs font-medium text-white/90 truncate max-w-[130px]">
                                    {user?.name || "Admin"}
                                </p>
                                <p className="text-[9px] uppercase font-mono tracking-widest text-white/40">
                                    Control
                                </p>
                            </div>
                        </div>

                        {/* Public Website Link */}
                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-white/70 hover:text-white px-3 py-1.5 rounded border border-white/15 hover:border-white/30 bg-transparent transition-all duration-200 cursor-pointer"
                        >
                            <span>Site</span>
                            <span className="text-[11px] text-[#4D9CFF]">↗</span>
                        </button>

                        {/* Logout Button */}
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="inline-flex items-center text-xs font-mono uppercase tracking-wider text-rose-300 hover:text-rose-200 px-3 py-1.5 rounded border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 transition-all duration-200 cursor-pointer"
                        >
                            Logout
                        </button>
                    </div>

                    {/* Mobile Menu Toggle Button */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden text-white/80 hover:text-white p-2 text-lg focus:outline-none cursor-pointer"
                        aria-label="Toggle navigation menu"
                    >
                        {menuOpen ? "✕" : "☰"}
                    </button>
                </div>

                {/* Mobile Dropdown Menu */}
                {menuOpen && (
                    <div className="md:hidden py-4 border-t border-white/10 bg-[#0D0E0E] flex flex-col gap-2">
                        <NavLink
                            to="/admin/dashboard"
                            className={navClass}
                            onClick={() => setMenuOpen(false)}
                        >
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/admin/users"
                            className={navClass}
                            onClick={() => setMenuOpen(false)}
                        >
                            Users
                        </NavLink>

                        <NavLink
                            to="/admin/login-history"
                            className={navClass}
                            onClick={() => setMenuOpen(false)}
                        >
                            Login History
                        </NavLink>

                        <NavLink
                            to="/admin/active-sessions"
                            className={navClass}
                            onClick={() => setMenuOpen(false)}
                        >
                            Active Sessions
                        </NavLink>

                        <div className="pt-3 mt-1 border-t border-white/10 flex flex-col gap-2 px-1">
                            <button
                                type="button"
                                onClick={() => {
                                    navigate("/");
                                    setMenuOpen(false);
                                }}
                                className="w-full text-left text-xs font-mono uppercase tracking-wider text-white/70 hover:text-white px-3 py-2 rounded border border-white/15 bg-transparent"
                            >
                                🌐 Return to Website
                            </button>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="w-full text-left text-xs font-mono uppercase tracking-wider text-rose-300 hover:text-rose-200 px-3 py-2 rounded border border-rose-500/20 bg-rose-500/10"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default AdminNavbar;