import React from "react";

const StatCard = ({ title, value, color }) => {
    return (
        <div className="bg-[#111827] border border-cyan-500/20 rounded-2xl p-6 shadow-lg hover:shadow-cyan-500/10 transition-all duration-300">

            <h3 className="text-gray-400 text-sm">
                {title}
            </h3>

            <h1 className={`text-4xl font-bold mt-3 ${color}`}>
                {value}
            </h1>

        </div>
    );
};

export default StatCard;