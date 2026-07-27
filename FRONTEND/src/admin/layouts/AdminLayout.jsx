import React from "react";
import AdminNavbar from "../components/AdminNavbar";

const AdminLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#050816] via-[#0B1020] to-[#111827]">
            <AdminNavbar />

            <main className="w-full px-3 sm:px-5 md:px-6 lg:px-8 xl:px-10 py-4 sm:py-6">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;