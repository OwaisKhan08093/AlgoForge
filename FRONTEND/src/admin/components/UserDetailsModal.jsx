import React from "react";

const UserDetailsModal = ({ user, onClose }) => {
    if (!user) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-[#111827] border border-slate-700 rounded-2xl w-full max-w-xl p-8">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-white">
                        User Details
                    </h2>

                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-red-500 text-2xl"
                    >
                        ✕
                    </button>
                </div>

                <div className="space-y-4">

                    <div>
                        <p className="text-slate-400">Name</p>
                        <p className="text-white font-semibold">
                            {user.name}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-400">Email</p>
                        <p className="text-white">
                            {user.email}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-400">Role</p>
                        <p className="text-white">
                            {user.role}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-400">Status</p>
                        <p className="text-white">
                            {user.accountStatus}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-400">Total Logins</p>
                        <p className="text-white">
                            {user.totalLogins}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-400">Last Login</p>
                        <p className="text-white">
                            {user.lastLogin
                                ? new Date(user.lastLogin).toLocaleString()
                                : "Never"}
                        </p>
                    </div>

                    <div>
                        <p className="text-slate-400">Created At</p>
                        <p className="text-white">
                            {new Date(user.createdAt).toLocaleDateString()}
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default UserDetailsModal;