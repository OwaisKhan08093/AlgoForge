import React, { useEffect, useState } from "react";
import { getDashboardStats } from "../services/adminApi";
import AdminLayout from "../layouts/AdminLayout";
import DashboardHeader from "../components/DashboardHeader";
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
                <div className="flex flex-col justify-center items-center h-[60vh] gap-3">
                    <div className="w-8 h-8 rounded border-2 border-white/20 border-t-[#4D9CFF] animate-spin" />
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                        Loading Control Center...
                    </p>
                </div>
            </AdminLayout>
        );
    }

    const cards = [
        {
            title: "Total Users",
            value: stats.totalUsers ?? 0,
            icon: <FaUsers className="text-sm" />,
            badge: "REGISTERED",
            accent: "text-[#F1EFE8]",
        },
        {
            title: "Admins",
            value: stats.totalAdmins ?? 0,
            icon: <FaUserShield className="text-sm" />,
            badge: "PRIVILEGED",
            accent: "text-[#4D9CFF]",
        },
        {
            title: "Active Users",
            value: stats.activeUsers ?? 0,
            icon: <FaUserCheck className="text-sm" />,
            badge: "NORMAL",
            accent: "text-emerald-400",
        },
        {
            title: "Blocked Users",
            value: stats.blockedUsers ?? 0,
            icon: <FaUserSlash className="text-sm" />,
            badge: "RESTRICTED",
            accent: "text-rose-400",
        },
        {
            title: "Online Users",
            value: stats.onlineUsers ?? 0,
            icon: <FaCircle className="text-xs text-emerald-400" />,
            badge: "LIVE",
            accent: "text-emerald-400",
        },
    ];

    return (
        <AdminLayout>
            {/* Editorial Dashboard Header */}
            <DashboardHeader
                eyebrow="/// CONTROL CENTER"
                title="PLATFORM DASHBOARD"
                description="Live system telemetry, user demographics, and authentication status."
                badge="REAL-TIME"
            />

            {/* Compact Editorial Statistics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 sm:gap-4">
                {cards.map((card, index) => (
                    <div
                        key={index}
                        className="bg-[#0D0E0E] border border-white/10 hover:border-white/20 rounded-xl p-4 sm:p-5 transition-all duration-300 group flex flex-col justify-between"
                    >
                        <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45 truncate">
                                {card.title}
                            </span>
                            <span className="text-white/30 group-hover:text-[#4D9CFF] transition-colors">
                                {card.icon}
                            </span>
                        </div>

                        <div>
                            <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight font-['Outfit',sans-serif] ${card.accent}`}>
                                {card.value}
                            </h2>

                            <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-white/40 font-mono uppercase tracking-widest">
                                <span>{card.badge}</span>
                                <span className="text-[#4D9CFF] opacity-0 group-hover:opacity-100 transition-opacity">●</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Editorial Detail Panels */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 mt-8">
                {/* Platform Status */}
                <div className="bg-[#0D0E0E] rounded-xl border border-white/10 p-5 sm:p-6">
                    <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#4D9CFF]" />
                            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/80 font-medium">
                                Platform Breakdown
                            </h2>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                            TELEMETRY
                        </span>
                    </div>

                    <div className="divide-y divide-white/[0.05]">
                        <div className="py-3 flex justify-between items-center text-xs sm:text-sm">
                            <span className="text-white/60 font-mono text-xs uppercase tracking-wider">Total Registered</span>
                            <span className="font-mono font-medium text-[#F1EFE8]">{stats.totalUsers}</span>
                        </div>

                        <div className="py-3 flex justify-between items-center text-xs sm:text-sm">
                            <span className="text-white/60 font-mono text-xs uppercase tracking-wider">Currently Online</span>
                            <span className="font-mono font-medium text-emerald-400 flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                {stats.onlineUsers}
                            </span>
                        </div>

                        <div className="py-3 flex justify-between items-center text-xs sm:text-sm">
                            <span className="text-white/60 font-mono text-xs uppercase tracking-wider">Blocked Accounts</span>
                            <span className="font-mono font-medium text-rose-400">{stats.blockedUsers}</span>
                        </div>

                        <div className="py-3 flex justify-between items-center text-xs sm:text-sm">
                            <span className="text-white/60 font-mono text-xs uppercase tracking-wider">Platform Admins</span>
                            <span className="font-mono font-medium text-[#4D9CFF]">{stats.totalAdmins}</span>
                        </div>
                    </div>
                </div>

                {/* Quick Summary */}
                <div className="bg-[#0D0E0E] rounded-xl border border-white/10 p-5 sm:p-6">
                    <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-white/80 font-medium">
                                Quick Digest
                            </h2>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">
                            STATUS
                        </span>
                    </div>

                    <div className="space-y-3 font-mono text-xs sm:text-sm text-white/70">
                        <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                            <span className="text-white/60">User Registry</span>
                            <span className="text-[#F1EFE8] font-semibold">{stats.totalUsers} Accounts</span>
                        </div>

                        <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                            <span className="text-white/60">Active Connection Rate</span>
                            <span className="text-emerald-400 font-semibold">
                                {stats.totalUsers > 0 ? ((stats.onlineUsers / stats.totalUsers) * 100).toFixed(1) : 0}% Online
                            </span>
                        </div>

                        <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                            <span className="text-white/60">Security Restrictions</span>
                            <span className="text-rose-400 font-semibold">{stats.blockedUsers} Blocked</span>
                        </div>

                        <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06] flex items-center justify-between">
                            <span className="text-white/60">Admin Team Size</span>
                            <span className="text-[#4D9CFF] font-semibold">{stats.totalAdmins} Operators</span>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard;