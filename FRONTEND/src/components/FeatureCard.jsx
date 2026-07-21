function FeatureCard({ title, description }) {
    return (
        <div className="bg-slate-800/80 backdrop-blur-lg p-8 rounded-3xl border border-slate-700 hover:border-cyan-400 transition duration-500 shadow-xl hover:shadow-cyan-500/20 hover:-translate-y-2 h-full flex flex-col">

            <h2 className="text-3xl font-bold text-cyan-400 mb-5 min-h-[80px]">
                {title}
            </h2>

            <p className="text-slate-300 leading-8 text-lg flex-grow">
                {description}
            </p>

        </div>
    );
}

export default FeatureCard;