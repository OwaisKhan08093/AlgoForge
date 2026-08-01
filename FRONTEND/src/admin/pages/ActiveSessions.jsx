import { useEffect, useState } from "react";
import { FaSyncAlt } from "react-icons/fa";
import AdminLayout from "../layouts/AdminLayout";
import {getActiveSessions,forceLogout,} from "../services/adminApi";

const ActiveSessions = () => {
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const fetchSessions = async () => {
        try {
            setLoading(true);

            const data = await getActiveSessions(search);

            setSessions(data.activeSessions);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleForceLogout = async (sessionId) => {
        try {
            const confirmed = window.confirm(
                "Force logout this user?"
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

    if (loading) {
        return (
            <AdminLayout>
                <div className="flex justify-center items-center h-[70vh]">
                    <h2 className="text-2xl text-cyan-400 animate-pulse">
                        Loading Active Sessions...
                    </h2>
                </div>
            </AdminLayout>
        );
    }

    return (
        <AdminLayout>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">

                <div>

                    <h1 className="text-3xl font-bold text-white">
                        Active Sessions
                    </h1>

                    <p className="text-gray-400 mt-2">
                        Monitor all users currently logged into the platform.
                    </p>

                    <p className="text-cyan-400 mt-2 font-semibold">
                        Total Active Sessions: {sessions.length}
                    </p>

                </div>

                <button
                    onClick={fetchSessions}
                    className="mt-4 sm:mt-0 flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 px-5 py-2 rounded-lg text-white transition"
                >
                    <FaSyncAlt />
                    Refresh
                </button>

            </div>
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by name, email, IP..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full md:w-96 bg-[#111827] border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500"
                />
            </div>
            <div className="overflow-x-auto rounded-2xl border border-slate-700">

                <table className="min-w-full">

                    <thead className="bg-[#111827]">

                        <tr className="text-left">

                            <th className="px-6 py-4 text-white">User</th>

                            <th className="px-6 py-4 text-white">Email</th>

                            <th className="px-6 py-4 text-white">Location</th>

                            <th className="px-6 py-4 text-white">IP Address</th>

                            <th className="px-6 py-4 text-white">Device</th>

                            <th className="px-6 py-4 text-white">Login Time</th>

                            <th className="px-6 py-4 text-white">Status</th>

                            <th className="px-6 py-4 text-white text-center">Action</th>

                        </tr>

                    </thead>
                    
                    <tbody>

                        {sessions.map((session) => (

                            <tr
                                key={session._id}
                                className="border-t border-slate-700 hover:bg-slate-800 transition"
                            >

                                <td className="px-6 py-4">

                                    <div className="flex items-center gap-3">

                                        <div className="w-10 h-10 rounded-full bg-cyan-600 flex items-center justify-center text-white font-bold">

                                            {session.user?.name?.charAt(0).toUpperCase()}

                                        </div>

                                        <div>

                                            <p className="text-white font-medium">
                                                {session.user?.name}
                                            </p>

                                        </div>

                                    </div>

                                </td>

                                <td className="px-6 py-4 text-slate-300">
                                    {session.user?.email}
                                </td>

                                <td className="px-6 py-4 text-slate-300">
                                    {session.city}, {session.country}
                                </td>

                                <td className="px-6 py-4 text-slate-300">
                                    {session.ipAddress}
                                </td>

                                <td className="px-6 py-4 text-slate-300">
                                    {session.device}
                                </td>

                                <td className="px-6 py-4 text-slate-300">
                                    {new Date(session.loginTime).toLocaleString()}
                                </td>

                                <td className="px-6 py-4">

                                    <span className="px-3 py-1 rounded-full bg-green-600 text-white text-sm">

                                        {session.status}

                                    </span>

                                </td>
                                <td className="px-6 py-4 text-center">

                                    <button
                                        onClick={() => handleForceLogout(session._id)}
                                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                                    >
                                        Force Logout
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </AdminLayout>
    );
};

export default ActiveSessions;