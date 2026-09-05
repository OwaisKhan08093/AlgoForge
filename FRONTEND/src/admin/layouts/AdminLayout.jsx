import React from "react";
import AdminNavbar from "../components/AdminNavbar";

const AdminLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-[#090A08] text-[#F1EFE8] relative overflow-x-hidden selection:bg-[#F1EFE8] selection:text-[#090A08]">
            {/* Subtle background grid matching AlgoForge */}
            <div 
                className="pointer-events-none fixed inset-0 opacity-40 z-0"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
                    `,
                    backgroundSize: "48px 48px",
                    maskImage: "linear-gradient(to bottom, black 0%, rgba(0,0,0,0.85) 60%, transparent 100%)",
                }}
            />

            {/* Navigation */}
            <div className="relative z-20">
                <AdminNavbar />
            </div>

            {/* Main Content Area */}
            <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;