const DeleteUserModal = ({
    isOpen,
    user,
    onClose,
    onConfirm,
    deleting,
}) => {
    if (!isOpen || !user) return null;

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 p-4">
            <div className="bg-[#0D0E0E] rounded-xl border border-white/15 w-full max-w-md p-6 sm:p-7 shadow-2xl relative overflow-hidden">
                {/* Red accent line at top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-rose-500/80" />

                <div>
                    <div className="flex items-center gap-1.5 text-rose-400 font-mono text-[10px] uppercase tracking-[0.2em] mb-2">
                        <span>⚠</span>
                        <span>Irreversible Action</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-semibold text-[#F1EFE8] font-['Outfit',sans-serif] tracking-tight">
                        Confirm Account Deletion
                    </h2>

                    <p className="text-white/50 text-xs sm:text-sm mt-1 leading-relaxed">
                        Are you certain you want to permanently remove this user account from the platform registry?
                    </p>

                    {/* Target User Card */}
                    <div className="bg-white/[0.03] border border-white/10 rounded-lg p-3.5 my-5 font-mono text-xs">
                        <p className="text-[#F1EFE8] font-semibold text-sm">
                            {user.name}
                        </p>
                        <p className="text-white/50 mt-0.5">
                            {user.email}
                        </p>
                        <div className="mt-2 pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-white/40">
                            <span>Role: <span className="text-white/70 uppercase">{user.role}</span></span>
                            <span>Status: <span className="text-rose-400">{user.accountStatus}</span></span>
                        </div>
                    </div>

                    <p className="text-white/40 font-mono text-[11px]">
                        Notice: This purge deletes all user associations, progress telemetry, and login histories.
                    </p>
                </div>

                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/10">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleting}
                        className="flex-1 border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white/80 py-2.5 rounded text-xs font-mono uppercase tracking-wider transition-colors disabled:opacity-50 cursor-pointer"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={deleting}
                        className="flex-1 border border-rose-500/30 bg-rose-600 hover:bg-rose-700 text-white py-2.5 rounded text-xs font-mono uppercase tracking-wider font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                    >
                        {deleting ? "Purging..." : "Delete Account"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteUserModal;