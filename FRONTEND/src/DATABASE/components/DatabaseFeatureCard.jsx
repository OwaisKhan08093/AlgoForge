export default function DatabaseFeatureCard({
    icon,
    title,
    description,
    accent = "#22D3EE",
    onClick,
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="w-full text-left group bg-[#12172A]/80 backdrop-blur-sm border border-[#232B45] rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-[#141A30] hover:shadow-[0_15px_35px_rgba(34,211,238,0.12)] cursor-pointer"
        >
            <div
                className="w-12 h-12 rounded-xl flex items-center justify-center border text-xl"
                style={{
                    backgroundColor: `${accent}18`,
                    borderColor: `${accent}40`,
                }}
            >
                {icon}
            </div>

            <h3 className="mt-5 text-lg font-semibold text-[#EDEFF7] group-hover:text-cyan-300 transition-colors">
                {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#6B7383]">
                {description}
            </p>

            <div className="mt-5 text-xs font-medium text-cyan-400">
                Open Lab →
            </div>
        </button>
    );
}