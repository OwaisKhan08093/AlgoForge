import React from "react";
import AdminNavbar from "../components/AdminNavbar";

const AdminLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-[#050816] via-[#0B1020] to-[#111827]">
            <AdminNavbar />

            <main className="w-full px-6 sm:px-8 lg:px-10 xl:px-14 py-8">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;