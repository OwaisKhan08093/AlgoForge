import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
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

        const interval = setInterval(() => {
            fetchHistory();
        }, 5000);

        return () => clearInterval(interval);
    }, [currentPage, search]);

    const fetchHistory = async () => {
        try {
            const data = await getLoginHistory(currentPage, limit,search);

            setHistory(data.history || []);
            setStats(data.stats);

            setCurrentPage(data.currentPage);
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
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-white">
                    Login History
                </h1>

                <p className="text-slate-400 mt-2">
                    View all user login sessions.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
                <div className="bg-[#111827] border border-slate-700 rounded-xl p-6">
                    <p className="text-slate-400 text-sm">Total Login Records</p>
                    <h2 className="text-3xl font-bold text-cyan-400 mt-2">
                        {stats.totalLogins}
                    </h2>
                </div>

                <div className="bg-[#111827] border border-slate-700 rounded-xl p-6">
                    <p className="text-slate-400 text-sm">Online Sessions</p>
                    <h2 className="text-3xl font-bold text-green-400 mt-2">
                        {stats.onlineSessions}
                    </h2>
                </div>

                <div className="bg-[#111827] border border-slate-700 rounded-xl p-6">
                    <p className="text-slate-400 text-sm">Today's Logins</p>
                    <h2 className="text-3xl font-bold text-yellow-400 mt-2">
                        {stats.todaysLogins}
                    </h2>
                </div>

                <div className="bg-[#111827] border border-slate-700 rounded-xl p-6">
                    <p className="text-slate-400 text-sm">Average Session</p>
                    <h2 className="text-3xl font-bold text-purple-400 mt-2">
                        {Math.floor(stats.averageSession / 60)} min
                    </h2>
                </div>

            </div>

            <div className="bg-[#111827] border border-slate-700 rounded-xl p-5 mb-6">

                <input
                    type="text"
                    placeholder="🔍 Search by name, email, city, country, browser or IP..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />

            </div>

            {loading ? (
                <div className="flex justify-center items-center h-40">
                    <div className="w-10 h-10 border-4 border-slate-700 border-t-cyan-400 rounded-full animate-spin"></div>
                </div>
            ) : (
               <>
                    <div className="bg-[#111827] border border-slate-700 rounded-xl p-5 mb-6">

                        <input
                            type="text"
                            placeholder="🔍 Search by name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />

                    </div>

                    <div className="bg-[#111827] border border-slate-700 rounded-xl overflow-hidden">

                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead className="bg-slate-900">

                                    <tr>
                                        <th className="px-6 py-4 text-left text-white">User</th>

                                        <th className="px-6 py-4 text-left text-white">Email</th>

                                        <th className="px-6 py-4 text-left text-white">Location</th>

                                        <th className="px-6 py-4 text-left text-white">IP Address</th>

                                        <th className="px-6 py-4 text-left text-white">Device</th>

                                        <th className="px-6 py-4 text-left text-white">Login Time</th>

                                        <th className="px-6 py-4 text-left text-white">Logout Time</th>

                                        <th className="px-6 py-4 text-left text-white">Duration</th>

                                        <th className="px-6 py-4 text-left text-white">Status</th>
                                    </tr>

                                </thead>

                                 <tbody>

                                    {history.map((record) => (

                                        <tr
                                            key={record._id}
                                            className="border-t border-slate-700 hover:bg-slate-800 transition"
                                        >
                                            <td className="px-6 py-4 text-white">
                                                {record.name}
                                            </td>

                                            <td className="px-6 py-4 text-slate-300">
                                                {record.email}
                                            </td>

                                            <td className="px-6 py-4 text-slate-300">
                                                {record.city}, {record.country}
                                            </td>

                                            <td className="px-6 py-4 text-slate-300 font-mono text-sm">
                                                {record.ipAddress}
                                            </td>

                                            <td className="px-6 py-4 text-slate-300">
                                                {record.browser}
                                                <br />
                                                <span className="text-xs text-slate-500">
                                                     {record.operatingSystem} • {record.device}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-slate-300">
                                                {new Date(record.loginTime).toLocaleString()}
                                            </td>

                                            <td className="px-6 py-4 text-slate-300">
                                                {record.logoutTime
                                                    ? new Date(record.logoutTime).toLocaleString()
                                                    : (
                                                        <span className="text-green-400 font-medium">
                                                             Active
                                                        </span>
                                                    )}
                                            </td>

                                            <td className="px-6 py-4 text-slate-300">
                                                {Math.floor(record.sessionDuration / 60)} min
                                            </td>

                                            <td className="px-6 py-4">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                        record.status === "Online"
                                                            ? "bg-green-500/20 text-green-400"
                                                            : "bg-slate-600/20 text-slate-300"
                                                    }`}
                                                >
                                                    {record.status}
                                                </span>
                                            </td>
                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>
                    <div className="flex flex-col md:flex-row justify-between items-center mt-6 gap-4">

                        <p className="text-slate-400 text-sm">
                            Showing {(currentPage - 1) * limit + 1}–
                            {Math.min(currentPage * limit, totalRecords)} of {totalRecords} records
                        </p>

                        {totalPages > 1 && (
                            <div className="flex items-center gap-2">

                                <button
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="px-4 py-2 rounded-lg bg-slate-800 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition"
                                >
                                    Previous
                                </button>

                                {[...Array(totalPages)].map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentPage(index + 1)}
                                        className={`px-4 py-2 rounded-lg transition ${
                                            currentPage === index + 1
                                                ? "bg-cyan-500 text-white"
                                                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                                        }`}
                                    >
                                        {index + 1}
                                    </button>
                                ))}

                                <button
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 rounded-lg bg-slate-800 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700 transition"
                                >
                                    Next
                                </button>

                            </div>
                        )}

                    </div>
                </>
            )}
        </AdminLayout>
    );
};

export default LoginHistory;