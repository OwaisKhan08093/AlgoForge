import { useNavigate } from "react-router-dom";

export default function DatabaseHero() {
    const navigate = useNavigate();

    return (
        <section className="border-b border-[#161B2E]">
            <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 py-12 sm:py-16 lg:py-20">

                <div className="max-w-4xl mx-auto text-center">

                    <span className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        DBMS • SQL • DATABASES
                    </span>

                    <h1 className="mt-6 text-[36px] sm:text-[48px] md:text-[60px] font-semibold leading-tight text-[#EDEFF7]">
                        Master DBMS
                        <br />

                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
                            before exams
                        </span>
                    </h1>

                    <p className="mt-5 max-w-2xl mx-auto text-[#8890A8] text-sm sm:text-base lg:text-lg leading-7">
                        Learn databases through interactive visualizations,
                        SQL practice, query execution, and exam-focused concepts.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">

                        <button
                            type="button"
                            onClick={() => {
                                document
                                    .getElementById("dbms-topics")
                                    ?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="px-7 py-3 rounded-xl font-semibold text-[#05070D] bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_12px_30px_rgba(34,211,238,0.3)]"
                        >
                            Start Learning →
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/dbms/sql-playground")}
                            className="px-7 py-3 rounded-xl font-medium text-[#EDEFF7] bg-[#12172A] border border-[#232B45] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-[#171D33]"
                        >
                            🧪 SQL Playground
                        </button>

                    </div>
                </div>
            </div>
        </section>
    );
}