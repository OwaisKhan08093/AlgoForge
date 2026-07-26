const DeleteUserModal = ({
    isOpen,
    user,
    onClose,
    onConfirm,
    deleting,
}) => {
    if (!isOpen || !user) return null;

    return (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

            <div className="bg-[#111827] rounded-2xl border border-slate-700 w-full max-w-md p-8">

                <div className="text-center">

                    <div className="text-6xl mb-4">
                        🗑️
                    </div>

                    <h2 className="text-2xl font-bold text-white mb-2">
                        Delete User
                    </h2>

                    <p className="text-slate-400">
                        Are you sure you want to delete
                    </p>

                    <p className="text-red-400 font-semibold mt-2">
                        {user.name}
                    </p>

                    <p className="text-slate-500 text-sm mt-1">
                        ({user.email})
                    </p>

                    <p className="text-slate-500 text-sm mt-5">
                        This action cannot be undone.
                    </p>

                </div>

                <div className="flex gap-4 mt-8">

                    <button
                        onClick={onClose}
                        disabled={deleting}
                        className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg transition disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={onConfirm}
                        disabled={deleting}
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg transition disabled:opacity-50"
                    >
                        {deleting ? "Deleting..." : "Delete"}
                    </button>

                </div>

            </div>

        </div>
    );
};

export default DeleteUserModal;