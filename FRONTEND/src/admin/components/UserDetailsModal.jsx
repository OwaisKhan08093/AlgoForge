import React from "react";

const UserDetailsModal = ({ user, onClose }) => {
    if (!user) return null;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-[#0D0E0E] border border-white/15 rounded-xl w-full max-w-lg p-6 sm:p-7 shadow-2xl relative overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-start pb-4 mb-5 border-b border-white/10">
                    <div>
                        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#4D9CFF] mb-1">
                            <span>///</span>
                            <span>ACCOUNT PROFILE</span>
                        </div>
                        <h2 className="text-xl sm:text-2xl font-semibold text-[#F1EFE8] font-['Outfit',sans-serif] tracking-tight">
                            User Record
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-white/40 hover:text-white p-1 rounded hover:bg-white/[0.05] transition-colors text-lg cursor-pointer"
                        aria-label="Close modal"
                    >
                        ✕
                    </button>
                </div>

                {/* Information Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06]">
                        <p className="text-white/40 text-[10px] uppercase tracking-wider">Account Name</p>
                        <p className="text-[#F1EFE8] font-medium text-sm mt-1">{user.name}</p>
                    </div>

                    <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06]">
                        <p className="text-white/40 text-[10px] uppercase tracking-wider">Email Address</p>
                        <p className="text-white/90 truncate mt-1">{user.email}</p>
                    </div>

                    <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06]">
                        <p className="text-white/40 text-[10px] uppercase tracking-wider">Role Privilege</p>
                        <div className="mt-1">
                            <span className={`inline-block px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold ${
                                user.role === "admin"
                                    ? "bg-[#4D9CFF]/10 text-[#4D9CFF] border border-[#4D9CFF]/30"
                                    : "bg-white/[0.04] text-white/70 border border-white/10"
                            }`}>
                                {user.role}
                            </span>
                        </div>
                    </div>

                    <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06]">
                        <p className="text-white/40 text-[10px] uppercase tracking-wider">Account State</p>
                        <div className="mt-1">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-semibold ${
                                user.accountStatus === "Active"
                                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                    : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                            }`}>
                                <span className={`w-1 h-1 rounded-full ${user.accountStatus === "Active" ? "bg-emerald-400" : "bg-rose-400"}`} />
                                {user.accountStatus}
                            </span>
                        </div>
                    </div>

                    <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06]">
                        <p className="text-white/40 text-[10px] uppercase tracking-wider">Total Logins</p>
                        <p className="text-[#F1EFE8] font-semibold text-sm mt-1">{user.totalLogins ?? 0}</p>
                    </div>

                    <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06]">
                        <p className="text-white/40 text-[10px] uppercase tracking-wider">Registered Since</p>
                        <p className="text-white/70 mt-1">
                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}
                        </p>
                    </div>

                    <div className="p-3 rounded bg-white/[0.02] border border-white/[0.06] sm:col-span-2">
                        <p className="text-white/40 text-[10px] uppercase tracking-wider">Last Authenticated</p>
                        <p className="text-white/80 mt-1">
                            {user.lastLogin ? new Date(user.lastLogin).toLocaleString() : "Never"}
                        </p>
                    </div>
                </div>

                {/* Modal Actions */}
                <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 rounded text-xs font-mono uppercase tracking-wider border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white transition-colors cursor-pointer"
                    >
                        Dismiss
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UserDetailsModal;