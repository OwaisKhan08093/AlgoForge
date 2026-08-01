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

    const userInitial =
        user?.name?.trim()?.charAt(0)?.toUpperCase() || "A";

    const navClass = ({ isActive }) =>
        `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            isActive
                ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
        }`;

    return (
        <nav className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800">

            <div className="w-full px-3 sm:px-5 lg:px-8 xl:px-10">

                <div className="h-14 sm:h-16 flex items-center justify-between">

                    {/* Logo */}
                    <div
                        onClick={() => navigate("/admin/dashboard")}
                        className="flex items-center gap-3 cursor-pointer"
                    >
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-cyan-500 flex items-center justify-center text-black font-bold">
                            D
                        </div>

                        <div>
                            <h1 className="text-sm sm:text-lg font-bold text-white leading-tight">
                                DSA Crash Course
                            </h1>

                            <p className="hidden sm:block text-xs text-cyan-400">
                                Admin Panel
                            </p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-2">

                        <NavLink
                            to="/admin/dashboard"
                            className={navClass}
                        >
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/admin/users"
                            className={navClass}
                        >
                            Users
                        </NavLink>

                        <NavLink
                            to="/admin/login-history"
                            className={navClass}
                        >
                            Login History
                        </NavLink>
                        <NavLink
                            to="/admin/active-sessions"
                            className={navClass}
                        >
                            Active Sessions
                        </NavLink>

                    </div>

                    {/* Right Side */}
                    <div className="hidden md:flex items-center gap-4">

                        <div className="flex items-center gap-3">

                            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">
                                {userInitial}
                            </div>

                            <div>
                                <p className="text-white text-sm font-semibold">
                                    {user?.name || "Administrator"}
                                </p>

                                <p className="text-xs text-slate-500">
                                    Administrator
                                </p>
                            </div>

                        </div>


                        <button
                            onClick={() => navigate("/")}
                            className="px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition"
                        >
                            🌐 Website
                        </button>

                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
                        >
                            Logout
                        </button>

                    </div>

                    {/* Mobile Button */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden text-2xl text-white p-1"
                    >
                        ☰
                    </button>

                </div>

                {/* Mobile Menu */}
                {menuOpen && (

                    <div className="md:hidden py-3 border-t border-slate-800 flex flex-col gap-2">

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
                        



                        <button
                            onClick={() => {
                                navigate("/");
                                setMenuOpen(false);
                            }}
                            className="px-3 py-2 text-sm rounded-lg bg-cyan-500/10 text-cyan-400 text-left hover:bg-cyan-500/20 transition"
                        >
                            🌐 Website
                        </button>
                        
                        <button
                            onClick={handleLogout}
                            className="mt-3 px-3 py-2 text-sm rounded-lg bg-red-500/10 text-red-400 text-left"
                        >
                            Logout
                        </button>

                    </div>

                )}

            </div>

        </nav>
    );
}

export default AdminNavbar;