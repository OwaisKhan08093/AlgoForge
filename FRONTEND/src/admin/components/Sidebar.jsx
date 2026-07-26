import React from "react";
import { NavLink } from "react-router-dom";
import {
    FaTachometerAlt,
    FaUsers,
    FaHistory,
    FaSignOutAlt,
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
    ];

    return (
        <aside className="w-72 min-h-screen bg-[#0B1020] border-r border-cyan-500/20 flex flex-col">

            {/* Logo */}
            <div className="px-8 py-8">

                <h1 className="text-3xl font-bold text-white">
                    DSA Admin
                </h1>

                <p className="text-cyan-400 mt-2">
                    Crash Course
                </p>

            </div>

            {/* Menu */}
            <nav className="flex-1 px-4">

                {menu.map((item) => (

                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-4 px-5 py-4 rounded-2xl mb-3 transition-all duration-300
                            ${
                                isActive
                                    ? "bg-cyan-500/20 border border-cyan-400 text-cyan-300 shadow-lg shadow-cyan-500/10"
                                    : "text-gray-400 hover:bg-[#151D34] hover:text-white"
                            }`
                        }
                    >
                        <span className="text-lg">
                            {item.icon}
                        </span>

                        <span className="font-medium">
                            {item.name}
                        </span>

                    </NavLink>

                ))}

            </nav>

            {/* Logout */}
            <div className="p-5">

                <button className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition">

                    <FaSignOutAlt />

                    Logout

                </button>

            </div>

        </aside>
    );
};

export default Sidebar;