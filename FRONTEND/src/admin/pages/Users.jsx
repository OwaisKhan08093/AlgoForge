import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
import DashboardHeader from "../components/DashboardHeader";
import {
    getAllUsers,
    toggleUserStatus,
    deleteUser,
} from "../services/userApi";

import UserDetailsModal from "../components/UserDetailsModal";
import DeleteUserModal from "../components/DeleteUserModal";

import toast from "react-hot-toast";

const Users = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalUsers, setTotalUsers] = useState(0);
    const limit = 10;

    useEffect(() => {
        fetchUsers();
    }, [currentPage, search]);

    const fetchUsers = async () => {
        try {
            const data = await getAllUsers(currentPage, limit, search);
            setUsers(data.users);
            setTotalPages(data.totalPages);
            setTotalUsers(data.totalUsers);
        } catch (error) {
            console.error("Error fetching users:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteClick = (user) => {
        setUserToDelete(user);
        setDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        try {
            setDeleting(true);

            await deleteUser(userToDelete._id);
            toast.success("User deleted successfully!");

            await fetchUsers();

            setDeleteModalOpen(false);
            setUserToDelete(null);

        } catch (error) {
            console.error(error);
            toast.error("Failed to delete user.");
        } finally {
            setDeleting(false);
        }
    };

    const handleToggleStatus = async (user) => {
        try {
            await toggleUserStatus(user._id);

            if (user.accountStatus === "Active") {
                toast.success("User blocked successfully!");
            } else {
                toast.success("User unblocked successfully!");
            }

            fetchUsers();

        } catch (error) {
            console.error(error);
            toast.error("Failed to update user status.");
        }
    };

    const handlePrevious = () => {
        if (currentPage > 1) {
            setCurrentPage((prev) => prev - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            setCurrentPage((prev) => prev + 1);
        }
    };

    const filteredUsers = users.filter((user) => {
        const query = search.toLowerCase();

        return (
            user.name.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query)
        );
    });

    const totalAdminsCount = users.filter((u) => u.role === "admin").length;
    const activeUsersCount = users.filter((u) => u.accountStatus === "Active").length;
    const blockedUsersCount = users.filter((u) => u.accountStatus === "Blocked").length;

    return (
        <AdminLayout>
            {/* Editorial Dashboard Header */}
            <DashboardHeader
                eyebrow="/// DIRECTORY & ACCESS"
                title="USER MANAGEMENT"
                description="Manage registered platform accounts, privileges, security restrictions, and account lifecycle."
                badge={`${totalUsers} REGISTERED`}
            />

            {loading ? (
                <div className="flex flex-col justify-center items-center h-48 gap-3">
                    <div className="w-8 h-8 rounded border-2 border-white/20 border-t-[#4D9CFF] animate-spin" />
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
                        Loading User Registry...
                    </p>
                </div>
            ) : (
                <>
                    {/* Compact Editorial Statistics Grid */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-8">
                        <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-4 sm:p-5">
                            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">
                                Current Page Users
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F1EFE8] font-['Outfit',sans-serif] mt-2">
                                {users.length}
                            </h2>
                            <div className="mt-3 pt-2 border-t border-white/[0.06] font-mono text-[10px] text-white/40 uppercase tracking-wider">
                                Total: {totalUsers}
                            </div>
                        </div>

                        <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-4 sm:p-5">
                            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">
                                Page Admins
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#4D9CFF] font-['Outfit',sans-serif] mt-2">
                                {totalAdminsCount}
                            </h2>
                            <div className="mt-3 pt-2 border-t border-white/[0.06] font-mono text-[10px] text-white/40 uppercase tracking-wider">
                                Privileged Access
                            </div>
                        </div>

                        <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-4 sm:p-5">
                            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">
                                Active Accounts
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-emerald-400 font-['Outfit',sans-serif] mt-2">
                                {activeUsersCount}
                            </h2>
                            <div className="mt-3 pt-2 border-t border-white/[0.06] font-mono text-[10px] text-white/40 uppercase tracking-wider">
                                Unrestricted
                            </div>
                        </div>

                        <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-4 sm:p-5">
                            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">
                                Blocked Accounts
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-rose-400 font-['Outfit',sans-serif] mt-2">
                                {blockedUsersCount}
                            </h2>
                            <div className="mt-3 pt-2 border-t border-white/[0.06] font-mono text-[10px] text-white/40 uppercase tracking-wider">
                                Restricted Access
                            </div>
                        </div>
                    </div>

                    {/* Search Bar */}
                    <div className="bg-[#0D0E0E] border border-white/10 rounded-xl p-3 sm:p-4 mb-6">
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/30 text-xs font-mono">
                                SEARCH //
                            </span>
                            <input
                                type="text"
                                placeholder="Search accounts by name or email address..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="w-full bg-[#111211] border border-white/15 focus:border-[#4D9CFF] rounded-lg pl-24 pr-4 py-2.5 text-xs sm:text-sm text-[#F1EFE8] placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-[#4D9CFF]/40 transition-all font-mono"
                            />
                        </div>
                    </div>

                    {/* Editorial Table */}
                    <div className="bg-[#0D0E0E] border border-white/10 rounded-xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] text-left">
                                <thead className="bg-[#111211] border-b border-white/10">
                                    <tr>
                                        <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                            Account Name
                                        </th>
                                        <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                            Email Address
                                        </th>
                                        <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                            Location
                                        </th>
                                        <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                            Role
                                        </th>
                                        <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                            Status
                                        </th>
                                        <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                            Logins
                                        </th>
                                        <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium">
                                            Last Active
                                        </th>
                                        <th className="px-4 py-3.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/50 font-medium text-center">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-white/[0.05]">
                                    {filteredUsers.length === 0 ? (
                                        <tr>
                                            <td colSpan={8} className="px-4 py-8 text-center text-xs font-mono text-white/40">
                                                NO USERS FOUND MATCHING QUERY
                                            </td>
                                        </tr>
                                    ) : (
                                        filteredUsers.map((user) => (
                                            <tr
                                                key={user._id}
                                                className="hover:bg-white/[0.025] transition-colors"
                                            >
                                                <td className="px-4 py-3 text-xs sm:text-sm text-[#F1EFE8] font-medium">
                                                    {user.name}
                                                </td>

                                                <td className="px-4 py-3 text-xs text-white/60 font-mono">
                                                    {user.email}
                                                </td>

                                                <td className="px-4 py-3 text-xs text-white/60">
                                                    {user.location || "—"}
                                                </td>

                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-semibold ${
                                                            user.role === "admin"
                                                                ? "bg-[#4D9CFF]/10 text-[#4D9CFF] border border-[#4D9CFF]/25"
                                                                : "bg-white/[0.04] text-white/70 border border-white/10"
                                                        }`}
                                                    >
                                                        {user.role}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-3">
                                                    <span
                                                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider font-semibold ${
                                                            user.accountStatus === "Active"
                                                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                                                : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                                                        }`}
                                                    >
                                                        <span className={`w-1 h-1 rounded-full ${user.accountStatus === "Active" ? "bg-emerald-400" : "bg-rose-400"}`} />
                                                        {user.accountStatus}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-3 text-xs text-white/60 font-mono">
                                                    {user.totalLogins ?? 0}
                                                </td>

                                                <td className="px-4 py-3 text-xs text-white/50 font-mono">
                                                    {user.lastLogin
                                                        ? new Date(user.lastLogin).toLocaleDateString()
                                                        : "Never"}
                                                </td>

                                                <td className="px-4 py-3">
                                                    <div className="flex items-center justify-center gap-1.5">
                                                        {/* View Details */}
                                                        <button 
                                                            type="button"
                                                            onClick={() => setSelectedUser(user)}
                                                            className="px-2.5 py-1 rounded text-xs font-mono text-white/80 hover:text-white border border-white/15 hover:border-white/30 bg-white/[0.03] hover:bg-white/[0.08] transition-colors cursor-pointer"
                                                        >
                                                            View
                                                        </button>

                                                        {/* Toggle Block / Unblock */}
                                                        <button 
                                                            type="button"
                                                            onClick={() => handleToggleStatus(user)}
                                                            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                                                                user.accountStatus === "Active"
                                                                    ? "text-amber-300 hover:text-amber-200 border border-amber-500/20 bg-amber-500/10 hover:bg-amber-500/20"
                                                                    : "text-emerald-300 hover:text-emerald-200 border border-emerald-500/20 bg-emerald-500/10 hover:bg-emerald-500/20"
                                                            }`}
                                                        >
                                                            {user.accountStatus === "Active" ? "Block" : "Unblock"}
                                                        </button>

                                                        {/* Delete Account */}
                                                        <button
                                                            type="button"
                                                            onClick={() => handleDeleteClick(user)}
                                                            className="px-2.5 py-1 rounded text-xs font-mono text-rose-300 hover:text-rose-200 border border-rose-500/20 bg-rose-500/10 hover:bg-rose-500/20 transition-colors cursor-pointer"
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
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
                                Showing {totalUsers === 0 ? 0 : (currentPage - 1) * limit + 1} –{" "}
                                {Math.min(currentPage * limit, totalUsers)} of {totalUsers} accounts
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handlePrevious}
                                    disabled={currentPage === 1}
                                    className="px-3 py-1.5 rounded border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                >
                                    Previous
                                </button>

                                <div className="flex items-center gap-1">
                                    {[...Array(totalPages)].map((_, index) => {
                                        const page = index + 1;

                                        return (
                                            <button
                                                type="button"
                                                key={page}
                                                onClick={() => setCurrentPage(page)}
                                                className={`w-7 h-7 rounded text-xs font-mono font-medium transition-colors cursor-pointer ${
                                                    currentPage === page
                                                        ? "bg-[#F1EFE8] text-black font-bold"
                                                        : "border border-white/10 text-white/60 hover:bg-white/[0.06] hover:text-white"
                                                }`}
                                            >
                                                {page}
                                            </button>
                                        );
                                    })}
                                </div>

                                <button
                                    type="button"
                                    onClick={handleNext}
                                    disabled={currentPage === totalPages || totalPages === 0}
                                    className="px-3 py-1.5 rounded border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white/80 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Modals */}
            <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)} />
            <DeleteUserModal 
                isOpen={deleteModalOpen}
                user={userToDelete}
                deleting={deleting}
                onClose={() => {
                    setDeleteModalOpen(false);
                    setUserToDelete(null);
                }}
                onConfirm={confirmDelete}
            />
        </AdminLayout>
    );
};

export default Users;