import React, { useEffect, useState } from "react";
import { getDashboardStats } from "../services/adminApi";
import AdminLayout from "../layouts/AdminLayout";
import {
    FaUsers,
    FaUserShield,
    FaUserCheck,
    FaUserSlash,
    FaCircle,
} from "react-icons/fa";

const Dashboard = () => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await getDashboardStats();
                setStats(response.data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchDashboard();
    }, []);

    if (!stats) {
        return (
            <AdminLayout>
                <div className="flex justify-center items-center h-[70vh]">
                    <h2 className="text-2xl text-cyan-400 animate-pulse">
                        Loading Dashboard...
                    </h2>
                </div>
            </AdminLayout>
        );
    }

    const cards = [
        {
            title: "Total Users",
            value: stats.totalUsers,
            icon: <FaUsers className="text-lg sm:text-2xl" />,
            color: "from-cyan-500 to-blue-600",
        },
        {
            title: "Admins",
            value: stats.totalAdmins,
            icon: <FaUserShield className="text-lg sm:text-2xl" />,
            color: "from-purple-500 to-indigo-600",
        },
        {
            title: "Active Users",
            value: stats.activeUsers,
            icon: <FaUserCheck className="text-lg sm:text-2xl" />,
            color: "from-green-500 to-emerald-600",
        },
        {
            title: "Blocked Users",
            value: stats.blockedUsers,
            icon: <FaUserSlash className="text-lg sm:text-2xl" />,
            color: "from-red-500 to-rose-600",
        },
        {
            title: "Online Users",
            value: stats.onlineUsers,
            icon: <FaCircle className="text-lg sm:text-2xl" />,
            color: "from-lime-500 to-green-500",
        },
    ];

    return (
        <AdminLayout>

            <div className="mb-6 sm:mb-10">

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                    Dashboard
                </h1>

                <p className="text-sm sm:text-base text-gray-400 mt-1 sm:mt-2">
                    Welcome back, Administrator 👋
                </p>

            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-5">

                {cards.map((card, index) => (

                    <div
                        key={index}
                        className="bg-[#111827] border border-slate-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:border-cyan-500 transition duration-300 hover:-translate-y-1"
                    >

                        <div
                            className={`w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-r ${card.color} flex items-center justify-center text-white mb-5`}
                        >
                            {card.icon}
                        </div>

                        <h3 className="text-xs sm:text-sm text-gray-400">
                            {card.title}
                        </h3>

                        <h2 className="text-2xl sm:text-4xl font-bold text-white mt-1 sm:mt-2">
                            {card.value}
                        </h2>

                    </div>

                ))}

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-10">

                <div className="bg-[#111827] rounded-2xl border border-slate-700 p-4 sm:p-6">

                    <h2 className="text-xl font-bold text-white mb-4">
                        Platform Status
                    </h2>

                    <div className="space-y-4">

                        <div className="flex justify-between text-gray-300">
                            <span>Total Users</span>
                            <span>{stats.totalUsers}</span>
                        </div>

                        <div className="flex justify-between text-gray-300">
                            <span>Online Users</span>
                            <span>{stats.onlineUsers}</span>
                        </div>

                        <div className="flex justify-between text-gray-300">
                            <span>Blocked Users</span>
                            <span>{stats.blockedUsers}</span>
                        </div>

                        <div className="flex justify-between text-gray-300">
                            <span>Admins</span>
                            <span>{stats.totalAdmins}</span>
                        </div>

                    </div>

                </div>

                <div className="bg-[#111827] rounded-2xl border border-slate-700 p-6">

                    <h2 className="text-xl font-bold text-white mb-4">
                        Quick Summary
                    </h2>

                    <div className="space-y-3 text-gray-300">

                        <p>
                            👥 Total registered users :
                            <span className="text-cyan-400 font-semibold">
                                {" "}{stats.totalUsers}
                            </span>
                        </p>

                        <p>
                            🟢 Online users :
                            <span className="text-green-400 font-semibold">
                                {" "}{stats.onlineUsers}
                            </span>
                        </p>

                        <p>
                            🚫 Blocked users :
                            <span className="text-red-400 font-semibold">
                                {" "}{stats.blockedUsers}
                            </span>
                        </p>

                        <p>
                            👑 Administrators :
                            <span className="text-purple-400 font-semibold">
                                {" "}{stats.totalAdmins}
                            </span>
                        </p>

                    </div>

                </div>

            </div>

        </AdminLayout>
    );
};

export default Dashboard;