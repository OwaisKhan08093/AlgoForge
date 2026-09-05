import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import DashboardHeader from "../components/DashboardHeader";
import { getLoginHistory } from "../services/loginHistoryApi";

const LoginHistory = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const [stats, setStats] = useState({
        totalLogins: 0,
        onlineSessions: 0,
        todaysLogins: 0,
        averageSession: 0,
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalRecords, setTotalRecords] = useState(0);

    const limit = 10;

    useEffect(() => {
        fetchHistory();
    }, [currentPage, search]);

    const fetchHistory = async () => {
        try {
            const data = await getLoginHistory(currentPage, limit, search);

            setHistory(data.history || []);
            setStats(data.stats);

            setTotalPages(data.totalPages);
            setTotalRecords(data.totalRecords);
        } catch (error) {
            console.error("Error fetching login history:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AdminLayout>
            {/* Editorial Dashboard Header */}
            <DashboardHeader
                eyebrow="/// AUDIT & SESSIONS"
                title="LOGIN HISTORY"
                description="Comprehensive network authentication log, client device telemetry, and session lifetimes."
                badge={`${totalRecords} ENTRIES`}
            />

            {/* Compact Editorial Statistics Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-8">
                <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-4 sm:p-5">
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">
                        Total Login Events
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F1EFE8] font-['Outfit',sans-serif] mt-2">
                        {stats.totalLogins}
                    </h2>
                    <div className="mt-3 pt-2 border-t border-white/[0.06] font-mono text-[10px] text-white/40 uppercase tracking-wider">
                        All-Time History
                    </div>
                </div>

                <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-4 sm:p-5">
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">
                        Active Sessions
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-emerald-400 font-['Outfit',sans-serif] mt-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        {stats.onlineSessions}
                    </h2>
                    <div className="mt-3 pt-2 border-t border-white/[0.06] font-mono text-[10px] text-white/40 uppercase tracking-wider">
                        Connected Now
                    </div>
                </div>

                <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-4 sm:p-5">
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">
                        Today's Activity
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#4D9CFF] font-['Outfit',sans-serif] mt-2">
                        {stats.todaysLogins}
                    </h2>
                    <div className="mt-3 pt-2 border-t border-white/[0.06] font-mono text-[10px] text-white/40 uppercase tracking-wider">
                        Past 24 Hours
                    </div>
                </div>

                <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-4 sm:p-5">
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">
                        Avg Session Length
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-amber-300 font-['Outfit',sans-serif] mt-2">
                        {Math.floor(stats.averageSession / 60)} min
                    </h2>
                    <div className="mt-3 pt-2 border-t border-white/[0.06] font-mono text-[10px] text-white/40 uppercase tracking-wider">
                        User Engagement
                    </div>
                </div>
            </div>

            {/* Search Input */}
            <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-3 sm:p-4 mb-6">
                <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/30 text-xs font-mono">
                        SEARCH //
                    </span>
                    <input
                        type="text"
                        placeholder="Search by name, email, city, country, browser, or IP address..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="w-full bg-[#111211] border border-white/15 focus:border-[#4D9CFF] rounded-lg pl-24 pr-4 py-2.5 text-xs sm:text-sm text-[#F1EFE8] placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#4D9CFF]/40 transition-all font-mono"
                    />
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col justify-center items-center h-48 gap-3">
                    <div className="w-8 h-8 rounded border-2 border-white/20 border-t-[#4D9CFF] animate-spin" />
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                        Querying Access Logs...
                    </p>
                </div>
            ) : (
                <div className="bg-[#0D0E0E] border border-white/10 rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[980px] text-left">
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
                                        Client Telemetry
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        Login Timestamp
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        Session End
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                        Duration
                                    </th>
                                    <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium text-center">
                                        State
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-white/[0.05]">
                                {history.length === 0 ? (
                                    <tr>
                                        <td colSpan={9} className="px-4 py-8 text-center text-xs font-mono text-white/40">
                                            NO LOGIN RECORDS MATCHING QUERY
                                        </td>
                                    </tr>
                                ) : (
                                    history.map((record) => (
                                        <tr
                                            key={record._id}
                                            className="hover:bg-white/[0.025] transition-colors"
                                        >
                                            <td className="px-4 py-3 text-xs sm:text-sm text-[#F1EFE8] font-medium">
                                                {record.name}
                                            </td>

                                            <td className="px-4 py-3 text-xs text-white/60 font-mono">
                                                {record.email}
                                            </td>

                                            <td className="px-4 py-3 text-xs text-white/60">
                                                {record.city}, {record.country}
                                            </td>

                                            <td className="px-4 py-3 text-xs font-mono text-[#4D9CFF]">
                                                {record.ipAddress}
                                            </td>

                                            <td className="px-4 py-3 text-xs text-white/60">
                                                <div className="leading-tight">
                                                    <div className="text-white/80 font-mono text-xs">
                                                        {record.browser}
                                                    </div>
                                                    <span className="text-[10px] text-white/40 font-mono">
                                                        {record.operatingSystem} • {record.device}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-4 py-3 text-xs text-white/60 font-mono">
                                                {new Date(record.loginTime).toLocaleString()}
                                            </td>

                                            <td className="px-4 py-3 text-xs font-mono">
                                                {record.logoutTime ? (
                                                    <span className="text-white/50">
                                                        {new Date(record.logoutTime).toLocaleString()}
                                                    </span>
                                                ) : (
                                                    <span className="text-emerald-400 font-medium inline-flex items-center gap-1">
                                                        <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                                                        Active
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-4 py-3 text-xs text-white/60 font-mono">
                                                {Math.floor(record.sessionDuration / 60)}m
                                            </td>

                                            <td className="px-4 py-3 text-center">
                                                <span
                                                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-semibold ${
                                                        record.status === "Online"
                                                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                                            : "bg-white/[0.04] text-white/50 border border-white/10"
                                                    }`}
                                                >
                                                    {record.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination Footer */}
                    <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center px-4 py-3.5 bg-[#111211] border-t border-white/10 font-mono text-xs">
                        <p className="text-white/45">
                            Showing {totalRecords === 0 ? 0 : (currentPage - 1) * limit + 1}–{" "}
                            {Math.min(currentPage * limit, totalRecords)} of {totalRecords} records
                        </p>

                        {totalPages > 1 && (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="px-3 py-1.5 rounded border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                >
                                    Previous
                                </button>

                                <div className="flex items-center gap-1">
                                    {[...Array(totalPages)].map((_, index) => (
                                        <button
                                            type="button"
                                            key={index}
                                            onClick={() => setCurrentPage(index + 1)}
                                            className={`w-7 h-7 rounded text-xs font-mono font-medium transition-colors cursor-pointer ${
                                                currentPage === index + 1
                                                    ? "bg-[#F1EFE8] text-black font-bold"
                                                    : "border border-white/10 text-white/60 hover:bg-white/[0.06] hover:text-white"
                                            }`}
                                        >
                                            {index + 1}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="px-3 py-1.5 rounded border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default LoginHistory;