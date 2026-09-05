import React from "react";
import { NavLink } from "react-router-dom";
import {
    FaTachometerAlt,
    FaUsers,
    FaHistory,
    FaSignOutAlt,
    FaDesktop,
} from "react-icons/fa";

const Sidebar = () => {
    const menu = [
        {
            name: "Dashboard",
            path: "/admin/dashboard",
            icon: <FaTachometerAlt />,
        },
        {
            name: "Users",
            path: "/admin/users",
            icon: <FaUsers />,
        },
        {
            name: "Login History",
            path: "/admin/login-history",
            icon: <FaHistory />,
        },
        {
            name: "Active Sessions",
            path: "/admin/active-sessions",
            icon: <FaDesktop />,
        },
    ];

    return (
        <aside className="w-64 lg:w-72 min-h-screen bg-[#0D0E0E] border-r border-white/10 flex flex-col">
            {/* Logo */}
            <div className="px-6 py-6 border-b border-white/10">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#4D9CFF]" />
                    <h1 className="text-lg font-mono font-bold tracking-tight text-[#F1EFE8]">
                        ALGOFORGE
                    </h1>
                    <span className="text-[10px] font-mono tracking-widest text-[#4D9CFF] bg-[#4D9CFF]/10 px-1.5 py-0.5 rounded border border-[#4D9CFF]/30">
                        ADMIN
                    </span>
                </div>
                <p className="text-[11px] font-mono tracking-wider text-white/40 uppercase mt-2">
                    Control Center
                </p>
            </div>

            {/* Menu */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                {menu.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono tracking-wider transition-colors
                            ${
                                isActive
                                    ? "bg-white/[0.08] text-[#F1EFE8] border border-white/15 font-semibold"
                                    : "text-white/60 hover:text-white hover:bg-white/[0.03]"
                            }`
                        }
                    >
                        <span className="text-sm text-white/60">
                            {item.icon}
                        </span>
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-white/10">
                <button className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 text-xs font-mono tracking-wider transition">
                    <FaSignOutAlt className="text-xs" />
                    <span>LOGOUT</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;