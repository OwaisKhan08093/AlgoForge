import { useEffect, useState } from "react";
import AdminLayout from "../layouts/AdminLayout";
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
            const data = await getAllUsers(currentPage,limit,search);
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

    return (
        <AdminLayout>
            {/* Header */}

            <div className="mb-5 sm:mb-8">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                    Users Management
                </h1>

                <p className="text-sm sm:text-base text-slate-400 mt-1 sm:mt-2">
                    Manage all registered users.
                </p>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-40">
                    <div className="w-10 h-10 border-4 border-slate-700 border-t-cyan-400 rounded-full animate-spin"></div>
                </div>
            ) : (
                <>
                    {/* Statistics */}

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-8">

                        <div className="bg-[#111827] border border-slate-700 rounded-xl p-4 sm:p-6">
                            <p className="text-slate-400 text-sm">
                                Total Users
                            </p>

                            <h2 className="text-2xl sm:text-4xl font-bold text-cyan-400 mt-3">
                                {users.length}
                            </h2>
                        </div>

                        <div className="bg-[#111827] border border-slate-700 rounded-xl p-4 sm:p-6">
                            <p className="text-slate-400 text-sm">
                                Admins
                            </p>

                            <h2 className="text-2xl sm:text-4xl font-bold text-purple-400 mt-3">
                                {
                                    users.filter(
                                        (user) => user.role === "admin"
                                    ).length
                                }
                            </h2>
                        </div>

                        <div className="bg-[#111827] border border-slate-700 rounded-xl p-4 sm:p-6">
                            <p className="text-slate-400 text-sm">
                                Active Users
                            </p>

                            <h2 className="text-2xl sm:text-4xl font-bold text-green-400 mt-3">
                                {
                                    users.filter(
                                        (user) =>
                                            user.accountStatus === "Active"
                                    ).length
                                }
                            </h2>
                        </div>

                        <div className="bg-[#111827] border border-slate-700 rounded-xl p-4 sm:p-6">
                            <p className="text-slate-400 text-sm">
                                Blocked Users
                            </p>

                            <h2 className="text-2xl sm:text-4xl font-bold text-red-400 mt-3">
                                {
                                    users.filter(
                                        (user) =>
                                            user.accountStatus === "Blocked"
                                    ).length
                                }
                            </h2>
                        </div>

                    </div>

                    {/* Search */}

                    <div className="bg-[#111827] border border-slate-700 rounded-xl p-5 mb-6">

                        <input
                            type="text"
                            placeholder="🔍 Search by name or email..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />

                    </div>

                    {/* Table */}

                    <div className="bg-[#111827] border border-slate-700 rounded-xl overflow-hidden">

                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[950px]">

                                <thead className="bg-slate-900 text-slate-300">

                                    <tr>

                                        <th className="px-4 py-3 text-sm text-left">
                                            Name
                                        </th>

                                        <th className="px-4 py-3 text-sm text-left">
                                            Email
                                        </th>
                                        <th className="px-4 py-3 text-sm text-left text-white">
                                            Location
                                        </th>

                                        <th className="px-4 py-3 text-sm text-left">
                                            Role
                                        </th>

                                        <th className="px-4 py-3 text-sm text-left">
                                            Status
                                        </th>

                                        <th className="px-4 py-3 text-sm text-left">
                                            Total Logins
                                        </th>

                                        <th className="px-4 py-3 text-sm text-left">
                                            Last Login
                                        </th>

                                        <th className="px-4 py-3 text-sm text-center">
                                            Actions
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {filteredUsers.map((user) => (

                                        <tr
                                            key={user._id}
                                            className="border-t border-slate-700 hover:bg-slate-800 transition"
                                        >

                                            <td className="px-4 py-3 text-white font-medium">
                                                {user.name}
                                            </td>

                                            <td className="px-4 py-3 text-slate-300">
                                                {user.email}
                                            </td>
                                            <td className="px-4 py-3 text-slate-300">
                                                {user.location}
                                            </td>

                                            <td className="ppx-4 py-3">

                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                        user.role === "admin"
                                                            ? "bg-purple-600 text-white"
                                                            : "bg-blue-600 text-white"
                                                    }`}
                                                >
                                                    {user.role}
                                                </span>

                                            </td>

                                            <td className="px-4 py-3">

                                                <span
                                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                                        user.accountStatus ===
                                                        "Active"
                                                            ? "bg-green-600 text-white"
                                                            : "bg-red-600 text-white"
                                                    }`}
                                                >
                                                    {user.accountStatus}
                                                </span>

                                            </td>

                                            <td className="px-4 py-3 text-slate-300">
                                                {user.totalLogins}
                                            </td>

                                            <td className="px-4 py-3 text-slate-300">
                                                {user.lastLogin
                                                    ? new Date(
                                                          user.lastLogin
                                                      ).toLocaleString()
                                                    : "Never"}
                                            </td>

                                            <td className="px-4 py-3">

                                                <div className="flex justify-center gap-1 sm:gap-2">

                                                    <button 
                                                        onClick={() => setSelectedUser(user)}
                                                        className="bg-cyan-600 hover:bg-cyan-700 text-white x-2.5 py-1.5 rounded-lg text-xs sm:text-sm transition"
                                                    >
                                                        View
                                                    </button>

                                                    <button 
                                                        onClick={() => handleToggleStatus(user)}
                                                        className={`px-2.5 py-1.5 rounded-lg text-xs sm:text-sm transition ${
                                                            user.accountStatus === "Active"
                                                                ? "bg-yellow-500 hover:bg-yellow-600 text-black"
                                                                : "bg-green-600 hover:bg-green-700 text-white"
                                                        }`}
                                                    >
                                                        {user.accountStatus === "Active"
                                                            ? "Block"
                                                            : "Unblock"}
                                                    </button>

                                                    <button
                                                        onClick={() => handleDeleteClick(user)}
                                                        className="bg-red-600 hover:bg-red-700 text-whitex-2.5 py-1.5 rounded-lg text-xs sm:text-sm transition"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>
                        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center px-4 sm:px-6 py-4 border-t border-slate-700">
                            <p className="text-slate-400 text-sm">
                                Showing {(currentPage - 1) * limit + 1} –
                                {Math.min(currentPage * limit, totalUsers)} of {totalUsers} users
                            </p>

                            <div className="flex items-center gap-2 mt-4 md:mt-0">

                                <button
                                    onClick={handlePrevious}
                                    disabled={currentPage === 1}
                                    className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed text-white"
                                >
                                    Previous
                                </button>

                                <div className="flex gap-2">

                                    {[...Array(totalPages)].map((_, index) => {
                                        const page = index + 1;

                                        return (
                                            <button
                                                key={page}
                                                onClick={() => setCurrentPage(page)}
                                                className={`w-10 h-10 rounded-lg font-semibold transition ${
                                                    currentPage === page
                                                        ? "bg-cyan-500 text-white"
                                                        : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                                                }`}
                                            >
                                                {page}
                                            </button>
                                        );
                                    })}

                                </div>

                                <button
                                    onClick={handleNext}
                                    disabled={currentPage === totalPages}
                                    className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed text-white"
                                >
                                    Next
                                </button>

                            </div>

                        </div>

                    </div>
                </>
            )}
            <UserDetailsModal user={selectedUser} onClose={() => setSelectedUser(null)}/>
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