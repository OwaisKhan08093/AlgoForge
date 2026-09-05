import { useEffect, useState } from "react";
import { FaSyncAlt } from "react-icons/fa";
import AdminLayout from "../layouts/AdminLayout";
import DashboardHeader from "../components/DashboardHeader";
import { getActiveSessions, forceLogout } from "../services/adminApi";

const ActiveSessions = () => {
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const fetchSessions = async () => {
        try {
            setLoading(true);
            const data = await getActiveSessions(search);
            setSessions(data.activeSessions || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleForceLogout = async (sessionId) => {
        try {
            const confirmed = window.confirm(
                "Force logout this user session?"
            );

            if (!confirmed) return;

            await forceLogout(sessionId);
            fetchSessions();
            alert("User logged out successfully.");

        } catch (error) {
            console.error(error);
            alert("Failed to logout user.");
        }
    };

    useEffect(() => {
        fetchSessions();
    }, [search]);

    return (
        <AdminLayout>
            {/* Editorial Dashboard Header */}
            <DashboardHeader
                eyebrow="/// REALTIME TELEMETRY"
                title="ACTIVE SESSIONS"
                description="Monitor live platform sessions, client network connections, and issue instant session revocations."
                badge={`${sessions.length} LIVE`}
                actions={
                    <button
                        type="button"
                        onClick={fetchSessions}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded text-xs font-mono uppercase tracking-wider text-white border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] transition-colors cursor-pointer"
                    >
                        <FaSyncAlt className={`text-[11px] ${loading ? "animate-spin" : ""}`} />
                        <span>Refresh Telemetry</span>
                    </button>
                }
            />

            {/* Search Input */}
            <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-3 sm:p-4 mb-6">
                <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/30 text-xs font-mono">
                        SEARCH //
                    </span>
                    <input
                        type="text"
                        placeholder="Filter active sessions by name, email, IP address, or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-[#111211] border border-white/15 focus:border-[#4D9CFF] rounded-lg pl-24 pr-4 py-2.5 text-xs sm:text-sm text-[#F1EFE8] placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#4D9CFF]/40 transition-all font-mono"
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col justify-center items-center h-48 gap-3">
                    <div className="w-8 h-8 rounded border-2 border-white/20 border-t-[#4D9CFF] animate-spin" />
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                        Scanning Active Connections...
                    </p>
                </div>
            ) : (
                <div className="bg-[#0D0E0E] border border-white/10 rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[950px] text-left">
                            <thead className="bg-[#111211] border-b border-white/10">
                                <tr>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        Account
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        Email
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        Location
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        IP Address
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        Client Device
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        Connected At
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        Status
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium text-center">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-white/[0.05]">
                                {sessions.length === 0 ? (
                                    <tr>
                                        <td colSpan={8} className="px-4 py-8 text-center text-xs font-mono text-white/40">
                                            NO LIVE SESSIONS DETECTED
                                        </td>
                                    </tr>
                                ) : (
                                    sessions.map((session) => (
                                        <tr
                                            key={session._id}
                                            className="hover:bg-white/[0.025] transition-colors"
                                        >
                                            <td className="px-4 py-3 text-xs sm:text-sm text-[#F1EFE8] font-medium">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-6 h-6 rounded border border-white/15 bg-white/[0.05] flex items-center justify-center font-mono text-[10px] text-[#4D9CFF] font-bold">
                                                        {session.user?.name?.charAt(0)?.toUpperCase() || "U"}
                                                    </div>
                                                    <span>{session.user?.name || "Unknown"}</span>
                                                </div>
                                            </td>

                                            <td className="px-4 py-3 text-xs text-white/60 font-mono">
                                                {session.user?.email || "—"}
                                            </td>

                                            <td className="px-4 py-3 text-xs text-white/60">
                                                {session.city}, {session.country}
                                            </td>

                                            <td className="px-4 py-3 text-xs font-mono text-[#4D9CFF]">
                                                {session.ipAddress}
                                            </td>

                                            <td className="px-4 py-3 text-xs text-white/60 font-mono">
                                                {session.device}
                                            </td>

                                            <td className="px-4 py-3 text-xs text-white/60 font-mono">
                                                {new Date(session.loginTime).toLocaleString()}
                                            </td>

                                            <td className="px-4 py-3">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                                    {session.status || "Active"}
                                                </span>
                                            </td>

                                            <td className="px-4 py-3 text-center">
                                                <button
                                                    type="button"
                                                    onClick={() => handleForceLogout(session._id)}
                                                    className="px-2.5 py-1 rounded text-xs font-mono text-rose-300 hover:text-rose-200 border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 transition-colors cursor-pointer"
                                                >
                                                    Force Logout
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    <div className="px-4 py-3 bg-[#111211] border-t border-white/10 font-mono text-xs text-white/45 flex items-center justify-between">
                        <span>Total Live Connections: {sessions.length}</span>
                        <span className="text-emerald-400">● Live Monitoring Active</span>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default ActiveSessions;