import { useNavigate } from "react-router-dom";

export default function DatabaseTopicCard({
    title,
    description,
    path,
    level = "Easy",
}) {
    const navigate = useNavigate();

    const levelStyle = {
        Easy: {
            color: "#34D399",
            bg: "#34D3991A",
        },
        Medium: {
            color: "#38BDF8",
            bg: "#38BDF81A",
        },
        Hard: {
            color: "#FB7185",
            bg: "#FB71851A",
        },
    };

    const style = levelStyle[level] || levelStyle.Easy;

    return (
        <button
            type="button"
            onClick={() => navigate(path)}
            className="w-full text-left bg-[#12172A]/80 backdrop-blur-sm border border-[#232B45] rounded-2xl p-4 sm:p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-[#141A30] hover:shadow-[0_12px_30px_rgba(34,211,238,0.12)] group cursor-pointer"
        >
            <div className="flex items-start justify-between gap-3">

                <h3 className="text-[#EDEFF7] font-semibold text-base sm:text-lg group-hover:text-cyan-300 transition-colors">
                    {title}
                </h3>

                <span
                    className="text-[10px] px-2 py-1 rounded-md border shrink-0"
                    style={{
                        color: style.color,
                        backgroundColor: style.bg,
                        borderColor: `${style.color}40`,
                    }}
                >
                    {level}
                </span>

            </div>

            <p className="text-[#6B7383] text-xs sm:text-sm leading-5 flex-1">
                {description}
            </p>

            <div className="text-xs font-medium text-cyan-400">
                explore() →
            </div>
        </button>
    );
}