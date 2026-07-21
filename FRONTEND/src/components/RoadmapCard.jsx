function RoadmapCard({ day, topic }) {
    return (
        <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-700 p-8 rounded-3xl hover:border-cyan-400 hover:-translate-y-2 transition duration-500 shadow-xl hover:shadow-cyan-500/20 h-full flex flex-col">

            <h2 className="text-4xl font-bold text-cyan-400 mb-6">
                Day {day}
            </h2>

            <p className="text-slate-300 text-xl leading-8 min-h-[90px] flex items-start">
                {topic}
            </p>

        </div>
    );
}

export default RoadmapCard;